<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { imgAt, AV, onImgErr } from '../images.js'
const props = defineProps({ t: Object })
const wedding = /wedding/.test(props.t.slug)
const left = ref({ d: 0, h: 0, m: 0, s: 0 })
let timer
onMounted(() => {
  const target = Date.now() + 18 * 864e5 + 7 * 36e5
  const tick = () => { let x = Math.max(0, target - Date.now())
    left.value = { d: Math.floor(x / 864e5), h: Math.floor(x / 36e5) % 24, m: Math.floor(x / 6e4) % 60, s: Math.floor(x / 1e3) % 60 } }
  tick(); timer = setInterval(tick, 1000)
})
onUnmounted(() => clearInterval(timer))
const agenda = wedding ? [['10:00','新娘化妆造型','化妆间'],['11:30','接亲游戏','新娘家'],['16:00','户外草坪仪式','湖畔草坪'],['18:00','婚宴晚宴','宴会厅'],['20:30','After Party','露台酒吧']]
: [['09:00','开幕致辞：AI 时代的新机遇','主会场'],['09:40','主题演讲：大模型落地实践','主会场'],['11:00','圆桌论坛：创业与资本','分会场A'],['14:00','产品发布与现场演示','主会场'],['16:30','自由交流与项目对接','展览区']]
const guests = wedding ? [['苏晴 & 陆远','新人'],['林小满','伴娘'],['陈默','伴郎'],['王老师','证婚人']]
: [['张博士','AI 研究院院长'],['李总','头部科技公司 VP'],['王教授','知名大学教授'],['刘创始人','独角兽公司 CEO']]
</script>
<template>
<div class="ev" :class="{wedding}">
  <header class="enav"><strong>{{ t.brand }}</strong>
    <nav><a>{{ wedding?'我们的故事':'议程' }}</a><a>{{ wedding?'婚礼流程':'嘉宾' }}</a><a>{{ wedding?'相册':'票务' }}</a><a>地点</a></nav>
    <button class="ebtn sm">{{ wedding?'回复出席':'立即报名' }}</button></header>
  <section class="hero"><img :src="imgAt(t,0,1900)" @error="onImgErr">
    <div class="htext"><span>{{ wedding?'WEDDING INVITATION':'2026 年度峰会 · 上海' }}</span>
      <h1>{{ t.tagline }}</h1><p>{{ t.description }}</p>
      <div class="meta"><span>📅 2027年1月16日</span><span>📍 {{ wedding?'云栖庄园 · 湖畔草坪':'上海国际会议中心' }}</span></div>
      <div class="countdown">
        <div><strong>{{ left.d }}</strong><span>天</span></div><div><strong>{{ left.h }}</strong><span>时</span></div>
        <div><strong>{{ left.m }}</strong><span>分</span></div><div><strong>{{ left.s }}</strong><span>秒</span></div></div>
      <button class="ebtn big">{{ wedding?'确认出席 RSVP':'立即报名 · 早鸟票 ¥399' }}</button></div></section>
  <section class="sec"><h2>{{ wedding?'婚礼流程':'大会日程' }}</h2>
    <div class="agenda"><article v-for="a in agenda" :key="a[0]">
      <time>{{ a[0] }}</time><div class="dot"></div>
      <div><h3>{{ a[1] }}</h3><p>📍 {{ a[2] }}</p></div></article></div></section>
  <section class="sec tint"><h2>{{ wedding?'婚礼主角与挚友':'演讲嘉宾' }}</h2>
    <div class="guests"><article v-for="(g,i) in guests" :key="g[0]">
      <img :src="AV(16+i*18)"><h3>{{ g[0] }}</h3><p>{{ g[1] }}</p></article></div></section>
  <section class="sec"><h2>{{ wedding?'幸福瞬间':'往届盛况' }}</h2>
    <div class="ggrid"><img v-for="i in 6" :key="i" :src="imgAt(t,i,800)" loading="lazy" @error="onImgErr" :class="{wide:i===2}"></div></section>
  <section v-if="!wedding" class="sec tint"><h2>票务方案</h2><div class="tickets">
    <article v-for="(x,i) in [['早鸟票','¥399','全天议程、资料包、午餐'],['标准票','¥699','全天议程、资料包、午餐、晚宴'],['VIP票','¥1,499','前排席位、嘉宾晚宴、1对1交流']]" :key="x[0]" :class="{hot:i===1}">
      <span v-if="i===1" class="rec">最受欢迎</span><h3>{{ x[0] }}</h3><strong>{{ x[1] }}</strong><p>{{ x[2] }}</p>
      <button class="ebtn">立即购票</button></article></div></section>
  <section class="register"><div><h2>{{ wedding?'回复出席':'报名参会' }}</h2>
    <p>{{ wedding?'请于1月5日前回复，方便我们安排座位与餐食。':'名额有限，早鸟票售完即止。团体报名5人以上享8折。' }}</p>
    <p>📞 400-888-0000<br>✉️ hello@{{ t.slug }}.com</p></div>
    <form @submit.prevent><input placeholder="姓名"><input placeholder="手机号">
      <select><option>{{ wedding?'出席 · 1人':'早鸟票 ¥399' }}</option><option>{{ wedding?'出席 · 2人':'标准票 ¥699' }}</option><option>{{ wedding?'遗憾缺席':'VIP票 ¥1,499' }}</option></select>
      <input placeholder="备注（饮食/发票等）"><button class="ebtn">提交{{ wedding?'回复':'报名' }}</button></form></section>
  <footer class="efoot"><strong>{{ t.brand }}</strong><p>{{ t.tagline }}</p><p>© 2026 {{ t.brand }}</p></footer>
