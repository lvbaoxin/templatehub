<script setup>
import { ref } from 'vue'
import { imgAt, AV, onImgErr } from '../images.js'
const props = defineProps({ t: Object })
const cafe = /coffee/.test(props.t.slug), noodle = /noodle/.test(props.t.slug)
const tabs = cafe ? ['手冲咖啡','意式咖啡','甜品烘焙','轻食简餐'] : noodle ? ['招牌面','小吃','凉菜','饮品'] : ['主厨推荐','前菜','主菜','甜品酒水']
const menu = {
 0:[['黑松露惠灵顿牛排','澳洲M5和牛 · 黑松露蘑菇酱 · 酥皮',388,'🌶'],['香煎北海道扇贝','焦糖花椰菜泥 · 鱼子酱',168,''],['法式洋葱汤','焦糖洋葱 · 格鲁耶尔芝士',68,''],['提拉米苏','马斯卡彭 · 浓缩咖啡 · 可可',58,'']],
 1:[['凯撒沙拉','罗马生菜 · 帕玛森 · 酸面包脆',78,''],['牛肉塔塔','手切菲力 · 鹌鹑蛋黄 · 酸豆',128,'🌶'],['烤章鱼足','烟熏土豆 · 柠檬油醋',118,''],[' burrata 芝士',' heirloom 番茄 · 罗勒油',98,'']],
 2:[['慢烤羊排','迷迭香 · 红酒汁 · 时蔬',268,''],['海鲜意面','虎虾 · 青口 · 番茄罗勒',158,'🌶🌶'],['油封鸭腿','橙香酱汁 · 土豆泥',188,''],['菌菇烩饭','牛肝菌 · 松露油 · 帕玛森',128,'']],
 3:[['熔岩巧克力蛋糕','香草冰淇淋 · 海盐焦糖',68,''],['法式焦糖布蕾','香草荚 · 焦糖脆壳',52,''],['精选红酒 单杯','波尔多混酿 150ml',88,''],['气泡水 / 鲜榨果汁','当日鲜果现榨',38,'']]}
const cafeMenu = [['耶加雪菲手冲','柑橘花香 · 浅烘',42],['瑰夏手冲','茉莉蜜桃 · 竞赛豆',68],['拿铁','双份浓缩 · 丝滑奶泡',32],['巴斯克芝士蛋糕','焦香表层 · 流心',38],['可颂','黄油层层酥脆',22],['牛油果三明治','溏心蛋 · 酸面包',45]]
const tab = ref(0)
</script>
<template>
<div class="rest">
  <header class="rnav"><strong>{{ t.brand }}</strong><nav><a>首页</a><a>菜单</a><a>主厨</a><a>包间预订</a><a>关于我们</a></nav>
    <button class="book">在线订座</button></header>
  <section class="hero"><img :src="imgAt(t,0,1800)" @error="onImgErr">
    <div class="htext"><span>— {{ t.tags.join(' · ') }} —</span><h1>{{ t.tagline }}</h1><p>{{ t.description }}</p>
      <div><button class="gold">查看菜单</button><button class="line">预订座位</button></div>
      <div class="hinfo"><span>🕐 {{ cafe?'08:00–22:00':'11:00–22:30' }}</span><span>📍 上海市静安区愚园路 108 号</span><span>⭐ 4.9（2,318条评价）</span></div></div></section>
  <section class="sec"><h2 class="stitle"><small>MENU</small>{{ cafe?'今日菜单':'主厨菜单' }}</h2>
    <div class="tabs"><button v-for="(x,i) in tabs" :key="x" :class="{on:tab===i}" @click="tab=i">{{ x }}</button></div>
    <div class="dishes">
      <article v-for="(d,i) in (cafe?cafeMenu:menu[tab])" :key="d[0]">
        <img :src="imgAt(t,i+1+(cafe?0:tab*2),700)" loading="lazy" @error="onImgErr">
        <div class="dinfo"><h3>{{ d[0] }} <span>{{ d[3]||'' }}</span></h3><p>{{ d[1] }}</p>
        <div class="dfoot"><strong>¥{{ d[2] }}</strong><button>＋ 加入</button></div></div></article>
    </div></section>
  <section class="chef"><img :src="imgAt(t,5,1000)" loading="lazy" @error="onImgErr">
    <div><small>OUR CHEF</small><h2>{{ cafe?'主理人 · 林一舟':'主厨 · 陈默' }}</h2>
      <p>{{ cafe?'十年咖啡烘焙经验，每周自烘豆，坚持只用当季产区豆。店里每一杯手冲，都按豆子的脾气调整水温与粉水比。':'曾在巴黎三星餐厅研修六年，坚持时令菜单——每季更换七成菜品，食材清晨从产地直达后厨。' }}</p>
      <div class="stats"><div><strong>18年</strong><span>从业经验</span></div><div><strong>42道</strong><span>招牌菜品</span></div><div><strong>米其林</strong><span>指南推荐</span></div></div></div></section>
  <section class="sec"><h2 class="stitle"><small>REVIEWS</small>食客评价</h2>
    <div class="reviews"><blockquote v-for="(r,i) in [['环境太适合约会了，惠灵顿牛排火候完美，服务也细致。','小雨'],['手冲风味干净，巴斯克是近期吃过最好的，下午人少很安静。','阿哲'],['包间订了家庭聚餐，长辈都夸菜品精致，停车也方便。','Mia']]" :key="r[1]">
      <div class="stars">★★★★★</div><p>“{{ r[0] }}”</p><cite><img :src="AV(32+i*11)">{{ r[1] }}</cite></blockquote></div></section>
  <section class="reserve"><div><h2>预订座位</h2><p>提前预订享免费餐前小食 · 包间低消 ¥800 起</p>
    <p>📞 021-6888-0000<br>🕐 午市 11:00–14:30 · 晚市 17:30–22:30</p></div>
    <form @submit.prevent><input type="date" value="2026-12-27"><select><option>18:00</option><option>18:30</option><option>19:00</option><option>19:30</option></select>
      <select><option>2人</option><option>3–4人</option><option>5–8人</option><option>包间</option></select>
      <input placeholder="姓名"><input placeholder="手机号"><button class="gold">确认预订</button></form></section>
  <footer class="rfoot"><strong>{{ t.brand }}</strong><p>{{ t.tagline }} · 上海市静安区愚园路108号 · 021-6888-0000</p><p>© 2026 {{ t.brand }}</p></footer>
