/* مسرى — home page: intro + pop-ins, the vertical game picker, the shared palette, and the first-run setup + tour.
   (from the approved prototypes in build/masra/proto-*.js, 2026-12-09) */
addEventListener("DOMContentLoaded",function(){try{sessionStorage.removeItem("masira.seen")}catch(e){}
var st=document.createElement('style');st.textContent=`#msIntro{display:flex;flex-direction:column;gap:14px;padding:6px 2px 4px;text-align:center}
#msIntro .mk{font:700 clamp(2.6rem,12vw,3.6rem)/1.1 var(--serif);color:var(--accentT)}
#msIntro .mk small{display:block;font-size:1rem;line-height:1.6;font-weight:500;color:var(--ink,#5a4630);opacity:.8;margin-top:4px}
#msIntro p{margin:0 auto;max-width:34ch;font-size:1.05rem;line-height:1.9}
#msIntro .tl{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#msIntro .tl a{position:relative;display:flex;flex-direction:column;justify-content:flex-end;min-height:104px;border-radius:16px;overflow:hidden;padding:10px 12px;color:#fff;text-decoration:none;text-align:start;background:#5a4630 center/cover;box-shadow:0 6px 18px rgba(60,40,20,.18)}
#msIntro .tl a::before{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(40,26,12,.85),rgba(40,26,12,.1) 70%)}
#msIntro .tl b,#msIntro .tl span{position:relative}#msIntro .tl b{font-size:1.05rem}#msIntro .tl span{font-size:.78rem;opacity:.9;line-height:1.5}
#msIntro .go{align-self:center;border:0;border-radius:999px;padding:11px 26px;font-size:1rem;font-weight:700;font-family:inherit;background:var(--accent,#7a8a4a);color:#fff}
#first{justify-content:flex-start!important}`;document.head.appendChild(st);
var d=document.createElement('div');d.id='msIntro';d.innerHTML=`<div class="mk">مسرى<small>رحلةٌ في سيرة الأربعة عشر معصوماً</small></div>
<p>سيرة النبي (ص) والزهراء والأئمة الاثني عشر (ع) من الكتب المعتمدة: تقرؤها، وتراها على الخارطة، وتعيشها لعبةً مرحلةً مرحلة.</p>
<div class="tl"><a href="#want" data-learn="1" style="background-image:url(media/story/prophet-0.jpg)"><b>تعلّم السيرة</b><span>الموقع التعليمي حسب مستواك</span></a>
<a href="#sh" style="background-image:url(media/start/game-2.jpg)"><b>الألعاب</b><span>لكلّ معصوم لعبته</span></a>
<a href="atlas.html" style="background-image:url(media/photo/map-s.jpg)"><b>الخارطة</b><span>المدن والطرق والأحداث</span></a>
<a href="quran.html" style="background-image:url(media/quran/hero.jpg)"><b>القرآن والأدوات</b><span>التفسير، الأذان، الأدعية</span></a></div>
<button class="go" type="button" onclick="document.getElementById('sh').scrollIntoView({behavior:'smooth'})">ابدأ باختيار معصوم ↓</button>`;
var f=document.getElementById('first');f.insertBefore(d,document.getElementById('sh'));
/* «تعلّم السيرة» opens the learning site (choose عصارة / متعلّم / باحث), never the game */
d.querySelector('[data-learn]').addEventListener('click',function(e){var g=document.getElementById('goSite');if(g){e.preventDefault();g.click()}});document.getElementById('firstT').innerHTML='اختر <i>معصوماً</i>';});

