
/* ==========================================
   MYDESI69 - PREMIUM HOME NAVIGATION
   Version: 1.0
   Works with existing index.html
========================================== */

(() => {
  "use strict";

  function initMyDesiHome() {

    const home = document.getElementById("homeView");
    const categoryNav = document.getElementById("categoryNav");
    const grid = document.getElementById("grid");

    if (!home || !categoryNav || !grid) return;

    // Prevent duplicate initialization
    if (home.dataset.md69Initialized === "true") return;
    home.dataset.md69Initialized = "true";

    /* ======================================
       1. NAVIGATION STYLES
    ====================================== */

    const style = document.createElement("style");

    style.textContent = `
      .md69-discovery {
        margin: 18px 0;
        padding: 18px;
        border-radius: 16px;
        border: 1px solid #34435c;
        background:
          radial-gradient(
            circle at 100% 0%,
            #39233e,
            transparent 55%
          ),
          linear-gradient(135deg,#19283d,#111927);
      }

      .md69-discovery-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        margin-bottom: 16px;
      }

      .md69-discovery-label {
        display: block;
        font-size: 10px;
        font-weight: 900;
        letter-spacing: 2px;
        color: #f18bb6;
        margin-bottom: 6px;
      }

      .md69-discovery-title {
        color: #fff;
        font-size: 22px;
        font-weight: 900;
        margin: 0;
      }

      .md69-discovery-subtitle {
        color: #a7b4c9;
        font-size: 12px;
        margin-top: 5px;
      }

      .md69-discovery-icon {
        width: 48px;
        height: 48px;
        flex-shrink: 0;
        display: grid;
        place-items: center;
        border-radius: 14px;
        background: linear-gradient(135deg,#ef5b91,#925bd0);
        font-size: 23px;
      }

      .md69-feed-tabs {
        display: flex;
        gap: 9px;
        overflow-x: auto;
        scrollbar-width: none;
        padding-bottom: 2px;
      }

      .md69-feed-tabs::-webkit-scrollbar {
        display: none;
      }

      .md69-feed-tab {
        flex: 0 0 auto;
        border: 1px solid #40516b;
        background: #172337;
        color: #dbe5f4;
        border-radius: 9px;
        padding: 10px 15px;
        font-size: 12px;
        font-weight: 800;
        cursor: pointer;
        transition: .2s ease;
      }

      .md69-feed-tab:hover {
        border-color: #ef5b91;
        transform: translateY(-2px);
      }

      .md69-feed-tab.active {
        color: #fff;
        border-color: transparent;
        background: linear-gradient(120deg,#ef5b91,#925bd0);
        box-shadow: 0 5px 15px #ef5b9133;
      }

      .md69-feed-tab:active {
        transform: scale(.96);
      }

      #categoryNav {
        scroll-behavior: smooth;
      }

      @media(max-width:600px) {
        .md69-discovery {
          padding: 14px;
          margin: 12px 0;
        }

        .md69-discovery-title {
          font-size: 19px;
        }

        .md69-feed-tab {
          padding: 9px 13px;
        }
      }
    `;

    document.head.appendChild(style);

    /* ======================================
       2. DISCOVERY SECTION
    ====================================== */

    const discovery = document.createElement("section");

    discovery.className = "md69-discovery";

    discovery.innerHTML = `
      <div class="md69-discovery-top">

        <div>
          <span class="md69-discovery-label">
            MYDESI69 / DISCOVER
          </span>

          <h2 class="md69-discovery-title">
            Explore Videos
          </h2>

          <div class="md69-discovery-subtitle">
            Discover the latest collection
          </div>
        </div>

        <div class="md69-discovery-icon">
          ▶
        </div>

      </div>

      <div class="md69-feed-tabs">

        <button type="button"
          class="md69-feed-tab"
          data-md69-sort="latest">
          ✨ Latest
        </button>

        <button type="button"
          class="md69-feed-tab"
          data-md69-sort="popular">
          🔥 Trending
        </button>

        <button type="button"
          class="md69-feed-tab"
          data-md69-sort="liked">
          ♥ Most Liked
        </button>

      </div>
    `;

    categoryNav.parentNode.insertBefore(
      discovery,
      categoryNav
    );

    /* ======================================
       3. BUTTON ACTIVE STATE
    ====================================== */

    const buttons = discovery.querySelectorAll(
      "[data-md69-sort]"
    );

    function updateActiveButton(value) {

      buttons.forEach(button => {

        const active =
          button.dataset.md69Sort === value;

        button.classList.toggle(
          "active",
          active
        );

        button.setAttribute(
          "aria-pressed",
          String(active)
        );

      });

    }

    /* ======================================
       4. EXISTING SORTING INTEGRATION
    ====================================== */

    discovery.addEventListener("click", event => {

      const button = event.target.closest(
        "[data-md69-sort]"
      );

      if (!button) return;

      const selectedSort =
        button.dataset.md69Sort;

      if (
        !["latest", "popular", "liked"].includes(
          selectedSort
        )
      ) return;

      try {

        // Existing variables from index.html
        sort = selectedSort;
        currentPage = 1;

        updateActiveButton(selectedSort);

        // Existing catalogue renderer
        render();

        // Scroll to video collection
        grid.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      } catch (error) {

        console.error(
          "MyDesi69 navigation error:",
          error
        );

      }

    });

    /* ======================================
       5. INITIAL ACTIVE BUTTON
    ====================================== */

    updateActiveButton(sort);

  }

  /* ======================================
     6. PAGE INITIALIZATION
  ====================================== */

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initMyDesiHome,
      { once: true }
    );

  } else {

    initMyDesiHome();

  }

})();
