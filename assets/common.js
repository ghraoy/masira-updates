/* colour mood: time of day, occasion, chosen colour */
(()=>{try{const s=document.createElement("script");s.src=new URL("mood.js?"+(document.currentScript.src.split("?")[1]||"v=3"),document.currentScript.src).href;document.head.appendChild(s)}catch(e){}})();
/* TRIAL five-tab navigation (dormant unless opened from site/_test/) */
(()=>{try{const s=document.createElement("script");s.src=new URL("nav2.js?v=6",document.currentScript.src).href;document.head.appendChild(s)}catch(e){}})();
/* music and small sounds on every page that loads this file */
(()=>{try{const s=document.createElement("script");s.src=new URL("sound.js?v=2",document.currentScript.src).href;document.head.appendChild(s)}catch(e){}})();
/* Shared helpers: theme switch, figures, book refs. */
(function(){
 const W=window;
 W.$=s=>document.querySelector(s);W.$$=s=>[...document.querySelectorAll(s)];
 W.setTheme=t=>{document.documentElement.dataset.theme=t;const b=document.getElementById("themeB");if(b)b.textContent=t==="day"?"☾":"☀";try{localStorage.setItem("theme2",t)}catch(e){}};
 let th="day";try{th=localStorage.getItem("theme2")||"day"}catch(e){}
 document.documentElement.dataset.theme=th;
 addEventListener("DOMContentLoaded",()=>{W.setTheme(document.documentElement.dataset.theme);const b=document.getElementById("themeB");
  if(b)b.onclick=()=>W.setTheme(document.documentElement.dataset.theme==="day"?"night":"day");W.mountNav();W.Depth.mount()});
 /* one icon navigation for every page (top bar on wide screens, glass tab bar on phones) */
 const IC={home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',figs:'<path d="M12 3l2.6 5.6L21 9.3l-4.6 4.3 1.2 6.2L12 16.8 6.4 19.8l1.2-6.2L3 9.3l6.4-.7z"/>',map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',lib:'<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>',ask:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'};
 const NAV=[["home","home.html","استكشف",/^(home|_main|index|proto-home|husayn|)$/,""],["figs","path.html","رحلتي",/^(path|imam|curriculum)$/,"l"],["map","map.html","الخريطة",/^(map|slider|proto-map)$/,""],["cal","calendar.html","التقويم",/^calendar$/,"l"],["lib","library.html","المكتبة",/^library$/,"r"],["ask","ask.html","المساعد",/^ask$/,"r"]];/* last item: the lowest level that shows the entry */
 W.mountNav=()=>{if(document.querySelector(".inav"))return;const pg=(location.pathname.split("/").pop()||"").replace(/\.html$/,"");
  const h=`<nav class="inav" aria-label="التنقل">${NAV.map(([k,u,l,re,lv])=>`<a href="${u}" class="${re.test(pg)?"on":""}"${lv?` data-lv="${lv}"`:""}${re.test(pg)?' aria-current="page"':""}><svg viewBox="0 0 24 24">${IC[k]}</svg>${l}</a>`).join("")}</nav>`;
  /* the game is one tap away on every page and level (a separate artifact: opens in a new tab) */
  const gw=new URLSearchParams(location.search).get("w"),gg=gw&&W.GAMES&&W.GAMES[gw],gf=gg&&W.figById&&W.figById(gw);
  const g=`<a class="gbtn" href="${gg?gg[0]:W.EXT.game}" target="_blank" rel="noopener" title="${gg&&gf?"اللعبة: "+W.esc(gf.n):"اللعبة: مسيرة الحسين"} (تُفتح في صفحة جديدة)">${W.GAME_ICON}اللعبة</a>`;
  const tb=document.querySelector(".topbar");if(tb){const t=tb.querySelector("#themeB");t?t.insertAdjacentHTML("beforebegin",h+g):tb.insertAdjacentHTML("beforeend",h+g)}
  if(!document.body.dataset.notab)document.body.insertAdjacentHTML("beforeend",`<div class="tabbar gl">${h}</div>`)};
 /* the Fourteen, in order */
 W.FIG=[
  {id:"prophet",n:"النبي محمد",h:"(ص)",short:"النبي",vol:1,img:"medina",st:"ali",years:"53 ق.هـ – 11 هـ",city:"مكة والمدينة"},
  {id:"ali",n:"الإمام علي",h:"(ع)",short:"علي",vol:2,img:"kufa",st:"ali",years:"23 ق.هـ – 40 هـ",city:"المدينة والكوفة"},
  {id:"zahra",n:"السيدة فاطمة الزهراء",h:"(ع)",short:"الزهراء",vol:3,img:"medina2",st:"ali",years:"– 11 هـ",city:"مكة والمدينة"},
  {id:"hasan",n:"الإمام الحسن المجتبى",h:"(ع)",short:"الحسن",vol:4,img:"kufa",st:"hasan",years:"3 – 50 هـ",city:"الكوفة والمدينة"},
  {id:"husayn",n:"الإمام الحسين",h:"(ع)",short:"الحسين",vol:5,img:"camp",st:"husayn",years:"4 – 61 هـ",city:"المدينة وكربلاء"},
  {id:"sajjad",n:"الإمام علي زين العابدين",h:"(ع)",short:"السجاد",vol:6,img:"medina",st:"madrasa",years:"38 – 95 هـ",city:"المدينة"},
  {id:"baqir",n:"الإمام محمد الباقر",h:"(ع)",short:"الباقر",vol:7,img:"medina",st:"madrasa",years:"57 – 114 هـ",city:"المدينة"},
  {id:"sadiq",n:"الإمام جعفر الصادق",h:"(ع)",short:"الصادق",vol:8,img:"medina2",st:"madrasa",years:"83 – 148 هـ",city:"المدينة"},
  {id:"kazim",n:"الإمام موسى الكاظم",h:"(ع)",short:"الكاظم",vol:9,img:"baghdad",st:"kazim",years:"128 – 183 هـ",city:"المدينة وبغداد"},
  {id:"rida",n:"الإمام علي الرضا",h:"(ع)",short:"الرضا",vol:10,img:"merv",st:"rida",years:"148 – 203 هـ",city:"المدينة ومرو وطوس"},
  {id:"jawad",n:"الإمام محمد الجواد",h:"(ع)",short:"الجواد",vol:11,img:"baghdad2",st:"jawad",years:"195 – 220 هـ",city:"المدينة وبغداد"},
  {id:"hadi",n:"الإمام علي الهادي",h:"(ع)",short:"الهادي",vol:12,img:"samarra",st:"end",years:"212 – 254 هـ",city:"المدينة وسامراء"},
  {id:"askari",n:"الإمام الحسن العسكري",h:"(ع)",short:"العسكري",vol:13,img:"samarra",st:"end",years:"232 – 260 هـ",city:"سامراء"},
  {id:"mahdi",n:"الإمام المهدي المنتظر",h:"(عج)",short:"المهدي",vol:14,img:"samarra",st:"end",years:"وُلد 255 هـ",city:"سامراء"}];
 W.figById=id=>W.FIG.find(f=>f.id===id);
 W.N2=(()=>{try{return /\/(_test|trial)\//.test(location.pathname)||sessionStorage.getItem("nav2")==="1"}catch(e){return false}})();
 /* the learner's journey, kept in this browser: steps done per figure, daily streak, points */
 const PK="journey1",STEPS=[["spark","الشرارة","✦"],["story","القصة","◈"],["decide","لو كنت مكانه","⚖"],["witness","الشهادة","❝"],["test","الاختبار","✓"]];
 const today=()=>{const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
 W.Path={STEPS,
  get(){let j={};try{j=JSON.parse(localStorage.getItem(PK)||"{}")}catch(e){}j.done=j.done||{};j.xp=j.xp||0;j.streak=j.streak||0;return j},
  save(j){try{localStorage.setItem(PK,JSON.stringify(j))}catch(e){}},
  stepsDone(id){const j=W.Path.get();return STEPS.map((_,i)=>!!j.done[id+"-"+(i+1)])},
  nextStep(id){const d=W.Path.stepsDone(id);const i=d.indexOf(false);return i<0?0:i+1},
  complete(id,step){const j=W.Path.get(),k=id+"-"+step;let gained=0;
   if(!j.done[k]){j.done[k]=Date.now();gained=step===5?50:20;j.xp+=gained}
   const t=today();if(j.last!==t){const y=new Date();y.setDate(y.getDate()-1);const ys=y.getFullYear()+"-"+(y.getMonth()+1)+"-"+y.getDate();j.streak=j.last===ys?j.streak+1:1;j.last=t}
   j.cur=id;W.Path.save(j);return gained},
  streakAlive(){const j=W.Path.get();if(!j.last)return 0;const y=new Date();y.setDate(y.getDate()-1);const ys=y.getFullYear()+"-"+(y.getMonth()+1)+"-"+y.getDate();return j.last===today()||j.last===ys?j.streak:0}};

 /* source chip: {b,p} -> link to the reader */
 W.BOOKLABEL=b=>b==="sadr"?"الصدر":b==="insan250"?"الخامنئي":(/^aalam(\d+)$/.test(b)?"ج"+(+b.slice(5)):/^rashida\d$/.test(b)?"الإمامة الراشدة ج"+b.slice(7):/^mawsua\d$/.test(b)?"الموسوعة ج"+b.slice(6):b);
 W.POFF={insan250:-1,mawsua1:-8,mawsua4:2,aalam05:-3};W.printed=(b,p)=>p+(W.POFF[b]||0);
 /* «أعلام الهداية» ج٥ has a scanned-page reader (a separate artifact): its citations open the printed page there (1..243) */
 W.READER5_MAX=243;W.inReader=(b,p)=>b==="aalam05"&&W.printed(b,+p)>=1&&W.printed(b,+p)<=W.READER5_MAX;
 W.readerUrl=(b,p)=>W.EXT.reader5+"#p"+W.printed(b,+p);
 W.srcChip=s=>!s||s.p==null?"":W.inReader(s.b,s.p)?`<a class="src rdr" href="${W.readerUrl(s.b,s.p)}" target="_blank" rel="noopener" title="يفتح صورة الصفحة في قارئ الكتاب (صفحة جديدة)">${W.BOOKLABEL(s.b)} ص ${W.printed(s.b,s.p)} ↗</a>`:`<a class="src" href="library.html#b=${s.b}&p=${s.p}" title="افتح الصفحة">${W.BOOKLABEL(s.b)} ص ${W.printed(s.b,s.p)}</a>`;
 W.srcs=a=>(a||[]).slice(0,3).map(W.srcChip).join("");
 W.webChip=w=>!w||!w.u?"":`<a class="src web" href="${String(w.u).replace(/"/g,"%22")}" target="_blank" rel="noopener" title="مصدر خارجي">🌐 ${W.esc(w.n||"مصدر")}</a>`;
 W.webs=a=>(a||[]).map(W.webChip).join("");
 W.esc=t=>String(t??"").replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));

 /* ---- three LEVELS at the entrance of the whole site. They are cumulative and decide what is SHOWN:
        عصارة (e) = the map side only (maps, the game, the challenges);
        متعلّم (l) = that + the full sira (biographies, the five steps, curriculum, cities, calendar);
        باحث (r)  = everything (library, scanned reader, search, assistant, citations).
        Markup: data-lv="l" / data-lv="r" on anything = the lowest level that shows it (CSS in theme.css hides the rest).
        The visitor can change level at any moment from the switch in the header of every page. ---- */
 W.EXT={reader5:"/site/reader/index.html",game:"/site/game-live/index.html",levels:"https://claude.ai/artifact/JoGkREXa3EKLpdSqP9a1sg"};
 /* «لعبة المسرى»: one game per figure (separate artifacts) — [url, stages]; Husayn = the older «مسيرة الحسين» */
 W.GAMES={prophet:["/site/game-prophet/index.html",17],zahra:["/site/game-zahra/index.html",16],ali:["/site/game-ali/index.html",18],hasan:["/site/game-hasan/index.html",16],sajjad:["/site/game-sajjad/index.html",16],baqir:["/site/game-baqir/index.html",16],sadiq:["/site/game-sadiq/index.html",16],kazim:["/site/game-kazim/index.html",16],rida:["/site/game-rida/index.html",16],jawad:["/site/game-jawad/index.html",14],hadi:["/site/game-hadi/index.html",15],askari:["/site/game-askari/index.html",15],mahdi:["/site/game-mahdi/index.html",13],husayn:["/site/game-live/index.html",31]};
 /* the game's name, in ONE place: change it here and every page, card and button follows */
 W.GAME_NAME="لعبة المسرى";
 W.GAME_ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10a5 5 0 0 1 4.9 6l-.8 3.6a2.6 2.6 0 0 1-4.4 1.2L14.4 15H9.6l-2.3 2.8a2.6 2.6 0 0 1-4.4-1.2L2.1 13A5 5 0 0 1 7 7z" fill="currentColor"/><path d="M7.5 9.6v3.2M5.9 11.2h3.2" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><circle cx="16" cy="10.4" r="1" fill="#fff"/><circle cx="17.8" cy="12.4" r="1" fill="#fff"/></svg>';
 W.gameImg=id=>id==="husayn"?"media/husayn/map.jpg":id==="zahra"?"atlas/img/t/hero.jpg":"media/st/"+id+"-0.jpg";
 const DKEY="masira.depth",DK=["e","l","r"],AR=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
 W.DEP={e:{n:"الخلاصة",who:"عصارة",want:"أريد الخلاصة",has:"أهمّ المحطات والخارطة واللعب"},l:{n:"السيرة",who:"متعلّم",want:"أريد أن أتعلّم السيرة",has:"ما سبق + السيرة كاملة"},r:{n:"البحث",who:"باحث",want:"أريد المصادر والتحقيق",has:"كلّ شيء مفتوح"}};
 const LVN={e:"العصارة",l:"المتعلّم",r:"الباحث"};
 W.layIcon=n=>`<span class="lay" data-n="${n}" aria-hidden="true"><i></i><i></i><i></i></span>`;
 let dcur=null;try{const v=localStorage.getItem(DKEY);if(DK.includes(v))dcur=v}catch(e){}
  let mT=0;
 const meter=k=>{let m=document.getElementById("dmeter");if(!m){m=document.createElement("div");m.id="dmeter";m.className="dmeter";m.setAttribute("role","status");document.body.appendChild(m)}
  m.innerHTML=W.layIcon(DK.indexOf(k)+1)+`<span>المستوى ${AR(DK.indexOf(k)+1)} من ٣ · <b>${W.DEP[k].who}</b>: ${W.DEP[k].has}</span>`;void m.offsetWidth;m.classList.add("on");clearTimeout(mT);mT=setTimeout(()=>m.classList.remove("on"),2000)};
 /* the lowest level of each page. A higher page opened by its address just works: on it, things are shown as at that
    page's level (nothing is refused, no banner, no redirect); the visitor's own stored level does not change. */
 const PGLV={research:"r",path:"l",imam:"l",curriculum:"l",calendar:"l",library:"r",ask:"r"};
 const pgl=PGLV[(location.pathname.split("/").pop()||"").replace(/\.html$/,"")]||"e";
 const eff=()=>dcur?DK[Math.max(DK.indexOf(dcur),DK.indexOf(pgl))]:null;
 const show=()=>{const v=eff();if(v)document.documentElement.dataset.depth=v};show();
 /* the friendly line that says what the next level adds */
 W.nextLevelHtml=()=>dcur==="e"?`<div class="nxl gl">${W.layIcon(2)}<span>تريد السيرة كاملة؟ <small>سِيَر الأربعة عشر، الخطوات الخمس، المنهج، المدن والتقويم.</small></span><button type="button" class="btn g" data-setdepth="l">انتقل إلى مستوى المتعلّم</button></div>`
  :dcur==="l"?`<div class="nxl gl">${W.layIcon(3)}<span>تريد المصادر والتحقيق؟ <small>المكتبة، الكتاب مصوّراً، البحث، المساعد، وإحالة كلّ قول إلى صفحته.</small></span><button type="button" class="btn g" data-setdepth="r">انتقل إلى مستوى الباحث</button></div>`:"";
 const paint=()=>{const i=DK.indexOf(dcur);
  document.querySelectorAll(".dsw").forEach(s=>{s.classList.toggle("none",i<0);s.querySelectorAll("button").forEach((b,j)=>{b.setAttribute("aria-checked",j===i?"true":"false");b.tabIndex=j===i||(i<0&&j===0)?0:-1});
   const t=s.querySelector(".dth");if(t)t.style.transform=`translateX(${-100*Math.max(0,i)}%)`});
  W.Depth.apply(document)};
 W.Depth={KEYS:DK,get:()=>dcur,
  /* does the current level show things of level k? (no choice yet = everything) */
  vis:()=>eff(),has:k=>!dcur||DK.indexOf(eff())>=DK.indexOf(k),
  set(k,quiet){if(!DK.includes(k))return;const old=dcur;dcur=k;show();try{localStorage.setItem(DKEY,k)}catch(e){}
   paint();if(old!==k){W.dispatchEvent(new CustomEvent("depthchange",{detail:{depth:k,old}}));if(!quiet)meter(k)}},
  apply(root){const d=dcur;
   root.querySelectorAll("[data-dponly]").forEach(el=>{el.hidden=!(d&&el.dataset.dponly.split(" ").includes(d))});
   root.querySelectorAll("[data-nextlv]").forEach(el=>{el.innerHTML=W.nextLevelHtml()})},
  switchHtml:cls=>`<div class="dsw ${cls||""}" role="radiogroup" aria-label="المستوى"><i class="dth"></i>${DK.map((k,i)=>`<button type="button" role="radio" data-k="${k}" aria-checked="false" title="${W.DEP[k].want}: ${W.DEP[k].has}"><b>${W.layIcon(i+1)}${W.DEP[k].who}</b></button>`).join("")}</div>`,
  mount(){const tb=document.querySelector(".topbar");if(tb&&!tb.querySelector(".dsw")){const t=tb.querySelector(".inav")||tb.querySelector("#themeB");const h=W.Depth.switchHtml("hd");t?t.insertAdjacentHTML("beforebegin",h):tb.insertAdjacentHTML("beforeend",h);tb.classList.add("has-dsw")}
   paint()}};
 document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".dsw button,[data-setdepth]");if(b)W.Depth.set(b.dataset.k||b.dataset.setdepth)});
 document.addEventListener("keydown",e=>{const s=e.target.closest&&e.target.closest(".dsw");if(!s||(e.key!=="ArrowLeft"&&e.key!=="ArrowRight"))return;
  const i=Math.max(0,DK.indexOf(dcur)),n=e.key==="ArrowLeft"?Math.min(2,i+1):Math.max(0,i-1);W.Depth.set(DK[n]);const f=s.querySelector('[aria-checked="true"]');if(f)f.focus()});

 /* ---- a figure in tabs: the fourteen in one strip, then what the site has for this figure at each level ---- */
 const ATLAS={zahra:"atlas/index.html?from=site",husayn:"atlas/index.html?from=site&fig=husayn"};
 W.figUrl=id=>id==="husayn"?"husayn.html":"imam.html?w="+id;
 W.figEntries=id=>{const f=W.figById(id)||W.FIG[0],nx=W.Path.nextStep(id)||1,vv=String(f.vol).padStart(2,"0"),hu=id==="husayn";
  const e=[],l=[],r=[];
  if(hu&&W.N2)e.push({t:"اللعبة: "+W.GAME_NAME,s:"٣١ مرحلة على خارطة تفاعلية بألغازها",u:W.EXT.game,x:1,im:"media/husayn/map.jpg"});
  else if(hu)e.push({t:"اللعبة: مسيرة الحسين",s:"٣١ مرحلة على خارطة تفاعلية بألغازها",u:W.EXT.game,x:1,im:"media/husayn/map.jpg"});
  if(!hu&&W.GAMES[id])e.push({t:"اللعبة: "+W.GAME_NAME,s:AR(W.GAMES[id][1])+" مرحلة على خارطة تفاعلية بألغازها",u:W.GAMES[id][0],x:1,im:W.gameImg(id)});
  e.push({t:"خارطة الأحداث",s:"محطات مصوّرة ومن حول"+(id==="zahra"?"ها":"ه"),u:ATLAS[id]||"atlas/index.html?from=site&fig="+id,im:id==="zahra"?"atlas/img/t/hero.jpg":id==="husayn"?"atlas/img/t/h-hero.jpg":"media/st/"+id+"-0.jpg"});
  e.push({t:"خريطة المسيرة",s:"مدن المسيرة من مكة إلى سامراء",u:"map.html",im:"media/plinth/"+({camp:"karbala",medina2:"medina",baghdad2:"baghdad"}[f.img]||f.img)+".jpg"});
  l.push({t:"السيرة التفصيلية",s:"مراحل حياته ومواقفه ومن حوله",u:`imam.html?w=${id}&nogate=1`,k:"bio"},{t:"الخطوات الخمس",s:`تنفتح بالتدريج · أنت عند الخطوة ${AR(nx)}`,u:`imam.html?w=${id}&focus=${nx}`});
  if(hu)r.push({t:"«أعلام الهداية» ج٥ مصوّراً",s:"صفحات الكتاب مع الفهرس والبحث",u:W.EXT.reader5,x:1,im:"media/husayn/page.jpg"},{t:"نصّ الجزء الخامس",s:"النصّ المستخرج آلياً داخل الموقع",u:"library.html#b=aalam05&p=5"});
  else r.push({t:`«أعلام الهداية» ج${AR(f.vol)}`,s:"الكتاب صفحةً صفحة مع فهرسه",u:`library.html#b=aalam${vv}&p=1`});
  {const q="research.html?w="+id,m="media/research/";r.unshift({t:"مكتب الباحث",s:"كلّ مواضيع سيرت"+(id==="zahra"?"ها":"ه")+" في إطار واحد",u:q,im:m+"desk.jpg"},{t:"حقائق لا تُروى عادة",s:"عشر مختارة، والمزيد متى شئت",u:q+"#gems",im:m+"t-gems.jpg"},{t:"المواضيع الكبرى",s:"السياسة والعلم والمواقف والعبادة وغيرها",u:q+"#topics",im:m+"t-know.jpg"},{t:"الثبوت والخلاف",s:"ما اتّفق عليه الرواة وما اختلفوا فيه",u:q+"#check",im:m+"check.jpg"})}
  r.push({t:"ابحث في الكتب",s:"كلّ نتيجة بصفحتها",u:"library.html#q="+encodeURIComponent(f.short)},{t:"اسأل المساعد",s:"يجيب من الكتب مع الصفحات",u:"ask.html"});
  return{e,l,r}};
 /* cumulative: the entries of the chosen level and of the levels below it */
 W.figShown=id=>{const E=W.figEntries(id),d=W.Depth.vis()||"r";if(d==="r")return[{k:"r",items:E.r.slice(0,4)},{k:"e",items:E.e},{k:"l",items:E.l},{k:"r",items:E.r.slice(4)}];return DK.filter(k=>DK.indexOf(k)<=DK.indexOf(d)).map(k=>({k,items:E[k]}))};
 W.entCard=(x,cur)=>`<a class="fde gl${x.im?" im":""}${x.x?" xl":""}${cur&&x.k===cur?" cur":""}" href="${x.u}"${x.x?' target="_blank" rel="noopener"':""}>${x.im?`<i style="background-image:url(${x.im})"></i>`:""}<span><b>${W.esc(x.t)}${x.x?' <em aria-hidden="true">↗</em>':""}</b><small>${W.esc(x.s||"")}${x.x?" · تُفتح في صفحة جديدة":""}${cur&&x.k===cur?" · أنت هنا":""}</small></span></a>`;
 W.mountFigBar=(el,id,opt)=>{if(!el)return;opt=opt||{};
  const draw=()=>{const G=W.figShown(id);
   el.innerHTML=`<nav class="ftabs" data-lv="l" aria-label="النبي والزهراء والأئمة">${W.FIG.map(f=>`<a href="${W.figUrl(f.id)}"${f.id===id?' aria-current="page"':""}>${W.esc(f.short)}</a>`).join("")}</nav>
   ${opt.tabsOnly?"":`<div class="fdp gl"><div class="fdl">${G.map(g=>g.items.map(x=>W.entCard(x,opt.cur)).join("")).join("")}</div></div>`}`;
   const c=el.querySelector(".ftabs [aria-current]"),w=el.querySelector(".ftabs");if(c&&w){const r=c.getBoundingClientRect(),wr=w.getBoundingClientRect();w.scrollLeft+=r.left+r.width/2-(wr.left+wr.width/2)}};
  draw();addEventListener("depthchange",draw)};
 /* levels by not showing: assets/lvpill.js tags every link to a higher level (same ?v= stamp as this file).
    Written into the document while it is still loading, so nothing higher is painted first. */
 (()=>{const me=document.currentScript;if(!me||!/common\.js/.test(me.src)||W.LvVis)return;const u=me.src.replace(/common\.js/,"lvpill.js");{const n=document.createElement("script");n.src=me.src.replace(/common\.js/,"nudge.js");n.defer=true;document.head.appendChild(n)}
  if(document.readyState==="loading")document.write('<script src="'+u.replace(/"/g,"%22")+'"><\/script>');else{const x=document.createElement("script");x.src=u;document.head.appendChild(x)}})();
})();
