<script setup>
import { ref, computed } from 'vue'
import { imgAt, AV, onImgErr } from '../images.js'
defineProps({ t: Object })
const types = ['全部','一居','两居','三居','四居+','别墅']
const houses = [
 ['滨江壹号院 · 江景大平层','浦东 · 陆家嘴','四居',268,2850,'南北通透 · 一线江景'],
 ['梧桐里 · 法式洋房','徐汇 · 衡山路','三居',156,1680,'历史风貌区 · 带露台'],
 ['云栖小筑 · 山景别墅','青浦 · 朱家角','别墅',420,1320,'独栋花园 · 私家泳池'],
 ['城市之光 · 精装两居','杨浦 · 五角场','两居',89,620,'地铁上盖 · 拎包入住'],
 ['湖畔名邸 · 湖景三居','闵行 · 莘庄','三居',132,890,'一线湖景 · 学区房'],
 ['青年公寓 · 极简一居','静安 · 南京西路','一居',52,438,'市中心 · 年轻人首选'],
 ['翠湖天地 · 豪宅四居','黄浦 · 新天地','四居',310,3200,'顶级地段 · 管家服务'],
 ['田园居 · 联排别墅','松江 · 佘山','别墅',286,980,'双拼联排 · 双车位']]
const type = ref('全部')
const list = computed(()=>houses.map((h,i)=>({h,i})).filter(x=>type.value==='全部'||x.h[2]===type.value||(type.value==='四居+'&&x.h[2]==='四居')))
</script>
<template>
<div class="estate">
  <header class="enav"><strong>{{ t.brand }}</strong><nav><a>买房</a><a>租房</a><a>新房</a><a>海外房产</a><a>找经纪人</a></nav>
    <span class="phone">📞 400-888-0000</span><button class="ebtn sm">发布房源</button></header>
  <section class="hero"><img :src="imgAt(t,0,1800)" @error="onImgErr">
    <div class="htext"><h1>{{ t.tagline }}</h1><p>{{ t.description }}</p>
      <div class="searchbar"><select><option>上海</option><option>北京</option><option>深圳</option><option>杭州</option></select>
        <input placeholder="输入小区、板块或地铁站…">
        <select><option>总价不限</option><option>300万内</option><option>300–600万</option><option>600–1000万</option><option>1000万+</option></select>
        <button>🔍 搜索房源</button></div>
      <div class="hot-tags">热门：<a>陆家嘴</a><a>学区房</a><a>地铁房</a><a>江景房</a><a>别墅</a></div></div></section>
  <section class="stats"><div><strong>12万+</strong><span>在售房源</span></div><div><strong>3,800+</strong><span>专业经纪人</span></div>
    <div><strong>98.6%</strong><span>客户满意度</span></div><div><strong>15年</strong><span>品牌历史</span></div></section>
  <section class="sec"><div class="sec-h"><h2>精选房源</h2>
    <div class="tabs"><button v-for="x in types" :key="x" :class="{on:type===x}" @click="type=x">{{ x }}</button></div></div>
    <div class="grid"><article v-for="{h,i} in list" :key="h[0]">
      <div class="himg"><img :src="imgAt(t,i+1,800)" loading="lazy" @error="onImgErr">
        <span class="tag">{{ h[2] }}</span><span class="fav">♡</span></div>
      <div class="hinfo"><h3>{{ h[0] }}</h3><p>📍 {{ h[1] }} · {{ h[5] }}</p>
        <div class="meta"><span>{{ h[3] }}㎡</span><span>{{ h[2] }}</span><span>精装修</span></div>
        <div class="price"><strong>{{ h[4] }}万</strong><span>{{ Math.round(h[4]*10000/h[3]) }}元/㎡</span>
          <button>预约看房</button></div></div></article></div></section>
  <section class="sec tint"><h2>金牌经纪人</h2><div class="agents">
    <article v-for="(a,i) in [['王强','浦东板块专家 · 成交328套','4.98'],['李娜','学区房顾问 · 成交256套','4.96'],['张伟','豪宅专家 · 成交189套','4.99'],['刘洋','刚需置业顾问 · 成交412套','4.95']]" :key="a[0]">
      <img :src="AV(13+i*19)"><h3>{{ a[0] }}</h3><p>{{ a[1] }}</p><span>⭐ {{ a[2] }} 分</span>
      <button>咨询TA</button></article></div></section>
  <section class="tools"><h2>购房工具</h2><div class="tgrid">
    <article v-for="x in [['🧮','房贷计算器','等额本息/本金一键算'],['📊','房价走势','板块涨跌实时看'],['🏫','学区查询','对口学校一查便知'],['📋','购房指南','流程税费全解析']]" :key="x[1]">
      <span>{{ x[0] }}</span><h3>{{ x[1] }}</h3><p>{{ x[2] }}</p></article></div></section>
  <footer class="efoot"><strong>{{ t.brand }}</strong>
    <p>让每个家庭找到理想的家 · 客服热线 400-888-0000</p><p>© 2026 {{ t.brand }} · 沪房经证字第0000号</p></footer>
