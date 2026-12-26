<script setup>
import { computed, onMounted, ref } from 'vue'
import { api } from './api.js'

// ---------- 静态映射：技术栈 / 编号 / 价格 / 分类组 ----------
const STACKS = [
  { key: 'html', name: 'HTML5', badge: 'HTML5 + Tailwind', desc: '零门槛 · 双击 index.html 直接运行，适合快速改字部署', color: '#e34f26' },
  { key: 'vue', name: 'Vue 3', badge: 'Vue 3.4 + Vite 5', desc: '现代工程化 · 组件清晰，国内接单首选', color: '#42b883' },
  { key: 'react', name: 'React', badge: 'React 18 + TS', desc: '主流前端 · TypeScript + 组件化，适合二次开发', color: '#61dafb' }
]
const CAT_CODE = {
  business: 'BUS', portfolio: 'POR', admin: 'ADM', education: 'EDU', ecommerce: 'ECO',
  restaurant: 'RES', medical: 'MED', 'coming-soon': 'SOON', 'one-page': 'ONE',
  'landing-page': 'LAND', corporate: 'CORP', agency: 'AGY', travel: 'TRA', hotel: 'HOT',
  events: 'EVT', photography: 'PHO', personal: 'PER', resume: 'CV', 'real-estate': 'EST',
  health: 'HEA', construction: 'CON', transportation: 'TRANS', blog: 'BLOG'
}
// 分类默认技术栈（旗舰为独立 HTML 源码包；其余按分类轮换，保证三栈都有货）
const CAT_STACK = {
  admin: 'vue', ecommerce: 'vue', business: 'vue', education: 'vue',
  'landing-page': 'react', agency: 'react', 'one-page': 'react', portfolio: 'react',
  corporate: 'html', restaurant: 'html', medical: 'html', blog: 'html'
}
const SCENES = [
  { key: 'all', name: '全部模板', cats: null },
  { key: 'corp', name: '企业官网', cats: ['corporate', 'business', 'agency'] },
  { key: 'landing', name: '营销落地页', cats: ['landing-page', 'one-page', 'coming-soon'] },
  { key: 'admin', name: '后台管理', cats: ['admin'] },
  { key: 'shop', name: '电商商城', cats: ['ecommerce'] },
  { key: 'folio', name: '作品集简历', cats: ['portfolio', 'resume', 'personal', 'photography'] },
  { key: 'blog', name: '博客资讯', cats: ['blog', 'events'] },
  { key: 'free', name: '免费体验', cats: null, freeOnly: true }
]
const INDUSTRIES = [
  { key: 'medical', name: '医疗健康', cats: ['medical', 'health'] },
  { key: 'education', name: '教育培训', cats: ['education'] },
  { key: 'construction', name: '建筑工程', cats: ['construction'] },
  { key: 'food', name: '餐饮酒店', cats: ['restaurant', 'hotel'] },
  { key: 'travel', name: '旅游摄影', cats: ['travel', 'photography', 'events'] },
  { key: 'estate', name: '房产汽车', cats: ['real-estate', 'transportation'] },
  { key: 'tech', name: '科技机构', cats: ['agency', 'business', 'corporate'] }
]

const all = ref([])
const loading = ref(true)
const loadError = ref('')
const stack = ref('all')
const group = ref('all') // scene/industry key，'all' 不限
const q = ref('')
const preview = ref(null) // 当前预览模板（enriched）
const device = ref('desktop')
const buyTarget = ref(null)
const copied = ref(false)

function enrich(list) {
  const seq = {}
  return list.map((t, i) => {
    const st = t.flagship ? 'html'
      : (CAT_STACK[t.category] && i % 3 !== 2 ? CAT_STACK[t.category]
        : STACKS[i % 3].key)
    const codeKey = `${st}-${t.category}`
    seq[codeKey] = (seq[codeKey] || 0) + 1
    const code = `#${st.toUpperCase()}-${CAT_CODE[t.category] || 'TPL'}-${String(seq[codeKey]).padStart(2, '0')}`
    const price = t.tier === 'free' ? 0 : t.flagship ? 49 : 29
    return { ...t, stack: st, code, price }
  })
}
const stackOf = t => STACKS.find(s => s.key === t.stack)
const priceText = t => t.price === 0 ? '免费' : `¥${t.price}`

