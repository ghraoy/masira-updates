/* مسرى — pop-up notices on every page: today's occasion, and messages from the team (data/messages.json, and the app's synced messages).
   ({id, kind:"dev"|"update"|"event"|"occasion", title, body, cta?, url?, until?, sticky?}); each shown once (masira.seenMsg) unless sticky. */
(function(){
function get(k,d){try{var v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}}
function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var css=`/* ---- pop-up notices ---- */
#msNote{position:fixed;inset:0;z-index:8500;display:grid;place-items:center;padding:24px;background:rgba(15,26,51,.38);backdrop-filter:blur(5px);animation:nFade .35s both}
@keyframes nFade{from{opacity:0}}
#msNote.out{animation:nOut .3s both}@keyframes nOut{to{opacity:0}}
#msNote .card{position:relative;width:min(380px,100%);border-radius:26px;overflow:hidden;background:var(--msIv,#fbf7ee);color:var(--text,#262632);text-align:center;
 box-shadow:0 30px 70px rgba(15,26,51,.4);border:1px solid var(--msGd,#b98a3e);animation:nPop .6s cubic-bezier(.2,1.3,.4,1) both}
@keyframes nPop{from{opacity:0;transform:translateY(30px) scale(.9)}}
#msNote .art{height:150px;background:center/cover;position:relative}
#msNote .art::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,var(--msIv,#fbf7ee))}
#msNote .badge{position:relative;z-index:1;margin:-34px auto 0;width:62px;height:62px;border-radius:50%;display:grid;place-items:center;font-size:1.6rem;
 background:radial-gradient(circle at 35% 30%,#fff6dc,var(--msGd2,#e3c88f) 55%,var(--msGd,#b98a3e));box-shadow:0 8px 20px rgba(15,26,51,.3);border:3px solid var(--msIv,#fbf7ee)}
#msNote .k{margin:10px 0 0;font-size:.78rem;letter-spacing:.02em;color:var(--msGd,#b98a3e);font-weight:700}
#msNote h3{margin:4px 18px 6px;font:700 1.35rem/1.4 var(--serif,serif);color:var(--msInk,#1c3879)}
#msNote p{margin:0 22px 16px;font-size:.92rem;line-height:1.8;color:var(--muted,#5a5042)}
#msNote .rw{display:flex;gap:8px;padding:0 18px 18px}
#msNote .rw a,#msNote .rw button{all:unset;cursor:pointer;flex:1;padding:12px;border-radius:99px;font-weight:700;font-size:.92rem;text-align:center}
#msNote .rw .pri{background:linear-gradient(140deg,#2bb3b7,var(--msTq,#1a8f93));color:#fff;box-shadow:0 8px 20px rgba(26,143,147,.35)}
#msNote .rw .sec{border:1px solid var(--line,rgba(185,138,62,.3));color:var(--muted,#5a5042)}
#msNote .x{position:absolute;top:10px;left:10px;z-index:2;width:34px;height:34px;border-radius:50%;background:rgba(255,250,240,.85);color:#1c3879;display:grid;place-items:center;font-size:.9rem;cursor:pointer;border:0}
html:root[data-ms="mourn"] #msNote .rw .pri{background:linear-gradient(140deg,#b3261e,#7d1414);color:#fff}
/* small toast for light messages (updates) */
#msToast{position:fixed;left:12px;right:12px;top:calc(env(safe-area-inset-top,0px) + 12px);z-index:8400;max-width:420px;margin:0 auto;display:flex;gap:12px;align-items:center;padding:12px 14px;border-radius:18px;
 background:var(--msIv,#fbf7ee);color:var(--text);border:1px solid var(--msGd,#b98a3e);box-shadow:0 14px 34px rgba(15,26,51,.25);animation:tIn .55s cubic-bezier(.2,1.3,.4,1) both}
#msToast.out{animation:tOut .3s both}@keyframes tIn{from{transform:translateY(-140%)}}@keyframes tOut{to{transform:translateY(-140%)}}
#msToast i{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;font-style:normal;font-size:1.2rem;background:linear-gradient(140deg,#fff3d6,var(--msGd2,#e3c88f))}
#msToast b{display:block;color:var(--msInk,#1c3879);font-size:.95rem}#msToast small{display:block;color:var(--muted);font-size:.8rem;line-height:1.5}
@media (prefers-reduced-motion:reduce){#msNote,#msNote .card,#msToast,#msBand{animation:none!important}}
`;
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

/* extra styles: stars of «سماؤك», know/tip cards */
var css2=`
#msNote .sky{position:relative;height:120px;margin:4px 18px 6px;border-radius:18px;background:radial-gradient(120% 90% at 50% 110%,#2d4f9e,#1c3879 55%,#0f1a33);overflow:hidden}
#msNote .sky i{position:absolute;width:18px;height:18px;margin:-9px;font-style:normal;display:grid;place-items:center;font-size:15px;color:rgba(255,255,255,.22);transition:color .4s}
#msNote .sky i.on{color:#f3dca6;text-shadow:0 0 10px #e3c88f,0 0 22px rgba(227,200,143,.7)}
#msNote .sky i.new{animation:skyNew 1.4s .5s cubic-bezier(.2,1.4,.4,1) both}
#msNote .sky i.half{color:rgba(126,224,224,.7)}
@keyframes skyNew{0%{transform:scale(0) rotate(-90deg)}60%{transform:scale(2.2)}100%{transform:scale(1)}}
#msNote .sky b{position:absolute;bottom:8px;inset-inline:0;font:700 .8rem var(--head,sans-serif);color:#f3dca6}
#msNote .qa{margin:0 20px 14px;padding:10px 12px;border-radius:14px;background:var(--cell,#f8efda);border:1px solid var(--line);text-align:start;font-size:.88rem;line-height:1.85;color:var(--text)}
#msNote .qa b{display:block;color:var(--msInk,#1c3879);margin-bottom:2px}
#msTip{position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 84px);z-index:8300;max-width:420px;margin:0 auto;display:flex;gap:10px;align-items:flex-start;padding:11px 12px;border-radius:16px;
 background:var(--msInk,#1c3879);color:#f8efda;box-shadow:0 14px 34px rgba(15,26,51,.35);font:500 .84rem/1.7 var(--head,sans-serif);animation:tipIn .5s cubic-bezier(.2,1.3,.4,1) both}
#msTip i{font-style:normal;flex:none;width:30px;height:30px;border-radius:10px;display:grid;place-items:center;background:#1a8f93;color:#fff}
#msTip button{all:unset;cursor:pointer;flex:none;padding:2px 10px;border-radius:99px;border:1px solid rgba(248,239,218,.5);font-weight:700;font-size:.78rem;margin-top:2px}
@keyframes tipIn{from{opacity:0;transform:translateY(30px)}}
@media (prefers-reduced-motion:reduce){#msTip,#msNote .sky i.new{animation:none!important}}`;
var st2=document.createElement("style");st2.textContent=css2;document.head.appendChild(st2);

/* ---------- small helpers ---------- */
function J(k,d){try{var v=JSON.parse(get(k,"null"));return v==null?d:v}catch(e){return d}}
function seen(id){return J("masira.seenMsg",[]).indexOf(id)>-1}
function markSeen(id){var a=J("masira.seenMsg",[]);if(a.indexOf(id)<0)a.push(id);put("masira.seenMsg",JSON.stringify(a.slice(-150)))}
var AR=function(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d]})};
var PG=(location.pathname.split("/").pop()||"home.html").replace(/\.html$/,"")||"home";
var DIR=/\/(atlas|game-[a-z]+|reader)\//.test(location.pathname)?"../":"";
var Q=new URLSearchParams(location.search);
var todayK=function(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};

