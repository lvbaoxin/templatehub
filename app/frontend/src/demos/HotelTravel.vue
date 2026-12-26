<script setup>
import { imgAt, AV, onImgErr } from '../images.js'
const props = defineProps({ t: Object })
const hotel = props.t.category === 'hotel'
const cards = hotel ? [
 ['云端套房','68㎡ · 落地窗城景 · 行政酒廊',1288,'4.9'],['豪华大床房','42㎡ · 雨淋花洒 · 智能客控',688,'4.8'],
 ['亲子家庭房','56㎡ · 儿童帐篷 · 双卫浴',888,'4.9'],['山景阳台房','48㎡ · 私人阳台 · 观星浴缸',788,'4.9'],
 ['商务双床房','40㎡ · 高速WiFi · 办公区',588,'4.7'],['总统套房','180㎡ · 私人管家 · 会客厅',3888,'5.0']]
: [['巴黎 · 浪漫之都','埃菲尔铁塔、卢浮宫、塞纳河游船',8999,'4.9'],['京都 · 千年古都','清水寺、岚山竹林、和服体验',6999,'4.9'],
 ['马尔代夫 · 海岛度假','水上别墅、浮潜、日落巡航',15999,'5.0'],['云南 · 风花雪月','大理洱海、丽江古城、玉龙雪山',3999,'4.8'],
 ['冰岛 · 极光之旅','黄金圈、黑沙滩、极光观测',18999,'4.9'],['成都 · 美食之都','火锅、熊猫基地、宽窄巷子',2999,'4.8']]
</script>
<template>
<div class="ht">
  <header class="hnav"><strong>{{ t.brand }}</strong>
    <nav><a>{{ hotel?'客房':'目的地' }}</a><a>{{ hotel?'餐饮':'行程' }}</a><a>{{ hotel?'会议宴会':'签证' }}</a><a>优惠</a><a>关于</a></nav>
    <span class="phone">📞 400-888-0000</span><button class="hbtn sm">{{ hotel?'立即预订':'咨询行程' }}</button></header>
  <section class="hero"><img :src="imgAt(t,0,1900)" @error="onImgErr">
    <div class="htext"><span>{{ t.tags.join(' · ') }}</span><h1>{{ t.tagline }}</h1><p>{{ t.description }}</p></div>
    <form class="bookbar" @submit.prevent>
      <label>{{ hotel?'入住日期':'出发日期' }}<input type="date" value="2026-12-28"></label>
      <label>{{ hotel?'离店日期':'返程日期' }}<input type="date" value="2026-12-30"></label>
      <label>{{ hotel?'房型':'目的地' }}<select><option v-for="c in cards" :key="c[0]">{{ c[0] }}</option></select></label>
      <label>人数<select><option>2人</option><option>1人</option><option>3–4人</option><option>5人+</option></select></label>
      <button>查询{{ hotel?'房价':'行程' }}</button></form></section>
  <section class="sec"><div class="sec-h"><h2>{{ hotel?'精选客房':'热门目的地' }}</h2><a>查看全部 ›</a></div>
    <div class="grid"><article v-for="(c,i) in cards" :key="c[0]">
      <div class="cimg"><img :src="imgAt(t,i+1,900)" loading="lazy" @error="onImgErr">
        <span class="rate">⭐ {{ c[3] }}</span></div>
      <div class="cinfo"><h3>{{ c[0] }}</h3><p>{{ c[1] }}</p>
        <div class="price"><strong>¥{{ c[2] }}</strong><span>{{ hotel?'/晚起':'/人起' }}</span>
        <button>{{ hotel?'预订':'查看行程' }}</button></div></div></article></div></section>
  <section class="perks">
    <div v-for="x in (hotel?[['🛏️','舒适床品','五星级寝具'],['🍳','丰盛早餐','中西式自助'],['🏊','恒温泳池','健身房桑拿'],['🚗','免费停车','充电桩齐全']]
      :[['✈️','机票+酒店','一站式打包'],['🧭','专业领队','全程陪同讲解'],['🛡️','旅行保险','安心出行保障'],['💰','价格保障','买贵退差价']])" :key="x[1]">
      <span>{{ x[0] }}</span><strong>{{ x[1] }}</strong><small>{{ x[2] }}</small></div></section>
  <section class="sec gallery"><h2>{{ hotel?'酒店风光':'旅途瞬间' }}</h2>
    <div class="ggrid"><img v-for="i in 6" :key="i" :src="imgAt(t,i+3,800)" loading="lazy" @error="onImgErr" :class="{wide:i===1}"></div></section>
  <section class="sec"><h2>客人评价</h2><div class="reviews">
    <blockquote v-for="(r,i) in [['房间干净安静，早餐特别丰盛，前台服务热情，下次还来！','旅行者小王'],['行程安排合理不赶路，领队讲解生动，拍了好多好照片。','摄影爱好者Lily'],['性价比很高，位置方便，带孩子出行体验满分。','二胎妈妈']]" :key="r[1]">
      <div class="stars">★★★★★</div><p>“{{ r[0] }}”</p><cite><img :src="AV(33+i*14)">{{ r[1] }}</cite></blockquote></div></section>
  <footer class="hfoot"><strong>{{ t.brand }}</strong>
    <p>{{ t.tagline }} · 预订热线 400-888-0000</p><p>© 2026 {{ t.brand }}</p></footer>
