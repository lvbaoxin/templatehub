<script setup>
import { imgAt, AV, onImgErr } from '../images.js'
const props = defineProps({ t: Object })
const pet = /pet/.test(props.t.slug)
const cards = pet ? [['狗狗洗护','深层清洁 · 造型修剪',128],['猫咪专属洗护','低应激 · 一对一服务',158],['宠物寄养','独立房间 · 24h监控',88],['健康体检','血常规 · 疫苗抗体检测',299],['训犬课程','行为纠正 · 社交训练',1999],['宠物摄影','主题写真 · 精修15张',599]]
: [['力量训练','器械区+自由重量 · 教练指导',299],['瑜伽课程','哈他/流瑜伽/阴瑜伽',199],['有氧燃脂','跑步机/椭圆机/划船机',159],['私教一对一','定制计划 · 饮食指导',399],['游泳健身','恒温泳池 · 25米泳道',249],['团操课程','尊巴/搏击/单车',179]]
</script>
<template>
<div class="health">
  <header class="hnav"><strong>{{ t.brand }}</strong>
    <nav><a>{{ pet?'洗护美容':'课程' }}</a><a>{{ pet?'寄养':'教练' }}</a><a>{{ pet?'医疗':'会员' }}</a><a>门店</a><a>关于</a></nav>
    <span class="phone">📞 400-888-0000</span><button class="hbtn sm">{{ pet?'预约服务':'免费体验' }}</button></header>
  <section class="hero"><img :src="imgAt(t,0,1900)" @error="onImgErr">
    <div class="htext"><span>{{ t.tags.join(' · ') }}</span><h1>{{ t.tagline }}</h1><p>{{ t.description }}</p>
      <div><button class="hbtn">{{ pet?'立即预约':'领取免费体验课' }}</button>
      <button class="hbtn ghost">查看{{ pet?'服务价格':'会员方案' }}</button></div>
      <div class="hstats"><div><strong>{{ pet?'3万+':'2万+' }}</strong><span>{{ pet?'服务毛孩':'活跃会员' }}</span></div>
        <div><strong>4.9分</strong><span>用户评分</span></div><div><strong>{{ pet?'12家':'8家' }}</strong><span>连锁门店</span></div></div></div></section>
  <section class="sec"><h2>{{ pet?'热门服务':'热门课程' }}</h2>
    <div class="grid"><article v-for="(c,i) in cards" :key="c[0]">
      <img :src="imgAt(t,i+1,800)" loading="lazy" @error="onImgErr">
      <div class="cinfo"><h3>{{ c[0] }}</h3><p>{{ c[1] }}</p>
        <div class="price"><strong>¥{{ c[2] }}</strong><span>{{ pet?'/次起':'/月起' }}</span>
        <button>{{ pet?'预约':'报名' }}</button></div></div></article></div></section>
  <section class="sec tint"><h2>{{ pet?'明星美容师':'明星教练' }}</h2><div class="people">
    <article v-for="(p,i) in (pet?[['小雨','首席美容师 · 8年经验'],['阿杰','训犬师 · CKU认证'],['Mia','宠物营养师'],['大壮','寄养管家 · 24h陪护']]
      :[['王教练','力量训练专家 · 10年经验'],['李老师','瑜伽导师 · RYT500认证'],['张教练','减脂塑形专家'],['刘老师','游泳教练 · 前省队运动员']])" :key="p[0]">
      <img :src="AV(21+i*16)"><h3>{{ p[0] }}</h3><p>{{ p[1] }}</p><span>⭐ 4.9 · 服务{{ 800+i*340 }}+</span></article></div></section>
  <section class="plans"><h2>{{ pet?'会员卡方案':'会员方案' }}</h2><div class="pgrid">
    <article v-for="(p,i) in (pet?[['体验卡','¥199','洗护2次+体检1次'],['年卡','¥1,999','洗护8折、寄养9折、免费体检'],['至尊卡','¥3,999','洗护6折、专属管家、生日礼包']]
      :[['月卡','¥299','全场器械、团操课程'],['季卡','¥699','月卡权益+2节私教'],['年卡','¥1,999','季卡权益+泳池+冻卡特权']])" :key="p[0]" :class="{hot:i===1}">
      <span v-if="i===1" class="rec">最受欢迎</span><h3>{{ p[0] }}</h3><strong>{{ p[1] }}</strong><p>{{ p[2] }}</p>
      <button class="hbtn">立即开通</button></article></div></section>
  <footer class="hfoot"><strong>{{ t.brand }}</strong><p>{{ t.tagline }} · 400-888-0000</p><p>© 2026 {{ t.brand }}</p></footer>
