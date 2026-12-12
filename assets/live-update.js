/* مسرى — in the app: when a server update has just been downloaded, show it. Soon after opening, the page reloads by
   itself; later a small bar offers it (nothing the visitor is reading is pulled away). Coming back to the app after a
   while also asks for an update (the app itself only checks when it starts, then every few hours). */
(function(){if(window.__msUpd)return;window.__msUpd=1;var N=window.MasiraNative;if(!N)return;var t0=Date.now();
function ask(){try{var k="masira.syncAsk",l=+localStorage.getItem(k)||0;if(Date.now()-l>10*60e3){localStorage.setItem(k,String(Date.now()));N.syncNow&&N.syncNow()}}catch(e){}}
document.addEventListener("visibilitychange",function(){if(!document.hidden){ask();peek()}});
/* while the app is open: every minute read a 30-byte version file from the server; a new version → sync at once */
var SRV=["https://masira-updates.pages.dev/version.json","https://ghraoy.github.io/masira-updates/version.json"],busy=0;
function peek(){if(busy||document.hidden||!navigator.onLine)return;busy=1;
 fetch(SRV[0]+"?t="+Date.now(),{cache:"no-store"}).catch(function(){return fetch(SRV[1]+"?t="+Date.now(),{cache:"no-store"})})
 .then(function(r){return r.json()}).then(function(j){var k="masira.srvVer",old=localStorage.getItem(k);
  if(j&&j.v&&j.v!==old){localStorage.setItem(k,j.v);if(old){var l=+localStorage.getItem("masira.syncNowAt")||0;
   if(Date.now()-l>90e3){localStorage.setItem("masira.syncNowAt",String(Date.now()));N.syncNow&&N.syncNow()}}}})
 .catch(function(){}).then(function(){busy=0})}
/* a newer version of the app itself: a bar that stays until it is installed (× hides it until the app is opened again) */
function ver(){try{return +JSON.parse(N.status()||"{}").versionCode||0}catch(e){return 0}}
function appNew(){var have=ver();if(!have)return;try{if(sessionStorage.getItem("masira.updX"))return}catch(e){}
 fetch("https://masira-updates.pages.dev/app.json?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.json()}).then(function(a){
  if(!a||!(a.code>have)||document.getElementById("msApp"))return;
  var b=document.createElement("div");b.id="msApp";b.dir="rtl";
  b.style.cssText="position:fixed;z-index:9998;left:14px;right:14px;max-width:430px;margin:auto;bottom:calc(84px + env(safe-area-inset-bottom,0px));display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:18px;background:#FDF9F0;color:#1C3879;border:1px solid rgba(185,138,62,.5);box-shadow:0 10px 28px rgba(0,0,0,.28);font:600 14px/1.5 Alexandria,system-ui,sans-serif";
  b.innerHTML='<span style="flex:1">يتوفّر الإصدار <b></b> من مسرى</span><button type="button" style="border:0;border-radius:99px;padding:9px 18px;font:inherit;font-weight:700;background:#1C3879;color:#fff">حدّث</button><button type="button" aria-label="إخفاء" style="border:0;background:none;font:inherit;font-size:18px;color:#6B6250;padding:6px">×</button>';
  b.querySelector("b").textContent=String(a.name).replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d]});
  var B=b.querySelectorAll("button");B[0].onclick=function(){if(N.update)N.update();else location.href=a.url};
  B[1].onclick=function(){b.remove();try{sessionStorage.setItem("masira.updX","1")}catch(e){}};
  (document.body||document.documentElement).appendChild(b)}).catch(function(){})}
setTimeout(appNew,2500);
setTimeout(peek,8000);setInterval(peek,60e3);
function bar(){if(document.getElementById("msUpd"))return;var b=document.createElement("button");b.id="msUpd";b.type="button";b.textContent="وصل تحديث جديد · المس لعرضه";
 b.style.cssText="position:fixed;z-index:9999;left:50%;transform:translateX(-50%);bottom:calc(22px + env(safe-area-inset-bottom,0px));padding:11px 20px;border-radius:999px;border:0;font:700 13px/1.4 Alexandria,system-ui,sans-serif;background:#1C3879;color:#fff;box-shadow:0 8px 22px rgba(0,0,0,.3)";
 b.onclick=function(){location.reload()};(document.body||document.documentElement).appendChild(b)}
var prev=window.onNativeUpdate;window.onNativeUpdate=function(){if(typeof prev==="function")try{prev()}catch(e){}
 if(Date.now()-t0<20000&&!document.querySelector("input:focus,textarea:focus")){location.reload();return}bar()};
})();
