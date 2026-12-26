<script setup>
import { ref, computed } from 'vue'
import { imgAt, onImgErr } from '../images.js'
const props = defineProps({ t: Object })
const beauty = /beauty/.test(props.t.slug)
const cats = beauty ? ['全部','面部护理','彩妆','香氛','身体护理','礼盒套装'] : ['全部','数码家电','服饰鞋包','家居生活','美妆个护','食品生鲜']
const goods = beauty ? [
 ['焕亮精华液 30ml','修护屏障 · 提亮肤色',299,429,'-30%'],['丝绒哑光口红','显白不拔干 · 6色可选',129,189,'-32%'],
 ['氨基酸洁面慕斯','温和清洁 · 敏感肌适用',89,139,'-36%'],['玻尿酸补水面膜 10片','深层补水 · 急救修护',99,159,'-38%'],
 ['法式淡香水 50ml','柑橘木质调 · 留香8小时',389,520,'-25%'],['身体乳 400ml','烟酰胺焕亮 · 不黏腻',119,169,'-30%'],
 ['眼影盘 12色','大地色系 · 新手友好',159,239,'-33%'],['节日限定礼盒','精华+面霜+香氛三件套',599,899,'-33%']]
: [['降噪无线耳机 Pro','主动降噪 · 36小时续航',499,799,'-38%'],['智能手表 Series 9','心率血氧 · 运动模式',1299,1699,'-24%'],
 ['极简双肩包','防水面料 · 15.6寸电脑仓',199,329,'-39%'],['复古跑鞋','轻弹中底 · 百搭配色',359,599,'-40%'],
 ['香薰蜡烛礼盒','天然大豆蜡 · 4种香型',129,199,'-35%'],['恒温智能水杯','55℃恒温 · 316不锈钢',159,259,'-39%'],
 ['机械键盘 87键','热插拔轴体 · RGB背光',299,459,'-35%'],['有机坚果礼盒 1.2kg','每日坚果 · 送礼佳品',189,289,'-35%']]
const cat = ref('全部'), cart = ref(0), toast = ref('')
const list = computed(() => goods.map((g,i)=>({g,i})).filter(x=>cat.value==='全部'||x.i%5===cats.indexOf(cat.value)-1||cat.value==='全部'))
function add(name){ cart.value++; toast.value=`已加入购物车：${name}`; setTimeout(()=>toast.value='',1800) }
</script>
<template>
<div class="site shop">
  <div class="promo">🎉 年终大促 · 全场满300减50，满600减120 · 新人首单再享9折 <span>距结束 02:14:36</span></div>
  <header class="snav"><strong class="logo">{{ t.brand }}</strong>
    <div class="search"><input placeholder="搜索商品、品牌、品类…"><button>搜索</button></div>
    <nav><a>首页</a><a>新品</a><a>秒杀</a><a>品牌馆</a></nav>
    <button class="cart">🛒 购物车 <b>{{ cart }}</b></button></header>
  <div class="catrow"><button v-for="c in cats" :key="c" :class="{on:cat===c}" @click="cat=c">{{ c }}</button></div>
  <section class="banner"><img :src="imgAt(t,0,1600)" loading="lazy" @error="onImgErr">
    <div class="btext"><span>{{ t.tags.join(' · ') }}</span><h1>{{ t.tagline }}</h1><p>{{ t.description }}</p>
    <button class="cta">立即选购 →</button></div></section>
  <section class="sec"><div class="sec-h"><h2>🔥 热卖推荐</h2><a>查看全部 ›</a></div>
    <div class="grid">
      <article v-for="{g,i} in list" :key="g[0]" class="good">
        <div class="gimg"><img :src="imgAt(t,i+1,700)" loading="lazy" @error="onImgErr"><span class="off">{{ g[4] }}</span></div>
        <h3>{{ g[0] }}</h3><p>{{ g[1] }}</p>
        <div class="price"><strong>¥{{ g[2] }}</strong><s>¥{{ g[3] }}</s><span>月销{{ 1200+i*337 }}</span></div>
        <button class="add" @click="add(g[0])">加入购物车</button></article>
    </div></section>
  <section class="flash"><div><h2>⚡ 限时秒杀</h2><p>每日10:00 / 20:00 两场开抢，爆款低至5折</p></div>
    <div class="cd"><span>02</span>:<span>14</span>:<span>36</span></div><button class="cta light">进入秒杀专场</button></section>
  <section class="sec"><div class="sec-h"><h2>品牌馆</h2></div>
    <div class="brands"><span v-for="b in ['NOVA','AURELLE','KOVA','Maison','ORBIT','LUMEN','VELA','ATLAS']" :key="b">{{ b }}</span></div></section>
  <section class="perks"><div>🚚 <b>极速发货</b><span>24小时内出库</span></div><div>↩️ <b>7天退换</b><span>无理由退货</span></div>
    <div>🛡️ <b>正品保障</b><span>假一赔十</span></div><div>💬 <b>在线客服</b><span>9:00–23:00</span></div></section>
  <footer class="sfoot"><div><strong>{{ t.brand }}</strong><p>{{ t.tagline }}</p></div>
    <div><h4>购物指南</h4><a>购物流程</a><a>会员介绍</a><a>优惠券</a></div>
    <div><h4>售后服务</h4><a>退换货政策</a><a>退款说明</a><a>维修保养</a></div>
    <div><h4>关于我们</h4><a>品牌故事</a><a>加入我们</a><a>联系我们</a></div>
    <p class="copy">© 2026 {{ t.brand }} 商城 · 客服热线 400-888-0000</p></footer>
  <div v-if="toast" class="toast">{{ toast }}</div>
