<script setup>
import { imgAt, AV, onImgErr } from '../images.js'
const props = defineProps({ t: Object })
const s = props.t.slug
const kind = /agency/.test(s) ? 'agency' : /law/.test(s) ? 'law' : /fintech/.test(s) ? 'fin' : /nova|nordic/.test(s) ? 'home' : /launchpad/.test(s) ? 'startup' : 'corp'
const data = {
 agency:{nav:['作品','服务','团队','洞察','联系'],svc:[['品牌策略','定位、命名、视觉识别系统'],['数字营销','社媒运营、内容、投放优化'],['网站与产品','官网、小程序、电商体验设计'],['影视广告','TVC、短视频、品牌纪录片']],
   cases:[['新消费品牌全案','上市3个月销量破千万','+312% 转化'],['汽车品牌发布会','全网曝光1.2亿','1.2亿 曝光'],['文旅城市IP','游客量同比翻倍','+98% 客流']],stats:[['260+','服务品牌'],['14年','行业经验'],['98%','客户续约率'],['36项','国际设计奖']]},
 law:{nav:['业务领域','律师团队','案例','法规资讯','联系'],svc:[['公司与商事','股权架构、投融资、并购重组'],['争议解决','商事诉讼、仲裁、执行'],['知识产权','商标专利、商业秘密保护'],['劳动人事','用工合规、股权激励']],
   cases:[['上市公司股权纠纷','为客户挽回损失2.4亿元','胜诉'],['跨境并购项目','交易金额18亿元顺利交割','18亿 交易'],['知识产权维权','获赔金额创同类案件新高','¥860万 获赔']],stats:[['28年','执业经验'],['120+','执业律师'],['4000+','服务客户'],['96%','案件胜诉率']]},
 fin:{nav:['产品','解决方案','开发者','定价','关于'],svc:[['智能支付','聚合收单、跨境结算'],['风控引擎','毫秒级反欺诈识别'],['数据中台','实时指标、客户画像'],['开放API','300+接口、沙箱环境']],
   cases:[['连锁零售集团','支付成本下降32%','-32% 成本'],['出海电商平台','结算周期从7天缩至T+0','T+0 结算'],['区域性银行','风控误报率降低61%','-61% 误报']],stats:[['99.99%','系统可用性'],['¥800亿+','年处理交易'],['12万+','企业客户'],['<80ms','接口响应']]},
 home:{nav:['产品系列','设计案例','关于我们','门店','联系'],svc:[['全屋定制','柜体、木作、软装一体化'],['家具系列','沙发、餐桌椅、寝具'],['空间设计','户型优化、灯光设计'],['软装搭配','窗帘、地毯、艺术品']],
   cases:[['滨江大平层 268㎡','现代极简 · 全案落地','268㎡'],['老洋房改造','保留历史肌理的新生','1928年建筑'],['精品民宿 12间','入住率长期保持92%','92% 入住率']],stats:[['16年','品牌历史'],['8500+','交付家庭'],['32家','线下门店'],['4.9分','客户评分']]},
 startup:{nav:['产品','功能','客户','定价','博客'],svc:[['快速建站','拖拽搭建、模板丰富'],['数据分析','访问、转化一目了然'],['营销工具','优惠券、拼团、秒杀'],['客户管理','会员体系、精准触达']],
   cases:[['独立设计师品牌','上线首月订单破千','1000+ 订单'],['社区团购团队','复购率提升45%','+45% 复购'],['知识付费作者','订阅收入翻三倍','3× 收入']],stats:[['5万+','创业者选择'],['10分钟','极速上线'],['99.9%','服务可用性'],['7×24','在线支持']]},
 corp:{nav:['关于集团','业务板块','新闻中心','投资者关系','加入我们'],svc:[['智能制造','工业自动化、精密零部件'],['新能源','储能系统、充电网络'],['供应链服务','仓储物流、跨境贸易'],['数字科技','云服务、工业互联网']],
   cases:[['新能源产业园','年产值突破60亿元','60亿 产值'],['海外制造基地','覆盖东南亚三大市场','3国布局'],['智慧工厂项目','生产效率提升58%','+58% 效率']],stats:[['32年','发展历程'],['18000+','全球员工'],['26个','国家和地区'],['¥420亿','年营收']]}}
