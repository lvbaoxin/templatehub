<script setup>
import { ref } from 'vue'
import { AV } from '../images.js'
defineProps({ t: Object })
const menu = ref('数据概览')
const menus = [['数据概览','▦'],['订单管理','🧾'],['用户管理','👥'],['商品管理','📦'],['数据报表','📊'],['消息中心','💬'],['系统设置','⚙️']]
const kpis = [['总营收','¥1,284,560','+12.5%',1],['今日订单','3,842','+8.2%',1],['活跃用户','48,291','+5.6%',1],['转化率','4.86%','-0.3%',0]]
const rows = [
 ['#ORD-98231','张小明','降噪无线耳机 Pro','¥499','已支付','ok','2026-12-26 14:32'],
 ['#ORD-98230','李晓雨','智能手表 Series 9','¥1,299','待发货','wait','2026-12-26 14:18'],
 ['#ORD-98229','王大锤','极简双肩包','¥199','已发货','ship','2026-12-26 13:57'],
 ['#ORD-98228','刘思远','机械键盘 87键','¥299','已完成','done','2026-12-26 13:41'],
 ['#ORD-98227','陈可欣','香薰蜡烛礼盒','¥129','退款中','refund','2026-12-26 13:22'],
 ['#ORD-98226','赵天宇','复古跑鞋','¥359','已支付','ok','2026-12-26 13:05'],
 ['#ORD-98225','周子墨','恒温智能水杯','¥159','已完成','done','2026-12-26 12:48']]
const todos = [['审核 12 条新商品上架申请','高'],['处理 3 笔退款工单','高'],['更新首页 Banner 活动图','中'],['导出本周营收报表','中'],['回复用户咨询 26 条','低']]
const bars = [42,58,47,72,65,88,79,95,84,102,96,118]
const pts = bars.map((v,i)=>`${i*52+10},${150-v}`).join(' ')
</script>
<template>
<div class="admin">
  <aside class="side">
    <div class="logo"><span class="dot"></span>{{ t.brand }}</div>
    <p class="side-sub">管理控制台</p>
    <button v-for="m in menus" :key="m[0]" :class="{on:menu===m[0]}" @click="menu=m[0]"><i>{{ m[1] }}</i>{{ m[0] }}
      <b v-if="m[0]==='消息中心'">6</b></button>
    <div class="side-foot"><img :src="AV(12)"><div><strong>管理员</strong><span>admin@{{ t.slug }}.com</span></div></div>
  </aside>
  <main class="main">
    <header class="top"><h1>{{ menu }}</h1>
      <div class="search">🔍 <input placeholder="搜索订单、用户、商品…"></div>
      <span class="bell">🔔<b>6</b></span><img class="ava" :src="AV(12)"></header>
    <section class="kpis">
      <article v-for="k in kpis" :key="k[0]"><span>{{ k[0] }}</span><strong>{{ k[1] }}</strong>
        <em :class="{down:!k[3]}">{{ k[3]?'▲':'▼' }} {{ k[2] }} <small>较昨日</small></em></article>
    </section>
    <section class="charts">
      <article class="panel wide"><div class="p-h"><h3>营收趋势</h3><div class="tabs"><button class="on">近12周</button><button>近30天</button><button>本年</button></div></div>
        <svg viewBox="0 0 600 170" class="line"><polyline :points="pts" fill="none" stroke="var(--acc)" stroke-width="3" stroke-linejoin="round"/>
          <polygon :points="pts+' 582,165 10,165'" fill="var(--acc)" opacity=".12"/>
          <circle v-for="(v,i) in bars" :key="i" :cx="i*52+10" :cy="150-v" r="4" fill="#fff" stroke="var(--acc)" stroke-width="2.5"/></svg>
        <div class="axis"><span v-for="i in 12" :key="i">W{{ i }}</span></div></article>
      <article class="panel"><div class="p-h"><h3>品类占比</h3></div>
        <div class="donut"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="46" fill="none" stroke="#eef0f6" stroke-width="16"/>
          <circle cx="60" cy="60" r="46" fill="none" stroke="var(--acc)" stroke-width="16" stroke-dasharray="115 289" transform="rotate(-90 60 60)"/>
          <circle cx="60" cy="60" r="46" fill="none" stroke="#f59e0b" stroke-width="16" stroke-dasharray="72 289" stroke-dashoffset="-115" transform="rotate(-90 60 60)"/>
          <circle cx="60" cy="60" r="46" fill="none" stroke="#10b981" stroke-width="16" stroke-dasharray="58 289" stroke-dashoffset="-187" transform="rotate(-90 60 60)"/></svg>
          <strong>128万</strong><span>总营收</span></div>
        <ul class="legend"><li><i style="background:var(--acc)"></i>数码家电 40%</li><li><i style="background:#f59e0b"></i>服饰鞋包 25%</li>
          <li><i style="background:#10b981"></i>家居生活 20%</li><li><i style="background:#e5e7eb"></i>其他 15%</li></ul></article>
    </section>
    <section class="bottom">
      <article class="panel table-p"><div class="p-h"><h3>最新订单</h3><button class="ghost">导出报表</button></div>
        <table><thead><tr><th>订单号</th><th>客户</th><th>商品</th><th>金额</th><th>状态</th><th>时间</th></tr></thead>
        <tbody><tr v-for="r in rows" :key="r[0]"><td class="mono">{{ r[0] }}</td><td>{{ r[1] }}</td><td>{{ r[2] }}</td>
          <td><b>{{ r[3] }}</b></td><td><span class="st" :class="r[5]">{{ r[4] }}</span></td><td class="dim">{{ r[6] }}</td></tr></tbody></table>
        <div class="pager"><span>共 3,842 条</span><button>‹</button><button class="on">1</button><button>2</button><button>3</button><button>›</button></div></article>
      <article class="panel"><div class="p-h"><h3>待办事项</h3><span class="badge-n">{{ todos.length }}</span></div>
        <label v-for="x in todos" :key="x[0]" class="todo"><input type="checkbox"><span>{{ x[0] }}</span>
          <em :class="x[1]">{{ x[1] }}优先级</em></label>
        <div class="p-h" style="margin-top:22px"><h3>最新消息</h3></div>
        <div v-for="(m,i) in [['用户反馈：耳机音质很棒','10分钟前'],['系统：今晚2点例行维护','1小时前'],['商家入驻申请待审核','3小时前']]" :key="m[0]" class="msg">
          <img :src="AV(20+i*7)"><div><p>{{ m[0] }}</p><span>{{ m[1] }}</span></div></div></article>
    </section>
  </main>
