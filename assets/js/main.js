/* ==========================================================================
   Proficiency (HK) Limited — site interactions
   Vanilla JS, no dependencies. Every feature degrades gracefully.
   ========================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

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
    var setNav = function (open) {
      navToggle.setAttribute("aria-expanded", String(open));
      mobileNav.classList.toggle("is-open", open);
      document.body.classList.toggle("no-scroll", open);
      if (open) {
        var first = $("a", mobileNav);
        if (first) first.focus();
      }
    };
    navToggle.addEventListener("click", function () {
      setNav(navToggle.getAttribute("aria-expanded") !== "true");
    });
    $$("a", mobileNav).forEach(function (a) {
      a.addEventListener("click", function () { setNav(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setNav(false);
        navToggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 980 && navToggle.getAttribute("aria-expanded") === "true") setNav(false);
    });
  }

  /* ---------- Footer year ---------- */
  $$("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  /* ---------- Stats count-up ---------- */
  var counters = $$("[data-count]");
  if (counters.length) {
    var runCounter = function (el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var suffix = el.getAttribute("data-suffix") || "";
      var prefix = el.getAttribute("data-prefix") || "";
      var unit = el.getAttribute("data-unit") || "";
      var unitClass = el.getAttribute("data-unit-class") || "";
      var render = function (v) {
        el.textContent = prefix + v + suffix;
        if (unit) {
          var u = document.createElement("span");
          if (unitClass) u.className = unitClass;
          u.textContent = unit;
          el.appendChild(u);
        }
      };
      if (reduceMotion || !("IntersectionObserver" in window)) { render(target); return; }
      var start = null;
      var dur = 1000;
      var tick = function (ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        render(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
        else render(target);
      };
      render(0);
      requestAnimationFrame(tick);
    };
    if ("IntersectionObserver" in window) {
      var cObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            cObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { cObs.observe(el); });
    } else {
      counters.forEach(runCounter);
    }
  }

  /* ---------- Services interactive index (home) ---------- */
  var svcList = $("[data-svc-list]");
  if (svcList) {
    var svcItems = $$(".svc-item", svcList);
    var svcImgs = $$("[data-svc-img]");
    var svcCaption = $("[data-svc-caption]");
    var svcCaptionText = $("[data-svc-caption-text]");
    var setSvc = function (idx) {
      svcItems.forEach(function (item, i) { item.classList.toggle("is-active", i === idx); });
      svcImgs.forEach(function (img, i) { img.classList.toggle("is-active", i === idx); });
      var cap = svcItems[idx] && svcItems[idx].getAttribute("data-caption");
      if (svcCaption && cap) svcCaption.textContent = cap;
      if (svcCaptionText && cap) svcCaptionText.textContent = cap;
      // ensure the active image has a source (lazy -> eager when needed)
      var activeImg = svcImgs[idx];
      if (activeImg && activeImg.dataset.src && !activeImg.getAttribute("src")) {
        activeImg.setAttribute("src", activeImg.dataset.src);
      }
    };
    svcItems.forEach(function (item, i) {
      item.addEventListener("mouseenter", function () { setSvc(i); });
      item.addEventListener("focus", function () { setSvc(i); });
    });
    setSvc(0);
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

  /* ---------- Services sub-nav scroll spy ---------- */
  var subnav = $("[data-subnav]");
  if (subnav && "IntersectionObserver" in window) {
    var spyLinks = $$("a[href^='#']", subnav);
    var spyMap = {};
    spyLinks.forEach(function (a) { spyMap[a.getAttribute("href").slice(1)] = a; });
    var spySections = Object.keys(spyMap).map(function (id) { return document.getElementById(id); }).filter(Boolean);
    if (spySections.length) {
      var sObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            spyLinks.forEach(function (a) { a.classList.remove("is-active"); });
            var link = spyMap[entry.target.id];
            if (link) link.classList.add("is-active");
          }
        });
      }, { rootMargin: "-38% 0px -55% 0px", threshold: 0 });
      spySections.forEach(function (sec) { sObs.observe(sec); });
    }
  }

  /* ---------- Projects: filter + lightbox ---------- */
  var gallery = $("[data-gallery]");
  if (gallery) {
    var gItems = $$(".g-item", gallery);
    var filterBtns = $$(".filter-btn");
    var status = $("[data-gallery-status]");
    var applyFilter = function (filter) {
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
        var label = filter === "all" ? "All projects" : filter.charAt(0).toUpperCase() + filter.slice(1);
        status.textContent = "Showing " + shown + " of " + gItems.length + " projects — " + label;
      }
    };
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () { applyFilter(btn.getAttribute("data-filter")); });
    });
    applyFilter("all");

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
    }
  }

  /* ---------- Contact form ---------- */
  var form = $("#quote-form");
  if (form) {
    var statusBox = $("#form-status");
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
        if (!msg.value.trim()) msg.value = "Enquiry about: " + crane + "\n\n";
        form.elements.topic.value = "Crane enquiry — " + crane;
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
      lines.push("Name: " + e.name.value.trim());
      if (e.company.value.trim()) lines.push("Company: " + e.company.value.trim());
      lines.push("Email: " + e.email.value.trim());
      if (e.phone.value.trim()) lines.push("Phone: " + e.phone.value.trim());
      lines.push("Service needed: " + (e.service.options[e.service.selectedIndex] ? e.service.options[e.service.selectedIndex].text : e.service.value));
      if (e.topic && e.topic.value.trim()) lines.push("Subject: " + e.topic.value.trim());
      if (e.location.value.trim()) lines.push("Project location: " + e.location.value.trim());
      if (e.timeline.value) lines.push("Required on site: " + e.timeline.options[e.timeline.selectedIndex].text);
      lines.push("");
      lines.push("Message:");
      lines.push(e.message.value.trim());
      lines.push("");
      lines.push("— Sent from pfitnet.com contact form");
      return lines.join("\n");
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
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
      var subject = "[Quotation request] " + (data.topic && data.topic.value.trim() ? data.topic.value.trim() : data.service.options[data.service.selectedIndex].text) + " — " + data.name.value.trim();
      var body = buildMessage();
      var mailto = "mailto:" + TO + "?cc=" + encodeURIComponent(CC) + "&subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      var wa = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Hello Proficiency (HK) Ltd.,\n\n" + body);

      if (openMail) openMail.href = mailto;
      if (waLink) waLink.href = wa;
      if (statusText) statusText.textContent = "Your email app should now open with your enquiry ready to send to " + TO + " (cc " + CC + "). If nothing opened, use the buttons below.";
      if (statusBox) {
        statusBox.hidden = false;
        statusBox.focus({ preventScroll: true });
        statusBox.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
      }
      if (submitBtn) submitBtn.textContent = "Enquiry prepared — send it from your email app";
      window.location.href = mailto;
    });
  }

  /* ---------- Reveal-on-scroll for selected media (progressive enhancement) ---------- */
  var revealEls = $$(".reveal");
  if (revealEls.length && "IntersectionObserver" in window && !reduceMotion) {
    document.documentElement.classList.add("js");
    var rObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          rObs.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    revealEls.forEach(function (el) { rObs.observe(el); });
    // safety net: never leave content hidden
    window.setTimeout(function () {
      revealEls.forEach(function (el) { el.classList.add("is-in"); });
    }, 3000);
  }
})();
