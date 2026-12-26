"""TemplateHub backend: FastAPI + SQLite.

Run: uvicorn main:app --host 127.0.0.1 --port 8000
Env: ADMIN_USERNAME, DATABASE_PATH, TEMPLATES_DIR, CORS_ORIGINS
"""
import hashlib
import hmac
import html as html_lib
import json
import os
import secrets
import sqlite3
import time
import io
import zipfile
from pathlib import Path

from fastapi import Depends, FastAPI, Header, HTTPException, Query
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, HTMLResponse, Response
from pydantic import BaseModel, Field

BASE = Path(__file__).resolve().parent
ROOT = BASE.parent.parent  # templatehub-git-ready/
DB_PATH = Path(os.environ.get("DATABASE_PATH", BASE / "templatehub.db"))
TEMPLATES_DIR = Path(os.environ.get("TEMPLATES_DIR", ROOT / "templates"))
ADMIN_USERNAME = os.environ.get("ADMIN_USERNAME", "").strip()

FLAGSHIP = {
    "nova-home", "apex-consult", "dashpro", "shopwave", "savor",
    "medcare", "pulse-landing", "agencyx", "estatehub", "blogmag",
}

_catalog = json.loads((BASE / "catalog.json").read_text(encoding="utf-8"))
CATEGORIES = _catalog["categories"]
TEMPLATES = _catalog["templates"]
BY_SLUG = {t["slug"]: t for t in TEMPLATES}
CAT_NAME = {c["slug"]: c["name"] for c in CATEGORIES}

app = FastAPI(title="TemplateHub API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in os.environ.get(
        "CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173").split(",") if o.strip()],
    allow_methods=["*"],
    allow_headers=["*"],
)


