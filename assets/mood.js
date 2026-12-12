/* مسرى — the ONE colour engine of every page (2026-12-09: merges the old «mood» and the new themes).
   Settings saved on the device:
     masira.look  = "light" | "mid" | "dark" | "auto"   (auto: light by day, dark at night, from the sun at the visitor's place)
     masira.mourn = "auto" | "off"                       (auto: black & red through Muharram and on the masumin's martyrdom days)
     masira.mood  = {season:true|false}                  (gentle gold on births and Eids, green and gold in Ramadan)
   It writes on <html>: data-ms (light|mid|dark|mourn), data-theme (day|night, for pages that still read it), data-season.
   Palette: ivory · gold · navy (light), sand (mid), navy (dark, never black), black & red (mourning only).
   Picker: the ☀/☾ button (#themeB) on every page; window.Mood.set({look,mourn}) / window.msLook(look,mourn) from code. */
(function () {
  if (window.Mood) return;
  const R = document.documentElement;
  const get = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };
  let OLD = {}; try { OLD = JSON.parse(get("masira.mood", "{}")) || {}; } catch (e) { }
  const S = {
    look: get("masira.look", OLD.mode === "night" ? "dark" : OLD.mode === "auto" ? "auto" : "light"),
    mourn: get("masira.mourn", "auto"),
    season: OLD.season !== false
  };

  /* ---------- the sun: NOAA approximation ---------- */
  function sun(date, lat, lng) {
    const rad = Math.PI / 180, d = Math.floor(date / 864e5) + 0.5 - 10957.5;
    const g = (357.529 + 0.98560028 * d) * rad, q = 280.459 + 0.98564736 * d;
    const L = (q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * rad, e = (23.439 - 0.00000036 * d) * rad;
    const dec = Math.asin(Math.sin(e) * Math.sin(L)), ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)) / rad / 15;
    const eqt = q / 15 - ((ra % 24) + 24) % 24, noon = 12 - lng / 15 - eqt;
    const ha = a => { const c = (Math.sin(a * rad) - Math.sin(lat * rad) * Math.sin(dec)) / (Math.cos(lat * rad) * Math.cos(dec)); return Math.acos(Math.max(-1, Math.min(1, c))) / rad / 15; };
    const base = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
    const at = h => base + ((h % 24) + 24) % 24 * 36e5;
    const rise = ha(-0.833);
    return { rise: at(noon - rise), set: at(noon + rise) };
  }
  function place() { try { const s = JSON.parse(get("masira.adhan", "{}")); if (s.loc && isFinite(s.loc.lat)) return s.loc; } catch (e) { } return null; }
  function isNight(now) {
    const p = place();
    if (!p) { const h = now.getHours() + now.getMinutes() / 60; return h < 5.5 || h >= 18.5; }
    const s = sun(now, p.lat, p.lng); return +now < s.rise - 30 * 6e4 || +now > s.set + 40 * 6e4;
  }

  /* ---------- the Hijri day (Umm al-Qura, plus the visitor's correction) ---------- */
  function hijri(now) {
    try {
      let adj = 0; try { adj = +(JSON.parse(get("masira.adhan", "{}")).hijriAdj || 0); } catch (e) { }
      if (window.HijriCore) { const h = window.HijriCore.load().of(now); return { m: h.m, d: h.d }; }
      const p = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { month: "numeric", day: "numeric" }).formatToParts(new Date(+now + adj * 864e5));
      return { m: +p.find(x => x.type === "month").value, d: +p.find(x => x.type === "day").value };
    } catch (e) { return null; }
  }
  /* martyrdom / death days of the Fourteen (month-day) → the line shown on the mourning ribbon */
  const SORROW = { "2-7": "ذكرى استشهاد الإمام الحسن المجتبى (ع)", "2-20": "أربعين الإمام الحسين (ع)", "2-28": "ذكرى وفاة النبي الأكرم (ص) واستشهاد الإمام الحسن (ع)",
    "2-29": "ذكرى استشهاد الإمام الرضا (ع)", "2-30": "ذكرى استشهاد الإمام الرضا (ع)", "3-8": "ذكرى استشهاد الإمام الحسن العسكري (ع)", "5-13": "ذكرى استشهاد السيدة فاطمة الزهراء (ع)",
    "6-3": "ذكرى استشهاد السيدة فاطمة الزهراء (ع)", "7-25": "ذكرى استشهاد الإمام موسى الكاظم (ع)", "9-19": "ليلة ضربة أمير المؤمنين (ع)", "9-20": "أمير المؤمنين (ع) جريحاً",
    "9-21": "ذكرى استشهاد أمير المؤمنين علي (ع)", "11-30": "ذكرى استشهاد الإمام الجواد (ع)", "12-7": "ذكرى استشهاد الإمام الباقر (ع)",
    "7-3": "ذكرى استشهاد الإمام علي الهادي (ع)", "1-25": "ذكرى استشهاد الإمام زين العابدين (ع)", "10-25": "ذكرى استشهاد الإمام جعفر الصادق (ع)" };
  const JOY = ["3-17", "6-20", "7-1", "7-10", "7-13", "8-3", "8-4", "8-5", "8-15", "10-1", "10-2", "11-1", "11-11", "12-10", "12-18", "12-24"];
  function mourning(now) {
    const h = hijri(now); if (!h) return null;
    if (h.m === 1) return h.d === 10 ? "عاشوراء: استشهاد الإمام الحسين (ع) وأصحابه" : h.d < 10 ? "ليالي محرّم الحرام" : "شهر محرّم الحرام";
    return SORROW[h.m + "-" + h.d] || null;
  }
  function season(now) {
    const h = hijri(now); if (!h) return "";
    if (JOY.includes(h.m + "-" + h.d)) return "joy";
    return h.m === 9 ? "ramadan" : "";
  }

  /* ---------- apply ---------- */
  const Q = new URLSearchParams(location.search), TEST = (Q.get("mood") || Q.get("ms") || "").toLowerCase();   // preview: ?ms=light|mid|dark|mourn|joy|ramadan
  let sorrow = null;
  function resolve(now) {
    sorrow = S.mourn === "auto" ? mourning(now) : null;
    if (TEST === "mourn") sorrow = sorrow || "ذكرى أليمة";
    if (sorrow) return "mourn";
    if (/^(light|mid|sky|dark)$/.test(TEST)) return TEST;
    if (S.look === "auto") return isNight(now) ? "dark" : "light";
    return /^(light|mid|sky|dark)$/.test(S.look) ? S.look : "light";
  }
  function apply() {
    const now = new Date(), ms = resolve(now);
    R.dataset.ms = ms;
    const theme = ms === "dark" || ms === "mourn" ? "night" : "day";
    R.dataset.theme = theme; R.dataset.phase = ""; R.dataset.pal = ""; R.dataset.grad = "";
    R.dataset.season = ms === "mourn" ? "" : /^(joy|ramadan)$/.test(TEST) ? TEST : S.season ? season(now) : "";
    put("theme2", theme);
    const b = document.getElementById("themeB");
    if (b) b.textContent = { light: "☀", mid: "☀", sky: "☀", dark: "☾", mourn: "☾" }[ms];
    band();
  }
  /* the mourning ribbon, at the top of the home page only */
  function band() {
    let el = document.getElementById("msBand");
    const host = document.getElementById("first") || document.getElementById("msIntro");
    if (!sorrow || !host || !document.body) { if (el) el.remove(); return; }
    if (el && el.dataset.t === sorrow) return;
    if (el) el.remove();
    el = document.createElement("div"); el.id = "msBand"; el.dataset.t = sorrow;
    el.innerHTML = "<span>🖤</span><b></b><span>· عظّم الله أجوركم</span>"; el.querySelector("b").textContent = sorrow;
    host.parentNode.insertBefore(el, host);
  }
  apply(); setInterval(apply, 5 * 6e4);
  addEventListener("DOMContentLoaded", () => setTimeout(apply, 0));
  document.addEventListener("visibilitychange", () => { if (!document.hidden) apply(); });
  function set(o) {
    if (o.look) put("masira.look", S.look = o.look);
    if (o.mourn) put("masira.mourn", S.mourn = o.mourn);
    if (typeof o.season === "boolean") { S.season = o.season; put("masira.mood", JSON.stringify({ season: S.season })); }
    apply();
  }

  /* ---------- the picker ---------- */
  const LOOKS = [["light", "إسليمي", "linear-gradient(135deg,#fbf7ee,#e1c890)"], ["mid", "كثبان", "linear-gradient(135deg,#eef5f0,#4d9a85 170%)"], ["sky", "شريط", "linear-gradient(135deg,#eef2f8,#2f9aa8 170%)"], ["dark", "كحلي", "linear-gradient(135deg,#22325a,#121c3a)"], ["auto", "حسب الوقت", "linear-gradient(135deg,#fbf7ee 50%,#18244a 50%)"]];
  function picker(btn) {
    let p = document.getElementById("moodP");
    if (p) { p.remove(); return; }
    p = document.createElement("div"); p.id = "moodP"; p.setAttribute("role", "dialog"); p.setAttribute("aria-label", "مظهر مسرى");
    const L = window.I18N, now = new Date(), mo = mourning(now);
    let OUT = null; try { if (window.MasiraNative && MasiraNative.getOutsidePrefs) OUT = JSON.parse(MasiraNative.getOutsidePrefs()); } catch (e) { }
    p.innerHTML = (L ? `<b>اللغة</b><div class="mrow" data-noi18n>${L.langs.map(([k, n]) => `<button data-lang="${k}" class="${L.lang === k ? "on" : ""}">${n}</button>`).join("")}</div>` : "")
      + `<b>المظهر</b><div class="mrow lk">${LOOKS.map(([k, n, c]) => `<button data-look="${k}" class="${S.look === k ? "on" : ""}"><i style="background:${c}"></i>${n}</button>`).join("")}</div>
      <label class="mchk"><input type="checkbox" id="moodM" ${S.mourn === "auto" ? "checked" : ""}> ثيمة الحزن تلقائياً</label>
      <small>أسود وأحمر في محرّم وأيام شهادة المعصومين${mo && S.mourn === "auto" ? " · الآن: " + mo : ""}.</small>
      <label class="mchk"><input type="checkbox" id="moodS" ${S.season ? "checked" : ""}> ألوان المناسبات</label>
      <small>ذهبي في الولادات والأعياد، أخضر في شهر رمضان.</small>
      ${OUT ? `<b>خارج التطبيق</b>
      <label class="mchk"><input type="checkbox" id="oPin" ${OUT.pinned ? "checked" : ""}> شريط مسرى الثابت في الإشعارات</label>
      <label class="mchk"><input type="checkbox" id="oDay" ${OUT.dailySaying ? "checked" : ""}> كلمة اليوم كلّ يوم <input type="time" id="oDayT" value="${OUT.dailyTime || "08:00"}" style="margin-inline-start:auto;font:inherit;border:1px solid var(--line);border-radius:8px;padding:1px 4px;background:var(--cell);color:var(--text)"></label>
      <label class="mchk"><input type="checkbox" id="oThu" ${OUT.thursday ? "checked" : ""}> تذكير ليلة الجمعة (دعاء كميل)</label>
      <small>والودجت تضيفه من شاشة الهاتف: اضغط مطوّلاً ← الأدوات ← مسرى.</small>` : ""}
      <div class="mrow" style="margin-top:6px">${window.msSky ? `<button data-sky>✦ سماؤك</button>` : ""}${window.msOnboard ? `<button data-re>إعادة الإعداد</button>` : ""}</div>`;
    document.body.appendChild(p);
    const r = btn.getBoundingClientRect();
    p.style.top = Math.max(8, Math.min(innerHeight - p.offsetHeight - 8, r.bottom + 8)) + "px";
    p.style.left = Math.max(8, Math.min(innerWidth - p.offsetWidth - 8, r.left + r.width / 2 - p.offsetWidth / 2)) + "px";
    const again = () => { p.remove(); picker(btn); };
    p.onclick = e => {
      const t = e.target.closest("button"); if (!t) return;
      if (t.dataset.lang) { if (t.dataset.lang !== window.I18N.lang) window.I18N.set(t.dataset.lang); return; }
      if (t.dataset.re != null) { p.remove(); window.msOnboard(); return; }
      if (t.dataset.sky != null) { p.remove(); window.msSky(); return; }
      if (t.dataset.look) { set({ look: t.dataset.look }); again(); }
    };
    p.querySelector("#moodM").onchange = e => { set({ mourn: e.target.checked ? "auto" : "off" }); again(); };
    p.querySelector("#moodS").onchange = e => { set({ season: e.target.checked }); again(); };
    if (OUT) {
      const N = window.MasiraNative, day = () => { try { N.setDailySaying(p.querySelector("#oDay").checked, p.querySelector("#oDayT").value || "08:00"); } catch (e) { } };
      p.querySelector("#oPin").onchange = e => { try { N.setPinned(e.target.checked); } catch (x) { } };
      p.querySelector("#oDay").onchange = day; p.querySelector("#oDayT").onchange = day;
      p.querySelector("#oThu").onchange = e => { try { N.setThursdayReminder(e.target.checked); } catch (x) { } };
    }
    setTimeout(() => document.addEventListener("click", function off(e) { if (!p.isConnected) { document.removeEventListener("click", off, true); return; } if (!p.contains(e.target) && e.target !== btn) { p.remove(); document.removeEventListener("click", off, true); } }, true), 0);
  }
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("#themeB"); if (!b) return; e.stopImmediatePropagation(); e.preventDefault(); picker(b); }, true);

  /* ---------- the palettes ---------- */
  const pat = c => `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'%3E%3Cg fill='none' stroke='%23${c}' stroke-opacity='.11' stroke-width='1'%3E%3Crect x='28' y='28' width='40' height='40'/%3E%3Crect x='28' y='28' width='40' height='40' transform='rotate(45 48 48)'/%3E%3Ccircle cx='48' cy='48' r='9'/%3E%3Cpath d='M0 48h20M76 48h20M48 0v20M48 76v20'/%3E%3C/g%3E%3C/svg%3E")`;
  const bg = (t1, t2, a, b, c, pc) => `radial-gradient(60% 50% at 12% 8%,${t1},transparent 70%),radial-gradient(55% 45% at 92% 24%,${t2},transparent 70%),${pat(pc)},linear-gradient(170deg,${a} 0%,${b} 50%,${c} 100%)`;
  const P = {
    light: { bg: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 200' fill='none' stroke='%23b8964f' stroke-opacity='0.55' stroke-width='1.2' stroke-linecap='round'%3E%3Cpath d='M-10 120 C 40 60, 110 60, 130 105 C 145 140, 105 160, 92 135 C 82 115, 110 100, 122 118'/%3E%3Cpath d='M130 105 C 160 40, 260 30, 290 90 C 305 125, 270 150, 255 128 C 243 110, 268 95, 280 112'/%3E%3Cpath d='M290 90 C 320 50, 380 50, 430 80'/%3E%3Cpath d='M175 62 C 185 40, 210 35, 222 48 C 205 50, 192 58, 175 62 Z'/%3E%3Cpath d='M60 78 C 55 58, 70 44, 86 46 C 80 60, 72 70, 60 78 Z'/%3E%3Cpath d='M340 62 C 352 46, 372 44, 384 54 C 368 58, 356 62, 340 62 Z'/%3E%3C/svg%3E") center -14px/min(640px,150%) auto no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 200' fill='none' stroke='%23b8964f' stroke-opacity='0.30250000000000005' stroke-width='1.2' stroke-linecap='round'%3E%3Cg transform='rotate%28180 210 100%29'%3E%3Cpath d='M-10 120 C 40 60, 110 60, 130 105 C 145 140, 105 160, 92 135 C 82 115, 110 100, 122 118'/%3E%3Cpath d='M130 105 C 160 40, 260 30, 290 90 C 305 125, 270 150, 255 128 C 243 110, 268 95, 280 112'/%3E%3Cpath d='M290 90 C 320 50, 380 50, 430 80'/%3E%3Cpath d='M175 62 C 185 40, 210 35, 222 48 C 205 50, 192 58, 175 62 Z'/%3E%3Cpath d='M60 78 C 55 58, 70 44, 86 46 C 80 60, 72 70, 60 78 Z'/%3E%3Cpath d='M340 62 C 352 46, 372 44, 384 54 C 368 58, 356 62, 340 62 Z'/%3E%3C/g%3E%3C/svg%3E") center bottom/min(640px,150%) auto no-repeat,radial-gradient(55% 40% at 8% 4%,rgba(190,226,218,.55),transparent 70%),radial-gradient(60% 45% at 96% 88%,rgba(240,222,186,.55),transparent 70%),linear-gradient(180deg,#fbf7ee,#f4ecda)`, base: "#f6efe0",
      t: "color-scheme:light;--text:#2b3040;--muted:#756f62;--ink:#22335c;--ink2b:#34508e;--gdp:#b8964f;--gd2p:#e1c890;--sheet:#fdf9f1;--paper:#fdf9f1;--cell:rgba(255,255,255,.72);--line:rgba(34,51,92,.09);--hl:rgba(255,255,255,.9);--onTeal:#fff;--edge:rgba(34,51,92,.09);--shadow:0 10px 26px rgba(40,50,70,.08);--glass:linear-gradient(160deg,rgba(255,255,255,.82),rgba(255,255,255,.66));--chip:rgba(58,158,160,.11);--chipT:#22807f;--accentT:#b8964f;--acc:#22335c;--acc2:#34508e;--teal:#3a9ea0;--tealT:#22807f;--gold:#b8964f;--gold2:#b8964f;--d1:#5bb8b9;--d2:#22335c;--dacc:#3a9ea0;--sheetBg:#fdf9f1;--sheetT:#2b3040;--dial:rgba(255,255,255,.8);--toastBg:#fdf9f1;--msIv:#fdf9f1;--msIv2:#eee3cc;--msGd:#b8964f;--msGd2:#e1c890;--msInk:#22335c;--msNt:#142142;--msTq:#3a9ea0" },
    mid: { bg: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 200' fill='none' stroke='%234d9a85' stroke-width='1'%3E%3Cpath stroke-opacity='0.5' d='M-20 40 C 70 14, 140 66, 210 40 S 350 14, 440 46'/%3E%3Cpath stroke-opacity='0.455' d='M-20 53 C 70 24, 140 82, 210 53 S 350 24, 440 59'/%3E%3Cpath stroke-opacity='0.409' d='M-20 66 C 70 34, 140 98, 210 66 S 350 34, 440 72'/%3E%3Cpath stroke-opacity='0.364' d='M-20 79 C 70 44, 140 114, 210 79 S 350 44, 440 85'/%3E%3Cpath stroke-opacity='0.318' d='M-20 92 C 70 54, 140 130, 210 92 S 350 54, 440 98'/%3E%3Cpath stroke-opacity='0.273' d='M-20 105 C 70 64, 140 146, 210 105 S 350 64, 440 111'/%3E%3Cpath stroke-opacity='0.227' d='M-20 118 C 70 74, 140 162, 210 118 S 350 74, 440 124'/%3E%3Cpath stroke-opacity='0.182' d='M-20 131 C 70 84, 140 178, 210 131 S 350 84, 440 137'/%3E%3Cpath stroke-opacity='0.136' d='M-20 144 C 70 94, 140 194, 210 144 S 350 94, 440 150'/%3E%3C/svg%3E") center -14px/min(640px,150%) auto no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 200' fill='none' stroke='%234d9a85' stroke-width='1'%3E%3Cg transform='rotate%28180 210 100%29'%3E%3Cpath stroke-opacity='0.275' d='M-20 40 C 70 14, 140 66, 210 40 S 350 14, 440 46'/%3E%3Cpath stroke-opacity='0.25' d='M-20 53 C 70 24, 140 82, 210 53 S 350 24, 440 59'/%3E%3Cpath stroke-opacity='0.225' d='M-20 66 C 70 34, 140 98, 210 66 S 350 34, 440 72'/%3E%3Cpath stroke-opacity='0.2' d='M-20 79 C 70 44, 140 114, 210 79 S 350 44, 440 85'/%3E%3Cpath stroke-opacity='0.175' d='M-20 92 C 70 54, 140 130, 210 92 S 350 54, 440 98'/%3E%3Cpath stroke-opacity='0.15' d='M-20 105 C 70 64, 140 146, 210 105 S 350 64, 440 111'/%3E%3Cpath stroke-opacity='0.125' d='M-20 118 C 70 74, 140 162, 210 118 S 350 74, 440 124'/%3E%3Cpath stroke-opacity='0.1' d='M-20 131 C 70 84, 140 178, 210 131 S 350 84, 440 137'/%3E%3Cpath stroke-opacity='0.075' d='M-20 144 C 70 94, 140 194, 210 144 S 350 94, 440 150'/%3E%3C/g%3E%3C/svg%3E") center bottom/min(640px,150%) auto no-repeat,radial-gradient(55% 40% at 8% 4%,rgba(200,232,218,.6),transparent 70%),radial-gradient(60% 45% at 96% 88%,rgba(240,228,196,.5),transparent 70%),linear-gradient(180deg,#eef5f0,#f5f0e3)`, base: "#f1f3ea",
      t: "color-scheme:light;--text:#263330;--muted:#6a746e;--ink:#1f4a45;--ink2b:#2f6b63;--gdp:#b49656;--gd2p:#dcc58e;--sheet:#fbfaf4;--paper:#fbfaf4;--cell:rgba(255,255,255,.72);--line:rgba(31,74,69,.09);--hl:rgba(255,255,255,.9);--onTeal:#fff;--edge:rgba(31,74,69,.09);--shadow:0 10px 26px rgba(40,50,70,.08);--glass:linear-gradient(160deg,rgba(255,255,255,.82),rgba(255,255,255,.66));--chip:rgba(77,154,133,.12);--chipT:#2f7a66;--accentT:#b49656;--acc:#1f4a45;--acc2:#2f6b63;--teal:#4d9a85;--tealT:#2f7a66;--gold:#b49656;--gold2:#b49656;--d1:#6cb59f;--d2:#1f4a45;--dacc:#4d9a85;--sheetBg:#fbfaf4;--sheetT:#263330;--dial:rgba(255,255,255,.8);--toastBg:#fbfaf4;--msIv:#fbfaf4;--msIv2:#e4eadf;--msGd:#b49656;--msGd2:#dcc58e;--msInk:#1f4a45;--msNt:#123430;--msTq:#4d9a85" },
    sky: { bg: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 200'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' x2='1'%3E%3Cstop offset='0' stop-color='%232f9aa8' stop-opacity='0'/%3E%3Cstop offset='.5' stop-color='%232f9aa8' stop-opacity='0.275'/%3E%3Cstop offset='1' stop-color='%232f9aa8' stop-opacity='0'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M-20 150 C 80 40, 220 40, 260 100 S 380 160, 440 60 L 440 80 C 380 180, 280 130, 250 112 S 90 70, -20 175 Z' fill='url%28%2523g%29'/%3E%3Cpath d='M-20 95 C 90 150, 200 10, 300 60 S 400 120, 440 100' fill='none' stroke='%232f9aa8' stroke-opacity='0.55' stroke-width='1.2'/%3E%3Cpath d='M-20 112 C 90 165, 205 28, 300 78 S 400 138, 440 118' fill='none' stroke='%232f9aa8' stroke-opacity='0.33' stroke-width='.8'/%3E%3C/svg%3E") center -14px/min(640px,150%) auto no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 200'%3E%3Cg transform='rotate%28180 210 100%29'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' x2='1'%3E%3Cstop offset='0' stop-color='%232f9aa8' stop-opacity='0'/%3E%3Cstop offset='.5' stop-color='%232f9aa8' stop-opacity='0.15125000000000002'/%3E%3Cstop offset='1' stop-color='%232f9aa8' stop-opacity='0'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M-20 150 C 80 40, 220 40, 260 100 S 380 160, 440 60 L 440 80 C 380 180, 280 130, 250 112 S 90 70, -20 175 Z' fill='url%28%2523g%29'/%3E%3Cpath d='M-20 95 C 90 150, 200 10, 300 60 S 400 120, 440 100' fill='none' stroke='%232f9aa8' stroke-opacity='0.30250000000000005' stroke-width='1.2'/%3E%3Cpath d='M-20 112 C 90 165, 205 28, 300 78 S 400 138, 440 118' fill='none' stroke='%232f9aa8' stroke-opacity='0.18150000000000002' stroke-width='.8'/%3E%3C/g%3E%3C/svg%3E") center bottom/min(640px,150%) auto no-repeat,radial-gradient(55% 40% at 8% 4%,rgba(214,220,246,.7),transparent 70%),radial-gradient(60% 45% at 96% 88%,rgba(214,238,240,.6),transparent 70%),linear-gradient(180deg,#eef2f8,#f7f3ec)`, base: "#f2f3f4",
      t: "color-scheme:light;--text:#262c3f;--muted:#71768a;--ink:#26346a;--ink2b:#3a4f94;--gdp:#b89a64;--gd2p:#dfc895;--sheet:#fbfbf8;--paper:#fbfbf8;--cell:rgba(255,255,255,.72);--line:rgba(38,52,106,.09);--hl:rgba(255,255,255,.9);--onTeal:#fff;--edge:rgba(38,52,106,.09);--shadow:0 10px 26px rgba(40,50,70,.08);--glass:linear-gradient(160deg,rgba(255,255,255,.82),rgba(255,255,255,.66));--chip:rgba(47,154,168,.11);--chipT:#227c88;--accentT:#b89a64;--acc:#26346a;--acc2:#3a4f94;--teal:#2f9aa8;--tealT:#227c88;--gold:#b89a64;--gold2:#b89a64;--d1:#4fb8c3;--d2:#26346a;--dacc:#2f9aa8;--sheetBg:#fbfbf8;--sheetT:#262c3f;--dial:rgba(255,255,255,.8);--toastBg:#fbfbf8;--msIv:#fbfbf8;--msIv2:#e6e9ef;--msGd:#b89a64;--msGd2:#dfc895;--msInk:#26346a;--msNt:#141d40;--msTq:#2f9aa8" },
    dark: { bg: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 200' fill='none' stroke='%23e3c88f' stroke-opacity='0.35' stroke-width='1.2' stroke-linecap='round'%3E%3Cpath d='M-10 120 C 40 60, 110 60, 130 105 C 145 140, 105 160, 92 135 C 82 115, 110 100, 122 118'/%3E%3Cpath d='M130 105 C 160 40, 260 30, 290 90 C 305 125, 270 150, 255 128 C 243 110, 268 95, 280 112'/%3E%3Cpath d='M290 90 C 320 50, 380 50, 430 80'/%3E%3Cpath d='M175 62 C 185 40, 210 35, 222 48 C 205 50, 192 58, 175 62 Z'/%3E%3Cpath d='M60 78 C 55 58, 70 44, 86 46 C 80 60, 72 70, 60 78 Z'/%3E%3Cpath d='M340 62 C 352 46, 372 44, 384 54 C 368 58, 356 62, 340 62 Z'/%3E%3C/svg%3E") center -14px/min(640px,150%) auto no-repeat,${bg("rgba(31,162,166,.20)", "rgba(80,110,190,.26)", "#24345e", "#1b2a4d", "#141f3d", "24345e")}`, base: "#18244a",
      t: "color-scheme:dark;--text:#ece6d8;--muted:#b9b09c;--ink:#e3c88f;--ink2b:#f3dca6;--gdp:#e3c88f;--gd2p:#f3dca6;--sheet:#1b2a4d;--paper:#1f2d52;--cell:rgba(255,255,255,.06);--line:rgba(227,200,143,.2);--hl:rgba(255,255,255,.1);--edge:rgba(227,200,143,.22);--shadow:0 18px 44px rgba(5,10,25,.45);--glass:linear-gradient(160deg,rgba(40,56,100,.88),rgba(27,42,77,.8));--chip:rgba(31,162,166,.20);--chipT:#7fe0e0;--accentT:#e3c88f;--acc:#1a8f93;--acc2:#2bb3b7;--teal:#3cc3c7;--tealT:#7fe0e0;--gold:#e3c88f;--gold2:#b98a3e;--d1:#f3dca6;--d2:#e3c88f;--dacc:#e3c88f;--sheetBg:#1f2d52;--sheetT:#ece6d8;--dial:rgba(27,42,77,.8);--toastBg:#22325a;--onTeal:#0f1a33;--msIv:#1f2d52;--msIv2:#17223f;--msGd:#e3c88f;--msGd2:#f3dca6;--msInk:#f3dca6;--msNt:#0f1a33" },
    mourn: { bg: bg("rgba(165,31,31,.30)", "rgba(90,20,20,.22)", "#2a1517", "#1a1213", "#120d0e", "a51f1f"), base: "#1a1213",
      t: "color-scheme:dark;--text:#efe6e1;--muted:#b8a8a2;--ink:#f2e6e2;--ink2b:#d0524b;--gdp:#c23a35;--gd2p:#d0524b;--sheet:#1c1415;--paper:#221819;--cell:rgba(255,255,255,.05);--line:rgba(176,38,38,.32);--hl:rgba(255,255,255,.08);--edge:rgba(176,38,38,.35);--shadow:0 18px 44px rgba(0,0,0,.5);--glass:linear-gradient(160deg,rgba(42,28,29,.9),rgba(28,20,21,.86));--chip:rgba(194,58,53,.18);--chipT:#f0a39e;--accentT:#e08a84;--acc:#a51f1f;--acc2:#c23a35;--teal:#c23a35;--tealT:#f0a39e;--gold:#c23a35;--gold2:#a51f1f;--d1:#d0524b;--d2:#a51f1f;--dacc:#c23a35;--sheetBg:#221819;--sheetT:#efe6e1;--dial:rgba(34,24,25,.85);--toastBg:#24191a;--onTeal:#fff;--msIv:#221819;--msIv2:#160f10;--msGd:#a51f1f;--msGd2:#d0524b;--msInk:#f2e6e2;--msNt:#120d0e" }
  };
  const css = Object.entries(P).map(([k, v]) => `html:root[data-ms="${k}"],html.tl-page[data-ms="${k}"]{--bg:${v.bg};${v.t}}
  html[data-ms="${k}"],html[data-ms="${k}"] body{background-color:${v.base}!important}`).join("\n") + `
  /* occasions over light/mid */
  html:root[data-season="joy"]:not([data-ms="dark"]){--bg:${bg("rgba(240,190,90,.46)", "rgba(227,200,143,.30)", "#fffaf0", "#f8edd4", "#efdcb2", "b98a3e")}}
  html:root[data-season="ramadan"]{--acc:#17603f;--acc2:#2a8a5e;--chip:rgba(30,140,90,.14);--chipT:#13633f}
  html:root[data-season="ramadan"]:not([data-ms="dark"]){--bg:${bg("rgba(30,140,90,.20)", "rgba(227,200,143,.34)", "#f6f8ef", "#eef2e2", "#e2e9d0", "2a8a5e")}}
  html[data-ms="mourn"] img{filter:saturate(.6) contrast(1.04)}
  body{transition:color .4s,background-color .6s}
  /* mourning ribbon */
  #msBand{position:relative;z-index:5;display:flex;align-items:center;justify-content:center;gap:10px;padding:9px 14px;text-align:center;font:500 .9rem var(--head,sans-serif);color:#f4e4e1;
   background:linear-gradient(90deg,#120d0e,#5c1212 30%,#7d1414 50%,#5c1212 70%,#120d0e);border-bottom:1px solid #a51f1f;animation:msBand .6s ease both}
  #msBand b{font-family:var(--serif,serif);font-size:1.02rem}
  @keyframes msBand{from{opacity:0;transform:translateY(-100%)}}
  /* picker */
  #moodP{position:fixed;z-index:9999;width:min(310px,calc(100vw - 16px));padding:14px;border-radius:20px;background:var(--paper,#fffaf0);border:1px solid var(--edge);box-shadow:0 20px 50px rgba(15,26,51,.28);color:var(--text);font:500 .85rem/1.6 var(--body,sans-serif);direction:rtl;display:grid;gap:6px;animation:mpIn .35s cubic-bezier(.2,1.3,.4,1) both}
  @keyframes mpIn{from{opacity:0;transform:translateY(-8px) scale(.96)}}
  #moodP b{font:800 .8rem var(--head,sans-serif);color:var(--ink)} #moodP small{color:var(--muted);font-size:.74rem}
  #moodP .mrow{display:flex;gap:6px;flex-wrap:wrap}
  #moodP .mrow button{flex:1;border:1px solid var(--line);background:var(--cell);color:var(--text);border-radius:12px;padding:7px 8px;font:700 .78rem var(--head,sans-serif);cursor:pointer;display:grid;justify-items:center;gap:4px}
  #moodP .mrow button i{width:28px;height:28px;border-radius:50%;border:2px solid var(--edge)}
  #moodP .mrow button.on{background:var(--ink);color:var(--paper);border-color:transparent}
  #moodP .mchk{display:flex;gap:6px;align-items:center;margin-top:4px;font-weight:700} #moodP .mchk input{accent-color:var(--gdp)}
  #moodP .mre{margin-top:6px;border:1px solid var(--gdp);color:var(--ink);background:none;border-radius:99px;padding:8px;font:700 .8rem var(--head,sans-serif);cursor:pointer}
  @media (prefers-reduced-motion:reduce){#msBand,#moodP{animation:none}}`;
  const st = document.createElement("style"); st.id = "moodCss"; st.textContent = css;
  (document.head || R).appendChild(st);
  addEventListener("DOMContentLoaded", () => document.head.appendChild(st));   // after every stylesheet of the page
  window.Mood = { apply, set, mourning, season, get: () => Object.assign({}, S) };
  window.msLook = (look, mourn) => set({ look, mourn });
})();
