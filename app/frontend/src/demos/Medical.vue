<script setup>
import { ref } from 'vue'
import { imgAt, AV, onImgErr } from '../images.js'
const props = defineProps({ t: Object })
const dental = /dental/.test(props.t.slug)
const depts = dental ? [['🦷','种植牙','瑞士种植体 · 即刻负重'],['✨','牙齿矫正','隐形矫正 · 儿童早期干预'],['💎','美学修复','全瓷贴面 · 冷光美白'],['🩺','牙周治疗','超声洁牙 · 牙周刮治'],['👶','儿童齿科','涂氟窝沟封闭 · 舒适治疗'],['🔬','根管治疗','显微根管 · 无痛麻醉']]
: [['❤️','心血管内科','高血压 · 冠心病 · 心律失常'],['🧠','神经内科','头痛眩晕 · 睡眠障碍'],['🦴','骨科','关节置换 · 运动损伤'],['👶','儿科','儿童保健 · 疫苗接种'],['👁️','眼科','近视防控 · 白内障'],['🩺','全科门诊','慢病管理 · 健康体检']]
const docs = dental ? [['王主任','种植科主任 · 20年经验','周一/三/五上午'],['李医生','正畸专科医生','周二/四全天'],['张医生','美学修复专家','周一至周五'],['刘医生','儿童齿科医生','周末全天']]
: [['张主任','心血管内科主任医师','周一/三上午'],['李教授','神经内科专家','周二/四下午'],['王医生','骨科副主任医师','周一至周五'],['陈医生','儿科主治医师','每日全天']]
const dept = ref(0)
</script>
<template>
<div class="med">
  <div class="topbar"><span>📞 预约热线 400-820-0000</span><span>🕐 门诊时间 8:00–20:00（节假日无休）</span><span>📍 上海市徐汇区漕溪北路 88 号</span></div>
  <header class="mnav"><strong><span class="cross">✚</span>{{ t.brand }}</strong>
    <nav><a>首页</a><a>科室介绍</a><a>专家团队</a><a>就诊指南</a><a>健康科普</a></nav>
    <button class="appt">在线预约</button></header>
  <section class="hero"><div class="htext"><span class="tag">{{ t.tags.join(' · ') }}</span>
    <h1>{{ t.tagline }}</h1><p>{{ t.description }}</p>
    <div class="hbtns"><button class="primary">立即预约挂号</button><button class="ghost">查看专家排班</button></div>
    <div class="hstats"><div><strong>30+</strong><span>临床科室</span></div><div><strong>120+</strong><span>专家医生</span></div>
      <div><strong>98%</strong><span>患者满意度</span></div><div><strong>医保定点</strong><span>支持异地结算</span></div></div></div>
    <div class="himg"><img :src="imgAt(t,0,1100)" @error="onImgErr">
      <div class="float-card"><strong>今日可预约</strong><span>{{ dental?'种植/矫正号源充足':'专家号剩余 26 个' }}</span><button>去预约 →</button></div></div></section>
  <section class="quick"><button v-for="q in [['📅','预约挂号'],['🔍','报告查询'],['💊','在线问诊'],['🧾','缴费记录'],['🏥','科室导航'],['📋','体检套餐']]" :key="q[1]">
    <span>{{ q[0] }}</span>{{ q[1] }}</button></section>
  <section class="sec"><h2>重点科室</h2><p class="sub">点击科室查看介绍与出诊专家</p>
    <div class="depts"><button v-for="(d,i) in depts" :key="d[1]" :class="{on:dept===i}" @click="dept=i">
      <span>{{ d[0] }}</span><strong>{{ d[1] }}</strong><small>{{ d[2] }}</small></button></div></section>
  <section class="sec tint"><h2>专家团队</h2><p class="sub">{{ depts[dept][1] }} · 本周排班</p>
    <div class="docs"><article v-for="(d,i) in docs" :key="d[0]">
      <img :src="imgAt(t,i+2,600)" loading="lazy" @error="onImgErr">
      <h3>{{ d[0] }}</h3><p>{{ d[1] }}</p><span class="sched">🕐 {{ d[2] }}</span>
      <button>预约该医生</button></article></div></section>
  <section class="sec two">
    <div><h2>就诊须知</h2><ul class="notes">
      <li>初诊请携带身份证与医保卡，提前15分钟到院取号</li>
      <li>预约号源保留至就诊时段结束，过期自动作废</li>
      <li>检查报告可在公众号/小程序在线查询，纸质报告自助打印</li>
      <li>急诊24小时开放，夜间请走急诊通道</li></ul></div>
    <form class="book" @submit.prevent><h3>在线预约</h3>
      <select><option v-for="d in depts" :key="d[1]">{{ d[1] }}</option></select>
      <input type="date" value="2026-12-28">
      <select><option>上午 8:00–12:00</option><option>下午 13:30–17:30</option><option>晚间 17:30–20:00</option></select>
      <input placeholder="就诊人姓名"><input placeholder="手机号">
      <button class="primary">提交预约</button><small>提交后短信确认号源</small></form></section>
  <footer class="mfoot"><strong>{{ t.brand }}</strong>
    <p>地址：上海市徐汇区漕溪北路88号 · 预约热线 400-820-0000 · 急诊 021-6400-0000</p>
    <p>© 2026 {{ t.brand }} · 医疗机构执业许可证 沪卫医证字第0000号</p></footer>