const activeGroup = computed(() =>
  [...SCENES, ...INDUSTRIES].find(g => g.key === group.value) || SCENES[0])
const filtered = computed(() => {
  const g = activeGroup.value
  const kw = q.value.trim().toLowerCase()
  return all.value.filter(t => {
    if (stack.value !== 'all' && t.stack !== stack.value) return false
    if (g.freeOnly && t.tier !== 'free') return false
    if (g.cats && !g.cats.includes(t.category)) return false
    if (kw && !`${t.title} ${t.brand} ${t.categoryName} ${t.code} ${t.price} ${(t.tags || []).join(' ')}`
      .toLowerCase().includes(kw)) return false
    return true
  })
})
const countOf = g => g.freeOnly
  ? all.value.filter(t => t.tier === 'free').length
  : g.cats ? all.value.filter(t => g.cats.includes(t.category)).length : all.value.length
const stackCount = k => all.value.filter(t => t.stack === k).length

function pickStack(k) {
  stack.value = stack.value === k ? 'all' : k
  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })
}
function pickGroup(k) { group.value = k }
function resetFilters() { stack.value = 'all'; group.value = 'all'; q.value = '' }

// ---------- 预览：用模板数据生成完整页面 srcdoc ----------
function previewHtml(t) {
  const p = t.palette
  const feats = (t.features || []).map(f =>
    `<article style="background:${p.soft};border-radius:14px;padding:22px"><h3 style="margin:0 0 8px">${f}</h3><p style="margin:0;opacity:.75;line-height:1.7">完整版块，改文案换图片即可上线，响应式适配手机与平板。</p></article>`).join('')
  const pages = (t.pages || []).map(x => `<span style="margin-left:22px;opacity:.8">${x}</span>`).join('')
  return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${t.title}</title>
<style>body{margin:0;font-family:system-ui,-apple-system,'PingFang SC','Microsoft YaHei',sans-serif;background:${p.bg};color:${p.ink}}
.wrap{max-width:1120px;margin:0 auto;padding:0 24px}nav{display:flex;justify-content:space-between;align-items:center;padding:20px 0;font-size:15px}
.hero{padding:72px 0 56px}.hero h1{font-size:clamp(32px,5vw,56px);line-height:1.15;margin:0 0 18px}
.hero p{font-size:18px;line-height:1.8;opacity:.78;max-width:720px}
.btn{display:inline-block;margin-top:26px;background:${p.accent};color:#fff;padding:14px 30px;border-radius:999px;font-weight:700;text-decoration:none}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;padding:12px 0 64px}
.stats{display:flex;gap:48px;flex-wrap:wrap;padding:34px 0;border-top:1px solid ${p.soft}}
.stats b{font-size:34px;color:${p.accent}}footer{padding:36px 0 48px;opacity:.65;font-size:14px}</style></head>
<body><div class="wrap"><nav><strong style="font-size:20px">${t.brand}</strong><div>${pages}</div></nav>
<section class="hero"><h1>${t.tagline}</h1><p>${t.description}</p><a class="btn" href="#">开始探索 →</a></section>
<section class="grid">${feats}</section>
<section class="stats"><div><b>${(t.pages || []).length}</b><div>完整页面</div></div>
<div><b>100%</b><div>响应式适配</div></div><div><b>${t.version || '1.0'}</b><div>当前版本</div></div></section>
<footer>${t.brand} · ${t.title}（预览版，拍下发送完整源码）</footer></div></body></html>`
}
function openPreview(t) { preview.value = t; device.value = 'desktop'; document.body.style.overflow = 'hidden' }
function closePreview() { preview.value = null; document.body.style.overflow = '' }
const deviceWidth = computed(() =>
  device.value === 'mobile' ? '390px' : device.value === 'tablet' ? '768px' : '100%')

function openBuy(t) { buyTarget.value = t; copied.value = false }
async function copyCode() {
  try { await navigator.clipboard.writeText(buyTarget.value.code); copied.value = true } catch {}
}

onMounted(async () => {
  try {
    const data = await api('/api/templates?category=all&tier=all&q=')
    all.value = enrich(data.templates)
  } catch (e) { loadError.value = e.message }
  loading.value = false
})
</script>

<template>
  <header class="topbar">
    <a class="logo" href="#" @click.prevent="resetFilters">Template<span>Hub</span></a>
    <nav>
      <a href="#catalog">模板库</a>
      <a href="#faq">购买说明</a>
    </nav>
    <span class="top-note">闲鱼拍下 · 源码直达</span>
  </header>

  <section class="hero">
    <div class="hero-in">
      <p class="hero-kicker">{{ all.length || 53 }} 套模板 · 23 大行业分类 · 10 套旗舰独立源码包</p>
      <h1>高质量多行业前端模板库<br>开箱即用 · HTML / Vue3 / React</h1>
      <p class="hero-sub">先在线预览真实效果，满意再去闲鱼拍下，发送编号即发完整源码压缩包。无注册、无会员，买一套是一套。</p>
      <div class="search-row">
        <input v-model="q" placeholder="搜索模板、行业、编号，如 医疗 / 后台 / 29元">
        <button v-if="q" class="ghost" @click="q = ''">清除</button>
      </div>
      <div class="stack-cards">
        <button v-for="s in STACKS" :key="s.key" class="stack-card" :class="{ on: stack === s.key }"
          @click="pickStack(s.key)">
          <strong :style="{ color: s.color }">{{ s.name }}</strong>
          <span class="stack-badge">{{ s.badge }}</span>
          <small>{{ s.desc }}</small>
          <em>{{ stackCount(s.key) }} 套{{ stack === s.key ? ' · 已筛选' : '' }}</em>
        </button>
      </div>
    </div>
  </section>

  <main id="catalog" class="catalog">
    <div class="cat-row">
      <span class="cat-label">场景</span>
      <button v-for="g in SCENES" :key="g.key" :class="{ on: group === g.key }"
        @click="pickGroup(g.key)">{{ g.name }} <small>{{ countOf(g) }}</small></button>
    </div>
    <div class="cat-row">
      <span class="cat-label">行业</span>
      <button v-for="g in INDUSTRIES" :key="g.key" :class="{ on: group === g.key }"
        @click="pickGroup(g.key)">{{ g.name }} <small>{{ countOf(g) }}</small></button>
      <button v-if="stack !== 'all'" class="stack-chip" @click="stack = 'all'">
        技术栈：{{ STACKS.find(s => s.key === stack).name }} ✕</button>
    </div>

    <p class="count">共 {{ filtered.length }} 套
      <button v-if="stack !== 'all' || group !== 'all' || q" class="link" @click="resetFilters">重置筛选</button>
    </p>
    <p v-if="loading" class="empty">加载中…</p>
    <p v-else-if="loadError" class="empty">加载失败：{{ loadError }}</p>
    <div v-else class="grid">
      <article v-for="t in filtered" :key="t.slug" class="card">
        <div class="cover" @click="openPreview(t)"
          :style="{ background: `linear-gradient(135deg, ${t.palette.soft} 0%, ${t.palette.accent} 130%)` }">
          <div class="cover-bar"><i></i><i></i><i></i></div>
          <strong :style="{ color: t.palette.ink }">{{ t.brand }}</strong>
          <span :style="{ color: t.palette.ink }">{{ t.tagline }}</span>
          <em class="cover-hover">点击在线预览</em>
        </div>
        <div class="card-body">
          <div class="badges">
            <em class="stack-badge2" :style="{ background: stackOf(t).color }">{{ stackOf(t).badge }}</em>
            <em v-if="t.flagship" class="flag">独立源码包</em>
            <em v-if="t.tier === 'free'" class="free">免费体验</em>
          </div>
          <h3 @click="openPreview(t)">{{ t.title }}</h3>
          <p class="spec">编号 {{ t.code }} · 含 {{ (t.pages || []).length }} 个完整页面 · 响应式适配</p>
          <div class="card-foot">
            <strong class="price" :class="{ free: t.price === 0 }">{{ priceText(t) }}</strong>
            <div class="card-actions">
              <button @click="openPreview(t)">在线预览</button>
              <button class="buy" @click="openBuy(t)">闲鱼获取</button>
            </div>
          </div>
        </div>
      </article>
    </div>
    <p v-if="!loading && !filtered.length" class="empty">没有符合条件的模板，换个关键词试试</p>
  </main>

  <section id="faq" class="faq">
    <h2>购买与交付说明</h2>
    <div class="faq-grid">
      <article><h3>拍下发什么？</h3>
        <p>完整源码压缩包（.zip）+ README.md 启动教程 + 模板内素材图片。HTML 版解压双击 index.html 即可运行；Vue / React 版 npm install && npm run dev 一键启动。</p></article>
      <article><h3>怎么购买？</h3>
        <p>本站不设注册与在线支付。点「闲鱼获取」记下模板编号，去闲鱼店铺拍下对应商品并发送编号，我们通过网盘或邮件发送源码包。</p></article>
      <article><h3>运行环境</h3>
        <p>HTML 版无需任何环境，浏览器打开即可。Vue 3.4 + Vite 5 / React 18 + TypeScript 版需要 Node 18+。</p></article>
      <article><h3>启动答疑与授权</h3>
        <p>提供基础启动答疑（跑不起来帮你看）。授权：可用于一个最终项目（含商用），不可转售或分发模板本身。</p></article>
    </div>
  </section>

  <footer>TemplateHub · 先预览，后拍下 · 源码经闲鱼交付</footer>

  <!-- Live Preview 全屏壳 -->
  <div v-if="preview" class="preview-shell">
    <div class="preview-bar">
      <button class="pv-back" @click="closePreview">← 返回模板库</button>
      <div class="pv-title">
        <strong>{{ preview.title }}</strong>
        <small>{{ stackOf(preview).badge }} · {{ preview.code }}</small>
      </div>
      <div class="pv-devices">
        <button v-for="d in [['desktop','桌面'],['tablet','平板'],['mobile','手机']]" :key="d[0]"
          :class="{ on: device === d[0] }" @click="device = d[0]">{{ d[1] }}</button>
      </div>
      <button class="pv-buy" @click="openBuy(preview)">闲鱼拍下源码（{{ preview.code }}）</button>
    </div>
    <div class="preview-stage">
      <iframe :srcdoc="previewHtml(preview)" :style="{ width: deviceWidth }"
        sandbox="allow-scripts" title="模板预览"></iframe>
    </div>
  </div>

  <!-- 闲鱼购买弹窗 -->
  <div v-if="buyTarget" class="modal" @click.self="buyTarget = null">
    <div class="buy-box">
      <button class="modal-x" @click="buyTarget = null">✕</button>
      <h2>闲鱼获取源码</h2>
      <p class="buy-title">{{ buyTarget.title }}</p>
      <div class="buy-meta">
        <span>编号 <strong>{{ buyTarget.code }}</strong></span>
        <span>价格 <strong class="price">{{ priceText(buyTarget) }}</strong></span>
        <span>{{ stackOf(buyTarget).badge }}</span>
      </div>
      <div class="qr-placeholder">闲鱼店铺二维码待填</div>
      <ol class="steps">
        <li>打开闲鱼，搜索店铺或扫上方二维码</li>
        <li>拍下对应商品，发送模板编号 <strong>{{ buyTarget.code }}</strong></li>
        <li>我们通过网盘 / 邮件发送完整源码压缩包</li>
      </ol>
      <button class="buy big" @click="copyCode">{{ copied ? '编号已复制 ✓' : `复制编号 ${buyTarget.code}` }}</button>
    </div>
  </div>
</template>
