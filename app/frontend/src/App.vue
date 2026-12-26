<script setup>
import { computed, onMounted, ref } from 'vue'
import { api, downloadTemplate, getToken, setToken } from './api.js'

const view = ref('home') // home | detail | vip | admin | favorites
const user = ref(null)
const categories = ref([])
const templates = ref([])
const total = ref(0)
const category = ref('all')
const tier = ref('all')
const q = ref('')
const current = ref(null)
const related = ref([])
const device = ref('desktop')
const pageIdx = ref(0)
const authMode = ref('login')
const authForm = ref({ username: '', password: '' })
const showAuth = ref(false)
const msg = ref('')
const users = ref([])
const grant = ref({ username: '', days: 365 })

const deviceWidth = computed(() =>
  device.value === 'mobile' ? '390px' : device.value === 'tablet' ? '768px' : '100%')

async function loadTemplates() {
  const params = new URLSearchParams({ category: category.value, tier: tier.value, q: q.value })
  const data = await api(`/api/templates?${params}`)
  templates.value = data.templates
  total.value = data.total
}
async function loadMe() {
  if (!getToken()) return
  try { user.value = (await api('/api/auth/me')).user } catch { setToken('') }
}
async function openDetail(t) {
  const data = await api(`/api/templates/${t.slug}`)
  current.value = data.template
  related.value = data.related
  pageIdx.value = 0
  view.value = 'detail'
  window.scrollTo(0, 0)
}
async function submitAuth() {
  try {
    const data = await api(`/api/auth/${authMode.value}`, {
      method: 'POST', body: JSON.stringify(authForm.value)
    })
    setToken(data.token)
    user.value = data.user
    showAuth.value = false
    msg.value = `欢迎，${data.user.username}`
    loadTemplates()
  } catch (e) { msg.value = e.message }
}
async function logout() {
  try { await api('/api/auth/logout', { method: 'POST' }) } catch {}
  setToken(''); user.value = null; view.value = 'home'; loadTemplates()
}
async function toggleFav(t) {
  if (!user.value) { showAuth.value = true; return }
  try {
    const data = await api(`/api/templates/${t.slug}/favorite`, { method: 'POST' })
    t.isFavorite = data.isFavorite
    if (current.value?.slug === t.slug) current.value.isFavorite = data.isFavorite
  } catch (e) { msg.value = e.message }
}
async function download(t) {
  if (!user.value) { showAuth.value = true; msg.value = '登录后可下载'; return }
  if (t.tier === 'vip' && !user.value.isVip) { view.value = 'vip'; return }
  try { await downloadTemplate(t.slug); msg.value = '下载已开始' }
  catch (e) { msg.value = e.message }
}
async function openFavorites() {
  if (!user.value) { showAuth.value = true; return }
  templates.value = (await api('/api/my/favorites')).templates
  total.value = templates.value.length
  view.value = 'favorites'
}
async function openAdmin() {
  users.value = (await api('/api/admin/users')).users
  view.value = 'admin'
}
async function grantVip() {
  try {
    const data = await api('/api/admin/grant-vip', {
      method: 'POST', body: JSON.stringify(grant.value)
    })
    msg.value = `已给 ${data.user.username} 开通 VIP`
    openAdmin()
  } catch (e) { msg.value = e.message }
}
const fmtDate = ms => ms ? new Date(ms).toLocaleDateString('zh-CN') : '—'

onMounted(async () => {
  categories.value = (await api('/api/categories')).categories
  await loadMe()
  await loadTemplates()
})
</script>