/* ---------- the card ---------- */
var ICON={occasion:"🕯️",birth:"🌸",martyrdom:"🖤",dev:"✉️",update:"✨",feast:"🌙",event:"📣",know:"💡",sky:"✦",resume:"↩",tomorrow:"🌙",remind:"✦",stamp:"🏅"};
var KIND={dev:"رسالة من فريق مسرى",update:"جديد في مسرى",birth:"مناسبة سعيدة",martyrdom:"ذكرى أليمة",occasion:"مناسبة اليوم",feast:"عيد",event:"حدث مهم",
 know:"هل تعلم؟",sky:"سماؤك",resume:"أكمل من حيث توقفت",tomorrow:"غداً",remind:"تذكير",stamp:"ختم الإنجاز"};
function note(n){
  if(document.getElementById("msNote"))return false;
  var w=document.createElement("div");w.id="msNote";w.setAttribute("role","dialog");w.setAttribute("aria-modal","true");
  w.innerHTML='<div class="card"><button class="x" aria-label="إغلاق">✕</button>'+(n.img?'<div class="art"></div>':'<div style="height:44px"></div>')+
   '<div class="badge">'+(ICON[n.kind]||"✦")+'</div><p class="k">'+(n.label||KIND[n.kind]||"تنبيه")+'</p><h3></h3>'+(n.html||"")+'<p class="b"></p><div class="rw">'+(n.url?'<a class="pri"></a>':'')+'<button class="sec" data-x></button></div></div>';
  if(n.img)w.querySelector(".art").style.backgroundImage="url("+JSON.stringify(n.img)+")";
  w.querySelector("h3").textContent=n.title||"";var b=w.querySelector("p.b");if(n.body)b.textContent=n.body;else b.remove();
  if(n.url){var a=w.querySelector(".pri");a.href=n.url;a.textContent=n.cta||"افتح";if(/^https?:/.test(n.url)&&n.url.indexOf(location.host)<0){a.target="_blank";a.rel="noopener"}
    a.addEventListener("click",function(){if(n.id)ack(n.id)})}
  w.querySelector("[data-x]").textContent=n.url?(n.later||"لاحقاً"):"حسناً";
  function close(){if(n.id&&!n.sticky)markSeen(n.id);w.classList.add("out");setTimeout(function(){w.remove()},300)}
  w.addEventListener("click",function(e){if(e.target===w||e.target.closest(".x,[data-x]"))close()});
  document.body.appendChild(w);popped();return true;
}
function toast(n){
  if(document.getElementById("msToast"))return;
  var w=document.createElement("div");w.id="msToast";w.setAttribute("role","status");
  w.innerHTML='<i>'+(ICON[n.kind]||"✦")+'</i><div><b></b><small></small></div>';w.querySelector("b").textContent=n.title;w.querySelector("small").textContent=n.body||"";
  if(n.url){w.style.cursor="pointer";w.onclick=function(){location.href=n.url}}
  document.body.appendChild(w);if(n.id)markSeen(n.id);setTimeout(function(){w.classList.add("out");setTimeout(function(){w.remove()},300)},6000);
}
function tip(id,text){
  if(seen("tip-"+id)||document.getElementById("msTip"))return;
  var w=document.createElement("div");w.id="msTip";w.setAttribute("role","status");w.innerHTML='<i>💡</i><span style="flex:1"></span><button>فهمت</button>';
  w.querySelector("span").textContent=text;
  var bye=function(){markSeen("tip-"+id);w.style.transition="opacity .3s";w.style.opacity="0";setTimeout(function(){w.remove()},320)};
  w.querySelector("button").onclick=bye;setTimeout(bye,9000);document.body.appendChild(w);
}
window.msNote=note;window.msToast=toast;window.msTip=tip;

