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
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      mobileNav.classList.toggle("is-open", open);
      document.body.classList.toggle("no-scroll", open);
      if (open) {
        if (header) header.classList.remove("is-away");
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
      if (navToggle.getAttribute("aria-expanded") !== "true") return;
      if (e.key === "Escape") {
        setNav(false);
        navToggle.focus();
      } else if (e.key === "Tab") {
        var focusables = $$(".site-header a, .site-header button, #mobile-nav a").filter(function (el) {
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
     - scrolling down by 30px (beyond the first 30px of the page) tucks it up out of view
     - scrolling back up by 30px, or returning to within 30px of the top, brings it back */
  var siteHeader = $(".site-header");
  if (siteHeader) {
    var hdLastY = Math.max(window.scrollY, 0);
    var hdDown = 0;
    var hdUp = 0;
    var hdTicking = false;
    var hdThreshold = 30;
    var updateHeader = function () {
      var y = Math.max(window.scrollY, 0);
      var dy = y - hdLastY;
      if (y <= hdThreshold) {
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
      }, { rootMargin: "0px 0px -25% 0px", threshold: 0 });
      counters.forEach(function (el) { cObs.observe(el); });
    } else {
      counters.forEach(runCounter);
    }
  }

  /* ---------- Client logo carousel (home) ----------
     Duplicates the logo set for a seamless loop and starts the marquee.
     Hover (fine pointers), off-screen state and the toggle button pause it;
     reduced motion or no JS leaves the static grid of all eight logos. */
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

    var toggle = $("[data-logo-toggle]", carousel);
    if (toggle) {
      var toggleLabel = $("[data-logo-toggle-label]", toggle);
      var setPaused = function (paused) {
        carousel.classList.toggle("is-paused", paused);
        toggle.setAttribute("aria-label", paused ? "Play client logo carousel" : "Pause client logo carousel");
        if (toggleLabel) toggleLabel.textContent = paused ? "Play" : "Pause";
      };
      toggle.hidden = false;
      toggle.addEventListener("click", function () {
        setPaused(!carousel.classList.contains("is-paused"));
      });
      setPaused(false);
    }

    if ("IntersectionObserver" in window) {
      var carouselObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          carousel.classList.toggle("is-offscreen", !entry.isIntersecting);
        });
      }, { rootMargin: "80px 0px" });
      carouselObs.observe(carousel);
    }
  });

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
      // load the active panel photograph on demand (inactive ones stay unloaded)
      var activeImg = svcImgs[idx];
      if (activeImg && activeImg.dataset.src) {
        activeImg.setAttribute("src", activeImg.dataset.src);
        if (activeImg.dataset.srcset) activeImg.setAttribute("srcset", activeImg.dataset.srcset);
        activeImg.removeAttribute("data-src");
        activeImg.removeAttribute("data-srcset");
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

    var sending = false;

    var showStatus = function (title, text, mailHref, waHref, waLabel) {
      if (statusTitle && title) statusTitle.textContent = title;
      if (statusText) statusText.textContent = text;
      if (openMail) {
        if (mailHref) {
          openMail.href = mailHref;
          openMail.hidden = false;
        } else {
          openMail.hidden = true;
        }
      }
      if (waLink) {
        if (waHref) waLink.href = waHref;
        if (waLabel) waLink.textContent = waLabel;
      }
      if (statusBox) {
        statusBox.hidden = false;
        statusBox.focus({ preventScroll: true });
        statusBox.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
      }
    };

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
      var subject = "[Quotation request] " + (data.topic && data.topic.value.trim() ? data.topic.value.trim() : data.service.options[data.service.selectedIndex].text) + " — " + data.name.value.trim();
      var body = buildMessage();
      var mailto = "mailto:" + TO + "?cc=" + encodeURIComponent(CC) + "&subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      var wa = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Hello Proficiency (HK) Ltd.,\n\n" + body);
      var btnHtml = submitBtn ? submitBtn.innerHTML : "";
      if (statusBox) statusBox.hidden = true;

      var setSending = function (on) {
        sending = on;
        if (!submitBtn) return;
        submitBtn.disabled = on;
        if (on) {
          submitBtn.textContent = "Sending enquiry…";
        } else {
          submitBtn.innerHTML = btnHtml;
        }
      };

      /* Fallback: compose a pre-filled email (and WhatsApp option) when the
         Netlify Forms endpoint is unavailable — local preview, other hosts,
         or a network failure. */
      var fallbackToEmail = function () {
        setSending(false);
        showStatus(
          "Your enquiry is ready to send",
          "Your email app should now open with your enquiry ready to send to " + TO + " (cc " + CC + "). If nothing opened, use the buttons below.",
          mailto, wa, "Send via WhatsApp"
        );
        if (submitBtn) submitBtn.textContent = "Enquiry prepared — send it from your email app";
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
        showStatus(
          "Enquiry sent — thank you" + (firstName ? ", " + firstName : "") + ".",
          "We have received your enquiry and will respond within 24 hours. For anything urgent, call +852 2660 6547 or message us on WhatsApp.",
          null, wa, "Chat on WhatsApp"
        );
        form.reset();
        Object.keys(fields).forEach(function (key) { showError(key, false); });
      }).catch(function () {
        fallbackToEmail();
      });
    });
  }

  /* ---------- Cranes sub-tabs (services page) ---------- */
  var tablist = $('[role="tablist"][aria-label="Cranes"]');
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
      iframe.title = btn.getAttribute("data-title") || "Map";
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