const d = data[kind]
</script>
<template>
<div class="corp" :class="kind">
  <header class="cnav"><strong>{{ t.brand }}</strong><nav><a v-for="n in d.nav" :key="n">{{ n }}</a></nav>
    <button class="cbtn sm">联系我们</button></header>
  <section class="hero"><img :src="imgAt(t,0,1800)" @error="onImgErr">
    <div class="htext"><span>{{ t.tags.join(' · ') }}</span><h1>{{ t.tagline }}</h1><p>{{ t.description }}</p>
      <div><button class="cbtn">了解更多 →</button><button class="cbtn ghost">预约咨询</button></div></div></section>
  <section class="stats"><div v-for="x in d.stats" :key="x[1]"><strong>{{ x[0] }}</strong><span>{{ x[1] }}</span></div></section>
  <section class="sec"><div class="sec-h"><small>SERVICES</small><h2>核心业务</h2></div>
    <div class="svc"><article v-for="(x,i) in d.svc" :key="x[0]">
      <img :src="imgAt(t,i+1,800)" loading="lazy" @error="onImgErr">
      <div><span>0{{ i+1 }}</span><h3>{{ x[0] }}</h3><p>{{ x[1] }}</p><a>查看详情 →</a></div></article></div></section>
  <section class="sec tint"><div class="sec-h"><small>CASES</small><h2>精选案例</h2></div>
    <div class="cases"><article v-for="(c,i) in d.cases" :key="c[0]" :class="{big:i===0}">
      <img :src="imgAt(t,i+4,1100)" loading="lazy" @error="onImgErr">
      <div class="cinfo"><h3>{{ c[0] }}</h3><p>{{ c[1] }}</p><strong>{{ c[2] }}</strong></div></article></div></section>
  <section class="sec"><div class="sec-h"><small>TEAM</small><h2>核心团队</h2></div>
    <div class="team"><article v-for="(m,i) in [['陈志远','创始人 / CEO'],['林晓彤','首席运营官'],['赵明轩','技术负责人'],['苏婉清','市场总监']]" :key="m[0]">
      <img :src="AV(11+i*17)"><h3>{{ m[0] }}</h3><p>{{ m[1] }}</p></article></div></section>
  <section class="sec tint"><div class="sec-h"><small>NEWS</small><h2>最新动态</h2></div>
    <div class="news"><article v-for="(n,i) in [['荣获2026年度行业创新大奖','2026-12-18'],['新办公区正式启用，团队扩至200人','2026-12-05'],['与头部客户达成年度战略合作','2026-11-22']]" :key="n[0]">
      <img :src="imgAt(t,i+6,700)" loading="lazy" @error="onImgErr"><div><span>{{ n[1] }}</span><h3>{{ n[0] }}</h3><a>阅读全文 →</a></div></article></div></section>
  <section class="cta-band"><h2>准备好开始合作了吗？</h2><p>留下联系方式，我们将在1个工作日内与您联系</p>
    <form @submit.prevent><input placeholder="您的姓名"><input placeholder="手机号 / 邮箱"><button class="cbtn">提交咨询</button></form></section>
  <footer class="cfoot"><div><strong>{{ t.brand }}</strong><p>{{ t.tagline }}</p></div>
    <div><h4>快速导航</h4><a v-for="n in d.nav" :key="n">{{ n }}</a></div>
    <div><h4>联系方式</h4><p>上海市浦东新区陆家嘴环路1088号<br>400-888-0000<br>hello@{{ t.slug }}.com</p></div>
    <p class="copy">© 2026 {{ t.brand }} · 沪ICP备00000000号</p></footer>
