(function (global) {
  "use strict";

  var THEME_KEY = "pixel-grug-theme";

  function getStoredTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (e) {
      return null;
    }
  }

  function getSystemTheme() {
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function detectTheme() {
    var stored = getStoredTheme();
    if (stored === "light" || stored === "dark") return stored;
    return getSystemTheme();
  }

  function setTheme(theme, persist) {
    if (theme !== "light" && theme !== "dark") theme = "light";
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.dataset.theme = theme;

    if (persist !== false) {
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (e) { /* ignore */ }
    }

    updateToggleUI(theme);
    try {
      document.dispatchEvent(new CustomEvent("pixelgrug:themechange", { detail: { theme: theme } }));
    } catch (e) { /* ignore */ }
  }

  function updateToggleLabel() {
    var btn = document.getElementById("themeToggle");
    var label = document.getElementById("themeToggleLabel");
    if (!btn) return;

    var isDark = document.documentElement.dataset.theme === "dark";
    var t = global.PixelGrugI18n && global.PixelGrugI18n.t;

    btn.setAttribute(
      "aria-label",
      t ? t(isDark ? "controls.themeLight" : "controls.themeDark") : (isDark ? "Switch to light theme" : "Switch to dark theme")
    );
    btn.setAttribute("aria-pressed", String(isDark));

    if (label) {
      label.textContent = t
        ? t(isDark ? "controls.themeDarkLabel" : "controls.themeLightLabel")
        : (isDark ? "Dark" : "Light");
    }
  }

  function updateToggleUI(theme) {
    var btn = document.getElementById("themeToggle");
    if (!btn) return;
    btn.classList.toggle("is-dark", theme === "dark");
    updateToggleLabel();
  }

  function initThemeToggle() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("#themeToggle");
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      setTheme(next);
    });
  }

  global.PixelGrugTheme = {
    THEME_KEY: THEME_KEY,
    detectTheme: detectTheme,
    setTheme: setTheme,
    updateToggleLabel: updateToggleLabel,
    init: function () {
      setTheme(detectTheme(), false);
      initThemeToggle();
    },
  };
})(window);
