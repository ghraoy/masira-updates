/* «هل جرّبت؟»: a small card that rises from the bottom and reminds the reader of another part of the site.
   It prefers parts the reader has not opened yet, appears once per page (after ~20 s or past the middle of the page),
   rests at least 2 minutes between two cards, and a part the reader closed stays away for 3 days.
   Standalone: works on pages with or without common.js. Loaded by common.js and by the tools pages. */
(function () {
  if (window.Nudge) return;
  const me = document.currentScript, base = me ? me.src.replace(/assets\/nudge\.js.*$/, "") : "";
  const pg = (location.pathname.split("/").pop() || "home").replace(/\.html$/, "") || "home";
  if (/^(popups-lab|start|sample|styles)$/.test(pg) || /\/(_test|trial)\//.test(location.pathname)) return;
  const EXT = { game: "/site/game-live/index.html", levels: "https://claude.ai/artifact/JoGkREXa3EKLpdSqP9a1sg" };
  /* id, where it lives (page names that count as "seen"), link, picture, title, line */
  const ALL = [
    { id: "game", seen: [], u: EXT.game, x: 1, im: "media/husayn/map.jpg", t: "اللعبة: مسيرة الحسين (ع)", s: "مراحل على خارطة تفاعلية، في كل محطة لغز وحكاية." },
    { id: "path", seen: ["path", "imam", "curriculum"], u: "path.html", im: "media/plinth/medina.jpg", t: "رحلتي مع المعصومين", s: "تابع خطواتك مع كل معصوم، خطوة بعد خطوة." },
    { id: "map", seen: ["map"], u: "map.html", im: "media/plinth/karbala.jpg", t: "خريطة المسيرة", s: "مدن المسيرة من مكة إلى سامراء، ومن عاش في كل مدينة." },
    { id: "library", seen: ["library"], u: "library.html", im: "media/husayn/page.jpg", t: "المكتبة", s: "كتب المشروع صفحةً صفحة، مع البحث في نصوصها." },
    { id: "ask", seen: ["ask"], u: "ask.html", im: "media/plinth/kufa.jpg", t: "اسأل المساعد", s: "اسأل عن السيرة، والجواب من الكتب مع أرقام الصفحات." },
    { id: "calendar", seen: ["calendar"], u: "calendar.html", im: "media/plinth/samarra.jpg", t: "التقويم", s: "مناسبات المعصومين على الشهر الهجري، وما يقرب منها." },
    { id: "adhan", seen: ["adhan"], u: "adhan.html", im: "media/tools/adhan.jpg", t: "مواقيت الأذان", s: "المواقيت حسب مرجعك ومدينتك، مع المؤذّن والتنبيه." },
    { id: "qibla", seen: ["qibla"], u: "qibla.html", im: "media/tools/qibla.jpg", t: "القبلة", s: "اتجاه الكعبة المشرّفة من مكانك، وبوصلة في الهاتف." },
    { id: "tasbih", seen: ["tasbih"], u: "tasbih.html", im: "media/tools/tasbih.jpg", t: "التسبيح", s: "تسبيحة الزهراء (ع) وعدّاد يحفظ عددك." },
    { id: "duas", seen: ["duas"], u: "duas.html", im: "media/tools/duas.jpg", t: "الزيارات والأدعية", s: "زيارات المعصومين وأدعية الأيام والمناسبات." }
  ];
  const K = "masira.nudge", now = Date.now();
  let st = {}; try { st = JSON.parse(localStorage.getItem(K) || "{}") || {}; } catch (e) {}
  st.seen = st.seen || {}; st.off = st.off || {};
  const save = () => { try { localStorage.setItem(K, JSON.stringify(st)); } catch (e) {} };
  ALL.forEach(a => { if (a.seen.includes(pg)) st.seen[a.id] = now; });
  save();

  const pick = () => {
    const ok = ALL.filter(a => !a.seen.includes(pg) && !(st.off[a.id] > now - 3 * 864e5) && a.id !== st.lastId);
    if (!ok.length) return null;
    const fresh = ok.filter(a => !st.seen[a.id] && !(st.shown && st.shown[a.id]));
    const pool = fresh.length ? fresh : ok.sort((a, b) => ((st.shown || {})[a.id] || 0) - ((st.shown || {})[b.id] || 0)).slice(0, 3);
    return pool[Math.floor(Math.random() * pool.length)];
  };

  const css = `
  .ndg{--gd:#b98a3e;--gd2:#e3c88f;position:fixed;z-index:70;left:50%;width:min(420px,calc(100% - 20px));bottom:calc(var(--ndb,14px) + env(safe-area-inset-bottom));transform:translate(-50%,140%);
   display:flex;gap:12px;align-items:center;padding:10px 10px 10px 12px;border-radius:22px;direction:rtl;text-align:right;color:#f6efe0;
   background:linear-gradient(160deg,#1f3560,#14223a);border:1px solid rgba(227,200,143,.45);box-shadow:0 22px 50px rgba(8,14,30,.45),inset 0 1px 0 rgba(255,255,255,.12);
   font:500 .82rem/1.6 "IBM Plex Sans Arabic","Alexandria",Tahoma,sans-serif;transition:transform .7s cubic-bezier(.16,1.25,.3,1),opacity .4s;opacity:0}
  .ndg.on{transform:translate(-50%,0);opacity:1}
  .ndg .im{flex:0 0 64px;height:76px;border-radius:15px;background:center/cover;box-shadow:0 0 0 2px var(--gd2),0 8px 16px rgba(0,0,0,.35)}
  .ndg .tx{flex:1;min-width:0}
  .ndg .k{display:inline-block;font:800 .64rem "Alexandria",sans-serif;color:#2a1a05;background:linear-gradient(140deg,#ffe2a8,#e0a85a);padding:2px 9px;border-radius:99px;margin-bottom:3px}
  .ndg b{display:block;font:700 1.12rem/1.3 "Amiri",serif;color:#fff}
  .ndg p{margin:1px 0 0;color:rgba(246,239,224,.78);font-size:.78rem;line-height:1.6}
  .ndg .go{display:inline-flex;margin-top:6px;padding:6px 14px;border-radius:12px;font:800 .78rem "Alexandria",sans-serif;color:#2a1a05;text-decoration:none;background:linear-gradient(140deg,#ffe2a8,#e0a85a)}
  .ndg .x{position:absolute;top:6px;left:8px;width:28px;height:28px;border:0;border-radius:50%;background:rgba(255,255,255,.08);color:rgba(246,239,224,.8);font:700 1rem/1 sans-serif;cursor:pointer}
  .ndg .bar{position:absolute;left:18px;right:18px;bottom:4px;height:2px;border-radius:2px;background:rgba(227,200,143,.25);overflow:hidden}
  .ndg .bar i{display:block;height:100%;width:100%;background:var(--gd2);transform-origin:left;animation:ndgT 14s linear forwards}
  .ndg:hover .bar i{animation-play-state:paused}
  @keyframes ndgT{to{transform:scaleX(0)}}
  @media (prefers-reduced-motion:reduce){.ndg{transition:opacity .3s}.ndg .bar i{animation:none}}`;

  /* the rotating cards: each card is {id, k (badge), t (title), s (line), im, u (link), x (external)} */
  const CITY = { prophet: "medina", ali: "kufa", zahra: "medina", hasan: "medina", husayn: "karbala", sajjad: "medina", baqir: "medina", sadiq: "medina", kazim: "baghdad", rida: "tus", jawad: "baghdad", hadi: "samarra", askari: "samarra", mahdi: "samarra" };
  const NAME = { prophet: "النبي محمد (ص)", ali: "الإمام علي (ع)", zahra: "السيدة الزهراء (ع)", hasan: "الإمام الحسن (ع)", husayn: "الإمام الحسين (ع)", sajjad: "الإمام زين العابدين (ع)", baqir: "الإمام الباقر (ع)", sadiq: "الإمام الصادق (ع)", kazim: "الإمام الكاظم (ع)", rida: "الإمام الرضا (ع)", jawad: "الإمام الجواد (ع)", hadi: "الإمام الهادي (ع)", askari: "الإمام العسكري (ع)", mahdi: "الإمام المهدي (عج)" };
  const ORDER = Object.keys(NAME);
  const WD = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"], WDN = { sat: "السبت", sun: "الأحد", mon: "الإثنين", tue: "الثلاثاء", wed: "الأربعاء", thu: "الخميس", fri: "الجمعة" };
  const WZ = { sat: "النبي (ص)", sun: "أمير المؤمنين والزهراء (ع)", mon: "الحسن والحسين (ع)", tue: "السجاد والباقر والصادق (ع)", wed: "الكاظم والرضا والجواد والهادي (ع)", thu: "الإمام العسكري (ع)", fri: "صاحب الزمان (عج)" };
  const AR = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
  const need = (g, f) => window[g] ? Promise.resolve() : new Promise(r => { const x = document.createElement("script"); x.src = base + "assets/" + f; x.onload = r; x.onerror = r; document.head.appendChild(x); });
  let ctx = null;
  async function context() {
    if (ctx) return ctx;
    ctx = {};
    try {
      await need("Hijri", "hijri.js"); const H = window.Hijri; await H.load();
      const g = H.midday(new Date()); ctx.H = H; ctx.h = H.of(g);
      const imp = o => o.who && NAME[o.who] && o.kind !== "amal" && o.kind !== "event" && (o.prio || 1) <= 2;
      ctx.near = H.next(g, 10, imp);     // an occasion of a Ma'sum or a member of the house within 10 days
      ctx.soon = H.next(g, 40, imp);
    } catch (e) {}
    try { await need("Daily", "daily.js"); const B = await window.Daily.load(); ctx.stances = B.t || []; } catch (e) { ctx.stances = []; }
    return ctx;
  }
  const dayKey = () => WD[new Date().getDay()];
  const B = {
    occ(c) { const n = c.near; if (!n) return null; const o = n.o;
      return { id: "occ-" + o.m + "-" + o.d, k: n.days ? `بعد ${AR(n.days)} ${n.days > 2 ? "أيام" : "يوم"}` : "مناسبة اليوم", t: o.t, s: `${o.kind === "birth" ? "استعدّ للمناسبة" : "أحيِ الذكرى"} بالتعرّف على سيرة ${NAME[o.who]} ومحطاته.`, im: `media/plinth/${CITY[o.who]}.jpg`, u: `imam.html?w=${o.who}` }; },
    life(c) { const day = Math.floor(Date.now() / 864e5); const nw = c.near && c.near.o.who && NAME[c.near.o.who] ? c.near.o.who : null, sw = c.soon && c.soon.o.who && NAME[c.soon.o.who] ? c.soon.o.who : null;
      const w = nw || (sw && day % 2 ? sw : ORDER[day % ORDER.length]);
      if (pg === "imam" && new URLSearchParams(location.search).get("w") === w) return null;
      return { id: "life-" + w, k: "من حياة", t: NAME[w], s: "محطات حياته على الخارطة، ومن عاصره، وقصته المصوّرة.", im: `media/plinth/${CITY[w]}.jpg`, u: `imam.html?w=${w}` }; },
    stance(c) { const L = c.stances || []; if (!L.length) return null;
      const w = c.near ? c.near.o.who : (c.soon ? c.soon.o.who : null), day = Math.floor(Date.now() / 864e5);
      const prefs = [x => x.who === w && (x.topic || []).includes("سياسة"), x => (x.topic || []).includes("سياسة"), x => x.who === w, () => true];
      let pool = []; for (const f of prefs) { pool = L.filter(f); if (pool.length) break; }
      const x = pool[(day * 7 + (st.n || 0)) % pool.length];
      return { id: "st-" + x.id, k: (x.topic || []).includes("سياسة") ? "موقف سياسي" : "موقف", t: x.title, s: x.lesson || (NAME[x.who] || ""), im: `media/plinth/${CITY[x.who] || "medina"}.jpg`, u: `imam.html?w=${x.who}` }; },
    dua() { if (pg === "duas") return null; const k = dayKey(); return { id: "dua-" + k, k: "دعاء اليوم", t: `دعاء يوم ${WDN[k]}`, s: "من أدعية أيام الأسبوع في «مفاتيح الجنان».", im: "media/tools/duas.jpg", u: `duas.html#o=w-dua-${k}` }; },
    ziy() { if (pg === "duas") return null; const k = dayKey(); return { id: "ziy-" + k, k: "زيارة اليوم", t: `زيارة ${WZ[k]}`, s: `زيارة يوم ${WDN[k]} كما في كتب الزيارات.`, im: "media/tools/duas.jpg", u: `duas.html#o=w-ziy-${k}` }; },
    site() { const a = pick(); return a && { id: a.id, k: st.seen[a.id] ? "عُد إليها" : "هل جرّبت؟", t: a.t, s: a.s, im: a.im, u: a.u, x: a.x, site: 1 }; }
  };
  /* rotation: dua → occasion/life → stance → ziyara → site part → life …; an occasion within 10 days comes back every other card */
  const ROT = ["dua", "occ", "stance", "ziy", "life", "site", "occ", "stance", "life", "site"];
  async function next() {
    const c = await context();
    for (let i = 0; i < ROT.length; i++) {
      const n = ((st.n || 0) + i) % ROT.length, a = B[ROT[n]](c);
      if (a && !(st.off[a.id] > now - 3 * 864e5) && a.id !== st.lastId) { st.n = n + 1; return a; }
    }
    return null;
  }

  let shown = false, timer = 0;
  async function show(force) {
    if (shown || document.hidden) return;
    if (!force && st.at && now - st.at < 2 * 60e3 && Date.now() - st.at < 2 * 60e3) return;
    if (document.querySelector(".sheet.on,.modal.on,[role=dialog][open],.stage3,#sheet:not([hidden])")) return;
    shown = true;
    const a = await next(); if (!a) { shown = false; return; }
    st.at = Date.now(); st.lastId = a.id; st.shown = st.shown || {}; st.shown[a.id] = Date.now(); save();
    const s = document.createElement("style"); s.textContent = css; document.head.appendChild(s);
    const tb = document.querySelector(".tabbar,.n2bar");
    const off = tb && getComputedStyle(tb).display !== "none" ? Math.round(tb.getBoundingClientRect().height) + 22 : 14;
    const el = document.createElement("aside");
    el.className = "ndg"; el.setAttribute("aria-live", "polite"); el.style.setProperty("--ndb", off + "px");
    const href = a.x ? a.u : base + a.u, esc = t => String(t || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    el.innerHTML = `<span class="im" style="background-image:url(${base + a.im})"></span><div class="tx"><span class="k">${esc(a.k)}</span><b>${esc(a.t)}</b><p>${esc(a.s)}</p><a class="go" href="${href}"${a.x ? ' target="_blank" rel="noopener"' : ""}>افتح ←</a></div><button class="x" aria-label="إخفاء">×</button><span class="bar"><i></i></span>`;
    document.body.appendChild(el);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("on")));
    setTimeout(() => el.classList.add("on"), 60);
    let hold = false, t = setTimeout(close, 14000);
    el.addEventListener("pointerenter", () => { hold = true; clearTimeout(t); });
    el.addEventListener("pointerleave", () => { hold = false; t = setTimeout(close, 6000); });
    el.querySelector(".x").onclick = () => { st.off[a.id] = Date.now(); save(); hold = false; close(); };
    el.querySelector(".go").addEventListener("click", () => { if (a.site) st.seen[a.id] = Date.now(); save(); });
    function close() { if (hold) return; el.classList.remove("on"); setTimeout(() => el.remove(), 700); }
  }
  function arm() {
    timer = setTimeout(show, 20000);
    const onS = () => { const h = document.documentElement.scrollHeight - innerHeight; if (h > 400 && scrollY / h > 0.55) { removeEventListener("scroll", onS); setTimeout(show, 800); } };
    addEventListener("scroll", onS, { passive: true });
  }
  window.Nudge = { show: () => { st.at = 0; shown = false; show(1); }, reset: () => { st = { seen: {}, off: {} }; save(); } };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", arm); else arm();

  /* In the Android app: at most TWO notifications a day (the adhan alarms are separate, chosen by the user).
     Morning 8:30 — كلمة اليوم / دعاء اليوم / زيارة اليوم in turn. Evening 8:00 — tomorrow's occasion if there is one,
     otherwise a stance (political ones first), a figure's life, or a part of the site not yet opened. Planned 30 days ahead,
     refreshed at most once a day. */
  const N = window.MasiraNative;
  if (N && N.scheduleOccasions) setTimeout(async () => {
    try { if (localStorage.getItem("masira.notifDay") === new Date().toDateString()) return; } catch (e) {}
    const c = await context(), H = c.H; if (!H) return;
    try { await need("Daily", "daily.js"); } catch (e) {}
    const at = (g, h, m) => { const d = new Date(g); d.setHours(h, m, 0, 0); return +d; };
    const cut = (t, n) => (t = String(t || "")).length > n ? t.slice(0, n - 1) + "…" : t;
    const today = H.midday(new Date()), morning = [], evening = [];
    const imp = o => o.who && NAME[o.who] && o.kind !== "amal" && o.kind !== "event" && (o.prio || 1) <= 2;
    const unseen = ALL.filter(a => !/^https?:/.test(a.u) && !st.seen[a.id]);
    for (let i = 0; i < 30; i++) {
      const g = H.addDays(today, i), wd = WD[g.getDay()], hd = H.of(g), tm = H.of(H.addDays(g, 1)), dn = Math.floor(+g / 864e5);
      // morning
      let mo = null;
      if (dn % 3 === 0 && window.Daily) { try { const r = await Daily.today(g); if (r.saying) mo = { title: "كلمة اليوم · " + (NAME[r.saying.who] || ""), body: cut(r.saying.text, 160), page: "calendar.html" }; } catch (e) {} }
      if (!mo && dn % 3 !== 2) mo = { title: "دعاء اليوم", body: `دعاء يوم ${WDN[wd]} من «مفاتيح الجنان».`, page: `duas.html#o=w-dua-${wd}` };
      if (!mo) mo = { title: "زيارة اليوم", body: `زيارة ${WZ[wd]} في يوم ${WDN[wd]}.`, page: `duas.html#o=w-ziy-${wd}` };
      morning.push(Object.assign({ at: at(g, 8, 30) }, mo));
      // evening
      const occ = H.on(tm.m, tm.d).filter(o => imp(o) || o.prio === 1)[0];
      let ev = null;
      if (occ) ev = { title: "غداً: " + occ.t, body: H.label(tm).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]) + (occ.who && NAME[occ.who] ? ` · تعرّف على سيرة ${NAME[occ.who]}` : ""), page: occ.who && NAME[occ.who] ? `imam.html?w=${occ.who}` : "calendar.html" };
      else {
        const k = dn % 3, L = c.stances || [];
        if (k === 0 && L.length) { const pol = L.filter(x => (x.topic || []).includes("سياسة")), pool = pol.length ? pol : L, x = pool[dn % pool.length]; ev = { title: ((x.topic || []).includes("سياسة") ? "موقف سياسي · " : "موقف · ") + (NAME[x.who] || ""), body: cut(x.title + (x.lesson ? " — " + x.lesson : ""), 160), page: `imam.html?w=${x.who}` }; }
        else if (k === 1 || !unseen.length) { const w = ORDER[dn % ORDER.length]; ev = { title: "من حياة " + NAME[w], body: "محطات حياته على الخارطة، ومن عاصره، وقصته المصوّرة.", page: `imam.html?w=${w}` }; }
        else { const a = unseen[dn % unseen.length]; ev = { title: "هل جرّبت؟ " + a.t, body: a.s, page: a.u }; }
      }
      evening.push(Object.assign({ at: at(g, 20, 0) }, ev));
    }
    const now2 = Date.now();
    try { N.scheduleOccasions(JSON.stringify(evening.filter(x => x.at > now2))); N.scheduleReminders(JSON.stringify(morning.filter(x => x.at > now2))); localStorage.setItem("masira.notifDay", new Date().toDateString()); } catch (e) {}
  }, 4000);
})();
