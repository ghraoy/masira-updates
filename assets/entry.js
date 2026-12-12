/* شاشة الدخول: تخيّر الداخل بين الموقع واللعبة. تظهر مرة في الجلسة على الصفحة الجذر فقط. */
(function(){
  var KEY="masira-entered";
  try{ if(sessionStorage.getItem(KEY)) return; }catch(e){}
  var css=`
.ent{position:fixed;inset:0;z-index:9999;background:#0f2228;color:#f6efe0;overflow-y:auto;direction:rtl;
 font:400 16px/1.7 "IBM Plex Sans Arabic",Tahoma,sans-serif;-webkit-tap-highlight-color:transparent;transition:opacity .35s}
.ent.out{opacity:0;pointer-events:none}
.ent-w{min-height:100%;display:flex;flex-direction:column;gap:14px;max-width:560px;margin:0 auto;
 padding-block:max(18px,env(safe-area-inset-top,0px)) max(18px,env(safe-area-inset-bottom,0px));
 padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
.ent-h{text-align:center;padding:10px 0 2px;animation:entRise .7s both}
.ent-h svg{width:34px;height:34px;display:block;margin:0 auto 6px}
.ent-h h1{font:700 34px/1.2 "Amiri",serif;margin:0;color:#d9b45a}
.ent-h p{margin:4px 0 0;color:#b9c6c4;font-size:14px}
.ent-q{text-align:center;font:700 17px/1.5 "Alexandria",Tahoma,sans-serif;margin:6px 0 0;animation:entRise .7s .12s both}
.ent-ds{flex:1;display:flex;flex-direction:column;gap:14px}
.ent-d{position:relative;flex:1 1 0;min-height:210px;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;
 text-align:right;font:inherit;cursor:pointer;width:100%;
 border-radius:26px;overflow:hidden;text-decoration:none;color:#f6efe0;padding:18px 18px 16px;background:none;
 border:1px solid rgba(255,255,255,.16);box-shadow:0 14px 34px rgba(0,0,0,.35);isolation:isolate;transition:transform .18s;animation:entRise .8s both}
.ent-d:active{transform:scale(.975)}
.ent-d:focus-visible{outline:3px solid #d9b45a;outline-offset:3px}
.ent-d i{position:absolute;inset:0;z-index:-2;background-size:cover;background-position:center;animation:entDrift 18s ease-in-out infinite alternate}
.ent-d::before{content:"";position:absolute;inset:0;z-index:-1}
.ent-s{animation-delay:.2s}.ent-g{animation-delay:.32s}
.ent-s i{background-image:url(media/bg/hero.jpg)}
.ent-s::before{background:linear-gradient(180deg,rgba(15,34,40,.05) 20%,rgba(10,44,48,.92) 82%)}
.ent-g i{background-image:url(media/husayn/map.jpg)}
.ent-g::before{background:linear-gradient(180deg,rgba(40,14,12,.1) 20%,rgba(52,18,14,.94) 82%)}
.ent-t{font:700 12px/1 "Alexandria",Tahoma,sans-serif;padding:7px 11px;border-radius:99px;margin-bottom:8px}
.ent-s .ent-t{background:#2bb3a6;color:#062421}.ent-g .ent-t{background:#e8734a;color:#2a0d05}
.ent-d b{display:block;font:800 27px/1.25 "Alexandria",Tahoma,sans-serif}
.ent-d span.ent-p{display:block;margin:4px 0 12px;font-size:14.5px;color:#e6ece9;max-width:34ch}
.ent-go{display:inline-flex;align-items:center;gap:8px;font:700 15px/1 "Alexandria",Tahoma,sans-serif;padding:12px 18px;border-radius:99px}
.ent-s .ent-go{background:#f6efe0;color:#0f2228}.ent-g .ent-go{background:linear-gradient(90deg,#f1c56b,#e8734a);color:#2a0d05}
.ent-go svg{width:16px;height:16px}
.ent-l{position:absolute;top:16px;left:18px;width:30px;height:30px;animation:entFlick 2.6s ease-in-out infinite}
@keyframes entRise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes entDrift{from{transform:scale(1.04)}to{transform:scale(1.14) translateY(-2%)}}
@keyframes entFlick{0%,100%{opacity:1}45%{opacity:.72}60%{opacity:.95}}
@media (prefers-reduced-motion:reduce){.ent *{animation:none!important}}
@media (min-width:760px){.ent-w{max-width:980px}.ent-ds{flex-direction:row}.ent-d{min-height:380px}}
`;
  var arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
  var el=document.createElement("div");
  el.className="ent";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label","من أين تبدأ؟");
  el.innerHTML='<style>'+css+'</style><div class="ent-w">'
   +'<div class="ent-h"><svg viewBox="0 0 40 40" aria-hidden="true"><path fill="#d9b45a" d="M9 9h22v22H9z"/><path fill="#d9b45a" d="M20 4.4 35.6 20 20 35.6 4.4 20z"/><circle cx="20" cy="20" r="6.4" fill="#0f2228"/><circle cx="20" cy="20" r="3" fill="#f6e7b4"/></svg>'
   +'<h1>مسرى</h1><p>النبي وفاطمة الزهراء والأئمة الاثنا عشر عليهم السلام</p></div>'
   +'<p class="ent-q">من أين تبدأ؟</p><div class="ent-ds">'
   +'<button type="button" class="ent-d ent-s" id="entSite"><i></i><span class="ent-t">الموقع</span><b>اقرأ واستكشف</b>'
   +'<span class="ent-p">سيرة كل معصوم، خارطة أحداثه ومن حوله، المكتبة والتقويم.</span><span class="ent-go">ادخل الموقع'+arrow+'</span></button>'
   +'<a class="ent-d ent-g" href="/site/game-live/index.html" target="_blank" rel="noopener"><i></i>'
   +'<svg class="ent-l" viewBox="0 0 30 30" aria-hidden="true"><path d="M15 2v4M10 8h10l2 12H8z" fill="none" stroke="#f1c56b" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M15 12c2 2.4 2 4.4 0 6-2-1.6-2-3.6 0-6z" fill="#f6e7b4"/><path d="M9 24h12" stroke="#f1c56b" stroke-width="2" stroke-linecap="round"/></svg>'
   +'<span class="ent-t">اللعبة</span><b>مسيرة الحسين</b>'
   +'<span class="ent-p">إحدى وثلاثون مرحلة على خارطة تفاعلية، في كلّ مرحلة لغزها.</span><span class="ent-go">العب الآن'+arrow+'</span></a>'
   +'</div></div>';
  var prev=document.documentElement.style.overflow;
  document.documentElement.style.overflow="hidden";
  document.body.appendChild(el);
  el.querySelector("#entSite").addEventListener("click",function(){
    try{sessionStorage.setItem(KEY,"1")}catch(e){}
    document.documentElement.style.overflow=prev;
    el.classList.add("out");
    setTimeout(function(){el.remove()},400);
  });
})();
