/* Kwasans Dijital — moteur i18n maison FR/EN/ES/PT/HT.
   Dictionnaires centralisés : fr.js (source), en.js, es.js, pt.js, ht.js.
   Clé = phrase française source. Repli : français. Aucun service externe.
   Tout le site est traduit, checkout inclus (libellés seulement,
   aucune logique de paiement modifiée). */
(function () {
  "use strict";
  var LANGS = ["fr", "en", "es", "pt", "ht"];
  var DICTS = window.KD_I18N || {};
  var current = "fr";
  var applying = false;

  function dict(lang) { return (window.KD_I18N || DICTS)[lang] || {}; }
  var loading = {};
  function ensureDict(lang, done) {
    if (dict(lang) && Object.keys(dict(lang)).length) { done(); return; }
    if (loading[lang]) { loading[lang].push(done); return; }
    loading[lang] = [done];
    var sc = document.createElement("script");
    sc.src = "i18n/" + lang + ".js?v=20261231-retrait-cat";
    sc.onload = sc.onerror = function () { var q = loading[lang] || []; delete loading[lang]; q.forEach(function (f) { f(); }); };
    document.head.appendChild(sc);
  }
  function t(key) {
    var d = dict(current);
    if (Object.prototype.hasOwnProperty.call(d, key)) return d[key];
    var fr = dict("fr");
    if (Object.prototype.hasOwnProperty.call(fr, key)) return fr[key];
    return key;
  }

  function detect() {
    var saved = null;
    try { saved = localStorage.getItem("kd_lang"); } catch (e) {}
    if (LANGS.indexOf(saved) >= 0) return saved;
    var navs = navigator.languages && navigator.languages.length
      ? navigator.languages : [navigator.language || "fr"];
    for (var i = 0; i < navs.length; i++) {
      var code = String(navs[i] || "").slice(0, 2).toLowerCase();
      if (LANGS.indexOf(code) >= 0) return code;
    }
    return "fr";
  }

  function excluded(node) {
    var el = node.nodeType === 1 ? node : node.parentElement;
    while (el) {
      if (el.id === "langSelect") return true;
      if (el.hasAttribute && el.hasAttribute("data-no-i18n")) return true;
      var tag = el.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "CODE") return true;
      el = el.parentElement;
    }
    return false;
  }

  /* Phrases longues triées pour les messages dynamiques concaténés. */
  var longKeys = null;
  function translateString(src) {
    var norm = src.replace(/\s+/g, " ").trim();
    if (!norm) return src;
    var d = dict(current);
    if (Object.prototype.hasOwnProperty.call(d, norm)) {
      var lead = (src.match(/^\s*/) || [""])[0];
      var tail = (src.match(/\s*$/) || [""])[0];
      return lead + d[norm] + tail;
    }
    /* FR aussi : remplacer les phrases sources HT/EN via le dictionnaire fr. */
    if (!longKeys) {
      longKeys = Object.keys(dict("fr")).filter(function (k) { return k.length >= 4; })
        .sort(function (a, b) { return b.length - a.length; });
    }
    var out = src, changed = false;
    for (var i = 0; i < longKeys.length; i++) {
      var k = longKeys[i];
      if (!d[k] || d[k] === k) continue;
      if (k.length >= 15) {
        if (out.indexOf(k) >= 0) { out = out.split(k).join(d[k]); changed = true; }
      } else {
        var esc = k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        var rx = new RegExp("(^|[^\\p{L}\\p{N}])" + esc + "(?=$|[^\\p{L}\\p{N}])", "gu");
        var next2 = out.replace(rx, "$1" + d[k].replace(/\$/g, "$$$$"));
        if (next2 !== out) { out = next2; changed = true; }
      }
    }
    return changed ? out : src;
  }

  function translate(root) {
    if (applying) return;
    applying = true;
    try {
      root = root || document.body;
      if (!root) return;
      /* Éléments data-i18n / data-i18n-attr */
      var tagged = root.querySelectorAll ? root.querySelectorAll("[data-i18n],[data-i18n-attr]") : [];
      tagged.forEach(function (el) {
        if (excluded(el)) return;
        var key = el.getAttribute("data-i18n");
        if (key && el.textContent !== t(key)) el.textContent = t(key);
        var spec = el.getAttribute("data-i18n-attr");
        if (spec) spec.split(";").forEach(function (pair) {
          var p = pair.split(":");
          if (p.length === 2) el.setAttribute(p[0].trim(), t(p[1].trim()));
        });
      });
      /* Nœuds texte */
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      var nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (node) {
        if (excluded(node)) return;
        if (node.parentElement && node.parentElement.hasAttribute("data-i18n")) return;
        if (node._kdFr === undefined) node._kdFr = node.nodeValue;
        var next = translateString(node._kdFr);
        if (node.nodeValue !== next) node.nodeValue = next;
      });
      /* Attributs traduisibles */
      var ATTRS = ["placeholder", "aria-label", "title", "alt"];
      var els = root.querySelectorAll ? root.querySelectorAll("[placeholder],[aria-label],[title],[alt]") : [];
      els.forEach(function (el) {
        if (excluded(el)) return;
        ATTRS.forEach(function (a) {
          if (!el.hasAttribute(a)) return;
          var store = "_kdFr_" + a.replace("-", "_");
          if (el[store] === undefined) el[store] = el.getAttribute(a);
          var next = translateString(el[store]);
          if (el.getAttribute(a) !== next) el.setAttribute(a, next);
        });
      });
    } finally { applying = false; }
  }

  function setLang(lang, save) {
    if (LANGS.indexOf(lang) < 0) lang = "fr";
    if (!Object.keys(dict(lang)).length) { ensureDict(lang, function () { setLang(lang, save); }); return; }
    current = lang;
    document.documentElement.lang = lang;
    if (save !== false) { try { localStorage.setItem("kd_lang", lang); } catch (e) {} }
    var sel = document.getElementById("langSelect");
    if (sel && sel.value !== lang) sel.value = lang;
    if (sel) sel.setAttribute("aria-label", t("Langue"));
    if (document.title) {
      if (document._kdFrTitle === undefined) document._kdFrTitle = document.title;
      document.title = translateString(document._kdFrTitle);
    }
    document.querySelectorAll('meta[name="description"],meta[property="og:title"],meta[property="og:description"]').forEach(function (meta) {
      if (meta._kdFrContent === undefined) meta._kdFrContent = meta.getAttribute("content") || "";
      meta.setAttribute("content", translateString(meta._kdFrContent));
    });
    translate(document.body);
    document.dispatchEvent(new CustomEvent("kd:langchange", { detail: { lang: lang } }));
  }

  function init() {
    var sel = document.getElementById("langSelect");
    if (sel) sel.addEventListener("change", function (e) { setLang(e.target.value); });
    setLang(detect(), false);
    if (window.MutationObserver && document.body) {
      var timer = null;
      new MutationObserver(function () {
        if (applying) return;
        clearTimeout(timer);
        timer = setTimeout(function () { translate(document.body); }, 60);
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }

  window.KD_I18N_ENGINE = { t: t, setLang: setLang, translate: translate,
    getLang: function () { return current; }, langs: LANGS.slice() };
  window.t = t;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
