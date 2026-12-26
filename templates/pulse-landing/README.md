# Pulse · SaaS 落地页

高转化落地页结构：主张、功能、客户 Logo 墙、定价、CTA，适合 SaaS 投放。

版本 2.5.1 · 更新 2026-12-24 · TemplateHub 出品

## 快速开始
双击 `index.html` 即可离线预览，无需服务器、无外部 CDN 依赖。部署时把整个目录上传到任意静态空间（Nginx / 对象存储 / GitHub Pages 等）即可。

## 文件结构
```
pulse-landing/
├── index.html            页面结构与全部文案
├── assets/css/style.css  样式（顶部 :root 为主题变量）
├── assets/js/main.js     交互脚本（导航、表单、筛选等）
├── README.md             本说明
└── LICENSE.txt           授权说明
```

## 如何修改
- **品牌名**：在 `index.html` 中搜索 `Pulse` 全部替换；页脚与标题一并生效。
- **文案**：直接编辑 `index.html` 对应版块文字，版块均有中文注释语义的 class 名。
- **颜色**：改 `assets/css/style.css` 顶部 `:root` 里的 `--accent`（主色）、`--bg`（背景）、`--ink`（文字）即可整站换色。
- **图片**：模板视觉为 CSS 渐变/SVG 占位，把 `.visual` 等占位块换成 `<img src="你的图片">` 即可，建议图片放 `assets/img/`。
- **表单**：表单为前端演示（提交只显示提示）。接真实业务时把 `assets/js/main.js` 中 `.demo-form` 的处理改成请求你的接口，或给 `<form>` 设置 `action`。
- **联系方式**：搜索页脚与联系版块中的电话/邮箱示例，替换为真实信息。

## 响应式
已适配桌面/平板/手机，手机端导航折叠为汉堡菜单，无横向溢出。