/* prototype: intro pop-in + game picker as a winding road of medallions (parchment bottom sheet) */
addEventListener("DOMContentLoaded",function(){
var st=document.createElement("style");st.textContent=`
@keyframes msPop{0%{opacity:0;transform:translateY(18px) scale(.92)}70%{opacity:1;transform:translateY(-3px) scale(1.02)}100%{opacity:1;transform:none}}
@keyframes msGlow{0%,100%{text-shadow:0 0 0 rgba(214,160,70,0)}50%{text-shadow:0 0 22px rgba(214,160,70,.55)}}
@keyframes msNudge{0%,100%{transform:translateY(0)}50%{transform:translateY(4px)}}
#msIntro>*,#msIntro .tl a{opacity:0;animation:msPop .7s cubic-bezier(.2,.9,.3,1.2) forwards}
#msIntro .mk{animation:msPop .8s cubic-bezier(.2,.9,.3,1.2) forwards,msGlow 3.2s ease-in-out 1s infinite}
#msIntro p{animation-delay:.18s}#msIntro .tl{opacity:1;animation:none}
#msIntro .tl a:nth-child(1){animation-delay:.32s}#msIntro .tl a:nth-child(2){animation-delay:.42s}
#msIntro .tl a:nth-child(3){animation-delay:.52s}#msIntro .tl a:nth-child(4){animation-delay:.62s}
#msIntro .go{animation:msPop .7s cubic-bezier(.2,.9,.3,1.2) .78s forwards,msNudge 1.8s ease-in-out 1.8s infinite}
#msIntro .tl a{transition:transform .25s}#msIntro .tl a:active{transform:scale(.96)}

/* game picker: vertical snapping slider of cards */
#gpick{position:fixed;inset:auto 0 0 0;top:auto;bottom:0;margin:0 auto;width:min(560px,100vw);max-width:100vw;height:90dvh;max-height:90dvh;border:0;border-radius:28px 28px 0 0;padding:0;
 background:linear-gradient(180deg,#fffaf0,#f3e7cc);color:#4a3622;box-shadow:0 -18px 50px rgba(90,60,20,.28);overflow:hidden}
#gpick[open]{display:flex;flex-direction:column;animation:gpUp .6s cubic-bezier(.2,1.1,.35,1) both}
#gpick.out{animation:gpDown .3s ease-in both}
@keyframes gpUp{from{transform:translateY(100%)}to{transform:none}}
@keyframes gpDown{to{transform:translateY(100%)}}
#gpick::backdrop{background:rgba(120,90,50,.35);backdrop-filter:blur(5px);animation:gpFade .4s both}
@keyframes gpFade{from{opacity:0}}
#gpick::before{content:"";position:absolute;top:8px;left:50%;width:46px;height:5px;margin-left:-23px;border-radius:9px;background:rgba(120,85,40,.3);z-index:3}
#gpick .gph{padding:22px 20px 0;justify-content:center;position:relative}
#gpick .gph b{font:700 1.5rem var(--serif);color:#5a3b17;display:flex;align-items:center;gap:10px}
#gpick .gph b::before,#gpick .gph b::after{content:"";width:34px;height:1px;background:linear-gradient(90deg,transparent,#b98a3e)}
#gpick .gph b::after{transform:scaleX(-1)}
#gpick .gpx{position:absolute;left:18px;top:18px;width:36px;height:36px;border:1px solid rgba(185,138,62,.45);background:#fffaf0;color:#7a5a2e;z-index:3}
#gpick .gps{text-align:center;color:#8a6d48;padding:2px 18px 4px;font-size:.82rem}
#gpWrap{position:relative;flex:1;min-height:0}
#gpL{display:block;height:100%;overflow-y:auto;scroll-snap-type:y mandatory;padding:0;scrollbar-width:none;overscroll-behavior:contain;
 -webkit-mask:linear-gradient(transparent,#000 9%,#000 91%,transparent);mask:linear-gradient(transparent,#000 9%,#000 91%,transparent)}
#gpL::-webkit-scrollbar{display:none}
#gpL .sp{display:block;height:calc(50% - 150px)}
#gpL a.cd{position:relative;display:flex;flex-direction:column;justify-content:flex-end;height:300px;margin:0 auto 14px;width:calc(100% - 64px);padding:18px 20px;border-radius:22px;overflow:hidden;isolation:isolate;
 color:#fff;text-decoration:none;scroll-snap-align:center;transform-origin:center;will-change:transform,opacity;box-shadow:0 14px 34px rgba(90,55,15,.28);
 outline:1px solid rgba(247,220,154,.7);outline-offset:-7px}
#gpL a.cd::before{display:block;content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(40,24,8,0) 35%,rgba(40,24,8,.85))}
#gpL a.cd i{position:absolute;inset:-10% 0;z-index:-2;background-size:cover;background-position:center;will-change:transform}
#gpL a.cd em{position:absolute;top:16px;right:18px;width:44px;height:44px;display:grid;place-items:center;border-radius:50%;font:700 1.15rem var(--serif);font-style:normal;color:#5a3b17;
 background:radial-gradient(circle at 35% 30%,#fff3c8,#e2b866 60%,#b98a3e);box-shadow:0 4px 12px rgba(0,0,0,.3)}
#gpL a.cd b{font:700 1.7rem/1.25 var(--serif);text-shadow:0 2px 10px rgba(0,0,0,.4)}
#gpL a.cd small{font-size:.86rem;opacity:.9;margin-top:2px}
#gpL a.cd .pl{align-self:flex-start;margin-top:12px;padding:8px 20px;border-radius:99px;font-weight:700;font-size:.92rem;background:linear-gradient(140deg,#f0c46e,#c98a35);color:#3a2208;
 box-shadow:0 6px 16px rgba(201,138,53,.45);opacity:0;transform:translateY(8px);transition:opacity .35s,transform .35s}
#gpL a.cd.on .pl{opacity:1;transform:none}
#gpL a.cd.on::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(115deg,transparent 30%,rgba(255,240,200,.45) 48%,transparent 62%);
 transform:translateX(-120%);animation:gpShine 1.1s ease-out .1s}
@keyframes gpShine{to{transform:translateX(120%)}}
#gpDots{position:absolute;left:12px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:6px;z-index:2}
#gpDots span{width:6px;height:6px;border-radius:9px;background:rgba(160,115,50,.35);transition:height .3s,background .3s}
#gpDots span.on{height:20px;background:#b98a3e}
#gpick.go #gpL a.cd{animation:gpIn .6s cubic-bezier(.2,1.2,.4,1) both}
@keyframes gpIn{from{opacity:0;translate:0 60px}}
@media (prefers-reduced-motion:reduce){#msIntro>*,#msIntro .tl a{animation:none!important;opacity:1!important;transform:none!important}#gpick[open],#gpick::backdrop,#gpick.go #gpL a.cd,#gpL a.cd.on::after{animation:none}}
`;document.head.appendChild(st);

var g=document.getElementById("gpick"),L=document.getElementById("gpL"),RM=matchMedia("(prefers-reduced-motion:reduce)").matches,dots;
function build(){
  if(L.querySelector(".cd"))return;
  var as=[].slice.call(L.querySelectorAll("a"));
  L.innerHTML='<span class="sp"></span>'+as.map(function(a){return '<a class="cd" href="'+a.getAttribute("href")+'" target="_blank" rel="noopener"><i style="'+a.querySelector("i").getAttribute("style")+'"></i><em>'+a.querySelector("em").textContent+'</em><b>'+a.querySelector("b").textContent+'</b><small>'+a.querySelector("small").textContent.replace(" ↗","")+'</small><span class="pl">العب الآن ←</span></a>'}).join("")+'<span class="sp"></span>';
  var w=document.createElement("div");w.id="gpWrap";L.parentNode.insertBefore(w,L);w.appendChild(L);
  dots=document.createElement("div");dots.id="gpDots";dots.innerHTML=as.map(function(){return "<span></span>"}).join("");w.appendChild(dots);
  L.addEventListener("scroll",function(){requestAnimationFrame(fx)},{passive:true});
}
var cur=-1;
function fx(){
  var r=L.getBoundingClientRect(),c=r.top+r.height/2,cs=L.querySelectorAll(".cd"),best=0,bd=1e9;
  [].forEach.call(cs,function(a,i){var q=a.getBoundingClientRect(),d=(q.top+q.height/2-c)/r.height,ad=Math.abs(d);if(ad<bd){bd=ad;best=i}
    if(!RM){var k=Math.min(ad*1.6,1);a.style.transform="perspective(900px) rotateX("+(-d*18)+"deg) scale("+(1-k*.16)+")";a.style.opacity=1-k*.55;
      a.querySelector("i").style.transform="translateY("+(d*-40)+"px)";}});
  if(best!==cur){cur=best;[].forEach.call(cs,function(a,i){a.classList.toggle("on",i===best)});[].forEach.call(dots.children,function(s,i){s.classList.toggle("on",i===best)})}
}
function open(){
  build();g.classList.remove("go","out");cur=-1;
  [].forEach.call(L.querySelectorAll(".cd"),function(a,i){a.style.animationDelay=(.15+Math.min(i,4)*.08)+"s"});
  g.showModal();L.scrollTop=0;fx();requestAnimationFrame(function(){g.classList.add("go");fx()});
}
function close(){g.classList.add("out");setTimeout(function(){g.close();g.classList.remove("out","go")},280)}
document.getElementById("goGame").onclick=open;
document.getElementById("gpX").onclick=close;
g.addEventListener("click",function(e){if(e.target===g)close()});
g.addEventListener("cancel",function(e){e.preventDefault();close()});
// tapping a card that is not centred brings it to the centre first
L.addEventListener("click",function(e){var a=e.target.closest(".cd");if(a&&!a.classList.contains("on")){e.preventDefault();a.scrollIntoView({behavior:RM?"auto":"smooth",block:"center"})}});
setTimeout(function(){var t=document.querySelector('#msIntro .tl a:nth-child(2)');if(t)t.onclick=function(e){e.preventDefault();open()}},0);
});

