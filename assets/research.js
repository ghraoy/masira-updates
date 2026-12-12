/* «مكتب الباحث» (research.html?w=<id>#<section>/<item>). Data: data/research/<id>.json from pipeline/build_research.py */
(function(){
const $=s=>document.querySelector(s),E=W=>String(W??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const P=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const V=[["home","نظرة عامة","","M4 11l8-7 8 7v9h-5v-6H9v6H4z"],
 ["gems","مختارات","حقائق لا تُروى عادة","M12 3l2.6 5.6 6 .8-4.400 4.200 1.100 6L12 16.800 6.700 19.600l1.100-6L3.400 9.400l6-.8z"],
 ["topics","المواضيع","كلّ ما قيل في الموضوع","M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"],
 ["time","الأحداث","بالتسلسل الزمني","M5 4v16M5 7h9M5 13h13M5 19h7"],
 ["people","الأشخاص","من عاش معه ومن واجهه","M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.6-4 3-6 6.5-6s6 2 6.5 6M16 5a3 3 0 0 1 0 6M18 14c2 .7 3.2 2.7 3.5 6"],
 ["acts","المواقف","مواقفه وملامح شخصيته","M12 3v18M6 7h12l3 5-3 0M6 7l-3 5h6z"],
 ["words","الأقوال","كلامه بحسب الموضوع","M5 17c2 0 4-2 4-6V7H4v5h3M15 17c2 0 4-2 4-6V7h-5v5h3"],
 ["study","الأبحاث","مقالات وقراءات وأسئلة","M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14"],
 ["check","الثبوت والخلاف","درجة كلّ خبر ومسائل الخلاف","M12 4v16M7 20h10M5 8h14M5 8l-2.5 6h5zM19 8l-2.5 6h5z"],
 ["terms","معارف","مصطلحات وفوائد وأيام","M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.900V15.500h7v-1.600A6 6 0 0 0 12 3z"],
 ["books","الكتب","فصول سيرته ومصادرها","M5 4h4v16H5zM10 4h4v16h-4zM15.5 5l3.8-1 2 15-3.8 1z"]];
/* the large subjects: id -> name, one line. Views «t-<id>». */
const TP=[["power","السلطة والسياسة","كيف واجه الحكّام"],["know","العلم والمناظرة","مدرسته وحواره مع خصومه"],["war","الثورات والحروب","السيف والموقف منه"],["imama","الإمامة والنصّ","الوصيّة والدليل عليها"],["soul","العبادة والأخلاق","كيف عبد الله وعامل الناس"],["folk","الشيعة والأصحاب","من حملوا علمه"],["life","حياته وأسرته","بيته وأهله"],["death","الشهادة والرحيل","آخر أيامه"],["age","أحداث عصره","ما جرى في زمانه"]],
 TI=c=>`media/research/t-${c}.jpg`,TV=v=>v.startsWith("t-")?v.slice(2):"",inT=c=>D.items.filter(x=>x.c&&x.c.includes(c)&&x.v!=="people");
const VN=Object.fromEntries([...V.map(v=>[v[0],v[1]]),...TP.map(t=>["t-"+t[0],t[1]])]),CVR=v=>`media/research/${v}.jpg`;
const FI=window.FIG,fig=id=>FI.find(f=>f.id===id);
const DATA={},ATL={};let D,S={w:"",v:"home",i:""},F={},CUR=[],LIM={},depth=0,q="",all=false;
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let NB=get("masira.desk",{});   /* the researcher's notebook: {"<fig>|<title>":{w,v,t,n,s}} */
const key=x=>S.w+"|"+x.v+"|"+x.t;
const yr=y=>y<0?`${-y}<small>ق.هـ</small>`:`${y}<small>هـ</small>`,yt=y=>y<0?`${-y} ق.هـ`:`${y} هـ`;
const pl=t=>String(t||"").replace(/[ً-ْٰـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي");
const chip=s=>window.srcChip({b:s[0],p:s[1]}),srcs=a=>a&&a.length?`<div class="srcs">${a.map(chip).join("")}</div>`:"";
const BK=b=>/^aalam/.test(b)?`أعلام الهداية، ج${+b.slice(5)}`:/^mawsua/.test(b)?`موسوعة التاريخ الإسلامي، ج${b.slice(6)}`:/^rashida/.test(b)?`الإمامة الراشدة، ج${b.slice(7)}`:b==="sadr"?"الشهيد الصدر، أئمة أهل البيت ودورهم في تحصين الرسالة الإسلامية":"السيد الخامنئي، إنسان بعمر 250 سنة";
const ft=t=>{const N=+D.vol.slice(5);return E(t).replace(/\((?:ج\s?(\d+)\s?)?ص\s?(\d+)([^)]*)\)/g,(m,v,p)=>`<a class="src" href="library.html#b=aalam${String(v||N).padStart(2,"0")}&p=${p}">${m.slice(1,-1)}</a>`)};
const para=t=>`<div class="read">${String(t||"").split(/\n+/).filter(Boolean).map(x=>`<p>${ft(x)}</p>`).join("")}</div>`;
const lv=n=>n?`<span class="lv" data-n="${n}" title="${["","رواية مفردة أو مختلف فيها","مشهور","متّفق عليه"][n]}"><i></i><i></i><i></i></span>`:"";
/* a station's picture is a file, or «@n»: kept inside the map's data (atlas/data-<id>.js) and fetched once when needed */
const pic=(im,cls)=>im?im[0]==="@"?`<i class="im ${cls||""}" data-at="${im.slice(1)}"></i>`:`<i class="im ${cls||""}" style="background-image:url('${im}')"></i>`:"";
function paint(){const n=document.querySelectorAll("[data-at]");if(!n.length)return;const w=S.w;
 if(!ATL[w]){if(ATL[w]===undefined){ATL[w]=null;const s=document.createElement("script");s.src=`atlas/data-${w}.js`;s.onload=()=>{ATL[w]=window.ATLAS;paint()};document.head.appendChild(s)}return}
 const io=paint.io||(paint.io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;io.unobserve(t);const a=ATL[S.w],v=a&&a.events[+t.dataset.at];if(v)t.style.backgroundImage=`url("${v.img}")`;t.removeAttribute("data-at")}),{rootMargin:"300px"}));
 n.forEach(t=>io.observe(t))}
const by=v=>D.items.filter(x=>x.v===v),item=i=>D.items.find(x=>x.i===i);

/* ---------- lists ---------- */
const card=(x,s)=>`<button class="cd" data-i="${x.i}">${pic(x.im)}<span><small>${E(s||x.k||x.g||"")}</small><b>${E(x.t)}</b></span></button>`;
const rowOf=x=>{const say=x.v==="words",sv=NB[key(x)];
 const a=x.v==="people"?`<span class="av">${E(x.t.replace(/^(السيدة|الإمام|أبو|أم|ابن|عبد)\s+/,"")[0])}</span>`:"";
 const sub=x.v==="people"?x.k:x.v==="books"||x.v==="terms"?x.k:x.v==="words"?x.k:"";
 if(x.go)return`<a class="row" href="library.html#b=${x.s[0][0]}&p=${x.s[0][1]}"><span class="tx"><b>${E(x.t)}</b>${sub?`<small>${E(sub)}</small>`:""}</span><span class="muted">‹</span></a>`;
 return`<button class="row${say?" say":""}${S.i===x.i?" sel":""}" data-i="${x.i}">${a}<span class="tx"><b>${E(x.t)}${lv(x.lv)}${sv?" ★":""}</b>${sub?`<small>${E(sub)}</small>`:""}${x.x&&!say&&x.v!=="check"&&x.v!=="people"?`<p>${E(x.x)}</p>`:""}</span></button>`};
const chips=(a,on,k)=>a.map(([id,n,c])=>`<button data-${k}="${E(id)}" class="${on===id?"on":""}" aria-pressed="${on===id}">${E(n)}${c!=null?`<em>${c}</em>`:""}</button>`).join("");

/* ---------- the chosen rarities: ten, then as many more as the reader asks for ---------- */
let GN=get("masira.gems",{});const gemsOn=()=>by("gems").slice(0,GN[S.w]||10),gcat=x=>(x.c&&x.c[0])||"know";
const gmore=()=>{const all=by("gems").length,n=gemsOn().length,l=all-n;return`<div class="gmore">${l>0?`<p>بقي ${l} حقيقة أخرى، أظهر منها ما شئت</p><div>${[10,20,30].filter(k=>k<l||k-l<10&&k-l>=0).map(k=>`<button data-gm="${Math.min(all,n+k)}">＋ ${Math.min(k,l)} أخرى</button>`).join("")}</div>`:""}${n>10?`<button class="less" data-gm="10">أبقِ العشر الأولى فقط</button>`:""}</div>`};
const gem=(x,n)=>`<details class="gem" style="--d:${n%10*35}ms"><summary><i class="im" style="background-image:url(${TI(gcat(x))})"></i><span><small>${n+1} · ${E(VN["t-"+gcat(x)])}</small><b>${E(x.t)}${NB[key(x)]?" ★":""}</b></span><em aria-hidden="true"></em></summary><div class="gx">${para(x.x)}${srcs(x.s)}<button class="gop" data-i="${x.i}">احفظها أو اقرأ ما يتّصل بها ←</button></div></details>`;
function gems(){CUR=gemsOn();return`<div class="ghead"><i class="im" style="background-image:url(media/research/t-gems.jpg)"></i><div><h1>حقائق لا تُروى عادة</h1><p>من سيرة ${E(fig(S.w).n)} ${E(fig(S.w).h)} · اضغط على العنوان لتقرأها</p></div></div><div class="gl2">${CUR.map(gem).join("")}</div>${gmore()}`}
/* ---------- subjects ---------- */
const tile=(v,im,n,b,s)=>`<button class="tile" data-v="${v}"><i class="im" style="background-image:url(${im})"></i><span><b>${b}</b><small>${s}</small><em>${n}</em></span></button>`;
const topicTiles=()=>TP.map(t=>[t,inT(t[0]).length]).filter(z=>z[1]).map(([t,n])=>tile("t-"+t[0],TI(t[0]),n,t[1],t[2])).join("");
const topics=()=>`<h2 class="h">المواضيع الكبرى <small>كلّ موضوع يجمع أحداثه وأبحاثه ومواقفه وأقواله</small></h2><div class="tiles">${topicTiles()}</div>`;
function topic(c){const t=TP.find(z=>z[0]===c),A=inT(c),top=F.tp||"",O=["study","check","gems","acts","time","words"],G=O.map(v=>[v,A.filter(x=>x.v===v)]).filter(g=>g[1].length);
 CUR=[];let h="";
 G.filter(g=>!top||g[0]===top).forEach(([v,L])=>{const lim=top||LIM["t-"+c+v]?1e9:v==="time"?8:5;CUR.push(...L);
  h+=`<h2 class="h">${VN[v]} <small>${L.length}</small></h2>`+(v==="study"&&L.some(x=>x.im)?`<div class="sl">${L.filter(x=>x.im).map(x=>card(x)).join("")}</div>`:"");
  const R=v==="study"?L.filter(x=>!x.im):L;if(R.length)h+=`<div class="rows" style="margin-top:8px">${R.slice(0,lim).map(rowOf).join("")}</div>${R.length>lim?`<button class="more" data-more="t-${c}${v}">أظهر الباقي: ${R.length-lim}</button>`:""}`});
 return`<div class="ghead"><i class="im" style="background-image:url(${TI(c)})"></i><div><h1>${t[1]}</h1><p>${E(t[2])} · ${A.length} مادّة</p></div></div><div class="hs chips">${chips([["","الكلّ",A.length],...G.map(g=>[g[0],VN[g[0]],g[1].length])],top,"tp")}</div>${h}`}

function home(){const ev=by("time"),M=ev.filter(x=>x.im),f=fig(S.w),AR=by("study").filter(x=>x.im),G=by("gems").slice(0,10);
 return`<div class="hero soft">${`<i class="im" style="background-image:url(media/research/desk.jpg)"></i>`}<p>${E(D.eras[0]&&D.eras.length+" مراحل · ")}${yt(D.span[0])} – ${S.w==="mahdi"?"حيّ غائب":yt(D.span[1])}</p><h1>${E(f.n)} ${E(f.h)}</h1><p>${D.items.length} مادّة مرتّبة بالتاريخ والموضوع، مع صفحات مصادرها</p></div>
 ${G.length?`<h2 class="h">عشر حقائق لا تُروى عادة</h2><div class="sl">${G.map((x,n)=>`<button class="cd gc" data-i="${x.i}">${pic(TI(gcat(x)))}<em>${n+1}</em><span><small>${E(VN["t-"+gcat(x)])}</small><b>${E(x.t)}</b><p>${E(x.x)}</p></span></button>`).join("")}</div><button class="more" data-v="gems">${by("gems").length>10?`افتحها كلّها، وأظهر ${by("gems").length-10} أخرى إن شئت`:"افتحها كلّها"}</button>`:""}
 <h2 class="h">المواضيع الكبرى</h2><div class="tiles">${topicTiles()}</div>
 ${AR.length?`<h2 class="h">مقالات معمّقة <small>${AR.length}</small></h2><div class="sl">${AR.map(x=>card(x)).join("")}</div>`:""}
 <h2 class="h">تصفّح بحسب النوع</h2><div class="tiles">${V.filter(v=>!/home|gems|topics|books/.test(v[0])).map(v=>tile(v[0],CVR(v[0]),by(v[0]).length,v[1],v[2])).join("")}</div>
 <h2 class="h">مراحل حياته</h2><div class="sl">${D.eras.map((e,n)=>`<button class="cd" data-era="${n}"><span><small>${E(e[2])}</small><b>${E(e[1])}</b><p>${E(e[3])}</p></span></button>`).join("")}</div>
 <h2 class="h">محطّات مصوّرة <small>${M.length}</small></h2><div class="sl">${M.map(x=>card(x)).join("")}</div>
 <h2 class="h">بطاقته</h2><dl class="facts">${D.facts.map(a=>`<dt>${E(a[0])}</dt><dd>${E(a[1])}</dd>`).join("")}</dl>
 ${D.intro?`<h2 class="h">سيرته في سطور</h2>${para(D.intro)}${srcs(D.introS)}`:""}
 <h2 class="h">الكتب والمكتبة</h2><div class="rows"><button class="row" data-v="books"><span class="tx"><b>فصوله في الكتب ومصادرها</b><small>${by("books").length} فصلاً ومصدراً</small></span></button><a class="row" href="library.html"><span class="tx"><b>المكتبة</b><small>اقرأ الكتب صفحةً صفحة</small></span></a><a class="row" href="ask.html"><span class="tx"><b>المساعد</b><small>يجيب من الكتب مع الصفحات</small></span></a></div>`}

const bins=()=>{const ys=by("time").filter(x=>x.y!=null).map(x=>x.y);return[Math.min(...ys),Math.max(...ys)]};
function time(){const ev=by("time"),[a,b]=bins(),t=F.time||(F.time={a,b,c:"",p:"",m:false});
 const n=Math.min(44,b-a+1),st=(b-a+1)/n,h=Array(n).fill(0);ev.forEach(x=>{if(x.y!=null)h[Math.min(n-1,Math.floor((x.y-a)/st))]++});const mx=Math.max(...h);
 const places=[...new Set(ev.map(x=>x.pl).filter(Boolean))];
 return`<div class="tl"><div class="top"><span>من <b id="ya">${yt(t.a)}</b> إلى <b id="yb">${yt(t.b)}</b></span><button data-reset>كلّ السنوات</button></div>
  <div class="hist" aria-hidden="true">${h.map((c,j)=>`<i data-y="${a+Math.floor(j*st)}" style="height:${c?14+86*c/mx:4}%"></i>`).join("")}</div>
  <div class="rg"><input type="range" id="ra" min="${a}" max="${b}" value="${t.a}" aria-label="من سنة"><input type="range" id="rb" min="${a}" max="${b}" value="${t.b}" aria-label="إلى سنة"></div></div>
 <div class="sl" style="margin-top:10px">${D.eras.map((e,j)=>`<button class="cd" data-era="${j}"><span><small>${E(e[2])}</small><b>${E(e[1])}</b></span></button>`).join("")}</div>
 <div class="hs chips" id="tchips"></div><div id="evs"></div>`}
const eraOf=x=>{let r=-1;D.eras.forEach((e,j)=>{if(e[0]!=null&&x.y!=null&&x.y>=e[0])r=j});return r};
/* one year may open a new stage: the stage whose first year is this one wins */
function evs(){const t=F.time,ev=by("time"),full=(()=>{const[a,b]=bins();return t.a===a&&t.b===b})();
 const base=ev.filter(x=>(x.y==null?full:x.y>=t.a&&x.y<=t.b)&&(!t.p||x.pl===t.p)&&(!t.m||x.m));
 CUR=base.filter(x=>!t.c||x.c.includes(t.c));
 const cs=D.cats.map(c=>[c[0],c[1],base.filter(x=>x.c.includes(c[0])).length]).filter(c=>c[2]),places=[...new Set(ev.map(x=>x.pl).filter(Boolean))];
 const tc=$("#tchips"),sx=tc.scrollLeft;
 tc.innerHTML=chips([["","الكلّ",base.length]],t.c,"c")+`<button data-m class="${t.m?"on":""}" aria-pressed="${t.m}">المصوّرة فقط</button><select id="selp" aria-label="المكان" class="${t.p?"on":""}"><option value="">كلّ الأماكن</option>${places.map(p=>`<option${p===t.p?" selected":""}>${p}</option>`).join("")}</select>`+chips(cs,t.c,"c");tc.scrollLeft=sx;
 let h="",le=-2,ly=null;
 CUR.forEach(x=>{const r=eraOf(x);if(r!==le){le=r;ly=null;const e=D.eras[r];h+=e?`<div class="era"><small>${E(e[2])}</small><b>${E(e[1])}</b></div>`:x.y==null?`<div class="era"><b>بلا تاريخ محدّد</b></div>`:`<div class="era"><b>قبل ولادته</b></div>`}
  const show=x.y!=null&&x.y!==ly;ly=x.y;
  h+=`<button class="ev${x.m?" m":""}${S.i===x.i?" sel":""}" data-i="${x.i}"><span class="y">${show?(x.ap?"<small>نحو</small>":"")+yr(x.y):""}</span><span class="bx">${pic(x.im)}<span class="tx"><small>${E(x.k)}</small><b>${E(x.t)}${lv(x.lv)}${NB[key(x)]?" ★":""}</b></span></span></button>`});
 $("#evs").innerHTML=h||`<p class="empty">لا أحداث في هذا الاختيار.<br><button class="more" data-reset>أظهر كلّ الأحداث</button></p>`;
 document.querySelectorAll(".hist i").forEach(i=>i.classList.toggle("on",+i.dataset.y>=t.a-1&&+i.dataset.y<=t.b));
 $("#ya").textContent=yt(t.a);$("#yb").textContent=yt(t.b);paint()}

function groups(v){const A=by(v),G=[...new Set(A.map(x=>x.g))],on=F[v]||"";
 CUR=A.filter(x=>!on||x.g===on);
 let h=G.length>1?`<div class="hs chips">${chips([["","الكلّ",A.length],...G.map(g=>[g,g,A.filter(x=>x.g===g).length])],on,"g")}</div>`:"";
 G.filter(g=>!on||g===on).forEach(g=>{const L=A.filter(x=>x.g===g),lim=on||LIM[v+g]?1e9:v==="study"||v==="check"||v==="people"?20:6;
  h+=`<h2 class="h">${E(g)} <small>${L.length}</small></h2>`;
  h+=L[0].im?`<div class="sl">${L.map(x=>card(x)).join("")}</div>`:`<div class="rows">${L.slice(0,lim).map(rowOf).join("")}</div>${L.length>lim?`<button class="more" data-more="${E(v+g)}">أظهر الباقي: ${L.length-lim}</button>`:""}`});
 return h}

/* ---------- search: his whole file, or all fourteen ---------- */
const txt=x=>x._t||(x._t=pl([x.t,x.k,x.x,x.g,...(x.p||[]),...(x.b||[]).map(b=>[b.h,b.t,...(b.l||[]),...(b.q||[]).map(z=>z[0]+" "+z[1])].join(" "))].join(" ")));
function snip(x,w){const full=[x.x,...(x.b||[]).map(b=>[b.t,...(b.l||[]),...(b.q||[]).map(z=>z[0]+" "+z[1])].filter(Boolean).join(" "))].filter(Boolean).join(" ");
 let s="",ix=[];for(let i=0;i<full.length;i++){const c=pl(full[i]);if(c){s+=c;ix.push(i)}}
 const at=s.indexOf(w);if(at<0)return"";const a=ix[Math.max(0,at-40)],m=ix[at],e=(ix[at+w.length-1]||m)+1;return"…"+E(full.slice(a,m))+"<mark>"+E(full.slice(m,e))+"</mark>"+E(full.slice(e,e+60))+"…"}
async function find(){const ws=pl(q).trim().split(/\s+/).filter(Boolean),el=$("#list");if(!ws.length){el.innerHTML=`<div class="sw">${swB()}</div><p class="empty">اكتب كلمة أو اسماً أو سنة.<br>البحث لا يتأثّر بالتشكيل ولا بالهمزات.</p>`;CUR=[];return}
 const ids=all?FI.map(f=>f.id):[S.w];if(all){el.innerHTML=`<p class="empty">أبحث في سيرة الأربعة عشر…</p>`;await Promise.all(ids.map(load));if(!finding())return}
 let n=0,h="";CUR=[];
 ids.forEach(w=>{const R=DATA[w].items.filter(x=>{const t=txt(x);return ws.every(p=>t.includes(p))}).sort((a,b)=>(pl(b.t).includes(ws[0])?1:0)-(pl(a.t).includes(ws[0])?1:0));if(!R.length)return;n+=R.length;
  if(!all)CUR=R;
  const G=all?[[fig(w).n+" "+fig(w).h,R]]:V.slice(1).map(v=>[v[1],R.filter(x=>x.v===v[0])]).filter(g=>g[1].length);
  G.forEach(([g,L])=>{h+=`<h2 class="h">${E(g)} <small>${L.length}</small></h2><div class="rows">${L.slice(0,all?8:30).map(x=>`<button class="row" data-w="${w}" data-i="${x.i}"><span class="tx"><small>${all?VN[x.v]+(x.k?" · ":""):""}${E(x.k||"")}</small><b>${E(x.t)}</b><p>${snip(x,ws[0])}</p></span></button>`).join("")}</div>${all&&L.length>8?`<button class="more" data-allin="${w}">كلّ النتائج عنده: ${L.length}</button>`:""}`})});
 el.innerHTML=`<div class="sw">${swB()}</div>`+(n?`<h2 class="h"><small>${n} نتيجة</small></h2>`+h:`<p class="empty">لا نتيجة لـ«${E(q)}»${all?".":" هنا. جرّب «كلّ المعصومين»."}</p>`)}
const swB=()=>`<button data-all="0" class="${all?"":"on"}">${E(fig(S.w).short)} فقط</button><button data-all="1" class="${all?"on":""}">كلّ المعصومين</button>`;
const finding=()=>$("#app").classList.contains("finding");
function findOn(){$("#app").classList.add("finding");$("#frame").classList.remove("open");$("#q").focus();find()}
function findOff(){$("#app").classList.remove("finding");$("#q").value=q="";all=false}

/* ---------- notebook ---------- */
function notebook(){const L=Object.values(NB);
 return`<h2 class="h">دفتر الباحث <small>${L.length}</small></h2>`+(L.length?`<div class="rows">${L.map(n=>`<button class="row" data-w="${n.w}" data-nb="${E(n.k)}"><span class="tx"><small>${E(fig(n.w).n)} · ${VN[n.v]}</small><b>${E(n.t)}</b>${n.n?`<p>${E(n.n)}</p>`:""}</span></button>`).join("")}</div><button class="more" data-copyall>انسخ الدفتر كلّه مع مصادره</button>`:`<p class="empty">لم تحفظ شيئاً بعد.<br>افتح أيّ مادّة واضغط العلامة أعلاها لتُحفظ هنا مع ملاحظتك.</p>`)}

/* ---------- one item ---------- */
const cite=x=>`${x.t}\n${[x.k,x.x,...(x.b||[]).filter(b=>b.t||b.l).map(b=>b.h+": "+(b.t||b.l.join("؛ ")))].filter(Boolean).join("\n")}\nالمصدر: ${(x.s||[]).map(s=>BK(s[0])+"، ص "+window.printed(s[0],s[1])).join("؛ ")||"—"}`;
function detail(x){const n=CUR.findIndex(z=>z.i===x.i),sv=NB[key(x)],cat=x.v==="time"?x.c.map(c=>(D.cats.find(z=>z[0]===c)||[])[1]).filter(Boolean):[];
 const blk=b=>`<h3>${E(b.h)}</h3>${b.q?b.q.map(z=>`<details><summary>${E(z[0])}</summary><div>${para(z[1])}${srcs(z[2])}</div></details>`).join(""):b.l?`<ul>${b.l.map(l=>`<li>${ft(l)}</li>`).join("")}</ul>`:para(b.t)}${srcs(b.s)}`;
 const seen=x.v==="people"?by("time").filter(e=>(e.p||[]).includes(x.t)):[],rel=(x.r||[]).map(item).filter(z=>z&&!seen.includes(z)&&!(x.p||[]).includes(z.t));
 const who=(x.p||[]).map(p=>D.items.find(z=>z.v==="people"&&z.t===p)).filter(Boolean);
 return`<div class="dtop"><button class="ic2 bk" data-x aria-label="رجوع إلى القائمة">${P("M9 5l7 7-7 7")}</button><span class="st"><button class="ic2" data-step="-1" ${n>0?"":"disabled"} aria-label="السابق">${P("M6 15l6-6 6 6")}</button><span class="sp">${n>=0?`${n+1} من ${CUR.length}`:VN[x.v]}</span><button class="ic2" data-step="1" ${n>=0&&n<CUR.length-1?"":"disabled"} aria-label="التالي">${P("M6 9l6 6 6-6")}</button></span><button class="ic2" data-copy aria-label="نسخ مع المصدر">${P("M9 9h11v11H9zM5 15H4V4h11v1")}</button><button class="ic2${sv?" on":""}" data-save aria-label="حفظ في الدفتر">${P("M6 3.500h12v17l-6-4.2-6 4.200z")}</button></div>
 ${pic(x.im||(x.v==="gems"?TI(gcat(x)):""),"dim")}<div class="din"><div class="k">${E(x.ap&&x.y!=null?x.k+" (نحو "+yt(x.y)+")":x.k||x.g||VN[x.v])}</div><h2>${E(x.t)}</h2>
 ${cat.length||x.pl||x.lv?`<div class="pills">${cat.map(c=>`<span>${E(c)}</span>`).join("")}${x.pl?`<button data-place="${x.pl}">${x.pl}: كلّ أحداثه هنا</button>`:""}${x.lv?`<span>${["","رواية مفردة أو مختلف فيها","مشهور بروايات متعدّدة","يتّفق عليه الرواة"][x.lv]}${lv(x.lv)}</span>`:""}</div>`:""}
 ${x.f?`<dl class="facts">${x.f.map(a=>`<dt>${E(a[0])}</dt><dd>${E(a[1])}</dd>`).join("")}</dl>`:""}
 ${x.x&&!(x.v==="words"&&x.x===x.t)?para(x.x):""}${x.lvn?`<h3>درجة الثبوت</h3>${para(x.lvn)}`:""}${srcs(x.s)}
 ${(x.b||[]).map(blk).join("")}
 ${who.length?`<h3>الأشخاص في هذا الحدث</h3><div class="pills">${who.map(p=>`<button data-i="${p.i}">${E(p.t)}</button>`).join("")}</div>`:""}
 ${seen.length?`<h3>أحداث حضر فيها</h3><div class="sl" style="margin:0 -18px;padding:2px 18px 6px">${seen.map(e=>card(e)).join("")}</div>`:""}
 ${rel.length?`<h3>متّصل بهذا</h3><div class="sl" style="margin:0 -18px;padding:2px 18px 6px">${rel.map(e=>card(e,VN[e.v])).join("")}</div>`:""}
 <h3>ملاحظتي</h3><textarea class="note" id="note" placeholder="اكتب ملاحظتك، وتُحفظ على جهازك">${E(sv&&sv.n||"")}</textarea></div>`}

/* ---------- drawing and moving ---------- */
const SC={};
function draw(){const L=$("#list"),fr=$("#frame");fr.dataset.v=S.v;
 document.querySelectorAll("#rail [data-v]").forEach(b=>{const on=b.dataset.v===(TV(S.v)?"topics":S.v);b.setAttribute("aria-selected",on);if(on)b.scrollIntoView({block:"nearest",inline:"center"})});
 L.style.animation="none";void L.offsetWidth;L.style.animation="";
 CUR=[];if(S.v==="home")L.innerHTML=home();else if(S.v==="time"){L.innerHTML=time();evs()}else if(S.v==="book")L.innerHTML=notebook();else if(S.v==="gems")L.innerHTML=gems();else if(S.v==="topics")L.innerHTML=topics();else if(TV(S.v))L.innerHTML=topic(TV(S.v));else L.innerHTML=groups(S.v);
 L.scrollTop=SC[S.w+S.v]||0;paint()}
function open(){const x=S.i&&item(S.i),d=$("#det"),fr=$("#frame");
 fr.classList.toggle("open",!!x);document.querySelectorAll(".sel").forEach(e=>e.classList.remove("sel"));
 if(!x){if(fr.dataset.v!=="home")d.innerHTML=`<div class="hint">اختر أيّ مادّة من القائمة<br>لتظهر تفاصيلها ومصادرها هنا</div>`;return}
 d.innerHTML=detail(x);d.scrollTop=0;const r=document.querySelector(`#list .ev[data-i="${x.i}"],#list .row[data-i="${x.i}"]`);if(r){r.classList.add("sel");r.scrollIntoView({block:"nearest"})}paint()}
const url=()=>`${location.pathname}?w=${S.w}#${S.v}${S.i?"/"+S.i:""}`;
function nav(n,rep){const pv=S.v,pw=S.w;$("#list").scrollTop&&(SC[pw+pv]=$("#list").scrollTop);Object.assign(S,n);
 if(rep)history.replaceState({d:depth},"",url());else history.pushState({d:++depth},"",url());
 if(pw!==S.w)return boot();if(pv!==S.v){F.tp="";draw()}open()}
function read(){const u=new URLSearchParams(location.search),h=location.hash.slice(1).split("/");let w=u.get("w");
 if(!fig(w))w=get("masira.deskw","")||"sadiq";if(!fig(w))w="sadiq";
 return{w,v:h[0]==="book"||VN[h[0]]?h[0]:"home",i:h[1]||""}}
const load=w=>DATA[w]?Promise.resolve(DATA[w]):fetch(`data/research/${w}.json`).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>DATA[w]=d);
async function boot(){const f=fig(S.w);put("masira.deskw",S.w);$("#hT").textContent=f.n+" "+f.h;document.title="مكتب الباحث · "+f.n;F={};LIM={};$("#q").placeholder="ابحث في سيرة "+f.short;
 document.querySelectorAll("#figs button").forEach(b=>{const on=b.dataset.w===S.w;on?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current");if(on)b.scrollIntoView({block:"nearest",inline:"center"})});
 try{D=await load(S.w)}catch(e){$("#list").innerHTML=`<p class="empty">تعذّر تحميل المادّة. تأكّد من الاتصال.<br><button class="more" onclick="location.reload()">أعد المحاولة</button></p>`;return}
 $("#rail").innerHTML=V.map(v=>`<button role="tab" data-v="${v[0]}">${P(v[3])}${v[1]}${/home|topics/.test(v[0])?"":`<em>${by(v[0]).length}</em>`}</button>`).join("");
 draw();open()}
const toast=t=>{const e=document.createElement("div");e.className="toast";e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),1900)};
const copy=t=>navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t).then(()=>toast("نُسخ مع مصادره"),()=>old(t)):old(t);
const old=t=>{const a=document.createElement("textarea");a.value=t;document.body.append(a);a.select();let ok=false;try{ok=document.execCommand("copy")}catch(e){}a.remove();toast(ok?"نُسخ مع مصادره":"تعذّر النسخ")};
function keep(x,n){const k=key(x);NB[k]={k,w:S.w,v:x.v,t:x.t,n:n??(NB[k]&&NB[k].n)??"",s:cite(x)};put("masira.desk",NB)}

