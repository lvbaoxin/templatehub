
const fan=document.getElementById('fan');
if(fan){let cards=[...fan.children];const name=document.getElementById('fanName'),sub=document.getElementById('fanSub'),link=document.getElementById('fanLink');
function render(){cards.forEach((c,i)=>{c.className='fan-card pos'+(i-2)});const c=cards[2];name.textContent=c.dataset.name;sub.textContent=c.dataset.sub;link.href=c.getAttribute('href')}
document.getElementById('fanNext').onclick=()=>{cards.push(cards.shift());cards.forEach(c=>fan.appendChild(c));render()};
document.getElementById('fanPrev').onclick=()=>{cards.unshift(cards.pop());cards.forEach(c=>fan.appendChild(c));render()};
document.addEventListener('keydown',e=>{if(e.key==='ArrowRight')document.getElementById('fanNext').click();if(e.key==='ArrowLeft')document.getElementById('fanPrev').click()});render()}
const tb=document.getElementById('themeBtn');if(tb){const modes=['自动','浅色','深色'];let m=0;tb.onclick=()=>{m=(m+1)%3;tb.textContent='◐ '+modes[m];document.body.classList.toggle('dark',m===2||(m===0&&matchMedia('(prefers-color-scheme: dark)').matches))}}
const burger=document.getElementById('burger');if(burger)burger.onclick=()=>document.querySelector('nav').classList.toggle('open');
function bindScope(id,out){const box=document.getElementById(id);if(!box)return;const o=document.getElementById(out);function upd(){o.textContent=[...box.querySelectorAll('input:checked')].map(i=>i.value).join('、')||'尚未选择'}box.addEventListener('change',upd);upd()}
bindScope('scope','scopeOut');bindScope('planner','plannerOut');
const gs=document.getElementById('groupSize');if(gs)gs.oninput=()=>{const n=+gs.value;document.getElementById('groupOut').textContent=n<=3?'两个时间都适合你们。':n<=8?'19:00 名额不够，选 20:00。':'两个时间都装不下，拆成两组吧。'};
const orders=document.getElementById('orders');if(orders){const dots=document.getElementById('dots');for(let i=0;i<250;i++){const d=document.createElement('i');dots.appendChild(d)}function upd(){const n=+orders.value;document.getElementById('ordersOut').textContent=n+' / 250 · '+Math.round(n/250*100)+'%';[...dots.children].forEach((d,i)=>d.classList.toggle('on',i<n))}orders.oninput=upd;upd()}
const brief=document.getElementById('briefGoal');if(brief){const data={pip:'<b>泡泡岛汽水</b><br>人群：想尝新口味的柑橘爱好者<br>目标：发布一款新品<br>数什么：6 罐装的首单',bloom:'<b>夜绽花园</b><br>人群：想约朋友出门的人<br>目标：卖票<br>数什么：完成的购票',fold:'<b>折光灯具</b><br>人群：正在装修客厅的人<br>目标：预约到店<br>数什么：确认的展厅到访'};const upd=()=>document.getElementById('briefOut').innerHTML=data[brief.value];brief.onchange=upd;upd()}
const crop=document.getElementById('cropHead');if(crop)crop.onchange=()=>document.getElementById('cropOut').textContent=crop.value;
const dest=document.getElementById('destCheck');if(dest)dest.onclick=()=>{const v=document.getElementById('destTime').value;document.getElementById('destOut').textContent=v?('已选 '+v+'，票面时间一致。'):'请先选择一个时间。'};
document.querySelectorAll('[data-demo-form]').forEach(f=>f.onsubmit=e=>{e.preventDefault();f.querySelector('.form-out').textContent='演示提交成功：资料只留在此页，不会发送。'});
