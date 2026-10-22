/* ═══════════════════════════════════════════════════════════
   SAGAR KUMAR JHA — PORTFOLIO
   Vanilla JS. No dependencies. Everything degrades gracefully.
   ═══════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ── footer year ─────────────────────────────────────── */
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ── live IST clock ──────────────────────────────────── */
  try {
    var fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit", minute: "2-digit", second: "2-digit",
      hour12: false, timeZone: "Asia/Kolkata"
    });
    var clockEls = $$("[data-clock]");
    var tick = function () {
      var t = fmt.format(new Date());
      clockEls.forEach(function (el) { el.textContent = t; });
    };
    tick();
    setInterval(tick, 1000);
  } catch (e) { /* clock is cosmetic — ignore */ }

  /* ── scroll progress bar ─────────────────────────────── */
  var bar = $("#progressBar");
  if (bar) {
    var ticking = false;
    var paint = function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      if (h > 0) bar.style.transform = "scaleX(" + (window.scrollY / h) + ")";
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { window.requestAnimationFrame(paint); ticking = true; }
    }, { passive: true });
    paint();
  }

  /* ── scroll reveals (IntersectionObserver + stagger) ─── */
  if (!reduced && "IntersectionObserver" in window) {
    document.documentElement.classList.add("can-anim");

    // stagger siblings that share a parent
    $$("[data-reveal]").forEach(function (el) {
      var parent = el.parentElement;
      var group = parent
        ? Array.prototype.filter.call(parent.children, function (c) { return c.hasAttribute("data-reveal"); })
        : [el];
      var i = Math.max(0, group.indexOf(el));
      el.style.setProperty("--rd", Math.min(i * 80, 240) + "ms");
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          if (window.__labOnReveal && entry.target.classList.contains("lab")) {
            window.__labOnReveal();
          }
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    $$("[data-reveal]").forEach(function (el) { io.observe(el); });
  }

  /* ── custom cursor (fine pointers only) ──────────────── */
  if (!reduced && finePointer) {
    var dot = $(".cursor__dot");
    var ring = $(".cursor__ring");
    if (dot && ring) {
      var mx = -100, my = -100, rx = -100, ry = -100;

      document.addEventListener("mousemove", function (e) {
        mx = e.clientX; my = e.clientY;
        dot.style.transform = "translate(" + (mx - 3) + "px," + (my - 3) + "px)";
      }, { passive: true });

      (function loop() {
        rx += (mx - rx) * 0.18;
        ry += (my - ry) * 0.18;
        ring.style.transform = "translate(" + (rx - 17) + "px," + (ry - 17) + "px)";
        window.requestAnimationFrame(loop);
      })();

      document.addEventListener("mouseover", function (e) {
        if (e.target.closest("a, button, .card, .project__feat li, .tags li")) {
          document.body.setAttribute("data-cursor", "on");
        }
      });
      document.addEventListener("mouseout", function (e) {
        if (e.target.closest("a, button, .card, .project__feat li, .tags li")) {
          document.body.removeAttribute("data-cursor");
        }
      });
    }
  }

  /* ── hero name scramble ──────────────────────────────── */
  var CHARS = "#$%&@?!*<>{}[]/\\|=+~01";
  var fill = $("#nameFill");

  function scramble(el) {
    if (!el || el.dataset.lock) return;
    el.setAttribute("data-lock", "1");
    $$(".l[data-c]", el).forEach(function (letter, i) {
      var orig = letter.getAttribute("data-c");
      var frames = 5 + Math.round(Math.random() * 5);
      var f = 0;
      setTimeout(function () {
        var iv = setInterval(function () {
          f++;
          if (f >= frames) {
            letter.textContent = orig;
            clearInterval(iv);
          } else {
            letter.textContent = CHARS[Math.floor(Math.random() * CHARS.length)];
          }
        }, 40);
      }, i * 35);
    });
    // release lock after the last letter settles
    setTimeout(function () { el.removeAttribute("data-lock"); }, 40 + (fill ? $$(".l[data-c]", fill).length : 0) * 35 + 500);
  }

  if (fill && !reduced) {
    if (finePointer) {
      fill.addEventListener("mouseenter", function () { scramble(fill); });
    }
    window.addEventListener("load", function () {
      setTimeout(function () { scramble(fill); }, 900);
    });
  }

  /* ── stack inventory: terminal readout ───────────────── */
  var readoutEl = $("#invText");
  if (readoutEl) {
    var defaultLine = readoutEl.textContent;
    var typeTimer = null;
    var resetTimer = null;

    var typeText = function (s) {
      if (reduced) { readoutEl.textContent = s; return; }
      window.clearInterval(typeTimer);
      var i = 0;
      readoutEl.textContent = "";
      typeTimer = window.setInterval(function () {
        i++;
        readoutEl.textContent = s.slice(0, i);
        if (i >= s.length) window.clearInterval(typeTimer);
      }, 14);
    };

    $$(".chip[data-use]").forEach(function (chip) {
      var use = chip.getAttribute("data-use");
      var show = function () {
        window.clearTimeout(resetTimer);
        typeText(use);
      };
      var queueReset = function () {
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(function () { typeText(defaultLine); }, 180);
      };
      chip.addEventListener("mouseenter", show);
      chip.addEventListener("focus", show);
      chip.addEventListener("click", show); // touch devices
      chip.addEventListener("mouseleave", queueReset);
      chip.addEventListener("blur", queueReset);
    });
  }

  /* ── typed roles (hero) ──────────────────────────────── */
  var typedEl = $("#typed");
  if (typedEl && !reduced) {
    var roles = [];
    try { roles = JSON.parse(typedEl.getAttribute("data-roles") || "[]"); } catch (e) {}
    if (roles.length) {
      var ri = 0, ci = 0, dir = 1;
      var step = function () {
        var word = roles[ri];
        ci += dir;
        if (ci < 0) ci = 0;
        typedEl.textContent = word.slice(0, ci);
        if (dir > 0 && ci >= word.length) {
          dir = -1;
          window.setTimeout(step, 1800);        // hold the full word
          return;
        }
        if (dir < 0 && ci <= 0) {
          dir = 1;
          ri = (ri + 1) % roles.length;
          window.setTimeout(step, 350);         // brief pause before next word
          return;
        }
        window.setTimeout(step, dir > 0 ? 65 : 34);
      };
      step();
    }
  }

  /* ── skill lab: interactive tracks ───────────────────── */
  var TRACKS = {
    stack: {
      tag: "// TRACK_01 — FULL-STACK",
      title: "DJANGO PRODUCTS",
      desc: "End-to-end web products — auth, booking flows, dashboards and OAuth — designed, built and shipped to live URLs by one pair of hands.",
      ings: [["django", "django 4.2"], ["html5", "html"], ["css3", "css"], ["javascript", "vanilla js"]],
      proof: [
        "HireMate — gig marketplace, live on PythonAnywhere",
        "MediTriage — RandomForest served through Django",
        "Deploy configs ready for Railway / Render"
      ]
    },
    ml: {
      tag: "// TRACK_02 — MACHINE LEARNING",
      title: "MODELS THAT SHIP",
      desc: "Predictions in under a second — scikit-learn first, deep-learning fundamentals loading next.",
      ings: [["python", "python"], ["scikitlearn", "scikit-learn"], ["pytorch", "pytorch"]],
      proof: [
        "MediTriage — RandomForest on 4,920 samples · 41 diseases",
        "Joblib export — served through Django, results under a second",
        "No user data stored"
      ]
    },
    data: {
      tag: "// TRACK_03 — DATA & ANALYTICS",
      title: "DATA → DECISIONS",
      desc: "From raw Kaggle dumps to dashboards with live counters that people actually read.",
      ings: [["numpy", "numpy"], ["pandas", "pandas"], ["matplotlib", "matplotlib"], ["sqlite", "sqlite"], ["postgresql", "postgresql"]],
      proof: [
        "HireMate — Chart.js analytics with animated live counters",
        "Pandas wrangling across the full MediTriage dataset",
        "SQLite in dev — PostgreSQL production-ready schemas"
      ]
    },
    systems: {
      tag: "// TRACK_04 — SYSTEMS & TOOLS",
      title: "SHIP DISCIPLINE",
      desc: "Versioned end-to-end, packaged and documented for every platform I might deploy to.",
      ings: [["git", "git / github"], ["docker", "docker"], ["c", "c"]],
      proof: [
        "Public build history on every project",
        "Deployment guide + pitch doc in the HireMate repo",
        "C — fundamentals and problem solving"
      ]
    }
  };

  var center = $("#labCenter");
  var tracksWrap = $(".lab__tracks");
  var labStatus = $("#labStatus");
  if (center && tracksWrap) {
    var currentKey = "stack";
    var tagEl = $("#labTag");
    var titleEl = $("#labTitle");
    var descEl = $("#labDesc");
    var ingsEl = $("#labIngs");
    var proofEl = $("#labProof");

    var setTrack = function (key) {
      var t = TRACKS[key];
      if (!t) return;
      currentKey = key;
      center.setAttribute("data-accent", key);
      var floats = $("#labFloats");
      if (floats) {
        floats.innerHTML = t.ings.slice(0, 3).map(function (p, i) {
          return '<img class="lf" style="--j:' + i + '" src="https://cdn.simpleicons.org/' + p[0] + '" alt="">';
        }).join("");
      }
      if (tagEl) tagEl.textContent = t.tag;
      if (titleEl) titleEl.textContent = t.title;
      if (descEl) descEl.textContent = t.desc;
      if (ingsEl) ingsEl.innerHTML = t.ings.map(function (p, i) {
        return '<span class="ing" style="--i:' + i + '"><img src="https://cdn.simpleicons.org/' + p[0] + '" alt="">' + p[1] + "</span>";
      }).join("");
      if (proofEl) proofEl.innerHTML = t.proof.map(function (p, i) {
        return '<li style="--i:' + i + '">' + p + "</li>";
      }).join("");
      if (labStatus) labStatus.textContent = t.title + " — " + t.tag;
      $$(".fcard", tracksWrap).forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-track") === key ? "true" : "false");
      });
    };

    // replay entrance when the lab scrolls into view
    window.__labOnReveal = function () { setTrack(currentKey); };

    tracksWrap.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest(".fcard") : null;
      if (!btn) return;
      setTrack(btn.getAttribute("data-track"));
    });
  }

  /* ── machine love: neural net + training cascade ─────── */
  var nnet = $(".nnet");
  if (nnet) {
    var svgNS = "http://www.w3.org/2000/svg";
    var xs = [45, 165, 285];
    var ysets = [[40, 110, 180], [35, 85, 135, 185], [70, 150]];
    var lcls = ["li", "lh", "lo"];
    var flowIdx = 0;

    for (var li = 0; li < 2; li++) {
      for (var a = 0; a < ysets[li].length; a++) {
        for (var b = 0; b < ysets[li + 1].length; b++) {
          var ln = document.createElementNS(svgNS, "line");
          ln.setAttribute("x1", xs[li]);
          ln.setAttribute("y1", ysets[li][a]);
          ln.setAttribute("x2", xs[li + 1]);
          ln.setAttribute("y2", ysets[li + 1][b]);
          ln.setAttribute("class", "syn");
          ln.style.animationDelay = (-(flowIdx * 0.23)) + "s";
          nnet.appendChild(ln);
          flowIdx++;
        }
      }
    }

    for (var l = 0; l < 3; l++) {
      for (var n = 0; n < ysets[l].length; n++) {
        var c = document.createElementNS(svgNS, "circle");
        c.setAttribute("cx", xs[l]);
        c.setAttribute("cy", ysets[l][n]);
        c.setAttribute("r", l === 2 ? 11 : 9);
        c.setAttribute("class", "node " + lcls[l]);
        c.style.animationDelay = (-(0.3 + l * 0.4 + n * 0.35)) + "s";
        nnet.appendChild(c);
      }
    }

    [["INPUT", 45], ["HIDDEN", 165], ["OUTPUT", 285]].forEach(function (lb) {
      var tx = document.createElementNS(svgNS, "text");
      tx.setAttribute("x", lb[1]);
      tx.setAttribute("y", 14);
      tx.setAttribute("text-anchor", "middle");
      tx.setAttribute("class", "nnet__label");
      tx.textContent = lb[0];
      nnet.appendChild(tx);
    });

    var lossTxt = document.createElementNS(svgNS, "text");
    lossTxt.setAttribute("x", 285);
    lossTxt.setAttribute("y", 222);
    lossTxt.setAttribute("text-anchor", "middle");
    lossTxt.setAttribute("class", "nnet__label");
    lossTxt.setAttribute("style", "fill:var(--accent)");
    lossTxt.textContent = "loss → 0.04";
    nnet.appendChild(lossTxt);
  }

  var mlterm = $(".mlterm");
  if (mlterm) {
    var mlines = $$(".mlterm__line", mlterm);
    var mstarted = false;
    var runMlTerm = function () {
      if (mstarted) return;
      mstarted = true;
      mlines.forEach(function (lne) {
        var delay = parseInt(lne.getAttribute("data-lt") || "0", 10);
        var show = function () {
          lne.style.transition = "opacity 300ms ease-out, transform 300ms ease-out";
          lne.style.opacity = "1";
          lne.style.transform = "none";
        };
        if (reduced) { show(); return; }
        lne.style.transition = "none";
        lne.style.opacity = "0";
        lne.style.transform = "translateY(8px)";
        window.setTimeout(show, delay);
      });
    };
    if ("IntersectionObserver" in window) {
      var mio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            runMlTerm();
            mio.unobserve(en.target);
          }
        });
      }, { threshold: 0.25 });
      mio.observe(mlterm);
    } else {
      runMlTerm();
    }
  }

  /* ── mobile menu ─────────────────────────────────────── */
  var burger = $(".burger");
  var menu = $("#mobileMenu");
  var setMenu = function (open) {
    document.body.setAttribute("data-menu", open ? "open" : "closed");
    if (burger) burger.setAttribute("aria-expanded", open ? "true" : "false");
    if (menu) menu.setAttribute("aria-hidden", open ? "false" : "true");
  };
  if (burger && menu) {
    burger.addEventListener("click", function () {
      setMenu(document.body.getAttribute("data-menu") !== "open");
    });
    $$("a", menu).forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
  }
})();
