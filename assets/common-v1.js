/* Shared helpers: theme switch, figures, book refs. */
(function(){
 const W=window;
 W.$=s=>document.querySelector(s);W.$$=s=>[...document.querySelectorAll(s)];
 W.setTheme=t=>{document.documentElement.dataset.theme=t;const b=document.getElementById("themeB");if(b)b.textContent=t==="day"?"☾":"☀";try{localStorage.setItem("theme2",t)}catch(e){}};
 let th="day";try{th=localStorage.getItem("theme2")||"day"}catch(e){}
 document.documentElement.dataset.theme=th;
 addEventListener("DOMContentLoaded",()=>{W.setTheme(document.documentElement.dataset.theme);const b=document.getElementById("themeB");
  if(b)b.onclick=()=>W.setTheme(document.documentElement.dataset.theme==="day"?"night":"day");W.mountNav()});
 /* one icon navigation for every page (top bar on wide screens, glass tab bar on phones) */
 const IC={home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',figs:'<path d="M12 3l2.6 5.6L21 9.3l-4.6 4.3 1.2 6.2L12 16.8 6.4 19.8l1.2-6.2L3 9.3l6.4-.7z"/>',map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',lib:'<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>',ask:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'};
 const NAV=[["home","home.html","استكشف",/^(home|_main|index|proto-home|)$/],["figs","path.html","رحلتي",/^(path|imam|curriculum)$/],["map","map.html","الخريطة",/^(map|slider|proto-map)$/],["cal","calendar.html","التقويم",/^calendar$/],["lib","library.html","المكتبة",/^library$/],["ask","ask.html","المساعد",/^ask$/]];
 W.mountNav=()=>{if(document.querySelector(".inav"))return;const pg=(location.pathname.split("/").pop()||"").replace(/\.html$/,"");
  const h=`<nav class="inav" aria-label="التنقل">${NAV.map(([k,u,l,re])=>`<a href="${u}" class="${re.test(pg)?"on":""}"${re.test(pg)?' aria-current="page"':""}><svg viewBox="0 0 24 24">${IC[k]}</svg>${l}</a>`).join("")}</nav>`;
  const tb=document.querySelector(".topbar");if(tb){const t=tb.querySelector("#themeB");t?t.insertAdjacentHTML("beforebegin",h):tb.insertAdjacentHTML("beforeend",h)}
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
 W.POFF={insan250:-1,mawsua1:-8,mawsua4:2};W.printed=(b,p)=>p+(W.POFF[b]||0);
 W.srcChip=s=>!s||s.p==null?"":`<a class="src" href="library.html#b=${s.b}&p=${s.p}" title="افتح الصفحة">${W.BOOKLABEL(s.b)} ص ${W.printed(s.b,s.p)}</a>`;
 W.srcs=a=>(a||[]).slice(0,3).map(W.srcChip).join("");
 W.webChip=w=>!w||!w.u?"":`<a class="src web" href="${String(w.u).replace(/"/g,"%22")}" target="_blank" rel="noopener" title="مصدر خارجي">🌐 ${W.esc(w.n||"مصدر")}</a>`;
 W.webs=a=>(a||[]).map(W.webChip).join("");
 W.esc=t=>String(t??"").replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
})();
