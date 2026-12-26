# TemplateHub 最小可卖版（Vue 3 + Python FastAPI）

- 前端：`frontend/` Vue 3 + Vite（模板列表/详情预览/登录注册/收藏/VIP页/站长管理）
- 后端：`backend/` FastAPI + SQLite（users/sessions/favorites/downloads）
- 模板数据：`backend/catalog.json`（53 套 / 23 分类，由样例 `server/src/catalog.ts` 转换）
- 旗舰 10 套（nova-home、apex-consult、dashpro、shopwave、savor、medcare、
  pulse-landing、agencyx、estatehub、blogmag）下载返回仓库根目录
  `templates/<slug>.zip` 独立文件包；其余套下载为单文件 HTML。
- VIP：¥99/年，人工开通——用户注册后联系站长微信/支付宝付款并备注用户名，
  站长在「站长管理」页按用户名开通/延长。

## 本地运行

后端（Python 3.11+）：

```bash
cd app/backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --host 127.0.0.1 --port 8000
```

前端（Node 18+，另开终端）：

```bash
cd app/frontend
npm install
npm run dev   # http://localhost:5173 ，/api 自动代理到后端 8000
```

第一个注册的用户自动成为站长（或用环境变量 `ADMIN_USERNAME` 指定）。

## 环境变量（后端）

| 变量 | 默认 | 说明 |
|---|---|---|
| `ADMIN_USERNAME` | 空（首个注册用户为站长） | 站长用户名 |
| `DATABASE_PATH` | `backend/templatehub.db` | SQLite 文件路径 |
| `TEMPLATES_DIR` | 仓库根目录 `templates/` | 旗舰 zip 所在目录 |
| `CORS_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173` | 允许的前端来源，逗号分隔 |

## 部署（Altare Ubuntu）

```bash
# 1. 上传代码到服务器（git clone 或 scp），进入 app/backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
# 2. 前端构建
cd ../frontend && npm install && npm run build   # 产物 dist/
# 3. 后端常驻（systemd 或 nohup）
cd ../backend
ADMIN_USERNAME=你的站长用户名 nohup .venv/bin/uvicorn main:app \
  --host 127.0.0.1 --port 8000 > uvicorn.log 2>&1 &
```

Nginx 反代（前端静态 + /api 转后端）：

```nginx
server {
    listen 80;
    server_name lyu.is-a.dev;   # 换成你的域名
    root /path/to/templatehub/app/frontend/dist;
    index index.html;
    location / { try_files $uri $uri/ /index.html; }
    location /api/ { proxy_pass http://127.0.0.1:8000; }
}
```

HTTPS：域名解析生效后 `sudo certbot --nginx -d lyu.is-a.dev` 申请 Let's Encrypt 免费证书。
注意：`templates/*.zip` 需随代码一起部署到服务器（`TEMPLATES_DIR` 指向它），
数据库文件 `templatehub.db` 记得定期备份。