$("#figs").innerHTML=FI.map(f=>`<button data-w="${f.id}">${E(f.short)}</button>`).join("");
$("#figs").onclick=e=>{const b=e.target.closest("[data-w]");if(!b||b.dataset.w===S.w)return;findOff();nav({w:b.dataset.w,i:""})};
$("#rail").onclick=e=>{const b=e.target.closest("[data-v]");if(!b)return;const was=finding();findOff();if(b.dataset.v===S.v&&!S.i){if(was)draw();else $("#list").scrollTo({top:0,behavior:"smooth"});return}nav({v:b.dataset.v,i:""},S.v===b.dataset.v);if(was)draw()};
$("#bBack").onclick=()=>{if(finding()&&!S.i){findOff();draw();open();return}if(depth>0)history.back();else if(S.i)nav({i:""},true);else if(S.v!=="home")nav({v:"home"},true);else location.href="imam.html?w="+S.w};
$("#bFind").onclick=()=>finding()?$("#q").focus():findOn();
$("#bSave").onclick=()=>{findOff();if(S.v!=="book"||S.i)nav({v:"book",i:""})};
let qt;$("#q").oninput=e=>{q=e.target.value;clearTimeout(qt);qt=setTimeout(find,180)};
$("#q").onkeydown=e=>{if(e.key==="Escape"){findOff();draw();open()}};
document.addEventListener("click",e=>{const b=e.target.closest("#list button,#det button");if(!b)return;const d=b.dataset;
 if(d.all!=null){all=d.all==="1";find();$("#q").focus()}
 else if(d.allin){all=false;const keepq=q;S.w=d.allin;S.i="";history.pushState({d:++depth},"",url());boot().then(()=>{q=keepq;$("#app").classList.add("finding");$("#q").value=q;find()})}
 else if(d.nb){const t=NB[d.nb];load(t.w).then(o=>{const x=o.items.find(z=>z.v===t.v&&z.t===t.t);if(!x)return toast("تغيّرت هذه المادّة");nav({w:t.w,v:t.v,i:x.i})})}
 else if(d.i){const w=d.w||S.w,o=DATA[w].items.find(z=>z.i===d.i);if(!o)return;const inL=b.closest("#list"),f=finding();if(f){if(w!==S.w)findOff()}
  const v=inL&&S.v!=="home"&&!f?S.v:o.v;if(f&&w===S.w){/* keep the results behind the item */const c=CUR;S.i=o.i;history.pushState({d:++depth},"",url());CUR=c;open();return}
  nav({w,v,i:o.i})}
 else if(d.v)nav({v:d.v,i:""});
 else if(d.era!=null){const n=+d.era,[a,z]=bins(),e0=D.eras[n][0],nx=D.eras.slice(n+1).map(e=>e[0]).find(y=>y!=null&&y>e0);const pv=F.time||{c:"",p:"",m:false};F.time={...pv,a:e0==null?a:Math.max(a,Math.min(z,e0)),b:nx!=null?Math.max(a,Math.min(z,nx)):z};
  if(S.v!=="time")nav({v:"time",i:""});else{const l=$("#list");$("#ra").value=F.time.a;$("#rb").value=F.time.b;evs();l.scrollTo({top:$("#tchips").offsetTop-l.offsetTop-14,behavior:"smooth"})}}
 else if(d.reset!=null){const[a,z]=bins();F.time={a,b:z,c:"",p:"",m:false};$("#ra").value=a;$("#rb").value=z;evs()}
 else if(d.gm){GN[S.w]=+d.gm;put("masira.gems",GN);const l=$("#list"),y=l.scrollTop,was=by("gems").length&&+d.gm>10;l.innerHTML=gems();l.scrollTop=was?y:0}
 else if(d.tp!=null){F.tp=d.tp;SC[S.w+S.v]=0;draw()}
 else if(d.c!=null){F.time.c=d.c;evs()}
 else if(d.m!=null){F.time.m=!F.time.m;evs()}
 else if(d.g!=null){F[S.v]=d.g;const x=b.parentNode.scrollLeft;SC[S.w+S.v]=0;draw();const c=$("#list .chips");if(c)c.scrollLeft=x}
 else if(d.more){LIM[d.more]=1;SC[S.w+S.v]=$("#list").scrollTop;draw()}
 else if(d.place){const[a,z]=bins();F.time={a,b:z,c:"",p:d.place,m:false};SC[S.w+"time"]=0;if(S.v==="time"){S.i="";history.pushState({d:++depth},"",url());draw();open()}else nav({v:"time",i:""})}
 else if(d.x!=null){if(depth>0)history.back();else nav({i:""},true)}
 else if(d.step){const n=CUR.findIndex(z=>z.i===S.i)+ +d.step;if(CUR[n]){S.i=CUR[n].i;history.replaceState({d:depth},"",url());open()}}
 else if(d.copy!=null)copy(cite(item(S.i)));
 else if(d.save!=null){const x=item(S.i),k=key(x);if(NB[k]){delete NB[k];put("masira.desk",NB);toast("أُزيلت من الدفتر")}else{keep(x);toast("حُفظت في الدفتر")}b.classList.toggle("on",!!NB[k])}
 else if(d.copyall!=null)copy(Object.values(NB).map(n=>`${fig(n.w).n}\n${n.s}${n.n?"\nملاحظتي: "+n.n:""}`).join("\n\n———\n\n"))});