</div>
</template>
<style scoped>
.ev{background:#fff;color:#2a2135}.ev.wedding{background:#fdf9f4;color:#4a3b32}
.enav{position:absolute;top:0;left:0;right:0;z-index:3;display:flex;align-items:center;gap:32px;padding:22px 5vw;color:#fff}
.enav strong{font-size:24px;letter-spacing:2px}.enav nav{display:flex;gap:28px;margin-left:auto}.enav a{cursor:pointer}
.ebtn{background:var(--acc);color:#fff;border:0;padding:13px 30px;border-radius:99px;cursor:pointer;font-size:15.5px}
.ebtn.sm{padding:10px 24px}.ebtn.big{font-size:17px;padding:16px 40px}
.hero{position:relative;min-height:96vh;display:flex;align-items:center;justify-content:center;text-align:center}
.hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.6)}
.htext{position:relative;padding:130px 6vw;color:#fff;max-width:860px}
.htext>span{letter-spacing:5px;color:#ffffffd9}
.htext h1{font-size:clamp(38px,6.4vw,76px);margin:18px 0;line-height:1.15}
.htext p{font-size:17px;line-height:1.85;color:#ffffffdf}
.meta{display:flex;gap:30px;justify-content:center;margin:24px;flex-wrap:wrap}
.countdown{display:flex;gap:14px;justify-content:center;margin:30px 0 36px}
.countdown div{background:#ffffff26;backdrop-filter:blur(8px);border:1px solid #ffffff55;border-radius:16px;width:92px;padding:16px 0;display:flex;flex-direction:column}
.countdown strong{font-size:38px}.countdown span{color:#ffffffc9;font-size:13px}
.sec{padding:68px 6vw}.sec.tint{background:#f7f3fb}.wedding .sec.tint{background:#f7efe4}
.sec h2{font-size:31px;text-align:center;margin:0 0 40px}
.agenda{max-width:760px;margin:auto}
.agenda article{display:flex;gap:26px;align-items:flex-start;padding:20px 0;border-bottom:1px dashed #e3d9ee}
.agenda time{font-size:21px;font-weight:800;color:var(--acc);width:76px;flex:none}
.agenda .dot{width:14px;height:14px;border-radius:50%;background:var(--acc);margin-top:7px;flex:none;box-shadow:0 0 0 5px #c026d322}
.agenda h3{margin:0 0 5px;font-size:18.5px}.agenda p{margin:0;color:#8b7f9e}
.guests{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:22px;max-width:980px;margin:auto}
.guests article{background:#fff;border-radius:18px;padding:32px;text-align:center;box-shadow:0 10px 28px #2a213514}
.guests img{width:104px;height:104px;border-radius:50%}.guests h3{margin:16px 0 5px}.guests p{color:#8b7f9e;margin:0}
.ggrid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.ggrid img{width:100%;height:220px;object-fit:cover;border-radius:14px}.ggrid img.wide{grid-column:span 2}
.tickets{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:22px;max-width:980px;margin:auto}
.tickets article{background:#fff;border:1.5px solid #eadff5;border-radius:20px;padding:36px;text-align:center;position:relative}
.tickets article.hot{border-color:var(--acc);box-shadow:0 20px 44px #c026d326;transform:scale(1.03)}
.rec{position:absolute;top:-14px;left:50%;transform:translateX(-50%);background:var(--acc);color:#fff;padding:4px 18px;border-radius:99px;font-size:13px}
.tickets strong{display:block;font-size:40px;color:var(--acc);margin:14px}.tickets p{color:#8b7f9e;line-height:1.8}
.register{margin:0 6vw 72px;background:linear-gradient(115deg,var(--acc),#2a2135);color:#fff;border-radius:24px;padding:52px;display:grid;grid-template-columns:1fr 1.1fr;gap:48px}
.register h2{font-size:32px;margin:0 0 14px}.register p{line-height:1.9;color:#ffffffd9}
.register form{display:flex;flex-direction:column;gap:13px}
.register input,.register select{padding:14px 18px;border-radius:12px;border:0;font-size:15px}
.register .ebtn{background:#fff;color:#111;font-weight:700}
.efoot{text-align:center;padding:44px 6vw;color:#8b7f9e}.efoot strong{color:inherit;font-size:23px;letter-spacing:2px}
@media(max-width:860px){.enav nav{display:none}.ggrid{grid-template-columns:1fr 1fr}.register{grid-template-columns:1fr}}
</style>
