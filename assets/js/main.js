/* ==========================================================================
   Portfolio Andy — scripts
   1. Thème clair / sombre (mémorisé, système par défaut)
   2. Animations d'apparition au défilement
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     1. Thème clair / sombre
     ------------------------------------------------------------------ */
  var STORAGE_KEY = "portfolio-color-mode";

  function getStoredMode() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function storeMode(mode) {
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch (e) {
      /* stockage indisponible : on ignore */
    }
  }

  function systemMode() {
    return window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function resolveMode() {
    var stored = getStoredMode();
    return stored === "dark" || stored === "light" ? stored : systemMode();
  }

  function applyMode(mode) {
    document.documentElement.classList.toggle("dark", mode === "dark");
    document.documentElement.style.colorScheme = mode;
    var toggle = document.querySelector("[data-theme-toggle]");
    if (toggle) {
      toggle.setAttribute(
        "aria-label",
        mode === "dark" ? "Passer en mode clair" : "Passer en mode sombre"
      );
      toggle.setAttribute("aria-pressed", mode === "dark" ? "true" : "false");
    }
  }

  applyMode(resolveMode());

  var toggle = document.querySelector("[data-theme-toggle]");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next =
        document.documentElement.classList.contains("dark") ? "light" : "dark";
      applyMode(next);
      storeMode(next);
    });
  }

  // Suit la préférence système tant que l'utilisateur n'a pas choisi
  if (window.matchMedia) {
    var media = window.matchMedia("(prefers-color-scheme: dark)");
    var onChange = function () {
      if (!getStoredMode()) applyMode(resolveMode());
    };
    if (media.addEventListener) media.addEventListener("change", onChange);
    else if (media.addListener) media.addListener(onChange);
  }

  /* ------------------------------------------------------------------
     2. Animations d'apparition au défilement
     ------------------------------------------------------------------ */
  var revealables = document.querySelectorAll("[data-reveal]");

  if (revealables.length) {
    if (!("IntersectionObserver" in window)) {
      for (var i = 0; i < revealables.length; i++) {
        revealables[i].classList.add("is-visible");
      }
    } else {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          root: null,
          rootMargin: "0px 0px -10% 0px",
          threshold: 0.05
        }
      );

      for (var j = 0; j < revealables.length; j++) {
        observer.observe(revealables[j]);
      }
    }
  }

  /* ------------------------------------------------------------------
     3. Bandeau défilant — duplication des images pour un défilement
        continu, avec une vitesse ajustée à la largeur de l'écran.
     ------------------------------------------------------------------ */
  var marquee = document.querySelector("[data-marquee]");
  if (marquee) {
    var strip = marquee.querySelector(".marquee-strip");
    var copies = 4;
    for (var k = 1; k < copies; k++) {
      var clone = strip.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      marquee.appendChild(clone);
    }
  }
})();
