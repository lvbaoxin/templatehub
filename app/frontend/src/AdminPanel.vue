<script setup>
import { ref, computed, onMounted } from 'vue'
const props = defineProps({ templates: Array, categories: Array })
const token = ref(sessionStorage.getItem('th-admin-token') || '')
const user = ref(null), username = ref('admin'), password = ref('')
const error = ref(''), busy = ref(''), query = ref('')
const catName = s => props.categories.find(c => c.slug === s)?.name || s
const list = computed(() => props.templates.filter(t =>
  !query.value || (t.brand + t.title + t.slug + catName(t.category)).toLowerCase().includes(query.value.toLowerCase())))
async function me() {
  if (!token.value) return
  try {
    const r = await fetch('/api/auth/me', { headers: { Authorization: `Bearer ${token.value}` } })
    const d = await r.json()
    if (d.user?.isAdmin) user.value = d.user
    else { token.value = ''; sessionStorage.removeItem('th-admin-token') }
  } catch { /* ignore */ }
}
onMounted(me)
async function login() {
  error.value = ''; busy.value = 'login'
  try {
    const r = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: username.value, password: password.value }) })
    const d = await r.json()
    if (!r.ok) throw new Error(d.detail || '登录失败')
    if (!d.user?.isAdmin) throw new Error('该账号不是站长账号')
    token.value = d.token; user.value = d.user
    sessionStorage.setItem('th-admin-token', d.token)
    password.value = ''
  } catch (e) { error.value = e.message } finally { busy.value = '' }
}
function logout() {
  fetch('/api/auth/logout', { method: 'POST', headers: { Authorization: `Bearer ${token.value}` } }).catch(() => {})
  token.value = ''; user.value = null; sessionStorage.removeItem('th-admin-token')
}
async function download(t) {
  busy.value = t.slug; error.value = ''
  try {
    const r = await fetch(`/api/templates/${t.slug}/download`, { headers: { Authorization: `Bearer ${token.value}` } })
    if (!r.ok) { const d = await r.json().catch(() => ({})); throw new Error(d.detail || `下载失败 (${r.status})`) }
    const blob = await r.blob()
    const name = (r.headers.get('Content-Disposition') || '').match(/filename="?([^"]+)"?/)?.[1] || `${t.slug}-template.zip`
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob); a.download = name; a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 4000)
  } catch (e) { error.value = e.message } finally { busy.value = '' }
}
</script>
<template>
  <div class="admin-page">
    <div v-if="!user" class="login-box">
      <h1>TemplateHub 站长后台</h1><p>登录后可下载全部模板源码压缩包</p>
      <form @submit.prevent="login">
        <input v-model="username" placeholder="站长账号" autocomplete="username" required>
        <input v-model="password" type="password" placeholder="密码" autocomplete="current-password" required>
        <p v-if="error" class="err">{{ error }}</p>
        <button :disabled="busy==='login'">{{ busy==='login' ? '登录中…' : '登录后台' }}</button>
      </form>
    </div>
    <div v-else class="panel">
      <header><div><h1>模板下载后台</h1><p>共 {{ templates.length }} 套 · 旗舰套为独立源码 zip，其余为打包 zip（含 index.html + README）</p></div>
        <div class="who"><span>{{ user.username }}（站长）</span><button class="ghost" @click="logout">退出登录</button></div></header>
      <div class="toolbar"><input v-model="query" placeholder="搜索模板名称 / 分类 / 编号…">
        <span>{{ list.length }} 套</span></div>
      <p v-if="error" class="err">{{ error }}</p>
      <table><thead><tr><th>编号</th><th>模板</th><th>分类</th><th>技术栈</th><th>类型</th><th>版本</th><th>操作</th></tr></thead>
        <tbody><tr v-for="t in list" :key="t.slug">
          <td class="mono">{{ t.code }}</td>
          <td><strong>{{ t.brand }}</strong> · {{ t.title }}</td>
          <td>{{ catName(t.category) }}</td><td>{{ t.stack.label }}</td>
          <td><span class="tag" :class="{gold:t.flagship}">{{ t.flagship ? '旗舰源码包' : '标准包' }}</span></td>
          <td>v{{ t.version }}</td>
          <td><button class="dl" :disabled="busy===t.slug" @click="download(t)">
            {{ busy===t.slug ? '打包中…' : '⬇ 下载 zip' }}</button></td></tr></tbody></table>
    </div>
  </div>
</template>
<style scoped>
.admin-page{min-height:100vh;background:#f4f6fb;color:#1e2433;padding:40px 5vw}
.login-box{max-width:420px;margin:10vh auto;background:#fff;border-radius:22px;padding:44px;box-shadow:0 24px 60px #1e24331f}
.login-box h1{margin:0 0 8px;font-size:26px}.login-box p{color:#8a92a6;margin:0 0 26px}
.login-box form{display:flex;flex-direction:column;gap:14px}
.login-box input{padding:14px 18px;border:1px solid #e2e7f2;border-radius:12px;font-size:15.5px}
.login-box button{background:#4f46e5;color:#fff;border:0;padding:14px;border-radius:12px;font-size:16px;cursor:pointer}
.err{color:#dc2626;background:#fef2f2;border-radius:10px;padding:11px 16px}
.panel{max-width:1180px;margin:auto;background:#fff;border-radius:22px;padding:36px;box-shadow:0 18px 48px #1e243316}
.panel header{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;flex-wrap:wrap}
.panel h1{margin:0 0 6px;font-size:27px}.panel header p{color:#8a92a6;margin:0}
.who{display:flex;gap:14px;align-items:center}.ghost{background:#fff;border:1px solid #e2e7f2;padding:9px 20px;border-radius:99px;cursor:pointer}
.toolbar{display:flex;gap:16px;align-items:center;margin:26px 0 16px}
.toolbar input{flex:1;padding:12px 18px;border:1px solid #e2e7f2;border-radius:99px;font-size:15px}
.toolbar span{color:#8a92a6}
table{width:100%;border-collapse:collapse}
th{text-align:left;color:#8a92a6;font-weight:500;padding:12px 10px;border-bottom:2px solid #eef0f6}
td{padding:13px 10px;border-bottom:1px solid #f4f6fb}
.mono{font-family:ui-monospace,monospace;color:#4f46e5;font-size:13.5px}
.tag{background:#eef0f6;color:#5b6376;padding:3px 11px;border-radius:99px;font-size:12.5px}
.tag.gold{background:#fef3c7;color:#b45309;font-weight:700}
.dl{background:#4f46e5;color:#fff;border:0;padding:9px 20px;border-radius:99px;cursor:pointer;font-size:14px;white-space:nowrap}
.dl:disabled{opacity:.55;cursor:wait}
@media(max-width:760px){table{font-size:13px}td,th{padding:10px 6px}}
</style>
