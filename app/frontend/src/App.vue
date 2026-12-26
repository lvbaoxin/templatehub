<script setup>
import { ref, computed, onMounted } from 'vue'
import { api } from './api.js'
import { coverOf, onImgErr } from './images.js'
import AdminPanel from './AdminPanel.vue'
import Shop from './demos/Shop.vue'
import Admin from './demos/Admin.vue'
import Restaurant from './demos/Restaurant.vue'
import Medical from './demos/Medical.vue'
import Corporate from './demos/Corporate.vue'
import Portfolio from './demos/Portfolio.vue'
import Blog from './demos/Blog.vue'
import RealEstate from './demos/RealEstate.vue'
import Education from './demos/Education.vue'
import HotelTravel from './demos/HotelTravel.vue'
import Events from './demos/Events.vue'
import Landing from './demos/Landing.vue'
import Construction from './demos/Construction.vue'
import Photography from './demos/Photography.vue'
import Health from './demos/Health.vue'
import Transport from './demos/Transport.vue'
import ComingSoon from './demos/ComingSoon.vue'

const DEMO = {
  ecommerce: Shop, admin: Admin, restaurant: Restaurant, medical: Medical,
  corporate: Corporate, business: Corporate, agency: Corporate,
  portfolio: Portfolio, personal: Portfolio, resume: Portfolio,
  blog: Blog, 'real-estate': RealEstate, education: Education,
  hotel: HotelTravel, travel: HotelTravel, events: Events,
  'landing-page': Landing, 'one-page': Landing, construction: Construction,
  photography: Photography, health: Health, transportation: Transport,
  'coming-soon': ComingSoon,
}

const templates = ref([]), categories = ref([]), loading = ref(true), error = ref('')
const query = ref(''), activeCat = ref('all'), activeStack = ref('all')
const route = ref(parseRoute()), device = ref('desktop')

function parseRoute() {
  const p = location.pathname.split('/').filter(Boolean)
  if (p[0] === 'admin') return { admin: true }
  return p.length >= 2 ? { cat: p[0], slug: p[1] } : null
}
addEventListener('popstate', () => { route.value = parseRoute(); scrollTo(0, 0) })
function go(t) {
  history.pushState({}, '', `/${t.category}/${t.slug}/`)
  route.value = parseRoute(); device.value = 'desktop'; scrollTo(0, 0)
}
function home() { history.pushState({}, '', '/'); route.value = null; scrollTo(0, 0) }

const FLAGSHIP = ['nova-home','apex-consult','dashpro','shopwave','savor','medcare','pulse-landing','agencyx','estatehub','blogmag']
const STACKS = [
  { id: 'html', name: 'HTML5', label: 'HTML5 + Tailwind', desc: '零门槛 · 双击即运行' },
  { id: 'vue', name: 'Vue 3', label: 'Vue 3.4 + Vite 5', desc: '现代工程化 · 组件清晰' },
  { id: 'react', name: 'React', label: 'React 18 + TS', desc: '主流前端 · 类型完整' },
]
function stackOf(t, i) {
  if (FLAGSHIP.includes(t.slug)) return STACKS[0]
  if (['admin','ecommerce','landing-page'].includes(t.category)) return STACKS[i % 2 ? 1 : 2]
  return STACKS[i % 3]
}
const CAT_CODE = { business:'BIZ', portfolio:'FOLIO', admin:'ADMIN', education:'EDU', ecommerce:'SHOP',
  restaurant:'FOOD', medical:'MED', 'coming-soon':'SOON', 'one-page':'ONE', 'landing-page':'LAND',
  corporate:'CORP', agency:'AGCY', travel:'TRIP', hotel:'HOTEL', events:'EVENT', photography:'PHOTO',
  personal:'ME', resume:'CV', 'real-estate':'ESTATE', health:'HEALTH', construction:'BUILD',
  transportation:'TRANS', blog:'BLOG' }