def db() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    with db() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS users(
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              username TEXT UNIQUE NOT NULL,
              password_hash TEXT NOT NULL,
              salt TEXT NOT NULL,
              vip_until INTEGER,
              created_at INTEGER NOT NULL);
            CREATE TABLE IF NOT EXISTS sessions(
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              user_id INTEGER NOT NULL,
              token_hash TEXT UNIQUE NOT NULL,
              created_at INTEGER NOT NULL);
            CREATE TABLE IF NOT EXISTS favorites(
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              user_id INTEGER NOT NULL,
              slug TEXT NOT NULL,
              created_at INTEGER NOT NULL,
              UNIQUE(user_id, slug));
            CREATE TABLE IF NOT EXISTS downloads(
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              user_id INTEGER NOT NULL,
              slug TEXT NOT NULL,
              created_at INTEGER NOT NULL);
            """
        )


init_db()


def hash_password(password: str, salt: str) -> str:
    return hashlib.pbkdf2_hmac("sha256", password.encode(), bytes.fromhex(salt), 200_000).hex()


def now_ms() -> int:
    return int(time.time() * 1000)


def is_admin(user: sqlite3.Row) -> bool:
    if ADMIN_USERNAME:
        return user["username"] == ADMIN_USERNAME
    with db() as conn:
        first = conn.execute("SELECT MIN(id) AS id FROM users").fetchone()["id"]
    return user["id"] == first


def public_user(user: sqlite3.Row) -> dict:
    vip_until = user["vip_until"] if user["vip_until"] and user["vip_until"] > now_ms() else None
    return {
        "id": user["id"],
        "username": user["username"],
        "isVip": vip_until is not None,
        "vipUntil": vip_until,
        "isAdmin": is_admin(user),
        "createdAt": user["created_at"],
    }


def current_user(authorization: str | None = Header(default=None)) -> sqlite3.Row | None:
    if not authorization or not authorization.startswith("Bearer "):
        return None
    token_hash = hashlib.sha256(authorization[7:].encode()).hexdigest()
    with db() as conn:
        return conn.execute(
            "SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=?",
            (token_hash,),
        ).fetchone()


def require_user(user=Depends(current_user)) -> sqlite3.Row:
    if user is None:
        raise HTTPException(401, "请先登录")
    return user


def require_admin(user=Depends(require_user)) -> sqlite3.Row:
    if not is_admin(user):
        raise HTTPException(403, "仅站长可操作")
    return user


def make_session(user_id: int) -> str:
    token = secrets.token_urlsafe(32)
    with db() as conn:
        conn.execute(
            "INSERT INTO sessions(user_id, token_hash, created_at) VALUES(?,?,?)",
            (user_id, hashlib.sha256(token.encode()).hexdigest(), now_ms()),
        )
    return token


class AuthIn(BaseModel):
    username: str = Field(min_length=2, max_length=32)
    password: str = Field(min_length=6, max_length=128)


class GrantVipIn(BaseModel):
    username: str
    days: int = Field(default=365, ge=1, le=3650)


@app.get("/api/health")
def health():
    return {"ok": True, "templates": len(TEMPLATES), "categories": len(CATEGORIES)}


@app.post("/api/auth/register")
def register(body: AuthIn):
    username = body.username.strip()
    salt = secrets.token_hex(16)
    try:
        with db() as conn:
            cur = conn.execute(
                "INSERT INTO users(username,password_hash,salt,created_at) VALUES(?,?,?,?)",
                (username, hash_password(body.password, salt), salt, now_ms()),
            )
            user_id = cur.lastrowid
    except sqlite3.IntegrityError:
        raise HTTPException(409, "用户名已被注册")
    with db() as conn:
        user = conn.execute("SELECT * FROM users WHERE id=?", (user_id,)).fetchone()
    return {"token": make_session(user_id), "user": public_user(user)}


@app.post("/api/auth/login")
def login(body: AuthIn):
    with db() as conn:
        user = conn.execute("SELECT * FROM users WHERE username=?", (body.username.strip(),)).fetchone()
    if user is None or not hmac.compare_digest(
        hash_password(body.password, user["salt"]), user["password_hash"]
    ):
        raise HTTPException(401, "用户名或密码不正确")
    return {"token": make_session(user["id"]), "user": public_user(user)}


@app.post("/api/auth/logout")
def logout(authorization: str | None = Header(default=None), user=Depends(require_user)):
    token_hash = hashlib.sha256(authorization[7:].encode()).hexdigest()
    with db() as conn:
        conn.execute("DELETE FROM sessions WHERE token_hash=?", (token_hash,))
    return {"ok": True}


@app.get("/api/auth/me")
def me(user=Depends(current_user)):
    return {"user": public_user(user) if user else None}


def decorate(t: dict, user) -> dict:
    favs, counts = set(), {}
    with db() as conn:
        for row in conn.execute("SELECT slug, COUNT(*) c FROM downloads GROUP BY slug"):
            counts[row["slug"]] = row["c"]
        if user:
            favs = {r["slug"] for r in conn.execute(
                "SELECT slug FROM favorites WHERE user_id=?", (user["id"],))}
    return {
        **t,
        "categoryName": CAT_NAME.get(t["category"], t["category"]),
        "flagship": t["slug"] in FLAGSHIP,
        "downloadCount": counts.get(t["slug"], 0),
        "isFavorite": t["slug"] in favs,
    }


@app.get("/api/categories")
def categories():
    counts = {}
    for t in TEMPLATES:
        counts[t["category"]] = counts.get(t["category"], 0) + 1
    return {"categories": [{**c, "count": counts.get(c["slug"], 0)} for c in CATEGORIES]}


@app.get("/api/templates")
def list_templates(
    category: str = "all",
    tier: str = Query("all", pattern="^(all|free|vip)$"),
    q: str = "",
    user=Depends(current_user),
):
    items = TEMPLATES
    if category != "all":
        items = [t for t in items if t["category"] == category]
    if tier != "all":
        items = [t for t in items if t["tier"] == tier]
    if q.strip():
        needle = q.strip().lower()
        items = [t for t in items if needle in (
            t["title"] + t["brand"] + t["description"] + " ".join(t["tags"])).lower()]
    return {"total": len(items), "templates": [decorate(t, user) for t in items]}


@app.get("/api/templates/{slug}")
def template_detail(slug: str, user=Depends(current_user)):
    t = BY_SLUG.get(slug)
    if not t:
        raise HTTPException(404, "模板不存在")
    related = [x for x in TEMPLATES if x["category"] == t["category"] and x["slug"] != slug][:4]
    return {"template": decorate(t, user), "related": [decorate(x, user) for x in related]}


@app.post("/api/templates/{slug}/favorite")
def toggle_favorite(slug: str, user=Depends(require_user)):
    if slug not in BY_SLUG:
        raise HTTPException(404, "模板不存在")
    with db() as conn:
        row = conn.execute(
            "SELECT id FROM favorites WHERE user_id=? AND slug=?", (user["id"], slug)).fetchone()
        if row:
            conn.execute("DELETE FROM favorites WHERE id=?", (row["id"],))
            return {"isFavorite": False}
        conn.execute(
            "INSERT INTO favorites(user_id,slug,created_at) VALUES(?,?,?)",
            (user["id"], slug, now_ms()))
    return {"isFavorite": True}


@app.get("/api/my/favorites")
def my_favorites(user=Depends(require_user)):
    with db() as conn:
        slugs = [r["slug"] for r in conn.execute(
            "SELECT slug FROM favorites WHERE user_id=? ORDER BY id DESC", (user["id"],))]
    return {"templates": [decorate(BY_SLUG[s], user) for s in slugs if s in BY_SLUG]}


@app.get("/api/my/downloads")
def my_downloads(user=Depends(require_user)):
    with db() as conn:
        rows = conn.execute(
            "SELECT slug, created_at FROM downloads WHERE user_id=? ORDER BY id DESC LIMIT 100",
            (user["id"],)).fetchall()
    return {"downloads": [
        {"slug": r["slug"], "title": BY_SLUG.get(r["slug"], {}).get("title", r["slug"]),
         "createdAt": r["created_at"]} for r in rows]}


def simple_html(t: dict) -> str:
    """单文件 HTML（非旗舰套）：由配置生成的完整长页面，下载后双击可看。"""
    e = html_lib.escape
    p = t["palette"]
    pages = "".join(f'<a href="#p{i}">{e(x)}</a>' for i, x in enumerate(t["pages"]))
    sections = "".join(
        f'<section id="p{i}"><h2>{e(x)}</h2><p>{e(t["description"])}</p>'
        f'<div class="grid">' + "".join(
            f'<article><h3>{e(f)}</h3><p>开箱即用的完整版块，改文案换图片即可上线。</p></article>'
            for f in t["features"]) + "</div></section>"
        for i, x in enumerate(t["pages"]))
    return f"""<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(t['brand'])} · {e(t['title'])}</title><style>
