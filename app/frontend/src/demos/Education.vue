<script setup>
import { ref, computed } from 'vue'
import { imgAt, AV, onImgErr } from '../images.js'
const props = defineProps({ t: Object })
const code = /code/.test(props.t.slug), kids = /kids/.test(props.t.slug)
const cats = code ? ['全部','前端开发','后端开发','数据科学','AI应用'] : kids ? ['全部','英语启蒙','数学思维','艺术创作','编程启蒙'] : ['全部','职业技能','语言学习','考试辅导','兴趣爱好']
const courses = code ? [
 ['Vue3 + TypeScript 企业级实战','从组件设计到大型项目架构',68,1299,'前端开发','4.9'],
 ['React 全栈开发训练营','Hooks、Next.js、Node全覆盖',92,1599,'前端开发','4.8'],
 ['Python 数据分析实战','Pandas可视化与业务报表',54,899,'数据科学','4.9'],
 ['大模型应用开发','Prompt工程与Agent实战',46,1899,'AI应用','5.0'],
 ['Java 微服务架构','Spring Cloud全家桶',88,1699,'后端开发','4.7'],
 ['Go 高并发编程','从入门到分布式系统',62,1399,'后端开发','4.8'],
 ['机器学习入门到进阶','算法原理与项目实战',76,1499,'数据科学','4.8'],
 ['AI 编程工具全攻略','Cursor、Copilot高效工作流',24,599,'AI应用','4.9']]
: kids ? [
 ['自然拼读启蒙课','游戏化学习26个字母音',48,699,'英语启蒙','4.9'],
 ['数学思维训练营','逻辑推理与空间想象',36,599,'数学思维','4.8'],
 ['小小画家创意美术','水彩、黏土、综合材料',32,499,'艺术创作','5.0'],
 ['Scratch 编程启蒙','拖拽编程做小游戏',40,799,'编程启蒙','4.9'],
 ['双语故事绘本课','原版绘本精读互动',44,649,'英语启蒙','4.8'],
 ['奥数思维进阶','竞赛题型系统训练',52,899,'数学思维','4.7'],
 ['钢琴入门一对一','零基础到考级',24,1999,'艺术创作','4.9'],
 ['Python 青少年编程','代码思维与项目作品',56,1199,'编程启蒙','4.8']]
: [
 ['Excel 数据分析高手课','函数、透视表、仪表盘',38,499,'职业技能','4.8'],
 ['雅思7分冲刺班','听说读写全科突破',64,2999,'语言学习','4.9'],
 ['PMP 项目管理认证','备考+实战案例解析',56,2499,'考试辅导','4.7'],
 ['手机摄影与修图','构图光影到后期全流程',28,399,'兴趣爱好','4.9'],
 ['日语N2速成','语法词汇听力强化',72,1899,'语言学习','4.8'],
 ['UI设计系统课','Figma到设计系统',60,1599,'职业技能','4.9'],
 ['考研数学全程班','高数线代概率系统复习',120,3499,'考试辅导','4.8'],
 ['吉他弹唱入门','21天学会10首歌',30,599,'兴趣爱好','4.9']]
