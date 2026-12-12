/* «كلمة اليوم» و«موقف اليوم»: one saying and one stance per day, different every day, and fitted to the day when possible.
   Priority: a figure with an occasion today (or tomorrow) → the month's theme (Muharram/Safar: al-Husayn, Ramadan: fasting and the Qur'an…)
   → a steady rotation through the whole bank. Same pick for everyone on the same Hijri day.
   Usage: Daily.today() → Promise<{saying, stance, why}>; Daily.mount(el) renders a card. Needs hijri.js. */
(function () {
  if (window.Daily) return;
  const me = document.currentScript, base = me ? me.src.replace(/assets\/daily\.js.*$/, "") : "";
  const WHO = { prophet: "النبي محمد (ص)", ali: "الإمام علي (ع)", zahra: "السيدة فاطمة الزهراء (ع)", hasan: "الإمام الحسن (ع)", husayn: "الإمام الحسين (ع)", sajjad: "الإمام زين العابدين (ع)", baqir: "الإمام الباقر (ع)", sadiq: "الإمام الصادق (ع)", kazim: "الإمام الكاظم (ع)", rida: "الإمام الرضا (ع)", jawad: "الإمام الجواد (ع)", hadi: "الإمام الهادي (ع)", askari: "الإمام العسكري (ع)", mahdi: "الإمام المهدي (عج)" };
  const MONTH = { 1: { who: ["husayn"], topic: ["حسين", "صبر", "جهاد"] }, 2: { who: ["husayn", "sajjad"], topic: ["حسين", "صبر"] }, 9: { topic: ["صوم", "قرآن", "دعاء", "توبة"] }, 12: { topic: ["حج"] }, 7: { topic: ["عبادة", "دعاء"] }, 8: { topic: ["مهدوية", "دعاء"] } };
  let P = null;
  const load = () => P || (P = Promise.all([
    fetch(base + "data/sayings.json").then(r => r.ok ? r.json() : { items: [] }).catch(() => ({ items: [] })),
    fetch(base + "data/stances.json").then(r => r.ok ? r.json() : { items: [] }).catch(() => ({ items: [] }))
  ]).then(([s, t]) => ({ s: s.items || [], t: t.items || [] })));
  const hash = n => { n = (n ^ 61) ^ (n >>> 16); n = n + (n << 3); n ^= n >>> 4; n = Math.imul(n, 0x27d4eb2d); return (n ^ (n >>> 15)) >>> 0; };
  function pick(list, day, prefer) {
    if (!list.length) return null;
    for (const f of prefer) { const c = list.filter(f); if (c.length) return c[hash(day) % c.length]; }
    return list[(day * 37 + (hash(day) % 7)) % list.length];   // steady walk: every item before any repeats (37 is prime to most sizes)
  }
  async function today(date) {
    const H = window.Hijri; await H.load(); const B = await load();
    const g = H.midday(date || new Date()), h = H.of(g), day = h.y * 400 + h.m * 32 + h.d;
    const occ = [0, 1, 2, 3].flatMap(i => { const x = H.of(H.addDays(g, i)); return H.on(x.m, x.d); }).filter(o => o.who && WHO[o.who] && o.kind !== "amal" && (o.prio || 1) <= 2);
    const fromOcc = occ.length ? occ[0].who : null, mt = MONTH[h.m] || {};
    const prefer = [];
    if (fromOcc) prefer.push(x => x.who === fromOcc);
    if (mt.who) prefer.push(x => mt.who.includes(x.who));
    if (mt.topic) prefer.push(x => (x.topic || []).some(t => mt.topic.includes(t)));
    const stPrefer = [x => x.m === h.m && x.d === h.d].concat(prefer);
    return { saying: pick(B.s, day, prefer), stance: pick(B.t, day + 7, stPrefer), why: fromOcc ? occ[0].t : (mt.topic || mt.who ? H.MONTHS[h.m - 1] : ""), WHO };
  }
  const esc = t => String(t == null ? "" : t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const BOOK = b => /^aalam_(\d+)/.test(b) ? "أعلام الهداية ج" + (+RegExp.$1) : /^mawsua(\d)/.test(b) ? "موسوعة التاريخ الإسلامي ج" + RegExp.$1 : /mafatih/.test(b) ? "مفاتيح الجنان" : /diya/.test(b) ? "ضياء الصالحين" : /book2|sadr/.test(b) ? "أئمة أهل البيت، الصدر" : /insan/.test(b) ? "إنسان بعمر 250 سنة" : /rashida(\d)/.test(b) ? "منذر الحكيم ج" + RegExp.$1 : b;
  const src = s => s && s.book ? `${BOOK(s.book)}${s.page ? " · ص " + s.page : ""}` : "";
  async function mount(el) {
    if (!el) return;
    try {
      const r = await today(); if (!r.saying && !r.stance) return;
      el.innerHTML = `${r.saying ? `<article class="dly q"><small>كلمة اليوم${r.why ? " · " + esc(r.why) : ""}</small><blockquote>«${esc(r.saying.text)}»</blockquote><cite>${esc(WHO[r.saying.who] || "")}<span>${esc(src(r.saying.src))}</span></cite><button class="dshr" type="button">↗ شارك الكلمة صورةً</button></article>` : ""}
      ${r.stance ? `<article class="dly s"><small>موقف اليوم · ${esc(WHO[r.stance.who] || "")}</small><b>${esc(r.stance.title)}</b><p>${esc(r.stance.text)}</p>${r.stance.lesson ? `<p class="ls">${esc(r.stance.lesson)}</p>` : ""}<cite><span>${esc(src(r.stance.src))}</span></cite></article>` : ""}`;
      el.hidden = false;
      const sb = el.querySelector(".dshr"); if (sb) sb.onclick = () => share(r.saying.text, WHO[r.saying.who] || "");
    } catch (e) { }
  }
  /* a share card: ivory, turquoise and navy, with the app's name (the app shares the image; a browser shares or copies the text) */
  function wrap(c, t, w) { const out = []; let line = ""; for (const wd of t.split(/\s+/)) { const x = line ? line + " " + wd : wd; if (c.measureText(x).width > w && line) { out.push(line); line = wd } else line = x } if (line) out.push(line); return out }
  async function share(text, who) {
    const W = 1080, H = 1350, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d");
    try { await document.fonts.load('700 60px "Amiri"') } catch (e) { }
    let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#f7eed9"); g.addColorStop(1, "#e9dbbb"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "#1c3879"; c.fillRect(0, 0, W, 150); c.fillStyle = "#1a8f93"; c.fillRect(0, 150, W, 10);
    c.strokeStyle = "rgba(185,138,62,.7)"; c.lineWidth = 3; c.strokeRect(50, 210, W - 100, H - 330);
    c.direction = "rtl"; c.textAlign = "center"; c.fillStyle = "#f3dca6"; c.font = '700 64px "Amiri",serif'; c.fillText("مسرى", W / 2, 100);
    c.fillStyle = "#1a8f93"; c.font = '700 40px "Alexandria","IBM Plex Sans Arabic",sans-serif'; c.fillText("كلمة اليوم", W / 2, 300);
    let fs = 70; c.font = `700 ${fs}px "Amiri",serif`; let L = wrap(c, "«" + text + "»", W - 220);
    while (L.length * fs * 1.6 > 760 && fs > 38) { fs -= 4; c.font = `700 ${fs}px "Amiri",serif`; L = wrap(c, "«" + text + "»", W - 220) }
    const y0 = 400 + (760 - L.length * fs * 1.6) / 2; c.fillStyle = "#22283a"; L.forEach((l, i) => c.fillText(l, W / 2, y0 + i * fs * 1.6 + fs));
    c.fillStyle = "#1c3879"; c.font = '700 44px "Alexandria","IBM Plex Sans Arabic",sans-serif'; c.fillText(who, W / 2, H - 180);
    c.fillStyle = "#5a5446"; c.font = '500 30px "IBM Plex Sans Arabic",sans-serif'; c.fillText("من تطبيق «مسرى»", W / 2, H - 60);
    const msg = "«" + text + "» — " + who + " · من تطبيق «مسرى»", url = cv.toDataURL("image/png");
    try { if (window.MasiraNative && MasiraNative.shareImage && MasiraNative.shareImage(url, msg)) return } catch (e) { }
    try { const bl = await (await fetch(url)).blob(), fl = new File([bl], "masra.png", { type: "image/png" }); if (navigator.canShare && navigator.canShare({ files: [fl] })) { await navigator.share({ files: [fl], text: msg }); return } } catch (e) { }
    try { await navigator.clipboard.writeText(msg); window.msToast && msToast({ kind: "update", title: "نُسخت الكلمة", body: "الصقها حيث تشاء." }) } catch (e) { }
  }
  const css = `.dly{border-radius:22px;padding:14px 16px;background:var(--cell,rgba(255,255,255,.6));border:1px solid var(--edge,rgba(0,0,0,.08));margin:8px 0}
  .dly small{display:block;font:800 .7rem "Alexandria",sans-serif;color:var(--accentT,#8a6a2a);margin-bottom:6px}
  .dly blockquote{margin:0;font:700 1.15rem/1.9 "Amiri",serif}
  .dly b{display:block;font:700 1.05rem/1.5 "Amiri",serif}
  .dly p{margin:4px 0 0;font:500 .86rem/1.85 "IBM Plex Sans Arabic",sans-serif}
  .dly p.ls{color:var(--accentT,#8a6a2a);font-weight:700}
  .dly .dshr{margin-top:10px;padding:7px 14px;border-radius:99px;border:1px solid var(--edge,#ccc);background:var(--chip,#eee);color:var(--chipT,#0f6f73);font:700 .76rem "Alexandria",sans-serif;cursor:pointer}
  .dly cite{display:flex;justify-content:space-between;gap:8px;margin-top:8px;font:600 .74rem "IBM Plex Sans Arabic",sans-serif;font-style:normal;color:var(--muted,#666)}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  window.Daily = { today, mount, load, share };
})();
