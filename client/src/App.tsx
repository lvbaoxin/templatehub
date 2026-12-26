import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SafeAreaTopScrim } from "@hatch/space-sdk/client";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Code,
  Copy,
  Crown,
  Download,
  Eye,
  Flame,
  Heart,
  HelpCircle,
  History,
  LayoutGrid,
  Lock,
  LogOut,
  Maximize,
  Minus,
  Monitor,
  MoreHorizontal,
  PenLine,
  Play,
  Plus,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Tablet,
  X,
} from "lucide-react";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import { api, type ApiResponse } from "./api";

const FIELDS = actionFields<typeof Actions>();

type Template = ApiResponse<typeof api, "listTemplates">["templates"][number];
type Category = ApiResponse<typeof api, "listTemplates">["categories"][number];
type User = NonNullable<ApiResponse<typeof api, "me">["user"]>;
type View =
  | { type: "home" }
  | { type: "detail"; slug: string }
  | { type: "favorites" }
  | { type: "downloads" }
  | { type: "vip" };
type Device = "desktop" | "tablet" | "mobile";

const TOKEN_KEY = "templatehub-token";
const ACCENT_SWATCHES = ["#6d28d9", "#1d4ed8", "#047857", "#b45309", "#be123c", "#0f766e", "#171717", "#c026d3"];

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <span className="relative grid h-8 w-8 shrink-0 place-items-center" aria-hidden>
        <span className="absolute left-0 top-0 h-5 w-5 rounded-[5px] border-[3px] border-violet-700" />
        <span className="absolute bottom-0 right-0 h-5 w-5 rounded-[5px] bg-neutral-900" />
      </span>
      {!compact && (
        <span className="leading-tight">
          <span className="block text-[17px] font-bold tracking-tight">TemplateHub</span>
          <span className="block text-[11px] text-neutral-500">模板库</span>
        </span>
      )}
    </span>
  );
}

function TierBadge({ tier }: { tier: Template["tier"] }) {
  return tier === "vip" ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
      <Crown size={11} /> VIP
    </span>
  ) : (
    <span className="inline-flex items-center rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
      免费
    </span>
  );
}

/** Live mini-site rendered from the template's design config. Every page is a
 * full-length page: hero, features, gallery, stats, testimonials, FAQ, CTA
 * and footer — like a real template demo. */
