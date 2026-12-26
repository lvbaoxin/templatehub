<script setup>
import { ref, computed } from 'vue'
import { imgAt, onImgErr } from '../images.js'
const props = defineProps({ t: Object })
const mode = /resume/.test(props.t.slug) ? 'resume' : /music/.test(props.t.slug) ? 'music' : /fashion/.test(props.t.slug) ? 'fashion' : 'works'
const cats = mode==='music' ? ['全部','专辑','现场','MV'] : mode==='fashion' ? ['全部','2026春夏','2025秋冬','配饰'] : ['全部','品牌','网页','摄影','插画']
const works = [['山外山','品牌视觉全案','品牌'],['城市漫游者','旅行摄影集','摄影'],['NOIR 官网','电商体验设计','网页'],
 ['雾岛来信','插画绘本','插画'],['拾光咖啡','品牌识别系统','品牌'],['海岸线','风光摄影','摄影'],
 ['Pulse App','产品界面设计','网页'],['森之语','系列插画','插画'],['ATELIER','时尚大片','摄影']]
const cat = ref('全部')
const list = computed(()=>works.map((w,i)=>({w,i})).filter(x=>cat.value==='全部'||x.w[2]===cat.value||mode!=='works'))
const skills = [['视觉设计 / Figma',95],['前端开发 / Vue·React',88],['品牌策略',82],['动态设计 / AE',76],['摄影后期',90]]
const exp = [['2023 — 至今','高级视觉设计师 · 独立工作室','主导40+品牌与数字产品项目，客户涵盖消费、科技与文旅行业。'],
 ['2020 — 2023','产品设计师 · 互联网公司','负责核心产品线体验设计，推动转化率提升32%。'],
 ['2018 — 2020','平面设计师 · 创意机构','参与多项获奖品牌项目，熟悉印刷与落地全流程。']]
const tracks = [['夜航星','单曲 · 2026','3:42'],['城市雨季','专辑《雾》','4:15'],['向南','专辑《雾》','3:58'],['回声','Live 现场版','5:20'],['白日梦','单曲 · 2025','3:36']]
</script>
<template>
<div class="folio" :class="mode">
  <header class="fnav"><strong>{{ t.brand }}</strong>
    <nav><a>作品</a><a>关于</a><a>{{ mode==='resume'?'经历':'服务' }}</a><a>联系</a></nav>
    <button class="fbtn sm">{{ mode==='resume'?'下载简历 PDF':'开始合作' }}</button></header>
  <section class="hero">
    <div class="htext"><span>{{ t.tags.join(' · ') }}</span>
      <h1>{{ t.tagline }}</h1><p>{{ t.description }}</p>
      <div><button class="fbtn">{{ mode==='music'?'▶ 播放最新单曲':'查看作品 ↓' }}</button>
      <button class="fbtn ghost">联系我</button></div>
      <div class="social"><a>Instagram</a><a>Behance</a><a>小红书</a><a>GitHub</a></div></div>
    <img class="himg" :src="imgAt(t,0,1000)" @error="onImgErr"></section>
  <section v-if="mode==='music'" class="sec"><h2>热门曲目</h2>
    <div class="tracks"><article v-for="(x,i) in tracks" :key="x[0]">
      <img :src="imgAt(t,i+1,400)" loading="lazy" @error="onImgErr">
      <button class="play">▶</button><div><h3>{{ x[0] }}</h3><p>{{ x[1] }}</p></div>
      <span class="plays">{{ 128-i*17 }}万播放</span><time>{{ x[2] }}</time></article></div></section>
  <section class="sec"><div class="sec-h"><h2>{{ mode==='fashion'?'Lookbook':mode==='music'?'演出与影像':'精选作品' }}</h2>
    <div class="tabs"><button v-for="c in cats" :key="c" :class="{on:cat===c}" @click="cat=c">{{ c }}</button></div></div>
    <div class="masonry"><article v-for="{w,i} in list" :key="w[0]" :class="{tall:i%3===0}">
      <img :src="imgAt(t,i+1,800)" loading="lazy" @error="onImgErr">
      <div class="winfo"><span>{{ w[2] }}</span><h3>{{ w[0] }}</h3><p>{{ w[1] }}</p></div></article></div></section>
  <section class="sec about"><img :src="imgAt(t,4,900)" loading="lazy" @error="onImgErr">
    <div><small>ABOUT</small><h2>你好，我是{{ t.brand }}</h2>
      <p>专注于把复杂问题变成清晰、好看、好用的设计。相信好的作品来自对细节的偏执，和对真实用户的好奇心。过去几年与品牌、创业团队和独立创作者一起，把想法一步步做成被看见的产品。</p>
      <div class="nums"><div><strong>120+</strong><span>完成项目</span></div><div><strong>8年</strong><span>从业经验</span></div><div><strong>15项</strong><span>设计奖项</span></div></div></div></section>
  <section v-if="mode==='resume'||mode==='works'" class="sec two">
    <div><h2>技能</h2><div v-for="s in skills" :key="s[0]" class="skill">
      <div><span>{{ s[0] }}</span><b>{{ s[1] }}%</b></div><i><em :style="{width:s[1]+'%'}"></em></i></div></div>
    <div><h2>工作经历</h2><div class="timeline"><article v-for="e in exp" :key="e[0]">
      <span>{{ e[0] }}</span><h3>{{ e[1] }}</h3><p>{{ e[2] }}</p></article></div></div></section>
  <section class="cta"><h2>有项目想聊聊？</h2><p>hello@{{ t.slug }}.com · 上海 / 可远程协作</p>
    <form @submit.prevent><input placeholder="你的名字"><input placeholder="邮箱"><input placeholder="简单说说项目…" class="wide">
    <button class="fbtn">发送消息</button></form></section>
  <footer class="ffoot">© 2026 {{ t.brand }} · {{ t.tagline }}</footer>
