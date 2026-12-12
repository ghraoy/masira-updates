/* بوابة الدخول إلى صفحة المعصوم: تُظهر من أول لحظة الأقسام الثلاثة: مسير الأحداث، خارطة الأشخاص، السيرة.
   تعمل للشخصيات التي لها خارطة (ATLAS_FIGS)، وتقرأ بياناتها الحقيقية من atlas/data.js. */
(function(){
 const ATLAS_FIGS={zahra:{dir:"atlas/",around:"من حولها",fq:""},husayn:{dir:"atlas/",around:"من حوله",fq:"&fig=husayn",game:"/site/game-live/index.html"}};
 const q=new URLSearchParams(location.search.slice(1)||location.hash.slice(1));
 const id=q.get("w")||"prophet",cfg=ATLAS_FIGS[id];
 if(!cfg)return;
 const deep=[...q.keys()].some(k=>k!=="w"&&k!=="nogate");
 /* الدخول إلى المعصوم يفتح الخارطة أولاً؛ السيرة قسم يُدخل إليه من تبويبها */
 if(!deep&&!q.get("nogate")){location.replace(id==="husayn"?"husayn.html":cfg.dir+"index.html?from=site"+cfg.fq);return}
 const AR=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
 const PAL=["#e9c77b","#e59bb5","#7fd0c0","#9db7f0","#f0a37a","#c9a7e8"];
 const css=`
.gate{position:fixed;inset:0;z-index:900;background:#0e2026;color:#f3ead7;overflow:auto;font-family:"IBM Plex Sans Arabic",system-ui,sans-serif;animation:gIn .5s ease}
.gate.out{animation:gOut .45s ease forwards;pointer-events:none}
@keyframes gIn{from{opacity:0}}@keyframes gOut{to{opacity:0;transform:scale(1.04)}}
.gate-bg{position:absolute;inset:0;background:center/cover no-repeat;opacity:.5;filter:saturate(.85)}
.gate-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(#0e2026d0,#0e202688 30%,#0e2026f2 78%)}
.gate-in{position:relative;max-width:520px;margin:0 auto;padding:26px 16px 30px;min-height:100%;display:flex;flex-direction:column}
.gate-k{text-align:center;font:600 .78rem Alexandria,sans-serif;letter-spacing:.08em;color:#e9c77b;opacity:.9}
.gate-halo{margin:14px auto 6px;width:148px;height:148px;border-radius:50%;display:grid;place-items:center;text-align:center;background:radial-gradient(circle,#fff8e2 0,#f6dc9a 34%,#e9c77b55 58%,transparent 72%);animation:gPulse 4s ease-in-out infinite}
@keyframes gPulse{50%{transform:scale(1.05);filter:brightness(1.1)}}
.gate-halo b{font:700 1.5rem Amiri,serif;color:#3a2a08;line-height:1.25;display:block}.gate-halo i{font:400 .8rem Amiri,serif;color:#5a4412;font-style:normal}
.gate-q{text-align:center;font:800 1.02rem Alexandria,sans-serif;margin:8px 0 2px}
.gate-s{text-align:center;font-size:.86rem;opacity:.75;margin:0 0 14px}
.gdoor{position:relative;display:block;width:100%;text-align:right;color:inherit;font:inherit;text-decoration:none;cursor:pointer;margin:0 0 12px;padding:14px 14px 12px;border-radius:22px;border:1px solid #e9c77b55;background:linear-gradient(160deg,#17333bee,#10252bee);box-shadow:0 10px 26px #0007;overflow:hidden;opacity:0;transform:translateY(18px);animation:gUp .6s cubic-bezier(.2,.8,.2,1) forwards}
.gdoor:nth-of-type(1){animation-delay:.15s}.gdoor:nth-of-type(2){animation-delay:.3s}.gdoor:nth-of-type(3){animation-delay:.45s}
@keyframes gUp{to{opacity:1;transform:none}}
.gdoor:active{transform:scale(.985)}
.gdoor h3{margin:0;font:800 1.08rem Alexandria,sans-serif;color:#f6dc9a;display:flex;align-items:center;gap:8px}
.gdoor h3 span{font:800 .7rem Alexandria,sans-serif;background:#e9c77b;color:#12282f;border-radius:99px;padding:2px 9px}
.gdoor p{margin:4px 0 10px;font-size:.88rem;line-height:1.7;opacity:.85}
.gdoor .go{position:absolute;left:14px;top:14px;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#e9c77b;color:#12282f;font:800 1rem Alexandria,sans-serif}
.groad{position:relative;height:96px;margin:0 -14px;overflow:hidden;-webkit-mask:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
.groad-t{position:absolute;top:0;right:0;display:flex;gap:26px;align-items:flex-end;height:96px;padding:0 20px;animation:gRoad 46s linear infinite}
@keyframes gRoad{to{transform:translateX(50%)}}
.groad-t::before{content:"";position:absolute;right:0;left:0;bottom:22px;border-top:2px dashed #e9c77baa}
.gst{position:relative;flex:none;width:62px;text-align:center}
.gst i{display:block;width:62px;height:70px;border-radius:31px 31px 10px 10px;border:2px solid #e9c77b;background:center/cover #12282f;box-shadow:0 4px 10px #0008}
.gst em{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);min-width:20px;height:20px;border-radius:50%;background:#e9c77b;color:#12282f;font:800 .66rem/20px Alexandria,sans-serif;font-style:normal}
.gst small{display:block;margin-top:10px;font-size:.6rem;opacity:.8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gorb{position:relative;height:168px;margin:2px -6px 6px;overflow:hidden}
.gorb-c{position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-32px;border-radius:50%;background:radial-gradient(circle,#fff8e2,#f6dc9a 42%,#e9c77b33 62%,transparent 74%);z-index:50}
.gorb-l{position:absolute;left:50%;top:50%;border:1px dashed #e9c77b33;border-radius:50%;transform:translate(-50%,-50%)}
.gtk{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px;display:grid;place-items:center;will-change:transform,opacity}
.gtk::before{content:"";position:absolute;inset:0;background:var(--c);clip-path:polygon(50% 0,65% 15%,85% 15%,85% 35%,100% 50%,85% 65%,85% 85%,65% 85%,50% 100%,35% 85%,15% 85%,15% 65%,0 50%,15% 35%,15% 15%,35% 15%)}
.gtk b{position:relative;font:700 .62rem/1.05 Amiri,serif;color:#12282f;text-align:center;max-width:36px;overflow:hidden}
.gcats{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:2px}
.gcats span{font-size:.66rem;padding:2px 8px;border-radius:99px;border:1px solid var(--c);color:var(--c)}
.gsira{display:flex;gap:8px;flex-wrap:wrap}
.gsira span{font-size:.74rem;padding:5px 10px;border-radius:99px;background:#ffffff12;border:1px solid #ffffff22}
.gate-f{margin-top:auto;text-align:center;font-size:.72rem;opacity:.55;padding-top:8px}
.gsw{position:sticky;top:8px;z-index:60;display:flex;gap:6px;margin:10px 0 4px;padding:5px;border-radius:99px;background:#12282fee;border:1px solid #e9c77b66;box-shadow:0 6px 18px #0005}
.gsw a,.gsw b{flex:1;text-align:center;font:700 .78rem Alexandria,sans-serif;padding:8px 4px;border-radius:99px;color:#f3ead7;text-decoration:none;white-space:nowrap}
.gsw b{background:#e9c77b;color:#12282f}
.gsw a.gm{background:linear-gradient(135deg,#f6dc9a,#f08a5d);color:#12282f}
/* تنبيه الأقسام: نور يمرّ على المداخل بالتناوب، وهالة تنبض حول شريط الأقسام */
.gdoor::after{content:"";position:absolute;inset:-1px;border-radius:22px;pointer-events:none;border:2px solid #f6dc9a;box-shadow:0 0 22px #f6dc9aaa,inset 0 0 26px #f6dc9a33;opacity:0;animation:gLit 6s ease-in-out infinite}
.gdoor:nth-of-type(1)::after{animation-delay:1.2s}.gdoor:nth-of-type(2)::after{animation-delay:3.2s}.gdoor:nth-of-type(3)::after{animation-delay:5.2s}
@keyframes gLit{0%,34%,100%{opacity:0}8%,22%{opacity:1}}
.gdoor::before{content:"";position:absolute;top:0;bottom:0;width:45%;right:-60%;pointer-events:none;background:linear-gradient(100deg,transparent,#fff3c833,transparent);animation:gSweep 6s ease-in-out infinite;z-index:1}
.gdoor:nth-of-type(1)::before{animation-delay:1.2s}.gdoor:nth-of-type(2)::before{animation-delay:3.2s}.gdoor:nth-of-type(3)::before{animation-delay:5.2s}
@keyframes gSweep{0%{right:-60%}30%,100%{right:130%}}
.gdoor .go{animation:gNudge 1.6s ease-in-out infinite}
@keyframes gNudge{50%{transform:translateX(-5px);box-shadow:0 0 0 6px #e9c77b33}}
.gate-q::after{content:"";display:block;width:8px;height:8px;margin:8px auto 0;border-radius:50%;background:#f6dc9a;box-shadow:0 0 0 0 #f6dc9a99;animation:gBeacon 1.8s ease-out infinite}
@keyframes gBeacon{to{box-shadow:0 0 0 16px #f6dc9a00}}
.gsw{animation:gHalo 2.4s ease-in-out infinite}
@keyframes gHalo{50%{box-shadow:0 0 0 4px #e9c77b55,0 0 26px #e9c77bcc}}
.gsw a{position:relative}
.gsw a::after{content:"";position:absolute;top:5px;left:9px;width:8px;height:8px;border-radius:50%;background:#ff7a59;box-shadow:0 0 0 0 #ff7a59aa;animation:gDot 1.6s ease-out infinite}
@keyframes gDot{to{box-shadow:0 0 0 10px #ff7a5900}}
.gsw.seen{animation:none}.gsw.seen a::after{display:none}
.gtip{position:sticky;top:62px;z-index:59;margin:0 auto 6px;width:max-content;max-width:94%;padding:8px 14px;border-radius:14px;background:#f6dc9a;color:#12282f;font:700 .8rem Alexandria,sans-serif;box-shadow:0 8px 20px #0005;animation:gTip 9s ease forwards}
.gtip::before{content:"";position:absolute;top:-6px;left:50%;width:12px;height:12px;background:#f6dc9a;transform:translateX(-50%) rotate(45deg)}
@keyframes gTip{0%{opacity:0;transform:translateY(-6px)}6%,86%{opacity:1;transform:none}100%{opacity:0;visibility:hidden}}
@media (prefers-reduced-motion:reduce){.groad-t,.gate-halo,.gdoor::before,.gdoor .go{animation:none}}
`;
 document.head.insertAdjacentHTML("beforeend","<style>"+css+"</style>");
 const u=v=>cfg.dir+"index.html?from=site&go=1"+cfg.fq+(v?"&view="+v:"");
 function sw(){                                   /* شريط الأقسام الدائم أعلى صفحة السيرة */
  if(document.querySelector(".gsw"))return;
  const m=document.getElementById("main");if(!m)return;
  m.insertAdjacentHTML("beforebegin",`<nav class="gsw" aria-label="أقسام الصفحة"><a href="${u("")}">مسير الأحداث</a><b>السيرة</b><a href="${u("people")}">${cfg.around}</a>${cfg.game?`<a class="gm" href="${cfg.game}" target="_blank" rel="noopener">اللعبة</a>`:""}</nav><div class="gtip">${cfg.game?"للصفحة أربعة أقسام":"للصفحة ثلاثة أقسام"}: مسير الأحداث، والسيرة، و${cfg.around}${cfg.game?"، والامتحان":""}</div>`);
  const n=document.querySelector(".gsw"),stop=()=>n.classList.add("seen");
  n.addEventListener("pointerdown",stop);setTimeout(stop,30000)}
 function build(D){
  sw();
  if(deep||q.get("nogate"))return;
  const E=D.events,P=D.people,name=D.fig.name.replace(/\s*\((ع|ص|عج)\)\s*$/,"");
  const col={};D.cats.forEach((c,i)=>col[c]=PAL[i%PAL.length]);
  const st=E.map((e,i)=>`<span class="gst"><i style="background-image:url(${cfg.dir}img/t/${e.img||D.fig.hero})"></i><em>${AR(i+1)}</em><small>${e.label}</small></span>`).join("");
  const nm=p=>p.short.replace(/\s*\((ع|ص|عج)\)/,"");
  const ring=(arr,k)=>arr.map((p,i)=>`<span class="gtk" data-r="${k}" data-a="${i/arr.length}" style="--c:${col[p.cat]}"><b>${nm(p)}</b></span>`).join("");
  const g=document.createElement("div");g.className="gate";g.setAttribute("role","dialog");g.setAttribute("aria-label","مداخل الصفحة");
  g.innerHTML=`<div class="gate-bg" style="background-image:url(${cfg.dir}img/${D.fig.hero})"></div><div class="gate-in">
   <div class="gate-k">مسرى</div>
   <div class="gate-halo"><div><b>${name}</b><i>${D.fig.salam||""}</i></div></div>
   <div class="gate-q">من أين تدخل؟</div><p class="gate-s">${D.fig.sub}</p>
   <a class="gdoor" href="${u("")}"><span class="go">‹</span><h3>مسير الأحداث <span>${AR(E.length)} محطة</span></h3><p>طريق مصوّر من الولادة إلى آخر محطة، تدخل كل حدث وترى من كان فيه.</p><div class="groad"><div class="groad-t">${st}${st}</div></div></a>
   <a class="gdoor" href="${u("people")}"><span class="go">‹</span><h3>${cfg.around} <span>${AR(P.length)} شخصاً</span></h3><p>كل من ورد في قصتها، وأين التقى بها، وخيطه عبر الأحداث.</p><div class="gorb"><div class="gorb-l" style="width:150px;height:62px"></div><div class="gorb-l" style="width:292px;height:128px"></div><div class="gorb-c"></div>${ring(P.slice(0,9),0)}${ring(P.slice(9),1)}</div><div class="gcats">${D.cats.map(c=>`<span style="--c:${col[c]}">${c}</span>`).join("")}</div></a>
   <button class="gdoor" id="gSira"><span class="go">‹</span><h3>السيرة</h3><p>القصة كاملة على مهل: المراحل، الدروس، قراءات الكتب، والأسئلة.</p><div class="gsira"><span>القصة</span><span>المراحل</span><span>القراءات</span><span>التراث</span><span>اختبر نفسك</span></div></button>
   <div class="gate-f">يمكنك التنقل بين الأقسام الثلاثة في أي وقت من الشريط أعلى الصفحة.</div></div>`;
  document.body.appendChild(g);document.documentElement.style.overflow="hidden";
  /* حركة هادئة: كل اسم يسير على مدار بيضوي ثابت ويبقى قائماً؛ القريب أكبر وأوضح والبعيد أصغر وأخفت */
  const tk=[...g.querySelectorAll(".gtk")],box=g.querySelector(".gorb"),RX=[75,146],RY=[31,64],SP=[1/70,-1/110];
  const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
  (function tick(t){if(!g.isConnected)return;const w=Math.min(1,(box.clientWidth-50)/(2*RX[1]));
   for(const el of tk){const r=+el.dataset.r,a=(+el.dataset.a+(still?0:t/1000*SP[r]))*Math.PI*2,x=Math.cos(a)*RX[r]*w,y=Math.sin(a)*RY[r],d=(Math.sin(a)+1)/2,sc=(.72+d*.34)*(r?.84:1);
    el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${sc.toFixed(3)})`;el.style.opacity=(.5+d*.5).toFixed(2);el.style.zIndex=d>.5?60+Math.round(d*20):Math.round(d*20)}
   if(!still)requestAnimationFrame(tick)})(0);
  g.querySelector("#gSira").onclick=()=>{g.classList.add("out");document.documentElement.style.overflow="";setTimeout(()=>g.remove(),460)};
 }
 const s=document.createElement("script");s.src=cfg.dir+"data-"+id+".js?g="+Date.now().toString(36).slice(0,6);
 s.onload=()=>{try{build(window.ATLAS)}catch(e){console.error("gate",e)}};document.head.appendChild(s);
})();
