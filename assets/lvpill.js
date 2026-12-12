/* Levels by NOT SHOWING (never by refusing). Loaded by assets/common.js on every page, and directly by the pages
   without the site header (atlas/index.html, witness/index.html) with data-pill="1".
   1) Every link whose target belongs to a level above the visitor's level, and every source chip, gets data-lv
      automatically (l or r) and is simply not rendered; a container left with nothing but such things goes with them.
      Nothing is intercepted, nothing warns: a higher page opened by its address just works.
   2) data-pill="1": a small pill (level name + «الموقع») with a compact three-level switcher; it is never fixed over
      the page (data-mount="#hero" = top corner of that block; otherwise in the flow at the end of the page).
   Same storage key and level definitions as common.js (masira.depth; e = عصارة, l = متعلّم, r = باحث). */
(function(){
 if(window.LvVis)return;
 const W=window,me=document.currentScript,DKEY="masira.depth",DK=["e","l","r"];
 const AR=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
 const DEP=W.DEP||{e:{who:"عصارة",has:"المحطات والخارطة واللعب"},l:{who:"متعلّم",has:"+ السيرة كاملة"},r:{who:"باحث",has:"+ المصادر والمكتبة"}};
 const lay=n=>`<span class="lay" data-n="${n}" aria-hidden="true"><i></i><i></i><i></i></span>`;
 const get=()=>{if(W.Depth)return W.Depth.get();try{const v=localStorage.getItem(DKEY);return DK.includes(v)?v:null}catch(e){return null}};
 const set=k=>{if(W.Depth){W.Depth.set(k);return}try{localStorage.setItem(DKEY,k)}catch(e){}document.documentElement.dataset.depth=k;paintPill()};
 if(!W.Depth){const d=get();if(d)document.documentElement.dataset.depth=d}

 /* the level of a link target: level-2 pages, level-3 pages, the scanned reader artifact; source chips are level 3 */
 const PG={path:"l",imam:"l",curriculum:"l",calendar:"l",library:"r",ask:"r"};
 const READER=/claude\.ai\/(?:code\/)?artifact\/SS5eHZW4jXQKeszf9nmF6d/;
 const need=a=>{if(a.classList.contains("src"))return"r";
  const h=a.getAttribute("href");if(!h||h[0]==="#"||/^(javascript|mailto|tel):/i.test(h))return null;
  let u;try{u=new URL(h,location.href)}catch(e){return null}
  if(READER.test(u.href))return"r";
  if(u.origin!==location.origin)return null;
  return PG[(u.pathname.split("/").pop()||"").replace(/\.html$/,"")]||null};
 const STOP=/^(BODY|MAIN|HTML|NAV|HEADER|DIALOG)$/;
 const empty=p=>{for(const n of p.childNodes){if(n.nodeType===3&&n.nodeValue.trim())return false}return true};
 let busy=false;
 const tag=()=>{if(busy)return;busy=true;
  document.querySelectorAll('[data-lva="c"]').forEach(el=>{delete el.dataset.lv;delete el.dataset.lva});
  const hit=[];
  document.querySelectorAll("a[href],.src").forEach(a=>{if(a.dataset.lv&&!a.dataset.lva)return;/* hand-written data-lv wins */
   const k=need(a);if(k){if(a.dataset.lv!==k)a.dataset.lv=k;a.dataset.lva="a";hit.push(a)}else if(a.dataset.lva){delete a.dataset.lv;delete a.dataset.lva}});
  /* a box that holds nothing but higher-level things leaves with them (no empty rows, no gaps) */
  hit.forEach(a=>{let p=a.parentElement,n=0;
   while(p&&n++<4&&!STOP.test(p.tagName)&&!p.dataset.lv&&!p.hasAttribute("data-lvkeep")){
    const ch=[...p.children];if(!ch.length||!empty(p)||!ch.every(c=>c.dataset.lv))break;
    p.dataset.lv=ch.some(c=>c.dataset.lv==="l")?"l":"r";p.dataset.lva="c";p=p.parentElement}});
  busy=false};
 const st=document.createElement("style");st.id="lvx-css";
 st.textContent=`:root[data-depth="e"] [data-lv="l"],:root[data-depth="e"] [data-lv="r"],:root[data-depth="l"] [data-lv="r"]{display:none!important}
.lvp{--lx-f:var(--head,"Alexandria","IBM Plex Sans Arabic",Tahoma,sans-serif)}
.lvp .lay{display:inline-flex;flex-direction:column;gap:2px;width:12px;flex:none}.lvp .lay i{display:block;height:2.5px;border-radius:2px;background:currentColor;opacity:.28}
.lvp .lay[data-n="1"] i:nth-child(1),.lvp .lay[data-n="2"] i:nth-child(-n+2),.lvp .lay[data-n="3"] i{opacity:1}
.lvp{position:relative;z-index:5;width:fit-content;margin:14px auto calc(14px + env(safe-area-inset-bottom,0px));direction:rtl;display:flex;align-items:center;gap:1px;padding:2px;border-radius:99px;background:rgba(14,36,42,.8);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.14);box-shadow:0 6px 18px rgba(0,0,0,.35);font:700 .7rem var(--lx-f);color:#f3ead8}
.lvp a,.lvp>button{display:inline-flex;align-items:center;gap:5px;min-height:30px;padding:0 9px;border-radius:99px;color:inherit;text-decoration:none;background:none;border:0;font:inherit;cursor:pointer;white-space:nowrap}
.lvp>button{background:rgba(255,255,255,.1)}
.lvp>button .cv{font-size:.7em;opacity:.7}
.lvp a svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round}
.lvp a:focus-visible,.lvp button:focus-visible{outline:3px solid #e0a85a;outline-offset:2px}
.lvp .lvp-m{position:absolute;bottom:calc(100% + 8px);left:0;width:min(250px,calc(100vw - 20px));padding:6px;border-radius:18px;background:rgba(14,36,42,.97);border:1px solid rgba(255,255,255,.16);box-shadow:0 16px 40px rgba(0,0,0,.5);display:grid;gap:4px}
.lvp .lvp-m[hidden]{display:none}
.lvp.top{position:absolute;margin:0;top:calc(10px + env(safe-area-inset-top,0px));left:calc(10px + env(safe-area-inset-left,0px))}
.lvp.top .lvp-m{bottom:auto;top:calc(100% + 8px)}
.lvp:not(.top) .lvp-m{left:50%;transform:translateX(-50%)}
.lvp:not(.top){top:-12px}
.lvp .lvp-m p{margin:4px 8px 2px;font:700 .72rem var(--lx-f);color:rgba(243,234,216,.6)}
.lvp .lvp-m button{display:flex;align-items:center;gap:10px;width:100%;text-align:right;padding:9px 10px;border-radius:13px;border:1px solid transparent;background:none;color:#f3ead8;font:700 .86rem var(--lx-f);cursor:pointer}
.lvp .lvp-m button small{display:block;font:500 .72rem/1.5 var(--lx-f);color:rgba(243,234,216,.62)}
.lvp .lvp-m button:hover{background:rgba(255,255,255,.06)}
.lvp .lvp-m button[aria-checked="true"]{border-color:#43c9bb;background:rgba(67,201,187,.14)}`;
 document.head.appendChild(st);
 const start=()=>{tag();new MutationObserver(tag).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["href"]})};
 if(document.body)start();else addEventListener("DOMContentLoaded",start);

 /* ---- the pill (pages without the site header) ---- */
 let pill=null;
 function paintPill(){if(!pill)return;const d=get(),i=DK.indexOf(d);pill.dataset.d=d||"";
  pill.querySelector(".lvp-b").innerHTML=`${lay(Math.max(1,i+1))}<span>${d?DEP[d].who:"المستوى"}</span><span class="cv" aria-hidden="true">▾</span>`;
  pill.querySelector(".lvp-b").setAttribute("aria-label",d?`المستوى ${AR(i+1)} من ٣: ${DEP[d].who}، غيّر المستوى`:"اختر المستوى");
  pill.querySelectorAll(".lvp-m button").forEach(b=>b.setAttribute("aria-checked",b.dataset.k===d?"true":"false"))}
 const mountPill=()=>{if(pill||document.querySelector(".topbar"))return;
  const home=new URL("../home.html",me.src).href;
  pill=document.createElement("div");pill.className="lvp";pill.setAttribute("role","group");pill.setAttribute("aria-label","المستوى والعودة إلى الموقع");
  pill.innerHTML=`<a href="${home}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>الموقع</a>
   <button type="button" class="lvp-b" aria-haspopup="true" aria-expanded="false" aria-controls="lvpM"></button>
   <div class="lvp-m" id="lvpM" role="radiogroup" aria-label="اختر المستوى" hidden><p>اختر المستوى</p>${DK.map((k,i)=>`<button type="button" role="radio" data-k="${k}" aria-checked="false">${lay(i+1)}<span><b>${DEP[k].who}</b><small>${DEP[k].has}</small></span></button>`).join("")}</div>`;
  /* never floating over the page's own controls: data-mount="#hero" puts it in the top corner of that block (it scrolls
     away with it); without data-mount it sits in the flow at the very end of the page */
  const host=me.dataset.mount&&document.querySelector(me.dataset.mount);
  if(host){pill.classList.add("top");host.appendChild(pill)}else document.body.appendChild(pill);
  const b=pill.querySelector(".lvp-b"),m=pill.querySelector(".lvp-m");
  const open=o=>{m.hidden=!o;b.setAttribute("aria-expanded",o?"true":"false");if(o){const c=m.querySelector('[aria-checked="true"]')||m.querySelector("button");c.focus()}};
  b.onclick=()=>open(m.hidden);
  m.onclick=e=>{const x=e.target.closest("button[data-k]");if(!x)return;set(x.dataset.k);open(false);b.focus()};
  m.onkeydown=e=>{const f=[...m.querySelectorAll("button")],i=f.indexOf(document.activeElement);
   if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();f[(i+(e.key==="ArrowDown"?1:f.length-1))%f.length].focus()}};
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!m.hidden){open(false);b.focus()}});
  document.addEventListener("click",e=>{if(!m.hidden&&!pill.contains(e.target))open(false)});
  addEventListener("storage",e=>{if(e.key===DKEY){document.documentElement.dataset.depth=get()||"";paintPill()}});
  paintPill()};
 if(me&&me.dataset.pill){if(document.body)mountPill();else addEventListener("DOMContentLoaded",mountPill)}
 W.LvVis={need,tag};
})();
