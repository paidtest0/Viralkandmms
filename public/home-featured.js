
/* =========================================
   MYDESI69 - DYNAMIC FEATURED VIDEO
   Version 1.0
   Uses existing Supabase catalogue
========================================= */

(() => {
  "use strict";

  function initFeatured() {
    const home = document.getElementById("homeView");
    const categoryNav = document.getElementById("categoryNav");

    if (!home || !categoryNav || typeof videos !== "function") {
      return;
    }

    if (document.getElementById("md69Featured")) return;

    const published = videos()
      .filter(video => video.published && video.id && video.url)
      .sort((a, b) => {
        const dateA = new Date(a.created || 0).getTime() || 0;
        const dateB = new Date(b.created || 0).getTime() || 0;
        return dateB - dateA;
      });

    // No fake or demo video.
    if (!published.length) return;

    const video = published[0];

    const escapeHTML = value =>
      String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[char]);

    const categories =
      typeof videoCategories === "function"
        ? videoCategories(video)
        : [];

    const poster = video.thumb || "";
    const safePoster = /^(https?:\/\/|\/)/i.test(poster)
      ? poster
      : "";

    const featured = document.createElement("section");
    featured.id = "md69Featured";
    featured.className = "md69-featured";

    featured.innerHTML = `
      <div class="md69-featured-image">
        ${safePoster
          ? `<img src="${escapeHTML(safePoster)}"
              alt="${escapeHTML(video.title)}"
              loading="eager">`
          : `<div class="md69-featured-placeholder">MYDESI69</div>`
        }

        <div class="md69-featured-overlay"></div>

        <div class="md69-featured-content">

          <span class="md69-featured-label">
            ✦ FEATURED VIDEO
          </span>

          <h2>${escapeHTML(video.title || "Latest Video")}</h2>

          <div class="md69-featured-categories">
            ${categories.slice(0, 3).map(category =>
              `<span>${escapeHTML(category)}</span>`
            ).join("")}
          </div>

          <a class="md69-featured-button"
             href="?watch=${encodeURIComponent(video.id)}">
            ▶ Watch Now
          </a>

        </div>
      </div>
    `;

    const style = document.createElement("style");

    style.id = "md69-featured-style";

    style.textContent = `
      .md69-featured {
        margin: 8px 0 20px;
        overflow: hidden;
        border-radius: 17px;
        border: 1px solid #35445c;
        background: #151e2d;
      }

      .md69-featured-image {
        position: relative;
        min-height: 270px;
        display: flex;
        align-items: flex-end;
        overflow: hidden;
        background: linear-gradient(130deg,#29364d,#39263e);
      }

      .md69-featured-image > img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: .65;
      }

      .md69-featured-placeholder {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        color: #f4a5c3;
        font-size: 28px;
        font-weight: 950;
        letter-spacing: 4px;
      }

      .md69-featured-overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(
          90deg,
          rgba(8,12,21,.96),
          rgba(8,12,21,.55) 65%,
          rgba(8,12,21,.12)
        );
      }

      .md69-featured-content {
        position: relative;
        z-index: 2;
        width: min(680px,100%);
        padding: 30px;
      }

      .md69-featured-label {
        display: inline-block;
        color: #ff9fc2;
        font-size: 11px;
        font-weight: 900;
        letter-spacing: 2px;
        margin-bottom: 13px;
      }

      .md69-featured-content h2 {
        color: #fff;
        font-size: clamp(21px,4vw,34px);
        line-height: 1.2;
        margin: 0 0 14px;
        overflow-wrap: anywhere;
      }

      .md69-featured-categories {
        display: flex;
        flex-wrap: wrap;
        gap: 7px;
        margin-bottom: 20px;
      }

      .md69-featured-categories span {
        color: #f5c1d7;
        background: #40283f;
        border: 1px solid #79506c;
        padding: 5px 10px;
        border-radius: 20px;
        font-size: 11px;
      }

      .md69-featured-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 43px;
        padding: 10px 20px;
        color: #fff;
        background: linear-gradient(120deg,#ed5789,#965ac7);
        border-radius: 9px;
        font-size: 13px;
        font-weight: 900;
        text-decoration: none;
        transition: transform .2s;
      }

      .md69-featured-button:hover {
        transform: translateY(-3px);
      }

      @media(max-width:600px) {
        .md69-featured {
          border-radius: 12px;
          margin: 5px 0 15px;
        }

        .md69-featured-image {
          min-height: 225px;
        }

        .md69-featured-content {
          padding: 18px 15px;
        }

        .md69-featured-content h2 {
          font-size: 21px;
        }

        .md69-featured-label {
          font-size: 9px;
        }
      }
    `;

    document.head.appendChild(style);

    // Insert before category navigation.
    categoryNav.parentNode.insertBefore(featured, categoryNav);
  }

  function start() {
    try {
      initFeatured();
    } catch (error) {
      console.error("MyDesi69 Featured Error:", error);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }

})();
