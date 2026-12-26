<script setup>
import { ref } from 'vue'
import { imgAt, onImgErr } from '../images.js'
const props = defineProps({ t: Object })
const auto = /auto/.test(props.t.slug)
const track = ref('')
const result = ref(false)
const svcs = auto ? [['🔧','常规保养','机油机滤 · 全车检查','¥299起'],['🛞','轮胎服务','更换/动平衡/四轮定位','¥80起'],['❄️','空调养护','清洗杀菌 · 冷媒补充','¥199起'],['🔋','电瓶更换','免费检测 · 以旧换新','¥399起'],['🎨','钣金喷漆','原厂色漆 · 无色差','¥500起'],['🚗','年检代办','免排队 · 一站式','¥150起']]
: [['🚚','整车运输','全国干线 · GPS全程追踪','¥2.8/km起'],['📦','零担快运','次日达 · 破损赔付','¥0.9/kg起'],['❄️','冷链物流','-25℃~15℃全程温控','定制报价'],['🌍','跨境物流','海运空运 · 清关代理','定制报价'],['🏭','仓储配送','智能仓 · 当日达','¥15/㎡起'],['📋','供应链方案','入仓质检 · 一件代发','定制报价']]
</script>
<template>
<div class="trans">
  <header class="tnav"><strong>{{ t.brand }}</strong>
    <nav><a>{{ auto?'保养服务':'运输服务' }}</a><a>{{ auto?'门店查询':'网点查询' }}</a><a>价格</a><a>关于</a></nav>
    <span class="phone">📞 400-888-0000</span><button class="tbtn sm">{{ auto?'预约保养':'在线下单' }}</button></header>
  <section class="hero"><img :src="imgAt(t,0,1900)" @error="onImgErr">
    <div class="htext"><span>{{ t.tags.join(' · ') }}</span><h1>{{ t.tagline }}</h1><p>{{ t.description }}</p>
      <form class="track" @submit.prevent="result=true">
        <input v-model="track" :placeholder="auto?'输入车牌号查询保养记录':'输入运单号查询物流轨迹'">
        <button>{{ auto?'查询记录':'查询物流' }}</button></form>
      <div v-if="result" class="track-result">
        <template v-if="auto"><strong>沪A·88888</strong><span>上次保养：2026-09-12 · 42,300km</span><span>下次保养：52,300km 或 2027-03</span></template>
        <template v-else><strong>运单 TL20261226001</strong><span>上海仓 → 北京分拨中心 · 运输中</span><span>预计明日 14:00 前送达</span></template>
      </div></div></section>
  <section class="stats">
    <div v-for="x in (auto?[['200+','连锁门店'],['15年','行业经验'],['98%','客户满意度'],['30分钟','快速保养']]
      :[['5000+','自有车辆'],['98%','准时到达率'],['300+','服务网点'],['24h','全天候客服']])" :key="x[1]">
      <strong>{{ x[0] }}</strong><span>{{ x[1] }}</span></div></section>
  <section class="sec"><h2>{{ auto?'热门服务':'核心服务' }}</h2>
    <div class="grid"><article v-for="(s,i) in svcs" :key="s[1]">
      <img :src="imgAt(t,i+1,800)" loading="lazy" @error="onImgErr">
      <div class="cinfo"><h3>{{ s[0] }} {{ s[1] }}</h3><p>{{ s[2] }}</p>
        <div class="price"><strong>{{ s[3] }}</strong><button>{{ auto?'预约':'下单' }}</button></div></div></article></div></section>
  <section class="sec tint"><h2>{{ auto?'服务承诺':'为什么选择我们' }}</h2>
    <div class="perks"><article v-for="x in (auto?[['✅','原厂配件','假一赔十'],['💰','透明报价','先报价后施工'],['🛡️','质保保障','配件质保1年'],['☕','舒适等待','免费茶饮WiFi']]
      :[['📍','全程追踪','GPS实时定位'],['🛡️','货物保险','足额投保'],['⏰','时效保障','延误赔付'],['🤝','专属客服','一对一跟单']])" :key="x[1]">
      <span>{{ x[0] }}</span><h3>{{ x[1] }}</h3><p>{{ x[2] }}</p></article></div></section>
  <section class="cta"><h2>{{ auto?'爱车该保养了？':'有货要发？' }}</h2>
    <p>{{ auto?'在线预约免排队，到店即享免费全车检测':'在线下单，2小时内上门取货' }}</p>
    <form @submit.prevent><input :placeholder="auto?'车牌号':'发货城市'"><input placeholder="手机号">
      <button>{{ auto?'预约保养':'立即下单' }}</button></form></section>
  <footer class="tfoot"><strong>{{ t.brand }}</strong><p>{{ t.tagline }} · 400-888-0000</p><p>© 2026 {{ t.brand }}</p></footer>