</div>
</template>
<style scoped>
.estate{background:#f7faf7;color:#1d2b1f}
.enav{display:flex;align-items:center;gap:34px;padding:18px 5vw;background:#fff;box-shadow:0 2px 14px #1d2b1f10;position:relative;z-index:2}
.enav strong{font-size:24px;color:var(--acc)}.enav nav{display:flex;gap:28px;margin-left:auto}.enav a{cursor:pointer}
.phone{color:#5c6f5e}.ebtn{background:var(--acc);color:#fff;border:0;padding:11px 26px;border-radius:99px;cursor:pointer}
.hero{position:relative;min-height:560px;display:flex;align-items:center}
.hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.62)}
.htext{position:relative;padding:80px 7vw;color:#fff;width:100%}
.htext h1{font-size:clamp(36px,5.4vw,64px);margin:0 0 14px}.htext p{font-size:17px;color:#ffffffdf;max-width:640px;line-height:1.8}
.searchbar{display:flex;background:#fff;border-radius:16px;padding:8px;max-width:860px;margin-top:34px;gap:6px;flex-wrap:wrap}
.searchbar select,.searchbar input{border:0;outline:0;padding:13px 16px;font-size:15.5px;background:#f4f7f4;border-radius:11px}
.searchbar input{flex:1;min-width:200px}
.searchbar button{background:var(--acc);color:#fff;border:0;padding:13px 32px;border-radius:11px;font-size:16px;cursor:pointer}
.hot-tags{margin-top:18px;color:#ffffffd9}.hot-tags a{margin-right:16px;cursor:pointer;text-decoration:underline}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));background:#fff;margin:-44px 6vw 0;position:relative;border-radius:18px;box-shadow:0 18px 44px #1d2b1f1c;padding:30px}
.stats div{text-align:center}.stats strong{display:block;font-size:32px;color:var(--acc)}.stats span{color:#7b8b7d}
.sec{padding:64px 6vw}.sec.tint{background:#eef5ee}.sec h2{font-size:30px;margin:0 0 28px}
.sec-h{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px}
.tabs{display:flex;gap:8px}.tabs button{background:#fff;border:1px solid #dbe7db;padding:8px 20px;border-radius:99px;cursor:pointer}
.tabs button.on{background:var(--acc);color:#fff;border-color:var(--acc)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:24px;margin-top:30px}
.grid article{background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 8px 26px #1d2b1f12}
.himg{position:relative}.himg img{width:100%;height:215px;object-fit:cover;display:block}
.tag{position:absolute;top:14px;left:14px;background:var(--acc);color:#fff;padding:4px 13px;border-radius:99px;font-size:13px;font-weight:700}
.fav{position:absolute;top:12px;right:14px;background:#ffffffe6;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-size:18px;cursor:pointer}
.hinfo{padding:20px}.hinfo h3{margin:0 0 7px;font-size:18.5px}.hinfo p{color:#7b8b7d;margin:0;font-size:14px}
.meta{display:flex;gap:8px;margin:14px 0}.meta span{background:#eef5ee;color:#3f5a42;padding:4px 12px;border-radius:7px;font-size:13px}
.price{display:flex;align-items:baseline;gap:10px;border-top:1px solid #eef2ee;padding-top:15px}
.price strong{color:#e11d48;font-size:25px}.price span{color:#9db09e;font-size:13.5px}
.price button{margin-left:auto;background:var(--acc);color:#fff;border:0;padding:9px 20px;border-radius:99px;cursor:pointer}
.agents{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:22px}
.agents article{background:#fff;border-radius:18px;padding:30px;text-align:center}
.agents img{width:96px;height:96px;border-radius:50%}.agents h3{margin:15px 0 5px}.agents p{color:#7b8b7d;margin:0 0 8px}
.agents span{color:#f59e0b;font-weight:700;display:block;margin-bottom:16px}
.agents button{background:#eef5ee;color:var(--acc);border:0;padding:10px 28px;border-radius:99px;cursor:pointer;font-weight:600}
.tools{padding:60px 6vw}.tools h2{font-size:30px}
.tgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px;margin-top:26px}
.tgrid article{background:#fff;border:1px solid #e3eee3;border-radius:16px;padding:28px;cursor:pointer}
.tgrid span{font-size:32px}.tgrid h3{margin:12px 0 6px}.tgrid p{color:#7b8b7d;margin:0}
.efoot{background:#14231a;color:#a9bfa9;text-align:center;padding:46px 6vw}.efoot strong{color:#fff;font-size:24px}
@media(max-width:860px){.enav nav,.phone{display:none}}
</style>