const cat = ref('全部')
const list = computed(()=>courses.map((c,i)=>({c,i})).filter(x=>cat.value==='全部'||x.c[4]===cat.value))
</script>
<template>
<div class="edu">
  <header class="enav"><strong>🎓 {{ t.brand }}</strong><nav><a>课程</a><a>名师</a><a>学习社区</a><a>企业培训</a></nav>
    <div class="search"><input placeholder="搜索课程…"></div><button class="ebtn sm">登录 / 注册</button></header>
  <section class="hero"><div class="htext"><span class="tag">{{ t.tags.join(' · ') }}</span>
    <h1>{{ t.tagline }}</h1><p>{{ t.description }}</p>
    <div class="hbtns"><button class="ebtn">免费试听课程</button><button class="ghost">查看全部课程</button></div>
    <div class="hstats"><div><strong>28万+</strong><span>学员</span></div><div><strong>4.9分</strong><span>课程评分</span></div>
      <div><strong>96%</strong><span>完课率</span></div><div><strong>7天</strong><span>无理由退款</span></div></div></div>
    <img class="himg" :src="imgAt(t,0,1100)" @error="onImgErr"></section>
  <section class="sec"><div class="sec-h"><h2>热门课程</h2>
    <div class="tabs"><button v-for="c in cats" :key="c" :class="{on:cat===c}" @click="cat=c">{{ c }}</button></div></div>
    <div class="grid"><article v-for="{c,i} in list" :key="c[0]">
      <div class="cimg"><img :src="imgAt(t,i+1,800)" loading="lazy" @error="onImgErr">
        <span class="play">▶</span><span class="lessons">{{ c[2] }}课时</span></div>
      <div class="cinfo"><span class="ccat">{{ c[4] }}</span><h3>{{ c[0] }}</h3><p>{{ c[1] }}</p>
        <div class="cmeta"><span>⭐ {{ c[5] }}</span><span>{{ 3200+i*861 }}人已学</span></div>
        <div class="price"><strong>¥{{ c[3] }}</strong><s>¥{{ Math.round(c[3]*1.8) }}</s>
          <button>立即报名</button></div></div></article></div></section>
  <section class="sec tint"><h2>名师团队</h2><div class="teachers">
    <article v-for="(x,i) in [['王老师','前大厂技术专家 · 12年经验'],['李老师','金牌讲师 · 学员12万+'],['张老师','行业资深顾问 · 畅销书作者'],['刘老师','海外名校硕士 · 双语授课']]" :key="x[0]">
      <img :src="AV(8+i*21)"><h3>{{ x[0] }}</h3><p>{{ x[1] }}</p><span>⭐ 4.9 · {{ 28+i*7 }}门课程</span></article></div></section>
  <section class="sec"><h2>学员评价</h2><div class="reviews">
    <blockquote v-for="(r,i) in [['课程讲得特别透彻，跟着做完项目直接用在了工作里，升职加薪了！','小陈 · 产品经理'],['老师答疑很及时，作业批改细致，零基础也完全跟得上。','阿May · 转行学员'],['孩子特别喜欢上课，每周主动催着开课，进步肉眼可见。','乐乐妈妈']]" :key="r[1]">
      <div class="stars">★★★★★</div><p>“{{ r[0] }}”</p><cite><img :src="AV(41+i*9)">{{ r[1] }}</cite></blockquote></div></section>
  <section class="cta"><h2>开启你的学习之旅</h2><p>注册即送3节免费试听课 + 学习资料包</p>
    <form @submit.prevent><input placeholder="手机号"><button>免费领取</button></form></section>
  <footer class="efoot"><strong>{{ t.brand }}</strong><p>{{ t.tagline }} · 客服 400-888-0000</p><p>© 2026 {{ t.brand }}</p></footer>