*{{box-sizing:border-box}}body{{margin:0;font-family:system-ui,sans-serif;background:{p['bg']};color:{p['ink']}}}
header{{display:flex;justify-content:space-between;align-items:center;padding:20px 6vw;position:sticky;top:0;background:{p['bg']}ee}}
nav a{{margin-left:18px;color:inherit;text-decoration:none}}section{{padding:64px 6vw}}
.hero h1{{font-size:clamp(36px,6vw,68px);line-height:1.15}}.btn{{display:inline-block;background:{p['accent']};color:#fff;padding:14px 28px;border-radius:999px;text-decoration:none}}
.grid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px}}
article{{background:{p['soft']};border-radius:16px;padding:22px}}footer{{padding:40px 6vw;opacity:.75}}
</style></head><body><header><strong>{e(t['brand'])}</strong><nav>{pages}</nav></header>
<section class="hero"><h1>{e(t['tagline'])}</h1><p>{e(t['description'])}</p>
<a class="btn" href="#p1">开始探索 →</a></section>{sections}
<footer>© {e(t['brand'])} · TemplateHub 模板</footer></body></html>"""


@app.get("/api/templates/{slug}/download")
def download(slug: str, user=Depends(require_user)):
    t = BY_SLUG.get(slug)
    if not t:
        raise HTTPException(404, "模板不存在")
    if t["tier"] == "vip" and not public_user(user)["isVip"] and not is_admin(user):
        raise HTTPException(403, "VIP 模板，开通 VIP 后可下载")
    with db() as conn:
        conn.execute(
            "INSERT INTO downloads(user_id,slug,created_at) VALUES(?,?,?)",
            (user["id"], slug, now_ms()))
    if slug in FLAGSHIP:
        zip_path = TEMPLATES_DIR / f"{slug}.zip"
        if zip_path.is_file():
            return FileResponse(zip_path, media_type="application/zip",
                                filename=f"{slug}-template.zip")
        folder = TEMPLATES_DIR / slug
        if not folder.is_dir():
            raise HTTPException(503, "旗舰模板文件包准备中，请稍后再试")
        buf = io.BytesIO()
        with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as zf:
            for f in sorted(folder.rglob("*")):
                if f.is_file():
                    zf.write(f, f"{slug}/{f.relative_to(folder)}")
        return Response(buf.getvalue(), media_type="application/zip",
                        headers={"Content-Disposition": f'attachment; filename="{slug}-template.zip"'})
    # 非旗舰套：打包 zip（index.html + README），与旗舰统一 zip 交付
    buf = io.BytesIO()
    readme = (
        f"# {t['brand']} · {t['title']}\n\n"
        f"{t['description']}\n\n"
        "## 使用方法\n\n双击 index.html 即可在浏览器打开。\n"
        "改品牌名、文案、配色：直接编辑 index.html 中的文字与 CSS 变量。\n\n"
        "## 授权\n\n可用于一个最终项目商用，可自由修改；不可转售、再分发模板本身。\n"
    )
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as zf:
        zf.writestr(f"{slug}/index.html", simple_html(t))
        zf.writestr(f"{slug}/README.md", readme)
    return Response(buf.getvalue(), media_type="application/zip",
                    headers={"Content-Disposition": f'attachment; filename="{slug}-template.zip"'})


@app.get("/api/admin/users")
def admin_users(admin=Depends(require_admin)):
    with db() as conn:
        rows = conn.execute("SELECT * FROM users ORDER BY id").fetchall()
    return {"users": [public_user(r) for r in rows]}


@app.post("/api/admin/grant-vip")
def grant_vip(body: GrantVipIn, admin=Depends(require_admin)):
    with db() as conn:
        user = conn.execute(
            "SELECT * FROM users WHERE username=?", (body.username.strip(),)).fetchone()
        if user is None:
            raise HTTPException(404, "用户不存在，请确认注册用户名")
        base = user["vip_until"] if user["vip_until"] and user["vip_until"] > now_ms() else now_ms()
        vip_until = base + body.days * 24 * 3600 * 1000
        conn.execute("UPDATE users SET vip_until=? WHERE id=?", (vip_until, user["id"]))
        user = conn.execute("SELECT * FROM users WHERE id=?", (user["id"],)).fetchone()
    return {"user": public_user(user)}


# Serve built Vue frontend (app/frontend/dist) when present, SPA fallback.
DIST_DIR = Path(__file__).resolve().parent.parent / "frontend" / "dist"
if DIST_DIR.exists():
    app.mount("/assets", StaticFiles(directory=DIST_DIR / "assets"), name="assets")

    @app.get("/{full_path:path}")
    def spa(full_path: str):
        f = DIST_DIR / full_path
        if full_path and f.is_file():
            return FileResponse(f)
        return FileResponse(DIST_DIR / "index.html")
