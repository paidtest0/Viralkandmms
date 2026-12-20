
/* ==========================================
   MYDESI69 - CATEGORY EXPLORER
   Dynamic category video counts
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
        background: rgba(255,255,255,.12);
        color: inherit;
        font-size: 10px;
        font-weight: 900;
      }

      #categoryNav a.active .md69-category-count {
        background: rgba(255,255,255,.23);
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
          const name = String(category).trim();
          if (!name) return;

          const key = name.toLowerCase();
          const existing = counts.get(key);

          if (existing) {
            existing.count++;
          } else {
            counts.set(key, {
              name,
              count: 1
            });
          }
        });
      });

      const links = nav.querySelectorAll("a");

      links.forEach((link, index) => {
        const old = link.querySelector(
          ".md69-category-count"
        );

        if (old) old.remove();

        const href = new URL(
          link.href,
          location.href
        );

        const category = href.searchParams.get("category");

        let count = all.length;

        if (category) {
          count = counts.get(
            category.toLowerCase()
          )?.count || 0;
        }

        const badge = document.createElement("span");
        badge.className = "md69-category-count";
        badge.textContent = count.toLocaleString();

        badge.setAttribute("aria-label", count + " videos");

        link.appendChild(badge);
      });
    }

    // Observe original category navigation updates.
    const observer = new MutationObserver(() => {
      updateCounts();
    });

    observer.observe(nav, {
      childList: true,
      subtree: true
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
