<script setup>
import { imgAt, onImgErr } from '../images.js'
const props = defineProps({ t: Object })
const interior = /interior/.test(props.t.slug)
const projects = interior ? [
 ['滨江大平层全案','268㎡ · 现代极简','90天交付'],['老洋房新生','192㎡ · 历史建筑改造','保留原结构'],
 ['精品咖啡馆','120㎡ · 商业空间','45天开业'],['科技公司办公室','1200㎡ · 办公空间','员工满意度+40%'],
 ['山间民宿','12间客房 · 侘寂风','入住率92%'],['亲子住宅','145㎡ · 成长型设计','全屋智能']]
: [['滨江商务中心','超高层 · 28万㎡','工期 36个月'],['跨江大桥工程','主跨 1080m','鲁班奖'],['新能源产业园','厂房集群 · 45万㎡','提前2个月交付'],
 ['城市综合体','商业+办公+公寓','LEED金级'],['智慧物流园','智能仓储 · 18万㎡','自动化率90%'],['三甲医院新院区','床位1200张','绿色建筑三星']]
</script>
<template>
<div class="cons">
  <header class="cnav"><strong>{{ t.brand }}</strong>
    <nav><a>{{ interior?'设计案例':'工程业绩' }}</a><a>{{ interior?'服务流程':'业务领域' }}</a><a>资质荣誉</a><a>新闻</a><a>联系</a></nav>
    <span class="phone">📞 400-888-0000</span><button class="cbtn sm">{{ interior?'预约量房':'项目咨询' }}</button></header>
  <section class="hero"><img :src="imgAt(t,0,1900)" @error="onImgErr">
    <div class="htext"><span>{{ t.tags.join(' · ') }}</span><h1>{{ t.tagline }}</h1><p>{{ t.description }}</p>
      <div><button class="cbtn">{{ interior?'查看案例':'查看工程业绩' }}</button>
      <button class="cbtn ghost">{{ interior?'免费获取设计方案':'获取项目报价' }}</button></div></div></section>
  <section class="stats">
    <div v-for="x in (interior?[['8500+','交付家庭'],['16年','设计经验'],['98%','客户满意度'],['0增项','闭口合同']]
      :[['¥420亿','年施工产值'],['32年','行业经验'],['180+','在建项目'],['0事故','安全生产纪录']])" :key="x[1]">
      <strong>{{ x[0] }}</strong><span>{{ x[1] }}</span></div></section>
  <section class="sec"><div class="sec-h"><small>PROJECTS</small><h2>{{ interior?'精选案例':'代表工程' }}</h2></div>
    <div class="grid"><article v-for="(p,i) in projects" :key="p[0]" :class="{big:i===0}">
      <img :src="imgAt(t,i+1,1100)" loading="lazy" @error="onImgErr">
      <div class="pinfo"><h3>{{ p[0] }}</h3><p>{{ p[1] }}</p><strong>{{ p[2] }}</strong></div></article></div></section>
  <section class="sec tint"><div class="sec-h"><small>SERVICES</small><h2>{{ interior?'服务流程':'业务领域' }}</h2></div>
    <div class="steps"><article v-for="(s,i) in (interior?
      [['免费量房','上门测量、需求沟通'],['方案设计','平面布局+效果图'],['预算报价','明细清单、闭口合同'],['施工交付','自有工人、节点验收'],['售后质保','水电10年、整体2年']]
      :[['房屋建筑','住宅、商业、办公综合体'],['基础设施','桥梁、道路、市政工程'],['工业建筑','厂房、产业园、物流园'],['装饰装修','精装修、幕墙、机电安装'],['EPC总承包','设计采购施工一体化']])" :key="s[0]">
      <b>0{{ i+1 }}</b><h3>{{ s[0] }}</h3><p>{{ s[1] }}</p></article></div></section>
  <section class="sec"><div class="sec-h"><small>QUALIFICATIONS</small><h2>资质与荣誉</h2></div>
    <div class="quals"><span v-for="q in (interior?['中国室内装饰协会会员','ISO9001质量认证','绿色环保材料认证','金堂奖获奖机构','消费者信赖品牌']
      :['建筑工程施工总承包特级','市政公用工程总承包一级','鲁班奖 ×6','詹天佑奖 ×3','ISO9001/14001/45001认证'])" :key="q">🏅 {{ q }}</span></div>
    <div class="safety"><div><h3>{{ interior?'环保承诺':'安全生产' }}</h3>
      <p>{{ interior?'全屋采用E0级环保材料，交付前免费甲醛检测，超标全额退款。':'智慧工地全覆盖：AI视频监控、塔吊监测、人员定位，连续12年安全生产零事故。' }}</p></div>
      <img :src="imgAt(t,4,1000)" loading="lazy" @error="onImgErr"></div></section>
  <section class="cta"><h2>{{ interior?'让家变成理想的样子':'共建城市新地标' }}</h2>
    <p>{{ interior?'免费量房+方案设计，本月仅剩8个名额':'留下项目信息，我们将在1个工作日内联系您' }}</p>
    <form @submit.prevent><input placeholder="姓名"><input placeholder="手机号">
      <input :placeholder="interior?'房屋面积/户型':'项目类型/规模'"><button>{{ interior?'预约量房':'提交咨询' }}</button></form></section>
  <footer class="cfoot"><strong>{{ t.brand }}</strong>
    <p>{{ t.tagline }} · 400-888-0000</p><p>© 2026 {{ t.brand }}</p></footer>
