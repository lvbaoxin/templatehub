# TemplateHub 模板库

模板展示与下载站样例：23 大分类、53 套模板（免费 25 套），含搜索筛选、详情预览（桌面/平板/手机切换）、改品牌名与主题色后下载单文件 HTML、登录注册、收藏、下载记录与 VIP 权限拦截。

## 结构

- `client/` — React 前端
- `server/src/` — 后端 actions、模板目录与数据库 schema
- `drizzle/` — 数据库迁移（users / sessions / favorites / downloads 等表）

## 说明

- 用户数据（app.db）不进仓库，仓库只同步代码。
- VIP 开通暂限站长账号，正式收费时接微信/支付宝支付。
- 每次改动都提交到本仓库。