</div>
</template>
<style scoped>
.admin{display:flex;background:#f4f6fb;color:#1e2433;min-height:100vh;font-size:14px}
.side{width:228px;flex:none;background:#12172a;color:#aeb6cc;padding:22px 14px;display:flex;flex-direction:column;gap:4px}
.logo{color:#fff;font-size:21px;font-weight:800;display:flex;gap:10px;align-items:center;padding:4px 10px}
.dot{width:26px;height:26px;border-radius:8px;background:var(--acc);display:inline-block}
.side-sub{padding:2px 10px 14px;margin:0;font-size:12px;letter-spacing:2px}
.side button{display:flex;gap:11px;align-items:center;background:none;border:0;color:inherit;text-align:left;padding:11px 12px;border-radius:10px;cursor:pointer;font-size:14.5px}
.side button i{font-style:normal}.side button:hover{background:#ffffff14;color:#fff}
.side button.on{background:var(--acc);color:#fff}.side button b{margin-left:auto;background:#ef4444;color:#fff;border-radius:99px;padding:0 8px;font-size:12px}
.side-foot{margin-top:auto;display:flex;gap:10px;align-items:center;padding:14px 10px;border-top:1px solid #ffffff1a}
.side-foot img{width:38px;height:38px;border-radius:50%}.side-foot div{display:flex;flex-direction:column}.side-foot strong{color:#fff}.side-foot span{font-size:12px}
.main{flex:1;padding:22px 26px;min-width:0}
.top{display:flex;align-items:center;gap:18px}.top h1{font-size:23px;margin:0}
.search{margin-left:auto;background:#fff;border:1px solid #e6e9f2;border-radius:99px;padding:8px 16px;display:flex;gap:8px}
.search input{border:0;outline:0;width:200px}.bell{position:relative;font-size:19px}.bell b{position:absolute;top:-6px;right:-9px;background:#ef4444;color:#fff;font-size:11px;border-radius:99px;padding:0 6px}
.ava{width:38px;height:38px;border-radius:50%}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:16px;margin:22px 0}
.kpis article{background:#fff;border-radius:16px;padding:20px;box-shadow:0 2px 10px #1e24330a;display:flex;flex-direction:column;gap:6px}
.kpis span{color:#8a92a6}.kpis strong{font-size:28px}.kpis em{color:#10b981;font-style:normal;font-weight:700}.kpis em.down{color:#ef4444}.kpis small{color:#a6adbf;font-weight:400}
.charts{display:grid;grid-template-columns:2fr 1fr;gap:16px}.bottom{display:grid;grid-template-columns:2fr 1fr;gap:16px;margin-top:16px}
.panel{background:#fff;border-radius:16px;padding:20px;box-shadow:0 2px 10px #1e24330a;min-width:0}
.p-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}.p-h h3{margin:0;font-size:16px}
.tabs button,.ghost{border:1px solid #e6e9f2;background:#fff;border-radius:8px;padding:6px 13px;cursor:pointer;margin-left:6px}
.tabs button.on{background:var(--acc);color:#fff;border-color:var(--acc)}
.line{width:100%;height:190px}.axis{display:flex;justify-content:space-between;color:#a6adbf;font-size:12px}
.donut{position:relative;width:170px;margin:6px auto}.donut svg{width:170px;height:170px}
.donut strong{position:absolute;inset:62px 0 auto;text-align:center;font-size:22px}.donut span{position:absolute;inset:92px 0 auto;text-align:center;color:#8a92a6;font-size:12px}
.legend{list-style:none;padding:0;margin:10px 0 0;display:grid;grid-template-columns:1fr 1fr;gap:8px;color:#5b6376}
.legend i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:7px}
table{width:100%;border-collapse:collapse}th{text-align:left;color:#8a92a6;font-weight:500;padding:10px 8px;border-bottom:1px solid #eef0f6}
td{padding:12px 8px;border-bottom:1px solid #f4f6fb}.mono{font-family:ui-monospace,monospace;color:var(--acc)}.dim{color:#a6adbf}
.st{padding:3px 11px;border-radius:99px;font-size:12.5px;font-weight:600}
.st.ok{background:#e0e7ff;color:#4338ca}.st.wait{background:#fef3c7;color:#b45309}.st.ship{background:#dbeafe;color:#1d4ed8}
.st.done{background:#d1fae5;color:#047857}.st.refund{background:#fee2e2;color:#b91c1c}
.pager{display:flex;gap:6px;align-items:center;margin-top:16px;color:#8a92a6}.pager button{border:1px solid #e6e9f2;background:#fff;border-radius:8px;padding:5px 12px;cursor:pointer}
.pager button.on{background:var(--acc);color:#fff}.pager span{margin-right:auto}
.badge-n{background:var(--acc);color:#fff;border-radius:99px;padding:1px 10px}
.todo{display:flex;gap:10px;align-items:center;padding:11px 0;border-bottom:1px solid #f4f6fb;cursor:pointer}.todo span{flex:1}
.todo em{font-style:normal;font-size:12px;padding:2px 9px;border-radius:99px;background:#eef0f6;color:#5b6376}
.todo em.高{background:#fee2e2;color:#b91c1c}.todo em.中{background:#fef3c7;color:#b45309}
.msg{display:flex;gap:11px;padding:9px 0}.msg img{width:36px;height:36px;border-radius:50%}.msg p{margin:0}.msg span{color:#a6adbf;font-size:12.5px}
@media(max-width:900px){.side{display:none}.charts,.bottom{grid-template-columns:1fr}.search{display:none}}
</style>