export function TemplatePreview({
  t,
  pageIndex = 0,
  brand,
  accent,
}: {
  t: Template;
  pageIndex?: number;
  brand?: string;
  accent?: string;
}) {
  const p = t.palette;
  const ac = accent && /^#[0-9a-fA-F]{6}$/.test(accent) ? accent : p.accent;
  const brandName = brand?.trim() || t.brand;
  const page = t.pages[pageIndex] ?? t.pages[0] ?? "首页";
  const fontFamily =
    t.font === "serif"
      ? "'Songti SC','STSong','SimSun',serif"
      : "-apple-system,'PingFang SC','Microsoft YaHei',sans-serif";
  const dark = t.layout === "dark" || p.bg.startsWith("#0") || p.bg.startsWith("#1");
  const cardBg = dark ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.78)";
  const line = dark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.08)";
  const isPrice = t.category === "ecommerce" || t.category === "real-estate" || t.category === "hotel" || t.category === "travel";

  const thumb = (i: number, h = "15cqw") => (
    <div
      key={i}
      style={{
        height: h,
        borderRadius: "1.6cqw",
        position: "relative",
        overflow: "hidden",
        background:
          i % 4 === 0
            ? `linear-gradient(135deg, ${p.soft}, ${ac})`
            : i % 4 === 1
              ? `linear-gradient(150deg, ${ac}, ${p.soft})`
              : i % 4 === 2
                ? `linear-gradient(160deg, ${p.soft}, ${dark ? "#00000088" : "#0000002e"})`
                : `radial-gradient(circle at 78% 22%, rgba(255,255,255,0.55), transparent 42%), linear-gradient(135deg, ${ac}, ${p.soft})`,
      }}
    >
      <div style={{ position: "absolute", right: "8%", top: "14%", width: "22%", paddingTop: "22%", borderRadius: "50%", background: "rgba(255,255,255,0.38)" }} />
      <div style={{ position: "absolute", left: "7%", bottom: "10%", width: "46%", height: "7%", borderRadius: 999, background: "rgba(255,255,255,0.5)" }} />
    </div>
  );

  const cardTitles = ["精选推荐", "人气之选", "新品上市", "口碑之作", "限时特惠", "经典款式"];
  const cards = (n: number, cols = 3, offset = 0) => (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols},1fr)`, gap: "2.4cqw" }}>
      {Array.from({ length: n }, (_, i) => (
        <div key={i} style={{ background: cardBg, border: `1px solid ${line}`, borderRadius: "2cqw", padding: "1.8cqw" }}>
          {thumb(i + offset)}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1.6cqw" }}>
            <span style={{ fontSize: "2.5cqw", fontWeight: 600 }}>
              {pageIndex > 0 ? `${page} · ` : ""}
              {cardTitles[(i + offset) % cardTitles.length]}
            </span>
            <span style={{ fontSize: "2cqw", color: ac }}>★★★★★</span>
          </div>
          <div style={{ fontSize: "2.15cqw", opacity: 0.62, marginTop: "0.7cqw", lineHeight: 1.6 }}>
            精心打磨的细节与质感，替换成你的图片和文案即可上线展示。
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1.3cqw" }}>
            <span style={{ fontSize: "2.5cqw", color: ac, fontWeight: 700 }}>
              {isPrice ? `¥${(i + offset + 2) * 199}` : "查看详情 →"}
            </span>
            {isPrice && <span style={{ fontSize: "2cqw", opacity: 0.5, textDecoration: "line-through" }}>¥{(i + offset + 3) * 249}</span>}
          </div>
        </div>
      ))}
    </div>
  );

  const sectionHead = (kicker: string, title: string, sub?: string) => (
    <div style={{ marginBottom: "3.6cqw" }}>
      <div style={{ fontSize: "2.1cqw", letterSpacing: "0.3em", color: ac }}>{kicker} ——</div>
      <div style={{ fontSize: "clamp(14px,4.4cqw,40px)", fontWeight: 700, marginTop: "1.2cqw" }}>{title}</div>
      {sub && <div style={{ fontSize: "2.4cqw", opacity: 0.65, marginTop: "1.2cqw", lineHeight: 1.7, maxWidth: "78%" }}>{sub}</div>}
    </div>
  );

  const featureDescs = [
    "开箱即用的完整版块，改文案换图片就能上线，不用从零排版。",
    "桌面、平板、手机三端自适应，任何屏幕都保持精致观感。",
    "细节经过反复打磨，间距、字号、配色都已调到最佳状态。",
    "结构清晰好维护，后续加页面、改内容都轻轻松松。",
    "加载轻快，单文件部署，放到任何静态空间都能跑。",
    "预留了表单与按钮位置，接上你的业务流程即可获客。",
  ];
  const features = (
    <div>
      {sectionHead("为什么选择我们", "为好体验而生的每个细节", t.description)}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "2.4cqw" }}>
        {[...t.features, "响应式三端适配", "单文件轻量部署"].slice(0, 6).map((f, i) => (
          <div key={f} style={{ background: cardBg, border: `1px solid ${line}`, borderRadius: "2cqw", padding: "3cqw" }}>
            <div
              style={{
                width: "6.4cqw", height: "6.4cqw", borderRadius: "1.8cqw", display: "grid", placeItems: "center",
                background: i % 2 ? p.soft : ac, color: i % 2 ? ac : "#fff", fontSize: "3cqw", fontWeight: 800, marginBottom: "2cqw",
              }}
            >
              {String(i + 1).padStart(2, "0")}
            </div>
            <div style={{ fontSize: "2.7cqw", fontWeight: 700 }}>{f}</div>
            <div style={{ fontSize: "2.2cqw", opacity: 0.65, marginTop: "1cqw", lineHeight: 1.7 }}>
              {featureDescs[i % featureDescs.length]}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const stats = (
    <div style={{ display: "flex", gap: "6cqw", flexWrap: "wrap" }}>
      {[
        ["12+", "年行业经验"],
        ["3000+", "成功案例"],
        ["98%", "客户满意度"],
        ["24h", "极速响应"],
      ].map(([v, label]) => (
        <div key={label}>
          <div style={{ fontSize: "4.2cqw", fontWeight: 800 }}>{v}</div>
          <div style={{ fontSize: "2.1cqw", opacity: 0.6 }}>{label}</div>
        </div>
      ))}
    </div>
  );

  const statsBand = (
    <div style={{ background: dark ? "rgba(255,255,255,0.05)" : p.soft, borderRadius: "2.4cqw", padding: "4.5cqw 5cqw" }}>
      {stats}
    </div>
  );

  const quotes: [string, string, string][] = [
    ["上线一周，咨询量明显变多了，页面质感完全超出预期。", "王女士", "品牌主理人"],
    ["改文案换图片半天就上线了，客户都夸网站做得高级。", "李先生", "创业公司创始人"],
    ["手机上看也特别精致，细节处处见用心，强烈推荐。", "张小姐", "市场负责人"],
  ];
  const testimonials = (
    <div>
      {sectionHead("客户评价", "他们都说好")}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "2.4cqw" }}>
        {quotes.map(([q, name, role], i) => (
          <div key={name} style={{ background: cardBg, border: `1px solid ${line}`, borderRadius: "2cqw", padding: "3cqw" }}>
            <div style={{ color: ac, fontSize: "2.4cqw", letterSpacing: "0.2em" }}>★★★★★</div>
            <div style={{ fontSize: "2.45cqw", lineHeight: 1.75, marginTop: "1.6cqw" }}>“{q}”</div>
            <div style={{ display: "flex", alignItems: "center", gap: "1.6cqw", marginTop: "2.6cqw" }}>
              <span style={{ width: "5.6cqw", height: "5.6cqw", borderRadius: "50%", background: `linear-gradient(135deg, ${p.soft}, ${ac})`, display: "grid", placeItems: "center", fontSize: "2.4cqw", fontWeight: 700, color: "#fff" }}>
                {name.slice(0, 1)}
              </span>
              <span>
                <span style={{ display: "block", fontSize: "2.4cqw", fontWeight: 700 }}>{name}</span>
                <span style={{ display: "block", fontSize: "2cqw", opacity: 0.55 }}>{role} · 案例 {i + 1}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const faqs: [string, string][] = [
    ["这个模板适合我吗？", `适合${t.categoryName}相关业务，${t.tags.join("、")}等场景都能直接套用，换上你的品牌名和图片即可。`],
    ["需要会写代码吗？", "不需要。文字、图片、颜色都是改几处就能换，下载后双击打开就能预览效果。"],
    ["手机上打开效果怎么样？", "全站响应式，桌面、平板、手机三端自动适配，排版不会错乱。"],
    ["可以商用吗？", "可以。下载的模板含商用授权，用于公司官网、店铺、活动页都没问题。"],
  ];
  const faq = (
    <div>
      {sectionHead("常见问题", "你想知道的都在这里")}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.4cqw" }}>
        {faqs.map(([q, a]) => (
          <div key={q} style={{ border: `1px solid ${line}`, borderRadius: "2cqw", padding: "3cqw", background: cardBg }}>
            <div style={{ fontSize: "2.6cqw", fontWeight: 700 }}>
              <span style={{ color: ac }}>Q&nbsp;</span>
              {q}
            </div>
            <div style={{ fontSize: "2.25cqw", opacity: 0.68, marginTop: "1.2cqw", lineHeight: 1.75 }}>{a}</div>
          </div>
        ))}
      </div>
    </div>
  );

  const cta = (
    <div
      style={{
        borderRadius: "2.6cqw", padding: "6cqw", textAlign: "center",
        background: `linear-gradient(130deg, ${ac}, ${p.soft} 160%)`, color: dark ? "#171717" : "#fff",
      }}
    >
      <div style={{ fontSize: "clamp(15px,4.8cqw,44px)", fontWeight: 800 }}>{t.tagline}</div>
      <div style={{ fontSize: "2.5cqw", opacity: 0.85, marginTop: "1.6cqw" }}>
        现在就开始，把你的品牌装进这套模板里。
      </div>
      <div style={{ display: "flex", gap: "2cqw", justifyContent: "center", marginTop: "3.6cqw", flexWrap: "wrap" }}>
        <span style={{ background: "#171717", color: "#fff", borderRadius: 999, padding: "1.7cqw 4.4cqw", fontSize: "2.5cqw", fontWeight: 700 }}>
          {t.pages[t.pages.length - 1] ?? "联系我们"} →
        </span>
        <span style={{ border: "1px solid currentColor", borderRadius: 999, padding: "1.7cqw 4.4cqw", fontSize: "2.5cqw", fontWeight: 600 }}>
          {t.pages[1] ?? "了解更多"}
        </span>
      </div>
    </div>
  );

  const footer = (
    <div style={{ background: dark ? "rgba(255,255,255,0.05)" : p.ink, color: dark ? p.ink : p.bg, padding: "5.5cqw 6cqw 4cqw", marginTop: "7cqw" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1.2fr", gap: "4cqw" }}>
        <div>
          <div style={{ fontSize: "3.6cqw", fontWeight: 800, letterSpacing: "0.08em" }}>{brandName}</div>
          <div style={{ fontSize: "2.2cqw", opacity: 0.65, marginTop: "1.6cqw", lineHeight: 1.75 }}>{t.description}</div>
        </div>
        <div>
          <div style={{ fontSize: "2.5cqw", fontWeight: 700, marginBottom: "2cqw" }}>快速导航</div>
          {t.pages.map((pg) => (
            <div key={pg} style={{ fontSize: "2.3cqw", opacity: 0.7, marginBottom: "1.3cqw" }}>{pg}</div>
          ))}
        </div>
        <div>
          <div style={{ fontSize: "2.5cqw", fontWeight: 700, marginBottom: "2cqw" }}>热门标签</div>
          {t.tags.map((tag) => (
            <div key={tag} style={{ fontSize: "2.3cqw", opacity: 0.7, marginBottom: "1.3cqw" }}>{tag}</div>
          ))}
        </div>
        <div>
          <div style={{ fontSize: "2.5cqw", fontWeight: 700, marginBottom: "2cqw" }}>联系我们</div>
          <div style={{ fontSize: "2.3cqw", opacity: 0.7, lineHeight: 1.9 }}>
            电话 400-000-0000
            <br />
            邮箱 hello@example.com
            <br />
            地址 你的城市 · 你的街道 88 号
            <br />
            营业时间 周一至周日 9:00–21:00
          </div>
        </div>
      </div>
      <div style={{ borderTop: `1px solid ${dark ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.18)"}`, marginTop: "4.5cqw", paddingTop: "2.6cqw", display: "flex", justifyContent: "space-between", fontSize: "2.1cqw", opacity: 0.6 }}>
        <span>© 2026 {brandName} 版权所有</span>
        <span>{t.title} · v{t.version}</span>
      </div>
    </div>
  );

  const heroText = (align: "left" | "center") => (
    <div style={{ textAlign: align, maxWidth: align === "center" ? "80%" : undefined, margin: align === "center" ? "0 auto" : undefined }}>
      <div style={{ fontSize: "2.2cqw", letterSpacing: "0.32em", color: ac, marginBottom: "2.2cqw" }}>
        —— {t.categoryName} · {t.tags[0] ?? ""}
      </div>
      <div style={{ fontSize: "clamp(16px,6.4cqw,58px)", lineHeight: 1.18, fontWeight: 700 }}>{t.tagline}</div>
      <div style={{ fontSize: "2.6cqw", opacity: 0.72, marginTop: "2.6cqw", lineHeight: 1.8 }}>{t.description}</div>
      <div style={{ display: "flex", gap: "2cqw", marginTop: "3.8cqw", justifyContent: align === "center" ? "center" : "flex-start", flexWrap: "wrap" }}>
        <span style={{ background: p.ink, color: p.bg, borderRadius: 999, padding: "1.7cqw 4.2cqw", fontSize: "2.5cqw", fontWeight: 600 }}>
          {t.pages[1] ?? "开始探索"} →
        </span>
        <span style={{ border: `1px solid ${p.ink}`, borderRadius: 999, padding: "1.7cqw 4.2cqw", fontSize: "2.5cqw" }}>
          {t.pages[t.pages.length - 1] ?? "联系我们"}
        </span>
      </div>
      <div style={{ display: "flex", gap: "2.4cqw", marginTop: "3cqw", justifyContent: align === "center" ? "center" : "flex-start", fontSize: "2.15cqw", opacity: 0.65, flexWrap: "wrap" }}>
        <span>✓ 响应式三端适配</span>
        <span>✓ 商用授权</span>
        <span>✓ 终身更新</span>
      </div>
    </div>
  );

  const visualPanel = (
    <div
      style={{
        borderRadius: "2.4cqw", minHeight: "36cqw", position: "relative", overflow: "hidden",
        background: `radial-gradient(circle at 80% 18%, rgba(255,255,255,0.5), transparent 40%), linear-gradient(140deg, ${p.soft} 0%, ${ac} 130%)`,
      }}
    >
      <div style={{ position: "absolute", right: "-6cqw", top: "-8cqw", width: "26cqw", height: "26cqw", borderRadius: "50%", background: "rgba(255,255,255,0.35)" }} />
      <div style={{ position: "absolute", left: "6%", top: "12%", width: "34%", height: "5%", borderRadius: 999, background: "rgba(255,255,255,0.55)" }} />
      <div style={{ position: "absolute", left: "6%", top: "24%", width: "24%", height: "5%", borderRadius: 999, background: "rgba(255,255,255,0.4)" }} />
      <div style={{ position: "absolute", right: "5%", bottom: "8%", background: "rgba(255,255,255,0.9)", color: "#26221f", borderRadius: "1.6cqw", padding: "1.8cqw 2.6cqw", fontSize: "2.2cqw", fontWeight: 700 }}>
        ★ 4.9 · 3000+ 好评
      </div>
      <div style={{ position: "absolute", left: "4cqw", bottom: "4cqw", background: "rgba(255,255,255,0.92)", color: "#26221f", borderRadius: "1.8cqw", padding: "2.2cqw 3cqw" }}>
        <div style={{ fontSize: "2.6cqw", fontWeight: 700 }}>2026 新品系列</div>
        <div style={{ fontSize: "2.1cqw", opacity: 0.65 }}>查看详情 ›</div>
      </div>
    </div>
  );

  const isFormPage = /联系|预订|预约|报名|购买|查询/.test(page) && pageIndex > 0;
  const isListPage = /菜单|议程|排班|报价|归档|公告|参数|课程表/.test(page) && pageIndex > 0;

  const formBlock = (
    <div style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: "4cqw", alignItems: "start" }}>
      <div style={{ background: cardBg, border: `1px solid ${line}`, borderRadius: "2.2cqw", padding: "4cqw" }}>
        <div style={{ fontSize: "3cqw", fontWeight: 700, marginBottom: "0.8cqw" }}>在线{page}</div>
        <div style={{ fontSize: "2.25cqw", opacity: 0.62, marginBottom: "3cqw" }}>填写后我们会在 24 小时内与你联系确认。</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.2cqw" }}>
          {["您的姓名", "联系电话", "期望日期", "人数 / 数量"].map((label) => (
            <div key={label}>
              <div style={{ fontSize: "2.25cqw", marginBottom: "1cqw", opacity: 0.78 }}>{label} *</div>
              <div style={{ height: "5.6cqw", border: `1px solid ${line}`, borderRadius: "1.4cqw", background: dark ? "rgba(255,255,255,0.05)" : "#fff" }} />
            </div>
          ))}
        </div>
        <div style={{ marginTop: "2.2cqw" }}>
          <div style={{ fontSize: "2.25cqw", marginBottom: "1cqw", opacity: 0.78 }}>需求描述</div>
          <div style={{ height: "11cqw", border: `1px solid ${line}`, borderRadius: "1.4cqw", background: dark ? "rgba(255,255,255,0.05)" : "#fff" }} />
        </div>
        <span style={{ display: "inline-block", background: ac, color: dark ? "#171717" : "#fff", borderRadius: 999, padding: "1.9cqw 5cqw", fontSize: "2.6cqw", fontWeight: 700, marginTop: "3.2cqw" }}>
          提交{page} →
        </span>
      </div>
      <div style={{ display: "grid", gap: "2.4cqw" }}>
        {visualPanel}
        <div style={{ background: cardBg, border: `1px solid ${line}`, borderRadius: "2.2cqw", padding: "3.4cqw", fontSize: "2.35cqw", lineHeight: 2 }}>
          <div style={{ fontWeight: 700, fontSize: "2.7cqw" }}>联系方式</div>
          电话 400-000-0000
          <br />
          微信 {brandName}官方
          <br />
          地址 你的城市 · 你的街道 88 号
          <br />
          营业时间 周一至周日 9:00–21:00
        </div>
      </div>
    </div>
  );

  const listRows = Array.from({ length: 8 }, (_, i) => i);
  const listBlock = (
    <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "4cqw", alignItems: "start" }}>
      <div style={{ background: cardBg, border: `1px solid ${line}`, borderRadius: "2.2cqw", padding: "2cqw 4cqw" }}>
        {listRows.map((i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "3cqw", padding: "2.7cqw 0", borderBottom: i < listRows.length - 1 ? `1px solid ${line}` : "none" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "2.4cqw" }}>
              <span style={{ width: "7cqw", height: "7cqw", borderRadius: "1.6cqw", background: `linear-gradient(135deg, ${p.soft}, ${ac})`, flexShrink: 0 }} />
              <span>
                <span style={{ display: "block", fontSize: "2.7cqw", fontWeight: 600 }}>
                  {page}条目 {i + 1}
                  {i < 2 && <span style={{ marginLeft: "1.4cqw", fontSize: "1.9cqw", color: ac, border: `1px solid ${ac}`, borderRadius: 999, padding: "0.3cqw 1.4cqw" }}>推荐</span>}
                </span>
                <span style={{ display: "block", fontSize: "2.15cqw", opacity: 0.58, marginTop: "0.5cqw" }}>精选推荐 · 人气之选 · 好评如潮</span>
              </span>
            </span>
            <span style={{ textAlign: "right" }}>
              <span style={{ display: "block", color: ac, fontWeight: 800, fontSize: "2.9cqw" }}>¥{(i + 1) * 18 + 10}</span>
              <span style={{ display: "block", fontSize: "2cqw", opacity: 0.5 }}>已售 {(i + 3) * 128}</span>
            </span>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gap: "2.4cqw" }}>
        {visualPanel}
        <div style={{ background: dark ? "rgba(255,255,255,0.05)" : p.soft, borderRadius: "2.2cqw", padding: "3.4cqw" }}>
          <div style={{ fontSize: "2.7cqw", fontWeight: 700, marginBottom: "1.6cqw" }}>温馨提示</div>
          <div style={{ fontSize: "2.3cqw", opacity: 0.72, lineHeight: 1.85 }}>
            价格与排期以到店确认为准；提前预约可享专属优惠，团体订单另有折扣，详情咨询客服。
          </div>
        </div>
      </div>
    </div>
  );

  const sidebarContent = () => {
    if (pageIndex === 0) {
      return (
        <div style={{ padding: "4.5cqw 5cqw 6cqw" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "2cqw" }}>
            <div>
              <div style={{ fontSize: "clamp(14px,4.2cqw,38px)", fontWeight: 700 }}>{t.tagline}</div>
              <div style={{ fontSize: "2.3cqw", opacity: 0.6, marginTop: "0.8cqw" }}>{t.description}</div>
            </div>
            <span style={{ background: ac, color: "#fff", borderRadius: 999, padding: "1.6cqw 3.6cqw", fontSize: "2.4cqw", fontWeight: 600 }}>+ 新建项目</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "2.4cqw", margin: "3.8cqw 0" }}>
            {[
              ["¥128,400", "今日营收", "+12.5%"],
              ["3,842", "活跃用户", "+8.2%"],
              ["1,256", "新增订单", "+23.1%"],
              ["96.2%", "转化率", "+2.4%"],
            ].map(([v, label, delta]) => (
              <div key={label} style={{ background: cardBg, border: `1px solid ${line}`, borderRadius: "1.8cqw", padding: "2.8cqw" }}>
                <div style={{ fontSize: "2.15cqw", opacity: 0.6 }}>{label}</div>
                <div style={{ fontSize: "3.7cqw", fontWeight: 800, marginTop: "0.6cqw" }}>{v}</div>
                <div style={{ fontSize: "2.1cqw", color: "#16a34a", fontWeight: 600 }}>↑ {delta} 较昨日</div>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1.7fr 1fr", gap: "2.4cqw" }}>
            <div style={{ background: cardBg, border: `1px solid ${line}`, borderRadius: "1.8cqw", padding: "3cqw" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "2.5cqw", fontWeight: 700 }}>
                <span>近 8 周趋势</span>
                <span style={{ color: ac, fontSize: "2.2cqw" }}>查看报表 →</span>
              </div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: "2cqw", height: "19cqw", marginTop: "2.6cqw" }}>
                {[35, 55, 42, 70, 58, 86, 64, 95].map((h, i) => (
                  <div key={i} style={{ flex: 1, textAlign: "center" }}>
                    <div style={{ height: `${h * 0.16}cqw`, borderRadius: "0.8cqw 0.8cqw 0 0", background: i === 7 ? ac : p.soft }} />
                    <div style={{ fontSize: "1.9cqw", opacity: 0.5, marginTop: "0.8cqw" }}>W{i + 1}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: cardBg, border: `1px solid ${line}`, borderRadius: "1.8cqw", padding: "3cqw" }}>
              <div style={{ fontSize: "2.5cqw", fontWeight: 700, marginBottom: "2.2cqw" }}>待办事项</div>
              {["审核新注册用户", "导出本月报表", "更新首页横幅", "处理退款申请", "备份数据库"].map((task, i) => (
                <div key={task} style={{ display: "flex", alignItems: "center", gap: "1.8cqw", fontSize: "2.35cqw", padding: "1.5cqw 0", borderBottom: i < 4 ? `1px solid ${line}` : "none", opacity: i === 0 ? 0.5 : 1, textDecoration: i === 0 ? "line-through" : "none" }}>
                  <span style={{ width: "3cqw", height: "3cqw", borderRadius: "0.8cqw", border: `1px solid ${ac}`, background: i === 0 ? ac : "transparent", color: "#fff", display: "grid", placeItems: "center", fontSize: "2cqw" }}>{i === 0 ? "✓" : ""}</span>
                  {task}
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: cardBg, border: `1px solid ${line}`, borderRadius: "1.8cqw", padding: "3cqw", marginTop: "2.4cqw" }}>
            <div style={{ fontSize: "2.5cqw", fontWeight: 700, marginBottom: "1.8cqw" }}>最新动态</div>
            {[
              ["订单 #20261226-018 已付款", "¥2,499", "已完成"],
              ["新用户「小林」完成注册", "—", "待审核"],
              ["订单 #20261226-017 已发货", "¥899", "运输中"],
              ["系统完成每日数据备份", "—", "已完成"],
              ["订单 #20261226-016 已付款", "¥1,299", "已完成"],
            ].map(([name, amount, status]) => (
              <div key={name} style={{ display: "flex", justifyContent: "space-between", gap: "3cqw", fontSize: "2.35cqw", padding: "1.9cqw 0", borderTop: `1px solid ${line}` }}>
                <span>{name}</span>
                <span style={{ opacity: 0.65 }}>{amount}</span>
                <span style={{ color: ac, fontWeight: 600 }}>{status}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return (
      <div style={{ padding: "4.5cqw 5cqw 6cqw" }}>
        <div style={{ fontSize: "clamp(14px,4.2cqw,38px)", fontWeight: 700 }}>{page}</div>
        <div style={{ fontSize: "2.3cqw", opacity: 0.6, margin: "1cqw 0 3.6cqw" }}>
          {brandName} · {page} — 数据实时更新，支持筛选、搜索与导出。
        </div>
        <div style={{ display: "flex", gap: "2cqw", marginBottom: "3cqw", flexWrap: "wrap" }}>
          <span style={{ flex: 1, minWidth: "30cqw", border: `1px solid ${line}`, borderRadius: 999, padding: "1.7cqw 3.4cqw", fontSize: "2.3cqw", opacity: 0.55, background: cardBg }}>
            搜索{page}…
          </span>
          {["全部", "进行中", "已完成"].map((f, i) => (
            <span key={f} style={{ borderRadius: 999, padding: "1.7cqw 3.4cqw", fontSize: "2.3cqw", fontWeight: 600, background: i === 0 ? ac : cardBg, color: i === 0 ? "#fff" : undefined, border: `1px solid ${line}` }}>
              {f}
            </span>
          ))}
          <span style={{ background: p.ink, color: p.bg, borderRadius: 999, padding: "1.7cqw 3.6cqw", fontSize: "2.3cqw", fontWeight: 600 }}>+ 新增</span>
        </div>
        <div style={{ background: cardBg, border: `1px solid ${line}`, borderRadius: "1.8cqw", padding: "1cqw 3.4cqw" }}>
          {Array.from({ length: 7 }, (_, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "3cqw", fontSize: "2.4cqw", padding: "2.4cqw 0", borderBottom: i < 6 ? `1px solid ${line}` : "none" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "2.2cqw" }}>
                <span style={{ width: "5.4cqw", height: "5.4cqw", borderRadius: "50%", background: `linear-gradient(135deg, ${p.soft}, ${ac})`, display: "grid", placeItems: "center", color: "#fff", fontWeight: 700, fontSize: "2.2cqw" }}>
                  {i + 1}
                </span>
                <span>
                  <span style={{ display: "block", fontWeight: 600 }}>{page}记录 {i + 1}</span>
                  <span style={{ display: "block", fontSize: "2.05cqw", opacity: 0.55 }}>2026-12-{String(26 - i).padStart(2, "0")} 更新 · 负责人 小组 {i + 1}</span>
                </span>
              </span>
              <span style={{ fontWeight: 700 }}>¥{(i + 2) * 640}</span>
              <span style={{ color: ac, fontWeight: 600 }}>{i % 3 === 0 ? "已完成" : i % 3 === 1 ? "进行中" : "待处理"}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "3cqw", fontSize: "2.25cqw", opacity: 0.65 }}>
          <span>共 128 条记录</span>
          <span>‹ 1 2 3 … 13 ›</span>
        </div>
      </div>
    );
  };

  let body: ReactNode;
  if (t.layout === "sidebar") {
    body = (
      <div style={{ display: "grid", gridTemplateColumns: "22% 1fr", minHeight: "60cqw" }}>
        <div style={{ background: dark ? "rgba(255,255,255,0.05)" : p.ink, color: dark ? p.ink : p.bg, padding: "4cqw 3cqw" }}>
          <div style={{ fontSize: "3.2cqw", fontWeight: 800, marginBottom: "1cqw" }}>{brandName}</div>
          <div style={{ fontSize: "2cqw", opacity: 0.55, marginBottom: "4cqw" }}>{t.title}</div>
          {t.pages.map((pg, i) => (
            <div
              key={pg}
              style={{
                fontSize: "2.5cqw", padding: "1.8cqw 2.2cqw", borderRadius: "1.2cqw", marginBottom: "1.1cqw",
                background: i === pageIndex ? ac : "transparent", color: i === pageIndex ? "#fff" : undefined,
                opacity: i === pageIndex ? 1 : 0.75, fontWeight: i === pageIndex ? 700 : 400,
              }}
            >
              {pg}
            </div>
          ))}
          <div style={{ marginTop: "5cqw", background: "rgba(255,255,255,0.1)", borderRadius: "1.6cqw", padding: "2.6cqw", fontSize: "2.15cqw", lineHeight: 1.7 }}>
            <div style={{ fontWeight: 700, fontSize: "2.4cqw" }}>升级专业版</div>
            解锁全部报表与权限管理
            <div style={{ marginTop: "1.8cqw", background: ac, color: "#fff", borderRadius: 999, padding: "1.2cqw 0", textAlign: "center", fontWeight: 700 }}>立即升级</div>
          </div>
        </div>
        <div>{sidebarContent()}</div>
      </div>
    );
  } else if (pageIndex > 0) {
    body = (
      <div>
        <div style={{ padding: "5.5cqw 6cqw 0" }}>
          <div style={{ fontSize: "2.2cqw", letterSpacing: "0.3em", color: ac }}>
            {brandName} · {t.categoryName}
          </div>
          <div style={{ fontSize: "clamp(16px,5.6cqw,50px)", fontWeight: 700, margin: "1.6cqw 0 1.8cqw" }}>{page}</div>
          <div style={{ fontSize: "2.55cqw", opacity: 0.68, lineHeight: 1.8, maxWidth: "76%" }}>
            {t.description}这一页完整展示{page}的全部内容：精选条目、详细介绍与便捷入口，替换成你的真实内容即可。
          </div>
          <div style={{ display: "flex", gap: "2cqw", margin: "3.4cqw 0 5cqw", flexWrap: "wrap" }}>
            {["全部", ...t.tags].map((f, i) => (
              <span key={f} style={{ borderRadius: 999, padding: "1.4cqw 3.4cqw", fontSize: "2.3cqw", fontWeight: 600, background: i === 0 ? p.ink : cardBg, color: i === 0 ? p.bg : undefined, border: `1px solid ${line}` }}>
                {f}
              </span>
            ))}
          </div>
          {isFormPage ? formBlock : isListPage ? listBlock : cards(6, 3)}
          <div style={{ marginTop: "7cqw" }}>{features}</div>
          <div style={{ marginTop: "7cqw" }}>{testimonials}</div>
          <div style={{ marginTop: "7cqw" }}>{faq}</div>
          <div style={{ marginTop: "7cqw" }}>{cta}</div>
        </div>
        {footer}
      </div>
    );
  } else if (t.layout === "grid") {
    body = (
      <div>
        <div style={{ padding: "5.5cqw 6cqw 0" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: "5cqw", alignItems: "center" }}>
            {heroText("left")}
            {visualPanel}
          </div>
          <div style={{ marginTop: "6.5cqw" }}>
            {sectionHead("精选推荐", "热门之选", "最受欢迎的内容都在这里，点开任意一张查看详情。")}
            {cards(6, 3)}
          </div>
          <div style={{ marginTop: "7cqw" }}>{statsBand}</div>
          <div style={{ marginTop: "7cqw" }}>{features}</div>
          <div style={{ marginTop: "7cqw" }}>{testimonials}</div>
          <div style={{ marginTop: "7cqw" }}>{faq}</div>
          <div style={{ marginTop: "7cqw" }}>{cta}</div>
        </div>
        {footer}
      </div>
    );
  } else if (t.layout === "center" || t.layout === "dark") {
    body = (
      <div>
        <div style={{ padding: "7cqw 6cqw 0" }}>
          {heroText("center")}
          <div style={{ marginTop: "5.5cqw" }}>{visualPanel}</div>
          <div style={{ display: "flex", justifyContent: "center", marginTop: "5.5cqw" }}>{stats}</div>
          <div style={{ marginTop: "7cqw" }}>
            {sectionHead("精选系列", "用设计，定义日常")}
            {cards(3, 3)}
          </div>
          <div style={{ marginTop: "7cqw" }}>{features}</div>
          <div style={{ marginTop: "7cqw" }}>{testimonials}</div>
          <div style={{ marginTop: "7cqw" }}>{faq}</div>
          <div style={{ marginTop: "7cqw" }}>{cta}</div>
        </div>
        {footer}
      </div>
    );
  } else if (t.layout === "minimal") {
    body = (
      <div>
        <div style={{ padding: "7cqw 8cqw 0" }}>
          <div style={{ fontSize: "2.2cqw", letterSpacing: "0.32em", color: ac, marginBottom: "2.4cqw" }}>
            —— {t.categoryName} · {t.tags.join(" / ")}
          </div>
          <div style={{ fontSize: "clamp(18px,7cqw,62px)", fontWeight: 700, lineHeight: 1.2 }}>{t.tagline}</div>
          <div style={{ fontSize: "2.7cqw", opacity: 0.72, marginTop: "3.2cqw", maxWidth: "74%", lineHeight: 1.85 }}>
            {t.description}这里是自我介绍区：写下你的故事、擅长的事，以及为什么值得被选择。
          </div>
          <div style={{ marginTop: "4cqw" }}>{stats}</div>
          <div style={{ marginTop: "6cqw" }}>
            {t.pages.slice(1).map((pg, i) => (
              <div key={pg} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "3.2cqw 0", borderTop: `1px solid ${line}` }}>
                <span>
                  <span style={{ display: "block", fontSize: "3.2cqw", fontWeight: 600 }}>{pg}</span>
                  <span style={{ display: "block", fontSize: "2.25cqw", opacity: 0.58, marginTop: "0.7cqw" }}>
                    {featureDescs[i % featureDescs.length]}
                  </span>
                </span>
                <span style={{ color: ac, fontSize: "2.6cqw", fontWeight: 700, whiteSpace: "nowrap" }}>0{i + 1} →</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "6.5cqw" }}>
            {sectionHead("精选作品", "最近的成果")}
            {cards(3, 3)}
          </div>
          <div style={{ marginTop: "7cqw" }}>{testimonials}</div>
          <div style={{ marginTop: "7cqw" }}>{cta}</div>
        </div>
        {footer}
      </div>
    );
  } else {
    body = (
      <div>
        <div style={{ padding: "5.5cqw 6cqw 0" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: "5cqw", alignItems: "center" }}>
            <div>
              {heroText("left")}
              <div style={{ marginTop: "4.5cqw" }}>{stats}</div>
            </div>
            {visualPanel}
          </div>
          <div style={{ marginTop: "7cqw" }}>
            {sectionHead("精选系列", "用设计，定义日常", "每一个系列都经过反复打磨，只为呈现最好的状态。")}
            {cards(3, 3)}
          </div>
          <div style={{ marginTop: "7cqw" }}>{features}</div>
          <div style={{ marginTop: "7cqw" }}>
            {sectionHead("更多推荐", "人气榜单")}
            {cards(3, 3, 3)}
          </div>
          <div style={{ marginTop: "7cqw" }}>{testimonials}</div>
          <div style={{ marginTop: "7cqw" }}>{faq}</div>
          <div style={{ marginTop: "7cqw" }}>{cta}</div>
        </div>
        {footer}
      </div>
    );
  }

  return (
    <div
      className="[container-type:inline-size]"
      style={{ background: p.bg, color: p.ink, fontFamily, width: "100%", overflow: "hidden" }}
      aria-hidden
    >
      {t.layout !== "sidebar" && (
        <div
          style={{
            display: "flex", alignItems: "center", justifyContent: "space-between", gap: "3cqw",
            padding: "3.2cqw 6cqw", borderBottom: `1px solid ${line}`,
          }}
        >
          <div style={{ fontSize: "3.4cqw", fontWeight: 800, letterSpacing: "0.1em", whiteSpace: "nowrap" }}>{brandName}</div>
          <div style={{ display: "flex", gap: "3.4cqw", fontSize: "2.4cqw", whiteSpace: "nowrap", overflow: "hidden" }}>
            {t.pages.map((pg, i) => (
              <span key={pg} style={{ opacity: i === pageIndex ? 1 : 0.62, fontWeight: i === pageIndex ? 700 : 400, borderBottom: i === pageIndex ? `0.45cqw solid ${ac}` : "none", paddingBottom: "0.5cqw" }}>
                {pg}
              </span>
            ))}
          </div>
          <span style={{ background: p.ink, color: p.bg, borderRadius: 999, padding: "1.3cqw 3.4cqw", fontSize: "2.3cqw", fontWeight: 600, whiteSpace: "nowrap" }}>
            {t.pages[t.pages.length - 1] ?? "联系我们"}
          </span>
        </div>
      )}
      {body}
    </div>
  );
}

function TemplateCard({
  t,
  onOpen,
  onFavorite,
  onDownload,
}: {
  t: Template;
  onOpen: (slug: string) => void;
  onFavorite: (t: Template) => void;
  onDownload: (t: Template) => void;
}) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition hover:shadow-[0_10px_30px_rgba(0,0,0,0.10)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
        <button
          type="button"
          aria-label={`预览 ${t.title}`}
          onClick={() => onOpen(t.slug)}
          className="block h-full w-full cursor-pointer text-left"
        >
          <div className="pointer-events-none h-full overflow-hidden">
            <TemplatePreview t={t} />
          </div>
        </button>
        <div className="absolute bottom-3 left-3 flex gap-1.5">
          <TierBadge tier={t.tier} />
          {t.hot && (
            <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2 py-0.5 text-[11px] font-semibold text-orange-700">
              <Flame size={11} /> 热门
            </span>
          )}
        </div>
        <button
          type="button"
          aria-label={t.isFavorite ? `取消收藏 ${t.title}` : `收藏 ${t.title}`}
          onClick={() => onFavorite(t)}
          className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full shadow-sm transition ${
            t.isFavorite ? "bg-rose-500 text-white" : "bg-white/95 text-neutral-600 hover:text-rose-500"
          }`}
        >
          <Heart size={17} fill={t.isFavorite ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="p-4">
        <button type="button" onClick={() => onOpen(t.slug)} className="text-left">
          <h3 className="font-semibold leading-snug hover:text-violet-700">
            {t.brand} · {t.title}
          </h3>
        </button>
        <p className="mt-1 line-clamp-1 text-sm text-neutral-500">{t.tagline}</p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {t.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] font-medium text-neutral-600">
              {tag}
            </span>
          ))}
          <span className="rounded-full bg-violet-50 px-2.5 py-0.5 text-[11px] font-medium text-violet-700">{t.pages.length} 个页面</span>
        </div>
        <div className="mt-3 flex items-center justify-between text-xs text-neutral-500">
          <span>
            {t.categoryName} / {t.categoryNameEn}
          </span>
          <span className="inline-flex items-center gap-1">
            <Download size={12} /> {t.downloadCount} 次下载 · v{t.version}
          </span>
        </div>
        <div className="mt-3.5 flex gap-2">
          <button
            type="button"
            onClick={() => onOpen(t.slug)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-neutral-300 py-2 text-sm font-semibold hover:border-violet-500 hover:text-violet-700"
          >
            <Eye size={15} /> 预览
          </button>
          <button
            type="button"
            onClick={() => onDownload(t)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-neutral-900 py-2 text-sm font-semibold text-white hover:bg-neutral-700"
          >
            <Download size={15} /> 下载
          </button>
        </div>
      </div>
    </article>
  );
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-end bg-black/45 p-0 sm:place-items-center sm:p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-6 pb-safe shadow-2xl sm:rounded-3xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">{title}</h2>
          <button type="button" aria-label="关闭" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full bg-neutral-100">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function AuthModal({
  onClose,
  onAuthed,
}: {
  onClose: () => void;
  onAuthed: (token: string, user: User) => void;
}) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const submit = useMutation({
    mutationFn: async () =>
      mode === "login"
        ? await api.login({ username: username.trim(), password })
        : await api.register({ username: username.trim(), password }),
    onSuccess: (r) => onAuthed(r.token, r.user),
    onError: (e) => setError(e instanceof Error ? e.message : "操作失败，请重试"),
  });
  const handle = (e: FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return setError("请输入用户名");
    if (password.length < 6) return setError("密码至少 6 位");
    setError("");
    submit.mutate();
  };
  return (
    <Modal title={mode === "login" ? "登录 TemplateHub" : "注册 TemplateHub"} onClose={onClose}>
      <div className="mb-5 grid grid-cols-2 rounded-full bg-neutral-100 p-1 text-sm font-semibold">
        {(["login", "register"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-full py-2 ${mode === m ? "bg-neutral-900 text-white" : "text-neutral-600"}`}
          >
            {m === "login" ? "登录" : "注册"}
          </button>
        ))}
      </div>
      <form onSubmit={handle} className="space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">用户名</span>
          <input
            aria-label="用户名"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            {...FIELDS.register.username}
            placeholder="给自己起个名字"
            className="w-full rounded-xl border border-neutral-300 px-4 py-3 outline-none focus:border-violet-600"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">密码</span>
          <input
            aria-label="密码"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            {...FIELDS.register.password}
            placeholder="至少 6 位"
            className="w-full rounded-xl border border-neutral-300 px-4 py-3 outline-none focus:border-violet-600"
          />
        </label>
        {error && <p className="rounded-xl bg-rose-50 px-4 py-2.5 text-sm text-rose-700" role="alert">{error}</p>}
        <button
          type="submit"
          disabled={submit.isPending}
          className="w-full rounded-full bg-violet-700 py-3 font-semibold text-white disabled:opacity-60"
        >
          {submit.isPending ? "处理中…" : mode === "login" ? "登录" : "注册并登录"}
        </button>
        <ul className="space-y-2 rounded-2xl bg-neutral-50 px-4 py-3.5 text-sm text-neutral-600">
          {["免费模板登录即可下载", "收藏喜欢的模板，随时回看", "下载记录保存在账号里", "开通 VIP 后全部模板无限下"].map((b) => (
            <li key={b} className="flex items-center gap-2">
              <Check size={15} className="shrink-0 text-emerald-600" /> {b}
            </li>
          ))}
        </ul>
        <p className="text-center text-xs text-neutral-500">登录后可下载免费模板、收藏模板；VIP 模板需开通会员。</p>
      </form>
    </Modal>
  );
}

