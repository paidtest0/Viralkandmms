
/* ==========================================
   MYDESI69 - CATEGORY VIDEO COUNTS
   Fixed MutationObserver
   No duplicate badges / infinite updates
========================================== */

(() => {
  "use strict";

  function init() {
    const nav = document.getElementById("categoryNav");

    if (!nav || nav.dataset.countsReady === "1") return;

    nav.dataset.countsReady = "1";

    const style = document.createElement("style");
    style.textContent = `
      #categoryNav a {
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }

      .md69-category-count {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 21px;
        height: 20px;
        padding: 0 6px;
        border-radius: 20px;
        background: rgba(255,255,255,.13);
        color: inherit;
        font-size: 10px;
        font-weight: 900;
      }

      #categoryNav a.active .md69-category-count {
        background: rgba(255,255,255,.25);
      }
    `;

    document.head.appendChild(style);

    function updateCounts() {
      if (
        typeof window.videos !== "function" ||
        typeof window.videoCategories !== "function"
      ) return;

      const all = window.videos().filter(v => v.published);
      const counts = new Map();

      all.forEach(video => {
        window.videoCategories(video).forEach(category => {
          const name = String(category || "").trim();
          if (!name) return;

          const key = name.toLowerCase();

          counts.set(key, (counts.get(key) || 0) + 1);
        });
      });

      nav.querySelectorAll("a").forEach(link => {
        const oldBadge = link.querySelector(
          ".md69-category-count"
        );

        if (oldBadge) oldBadge.remove();

        const href = new URL(link.href, location.href);
        const category = href.searchParams.get("category");

        const count = category
          ? counts.get(category.toLowerCase()) || 0
          : all.length;

        const badge = document.createElement("span");

        badge.className = "md69-category-count";
        badge.textContent = count.toLocaleString();
        badge.setAttribute("aria-label", `${count} videos`);

        link.appendChild(badge);
      });
    }

    // Observe only direct navigation changes.
    // Badge updates inside links cannot retrigger this observer.
    const observer = new MutationObserver(() => {
      updateCounts();
    });

    observer.observe(nav, {
      childList: true,
      subtree: false
    });

    updateCounts();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, {
      once: true
    });
  } else {
    init();
  }

})();