/* ---------- the rule: one big card per session, never close to the adhan, never over the setup ---------- */
function popped(){try{sessionStorage.setItem("masira.popped","1")}catch(e){}}
function canPop(){try{if(sessionStorage.getItem("masira.popped"))return false}catch(e){}
  if(document.getElementById("msOB")||document.querySelector("dialog[open]"))return false;
  return !nearAdhan()}
var PRAY=null;
function nearAdhan(){if(!PRAY)return false;var t=Date.now();return PRAY.some(function(x){return Math.abs(x-t)<12*6e4})}
function loadPrayers(){
  var S=J("masira.adhan",null);if(!S||!S.loc)return Promise.resolve();
  var need=window.PT?Promise.resolve():new Promise(function(ok){var s=document.createElement("script");s.src=DIR+"assets/praytimes.js";s.onload=ok;s.onerror=ok;document.head.appendChild(s)});
  return need.then(function(){return fetch(DIR+"data/adhan.json")}).then(function(r){return r.json()}).then(function(D){
    if(!window.PT)return;var y=PT.ymd(new Date(),S.loc.tz||""),T=PT.day(y,S,D.methods);PRAY=["fajr","dhuhr","asr","maghrib","isha"].map(function(k){return +T[k]})}).catch(function(){});
}

/* ---------- messages from the team: data/messages.json (+ the app's synced copy) ---------- */
function ack(id){var a=J("masira.ackMsg",[]);if(a.indexOf(id)<0)a.push(id);put("masira.ackMsg",JSON.stringify(a.slice(-150)));markSeen(id);
  try{window.MasiraNative&&MasiraNative.ackMessage&&MasiraNative.ackMessage(id)}catch(e){}}
