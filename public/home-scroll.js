
/* ==========================================
   MYDESI69 - SMART SCROLL NAVIGATION
   Back to Top + Reading Progress
========================================== */

(() => {
  "use strict";

  function init() {
    if (document.getElementById("md69ScrollTop")) return;

    const style = document.createElement("style");

    style.textContent = `
      #md69ScrollProgress {
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        z-index: 100000;
        background: linear-gradient(90deg,#f05b91,#9565db);
        pointer-events: none;
      }

      #md69ScrollTop {
        position: fixed;
        right: 19px;
        bottom: 24px;
        z-index: 99999;
        width: 47px;
        height: 47px;
        display: grid;
        place-items: center;
        border: 1px solid #ffffff30;
        border-radius: 14px;
        background: linear-gradient(135deg,#ef5b91,#925bd0);
        color: white;
        font-size: 23px;
        font-weight: 900;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transform: translateY(12px);
        transition: .25s ease;
        box-shadow: 0 8px 25px #0007;
      }

      #md69ScrollTop.visible {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
      }

      #md69ScrollTop:active {
        transform: scale(.92);
      }

      @media(max-width:600px) {
        #md69ScrollTop {
          right: 13px;
          bottom: 19px;
          width: 43px;
          height: 43px;
        }
      }

      @media(prefers-reduced-motion:reduce) {
        #md69ScrollTop {
          transition: none;
        }
      }
    `;

    document.head.appendChild(style);

    const progress = document.createElement("div");
    progress.id = "md69ScrollProgress";

    const button = document.createElement("button");
    button.id = "md69ScrollTop";
    button.type = "button";
    button.innerHTML = "↑";
    button.setAttribute("aria-label", "Back to top");

    document.body.append(progress, button);

    let ticking = false;

    function update() {
      const scrollTop =
        window.scrollY ||
        document.documentElement.scrollTop;

      const scrollHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const percentage = scrollHeight > 0
        ? Math.min(100, Math.max(0,
            (scrollTop / scrollHeight) * 100
          ))
        : 0;

      progress.style.width = percentage + "%";

      button.classList.toggle(
        "visible",
        scrollTop > 350
      );

      ticking = false;
    }

    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });

    window.addEventListener("resize", update, {
      passive: true
    });

    button.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth"
      });
    });

    update();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, {
      once: true
    });
  } else {
    init();
  }

})();
