/* ============================================================================
   Google rating badge for rovanatrip.com
   ----------------------------------------------------------------------------
   THE ONLY PLACE TO UPDATE THE NUMBERS IS THE BLOCK BELOW.
   Change rating / count / url here and every page picks it up.
   ========================================================================== */
var GOOGLE_REVIEWS = {
  rating: 4.9,
  count: 17,
  url: "https://maps.google.com/?cid=1682307933161979221"
};
/* ========================================================================== */

(function () {
  "use strict";

  var PHRASE = {
    en: function (n) { return "from " + n + (n === 1 ? " review" : " reviews") + " on Google"; },
    ar: function (n) {
      if (n === 1) return "من تقييم واحد على Google";
      if (n === 2) return "من تقييمين على Google";
      if (n >= 3 && n <= 10) return "من " + n + " تقييمات على Google";
      return "من " + n + " تقييمًا على Google";
    },
    ru: function (n) {
      var m10 = n % 10, m100 = n % 100, w;
      if (m10 === 1 && m100 !== 11) w = "отзыв";
      else if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) w = "отзыва";
      else w = "отзывов";
      return n + " " + w + " на Google";
    },
    it: function (n) { return "da " + n + (n === 1 ? " recensione" : " recensioni") + " su Google"; },
    tr: function (n) { return "Google'da " + n + " değerlendirme"; },
    de: function (n) { return n + (n === 1 ? " Bewertung" : " Bewertungen") + " auf Google"; }
  };

  var STAR = '<svg viewBox="0 0 20 20" width="13" height="13" aria-hidden="true" focusable="false">' +
    '<path d="M10 1.6l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.2l-4.94 2.6.94-5.5-4-3.9 5.53-.8z"/></svg>';

  var G_LOGO = '<svg class="gr-g" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
    '<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>' +
    '<path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>' +
    '<path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>' +
    '<path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';

  var CSS =
    '.gr-slot{margin:0 0 12px;text-align:center}' +
    '.gr-slot[data-gbadge-theme="dark"]{margin:16px 0 0}' +
    'a.gr-badge{display:inline-flex;align-items:center;justify-content:center;column-gap:8px;row-gap:3px;' +
    'flex-wrap:wrap;background:#fff;border:1px solid #e2e8ef;border-radius:30px;padding:7px 14px;' +
    'text-decoration:none;font-family:Arial,sans-serif;font-size:13px;font-weight:400;line-height:1.25;' +
    'color:#0a2e4d;box-shadow:0 2px 8px rgba(10,46,77,.06);transition:border-color .15s,box-shadow .15s}' +
    'a.gr-badge:hover,a.gr-badge:focus-visible{border-color:#ffb400;box-shadow:0 4px 14px rgba(10,46,77,.12);outline:none}' +
    '.gr-lead{display:inline-flex;align-items:center;gap:7px;flex:0 0 auto}' +
    '.gr-g{width:15px;height:15px;flex:0 0 auto;display:block}' +
    '.gr-score{font-size:14px;font-weight:900;letter-spacing:.2px}' +
    '.gr-stars{position:relative;display:inline-block;line-height:0;vertical-align:middle}' +
    '.gr-row{display:flex;gap:1px}' +
    '.gr-row svg path{fill:#ffb400}' +
    '.gr-row-bg svg path{fill:#dde4ec}' +
    '.gr-row-fg{position:absolute;top:0;left:0;overflow:hidden}' +
    '[dir=rtl] .gr-row-fg{left:auto;right:0}' +
    '.gr-txt{font-weight:600;font-size:12.5px;color:#5b6b7c;min-width:0;text-align:start}' +
    'a.gr-badge[data-gbadge-theme="dark"]{background:rgba(10,46,77,.58);border-color:rgba(255,255,255,.34);' +
    'color:#fff;box-shadow:none;backdrop-filter:blur(3px)}' +
    'a.gr-badge[data-gbadge-theme="dark"] .gr-txt{color:rgba(255,255,255,.92)}' +
    'a.gr-badge[data-gbadge-theme="dark"] .gr-row-bg svg path{fill:rgba(255,255,255,.34)}';

  function rows() {
    var out = "";
    for (var i = 0; i < 5; i++) out += STAR;
    return out;
  }

  function render() {
    var slots = document.querySelectorAll("[data-gbadge]");
    if (!slots.length) return;

    var lang = (document.documentElement.lang || "en").toLowerCase().slice(0, 2);
    if (!PHRASE[lang]) lang = "en";

    var rating = Number(GOOGLE_REVIEWS.rating) || 0;
    var count = Number(GOOGLE_REVIEWS.count) || 0;
    var phrase = PHRASE[lang](count);
    var fill = Math.max(0, Math.min(100, (rating / 5) * 100)).toFixed(2) + "%";
    var ratingText = rating.toFixed(1).replace(/\.0$/, "");

    // A trip page hides its CTA when the trip slug is unknown; hide the badge with it.
    var cta = document.getElementById("cta");
    var ctaHidden = cta && cta.style.display === "none";

    for (var i = 0; i < slots.length; i++) {
      var slot = slots[i];
      if (ctaHidden) { slot.innerHTML = ""; continue; }
      var theme = slot.getAttribute("data-gbadge-theme") || "light";
      slot.innerHTML =
        '<a class="gr-badge" data-gbadge-theme="' + theme + '" href="' + GOOGLE_REVIEWS.url + '" ' +
        'target="_blank" rel="noopener" aria-label="' + ratingText + ' / 5, ' + phrase + '">' +
        '<span class="gr-lead">' +
        G_LOGO +
        '<span class="gr-stars" aria-hidden="true">' +
        '<span class="gr-row gr-row-bg">' + rows() + "</span>" +
        '<span class="gr-row gr-row-fg" style="width:' + fill + '">' + rows() + "</span>" +
        "</span>" +
        '<span class="gr-score">' + ratingText + "</span>" +
        "</span>" +
        '<span class="gr-txt">' + phrase + "</span>" +
        "</a>";
    }
  }

  function boot() {
    var style = document.createElement("style");
    style.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(style);
    render();
    // The site switches language by setting <html lang>, so re-render when it changes.
    if (window.MutationObserver) {
      var last = document.documentElement.lang;
      new MutationObserver(function () {
        if (document.documentElement.lang === last) return;
        last = document.documentElement.lang;
        render();
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