/* prototype: one palette for intro + carousel + game picker, taken from the home's own tokens
   ivory #fbf7ee · gold #b98a3e / #e3c88f · ink navy #1c3879 · night navy #0f1a33 */
addEventListener("DOMContentLoaded",function(){
var st=document.createElement("style");st.textContent=`
/* intro */
#msIntro .mk{color:var(--msGd)!important}
#msIntro .mk small{color:var(--msInk)!important;opacity:.85}
#msIntro p{color:#262632}
#msIntro .tl a{box-shadow:0 6px 18px rgba(15,26,51,.18);outline:1px solid rgba(227,200,143,.65);outline-offset:-5px}
#msIntro .tl a::before{background:linear-gradient(to top,rgba(15,26,51,.88),rgba(15,26,51,.08) 70%)!important}
#msIntro .go{background:var(--msInk)!important;color:var(--msGd2)!important;box-shadow:0 0 0 1px var(--msGd),0 8px 20px rgba(28,56,121,.3)}
/* picker */
#gpick{background:linear-gradient(180deg,var(--msIv),var(--msIv2))!important;border-top:3px solid var(--msTq,#1a8f93);color:var(--msInk)!important}
#gpick::backdrop{background:rgba(15,26,51,.42)!important}
#gpick::before{background:rgba(28,56,121,.25)!important}
#gpick .gph b{color:var(--msInk)!important}
#gpick .gps{color:#5a5042!important}
#gpick .gpx{color:var(--msInk)!important;border-color:rgba(185,138,62,.5)!important}
#gpL a.cd{box-shadow:0 14px 34px rgba(15,26,51,.28)!important;outline-color:rgba(227,200,143,.75)!important}
#gpL a.cd::before{background:linear-gradient(180deg,rgba(15,26,51,0) 35%,rgba(15,26,51,.88))!important}
#gpL a.cd em{color:var(--msInk)!important;background:radial-gradient(circle at 35% 30%,#fff6dc,var(--msGd2) 55%,var(--msGd))!important}
#gpL a.cd small{color:var(--msGd2)}
#gpL a.cd .pl{background:linear-gradient(140deg,#2bb3b7,var(--msTq,#1a8f93))!important;color:#fff!important;box-shadow:0 6px 16px rgba(26,143,147,.45)!important}
#gpDots span{background:rgba(28,56,121,.22)!important}#gpDots span.on{background:var(--msGd)!important}
/* carousel play button: gold like the rest; the figure's own colour stays only as a thin ring */
.shf a{background:linear-gradient(140deg,#2bb3b7,var(--msTq,#1a8f93))!important;color:#fff!important;border:0!important;box-shadow:0 0 0 2px var(--shcol,var(--msGd)),0 8px 22px rgba(15,26,51,.35)!important}
#gpick :focus-visible,#gpick .gpx:focus{outline:2px solid var(--msGd)!important;outline-offset:2px}
`;document.head.appendChild(st);});

addEventListener("DOMContentLoaded",function(){var s=document.createElement("style");s.textContent=`html:root[data-ms="dark"] #msIntro .go{background:linear-gradient(140deg,#f3dca6,#e3c88f)!important;color:#0f1a33!important}
html:root[data-ms="dark"] #msIntro p,html:root[data-ms="mourn"] #msIntro p{color:var(--text)}
html:root[data-ms="dark"] #gpick .gps,html:root[data-ms="mourn"] #gpick .gps{color:var(--muted)!important}
html:root[data-ms="mourn"] #msIntro .go,html:root[data-ms="mourn"] .shf a{background:linear-gradient(140deg,#b3261e,#7d1414)!important;color:#fff!important;box-shadow:0 8px 22px rgba(120,20,20,.45)!important}
html:root[data-ms="mourn"] #gpL a.cd .pl{color:#fff!important}
html:root[data-ms="mourn"] #msIntro .mk{text-shadow:0 0 24px rgba(165,31,31,.45)}
html:root[data-ms="mourn"] #msIntro .tl a,html:root[data-ms="mourn"] .shk i{filter:saturate(.55) contrast(1.05)}
`;document.head.appendChild(s)});
/* prototype: first-run setup (city · level · marja/hilal · muezzin) + quick coach-mark tour.
   Everything skippable. Saves into the keys the site already reads:
   masira.adhan {loc, marja, muezzin}, masira.depth (e|l|r), masira.onboard ("done"|"skipped").
   window.msOnboard() re-opens it (for a "إعادة الإعداد" entry in settings). */
