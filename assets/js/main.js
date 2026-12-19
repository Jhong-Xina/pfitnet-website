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
     no JS leaves the static grid of all ten logos. */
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

  /* ---------- Hero project dossier (frosted in-hero sub-tab) ---------- */
  var hero = $(".hero");
  var heroShots = $$(".hero__shot[data-hero-project]");
  var heroDetail = $("#hero-detail");
  if (hero && heroShots.length && heroDetail) {
    var HERO_PROJECTS = [
      {
        name: "Concrete Frame Access Scaffold",
        cat: "Metal scaffolding · Kowloon",
        alt: "Structural crews erecting a steel access scaffold around a reinforced-concrete building",
        summary: "A modular steel access scaffold wrapped a reinforced-concrete frame so façade crews, carpenters and inspectors could work from one safe, stable platform.",
        time: "8–10 weeks",
        service: "Metal scaffolding — supply & erection",
        location: "Kowloon, Hong Kong",
        sector: "Commercial construction",
        details: [
          "SCAFOM-RUX steel scaffold with ladder access, double guardrails and toe boards on every lift.",
          "Lifts sequenced around the concrete cycle so three work fronts kept moving without standing time.",
          "Designed, erected and inspected by our own crews, with method statements issued before mobilisation."
        ],
        link: "services.html#scaffolding",
        cta: "Explore metal scaffolding",
        pos: "46% 50%"
      },
      {
        name: "Tower Façade Maintenance Scaffold",
        cat: "Metal scaffolding · Hong Kong Island",
        alt: "High-rise tower wrapped in green safety-netted scaffolding under a dramatic sky",
        summary: "Two full-height scaffold runs, wrapped in green safety netting, gave maintenance teams clean access to a residential tower façade while the building stayed occupied.",
        time: "12–14 weeks",
        service: "Metal scaffolding — rental & access",
        location: "Hong Kong Island",
        sector: "Residential tower maintenance",
        details: [
          "Twin independent scaffold runs with protected access decks and debris netting up the full façade.",
          "Temporary ties and protective fans kept residents, pedestrians and the podium entrance clear.",
          "Regular inspections and phased dismantling kept the maintenance programme on track."
        ],
        link: "services.html#scaffolding",
        cta: "Explore metal scaffolding",
        pos: "58% 50%"
      },
      {
        name: "Twin Tower Crane Package",
        cat: "Tower cranes · Kowloon",
        alt: "Two red flat-top tower cranes rising above a high-rise concrete frame",
        summary: "Two flat-top tower cranes climbed with a high-rise concrete frame, zoned to share every lift from substructure to roof.",
        time: "18 months",
        service: "Tower crane sales & rental",
        location: "Kowloon, Hong Kong",
        sector: "Residential high-rise",
        details: [
          "Two flat-top cranes chosen for their short counter-jib radius and overlap-free working zones.",
          "Erection, climbing and final dismantling planned around the concrete frame programme.",
          "Lift planning and operator support from mobilisation through to top-out."
        ],
        link: "services.html#cranes",
        cta: "Explore crane sales & rental",
        pos: "42% 50%"
      },
      {
        name: "Luffing-Jib Crane for Tight Sites",
        cat: "Tower cranes · Hong Kong",
        alt: "Orange luffing-jib tower crane rising against a pale blue sky",
        summary: "A luffing-jib tower crane gave a restricted urban site the reach and clearance to lift heavy loads above its neighbours.",
        time: "12–14 months",
        service: "Tower crane rental — luffing-jib",
        location: "Hong Kong",
        sector: "Urban high-rise construction",
        details: [
          "Luffing-jib geometry kept the working radius inside the hoarding and clear of adjacent towers.",
          "Erected by our crane team and climbed with the core as each floor was completed.",
          "Rental package covered inspection, maintenance and responsive spare-parts support."
        ],
        link: "services.html#cranes",
        cta: "Explore crane sales & rental",
        pos: "50% 45%"
      }
    ];
    var hdNum = $("[data-hd-num]", heroDetail);
    var hdCat = $("[data-hd-cat]", heroDetail);
    var hdImg = $("[data-hd-img]", heroDetail);
    var hdTitle = $("[data-hd-title]", heroDetail);
    var hdSummary = $("[data-hd-summary]", heroDetail);
    var hdTime = $("[data-hd-time]", heroDetail);
    var hdService = $("[data-hd-service]", heroDetail);
    var hdLocation = $("[data-hd-location]", heroDetail);
    var hdSector = $("[data-hd-sector]", heroDetail);
    var hdDetails = $("[data-hd-details]", heroDetail);
    var hdLink = $("[data-hd-link]", heroDetail);
    var hdCta = $("[data-hd-cta]", heroDetail);
    var hdNext = $("[data-hd-next]", heroDetail);
    var hdNextLabel = $("[data-hd-next-label]", heroDetail);
    var hdNextName = $("[data-hd-next-name]", heroDetail);
    var hdTabs = $$("[data-hd-tab]", heroDetail);
    var hdSlider = $("[data-hd-slider]", heroDetail);
    var hdThumb = $(".hero__detail-slider-thumb", heroDetail);
    var hdGrid = $("[data-hd-grid]", heroDetail);
    var hdContent = $("[data-hd-content]", heroDetail);
    var heroDetailOpen = false;
    var heroProjectIndex = 0;
    var heroReturnFocus = null;
    var heroCloseTimer = null;
    var heroSettleTimer = null;
    var heroSwitchAnim = null;
    var heroImageToken = 0;
    var heroSliderDrag = null;
    var heroSuppressTabClick = false;

    var pad2 = function (n) { return (n < 10 ? "0" : "") + n; };

    var heroFocusables = function () {
      return $$("button:not([disabled]), a[href], [tabindex]:not([tabindex='-1'])", heroDetail).filter(function (el) {
        return !el.hidden && el.getClientRects().length > 0;
      });
    };

    var renderHeroProject = function (index, upgradeImage) {
      var project = HERO_PROJECTS[index];
      if (!project) return;
      heroProjectIndex = index;
      var num = pad2(index + 1);
      hdNum.textContent = num;
      hdCat.textContent = tr(project.cat);
      if (hdSlider) hdSlider.style.setProperty("--hd-slide", String(index));
      var sourceImg = $("img", heroShots[index]);
      if (sourceImg) {
        /* Show the hero's already-loaded responsive file at once, then swap
           in the full-resolution original when it arrives. */
        var fullSrc = sourceImg.getAttribute("src") || sourceImg.currentSrc || sourceImg.src;
        var quickSrc = sourceImg.currentSrc || fullSrc;
        var fullAbs = new URL(fullSrc, document.baseURI).href;
        var quickAbs = new URL(quickSrc, document.baseURI).href;
        var currentAttr = hdImg.getAttribute("src");
        var currentAbs = currentAttr ? new URL(currentAttr, document.baseURI).href : "";
        if (currentAbs !== fullAbs) {
          heroImageToken += 1;
          var imageToken = heroImageToken;
          if (currentAbs !== quickAbs) hdImg.setAttribute("src", quickSrc);
          if (upgradeImage && quickAbs !== fullAbs) {
            var upgrade = new Image();
            upgrade.onload = function () {
              if (imageToken === heroImageToken && heroProjectIndex === index) hdImg.src = fullAbs;
            };
            upgrade.src = fullAbs;
          }
        }
        hdImg.removeAttribute("srcset");
        hdImg.removeAttribute("sizes");
        if (sourceImg.getAttribute("width")) hdImg.setAttribute("width", sourceImg.getAttribute("width"));
        if (sourceImg.getAttribute("height")) hdImg.setAttribute("height", sourceImg.getAttribute("height"));
      }
      hdImg.style.setProperty("--hd-pos", project.pos);
      hdImg.alt = tr(project.alt);
      hdTitle.textContent = tr(project.name);
      hdSummary.textContent = tr(project.summary);
      hdTime.textContent = tr(project.time);
      hdService.textContent = tr(project.service);
      hdLocation.textContent = tr(project.location);
      hdSector.textContent = tr(project.sector);
      hdDetails.innerHTML = "";
      project.details.forEach(function (line) {
        var li = document.createElement("li");
        li.textContent = tr(line);
        hdDetails.appendChild(li);
      });
      hdLink.href = project.link;
      hdCta.textContent = tr(project.cta);
      var next = HERO_PROJECTS[(index + 1) % HERO_PROJECTS.length];
      hdNextLabel.textContent = tr("Next project");
      hdNextName.textContent = tr(next.name);
      hdNext.setAttribute("aria-label", tr("Next project: {name}", { name: tr(next.name) }));
      hdTabs.forEach(function (tab, i) {
        tab.setAttribute("aria-pressed", String(i === index));
        tab.setAttribute("aria-label", tr("View project: {name}", { name: tr(HERO_PROJECTS[i].name) }));
      });
      if (hdContent) hdContent.scrollTop = 0;
      if (hdGrid) hdGrid.scrollTop = 0;
    };

    /* Start the full-screen frosted sheet as the exact rectangle of the
       clicked photo, clamped to the viewport, and expand it to inset(0).
       Uses explicit viewport dimensions so it can seed the vars while the
       fixed inset:0 sheet is still display:none. */
    var heroClipFrom = function (shot) {
      if (!shot) return;
      var vw = document.documentElement.clientWidth;
      var vh = window.innerHeight;
      var sr = shot.getBoundingClientRect();
      var clamp = function (v, min, max) { return Math.min(max, Math.max(min, v)); };
      var top = clamp(sr.top, 0, vh);
      var left = clamp(sr.left, 0, vw);
      var right = clamp(sr.right, 0, vw);
      var bottom = clamp(sr.bottom, 0, vh);
      heroDetail.style.setProperty("--hd-clip-top", top.toFixed(1) + "px");
      heroDetail.style.setProperty("--hd-clip-right", (vw - right).toFixed(1) + "px");
      heroDetail.style.setProperty("--hd-clip-bottom", (vh - bottom).toFixed(1) + "px");
      heroDetail.style.setProperty("--hd-clip-left", left.toFixed(1) + "px");
    };

    var openHeroProject = function (index, shot) {
      var target = shot || heroShots[index];
      if (!target) return;
      window.clearTimeout(heroCloseTimer);
      heroReturnFocus = target;
      document.body.classList.add("no-scroll");
      renderHeroProject(index, true);
      /* Seed the clip rectangle while the sheet is still hidden so its first
         visible style is the photo, never inset(0). */
      if (!reduceMotion) heroClipFrom(target);
      heroDetail.hidden = false;
      /* Flush that starting rect before .is-open targets inset(0). */
      void getComputedStyle(heroDetail).clipPath;
      heroDetailOpen = true;
      heroDetail.classList.add("is-open");
      window.clearTimeout(heroSettleTimer);
      heroSettleTimer = window.setTimeout(function () {
        if (heroDetailOpen) heroDetail.classList.add("is-settled");
      }, 620);
      try { heroDetail.focus({ preventScroll: true }); } catch (err) { heroDetail.focus(); }
    };

    heroDetail.addEventListener("transitionend", function (e) {
      if (e.target === heroDetail && e.propertyName === "clip-path" && heroDetailOpen) {
        heroDetail.classList.add("is-settled");
      }
    });

    var closeHeroProject = function (restoreFocus) {
      if (!heroDetailOpen) return;
      heroDetailOpen = false;
      window.clearTimeout(heroSettleTimer);
      if (heroDetail.classList.contains("is-settled")) {
        heroDetail.classList.remove("is-settled");
        void getComputedStyle(heroDetail).clipPath;
      }
      if (!reduceMotion && heroReturnFocus) heroClipFrom(heroReturnFocus);
      heroDetail.classList.remove("is-open");
      document.body.classList.remove("no-scroll");
      window.clearTimeout(heroCloseTimer);
      heroCloseTimer = window.setTimeout(function () {
        if (!heroDetailOpen) heroDetail.hidden = true;
      }, reduceMotion ? 0 : 320);
      if (restoreFocus && heroReturnFocus && typeof heroReturnFocus.focus === "function") {
        try { heroReturnFocus.focus({ preventScroll: true }); } catch (err) { heroReturnFocus.focus(); }
      }
    };

    var switchHeroProject = function (index, direction) {
      if (!heroDetailOpen) return;
      renderHeroProject(index, true);
      if (hdGrid && !reduceMotion && typeof hdGrid.animate === "function") {
        if (heroSwitchAnim) { try { heroSwitchAnim.cancel(); } catch (err) {} }
        var from = direction < 0 ? -32 : 32;
        heroSwitchAnim = hdGrid.animate(
          [{ opacity: 0, transform: "translate3d(" + from + "px, 0, 0)" }, { opacity: 1, transform: "translate3d(0, 0, 0)" }],
          { duration: 320, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }
        );
      }
    };

    heroShots.forEach(function (shot) {
      shot.addEventListener("click", function (e) {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        openHeroProject(parseInt(shot.getAttribute("data-hero-project"), 10) || 0, shot);
      });
    });
    $("[data-hd-close]", heroDetail).addEventListener("click", function () { closeHeroProject(true); });
    hdNext.addEventListener("click", function () {
      switchHeroProject((heroProjectIndex + 1) % HERO_PROJECTS.length, 1);
    });
    hdTabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        if (heroSuppressTabClick) { heroSuppressTabClick = false; return; }
        if (i === heroProjectIndex) return;
        switchHeroProject(i, i > heroProjectIndex ? 1 : -1);
      });
      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = Math.min(hdTabs.length - 1, heroProjectIndex + 1);
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = Math.max(0, heroProjectIndex - 1);
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = hdTabs.length - 1;
        else return;
        e.preventDefault();
        if (next === heroProjectIndex) { hdTabs[next].focus(); return; }
        var fromIndex = heroProjectIndex;
        switchHeroProject(next, next > fromIndex ? 1 : -1);
        hdTabs[next].focus();
      });
    });

    /* Project slider: the active orange thumb glides between 01–04; the rail
       can also be dragged or swiped and snaps to the nearest project. */
    if (hdSlider && hdThumb && hdTabs.length > 1) {
      var sliderDragEnd = function (e, cancelled) {
        if (!heroSliderDrag || (e && e.pointerId !== heroSliderDrag.id)) return;
        var drag = heroSliderDrag;
        heroSliderDrag = null;
        if (!drag.moved) return;
        hdSlider.classList.remove("is-dragging");
        drag.thumb.style.transform = "";
        try { hdSlider.releasePointerCapture(drag.id); } catch (err) {}
        heroSuppressTabClick = true;
        window.setTimeout(function () { heroSuppressTabClick = false; }, 0);
        if (cancelled) return;
        var target = Math.round(drag.x / drag.segW);
        target = Math.max(0, Math.min(hdTabs.length - 1, target));
        if (target !== heroProjectIndex) {
          switchHeroProject(target, target > heroProjectIndex ? 1 : -1);
        }
        if (hdTabs[target]) hdTabs[target].focus({ preventScroll: true });
      };
      hdSlider.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        var segW = hdThumb.getBoundingClientRect().width;
        if (!segW) return;
        heroSliderDrag = {
          id: e.pointerId,
          startX: e.clientX,
          startIndex: heroProjectIndex,
          segW: segW,
          x: heroProjectIndex * segW,
          thumb: hdThumb,
          moved: false
        };
      });
      hdSlider.addEventListener("pointermove", function (e) {
        var drag = heroSliderDrag;
        if (!drag || e.pointerId !== drag.id) return;
        var dx = e.clientX - drag.startX;
        if (!drag.moved && Math.abs(dx) > 4) {
          drag.moved = true;
          hdSlider.classList.add("is-dragging");
          try { hdSlider.setPointerCapture(e.pointerId); } catch (err) {}
        }
        if (!drag.moved) return;
        var maxX = (hdTabs.length - 1) * drag.segW;
        drag.x = Math.max(0, Math.min(maxX, drag.startIndex * drag.segW + dx));
        drag.thumb.style.transform = "translate3d(" + drag.x.toFixed(1) + "px, 0, 0)";
        if (e.cancelable) e.preventDefault();
      });
      hdSlider.addEventListener("pointerup", function (e) { sliderDragEnd(e, false); });
      hdSlider.addEventListener("pointercancel", function (e) { sliderDragEnd(e, true); });
    }
    document.addEventListener("keydown", function (e) {
      if (!heroDetailOpen) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeHeroProject(true);
        return;
      }
      if (e.key !== "Tab") return;
      var items = heroFocusables();
      if (!items.length) { e.preventDefault(); return; }
      var idx = items.indexOf(document.activeElement);
      if (e.shiftKey) {
        if (idx <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
      } else if (idx === -1 || idx === items.length - 1) {
        e.preventDefault(); items[0].focus();
      }
    });
    renderHeroProject(0, false);
    if (I18N) {
      I18N.onChange(function () {
        if (heroDetailOpen) renderHeroProject(heroProjectIndex, true);
      });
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