document.addEventListener("input",e=>{const t=e.target;
 if(t.id==="ra"||t.id==="rb"){let a=+$("#ra").value,b=+$("#rb").value;if(a>b){if(t.id==="ra")$("#ra").value=a=b;else $("#rb").value=b=a}F.time.a=a;F.time.b=b;evs()}
 else if(t.id==="selp"){F.time.p=t.value;evs()}
 else if(t.id==="note"){const x=item(S.i);keep(x,t.value);const s=$("[data-save]");if(s)s.classList.add("on")}});
document.addEventListener("keydown",e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||!S.i)return;const k={ArrowLeft:1,ArrowRight:-1}[e.key];if(k){const b=document.querySelector(`#det [data-step="${k}"]`);if(b&&!b.disabled)b.click()}else if(e.key==="Escape"){const x=document.querySelector("#det [data-x]");if(x)x.click()}});
addEventListener("popstate",e=>{depth=e.state&&e.state.d||0;const n=read(),pw=S.w,pv=S.v;SC[pw+pv]=$("#list").scrollTop;S=n;if(pw!==n.w){findOff();boot()}else{if(pv!==n.v){findOff();draw()}open()}});
addEventListener("pagehide",()=>{try{sessionStorage.setItem("deskSC",JSON.stringify(SC))}catch(e){}});
S=read();try{const s=JSON.parse(sessionStorage.getItem("deskSC")||"{}");Object.assign(SC,s)}catch(e){}
depth=history.state&&history.state.d||0;history.replaceState({d:depth},"",url());boot();
})();
