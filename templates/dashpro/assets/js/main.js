
const burger=document.querySelector('.burger'),links=document.querySelector('.links');
if(burger&&links){burger.addEventListener('click',()=>links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));}
document.querySelectorAll('.demo-form').forEach(f=>{f.addEventListener('submit',e=>{e.preventDefault();
const m=f.querySelector('.form-msg');if(m){m.style.display='block';m.textContent='已收到，我们会在一个工作日内与你联系。';}f.reset();});});
const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();

const side=document.getElementById('side'),tg=document.getElementById('sideToggle');
if(tg)tg.addEventListener('click',()=>side.classList.toggle('open'));
side.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
 side.querySelectorAll('a').forEach(x=>x.classList.remove('active'));a.classList.add('active');side.classList.remove('open');}));
document.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.seg button').forEach(x=>x.classList.remove('on'));b.classList.add('on');}));
const ex=document.getElementById('exportBtn');
if(ex)ex.addEventListener('click',()=>{ex.textContent='报表生成中…';setTimeout(()=>ex.textContent='导出报表',1400);});
