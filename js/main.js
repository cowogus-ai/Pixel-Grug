(function () {
  "use strict";

  window.PixelGrugDailyIndex = 0;

  function bootstrap() {
    if (!window.PixelGrugI18n || !window.PixelGrugTheme) {
      console.error("Pixel Grug: failed to load i18n/theme scripts.");
      return;
    }

    window.PixelGrugTheme.init();
    window.PixelGrugI18n.init();

    var i18n = window.PixelGrugI18n;

    /* ===== Mobile menu toggle ===== */
    var toggle = document.getElementById("navToggle");
    var links = document.getElementById("navLinks");

    if (toggle && links) {
      toggle.addEventListener("click", function () {
        var open = links.classList.toggle("is-open");
        toggle.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute(
          "aria-label",
          i18n.t(open ? "nav.menuClose" : "nav.menuOpen")
        );
      });

      links.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          links.classList.remove("is-open");
          toggle.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
          toggle.setAttribute("aria-label", i18n.t("nav.menuOpen"));
        });
      });
    }

    /* ===== Nav background on scroll ===== */
    var nav = document.getElementById("nav");
    var onScroll = function () {
      if (!nav) return;
      nav.classList.toggle("is-scrolled", window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* ===== Scroll reveal ===== */
    var reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && reveals.length) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );
      reveals.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      reveals.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }

    /* ===== Daily Pixel demo ===== */
    var dailyImg = document.getElementById("dailyImg");
    var dailyName = document.getElementById("dailyName");
    var dailyQuote = document.getElementById("dailyQuote");
    var shuffleBtn = document.getElementById("shuffleBtn");

    Object.keys(i18n.friendsByLang).forEach(function (lang) {
      i18n.friendsByLang[lang].forEach(function (f) {
        var im = new Image();
        im.src = f.img;
      });
    });

    if (shuffleBtn && dailyImg && dailyName && dailyQuote) {
      shuffleBtn.addEventListener("click", function () {
        var lang = i18n.getLang();
        var friends = i18n.friendsByLang[lang] || [];
        if (!friends.length) return;

        window.PixelGrugDailyIndex = (window.PixelGrugDailyIndex + 1) % friends.length;
        var f = friends[window.PixelGrugDailyIndex];

        dailyImg.style.opacity = "0";
        dailyImg.style.transform = "scale(0.92)";

        window.setTimeout(function () {
          dailyImg.src = f.img;
          dailyImg.alt = f.alt;
          dailyName.textContent = f.name;
          dailyQuote.textContent = f.quote;
          dailyImg.style.opacity = "1";
          dailyImg.style.transform = "scale(1)";
        }, 220);
      });
    }

    document.addEventListener("pixelgrug:langchange", function () {
      i18n.updateDailyCard(window.PixelGrugDailyIndex || 0);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();
