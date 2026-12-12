/* مسرى — the one Hijri rule every page uses (Today.java in the app follows the same one).
   A month starts on the day the chosen marja's office announced. Until the next month is announced the current one runs to
   its 30th day, and the calculated calendar (Umm al-Qura) is shifted to follow it — so the first of a month never shows early.
   Announcements: window.HILAL_SEED (baked by build_site.py) ← the copy kept in this browser ← the server's hilal.json,
   which reads sistani.org and leader.ir every hour (cloud/hilal/worker.js). */
(function(){if(window.HijriCore)return;
/*SEED*/window.HILAL_SEED={"marjas": {"sistani": {"starts": {"1448-06": "2026-11-12", "1448-04": "2026-09-13", "1448-02": "2026-07-16", "1448-05": "2026-10-13", "1448-03": "2026-08-15", "1448-01": "2026-06-17", "1447-09": "2026-02-19", "1447-12": "2026-05-18", "1447-10": "2026-03-21", "1447-08": "2026-01-21", "1448-07": "2026-12-11"}}, "khamenei": {"starts": {"1448-03": "2026-08-14", "1448-04": "2026-09-13", "1448-02": "2026-07-16", "1447-10": "2026-03-21", "1447-08": "2026-01-21", "1448-06": "2026-11-11", "1448-07": "2026-12-11", "1448-05": "2026-10-12", "1448-01": "2026-06-16", "1447-12": "2026-05-18"}}}};/*END*/
const DAY=864e5,FMT=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn",{day:"numeric",month:"numeric",year:"numeric",timeZone:"UTC"});
const num=d=>Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY),day=s=>Math.round(Date.UTC(+s.slice(0,4),s.slice(5,7)-1,+s.slice(8,10))/DAY);
const ls=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}};
function uq(n){const p={};FMT.formatToParts(new Date(n*DAY+DAY/2)).forEach(t=>p[t.type]=+t.value);return{y:p.year,m:p.month,d:p.day}}
const C={starts:{},offset:0,fixed:null,
 marja(){const s=ls("masira.adhan");return(s&&s.marja)||"sistani"},
 load(){const s=ls("masira.adhan")||{},k=s.marja||"sistani",st={};let nat=null;try{nat=JSON.parse((window.MasiraNative&&window.MasiraNative.hilal&&window.MasiraNative.hilal())||"null")}catch(e){}
  for(const j of[window.HILAL_SEED,nat,ls("masira.hilal")])if(j&&j.marjas&&j.marjas[k])Object.assign(st,j.marjas[k].starts||{});
  C.offset=+s.hijriAdj||0;C.list=Object.entries(st).map(([k,v])=>({y:+k.slice(0,4),m:+k.slice(5,7),s:day(v)})).sort((a,b)=>a.s-b.s);return C},
 ofNum(g){g+=C.offset;let b=null;for(const x of C.list)if(x.s<=g)b=x;
  if(!b||g-b.s>400)return uq(g);if(g-b.s<30)return{y:b.y,m:b.m,d:g-b.s+1};
  const n=b.y*12+b.m;for(let i=24;i<37;i++){const u=uq(b.s+i);if(u.y*12+u.m-1===n&&u.d===1)return uq(g-(30-i))}return uq(g)},
 of(date){return C.ofNum(num(date))},
 /* ask the server at most every 20 minutes; when a month start has changed, tell the page */
 refresh(){try{const l=+localStorage.getItem("masira.hilalAt")||0;if(Date.now()-l<20*60e3)return}catch(e){}
  fetch("https://masira-updates.pages.dev/hilal.json",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(j=>{if(!j||!j.marjas)return;
   const was=JSON.stringify(C.list),td=JSON.stringify(C.of(new Date()));try{localStorage.setItem("masira.hilal",JSON.stringify({marjas:Object.fromEntries(Object.entries(j.marjas).map(([k,v])=>[k,{starts:v.starts}]))}));localStorage.setItem("masira.hilalAt",String(Date.now()))}catch(e){}
   C.load();if(JSON.stringify(C.list)!==was)window.dispatchEvent(new CustomEvent("hijri",{detail:{today:JSON.stringify(C.of(new Date()))!==td}}))}).catch(()=>{})}};
C.load();window.HijriCore=C;
/* today's date has really changed under the page: show it (once) */
window.addEventListener("hijri",e=>{if(!e.detail.today||performance.now()>15e3||document.querySelector("input:focus,textarea:focus"))return;try{if(sessionStorage.getItem("hijriR"))return;sessionStorage.setItem("hijriR","1")}catch(x){return}location.reload()});
setTimeout(C.refresh,1500);document.addEventListener("visibilitychange",()=>{if(!document.hidden)C.refresh()});
})();
