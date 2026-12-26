import { defineAction, z, type ActionsModule, type Ctx } from "@hatch/space-sdk";
import { and, count, desc, eq } from "drizzle-orm";
import * as schema from "./schema";
import { CATEGORIES, TEMPLATES, buildTemplateHtml, categoryOf, type TemplateDef } from "./catalog";

const templateSchema = z.object({
  slug: z.string(),
  brand: z.string(),
  title: z.string(),
  category: z.string(),
  categoryName: z.string(),
  categoryNameEn: z.string(),
  tier: z.enum(["free", "vip"]),
  hot: z.boolean(),
  tagline: z.string(),
  description: z.string(),
  palette: z.object({ bg: z.string(), ink: z.string(), accent: z.string(), soft: z.string() }),
  layout: z.enum(["split", "center", "dark", "grid", "sidebar", "minimal"]),
  font: z.enum(["serif", "sans"]),
  pages: z.array(z.string()),
  features: z.array(z.string()),
  tags: z.array(z.string()),
  version: z.string(),
  updatedAt: z.string(),
  downloadCount: z.number(),
  isFavorite: z.boolean(),
});

const userSchema = z.object({
  username: z.string(),
  isVip: z.boolean(),
  vipUntil: z.string().nullable(),
  createdAt: z.string(),
});

type UserRow = typeof schema.users.$inferSelect;

function toUser(u: UserRow) {
  const vipUntil = u.vipUntil && u.vipUntil.getTime() > Date.now() ? u.vipUntil : null;
  return {
    username: u.username,
    isVip: vipUntil !== null,
    vipUntil: vipUntil ? vipUntil.toISOString() : null,
    createdAt: u.createdAt.toISOString(),
  };
}

async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function userFromToken(ctx: Ctx, token: string | undefined): Promise<UserRow | null> {
  if (!token) return null;
  const db = ctx.db<typeof schema>();
  const hash = await sha256(token);
  const [session] = await db.select().from(schema.sessions).where(eq(schema.sessions.tokenHash, hash)).limit(1);
  if (!session) return null;
  const [user] = await db.select().from(schema.users).where(eq(schema.users.id, session.userId)).limit(1);
  return user ?? null;
}

async function issueToken(ctx: Ctx, userId: number): Promise<string> {
  const token = `${crypto.randomUUID()}.${crypto.randomUUID()}`;
  await ctx.db<typeof schema>().insert(schema.sessions).values({ userId, tokenHash: await sha256(token) });
  return token;
}

async function downloadCounts(ctx: Ctx): Promise<Map<string, number>> {
  const rows = await ctx
    .db<typeof schema>()
    .select({ slug: schema.downloads.slug, n: count() })
    .from(schema.downloads)
    .groupBy(schema.downloads.slug);
  return new Map(rows.map((r) => [r.slug, r.n]));
}

async function favoriteSlugs(ctx: Ctx, user: UserRow | null): Promise<Set<string>> {
  if (!user) return new Set();
  const rows = await ctx
    .db<typeof schema>()
    .select({ slug: schema.favorites.slug })
    .from(schema.favorites)
    .where(eq(schema.favorites.userId, user.id));
  return new Set(rows.map((r) => r.slug));
}

function toTemplate(t: TemplateDef, counts: Map<string, number>, favs: Set<string>) {
  const cat = categoryOf(t.category);
  return {
    slug: t.slug,
    brand: t.brand,
    title: t.title,
    category: t.category,
    categoryName: cat.name,
    categoryNameEn: cat.nameEn,
    tier: t.tier,
    hot: t.hot ?? false,
    tagline: t.tagline,
    description: t.description,
    palette: t.palette,
    layout: t.layout,
    font: t.font,
    pages: t.pages,
    features: t.features,
    tags: t.tags,
    version: t.version,
    updatedAt: t.updatedAt,
    downloadCount: counts.get(t.slug) ?? 0,
    isFavorite: favs.has(t.slug),
  };
}

const tokenField = z.string().max(200).optional();

