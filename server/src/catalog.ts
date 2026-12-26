// TemplateHub catalog: categories (from the user's reference list) and the
// starter template set. Each template is a design config; the client renders
// live mini-site previews from it and the server generates a standalone
// HTML file on download.

export interface Category {
  slug: string;
  nameEn: string;
  name: string;
}

export const CATEGORIES: Category[] = [
  { slug: "business", nameEn: "Business", name: "商务" },
  { slug: "portfolio", nameEn: "Portfolio", name: "作品集" },
  { slug: "admin", nameEn: "Admin", name: "管理后台" },
  { slug: "education", nameEn: "Education", name: "教育" },
  { slug: "ecommerce", nameEn: "eCommerce", name: "电商" },
  { slug: "restaurant", nameEn: "Restaurant", name: "餐饮" },
  { slug: "medical", nameEn: "Medical", name: "医疗" },
  { slug: "coming-soon", nameEn: "Coming Soon", name: "即将上线" },
  { slug: "one-page", nameEn: "One Page", name: "单页" },
  { slug: "landing-page", nameEn: "Landing Page", name: "落地页" },
  { slug: "corporate", nameEn: "Corporate", name: "企业官网" },
  { slug: "agency", nameEn: "Agency", name: "创意机构" },
  { slug: "travel", nameEn: "Travel", name: "旅游" },
  { slug: "hotel", nameEn: "Hotel", name: "酒店" },
  { slug: "events", nameEn: "Events", name: "活动" },
  { slug: "photography", nameEn: "Photography", name: "摄影" },
  { slug: "personal", nameEn: "Personal", name: "个人" },
  { slug: "resume", nameEn: "Resume / CV", name: "简历" },
  { slug: "real-estate", nameEn: "Real Estate", name: "房产" },
  { slug: "health", nameEn: "Health", name: "健康" },
  { slug: "construction", nameEn: "Construction", name: "建筑" },
  { slug: "transportation", nameEn: "Transportation", name: "交通物流" },
  { slug: "blog", nameEn: "Blog & Magazine", name: "博客杂志" },
];

export type Layout = "split" | "center" | "dark" | "grid" | "sidebar" | "minimal";

export interface TemplateDef {
  slug: string;
  brand: string;
  title: string;
  category: string;
  tier: "free" | "vip";
  hot?: boolean;
  tagline: string;
  description: string;
  palette: { bg: string; ink: string; accent: string; soft: string };
  layout: Layout;
  font: "serif" | "sans";
  pages: string[];
  features: string[];
  tags: string[];
  version: string;
  updatedAt: string;
}

const P = (bg: string, ink: string, accent: string, soft: string) => ({ bg, ink, accent, soft });

