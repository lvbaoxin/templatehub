<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { imgAt, onImgErr } from '../images.js'
defineProps({ t: Object })
const left = ref({ d: 0, h: 0, m: 0, s: 0 }), done = ref(false)
let timer
onMounted(() => {
  const target = Date.now() + 26 * 864e5 + 11 * 36e5
  const tick = () => { let x = Math.max(0, target - Date.now())
    left.value = { d: Math.floor(x / 864e5), h: Math.floor(x / 36e5) % 24, m: Math.floor(x / 6e4) % 60, s: Math.floor(x / 1e3) % 60 } }
  tick(); timer = setInterval(tick, 1000)
})
onUnmounted(() => clearInterval(timer))
</script>
<template>
<div class="soon">
  <img class="bg" :src="imgAt(t,0,1900)" @error="onImgErr">
  <div class="veil"></div>
  <header class="snav"><strong>{{ t.brand }}</strong><nav><a>产品预告</a><a>团队</a><a>联系</a></nav></header>
  <main class="center">
    <span class="pill">🚀 COMING SOON · 即将上线</span>
    <h1>{{ t.tagline }}</h1><p>{{ t.description }}</p>
    <div class="countdown">
      <div><strong>{{ left.d }}</strong><span>天 DAYS</span></div>
      <div><strong>{{ left.h }}</strong><span>时 HOURS</span></div>
      <div><strong>{{ left.m }}</strong><span>分 MINS</span></div>
      <div><strong>{{ left.s }}</strong><span>秒 SECS</span></div></div>
    <form v-if="!done" @submit.prevent="done=true">
      <input type="email" required placeholder="输入邮箱，上线第一时间通知你">
      <button>预约通知</button></form>
    <div v-else class="done">🎉 预约成功！上线时我们会第一时间邮件通知你。</div>
    <p class="note">已有 12,486 人预约 · 首批用户享终身 5 折</p>
    <div class="features"><span v-for="f in t.features" :key="f">✓ {{ f }}</span></div>
  </main>
  <footer class="sfoot">© 2026 {{ t.brand }} · {{ t.tags.join(' / ') }}</footer>
</div>
</template>
<style scoped>
.soon{position:relative;min-height:100vh;color:#fff;display:flex;flex-direction:column;overflow:hidden;background:#0d1020}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.veil{position:absolute;inset:0;background:linear-gradient(180deg,#0d1020cc,#0d102099 45%,#0d1020e6)}
.snav{position:relative;display:flex;align-items:center;gap:32px;padding:24px 6vw}
.snav strong{font-size:25px;letter-spacing:2px}.snav nav{display:flex;gap:28px;margin-left:auto}.snav a{cursor:pointer;color:#ffffffd9}
.center{position:relative;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:40px 6vw}
.pill{background:#ffffff22;border:1px solid #ffffff44;backdrop-filter:blur(8px);padding:8px 20px;border-radius:99px;letter-spacing:2px;font-size:13.5px}
.center h1{font-size:clamp(40px,7vw,84px);margin:28px 0 18px;line-height:1.12;max-width:960px}
.center>p{font-size:18px;line-height:1.9;color:#ffffffd9;max-width:700px;margin:0}
.countdown{display:flex;gap:16px;margin:46px 0 40px;flex-wrap:wrap;justify-content:center}
.countdown div{background:#ffffff1c;border:1px solid #ffffff38;backdrop-filter:blur(10px);border-radius:18px;width:118px;padding:22px 0;display:flex;flex-direction:column}
.countdown strong{font-size:48px;line-height:1}.countdown span{color:#ffffffb3;font-size:12.5px;letter-spacing:2px;margin-top:9px}
.center form{display:flex;background:#fff;border-radius:99px;padding:6px;width:min(560px,100%)}
.center input{flex:1;border:0;outline:0;padding:13px 22px;font-size:15.5px;border-radius:99px;min-width:0}
.center form button{background:var(--acc);color:#fff;border:0;padding:13px 32px;border-radius:99px;cursor:pointer;font-size:15.5px;font-weight:600}
.done{background:#10b98133;border:1px solid #10b98188;padding:16px 30px;border-radius:99px;font-size:16px}
.note{color:#ffffffb3;margin-top:18px}
.features{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:34px}
.features span{background:#ffffff1c;border:1px solid #ffffff30;padding:8px 18px;border-radius:99px;font-size:14px}
.sfoot{position:relative;text-align:center;padding:28px;color:#ffffff99}
@media(max-width:700px){.countdown div{width:78px}.countdown strong{font-size:34px}.snav nav{display:none}}
</style>