</div>
</template>
<style scoped>
.med{background:#f7fbfe;color:#173042}
.topbar{background:#0b3b5c;color:#cfe8f7;display:flex;gap:34px;padding:9px 5vw;font-size:13.5px;flex-wrap:wrap}
.mnav{display:flex;align-items:center;gap:36px;padding:18px 5vw;background:#fff;box-shadow:0 2px 14px #0b3b5c12}
.mnav strong{font-size:24px}.cross{color:var(--acc);margin-right:8px}
.mnav nav{display:flex;gap:28px;margin-left:auto}.mnav a{cursor:pointer}
.appt,.primary{background:var(--acc);color:#fff;border:0;padding:12px 28px;border-radius:99px;cursor:pointer;font-size:15px}
.hero{display:grid;grid-template-columns:1.05fr 1fr;gap:44px;padding:56px 5vw;align-items:center;background:linear-gradient(120deg,#eaf5fc,#fff)}
.tag{background:#e0f2fe;color:#0369a1;padding:5px 14px;border-radius:99px;font-size:13px}
.hero h1{font-size:clamp(34px,4.6vw,56px);margin:18px 0 14px;line-height:1.2}
.hero p{color:#4d6a7d;line-height:1.85;font-size:16.5px}
.hbtns{display:flex;gap:14px;margin:26px 0}.ghost{background:#fff;border:1.5px solid var(--acc);color:var(--acc);padding:11px 26px;border-radius:99px;cursor:pointer;font-size:15px}
.hstats{display:flex;gap:38px;flex-wrap:wrap}.hstats div{display:flex;flex-direction:column}
.hstats strong{font-size:24px;color:var(--acc)}.hstats span{color:#7b97a8;font-size:13px}
.himg{position:relative}.himg img{width:100%;height:460px;object-fit:cover;border-radius:24px}
.float-card{position:absolute;left:22px;bottom:22px;background:#fffffff2;border-radius:16px;padding:16px 20px;display:flex;flex-direction:column;gap:3px;box-shadow:0 16px 36px #0b3b5c2e}
.float-card span{color:#7b97a8;font-size:13px}.float-card button{background:none;border:0;color:var(--acc);font-weight:700;text-align:left;padding:4px 0 0;cursor:pointer}
.quick{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;padding:26px 5vw}
.quick button{background:#fff;border:1px solid #e2eef6;border-radius:16px;padding:20px;display:flex;flex-direction:column;gap:9px;align-items:center;font-size:15.5px;cursor:pointer}
.quick span{font-size:27px}.quick button:hover{border-color:var(--acc);color:var(--acc)}
.sec{padding:52px 5vw}.sec.tint{background:#eef6fc}.sec h2{font-size:30px;margin:0 0 8px}.sub{color:#7b97a8;margin:0 0 28px}
.depts{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px}
.depts button{background:#fff;border:1.5px solid #e2eef6;border-radius:18px;padding:24px;text-align:left;display:flex;flex-direction:column;gap:6px;cursor:pointer}
.depts button span{font-size:30px}.depts strong{font-size:18px}.depts small{color:#7b97a8}
.depts button.on{border-color:var(--acc);box-shadow:0 12px 28px #0284c722}
.docs{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px}
.docs article{background:#fff;border-radius:18px;overflow:hidden;padding-bottom:20px;text-align:center}
.docs img{width:100%;height:220px;object-fit:cover;object-position:top}
.docs h3{margin:16px 0 4px}.docs p{color:#7b97a8;margin:0}.sched{display:block;margin:10px;color:#0369a1;font-size:13.5px}
.docs button{background:#e0f2fe;color:#0369a1;border:0;padding:9px 24px;border-radius:99px;cursor:pointer;font-weight:600}
.two{display:grid;grid-template-columns:1.2fr 1fr;gap:48px}
.notes{line-height:2.15;color:#4d6a7d;padding-left:20px}
.book{background:#fff;border-radius:20px;padding:28px;display:flex;flex-direction:column;gap:13px;box-shadow:0 16px 40px #0b3b5c14}
.book h3{margin:0}.book input,.book select{padding:13px 16px;border:1px solid #dbe9f3;border-radius:12px}
.book small{color:#9db4c2;text-align:center}
.mfoot{background:#0b3b5c;color:#a9c9de;text-align:center;padding:44px 5vw}.mfoot strong{color:#fff;font-size:22px}
@media(max-width:860px){.hero,.two{grid-template-columns:1fr}.mnav nav{display:none}}
</style>