</div>
</template>
<style scoped>
.shop{--acc:var(--acc);background:#fff;color:#1f2430}
.promo{background:var(--acc);color:#fff;text-align:center;padding:9px;font-size:14px}.promo span{background:#0003;padding:2px 10px;border-radius:99px;margin-left:10px}
.snav{display:flex;align-items:center;gap:26px;padding:16px 5vw;border-bottom:1px solid #eee;flex-wrap:wrap}
.logo{font-size:26px;color:var(--acc);letter-spacing:1px}
.search{display:flex;flex:1;max-width:480px;border:2px solid var(--acc);border-radius:99px;overflow:hidden}
.search input{flex:1;border:0;padding:10px 16px;outline:0}.search button{background:var(--acc);color:#fff;border:0;padding:0 24px;cursor:pointer}
.snav nav{display:flex;gap:20px}.snav nav a{cursor:pointer}
.cart{margin-left:auto;background:#fff7f7;border:1px solid #ffd7d7;border-radius:99px;padding:9px 18px;cursor:pointer}.cart b{background:var(--acc);color:#fff;border-radius:99px;padding:1px 8px}
.catrow{display:flex;gap:8px;padding:12px 5vw;flex-wrap:wrap}.catrow button{border:1px solid #e5e7eb;background:#fff;padding:7px 18px;border-radius:99px;cursor:pointer}
.catrow button.on{background:var(--acc);color:#fff;border-color:var(--acc)}
.banner{position:relative;margin:6px 5vw;border-radius:20px;overflow:hidden;min-height:340px;background:var(--soft)}
.banner img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.btext{position:relative;max-width:560px;padding:56px;color:#fff;text-shadow:0 2px 18px #0009}
.btext h1{font-size:clamp(30px,4.5vw,52px);margin:12px 0}.btext span{background:#fff;color:#111;padding:4px 12px;border-radius:99px;font-size:13px;text-shadow:none}
.cta{background:var(--acc);color:#fff;border:0;padding:13px 30px;border-radius:99px;font-size:16px;cursor:pointer}.cta.light{background:#fff;color:var(--acc)}
.sec{padding:44px 5vw}.sec-h{display:flex;justify-content:space-between;align-items:center}.sec-h a{color:var(--acc);cursor:pointer}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:20px;margin-top:20px}
.good{border:1px solid #f0f0f0;border-radius:16px;padding:14px;transition:.2s;background:#fff}.good:hover{box-shadow:0 14px 34px #0002;transform:translateY(-3px)}
.gimg{position:relative;border-radius:12px;overflow:hidden;aspect-ratio:4/3;background:var(--soft)}.gimg img{width:100%;height:100%;object-fit:cover}
.off{position:absolute;top:10px;left:10px;background:var(--acc);color:#fff;padding:3px 10px;border-radius:99px;font-size:13px;font-weight:700}
.good h3{margin:14px 0 4px;font-size:17px}.good p{color:#8a90a0;margin:0;font-size:14px}
.price{display:flex;gap:10px;align-items:baseline;margin:12px 0}.price strong{color:var(--acc);font-size:24px}.price s{color:#b6bbc7}.price span{margin-left:auto;color:#9aa0ae;font-size:13px}
.add{width:100%;background:var(--acc);color:#fff;border:0;padding:11px;border-radius:99px;cursor:pointer;font-size:15px}
.flash{margin:0 5vw;background:linear-gradient(100deg,var(--acc),#111827);color:#fff;border-radius:20px;padding:34px 44px;display:flex;align-items:center;gap:34px;flex-wrap:wrap}
.flash h2{margin:0}.cd{font-size:30px;font-weight:800}.cd span{background:#fff;color:#111;padding:4px 12px;border-radius:10px}
.brands{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px;margin-top:18px}
.brands span{border:1px solid #eee;border-radius:14px;padding:26px;text-align:center;font-weight:800;letter-spacing:2px;color:#555}
.perks{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:16px;padding:10px 5vw 44px}
.perks div{background:#fafafa;border-radius:14px;padding:20px;display:flex;flex-direction:column;gap:4px}.perks span{color:#8a90a0;font-size:14px}
.sfoot{background:#14161c;color:#c9cdd6;padding:48px 5vw;display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:28px}
.sfoot a{display:block;margin:8px 0;cursor:pointer}.sfoot h4{color:#fff}.copy{grid-column:1/-1;border-top:1px solid #ffffff22;padding-top:18px}
.toast{position:fixed;bottom:28px;left:50%;transform:translateX(-50%);background:#111827;color:#fff;padding:13px 26px;border-radius:99px;z-index:9;box-shadow:0 12px 30px #0005}
@media(max-width:760px){.sfoot{grid-template-columns:1fr 1fr}.btext{padding:34px 24px}}
</style>