export const TEMPLATES: TemplateDef[] = [
  {
    slug: "nova-home", brand: "NOVA", title: "现代极简家居官网模板", category: "corporate", tier: "vip", hot: true,
    tagline: "让空间回归生活本真",
    description: "家居装饰 / 企业官网 / 品牌展示。米白底色配衬线大标题，产品系列、设计案例、关于我们、联系我们五页齐全，适合家居、软装、生活方式品牌。",
    palette: P("#faf7f2", "#292524", "#8a6d4b", "#ece3d4"), layout: "split", font: "serif",
    pages: ["首页", "产品系列", "设计案例", "关于我们", "联系我们"],
    features: ["响应式布局", "产品系列展示", "案例画廊", "预约咨询表单", "数据统计区块"],
    tags: ["家居", "企业官网", "品牌展示", "极简"], version: "2.4.1", updatedAt: "2026-12-20",
  },
  {
    slug: "apex-consult", brand: "APEX", title: "商务咨询公司官网", category: "business", tier: "vip", hot: true,
    tagline: "为增长而生的战略伙伴",
    description: "深蓝商务风，服务、案例、团队、洞察四栏齐备，适合咨询、律所、财税等专业服务机构。",
    palette: P("#ffffff", "#0f2440", "#1d4ed8", "#e3ecfb"), layout: "split", font: "sans",
    pages: ["首页", "服务", "案例", "团队", "联系我们"],
    features: ["响应式布局", "服务卡片", "案例列表", "团队成员", "咨询表单"],
    tags: ["咨询", "商务", "企业服务"], version: "1.8.0", updatedAt: "2026-12-18",
  },
  {
    slug: "launchpad", brand: "LaunchPad", title: "初创公司商务站", category: "business", tier: "free",
    tagline: "把想法，发射出去",
    description: "明快渐变风初创站，产品亮点、定价、FAQ 一页讲清，适合新产品冷启动。",
    palette: P("#ffffff", "#1e1b4b", "#7c3aed", "#ede9fe"), layout: "center", font: "sans",
    pages: ["首页", "功能", "定价", "常见问题"],
    features: ["响应式布局", "定价表", "FAQ 折叠", "邮件订阅"],
    tags: ["初创", "SaaS", "产品"], version: "1.2.0", updatedAt: "2026-12-15",
  },
  {
    slug: "folio-studio", brand: "FOLIO", title: "摄影师暗黑作品集", category: "portfolio", tier: "vip", hot: true,
    tagline: "用光影说话",
    description: "全屏暗色画廊，作品网格 + 大图详情，适合摄影师、视觉艺术家。",
    palette: P("#101010", "#f5f5f4", "#d4a24e", "#262626"), layout: "grid", font: "serif",
    pages: ["首页", "作品", "关于", "预约拍摄"],
    features: ["暗色主题", "作品画廊", "分类筛选", "预约表单"],
    tags: ["摄影", "作品集", "暗色"], version: "3.0.2", updatedAt: "2026-12-21",
  },
  {
    slug: "atelier-works", brand: "Atelier", title: "设计师作品集", category: "portfolio", tier: "free",
    tagline: "少即是多",
    description: "留白充足的极简作品集，项目列表与详情页，适合 UI/平面设计师接私活展示。",
    palette: P("#ffffff", "#171717", "#171717", "#f0f0ee"), layout: "minimal", font: "sans",
    pages: ["首页", "项目", "关于我", "联系"],
    features: ["极简排版", "项目列表", "技能标签", "联系表单"],
    tags: ["设计师", "作品集", "极简"], version: "1.5.0", updatedAt: "2026-12-12",
  },
  {
    slug: "dashpro", brand: "DashPro", title: "数据管理后台", category: "admin", tier: "vip", hot: true,
    tagline: "数据，一目了然",
    description: "侧边栏 + 数据卡片 + 图表区 + 表格的完整后台骨架，适合 SaaS 管理端、数据平台。",
    palette: P("#f6f7fb", "#141a2e", "#4f46e5", "#e0e7ff"), layout: "sidebar", font: "sans",
    pages: ["概览", "数据报表", "用户管理", "设置"],
    features: ["侧边导航", "数据卡片", "图表占位", "数据表格", "深色侧栏"],
    tags: ["后台", "数据", "SaaS"], version: "4.1.0", updatedAt: "2026-12-22",
  },
  {
    slug: "adminlite", brand: "AdminLite", title: "轻量后台框架", category: "admin", tier: "free",
    tagline: "小而快的后台骨架",
    description: "单文件轻量后台，菜单、列表、表单页齐全，适合内部工具快速起步。",
    palette: P("#ffffff", "#1f2937", "#0f766e", "#ccfbf1"), layout: "sidebar", font: "sans",
    pages: ["工作台", "列表页", "表单页", "设置"],
    features: ["侧边导航", "列表页", "表单页", "面包屑"],
    tags: ["后台", "框架", "工具"], version: "1.9.3", updatedAt: "2026-12-10",
  },
  {
    slug: "eduspark", brand: "EduSpark", title: "在线教育平台", category: "education", tier: "vip",
    tagline: "点燃每一次学习",
    description: "课程卡片、讲师介绍、学习路径，适合网课、培训机构招生站。",
    palette: P("#fffdf7", "#3b2f13", "#f59e0b", "#fef3c7"), layout: "grid", font: "sans",
    pages: ["首页", "课程", "讲师", "关于我们"],
    features: ["课程卡片", "讲师列表", "试听预约", "价格方案"],
    tags: ["教育", "网课", "培训"], version: "2.1.0", updatedAt: "2026-12-17",
  },
  {
    slug: "campus", brand: "Campus", title: "校园课程站", category: "education", tier: "free",
    tagline: "青春的课堂",
    description: "清新校园风，社团、课程、活动公告，适合学校与社团主页。",
    palette: P("#ffffff", "#14532d", "#16a34a", "#dcfce7"), layout: "split", font: "sans",
    pages: ["首页", "课程", "社团活动", "通知公告"],
    features: ["公告列表", "活动卡片", "课程表占位"],
    tags: ["校园", "学校", "社团"], version: "1.1.0", updatedAt: "2026-12-08",
  },
  {
    slug: "shopwave", brand: "ShopWave", title: "电商商城模板", category: "ecommerce", tier: "vip", hot: true,
    tagline: "好物，浪潮来袭",
    description: "商品网格、分类导航、促销横幅、购物车抽屉占位，适合品牌商城与集合店。",
    palette: P("#ffffff", "#18181b", "#e11d48", "#ffe4e6"), layout: "grid", font: "sans",
    pages: ["首页", "全部商品", "商品详情", "购物车"],
    features: ["商品网格", "分类筛选", "促销区", "购物车占位", "价格标签"],
    tags: ["电商", "商城", "购物"], version: "3.2.0", updatedAt: "2026-12-23",
  },
  {
    slug: "minimart", brand: "MiniMart", title: "小型网店模板", category: "ecommerce", tier: "free",
    tagline: "小店也有大生意",
    description: "轻量小店：商品列表 + 下单说明，适合手作、农产品、个人小店。",
    palette: P("#fffaf3", "#431407", "#ea580c", "#ffedd5"), layout: "grid", font: "sans",
    pages: ["首页", "商品", "关于小店"],
    features: ["商品列表", "下单说明", "店主介绍"],
    tags: ["小店", "手作", "电商"], version: "1.3.1", updatedAt: "2026-12-09",
  },
  {
    slug: "savor", brand: "SAVOR", title: "高端餐厅官网", category: "restaurant", tier: "vip",
    tagline: "味觉的仪式感",
    description: "暗色衬线高级感，菜单、主厨、预订三页，适合西餐、法餐、精品餐厅。",
    palette: P("#171310", "#f5efe6", "#c19a5b", "#2b2119"), layout: "center", font: "serif",
    pages: ["首页", "菜单", "主厨", "预订"],
    features: ["暗色主题", "菜单排版", "在线预订表单", "主厨介绍"],
    tags: ["餐厅", "西餐", "高端"], version: "2.0.0", updatedAt: "2026-12-19",
  },
  {
    slug: "noodlebar", brand: "小馆面屋", title: "餐饮小馆单页站", category: "restaurant", tier: "free",
    tagline: "一碗面的功夫",
    description: "暖色烟火气单页：招牌菜、菜单、地址营业时间，适合面馆、小吃店。",
    palette: P("#fff8ec", "#451a03", "#b45309", "#fde8c8"), layout: "center", font: "serif",
    pages: ["首页", "菜单", "到店指南"],
    features: ["招牌菜展示", "菜单列表", "营业时间"],
    tags: ["餐饮", "面馆", "小吃"], version: "1.0.4", updatedAt: "2026-12-07",
  },
  {
    slug: "medcare", brand: "MedCare", title: "医疗诊所官网", category: "medical", tier: "vip",
    tagline: "专业，值得托付",
    description: "清爽医疗蓝，科室、医生、在线预约，适合诊所、口腔、医美机构。",
    palette: P("#ffffff", "#0c2d48", "#0284c7", "#e0f2fe"), layout: "split", font: "sans",
    pages: ["首页", "科室", "医生团队", "在线预约"],
    features: ["科室列表", "医生卡片", "预约表单", "就诊指南"],
    tags: ["医疗", "诊所", "预约"], version: "2.3.0", updatedAt: "2026-12-16",
  },
  {
    slug: "clinic-plus", brand: "Clinic+", title: "社区诊所模板", category: "medical", tier: "free",
    tagline: "家门口的健康守门人",
    description: "亲和绿色系，服务项目与排班表，适合社区诊所、药房。",
    palette: P("#ffffff", "#052e16", "#059669", "#d1fae5"), layout: "split", font: "sans",
    pages: ["首页", "服务项目", "医生排班"],
    features: ["服务列表", "排班表", "联系方式"],
    tags: ["诊所", "社区", "健康"], version: "1.2.2", updatedAt: "2026-12-06",
  },
  {
    slug: "soonify", brand: "Soonify", title: "即将上线倒计时页", category: "coming-soon", tier: "free",
    tagline: "好事，正在发生",
    description: "倒计时 + 邮箱收集的预热页，新产品上线前先攒一波关注。",
    palette: P("#0b1020", "#eef2ff", "#818cf8", "#1e2440"), layout: "center", font: "sans",
    pages: ["预热页"],
    features: ["倒计时", "邮箱订阅", "社交链接"],
    tags: ["预热", "倒计时", "上线"], version: "1.0.0", updatedAt: "2026-12-05",
  },
  {
    slug: "onepage-pro", brand: "OnePage", title: "单页产品站", category: "one-page", tier: "vip",
    tagline: "一页，讲清一个产品",
    description: "锚点导航的长单页：亮点、参数、评价、购买区，适合硬件与单品推广。",
    palette: P("#ffffff", "#111827", "#2563eb", "#dbeafe"), layout: "center", font: "sans",
    pages: ["产品页"],
    features: ["锚点导航", "参数表", "用户评价", "购买区"],
    tags: ["单页", "产品", "推广"], version: "1.6.0", updatedAt: "2026-12-14",
  },
  {
    slug: "pulse-landing", brand: "Pulse", title: "SaaS 落地页", category: "landing-page", tier: "vip", hot: true,
    tagline: "让团队的心跳同频",
    description: "高转化落地页结构：主张、功能、客户 Logo 墙、定价、CTA，适合 SaaS 投放。",
    palette: P("#ffffff", "#171321", "#9333ea", "#f3e8ff"), layout: "center", font: "sans",
    pages: ["落地页", "定价", "客户案例"],
    features: ["转化结构", "定价表", "客户墙", "注册表单"],
    tags: ["落地页", "SaaS", "转化"], version: "2.5.1", updatedAt: "2026-12-24",
  },
  {
    slug: "appdrop", brand: "AppDrop", title: "App 下载落地页", category: "landing-page", tier: "free",
    tagline: "口袋里的新朋友",
    description: "手机框展示 + 双平台下载按钮，适合 App 推广页。",
    palette: P("#f0fdfa", "#042f2e", "#0d9488", "#ccfbf1"), layout: "split", font: "sans",
    pages: ["下载页", "功能介绍"],
    features: ["手机框展示", "下载按钮", "功能列表"],
    tags: ["App", "下载", "推广"], version: "1.4.0", updatedAt: "2026-12-11",
  },
  {
    slug: "corpvista", brand: "CorpVista", title: "集团企业官网", category: "corporate", tier: "free",
    tagline: "远见，成就格局",
    description: "稳重大气的集团官网：业务板块、新闻中心、投资者关系占位。",
    palette: P("#ffffff", "#1c2733", "#0e7490", "#e0f2f7"), layout: "split", font: "sans",
    pages: ["首页", "业务板块", "新闻中心", "关于集团"],
    features: ["业务板块", "新闻列表", "集团介绍"],
    tags: ["集团", "企业", "官网"], version: "1.7.0", updatedAt: "2026-12-13",
  },
  {
    slug: "agencyx", brand: "AGENCY X", title: "创意代理机构", category: "agency", tier: "vip",
    tagline: "我们制造注意力",
    description: "大胆排版的广告/设计机构站，案例墙与服务清单，气场拉满。",
    palette: P("#0a0a0a", "#fafafa", "#facc15", "#1f1f1f"), layout: "dark", font: "sans",
    pages: ["首页", "案例", "服务", "加入我们"],
    features: ["暗色主题", "案例墙", "大字排版", "招聘页"],
    tags: ["机构", "广告", "创意"], version: "2.2.0", updatedAt: "2026-12-18",
  },
  {
    slug: "travelgo", brand: "TravelGo", title: "旅行预订站", category: "travel", tier: "vip",
    tagline: "世界那么大，去看看",
    description: "目的地卡片、线路详情、预订表单，适合旅行社与定制游。",
    palette: P("#ffffff", "#082f2e", "#0891b2", "#cffafe"), layout: "grid", font: "sans",
    pages: ["首页", "目的地", "线路详情", "预订"],
    features: ["目的地卡片", "线路列表", "预订表单", "价格标签"],
    tags: ["旅游", "旅行社", "预订"], version: "2.0.3", updatedAt: "2026-12-17",
  },
  {
    slug: "stayinn", brand: "STAY INN", title: "精品酒店官网", category: "hotel", tier: "vip",
    tagline: "住进风景里",
    description: "衬线优雅风，房型、设施、预订入口，适合精品酒店与民宿。",
    palette: P("#fbf8f3", "#2e2620", "#97795a", "#efe6da"), layout: "split", font: "serif",
    pages: ["首页", "房型", "设施服务", "预订"],
    features: ["房型列表", "设施介绍", "预订表单", "画廊"],
    tags: ["酒店", "民宿", "预订"], version: "1.9.0", updatedAt: "2026-12-15",
  },
  {
    slug: "eventia", brand: "Eventia", title: "会议活动站", category: "events", tier: "free",
    tagline: "一场值得赴约的相聚",
    description: "议程、嘉宾、报名表，适合峰会、沙龙、发布会活动页。",
    palette: P("#ffffff", "#2a0a2e", "#c026d3", "#fae8ff"), layout: "center", font: "sans",
    pages: ["活动首页", "议程", "嘉宾", "报名"],
    features: ["议程表", "嘉宾卡片", "报名表单", "倒计时"],
    tags: ["活动", "会议", "报名"], version: "1.3.0", updatedAt: "2026-12-09",
  },
  {
    slug: "lenscraft", brand: "LensCraft", title: "摄影工作室", category: "photography", tier: "vip",
    tagline: "定格每一个瞬间",
    description: "婚纱/写真工作室站：客片画廊、套餐价格、档期预约。",
    palette: P("#ffffff", "#26221f", "#a16207", "#fef9c3"), layout: "grid", font: "serif",
    pages: ["首页", "客片", "套餐", "预约档期"],
    features: ["客片画廊", "套餐表", "预约表单"],
    tags: ["摄影", "婚纱", "写真"], version: "1.8.2", updatedAt: "2026-12-14",
  },
  {
    slug: "personal-me", brand: "林小满", title: "个人主页模板", category: "personal", tier: "free",
    tagline: "你好，我是林小满",
    description: "温暖个人主页：自我介绍、文章、相册、联系方式，适合博主与自由职业者。",
    palette: P("#fffbf5", "#3f2d20", "#d97706", "#fdeeda"), layout: "minimal", font: "serif",
    pages: ["首页", "文章", "关于我"],
    features: ["自我介绍", "文章列表", "社交链接"],
    tags: ["个人", "主页", "博主"], version: "1.1.1", updatedAt: "2026-12-08",
  },
  {
    slug: "resume-pro", brand: "ResumePro", title: "在线简历模板", category: "resume", tier: "vip",
    tagline: "让经历自己说话",
    description: "侧栏头像 + 经历时间线 + 技能条，求职者在线简历利器，可打印。",
    palette: P("#ffffff", "#172554", "#1e40af", "#dbeafe"), layout: "sidebar", font: "sans",
    pages: ["简历页"],
    features: ["经历时间线", "技能条", "项目经历", "打印友好"],
    tags: ["简历", "求职", "CV"], version: "2.1.0", updatedAt: "2026-12-16",
  },
  {
    slug: "estatehub", brand: "EstateHub", title: "房产中介站", category: "real-estate", tier: "vip",
    tagline: "找到你的家",
    description: "房源卡片、筛选条、经纪人列表，适合房产中介与楼盘推广。",
    palette: P("#ffffff", "#1a2e1f", "#15803d", "#dcfce7"), layout: "grid", font: "sans",
    pages: ["首页", "房源列表", "房源详情", "经纪人"],
    features: ["房源卡片", "筛选条", "价格标签", "经纪人列表"],
    tags: ["房产", "中介", "房源"], version: "2.4.0", updatedAt: "2026-12-20",
  },
  {
    slug: "fitlife", brand: "FitLife", title: "健身健康站", category: "health", tier: "free",
    tagline: "动起来，更健康",
    description: "活力橙绿，课程表、教练、会员方案，适合健身房与瑜伽馆。",
    palette: P("#101613", "#ecfdf5", "#22c55e", "#1c2a21"), layout: "dark", font: "sans",
    pages: ["首页", "课程", "教练", "会员方案"],
    features: ["课程表", "教练卡片", "会员方案", "暗色主题"],
    tags: ["健身", "健康", "瑜伽"], version: "1.5.2", updatedAt: "2026-12-12",
  },
  {
    slug: "buildco", brand: "BuildCo", title: "建筑工程公司", category: "construction", tier: "vip",
    tagline: "筑就城市天际线",
    description: "硬朗工业风，工程案例、资质、业务范围，适合建筑与装修公司。",
    palette: P("#ffffff", "#1c1917", "#ea580c", "#ffedd5"), layout: "split", font: "sans",
    pages: ["首页", "工程案例", "业务范围", "联系我们"],
    features: ["案例列表", "资质展示", "业务范围", "数据统计"],
    tags: ["建筑", "工程", "装修"], version: "1.6.1", updatedAt: "2026-12-13",
  },
  {
    slug: "translog", brand: "TransLog", title: "物流运输站", category: "transportation", tier: "free",
    tagline: "使命必达",
    description: "运单查询占位、线路报价、网点列表，适合物流与货运公司。",
    palette: P("#ffffff", "#0f1f3d", "#f97316", "#ffedd5"), layout: "split", font: "sans",
    pages: ["首页", "运单查询", "线路报价", "网点"],
    features: ["查询框", "报价表", "网点列表"],
    tags: ["物流", "货运", "运输"], version: "1.2.0", updatedAt: "2026-12-10",
  },
  {
    slug: "blogmag", brand: "BlogMag", title: "博客杂志站", category: "blog", tier: "vip", hot: true,
    tagline: "阅读，是一种生活方式",
    description: "杂志式排版：头条大图、文章网格、专栏作者，适合媒体与内容站。",
    palette: P("#ffffff", "#1a1a1a", "#b91c1c", "#f3f4f6"), layout: "grid", font: "serif",
    pages: ["首页", "文章详情", "专栏", "关于我们"],
    features: ["头条区", "文章网格", "专栏作者", "订阅框"],
    tags: ["博客", "杂志", "媒体"], version: "3.1.0", updatedAt: "2026-12-21",
  },
  {
    slug: "daily-read", brand: "每日读物", title: "极简博客模板", category: "blog", tier: "free",
    tagline: "每天读一点",
    description: "专注阅读的极简博客：文章列表、详情排版、归档，适合个人写作。",
    palette: P("#fdfcf9", "#292524", "#57534e", "#f0ede6"), layout: "minimal", font: "serif",
    pages: ["首页", "文章详情", "归档"],
    features: ["阅读排版", "文章列表", "归档页"],
    tags: ["博客", "写作", "极简"], version: "1.0.2", updatedAt: "2026-12-06",
  },
];

