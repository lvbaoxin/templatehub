<script setup>
import { ref, computed } from 'vue'
import { imgAt, AV, onImgErr } from '../images.js'
defineProps({ t: Object })
const cats = ['全部','科技','商业','文化','生活','观点']
const posts = [
 ['AI 正在重写软件的边界','当模型能自己写代码、做设计，工程师的价值转移到了哪里？','科技','林一舟','12月26日','8分钟'],
 ['小城咖啡馆的生存经济学','一杯28元的拿铁背后，是县城青年与一线城市的双向奔赴。','商业','陈默','12月25日','6分钟'],
 ['我们为什么越来越不会休息了','碎片化娱乐填满了所有空隙，真正的放松反而成了奢侈品。','生活','苏晴','12月24日','5分钟'],
 ['独立开发者的第100天','没有融资、没有团队，一个人把产品做到月入过万的真实复盘。','科技','赵天宇','12月23日','11分钟'],
 ['老街改造之后，烟火气去哪了','城市更新与市井生活之间，是否存在第三种可能？','文化','周子墨','12月22日','7分钟'],
 ['消费降级时代，品牌如何自处','当用户开始精打细算，品牌忠诚度正在被重新定义。','商业','Mia','12月21日','6分钟'],
 ['山野徒步新手完全指南','装备、路线、安全——第一次进山前你需要知道的一切。','生活','阿哲','12月20日','9分钟'],
 ['慢阅读的复兴','在短视频时代，长文章的阅读量为何逆势增长？','观点','林一舟','12月19日','5分钟'],
 ['县城青年的数字生活','外卖、直播、拼多多——下沉市场的互联网图景。','文化','陈默','12月18日','8分钟']]
const cat = ref('全部')
const list = computed(()=>posts.map((p,i)=>({p,i})).filter(x=>cat.value==='全部'||x.p[2]===cat.value))
</script>
<template>
<div class="blog">
  <div class="topbar"><span>2026年12月26日 · 星期六</span><span>上海 8℃ 晴</span><button>订阅电子报</button></div>
  <header class="mast"><h1>{{ t.brand }}</h1><p>{{ t.tagline }}</p>
    <nav><a v-for="c in cats" :key="c" :class="{on:cat===c}" @click="cat=c">{{ c }}</a><a>播客</a><a>关于我们</a></nav></header>
  <section class="lead">
    <article class="headline"><img :src="imgAt(t,0,1400)" @error="onImgErr">
      <div><span class="kicker">头条 · 科技</span><h2>大模型走进千行百业之后，普通人的工作会变成什么样？</h2>
      <p>从客服、法务到设计、编程，AI 不是在替代某个职业，而是在重新拆分每一份工作的任务结构。我们走访了12个行业，试图拼出这场变革的真实图景。</p>
      <div class="byline"><img :src="AV(5)"><span>林一舟 · 主编</span><time>12月26日 · 阅读12分钟</time></div></div></article>
    <aside class="hot"><h3>🔥 热门阅读</h3>
      <article v-for="(p,i) in posts.slice(0,5)" :key="p[0]"><b>{{ i+1 }}</b>
        <div><h4>{{ p[0] }}</h4><span>{{ p[2] }} · {{ (98-i*13) }}k 阅读</span></div></article>
      <div class="quote">“{{ t.description }}”</div></aside>
  </section>
  <section class="sec"><div class="sec-h"><h2>最新文章</h2>
    <div class="tabs"><button v-for="c in cats" :key="c" :class="{on:cat===c}" @click="cat=c">{{ c }}</button></div></div>
    <div class="grid"><article v-for="{p,i} in list" :key="p[0]">
      <img :src="imgAt(t,i+1,800)" loading="lazy" @error="onImgErr">
      <span class="kicker">{{ p[2] }}</span><h3>{{ p[0] }}</h3><p>{{ p[1] }}</p>
      <div class="byline"><img :src="AV(15+i*9)"><span>{{ p[3] }}</span><time>{{ p[4] }} · {{ p[5] }}</time></div>
    </article></div></section>
  <section class="authors"><h2>专栏作者</h2><div class="agrid">
    <article v-for="(a,i) in [['林一舟','科技主编 · 128篇'],['陈默','商业记者 · 96篇'],['苏晴','生活方式编辑 · 84篇'],['赵天宇','独立开发者 · 57篇']]" :key="a[0]">
      <img :src="AV(25+i*13)"><h3>{{ a[0] }}</h3><p>{{ a[1] }}</p><button>关注</button></article></div></section>
  <section class="newsletter"><h2>每周日，一封信读懂本周</h2><p>已有 86,000+ 读者订阅 · 免费 · 随时退订</p>
    <form @submit.prevent><input placeholder="输入你的邮箱"><button>免费订阅</button></form></section>
  <footer class="bfoot"><strong>{{ t.brand }}</strong>
    <nav><a>关于我们</a><a>投稿指南</a><a>广告合作</a><a>隐私政策</a></nav>
    <p>© 2026 {{ t.brand }} · 独立媒体 · 沪ICP备00000000号</p></footer>
