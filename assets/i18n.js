/* Languages: العربية (source) · فارسی · English.
   The pages stay written in Arabic; for another language this script loads its dictionary (assets/i18n-<lang>.js,
   built from data/i18n/<lang>.json) before the page paints, then translates text nodes and a few attributes,
   also those added later by the page's scripts. Book texts (Quran, duas, quotes) are never touched: mark their
   containers with data-noi18n (or lang="ar"). Long prose without an exact entry is left as it is. */
(function () {
  var W = window, D = document, KEY = "masira.lang", LANGS = { ar: "rtl", fa: "rtl", en: "ltr" };
  var lang = "ar";
  try { lang = localStorage.getItem(KEY) || "ar"; } catch (e) {}
  try { var q = new URLSearchParams(location.search).get("lang"); if (q && LANGS[q]) { lang = q; localStorage.setItem(KEY, q); } } catch (e) {}
  if (!LANGS[lang]) lang = "ar";
  var html = D.documentElement;
  html.lang = lang; html.dir = LANGS[lang]; html.dataset.lang = lang;

  var I = W.I18N = {
    lang: lang, langs: [["ar", "العربية"], ["fa", "فارسی"], ["en", "English"]],
    set: function (l) { try { localStorage.setItem(KEY, l); } catch (e) {} try { var u = new URL(location.href); if (u.searchParams.has("lang")) { u.searchParams.delete("lang"); location.replace(u.href); return; } } catch (e) {} location.reload(); },
    t: function (s) { return s; },
    digits: function (s) { return s; }
  };
  if (lang === "ar") return;

  // the dictionary is a plain script so it is ready before the first paint
  // the dictionary sits next to this script (pages in sub-folders load it as ../assets/i18n.js)
  var me = D.currentScript, src = me ? me.getAttribute("src") : "assets/i18n.js";
  D.write('<script src="' + src.replace(/i18n\.js/, "i18n-" + lang + ".js") + '"><\/script>');
  // the figure this page is about (imam.html?w=baqir, atlas …?fig=zahra, husayn.html): its translated content, if there is one
  var FIG = "";
  try { var qs = new URLSearchParams(location.search); FIG = qs.get("w") || qs.get("fig") || ""; } catch (e) {}
  if (!FIG && /husayn\.html$/.test(location.pathname)) FIG = "husayn";
  // (the build writes a file for each of the 14 figures, empty until its content is translated)
  if (/^(prophet|zahra|ali|hasan|husayn|sajjad|baqir|sadiq|kazim|rida|jawad|hadi|askari|mahdi)$/.test(FIG))
    D.write('<script src="' + src.replace(/i18n\.js/, "i18n-" + lang + "-" + FIG + ".js") + '"><\/script>');
  // hide the Arabic first paint until the page is translated (never longer than 1.5 s)
  var veil = D.createElement("style"); veil.id = "i18nVeil"; veil.textContent = "body{visibility:hidden}";
  D.head ? D.head.appendChild(veil) : html.appendChild(veil);
  setTimeout(function () { veil.remove(); }, 1500);
  // the pages fix direction:rtl in their CSS; English turns it, except book texts left in Arabic (they get dir="rtl")
  if (LANGS[lang] === "ltr") {
    var ltr = D.createElement("style"); ltr.textContent = "body,body *:not([dir]):not([lang=ar]){direction:ltr!important}";
    D.head ? D.head.appendChild(ltr) : html.appendChild(ltr);
  }

  // dates and times written by the pages with an Arabic locale follow the chosen language (Gregorian calendar)
  var LOC = lang === "en" ? "en-GB" : "fa-IR-u-ca-gregory";
  function loc(l) { var x = Array.isArray(l) ? l[0] : l; return typeof x === "string" && /^ar(-|$)/.test(x) ? LOC : l; }
  try {
    var DTF = Intl.DateTimeFormat;
    var NDTF = function (l, o) { return new DTF(loc(l), o); };
    NDTF.prototype = DTF.prototype; NDTF.supportedLocalesOf = DTF.supportedLocalesOf;
    Intl.DateTimeFormat = NDTF;
    ["toLocaleDateString", "toLocaleTimeString", "toLocaleString"].forEach(function (m) {
      var f = Date.prototype[m]; Date.prototype[m] = function (l, o) { return f.call(this, loc(l), o); };
    });
  } catch (e) {}

  var AR_DIG = "٠١٢٣٤٥٦٧٨٩", FA_DIG = "۰۱۲۳۴۵۶۷۸۹";
  I.digits = lang === "en"
    ? function (s) { return s.replace(/[٠-٩]/g, function (d) { return AR_DIG.indexOf(d); }).replace(/[۰-۹]/g, function (d) { return FA_DIG.indexOf(d); }).replace(/،/g, ",").replace(/؛/g, ";").replace(/؟/g, "?"); }
    : function (s) { return s.replace(/[٠-٩]/g, function (d) { return FA_DIG[AR_DIG.indexOf(d)]; }).replace(/ي/g, "ی").replace(/ك/g, "ک")
        .replace(/(^|[^A-Za-z0-9_.\/#?=&%-])(\d+)(?![A-Za-z_])/g, function (m, p, n) { return p + n.replace(/\d/g, function (d) { return FA_DIG[d]; }); }); };

  var DICT = null, RX = null, done = new WeakMap();
  var LETTER = "\\u0621-\\u064A\\u066E-\\u06D3\\u06FA-\\u06FF";
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function ready() {
    if (DICT) return true;
    DICT = W.I18N_DICT || null; if (!DICT) return false;
    if (W.I18N_DICT_C) { for (var ck in W.I18N_DICT_C) { DICT[ck] = W.I18N_DICT_C[ck]; I.content = true; } }
    // phrases inside a longer label, longest first, never inside another word
    // short words (من، في …) only as whole labels, never inside a sentence; the units س/د/ص are the exception
    var keys = Object.keys(DICT).filter(function (k) { return DICT[k] && DICT[k] !== k && (k.length > 2 || /^[سدص]$/.test(k)); })
      .sort(function (a, b) { return b.length - a.length; });
    if (keys.length) RX = new RegExp("(^|[^" + LETTER + "])(" + keys.map(esc).join("|") + ")(?=$|[^" + LETTER + "])", "g");
    return true;
  }
  function arabicShare(s) { var a = (s.match(/[ء-ي]/g) || []).length, l = (s.match(/[A-Za-zء-يکیپچژگ]/g) || []).length; return l ? a / l : 0; }
  function norm(s) { return s.replace(/\s+/g, " ").trim(); }
  var PAT = lang === "en"
    ? [[/ج\s?(\d+)[،,]?\s?ص\s?([\d–-]+)/g, "vol. $1, p. $2"], [/(\d+)\s?هـ/g, "$1 AH"], [/(\d+)\s?ق\.هـ/g, "$1 BH"]]
    : [[/ج\s?(\d+)[،,]?\s?ص\s?([\d–-]+)/g, "ج $1، ص $2"], [/(\d+)\s?هـ/g, "$1 ق"]];
  function pat(s) { for (var i = 0; i < PAT.length; i++) s = s.replace(PAT[i][0], PAT[i][1]); return s; }
  I.t = function (s) {
    if (!s || !ready()) return s;
    var p0 = pat(s); if (p0 !== s && !/[ء-ي]/.test(p0)) return I.digits(p0);
    var k = norm(s), v = DICT[k];
    if (v == null) v = DICT[k.replace(/^[\s·،:]+|[\s·،:]+$/g, "")];
    if (v != null) return I.digits(s.replace(k, v));
    var r = RX && k.length <= 140 ? p0.replace(RX, function (m, pre, key) { return pre + DICT[key]; }) : p0;
    if (r === s && arabicShare(s) > 0.5) return s;   // untranslated Arabic prose (a hadith, a book line): untouched
    // a sentence only partly covered stays wholly Arabic rather than a mix of two languages
    if (r !== s && lang === "en" && (r.match(/[ء-ي]/g) || []).length > 0) return s;
    return I.digits(r);
  };
  function skip(el) {
    for (; el && el !== D.body; el = el.parentElement) {
      var n = el.nodeName;
      if (n === "SCRIPT" || n === "STYLE" || n === "TEXTAREA" || n === "CODE") return true;
      if (el.hasAttribute && (el.hasAttribute("data-noi18n") || el.getAttribute("lang") === "ar")) return true;
    }
    return false;
  }
  var ATTRS = ["placeholder", "title", "aria-label", "alt"];
  function textNode(n) {
    var v = n.nodeValue; if (!v || !/[؀-ۿ٠-٩]/.test(v) || done.get(n) === v) return;
    if (skip(n.parentElement)) return;
    var t = I.t(v); done.set(n, t); if (t !== v) n.nodeValue = t;
    else if (LANGS[lang] === "ltr" && v.trim().length > 12 && arabicShare(v) > 0.5 && !n.parentElement.hasAttribute("dir")) n.parentElement.setAttribute("dir", "rtl");
  }
  function element(el) {
    if (skip(el)) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var a = el.getAttribute && el.getAttribute(ATTRS[i]);
      if (a && /[؀-ۿ]/.test(a)) { var t = I.t(a); if (t !== a) el.setAttribute(ATTRS[i], t); }
    }
    if (el.nodeName === "INPUT" && /^(button|submit)$/.test(el.type) && /[؀-ۿ]/.test(el.value)) el.value = I.t(el.value);
  }
  function walk(root) {
    if (root.nodeType === 3) return textNode(root);
    if (root.nodeType !== 1) return;
    element(root);
    var w = D.createTreeWalker(root, 5, null), n;   // elements + text
    while ((n = w.nextNode())) n.nodeType === 3 ? textNode(n) : element(n);
  }
  function run() {
    if (!ready()) return;
    D.title = I.t(D.title);
    walk(D.body);
    veil.remove();
    if (I.content) {
      var note = D.createElement("p"); note.setAttribute("data-noi18n", "");
      note.style.cssText = "margin:18px auto 90px;max-width:640px;padding:0 16px;font:500 12px/1.6 system-ui,sans-serif;opacity:.7;text-align:center";
      note.textContent = lang === "en" ? "Editor's translation from the Arabic books; Quran and hadith texts are kept in Arabic." : "ترجمهٔ ویراستار از کتاب‌های عربی؛ متن قرآن و حدیث به عربی مانده است.";
      D.body.appendChild(note);
    }
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var m = ms[i];
        if (m.type === "characterData") textNode(m.target);
        else if (m.type === "attributes") element(m.target);
        else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
      }
    }).observe(D.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", run); else run();
})();