export const EXTRA_TEMPLATES: TemplateDef[] = [
  {
    slug: "nordic-living", brand: "NORDIC", title: "北欧风家居品牌站", category: "corporate", tier: "free", hot: true,
    tagline: "把北欧的阳光搬回家",
    description: "原木与留白的北欧家居站，新品、系列、门店、售后四页齐全，适合家具、灯具、生活用品品牌。",
    palette: P("#f7f5f0", "#33302a", "#7d8c6f", "#e6e2d4"), layout: "split", font: "sans",
    pages: ["首页", "新品上市", "产品系列", "门店地址", "联系我们"],
    features: ["新品展示", "系列画廊", "门店列表", "售后说明"], tags: ["家居", "北欧", "品牌"],
    version: "1.4.0", updatedAt: "2026-12-24",
  },
  {
    slug: "fintech-pro", brand: "FinCore", title: "金融科技公司站", category: "business", tier: "vip",
    tagline: "让每一笔钱都更聪明",
    description: "深色科技感金融站，产品、解决方案、客户案例、安全合规，适合支付、风控、数据服务公司。",
    palette: P("#0a1128", "#e8edf7", "#38bdf8", "#16224a"), layout: "dark", font: "sans",
    pages: ["首页", "产品", "解决方案", "客户案例", "联系我们"],
    features: ["暗色主题", "产品矩阵", "案例墙", "数据指标"], tags: ["金融", "科技", "B2B"],
    version: "2.0.1", updatedAt: "2026-12-23",
  },
  {
    slug: "beauty-shop", brand: "LUMIÈRE", title: "美妆个护商城", category: "ecommerce", tier: "vip", hot: true,
    tagline: "肌肤的光，自有主张",
    description: "柔粉高级感美妆商城，爆款、成分党专区、会员福利，适合护肤、彩妆、个护品牌店。",
    palette: P("#fdf6f4", "#3d2c2c", "#c4707e", "#f6e0dc"), layout: "grid", font: "serif",
    pages: ["首页", "全部商品", "成分专区", "会员中心", "购物车"],
    features: ["商品网格", "成分说明", "会员福利", "促销横幅"], tags: ["美妆", "商城", "护肤"],
    version: "2.6.0", updatedAt: "2026-12-25",
  },
  {
    slug: "coffee-house", brand: "慢咖啡", title: "咖啡馆品牌站", category: "restaurant", tier: "free",
    tagline: "慢下来，喝杯好的",
    description: "暖棕文艺咖啡馆站，菜单、豆单、门店、加盟，适合咖啡馆、烘焙坊、茶饮店。",
    palette: P("#faf3ea", "#3b2a1e", "#9a6b3f", "#efdfc9"), layout: "split", font: "serif",
    pages: ["首页", "菜单", "咖啡豆", "门店", "联系我们"],
    features: ["菜单排版", "豆单列表", "门店介绍", "加盟说明"], tags: ["咖啡", "餐饮", "文艺"],
    version: "1.2.0", updatedAt: "2026-12-20",
  },
  {
    slug: "code-school", brand: "CodeCamp", title: "编程培训机构站", category: "education", tier: "vip",
    tagline: "从零到 offer，只差一个决定",
    description: "深色极客风培训站，课程体系、学员就业、试听预约，适合编程、设计、运营培训机构。",
    palette: P("#0d1117", "#e6edf3", "#3fb950", "#1c2430"), layout: "dark", font: "sans",
    pages: ["首页", "课程体系", "学员故事", "试听预约", "联系我们"],
    features: ["课程体系", "就业数据", "试听表单", "讲师阵容"], tags: ["培训", "编程", "招生"],
    version: "1.9.0", updatedAt: "2026-12-22",
  },
  {
    slug: "wedding-studio", brand: "EVER", title: "婚礼策划工作室", category: "events", tier: "vip",
    tagline: "把这一天，过成纪念日",
    description: "浪漫奶油风婚礼站，案例、套餐、档期查询，适合婚庆策划、婚纱摄影、宴会场地。",
    palette: P("#fdf9f3", "#4a3a32", "#c9a07a", "#f3e6d3"), layout: "split", font: "serif",
    pages: ["首页", "婚礼案例", "套餐报价", "档期查询", "联系我们"],
    features: ["案例画廊", "套餐报价", "档期表单"], tags: ["婚礼", "策划", "浪漫"],
    version: "1.5.0", updatedAt: "2026-12-19",
  },
  {
    slug: "mountain-stay", brand: "云栖山舍", title: "山间民宿官网", category: "hotel", tier: "free",
    tagline: "住进云里，醒在山间",
    description: "青绿山野风民宿站，房型、周边玩法、预订，适合民宿、度假村、露营地。",
    palette: P("#f4f8f3", "#24382a", "#4a7c59", "#dde9dc"), layout: "split", font: "serif",
    pages: ["首页", "房型", "周边玩法", "预订"],
    features: ["房型列表", "玩法攻略", "预订表单"], tags: ["民宿", "山野", "度假"],
    version: "1.1.0", updatedAt: "2026-12-18",
  },
  {
    slug: "city-tour", brand: "Wander", title: "城市漫游旅行站", category: "travel", tier: "free",
    tagline: "用脚步丈量一座城",
    description: "明快城市旅行站，路线、攻略、跟团预订，适合本地游、研学、城市探索产品。",
    palette: P("#ffffff", "#1f2a37", "#f59e0b", "#fef3c7"), layout: "grid", font: "sans",
    pages: ["首页", "精选路线", "旅行攻略", "预订"],
    features: ["路线卡片", "攻略列表", "预订表单"], tags: ["旅行", "城市", "攻略"],
    version: "1.3.0", updatedAt: "2026-12-17",
  },
  {
    slug: "pet-care", brand: "毛孩之家", title: "宠物服务站", category: "health", tier: "vip",
    tagline: "毛孩子，也要被宠爱",
    description: "奶油萌系宠物站，洗护、寄养、医疗、用品商城，适合宠物店、宠物医院。",
    palette: P("#fff9f0", "#4a3520", "#f08c3c", "#ffe8cf"), layout: "grid", font: "sans",
    pages: ["首页", "洗护美容", "寄养服务", "在线预约"],
    features: ["服务卡片", "价格表", "预约表单"], tags: ["宠物", "洗护", "寄养"],
    version: "1.6.0", updatedAt: "2026-12-21",
  },
  {
    slug: "law-firm", brand: "衡平律师", title: "律师事务所官网", category: "business", tier: "free",
    tagline: "专业，守护每一份权益",
    description: "沉稳藏青律所站，业务领域、律师团队、案例、咨询预约，适合律所与法律咨询机构。",
    palette: P("#ffffff", "#1a2332", "#8c6d3f", "#ece5d8"), layout: "split", font: "serif",
    pages: ["首页", "业务领域", "律师团队", "咨询预约"],
    features: ["业务列表", "团队卡片", "预约表单"], tags: ["律所", "法律", "咨询"],
    version: "1.4.2", updatedAt: "2026-12-16",
  },
  {
    slug: "saas-dashboard", brand: "Metricly", title: "SaaS 数据看板", category: "admin", tier: "vip", hot: true,
    tagline: "增长，全在掌握",
    description: "指标卡、趋势图、漏斗、用户分群的完整数据产品后台，适合 SaaS 与增长团队。",
    palette: P("#0b0f1a", "#e5e9f5", "#6366f1", "#1b2138"), layout: "sidebar", font: "sans",
    pages: ["数据概览", "增长漏斗", "用户分群", "报表中心", "设置"],
    features: ["指标卡片", "趋势图表", "漏斗分析", "数据表格"], tags: ["后台", "数据", "增长"],
    version: "3.3.0", updatedAt: "2026-12-25",
  },
  {
    slug: "fashion-lookbook", brand: "ATELIER NOIR", title: "时尚品牌 Lookbook", category: "portfolio", tier: "vip",
    tagline: "穿上态度",
    description: "黑白大片式时尚站，季度系列、秀场、门店，适合服装品牌、买手店、设计师品牌。",
    palette: P("#0e0e0e", "#f4f1ec", "#c8b28a", "#242220"), layout: "grid", font: "serif",
    pages: ["首页", "本季系列", "秀场回顾", "门店", "联系我们"],
    features: ["暗色主题", "系列画廊", "大图排版"], tags: ["时尚", "服装", "品牌"],
    version: "2.2.0", updatedAt: "2026-12-23",
  },
  {
    slug: "kids-edu", brand: "彩虹岛", title: "少儿培训机构站", category: "education", tier: "free",
    tagline: "让童年，闪闪发光",
    description: "明亮活泼的少儿机构站，课程、师资、校区、体验课预约，适合美术、舞蹈、编程少儿培训。",
    palette: P("#fffdf5", "#3a2e1a", "#f97316", "#ffedd5"), layout: "grid", font: "sans",
    pages: ["首页", "课程介绍", "师资团队", "体验课预约"],
    features: ["课程卡片", "师资列表", "预约表单"], tags: ["少儿", "培训", "美术"],
    version: "1.2.1", updatedAt: "2026-12-15",
  },
  {
    slug: "auto-service", brand: "驰骋汽修", title: "汽车服务连锁站", category: "transportation", tier: "vip",
    tagline: "爱车的事，交给专业的人",
    description: "硬朗深灰汽修站，保养套餐、门店网点、在线预约，适合汽修连锁、洗车美容、轮胎店。",
    palette: P("#14181d", "#eef1f4", "#eab308", "#232a31"), layout: "dark", font: "sans",
    pages: ["首页", "保养套餐", "门店网点", "在线预约"],
    features: ["套餐报价", "网点列表", "预约表单"], tags: ["汽车", "汽修", "保养"],
    version: "1.7.0", updatedAt: "2026-12-20",
  },
  {
    slug: "interior-design", brand: "筑间设计", title: "室内设计公司站", category: "construction", tier: "free", hot: true,
    tagline: "家，是生活的容器",
    description: "温润极简的室内设计站，案例、流程、报价估算，适合装修公司、设计工作室。",
    palette: P("#faf8f5", "#2f2a26", "#a67c52", "#ede4d8"), layout: "split", font: "serif",
    pages: ["首页", "设计案例", "服务流程", "报价咨询", "联系我们"],
    features: ["案例画廊", "流程说明", "咨询表单"], tags: ["装修", "设计", "家居"],
    version: "1.8.0", updatedAt: "2026-12-24",
  },
  {
    slug: "music-artist", brand: "ECHO", title: "音乐人主页", category: "personal", tier: "vip",
    tagline: "听见，心里的回声",
    description: "暗色氛围音乐人站，专辑、巡演、周边，适合独立音乐人、乐队、DJ。",
    palette: P("#100d18", "#efeaf7", "#a855f7", "#241c38"), layout: "dark", font: "sans",
    pages: ["首页", "专辑", "巡演日程", "联系我们"],
    features: ["暗色主题", "专辑列表", "巡演日程"], tags: ["音乐", "乐队", "个人"],
    version: "1.3.0", updatedAt: "2026-12-19",
  },
  {
    slug: "news-portal", brand: "今日观察", title: "新闻资讯门户", category: "blog", tier: "free",
    tagline: "第一时间，读懂世界",
    description: "报纸式资讯门户，头条、频道、专题、快讯，适合媒体、自媒体、行业资讯站。",
    palette: P("#ffffff", "#191919", "#c2410c", "#f3f0ea"), layout: "grid", font: "serif",
    pages: ["首页", "要闻", "专题报道", "关于我们"],
    features: ["头条区", "频道列表", "专题页"], tags: ["新闻", "媒体", "资讯"],
    version: "2.0.0", updatedAt: "2026-12-22",
  },
  {
    slug: "clinic-dental", brand: "皓齿口腔", title: "口腔诊所官网", category: "medical", tier: "free",
    tagline: "笑容，从一口好牙开始",
    description: "清新薄荷口腔站，项目、医生、价格、预约，适合口腔诊所、牙科连锁。",
    palette: P("#ffffff", "#123a3a", "#0d9488", "#ccfbf1"), layout: "split", font: "sans",
    pages: ["首页", "诊疗项目", "医生团队", "价格表", "在线预约"],
    features: ["项目列表", "价格表", "预约表单"], tags: ["口腔", "牙科", "诊所"],
    version: "1.5.1", updatedAt: "2026-12-18",
  },
  {
    slug: "coming-soon-pro", brand: "ORBIT", title: "产品发布预热页 Pro", category: "coming-soon", tier: "vip",
    tagline: "轨道已就绪，静候发射",
    description: "太空感预热页，倒计时、功能剧透、候补名单，适合硬件、App、游戏上线预热。",
    palette: P("#070b1a", "#e6ebff", "#818cf8", "#141c3d"), layout: "center", font: "sans",
    pages: ["预热页", "功能剧透"],
    features: ["倒计时", "候补名单", "功能剧透"], tags: ["预热", "发布", "倒计时"],
    version: "1.1.0", updatedAt: "2026-12-21",
  },
  {
    slug: "resume-designer", brand: "苏晴", title: "设计师在线简历", category: "resume", tier: "free",
    tagline: "用作品，证明自己",
    description: "作品驱动的设计师简历，项目、技能、经历、联系方式，适合 UI/平面/插画设计师求职接单。",
    palette: P("#ffffff", "#26221f", "#db2777", "#fce7f3"), layout: "sidebar", font: "sans",
    pages: ["简历页", "作品集", "联系我"],
    features: ["项目经历", "技能标签", "打印友好"], tags: ["简历", "设计师", "求职"],
    version: "1.2.0", updatedAt: "2026-12-17",
  },
];