(function(){
var K="masira.onboard",AK="masira.adhan",DK="masira.depth";
function get(k,d){try{var v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}}
function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function adh(){try{return JSON.parse(get(AK,"{}"))||{}}catch(e){return {}}}
function saveAdh(p){var s=adh();for(var k in p)s[k]=p[k];put(AK,JSON.stringify(s));pushNative()}
/* in the app: the pinned bar, widgets and adhan alarms read the native copy of these settings (adhan.html sends it
   too); without this a city chosen in the setup never reached them ("اختر مدينتك" stayed in the notification) */
function pushNative(){var N=window.MasiraNative;if(!N||!N.save)return;var raw=get(AK,"");if(!raw||get("masira.adhanPushed2","")===raw)return;
  var s;try{s=JSON.parse(raw)}catch(e){return}if(!s||!s.loc)return;
  // the native alarms ring only for prayers listed in alerts: a city picked in the setup had none, so no adhan ever came
  var al=s.alerts||{};["fajr","dhuhr","maghrib"].forEach(function(k){if(!al[k])al[k]={mode:"adhan",pre:0}});s.alerts=al;if(s.volume==null)s.volume=80;
  fetch("data/adhan.json").then(function(r){return r.json()}).then(function(D){
    N.save(JSON.stringify({settings:s,methods:D.methods,marjas:D.marjas,muezzins:D.muezzins}));put("masira.adhanPushed2",raw)}).catch(function(){})}
pushNative();
var RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
var css=`
#msOB{position:fixed;inset:0;z-index:9000;display:flex;flex-direction:column;background:var(--bg,#fbf7ee);background-color:var(--msIv,#fbf7ee);color:var(--text,#262632);transition:background .5s,color .5s;
 font-family:var(--head,inherit);animation:obIn .45s ease both;overflow:hidden}
@keyframes obIn{from{opacity:0}}
#msOB.out{animation:obOut .35s ease both}@keyframes obOut{to{opacity:0;transform:scale(1.03)}}
#msOB::before{content:none}
.obTop{position:relative;display:flex;align-items:center;justify-content:space-between;padding:calc(env(safe-area-inset-top,0px) + 14px) 18px 6px}
.obSkip{all:unset;cursor:pointer;font-size:.9rem;color:var(--muted,#5a5042);padding:6px 12px;border-radius:99px;border:1px solid rgba(185,138,62,.4);background:rgba(255,250,240,.8)}
.obBack{all:unset;cursor:pointer;font-size:1.2rem;color:var(--ink,#1c3879);width:36px;height:36px;display:grid;place-items:center;border-radius:50%}
.obBack[hidden]{visibility:hidden;display:grid!important}
.obDots{display:flex;gap:6px}.obDots i{width:7px;height:7px;border-radius:9px;background:rgba(28,56,121,.18);transition:width .35s,background .35s}
.obDots i.on{width:22px;background:var(--gdp,#b98a3e)}.obDots i.done{background:var(--ink,#1c3879)}
.obStage{position:relative;flex:1;min-height:0}
.obStep{position:absolute;inset:0;display:flex;flex-direction:column;padding:8px 20px calc(env(safe-area-inset-bottom,0px) + 18px);overflow:auto;
 transition:transform .5s cubic-bezier(.2,.9,.3,1),opacity .4s}
.obStep.r{transform:translateX(-40%);opacity:0;pointer-events:none}.obStep.l{transform:translateX(40%);opacity:0;pointer-events:none}
.obStep h2{margin:6px 0 4px;font:700 1.75rem/1.3 var(--serif,serif);color:var(--ink,#1c3879);text-align:center}
.obStep h2 i{font-style:normal;color:var(--gdp,#b98a3e)}
.obStep .lead{margin:0 auto 14px;max-width:32ch;text-align:center;color:var(--muted,#5a5042);line-height:1.8;font-size:.95rem}
.obStep .pop{opacity:0;transform:translateY(14px) scale(.96)}
.obStep.on .pop{animation:obPop .55s cubic-bezier(.2,1.2,.4,1) forwards}
@keyframes obPop{to{opacity:1;transform:none}}
.obGrid{display:grid;gap:10px}
.obOpt{all:unset;box-sizing:border-box;cursor:pointer;position:relative;display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:16px;background:var(--paper,#fffaf0);
 border:1px solid var(--line,rgba(185,138,62,.3));box-shadow:0 3px 10px rgba(15,26,51,.06);transition:border-color .25s,box-shadow .25s,transform .2s}
.obOpt:active{transform:scale(.97)}
.obOpt b{display:block;font-size:1.02rem;color:var(--ink,#1c3879)}.obOpt small{display:block;font-size:.8rem;color:var(--muted,#5a5042);line-height:1.6;margin-top:2px}
.obOpt .ic{flex:none;width:46px;height:46px;border-radius:14px;display:grid;place-items:center;font-size:1.4rem;background:linear-gradient(140deg,#fff3d6,#e3c88f)}
.obOpt.on{border-color:var(--gdp,#b98a3e);box-shadow:0 0 0 2px var(--gdp,#b98a3e),0 8px 20px rgba(185,138,62,.25)}
.obOpt.on::after{content:"✓";position:absolute;left:14px;top:50%;margin-top:-13px;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:var(--gdp,#b98a3e);color:#fff;font-size:.85rem;
 animation:obTick .35s cubic-bezier(.2,1.5,.4,1)}
@keyframes obTick{from{transform:scale(0)}}
.obChips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.obChip{all:unset;cursor:pointer;padding:8px 14px;border-radius:99px;background:var(--paper,#fffaf0);border:1px solid var(--line,rgba(185,138,62,.35));font-size:.9rem;color:var(--ink,#1c3879);transition:all .2s}
.obChip small{color:#8a7a62;font-size:.72rem;margin-inline-start:4px}
.obChip.on{background:var(--ink,#1c3879);color:#e3c88f;border-color:var(--ink,#1c3879);transform:scale(1.05)}
.obSearch{all:unset;box-sizing:border-box;width:100%;padding:12px 16px;border-radius:14px;background:#fff;border:1px solid var(--line,rgba(185,138,62,.35));margin-bottom:12px;font-size:.95rem}
.obGeo{all:unset;cursor:pointer;display:block;margin:0 auto 12px;color:var(--ink,#1c3879);font-weight:700;font-size:.9rem}
.obPlay{all:unset;cursor:pointer;flex:none;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--ink,#1c3879);color:#e3c88f;font-size:.8rem}
.obPlay.pl{animation:obPulse 1s ease-in-out infinite}@keyframes obPulse{50%{box-shadow:0 0 0 8px rgba(28,56,121,.12)}}
.obFoot{margin-top:auto;padding-top:16px;display:flex;flex-direction:column;gap:8px;align-items:center}
.obNext{all:unset;cursor:pointer;box-sizing:border-box;width:100%;max-width:360px;text-align:center;padding:14px;border-radius:99px;font-weight:700;font-size:1.02rem;
 background:var(--teal,#1a8f93);color:#fff;box-shadow:0 8px 22px rgba(20,110,115,.3);transition:opacity .3s,transform .2s}
.obNext:disabled{opacity:.45}.obNext:active{transform:scale(.97)}
.obLater{all:unset;cursor:pointer;font-size:.85rem;color:var(--muted,#5a5042)}
.obHero{position:relative;width:170px;height:170px;margin:18px auto 8px;border-radius:50%;padding:6px;background:conic-gradient(#e3c88f,var(--gdp,#b98a3e),#f6e2b0,var(--gdp,#b98a3e),#e3c88f);
 box-shadow:0 18px 40px rgba(15,26,51,.25)}
.obHero i{position:absolute;inset:6px;border-radius:50%;background:center/cover;border:3px solid var(--paper,#fffaf0)}
.obHero::after{content:"";position:absolute;inset:-14px;border-radius:50%;border:1px solid rgba(185,138,62,.4);animation:obRing 2.6s ease-out infinite}
@keyframes obRing{from{transform:scale(.9);opacity:1}to{transform:scale(1.25);opacity:0}}
.obSum{display:grid;gap:8px;margin:6px 0}.obSum div{display:flex;justify-content:space-between;padding:10px 14px;border-radius:12px;background:var(--paper,#fffaf0);border:1px solid rgba(185,138,62,.25);font-size:.9rem}
.obSum b{color:var(--ink,#1c3879)}
/* coach marks */
#msTour{position:fixed;inset:0;z-index:9001;pointer-events:auto}
#msTour .hole{position:fixed;border-radius:18px;box-shadow:0 0 0 9999px rgba(15,26,51,.58);transition:all .5s cubic-bezier(.2,.9,.3,1);pointer-events:none}
#msTour .hole::after{content:"";position:absolute;inset:-6px;border-radius:22px;border:2px solid #e3c88f;animation:obRing2 1.6s ease-out infinite}
@keyframes obRing2{from{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(1.12)}}
#msTour .tip{position:fixed;left:16px;right:16px;max-width:380px;margin:0 auto;padding:14px 16px 12px;border-radius:18px;background:var(--paper,#fffaf0);color:#262632;
 box-shadow:0 16px 40px rgba(15,26,51,.35);border:1px solid rgba(185,138,62,.45);transition:top .5s cubic-bezier(.2,.9,.3,1),opacity .3s}
#msTour .tip b{display:block;font:700 1.15rem var(--serif,serif);color:var(--ink,#1c3879);margin-bottom:2px}
#msTour .tip p{margin:0 0 10px;font-size:.9rem;line-height:1.7;color:var(--muted,#5a5042)}
#msTour .tip .rw{display:flex;align-items:center;justify-content:space-between;gap:8px}
#msTour .tip .n{font-size:.78rem;color:#8a7a62}
#msTour .tip .go{all:unset;cursor:pointer;padding:8px 18px;border-radius:99px;background:var(--ink,#1c3879);color:#e3c88f;font-weight:700;font-size:.9rem}
#msTour .tip .sk{all:unset;cursor:pointer;font-size:.82rem;color:var(--muted,#5a5042);margin-inline-end:auto;margin-inline-start:10px}
#msTour .hand{position:fixed;font-size:30px;pointer-events:none;transition:all .5s cubic-bezier(.2,.9,.3,1);animation:obTap 1.2s ease-in-out infinite;filter:drop-shadow(0 3px 4px rgba(0,0,0,.35))}
@keyframes obTap{50%{transform:translate(-4px,-6px) scale(.92)}}
/* live preview of the look */
.obPrev{position:relative;margin:4px auto 14px;width:min(300px,100%);border-radius:22px;padding:12px;background:var(--bg);background-color:var(--msIv);border:1px solid var(--line);box-shadow:0 14px 30px rgba(20,30,60,.14);overflow:hidden;transition:all .5s}
.obPrev .pt{display:flex;justify-content:space-between;align-items:center;font:700 1.1rem var(--serif,serif);color:var(--ink)}
.obPrev .pt span{width:26px;height:26px;border-radius:9px;background:var(--cell);border:1px solid var(--line)}
.obPrev .pc{display:flex;gap:5px;margin:8px 0}.obPrev .pc i{font-style:normal;padding:3px 9px;border-radius:99px;font-size:.66rem;background:var(--cell);border:1px solid var(--line);color:var(--muted)}
.obPrev .pc i.on{background:var(--teal);color:#fff;border-color:transparent}
.obPrev .pa{height:110px;border-radius:90px 90px 14px 14px;background:linear-gradient(180deg,transparent 30%,rgba(15,25,55,.85)),url(media/story/husayn-5.jpg) center/cover;display:flex;align-items:flex-end;justify-content:center;padding-bottom:8px}
.obPrev .pa b{font:700 1rem var(--serif,serif);color:#fff}
.obPrev .pb{display:flex;gap:6px;margin-top:8px}.obPrev .pb i{flex:1;height:34px;border-radius:12px;background:var(--cell);border:1px solid var(--line)}
.obPrev .pb i:first-child{flex:.7;background:var(--teal);border:0}
.obLooks{grid-template-columns:1fr 1fr}.obLooks .obOpt{padding:10px 12px}.obLooks .obOpt .ic{width:34px;height:34px;border-radius:11px}.obLooks .obOpt small{display:none}
/* the game, shown big */
.obShow{position:relative;height:min(42vh,320px);margin:6px -4px 12px}
.obShow i{position:absolute;top:8%;width:58%;height:84%;border-radius:22px;background:center/cover;box-shadow:0 18px 40px rgba(10,20,45,.35);border:3px solid rgba(255,255,255,.85);animation:obKb 9s ease-in-out infinite alternate}
.obShow i:nth-child(1){right:0;transform:rotate(5deg);z-index:1}.obShow i:nth-child(2){left:0;transform:rotate(-6deg);z-index:1}
.obShow i:nth-child(3){left:18%;top:0;height:100%;width:64%;z-index:2;transform:none}
@keyframes obKb{to{background-position:60% 40%;background-size:118%}}
.obShow span{position:absolute;z-index:3;bottom:10px;left:50%;transform:translateX(-50%);padding:5px 14px;border-radius:99px;background:rgba(15,25,55,.75);color:#fff;font-size:.78rem;white-space:nowrap;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.obStats{display:flex;justify-content:center;gap:10px;margin-bottom:6px}
.obStats div{flex:1;max-width:100px;text-align:center;padding:10px 4px;border-radius:16px;background:var(--cell);border:1px solid var(--line)}
.obStats b{display:block;font:800 1.35rem var(--head,inherit);color:var(--ink)}.obStats small{font-size:.75rem;color:var(--muted)}
/* the believer's tools */
.obTools{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.obTools div{position:relative;height:150px;border-radius:20px;overflow:hidden;background:center/cover;box-shadow:0 10px 22px rgba(20,30,60,.16);display:flex;flex-direction:column;justify-content:flex-end;padding:10px 12px;box-sizing:border-box;text-align:right}
.obTools div::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 25%,rgba(12,22,48,.9) 78%)}
.obTools b{position:relative;z-index:1;color:#fff;font-size:1rem;line-height:1.3}.obTools small{position:relative;z-index:1;color:rgba(255,255,255,.88);font-size:.72rem;line-height:1.45;margin-top:2px}
.obMore{text-align:center;margin:12px 0 0;font-size:.85rem;color:var(--muted)}
/* tour v2: a clean card with an arrow, never off-screen */
#msTour .tip{left:0!important;right:0!important;margin:0 auto!important;width:min(340px,calc(100vw - 28px));max-width:none!important;transform:none!important;direction:rtl;text-align:right;white-space:normal;
 background:var(--paper,#fffaf0);border:1px solid var(--line);border-radius:20px;padding:14px 16px;box-sizing:border-box}
#msTour .tip::before{content:"";position:absolute;left:var(--ax,50%);width:14px;height:14px;margin-left:-7px;background:inherit;border:inherit;transform:rotate(45deg)}
#msTour .tip.dn::before{top:-8px;border-width:1px 0 0 1px}#msTour .tip.up::before{bottom:-8px;border-width:0 1px 1px 0}
#msTour .tip .hd{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px}
#msTour .tip b{margin:0!important;font-size:1.12rem!important;color:var(--ink,#1c3879)!important}
#msTour .tip p{margin:0 0 12px!important;font-size:.92rem!important;line-height:1.75!important;color:var(--text,#262632)!important;overflow-wrap:anywhere}
#msTour .tip .dots{display:flex;gap:4px;flex:none}#msTour .tip .dots i{width:6px;height:6px;border-radius:9px;background:var(--line,#ddd)}#msTour .tip .dots i.on{width:16px;background:var(--teal,#1a8f93)}
#msTour .tip .rw{display:flex;align-items:center;gap:10px}
#msTour .tip .go{all:unset;cursor:pointer;padding:9px 20px;border-radius:99px;background:var(--teal,#1a8f93);color:#fff;font-weight:700;font-size:.9rem}
#msTour .tip .sk{all:unset;cursor:pointer;font-size:.82rem;color:var(--muted,#5a5042);margin-inline-start:auto}
#msTour .hand{font-size:26px}
@media (prefers-reduced-motion:reduce){#msOB *,#msTour *{animation:none!important;transition:none!important}.obStep .pop{opacity:1;transform:none}}
`;

var D=null,ST={},cur=0,steps=[],root;
var LEVELS=[["e","العصارة","الخلاصة في دقائق: قصص قصيرة وفكرة واحدة واضحة","🌱"],["l","المتعلّم","السيرة كاملة بتفاصيلها وأسئلتها، خطوة خطوة","📖"],["r","الباحث","النصوص الأطول والمصادر والصفحات وتفاصيل الخلاف","🔎"]];
function T(h){var d=document.createElement("div");d.innerHTML=h.trim();return d.firstChild}
function stagger(el){[].forEach.call(el.querySelectorAll(".pop"),function(p,i){p.style.animationDelay=(.08+i*.06)+"s"})}

function build(){
  root=T('<div id="msOB" role="dialog" aria-modal="true" aria-label="إعداد مسرى"><div class="obTop"><button class="obBack" aria-label="رجوع" hidden>→</button><div class="obDots"></div><button class="obSkip">تخطَّ</button></div><div class="obStage"></div></div>');
  var S=root.querySelector(".obStage"),a=adh();
  ST={look:get("masira.look","light"),mourn:get("masira.mourn","auto"),city:a.loc&&a.loc.name||"",loc:a.loc||null,depth:get(DK,""),marja:a.marja||"",muezzin:a.muezzin||""};
  var cities=(D&&D.cities)||[],mz=(D&&D.muezzins)||[],mj=(D&&D.marjas)||{};
  steps=[
   {id:"hi",html:'<div class="obHero pop"><i style="background-image:url(media/story/prophet-0.jpg)"></i></div><h2 class="pop">أهلاً بك في <i>مسرى</i></h2><p class="lead pop">أربعة أسئلة سريعة نضبط بها التطبيق لك: مدينتك، ومستواك، ومرجعك، ومؤذّنك. أقلّ من نصف دقيقة.</p><div class="obFoot"><button class="obNext pop" data-next>لنبدأ</button><button class="obLater pop" data-skipall>لاحقاً، أدخلني مباشرة</button></div>'},
   {id:"game",html:'<div class="obShow pop"><i style="background-image:url(game-live/hd/palace.jpg)"></i><i style="background-image:url(game-live/img/kufa-square.jpg)"></i><i style="background-image:url(media/husayn/map.jpg)"></i><span>مشاهد من «لعبة المسرى»</span></div><h2 class="pop">عِش السيرة في <i>لعبة المسرى</i></h2><p class="lead pop">لكلّ معصوم لعبته: مدن وطرق ومواقف مرسومة بعناية، تتنقّل بينها مرحلةً مرحلة وتحلّ لغز كلّ مرحلة.</p><div class="obStats pop"><div><b>١٤</b><small>لعبة</small></div><div><b>٢٣٥</b><small>مرحلة</small></div><div><b>٧٧</b><small>محطة مصوّرة</small></div></div><div class="obFoot"><button class="obNext" data-next>التالي</button></div>'},
   {id:"tools",html:'<h2 class="pop">أدوات <i>المؤمن</i></h2><p class="lead pop">كلّ ما تحتاجه في يومك، في مكان واحد.</p><div class="obTools pop"><div style="background-image:url(media/tools/qibla.jpg)"><b>القبلة</b><small>بوصلة دقيقة من موقعك</small></div><div style="background-image:url(media/tools/tasbih.jpg)"><b>التسبيح</b><small>تسبيحة الزهراء وعدّاد</small></div><div style="background-image:url(media/tools/adhan.jpg)"><b>الأذان</b><small>مواقيتك بصوت مؤذّنك</small></div><div style="background-image:url(media/tools/duas.jpg)"><b>الأدعية والزيارات</b><small>زيارة اليوم ودعاؤه</small></div></div><p class="obMore pop">ومعها المصحف بتفسيره، وتقويم المناسبات، ومساعد يجيب من الكتب.</p><div class="obFoot"><button class="obNext" data-next>لنضبطها لك</button></div>'},
   {id:"city",html:'<h2 class="pop">أين <i>تسكن</i>؟</h2><p class="lead pop">لمواقيت الصلاة والأذان والتقويم.</p><input class="obSearch pop" placeholder="ابحث عن مدينتك…" aria-label="ابحث عن مدينتك"><button class="obGeo pop" data-geo>📍 حدّد موقعي تلقائياً</button><div class="obChips pop">'+cities.map(function(c,i){return '<button class="obChip" data-city="'+i+'">'+c.n+'<small>'+c.c+'</small></button>'}).join("")+'</div><div class="obFoot"><button class="obNext" data-next disabled>التالي</button><button class="obLater" data-next>تخطَّ هذا السؤال</button></div>'},
   {id:"lvl",html:'<h2 class="pop">كيف تحبّ أن <i>تقرأ</i>؟</h2><p class="lead pop">تستطيع تغييره متى شئت من شارة المستوى أعلى الصفحات.</p><div class="obGrid">'+LEVELS.map(function(l){return '<button class="obOpt pop" data-depth="'+l[0]+'"><span class="ic">'+l[3]+'</span><span><b>'+l[1]+'</b><small>'+l[2]+'</small></span></button>'}).join("")+'</div><div class="obFoot"><button class="obNext" data-next disabled>التالي</button><button class="obLater" data-next>تخطَّ هذا السؤال</button></div>'},
   {id:"marja",html:'<h2 class="pop">مرجعك في <i>الاستهلال</i></h2><p class="lead pop">يُضبط التقويم الهجري وبدايات الشهور على ما يعلنه مكتب مرجعك.</p><div class="obGrid">'+Object.keys(mj).map(function(k){return '<button class="obOpt pop" data-marja="'+k+'"><span class="ic">🌙</span><span><b>'+mj[k].name+'</b><small>رؤية الهلال وبدايات الشهور بحسب مكتبه</small></span></button>'}).join("")+'<button class="obOpt pop" data-marja="astro"><span class="ic">✨</span><span><b>الحساب الفلكي</b><small>بلا متابعة إعلان مكتب معيّن</small></span></button></div><div class="obFoot"><button class="obNext" data-next disabled>التالي</button><button class="obLater" data-next>تخطَّ هذا السؤال</button></div>'},
   {id:"mz",html:'<h2 class="pop">اختر <i>مؤذّنك</i></h2><p class="lead pop">اضغط ▶ لتسمع مقطعاً قبل أن تختار.</p><div class="obGrid">'+mz.map(function(m){return '<div class="obOpt pop" role="button" tabindex="0" data-mz="'+m.id+'">'+(m.url?'<button class="obPlay" data-play="'+m.url+'" aria-label="استمع">▶</button>':'<span class="ic">🔔</span>')+'<span><b>'+m.name+'</b><small>'+(m.sub||"")+'</small></span></div>'}).join("")+'</div><div class="obFoot"><button class="obNext" data-next disabled>التالي</button><button class="obLater" data-next>تخطَّ هذا السؤال</button></div>'},
   {id:"look",html:'<h2 class="pop">اختر <i>المظهر</i></h2><p class="lead pop">المس أيّ مظهر وشاهده هنا قبل أن تختار.</p><div class="obPrev pop" aria-hidden="true"><div class="pt"><span></span>مسرى<span></span></div><div class="pc"><i>علي</i><i>الزهراء</i><i class="on">الحسين</i><i>السجاد</i></div><div class="pa"><b>الإمام الحسين (ع)</b></div><div class="pb"><i></i><i></i><i></i></div></div><div class="obGrid obLooks">'+[["light","إسليمي","عاجي ناعم وغصن ذهبي رفيع","#fbf7ee","#e1c890","#22335c"],["mid","كثبان","نعناعي هادئ بخطوط كالرمل","#eef5f0","#4d9a85","#1f4a45"],["sky","شريط","سماوي فاتح وشريط فيروزي","#eef2f8","#2f9aa8","#26346a"],["dark","كحلي","كحلي ليلي بحروف ذهبية","#18244a","#e3c88f","#f3dca6"]].map(function(t){return '<button class="obOpt pop" data-look="'+t[0]+'"><span class="ic" style="background:linear-gradient(135deg,'+t[3]+' 50%,'+t[4]+' 50%);box-shadow:inset 0 0 0 3px '+t[5]+'"></span><span><b>'+t[1]+'</b><small>'+t[2]+'</small></span></button>'}).join("")+'</div><button class="obOpt pop" data-mourn style="margin-top:12px"><span class="ic" style="background:linear-gradient(135deg,#1a1213 50%,#a51f1f 50%)"></span><span><b>ثيمة الحزن تلقائياً</b><small>أسود وأحمر طوال شهر محرم وفي أيام استشهاد ووفاة المعصومين (ع)</small></span></button><div class="obFoot"><button class="obNext" data-next>التالي</button></div>'},
   {id:"done",html:'<div class="obHero pop" style="width:120px;height:120px"><i style="background-image:url(media/story/ali-1.jpg)"></i></div><h2 class="pop">جاهز، <i>بسم الله</i></h2><div class="obSum pop"></div><p class="lead pop" style="margin-top:6px">تغيّر كلّ هذا لاحقاً من «الإعدادات ← إعادة الإعداد».</p><div class="obFoot"><button class="obNext pop" data-tour>جولة سريعة (٢٠ ثانية)</button><button class="obLater pop" data-finish>ادخل مباشرة</button></div>'}
  ];
  root.querySelector(".obDots").innerHTML=steps.map(function(){return "<i></i>"}).join("");
  steps.forEach(function(s,i){var e=T('<section class="obStep l" data-i="'+i+'">'+s.html+'</section>');S.appendChild(e);s.el=e;stagger(e)});
  document.body.appendChild(root);wire();mark();
}
function SI(id){return steps.filter(function(x){return x.id===id})[0]}
function mark(){
  var s=SI("lvl").el;[].forEach.call(s.querySelectorAll("[data-depth]"),function(b){b.classList.toggle("on",b.dataset.depth===ST.depth)});
  [].forEach.call(SI("marja").el.querySelectorAll("[data-marja]"),function(b){b.classList.toggle("on",b.dataset.marja===ST.marja)});
  [].forEach.call(SI("mz").el.querySelectorAll("[data-mz]"),function(b){b.classList.toggle("on",b.dataset.mz===ST.muezzin)});
  [].forEach.call(SI("city").el.querySelectorAll("[data-city]"),function(b){b.classList.toggle("on",b.textContent.indexOf(ST.city)===0&&!!ST.city)});
  [].forEach.call(SI("look").el.querySelectorAll("[data-look]"),function(b){b.classList.toggle("on",b.dataset.look===ST.look)});SI("look").el.querySelector("[data-mourn]").classList.toggle("on",ST.mourn==="auto");
  [["city",ST.city],["lvl",ST.depth],["marja",ST.marja],["mz",ST.muezzin]].forEach(function(x){SI(x[0]).el.querySelector(".obNext").disabled=!x[1]});
  var lv=LEVELS.filter(function(l){return l[0]===ST.depth})[0],mj=D&&D.marjas&&D.marjas[ST.marja],m=((D&&D.muezzins)||[]).filter(function(x){return x.id===ST.muezzin})[0];
  SI("done").el.querySelector(".obSum").innerHTML=[["المدينة",ST.city],["المستوى",lv&&lv[1]],["الاستهلال",ST.marja==="astro"?"الحساب الفلكي":mj&&mj.name],["المؤذّن",m&&m.name],["المظهر",{light:"إسليمي",mid:"كثبان",sky:"شريط",dark:"كحلي",auto:"حسب الوقت"}[ST.look]+(ST.mourn==="auto"?" · حزن تلقائي":"")]]
   .map(function(r){return '<div><span>'+r[0]+'</span><b>'+(r[1]||"لم يُحدَّد")+'</b></div>'}).join("");
}
function go(i){
  i=Math.max(0,Math.min(steps.length-1,i));
  steps.forEach(function(s,j){s.el.classList.toggle("on",j===i);s.el.classList.toggle("r",j<i);s.el.classList.toggle("l",j>i)});
  [].forEach.call(root.querySelectorAll(".obDots i"),function(d,j){d.className=j===i?"on":j<i?"done":""});
  root.querySelector(".obBack").hidden=i===0;root.querySelector(".obSkip").style.visibility=i===steps.length-1?"hidden":"";
  cur=i;stopAudio();
}
var au=null;function stopAudio(){if(au){au.pause();au=null}[].forEach.call(root.querySelectorAll(".obPlay.pl"),function(b){b.classList.remove("pl");b.textContent="▶"})}
function finish(how){
  var p={};if(ST.loc)p.loc=ST.loc;if(ST.marja)p.marja=ST.marja==="astro"?"":ST.marja;if(ST.muezzin)p.muezzin=ST.muezzin;
  if(Object.keys(p).length)saveAdh(p);if(ST.depth)put(DK,ST.depth);put(K,how);
  if(window.MasiraNative&&MasiraNative.adhanSetup&&adh().loc)setTimeout(function(){try{MasiraNative.adhanSetup()}catch(e){}},1800);
  stopAudio();root.classList.add("out");setTimeout(function(){root.remove()},350);
}
function wire(){
  root.addEventListener("click",function(e){
    var t=e.target.closest("button,[data-mz]");if(!t)return;var ds=t.dataset;
    if(ds.play){e.stopPropagation();var playing=t.classList.contains("pl");stopAudio();if(!playing){au=new Audio(ds.play);au.play().catch(function(){});t.classList.add("pl");t.textContent="❚❚";au.onended=stopAudio}return}
    if(t.classList.contains("obSkip")||ds.skipall!=null)return finish("skipped");
    if(t.classList.contains("obBack"))return go(cur-1);
    if(ds.city!=null){var c=D.cities[+ds.city];ST.city=c.n;ST.loc={name:c.n,country:c.c,lat:c.lat,lng:c.lng,tz:c.tz};mark();setTimeout(function(){go(cur+1)},380);return}
    if(ds.geo!=null){if(!navigator.geolocation)return;t.textContent="… جارٍ تحديد موقعك";navigator.geolocation.getCurrentPosition(function(p){ST.city="موقعي";ST.loc={name:"موقعي",country:"",lat:p.coords.latitude,lng:p.coords.longitude,tz:Intl.DateTimeFormat().resolvedOptions().timeZone||"",auto:true};t.textContent="📍 تمّ تحديد موقعك";mark()},function(){t.textContent="تعذّر تحديد الموقع، اختر من القائمة"});return}
    if(ds.depth){ST.depth=ds.depth;mark();setTimeout(function(){go(cur+1)},380);return}
    if(ds.marja){ST.marja=ds.marja;mark();setTimeout(function(){go(cur+1)},380);return}
    if(ds.look){ST.look=ds.look;window.msLook&&msLook(ST.look);mark();return}
    if(ds.mourn!=null){ST.mourn=ST.mourn==="auto"?"off":"auto";window.msLook&&msLook(null,ST.mourn);mark();return}
    if(ds.mz){ST.muezzin=ds.mz;mark();return}
    if(ds.next!=null)return go(cur+1);
    if(ds.finish!=null)return finish("done");
    if(ds.tour!=null){finish("done");setTimeout(tour,400);return}
  });
  root.querySelector(".obSearch").addEventListener("input",function(e){var q=e.target.value.trim();[].forEach.call(SI("city").el.querySelectorAll(".obChip"),function(b){b.style.display=!q||b.textContent.indexOf(q)>-1?"":"none"})});
}

/* ---- coach-mark tour ---- */
var TOUR=[
 ["#msIntro .tl a:nth-child(1)","السيرة","سيرة كلّ معصوم بمحطاتها وصورها، تقرؤها مرحلةً مرحلة."],
 ["#msIntro .tl a:nth-child(2)","لعبة المسرى","أربع عشرة لعبة مرسومة، لكلّ معصوم لعبته."],
 ["#msIntro .tl a:nth-child(3)","الخارطة","المدن والطرق والأحداث على خارطة تتحرّك معك."],
 [".ftools","أدوات المؤمن","القبلة والتسبيح والأذان والأدعية، بلمسة واحدة من هنا."],
 ["#shk","اختر معصوماً","اسحب البطاقات يميناً ويساراً، ثمّ المس البطاقة لتدخل."],
 ["#sha","الوصول السريع","أو المس صورة أيّ معصوم من هذا الشريط مباشرة."]
];
function tour(start){
  var steps=TOUR.filter(function(s){return document.querySelector(s[0])}),i=start||0;if(!steps.length)return;
  var w=T('<div id="msTour"><div class="hole"></div><div class="hand">👆</div><div class="tip" role="dialog" aria-live="polite"><div class="hd"><b></b><span class="dots"></span></div><p></p><div class="rw"><button class="go">التالي</button><button class="sk">تخطَّ الجولة</button></div></div></div>');
  document.body.appendChild(w);var hole=w.querySelector(".hole"),tip=w.querySelector(".tip"),hand=w.querySelector(".hand");
  function AR(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d]})}
  function show(){
    var s=steps[i],el=document.querySelector(s[0]);el.scrollIntoView({block:"center",behavior:RM?"auto":"smooth"});
    setTimeout(function(){
      var r=el.getBoundingClientRect(),p=8;hole.style.cssText="left:"+(r.left-p)+"px;top:"+(r.top-p)+"px;width:"+(r.width+p*2)+"px;height:"+(r.height+p*2)+"px";
      tip.querySelector("b").textContent=s[1];tip.querySelector("p").textContent=s[2];tip.querySelector(".dots").innerHTML=steps.map(function(_,j){return '<i class="'+(j===i?"on":"")+'"></i>'}).join("");
      tip.querySelector(".go").textContent=i===steps.length-1?"فهمت ✓":"التالي";
      var th=tip.offsetHeight,below=r.bottom+th+24<innerHeight||r.top-th-24<0;
      tip.style.top=Math.max(10,Math.min(innerHeight-th-10,below?r.bottom+16:r.top-th-16))+"px";tip.className="tip "+(below?"dn":"up");
      var tl=tip.getBoundingClientRect().left,ax=Math.max(24,Math.min(tip.offsetWidth-24,r.left+r.width/2-tl));tip.style.setProperty("--ax",ax+"px");
      hand.style.left=(r.left+Math.min(r.width-36,r.width*.7))+"px";hand.style.top=(r.top+Math.min(r.height*.55,90))+"px";
    },RM?0:420);
  }
  function end(){put("masira.tour","done");w.style.transition="opacity .3s";w.style.opacity=0;setTimeout(function(){w.remove()},300)}
  w.querySelector(".go").onclick=function(){if(++i>=steps.length)end();else show()};
  w.querySelector(".sk").onclick=end;w.onclick=function(e){if(e.target===w||e.target===hole)w.querySelector(".go").click()};
  show();
}

function open(at){
  var st=document.getElementById("msOBcss");if(!st){st=document.createElement("style");st.id="msOBcss";st.textContent=css;document.head.appendChild(st)}
  var ex=document.getElementById("msOB");if(ex)ex.remove();
  (D?Promise.resolve(D):fetch("data/adhan.json").then(function(r){return r.json()}).then(function(d){D=d;return d}).catch(function(){D={cities:[],muezzins:[],marjas:{}};return D}))
  .then(function(){build();requestAnimationFrame(function(){go(at||0)})});
}
window.msOnboard=open;window.msTour=function(i){var st=document.getElementById("msOBcss");if(!st){st=document.createElement("style");st.id="msOBcss";st.textContent=css;document.head.appendChild(st)}tour(i)};
window.msOBgo=function(i){go(i)};
addEventListener("DOMContentLoaded",function(){if(!get(K,""))setTimeout(open,600)});
})();
