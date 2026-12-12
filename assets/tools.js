/* «أدوات المؤمن»: the four tool cards with a live line each.
   Tools.render(container, {big:true}) — needs assets/praytimes.js for the adhan line (optional, hijri.js for the duas line). */
(function () {
  const KAABA = { lat: 21.422487, lng: 39.826206 };
  const AR = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
  const get = k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
  const TOOLS = [
    { id: "adhan", ic: "media/tools/adhan.jpg", href: "adhan.html", t: "الأذان", g: "🕌", img: "atlas/img/mosque.jpg", ds: "المواقيت حسب مرجعك، والمؤذّن، وتنبيه كل صلاة", in: [["مواقيت اليوم", "#today"], ["جدول الأسبوع", "#week-h"], ["المؤذّن", "#muezzin"], ["المرجع والمدينة", "#settings"]] },
    { id: "qibla", ic: "media/tools/qibla.jpg", href: "qibla.html", t: "القبلة", g: "🧭", img: "media/plinth/mecca.jpg", ds: "اتجاه الكعبة المشرّفة من مكانك، وبوصلة في الهاتف", in: [["البوصلة", ""], ["المسافة إلى مكة", ""], ["تغيير المكان", "adhan.html#settings"]] },
    { id: "tasbih", ic: "media/tools/tasbih.jpg", href: "tasbih.html", t: "التسبيح", g: "📿", img: "media/symbol/zahra.jpg", ds: "تسبيحة الزهراء (ع) وعدّاد للأذكار يحفظ عددك", in: [["تسبيحة الزهراء (ع)", ""], ["عدّاد حرّ", ""], ["مجموع اليوم", ""]] },
    { id: "duas", ic: "media/tools/duas.jpg", href: "duas.html", t: "الزيارات والأدعية", g: "📖", img: "media/plinth/karbala.jpg", ds: "زيارات المعصومين وأدعية الأيام والمناسبات", in: [["زيارة اليوم ودعاؤه", "#c=wk"], ["زيارات المعصومين", "#c=ziy"], ["زيارات جامعة ومناسبات", "#c=jam"], ["أدعية", "#c=dua"], ["أعمال الأيام والأشهر", "#c=aml"], ["المفضّلة", "#c=fav"]] }
  ];

  /* qibla bearing (degrees from north, clockwise) and distance in km */
  function qibla(lat, lng) {
    const r = Math.PI / 180, p1 = lat * r, p2 = KAABA.lat * r, dl = (KAABA.lng - lng) * r;
    const b = Math.atan2(Math.sin(dl) * Math.cos(p2), Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl)) / r;
    const h = Math.sin((p2 - p1) / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2;
    return { bearing: (b + 360) % 360, km: 6371 * 2 * Math.asin(Math.sqrt(h)) };
  }

  async function adhanLine() {
    const S = get("masira.adhan");
    if (!S || !S.loc || !window.PT) return "حدّد موقعك";
    try {
      const D = Tools._adhan || (Tools._adhan = await fetch("data/adhan.json").then(r => r.json()));
      S.marjaMethod = (D.marjas[S.marja] || {}).method;
      const tz = S.loc.tz || "", y = PT.ymd(new Date(), tz), T = PT.day(y, S, D.methods), now = Date.now();
      let k = ["fajr", "dhuhr", "maghrib"].concat(S.show && S.show.asr ? ["asr"] : [], S.show && S.show.isha ? ["isha"] : []).filter(x => +T[x] > now).sort((a, b) => T[a] - T[b])[0], at = k && T[k];
      if (!k) { const d = new Date(Date.UTC(y.y, y.m - 1, y.d + 1)); k = "fajr"; at = PT.day({ y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() }, S, D.methods).fajr; }
      const m = Math.round((at - now) / 6e4), h = Math.floor(m / 60);
      return `${PT.NAMES[k]} بعد ${h ? AR(h) + " س " : ""}${AR(m % 60)} د`;
    } catch (e) { return "مواقيت اليوم"; }
  }
  function qiblaLine() {
    const S = get("masira.adhan");
    if (!S || !S.loc) return "حدّد مدينتك أولاً";
    return `${AR(Math.round(qibla(S.loc.lat, S.loc.lng).bearing))}° من الشمال`;
  }
  function tasbihLine() {
    const T = get("masira.tasbih");
    if (!T || !T.today) return "ابدأ تسبيحة الزهراء (ع)";
    const today = new Date().toISOString().slice(0, 10);
    return T.day === today ? `اليوم: ${AR(T.today)} ذكراً` : "ابدأ تسبيح اليوم";
  }
  async function duasLine() {
    if (!window.Hijri) return "قريباً";
    try { await Hijri.load(); const n = Hijri.next(Hijri.midday(new Date())); if (!n) return "أدعية الأيام"; const d = n.days, when = !d ? "اليوم" : d === 1 ? "غداً" : d === 2 ? "بعد يومين" : d <= 10 ? `بعد ${AR(d)} أيام` : `بعد ${AR(d)} يوماً`; return `${n.o.t} · ${when}`; } catch (e) { return "أدعية الأيام"; }
  }

  const Tools = {
    TOOLS, qibla, AR,
    lines: { adhan: adhanLine, qibla: qiblaLine, tasbih: tasbihLine, duas: duasLine },
    render(box, opt) {
      opt = opt || {};
      box.classList.add("tcards"); if (opt.big) box.classList.add("big");
      box.innerHTML = TOOLS.map(x => `<a class="tcard" href="${x.href}" data-tool="${x.id}"><i style="background-image:url(${x.ic})"></i><b>${x.t}</b><span class="lv" data-lv="${x.id}">…</span><span class="ds">${x.ds}</span></a>`).join("");
      const fill = async () => {
        const set = (id, t) => box.querySelectorAll(`[data-lv="${id}"]`).forEach(e => e.textContent = t);
        set("qibla", qiblaLine()); set("tasbih", tasbihLine());
        set("adhan", await adhanLine()); set("duas", await duasLine());
      };
      fill(); clearInterval(box._t); box._t = setInterval(fill, 30000);
    }
  };
  /* one strip on every tool page: the four tools side by side, so the reader moves between them without going back */
  Tools.mountNav = function () {
    const pg = (location.pathname.split("/").pop() || "").replace(/\.html$/, "");
    const cur = TOOLS.findIndex(x => x.href === pg + ".html");
    const hd = document.querySelector(".tl-page header");
    // language and colours (the same panel as the main pages, assets/mood.js), next to the calendar
    if (hd && !document.getElementById("themeB")) {
      const ics = hd.querySelectorAll(":scope > .ic"), last = ics[ics.length - 1];
      const b = `<button class="ic" id="themeB" type="button" aria-label="اللغة والألوان"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.8 3.8 5.8 3.8 9s-1.2 6.2-3.8 9c-2.6-2.8-3.8-5.8-3.8-9S9.4 5.8 12 3z"/></svg></button>`;
      if (last && ics.length > 1) last.insertAdjacentHTML("beforebegin", b); else hd.insertAdjacentHTML("beforeend", b);
    }
    if (cur < 0 || !hd || document.querySelector(".tnav")) return;
    hd.insertAdjacentHTML("afterend", `<nav class="tnav" aria-label="أدوات المؤمن">${TOOLS.map((x, i) => `<a href="${x.href}" class="${i === cur ? "on" : ""}"${i === cur ? ' aria-current="page"' : ""}><i style="background-image:url(${x.ic})"></i><span>${x.t === "الزيارات والأدعية" ? "الأدعية" : x.t}</span></a>`).join("")}<a href="tools.html" class="all" aria-label="كل الأدوات"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/></svg><span>الكل</span></a></nav>`);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", Tools.mountNav); else Tools.mountNav();
  window.Tools = Tools;
})();