</div>
</template>
<style scoped>
.rest{background:#14100c;color:#ece5d8}
.rnav{position:absolute;top:0;left:0;right:0;z-index:3;display:flex;align-items:center;gap:34px;padding:22px 5vw;color:#fff}
.rnav strong{font-size:26px;letter-spacing:3px}.rnav nav{display:flex;gap:26px;margin-left:auto}.rnav a{cursor:pointer}
.book{background:var(--acc);color:#fff;border:0;padding:11px 26px;border-radius:99px;cursor:pointer}
.hero{position:relative;min-height:92vh;display:flex;align-items:center}
.hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.55)}
.htext{position:relative;padding:120px 8vw;max-width:760px;color:#fff}
.htext span{letter-spacing:4px;color:#e8cf9f}.htext h1{font-size:clamp(38px,6vw,72px);margin:18px 0;font-family:Georgia,serif}
.htext p{font-size:17px;line-height:1.8;color:#ffffffd9}
.gold{background:var(--acc);color:#fff;border:0;padding:14px 34px;border-radius:99px;font-size:16px;cursor:pointer;margin-right:14px}
.line{background:transparent;color:#fff;border:1px solid #fff;padding:13px 32px;border-radius:99px;font-size:16px;cursor:pointer}
.hinfo{display:flex;gap:26px;margin-top:34px;flex-wrap:wrap;color:#ffffffcc}
.sec{padding:76px 6vw}.stitle{text-align:center;font-size:34px;font-family:Georgia,serif;margin:0 0 34px}
.stitle small{display:block;letter-spacing:6px;color:var(--acc);font-size:13px;margin-bottom:10px}
.tabs{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:38px}
.tabs button{background:transparent;color:#cfc6b4;border:1px solid #4a4033;padding:10px 26px;border-radius:99px;cursor:pointer;font-size:15px}
.tabs button.on{background:var(--acc);color:#fff;border-color:var(--acc)}
.dishes{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:24px}
.dishes article{background:#1e1913;border-radius:18px;overflow:hidden}
.dishes img{width:100%;height:190px;object-fit:cover}.dinfo{padding:20px}
.dinfo h3{margin:0 0 6px}.dinfo p{color:#a99f8a;margin:0;font-size:14px}
.dfoot{display:flex;justify-content:space-between;align-items:center;margin-top:16px}
.dfoot strong{color:#e8cf9f;font-size:22px}.dfoot button{background:var(--acc);color:#fff;border:0;padding:8px 18px;border-radius:99px;cursor:pointer}
.chef{display:grid;grid-template-columns:1fr 1fr;background:#1e1913}
.chef img{width:100%;height:100%;object-fit:cover;min-height:420px}
.chef>div{padding:64px}.chef small{letter-spacing:5px;color:var(--acc)}.chef h2{font-size:36px;font-family:Georgia,serif}
.chef p{line-height:1.9;color:#cfc6b4}.stats{display:flex;gap:44px;margin-top:30px}
.stats div{display:flex;flex-direction:column}.stats strong{font-size:26px;color:#e8cf9f}.stats span{color:#a99f8a;font-size:13px}
.reviews{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:22px}
.reviews blockquote{background:#1e1913;border-radius:18px;padding:28px;margin:0}
.stars{color:#e8b34b;letter-spacing:3px}.reviews p{line-height:1.8;color:#ddd3bf}
.reviews cite{display:flex;gap:10px;align-items:center;font-style:normal}.reviews cite img{width:38px;height:38px;border-radius:50%}
.reserve{margin:0 6vw 76px;background:linear-gradient(110deg,#241c12,#171208);border:1px solid #4a4033;border-radius:22px;padding:48px;display:grid;grid-template-columns:1fr 1.2fr;gap:44px}
.reserve form{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.reserve input,.reserve select{background:#14100c;border:1px solid #4a4033;color:#ece5d8;padding:13px 16px;border-radius:12px}
.reserve form button{grid-column:1/-1}
.rfoot{text-align:center;padding:44px;border-top:1px solid #2c251a;color:#a99f8a}.rfoot strong{color:#fff;font-size:22px;letter-spacing:3px}
@media(max-width:820px){.chef,.reserve{grid-template-columns:1fr}.rnav nav{display:none}}
</style>