</div>
</template>
<style scoped>
.cons{background:#fff;color:#26221c}
.cnav{position:absolute;top:0;left:0;right:0;z-index:3;display:flex;align-items:center;gap:32px;padding:22px 5vw;color:#fff}
.cnav strong{font-size:24px;letter-spacing:1px}.cnav nav{display:flex;gap:28px;margin-left:auto}.cnav a{cursor:pointer}
.cbtn{background:var(--acc);color:#fff;border:0;padding:13px 30px;border-radius:6px;cursor:pointer;font-size:15.5px;font-weight:600}
.cbtn.sm{padding:10px 24px}.cbtn.ghost{background:transparent;border:1.5px solid #fff;margin-left:14px}
.hero{position:relative;min-height:90vh;display:flex;align-items:center}
.hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.6)}
.htext{position:relative;padding:120px 7vw;color:#fff;max-width:800px}
.htext span{letter-spacing:3px;color:#ffd9b3}.htext h1{font-size:clamp(36px,5.8vw,68px);margin:16px 0;line-height:1.15}
.htext p{font-size:17px;line-height:1.85;color:#ffffffdf}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));background:#171310;color:#fff}
.stats div{padding:36px;text-align:center;border-right:1px solid #ffffff1c}
.stats strong{display:block;font-size:35px;color:var(--acc)}.stats span{color:#ffffffb3}
.sec{padding:72px 6vw}.sec.tint{background:#faf6f0}
.sec-h small{letter-spacing:5px;color:var(--acc);font-weight:700}.sec-h h2{font-size:33px;margin:10px 0 36px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.grid article{position:relative;border-radius:16px;overflow:hidden;min-height:290px}
.grid article.big{grid-column:span 2;grid-row:span 2;min-height:600px}
.grid img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:.4s}
.grid article:hover img{transform:scale(1.05)}
.pinfo{position:absolute;left:0;right:0;bottom:0;padding:26px;color:#fff;background:linear-gradient(transparent,#000d)}
.pinfo h3{margin:0 0 5px;font-size:21px}.pinfo p{margin:0;color:#ffffffc9}.pinfo strong{color:#ffb26b}
.steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:20px}
.steps article{background:#fff;border-top:4px solid var(--acc);border-radius:0 0 14px 14px;padding:28px;box-shadow:0 8px 24px #26221c10}
.steps b{font-size:30px;color:var(--acc)}.steps h3{margin:12px 0 7px}.steps p{color:#7d7466;margin:0;line-height:1.75}
.quals{display:flex;gap:13px;flex-wrap:wrap;margin-bottom:40px}
.quals span{background:#fff4e8;color:#9a4a08;padding:11px 20px;border-radius:99px;font-weight:600}
.safety{display:grid;grid-template-columns:1fr 1.2fr;gap:44px;align-items:center}
.safety img{width:100%;height:340px;object-fit:cover;border-radius:18px}
.safety h3{font-size:27px}.safety p{color:#7d7466;line-height:1.9;font-size:16.5px}
.cta{text-align:center;padding:76px 6vw;background:linear-gradient(115deg,var(--acc),#171310);color:#fff}
.cta h2{font-size:35px;margin:0 0 10px}.cta form{display:flex;gap:11px;justify-content:center;margin-top:28px;flex-wrap:wrap}
.cta input{padding:14px 20px;border-radius:8px;border:0;width:220px}
.cta button{background:#fff;color:#111;border:0;padding:14px 34px;border-radius:8px;font-weight:700;cursor:pointer}
.cfoot{background:#171310;color:#b3a893;text-align:center;padding:46px 6vw}.cfoot strong{color:#fff;font-size:23px}
@media(max-width:860px){.cnav nav,.phone{display:none}.grid{grid-template-columns:1fr}.grid article.big{grid-column:span 1;min-height:320px}.safety{grid-template-columns:1fr}}
</style>