</div>
</template>
<style scoped>
.corp{background:#fff;color:#1c2433}
.corp.agency{background:#0d0d0d;color:#f5f2e9}
.cnav{position:absolute;top:0;left:0;right:0;z-index:3;display:flex;align-items:center;gap:36px;padding:22px 5vw;color:#fff}
.cnav strong{font-size:25px;letter-spacing:1px}.cnav nav{display:flex;gap:30px;margin-left:auto}.cnav a{cursor:pointer}
.cbtn{background:var(--acc);color:#fff;border:0;padding:13px 30px;border-radius:99px;cursor:pointer;font-size:15.5px}
.cbtn.sm{padding:10px 24px}.cbtn.ghost{background:transparent;border:1.5px solid #fff;margin-left:14px}
.agency .cbtn{color:#111;font-weight:700}
.hero{position:relative;min-height:88vh;display:flex;align-items:center}
.hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.58)}
.htext{position:relative;padding:120px 7vw;max-width:780px;color:#fff}
.htext span{letter-spacing:3px;color:#ffffffcc}.htext h1{font-size:clamp(36px,5.6vw,68px);margin:16px 0;line-height:1.15}
.htext p{font-size:17px;line-height:1.85;color:#ffffffe0}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));background:var(--ink,#111827);color:#fff}
.agency .stats{background:#161616}.stats div{padding:36px;text-align:center;border-right:1px solid #ffffff1c}
.stats strong{display:block;font-size:36px;color:var(--acc)}.stats span{color:#ffffffb3}
.sec{padding:74px 6vw}.sec.tint{background:#f6f8fb}.agency .sec.tint{background:#141414}
.sec-h small{letter-spacing:5px;color:var(--acc);font-weight:700}.sec-h h2{font-size:34px;margin:10px 0 36px}
.svc{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:22px}
.svc article{background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 8px 28px #1c243312}
.agency .svc article{background:#1b1b1b}.svc img{width:100%;height:170px;object-fit:cover}
.svc article div{padding:22px}.svc span{color:var(--acc);font-weight:800}.svc h3{margin:8px 0}.svc p{color:#7c8598}
.svc a{color:var(--acc);cursor:pointer;font-weight:600}
.cases{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:20px}
.cases article{position:relative;border-radius:18px;overflow:hidden;min-height:320px}
.cases img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.cinfo{position:absolute;left:0;right:0;bottom:0;padding:26px;color:#fff;background:linear-gradient(transparent,#000c)}
.cinfo h3{margin:0 0 5px;font-size:21px}.cinfo p{margin:0;color:#ffffffcc}.cinfo strong{color:var(--acc);font-size:19px}
.team{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:22px;text-align:center}
.team img{width:130px;height:130px;border-radius:50%;object-fit:cover}.team h3{margin:14px 0 4px}.team p{color:#7c8598;margin:0}
.news{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:22px}
.news article{background:#fff;border-radius:16px;overflow:hidden;display:flex;box-shadow:0 6px 22px #1c24330f}
.agency .news article{background:#1b1b1b}.news img{width:130px;object-fit:cover}
.news div{padding:20px}.news span{color:#9aa3b5;font-size:13px}.news h3{margin:8px 0;font-size:17px;line-height:1.5}
.news a{color:var(--acc);cursor:pointer}
.cta-band{text-align:center;padding:76px 6vw;background:linear-gradient(115deg,var(--acc),#111827);color:#fff}
.cta-band h2{font-size:34px;margin:0 0 10px}.cta-band form{display:flex;gap:12px;justify-content:center;margin-top:28px;flex-wrap:wrap}
.cta-band input{padding:13px 20px;border-radius:99px;border:0;width:230px}
.cta-band .cbtn{background:#fff;color:#111;font-weight:700}
.cfoot{background:#101623;color:#aeb6c6;padding:52px 6vw;display:grid;grid-template-columns:2fr 1fr 1.4fr;gap:34px}
.cfoot strong{color:#fff;font-size:23px}.cfoot a{display:block;margin:9px 0;cursor:pointer}.cfoot h4{color:#fff}
.copy{grid-column:1/-1;border-top:1px solid #ffffff1c;padding-top:18px}
@media(max-width:860px){.cases{grid-template-columns:1fr}.cnav nav{display:none}.cfoot{grid-template-columns:1fr}}
</style>
