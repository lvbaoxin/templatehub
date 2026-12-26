<script setup>
import { ref } from 'vue'
import { imgAt, AV, onImgErr } from '../images.js'
const props = defineProps({ t: Object })
const app = /appdrop|onepage/.test(props.t.slug)
const yearly = ref(true)
const plans = [['免费版',0,0,'个人体验','3个项目、基础分析、社区支持'],['专业版',49,39,'最受欢迎','无限项目、高级分析、优先支持、自定义域名'],['团队版',129,99,'协作首选','团队空间、权限管理、专属客户经理、SLA保障']]
</script>
<template>
<div class="land">
  <header class="lnav"><strong><span class="logo-dot"></span>{{ t.brand }}</strong>
    <nav><a>功能</a><a>定价</a><a>客户</a><a>文档</a><a>博客</a></nav>
    <button class="ghost sm">登录</button><button class="lbtn sm">{{ app?'免费下载':'免费开始' }}</button></header>
  <section class="hero">
    <span class="pill">✨ {{ t.tags.join(' · ') }} · 新版本已发布</span>
    <h1>{{ t.tagline }}</h1><p>{{ t.description }}</p>
    <div class="hbtns"><button class="lbtn big">{{ app?'📱 App Store 下载':'免费开始使用 →' }}</button>
      <button class="ghost big">{{ app?'▶ 观看演示':'预约产品演示' }}</button></div>
    <div class="hpoints"><span>✓ 免费试用14天</span><span>✓ 无需信用卡</span><span>✓ 5分钟上手</span></div>
    <div class="product"><div class="browser-bar"><i></i><i></i><i></i><span>app.{{ t.slug }}.com</span></div>
      <img :src="imgAt(t,app?1:2,1600)" @error="onImgErr"></div>
  </section>
  <section class="logos"><p>深受 12,000+ 团队信赖</p>
    <div><span v-for="b in ['NOVA','KOVA','ATLAS','LUMEN','ORBIT','VELA','MAISON','FINCORE']" :key="b">{{ b }}</span></div></section>
  <section class="sec"><div class="sec-h"><small>FEATURES</small><h2>为什么团队选择 {{ t.brand }}</h2></div>
    <div class="bento">
      <article class="big"><img :src="imgAt(t,3,1000)" loading="lazy" @error="onImgErr">
        <div><h3>📊 实时数据看板</h3><p>核心指标秒级刷新，异常自动告警，决策不再靠猜。</p></div></article>
      <article><h3>⚡ 极速上手</h3><p>导入数据自动生成报表，5分钟完成配置。</p></article>
      <article><h3>🤖 AI 智能洞察</h3><p>自动发现增长机会与风险信号。</p></article>
      <article><h3>🔒 企业级安全</h3><p>数据加密、权限隔离、审计日志。</p></article>
      <article class="wide"><h3>🔗 丰富的集成生态</h3><p>连接飞书、钉钉、Slack、Notion 等 80+ 工具，数据自动同步。</p>
        <div class="chips"><span v-for="x in ['飞书','钉钉','Slack','Notion','GitHub','Figma','微信','支付宝']" :key="x">{{ x }}</span></div></article>
    </div></section>
  <section class="sec tint"><div class="sec-h"><small>TESTIMONIALS</small><h2>客户怎么说</h2></div>
    <div class="reviews"><blockquote v-for="(r,i) in [['上线第一周就发现了转化漏斗的瓶颈，优化后订单涨了38%。','陈小雨 · 电商运营负责人'],['以前做报表要两天，现在打开就是实时的，团队效率完全不一样。','赵明轩 · 数据团队主管'],['界面清爽、学习成本低，全公司200人一周内全部用起来了。','苏婉清 · COO']]" :key="r[1]">
      <div class="stars">★★★★★</div><p>“{{ r[0] }}”</p><cite><img :src="AV(47+i*8)">{{ r[1] }}</cite></blockquote></div></section>
  <section class="sec"><div class="sec-h"><small>PRICING</small><h2>简单透明的定价</h2>
    <div class="toggle"><button :class="{on:!yearly}" @click="yearly=false">按月付</button>
      <button :class="{on:yearly}" @click="yearly=true">按年付 <em>省20%</em></button></div></div>
    <div class="plans"><article v-for="(p,i) in plans" :key="p[0]" :class="{hot:i===1}">
      <span v-if="i===1" class="rec">最受欢迎</span><h3>{{ p[0] }}</h3>
      <div class="price"><strong>¥{{ yearly?p[2]:p[1] }}</strong><span>/月{{ yearly?'（年付）':'' }}</span></div>
      <p>{{ p[4] }}</p><ul><li>✓ 全部核心功能</li><li>✓ 数据安全加密</li><li>✓ {{ i===0?'社区支持':i===1?'优先客服支持':'专属客户经理' }}</li></ul>
      <button class="lbtn" :class="{ghost:i!==1}">{{ i===0?'免费开始':'立即升级' }}</button></article></div></section>
  <section class="sec tint"><h2 class="faq-h">常见问题</h2>
    <details v-for="f in [['可以免费试用吗？','可以。注册即享14天专业版全部功能，无需绑定信用卡。'],['数据安全如何保障？','全程加密传输与存储，通过ISO27001认证，支持私有化部署。'],['可以随时取消吗？','可以。取消后数据保留90天，可随时导出。'],['支持哪些支付方式？','微信、支付宝、银行卡与对公转账均可。']]" :key="f[0]">
      <summary>{{ f[0] }}</summary><p>{{ f[1] }}</p></details></section>
  <section class="cta"><h2>准备好提升效率了吗？</h2><p>加入 12,000+ 团队，今天就开始免费试用</p>
    <form @submit.prevent><input placeholder="输入工作邮箱"><button>免费开始 →</button></form></section>
  <footer class="lfoot"><div><strong>{{ t.brand }}</strong><p>{{ t.tagline }}</p></div>
    <div><h4>产品</h4><a>功能</a><a>定价</a><a>更新日志</a></div>
    <div><h4>资源</h4><a>帮助文档</a><a>API</a><a>博客</a></div>
    <div><h4>公司</h4><a>关于我们</a><a>加入我们</a><a>联系我们</a></div>
    <p class="copy">© 2026 {{ t.brand }} · 沪ICP备00000000号</p></footer>
