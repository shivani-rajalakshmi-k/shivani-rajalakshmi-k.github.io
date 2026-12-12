/* The page is built from content.js. You normally never need to edit this file. */
(function () {
  "use strict";
  var S = window.SITE;
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, props, kids) {
    var n = document.createElement(tag);
    if (props) for (var k in props) {
      if (k === "class") n.className = props[k];
      else if (k === "text") n.textContent = props[k];
      else if (k === "html") n.innerHTML = props[k];
      else n.setAttribute(k, props[k]);
    }
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function list(items, cls) { var ul = el("ul", cls ? { class: cls } : null); items.forEach(function (t) { ul.appendChild(el("li", { text: t })); }); return ul; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function tagRow(items) { var t = el("div", { class: "tags stg" }); items.forEach(function (s) { t.appendChild(el("span", { class: "tag", text: s })); }); return t; }

  /* ---------- seeded random so the skyline is the same every visit ---------- */
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  function skyline(target, seed, o) {
    var r = rng(seed), W = 1600, H = 320, x = -10, out = "";
    while (x < W + 10) {
      var w = o.minW + r() * (o.maxW - o.minW);
      var h = o.minH + r() * (o.maxH - o.minH);
      var cls = o.colors ? "b c" + Math.floor(r() * o.colors) : "b";
      var y = H - h;
      out += '<rect class="' + cls + '" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + (h + 2).toFixed(1) + '" rx="3"/>';
      if (r() > 0.55) out += '<rect class="' + cls + '" x="' + (x + w * 0.3).toFixed(1) + '" y="' + (y - 16).toFixed(1) + '" width="' + (w * 0.4).toFixed(1) + '" height="18" rx="2"/>';
      if (o.windows) {
        var cols = Math.max(2, Math.floor(w / 15)), rows = Math.floor((h - 20) / 17);
        for (var i = 0; i < cols; i++) for (var j = 0; j < rows; j++) {
          if (r() > 0.62) continue;
          out += '<rect class="w' + (r() > 0.45 ? " on" : "") + '" x="' + (x + 8 + i * ((w - 16) / cols)).toFixed(1) + '" y="' + (y + 12 + j * 17).toFixed(1) + '" width="7" height="9" rx="1.5"/>';
        }
      }
      x += w + (o.gap || 0) * r();
    }
    target.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + out + "</svg>";
  }

  function car(color, rev, dur, delay) {
    var d = el("div", { class: "car" + (rev ? " rev" : "") });
    d.style.animationDuration = dur + "s"; d.style.animationDelay = "-" + delay + "s";
    d.innerHTML = '<svg viewBox="0 0 64 28"><path d="M4 20c0-4 2-6 6-7l8-6c2-1.4 4-2 7-2h14c4 0 6 1 8 3l7 5c4 1 6 3 6 7v3H4z" fill="' + color + '"/><path d="M22 8h9v8H15zM34 8h7c2 0 3 1 4 2l4 6H34z" fill="#CFEFFF"/><circle cx="17" cy="23" r="5" fill="#10223F"/><circle cx="48" cy="23" r="5" fill="#10223F"/><circle cx="17" cy="23" r="2" fill="#ddd"/><circle cx="48" cy="23" r="2" fill="#ddd"/></svg>';
    return d;
  }

  /* ---------- navigation ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var shortNames = { welcome: "Home", campus: "About", tower: "Projects", business: "Experience", skills: "Skills", broadcast: "Communication", hall: "Achievements", contact: "Contact" };

  function buildNav() {
    var links = $("links"), metro = $("metro");
    sections.forEach(function (s) {
      links.appendChild(el("a", { href: "#" + s.id, "data-for": s.id, text: shortNames[s.id] || s.dataset.label }));
      metro.appendChild(el("a", { href: "#" + s.id, "data-for": s.id, "aria-label": s.dataset.label }, [el("span", { text: s.dataset.label })]));
    });
    links.addEventListener("click", function (e) { if (e.target.tagName === "A") closeMenu(); });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) document.querySelectorAll("[data-for]").forEach(function (a) { a.classList.toggle("on", a.dataset.for === en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { obs.observe(s); });
  }
  function closeMenu() { $("links").classList.remove("open"); $("menuBtn").setAttribute("aria-expanded", "false"); }

  /* ---------- hero ---------- */
  function countUp(node, finalText) {
    var m = /^(\d+(?:\.\d+)?)(.*)$/.exec(finalText);
    if (!m || reduce) { node.textContent = finalText; return; }
    var target = parseFloat(m[1]), dec = (m[1].split(".")[1] || "").length, suffix = m[2], t0 = null, dur = 1400;
    function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      node.textContent = (target * e).toFixed(dec) + suffix;
      if (p < 1) requestAnimationFrame(step); else node.textContent = finalText;
    }
    node.textContent = (0).toFixed(dec) + suffix;
    requestAnimationFrame(step);
  }

  function typeRoles(node, roles) {
    if (!roles || !roles.length) { node.style.display = "none"; return; }
    if (reduce) { node.textContent = roles[0]; node.style.borderRight = "0"; return; }
    var i = 0, j = 0, del = false;
    (function tick() {
      var word = roles[i];
      if (!del) { j++; node.textContent = word.slice(0, j); if (j === word.length) { del = true; return setTimeout(tick, 1700); } return setTimeout(tick, 75); }
      j--; node.textContent = word.slice(0, j);
      if (j === 0) { del = false; i = (i + 1) % roles.length; return setTimeout(tick, 350); }
      setTimeout(tick, 38);
    })();
  }

  function buildHero() {
    document.title = S.name + " | Portfolio";
    $("brandName").textContent = S.name;
    var parts = S.name.split(" ");
    $("heroName").appendChild(document.createTextNode(parts[0] + " "));
    $("heroName").appendChild(el("em", { text: parts.slice(1).join(" ") }));
    $("heroLoc").textContent = S.location;
    $("heroBase").textContent = S.roleBase || "";
    typeRoles($("typed"), S.roles);
    $("heroLede").textContent = S.headline;

    var img = $("heroPhoto");
    img.addEventListener("error", function () {
      var ini = S.name.split(" ").map(function (w) { return w[0]; }).slice(0, 2).join("");
      img.parentNode.replaceChild(el("div", { class: "initials", text: ini, role: "img", "aria-label": S.name }), img);
    });
    img.src = S.photo;

    (S.floatChips || []).slice(0, 3).forEach(function (c) {
      $("portrait").appendChild(el("span", { class: "fchip k-" + (c.color || "mint") }, [el("i"), el("span", { text: c.text })]));
    });

    var cta = $("heroCta");
    cta.appendChild(el("a", { class: "btn primary", href: "#tower", text: "See my projects" }));
    if (S.resumeUrl) cta.appendChild(el("a", { class: "btn ghost", href: S.resumeUrl, target: "_blank", rel: "noopener", text: "Resume" }));
    cta.appendChild(el("a", { class: "btn ghost", href: "#contact", text: "Get in touch" }));

    S.stats.forEach(function (s) {
      var b = el("b", { text: s.value, "data-final": s.value });
      $("heroStats").appendChild(el("li", null, [b, el("span", { text: s.label })]));
    });
    $("footName").textContent = "© " + new Date().getFullYear() + " " + S.name;
  }

  /* ---------- sections ---------- */
  function buildAbout() {
    var c = $("aboutCard"); c.appendChild(el("h3", { text: "About me" }));
    S.about.forEach(function (p) { c.appendChild(el("p", { text: p })); });
    c.appendChild(el("h3", { text: "Areas I enjoy", style: "margin-top:22px;font-size:18px" }));
    c.appendChild(tagRow(S.interests));
    S.education.forEach(function (e) {
      $("eduStack").appendChild(el("div", { class: "edu" }, [
        el("b", { text: e.place }), el("small", { text: e.detail + " · " + e.years }), el("span", { class: "score", text: e.score })
      ]));
    });
  }

  function buildProjects() {
    var box = $("towerFloors"), detail = $("projectDetail"), filters = $("filters");
    var current = "All", btns = [], shown = [];

    function show(i) {
      var p = shown[i]; if (!p) return;
      btns.forEach(function (b, k) { b.setAttribute("aria-selected", k === i ? "true" : "false"); b.tabIndex = k === i ? 0 : -1; });
      detail.innerHTML = "";
      detail.style.animation = "none"; void detail.offsetWidth; detail.style.animation = "";
      detail.appendChild(el("h3", { text: p.floor }));
      detail.appendChild(el("div", { class: "meta" }, [el("span", { text: p.year }), el("span", { text: p.role })]));
      detail.appendChild(list(p.points));
      detail.appendChild(tagRow(p.stack));
      detail.querySelectorAll(".stg").forEach(function (n) { n.classList.add("in"); });
      if (p.link) detail.appendChild(el("a", { class: "btn primary", href: p.link, target: "_blank", rel: "noopener", text: p.linkLabel || "View project" }));
    }

    function render() {
      box.innerHTML = ""; btns = [];
      shown = S.projects.filter(function (p) { return current === "All" || p.type === current; });
      box.appendChild(el("div", { class: "roof", "aria-hidden": "true" }));
      shown.forEach(function (p, i) {
        var n = (i + 1 < 10 ? "0" : "") + (i + 1);
        var b = el("button", { class: "floor", role: "tab", type: "button", "aria-selected": "false" }, [el("span", { class: "num", text: n }), el("span", { text: p.floor })]);
        b.addEventListener("click", function () { show(i); });
        b.addEventListener("keydown", function (e) {
          var k = null;
          if (e.key === "ArrowDown" || e.key === "ArrowRight") k = (i + 1) % btns.length;
          if (e.key === "ArrowUp" || e.key === "ArrowLeft") k = (i - 1 + btns.length) % btns.length;
          if (k !== null) { e.preventDefault(); btns[k].focus(); show(k); }
        });
        btns.push(b); box.appendChild(b);
      });
      box.appendChild(el("div", { class: "base", "aria-hidden": "true" }));
      show(0);
    }

    var types = ["All"];
    S.projects.forEach(function (p) { if (p.type && types.indexOf(p.type) < 0) types.push(p.type); });
    if (types.length > 2) types.forEach(function (t) {
      var b = el("button", { class: "pill", type: "button", "aria-pressed": t === "All" ? "true" : "false", text: t });
      b.addEventListener("click", function () {
        current = t;
        filters.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        render();
      });
      filters.appendChild(b);
    });
    render();

    var pt = S.patent, ph = $("patent");
    if (pt) {
      ph.classList.add("penthouse");
      ph.appendChild(el("div", { class: "seal", html: "Patent<br>published" }));
      ph.appendChild(el("div", null, [el("small", { text: "Published patent" }), el("h3", { text: pt.title }), el("p", { text: pt.subtitle }), el("div", { class: "d", text: pt.date + " · " + pt.detail })]));
    } else ph.style.display = "none";
  }

  function buildExperience() {
    S.experience.forEach(function (e) {
      $("expList").appendChild(el("li", null, [el("div", { class: "card" }, [
        el("div", { class: "tl-top" }, [el("h3", { text: e.role }), el("span", { class: "when", text: e.when })]),
        el("div", { class: "tl-org", text: e.org }), list(e.points)
      ])]));
    });
  }

  function buildSkills() {
    var accents = ["var(--blue)", "var(--coral)", "var(--mint)", "#E5A800", "#8A63FF", "var(--blue)", "var(--coral)"];
    S.skills.forEach(function (g, i) {
      var w = el("div", { class: "win stg" }); g.items.forEach(function (s) { w.appendChild(el("span", { text: s })); });
      var b = el("div", { class: "block" }, [el("h3", { text: g.group }), w]); b.style.setProperty("--accent", accents[i % accents.length]);
      $("skillBlocks").appendChild(b);
    });
  }

  function buildComm() {
    var c = S.communication, card = $("commCard");
    card.appendChild(el("h3", { text: "Clear, confident and easy to understand" }));
    card.appendChild(el("p", { text: c.intro }));
    var l = el("div", { class: "langs stg" }); c.languages.forEach(function (x) { l.appendChild(el("div", { class: "lang" }, [el("b", { text: x.name }), el("span", { text: x.level })])); });
    card.appendChild(l);
    card.appendChild(tagRow(c.strengths));
  }

  function buildHall() {
    S.achievements.forEach(function (a) { $("achList").appendChild(el("li", { text: a })); });
    S.certifications.forEach(function (a) { $("certList").appendChild(el("li", { text: a })); });
  }

  function buildContact() {
    if (S.availability) { var av = $("avail"); av.hidden = false; av.lastChild.textContent = S.availability; }
    var b = $("board");
    function row(k, v, href, goText, extra) {
      var node = href ? el("a", { class: "row", href: href, target: "_blank", rel: "noopener", role: "listitem" }) : el("div", { class: "row", role: "listitem" });
      node.appendChild(el("span", { class: "k", text: k })); node.appendChild(el("span", { class: "v", text: v }));
      node.appendChild(extra || el("span", { class: "go", text: goText || "" }));
      b.appendChild(node);
    }
    var copy = el("button", { class: "go", type: "button", text: "Copy" });
    copy.addEventListener("click", function () {
      var done = function () { copy.textContent = "Copied"; setTimeout(function () { copy.textContent = "Copy"; }, 1600); };
      try { navigator.clipboard.writeText(S.email).then(done, function () { copy.textContent = "Select and copy"; }); } catch (e) { copy.textContent = "Select and copy"; }
    });
    row("EMAIL", S.email, null, null, copy);
    if (S.linkedin) row("LINKEDIN", S.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), S.linkedin, "OPEN →");
    if (S.github) row("GITHUB", S.github.replace(/^https?:\/\//, ""), S.github, "OPEN →");
    if (S.showPhone && S.phone) row("PHONE", S.phone, null, "");
    row("LOCATION", S.location, null, "");
  }

  /* ---------- scenery ---------- */
  function buildScenery() {
    skyline(document.querySelector(".layer.far"), 11, { minW: 30, maxW: 70, minH: 70, maxH: 190, gap: 8 });
    skyline(document.querySelector(".layer.mid"), 23, { minW: 34, maxW: 80, minH: 90, maxH: 250, gap: 6, windows: true });
    skyline(document.querySelector(".layer.near"), 37, { minW: 50, maxW: 100, minH: 60, maxH: 300, gap: 10, windows: true, colors: 4 });
    var st = $("stars"), r = rng(5);
    for (var i = 0; i < 70; i++) { var s = el("i"); s.style.left = (r() * 100) + "%"; s.style.top = (r() * 100) + "%"; s.style.animationDelay = (r() * 3) + "s"; if (r() > .8) { s.style.width = s.style.height = "3px"; } st.appendChild(s); }
    var colors = ["#FF6B6B", "#FFC83D", "#1FC2A2", "#8FB0FF", "#FFFFFF", "#FF9F5A"];
    document.querySelectorAll(".road").forEach(function (rd, n) {
      for (var i = 0; i < 4; i++) rd.appendChild(car(colors[(n * 2 + i) % colors.length], i % 2 === 1, 14 + i * 5 + n * 2, i * 6 + n * 3));
    });
  }

  /* ---------- behaviour ---------- */
  function wire() {
    function setNight(on) { document.body.classList.toggle("night", on); $("themeBtn").setAttribute("aria-pressed", on ? "true" : "false"); store("city-theme", on ? "night" : "day"); }
    setNight(store("city-theme") === "night");
    $("themeBtn").addEventListener("click", function () { setNight(!document.body.classList.contains("night")); });

    function setQuick(on) { document.body.classList.toggle("quick", on); $("quickBtn").setAttribute("aria-pressed", on ? "true" : "false"); }
    setQuick(false); // Quick view always starts off, so the full design shows on every visit
    $("quickBtn").addEventListener("click", function () { setQuick(!document.body.classList.contains("quick")); });

    $("menuBtn").addEventListener("click", function () { var o = $("links").classList.toggle("open"); this.setAttribute("aria-expanded", o ? "true" : "false"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
    $("toTop").addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });

    // reveal on scroll (sections, staggered groups)
    var targets = document.querySelectorAll(".reveal,.stg");
    document.querySelectorAll(".stg").forEach(function (g) { Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty("--i", i); }); });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.12 });
      targets.forEach(function (n) { io.observe(n); });
    } else targets.forEach(function (n) { n.classList.add("in"); });

    // stats count up once they appear
    var statsEl = $("heroStats"), counted = false;
    function runCount() { if (counted) return; counted = true; statsEl.querySelectorAll("b").forEach(function (b) { countUp(b, b.dataset.final); }); }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { runCount(); o.disconnect(); } }, { threshold: 0.4 }).observe(statsEl);
    } else runCount();

    // scroll progress, back-to-top, parallax
    var layers = Array.prototype.slice.call(document.querySelectorAll(".layer")), mx = 0, ticking = false, bar = $("progress"), top = $("toTop");
    function paint() {
      ticking = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max) : 0).toFixed(4) + ")";
      top.classList.toggle("show", window.scrollY > 700);
      if (reduce || document.body.classList.contains("quick")) return;
      var y = Math.min(window.scrollY, 900);
      layers.forEach(function (l) { var k = parseFloat(l.dataset.rate); l.style.transform = "translate3d(" + (mx * k * -30).toFixed(1) + "px," + (y * k * 0.5).toFixed(1) + "px,0)"; });
    }
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }
    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", req, { passive: true });
    if (!reduce) window.addEventListener("pointermove", function (e) { mx = e.clientX / window.innerWidth - 0.5; req(); }, { passive: true });
    req();

    // gentle 3D tilt on skill blocks
    if (!reduce && window.matchMedia("(hover: hover)").matches) {
      document.querySelectorAll(".block").forEach(function (b) {
        b.addEventListener("pointermove", function (e) {
          var r = b.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
          b.style.setProperty("--ry", (px * 8).toFixed(2) + "deg"); b.style.setProperty("--rx", (-py * 8).toFixed(2) + "deg");
        });
        b.addEventListener("pointerleave", function () { b.style.setProperty("--rx", "0deg"); b.style.setProperty("--ry", "0deg"); });
      });
    }
  }

  buildScenery(); buildHero(); buildAbout(); buildProjects(); buildExperience(); buildSkills(); buildComm(); buildHall(); buildContact(); buildNav(); wire();
})();
