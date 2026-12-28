// 晴野创意 QINGYE — shared interactions
(function(){
  "use strict";
  const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];

  // mobile nav + active link
  const burger=$(".burger"), links=$(".nav-links");
  if(burger&&links) burger.addEventListener("click",()=>links.classList.toggle("open"));
  const page=location.pathname.split("/").pop()||"index.html";
  $$(".nav-links a").forEach(a=>{ if(a.getAttribute("href")===page) a.classList.add("on"); });

  // toast
  let toastEl;
  window.qyToast=function(msg){
    if(!toastEl){toastEl=document.createElement("div");toastEl.className="toast";document.body.appendChild(toastEl);}
    toastEl.textContent=msg;toastEl.classList.add("show");
    clearTimeout(toastEl._t);toastEl._t=setTimeout(()=>toastEl.classList.remove("show"),2800);
  };

  // reveal on scroll + animated bars
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;
    e.target.classList.add("in");
    $$(".bar-fill",e.target).forEach(b=>b.style.width=b.dataset.w+"%");
    io.unobserve(e.target);
  }),{threshold:.12});
  $$(".reveal").forEach(el=>io.observe(el));

  // counters
  const cio=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;cio.unobserve(e.target);
    const end=parseFloat(e.target.dataset.count),dec=(e.target.dataset.count.split(".")[1]||"").length,suf=e.target.dataset.suffix||"";
    let t0=null;
    const tick=t=>{if(!t0)t0=t;const p=Math.min((t-t0)/1200,1);
      e.target.textContent=(end*(1-Math.pow(1-p,3))).toFixed(dec)+suf;
      if(p<1)requestAnimationFrame(tick);};
    requestAnimationFrame(tick);
  }),{threshold:.4});
  $$("[data-count]").forEach(el=>cio.observe(el));

  // FAQ accordion
  $$(".faq button").forEach(btn=>btn.addEventListener("click",()=>{
    const box=btn.parentElement,was=box.classList.contains("open");
    $$(".faq").forEach(f=>{f.classList.remove("open");$(".faq-mark",f).textContent="+";});
    if(!was){box.classList.add("open");$(".faq-mark",box).textContent="−";}
  }));

  // pricing toggle: 月度陪跑 / 单项目
  $$("[data-price-toggle]").forEach(group=>{
    const scope=group.closest("[data-price-scope]")||document;
    $$("button",group).forEach(btn=>btn.addEventListener("click",()=>{
      $$("button",group).forEach(b=>b.classList.remove("sel"));btn.classList.add("sel");
      const mode=btn.dataset.mode;
      $$("[data-price]",scope).forEach(el=>{
        el.innerHTML=el.dataset[mode==="monthly"?"monthly":"project"];
      });
      $$("[data-price-note]",scope).forEach(el=>el.textContent=el.dataset[mode==="monthly"?"monthly":"project"]);
    }));
  });

  // funnel slider: baseline 250万曝光 → 100万点击? scaled model
  // model: 曝光 X万, 点击率40%, 意向率40%, 成交率75%  => 250→100→40→30
  $$("[data-funnel]").forEach(box=>{
    const slider=$("input[type=range]",box), out=$("output",box);
    const rows=$$(".f-row",box);
    const rates=[1,.40,.16,.12]; // of exposure
    const fmt=v=>v>=100?Math.round(v)+" 万":(Math.round(v*10)/10)+" 万";
    function render(){
      const base=+slider.value;
      if(out)out.textContent=base+" 万次曝光 / 月";
      rows.forEach((row,i)=>{
        const v=base*rates[i];
        $(".f-num",row).firstChild.textContent=fmt(v);
        $(".f-bar",row).style.width=Math.max(rates[i]*100,7)+"%";
        const conv=$(".f-conv",row);
        if(conv&&i>0)conv.textContent="转化 "+Math.round(rates[i]/rates[i-1]*100)+"%";
      });
      const cost=$("[data-funnel-cost]",box);
      if(cost){const orders=base*.12*10000;cost.textContent="约 ¥"+(base*320/orders).toFixed(1);}
    }
    slider.addEventListener("input",render);render();
  });

  // case filter
  const filterBar=$("[data-case-filter]");
  if(filterBar){
    $$(".chip",filterBar).forEach(chip=>chip.addEventListener("click",()=>{
      $$(".chip",filterBar).forEach(c=>c.classList.remove("sel"));chip.classList.add("sel");
      const f=chip.dataset.filter;
      $$(".case-card[data-cat]").forEach(card=>{
        card.classList.toggle("hidden",f!=="all"&&card.dataset.cat!==f);
      });
    }));
  }

  // review: crop ratio + safe area + headline checker + checklist
  const frame=$(".crop-frame");
  if(frame){
    $$("[data-crop]").forEach(btn=>btn.addEventListener("click",()=>{
      $$("[data-crop]").forEach(b=>b.classList.remove("sel"));btn.classList.add("sel");
      frame.className="crop-frame "+btn.dataset.crop+(frame.classList.contains("show-safe")?" show-safe":"");
      const note=$("#crop-note");if(note)note.textContent=btn.dataset.note;
    }));
    const safeBtn=$("#safe-toggle");
    if(safeBtn)safeBtn.addEventListener("click",()=>{
      frame.classList.toggle("show-safe");
      safeBtn.classList.toggle("sel",frame.classList.contains("show-safe"));
      safeBtn.textContent=frame.classList.contains("show-safe")?"隐藏安全区":"显示安全区";
    });
    const head=$("#headline-input"),cap=$(".crop-caption"),score=$("#headline-score");
    if(head&&cap){
      head.addEventListener("input",()=>{
        const v=head.value.trim();cap.textContent=v||"把主标题写在这里，先看它在画面里站不站得住";
        const n=v.length;let msg,tip;
        if(n===0){msg="—";tip="输入标题后实时评分";}
        else if(n<=14){msg=n+" 字 · 干净利落";tip="适合信息流快速扫读，记得把利益点放前面。";}
        else if(n<=22){msg=n+" 字 · 可以接受";tip="检查前 8 个字有没有说清卖什么、给谁。";}
        else{msg=n+" 字 · 有点挤了";tip="建议砍掉形容词，只留人群 + 利益点 + 动作。";}
        if(score)score.innerHTML="<b>"+msg+"</b><br><small>"+tip+"</small>";
      });
    }
  }
  const checks=$$(".check-item input[type=checkbox]");
  if(checks.length){
    const bar=$("#check-progress"),txt=$("#check-text");
    const upd=()=>{
      const done=checks.filter(c=>c.checked).length,pct=Math.round(done/checks.length*100);
      if(bar)bar.style.width=pct+"%";
      if(txt)txt.textContent="已完成 "+done+" / "+checks.length+" 项"+(pct===100?" —— 可以送审了 🎉":pct>=60?" —— 快好了，再过一遍细节":"");
    };
    checks.forEach(c=>c.addEventListener("change",upd));upd();
  }

  // brief selector
  const brief=$("#brief-form");
  if(brief){
    $$(".chip[data-group]",brief).forEach(chip=>chip.addEventListener("click",()=>{
      const single=chip.dataset.single;
      if(single)$$('.chip[data-group="'+chip.dataset.group+'"]',brief).forEach(c=>c.classList.remove("sel"));
      chip.classList.toggle("sel",single?true:!chip.classList.contains("sel"));
      renderBrief();
    }));
    $$("input,textarea,select",brief).forEach(el=>el.addEventListener("input",renderBrief));
    function picked(group){
      const v=$$('.chip.sel[data-group="'+group+'"]',brief).map(c=>c.textContent.trim());
      return v.length?v.join("、"):"（待选）";
    }
    function renderBrief(){
      const brand=($("#bf-brand").value||"").trim()||"（品牌名待填）";
      const product=($("#bf-product").value||"").trim()||"（产品/服务待填）";
      const note=($("#bf-note").value||"").trim();
      $("#brief-summary").textContent=
        "【晴野创意 · 项目简报】\n品牌："+brand+"\n主推："+product+
        "\n核心目标："+picked("goal")+"\n投放渠道："+picked("channel")+
        "\n预算范围："+picked("budget")+"\n期望启动："+picked("time")+
        (note?"\n补充说明："+note:"")+
        "\n\n希望晴野在 2 个工作日内回复：打法建议 + 报价范围 + 排期。";
    }
    renderBrief();
    const copyBtn=$("#brief-copy");
    if(copyBtn)copyBtn.addEventListener("click",async()=>{
      try{await navigator.clipboard.writeText($("#brief-summary").textContent);qyToast("简报已复制，去微信粘贴给我们吧");}
      catch(e){qyToast("复制失败，请手动选中右侧文字复制");}
    });
    brief.addEventListener("submit",e=>{
      e.preventDefault();
      if(!$("#bf-brand").value.trim()){qyToast("先填一下品牌名，我们好称呼你");$("#bf-brand").focus();return;}
      qyToast("简报收到啦！我们会在 2 个工作日内回复（演示站，未真实发送）");
    });
  }

  // generic demo forms
  $$("form[data-demo]").forEach(f=>f.addEventListener("submit",e=>{
    e.preventDefault();qyToast("收到啦，我们会尽快联系你（演示站，未真实发送）");f.reset();
  }));
})();
