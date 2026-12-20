
/* ==========================================
   MYDESI69 - ADVANCED SEARCH SUGGESTIONS
   Uses existing video catalogue
========================================== */

(() => {
  "use strict";

  function init() {
    const input = document.getElementById("search");
    const form = document.getElementById("searchForm");
    const grid = document.getElementById("grid");

    if (!input || !form || !grid) return;
    if (document.getElementById("md69SearchSuggestions")) return;

    if (
      typeof window.videos !== "function" ||
      typeof window.videoCategories !== "function" ||
      typeof window.render !== "function"
    ) {
      console.warn("MyDesi69 search: catalogue functions unavailable.");
      return;
    }

    const escapeHTML = value =>
      String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[char]);

    const style = document.createElement("style");

    style.textContent = `
      #searchForm {
        position: relative;
      }

      #md69SearchSuggestions {
        position: absolute;
        z-index: 9999;
        top: calc(100% + 8px);
        left: 0;
        right: 0;
        display: none;
        max-height: 390px;
        overflow-y: auto;
        padding: 7px;
        background: #131d2c;
        border: 1px solid #354963;
        border-radius: 13px;
        box-shadow: 0 16px 38px #0009;
      }

      #md69SearchSuggestions.visible {
        display: block;
      }

      .md69-search-heading {
        padding: 9px 10px;
        color: #f18bb6;
        font-size: 10px;
        font-weight: 900;
        letter-spacing: 1.5px;
      }

      .md69-search-item {
        display: flex;
        align-items: center;
        gap: 11px;
        width: 100%;
        padding: 9px;
        border: 0;
        border-radius: 9px;
        background: transparent;
        color: #fff;
        text-align: left;
        cursor: pointer;
      }

      .md69-search-item:hover,
      .md69-search-item:focus-visible {
        background: #25354c;
        outline: none;
      }

      .md69-search-thumb {
        width: 65px;
        height: 45px;
        flex-shrink: 0;
        object-fit: cover;
        border-radius: 7px;
        background: #253247;
      }

      .md69-search-info {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }

      .md69-search-title {
        overflow: hidden;
        color: #f3f6fc;
        font-size: 12px;
        font-weight: 800;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .md69-search-category {
        color: #aebbd0;
        font-size: 10px;
      }

      .md69-search-empty {
        padding: 17px 10px;
        color: #aebbd0;
        text-align: center;
        font-size: 12px;
      }

      @media(max-width:600px) {
        #md69SearchSuggestions {
          max-height: 320px;
          left: -5px;
          right: -5px;
        }
      }
    `;

    document.head.appendChild(style);

    const panel = document.createElement("div");
    panel.id = "md69SearchSuggestions";
    panel.setAttribute("role", "listbox");
    panel.setAttribute("aria-label", "Video suggestions");

    form.appendChild(panel);

    function hideSuggestions() {
      panel.classList.remove("visible");
      panel.innerHTML = "";
    }

    function showSuggestions() {
      const query = input.value.trim().toLowerCase();

      if (query.length < 2) {
        hideSuggestions();
        return;
      }

      const matches = window.videos()
        .filter(video => video.published && video.id && video.url)
        .filter(video => {
          const categories = window.videoCategories(video);

          const searchable = [
            video.title,
            ...categories
          ].join(" ").toLowerCase();

          return searchable.includes(query);
        })
        .slice(0, 7);

      panel.innerHTML = `
        <div class="md69-search-heading">
          SEARCH SUGGESTIONS
        </div>

        ${matches.length
          ? matches.map(video => {
              const categories =
                window.videoCategories(video).join(", ");

              const thumbnail = video.thumb || "";

              const safeThumbnail =
                /^(https?:\/\/|\/)/i.test(thumbnail)
                  ? thumbnail
                  : "";

              return `
                <button
                  type="button"
                  class="md69-search-item"
                  data-video-id="${escapeHTML(video.id)}"
                  role="option">

                  ${safeThumbnail
                    ? `<img class="md69-search-thumb"
                         src="${escapeHTML(safeThumbnail)}"
                         alt=""
                         loading="lazy">`
                    : `<span class="md69-search-thumb"></span>`
                  }

                  <span class="md69-search-info">
                    <span class="md69-search-title">
                      ${escapeHTML(video.title)}
                    </span>

                    <span class="md69-search-category">
                      ${escapeHTML(categories || "Video")}
                    </span>
                  </span>
                </button>
              `;
            }).join("")
          : `<div class="md69-search-empty">
               No matching videos found.
             </div>`
        }
      `;

      panel.classList.add("visible");
    }

    input.addEventListener("input", showSuggestions);

    input.addEventListener("focus", () => {
      if (input.value.trim().length >= 2) {
        showSuggestions();
      }
    });

    panel.addEventListener("click", event => {
      const button = event.target.closest("[data-video-id]");

      if (!button) return;

      const id = button.dataset.videoId;

      const video = window.videos().find(item =>
        String(item.id) === String(id) &&
        item.published
      );

      if (!video) {
        hideSuggestions();
        return;
      }

      input.value = video.title || "";

      hideSuggestions();

      if (typeof window.currentPage !== "undefined") {
        currentPage = 1;
      }

      window.render();

      grid.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });

    document.addEventListener("click", event => {
      if (
        !form.contains(event.target) &&
        !panel.contains(event.target)
      ) {
        hideSuggestions();
      }
    });

    input.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        hideSuggestions();
        input.blur();
      }
    });

    form.addEventListener("submit", () => {
      hideSuggestions();
    });
  }

  function start() {
    try {
      init();
    } catch (error) {
      console.error("MyDesi69 Search Error:", error);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, {
      once: true
    });
  } else {
    start();
  }

})();
