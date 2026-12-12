/* TRIAL (not live): the five fixed tabs — اليوم · المعصومون · اللعبة · الأذان · المزيد.
   Dormant unless the visitor came in through site/_test/ (sessionStorage "nav2"), so the published site is unchanged.
   Standalone: works on pages with or without common.js (tools/adhan pages do not load it). */
(function () {
  let on = false;
  try { if (/\/(_test|trial)\//.test(location.pathname)) sessionStorage.setItem("nav2", "1"); on = sessionStorage.getItem("nav2") === "1"; } catch (e) {}
  window.NAV2 = on;
  if (!on) return;
  const R = document.documentElement; R.classList.add("nav2");
  const pre = /\/(_test|trial)\//.test(location.pathname) ? "../" : "";
  const DIR = /^(localhost|127\.)/.test(location.hostname) ? "_test/" : "trial/";
  const pg = (location.pathname.split("/").pop() || "").replace(/\.html$/, "");
  if (/^(home|_main|index|)$/.test(pg) && !pre) { location.replace(DIR + "today.html"); return; }   /* in the trial, «اليوم» is the home */
  /* one icon family: 24-grid, 1.5 line, rounded, one gold accent shape that fills in when the tab is active */
  const IC = {
    sun: '<path d="M3 18.5h18"/><path d="M6.5 18.5a5.5 5.5 0 0 1 11 0"/><path class="ac" d="M9 18.5a3 3 0 0 1 6 0z"/><path d="M12 6.5V9M5.3 9.8l1.6 1.6M18.7 9.8l-1.6 1.6M3 14.6h2M19 14.6h2"/>',
    figs: '<path d="M5.6 5.6h12.8v12.8H5.6z"/><path d="M12 2.9l9.1 9.1-9.1 9.1L2.9 12z"/><circle class="ac" cx="12" cy="12" r="2.6"/>',
    game: '<path d="M7.2 7.5h9.6a4.7 4.7 0 0 1 4.6 5.6l-.7 3.4a2.4 2.4 0 0 1-4.1 1.1l-2.1-2.4H9.5l-2.1 2.4a2.4 2.4 0 0 1-4.1-1.1l-.7-3.4a4.7 4.7 0 0 1 4.6-5.6z"/><path d="M7.6 10v3.2M6 11.6h3.2"/><circle class="ac" cx="15.6" cy="10.4" r="1.1"/><circle class="ac" cx="17.5" cy="12.6" r="1.1"/>',
    adhan: '<path d="M12 2.8v3.8"/><path class="ac" d="M9.6 9a2.4 2.4 0 0 1 4.8 0z"/><path d="M9.6 9h4.8M8.4 11.5h7.2M10 11.5V21M14 11.5V21M5.5 21h13M10 15.5h4"/>',
    more: '<rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect class="ac" x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/>'
  };
  const TABS = [
    ["sun", DIR + "today.html", "اليوم", /^(today|_main|index|home|)$/],
    ["figs", "path.html", "المعصومون", /^(path|imam|curriculum|husayn)$/],
    ["game", DIR + "games.html", "اللعبة", /^games$/],
    ["adhan", "tools.html", "الأذان", /^(tools|adhan|qibla|tasbih|duas|calendar)$/],
    ["more", DIR + "more.html", "المزيد", /^(more|library|map|slider)$/]
  ];
  /* the road and the manuscript: an ivory page with a double gold-and-ink rule; a dotted road runs along its top edge,
     gilded from «اليوم» up to the tab you are on, with an islimi bud standing on it. The game is a raised mihrab arch. */
  const css = `
  .nav2 .tabbar,.nav2 .topbar .inav,.nav2 .gbtn,.nav2 .dsw.hd,.nav2 #themeB{display:none!important}
  .nav2 body{padding-bottom:calc(92px + env(safe-area-inset-bottom))}
  .n2bar{--gd:#b98a3e;--gd2:#e3c88f;--ink:#1c3879;--ink2:#3a5da8;--mt:#5f5546;--pp:#fbf7ee;position:fixed;z-index:60;left:50%;transform:translateX(-50%);bottom:max(10px,env(safe-area-inset-bottom));width:min(520px,calc(100% - 20px));display:flex;justify-content:space-around;padding:15px 4px 7px;border-radius:22px;
    background:linear-gradient(180deg,#fffdf8,var(--pp) 60%,#f6eedd);border:1px solid rgba(185,138,62,.6);box-shadow:inset 0 0 0 3px var(--pp),inset 0 0 0 4px rgba(28,56,121,.13),0 14px 34px rgba(60,40,10,.2);direction:rtl;animation:n2in .8s cubic-bezier(.16,1,.3,1) both}
  @keyframes n2in{from{opacity:0;transform:translate(-50%,24px)}to{opacity:1;transform:translate(-50%,0)}}
  [data-theme=night] .n2bar{--ink:#f3e6c8;--mt:#a39a88;--pp:#14223a;background:linear-gradient(180deg,#1a2a46,#14223a);box-shadow:inset 0 0 0 3px var(--pp),inset 0 0 0 4px rgba(227,200,143,.18),0 14px 34px rgba(0,0,0,.45)}
  .n2bar .rd,.n2bar .rdg{position:absolute;top:8px;height:0;pointer-events:none}
  .n2bar .rd{inset-inline:16px;border-top:1.5px dotted rgba(28,56,121,.28)}
  [data-theme=night] .n2bar .rd{border-top-color:rgba(243,230,200,.25)}
  .n2bar .rdg{right:16px;width:0;border-top:2px solid var(--gd);border-radius:2px;transition:width .7s cubic-bezier(.16,1,.3,1)}
  .n2bar .ind{position:absolute;top:-2px;width:22px;height:20px;margin-left:-11px;color:var(--gd);transition:left .7s cubic-bezier(.16,1,.3,1),opacity .3s;pointer-events:none;filter:drop-shadow(0 2px 4px rgba(185,138,62,.5))}
  .n2bar .ind svg{width:22px;height:20px;display:block;fill:none;stroke:currentColor;stroke-width:1.3;stroke-linecap:round}
  .n2bar .ind .b{fill:var(--gd);stroke:none}
  .n2bar .wp{position:absolute;top:5px;width:7px;height:7px;margin-left:-3.5px;border-radius:50%;background:var(--pp);border:1.5px solid rgba(28,56,121,.3);pointer-events:none}
  .n2bar .wp.d{background:var(--gd);border-color:var(--gd)}
  .n2bar a{position:relative;z-index:1;flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;padding:5px 0 2px;border-radius:14px;overflow:hidden;text-decoration:none;color:var(--mt);font:600 .74rem/1.2 "Alexandria","IBM Plex Sans Arabic",sans-serif;-webkit-tap-highlight-color:transparent;transition:color .3s}
  .n2bar svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
  .n2bar a>svg{transition:transform .5s cubic-bezier(.16,1,.3,1)}
  .n2bar .ac{fill:transparent;transition:fill .4s,stroke .4s}
  .n2bar a.on{color:var(--ink);font:700 .92rem/1.1 "Amiri",serif}
  .n2bar a.on .ac{fill:var(--gd);stroke:var(--gd)}
  .n2bar a.on>svg{animation:n2b .9s .2s cubic-bezier(.16,1,.3,1) both}
  @keyframes n2b{0%{transform:translateY(5px);opacity:.4}100%{transform:translateY(0);opacity:1}}
  .n2bar .rp{position:absolute;left:50%;top:40%;width:8px;height:8px;margin:-4px;border-radius:50%;background:rgba(185,138,62,.35);animation:n2r .6s ease-out forwards;pointer-events:none}
  @keyframes n2r{to{transform:scale(9);opacity:0}}
  /* the game: a mihrab arch in ink with a gold rim, raised above the page */
  .n2bar a.g{overflow:visible}
  .n2bar a.g .gc{position:relative;width:54px;height:58px;margin-top:-38px;display:grid;place-items:center;padding-top:8px;color:#fff;filter:drop-shadow(0 9px 12px rgba(28,56,121,.35));transition:transform .4s cubic-bezier(.16,1,.3,1)}
  .n2bar a.g .gc .arc{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .n2bar a.g .gc .arc .o{fill:var(--pp);stroke:rgba(185,138,62,.6);stroke-width:1}
  .n2bar a.g .gc .arc .i{fill:url(#n2gr);stroke:var(--gd2);stroke-width:1.2}
  .n2bar a.g .gc .arc .v{fill:none;stroke:var(--gd2);stroke-width:.9;stroke-linecap:round;opacity:.8}
  .n2bar a.g .gc>svg:last-child{position:relative;width:26px;height:26px;stroke-width:1.4}
  .n2bar a.g .ac{fill:var(--gd2);stroke:var(--gd2)}
  .n2bar a.g:active .gc{transform:scale(.93)}
  .n2bar a.g.on{font:700 .92rem/1.1 "Amiri",serif}
  .n2bar a.g.on .gc .arc .v{animation:n2v 2.6s ease-in-out infinite}
  @keyframes n2v{50%{opacity:.25}}
  @media (prefers-reduced-motion:reduce){.n2bar,.n2bar *{animation:none!important;transition:none!important}}`;
  const mount = () => {
    if (document.querySelector(".n2bar")) return;
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    const cur = TABS.findIndex(t => t[3].test(pg));
    const BUD = '<svg viewBox="0 0 22 20"><path d="M11 19V12"/><path class="b" d="M11 2.5c3 2.8 3.6 6.4 0 9.4c-3.6-3-3-6.6 0-9.4z"/><path d="M11 13c-2.6-.4-4.6-2-5.4-4.6M11 13c2.6-.4 4.6-2 5.4-4.6"/></svg>';
    const ARCH = '<svg class="arc" viewBox="0 0 54 58" aria-hidden="true"><defs><linearGradient id="n2gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a5da8"/><stop offset="1" stop-color="#1c3879"/></linearGradient></defs><path class="o" d="M27 -3C33 4 57 11 57 30V58H-3V30C-3 11 21 4 27 -3Z"/><path class="i" d="M27 1C32 7 53 13 53 30V56H1V30C1 13 22 7 27 1Z"/><path class="v" d="M27 7C31 12 47 17 47 31V50H7V31C7 17 23 12 27 7Z"/></svg>';
    document.body.insertAdjacentHTML("beforeend", `<nav class="n2bar" aria-label="التنقل"><span class="rd"></span><span class="rdg"></span>${TABS.map(() => '<i class="wp"></i>').join("")}<span class="ind" aria-hidden="true">${BUD}</span>${TABS.map(([k, u, l], i) => {
      const svg = `<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
      return `<a href="${pre + u}" data-i="${i}" class="${i === cur ? "on" : ""}${k === "game" ? " g" : ""}"${i === cur ? ' aria-current="page"' : ""}>${k === "game" ? `<span class="gc">${ARCH}${svg}</span>` : svg}${l}</a>`}).join("")}</nav>`);
    /* the highlight slides from the tab you came from to this one */
    const bar = document.querySelector(".n2bar"), pill = bar.querySelector(".ind"), A = [...bar.querySelectorAll("a")];
    const WP = [...bar.querySelectorAll(".wp")], gild = bar.querySelector(".rdg");
    const cx = a => a.offsetLeft + a.offsetWidth / 2;
    A.forEach((a, i) => { WP[i].style.left = cx(a) + "px"; });
    const put = (i, anim) => { const a = A[i]; if (!a) return; if (!anim) { pill.style.transition = gild.style.transition = "none"; }
      const g = a.classList.contains("g"); pill.style.opacity = g ? 0 : 1; pill.style.left = cx(a) + "px";
      gild.style.width = Math.max(0, bar.offsetWidth - 16 - cx(a)) + "px";
      WP.forEach((w, j) => { w.classList.toggle("d", j <= i); w.style.opacity = j === i && !g ? 0 : 1; });
      if (!anim) { pill.offsetWidth; pill.style.transition = gild.style.transition = ""; } };
    let prev = -1; try { prev = +(sessionStorage.getItem("nav2tab") ?? -1); sessionStorage.setItem("nav2tab", cur); } catch (e) {}
    put(prev >= 0 && prev !== cur && !A[prev].classList.contains("g") ? prev : cur, false);
    requestAnimationFrame(() => requestAnimationFrame(() => put(cur, true)));
    A.forEach(a => { a.addEventListener("click", () => put(+a.dataset.i, true)); a.addEventListener("pointerdown", () => { if (a.classList.contains("g")) return; const r = document.createElement("i"); r.className = "rp"; a.appendChild(r); setTimeout(() => r.remove(), 650); }); });
    addEventListener("resize", () => { A.forEach((a, i) => { WP[i].style.left = cx(a) + "px"; }); put(cur, false); });
  };
  document.readyState === "loading" ? addEventListener("DOMContentLoaded", mount) : mount();
})();