TEMPLATES.push(...EXTRA_TEMPLATES);

export function categoryOf(slug: string): Category {
  return CATEGORIES.find((c) => c.slug === slug) ?? { slug, nameEn: slug, name: slug };
}

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Standalone single-file HTML for a downloaded template. Each page is a
 * full-length section: hero, features, gallery, stats, testimonials, FAQ,
 * contact form and a multi-column footer. */
export function buildTemplateHtml(
  t: TemplateDef,
  opts: { brand?: string; accent?: string } = {},
): string {
  const brand = (opts.brand ?? "").trim() || t.brand;
  const accent = /^#[0-9a-fA-F]{6}$/.test(opts.accent ?? "") ? (opts.accent as string) : t.palette.accent;
  const { bg, ink, soft } = t.palette;
  const serif = t.font === "serif";
  const isPrice = ["ecommerce", "real-estate", "hotel", "travel"].includes(t.category);
  const cardTitles = ["精选推荐", "人气之选", "新品上市", "口碑之作", "限时特惠", "经典款式"];
  const featureDescs = [
    "开箱即用的完整版块，改文案换图片就能上线，不用从零排版。",
    "桌面、平板、手机三端自适应，任何屏幕都保持精致观感。",
    "细节经过反复打磨，间距、字号、配色都已调到最佳状态。",
    "结构清晰好维护，后续加页面、改内容都轻轻松松。",
    "加载轻快，单文件部署，放到任何静态空间都能跑。",
    "预留了表单与按钮位置，接上你的业务流程即可获客。",
  ];

  const navLinks = t.pages.map((p, i) => `<a href="#page-${i}">${esc(p)}</a>`).join("");
  const cards = (page: string, offset = 0) =>
    cardTitles
      .map(
        (title, i) => `<article class="card"><div class="thumb t${(i % 3) + 1}"></div>
        <div class="card-head"><h3>${esc(page)} · ${title}</h3><span class="stars">★★★★★</span></div>
        <p>精心打磨的细节与质感，替换成你的图片和文案即可上线展示。</p>
        <div class="card-foot"><a href="#">${isPrice ? `¥${(i + offset + 2) * 199}` : "查看详情 →"}</a>${
          isPrice ? `<s>¥${(i + offset + 3) * 249}</s>` : ""
        }</div></article>`,
      )
      .join("");
  const features = [...t.features, "响应式三端适配", "单文件轻量部署"]
    .slice(0, 6)
    .map(
      (f, i) => `<div class="feature"><div class="feature-num">${String(i + 1).padStart(2, "0")}</div>
      <h3>${esc(f)}</h3><p>${featureDescs[i % featureDescs.length]}</p></div>`,
    )
    .join("");
  const quotes: [string, string, string][] = [
    ["上线一周，咨询量明显变多了，页面质感完全超出预期。", "王女士", "品牌主理人"],
    ["改文案换图片半天就上线了，客户都夸网站做得高级。", "李先生", "创业公司创始人"],
    ["手机上看也特别精致，细节处处见用心，强烈推荐。", "张小姐", "市场负责人"],
  ];
  const testimonials = quotes
    .map(
      ([q, name, role]) => `<figure class="quote"><div class="stars">★★★★★</div>
      <blockquote>“${q}”</blockquote><figcaption><strong>${name}</strong><span>${role}</span></figcaption></figure>`,
    )
    .join("");
  const faqs: [string, string][] = [
    ["这个模板适合我吗？", `适合${categoryOf(t.category).name}相关业务，${t.tags.join("、")}等场景都能直接套用，换上你的品牌名和图片即可。`],
    ["需要会写代码吗？", "不需要。文字、图片、颜色都是改几处就能换，双击打开就能预览效果。"],
    ["手机上打开效果怎么样？", "全站响应式，桌面、平板、手机三端自动适配，排版不会错乱。"],
    ["可以商用吗？", "可以。含商用授权，用于公司官网、店铺、活动页都没问题。"],
  ];
  const faq = faqs.map(([q, a]) => `<div class="faq-item"><h3><span>Q</span>${q}</h3><p>${esc(a)}</p></div>`).join("");

  const sections = t.pages
    .map((page, i) => {
      if (i === 0) {
        return `<section class="hero" id="page-0">
      <p class="kicker">—— ${esc(categoryOf(t.category).name)} · ${esc(t.tags[0] ?? "")}</p>
      <h1>${esc(t.tagline)}</h1>
      <p class="sub">${esc(t.description)}</p>
      <div class="cta"><a class="btn" href="#page-1">${esc(t.pages[1] ?? "开始探索")} →</a><a class="btn ghost" href="#contact">${esc(t.pages[t.pages.length - 1] ?? "联系我们")}</a></div>
      <p class="checks">✓ 响应式三端适配　✓ 商用授权　✓ 终身更新</p>
      <div class="hero-visual"><div class="hero-badge">2026 新品系列<span>查看详情 ›</span></div><div class="hero-rating">★ 4.9 · 3000+ 好评</div></div>
      <div class="stats"><div><strong>12+</strong><span>年行业经验</span></div><div><strong>3000+</strong><span>成功案例</span></div><div><strong>98%</strong><span>客户满意度</span></div><div><strong>24h</strong><span>极速响应</span></div></div>
    </section>
    <section class="block"><p class="kicker">精选系列 ——</p><h2>用设计，定义日常</h2>
      <p class="block-sub">每一个系列都经过反复打磨，只为呈现最好的状态。</p>
      <div class="grid">${cards(page)}</div></section>
    <section class="block"><p class="kicker">为什么选择我们 ——</p><h2>为好体验而生的每个细节</h2>
      <div class="grid features-grid">${features}</div></section>
    <section class="block"><p class="kicker">客户评价 ——</p><h2>他们都说好</h2>
      <div class="grid">${testimonials}</div></section>`;
      }
      const isForm = /联系|预订|预约|报名|购买|查询/.test(page);
      const isList = /菜单|议程|排班|报价|归档|公告|参数|课程表/.test(page);
      const main = isForm
        ? `<div class="form-wrap"><form class="form" onsubmit="event.preventDefault();this.querySelector('.form-ok').hidden=false">
        <h3>在线${esc(page)}</h3><p>填写后我们会在 24 小时内与你联系确认。</p>
        <div class="form-grid">
          <label>您的姓名 *<input required placeholder="请输入姓名" /></label>
          <label>联系电话 *<input required placeholder="请输入手机号" /></label>
          <label>期望日期<input type="date" /></label>
          <label>人数 / 数量<input type="number" min="1" value="1" /></label>
        </div>
        <label class="form-wide">需求描述<textarea rows="4" placeholder="简单描述你的需求…"></textarea></label>
        <button class="btn" type="submit">提交${esc(page)} →</button>
        <p class="form-ok" hidden>提交成功，我们会尽快联系你！</p></form>
        <aside class="contact-card"><h3>联系方式</h3>
        <p>电话 400-000-0000<br />微信 ${esc(brand)}官方<br />地址 你的城市 · 你的街道 88 号<br />营业时间 周一至周日 9:00–21:00</p></aside></div>`
        : isList
          ? `<div class="list-wrap"><div class="rows">${Array.from({ length: 8 }, (_, n) => `
        <div class="row"><span class="row-thumb"></span><span class="row-main"><strong>${esc(page)}条目 ${n + 1}${n < 2 ? ' <em>推荐</em>' : ""}</strong><small>精选推荐 · 人气之选 · 好评如潮</small></span>
        <span class="row-price">¥${(n + 1) * 18 + 10}<small>已售 ${(n + 3) * 128}</small></span></div>`).join("")}
        </div><aside class="contact-card"><h3>温馨提示</h3>
        <p>价格与排期以到店确认为准；提前预约可享专属优惠，团体订单另有折扣，详情咨询客服。</p></aside></div>`
          : `<div class="filters"><span class="filter on">全部</span>${t.tags.map((tag) => `<span class="filter">${esc(tag)}</span>`).join("")}</div>
        <div class="grid">${cards(page, i)}</div>`;
      return `<section class="block" id="page-${i}"><p class="kicker">${esc(brand)} · ${esc(categoryOf(t.category).name)}</p>
      <h2>${esc(page)}</h2>
      <p class="block-sub">${esc(t.description)}这一页完整展示${esc(page)}的全部内容：精选条目、详细介绍与便捷入口，替换成你的真实内容即可。</p>
      ${main}</section>`;
    })
    .join("\n    ");

  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(brand)} · ${esc(t.title)}</title>
