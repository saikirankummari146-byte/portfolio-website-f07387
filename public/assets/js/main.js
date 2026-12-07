/* Saikiran Kummari — portfolio interactions (no dependencies) */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- toast ---------- */
  var toastEl = document.getElementById("toast");
  var toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-on"); }, 2200);
  }

  /* ---------- audience switch (recruiter / client) ---------- */
  var enquiryFor = { recruiter: "Job opportunity", client: "Freelance project" };

  function setAudience(a, opts) {
    if (a !== "recruiter" && a !== "client") return;
    root.dataset.audience = a;
    document.querySelectorAll("[data-set-audience]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.setAudience === a));
    });
    // Preselect the matching enquiry type unless the visitor already picked one.
    var form = document.querySelector('form[name="contact"]');
    if (form && !form.dataset.touchedEnquiry) {
      var radio = form.querySelector('input[name="enquiry"][value="' + enquiryFor[a] + '"]');
      if (radio) radio.checked = true;
    }
    try { localStorage.setItem("sk-audience", a); } catch (e) {}
    if (opts && opts.announce) toast(a === "client" ? "Showing freelance view" : "Showing hiring view");
  }

  document.querySelectorAll("[data-set-audience]").forEach(function (b) {
    b.addEventListener("click", function () { setAudience(b.dataset.setAudience, { announce: true }); });
  });
  setAudience(root.dataset.audience || "recruiter");

  /* ---------- typed command ---------- */
  document.querySelectorAll(".typed").forEach(function (el) {
    var text = el.dataset.type || "";
    if (reduceMotion) { el.textContent = text; el.classList.add("done"); return; }
    var i = 0;
    setTimeout(function tick() {
      el.textContent = text.slice(0, ++i);
      if (i < text.length) setTimeout(tick, 55 + Math.random() * 60);
      else el.classList.add("done");
    }, 700);
  });

  /* ---------- sticky nav border + scroll spy ---------- */
  var nav = document.querySelector(".nav");
  var onScroll = function () { nav && nav.classList.toggle("is-scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var links = Array.prototype.slice.call(document.querySelectorAll(".nav__links a"));
  if ("IntersectionObserver" in window && links.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(function (l) {
      var t = document.querySelector(l.getAttribute("href"));
      if (t) spy.observe(t);
    });
  }

  /* ---------- scroll reveal ---------- */
  var srTargets = document.querySelectorAll(".section__head, .brief__inner, .case, .svc-card, .steps li, .job, .skill, .contact__intro, .form");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var t = en.target;
        t.classList.add("is-in");
        io.unobserve(t);
        // Hand control back to each element's own hover transitions once revealed.
        setTimeout(function () { t.classList.remove("sr", "is-in"); t.style.transitionDelay = ""; }, 1100);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    srTargets.forEach(function (el, idx) {
      el.classList.add("sr");
      el.style.transitionDelay = (idx % 4) * 60 + "ms";
      io.observe(el);
    });
  }

  /* ---------- work accordion + filters ---------- */
  var cases = Array.prototype.slice.call(document.querySelectorAll(".case"));
  cases.forEach(function (c, idx) {
    var head = c.querySelector(".case__head");
    var body = c.querySelector(".case__body");
    var id = "case-body-" + (idx + 1);
    body.id = id;
    head.setAttribute("aria-controls", id);
    head.addEventListener("click", function () {
      var open = !c.classList.contains("is-open");
      c.classList.toggle("is-open", open);
      head.setAttribute("aria-expanded", String(open));
    });
  });
  // Open the first entry so visitors see what's inside.
  if (cases[0]) cases[0].querySelector(".case__head").click();

  var chips = document.querySelectorAll(".chip[data-filter]");
  var emptyEl = document.getElementById("work-empty");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var f = chip.dataset.filter;
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle("is-active", on);
        c.setAttribute("aria-pressed", String(on));
      });
      var shown = 0;
      cases.forEach(function (c) {
        var match = f === "all" || (c.dataset.tags || "").split(" ").indexOf(f) !== -1;
        c.hidden = !match;
        if (match) { shown++; c.classList.add("is-in"); }
      });
      if (emptyEl) emptyEl.hidden = shown > 0;
    });
  });

  /* ---------- "Ask about this" on service cards preselects the area ---------- */
  var topic = document.getElementById("f-topic");
  document.querySelectorAll("[data-service]").forEach(function (a) {
    a.addEventListener("click", function () {
      if (topic) topic.value = a.dataset.service;
      if (root.dataset.audience !== "client") {
        var r = document.querySelector('input[name="enquiry"][value="Freelance project"]');
        if (r) r.checked = true;
      }
      setTimeout(function () { var n = document.getElementById("f-name"); n && n.focus({ preventScroll: true }); }, 500);
    });
  });

  /* ---------- copy email ---------- */
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var v = btn.dataset.copy;
      var done = function () { toast("Email copied"); };
      if (navigator.clipboard) navigator.clipboard.writeText(v).then(done, function () { toast(v); });
      else toast(v);
    });
  });

  /* ---------- contact form (Netlify Forms via AJAX, falls back to normal POST) ---------- */
  var form = document.querySelector('form[name="contact"]');
  var sent = document.getElementById("sent");
  if (form) {
    var status = form.querySelector(".form__status");
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    form.querySelectorAll('input[name="enquiry"]').forEach(function (r) {
      r.addEventListener("change", function () { form.dataset.touchedEnquiry = "1"; });
    });

    var rules = {
      name: function (v) { return v.trim().length > 0; },
      email: function (v) { return emailRe.test(v.trim()); },
      message: function (v) { return v.trim().length >= 10; }
    };

    function check(name) {
      var input = form.elements[name];
      var ok = rules[name](input.value);
      var field = input.closest(".field");
      field.classList.toggle("has-error", !ok);
      input.setAttribute("aria-invalid", String(!ok));
      return ok;
    }

    Object.keys(rules).forEach(function (name) {
      var input = form.elements[name];
      input.addEventListener("blur", function () { if (input.value) check(name); });
      input.addEventListener("input", function () {
        if (input.closest(".field").classList.contains("has-error")) check(name);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.textContent = "";
      var firstBad = null;
      Object.keys(rules).forEach(function (name) {
        if (!check(name) && !firstBad) firstBad = form.elements[name];
      });
      if (firstBad) { firstBad.focus(); return; }

      form.classList.add("is-busy");
      var body = new URLSearchParams(new FormData(form)).toString();
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body
      })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          form.reset();
          delete form.dataset.touchedEnquiry;
          setAudience(root.dataset.audience);
          form.hidden = true;
          sent.hidden = false;
          sent.focus();
        })
        .catch(function () {
          status.textContent = "Something went wrong sending your message. Please try again, or email saikirankummari18@gmail.com directly.";
        })
        .finally(function () { form.classList.remove("is-busy"); });
    });

    var again = document.getElementById("send-another");
    if (again) again.addEventListener("click", function () {
      sent.hidden = true;
      form.hidden = false;
      form.elements.name.focus();
    });
  }

  /* ---------- footer year ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
})();