<template>
  <header class="topbar">
    <button class="logo" @click="view = 'home'; loadTemplates()">Template<span>Hub</span></button>
    <nav>
      <button @click="view = 'home'; loadTemplates()">模板库</button>
      <button @click="openFavorites">我的收藏</button>
      <button class="vip-link" @click="view = 'vip'">VIP ¥99/年</button>
      <button v-if="user?.isAdmin" @click="openAdmin">站长管理</button>
    </nav>
    <div class="auth-area">
      <template v-if="user">
        <span>{{ user.username }}<em v-if="user.isVip" class="vip-badge">VIP</em></span>
        <button @click="logout">退出</button>
      </template>
      <button v-else class="primary" @click="showAuth = true">登录 / 注册</button>
    </div>
  </header>

  <p v-if="msg" class="toast" @click="msg = ''">{{ msg }}</p>

  <main v-if="view === 'home' || view === 'favorites'">
    <section class="hero">
      <h1>{{ view === 'favorites' ? '我的收藏' : '好模板，拿来就能上线' }}</h1>
      <p>53 套模板 · 23 大分类 · 10 套旗舰独立版（HTML/CSS/JS 文件包）</p>
      <div class="search-row">
        <input v-model="q" placeholder="搜索模板、行业、关键词…" @keyup.enter="loadTemplates">
        <button class="primary" @click="loadTemplates">搜索</button>
        <select v-model="tier" @change="loadTemplates">
          <option value="all">全部</option><option value="free">免费</option><option value="vip">VIP</option>
        </select>
      </div>
    </section>
    <div class="layout">
      <aside class="cats">
        <button :class="{ on: category === 'all' }" @click="category = 'all'; loadTemplates()">全部模板</button>
        <button v-for="c in categories" :key="c.slug" :class="{ on: category === c.slug }"
          @click="category = c.slug; loadTemplates()">{{ c.name }} <small>{{ c.count }}</small></button>
      </aside>
      <section class="grid-wrap">
        <p class="count">共 {{ total }} 套</p>
        <div class="grid">
          <article v-for="t in templates" :key="t.slug" class="card">
            <div class="thumb" :style="{ background: `linear-gradient(135deg, ${t.palette.soft}, ${t.palette.accent})` }"
              @click="openDetail(t)">
              <strong :style="{ color: t.palette.ink }">{{ t.brand }}</strong>
              <span>{{ t.tagline }}</span>
            </div>
            <div class="card-body">
              <h3 @click="openDetail(t)">{{ t.title }}</h3>
              <p>{{ t.categoryName }} · 下载 {{ t.downloadCount }}</p>
              <div class="tags">
                <em v-if="t.flagship" class="flag">旗舰独立版</em>
                <em :class="t.tier">{{ t.tier === 'vip' ? 'VIP' : '免费' }}</em>
              </div>
              <div class="card-actions">
                <button @click="openDetail(t)">预览</button>
                <button @click="toggleFav(t)">{{ t.isFavorite ? '★ 已收藏' : '☆ 收藏' }}</button>
                <button class="primary" @click="download(t)">下载</button>
              </div>
            </div>
          </article>
        </div>
        <p v-if="!templates.length" class="empty">没有符合条件的模板</p>
      </section>
    </div>
  </main>

  <main v-else-if="view === 'detail' && current" class="detail">
    <button class="back" @click="view = 'home'">← 返回模板库</button>
    <h1>{{ current.title }}
      <em v-if="current.flagship" class="flag">旗舰独立版 · zip 文件包</em>
      <em :class="current.tier">{{ current.tier === 'vip' ? 'VIP' : '免费' }}</em>
    </h1>
    <p class="sub">{{ current.description }}</p>
    <div class="toolbar">
      <div>
        <button v-for="d in [['desktop','桌面'],['tablet','平板'],['mobile','手机']]" :key="d[0]"
          :class="{ on: device === d[0] }" @click="device = d[0]">{{ d[1] }}</button>
      </div>
      <div>
        <button @click="toggleFav(current)">{{ current.isFavorite ? '★ 已收藏' : '☆ 收藏' }}</button>
        <button class="primary" @click="download(current)">下载{{ current.flagship ? ' zip 文件包' : ' HTML' }}</button>
      </div>
    </div>
    <div class="preview-pages">
      <button v-for="(p, i) in current.pages" :key="p" :class="{ on: pageIdx === i }"
        @click="pageIdx = i">{{ p }}</button>
    </div>
    <div class="preview" :style="{ maxWidth: deviceWidth, background: current.palette.bg, color: current.palette.ink }">
      <div class="pv-nav"><strong>{{ current.brand }}</strong>
        <span v-for="p in current.pages" :key="p">{{ p }}</span></div>
      <h2>{{ pageIdx === 0 ? current.tagline : current.pages[pageIdx] }}</h2>
      <p>{{ current.description }}</p>
      <div class="pv-grid">
        <article v-for="f in current.features" :key="f" :style="{ background: current.palette.soft }">
          <h4>{{ f }}</h4><p>完整版块，改文案换图片即可上线。</p>
        </article>
      </div>
      <button class="primary" :style="{ background: current.palette.accent }">开始探索 →</button>
    </div>
    <h3>相关模板</h3>
    <div class="grid small">
      <article v-for="t in related" :key="t.slug" class="card" @click="openDetail(t)">
        <div class="thumb" :style="{ background: `linear-gradient(135deg, ${t.palette.soft}, ${t.palette.accent})` }">
          <strong>{{ t.brand }}</strong></div>
        <div class="card-body"><h3>{{ t.title }}</h3></div>
      </article>
    </div>
  </main>

  <main v-else-if="view === 'vip'" class="vip-page">
    <h1>VIP 会员 <span>¥99/年</span></h1>
    <p>开通后一年内不限次下载全部 VIP 模板，含 10 套旗舰独立版 zip 文件包。</p>
    <ol class="steps">
      <li><strong>注册账号</strong>：先在本页右上角注册，记住你的用户名。</li>
      <li><strong>联系站长付款</strong>：微信 / 支付宝付款 ¥99，备注你的注册用户名。</li>
      <li><strong>人工开通</strong>：站长核对到账后在后台给你开通 VIP。</li>
      <li><strong>登录下载</strong>：重新登录即可下载全部 VIP 模板。</li>
    </ol>
    <p v-if="user?.isVip" class="ok">你已是 VIP，到期时间 {{ fmtDate(user.vipUntil) }}</p>
    <button v-else-if="!user" class="primary big" @click="showAuth = true">先注册账号</button>
    <p v-else class="ok">你的用户名是 <strong>{{ user.username }}</strong>，付款时备注它即可。</p>
  </main>

  <main v-else-if="view === 'admin'" class="admin">
    <h1>站长管理 · 人工开通 VIP</h1>
    <form class="grant" @submit.prevent="grantVip">
      <input v-model="grant.username" placeholder="注册用户名" required>
      <input v-model.number="grant.days" type="number" min="1" max="3650">
      <span>天</span>
      <button class="primary">开通 / 延长 VIP</button>
    </form>
    <table>
      <thead><tr><th>ID</th><th>用户名</th><th>VIP</th><th>到期时间</th><th>注册时间</th></tr></thead>
      <tbody>
        <tr v-for="u in users" :key="u.id">
          <td>{{ u.id }}</td><td>{{ u.username }}{{ u.isAdmin ? '（站长）' : '' }}</td>
          <td>{{ u.isVip ? '是' : '否' }}</td><td>{{ fmtDate(u.vipUntil) }}</td>
          <td>{{ fmtDate(u.createdAt) }}</td>
        </tr>
      </tbody>
    </table>
  </main>

  <footer>TemplateHub · 模板商用授权：可用于一个最终项目，不可转售模板本身</footer>

  <div v-if="showAuth" class="modal" @click.self="showAuth = false">
    <form class="auth-box" @submit.prevent="submitAuth">
      <h2>{{ authMode === 'login' ? '登录' : '注册' }}</h2>
      <input v-model="authForm.username" placeholder="用户名" required>
      <input v-model="authForm.password" type="password" placeholder="密码（至少6位）" required>
      <button class="primary big">{{ authMode === 'login' ? '登录' : '注册并登录' }}</button>
      <button type="button" class="link"
        @click="authMode = authMode === 'login' ? 'register' : 'login'">
        {{ authMode === 'login' ? '没有账号？去注册' : '已有账号？去登录' }}
      </button>
    </form>
  </div>
</template>