const enriched = computed(() => {
  const seen = {}
  return templates.value.map((t, i) => {
    const stack = stackOf(t, i)
    const key = stack.id + t.category
    seen[key] = (seen[key] || 0) + 1
    return { ...t, stack, flagship: FLAGSHIP.includes(t.slug),
      code: `#${stack.id.toUpperCase()}-${CAT_CODE[t.category] || 'TPL'}-${String(seen[key]).padStart(2, '0')}`,
      cover: coverOf(t),
      badge: t.hot ? 'New' : (i % 4 === 1 ? 'Update' : '') }
  })
})
const catName = s => categories.value.find(c => c.slug === s)?.name || s
const catCount = s => enriched.value.filter(t => t.category === s).length
const filtered = computed(() => enriched.value.filter(t =>
  (activeCat.value === 'all' || t.category === activeCat.value) &&
  (activeStack.value === 'all' || t.stack.id === activeStack.value) &&
  (!query.value || (t.title + t.brand + t.description + t.tags.join(' ') + t.code).toLowerCase().includes(query.value.toLowerCase()))
))
const current = computed(() => route.value?.slug ? enriched.value.find(t => t.slug === route.value.slug) : null)

onMounted(async () => {
  try {
    const d = await api('/api/templates')
    templates.value = d.templates || d.items || []
    const c = await api('/api/categories').catch(() => null)
    categories.value = c?.categories || [...new Set(templates.value.map(t => t.category))].map(s => ({ slug: s, name: s, nameEn: s }))
  } catch (e) { error.value = e.message } finally { loading.value = false }
})
</script>