</div>
</template>
<style scoped>
.edu{background:#fffdf7;color:#2b2118}
.enav{display:flex;align-items:center;gap:30px;padding:18px 5vw;background:#fff;box-shadow:0 2px 14px #2b211812}
.enav strong{font-size:23px}.enav nav{display:flex;gap:26px}.enav a{cursor:pointer}
.search{margin-left:auto}.search input{border:1px solid #eee2cf;background:#fffaf0;border-radius:99px;padding:10px 18px;outline:0}
.ebtn{background:var(--acc);color:#fff;border:0;padding:13px 30px;border-radius:99px;cursor:pointer;font-size:15.5px}
.ebtn.sm{padding:10px 24px}.ghost{background:#fff;border:1.5px solid var(--acc);color:var(--acc);padding:12px 28px;border-radius:99px;cursor:pointer;font-size:15.5px}
.hero{display:grid;grid-template-columns:1.05fr 1fr;gap:48px;padding:60px 6vw;align-items:center;background:linear-gradient(120deg,#fff6e6,#fff)}
.tag{background:#fef3c7;color:#b45309;padding:5px 14px;border-radius:99px;font-size:13px;font-weight:600}
.hero h1{font-size:clamp(34px,4.8vw,58px);margin:18px 0 14px;line-height:1.2}
.hero p{color:#7a6a55;line-height:1.85;font-size:16.5px}
.hbtns{display:flex;gap:14px;margin:26px 0}
.hstats{display:flex;gap:40px;flex-wrap:wrap}.hstats div{display:flex;flex-direction:column}
.hstats strong{font-size:25px;color:var(--acc)}.hstats span{color:#a08b6d;font-size:13px}
.himg{width:100%;height:450px;object-fit:cover;border-radius:26px}
.sec{padding:62px 6vw}.sec.tint{background:#fff6e6}.sec h2{font-size:30px;margin:0 0 28px}
.sec-h{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px}.sec-h h2{margin:0}
.tabs{display:flex;gap:8px;flex-wrap:wrap}.tabs button{background:#fff;border:1px solid #eee2cf;padding:8px 20px;border-radius:99px;cursor:pointer}
.tabs button.on{background:var(--acc);color:#fff;border-color:var(--acc)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:24px;margin-top:32px}
.grid article{background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 10px 30px #2b211814}
.cimg{position:relative}.cimg img{width:100%;height:180px;object-fit:cover;display:block}
.play{position:absolute;inset:0;margin:auto;width:54px;height:54px;border-radius:50%;background:#00000088;color:#fff;display:grid;place-items:center;font-size:19px}
.lessons{position:absolute;right:12px;bottom:12px;background:#000a;color:#fff;padding:3px 11px;border-radius:99px;font-size:12.5px}
.cinfo{padding:20px}.ccat{color:var(--acc);font-weight:700;font-size:13px}
.cinfo h3{margin:8px 0 6px;font-size:18px;line-height:1.45}.cinfo p{color:#8a7a63;margin:0;font-size:14px}
.cmeta{display:flex;gap:16px;margin:14px 0;color:#a08b6d;font-size:13.5px}
.price{display:flex;align-items:baseline;gap:9px;border-top:1px solid #f5eddc;padding-top:15px}
.price strong{color:#e11d48;font-size:24px}.price s{color:#c4b49a}
.price button{margin-left:auto;background:var(--acc);color:#fff;border:0;padding:9px 20px;border-radius:99px;cursor:pointer}
.teachers{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:22px}
.teachers article{background:#fff;border-radius:18px;padding:30px;text-align:center}
.teachers img{width:100px;height:100px;border-radius:50%}.teachers h3{margin:15px 0 5px}
.teachers p{color:#8a7a63;margin:0 0 9px}.teachers span{color:#f59e0b;font-weight:600}
.reviews{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:22px}
.reviews blockquote{background:#fff;border:1px solid #f5eddc;border-radius:18px;padding:28px;margin:0}
.stars{color:#f59e0b;letter-spacing:3px}.reviews p{line-height:1.85;color:#5c4f3d}
.reviews cite{display:flex;gap:10px;align-items:center;font-style:normal}.reviews cite img{width:38px;height:38px;border-radius:50%}
.cta{text-align:center;padding:72px 6vw;background:linear-gradient(115deg,var(--acc),#7c2d12);color:#fff}
.cta h2{font-size:34px;margin:0 0 10px}.cta form{display:flex;gap:10px;justify-content:center;margin-top:26px;flex-wrap:wrap}
.cta input{padding:14px 22px;border-radius:99px;border:0;width:280px}
.cta button{background:#fff;color:#111;border:0;padding:14px 32px;border-radius:99px;font-weight:700;cursor:pointer}
.efoot{text-align:center;padding:44px 6vw;color:#a08b6d}.efoot strong{color:#2b2118;font-size:23px}
@media(max-width:860px){.hero{grid-template-columns:1fr}.enav nav,.search{display:none}}
</style>