</div>
</template>
<style scoped>
.land{background:linear-gradient(180deg,#f5f3ff,#fff 640px);color:#1d1830}
.lnav{display:flex;align-items:center;gap:30px;padding:20px 6vw}
.lnav strong{font-size:23px;display:flex;gap:10px;align-items:center}
.logo-dot{width:28px;height:28px;border-radius:9px;background:linear-gradient(135deg,var(--acc),#111827);display:inline-block}
.lnav nav{display:flex;gap:28px;margin-left:auto}.lnav a{cursor:pointer}
.lbtn{background:var(--acc);color:#fff;border:0;padding:13px 30px;border-radius:99px;cursor:pointer;font-size:15.5px}
.lbtn.sm{padding:10px 24px}.lbtn.big{font-size:17px;padding:16px 38px}
.ghost{background:#fff;border:1.5px solid #ddd6f5;color:#3b3358;padding:12px 28px;border-radius:99px;cursor:pointer;font-size:15.5px}
.ghost.sm{padding:9px 22px}.ghost.big{font-size:17px;padding:15px 34px}
.hero{text-align:center;padding:56px 6vw 0}
.pill{background:#fff;border:1px solid #e6e0fb;color:#5b4b8a;padding:7px 18px;border-radius:99px;font-size:13.5px;box-shadow:0 4px 16px #5b4b8a14}
.hero h1{font-size:clamp(38px,6vw,72px);margin:28px auto 18px;max-width:900px;line-height:1.15;
  background:linear-gradient(100deg,#1d1830,var(--acc));-webkit-background-clip:text;background-clip:text;color:transparent}
.hero p{color:#6a6285;font-size:18px;line-height:1.85;max-width:720px;margin:auto}
.hbtns{display:flex;gap:14px;justify-content:center;margin:34px;flex-wrap:wrap}
.hpoints{display:flex;gap:30px;justify-content:center;color:#8a81a8;flex-wrap:wrap}
.product{max-width:1020px;margin:52px auto 0;border-radius:20px;overflow:hidden;box-shadow:0 40px 90px #3b33584d;border:1px solid #e6e0fb;background:#fff}
.browser-bar{display:flex;gap:7px;align-items:center;padding:12px 16px;background:#faf9ff;border-bottom:1px solid #eeeafc}
.browser-bar i{width:12px;height:12px;border-radius:50%;background:#fca5a5}
.browser-bar i:nth-child(2){background:#fcd34d}.browser-bar i:nth-child(3){background:#6ee7b7}
.browser-bar span{margin-left:14px;background:#f1eefc;border-radius:7px;padding:4px 16px;color:#8a81a8;font-size:13px}
.product img{width:100%;height:520px;object-fit:cover;display:block}
.logos{text-align:center;padding:64px 6vw 10px;color:#9a92b8}
.logos div{display:flex;gap:52px;justify-content:center;flex-wrap:wrap;margin-top:24px}
.logos span{font-weight:800;letter-spacing:2px;font-size:19px;color:#b9b2d4}
.sec{padding:76px 6vw}.sec.tint{background:#faf9ff}
.sec-h{text-align:center}.sec-h small{letter-spacing:5px;color:var(--acc);font-weight:700}
.sec-h h2,.faq-h{font-size:34px;margin:12px 0 40px}.faq-h{text-align:center}
.bento{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;max-width:1120px;margin:auto}
.bento article{background:#fff;border:1px solid #eeeafc;border-radius:20px;padding:30px}
.bento article.big{grid-column:span 2;padding:0;overflow:hidden}
.bento article.big img{width:100%;height:250px;object-fit:cover;display:block}
.bento article.big div{padding:26px 30px}.bento article.wide{grid-column:span 2}
.bento h3{margin:0 0 10px;font-size:20px}.bento p{color:#6a6285;line-height:1.8;margin:0}
.chips{display:flex;gap:9px;flex-wrap:wrap;margin-top:18px}
.chips span{background:#f1eefc;color:#5b4b8a;padding:6px 15px;border-radius:99px;font-size:13.5px}
.reviews{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:22px;max-width:1120px;margin:auto}
.reviews blockquote{background:#fff;border:1px solid #eeeafc;border-radius:18px;padding:30px;margin:0}
.stars{color:#f59e0b;letter-spacing:3px}.reviews p{line-height:1.9;color:#453d63}
.reviews cite{display:flex;gap:11px;align-items:center;font-style:normal}.reviews cite img{width:40px;height:40px;border-radius:50%}
.toggle{display:inline-flex;background:#f1eefc;border-radius:99px;padding:5px;margin-bottom:40px}
.toggle button{border:0;background:none;padding:10px 26px;border-radius:99px;cursor:pointer;font-size:15px}
.toggle button.on{background:#fff;box-shadow:0 4px 14px #3b335826;font-weight:700}
.toggle em{color:var(--acc);font-style:normal}
.plans{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;max-width:1060px;margin:auto}
.plans article{background:#fff;border:1.5px solid #eeeafc;border-radius:22px;padding:38px;position:relative}
.plans article.hot{border-color:var(--acc);box-shadow:0 26px 56px #5b4b8a2e;transform:scale(1.03)}
.rec{position:absolute;top:-14px;left:50%;transform:translateX(-50%);background:var(--acc);color:#fff;padding:4px 18px;border-radius:99px;font-size:13px}
.plans h3{margin:0}.price{margin:18px 0}.price strong{font-size:46px}.price span{color:#8a81a8}
.plans p{color:#6a6285;line-height:1.8}.plans ul{list-style:none;padding:0;line-height:2.1;color:#453d63}
.plans .lbtn{width:100%;margin-top:16px}.plans .lbtn.ghost{background:#fff;color:var(--acc);border:1.5px solid var(--acc)}
details{max-width:820px;margin:0 auto 12px;background:#fff;border:1px solid #eeeafc;border-radius:14px;padding:20px 24px}
summary{cursor:pointer;font-weight:700;font-size:16.5px}details p{color:#6a6285;line-height:1.85}
.cta{text-align:center;padding:80px 6vw;background:linear-gradient(115deg,var(--acc),#1d1830);color:#fff}
.cta h2{font-size:36px;margin:0 0 10px}.cta form{display:flex;gap:10px;justify-content:center;margin-top:28px;flex-wrap:wrap}
.cta input{padding:15px 24px;border-radius:99px;border:0;width:320px}
.cta button{background:#fff;color:#111;border:0;padding:15px 34px;border-radius:99px;font-weight:700;cursor:pointer}
.lfoot{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:32px;padding:56px 6vw;color:#6a6285}
.lfoot strong{color:#1d1830;font-size:22px}.lfoot a{display:block;margin:9px 0;cursor:pointer}.lfoot h4{color:#1d1830}
.copy{grid-column:1/-1;border-top:1px solid #eeeafc;padding-top:18px}
@media(max-width:860px){.lnav nav{display:none}.bento{grid-template-columns:1fr}.bento article.big,.bento article.wide{grid-column:span 1}.lfoot{grid-template-columns:1fr 1fr}}
</style>
