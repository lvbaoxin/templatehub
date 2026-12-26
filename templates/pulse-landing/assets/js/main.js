
const burger=document.querySelector('.burger'),links=document.querySelector('.links');
if(burger&&links){burger.addEventListener('click',()=>links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));}
document.querySelectorAll('.demo-form').forEach(f=>{f.addEventListener('submit',e=>{e.preventDefault();
const m=f.querySelector('.form-msg');if(m){m.style.display='block';m.textContent='已收到，我们会在一个工作日内与你联系。';}f.reset();});});
const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();


const bm=document.getElementById('billM'),by=document.getElementById('billY');
function setBill(yearly){document.querySelectorAll('.amt').forEach(a=>a.textContent=yearly?a.dataset.y:a.dataset.m);
 bm.classList.toggle('on',!yearly);by.classList.toggle('on',yearly);}
if(bm&&by){bm.addEventListener('click',()=>setBill(false));by.addEventListener('click',()=>setBill(true));}
