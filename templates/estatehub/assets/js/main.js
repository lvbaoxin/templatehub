
const burger=document.querySelector('.burger'),links=document.querySelector('.links');
if(burger&&links){burger.addEventListener('click',()=>links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));}
document.querySelectorAll('.demo-form').forEach(f=>{f.addEventListener('submit',e=>{e.preventDefault();
const m=f.querySelector('.form-msg');if(m){m.style.display='block';m.textContent='已收到，我们会在一个工作日内与你联系。';}f.reset();});});
const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();


document.querySelectorAll('#filters button').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('#filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 const f=b.dataset.f;
 document.querySelectorAll('.home').forEach(p=>{p.style.display=(f==='全部'||p.dataset.kind===f)?'':'none';});}));
