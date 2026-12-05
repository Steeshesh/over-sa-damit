/* Remove index.html from the homepage URL */
if (window.location.pathname.endsWith("/index.html")) {
  const cleanPath = window.location.pathname.slice(0, -"index.html".length);

  window.history.replaceState(
    null,
    "",
    cleanPath + window.location.search + window.location.hash
  );
}

(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var navigating = false;

  window.addEventListener("pageshow", function () {
    navigating = false;
    document.body.classList.remove("is-leaving");
    var navCheck = document.getElementById("nav-check");
    if (navCheck) navCheck.checked = false;
  });

  if (!reduce) {
    document.addEventListener("click", function (e) {
      if (
        navigating ||
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      var a = e.target.closest("a[href]");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) {
        return;
      }

      var href = a.getAttribute("href");
      if (
        !href ||
        href.charAt(0) === "#" ||
        href.indexOf("mailto:") === 0 ||
        href.indexOf("tel:") === 0 ||
        href.indexOf("javascript:") === 0
      ) {
        return;
      }

      var url;
      try {
        url = new URL(a.href, location.href);
      } catch (err) {
        return;
      }

      var isSameOrigin =
        url.protocol === "file:"
          ? location.protocol === "file:"
          : url.origin === location.origin;
      if (!isSameOrigin) return;

      if (
        url.pathname === location.pathname &&
        url.search === location.search &&
        url.hash
      ) {
        return;
      }

      e.preventDefault();
      navigating = true;
      document.body.classList.add("is-leaving");
      window.setTimeout(function () {
        location.href = a.href;
      }, 280);
    });
  }

  if (reduce || !("IntersectionObserver" in window)) return;

  var nodes = document.querySelectorAll(
    ".story, .shop-band, .feature-row, .cta-band, .page-block:not(:first-child) > .wrap > .kicker, .page-block:not(:first-child) > .wrap > h2, .page-block:not(:first-child) > .wrap > p, .goal-card, .preview-head, .preview-grid .ph, .rule-bar, .featured, .article-card, .contact-strip, .info-card, .studio-loc, .form-card, .site-footer, .about-intro, .mv-card, .origin-card, .team-band, .creator-card"
  );

  for (var i = 0; i < nodes.length; i++) {
    nodes[i].classList.add("reveal");
  }

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.02, rootMargin: "0px 0px -20px 0px" }
  );

  window.requestAnimationFrame(function () {
    for (var j = 0; j < nodes.length; j++) {
      io.observe(nodes[j]);
    }
  });
})();