</div>
</template>
<style scoped>
.trans{background:#fff;color:#2b2118}
.tnav{position:absolute;top:0;left:0;right:0;z-index:3;display:flex;align-items:center;gap:32px;padding:22px 5vw;color:#fff}
.tnav strong{font-size:24px}.tnav nav{display:flex;gap:28px;margin-left:auto}.tnav a{cursor:pointer}
.tbtn{background:var(--acc);color:#fff;border:0;padding:12px 28px;border-radius:8px;cursor:pointer;font-weight:600}
.tbtn.sm{padding:10px 24px}
.hero{position:relative;min-height:90vh;display:flex;align-items:center}
.hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.6)}
.htext{position:relative;padding:120px 7vw;color:#fff;max-width:820px;width:100%}
.htext span{letter-spacing:3px;color:#ffd9b3}.htext h1{font-size:clamp(36px,5.8vw,68px);margin:16px 0;line-height:1.15}
.htext p{font-size:17px;line-height:1.85;color:#ffffffdf}
.track{display:flex;background:#fff;border-radius:14px;padding:7px;max-width:620px;margin-top:34px}
.track input{flex:1;border:0;outline:0;padding:13px 18px;font-size:15.5px;min-width:0}
.track button{background:var(--acc);color:#fff;border:0;padding:13px 32px;border-radius:10px;cursor:pointer;font-size:15.5px;font-weight:600}
.track-result{margin-top:16px;background:#ffffffee;color:#2b2118;border-radius:14px;padding:18px 22px;max-width:620px;display:flex;flex-direction:column;gap:5px}
.track-result span{color:#7d7466}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));background:#171310;color:#fff}
.stats div{padding:34px;text-align:center;border-right:1px solid #ffffff1c}
.stats strong{display:block;font-size:34px;color:var(--acc)}.stats span{color:#ffffffb3}
.sec{padding:68px 6vw}.sec.tint{background:#faf6f0}.sec h2{font-size:31px;margin:0 0 34px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:24px}
.grid article{background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 10px 28px #2b211814}
.grid img{width:100%;height:190px;object-fit:cover;display:block}
.cinfo{padding:21px}.cinfo h3{margin:0 0 6px;font-size:19px}.cinfo p{color:#7d7466;margin:0}
.price{display:flex;align-items:center;margin-top:16px;border-top:1px solid #f2ead9;padding-top:15px}
.price strong{color:var(--acc);font-size:21px}
.price button{margin-left:auto;background:var(--acc);color:#fff;border:0;padding:9px 24px;border-radius:8px;cursor:pointer}
.perks{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px}
.perks article{background:#fff;border-radius:16px;padding:30px;text-align:center}
.perks span{font-size:34px}.perks h3{margin:13px 0 6px}.perks p{color:#7d7466;margin:0}
.cta{text-align:center;padding:76px 6vw;background:linear-gradient(115deg,var(--acc),#171310);color:#fff}
.cta h2{font-size:35px;margin:0 0 10px}.cta form{display:flex;gap:11px;justify-content:center;margin-top:28px;flex-wrap:wrap}
.cta input{padding:14px 20px;border-radius:9px;border:0;width:230px}
.cta button{background:#fff;color:#111;border:0;padding:14px 34px;border-radius:9px;font-weight:700;cursor:pointer}
.tfoot{background:#171310;color:#b3a893;text-align:center;padding:46px 6vw}.tfoot strong{color:#fff;font-size:23px}
@media(max-width:860px){.tnav nav,.phone{display:none}}
</style>
