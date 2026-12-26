/* =========================================================
   main.js - 共用互動
   ---------------------------------------------------------
   1. 導覽列：標記目前頁
   2. 頁尾年份
   3. Scroll Reveal 動畫

   卡片、時間軸等內容自 2026-12 起由建置流程直接寫進 HTML
   （scripts/lib/render-data.mjs），這裡只做加分的互動：
   沒有 JavaScript 時，內容、選單與連結都照常可用。
   ========================================================= */

(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* =====================================================
     1. 導覽列：目前頁
     ===================================================== */
  // 不在主選單的頁面，標示它所屬的那一項。
  const PARENT_PAGE = {
    "research.html": "projects.html",
    "yolo-system.html": "projects.html",
    "resume.html": "about.html",
    "articles.html": "about.html"
  };

  function initNav() {
    const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    const parent = PARENT_PAGE[path] || (/\/articles\//.test(location.pathname) ? "about.html" : "");
    $$(".nav__link").forEach(a => {
      const href = (a.getAttribute("href") || "").toLowerCase().replace("../", "");
      if (href === path) {
        a.classList.add("is-active");
        a.setAttribute("aria-current", "page");
      } else if (href === parent) {
        a.classList.add("is-active");
      }
    });
  }

  /* =====================================================
     2. 頁尾年份
     ===================================================== */
  function initFooter() {
    const y = $('[data-render="footer-year"]');
    if (y) y.textContent = new Date().getFullYear();
  }

  /* =====================================================
     3. Scroll Reveal：IntersectionObserver
     ---------------------------------------------------------
     內容預設就看得見。只有載入當下還在畫面下方的元素會先收起來
     （is-armed），捲到時淡入；播完移除 class，把 transition 還給
     卡片自己的 hover。腳本沒跑或使用者要求減少動態時，什麼都不藏。
     ===================================================== */
  function initReveal() {
    if (!("IntersectionObserver" in window)) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        io.unobserve(el);
        el.classList.add("is-visible");
        setTimeout(() => el.classList.remove("is-armed", "is-visible"), 750);
      });
    }, { threshold: 0.12 });

    const items = $$(".reveal").filter(el => el.getBoundingClientRect().top >= window.innerHeight);
    items.forEach(el => {
      el.classList.add("is-armed");
      io.observe(el);
    });

    // 列印時一次顯示全部，避免印出空白區塊。
    window.addEventListener("beforeprint", () =>
      items.forEach(el => el.classList.remove("is-armed"))
    );
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNav();
    initFooter();
    initReveal();
  });
})();