const VIP_PLANS = [
  { id: "month" as const, name: "月度会员", price: 29, unit: "/月", perks: ["全部 VIP 模板下载", "新模板抢先体验", "商用授权"] },
  { id: "year" as const, name: "年度会员", price: 199, unit: "/年", perks: ["全部 VIP 模板下载", "新模板抢先体验", "商用授权", "优先定制支持"], best: true },
  { id: "lifetime" as const, name: "终身会员", price: 499, unit: "一次付清", perks: ["全部 VIP 模板下载", "终身免费更新", "商用授权", "优先定制支持"] },
];

function VipPlans({ user, onPick, busy }: { user: User | null; onPick: (plan: (typeof VIP_PLANS)[number]["id"]) => void; busy: boolean }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {VIP_PLANS.map((plan) => (
        <div
          key={plan.id}
          className={`relative rounded-3xl border p-5 ${plan.best ? "border-violet-600 bg-violet-50 shadow-[0_12px_32px_rgba(109,40,217,0.15)]" : "border-neutral-200 bg-white"}`}
        >
          {plan.best && (
            <span className="absolute -top-3 left-5 rounded-full bg-violet-700 px-3 py-0.5 text-xs font-bold text-white">最受欢迎</span>
          )}
          <div className="font-semibold">{plan.name}</div>
          <div className="mt-2">
            <span className="text-3xl font-extrabold">¥{plan.price}</span>
            <span className="ml-1 text-sm text-neutral-500">{plan.unit}</span>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-neutral-600">
            {plan.perks.map((perk) => (
              <li key={perk} className="flex items-center gap-2">
                <Check size={15} className="text-emerald-600" /> {perk}
              </li>
            ))}
          </ul>
          <button
            type="button"
            disabled={busy}
            onClick={() => onPick(plan.id)}
            className={`mt-5 w-full rounded-full py-2.5 font-semibold disabled:opacity-60 ${plan.best ? "bg-violet-700 text-white" : "bg-neutral-900 text-white"}`}
          >
            {user?.isVip ? "续费" + plan.name : "开通" + plan.name}
          </button>
        </div>
      ))}
    </div>
  );
}

