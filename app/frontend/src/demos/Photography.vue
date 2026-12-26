<script setup>
import { ref } from 'vue'
import { imgAt, onImgErr } from '../images.js'
defineProps({ t: Object })
const cats = ['全部','人像','风光','婚礼','商业']
const cat = ref('全部')
const shots = [['晨雾山峦','风光'],['她','人像'],['誓言','婚礼'],['都市光影','商业'],['林间','风光'],['凝视','人像'],['花嫁','婚礼'],['品牌大片','商业'],['海岸','风光'],['少年','人像'],['永恒','婚礼'],['产品叙事','商业']]
</script>
<template>
<div class="photo">
  <header class="pnav"><strong>{{ t.brand }}</strong>
    <nav><a>作品集</a><a>拍摄服务</a><a>关于</a><a>预约</a></nav>
    <button class="pbtn sm">预约拍摄</button></header>
  <section class="hero"><img :src="imgAt(t,0,1900)" @error="onImgErr">
    <div class="htext"><span>PHOTOGRAPHY STUDIO</span><h1>{{ t.tagline }}</h1><p>{{ t.description }}</p>
      <button class="pbtn">浏览作品 ↓</button></div>
    <div class="scroll">SCROLL</div></section>
  <section class="sec"><div class="sec-h"><h2>作品集</h2>
    <div class="tabs"><button v-for="c in cats" :key="c" :class="{on:cat===c}" @click="cat=c">{{ c }}</button></div></div>
    <div class="wall"><article v-for="(s,i) in shots" :key="s[0]" v-show="cat==='全部'||cat===s[1]" :class="{tall:i%4===0,wide:i===5}">
      <img :src="imgAt(t,i+1,900)" loading="lazy" @error="onImgErr">
      <div class="sinfo"><span>{{ s[1] }}</span><h3>{{ s[0] }}</h3></div></article></div></section>
  <section class="sec tint"><h2>拍摄服务</h2><div class="svcs">
    <article v-for="(s,i) in [['婚礼跟拍','全天双机位 · 精修120张','¥6,800起'],['个人写真','2套造型 · 精修20张','¥1,280起'],['商业拍摄','产品/品牌/空间','¥3,500起'],['家庭纪实','上门拍摄 · 精修40张','¥2,280起']]" :key="s[0]">
      <img :src="imgAt(t,i+3,700)" loading="lazy" @error="onImgErr">
      <div><h3>{{ s[0] }}</h3><p>{{ s[1] }}</p><strong>{{ s[2] }}</strong>
      <button class="pbtn sm">咨询档期</button></div></article></div></section>
  <section class="about"><img :src="imgAt(t,5,1000)" loading="lazy" @error="onImgErr">
    <div><small>ABOUT THE PHOTOGRAPHER</small><h2>用镜头，留住时间</h2>
      <p>十年拍摄经验，足迹遍布30个国家。相信最好的照片不是摆出来的，而是等出来的——等光线、等情绪、等那个真实的瞬间。</p>
      <div class="nums"><div><strong>1200+</strong><span>拍摄场次</span></div><div><strong>30国</strong><span>拍摄足迹</span></div><div><strong>18项</strong><span>摄影奖项</span></div></div></div></section>
  <section class="cta"><h2>预约你的拍摄</h2><p>2027年档期开放预约 · 旺季建议提前2个月</p>
    <form @submit.prevent><input placeholder="姓名"><input placeholder="手机号">
      <select><option>婚礼跟拍</option><option>个人写真</option><option>商业拍摄</option><option>家庭纪实</option></select>
      <button>提交预约</button></form></section>
  <footer class="pfoot"><strong>{{ t.brand }}</strong><p>{{ t.tagline }} · 上海 / 全国可飞</p><p>© 2026 {{ t.brand }}</p></footer>