</div>
</template>
<style scoped>
.ht{background:#fff;color:#22303a}
.hnav{position:absolute;top:0;left:0;right:0;z-index:3;display:flex;align-items:center;gap:32px;padding:22px 5vw;color:#fff}
.hnav strong{font-size:25px;letter-spacing:2px}.hnav nav{display:flex;gap:28px;margin-left:auto}.hnav a{cursor:pointer}
.hbtn{background:var(--acc);color:#fff;border:0;padding:11px 26px;border-radius:99px;cursor:pointer}
.hero{position:relative;min-height:96vh;display:flex;flex-direction:column;justify-content:center}
.hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.68)}
.htext{position:relative;padding:130px 7vw 0;color:#fff;max-width:820px}
.htext span{letter-spacing:3px;color:#ffffffd9}.htext h1{font-size:clamp(38px,6vw,72px);margin:16px 0;line-height:1.15}
.htext p{font-size:17px;line-height:1.85;color:#ffffffdf}
.bookbar{position:relative;margin:44px 7vw 60px;background:#fffffff5;border-radius:18px;padding:20px;display:flex;gap:16px;align-items:end;flex-wrap:wrap;box-shadow:0 24px 54px #0005}
.bookbar label{display:flex;flex-direction:column;gap:7px;font-size:13px;color:#7b8b95;font-weight:600;flex:1;min-width:150px}
.bookbar input,.bookbar select{padding:13px 15px;border:1px solid #e2e8ec;border-radius:11px;font-size:15px}
.bookbar button{background:var(--acc);color:#fff;border:0;padding:15px 38px;border-radius:11px;font-size:16px;cursor:pointer}
.sec{padding:64px 6vw}.sec h2{font-size:30px;margin:0 0 28px}
.sec-h{display:flex;justify-content:space-between;align-items:center}.sec-h h2{margin:0}.sec-h a{color:var(--acc);cursor:pointer}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:24px;margin-top:30px}
.grid article{border-radius:18px;overflow:hidden;box-shadow:0 10px 30px #22303a18;background:#fff}
.cimg{position:relative}.cimg img{width:100%;height:225px;object-fit:cover;display:block}
.rate{position:absolute;top:14px;right:14px;background:#fffffff0;padding:4px 12px;border-radius:99px;font-weight:700;font-size:13.5px}
.cinfo{padding:21px}.cinfo h3{margin:0 0 6px;font-size:19px}.cinfo p{color:#7b8b95;margin:0}
.price{display:flex;align-items:baseline;gap:7px;margin-top:17px;border-top:1px solid #eef2f4;padding-top:15px}
.price strong{color:var(--acc);font-size:26px}.price span{color:#9db0ba}
.price button{margin-left:auto;background:var(--acc);color:#fff;border:0;padding:10px 24px;border-radius:99px;cursor:pointer}
.perks{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:18px;padding:0 6vw}
.perks div{background:#f4f9fa;border-radius:16px;padding:26px;text-align:center;display:flex;flex-direction:column;gap:5px}
.perks span{font-size:30px}.perks small{color:#7b8b95}
.ggrid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.ggrid img{width:100%;height:210px;object-fit:cover;border-radius:14px}
.ggrid img.wide{grid-column:span 2;height:210px}
.reviews{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:22px}
.reviews blockquote{background:#f8fbfc;border-radius:18px;padding:28px;margin:0}
.stars{color:#f59e0b;letter-spacing:3px}.reviews p{line-height:1.85;color:#44555f}
.reviews cite{display:flex;gap:10px;align-items:center;font-style:normal}.reviews cite img{width:38px;height:38px;border-radius:50%}
.hfoot{background:#12242e;color:#9db8c4;text-align:center;padding:46px 6vw}.hfoot strong{color:#fff;font-size:24px;letter-spacing:2px}
@media(max-width:860px){.hnav nav,.phone{display:none}.ggrid{grid-template-columns:1fr 1fr}}
</style>
