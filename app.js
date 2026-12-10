// Renders the whole page from window.CONTENT (see content.js).
// All text goes in with textContent, never innerHTML.
(function () {
  "use strict";
  var C = window.CONTENT;
  var SVG_NS = "http://www.w3.org/2000/svg";
  var lang = pickLang();
  var heroObserver = null;

  // ---------- language ----------
  function pickLang() {
    var fromUrl = new URLSearchParams(location.search).get("lang");
    if (fromUrl === "en" || fromUrl === "id") return fromUrl;
    try {
      var saved = localStorage.getItem("lang");
      if (saved === "en" || saved === "id") return saved;
    } catch (e) { /* storage blocked: fall back to Indonesian */ }
    return "id";
  }
  function t(field) {
    if (field == null) return "";
    if (typeof field === "string") return field;
    return field[lang] || field.id || "";
  }

  // ---------- tiny DOM helpers ----------
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }
  function add(parent) {
    for (var i = 1; i < arguments.length; i++) if (arguments[i]) parent.appendChild(arguments[i]);
    return parent;
  }
  function img(src, alt, className) {
    var node = el("img", className);
    node.src = src;
    node.alt = alt || "";
    node.loading = "lazy";
    node.decoding = "async";
    return node;
  }
  function link(href, className, text) {
    var a = el("a", className, text);
    a.href = href;
    if (/^https?:/.test(href)) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }
  function kicker(field) { return el("p", "kicker", "— " + t(field)); }

  // ---------- icons (inline stroke SVG) ----------
  var ICONS = {
    whatsapp: ["M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6L3 21z", "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.3-2-1-.9.7a3.6 3.6 0 0 1-1.7-1.7l.7-.9-1-2L9 9.5z"],
    sparkle: ["M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z", "M19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16z"],
    people: ["M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z", "M2.5 20c0-3.3 2.9-6 6.5-6s6.5 2.7 6.5 6", "M16 4.3a3.5 3.5 0 0 1 0 6.4", "M18 14.4c2.2.7 3.5 2.7 3.5 5.6"],
    flag: ["M5 21V4", "M5 4h11l-2 4 2 4H5"],
    play: ["M8 5.5v13l11-6.5-11-6.5z"]
  };
  function icon(name) {
    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", "icon");
    svg.setAttribute("aria-hidden", "true");
    ICONS[name].forEach(function (d) {
      var path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("d", d);
      svg.appendChild(path);
    });
    return svg;
  }

  // ---------- WhatsApp ----------
  function waLink(message) {
    return "https://wa.me/" + C.whatsappNumber + "?text=" + encodeURIComponent(message);
  }
  function waButton(className, label, message) {
    var a = link(waLink(message), className);
    add(a, icon("whatsapp"), el("span", null, label));
    return a;
  }
  function prettyNumber(digits) {
    // 6281200000000 -> +62 812 0000 0000
    var m = /^(62)(\d{3})(\d{4})(\d+)$/.exec(digits);
    return m ? "+" + m[1] + " " + m[2] + " " + m[3] + " " + m[4] : "+" + digits;
  }

  // ---------- section renderers ----------
  function fill(id) {
    var node = document.getElementById(id);
    node.replaceChildren();
    return node;
  }

  function renderHero() {
    var s = fill("hero");
    var photoWrap = el("div", "hero-photo-wrap");
    add(photoWrap, img(C.hero.photo, C.name, "hero-photo"), el("span", "badge", t(C.hero.badge)));
    var text = el("div", "hero-text");
    var cta = waButton("btn hero-cta", t(C.ui.chat), t(C.whatsappMessage));
    cta.id = "heroCta";
    add(text, el("h1", null, C.name), el("p", "tagline", t(C.hero.tagline)), cta);
    add(s, photoWrap, text);
  }

  function renderAbout() {
    var s = fill("about");
    var a = C.about;
    var bio = el("div", "bio");
    a.bio.forEach(function (p) { bio.appendChild(el("p", null, t(p))); });
    var text = add(el("div"), kicker(a.kicker), el("h2", null, t(a.title)), bio);
    text.querySelector("h2").style.marginBottom = "16px";
    add(s, add(el("div", "about-grid"), img(a.photo, C.name, "about-photo"), text));
    var list = el("div", "highlights");
    a.highlights.forEach(function (h) { list.appendChild(el("div", "card highlight", t(h))); });
    s.appendChild(list);
  }

  function renderWork() {
    var s = fill("work");
    var w = C.work;
    add(s, kicker(w.kicker), el("h2", null, t(w.title)), el("p", "intro", t(w.intro)));
    var grid = el("div", "work-grid");
    w.items.forEach(function (item) {
      var body = add(el("div", "work-body"), el("p", "tag", t(item.tag)), el("h3", null, t(item.title)), el("p", null, t(item.text)));
      grid.appendChild(add(el("article", "card work-card"), img(item.photo, t(item.title)), body));
    });
    s.appendChild(grid);
  }

  function renderProducts() {
    var s = fill("products");
    var p = C.products;
    add(s, kicker(p.kicker), el("h2", null, t(p.title)), el("p", "intro", t(p.intro)));
    var grid = el("div", "product-grid");
    p.items.forEach(function (item) {
      var name = t(item.name);
      var body = add(el("div", "product-body"), el("h3", null, name), el("p", null, t(item.text)));
      if (item.price) {
        body.appendChild(el("span", "price", item.price));
      } else {
        var ask = link(waLink(t(C.ui.askAbout).replace("{product}", name)), "ask", t(C.ui.askPrice));
        body.appendChild(ask);
      }
      grid.appendChild(add(el("article", "product"), img(item.photo, name), body));
    });
    add(s, grid, el("p", "small-note", t(p.note)));
  }

  function renderContact() {
    var s = fill("contact");
    var c = C.contact;
    add(s, kicker(c.kicker), el("h2", null, t(c.title)), el("p", "intro", t(c.intro)));
    var rows = el("div", "contact-links");
    function row(label, value, href) {
      var a = link(href, "contact-row");
      add(a, add(el("span"), el("small", null, label), el("strong", null, value)), el("span", "arrow", "→"));
      return a;
    }
    add(rows,
      row("WhatsApp", prettyNumber(C.whatsappNumber), waLink(t(C.whatsappMessage))),
      row("Instagram", "@" + C.instagram, "https://instagram.com/" + C.instagram));
    s.appendChild(rows);
  }

  function renderFooter() {
    var f = fill("footer");
    add(f, el("p", null, t(C.footer.disclaimer)),
      el("p", null, "© " + new Date().getFullYear() + " · " + C.name));
  }

  function renderOpportunity() {
    var s = fill("join");
    var o = C.opportunity;
    s.hidden = !o;
    if (!o) return;
    var card = el("div", "opp");
    add(card, el("p", "kicker", "— " + t(o.kicker)), el("h2", null, t(o.title)), el("p", "intro", t(o.intro)));

    var pillars = el("div", "pillars");
    o.pillars.forEach(function (p) {
      var text = add(el("div"), el("h3", null, t(p.title)), el("p", null, t(p.text)));
      pillars.appendChild(add(el("div", "pillar"), add(el("span", "tile"), icon(p.icon)), text));
    });

    var steps = el("ol", "steps");
    o.steps.forEach(function (step) {
      var text = add(el("div"), el("strong", null, t(step.title)), el("p", null, t(step.text)));
      steps.appendChild(add(el("li"), el("span", "num"), text));
    });
    var stepsBox = add(el("div", "steps-box"), el("h3", null, t(o.stepsTitle)), steps);

    var join = waButton("btn", t(o.button), t(C.whatsappJoinMessage));
    var action = add(el("div", "opp-action"), el("p", "opp-note", t(o.note)), join);

    add(card, pillars, add(el("div", "opp-bottom"), stepsBox, action));
    s.appendChild(card);
  }

  function renderTrips() {
    var s = fill("trips");
    var tr = C.trips;
    s.hidden = !(tr && tr.show);
    if (s.hidden) return;
    add(s, kicker(tr.kicker), el("h2", null, t(tr.title)), el("p", "intro", t(tr.intro)));
    var grid = el("div", "trip-grid");
    tr.items.forEach(function (item) {
      var place = t(item.place);
      var overlay = add(el("div", "trip-overlay"), el("span", "badge trip-label", item.label), el("h3", null, place));
      grid.appendChild(add(el("article", "trip"), img(item.image, place), overlay));
    });
    add(s, grid, el("p", "small-note", t(tr.note)));
  }

  // Accepts a plain 11-character ID, or a watch / youtu.be / shorts link.
  function youtubeId(value) {
    value = String(value || "").trim();
    if (/^[\w-]{11}$/.test(value)) return value;
    try {
      var u = new URL(value);
      var host = u.hostname.replace(/^(www|m)\./, "");
      var id = "";
      if (host === "youtu.be") id = u.pathname.slice(1).split("/")[0];
      else if (host === "youtube.com" && u.pathname === "/watch") id = u.searchParams.get("v") || "";
      else if (host === "youtube.com") {
        var m = u.pathname.match(/^\/(shorts|embed|live)\/([\w-]{11})/);
        if (m) id = m[2];
      }
      return /^[\w-]{11}$/.test(id) ? id : "";
    } catch (e) { return ""; }
  }

  function renderVideo() {
    var s = fill("video");
    var v = C.video;
    var id = v ? youtubeId(v.youtubeId) : "";
    s.hidden = !id;
    if (!id) return;

    var poster = el("button", "video-poster");
    poster.type = "button";
    poster.setAttribute("aria-label", t(v.title));
    var play = el("span", "play");
    play.appendChild(icon("play"));
    add(poster, img("https://i.ytimg.com/vi/" + id + "/hqdefault.jpg", t(v.title)), play);

    var frame = add(el("div", "video-frame"), poster);
    poster.addEventListener("click", function () {
      var iframe = el("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&playsinline=1";
      iframe.title = t(v.title);
      iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      iframe.allowFullscreen = true;
      frame.replaceChildren(iframe);
    });

    var text = add(el("div", "video-text"), kicker(v.kicker), el("h2", null, t(v.title)), el("p", "intro", t(v.text)));
    add(s, add(el("div", "video-grid"), text, frame));
  }

  // ---------- sticky chat pill ----------
  function renderSticky() {
    var pill = document.getElementById("stickyCta");
    pill.replaceChildren(icon("whatsapp"), el("span", null, t(C.ui.chatNow)));
    pill.href = waLink(t(C.whatsappMessage));
    if (heroObserver) heroObserver.disconnect();
    var heroCta = document.getElementById("heroCta");
    if (!heroCta || !("IntersectionObserver" in window)) return;
    heroObserver = new IntersectionObserver(function (entries) {
      // Show the pill once the hero button has scrolled UP out of view.
      var e = entries[0];
      pill.classList.toggle("show", !e.isIntersecting && e.boundingClientRect.top < 0);
    });
    heroObserver.observe(heroCta);
  }

  // ---------- page ----------
  var renderers = [renderHero, renderAbout, renderVideo, renderWork, renderTrips, renderProducts, renderOpportunity, renderContact, renderFooter];

  function render() {
    document.documentElement.lang = lang;
    document.title = t(C.pageTitle);
    document.getElementById("brand").textContent = C.name;
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    renderers.forEach(function (fn) { fn(); });
    renderSticky();
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.dataset.lang;
      try { localStorage.setItem("lang", lang); } catch (e) { /* ignore */ }
      render();
    });
  });

  render();
})();
