/* =========================================================
   Special Invitation — app
   Router (#/ and #/designs), language switch, rendering, motion.
   You normally don't need to edit this file: text lives in i18n.js,
   designs in designs.js and contact details in config.js.
   ========================================================= */
(function () {
  "use strict";

  var CFG = window.SI_CONFIG || {};
  var T = window.SI_I18N;
  var DESIGNS = window.SI_DESIGNS || [];
  var doc = document.documentElement;
  var G = window.gsap;
  var ST = window.ScrollTrigger;
  var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var MOTION = !!(G && ST) && !RM;
  var FINE_POINTER = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (G && ST) G.registerPlugin(ST, window.ScrollToPlugin);
  if (!MOTION) { doc.classList.remove("js-motion"); doc.classList.add("no-motion"); }
  if (!G) doc.classList.add("no-intro");
  window.SI_READY = true;
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var lang = doc.lang === "en" ? "en" : "ar";
  function t(path, l) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, T[l || lang]);
  }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* ---------------- Icons (thin line style) ---------------- */
  var ICONS = {
    whatsapp: '<path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.6-4.2A8.5 8.5 0 1 1 20.5 11.6z"/><path d="M9.1 8.5c.3-.6.9-.6 1.1-.1l.7 1.6c.1.3 0 .6-.2.8l-.5.5c.6 1.2 1.5 2.1 2.7 2.7l.5-.5c.2-.2.5-.3.8-.2l1.6.7c.5.2.5.8-.1 1.1-1 .6-2.3.6-3.4 0a7.6 7.6 0 0 1-3.3-3.3c-.6-1.1-.5-2.3.1-3.3z"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".7" fill="currentColor" stroke="none"/>',
    telegram: '<path d="M21 4.6 2.9 11.4c-.7.3-.7 1.2 0 1.4l4.5 1.5 1.7 5.3c.2.6 1 .8 1.4.3l2.5-2.6 4.6 3.4c.5.4 1.3.1 1.4-.5L22 5.6c.1-.7-.5-1.2-1-1z"/><path d="m7.4 14.3 10.1-6.6-7.4 7.7"/>',
    email: '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="m3.6 6.6 8.4 6.4 8.4-6.4"/>'
  };
  var FEATURE_ICONS = {
    design: '<path d="M9 31l3.5-10.5L26 7l7 7-13.5 13.5z"/><path d="M9 31l8-8"/><circle cx="18.6" cy="21.4" r="2"/>',
    revisions: '<path d="M31 17a11 11 0 0 0-20-4.5M9 23a11 11 0 0 0 20 4.5"/><path d="M11 6.5v6h6M29 33.5v-6h-6"/>',
    fast: '<circle cx="23" cy="21" r="11.5"/><path d="M23 14v7l4.5 3M5 16h6M3 21.5h7M5 27h6"/>',
    rsvp: '<rect x="7" y="9" width="26" height="24" rx="2"/><path d="M7 15h26M14 6v6M26 6v6M14.5 24l4 4 7.5-8"/>',
    map: '<path d="M20 35s-10-9.5-10-17a10 10 0 0 1 20 0c0 7.5-10 17-10 17z"/><circle cx="20" cy="18" r="3.5"/>',
    music: '<path d="M16 29V10l16-3.5V26"/><circle cx="12" cy="29" r="4"/><circle cx="28" cy="26" r="4"/>',
    countdown: '<path d="M12 6h16M12 34h16M14 6c0 8 12 8 12 14s-12 6-12 14M26 6c0 8-12 8-12 14s12 6 12 14"/>',
    gallery: '<rect x="6" y="9" width="28" height="22" rx="2"/><path d="m6 26 8-8 7 7 4-4 9 9"/><circle cx="26" cy="15.5" r="2.5"/>',
    guests: '<circle cx="15" cy="14" r="5"/><path d="M5.5 32c0-6 4.3-10 9.5-10s9.5 4 9.5 10"/><circle cx="28" cy="13.5" r="4"/><path d="M27.5 21.5c4.7.2 8 3.8 8 9"/>',
    occasion: '<path d="M20 5l2.8 8.2L31 16l-8.2 2.8L20 27l-2.8-8.2L9 16l8.2-2.8z"/><path d="M31 26l1.1 3 3 1.1-3 1.1-1.1 3-1.1-3-3-1.1 3-1.1z"/>',
    phone: '<rect x="12" y="5" width="16" height="30" rx="3"/><path d="M18 30h4"/>',
    link: '<path d="M17 23a6 6 0 0 0 8.5 0l5-5a6 6 0 0 0-8.5-8.5l-2 2"/><path d="M23 17a6 6 0 0 0-8.5 0l-5 5a6 6 0 0 0 8.5 8.5l2-2"/>',
    heart: '<path d="M20 33C12 26.5 7 22 7 16.5A6.5 6.5 0 0 1 20 13a6.5 6.5 0 0 1 13 3.5C33 22 28 26.5 20 33z"/>'
  };
  // Icons by position in the lists (why / included in i18n.js)
  var WHY_ICONS = ["revisions", "fast", "occasion", "design", "heart"];
  var INC_ICONS = ["design", "rsvp", "map", "music", "countdown", "gallery", "revisions", "phone", "link"];
  function svg(cls, viewBox, inner) {
    return '<svg class="' + cls + '" viewBox="' + viewBox + '" aria-hidden="true">' + inner + "</svg>";
  }

  /* ---------------- WhatsApp ---------------- */
  function waLink(kind, designId) {
    var msg;
    if (kind === "order") {
      var d = DESIGNS.filter(function (x) { return x.id === designId; })[0];
      msg = t("wa.order").replace("{name}", d ? d.name[lang] : "").replace("the The ", "the ");
    } else {
      msg = t("wa." + kind) || t("wa.general");
    }
    var num = String(CFG.whatsapp || "").replace(/\D/g, "");
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(msg);
  }

  /* ---------------- Render (structure only; text is filled by applyLang) ---------------- */
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function renderStatic() {
    // What makes us different (compact cards)
    var why = $("#whyList");
    T.ar.why.forEach(function (_, i) {
      var li = el("li", "why-item reveal-item");
      li.innerHTML = '<span class="why-ico" aria-hidden="true">' + svg("ico", "0 0 40 40", FEATURE_ICONS[WHY_ICONS[i % WHY_ICONS.length]]) + "</span>" +
        '<h3 data-i18n="why.' + i + '.title"></h3><p data-i18n="why.' + i + '.text"></p>';
      why.appendChild(li);
    });
    // What's included
    var inc = $("#incList");
    T.ar.included.forEach(function (_, i) {
      var li = el("li", "inc-item reveal-item");
      li.innerHTML = svg("inc-ico", "0 0 40 40", FEATURE_ICONS[INC_ICONS[i % INC_ICONS.length]]) + '<span data-i18n="included.' + i + '"></span>';
      inc.appendChild(li);
    });
    // Steps
    var steps = $("#stepsList");
    T.ar.steps.forEach(function (_, i) {
      var li = el("li", "step reveal-item");
      li.innerHTML = '<span class="step-dot" aria-hidden="true">' + (i + 1) + "</span>" +
        '<h3 data-i18n="steps.' + i + '.title"></h3><p data-i18n="steps.' + i + '.text"></p>';
      steps.appendChild(li);
    });
    // Delivery times
    var del = $("#deliveryList");
    T.ar.delivery.forEach(function (_, i) {
      var row = el("div", "delivery-row");
      if (i === T.ar.delivery.length - 1) row.className += " is-express";
      row.innerHTML = '<dt data-i18n="delivery.' + i + '.label"></dt><dd data-i18n="delivery.' + i + '.value"></dd>';
      del.appendChild(row);
    });
    // FAQ (rendered in both views)
    $$("[data-faq]").forEach(function (box, b) {
      T.ar.faq.forEach(function (_, i) {
        var id = "faq-" + b + "-" + i;
        var item = el("div", "faq-item reveal-item");
        item.innerHTML =
          '<h3><button class="faq-q" type="button" aria-expanded="false" aria-controls="' + id + '">' +
          '<span data-i18n="faq.' + i + '.q"></span><span class="faq-plus" aria-hidden="true"></span></button></h3>' +
          '<div class="faq-a" id="' + id + '" role="region"><p data-i18n="faq.' + i + '.a"></p></div>';
        box.appendChild(item);
      });
    });
    // Contacts
    renderContacts();
    // Designs
    renderDesigns();
    // Year
    $("#year").textContent = new Date().getFullYear();
    // WhatsApp icons inside buttons
    $$('svg[data-icon]').forEach(function (s) { s.innerHTML = ICONS[s.getAttribute("data-icon")] || ""; });
  }

  function handleFromUrl(url) {
    var m = String(url || "").replace(/\/+$/, "").split("/").pop();
    return m ? "@" + m.replace(/^@/, "") : "";
  }
  function renderContacts() {
    var items = [
      { key: "whatsapp", href: null, wa: true, val: "+" + String(CFG.whatsapp || "").replace(/\D/g, "") },
      { key: "instagram", href: CFG.instagram, val: handleFromUrl(CFG.instagram) },
      { key: "telegram", href: CFG.telegram, val: handleFromUrl(CFG.telegram) },
      { key: "email", href: "mailto:" + (CFG.email || ""), val: CFG.email || "" }
    ];
    $$("[data-contacts]").forEach(function (ul) {
      var full = ul.getAttribute("data-contacts") === "full";
      items.forEach(function (it) {
        var li = el("li");
        var a = el("a");
        if (it.wa) a.setAttribute("data-wa", "general"); else a.href = it.href;
        if (it.key !== "email") { a.target = "_blank"; a.rel = "noopener"; }
        a.setAttribute("data-i18n-aria", "contact." + it.key);
        a.innerHTML = svg("ico", "0 0 24 24", ICONS[it.key]) +
          (full ? '<span data-i18n="contact.' + it.key + '"></span><span class="c-val">' + it.val.replace(/(.)@/, "$1<wbr>@") + "</span>" : "");
        li.appendChild(a);
        ul.appendChild(li);
      });
    });
  }

  var activeFilter = "all";
  function renderDesigns() {
    var grid = $("#designGrid");
    DESIGNS.forEach(function (d) {
      var card = el("article", "card reveal-item");
      card.setAttribute("data-occ", d.occasion.en);
      card.innerHTML =
        '<a class="card-frame" href="' + d.url + '" target="_blank" rel="noopener" data-d-aria="' + d.id + '">' +
        '<div class="card-img"><img src="' + d.preview + '" alt="" loading="lazy" decoding="async" width="600" height="800"></div></a>' +
        '<div class="card-body">' +
        '<p class="card-occ" data-d-occ="' + d.id + '"></p>' +
        '<h3 class="card-name" data-d-name="' + d.id + '"></h3>' +
        '<div class="card-btns">' +
        '<a class="btn btn-line" href="' + d.url + '" target="_blank" rel="noopener"><span data-i18n="designs.try"></span></a>' +
        '<a class="btn btn-solid" data-wa="order" data-design="' + d.id + '" target="_blank" rel="noopener"><span data-i18n="designs.order"></span></a>' +
        "</div></div>";
      grid.appendChild(card);
    });
    // Custom design card — always last
    var custom = el("article", "card card-custom reveal-item");
    custom.innerHTML =
      '<div class="card-frame">' +
      svg("custom-seal", "0 0 64 64", '<circle cx="32" cy="32" r="26"/><circle cx="32" cy="32" r="20" stroke-dasharray="1.5 3.5"/><path d="M32 41.5c-6-5-11-8-11-13a5.5 5.5 0 0 1 11-2 5.5 5.5 0 0 1 11 2c0 5-5 8-11 13z"/>') +
      '<h3 class="custom-title" data-i18n="designs.customTitle"></h3>' +
      '<p class="custom-text" data-i18n="designs.customText"></p>' +
      '<a class="btn" data-wa="custom" target="_blank" rel="noopener"><span data-i18n="designs.customBtn"></span></a>' +
      "</div>";
    grid.appendChild(custom);

    // Filter chips, generated from the occasions in designs.js
    var occs = [];
    DESIGNS.forEach(function (d) { if (occs.indexOf(d.occasion.en) < 0) occs.push(d.occasion.en); });
    var chips = $("#chips");
    if (occs.length < 2) { chips.hidden = true; }
    else {
      chips.appendChild(makeChip("all"));
      occs.forEach(function (o) { chips.appendChild(makeChip(o)); });
    }
    updateCardOffsets();
    // Only the phone tilts: tilting the buttons in 3D breaks their clicks
    if (FINE_POINTER && MOTION) $$("a.card-frame", grid).forEach(addTilt);
  }
  function makeChip(key) {
    var b = el("button", "chip");
    b.type = "button";
    b.setAttribute("data-filter", key);
    b.setAttribute("aria-pressed", key === "all" ? "true" : "false");
    b.addEventListener("click", function () { filterDesigns(key); });
    return b;
  }
  function occLabel(key) {
    if (key === "all") return t("designs.all");
    var d = DESIGNS.filter(function (x) { return x.occasion.en === key; })[0];
    return d ? d.occasion[lang] : key;
  }
  // Staggered (editorial) offsets, recalculated for the visible cards only
  function updateCardOffsets() {
    var vis = $$("#designGrid .card").filter(function (c) { return c.style.display !== "none"; });
    $$("#designGrid .card").forEach(function (c) { c.classList.remove("o2", "o3"); });
    vis.forEach(function (c, i) {
      if (i % 2 === 1) c.classList.add("o2");
      if (i % 3 === 1) c.classList.add("o3");
    });
  }
  function filterDesigns(key) {
    if (key === activeFilter) return;
    activeFilter = key;
    $$(".chip").forEach(function (c) { c.setAttribute("aria-pressed", c.getAttribute("data-filter") === key ? "true" : "false"); });
    var cards = $$("#designGrid .card");
    var match = function (c) { return c.classList.contains("card-custom") || key === "all" || c.getAttribute("data-occ") === key; };
    var show = cards.filter(match);
    if (!MOTION) {
      cards.forEach(function (c) { c.style.display = match(c) ? "" : "none"; });
      updateCardOffsets();
      return;
    }
    G.to(cards, {
      opacity: 0, y: 14, duration: .25, ease: "power2.in", overwrite: "auto",
      onComplete: function () {
        cards.forEach(function (c) { c.style.display = match(c) ? "" : "none"; });
        updateCardOffsets();
        G.fromTo(show, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .7, stagger: .07, ease: "power3.out" });
        ST.refresh();
      }
    });
  }
  function addTilt(card) {
    var rx = G.quickTo(card, "rotationX", { duration: .6, ease: "power3.out" });
    var ry = G.quickTo(card, "rotationY", { duration: .6, ease: "power3.out" });
    var lift = G.quickTo(card, "z", { duration: .6, ease: "power3.out" });
    G.set(card, { transformPerspective: 1000 });
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - .5;
      var py = (e.clientY - r.top) / r.height - .5;
      ry(px * 9); rx(-py * 7); lift(24);
    });
    card.addEventListener("pointerleave", function () { rx(0); ry(0); lift(0); });
  }

  /* ---------------- Title splitter (word by word, safe for Arabic) ---------------- */
  function splitInto(target, html) {
    target.innerHTML = html;
    var nodes = Array.prototype.slice.call(target.childNodes);
    target.innerHTML = "";
    nodes.forEach(function (n) {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { target.appendChild(document.createTextNode(" ")); return; }
          var w = el("span", "w"); var s = el("span"); s.textContent = part; w.appendChild(s); target.appendChild(w);
        });
      } else {
        var w2 = el("span", "w"); var s2 = el("span"); s2.appendChild(n); w2.appendChild(s2); target.appendChild(w2);
      }
    });
    target.classList.add("split-ready");
  }

  /* ---------------- Apply language ---------------- */
  function applyLang(l) {
    lang = l;
    doc.lang = l;
    doc.dir = l === "ar" ? "rtl" : "ltr";
    document.title = t("meta.title");
    var md = $('meta[name="description"]'); if (md) md.setAttribute("content", t("meta.description"));

    $$("[data-i18n]").forEach(function (e) {
      var v = t(e.getAttribute("data-i18n"));
      if (v == null) return;
      if (e.hasAttribute("data-split")) splitInto(e, escapeHtml(v)); else e.textContent = v;
    });
    $$("[data-i18n-html]").forEach(function (e) {
      var v = t(e.getAttribute("data-i18n-html"));
      if (v == null) return;
      if (e.hasAttribute("data-split")) splitInto(e, v); else e.innerHTML = v;
      e.setAttribute("aria-label", v.replace(/<[^>]+>/g, ""));
    });
    $$("[data-i18n-aria]").forEach(function (e) { e.setAttribute("aria-label", t(e.getAttribute("data-i18n-aria"))); });

    DESIGNS.forEach(function (d) {
      $$('[data-d-name="' + d.id + '"]').forEach(function (e) { e.textContent = d.name[lang]; });
      $$('[data-d-occ="' + d.id + '"]').forEach(function (e) { e.textContent = d.occasion[lang]; });
      $$('[data-d-aria="' + d.id + '"]').forEach(function (e) { e.setAttribute("aria-label", t("designs.try") + " — " + d.name[lang]); });
    });
    $$(".chip").forEach(function (c) { c.textContent = occLabel(c.getAttribute("data-filter")); });
    $$("[data-wa]").forEach(function (a) { a.href = waLink(a.getAttribute("data-wa"), a.getAttribute("data-design")); });
  }
  function escapeHtml(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function switchLang() {
    var next = lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("si-lang", next); } catch (e) {}
    // Keep the visitor at the same section after the text reflows
    var anchor = currentSectionEl();
    var offset = anchor ? anchor.getBoundingClientRect().top : 0;
    var restore = function () {
      if (anchor && window.scrollY > 10) window.scrollTo(0, anchor.getBoundingClientRect().top + window.scrollY - offset);
    };
    if (!MOTION) { applyLang(next); restore(); afterLayoutChange(); return; }
    var targets = [$("#main"), $(".nav-inner"), $(".menu-content")];
    G.to(targets, {
      opacity: 0, y: 10, duration: .28, ease: "power2.in",
      onComplete: function () {
        applyLang(next);
        restore();
        afterLayoutChange();
        G.fromTo(targets, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: .55, ease: "power3.out", clearProps: "transform" });
      }
    });
  }

  /* ---------------- Navigation: active section + indicator ---------------- */
  var activeId = null;
  var indicator = $(".nav-indicator");
  function currentSectionEl() { return activeId ? document.getElementById(activeId) : null; }
  function setActive(id) {
    activeId = id;
    $$("[data-target]").forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-target") === id); });
    moveIndicator();
  }
  // Brown pill behind the nav links: sits on the active link, follows the hovered one
  var hoverLink = null;
  function moveIndicator(instant) {
    var a = hoverLink || $(".links:not([hidden]) a.active");
    $$(".links a").forEach(function (l) { l.classList.toggle("on", l === a); });
    if (!indicator) return;
    if (!a || !a.offsetWidth) { indicator.style.opacity = 0; indicator.dataset.shown = ""; return; }
    var props = { x: a.offsetLeft, y: a.offsetTop, width: a.offsetWidth, height: a.offsetHeight };
    if (!MOTION) {
      indicator.style.transform = "translate(" + props.x + "px," + props.y + "px)";
      indicator.style.width = props.width + "px"; indicator.style.height = props.height + "px";
      indicator.style.opacity = 1; return;
    }
    if (instant === true || !indicator.dataset.shown) {
      G.set(indicator, props);
      G.to(indicator, { opacity: 1, duration: .35 });
      indicator.dataset.shown = "1";
    } else {
      G.to(indicator, Object.assign({ opacity: 1, duration: .55, ease: "power3.out", overwrite: "auto" }, props));
    }
  }
  $$(".links").forEach(function (ul) {
    $$("a", ul).forEach(function (a) {
      a.addEventListener("mouseenter", function () { hoverLink = a; moveIndicator(); });
      a.addEventListener("focus", function () { hoverLink = a; moveIndicator(); });
      a.addEventListener("blur", function () { hoverLink = null; moveIndicator(); });
    });
    ul.addEventListener("mouseleave", function () { hoverLink = null; moveIndicator(); });
  });
  function navOffset() { return $("#nav").offsetHeight - 1; }
  function scrollToSection(id, instant) {
    var target = document.getElementById(id);
    if (!target) return;
    var y = id === "hero" ? 0 : target.getBoundingClientRect().top + window.scrollY - navOffset();
    if (instant || !G || !window.ScrollToPlugin) { window.scrollTo({ top: y, behavior: instant || RM ? "auto" : "smooth" }); return; }
    G.to(window, { duration: 1.1, scrollTo: { y: y, autoKill: true }, ease: "power3.inOut" });
  }

  var nav = $("#nav");
  function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 30); }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------------- Views & router ---------------- */
  var current = null, busy = false, pendingTarget = null, homeScroll = 0, ctx = null;
  function viewFromHash() { return /^#\/designs/.test(location.hash) ? "designs" : "home"; }

  function showView(name) {
    if (current === "home") homeScroll = window.scrollY;
    if (ctx) { ctx.revert(); ctx = null; }
    $$(".view").forEach(function (v) { v.hidden = v.getAttribute("data-view") !== name; });
    $$("[data-for]").forEach(function (e) { e.hidden = e.getAttribute("data-for") !== name; });
    hoverLink = null;
    if (indicator) { indicator.style.opacity = 0; indicator.dataset.shown = ""; }
    var from = current;
    current = name;
    activeId = null;
    window.scrollTo(0, name === "home" && from === "designs" ? homeScroll : 0);
    if (pendingTarget) { scrollToSection(pendingTarget, true); pendingTarget = null; }
    onScroll();
  }

  function setupView(name) {
    var view = $('.view[data-view="' + name + '"]');
    var sections = $$("[data-section]", view);
    var build = function () {
      // Active section tracking
      sections.forEach(function (sec) {
        ST.create({
          trigger: sec, start: "top 45%", end: "bottom 45%",
          onToggle: function (self) { if (self.isActive) setActive(sec.id); }
        });
      });
      if (!MOTION) return;

      // Titles: words rise from a mask
      $$("[data-split]", view).forEach(function (h) {
        var words = $$(".w > span", h);
        G.fromTo(words, { yPercent: 115, rotation: lang === "en" ? 3 : 0 }, {
          yPercent: 0, rotation: 0, duration: 1.1, ease: "expo.out", stagger: .07,
          scrollTrigger: { trigger: h, start: "top 88%", once: true }
        });
      });
      // Soft fade + rise
      var reveal = $$("[data-reveal]", view);
      G.set(reveal, { opacity: 0, y: 26 });
      G.set($$('[data-reveal="scale"]', view), { scale: .94, y: 0 });
      ST.batch(reveal, {
        start: "top 90%", once: true,
        onEnter: function (b) { G.to(b, { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: "power3.out", stagger: .12, overwrite: "auto" }); }
      });
      var items = $$(".reveal-item", view);
      G.set(items, { opacity: 0, y: 30 });
      ST.batch(items, {
        start: "top 92%", once: true,
        onEnter: function (b) { G.to(b, { opacity: 1, y: 0, duration: .9, ease: "power3.out", stagger: .09, overwrite: "auto" }); }
      });

      if (name === "home") {
        // Hero: slow parallax on the background photo
        G.to(".hero-bg img", { yPercent: 8, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true } });
        // How it works: line draws itself, steps light up
        var desk = window.matchMedia("(min-width: 900px)").matches;
        G.fromTo(".steps-line i", desk ? { scaleX: .001, scaleY: 1 } : { scaleX: 1, scaleY: .001 }, { scaleX: 1, scaleY: 1, ease: "none", scrollTrigger: { trigger: ".steps-wrap", start: "top 70%", end: "bottom 60%", scrub: .6 } });
        $$(".step").forEach(function (s) {
          ST.create({ trigger: s, start: "top 68%", onEnter: function () { s.classList.add("lit"); }, onLeaveBack: function () { s.classList.remove("lit"); } });
        });
      }
    };
    if (G && ST) ctx = G.context(build);
    else $$(".step").forEach(function (s) { s.classList.add("lit"); });
    afterLayoutChange();
  }

  function afterLayoutChange() {
    if (ST) ST.refresh();
    if (!activeId) {
      var first = $('.view:not([hidden]) [data-section]');
      if (first) setActive(first.id);
    } else moveIndicator(true);
  }

  function go(name) {
    if (name === current) {
      if (pendingTarget) { scrollToSection(pendingTarget); pendingTarget = null; }
      return;
    }
    if (busy) return;
    var view = $('.view[data-view="' + name + '"]');
    if (!MOTION) {
      showView(name); setupView(name);
      if (G && RM) G.fromTo(view, { opacity: 0 }, { opacity: 1, duration: .4 });
      focusView(view);
      return;
    }
    busy = true;
    var forward = name === "designs";
    var rtl = doc.dir === "rtl";
    // Forward sweeps in reading direction, back sweeps the other way
    var fromLeft = forward ? !rtl : rtl;
    var startO = fromLeft ? "left center" : "right center";
    var endO = fromLeft ? "right center" : "left center";
    var edge = $(".curtain-edge"), main = $(".curtain-main"), mark = $(".curtain-mark");
    G.timeline({ onComplete: function () { busy = false; } })
      .set([edge, main], { transformOrigin: startO })
      .to(edge, { scaleX: 1, duration: .55, ease: "power3.inOut" })
      .to(main, { scaleX: 1, duration: .6, ease: "power3.inOut" }, "-=.42")
      .fromTo(mark, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .35, ease: "power2.out" }, "-=.15")
      .add(function () { showView(name); setupView(name); })
      .to(mark, { opacity: 0, y: -8, duration: .25, ease: "power2.in" }, "+=.18")
      .set([edge, main], { transformOrigin: endO })
      .to(main, { scaleX: 0, duration: .65, ease: "power3.inOut" })
      .to(edge, { scaleX: 0, duration: .55, ease: "power3.inOut" }, "-=.5")
      .fromTo(view, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .8, ease: "power3.out", clearProps: "transform,opacity", onComplete: function () { focusView(view); } }, "-=.55");
  }
  function focusView(view) {
    var h = $("h1, h2", view);
    if (!h) return;
    h.setAttribute("tabindex", "-1");
    h.focus({ preventScroll: true });
  }

  window.addEventListener("hashchange", function () {
    var h = location.hash;
    if (h && h.indexOf("#/") !== 0) return; // normal in-page anchors (e.g. skip link)
    go(viewFromHash());
  });

  // Section links (nav, menu)
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[href^='#/']");
    if (!a) return;
    var target = a.getAttribute("data-target");
    var hrefView = /^#\/designs/.test(a.getAttribute("href")) ? "designs" : "home";
    var inMenu = !!a.closest(".menu");
    if (inMenu) closeMenu();
    if (target) {
      e.preventDefault();
      if (hrefView === current) { setTimeout(function () { scrollToSection(target); }, inMenu && MOTION ? 420 : 0); }
      else { pendingTarget = target; location.hash = hrefView === "designs" ? "#/designs" : "#/"; }
    } else if (hrefView === current) {
      e.preventDefault();
      scrollToSection(hrefView === "home" ? "hero" : "choose");
    }
  });

  /* ---------------- FAQ accordion ---------------- */
  document.addEventListener("click", function (e) {
    var q = e.target.closest(".faq-q");
    if (!q) return;
    var item = q.closest(".faq-item");
    var list = item.parentNode;
    var open = !item.classList.contains("open");
    $$(".faq-item.open", list).forEach(function (o) { if (o !== item) toggleFaq(o, false); });
    toggleFaq(item, open);
  });
  function toggleFaq(item, open) {
    var a = $(".faq-a", item);
    item.classList.toggle("open", open);
    $(".faq-q", item).setAttribute("aria-expanded", open ? "true" : "false");
    if (!MOTION) { a.style.height = open ? "auto" : "0px"; return; }
    if (open) G.fromTo(a, { height: a.offsetHeight }, { height: "auto", duration: .55, ease: "power3.out", onComplete: refreshSoon });
    else G.to(a, { height: 0, duration: .45, ease: "power3.inOut", onComplete: refreshSoon });
    G.fromTo($("p", a), { opacity: open ? 0 : 1, y: open ? -6 : 0 }, { opacity: open ? 1 : 0, y: 0, duration: open ? .6 : .3, delay: open ? .1 : 0 });
  }
  var refreshTimer;
  function refreshSoon() { clearTimeout(refreshTimer); refreshTimer = setTimeout(function () { if (ST) ST.refresh(); }, 60); }

  /* ---------------- Mobile menu (unfolds like a card) ---------------- */
  var menu = $("#menu"), menuBtn = $(".menu-btn"), menuTl = null;
  function openMenu() {
    menu.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    var content = [$(".menu-close"), $(".menu-logo"), $(".menu .orn")]
      .concat($$(".menu-links:not([hidden]) li"), [$(".menu-foot")]);
    if (MOTION) {
      menuTl = G.timeline()
        .fromTo(".menu-bottom", { yPercent: 100 }, { yPercent: 0, duration: .5, ease: "power3.out" })
        .fromTo(".menu-top", { rotationX: -178, transformPerspective: 1600 }, { rotationX: 0, duration: .8, ease: "power3.inOut" }, "-=.15")
        .fromTo(content, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .5, stagger: .045, ease: "power2.out" }, "-=.35");
    }
    setTimeout(function () { $(".menu-close").focus(); }, 50);
  }
  function closeMenu() {
    if (menu.hidden) return;
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    var done = function () { menu.hidden = true; menuBtn.focus({ preventScroll: true }); };
    if (MOTION && menuTl) { menuTl.timeScale(1.8).reverse().eventCallback("onReverseComplete", done); }
    else done();
  }
  menuBtn.addEventListener("click", openMenu);
  $(".menu-close").addEventListener("click", closeMenu);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
  window.matchMedia("(min-width: 1100px)").addEventListener("change", function (m) { if (m.matches) closeMenu(); });

  $$(".lang-toggle").forEach(function (b) { b.addEventListener("click", switchLang); });

  /* ---------------- Hero petals ---------------- */
  function petals() {
    var box = $(".petals");
    if (!box) return;
    var P = '<svg viewBox="0 0 20 20"><path d="M10 1c4.5 4 6.5 9 0 18C3.5 10 5.5 5 10 1z"/></svg>';
    var spots = [[8, 18], [86, 14], [72, 64], [14, 72], [50, 8], [92, 80], [34, 88]];
    spots.forEach(function (p, i) {
      var d = el("span", "petal" + (i === 2 ? "" : " brown"), P);
      d.style.left = p[0] + "%"; d.style.top = p[1] + "%";
      var s = .6 + (i % 4) * .25;
      d.style.width = d.style.height = 14 * s + "px";
      box.appendChild(d);
      if (MOTION) {
        G.set(d, { rotation: i * 47, opacity: 0 });
        G.to(d, { opacity: .18 + (i % 3) * .1, duration: 2, delay: 1 + i * .2 });
        G.to(d, { y: "+=" + (30 + i * 8), x: (i % 2 ? "+=" : "-=") + (14 + i * 3), rotation: "+=" + (60 + i * 15), duration: 7 + i, ease: "sine.inOut", yoyo: true, repeat: -1 });
      }
    });
  }

  /* ---------------- Intro: the original logo comes to life ----------------
     The times below are for the 6 s timeline; INTRO_SPEED plays it faster (about 3.5 s in total).
     0.0-1.5  closed envelope (flap folded down)
     1.5-3.5  flap opens, the card slides up
     3.5-5.5  "SPECIAL INVITATION" types in, letter by letter
     5.5-6.0  the original logo image itself, held still
     Layer measurements come from the original logo (assets/intro). */
  var INTRO_SPEED = 1.8;
  var INTRO = {
    foldY: "45.412%",                 // fold line of the flap
    cardShift: 32.706,                 // card starts this far down (in % of the image height)
    letterEnds: [6.968, 12.206, 17.488, 23.125, 27.474, 33.289, 38.349, 46.738, 52.774, 58.544, 62.672, 68.131, 73.857, 79.139, 83.4, 89.392, 95.473]                 // right edge of each letter (in % of the image width)
  };
  function runIntro(done) {
    var intro = $("#intro");
    if (doc.classList.contains("no-intro") || !MOTION) { if (intro) intro.remove(); done(); return; }
    try { sessionStorage.setItem("si-intro", "1"); } catch (e) {}
    document.body.style.overflow = "hidden";
    var finished = false, tl = null;
    var finish = function () {
      if (finished) return; finished = true;
      document.body.style.overflow = "";
      intro.remove();
      done();
    };
    var skip = function () {
      if (finished) return;
      if (tl) tl.kill();
      G.to(intro, { opacity: 0, duration: .35, onComplete: finish });
    };
    intro.addEventListener("click", skip);
    document.addEventListener("keydown", function k() { skip(); document.removeEventListener("keydown", k); });

    // Wait for the layers (max 3 s), then play
    var imgs = $$("img", intro);
    var loaded = Promise.all(imgs.map(function (i) {
      return (i.complete && i.naturalWidth) ? Promise.resolve() : new Promise(function (r) { i.onload = i.onerror = r; });
    }));
    Promise.race([loaded, new Promise(function (r) { setTimeout(r, 3000); })]).then(play);

    function play() {
      if (finished) return;
      G.set(".il-flap-open", { scaleY: 0, opacity: 1, transformOrigin: "50% " + INTRO.foldY });
      G.set(".il-flap-closed", { transformOrigin: "50% " + INTRO.foldY });
      G.set(".il-card", { yPercent: INTRO.cardShift });
      tl = G.timeline({
        onComplete: function () { G.to(intro, { opacity: 0, duration: .4, ease: "power2.out", onComplete: finish }); }
      });
      tl.timeScale(INTRO_SPEED);
      tl.to(".intro-logo", { opacity: 1, duration: .3, ease: "none" }, 0)
        .from(".intro-skip", { opacity: 0, duration: .4 }, .3)
        .to(".il-flap-closed", { scaleY: 0, duration: .45, ease: "power2.in" }, 1.5)
        .to(".il-flap-open", { scaleY: 1, duration: .55, ease: "power2.out" }, 1.95)
        .to(".il-card", { yPercent: 0, duration: 1.2, ease: "power3.out" }, 2.3);
      var step = 2 / INTRO.letterEnds.length;
      INTRO.letterEnds.forEach(function (e, i) {
        tl.set(".il-text", { clipPath: "inset(0% " + (100 - e).toFixed(3) + "% 0% 0%)" }, 3.5 + (i + 1) * step - step * .5);
      });
      tl.set(".il-text", { clipPath: "inset(0% 0% 0% 0%)" }, 5.45)
        .to(".il-final", { opacity: 1, duration: .25, ease: "none" }, 5.5)   // the original logo itself
        .to(".intro-skip", { opacity: 0, duration: .25 }, 5.5)
        .to({}, { duration: .5 }, 5.5);                                         // hold until 6.0 s
    }
  }

  /* ---------------- Boot ---------------- */
  renderStatic();
  applyLang(lang);
  petals();
  current = null;
  showView(viewFromHash());
  runIntro(function () { setupView(current); });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { if (ST) ST.refresh(); moveIndicator(true); });
    document.fonts.addEventListener && document.fonts.addEventListener("loadingdone", function () { refreshSoon(); setTimeout(function () { moveIndicator(true); }, 80); });
  }
  window.addEventListener("resize", function () { clearTimeout(window.__siR); window.__siR = setTimeout(function () { moveIndicator(true); }, 150); });
})();