</div>
</template>
<style scoped>
.health{background:#fbfffb;color:#1e2b20}
.hnav{position:absolute;top:0;left:0;right:0;z-index:3;display:flex;align-items:center;gap:32px;padding:22px 5vw;color:#fff}
.hnav strong{font-size:24px}.hnav nav{display:flex;gap:28px;margin-left:auto}.hnav a{cursor:pointer}
.hbtn{background:var(--acc);color:#fff;border:0;padding:13px 30px;border-radius:99px;cursor:pointer;font-size:15.5px;font-weight:600}
.hbtn.sm{padding:10px 24px}.hbtn.ghost{background:transparent;border:1.5px solid #fff;margin-left:14px}
.hero{position:relative;min-height:90vh;display:flex;align-items:center}
.hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.62)}
.htext{position:relative;padding:120px 7vw;color:#fff;max-width:800px}
.htext span{letter-spacing:3px;color:#d9f99d}.htext h1{font-size:clamp(36px,5.8vw,68px);margin:16px 0;line-height:1.15}
.htext p{font-size:17px;line-height:1.85;color:#ffffffdf}
.hstats{display:flex;gap:44px;margin-top:38px}.hstats div{display:flex;flex-direction:column}
.hstats strong{font-size:30px}.hstats span{color:#ffffffc9;font-size:13px}
.sec{padding:68px 6vw}.sec.tint{background:#f0f9f0}.sec h2,.plans h2{font-size:31px;margin:0 0 34px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:24px}
.grid article{background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 10px 30px #1e2b2014}
.grid img{width:100%;height:205px;object-fit:cover;display:block}
.cinfo{padding:21px}.cinfo h3{margin:0 0 6px;font-size:19px}.cinfo p{color:#7b8b7d;margin:0}
.price{display:flex;align-items:baseline;gap:7px;margin-top:16px;border-top:1px solid #eef4ee;padding-top:15px}
.price strong{color:var(--acc);font-size:25px}.price span{color:#9db09e}
.price button{margin-left:auto;background:var(--acc);color:#fff;border:0;padding:9px 22px;border-radius:99px;cursor:pointer}
.people{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:22px}
.people article{background:#fff;border-radius:18px;padding:30px;text-align:center}
.people img{width:100px;height:100px;border-radius:50%}.people h3{margin:15px 0 5px}
.people p{color:#7b8b7d;margin:0 0 9px}.people span{color:#f59e0b;font-weight:600}
.plans{padding:68px 6vw}.pgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:24px;max-width:1020px;margin:auto}
.plans article{border:1.5px solid #dcecdc;border-radius:20px;padding:38px;text-align:center;position:relative;background:#fff}
.plans article.hot{border-color:var(--acc);box-shadow:0 22px 48px #22c55e2b;transform:scale(1.03)}
.rec{position:absolute;top:-14px;left:50%;transform:translateX(-50%);background:var(--acc);color:#fff;padding:4px 18px;border-radius:99px;font-size:13px}
.plans strong{display:block;font-size:40px;color:var(--acc);margin:15px}.plans p{color:#7b8b7d;line-height:1.85}
.hfoot{background:#12241a;color:#a9c4a9;text-align:center;padding:46px 6vw}.hfoot strong{color:#fff;font-size:23px}
@media(max-width:860px){.hnav nav,.phone{display:none}}
</style>
