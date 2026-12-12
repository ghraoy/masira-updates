/* مسرى — music and small sounds for the whole site.
   One music bed per page (the game's own tracks in witness/a/), started by the visitor's first touch (browsers forbid
   sound before it), faded in and out, resumed at the same second on the next page. Soft synthesized sounds for taps,
   opening and sliding (Web Audio, no files). A round button turns everything off; the choice is remembered. */
(function(W){
 if(W.Snd)return;
 const D=document,BASE=(D.currentScript&&D.currentScript.src)||location.href,U=p=>new URL(p,BASE).href;
 const KEY="masira.snd",POS="masira.snd.pos.",VOL=.32;
 const PAGE=(location.pathname.split("/").pop()||"").replace(/\.html$/,"")||"home";
 /* one calm music for the whole site (Sufi ney), the same piece on every page, carried on at the same second from page to
    page. The Mokhtar score (theme) belongs only to the opening of a game, where the Imam's picture appears. */
 const base="ney";
 let on=true;try{on=localStorage.getItem(KEY)!=="0"}catch(e){}
 let cur=null,name=null,ctx=null,started=false;
 const fade=(a,to,ms,done)=>{const from=a.volume,t0=performance.now();const st=()=>{const k=Math.min(1,(performance.now()-t0)/ms);a.volume=Math.max(0,Math.min(1,from+(to-from)*k));if(k<1)requestAnimationFrame(st);else if(done)done()};st()};
 const save=()=>{if(cur&&name)try{sessionStorage.setItem(POS+name,String(cur.currentTime))}catch(e){}};
 function play(t){t=t||base;if(!on){name=t;return}if(others){name=t;return}
  if(name===t&&cur){if(cur.paused)cur.play().then(()=>{started=true;fade(cur,VOL,900)}).catch(()=>{});return}
  const old=cur;save();name=t;const a=new Audio(U("../witness/a/"+t+".mp3"));a.loop=true;a.volume=0;a.preload="auto";
  try{const p=+sessionStorage.getItem(POS+t);if(p)a.currentTime=p}catch(e){}
  cur=a;a.play().then(()=>{started=true;fade(a,VOL,1400)}).catch(()=>{});
  if(old)fade(old,0,900,()=>old.pause())}

 /* any other sound (a muezzin sample, a dua, a recitation, a video) pauses the music, which comes back when that sound stops */
 let others=0;const MP=HTMLMediaElement.prototype,op=MP.play;
 MP.play=function(){const r=op.apply(this,arguments);if(this!==cur&&!this.muted&&!this.__sndw){this.__sndw=1;const me=this;
   const back=()=>{me.__sndw=0;me.removeEventListener("pause",back);me.removeEventListener("ended",back);others=Math.max(0,others-1);
     if(!others&&on&&cur&&started)cur.play().then(()=>fade(cur,VOL,900)).catch(()=>{})};
   me.addEventListener("pause",back);me.addEventListener("ended",back);others++;if(cur){const c=cur;fade(c,0,400);setTimeout(()=>{if(others)c.pause()},450)}}
  return r};
 function stop(){save();if(cur){const a=cur;fade(a,0,500,()=>a.pause())}}
 /* synthesized sounds: short, quiet, warm */
 function ac(){if(!ctx){const C=W.AudioContext||W.webkitAudioContext;if(!C)return null;ctx=new C()}if(ctx.state==="suspended")ctx.resume();return ctx}
 function tone(f,dur,g,type,f2){const c=ac();if(!c)return;const o=c.createOscillator(),v=c.createGain(),t=c.currentTime;o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
  v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.012);v.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(v).connect(c.destination);o.start(t);o.stop(t+dur+.05)}
 function swish(){const c=ac();if(!c)return;const n=c.sampleRate*.32,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);
  const s=c.createBufferSource(),f=c.createBiquadFilter(),v=c.createGain(),t=c.currentTime;s.buffer=b;f.type="bandpass";f.Q.value=1.4;f.frequency.setValueAtTime(500,t);f.frequency.exponentialRampToValueAtTime(2600,t+.28);
  v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(.05,t+.06);v.gain.exponentialRampToValueAtTime(.0001,t+.3);s.connect(f).connect(v).connect(c.destination);s.start(t)}
 const SFX={tap:()=>tone(880,.12,.035,"sine",660),open:()=>{tone(523,.5,.04,"triangle");setTimeout(()=>tone(784,.6,.035,"triangle"),90)},swish};
 const sfx=k=>{if(on&&SFX[k])try{SFX[k]()}catch(e){}};
 /* the round button */
 const css=`.sndb{position:fixed;z-index:70;left:max(14px,env(safe-area-inset-left,0px));bottom:calc(92px + env(safe-area-inset-bottom,0px));width:46px;height:46px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(255,255,255,.35);background:rgba(10,40,44,.55);color:#fff;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:0 8px 20px rgba(0,0,0,.25);cursor:pointer}
.sndb svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}
.sndb .w{transform-origin:50% 50%}.sndb.on .w i{animation:sndw 1.1s ease-in-out infinite alternate}
.sndb:not(.on) .wv{display:none}.sndb.on .x{display:none}
.sndh{position:fixed;z-index:70;left:calc(max(14px,env(safe-area-inset-left,0px)) + 54px);bottom:calc(98px + env(safe-area-inset-bottom,0px));padding:7px 12px;border-radius:12px;font:700 12px/1.4 Alexandria,system-ui,sans-serif;color:#0f3337;background:#bff1e7;box-shadow:0 8px 20px rgba(0,0,0,.25);animation:sndh 1.6s ease-in-out infinite alternate;pointer-events:none}
@keyframes sndh{to{transform:translateX(-4px)}}
@media (min-width:900px){.sndh{bottom:calc(28px + env(safe-area-inset-bottom,0px))}}
.sndb .eq{display:flex;gap:2px;align-items:flex-end;height:12px;position:absolute;bottom:7px}.sndb .eq i{width:2px;height:4px;border-radius:1px;background:#8fe3d4;opacity:0}
.sndb.on.play .eq i{opacity:1;animation:sndq .9s ease-in-out infinite alternate}.sndb .eq i:nth-child(2){animation-delay:.3s}.sndb .eq i:nth-child(3){animation-delay:.6s}
@keyframes sndq{to{height:11px}}
@media (min-width:900px){.sndb{bottom:calc(22px + env(safe-area-inset-bottom,0px))}}
@media (prefers-reduced-motion:reduce){.sndb .eq i{animation:none!important}}`;
 function mount(){if(D.querySelector(".sndb"))return;const st=D.createElement("style");st.textContent=css;D.head.appendChild(st);
  const b=D.createElement("button");b.type="button";b.className="sndb"+(on?" on":"");b.setAttribute("aria-label","الموسيقى");b.setAttribute("aria-pressed",on?"true":"false");
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path class="wv" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/><path class="x" d="M17 9l5 6M22 9l-5 6"/></svg><span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>';
  b.onclick=e=>{e.stopPropagation();on=!on;try{localStorage.setItem(KEY,on?"1":"0")}catch(x){}b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false");if(on){play(name||base);sfx("tap")}else stop()};
  D.body.appendChild(b);setInterval(()=>b.classList.toggle("play",!!(cur&&!cur.paused)),700);
  /* browsers keep sound off until the first touch: say so, next to the button, until the music starts */
  /* shown at most twice ever, for 4 s, then only the small button stays (2026-12-09: it covered the content on every page) */
  let hn=0;try{hn=+localStorage.getItem("masira.sndHint")||0}catch(e){}
  if(hn<2)setTimeout(()=>{if(started||!on)return;try{localStorage.setItem("masira.sndHint",hn+1)}catch(e){}const h=D.createElement("div");h.className="sndh";h.textContent="♪ المس الشاشة لتبدأ الموسيقى";D.body.appendChild(h);
   const t=setInterval(()=>{if(started||!on){h.remove();clearInterval(t)}},300);setTimeout(()=>{h.style.transition="opacity .5s";h.style.opacity="0";setTimeout(()=>h.remove(),600)},4000)},1500)}
 /* the first touch anywhere starts the music; every tap on something you can press gets its small sound */
 const first=()=>{if(!started&&on)play(name||base)};
 D.addEventListener("pointerdown",first,{capture:true,passive:true});D.addEventListener("keydown",first,{capture:true});
 D.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("a,button,[role=tab],[role=radio]");if(t&&!t.closest(".sndb")&&!t.dataset.nosfx)sfx(t.matches("a")?"open":"tap")},true);
 addEventListener("pagehide",save);D.addEventListener("visibilitychange",()=>{if(D.hidden){save();if(cur)cur.pause()}else if(on&&started&&cur)cur.play().catch(()=>{})});
 W.Snd={start:()=>play(name||base),track:()=>play(base),sfx,get on(){return on}};
 if(D.body)mount();else D.addEventListener("DOMContentLoaded",mount);
 play(base);/* tries at once (works when the browser allows it); otherwise the first touch starts it */
})(window);