function messages(){
  var app=[];try{if(window.MasiraNative&&MasiraNative.getMessages)app=JSON.parse(MasiraNative.getMessages()||"[]")||[]}catch(e){}
  return fetch(DIR+"data/messages.json",{cache:"no-store"}).then(function(r){return r.ok?r.json():[]}).catch(function(){return []}).then(function(ms){
    var all=(ms||[]).concat(app),ids={},acked=J("masira.ackMsg",[]);
    var have=0;try{have=+JSON.parse(window.MasiraNative.status()).versionCode||0}catch(e){}
    return all.filter(function(m){if(!m||!m.id||ids[m.id])return false;ids[m.id]=1;
      var av=/^app-(\d+)/.exec(m.id);if(av&&(!have||have>=+av[1]))return false;   /* about a version this phone already has */
      if(m.until&&new Date(m.until)<new Date())return false;if(m.from&&new Date(m.from)>new Date())return false;
      if(m.pages&&m.pages.length&&m.pages.indexOf(PG)<0)return false;
      if(acked.indexOf(m.id)>-1)return false;
      if(m.sticky)return get("masira.stickyDay."+m.id,"")!==todayK();   /* a sticky message comes back once a day until it is answered */
      return !seen(m.id)});
  });
}

/* ---------- «سماؤك»: a star for each of the Fourteen ---------- */
var FIG=[["prophet","النبي (ص)",17],["ali","علي (ع)",18],["zahra","الزهراء (ع)",16],["hasan","الحسن (ع)",16],["husayn","الحسين (ع)",31],["sajjad","السجاد (ع)",16],["baqir","الباقر (ع)",16],
 ["sadiq","الصادق (ع)",16],["kazim","الكاظم (ع)",16],["rida","الرضا (ع)",16],["jawad","الجواد (ع)",14],["hadi","الهادي (ع)",15],["askari","العسكري (ع)",15],["mahdi","المهدي (عج)",13]];
function gameDone(id,n){var S=id==="husayn"?J("shahid.live1",null):J("witness-"+id+"-1",null);var c=S&&S.done?Object.keys(S.done).length:0;return {done:c>=n,started:c>0}}
function stepsDone(id){var j=J("journey1",{})||{},d=j.done||{},c=0;for(var i=1;i<=5;i++)if(d[id+"-"+i])c++;return c}
function sky(){return FIG.map(function(f){var g=gameDone(f[0],f[2]),s=stepsDone(f[0]);return {id:f[0],n:f[1],on:g.done||s>=5,game:g.done,half:!g.done&&s<5&&(g.started||s>0)}})}
function skyHtml(S,fresh){var pos=S.map(function(_,i){var a=Math.PI*(0.08+0.84*i/13);return [50-46*Math.cos(a),78-58*Math.sin(a)]});
  var lit=S.filter(function(x){return x.on}).length;
  return '<div class="sky">'+S.map(function(x,i){return '<i class="'+(x.on?"on":x.half?"half":"")+(fresh&&fresh.indexOf(x.id)>-1?" new":"")+'" style="left:'+pos[i][0]+'%;top:'+pos[i][1]+'%" title="'+x.n+'">✦</i>'}).join("")+'<b>'+AR(lit)+' من ١٤ نجماً مضاءة</b></div>'}
function syncStamps(S){var st=S.filter(function(x){return x.game}).map(function(x){return x.id});put("masira.stamps",JSON.stringify(st));return st}
window.msSky=function(){var S=sky();note({kind:"sky",title:"سماء رحلتك",html:skyHtml(S),body:"كلّ معصوم تُكمل لعبته أو خطواته الخمس يضيء نجمه.",url:DIR+"path.html",cta:"رحلتي"})};

