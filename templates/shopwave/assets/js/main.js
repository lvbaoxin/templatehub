
const burger=document.querySelector('.burger'),links=document.querySelector('.links');
if(burger&&links){burger.addEventListener('click',()=>links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));}
document.querySelectorAll('.demo-form').forEach(f=>{f.addEventListener('submit',e=>{e.preventDefault();
const m=f.querySelector('.form-msg');if(m){m.style.display='block';m.textContent='已收到，我们会在一个工作日内与你联系。';}f.reset();});});
const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();


let cartN=0,cartSum=0;
document.querySelectorAll('.add-cart').forEach(btn=>btn.addEventListener('click',()=>{
 const price=parseInt(btn.closest('.prod').querySelector('.price').textContent.replace(/[^0-9]/g,'').slice(0,4))||0;
 cartN++;cartSum+=price;
 document.getElementById('cartCount').textContent=cartN;
 document.getElementById('cartTotal').textContent='¥'+cartSum;
 btn.textContent='已加入 ✓';setTimeout(()=>btn.textContent='加入购物车',1200);}));
document.querySelectorAll('#filters button').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('#filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 const f=b.dataset.f;
 document.querySelectorAll('.prod').forEach(p=>{p.style.display=(f==='全部'||p.dataset.cat===f)?'':'none';});}));
function tick(){const now=new Date();const end=new Date(now);end.setHours(20,0,0,0);
 if(end<now)end.setDate(end.getDate()+1);
 let s=Math.floor((end-now)/1000);const h=String(Math.floor(s/3600)).padStart(2,'0'),
 m=String(Math.floor(s%3600/60)).padStart(2,'0'),sec=String(s%60).padStart(2,'0');
 const el=document.getElementById('countdown');if(el)el.textContent=h+':'+m+':'+sec;}
tick();setInterval(tick,1000);
