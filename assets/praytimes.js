/* Prayer-time engine for «مسرى» (the same maths as the Android PrayTimes.java).
   Standard solar-angle method (as in PrayTimes.org): fajr/isha/maghrib by the sun's depression angle,
   Ja'fari midnight (half of sunset → next fajr), imsak a fixed number of minutes before fajr.
   PT.day(dateObj, settings, methods) -> {imsak,fajr,sunrise,dhuhr,asr,sunset,maghrib,isha,midnight} as Date objects. */
(function () {
  const D2R = Math.PI / 180, R2D = 180 / Math.PI;
  const sin = d => Math.sin(d * D2R), cos = d => Math.cos(d * D2R), tan = d => Math.tan(d * D2R);
  const asin = x => R2D * Math.asin(x), acos = x => R2D * Math.acos(x), atan2 = (y, x) => R2D * Math.atan2(y, x), acot = x => R2D * Math.atan(1 / x);
  const fixA = a => a - 360 * Math.floor(a / 360), fixH = h => h - 24 * Math.floor(h / 24);

  function julian(y, m, d) {
    if (m <= 2) { y -= 1; m += 12; }
    const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
  }
  function sunPos(jd) {
    const D = jd - 2451545.0, g = fixA(357.529 + 0.98560028 * D), q = fixA(280.459 + 0.98564736 * D);
    const L = fixA(q + 1.915 * sin(g) + 0.020 * sin(2 * g)), e = 23.439 - 0.00000036 * D;
    const RA = atan2(cos(e) * sin(L), cos(L)) / 15;
    return { decl: asin(sin(e) * sin(L)), eqt: q / 15 - fixH(RA) };
  }

  /* compute the times of one day in UTC hours (may be <0 or >24) */
  function raw(y, m, d, lat, lng, P) {
    const jd = julian(y, m, d) - lng / (15 * 24);
    const midDay = t => fixH(12 - sunPos(jd + t).eqt);
    const angleTime = (angle, t, ccw) => {
      const s = sunPos(jd + t), noon = midDay(t);
      const T = acos((-sin(angle) - sin(s.decl) * sin(lat)) / (cos(s.decl) * cos(lat))) / 15;
      return noon + (ccw ? -T : T);
    };
    const asrTime = (f, t) => { const s = sunPos(jd + t); return angleTime(-acot(f + tan(Math.abs(lat - s.decl))), t); };
    // two passes: first with rough guesses, then refined with the first result
    let t = { fajr: 5, sunrise: 6, dhuhr: 12, asr: 13, sunset: 18, maghrib: 18, isha: 18 };
    for (let k = 0; k < 2; k++) {
      const g = x => x / 24;
      t = {
        fajr: angleTime(P.fajr, g(t.fajr), true),
        sunrise: angleTime(0.833, g(t.sunrise), true),
        dhuhr: midDay(g(t.dhuhr)),
        asr: asrTime(P.asr || 1, g(t.asr)),
        sunset: angleTime(0.833, g(t.sunset)),
        maghrib: angleTime(P.maghrib, g(t.maghrib)),
        isha: angleTime(P.isha, g(t.isha))
      };
    }
    // high latitudes: if an angle never happens, use a share of the night (angle/60)
    const night = 24 - (t.sunset - t.sunrise);
    const portion = a => a / 60 * night;
    if (!isFinite(t.fajr) || t.sunrise - t.fajr > portion(P.fajr)) t.fajr = t.sunrise - portion(P.fajr);
    if (!isFinite(t.isha) || t.isha - t.sunset > portion(P.isha)) t.isha = t.sunset + portion(P.isha);
    if (!isFinite(t.maghrib) || t.maghrib - t.sunset > portion(P.maghrib)) t.maghrib = t.sunset + portion(P.maghrib);
    // Ja'fari midnight: halfway between sunset and the next fajr
    t.midnight = t.sunset + (t.fajr + 24 - t.sunset) / 2;
    for (const k in t) t[k] -= lng / 15;            // local solar -> UTC
    return t;
  }

  const PT = {
    /* methods come from data/adhan.json; these are fallbacks */
    METHODS: {
      jafari: { name: 'معهد الجيوفيزياء في قم (الجعفري)', fajr: 16, isha: 14, maghrib: 4 },
      tehran: { name: 'معهد الجيوفيزياء في طهران', fajr: 17.7, isha: 14, maghrib: 4.5 }
    },
    ORDER: ['imsak', 'fajr', 'sunrise', 'dhuhr', 'asr', 'sunset', 'maghrib', 'isha', 'midnight'],
    NAMES: { imsak: 'الإمساك', fajr: 'الفجر', sunrise: 'الشروق', dhuhr: 'الظهر', asr: 'العصر', sunset: 'الغروب', maghrib: 'المغرب', isha: 'العشاء', midnight: 'منتصف الليل' },
    params(S, methods) {
      const M = Object.assign({}, PT.METHODS, methods || {});
      if (S.method === 'custom' && S.custom) return Object.assign({ asr: 1 }, S.custom);
      const key = S.method && S.method !== 'auto' ? S.method : 'jafari';   // times follow the place only; the marja sets the Hijri calendar, not the method
      return Object.assign({ asr: 1 }, M[key] || M.jafari);
    },
    /* date: any Date on the wanted calendar day in the place's own zone (y,m,d are read in that zone) */
    day(ymd, S, methods) {
      const P = PT.params(S, methods), L = S.loc;
      const t = raw(ymd.y, ymd.m, ymd.d, L.lat, L.lng, P);
      t.imsak = t.fajr - (S.imsak == null ? 10 : S.imsak) / 60;
      const base = Date.UTC(ymd.y, ymd.m - 1, ymd.d), out = {};
      for (const k of PT.ORDER) {
        const adj = (S.adj && S.adj[k]) || 0;
        // round up to the next minute, as printed timetables do
        out[k] = new Date(Math.ceil((base + t[k] * 3600e3) / 60e3) * 60e3 + adj * 60e3);
      }
      return out;
    },
    /* today's y/m/d in a time zone (IANA name or '' for the device zone) */
    ymd(date, tz) {
      const p = {}; new Intl.DateTimeFormat('en-CA', Object.assign({ year: 'numeric', month: 'numeric', day: 'numeric' }, tz ? { timeZone: tz } : {}))
        .formatToParts(date).forEach(x => p[x.type] = +x.value);
      return { y: p.year, m: p.month, d: p.day };
    },
    fmt(date, tz, h24) {
      return new Intl.DateTimeFormat('ar-IQ-u-nu-arab', Object.assign({ hour: 'numeric', minute: '2-digit', hour12: !h24 }, tz ? { timeZone: tz } : {})).format(date);
    }
  };
  window.PT = PT;
})();