/* ---------- «هل تعلم؟»: a lesser-known answer about the figure of this page ---------- */
function figOfPage(){var w=Q.get("w")||Q.get("fig");if(PG==="husayn")return "husayn";if(w)return w;if(/\/atlas\//.test(location.pathname))return "zahra";return null}
function know(){
  var id=figOfPage();if(!id||!canPop())return false;
  var go=function(A){if(!A||!A.events)return false;var pool=[];A.events.forEach(function(e){(e.qa||[]).forEach(function(q){if(q.e)pool.push({q:q,e:e})})});
    var k="masira.know."+id,used=J(k,[]);pool=pool.filter(function(p){return used.indexOf(p.q.q)<0});if(!pool.length)return false;
    var p=pool[Math.floor(Math.random()*pool.length)];used.push(p.q.q);put(k,JSON.stringify(used.slice(-200)));
    var qa='<div class="qa"><b></b><span></span></div>';
    var ok=note({kind:"know",title:p.e.t||"",html:qa,url:DIR+"atlas/index.html?from=site&fig="+id,cta:"افتح الخارطة",later:"شكراً"});
    if(ok){var c=document.querySelector("#msNote .qa");c.querySelector("b").textContent=p.q.q;c.querySelector("span").textContent=p.q.a}return ok};
  if(window.ATLAS&&ATLAS.fig&&ATLAS.fig.id===id)return go(ATLAS);
  var s=document.createElement("script");s.src=DIR+"atlas/data-"+id+".js";
  var keep=window.ATLAS;s.onload=function(){var A=window.ATLAS;window.ATLAS=keep;go(A)};document.head.appendChild(s);return true;
}

/* ---------- remember where the reader was ---------- */
function remember(){
  if(!/^(imam|husayn|index|path|curriculum|reader|library)$/.test(PG)&&!/\/(atlas|reader)\//.test(location.pathname))return;
  if(PG==="index"&&!/\/atlas\//.test(location.pathname))return;
  var t=(document.title||"").replace(/\s*—.*$/,"");
  put("masira.last",JSON.stringify({u:location.pathname.split("/").slice(-2).join("/").replace(/^site\//,"")+location.search,t:t,at:Date.now()}));
}

/* ---------- first-time tips, one per tool ---------- */
var TIPS={qibla:"أمسك الهاتف مستوياً بعيداً عن المعادن، ودُر حتى يتطابق السهم مع اتجاه الكعبة.",tasbih:"كلّ لمسة تُحسب تسبيحة، ويُحفظ عدّك على جهازك.",
 quran:"المس أيّ آية لتسمعها أو تقرأ تفسيرها ومعاني كلماتها.",adhan:"اختر مدينتك ومرجعك والمؤذّن من هنا، وفي التطبيق يعمل التنبيه ولو أُغلق.",
 calendar:"المس أيّ يوم لترى مناسبته وأعماله.",duas:"زيارة اليوم ودعاؤه في الأعلى، يتبدّلان كلّ يوم.",library:"اختر كتاباً لتقرأه صفحةً صفحة، أو ابحث في نصوص الكتب.",
 ask:"اسأل بكلماتك؛ الجواب من كتب المشروع مع أرقام الصفحات.",atlas:"المس أيّ محطة على الخارطة لتقرأ قصتها وأسئلتها."};

/* ---------- the scheduler ---------- */
var H=null,hd=null;
function occasionsOn(m,d){return (H&&H.items||[]).filter(function(i){return i.m===m&&i.d===d&&i.prio===1})}
function plan(ms){
  var S=sky(),stamps=syncStamps(S),seenStars=J("masira.skySeen",[]);
  var fresh=S.filter(function(x){return x.on&&seenStars.indexOf(x.id)<0}).map(function(x){return x.id});
  var cands=[];
  /* 1. sticky messages from the team (come back daily until answered), then the rest of the team's messages */
  ms.forEach(function(m){cands.push({p:m.sticky?100:m.kind==="event"?80:60,run:function(){if(m.kind==="update"&&!m.sticky){toast(m);return true}
    var ok=note(m);if(ok&&m.sticky)put("masira.stickyDay."+m.id,todayK());return ok}})});
  /* 2. today's occasion */
  if(hd){var occ=occasionsOn(hd.m,hd.d)[0];if(occ){var id="occ-"+hd.y+"-"+hd.m+"-"+hd.d;if(!seen(id))cands.push({p:90,run:function(){
    return note({id:id,kind:occ.kind==="birth"?"birth":occ.kind==="martyrdom"||occ.kind==="death"?"martyrdom":occ.kind==="feast"?"feast":"occasion",title:occ.t,
      body:occ.kind==="birth"||occ.kind==="feast"?"تهانينا بهذه المناسبة المباركة.":occ.kind==="martyrdom"||occ.kind==="death"?"عظّم الله أجورنا وأجوركم.":"",url:DIR+"calendar.html",cta:"أعمال اليوم"})}})}}
  /* 3. a new star lit since last time (gold stamp when it was the game) */
  if(fresh.length)cands.push({p:85,run:function(){var f=S.filter(function(x){return x.id===fresh[0]})[0];
    var ok=note({kind:f.game?"stamp":"sky",title:f.game?"أكملتَ لعبة "+f.n:"أضاء نجم "+f.n,html:skyHtml(S,fresh),body:f.game?"وُضع ختمٌ ذهبي على صورته في الشريط وفي صفحته.":"أكملتَ خطواته الخمس.",url:DIR+"path.html",cta:"رحلتي"});
    if(ok)put("masira.skySeen",JSON.stringify(S.filter(function(x){return x.on}).map(function(x){return x.id})));return ok}});
  /* 4. tomorrow's occasion, in the evening */
  if(hd&&new Date().getHours()>=17&&window.Hijri){var tm=null;try{tm=Hijri.of(new Date(Date.now()+864e5))}catch(e){}
    var o2=tm&&occasionsOn(tm.m,tm.d)[0];if(o2){var id2="tmr-"+tm.y+"-"+tm.m+"-"+tm.d;if(!seen(id2))cands.push({p:70,run:function(){
      return note({id:id2,kind:"tomorrow",title:"غداً: "+o2.t,body:"استعدّ لها: اقرأ عن صاحبها الليلة، وتعرّف على أعمال اليوم.",url:DIR+"calendar.html",cta:"أعمال الغد"})}})}}
  /* 5. home: continue where you stopped (after 3 hours away) */
  var last=J("masira.last",null);
  if(PG==="home"&&last&&last.u&&Date.now()-last.at>3*36e5&&Date.now()-last.at<30*864e5&&get("masira.resumeShown","")!==String(last.at))
    cands.push({p:50,run:function(){var ok=note({kind:"resume",title:last.t||"آخر صفحة قرأتها",body:"عُد إلى حيث توقّفت بلمسة واحدة.",url:DIR+last.u,cta:"أكمل"});if(ok)put("masira.resumeShown",String(last.at));return ok}});
  /* 6. figure pages: «هل تعلم؟» */
  if(figOfPage())cands.push({p:40,delay:22000,run:know});
  /* 7. home, every 4 days: the sky as a gentle reminder */
  var lr=+get("masira.skyRemind","0");
  if(PG==="home"&&Date.now()-lr>4*864e5&&get("masira.onboard",""))cands.push({p:30,run:function(){var lit=S.filter(function(x){return x.on}).length,nx=S.filter(function(x){return !x.on})[0];
    var ok=note({kind:"remind",title:lit?"سماؤك تنتظر نجمها التالي":"ابدأ سماءك الأولى",html:skyHtml(S),body:nx?"التالي: "+nx.n+". العب مرحلة واحدة اليوم، تكفي.":"أضأتَ السماء كلّها، ما شاء الله.",url:DIR+(nx?"imam.html?w="+nx.id+"&nogate=1":"path.html"),cta:nx?"ابدأ":"رحلتي"});
    if(ok)put("masira.skyRemind",String(Date.now()));return ok}});
  cands.sort(function(a,b){return b.p-a.p});
  var c=cands[0];if(!c)return;
  setTimeout(function(){if(canPop()||c.p>=100)c.run()},c.delay||(PG==="home"?2600:9000));
}
addEventListener("DOMContentLoaded",function(){
  remember();
  var tk=/\/atlas\//.test(location.pathname)?"atlas":PG;if(TIPS[tk])setTimeout(function(){tip(tk,TIPS[tk])},2500);
  if(PG==="adhan-alert"||Q.get("nopop"))return;
  var needH=window.Hijri?Promise.resolve():new Promise(function(ok){var s=document.createElement("script");s.src=DIR+"assets/hijri.js";s.onload=ok;s.onerror=ok;document.head.appendChild(s)});
  var hp=needH.then(function(){H=window.Hijri;return H&&H.load?H.load():null}).then(function(){try{hd=H&&H.of(new Date())}catch(e){}}).catch(function(){});
    Promise.all([hp,loadPrayers(),messages()]).then(function(r){
    var wait=function(){if(document.getElementById("msOB"))return setTimeout(wait,3000);plan(r[2]||[])};wait();
  });
});
})();