</div>
</template>
<style scoped>
.blog{background:#fbfaf7;color:#1e1c18;font-family:Georgia,'Songti SC',serif}
.topbar{display:flex;gap:26px;align-items:center;padding:10px 6vw;border-bottom:1px solid #e8e2d6;font-size:13.5px;color:#8a8172}
.topbar button{margin-left:auto;background:var(--acc);color:#fff;border:0;padding:7px 18px;border-radius:99px;cursor:pointer}
.mast{text-align:center;padding:40px 6vw 0}
.mast h1{font-size:clamp(42px,7vw,76px);margin:0;letter-spacing:4px}
.mast p{color:#8a8172;letter-spacing:2px}
.mast nav{display:flex;gap:34px;justify-content:center;border-top:3px double #1e1c18;border-bottom:1px solid #e8e2d6;padding:14px;margin-top:26px;flex-wrap:wrap}
.mast nav a{cursor:pointer;font-size:16.5px}.mast nav a.on{color:var(--acc);font-weight:700}
.lead{display:grid;grid-template-columns:2fr 1fr;gap:44px;padding:44px 6vw}
.headline img{width:100%;height:420px;object-fit:cover;border-radius:6px}
.kicker{color:var(--acc);font-weight:700;letter-spacing:2px;font-size:13.5px}
.headline h2{font-size:clamp(28px,3.6vw,42px);line-height:1.35;margin:12px 0}
.headline p{color:#5c564a;line-height:1.9;font-size:16.5px}
.byline{display:flex;gap:10px;align-items:center;margin-top:16px;font-size:14px;color:#8a8172}
.byline img{width:34px;height:34px;border-radius:50%}.byline time{margin-left:auto}
.hot h3{border-bottom:2px solid #1e1c18;padding-bottom:12px}
.hot article{display:flex;gap:16px;padding:16px 0;border-bottom:1px solid #eee7da;cursor:pointer}
.hot b{font-size:30px;color:var(--acc);font-style:italic}.hot h4{margin:2px 0 5px;font-size:17px;line-height:1.45}
.hot span{color:#a39a89;font-size:13px}
.quote{margin-top:26px;background:#f3eee3;border-left:4px solid var(--acc);padding:22px;line-height:1.9;color:#5c564a}
.sec{padding:20px 6vw 64px}.sec-h{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #1e1c18;padding-bottom:14px;flex-wrap:wrap;gap:14px}
.sec-h h2{margin:0;font-size:28px}.tabs{display:flex;gap:8px}
.tabs button{background:none;border:1px solid #ddd3c0;padding:7px 18px;border-radius:99px;cursor:pointer}
.tabs button.on{background:#1e1c18;color:#fff}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:34px;margin-top:34px}
.grid article{cursor:pointer}.grid img{width:100%;height:200px;object-fit:cover;border-radius:6px;margin-bottom:14px}
.grid h3{font-size:21px;line-height:1.45;margin:8px 0}.grid p{color:#6b6455;line-height:1.8;margin:0}
.authors{padding:56px 6vw;background:#f3eee3}.authors h2{font-size:28px}
.agrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:22px;margin-top:26px}
.agrid article{background:#fff;border-radius:14px;padding:28px;text-align:center}
.agrid img{width:84px;height:84px;border-radius:50%}.agrid h3{margin:14px 0 4px}.agrid p{color:#8a8172;margin:0 0 16px}
.agrid button{background:none;border:1.5px solid var(--acc);color:var(--acc);padding:8px 26px;border-radius:99px;cursor:pointer}
.newsletter{text-align:center;padding:72px 6vw;background:#1e1c18;color:#f5f1e8}
.newsletter h2{font-size:34px;margin:0 0 10px}.newsletter p{color:#b8b0a0}
.newsletter form{display:flex;gap:10px;justify-content:center;margin-top:26px;flex-wrap:wrap}
.newsletter input{padding:14px 22px;border-radius:99px;border:0;width:300px}
.newsletter button{background:var(--acc);color:#fff;border:0;padding:14px 32px;border-radius:99px;cursor:pointer;font-size:15.5px}
.bfoot{text-align:center;padding:44px 6vw;color:#8a8172}.bfoot strong{color:#1e1c18;font-size:26px;letter-spacing:3px}
.bfoot nav{display:flex;gap:28px;justify-content:center;margin:18px}.bfoot a{cursor:pointer}
@media(max-width:860px){.lead{grid-template-columns:1fr}}
</style>