</div>
</template>
<style scoped>
.folio{background:#0f0f12;color:#f2efe9}
.folio.resume{background:#fdfbf8;color:#26221d}
.fnav{display:flex;align-items:center;gap:34px;padding:22px 6vw}
.fnav strong{font-size:24px;letter-spacing:2px}.fnav nav{display:flex;gap:28px;margin-left:auto}.fnav a{cursor:pointer}
.fbtn{background:var(--acc);color:#fff;border:0;padding:13px 30px;border-radius:99px;cursor:pointer;font-size:15.5px}
.fbtn.sm{padding:10px 24px}.fbtn.ghost{background:transparent;border:1.5px solid currentColor;margin-left:12px;color:inherit}
.hero{display:grid;grid-template-columns:1.15fr 1fr;gap:50px;padding:44px 6vw 70px;align-items:center}
.htext span{letter-spacing:3px;color:var(--acc);font-weight:700}
.htext h1{font-size:clamp(40px,6vw,76px);line-height:1.12;margin:18px 0}
.htext p{color:#b9b4a8;line-height:1.9;font-size:17px}.resume .htext p{color:#6f675a}
.social{display:flex;gap:22px;margin-top:36px;color:#8f8a7e}.social a{cursor:pointer}
.himg{width:100%;height:540px;object-fit:cover;border-radius:22px}
.sec{padding:64px 6vw}.sec h2{font-size:32px;margin:0 0 30px}
.sec-h{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px}
.tabs{display:flex;gap:9px}.tabs button{background:transparent;color:inherit;border:1px solid #ffffff33;padding:8px 20px;border-radius:99px;cursor:pointer}
.resume .tabs button{border-color:#ddd3c4}.tabs button.on{background:var(--acc);color:#fff;border-color:var(--acc)}
.masonry{columns:3;column-gap:20px;margin-top:8px}
.masonry article{position:relative;border-radius:18px;overflow:hidden;margin-bottom:20px;break-inside:avoid;cursor:pointer}
.masonry img{width:100%;height:300px;object-fit:cover;display:block;transition:.4s}
.masonry article.tall img{height:440px}.masonry article:hover img{transform:scale(1.05)}
.winfo{position:absolute;left:0;right:0;bottom:0;padding:24px;color:#fff;background:linear-gradient(transparent,#000d)}
.winfo span{color:var(--acc);font-size:13px;font-weight:700}.winfo h3{margin:5px 0 2px;font-size:21px}.winfo p{margin:0;color:#ffffffc9}
.tracks{display:flex;flex-direction:column;gap:12px}
.tracks article{display:flex;align-items:center;gap:18px;background:#1a1a20;border-radius:16px;padding:14px 20px}
.tracks img{width:58px;height:58px;border-radius:12px;object-fit:cover}
.play{width:44px;height:44px;border-radius:50%;border:0;background:var(--acc);color:#fff;cursor:pointer;flex:none}
.tracks h3{margin:0}.tracks p{margin:3px 0 0;color:#8f8a7e}.plays{margin-left:auto;color:#8f8a7e}
.about{display:grid;grid-template-columns:1fr 1.2fr;gap:54px;align-items:center;background:#16161c}
.resume .about{background:#f4eee3}.about img{width:100%;height:440px;object-fit:cover;border-radius:20px}
.about small{letter-spacing:5px;color:var(--acc);font-weight:700}.about p{line-height:1.95;color:#b9b4a8}
.resume .about p{color:#6f675a}
.nums{display:flex;gap:46px;margin-top:28px}.nums div{display:flex;flex-direction:column}
.nums strong{font-size:32px;color:var(--acc)}.nums span{color:#8f8a7e;font-size:13px}
.two{display:grid;grid-template-columns:1fr 1.2fr;gap:60px}
.skill{margin-bottom:20px}.skill div{display:flex;justify-content:space-between;margin-bottom:8px}
.skill i{display:block;height:8px;background:#ffffff1c;border-radius:99px;overflow:hidden}
.resume .skill i{background:#eadfcd}.skill em{display:block;height:100%;background:var(--acc);border-radius:99px}
.timeline{border-left:2px solid #ffffff22;padding-left:26px;display:flex;flex-direction:column;gap:28px}
.resume .timeline{border-color:#e3d5bd}.timeline span{color:var(--acc);font-weight:700}
.timeline h3{margin:6px 0}.timeline p{color:#b9b4a8;line-height:1.8;margin:0}.resume .timeline p{color:#6f675a}
.cta{text-align:center;padding:76px 6vw;background:linear-gradient(115deg,var(--acc),#111)}
.cta h2{color:#fff;font-size:36px;margin:0 0 8px}.cta p{color:#ffffffd9}
.cta form{display:flex;gap:12px;justify-content:center;margin-top:28px;flex-wrap:wrap}
.cta input{padding:13px 20px;border-radius:99px;border:0;width:210px}.cta input.wide{width:300px}
.cta .fbtn{background:#fff;color:#111;font-weight:700}
.ffoot{text-align:center;padding:36px;color:#8f8a7e}
@media(max-width:860px){.hero,.about,.two{grid-template-columns:1fr}.masonry{columns:2}.fnav nav{display:none}}
</style>