</div>
</template>
<style scoped>
.photo{background:#0c0c0e;color:#f2efe9}
.pnav{position:absolute;top:0;left:0;right:0;z-index:3;display:flex;align-items:center;gap:32px;padding:24px 5vw;color:#fff}
.pnav strong{font-size:24px;letter-spacing:3px}.pnav nav{display:flex;gap:30px;margin-left:auto}.pnav a{cursor:pointer}
.pbtn{background:var(--acc);color:#fff;border:0;padding:13px 32px;border-radius:99px;cursor:pointer;font-size:15.5px}
.pbtn.sm{padding:10px 24px}
.hero{position:relative;min-height:100vh;display:flex;align-items:flex-end}
.hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.72)}
.htext{position:relative;padding:0 7vw 110px;color:#fff;max-width:820px}
.htext span{letter-spacing:6px;color:#ffffffc9}.htext h1{font-size:clamp(40px,6.6vw,80px);margin:18px 0;line-height:1.12}
.htext p{font-size:17px;line-height:1.85;color:#ffffffdf}
.scroll{position:absolute;right:5vw;bottom:40px;color:#ffffffaa;letter-spacing:4px;writing-mode:vertical-rl;font-size:12px}
.sec{padding:72px 6vw}.sec.tint{background:#131316}.sec h2{font-size:32px;margin:0 0 34px}
.sec-h{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px}.sec-h h2{margin:0}
.tabs{display:flex;gap:9px}.tabs button{background:transparent;color:#cfc9bd;border:1px solid #ffffff33;padding:8px 21px;border-radius:99px;cursor:pointer}
.tabs button.on{background:var(--acc);color:#fff;border-color:var(--acc)}
.wall{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:230px;gap:14px;margin-top:34px}
.wall article{position:relative;border-radius:14px;overflow:hidden;cursor:pointer}
.wall article.tall{grid-row:span 2}.wall article.wide{grid-column:span 2}
.wall img{width:100%;height:100%;object-fit:cover;transition:.45s}
.wall article:hover img{transform:scale(1.06)}
.sinfo{position:absolute;left:0;right:0;bottom:0;padding:22px;color:#fff;background:linear-gradient(transparent,#000c);opacity:0;transition:.3s}
.wall article:hover .sinfo{opacity:1}.sinfo span{color:var(--acc);font-size:13px;font-weight:700}
.sinfo h3{margin:4px 0 0;font-size:20px}
.svcs{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:22px}
.svcs article{background:#1a1a1e;border-radius:18px;overflow:hidden}
.svcs img{width:100%;height:190px;object-fit:cover}
.svcs article div{padding:24px}.svcs h3{margin:0 0 7px}.svcs p{color:#a39d90;margin:0 0 13px}
.svcs strong{color:var(--acc);font-size:20px;display:block;margin-bottom:16px}
.about{display:grid;grid-template-columns:1fr 1.15fr;gap:56px;padding:76px 6vw;align-items:center}
.about img{width:100%;height:480px;object-fit:cover;border-radius:20px}
.about small{letter-spacing:5px;color:var(--acc);font-weight:700}
.about h2{font-size:38px}.about p{color:#b9b3a6;line-height:1.95;font-size:16.5px}
.nums{display:flex;gap:48px;margin-top:30px}.nums div{display:flex;flex-direction:column}
.nums strong{font-size:32px;color:var(--acc)}.nums span{color:#8f897c;font-size:13px}
.cta{text-align:center;padding:78px 6vw;background:linear-gradient(115deg,var(--acc),#0c0c0e);color:#fff}
.cta h2{font-size:35px;margin:0 0 10px}.cta form{display:flex;gap:11px;justify-content:center;margin-top:28px;flex-wrap:wrap}
.cta input,.cta select{padding:14px 20px;border-radius:99px;border:0;width:210px}
.cta button{background:#fff;color:#111;border:0;padding:14px 34px;border-radius:99px;font-weight:700;cursor:pointer}
.pfoot{text-align:center;padding:46px 6vw;color:#8f897c}.pfoot strong{color:#fff;font-size:23px;letter-spacing:3px}
@media(max-width:860px){.pnav nav{display:none}.wall{grid-template-columns:1fr 1fr}.about{grid-template-columns:1fr}}
</style>