<!-- ${esc(t.title)} v${t.version} · TemplateHub 模板库下载 · 单文件模板，改文字和颜色即可上线 -->
<style>
  :root{--bg:${bg};--ink:${ink};--accent:${accent};--soft:${soft}}
  *{box-sizing:border-box;margin:0}
  body{background:var(--bg);color:var(--ink);font-family:${serif ? "'Songti SC','SimSun',serif" : "-apple-system,'PingFang SC','Microsoft YaHei',sans-serif"};line-height:1.7}
  header{position:sticky;top:0;background:var(--bg);border-bottom:1px solid var(--soft);display:flex;justify-content:space-between;align-items:center;padding:16px 6vw;z-index:10;gap:16px}
  .logo{font-size:24px;font-weight:700;letter-spacing:.08em;white-space:nowrap}
  nav{display:flex;gap:24px;flex-wrap:wrap}
  nav a{color:var(--ink);text-decoration:none;font-size:15px;opacity:.75}
  nav a:hover{color:var(--accent);opacity:1}
  .header-cta{background:var(--ink);color:var(--bg);padding:9px 20px;border-radius:999px;text-decoration:none;font-size:14px;font-weight:600;white-space:nowrap}
  .hero{padding:10vh 6vw 6vh;max-width:1200px;margin:0 auto}
  .kicker{color:var(--accent);letter-spacing:.3em;font-size:13px;margin-bottom:16px}
  h1{font-size:clamp(36px,6vw,64px);line-height:1.15;margin-bottom:20px}
  h2{font-size:clamp(26px,4vw,40px);margin-bottom:12px}
  .sub{max-width:680px;opacity:.75;margin-bottom:30px;font-size:17px}
  .cta{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:18px}
  .btn{background:var(--ink);color:var(--bg);padding:13px 28px;border-radius:999px;text-decoration:none;border:0;font-size:15px;font-weight:600;cursor:pointer;display:inline-block}
  .btn.ghost{background:transparent;color:var(--ink);border:1px solid var(--ink)}
  .checks{opacity:.6;font-size:14px;margin-bottom:44px}
  .hero-visual{position:relative;height:min(52vw,460px);border-radius:24px;background:radial-gradient(circle at 80% 18%,rgba(255,255,255,.5),transparent 40%),linear-gradient(140deg,var(--soft),var(--accent) 130%);overflow:hidden}
  .hero-badge{position:absolute;left:28px;bottom:28px;background:rgba(255,255,255,.92);color:#26221f;border-radius:14px;padding:14px 20px;font-weight:700}
  .hero-badge span{display:block;font-size:13px;font-weight:400;opacity:.65}
  .hero-rating{position:absolute;right:24px;bottom:28px;background:rgba(255,255,255,.9);color:#26221f;border-radius:12px;padding:9px 16px;font-weight:700;font-size:14px}
  .stats{display:flex;gap:56px;flex-wrap:wrap;margin-top:52px}
  .stats strong{display:block;font-size:34px}
  .stats span{opacity:.6;font-size:14px}
  .block{padding:8vh 6vw;max-width:1200px;margin:0 auto}
  .block-sub{opacity:.68;max-width:760px;margin-bottom:32px}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:22px}
  .card{background:#fff2;border:1px solid var(--soft);border-radius:18px;padding:18px}
  .thumb{height:160px;border-radius:12px;margin-bottom:14px;background:linear-gradient(135deg,var(--soft),var(--accent))}
  .thumb.t2{background:linear-gradient(135deg,var(--accent),var(--soft))}
  .thumb.t3{background:radial-gradient(circle at 78% 22%,rgba(255,255,255,.55),transparent 42%),linear-gradient(160deg,var(--soft),#0003)}
  .card-head{display:flex;justify-content:space-between;align-items:center;gap:10px}
  .stars{color:var(--accent);font-size:13px;letter-spacing:.15em}
  .card p{opacity:.7;font-size:14px;margin:8px 0 12px}
  .card-foot{display:flex;justify-content:space-between;align-items:center}
  .card-foot a{color:var(--accent);text-decoration:none;font-weight:700}
  .card-foot s{opacity:.45;font-size:13px}
  .feature{border:1px solid var(--soft);border-radius:18px;padding:26px;background:#fff2}
  .feature-num{width:48px;height:48px;border-radius:14px;background:var(--accent);color:#fff;display:grid;place-items:center;font-weight:800;margin-bottom:16px}
  .feature p{opacity:.68;font-size:14px;margin-top:8px}
  .quote{border:1px solid var(--soft);border-radius:18px;padding:26px;background:#fff2}
  .quote blockquote{font-size:16px;margin:14px 0 20px}
  .quote figcaption strong{display:block}
  .quote figcaption span{opacity:.55;font-size:13px}
  .faq-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:22px}
  .faq-item{border:1px solid var(--soft);border-radius:18px;padding:26px;background:#fff2}
  .faq-item h3 span{color:var(--accent);margin-right:8px}
  .faq-item p{opacity:.68;font-size:14px;margin-top:10px}
  .filters{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:28px}
  .filter{border:1px solid var(--soft);border-radius:999px;padding:7px 18px;font-size:14px;font-weight:600}
  .filter.on{background:var(--ink);color:var(--bg)}
  .form-wrap,.list-wrap{display:grid;grid-template-columns:1.5fr 1fr;gap:26px;align-items:start}
  .form,.rows,.contact-card{border:1px solid var(--soft);border-radius:20px;padding:30px;background:#fff2}
  .form p{opacity:.65;font-size:14px;margin:6px 0 22px}
  .form-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
  .form label{display:block;font-size:14px;font-weight:600}
  .form input,.form textarea{width:100%;margin-top:7px;padding:12px 14px;border:1px solid var(--soft);border-radius:12px;background:transparent;color:var(--ink);font:inherit;font-weight:400}
  .form-wide{margin:16px 0 22px}
  .form-ok{color:var(--accent);font-weight:700}
  .contact-card p{opacity:.72;font-size:14px;margin-top:10px;line-height:2}
  .rows{padding:8px 30px}
  .row{display:flex;align-items:center;gap:18px;padding:18px 0;border-bottom:1px solid var(--soft)}
  .row:last-child{border-bottom:0}
  .row-thumb{width:52px;height:52px;border-radius:12px;background:linear-gradient(135deg,var(--soft),var(--accent));flex-shrink:0}
  .row-main{flex:1}
  .row-main strong{display:block}
  .row-main em{color:var(--accent);border:1px solid var(--accent);border-radius:999px;padding:1px 9px;font-size:12px;font-style:normal}
  .row-main small,.row-price small{display:block;opacity:.55;font-size:13px}
  .row-price{text-align:right;color:var(--accent);font-weight:800;font-size:18px}
  .cta-band{margin:0 6vw 8vh;border-radius:26px;padding:64px 6vw;text-align:center;background:linear-gradient(130deg,var(--accent),var(--soft) 170%);color:#fff}
  .cta-band h2{margin-bottom:12px}
  .cta-band p{opacity:.88;margin-bottom:28px}
  .cta-band .btn{background:#171717;color:#fff}
  footer{background:var(--ink);color:var(--bg);padding:64px 6vw 32px}
  .footer-grid{display:grid;grid-template-columns:1.6fr 1fr 1fr 1.2fr;gap:36px;max-width:1200px;margin:0 auto}
  footer h4{margin-bottom:16px}
  footer p,footer a{opacity:.68;font-size:14px}
  footer a{display:block;color:var(--bg);text-decoration:none;margin-bottom:10px}
  .footer-logo{font-size:26px;font-weight:800;letter-spacing:.08em;margin-bottom:14px}
  .footer-bottom{max-width:1200px;margin:44px auto 0;padding-top:22px;border-top:1px solid #ffffff2e;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;font-size:13px;opacity:.6}
  @media(max-width:820px){nav{display:none}.form-wrap,.list-wrap{grid-template-columns:1fr}.footer-grid{grid-template-columns:1fr 1fr}.hero{padding-top:7vh}}
  @media(max-width:520px){.form-grid{grid-template-columns:1fr}.footer-grid{grid-template-columns:1fr}.stats{gap:32px}}
</style>
</head>
<body>
<header><div class="logo">${esc(brand)}</div><nav>${navLinks}</nav><a class="header-cta" href="#contact">${esc(t.pages[t.pages.length - 1] ?? "联系我们")}</a></header>
<main>
    ${sections}
    <section class="block"><p class="kicker">常见问题 ——</p><h2>你想知道的都在这里</h2>
      <div class="faq-grid">${faq}</div></section>
    <section class="cta-band" id="contact"><h2>${esc(t.tagline)}</h2>
      <p>现在就开始，把你的品牌装进这套模板里。</p>
      <a class="btn" href="#page-0">回到顶部 ↑</a></section>
</main>
<footer>
  <div class="footer-grid">
    <div><div class="footer-logo">${esc(brand)}</div><p>${esc(t.description)}</p></div>
    <div><h4>快速导航</h4>${navLinks}</div>
    <div><h4>热门标签</h4>${t.tags.map((tag) => `<a href="#page-0">${esc(tag)}</a>`).join("")}</div>
    <div><h4>联系我们</h4><p>电话 400-000-0000<br />邮箱 hello@example.com<br />地址 你的城市 · 你的街道 88 号<br />营业时间 周一至周日 9:00–21:00</p></div>
  </div>
  <div class="footer-bottom"><span>© 2026 ${esc(brand)} 版权所有</span><span>${esc(t.title)} · TemplateHub 模板库 · v${t.version}</span></div>
</footer>
</body>
</html>`;
}
