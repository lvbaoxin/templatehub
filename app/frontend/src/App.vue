<script setup>
import { ref, computed, onMounted } from 'vue'
import { api } from './api.js'
import { pool, testimonials, faqs } from './content.js'

const templates = ref([]), categories = ref([]), loading = ref(true), error = ref('')
const query = ref(''), activeCat = ref('all'), activeStack = ref('all')
const route = ref(parseRoute()), device = ref('desktop'), demoPage = ref('首页')

function parseRoute() {
  const p = location.pathname.split('/').filter(Boolean)
  return p.length >= 2 ? { cat: p[0], slug: p[1] } : null
}
addEventListener('popstate', () => { route.value = parseRoute(); scrollTo(0, 0) })
function go(t) {
  history.pushState({}, '', `/${t.category}/${t.slug}/`)
  route.value = parseRoute(); demoPage.value = '首页'; device.value = 'desktop'; scrollTo(0, 0)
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
const enriched = computed(() => templates.value.map((t, i) => ({ ...t, stack: stackOf(t, i), flagship: FLAGSHIP.includes(t.slug) })))
const catName = s => categories.value.find(c => c.slug === s)?.name || s
const catCount = s => enriched.value.filter(t => t.category === s).length
const filtered = computed(() => enriched.value.filter(t =>
  (activeCat.value === 'all' || t.category === activeCat.value) &&
  (activeStack.value === 'all' || t.stack.id === activeStack.value) &&
  (!query.value || (t.title + t.brand + t.description + t.tags.join(' ')).toLowerCase().includes(query.value.toLowerCase()))
))
const current = computed(() => route.value ? enriched.value.find(t => t.slug === route.value.slug) : null)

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
  <!-- 演示页 /分类slug/模板slug/ -->
  <div v-if="current" class="demo-wrap">
    <header class="demo-bar">
      <button class="back" @click="home">← 返回模板库</button>
      <div class="demo-title"><strong>{{ current.brand }} · {{ current.title }}</strong>
        <span class="badge">{{ current.stack.label }}</span><span class="badge soft">{{ catName(current.category) }}</span></div>
      <div class="devices">
        <button v-for="d in [['desktop','桌面'],['tablet','平板'],['mobile','手机']]" :key="d[0]"
          :class="{ on: device === d[0] }" @click="device = d[0]">{{ d[1] }}</button>
      </div>
    </header>
    <div class="demo-stage">
      <div class="demo-frame" :class="device" :style="{ '--bg': current.palette.bg, '--ink': current.palette.ink, '--acc': current.palette.accent, '--soft': current.palette.soft }">
        <nav class="site-nav">
          <strong class="logo">{{ current.brand }}</strong>
          <div class="nav-links">
            <a v-for="p in current.pages" :key="p" :class="{ on: demoPage === p }" @click="demoPage = p">{{ p }}</a>
          </div>
          <button class="site-btn sm">立即咨询</button>
        </nav>
        <section class="hero" :class="current.layout">
          <div class="hero-text">
            <span class="eyebrow">{{ current.tags.join(' · ') }}</span>
            <h1>{{ current.tagline }}</h1>
            <p>{{ current.description }}</p>
            <div class="hero-cta"><button class="site-btn">免费获取方案</button><button class="site-btn ghost">查看案例 ↓</button></div>
            <div class="hero-points"><span>✓ 响应式适配</span><span>✓ 源码交付</span><span>✓ 快速上线</span></div>
          </div>
          <div class="hero-art" aria-hidden="true">
            <div class="art-card main"><div class="art-bar"></div><div class="art-line w70"></div><div class="art-line w45"></div>
              <div class="art-grid"><i></i><i></i><i></i></div>
              <div class="art-chart"><i style="height:38%"></i><i style="height:62%"></i><i style="height:48%"></i><i style="height:85%"></i><i style="height:70%"></i></div></div>
            <div class="art-card float">★ 4.9 客户评分</div>
          </div>
        </section>
        <section class="stats">
          <div v-for="s in pool(current).stats" :key="s[1]"><strong>{{ s[0] }}</strong><span>{{ s[1] }}</span></div>
        </section>
        <section class="block">
          <h2>{{ pool(current).unit }}</h2><p class="sub">精选{{ catName(current.category) }}核心内容，信息完整、排版克制，替换文案即可上线。</p>
          <div class="grid3">
            <article v-for="(it, i) in pool(current).items" :key="it[0]" class="card">
              <div class="thumb" :style="{ background: `linear-gradient(135deg, ${current.palette.accent}, ${current.palette.soft})` }"><span>{{ String(i + 1).padStart(2, '0') }}</span></div>
              <h3>{{ it[0] }}</h3><p>{{ it[1] }}</p><footer>{{ it[2] }}</footer>
            </article>
          </div>
        </section>
        <section class="block tint">
          <h2>精选案例</h2><p class="sub">真实项目结构与成果指标，方便快速建立信任。</p>
          <div class="grid3">
            <article v-for="c in pool(current).cases" :key="c[0]" class="case">
              <div class="thumb wide" :style="{ background: `linear-gradient(120deg, ${current.palette.ink}, ${current.palette.accent})` }"></div>
              <h3>{{ c[0] }}</h3><p>{{ c[1] }}</p><span class="metric">{{ c[2] }}</span>
            </article>
          </div>
        </section>
        <section class="block">
          <h2>模板特性</h2>
          <div class="features"><span v-for="f in current.features" :key="f">✓ {{ f }}</span></div>
        </section>
        <section class="block tint">
          <h2>客户评价</h2>
          <div class="grid3">
            <blockquote v-for="t in testimonials" :key="t[0]"><div class="stars">★★★★★</div><p>“{{ t[1] }}”</p><cite>{{ t[0] }}</cite></blockquote>
          </div>
        </section>
        <section class="block">
          <h2>方案与价格</h2><p class="sub">三档方案清晰对比，中间档高亮推荐。</p>
          <div class="grid3 pricing">
            <article v-for="(p, i) in pool(current).plans" :key="p[0]" :class="{ hot: i === 1 }">
              <span v-if="i === 1" class="rec">推荐</span><h3>{{ p[0] }}</h3><strong class="price">{{ p[1] }}</strong>
              <ul><li v-for="x in p.slice(2)" :key="x">✓ {{ x }}</li></ul>
              <button class="site-btn" :class="{ ghost: i !== 1 }">选择{{ p[0] }}</button>
            </article>
          </div>
        </section>
        <section class="block tint">
          <h2>常见问题</h2>
          <details v-for="f in faqs(current)" :key="f[0]"><summary>{{ f[0] }}</summary><p>{{ f[1] }}</p></details>
        </section>
        <section class="block contact">
          <div><h2>联系我们</h2><p>工作日 9:00–18:00，留言后 30 分钟内回复。</p>
            <p>📞 400-888-0000<br>✉️ hello@example.com<br>📍 上海市浦东新区示例路 88 号</p></div>
          <form @submit.prevent>
            <input placeholder="您的姓名" required><input placeholder="手机号 / 微信" required>
            <select><option>咨询模板</option><option>定制开发</option><option>其他合作</option></select>
            <textarea rows="3" placeholder="简单描述您的需求"></textarea>
            <button class="site-btn">提交咨询</button>
          </form>
        </section>
        <footer class="site-footer">
          <div><strong>{{ current.brand }}</strong><p>{{ current.tagline }}</p></div>
          <div><h4>快速导航</h4><a v-for="p in current.pages" :key="p">{{ p }}</a></div>
          <div><h4>服务支持</h4><a>使用文档</a><a>更新日志</a><a>常见问题</a><a>联系我们</a></div>
          <div><h4>关注我们</h4><a>微信公众号</a><a>知乎</a><a>掘金</a><a>GitHub</a></div>
          <p class="copy">© 2026 {{ current.brand }} · {{ current.title }} v{{ current.version }} · 更新于 {{ current.updatedAt }}</p>
        </footer>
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
          <div class="cover" :style="{ '--bg': t.palette.bg, '--ink': t.palette.ink, '--acc': t.palette.accent, '--soft': t.palette.soft }" @click="go(t)">
            <div class="mini-nav"><b>{{ t.brand }}</b><i></i><i></i><i></i><em></em></div>
            <div class="mini-hero">
              <div><span class="mini-tag">{{ t.tags[0] }}</span><strong>{{ t.tagline }}</strong>
                <div class="mini-lines"><i></i><i class="s"></i></div><em class="mini-btn"></em></div>
              <div class="mini-art"><i></i><i></i><i></i></div>
            </div>
            <div class="mini-cards"><i></i><i></i><i></i></div>
            <span class="cover-hover">点击在线演示</span>
          </div>
          <div class="tpl-body">
            <h2 @click="go(t)">{{ t.brand }} · {{ t.title }}</h2>
            <p class="meta">更新于 {{ t.updatedAt }} · v{{ t.version }} · {{ catName(t.category) }} · {{ t.pages.length }} 个页面</p>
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
        <article><h3>如何获取源码</h3><p>浏览模板并在线演示，确认效果后联系站长，告知模板名称即可获取对应源码包。</p></article>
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