const DEVICE_META: Record<Device, { label: string; width: number; size: string; icon: typeof Monitor }> = {
  desktop: { label: "桌面端", width: 1120, size: "1440 × 900", icon: Monitor },
  tablet: { label: "平板端", width: 768, size: "768 × 1024", icon: Tablet },
  mobile: { label: "手机端", width: 390, size: "390 × 844", icon: Smartphone },
};

function DetailView({
  slug,
  token,
  user,
  onBack,
  onOpen,
  onFavorite,
  onDownload,
  onNeedAuth,
  notify,
}: {
  slug: string;
  token: string | undefined;
  user: User | null;
  onBack: () => void;
  onOpen: (slug: string) => void;
  onFavorite: (t: Template) => void;
  onDownload: (t: Template, opts?: { brand?: string; accent?: string }) => void;
  onNeedAuth: () => void;
  notify: (msg: string) => void;
}) {
  const detail = useQuery({
    queryKey: ["template", slug, token ?? ""],
    queryFn: () => api.getTemplate({ slug, token }),
  });
  const [device, setDevice] = useState<Device>("desktop");
  const [pageIndex, setPageIndex] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [grid, setGrid] = useState(false);
  const [autoplay, setAutoplay] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [editing, setEditing] = useState(false);
  const [brand, setBrand] = useState("");
  const [accent, setAccent] = useState("");
  const frameRef = useRef<HTMLDivElement>(null);

  const t = detail.data?.template ?? null;
  const pageCount = t?.pages.length ?? 1;

  useEffect(() => {
    setPageIndex(0);
    setBrand("");
    setAccent("");
    setEditing(false);
  }, [slug]);

  useEffect(() => {
    if (!autoplay || pageCount < 2) return;
    const id = window.setInterval(() => setPageIndex((i) => (i + 1) % pageCount), 2600);
    return () => window.clearInterval(id);
  }, [autoplay, pageCount]);

  if (detail.isPending) return <p className="px-4 py-16 text-center text-neutral-500">正在加载模板…</p>;
  if (!t)
    return (
      <div className="px-4 py-16 text-center">
        <p className="text-neutral-500">这个模板不存在。</p>
        <button type="button" onClick={onBack} className="mt-4 rounded-full bg-neutral-900 px-5 py-2.5 font-semibold text-white">
          回到模板库
        </button>
      </div>
    );

  const meta = DEVICE_META[device];
  const pageName = t.pages[pageIndex] ?? t.pages[0] ?? "首页";
  const fullscreen = () => {
    frameRef.current?.requestFullscreen?.().catch(() => notify("当前环境不支持全屏，已切换为大图预览"));
  };

  return (
    <div>
      {/* Preview top bar (matches the reference design) */}
      <div className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3">
          <button type="button" aria-label="返回模板库" onClick={onBack} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-neutral-200 hover:bg-neutral-50">
            <ChevronLeft size={20} />
          </button>
          <Logo />
          <div className="hidden h-10 w-px bg-neutral-200 lg:block" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate font-bold">
                {t.brand} · {t.title}
              </h1>
              {t.hot && <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[11px] font-semibold text-orange-700">热门</span>}
              <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[11px] font-semibold text-violet-700">响应式</span>
              <TierBadge tier={t.tier} />
            </div>
            <p className="mt-0.5 truncate text-xs text-neutral-500">
              {t.tags.join(" / ")} · v{t.version} · 最后更新 {t.updatedAt}
            </p>
          </div>
          <div className="order-3 flex w-full justify-center lg:order-none lg:w-auto lg:flex-1">
            <div className="flex rounded-full bg-neutral-100 p-1" role="group" aria-label="预览设备">
              {(Object.keys(DEVICE_META) as Device[]).map((d) => {
                const Icon = DEVICE_META[d].icon;
                return (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={device === d}
                    onClick={() => setDevice(d)}
                    className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${device === d ? "bg-neutral-900 text-white shadow" : "text-neutral-600"}`}
                  >
                    <Icon size={16} /> {DEVICE_META[d].label}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <button type="button" onClick={() => setShowCode(true)} className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 md:flex">
              <Code size={17} /> 查看代码
            </button>
            <button
              type="button"
              aria-label={t.isFavorite ? "取消收藏" : "收藏"}
              onClick={() => onFavorite(t)}
              className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium hover:bg-neutral-100 ${t.isFavorite ? "text-rose-600" : "text-neutral-700"}`}
            >
              <Heart size={17} fill={t.isFavorite ? "currentColor" : "none"} /> <span className="hidden sm:inline">收藏</span>
            </button>
            <button type="button" onClick={fullscreen} className="hidden items-center gap-1.5 rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold hover:bg-neutral-50 sm:flex">
              <Maximize size={15} /> 全屏预览
            </button>
            <button
              type="button"
              onClick={() => onDownload(t, { brand: brand || undefined, accent: accent || undefined })}
              className="flex items-center gap-1.5 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-neutral-700"
            >
              <Sparkles size={15} /> 使用此模板
            </button>
          </div>
        </div>
        <div className="border-t border-neutral-100">
          <div className="mx-auto flex max-w-[1500px] flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2 text-sm text-neutral-600">
            <button type="button" aria-label="刷新预览" onClick={() => detail.refetch()} className="grid h-8 w-8 place-items-center rounded-full hover:bg-neutral-100">
              <RefreshCw size={15} />
            </button>
            <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-neutral-100 px-4 py-1.5 sm:max-w-xl">
              <Lock size={13} className="shrink-0 text-emerald-600" />
              <span className="truncate text-[13px]">
                https://templatehub.cn/preview/{t.slug} — {meta.size}
              </span>
              <button
                type="button"
                aria-label="复制预览地址"
                className="ml-auto shrink-0"
                onClick={() => {
                  navigator.clipboard?.writeText(`https://templatehub.cn/preview/${t.slug}`).catch(() => undefined);
                  notify("预览地址已复制");
                }}
              >
                <Copy size={14} />
              </button>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <button type="button" aria-label="缩小预览" onClick={() => setZoom((z) => Math.max(50, z - 10))} className="grid h-8 w-8 place-items-center rounded-full hover:bg-neutral-100">
                <Minus size={15} />
              </button>
              <span className="w-12 text-center text-[13px] tabular-nums">{zoom}%</span>
              <button type="button" aria-label="放大预览" onClick={() => setZoom((z) => Math.min(150, z + 10))} className="grid h-8 w-8 place-items-center rounded-full hover:bg-neutral-100">
                <Plus size={15} />
              </button>
              <button type="button" onClick={() => setZoom(100)} className="hidden rounded-full border border-neutral-200 px-3 py-1 text-[13px] font-medium sm:block">
                适应宽度
              </button>
              <span className="hidden items-center gap-1.5 text-[13px] sm:flex">
                <LayoutGrid size={14} /> 栅格线
                <button
                  type="button"
                  role="switch"
                  aria-checked={grid}
                  aria-label="栅格线"
                  onClick={() => setGrid((g) => !g)}
                  className={`relative h-6 w-11 rounded-full transition ${grid ? "bg-neutral-900" : "bg-neutral-300"}`}
                >
                  <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${grid ? "left-[22px]" : "left-0.5"}`} />
                </button>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Canvas */}
      <div className="dot-canvas">
        <div className="mx-auto flex max-w-[1500px] items-start gap-4 px-3 py-5 sm:px-5">
          {/* Page thumbnails */}
          <div className="sticky top-4 hidden w-[132px] shrink-0 flex-col gap-3 rounded-3xl bg-white/85 p-2.5 shadow-sm backdrop-blur md:flex">
            {t.pages.map((pg, i) => (
              <button key={pg} type="button" onClick={() => setPageIndex(i)} aria-pressed={i === pageIndex} className="text-center">
                <span className={`block overflow-hidden rounded-xl border-2 ${i === pageIndex ? "border-violet-600 ring-4 ring-violet-100" : "border-neutral-200"}`}>
                  <span className="pointer-events-none block aspect-[4/3] overflow-hidden">
                    <TemplatePreview t={t} pageIndex={i} brand={brand} accent={accent} />
                  </span>
                </span>
                <span className={`mt-1 block text-xs ${i === pageIndex ? "font-bold text-violet-700" : "text-neutral-600"}`}>{pg}</span>
              </button>
            ))}
          </div>

          <div className="min-w-0 flex-1">
            {/* Mobile page chips */}
            <div className="mb-3 flex flex-wrap gap-2 md:hidden">
              {t.pages.map((pg, i) => (
                <button
                  key={pg}
                  type="button"
                  aria-pressed={i === pageIndex}
                  onClick={() => setPageIndex(i)}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium ${i === pageIndex ? "bg-violet-700 text-white" : "bg-white text-neutral-700 shadow-sm"}`}
                >
                  {pg}
                </button>
              ))}
            </div>

            {editing && (
              <div className="mx-auto mb-4 flex max-w-[1120px] flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl bg-white p-4 shadow-sm">
                <label className="flex items-center gap-2 text-sm font-medium">
                  品牌名
                  <input
                    aria-label="品牌名"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    {...FIELDS.downloadTemplate.brand}
                    placeholder={t.brand}
                    className="w-36 rounded-lg border border-neutral-300 px-3 py-2 outline-none focus:border-violet-600"
                  />
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">主题色</span>
                  {ACCENT_SWATCHES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      aria-label={`主题色 ${c}`}
                      aria-pressed={accent === c}
                      onClick={() => setAccent(c)}
                      className={`h-8 w-8 rounded-full border-2 ${accent === c ? "border-neutral-900 scale-110" : "border-white shadow"}`}
                      style={{ background: c }}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setBrand("");
                    setAccent("");
                  }}
                  className="text-sm font-medium text-neutral-500 hover:text-neutral-900"
                >
                  恢复默认
                </button>
                <span className="text-xs text-neutral-500">改完点「使用此模板」，下载的就是你的版本。</span>
              </div>
            )}

            <div ref={frameRef} className="overflow-auto bg-transparent">
              <div
                className="relative mx-auto overflow-hidden rounded-[22px] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.14)] transition-all duration-300"
                style={{ width: `min(100%, ${(meta.width * zoom) / 100}px)` }}
              >
                <TemplatePreview t={t} pageIndex={pageIndex} brand={brand} accent={accent} />
                {grid && <div className="grid-overlay pointer-events-none absolute inset-0" aria-hidden />}
              </div>
            </div>

            {/* Bottom pager */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pb-2">
              <span className="hidden items-center gap-2 rounded-lg bg-neutral-900 px-3 py-1.5 text-xs text-white sm:flex">
                <Monitor size={13} /> {meta.label}预览 {meta.size} · 已适配 Retina 屏幕
              </span>
              <div className="mx-auto flex items-center gap-1 rounded-full bg-neutral-900 px-2 py-1.5 text-white shadow-lg sm:mx-0">
                <button type="button" aria-label="上一页" onClick={() => setPageIndex((i) => (i - 1 + pageCount) % pageCount)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/15">
                  <ChevronLeft size={18} />
                </button>
                <span className="px-1 text-sm tabular-nums">
                  {pageIndex + 1} / {pageCount}
                </span>
                <span className="px-1 text-sm font-medium">{pageName}</span>
                <button type="button" aria-label="下一页" onClick={() => setPageIndex((i) => (i + 1) % pageCount)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/15">
                  <ChevronRight size={18} />
                </button>
                <span className="mx-1 h-5 w-px bg-white/25" />
                <button type="button" onClick={() => setAutoplay((a) => !a)} className="flex items-center gap-1.5 rounded-full px-2 py-1 text-sm hover:bg-white/15">
                  <Play size={14} /> 自动轮播
                  <span className={`relative h-5 w-9 rounded-full ${autoplay ? "bg-emerald-400" : "bg-white/30"}`}>
                    <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${autoplay ? "left-[18px]" : "left-0.5"}`} />
                  </span>
                </button>
                <button type="button" aria-label="帮助" onClick={() => notify("左侧切换页面，顶部切换设备，右侧「编辑」可改品牌名和主题色")} className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/15">
                  <HelpCircle size={17} />
                </button>
              </div>
              <span className="hidden rounded-lg bg-white/85 px-3 py-1.5 text-xs text-neutral-600 shadow-sm lg:block">
                拖动可平移画布 · 滚动查看页面
              </span>
            </div>
          </div>

          {/* Right toolbar */}
          <div className="sticky top-4 hidden w-[68px] shrink-0 flex-col items-stretch gap-1 rounded-3xl bg-white/90 p-2 shadow-sm backdrop-blur sm:flex">
            {[
              { label: "编辑", icon: PenLine, action: () => setEditing((e) => !e), active: editing },
              { label: "预览", icon: Eye, action: fullscreen, active: false },
              {
                label: "适配",
                icon: Smartphone,
                action: () => setDevice((d) => (d === "desktop" ? "tablet" : d === "tablet" ? "mobile" : "desktop")),
                active: false,
              },
              {
                label: "导出",
                icon: Download,
                action: () => onDownload(t, { brand: brand || undefined, accent: accent || undefined }),
                active: false,
              },
            ].map(({ label, icon: Icon, action, active }) => (
              <button
                key={label}
                type="button"
                onClick={action}
                aria-pressed={active}
                className={`flex flex-col items-center gap-1 rounded-2xl py-2.5 text-xs font-medium ${active ? "bg-violet-100 text-violet-800" : "text-neutral-700 hover:bg-neutral-100"}`}
              >
                <Icon size={19} /> {label}
              </button>
            ))}
            <button type="button" aria-label="更多操作" onClick={() => setShowCode(true)} className="flex flex-col items-center rounded-2xl py-2 text-neutral-500 hover:bg-neutral-100">
              <MoreHorizontal size={19} />
            </button>
          </div>
        </div>
      </div>

      {/* Detail info + related */}
      <div className="mx-auto max-w-[1200px] px-4 py-10">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="text-xl font-bold">模板介绍</h2>
            <p className="mt-3 leading-relaxed text-neutral-600">{t.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {t.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-neutral-100 px-3 py-1 text-sm text-neutral-600">
                  {tag}
                </span>
              ))}
            </div>
            <h3 className="mt-8 font-bold">包含页面</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {t.pages.map((pg, i) => (
                <button key={pg} type="button" onClick={() => setPageIndex(i)} className="rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-medium hover:border-violet-400">
                  {pg}
                </button>
              ))}
            </div>
          </div>
          <aside className="h-fit rounded-3xl border border-neutral-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="font-bold">{t.tier === "vip" ? "VIP 模板" : "免费模板"}</span>
              <TierBadge tier={t.tier} />
            </div>
            <dl className="mt-4 space-y-2.5 text-sm text-neutral-600">
              <div className="flex justify-between"><dt>分类</dt><dd className="font-medium text-neutral-900">{t.categoryName} / {t.categoryNameEn}</dd></div>
              <div className="flex justify-between"><dt>版本</dt><dd className="font-medium text-neutral-900">v{t.version}</dd></div>
              <div className="flex justify-between"><dt>最后更新</dt><dd className="font-medium text-neutral-900">{t.updatedAt}</dd></div>
              <div className="flex justify-between"><dt>下载量</dt><dd className="font-medium text-neutral-900">{t.downloadCount} 次</dd></div>
              <div className="flex justify-between"><dt>文件格式</dt><dd className="font-medium text-neutral-900">单文件 HTML</dd></div>
            </dl>
            <ul className="mt-4 space-y-1.5 border-t border-neutral-100 pt-4 text-sm text-neutral-600">
              {t.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-600" /> {f}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => onDownload(t, { brand: brand || undefined, accent: accent || undefined })}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-neutral-900 py-3 font-semibold text-white hover:bg-neutral-700"
            >
              <Download size={16} />
              {t.tier === "vip" && !user?.isVip ? "开通 VIP 后下载" : "下载模板"}
            </button>
            {!user && (
              <button type="button" onClick={onNeedAuth} className="mt-2 w-full rounded-full border border-neutral-300 py-2.5 text-sm font-semibold">
                先登录 / 注册
              </button>
            )}
          </aside>
        </div>

        {/* All pages at a glance */}
        <div className="mt-14">
          <h2 className="text-xl font-bold">页面一览</h2>
          <p className="mt-1.5 text-sm text-neutral-500">这套模板共 {t.pages.length} 个页面，点任意一页在上方大图预览，每个页面都是内容完整的长页面。</p>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {t.pages.map((pg, i) => (
              <button key={pg} type="button" onClick={() => setPageIndex(i)} aria-pressed={i === pageIndex} className="text-left">
                <span className={`block overflow-hidden rounded-2xl border-2 bg-white ${i === pageIndex ? "border-violet-600 ring-4 ring-violet-100" : "border-neutral-200 hover:border-violet-300"}`}>
                  <span className="pointer-events-none block aspect-[4/3] overflow-hidden">
                    <TemplatePreview t={t} pageIndex={i} brand={brand} accent={accent} />
                  </span>
                </span>
                <span className={`mt-2 block text-sm ${i === pageIndex ? "font-bold text-violet-700" : "font-medium text-neutral-700"}`}>
                  {i + 1}. {pg}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Feature details */}
        <div className="mt-14">
          <h2 className="text-xl font-bold">功能详解</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[...t.features, "响应式三端适配", "单文件轻量部署"].slice(0, 6).map((f, i) => (
              <div key={f} className="rounded-3xl border border-neutral-200 bg-white p-5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-100 text-sm font-extrabold text-violet-700">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-bold">{f}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-500">
                  {
                    [
                      "开箱即用的完整版块，改文案换图片就能上线，不用从零排版。",
                      "桌面、平板、手机三端自适应，任何屏幕都保持精致观感。",
                      "细节经过反复打磨，间距、字号、配色都已调到最佳状态。",
                      "结构清晰好维护，后续加页面、改内容都轻轻松松。",
                      "加载轻快，单文件部署，放到任何静态空间都能跑。",
                      "预留了表单与按钮位置，接上你的业务流程即可获客。",
                    ][i % 6]
                  }
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Steps / changelog / license */}
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          <div className="rounded-3xl border border-neutral-200 bg-white p-6">
            <h3 className="font-bold">使用步骤</h3>
            <ol className="mt-4 space-y-3.5 text-sm leading-relaxed text-neutral-600">
              <li><strong className="text-neutral-900">1. 预览确认</strong> — 上方逐页翻看，切换桌面 / 平板 / 手机检查效果。</li>
              <li><strong className="text-neutral-900">2. 改品牌色</strong> — 点右侧「编辑」，填品牌名、选主题色。</li>
              <li><strong className="text-neutral-900">3. 下载上线</strong> — 下载单文件 HTML，改文字图片后放到你的空间绑域名。</li>
            </ol>
          </div>
          <div className="rounded-3xl border border-neutral-200 bg-white p-6">
            <h3 className="font-bold">更新日志</h3>
            <ul className="mt-4 space-y-3.5 text-sm leading-relaxed text-neutral-600">
              <li><strong className="text-neutral-900">v{t.version}</strong> · {t.updatedAt} — 页面内容加厚：每页补齐版块与页脚，移动端细节优化。</li>
              <li><strong className="text-neutral-900">上一版</strong> — 新增主题色切换与品牌名定制，下载即你的版本。</li>
              <li><strong className="text-neutral-900">首发版</strong> — {t.pages.length} 个页面完整上线，响应式三端适配。</li>
            </ul>
          </div>
          <div className="rounded-3xl border border-neutral-200 bg-white p-6">
            <h3 className="font-bold">授权说明</h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-neutral-600">
              <li className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-emerald-600" /> 可用于公司官网、网店、活动页等商业项目</li>
              <li className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-emerald-600" /> 可交付给客户项目使用，可自由改版</li>
              <li className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-emerald-600" /> VIP 含终身免费更新，新版随时重下</li>
              <li className="flex gap-2"><X size={15} className="mt-0.5 shrink-0 text-rose-500" /> 不可把模板本身转售或打包再分发</li>
            </ul>
          </div>
        </div>

        {/* Detail FAQ */}
        <div className="mt-14">
          <h2 className="text-xl font-bold">常见问题</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {[
              ["下载下来是什么？", "单个 HTML 文件，包含全部页面版块。双击打开即可预览，改文字换图片后放到任何静态空间就能上线。"],
              ["能改成我的品牌吗？", "能。预览页点「编辑」填品牌名、选主题色，下载的就是你的版本；更深的改动改几处文字颜色即可。"],
              ["手机上效果怎么样？", "全站响应式，上方切到「手机端」就能直接看手机效果，排版不会错乱。"],
              [t.tier === "vip" ? "为什么要开通 VIP 才能下载？" : "免费模板有什么限制？", t.tier === "vip" ? "这是 VIP 专属模板。开通会员后全部 VIP 模板无限下载，含商用授权与终身更新。" : "登录即可免费下载使用，含商用授权；VIP 模板设计更精致、页面更完整。"],
            ].map(([q, a]) => (
              <details key={q} className="rounded-2xl border border-neutral-200 bg-white px-5 py-4">
                <summary className="cursor-pointer list-none font-bold marker:hidden">{q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-neutral-500">{a}</p>
              </details>
            ))}
          </div>
        </div>

        {(detail.data?.related.length ?? 0) > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-bold">同类模板</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {detail.data?.related.map((r) => (
                <TemplateCard key={r.slug} t={r} onOpen={onOpen} onFavorite={onFavorite} onDownload={(x) => onDownload(x)} />
              ))}
            </div>
          </div>
        )}
      </div>

      {showCode && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" role="dialog" aria-modal="true" aria-label="查看代码">
          <div className="flex max-h-[88dvh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-neutral-950 text-neutral-100 shadow-2xl">
            <div className="flex items-center justify-between px-5 py-3.5">
              <span className="flex items-center gap-2 text-sm font-semibold">
                <Code size={16} /> {t.slug}-template.html（节选）
              </span>
              <button type="button" aria-label="关闭代码" onClick={() => setShowCode(false)} className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
                <X size={17} />
              </button>
            </div>
            <pre className="overflow-auto px-5 pb-5 text-xs leading-relaxed text-emerald-200/90">{detail.data?.codePreview}</pre>
          </div>
        </div>
      )}
    </div>
  );
}

export function App() {
  const queryClient = useQueryClient();
  const [view, setView] = useState<View>({ type: "home" });
  const [token, setToken] = useState<string | undefined>(() => localStorage.getItem(TOKEN_KEY) ?? undefined);
  const [category, setCategory] = useState("all");
  const [tier, setTier] = useState<"all" | "free" | "vip">("all");
  const [sort, setSort] = useState<"featured" | "newest" | "downloads">("featured");
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [authOpen, setAuthOpen] = useState(false);
  const [vipOpen, setVipOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const notify = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(""), 3200);
  };

  const me = useQuery({ queryKey: ["me", token ?? ""], queryFn: () => api.me({ token }), enabled: !!token });
  const user: User | null = me.data?.user ?? null;

  const favoritesOnly = view.type === "favorites";
  const list = useQuery({
    queryKey: ["templates", token ?? "", category, tier, search, sort, favoritesOnly],
    queryFn: () => api.listTemplates({ token, category, tier, search, sort, favoritesOnly }),
  });
  const categories: Category[] = list.data?.categories ?? [];
  const templates = list.data?.templates ?? [];

  const downloads = useQuery({
    queryKey: ["my-downloads", token ?? ""],
    queryFn: () => api.myDownloads({ token: token ?? "" }),
    enabled: view.type === "downloads" && !!token,
  });

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["templates"] });
    queryClient.invalidateQueries({ queryKey: ["template"] });
    queryClient.invalidateQueries({ queryKey: ["my-downloads"] });
    queryClient.invalidateQueries({ queryKey: ["me"] });
  };

  const favorite = useMutation({
    mutationFn: (slug: string) => api.toggleFavorite({ token: token ?? "", slug }),
    onSuccess: (r) => {
      notify(r.isFavorite ? "已加入收藏" : "已取消收藏");
      invalidate();
    },
    onError: () => notify("收藏失败，请重试"),
  });

  const handleFavorite = (t: Template) => {
    if (!user) return setAuthOpen(true);
    favorite.mutate(t.slug);
  };

  const download = useMutation({
    mutationFn: (args: { slug: string; brand?: string; accent?: string }) =>
      api.downloadTemplate({ token, ...args }),
    onSuccess: (r) => {
      if (!r.ok) {
        if (r.reason === "login") setAuthOpen(true);
        else if (r.reason === "vip") setVipOpen(true);
        else notify("模板不存在");
        return;
      }
      const url = URL.createObjectURL(new Blob([r.html], { type: "text/html;charset=utf-8" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = r.filename;
      a.click();
      URL.revokeObjectURL(url);
      notify(`已下载 ${r.filename}，双击即可打开预览`);
      invalidate();
    },
    onError: () => notify("下载失败，请重试"),
  });

  const handleDownload = (t: Template, opts?: { brand?: string; accent?: string }) => {
    if (!user) return setAuthOpen(true);
    if (t.tier === "vip" && !user.isVip) return setVipOpen(true);
    download.mutate({ slug: t.slug, brand: opts?.brand, accent: opts?.accent });
  };

  const upgrade = useMutation({
    mutationFn: (plan: (typeof VIP_PLANS)[number]["id"]) => api.upgradeVip({ token: token ?? "", plan }),
    onSuccess: () => {
      setVipOpen(false);
      notify("VIP 已开通，全部模板随便下");
      invalidate();
    },
    onError: (e) => notify(e instanceof Error ? e.message : "开通失败，请重试"),
  });

  const pickPlan = (plan: (typeof VIP_PLANS)[number]["id"]) => {
    if (!user) {
      setVipOpen(false);
      setAuthOpen(true);
      return;
    }
    upgrade.mutate(plan);
  };

  const logout = useMutation({
    mutationFn: () => api.logout({ token: token ?? "" }),
    onSettled: () => {
      localStorage.removeItem(TOKEN_KEY);
      setToken(undefined);
      setMenuOpen(false);
      setView({ type: "home" });
      invalidate();
      notify("已退出登录");
    },
  });

  const openDetail = (slug: string) => {
    setView({ type: "detail", slug });
    window.scrollTo({ top: 0 });
  };

  const goHome = (cat = "all") => {
    setCategory(cat);
    setView({ type: "home" });
    window.scrollTo({ top: 0 });
  };

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    setSearch(searchInput.trim());
    setView({ type: "home" });
  };

  const heroStats = useMemo(
    () => [
      [`${list.data?.total ?? 0}`, "套精选模板"],
      [`${categories.length}`, "大分类"],
      [`${templates.filter((t) => t.tier === "free").length}`, "套免费下载"],
    ],
    [list.data?.total, categories.length, templates],
  );

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <SafeAreaTopScrim backgroundColor="#ffffff" />
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 pt-safe backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] items-center gap-3 px-4 py-3">
          <button type="button" onClick={() => goHome()} aria-label="回到首页">
            <Logo />
          </button>
          <nav className="ml-4 hidden items-center gap-1 text-sm font-medium md:flex" aria-label="主导航">
            <button type="button" onClick={() => goHome()} className={`rounded-full px-3.5 py-2 ${view.type === "home" ? "bg-neutral-900 text-white" : "hover:bg-neutral-100"}`}>
              全部模板
            </button>
            <button type="button" onClick={() => goHome("admin")} className="rounded-full px-3.5 py-2 hover:bg-neutral-100">
              管理后台
            </button>
            <button type="button" onClick={() => goHome("ecommerce")} className="rounded-full px-3.5 py-2 hover:bg-neutral-100">
              电商商城
            </button>
            <button type="button" onClick={() => setView({ type: "vip" })} className="flex items-center gap-1 rounded-full px-3.5 py-2 text-amber-700 hover:bg-amber-50">
              <Crown size={15} /> VIP 会员
            </button>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              aria-label="我的收藏"
              onClick={() => (user ? setView({ type: "favorites" }) : setAuthOpen(true))}
              className="grid h-10 w-10 place-items-center rounded-full border border-neutral-200 hover:bg-neutral-50"
            >
              <Heart size={18} />
            </button>
            {user ? (
              <div className="relative">
                <button
                  type="button"
                  aria-label="账号菜单"
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen((o) => !o)}
                  className="flex items-center gap-2 rounded-full border border-neutral-200 py-1.5 pl-1.5 pr-3.5 hover:bg-neutral-50"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-violet-700 text-sm font-bold text-white">
                    {user.username.slice(0, 1).toUpperCase()}
                  </span>
                  <span className="max-w-[90px] truncate text-sm font-semibold">{user.username}</span>
                  {user.isVip && <Crown size={15} className="text-amber-500" />}
                </button>
                {menuOpen && (
                  <div className="absolute right-0 top-12 w-56 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl">
                    <div className="border-b border-neutral-100 px-4 py-3">
                      <div className="font-semibold">{user.username}</div>
                      <div className="text-xs text-neutral-500">
                        {user.isVip
                          ? `VIP 有效期至 ${user.vipUntil ? new Date(user.vipUntil).toLocaleDateString("zh-CN") : ""}`
                          : "免费用户 · VIP 模板需开通会员"}
                      </div>
                    </div>
                    {[
                      { label: "我的收藏", icon: Heart, action: () => setView({ type: "favorites" }) },
                      { label: "下载记录", icon: History, action: () => setView({ type: "downloads" }) },
                      { label: user.isVip ? "续费 VIP" : "开通 VIP", icon: Crown, action: () => setView({ type: "vip" }) },
                    ].map(({ label, icon: Icon, action }) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => {
                          action();
                          setMenuOpen(false);
                        }}
                        className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm hover:bg-neutral-50"
                      >
                        <Icon size={16} /> {label}
                      </button>
                    ))}
                    <button type="button" onClick={() => logout.mutate()} className="flex w-full items-center gap-2.5 border-t border-neutral-100 px-4 py-2.5 text-left text-sm text-rose-600 hover:bg-rose-50">
                      <LogOut size={16} /> 退出登录
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button type="button" onClick={() => setAuthOpen(true)} className="whitespace-nowrap rounded-full px-3 py-2.5 text-sm font-semibold hover:bg-neutral-100">
                  登录
                </button>
                <button type="button" onClick={() => setAuthOpen(true)} className="whitespace-nowrap rounded-full bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-neutral-700">
                  免费注册
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {view.type === "detail" ? (
        <DetailView
          slug={view.slug}
          token={token}
          user={user}
          onBack={() => goHome(category)}
          onOpen={openDetail}
          onFavorite={handleFavorite}
          onDownload={handleDownload}
          onNeedAuth={() => setAuthOpen(true)}
          notify={notify}
        />
      ) : view.type === "vip" ? (
        <main className="mx-auto max-w-[1100px] px-4 py-10">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-800">
              <Crown size={15} /> TemplateHub VIP
            </span>
            <h1 className="mt-4 text-3xl font-extrabold">开通 VIP，全部模板随便下</h1>
            <p className="mx-auto mt-3 max-w-xl text-neutral-500">
              {user?.isVip
                ? `你已是 VIP，有效期至 ${user.vipUntil ? new Date(user.vipUntil).toLocaleDateString("zh-CN") : ""}，续费会自动顺延。`
                : "免费模板登录即可下载；VIP 模板包含商用授权与终身更新。"}
            </p>
          </div>
          <div className="mt-10">
            <VipPlans user={user} onPick={pickPlan} busy={upgrade.isPending} />
          </div>
          <p className="mt-6 text-center text-xs text-neutral-400">演示阶段：站长账号可直接开通体验全部功能；正式上线接入微信 / 支付宝支付后，普通用户即可自助开通。</p>
          {/* Perks */}
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["全部模板无限下载", "免费 + VIP 全部模板随便下，不限次数，下载记录永久保留。"],
              ["商用授权", "公司官网、网店、客户交付都能用，一次开通处处可用。"],
              ["终身免费更新", "模板持续迭代加厚，新版随时重新下载，不再额外收费。"],
              ["新模板抢先体验", "每周上新优先开放给 VIP，第一时间用上最新设计。"],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-3xl bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-amber-100 text-amber-700">
                  <Crown size={18} />
                </span>
                <h3 className="mt-3.5 font-bold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-500">{desc}</p>
              </div>
            ))}
          </div>

          {/* Compare */}
          <div className="mt-12 overflow-hidden rounded-3xl bg-white shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
            <h2 className="px-6 pt-6 text-xl font-extrabold">免费用户 vs VIP 会员</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead>
                  <tr className="border-y border-neutral-100 bg-neutral-50 text-neutral-500">
                    <th className="px-6 py-3 font-semibold">权益</th>
                    <th className="px-6 py-3 font-semibold">免费用户</th>
                    <th className="px-6 py-3 font-semibold text-amber-700">VIP 会员</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {[
                    ["在线预览全部模板", "✓", "✓"],
                    ["下载免费模板", "✓", "✓"],
                    ["下载 VIP 模板", "—", "✓ 无限次"],
                    ["改品牌名 / 主题色后下载", "✓", "✓"],
                    ["商用授权", "免费模板可用", "全部模板可用"],
                    ["模板更新", "—", "终身免费更新"],
                    ["新模板抢先体验", "—", "✓"],
                    ["优先定制支持", "—", "✓"],
                  ].map(([perk, free, vip]) => (
                    <tr key={perk}>
                      <td className="px-6 py-3.5 font-medium">{perk}</td>
                      <td className="px-6 py-3.5 text-neutral-500">{free}</td>
                      <td className="px-6 py-3.5 font-semibold text-amber-700">{vip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* VIP FAQ */}
          <div className="mx-auto mt-12 max-w-[760px]">
            <h2 className="text-center text-xl font-extrabold">会员常见问题</h2>
            <div className="mt-6 space-y-3">
              {[
                ["开通后能下载多少模板？", "不限数量、不限次数。会员有效期内，全部免费与 VIP 模板都可以下载，下载记录保存在账号里。"],
                ["续费会覆盖剩余时间吗？", "不会。续费时长会自动顺延到现有到期日之后，放心提前续。"],
                ["下载的模板能商用吗？", "能。VIP 下载含商用授权，可用于公司官网、网店、活动页和客户项目交付；不可转售模板本身。"],
                ["会员到期后下载过的模板还能用吗？", "能。已经下载的模板可以继续使用；到期后只是不能再下载新的 VIP 模板和更新版本。"],
              ].map(([q, a]) => (
                <details key={q} className="rounded-2xl bg-white px-5 py-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                  <summary className="cursor-pointer list-none font-bold marker:hidden">{q}</summary>
                  <p className="mt-2 leading-relaxed text-neutral-500">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </main>
      ) : view.type === "downloads" ? (
        <main className="mx-auto max-w-[900px] px-4 py-10">
          <h1 className="text-2xl font-extrabold">下载记录</h1>
          {downloads.isPending ? (
            <p className="mt-6 text-neutral-500">加载中…</p>
          ) : (downloads.data?.downloads.length ?? 0) === 0 ? (
            <div className="mt-8 rounded-3xl bg-white p-10 text-center text-neutral-500">
              还没有下载过模板。
              <button type="button" onClick={() => goHome()} className="mx-auto mt-4 flex items-center gap-1.5 rounded-full bg-neutral-900 px-5 py-2.5 font-semibold text-white">
                去挑模板 <ArrowRight size={15} />
              </button>
            </div>
          ) : (
            <ul className="mt-6 divide-y divide-neutral-100 overflow-hidden rounded-3xl bg-white">
              {downloads.data?.downloads.map((d) => (
                <li key={d.id} className="flex items-center gap-3 px-5 py-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-100 text-violet-700">
                    <Download size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-semibold">
                      {d.brand} · {d.title}
                    </div>
                    <div className="text-xs text-neutral-500">{new Date(d.at).toLocaleString("zh-CN")}</div>
                  </div>
                  <button type="button" onClick={() => openDetail(d.slug)} className="rounded-full border border-neutral-200 px-4 py-2 text-sm font-medium hover:bg-neutral-50">
                    再次预览
                  </button>
                </li>
              ))}
            </ul>
          )}
          {templates.filter((t) => t.hot).length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl font-extrabold">热门模板推荐</h2>
              <p className="mt-1.5 text-sm text-neutral-500">大家都在下载的模板，看看有没有你需要的。</p>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {templates.filter((t) => t.hot).slice(0, 4).map((t) => (
                  <TemplateCard key={t.slug} t={t} onOpen={openDetail} onFavorite={handleFavorite} onDownload={(x) => handleDownload(x)} />
                ))}
              </div>
            </div>
          )}
        </main>
      ) : (
        <main>
          {/* Hero */}
          {!favoritesOnly && (
          <section className="border-b border-neutral-200 bg-white">
            <div className="mx-auto max-w-[1400px] px-4 pb-10 pt-10 text-center sm:pt-14">
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
                好模板，<span className="text-violet-700">一眼挑中</span>
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-neutral-500">
                企业官网、商城、后台、博客……{categories.length} 大分类全覆盖。先在线预览桌面 / 平板 / 手机效果，满意再下载，单文件 HTML 改改就能上线。
              </p>
              <form onSubmit={submitSearch} className="mx-auto mt-7 flex max-w-2xl items-center gap-2 rounded-full border border-neutral-300 bg-white p-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.06)] focus-within:border-violet-600">
                <Search size={19} className="ml-3 shrink-0 text-neutral-400" />
                <input
                  aria-label="搜索模板"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  {...FIELDS.listTemplates.search}
                  placeholder="搜模板：家居、后台、商城、简历…"
                  className="min-w-0 flex-1 bg-transparent py-2 outline-none"
                />
                {search && (
                  <button
                    type="button"
                    aria-label="清除搜索"
                    onClick={() => {
                      setSearch("");
                      setSearchInput("");
                    }}
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-neutral-100"
                  >
                    <X size={15} />
                  </button>
                )}
                <button type="submit" className="shrink-0 rounded-full bg-violet-700 px-6 py-2.5 font-semibold text-white hover:bg-violet-800">
                  搜索
                </button>
              </form>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm">
                <span className="text-neutral-400">热门：</span>
                {["家居", "管理后台", "商城", "落地页", "简历", "博客"].map((kw) => (
                  <button
                    key={kw}
                    type="button"
                    onClick={() => {
                      setSearchInput(kw);
                      setSearch(kw);
                    }}
                    className="rounded-full bg-neutral-100 px-3 py-1 font-medium text-neutral-600 hover:bg-violet-100 hover:text-violet-800"
                  >
                    {kw}
                  </button>
                ))}
              </div>
              <div className="mx-auto mt-8 flex max-w-lg justify-center gap-10">
                {heroStats.map(([v, label]) => (
                  <div key={label}>
                    <div className="text-2xl font-extrabold">{v}</div>
                    <div className="text-xs text-neutral-500">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
          )}

          {/* Catalog */}
          <section className="mx-auto flex max-w-[1400px] items-start gap-6 px-4 py-8">
            {/* Category sidebar */}
            <aside className="sticky top-24 hidden w-60 shrink-0 rounded-3xl bg-white p-3 lg:block" aria-label="模板分类">
              <h2 className="px-3 pb-2 pt-1 text-sm font-bold text-neutral-500">模板分类</h2>
              <button
                type="button"
                aria-pressed={category === "all" && !favoritesOnly}
                onClick={() => goHome("all")}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm ${category === "all" && !favoritesOnly ? "bg-violet-100 font-bold text-violet-900" : "hover:bg-neutral-50"}`}
              >
                <span>全部模板</span>
                <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs text-neutral-500">{list.data?.total ?? 0}</span>
              </button>
              {categories.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  aria-pressed={category === c.slug && !favoritesOnly}
                  onClick={() => goHome(c.slug)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm ${category === c.slug && !favoritesOnly ? "bg-violet-100 font-bold text-violet-900" : "hover:bg-neutral-50"}`}
                >
                  <span>
                    {c.nameEn} <span className="text-neutral-400">{c.name}</span>
                  </span>
                  <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs text-neutral-500">{c.count}</span>
                </button>
              ))}
            </aside>

            <div className="min-w-0 flex-1">
              {favoritesOnly && (
                <div className="mb-5">
                  <h1 className="text-2xl font-extrabold">我的收藏</h1>
                  <p className="mt-1.5 text-sm text-neutral-500">
                    你收藏的模板都在这里，共 {templates.length} 套。点预览逐页看效果，满意直接下载。
                  </p>
                </div>
              )}
              {/* Mobile category chips */}
              <div className="mb-4 flex flex-wrap gap-2 lg:hidden">
                <button
                  type="button"
                  onClick={() => goHome("all")}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium ${category === "all" && !favoritesOnly ? "bg-violet-700 text-white" : "bg-white shadow-sm"}`}
                >
                  全部
                </button>
                {categories.map((c) => (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => goHome(c.slug)}
                    className={`rounded-full px-3.5 py-1.5 text-sm font-medium ${category === c.slug && !favoritesOnly ? "bg-violet-700 text-white" : "bg-white shadow-sm"}`}
                  >
                    {c.name} {c.count}
                  </button>
                ))}
              </div>

              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-1.5 text-sm text-neutral-500">
                  <SlidersHorizontal size={15} />
                  {list.isPending ? "加载中…" : `共 ${templates.length} 套模板`}
                  {search && ` · 搜索「${search}」`}
                </span>
                <div className="ml-auto flex items-center gap-2">
                  <div className="flex rounded-full bg-white p-1 shadow-sm" role="group" aria-label="免费或 VIP">
                    {(
                      [
                        ["all", "全部"],
                        ["free", "免费"],
                        ["vip", "VIP"],
                      ] as const
                    ).map(([v, label]) => (
                      <button
                        key={v}
                        type="button"
                        aria-pressed={tier === v}
                        onClick={() => setTier(v)}
                        className={`rounded-full px-3.5 py-1.5 text-sm font-medium ${tier === v ? "bg-neutral-900 text-white" : "text-neutral-600"}`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <label className="sr-only" htmlFor="sort-select">
                    排序方式
                  </label>
                  <select
                    id="sort-select"
                    value={sort}
                    onChange={(e) => setSort(e.target.value as typeof sort)}
                    className="rounded-full bg-white px-3.5 py-2 text-sm font-medium shadow-sm outline-none"
                  >
                    <option value="featured">综合推荐</option>
                    <option value="newest">最新上架</option>
                    <option value="downloads">下载最多</option>
                  </select>
                </div>
              </div>

              {list.isPending ? (
                <p className="py-16 text-center text-neutral-500">正在加载模板…</p>
              ) : templates.length === 0 ? (
                <div className="rounded-3xl bg-white p-12 text-center text-neutral-500">
                  {favoritesOnly ? "还没有收藏的模板，点模板卡片右上角的爱心就能收藏。" : "没找到符合条件的模板，换个关键词或分类试试。"}
                  <button type="button" onClick={() => goHome("all")} className="mx-auto mt-4 block rounded-full bg-neutral-900 px-5 py-2.5 font-semibold text-white">
                    看全部模板
                  </button>
                </div>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {templates.map((t) => (
                    <TemplateCard key={t.slug} t={t} onOpen={openDetail} onFavorite={handleFavorite} onDownload={(x) => handleDownload(x)} />
                  ))}
                </div>
              )}

              {/* VIP band */}
              {!favoritesOnly && (
                <section className="mt-12 rounded-[28px] bg-neutral-950 p-6 text-white sm:p-10">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="flex items-center gap-2 text-2xl font-extrabold">
                        <Crown className="text-amber-400" /> VIP 会员，全部模板随便下
                      </h2>
                      <p className="mt-2 text-neutral-400">月度 ¥29 · 年度 ¥199 · 终身 ¥499，含商用授权与持续更新。</p>
                    </div>
                    <button type="button" onClick={() => setView({ type: "vip" })} className="flex items-center gap-1.5 rounded-full bg-amber-400 px-6 py-3 font-bold text-neutral-950 hover:bg-amber-300">
                      查看会员方案 <ArrowRight size={16} />
                    </button>
                  </div>
                </section>
              )}
            </div>
          </section>
          {!favoritesOnly && (
            <>
              {/* Category showcase */}
              <section className="border-t border-neutral-200 bg-white">
                <div className="mx-auto max-w-[1400px] px-4 py-12">
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <h2 className="text-2xl font-extrabold">按分类找模板</h2>
                      <p className="mt-1.5 text-neutral-500">{categories.length} 大分类，官网、商城、后台、博客全都有，点一个分类直接看。</p>
                    </div>
                    <button type="button" onClick={() => goHome("all")} className="flex items-center gap-1.5 rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-semibold hover:border-violet-500 hover:text-violet-700">
                      看全部模板 <ArrowRight size={15} />
                    </button>
                  </div>
                  <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                    {categories.map((c) => (
                      <button
                        key={c.slug}
                        type="button"
                        onClick={() => goHome(c.slug)}
                        className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 text-left transition hover:border-violet-400 hover:bg-violet-50"
                      >
                        <span className="block font-bold">{c.name}</span>
                        <span className="mt-0.5 block text-xs text-neutral-500">{c.nameEn}</span>
                        <span className="mt-2.5 inline-block rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-violet-700 shadow-sm">
                          {c.count} 套模板
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              {/* How it works */}
              <section className="mx-auto max-w-[1400px] px-4 py-12">
                <h2 className="text-center text-2xl font-extrabold">三步，把网站开起来</h2>
                <p className="mx-auto mt-2 max-w-xl text-center text-neutral-500">不用写代码，不用请设计师。挑中、下载、改字换图，今天就能上线。</p>
                <div className="mt-9 grid gap-5 md:grid-cols-3">
                  {[
                    ["01", "挑模板，先预览", "每个模板都能在线看桌面、平板、手机三种效果，每个页面都能逐页翻看，满意了再下载，不花冤枉钱。"],
                    ["02", "改品牌，换主题色", "在预览页点「编辑」，填上你的品牌名、选一个主题色，下载下来的就是你的专属版本。"],
                    ["03", "下载上线", "单文件 HTML，双击就能打开预览；放到 GitHub Pages、云服务器或任何静态空间，绑上域名即可访问。"],
                  ].map(([num, title, desc]) => (
                    <div key={num} className="rounded-3xl bg-white p-7 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                      <div className="text-4xl font-extrabold text-violet-200">{num}</div>
                      <h3 className="mt-3 text-lg font-bold">{title}</h3>
                      <p className="mt-2 leading-relaxed text-neutral-500">{desc}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    ["响应式三端适配", "桌面、平板、手机自动排版，任何屏幕都精致。"],
                    ["单文件轻量部署", "一个 HTML 文件搞定，不用装环境、不用配数据库。"],
                    ["商用授权", "公司官网、店铺、活动页都能用，不用担心版权。"],
                    ["持续上新更新", "新模板不断上架，老模板持续迭代，VIP 终身免费更新。"],
                  ].map(([title, desc]) => (
                    <div key={title} className="flex gap-3 rounded-3xl bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                        <Check size={17} />
                      </span>
                      <span>
                        <span className="block font-bold">{title}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-neutral-500">{desc}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* FAQ */}
              <section className="border-t border-neutral-200 bg-white">
                <div className="mx-auto max-w-[860px] px-4 py-12">
                  <h2 className="text-center text-2xl font-extrabold">常见问题</h2>
                  <div className="mt-8 space-y-3">
                    {[
                      ["免费模板和 VIP 模板有什么区别？", "免费模板登录后即可下载使用；VIP 模板设计更精致、页面更完整，开通会员后全部无限下载，含商用授权与终身更新。"],
                      ["下载下来是什么文件？需要服务器吗？", "下载的是单个 HTML 文件，双击就能在浏览器打开预览。正式上线时把它放到 GitHub Pages、云服务器或任何静态托管空间，再绑上你的域名即可。"],
                      ["不会写代码能用吗？", "能。预览页可以先改品牌名和主题色；下载后改文字、换图片都是改几处的事。想深度定制，代码结构清晰，交给任何前端都能接手。"],
                      ["可以商用吗？", "可以。模板含商用授权，用于公司官网、网店、活动落地页、客户项目交付都没问题；但不能把模板本身转售或打包再分发。"],
                      ["开通 VIP 后怎么下载？", "登录账号开通 VIP 后，任意 VIP 模板点「下载」即可，下载记录会保存在你的账号里，随时可以再次预览和下载。"],
                      ["没有我想要的分类怎么办？", "分类还在持续扩充中。先看看相近分类的模板，改个品牌名和配色往往就能用；也可以开通 VIP 后联系站长提需求，优先安排上新。"],
                    ].map(([q, a]) => (
                      <details key={q} className="group rounded-2xl border border-neutral-200 bg-neutral-50 px-5 py-4">
                        <summary className="cursor-pointer list-none font-bold marker:hidden">{q}</summary>
                        <p className="mt-2 leading-relaxed text-neutral-500">{a}</p>
                      </details>
                    ))}
                  </div>
                  <div className="mt-10 rounded-[28px] bg-violet-700 p-8 text-center text-white sm:p-10">
                    <h3 className="text-2xl font-extrabold">还没挑中？先免费下载一套试试</h3>
                    <p className="mx-auto mt-2 max-w-lg text-violet-200">注册登录即可下载免费模板，改上你的品牌名，十分钟看到自己的网站长什么样。</p>
                    <button
                      type="button"
                      onClick={() => (user ? goHome("all") : setAuthOpen(true))}
                      className="mt-6 rounded-full bg-white px-7 py-3 font-bold text-violet-800 hover:bg-violet-50"
                    >
                      {user ? "去挑模板" : "免费注册，开始下载"}
                    </button>
                  </div>
                </div>
              </section>
            </>
          )}
        </main>
      )}

      <footer className="border-t border-neutral-200 bg-white pb-safe">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-500">
              企业官网、商城、后台、博客……{categories.length} 大分类精选模板，先在线预览每个页面，满意再下载，单文件 HTML 改改就能上线。
            </p>
            <button type="button" onClick={() => setView({ type: "vip" })} className="mt-5 flex items-center gap-1.5 rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-bold text-white hover:bg-neutral-800">
              <Crown size={15} className="text-amber-400" /> 开通 VIP，全部随便下
            </button>
          </div>
          <nav aria-label="页脚模板分类">
            <h3 className="font-bold">热门分类</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-500">
              {categories.slice(0, 8).map((c) => (
                <li key={c.slug}>
                  <button type="button" onClick={() => goHome(c.slug)} className="hover:text-violet-700">
                    {c.name}模板 <span className="text-neutral-400">· {c.count} 套</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="页脚快速入口">
            <h3 className="font-bold">快速入口</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-500">
              <li><button type="button" onClick={() => goHome("all")} className="hover:text-violet-700">全部模板</button></li>
              <li><button type="button" onClick={() => { setTier("free"); goHome("all"); }} className="hover:text-violet-700">免费模板</button></li>
              <li><button type="button" onClick={() => { setTier("vip"); goHome("all"); }} className="hover:text-violet-700">VIP 模板</button></li>
              <li><button type="button" onClick={() => setView({ type: "vip" })} className="hover:text-violet-700">VIP 会员方案</button></li>
              <li><button type="button" onClick={() => (user ? setView({ type: "favorites" }) : setAuthOpen(true))} className="hover:text-violet-700">我的收藏</button></li>
              <li><button type="button" onClick={() => (user ? setView({ type: "downloads" }) : setAuthOpen(true))} className="hover:text-violet-700">下载记录</button></li>
            </ul>
          </nav>
          <div>
            <h3 className="font-bold">使用指南</h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-neutral-500">
              <li>1. 挑模板，逐页预览桌面 / 平板 / 手机效果</li>
              <li>2. 点「编辑」改品牌名与主题色</li>
              <li>3. 下载单文件 HTML，改字换图后上线</li>
              <li className="pt-1 text-neutral-400">做大了再绑专属域名 templatehub.cn</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-neutral-100">
          <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-2 px-4 py-5 text-xs text-neutral-400">
            <span>© 2026 TemplateHub 模板库 · 预览、收藏、下载、VIP 一站搞定</span>
            <span>共 {list.data?.total ?? 0} 套模板 · {categories.length} 大分类 · 持续上新中</span>
          </div>
        </div>
      </footer>

      {authOpen && (
        <AuthModal
          onClose={() => setAuthOpen(false)}
          onAuthed={(tok, u) => {
            localStorage.setItem(TOKEN_KEY, tok);
            setToken(tok);
            setAuthOpen(false);
            notify(`欢迎，${u.username}`);
            invalidate();
          }}
        />
      )}
      {vipOpen && (
        <Modal title="开通 VIP 下载此模板" onClose={() => setVipOpen(false)}>
          <p className="mb-5 text-sm text-neutral-500">这是 VIP 专属模板。开通会员后，全部 VIP 模板无限下载，含商用授权。</p>
          <div className="space-y-3">
            {VIP_PLANS.map((plan) => (
              <button
                key={plan.id}
                type="button"
                disabled={upgrade.isPending}
                onClick={() => pickPlan(plan.id)}
                className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left disabled:opacity-60 ${plan.best ? "border-violet-600 bg-violet-50" : "border-neutral-200 hover:bg-neutral-50"}`}
              >
                <span>
                  <span className="font-bold">{plan.name}</span>
                  {plan.best && <span className="ml-2 rounded-full bg-violet-700 px-2 py-0.5 text-[11px] font-bold text-white">最受欢迎</span>}
                  <span className="block text-xs text-neutral-500">{plan.perks.join(" · ")}</span>
                </span>
                <span className="text-xl font-extrabold">
                  ¥{plan.price}
                  <span className="text-xs font-medium text-neutral-500">{plan.unit}</span>
                </span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-neutral-400">演示阶段：站长账号可直接开通体验；正式支付接入后开放自助开通。</p>
        </Modal>
      )}
      {notice && (
        <div className="fixed bottom-safe-offset-6 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-neutral-900 px-5 py-3 text-sm font-medium text-white shadow-2xl" role="status">
          {notice}
        </div>
      )}
    </div>
  );
}