<template>
  <!-- 站长后台 /admin（前台无入口） -->
  <AdminPanel v-if="route?.admin" :templates="enriched" :categories="categories" />

  <!-- 演示页 /分类slug/模板slug/ -->
  <div v-else-if="current" class="demo-wrap">
    <header class="demo-bar">
      <button class="back" @click="home">← 返回模板库</button>
      <div class="demo-title"><strong>{{ current.brand }} · {{ current.title }}</strong>
        <span class="badge">{{ current.stack.label }}</span><span class="badge soft">{{ catName(current.category) }}</span>
        <span class="badge soft">{{ current.code }}</span></div>
      <div class="devices">
        <button v-for="d in [['desktop','桌面'],['tablet','平板'],['mobile','手机']]" :key="d[0]"
          :class="{ on: device === d[0] }" @click="device = d[0]">{{ d[1] }}</button>
      </div>
    </header>
    <div class="demo-stage">
      <div class="demo-frame" :class="device"
        :style="{ '--bg': current.palette.bg, '--ink': current.palette.ink, '--acc': current.palette.accent, '--soft': current.palette.soft }">
        <component :is="DEMO[current.category] || Corporate" :t="current" />
      </div>
    </div>
  </div>

  <!-- Hub 主页 -->
  <div v-else class="hub">
    <header class="topbar">
      <div class="wrap top-in">
        <strong class="brand">Template<span>Hub</span></strong>
        <nav><a class="on">模板库</a><a href="#delivery">购买与交付</a><a href="#faq">常见问题</a></nav>
        <div class="stack-tabs">
          <button :class="{ on: activeStack === 'all' }" @click="activeStack = 'all'">全部</button>
          <button v-for="s in STACKS" :key="s.id" :class="{ on: activeStack === s.id }" @click="activeStack = s.id">{{ s.name }}</button>
        </div>
      </div>
    </header>

    <section class="hub-hero wrap">
      <h1>高质量多行业前端模板库</h1>
      <p>开箱即用 · 支持 HTML / Vue 3 / React · 共 {{ enriched.length }} 套模板、{{ categories.length }} 个分类，每套均可在线演示</p>
      <div class="search"><input v-model="query" placeholder="搜索模板：医疗、后台、商城、简历…"></div>
      <div class="stack-cards">
        <button v-for="s in STACKS" :key="s.id" :class="{ on: activeStack === s.id }" @click="activeStack = activeStack === s.id ? 'all' : s.id">
          <strong>{{ s.label }}</strong><span>{{ s.desc }}</span>
          <em>{{ enriched.filter(t => t.stack.id === s.id).length }} 套</em>
        </button>
      </div>
    </section>

    <main class="wrap layout">
      <aside class="sidebar">
        <h3>模板分类</h3>
        <button :class="{ on: activeCat === 'all' }" @click="activeCat = 'all'">全部模板 <span>{{ enriched.length }}</span></button>
        <button v-for="c in categories" :key="c.slug" :class="{ on: activeCat === c.slug }" @click="activeCat = c.slug">
          {{ c.name }} <small>{{ c.nameEn }}</small><span>{{ catCount(c.slug) }}</span>
        </button>
      </aside>

      <section class="list">
        <p v-if="loading" class="tip">模板加载中…</p>
        <p v-else-if="error" class="tip err">加载失败：{{ error }}</p>
        <p v-else-if="!filtered.length" class="tip">没有符合条件的模板，换个关键词试试。</p>
        <article v-for="t in filtered" :key="t.slug" class="tpl-card">
          <div class="cover" @click="go(t)">
            <img :src="t.cover" loading="lazy" @error="onImgErr" :alt="t.title">
            <span v-if="t.badge" class="corner" :class="t.badge.toLowerCase()">{{ t.badge }}</span>
            <div class="cover-text">
              <strong>{{ t.brand }}</strong>
              <span>{{ t.tagline }}</span>
              <em>{{ t.stack.label }} · {{ t.pages.length }} 个页面</em>
            </div>
            <span class="cover-hover">点击在线演示</span>
          </div>
          <div class="tpl-body">
            <h2 @click="go(t)">{{ t.brand }} · {{ t.title }}</h2>
            <p class="meta">更新于 {{ t.updatedAt }} · v{{ t.version }} · {{ catName(t.category) }} · {{ t.pages.length }} 个页面 · {{ t.code }}</p>
            <p class="desc">{{ t.description }}</p>
            <div class="badges"><span class="badge">{{ t.stack.label }}</span>
              <span v-if="t.flagship" class="badge gold">独立源码包</span>
              <span class="badge soft">{{ t.tier === 'free' ? '免费体验' : '付费模板' }}</span></div>
            <div class="tpl-actions">
              <button class="btn primary" @click="go(t)">在线演示</button>
              <button class="btn" @click="go(t)">查看详情</button>
            </div>
          </div>
        </article>
      </section>
    </main>

    <section id="delivery" class="wrap info">
      <h2>购买与交付说明</h2>
      <div class="info-grid">
        <article><h3>如何获取源码</h3><p>浏览模板并在线演示，确认效果后联系站长，告知模板编号即可获取对应源码包。</p></article>
        <article><h3>交付内容</h3><p>完整源码压缩包（.zip）+ README 启动教程 + 素材图片，解压后按教程即可本地运行。</p></article>
        <article><h3>运行环境</h3><p>HTML 版双击 index.html 运行；Vue / React 版需要 Node 18+，npm install 后一键启动。</p></article>
        <article><h3>授权说明</h3><p>源码可用于一个最终项目商用，可自由修改；不可转售、再分发模板本身。</p></article>
      </div>
    </section>

    <section id="faq" class="wrap info">
      <h2>常见问题</h2>
      <details><summary>演示和交付的源码一致吗？</summary><p>一致。演示即模板真实页面效果，交付源码结构清晰、带中文注释。</p></details>
      <details><summary>不会部署怎么办？</summary><p>提供基础启动答疑，协助本地跑通；也可沟通代部署到你的服务器。</p></details>
      <details><summary>可以定制修改吗？</summary><p>可以。换品牌、改页面、加功能均可沟通，按工作量报价。</p></details>
    </section>

    <footer class="hub-footer">TemplateHub 模板库 · HTML / Vue 3 / React · 共 {{ enriched.length }} 套模板持续更新</footer>
  </div>
</template>
