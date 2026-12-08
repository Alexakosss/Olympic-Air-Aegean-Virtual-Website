(function () {
  "use strict";

  /* Sticky header state */
  var header = document.getElementById("siteHeader");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Mobile menu */
  var toggle = document.getElementById("navToggle");
  var body = document.body;
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* Mobile submenu accordions */
  document.querySelectorAll(".nav-item.has-children > .nav-link").forEach(function (link) {
    link.addEventListener("click", function (e) {
      if (window.matchMedia("(max-width: 1080px)").matches) {
        e.preventDefault();
        link.parentElement.classList.toggle("is-open");
      }
    });
  });

  /* Close mobile menu when navigating to an inner link */
  document.querySelectorAll(".site-nav a[href]").forEach(function (a) {
    a.addEventListener("click", function () {
      if (window.matchMedia("(max-width: 1080px)").matches && !a.parentElement.classList.contains("has-children")) {
        body.classList.remove("nav-open");
      }
    });
  });

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Reveal on scroll */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-in");
    });
  }

  /* Count-up numbers */
  var counters = document.querySelectorAll("[data-count]");
  var fmt = new Intl.NumberFormat("en-US");

  var animate = function (el) {
    var target = parseInt(el.dataset.count, 10) || 0;
    if (reduceMotion) {
      el.textContent = fmt.format(target);
      return;
    }
    var duration = 1400;
    var start = null;
    var tick = function (t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt.format(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animate(entry.target);
            cio.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach(function (c) {
      cio.observe(c);
    });
  } else {
    counters.forEach(animate);
  }

  /* Pilot roster filter */
  var search = document.getElementById("rosterSearch");
  if (search) {
    var rows = document.querySelectorAll("#rosterTable tbody tr");
    search.addEventListener("input", function () {
      var q = search.value.trim().toLowerCase();
      rows.forEach(function (row) {
        row.style.display = row.textContent.toLowerCase().indexOf(q) !== -1 ? "" : "none";
      });
    });
  }

  /* Theme (day / night) */
  var themeToggle = document.getElementById("themeToggle");
  var rootEl = document.documentElement;
  var themeQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function storedTheme() {
    try {
      return localStorage.getItem("oav-theme");
    } catch (e) {
      return null;
    }
  }

  function applyTheme(mode, persist) {
    if (mode === "dark") rootEl.setAttribute("data-theme", "dark");
    else rootEl.removeAttribute("data-theme");
    if (themeToggle) {
      var dark = mode === "dark";
      themeToggle.setAttribute("aria-pressed", dark ? "true" : "false");
      themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    }
    if (persist) {
      try {
        localStorage.setItem("oav-theme", mode);
      } catch (e) {}
    }
  }

  var saved = storedTheme();
  if (saved === "dark" || saved === "light") applyTheme(saved, false);
  else applyTheme(themeQuery && themeQuery.matches ? "dark" : "light", false);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      applyTheme(rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
    });
  }

  if (themeQuery && themeQuery.addEventListener) {
    themeQuery.addEventListener("change", function (e) {
      var current = storedTheme();
      if (current !== "dark" && current !== "light") {
        applyTheme(e.matches ? "dark" : "light", false);
      }
    });
  }

  /* Current year */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
