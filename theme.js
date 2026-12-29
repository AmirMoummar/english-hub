// theme.js: تصميم احترافي + قوائم قابلة للطي + أرشيف كتابات مخفي افتراضياً
(() => {
  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Inter:wght@400;500;600;700&display=swap');

    :root {
      --bg: #0f1318;
      --card: #171c23;
      --card-elevated: #1e252e;
      --border: rgba(255, 255, 255, 0.08);
      --text: #e8edf2;
      --muted: #8b96a5;
      --accent: #3b6f8c;
      --accent-hover: #4a85a6;
      --accent-soft: rgba(59, 111, 140, 0.16);
      --success: #4a6e59;
      --radius: 16px;
      --radius-sm: 10px;
      --shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
    }

    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }

    body {
      background: var(--bg) !important;
      color: var(--text) !important;
      font-family: 'Cairo', 'Inter', system-ui, -apple-system, sans-serif !important;
      margin: 0;
      padding: 14px 14px 90px 14px !important;
      line-height: 1.65;
      -webkit-font-smoothing: antialiased;
    }

    h1, h2, h3, h4 { color: var(--text); font-weight: 700; margin-top: 0; }

    header, .app-header {
      padding: 6px 2px 14px;
      border-bottom: 1px solid var(--border);
      margin-bottom: 14px;
    }

    .card, .source-card {
      background: var(--card) !important;
      border: 1px solid var(--border) !important;
      border-radius: var(--radius) !important;
      padding: 16px !important;
      margin-bottom: 14px !important;
      box-shadow: var(--shadow) !important;
    }

    .source-card {
      background: var(--card-elevated) !important;
      box-shadow: none !important;
    }

    /* الأزرار */
    button, .btn {
      font-family: 'Cairo', 'Inter', sans-serif !important;
      font-weight: 600 !important;
      font-size: 0.88rem !important;
      padding: 10px 16px !important;
      border-radius: var(--radius-sm) !important;
      border: 1px solid var(--border) !important;
      background: var(--card-elevated) !important;
      color: var(--text) !important;
      cursor: pointer;
      transition: all 0.16s ease !important;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
    }
    button:active { transform: scale(0.97) !important; }
    button.primary {
      background: var(--accent) !important;
      border-color: rgba(255, 255, 255, 0.12) !important;
      color: #fff !important;
    }
    button.primary:hover { background: var(--accent-hover) !important; }
    button:disabled { opacity: 0.5 !important; cursor: not-allowed; }

    .btn-group { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }

    /* حقول الإدخال */
    textarea, input[type="text"], input[type="password"], input[type="number"], select {
      font-family: 'Cairo', 'Inter', sans-serif !important;
      background: var(--bg) !important;
      color: var(--text) !important;
      border: 1px solid var(--border) !important;
      border-radius: var(--radius-sm) !important;
      padding: 11px 12px !important;
      font-size: 0.92rem !important;
      width: 100%;
      outline: none;
    }
    textarea:focus, input:focus, select:focus {
      border-color: var(--accent) !important;
      box-shadow: 0 0 0 3px var(--accent-soft) !important;
    }

    .en-text {
      font-family: 'Inter', 'Cairo', sans-serif !important;
      direction: ltr;
      text-align: left;
      background: rgba(15, 19, 24, 0.7) !important;
      border: 1px solid var(--border) !important;
      border-radius: 12px !important;
      padding: 10px 14px !important;
      font-size: 0.94rem !important;
      line-height: 1.55 !important;
      color: #f0f4f8 !important;
    }

    /* شريط التنقل السفلي */
    nav, .tabs, .tab-bar {
      position: fixed !important;
      bottom: 0 !important; left: 0 !important; right: 0 !important;
      z-index: 999 !important;
      display: flex !important;
      justify-content: space-around !important;
      align-items: center !important;
      background: rgba(23, 28, 35, 0.94) !important;
      backdrop-filter: blur(12px) !important;
      -webkit-backdrop-filter: blur(12px) !important;
      border-top: 1px solid var(--border) !important;
      padding: 8px 6px calc(8px + env(safe-area-inset-bottom)) 6px !important;
      margin: 0 !important;
      gap: 4px !important;
    }
    nav button, .tabs button, .tab-bar button, .tab-btn {
      flex: 1 !important;
      padding: 8px 4px !important;
      font-size: 0.76rem !important;
      background: transparent !important;
      border: none !important;
      border-radius: 10px !important;
      color: var(--muted) !important;
    }
    nav button.active, .tabs button.active, .tab-bar button.active, .tab-btn.active {
      background: var(--accent-soft) !important;
      color: #dcebf5 !important;
    }

    /* أشرطة القوائم القابلة للطي (Accordion) */
    .eh-accordion-toggle {
      width: 100%;
      justify-content: space-between !important;
      background: var(--card-elevated) !important;
      border: 1px solid var(--border) !important;
      border-radius: 12px !important;
      padding: 12px 14px !important;
      margin: 8px 0 0 0 !important;
      font-size: 0.9rem !important;
      color: var(--text) !important;
    }
    .eh-accordion-toggle .eh-arrow {
      font-size: 0.78rem;
      color: var(--muted);
      transition: transform 0.2s ease;
    }
    .eh-accordion-toggle.open .eh-arrow {
      transform: rotate(180deg);
    }
    .eh-accordion-body {
      display: none;
      margin-top: 10px;
      animation: ehFadeIn 0.2s ease;
    }
    .eh-accordion-body.open {
      display: block;
    }

    @keyframes ehFadeIn {
      from { opacity: 0; transform: translateY(-4px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* شريط التقدم */
    .progress-bar, .level-bar {
      height: 10px !important;
      background: var(--bg) !important;
      border-radius: 999px !important;
      overflow: hidden !important;
      border: 1px solid var(--border) !important;
    }
    .progress-fill, .level-fill {
      background: linear-gradient(90deg, var(--accent), var(--success)) !important;
      border-radius: 999px !important;
      transition: width 0.5s ease !important;
    }

    #writingFeedback, .feedback-box {
      background: var(--card-elevated) !important;
      border: 1px solid var(--border) !important;
      border-right: 4px solid var(--accent) !important;
      border-radius: 12px !important;
      padding: 12px 14px !important;
      margin-top: 12px !important;
      font-size: 0.88rem !important;
    }
  `;

  const style = document.createElement("style");
  style.id = "english-hub-pro-theme";
  style.textContent = css;
  document.head.appendChild(style);

  // ===== دالة تحويل أي عنصر إلى قائمة قابلة للطي =====
  function makeCollapsible(element, titleText, startOpen = false) {
    if (!element || element.dataset.ehCollapsed) return;
    element.dataset.ehCollapsed = "1";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "eh-accordion-toggle" + (startOpen ? " open" : "");
    btn.innerHTML = `<span>${titleText}</span><span class="eh-arrow">▼</span>`;

    const body = document.createElement("div");
    body.className = "eh-accordion-body" + (startOpen ? " open" : "");

    element.parentNode.insertBefore(btn, element);
    element.parentNode.insertBefore(body, element);
    body.appendChild(element);

    btn.addEventListener("click", () => {
      const isOpen = body.classList.toggle("open");
      btn.classList.toggle("open", isOpen);
    });
  }

  // ===== تطبيق الطيّ التلقائي بعد تحميل الصفحة =====
  function applyCollapsibles() {
    // 1. إخفاء أرشيف الكتابات افتراضياً داخل قائمة قابلة للفتح
    const archiveSelectors = [
      "#writingArchive",
      "#writingsList",
      "#writingHistory",
      ".writing-archive"
    ];
    let archiveEl = null;
    for (const sel of archiveSelectors) {
      const found = document.querySelector(sel);
      if (found) { archiveEl = found; break; }
    }
    if (archiveEl) {
      makeCollapsible(archiveEl, "📚 أرشيف كتاباتي (اضغط للعرض / الإخفاء)", false);
    } else {
      // بحث بديل بالعنوان داخل تبويب الكتابة إذا كان له ID مختلف
      const writingTab = document.getElementById("writing");
      if (writingTab) {
        const cards = writingTab.querySelectorAll(".card");
        cards.forEach(c => {
          const txt = c.textContent || "";
          if (txt.includes("أرشيف") || txt.includes("كتابات") && !c.querySelector("textarea")) {
            makeCollapsible(c, "📚 أرشيف كتاباتي (اضغط للعرض / الإخفاء)", false);
          }
        });
      }
    }

    // 2. طيّ البطاقات الإضافية داخل التبويبات حتى لا تكون الواجهة مزدحمة
    document.querySelectorAll(".source-grid").forEach(grid => {
      makeCollapsible(grid, "📂 عرض المصادر والروابط", false);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyCollapsibles);
  } else {
    setTimeout(applyCollapsibles, 150);
  }
})();
