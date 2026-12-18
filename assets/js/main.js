/* ==========================================================================
   Proficiency (HK) Limited — site interactions
   Vanilla JS, no dependencies. Every feature degrades gracefully.
   ========================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var I18N = window.PFI18N || null;
  var tr = function (key, vars) { return I18N ? I18N.t(key, vars) : key; };

  /* ---------- First-view intro loader (one page load per tab/session) ----------
     The inline head script adds html.is-loading and records "pf-loader-seen"
     before first paint, so page changes never show the loader. Here we count to
     100 while window load + the font settle, lift the ink curtain and, on the
     home page, fly the wordmark into the hero, stamp it into the carved
     lockup, hold it for a few seconds and fade it away. Without JS or with
     reduced motion the loader never appears. The home page's debug "Replay
     intro" button rebuilds this markup and reruns the same sequence on
     demand. */
  (function initPageLoader() {
    var root = document.documentElement;
    var existing = $("#page-loader");
    var replayBtn = $("[data-replay-intro]");
    var loaderMarkup = existing ? existing.outerHTML : "";
    var introActive = false;
    var replayScrollBehavior = null;
    var holdTimer = 0;
    var carveFade = null;
    var CARVE_HOLD = 2000;
    var CARVE_FADE = 900;
    var watchedHero = null;

    function unwatchHero() {
      if (!watchedHero) return;
      window.removeEventListener("scroll", checkHeroLeft);
      window.removeEventListener("resize", checkHeroLeft);
      watchedHero = null;
    }

    function checkHeroLeft() {
      if (!watchedHero || root.classList.contains("is-loading") || !root.classList.contains("is-stamped")) return;
      var r = watchedHero.getBoundingClientRect();
      if (r.height <= 0) return;
      var visible = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
      if (visible / r.height < 0.5) resetCarveHold();
    }

    function watchHero(hero) {
      unwatchHero();
      if (!hero) return;
      watchedHero = hero;
      window.addEventListener("scroll", checkHeroLeft, { passive: true });
      window.addEventListener("resize", checkHeroLeft);
      checkHeroLeft();
    }

    function resetCarveHold() {
      unwatchHero();
      if (holdTimer) {
        window.clearTimeout(holdTimer);
        holdTimer = 0;
      }
      if (carveFade) {
        var fade = carveFade;
        carveFade = null;
        try { fade.cancel(); } catch (err) {}
      }
      root.classList.remove("is-stamped");
    }

    function scheduleCarveHide(carve) {
      if (holdTimer) {
        window.clearTimeout(holdTimer);
        holdTimer = 0;
      }
      if (!carve || typeof carve.animate !== "function") {
        root.classList.remove("is-stamped");
        return;
      }
      watchHero($(".hero"));
      holdTimer = window.setTimeout(function () {
        holdTimer = 0;
        if (!root.classList.contains("is-stamped") || root.classList.contains("is-loading")) return;
        var fade = carve.animate(
          [{ opacity: 1 }, { opacity: 0 }],
          { duration: CARVE_FADE, easing: "cubic-bezier(0.22, 0.68, 0.16, 1)", fill: "forwards" }
        );
        carveFade = fade;
        var done = function () {
          if (carveFade !== fade) return;
          carveFade = null;
          unwatchHero();
          root.classList.remove("is-stamped");
          try { fade.cancel(); } catch (err) {}
        };
        if (fade.finished && fade.finished.then) fade.finished.then(done, function () {});
        else fade.onfinish = done;
      }, CARVE_HOLD);
    }

    function setReplayEnabled(on) {
      if (!replayBtn) return;
      replayBtn.disabled = !on;
      if (on) replayBtn.removeAttribute("aria-busy");
      else replayBtn.setAttribute("aria-busy", "true");
    }

    function startLoader(loader, isReplay) {
      introActive = true;
      setReplayEnabled(false);

      function clearLoadingState() {
        window.__pfLoaderDone = true;
        root.classList.remove("is-loading", "is-stamped");
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches && !isReplay) {
        loader.hidden = true;
        if (loader.parentNode) loader.parentNode.removeChild(loader);
        clearLoadingState();
        introActive = false;
        setReplayEnabled(true);
        return;
      }

      var isHome = !!document.body && document.body.getAttribute("data-page") === "home";
      var bg = $(".page-loader__bg", loader);
      var inner = $(".page-loader__inner", loader);
      var topBar = $(".page-loader__top", loader);
      var foot = $(".page-loader__foot", loader);
      var word = $("[data-loader-word]", loader);
      var countEl = $("[data-loader-count]", loader);
      var bar = $("[data-loader-bar]", loader);
      var carve = isHome ? $("[data-hero-carve]") : null;
      var canAnimate = typeof loader.animate === "function";

      var MIN_SHOW = 1800;
      var COMPLETE_MS = 260;
      var PRE_MS = MIN_SHOW - COMPLETE_MS;
      var MAX_WAIT = 4200;
      var start = now();
      var ready = false;
      var completeStart = 0;
      var completeFrom = 0;
      var shown = -1;
      var exiting = false;
      var finished = false;
      var raf = 0;
      var timers = [];

      function now() {
        return window.performance && performance.now ? performance.now() : Date.now();
      }

      function paint(p) {
        p = Math.max(0, Math.min(100, p));
        var rounded = Math.round(p);
        if (rounded !== shown) {
          shown = rounded;
          if (countEl) countEl.textContent = ("00" + rounded).slice(-3);
        }
        if (bar) bar.style.transform = "scaleX(" + (p / 100).toFixed(4) + ")";
      }

      function after(ms, fn) {
        timers.push(window.setTimeout(fn, ms));
      }

      function restoreHash() {
        var hash = window.location.hash;
        if (!hash || hash.length < 2) return;
        if (hash === "#cranes-on-sale") {
          try { window.dispatchEvent(new Event("hashchange")); } catch (err) {}
          return;
        }
        var id = hash.slice(1);
        try { id = decodeURIComponent(id); } catch (err) {}
        var target = document.getElementById(id);
        if (!target) return;
        try {
          target.scrollIntoView({ behavior: "instant", block: "start" });
        } catch (err) {
          target.scrollIntoView(true);
        }
      }

      function cleanup() {
        if (finished) return;
        finished = true;
        timers.forEach(function (id) { window.clearTimeout(id); });
        window.__pfLoaderDone = true;
        // Unlock the page and remove the loader, but keep the stamped carve on
        // screen for its hold time; scheduleCarveHide fades it out afterwards.
        var keepCarve = !!(isHome && carve && root.classList.contains("is-stamped"));
        root.classList.remove("is-loading");
        if (!keepCarve) root.classList.remove("is-stamped");
        loader.hidden = true;
        if (loader.parentNode) loader.parentNode.removeChild(loader);
        if (isReplay) {
          if (replayScrollBehavior !== null) {
            root.style.scrollBehavior = replayScrollBehavior;
            replayScrollBehavior = null;
          }
        } else {
          restoreHash();
        }
        introActive = false;
        setReplayEnabled(true);
        if (keepCarve) scheduleCarveHide(carve);
      }

      function simpleExit() {
        if (finished) return;
        if (!canAnimate || !bg || !inner) { cleanup(); return; }
        bg.animate(
          [{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }],
          { duration: 620, delay: 10, easing: "cubic-bezier(0.76, 0, 0.24, 1)", fill: "both" }
        );
        inner.animate(
          [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(-26px)" }],
          { duration: 320, delay: 10, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "both" }
        );
        after(660, cleanup);
      }

      function homeExit() {
        if (!canAnimate || !bg || !word || !carve) { simpleExit(); return; }
        var lines = $$(".wordmark__line", word);
        var dstLines = $$(".wordmark__line", carve);
        if (lines.length !== 2 || dstLines.length !== 2) { simpleExit(); return; }
        var srcLines = lines.map(function (el) { return el.getBoundingClientRect(); });
        var dstRects = dstLines.map(function (el) { return el.getBoundingClientRect(); });
        if (!srcLines[0].width || !srcLines[0].height || !srcLines[1].width || !srcLines[1].height ||
            !dstRects[0].width || !dstRects[0].height || !dstRects[1].width) {
          simpleExit();
          return;
        }

        // Both lines shrink by the exact line-height ratio (destination line /
        // loader line, i.e. the font-size ratio). Line 1 tracks the carve's
        // left edge and line 2 tracks its right edge, using the real carve line
        // boxes as targets — so on the final keyframe each flying line box sits
        // exactly where the carved line will be. The swap is position-identical.
        var scale = dstRects[0].height / srcLines[0].height;
        var moves = [
          { tx: dstRects[0].left - srcLines[0].left, ty: dstRects[0].top - srcLines[0].top, origin: "left top" },
          { tx: dstRects[1].right - srcLines[1].right, ty: dstRects[1].top - srcLines[1].top, origin: "right top" }
        ];

        // Chrome leaves first; the ink sheet lifts from the bottom, revealing
        // the hero while the wordmark winds up and slams into place.
        [topBar, foot].forEach(function (el) {
          if (!el) return;
          el.animate(
            [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(-12px)" }],
            { duration: 240, delay: 10, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "both" }
          );
        });
        bg.animate(
          [{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }],
          { duration: 660, delay: 10, easing: "cubic-bezier(0.76, 0, 0.24, 1)", fill: "both" }
        );

        var FLIGHT_DELAY = 30;
        var FLIGHT_MS = 400;
        var flights = lines.map(function (el, i) {
          var m = moves[i];
          el.style.transformOrigin = m.origin;
          var wind = "translate(" + (m.tx * 0.12).toFixed(2) + "px, " + (m.ty * 0.12 - 16).toFixed(2) + "px) scale(" + (scale * 1.03).toFixed(4) + ")";
          var landed = "translate(" + m.tx.toFixed(3) + "px, " + m.ty.toFixed(3) + "px) scale(" + scale.toFixed(5) + ")";
          return el.animate([
            { transform: "translate(0px, 0px) scale(1)", easing: "cubic-bezier(0.33, 1, 0.68, 1)" },
            { offset: 0.32, transform: wind, easing: "cubic-bezier(0.7, 0, 0.84, 0)" },
            { offset: 1, transform: landed }
          ], { duration: FLIGHT_MS, delay: FLIGHT_DELAY, fill: "both" });
        });

        var landedAlready = false;
        function land() {
          if (landedAlready || finished) return;
          landedAlready = true;
          root.classList.add("is-stamped");
          word.style.visibility = "hidden";
          try { flights.forEach(function (a) { a.cancel(); }); } catch (err) {}

          // A brief, small screen shake sells the impact: the hero (wall,
          // captions and carve together) jolts a few pixels and settles back to
          // 0,0, so the carved words keep the exact position where the flying
          // clone landed. No bounce/scale on the letters themselves.
          var hero = $(".hero");
          if (hero && typeof hero.animate === "function") {
            hero.animate([
              { transform: "translate(0px, 0px)", offset: 0 },
              { transform: "translate(-4px, 2px)", offset: 0.14 },
              { transform: "translate(3px, -2px)", offset: 0.3 },
              { transform: "translate(-2px, 1px)", offset: 0.46 },
              { transform: "translate(2px, -1px)", offset: 0.62 },
              { transform: "translate(-1px, 0px)", offset: 0.78 },
              { transform: "translate(0px, 0px)", offset: 1 }
            ], { duration: 300, easing: "ease-out" });
          }
        }

        // Swap on the exact frame the flight finishes (the fallback timer covers
        // browsers without Animation.finished or a cancelled promise).
        if (typeof Promise === "function" && flights[0].finished && flights[0].finished.then) {
          Promise.all(flights.map(function (a) { return a.finished; })).then(land, function () {});
        }
        after(FLIGHT_DELAY + FLIGHT_MS + 90, land);
        after(910, cleanup);
      }

      function exit() {
        if (finished || exiting) return;
        exiting = true;
        window.cancelAnimationFrame(raf);
        paint(100);
        if (isHome && carve) homeExit();
        else simpleExit();
      }

      function frame(ts) {
        if (finished || exiting) return;
        var elapsed = ts - start;
        if (!completeStart) {
          if (ready && elapsed >= PRE_MS) {
            completeStart = ts;
            completeFrom = Math.max(shown, 92);
          } else if (elapsed < PRE_MS) {
            var t = Math.max(elapsed, 0) / PRE_MS;
            paint(92 * (1 - Math.pow(1 - t, 2.2)));
          } else {
            // Slow network: ease from 93 towards 97 while load/fonts settle.
            var wait = elapsed - PRE_MS;
            paint(93 + 4 * (1 - Math.exp(-wait / 900)));
          }
        } else {
          var ct = Math.min((ts - completeStart) / COMPLETE_MS, 1);
          paint(completeFrom + (100 - completeFrom) * (1 - Math.pow(1 - ct, 3)));
          if (ct >= 1) { exit(); return; }
        }
        raf = window.requestAnimationFrame(frame);
      }

      paint(0);
      raf = window.requestAnimationFrame(frame);

      function markReady() { ready = true; }
      if (typeof Promise === "function") {
        var pageReady = new Promise(function (resolve) {
          if (document.readyState === "complete") { resolve(); return; }
          window.addEventListener("load", function () { resolve(); }, { once: true });
          window.setTimeout(resolve, MAX_WAIT);
        });
        var fontsReady = (document.fonts && document.fonts.ready)
          ? Promise.race([
              document.fonts.ready.then(function () {}, function () {}),
              new Promise(function (resolve) { window.setTimeout(resolve, MAX_WAIT); })
            ])
          : Promise.resolve();
        Promise.all([pageReady, fontsReady]).then(markReady, markReady);
      } else {
        window.setTimeout(markReady, 600);
      }
    }

    window.addEventListener("pagehide", resetCarveHold);
    window.addEventListener("pageshow", function (e) {
      if (e.persisted) resetCarveHold();
    });

    if (root.classList.contains("is-loading")) {
      if (!existing) {
        root.classList.remove("is-loading", "is-stamped");
        window.__pfLoaderDone = true;
      } else {
        startLoader(existing, false);
      }
    } else if (existing && existing.parentNode) {
      // Later page views skip the intro; keep the markup only for the replay
      // button and drop the hidden node from the DOM.
      existing.parentNode.removeChild(existing);
    }

    if (replayBtn) {
      if (!introActive) setReplayEnabled(true);
      replayBtn.addEventListener("click", function () {
        if (introActive || !loaderMarkup) return;
        var holder = document.createElement("div");
        holder.innerHTML = loaderMarkup;
        var fresh = holder.firstElementChild;
        if (!fresh) return;
        var stale = $("#page-loader");
        if (stale && stale.parentNode) stale.parentNode.removeChild(stale);

        // Jump straight back to the hero before the curtain covers the page:
        // smooth scrolling stays off until the replay cleans up.
        replayScrollBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = "auto";
        try {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        } catch (err) {
          root.getBoundingClientRect();
          window.scrollTo(0, 0);
        }

        document.body.appendChild(fresh);
        resetCarveHold();
        root.classList.add("is-loading");
        startLoader(fresh, true);
      });
    }
  })();

  /* ---------- Header scrolled state ---------- */
  var header = $(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Mobile navigation ---------- */
  var navToggle = $(".nav-toggle");
  var mobileNav = $("#mobile-nav");
  if (navToggle && mobileNav) {
    var syncNavLabel = function () {
      var open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-label", tr(open ? "Close menu" : "Open menu"));
    };
    var setNav = function (open) {
      navToggle.setAttribute("aria-expanded", String(open));
      syncNavLabel();
      mobileNav.classList.toggle("is-open", open);
      document.body.classList.toggle("no-scroll", open);
      if (open) {
        if (header) header.classList.remove("is-away");
        var first = $("a", mobileNav);
        if (first) first.focus();
      }
    };
    if (I18N) I18N.onChange(syncNavLabel);
    navToggle.addEventListener("click", function () {
      setNav(navToggle.getAttribute("aria-expanded") !== "true");
    });
    $$("a", mobileNav).forEach(function (a) {
      a.addEventListener("click", function () { setNav(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (navToggle.getAttribute("aria-expanded") !== "true") return;
      if (e.key === "Escape") {
        setNav(false);
        navToggle.focus();
      } else if (e.key === "Tab") {
        var focusables = $$(".site-header a, .site-header button, #mobile-nav a, #mobile-nav button").filter(function (el) {
          return el.getClientRects().length > 0;
        });
        if (!focusables.length) return;
        var firstEl = focusables[0];
        var lastEl = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 980 && navToggle.getAttribute("aria-expanded") === "true") setNav(false);
    });
  }

  /* ---------- Services dropdown (interactive navbar) ---------- */
  var navItem = $("[data-nav-item]");
  if (navItem) {
    var navToggleBtn = $(".nav-item__toggle", navItem);
    var navMenu = $(".nav-menu", navItem);
    var navCloseTimer = null;
    var canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    var openNavMenu = function () {
      window.clearTimeout(navCloseTimer);
      navItem.classList.add("is-open");
      navToggleBtn.setAttribute("aria-expanded", "true");
    };
    var closeNavMenu = function (returnFocus) {
      window.clearTimeout(navCloseTimer);
      navItem.classList.remove("is-open");
      navToggleBtn.setAttribute("aria-expanded", "false");
      if (returnFocus) navToggleBtn.focus();
    };
    navItem.addEventListener("mouseenter", function () {
      if (canHover.matches) openNavMenu();
    });
    navItem.addEventListener("mouseleave", function () {
      if (canHover.matches) {
        navCloseTimer = window.setTimeout(function () { closeNavMenu(false); }, 160);
      }
    });
    navToggleBtn.addEventListener("click", function () {
      if (navItem.classList.contains("is-open")) closeNavMenu(false);
      else openNavMenu();
    });
    $$("a", navMenu).forEach(function (a) {
      a.addEventListener("click", function () { closeNavMenu(false); });
    });
    document.addEventListener("click", function (e) {
      if (!navItem.contains(e.target)) closeNavMenu(false);
    });
    navItem.addEventListener("keydown", function (e) {
      var links = $$("a", navMenu);
      var active = document.activeElement;
      var activeIdx = links.indexOf(active);
      if (e.key === "Escape") {
        if (navItem.classList.contains("is-open")) closeNavMenu(true);
      } else if (e.key === "ArrowDown") {
        if (active === navToggleBtn) {
          e.preventDefault();
          openNavMenu();
          if (links[0]) links[0].focus();
        } else if (activeIdx !== -1 && links[activeIdx + 1]) {
          e.preventDefault();
          links[activeIdx + 1].focus();
        }
      } else if (e.key === "ArrowUp") {
        if (activeIdx > 0) {
          e.preventDefault();
          links[activeIdx - 1].focus();
        } else if (activeIdx === 0) {
          e.preventDefault();
          navToggleBtn.focus();
        }
      }
    });
    navItem.addEventListener("focusout", function () {
      window.setTimeout(function () {
        if (!navItem.contains(document.activeElement)) closeNavMenu(false);
      }, 0);
    });
  }

  /* ---------- Top navigation bar: slides up slowly after 30px of downward scroll ----------
     - stays pinned until the page has scrolled 600px
     - scrolling down by 30px beyond that tucks it up out of view
     - scrolling back up by 30px, or returning to within 600px of the top, brings it back */
  var siteHeader = $(".site-header");
  if (siteHeader) {
    var hdLastY = Math.max(window.scrollY, 0);
    var hdDown = 0;
    var hdUp = 0;
    var hdTicking = false;
    var hdThreshold = 30;
    var hdHideAfter = 600;
    var updateHeader = function () {
      var y = Math.max(window.scrollY, 0);
      var dy = y - hdLastY;
      if (y <= hdHideAfter) {
        siteHeader.classList.remove("is-away");
        hdDown = 0;
        hdUp = 0;
      } else {
        if (dy > 0) { hdDown += dy; hdUp = 0; }
        else if (dy < 0) { hdUp += -dy; hdDown = 0; }
        if (hdDown >= hdThreshold && !siteHeader.classList.contains("is-away")) {
          if (siteHeader.contains(document.activeElement)) document.activeElement.blur();
          if (typeof closeNavMenu === "function") closeNavMenu(false);
          siteHeader.classList.add("is-away");
          hdDown = 0;
        } else if (hdUp >= hdThreshold && siteHeader.classList.contains("is-away")) {
          siteHeader.classList.remove("is-away");
          hdUp = 0;
        }
      }
      hdLastY = y;
      hdTicking = false;
    };
    window.addEventListener("scroll", function () {
      if (!hdTicking) {
        hdTicking = true;
        window.requestAnimationFrame(updateHeader);
      }
    }, { passive: true });
    updateHeader();
  }

  /* ---------- Footer year ---------- */
  $$("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  /* ---------- Client logo carousel (home) ----------
     Duplicates the logo set for a seamless loop and starts the marquee.
     Hover (fine pointers) and off-screen state pause it; reduced motion or
     no JS leaves the static grid of all eight logos. */
  $$("[data-logo-carousel]").forEach(function (carousel) {
    if (reduceMotion) return;
    var track = $(".logo-carousel__track", carousel);
    var set = $(".logo-carousel__set", track);
    if (!track || !set) return;
    var clone = set.cloneNode(true);
    clone.classList.add("logo-carousel__set--clone");
    clone.setAttribute("aria-hidden", "true");
    $$("img", clone).forEach(function (img) { img.alt = ""; });
    track.appendChild(clone);
    carousel.classList.add("is-active");

    if ("IntersectionObserver" in window) {
      var carouselObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          carousel.classList.toggle("is-offscreen", !entry.isIntersecting);
        });
      }, { rootMargin: "80px 0px" });
      carouselObs.observe(carousel);
    }
  });

  /* ---------- Our Services rail (home) ----------
     Desktop: the hovered/focused panel expands to show its summary; the
     first panel starts open. Below 981 px (and without JS / reduced motion)
     every panel shows its copy via CSS. */
  var svcRail = $("[data-svc-rail]");
  if (svcRail) {
    var svcPanels = $$(".svc-panel", svcRail);
    var canHoverPanel = window.matchMedia("(hover: hover) and (pointer: fine)");
    var openSvcPanel = function (idx) {
      svcPanels.forEach(function (panel, i) {
        panel.classList.toggle("is-open", i === idx);
      });
    };
    svcPanels.forEach(function (panel, i) {
      panel.addEventListener("pointermove", function (e) {
        if (e.pointerType === "mouse" && canHoverPanel.matches && !panel.classList.contains("is-open")) {
          openSvcPanel(i);
        }
      });
      panel.addEventListener("focus", function () { openSvcPanel(i); });
    });
    openSvcPanel(0);
  }

  /* ---------- FAQ accordion ---------- */
  $$(".faq-item__btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      // close sibling items for a tidy, single-open accordion
      var item = btn.closest(".faq-item");
      var scope = item ? item.parentElement : document;
      $$(".faq-item__btn", scope).forEach(function (other) {
        if (other !== btn && other.getAttribute("aria-expanded") === "true") {
          other.setAttribute("aria-expanded", "false");
          var p = document.getElementById(other.getAttribute("aria-controls"));
          if (p) p.hidden = true;
        }
      });
      btn.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  /* ---------- Services tab sidebar: scroll-spy + in-page tab scrolling ----------
     The highlighted tab always follows the section currently under the reading line
     (35% down the viewport), whether the visitor scrolls manually or clicks a tab.
     Clicking a tab scrolls in-page via JS (preventDefault) so it also works inside
     raw-HTML preview wrappers that would otherwise reload the page. */
  var subnav = $("[data-subnav]");
  if (subnav) {
    // Match by class and read the fragment after the last "#", so the tabs keep
    // working even in preview wrappers that rewrite href attributes.
    var spyLinks = $$("a.svc-tab", subnav);
    var spyItems = spyLinks.map(function (a) {
      var href = a.getAttribute("href") || "";
      var hashIdx = href.lastIndexOf("#");
      var id = hashIdx >= 0 ? href.slice(hashIdx + 1) : "";
      return { link: a, id: id, el: document.getElementById(id) };
    }).filter(function (it) { return it.el; });
    var spySections = spyItems.map(function (it) { return it.el; });
    var spyCurrent = -1;
    var setSpy = function (idx) {
      if (idx === spyCurrent) return;
      spyCurrent = idx;
      spyItems.forEach(function (it, i) {
        it.link.classList.toggle("is-active", i === idx);
        if (i === idx) it.link.setAttribute("aria-current", "true");
        else it.link.removeAttribute("aria-current");
      });
    };
    var computeSpy = function () {
      if (!spySections.length) return;
      var ref = Math.max(140, Math.min(window.innerHeight * 0.35, 320));
      var idx = 0;
      for (var i = 0; i < spySections.length; i++) {
        if (spySections[i].getBoundingClientRect().top <= ref) idx = i;
      }
      // At the bottom of the page the last section is the one being read.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        idx = spySections.length - 1;
      }
      setSpy(idx);
    };
    var spyTicking = false;
    var onSpyScroll = function () {
      if (!spyTicking) {
        spyTicking = true;
        window.requestAnimationFrame(function () { spyTicking = false; computeSpy(); });
      }
    };
    window.addEventListener("scroll", onSpyScroll, { passive: true });
    window.addEventListener("resize", onSpyScroll);
    window.addEventListener("hashchange", function () { window.setTimeout(computeSpy, 80); });
    window.addEventListener("load", computeSpy);
    window.setTimeout(computeSpy, 250);
    window.setTimeout(computeSpy, 900);

    spyLinks.forEach(function (link, i) {
      link.addEventListener("click", function (e) {
        var item = spyItems[i];
        if (!item) return;
        e.preventDefault();
        setSpy(i);
        item.el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        try {
          if (window.history && history.replaceState) history.replaceState(null, "", "#" + item.id);
        } catch (err) { /* sandboxed previews may block history updates; scrolling still works */ }
      });
    });
    computeSpy();
  }

  /* ---------- Projects: filter + lightbox ---------- */
  var gallery = $("[data-gallery]");
  if (gallery) {
    var gItems = $$(".g-item", gallery);
    var filterBtns = $$(".filter-btn");
    var status = $("[data-gallery-status]");
    var galleryFilter = "all";
    var applyFilter = function (filter) {
      galleryFilter = filter;
      var shown = 0;
      gItems.forEach(function (item) {
        var tags = (item.getAttribute("data-tags") || "").split(/\s+/);
        var show = filter === "all" || tags.indexOf(filter) !== -1;
        item.hidden = !show;
        if (show) shown += 1;
      });
      filterBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === filter));
      });
      if (status) {
        var label = filter === "all" ? tr("All projects") : tr(filter.charAt(0).toUpperCase() + filter.slice(1));
        status.textContent = tr("Showing {shown} of {total} projects — {label}", {
          shown: shown,
          total: gItems.length,
          label: label
        });
      }
    };
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () { applyFilter(btn.getAttribute("data-filter")); });
    });
    applyFilter("all");
    if (I18N) I18N.onChange(function () { applyFilter(galleryFilter); });

    /* Lightbox */
    var dialog = $("#lightbox");
    if (dialog && typeof dialog.showModal === "function") {
      var lbImg = $("[data-lb-img]", dialog);
      var lbTitle = $("[data-lb-title]", dialog);
      var lbCap = $("[data-lb-caption]", dialog);
      var lbCount = $("[data-lb-count]", dialog);
      var lbPrev = $("[data-lb-prev]", dialog);
      var lbNext = $("[data-lb-next]", dialog);
      var visible = [];
      var current = 0;

      var renderLb = function () {
        var item = visible[current];
        if (!item) return;
        var btn = $(".g-item__btn", item);
        var img = $("img", btn);
        lbImg.src = btn.getAttribute("data-full") || img.currentSrc || img.src;
        if (img.getAttribute("width")) lbImg.setAttribute("width", img.getAttribute("width"));
        if (img.getAttribute("height")) lbImg.setAttribute("height", img.getAttribute("height"));
        lbImg.alt = img.alt || "";
        lbTitle.textContent = btn.getAttribute("data-title") || img.alt || "";
        lbCap.textContent = btn.getAttribute("data-caption") || "";
        lbCount.textContent = (current + 1) + " / " + visible.length;
        lbPrev.disabled = current === 0;
        lbNext.disabled = current === visible.length - 1;
      };
      var openLb = function (item) {
        visible = gItems.filter(function (el) { return !el.hidden; });
        current = visible.indexOf(item);
        if (current < 0) return;
        renderLb();
        dialog.showModal();
        document.body.classList.add("no-scroll");
      };
      gItems.forEach(function (item) {
        var btn = $(".g-item__btn", item);
        if (btn) btn.addEventListener("click", function () { openLb(item); });
      });
      lbPrev.addEventListener("click", function () { if (current > 0) { current -= 1; renderLb(); } });
      lbNext.addEventListener("click", function () { if (current < visible.length - 1) { current += 1; renderLb(); } });
      $("[data-lb-close]", dialog).addEventListener("click", function () { dialog.close(); });
      dialog.addEventListener("click", function (e) {
        if (e.target === dialog) dialog.close();
      });
      dialog.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft" && current > 0) { current -= 1; renderLb(); }
        if (e.key === "ArrowRight" && current < visible.length - 1) { current += 1; renderLb(); }
      });
      dialog.addEventListener("close", function () {
        document.body.classList.remove("no-scroll");
      });
      if (I18N) I18N.onChange(function () { if (dialog.open) renderLb(); });
    }
  }

  /* ---------- Contact form ---------- */
  var form = $("#quote-form");
  if (form) {
    var statusBox = $("#form-status");
    var statusTitle = $("#form-status-title");
    var statusText = $("#form-status-text");
    var openMail = $("#open-mail-link");
    var waLink = $("#wa-link");
    var submitBtn = $("button[type='submit']", form);
    var TO = "rk123@pfitnet.com";
    var CC = "harry@pfitnet.com";
    var WHATSAPP = "85263366287";

    /* Prefill from query string: ?service=crane-sales&crane=Liebherr...&message=... */
    try {
      var params = new URLSearchParams(window.location.search);
      var svc = params.get("service");
      var crane = params.get("crane");
      if (svc) {
        var sel = form.elements.service;
        if (sel && $$("option", sel).some(function (o) { return o.value === svc; })) sel.value = svc;
      }
      var msg = form.elements.message;
      if (crane && msg) {
        if (!msg.value.trim()) msg.value = tr("Enquiry about: {crane}", { crane: crane }) + "\n\n";
        form.elements.topic.value = tr("Crane enquiry — {crane}", { crane: crane });
        if (svc === null) form.elements.service.value = "crane-sales";
      }
      if (params.get("message") && msg && !crane) msg.value = params.get("message");
      if (params.get("subject")) form.elements.topic.value = params.get("subject");
    } catch (err) { /* older browsers: ignore */ }

    var fields = {
      name: { el: form.elements.name, test: function (v) { return v.trim().length >= 2; }, msg: "Please enter your name." },
      email: { el: form.elements.email, test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }, msg: "Please enter a valid email address." },
      service: { el: form.elements.service, test: function (v) { return v !== ""; }, msg: "Please choose the service you need." },
      message: { el: form.elements.message, test: function (v) { return v.trim().length >= 10; }, msg: "Please tell us a little more (at least 10 characters)." },
      consent: { el: form.elements.consent, test: function (v, el) { return el.checked; }, msg: "Please confirm we may contact you about this enquiry." }
    };

    var showError = function (key, invalid) {
      var f = fields[key];
      var errEl = document.getElementById("err-" + key);
      if (errEl) {
        errEl.hidden = !invalid;
      }
      if (f.el) {
        if (invalid) f.el.setAttribute("aria-invalid", "true");
        else f.el.removeAttribute("aria-invalid");
      }
    };
    var validateField = function (key) {
      var f = fields[key];
      if (!f || !f.el) return true;
      var ok = f.test(f.el.value, f.el);
      showError(key, !ok);
      return ok;
    };
    Object.keys(fields).forEach(function (key) {
      var f = fields[key];
      if (!f.el) return;
      var evt = f.el.type === "checkbox" || f.el.tagName === "SELECT" ? "change" : "blur";
      f.el.addEventListener(evt, function () { validateField(key); });
      f.el.addEventListener("input", function () {
        if (f.el.getAttribute("aria-invalid") === "true" && f.test(f.el.value, f.el)) {
          showError(key, false);
        }
      });
    });

    var buildMessage = function () {
      var e = form.elements;
      var lines = [];
      lines.push(tr("Name:") + " " + e.name.value.trim());
      if (e.company.value.trim()) lines.push(tr("Company:") + " " + e.company.value.trim());
      lines.push(tr("Email:") + " " + e.email.value.trim());
      if (e.phone.value.trim()) lines.push(tr("Phone:") + " " + e.phone.value.trim());
      lines.push(tr("Service needed:") + " " + (e.service.options[e.service.selectedIndex] ? e.service.options[e.service.selectedIndex].text : e.service.value));
      if (e.topic && e.topic.value.trim()) lines.push(tr("Subject:") + " " + e.topic.value.trim());
      if (e.location.value.trim()) lines.push(tr("Project location:") + " " + e.location.value.trim());
      if (e.timeline.value) lines.push(tr("Required on site:") + " " + e.timeline.options[e.timeline.selectedIndex].text);
      lines.push("");
      lines.push(tr("Message:"));
      lines.push(e.message.value.trim());
      lines.push("");
      lines.push(tr("— Sent from pfitnet.com contact form"));
      return lines.join("\n");
    };

    var sending = false;
    var lastStatus = null;

    var renderStatus = function () {
      if (!lastStatus) return;
      var s = lastStatus;
      if (statusTitle) statusTitle.textContent = tr(s.titleKey, s.titleVars);
      if (statusText) statusText.textContent = s.textKey ? tr(s.textKey, s.textVars) : "";
      if (openMail) {
        if (s.mailHref) {
          openMail.href = s.mailHref;
          openMail.hidden = false;
        } else {
          openMail.hidden = true;
        }
      }
      if (waLink) {
        if (s.waHref) waLink.href = s.waHref;
        if (s.waKey) waLink.textContent = tr(s.waKey);
      }
    };

    var showStatus = function (spec) {
      lastStatus = spec;
      renderStatus();
      if (statusBox) {
        statusBox.hidden = false;
        statusBox.focus({ preventScroll: true });
        statusBox.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
      }
    };
    if (I18N) I18N.onChange(function () { renderStatus(); });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (sending) return;
      var firstInvalid = null;
      Object.keys(fields).forEach(function (key) {
        var ok = validateField(key);
        if (!ok && !firstInvalid) firstInvalid = fields[key].el;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }
      var data = form.elements;
      var firstName = data.name.value.trim().split(/\s+/)[0];
      var subject = tr("[Quotation request]") + " " + (data.topic && data.topic.value.trim() ? data.topic.value.trim() : data.service.options[data.service.selectedIndex].text) + " — " + data.name.value.trim();
      var body = buildMessage();
      var mailto = "mailto:" + TO + "?cc=" + encodeURIComponent(CC) + "&subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      var wa = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(tr("Hello Proficiency (HK) Ltd.,") + "\n\n" + body);
      var btnHtml = submitBtn ? submitBtn.innerHTML : "";
      if (statusBox) statusBox.hidden = true;

      var setSending = function (on) {
        sending = on;
        if (!submitBtn) return;
        submitBtn.disabled = on;
        if (on) {
          submitBtn.textContent = tr("Sending enquiry…");
        } else {
          submitBtn.innerHTML = btnHtml;
        }
      };

      /* Fallback: compose a pre-filled email (and WhatsApp option) when the
         Netlify Forms endpoint is unavailable — local preview, other hosts,
         or a network failure. */
      var fallbackToEmail = function () {
        setSending(false);
        showStatus({
          titleKey: "Your enquiry is ready to send",
          textKey: "Your email app should now open with your enquiry ready to send to {to} (cc {cc}). If nothing opened, use the buttons below.",
          textVars: { to: TO, cc: CC },
          mailHref: mailto,
          waHref: wa,
          waKey: "Send via WhatsApp"
        });
        if (submitBtn) submitBtn.textContent = tr("Enquiry prepared — send it from your email app");
        window.location.href = mailto;
      };

      /* Primary: submit to Netlify Forms via AJAX when running on Netlify.
         The form carries data-netlify="true" and a hidden form-name field. */
      var canPost = !!(window.fetch && window.FormData && window.URLSearchParams && /^https?:$/.test(window.location.protocol));
      if (!canPost) {
        fallbackToEmail();
        return;
      }
      setSending(true);
      var payload = new URLSearchParams();
      new FormData(form).forEach(function (value, key) { payload.append(key, value); });
      if (payload.get("form-name") === null) payload.set("form-name", "quote");
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: payload.toString()
      }).then(function (res) {
        if (!res.ok) throw new Error("Form endpoint returned " + res.status);
        setSending(false);
        var titleSpec = firstName
          ? { titleKey: "Enquiry sent — thank you, {name}.", titleVars: { name: firstName } }
          : { titleKey: "Enquiry sent — thank you." };
        showStatus({
          titleKey: titleSpec.titleKey,
          titleVars: titleSpec.titleVars,
          textKey: "We have received your enquiry and will respond within 24 hours. For anything urgent, call +852 2660 6547 or message us on WhatsApp.",
          mailHref: null,
          waHref: wa,
          waKey: "Chat on WhatsApp"
        });
        form.reset();
        Object.keys(fields).forEach(function (key) { showError(key, false); });
      }).catch(function () {
        fallbackToEmail();
      });
    });
  }

  /* ---------- Cranes sub-tabs (services page) ---------- */
  var tablist = $('.cranes-block [role="tablist"]');
  if (tablist) {
    var tabs = $$('[role="tab"]', tablist);
    var tabPanels = tabs.map(function (t) { return document.getElementById(t.getAttribute("aria-controls")); });
    var activateTab = function (idx, updateHash) {
      tabs.forEach(function (t, i) {
        var on = i === idx;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        if (tabPanels[i]) tabPanels[i].hidden = !on;
      });
      if (updateHash) {
        try {
          if (window.history && history.replaceState) history.replaceState(null, "", idx === 0 ? "#cranes" : "#cranes-on-sale");
        } catch (err) { /* ignore in sandboxed previews */ }
      }
    };
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { activateTab(i, true); });
      t.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
        else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = tabs.length - 1;
        if (next !== null) {
          e.preventDefault();
          activateTab(next, true);
          tabs[next].focus();
        }
      });
    });
    var openSaleTabFromHash = function () {
      if (window.location.hash === "#cranes-on-sale") {
        activateTab(1, false);
        return true;
      }
      return false;
    };
    // Scroll to the top of the Cranes block (so the sub-tab bar stays visible).
    var scrollToCranesBlock = function (smooth) {
      var block = document.getElementById("cranes");
      if (block) block.scrollIntoView({ behavior: smooth && !reduceMotion ? "smooth" : "auto", block: "start" });
    };
    // In-page links to #cranes-on-sale switch the tab and scroll to the block top.
    document.addEventListener("click", function (e) {
      var el = e.target;
      while (el && el !== document) {
        if (el.tagName === "A") {
          var href = el.getAttribute("href") || "";
          if (/#cranes-on-sale$/.test(href)) {
            e.preventDefault();
            activateTab(1, true);
            scrollToCranesBlock(true);
          }
          break;
        }
        el = el.parentNode;
      }
    });
    window.addEventListener("hashchange", function () {
      if (openSaleTabFromHash()) scrollToCranesBlock(false);
    });
    if (openSaleTabFromHash()) {
      // The browser may still scroll to the (previously hidden) panel fragment
      // after we reveal it; re-align to the top of the Cranes block so the
      // sub-tab bar stays visible.
      window.requestAnimationFrame(function () { scrollToCranesBlock(false); });
      window.setTimeout(function () { if (window.location.hash === "#cranes-on-sale") scrollToCranesBlock(false); }, 120);
      window.addEventListener("load", function () {
        if (window.location.hash === "#cranes-on-sale") scrollToCranesBlock(false);
      });
    }
  }

  /* ---------- Click-to-load Google Maps (contact page) ----------
     Keeping the Maps iframe out of the initial page load avoids ~3.9 MB of
     third-party requests and improves INP / page experience. The visitor can
     also open the location directly in Google Maps from the placeholder. */
  $$("[data-map-load]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var frame = btn.closest(".map-card__frame");
      if (!frame) return;
      var iframe = document.createElement("iframe");
      iframe.src = btn.getAttribute("data-src") || "";
      iframe.title = btn.getAttribute("data-title") || tr("Map");
      iframe.loading = "lazy";
      iframe.setAttribute("referrerpolicy", "no-referrer-when-downgrade");
      iframe.setAttribute("allowfullscreen", "");
      frame.innerHTML = "";
      frame.appendChild(iframe);
    });
  });

  /* ---------- Section load-in on scroll (progressive enhancement) ----------
     Every <section> in <main> (except the hero, which has its own entrance)
     eases its main content blocks in once, the first time they scroll into
     view — 1.2 s, no delay. The trigger line is 3/4 of the way down the
     viewport (rootMargin bottom -25%), so the load-in plays in view rather
     than only once the block has reached the bottom edge. Without JS, an
     IntersectionObserver or with reduced motion requested, nothing is
     hidden and no animation is applied. */
  var mainSections = $$("main section");
  var canAnimateSections = "IntersectionObserver" in window && !reduceMotion;
  if (mainSections.length && canAnimateSections) {
    var animItems = [];
    mainSections.forEach(function (section) {
      if (section.classList.contains("hero") || section.classList.contains("notfound")) return;
      var container = null;
      for (var i = 0; i < section.children.length; i++) {
        if (section.children[i].classList.contains("container")) { container = section.children[i]; break; }
      }
      var host = container || section;
      var items = Array.prototype.filter.call(host.children, function (el) {
        return el.nodeType === 1 && el.tagName !== "SCRIPT" && el.tagName !== "STYLE";
      });
      items.forEach(function (el) {
        // Blocks taller than two viewports (the legal document, the services
        // layout) fade in without the 34px rise: a translate on a very tall
        // block would offset in-page anchor jumps into it.
        var tall = el.getBoundingClientRect().height > window.innerHeight * 2;
        el.setAttribute("data-anim", tall ? "fade" : "");
        animItems.push(el);
      });
    });
    if (animItems.length) {
      document.documentElement.classList.add("js");
      try {
        var aObs = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-inview");
              aObs.unobserve(entry.target);
            }
          });
        }, { rootMargin: "0px 0px -25% 0px", threshold: 0 });
        animItems.forEach(function (el) { aObs.observe(el); });
      } catch (err) {
        // If observation cannot start, show everything immediately.
        document.documentElement.classList.remove("js");
        return;
      }
      /* Fallback: if the observer ever misses an item that is on screen, a
         debounced scroll/resize check reveals it. Unlike a global timer this
         never reveals sections that have not been scrolled to, so every section
         still plays its load-in however long a visitor stays on the page. */
      var revealInView = function () {
        animItems.forEach(function (el) {
          if (el.classList.contains("is-inview")) return;
          var r = el.getBoundingClientRect();
          if (r.top < window.innerHeight * 0.75 && r.bottom > 0) el.classList.add("is-inview");
        });
      };
      var fbTimer = null;
      var onScrollFallback = function () {
        window.clearTimeout(fbTimer);
        fbTimer = window.setTimeout(revealInView, 300);
      };
      window.addEventListener("scroll", onScrollFallback, { passive: true });
      window.addEventListener("resize", onScrollFallback);
      window.setTimeout(revealInView, 500);
    }
  }
})();