export const Actions = {
  listTemplates: defineAction({
    description: "Lists templates with categories, filtered by category, tier and search text.",
    request: z.object({
      token: tokenField,
      category: z.string().max(60).default("all"),
      tier: z.enum(["all", "free", "vip"]).default("all"),
      search: z.string().max(80).default(""),
      sort: z.enum(["featured", "newest", "downloads"]).default("featured"),
      favoritesOnly: z.boolean().default(false),
    }),
    response: z.object({
      categories: z.array(
        z.object({ slug: z.string(), name: z.string(), nameEn: z.string(), count: z.number() }),
      ),
      templates: z.array(templateSchema),
      total: z.number(),
    }),
    async handler(ctx, args) {
      const user = await userFromToken(ctx, args.token);
      const counts = await downloadCounts(ctx);
      const favs = await favoriteSlugs(ctx, user);
      const q = args.search.trim().toLowerCase();
      let list = TEMPLATES.filter((t) => {
        if (args.category !== "all" && t.category !== args.category) return false;
        if (args.tier !== "all" && t.tier !== args.tier) return false;
        if (args.favoritesOnly && !favs.has(t.slug)) return false;
        if (!q) return true;
        const cat = categoryOf(t.category);
        const hay = `${t.brand} ${t.title} ${t.tagline} ${cat.name} ${cat.nameEn} ${t.tags.join(" ")}`.toLowerCase();
        return hay.includes(q);
      });
      if (args.sort === "newest") list = [...list].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
      else if (args.sort === "downloads")
        list = [...list].sort((a, b) => (counts.get(b.slug) ?? 0) - (counts.get(a.slug) ?? 0));
      else list = [...list].sort((a, b) => Number(b.hot ?? false) - Number(a.hot ?? false));
      return {
        categories: CATEGORIES.map((c) => ({
          ...c,
          count: TEMPLATES.filter((t) => t.category === c.slug).length,
        })),
        templates: list.map((t) => toTemplate(t, counts, favs)),
        total: TEMPLATES.length,
      };
    },
  }),

  getTemplate: defineAction({
    description: "Returns one template's detail plus a truncated code preview.",
    request: z.object({ slug: z.string().max(80), token: tokenField }),
    response: z.object({
      template: templateSchema.nullable(),
      codePreview: z.string(),
      related: z.array(templateSchema),
    }),
    async handler(ctx, args) {
      const t = TEMPLATES.find((x) => x.slug === args.slug);
      if (!t) return { template: null, codePreview: "", related: [] };
      const user = await userFromToken(ctx, args.token);
      const counts = await downloadCounts(ctx);
      const favs = await favoriteSlugs(ctx, user);
      const html = buildTemplateHtml(t);
      return {
        template: toTemplate(t, counts, favs),
        codePreview: `${html.slice(0, 2400)}\n<!-- …… 完整代码下载后查看 …… -->`,
        related: TEMPLATES.filter((x) => x.category === t.category && x.slug !== t.slug)
          .slice(0, 4)
          .map((x) => toTemplate(x, counts, favs)),
      };
    },
  }),

  register: defineAction({
    description: "Creates an account and returns a session token.",
    request: z.object({
      username: z.string().trim().min(2, "用户名至少 2 个字").max(24),
      password: z.string().min(6, "密码至少 6 位").max(64),
    }),
    response: z.object({ token: z.string(), user: userSchema }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const [existing] = await db
        .select()
        .from(schema.users)
        .where(eq(schema.users.username, args.username))
        .limit(1);
      if (existing) throw new Error("这个用户名已被注册，换一个试试");
      const salt = crypto.randomUUID();
      const [user] = await db
        .insert(schema.users)
        .values({ username: args.username, salt, passwordHash: await sha256(`${salt}:${args.password}`) })
        .returning();
      if (!user) throw new Error("注册失败，请重试");
      return { token: await issueToken(ctx, user.id), user: toUser(user) };
    },
  }),

  login: defineAction({
    description: "Logs in with username and password, returns a session token.",
    request: z.object({
      username: z.string().trim().min(1, "请输入用户名").max(24),
      password: z.string().min(1, "请输入密码").max(64),
    }),
    response: z.object({ token: z.string(), user: userSchema }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const [user] = await db
        .select()
        .from(schema.users)
        .where(eq(schema.users.username, args.username))
        .limit(1);
      if (!user || user.passwordHash !== (await sha256(`${user.salt}:${args.password}`))) {
        throw new Error("用户名或密码不对");
      }
      return { token: await issueToken(ctx, user.id), user: toUser(user) };
    },
  }),

  me: defineAction({
    description: "Returns the logged-in user for a session token, or null.",
    request: z.object({ token: tokenField }),
    response: z.object({ user: userSchema.nullable() }),
    async handler(ctx, args) {
      const user = await userFromToken(ctx, args.token);
      return { user: user ? toUser(user) : null };
    },
  }),

  logout: defineAction({
    description: "Invalidates the session token.",
    request: z.object({ token: z.string().max(200) }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      await ctx
        .db<typeof schema>()
        .delete(schema.sessions)
        .where(eq(schema.sessions.tokenHash, await sha256(args.token)));
      return { ok: true };
    },
  }),

  upgradeVip: defineAction({
    description: "Activates VIP for the chosen plan; owner-only until real payment is integrated.",
    request: z.object({
      token: z.string().max(200),
      plan: z.enum(["month", "year", "lifetime"]),
    }),
    response: z.object({ user: userSchema }),
    async handler(ctx, args) {
      const user = await userFromToken(ctx, args.token);
      if (!user) throw new Error("请先登录再开通 VIP");
      // Until a real payment channel is integrated, only the space owner can
      // activate VIP (for demo/testing); other accounts cannot self-grant.
      if (!ctx.viewer?.isOwner) {
        throw new Error("支付通道接入中，暂不能自助开通，请联系站长开通 VIP");
      }
      const days = args.plan === "month" ? 31 : args.plan === "year" ? 366 : 36500;
      const base =
        user.vipUntil && user.vipUntil.getTime() > Date.now() ? user.vipUntil.getTime() : Date.now();
      const vipUntil = new Date(base + days * 24 * 3600 * 1000);
      const [updated] = await ctx
        .db<typeof schema>()
        .update(schema.users)
        .set({ vipUntil })
        .where(eq(schema.users.id, user.id))
        .returning();
      if (!updated) throw new Error("开通失败，请重试");
      ctx.invalidateQueries();
      return { user: toUser(updated) };
    },
  }),

  toggleFavorite: defineAction({
    description: "Adds or removes a template from the user's favorites.",
    request: z.object({ token: z.string().max(200), slug: z.string().max(80) }),
    response: z.object({ isFavorite: z.boolean() }),
    async handler(ctx, args) {
      const user = await userFromToken(ctx, args.token);
      if (!user) throw new Error("请先登录");
      if (!TEMPLATES.some((t) => t.slug === args.slug)) throw new Error("模板不存在");
      const db = ctx.db<typeof schema>();
      const [existing] = await db
        .select()
        .from(schema.favorites)
        .where(and(eq(schema.favorites.userId, user.id), eq(schema.favorites.slug, args.slug)))
        .limit(1);
      if (existing) {
        await db.delete(schema.favorites).where(eq(schema.favorites.id, existing.id));
        ctx.invalidateQueries();
        return { isFavorite: false };
      }
      await db.insert(schema.favorites).values({ userId: user.id, slug: args.slug });
      ctx.invalidateQueries();
      return { isFavorite: true };
    },
  }),

  myDownloads: defineAction({
    description: "Lists the user's download history, newest first.",
    request: z.object({ token: z.string().max(200) }),
    response: z.object({
      downloads: z.array(
        z.object({ id: z.number(), slug: z.string(), title: z.string(), brand: z.string(), at: z.string() }),
      ),
    }),
    async handler(ctx, args) {
      const user = await userFromToken(ctx, args.token);
      if (!user) return { downloads: [] };
      const rows = await ctx
        .db<typeof schema>()
        .select()
        .from(schema.downloads)
        .where(eq(schema.downloads.userId, user.id))
        .orderBy(desc(schema.downloads.id))
        .limit(100);
      return {
        downloads: rows.map((r) => {
          const t = TEMPLATES.find((x) => x.slug === r.slug);
          return {
            id: r.id,
            slug: r.slug,
            title: t?.title ?? r.slug,
            brand: t?.brand ?? r.slug,
            at: r.createdAt.toISOString(),
          };
        }),
      };
    },
  }),

  downloadTemplate: defineAction({
    description:
      "Downloads a template as a standalone HTML file; free templates need login, VIP templates need VIP.",
    request: z.object({
      token: tokenField,
      slug: z.string().max(80),
      brand: z.string().trim().max(40).optional(),
      accent: z.string().max(9).optional(),
    }),
    response: z.object({
      ok: z.boolean(),
      reason: z.enum(["login", "vip", "not_found"]).nullable(),
      filename: z.string(),
      html: z.string(),
    }),
    async handler(ctx, args) {
      const t = TEMPLATES.find((x) => x.slug === args.slug);
      if (!t) return { ok: false, reason: "not_found" as const, filename: "", html: "" };
      const user = await userFromToken(ctx, args.token);
      if (!user) return { ok: false, reason: "login" as const, filename: "", html: "" };
      if (t.tier === "vip" && !toUser(user).isVip) {
        return { ok: false, reason: "vip" as const, filename: "", html: "" };
      }
      await ctx.db<typeof schema>().insert(schema.downloads).values({ userId: user.id, slug: t.slug });
      ctx.invalidateQueries();
      return {
        ok: true,
        reason: null,
        filename: `${t.slug}-template.html`,
        html: buildTemplateHtml(t, { brand: args.brand, accent: args.accent }),
      };
    },
  }),
} satisfies ActionsModule;
