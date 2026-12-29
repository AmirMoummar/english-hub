// theme.js: تصميم احترافي عصري لتطبيق English Hub
(() => {
  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Inter:wght@400;500;600;700&display=swap');

    :root {
      --bg: #0f1318;           /* خلفية داكنة هادئة */
      --card: #171c23;         /* لون البطاقات */
      --card-elevated: #1e252e;
      --border: rgba(255, 255, 255, 0.08);
      --text: #e8edf2;         /* أبيض ناعم غير مزعج */
      --muted: #8b96a5;        /* رمادي للنصوص الثانوية */
      --accent: #3b6f8c;       /* أزرق كاتم احترافي */
      --accent-hover: #4a85a6;
      --accent-soft: rgba(59, 111, 140, 0.16);
      --success: #4a6e59;      /* زيتي كاتم للإنجاز */
      --success-text: #a9d1b9;
      --danger: #9e4747;
      --radius: 16px;
      --radius-sm: 10px;
      --shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
    }

    * {
      box-sizing: border-box;
      -webkit-tap-highlight-color: transparent;
    }

    body {
      background: var(--bg) !important;
      color: var(--text) !important;
      font-family: 'Cairo', 'Inter', system-ui, -apple-system, sans-serif !important;
      margin: 0;
      padding: 14px 14px 86px 14px !important; /* مساحة لشريط التنقل السفلي */
      line-height: 1.65;
      -webkit-font-smoothing: antialiased;
    }

    /* العناوين */
    h1, h2, h3, h4 {
      color: var(--text);
      font-weight: 700;
      letter-spacing: -0.01em;
      margin-top: 0;
    }

    header, .app-header {
      padding: 6px 2px 14px;
      border-bottom: 1px solid var(--border);
      margin-bottom: 14px;
    }

    /* البطاقات */
    .card, .source-card {
      background: var(--card) !important;
      border: 1px solid var(--border) !important;
      border-radius: var(--radius) !important;
      padding: 16px !important;
      margin-bottom: 14px !important;
      box-shadow: var(--shadow) !important;
      transition: transform 0.15s ease, border-color 0.2s ease;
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

    button:active {
      transform: scale(0.97) !important;
    }

    button.primary {
      background: var(--accent) !important;
      border-color: rgba(255, 255, 255, 0.12) !important;
      color: #ffffff !important;
    }

    button.primary:hover {
      background: var(--accent-hover) !important;
    }

    button:disabled {
      opacity: 0.5 !important;
      cursor: not-allowed;
    }

    .btn-group {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 10px;
    }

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
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }

    textarea:focus, input:focus, select:focus {
      border-color: var(--accent) !important;
      box-shadow: 0 0 0 3px var(--accent-soft) !important;
    }

    /* النصوص الإنجليزية */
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

    /* شريط التنقل (Tabs) ليصبح شريطاً سفلياً مثل تطبيقات الجوال */
    nav, .tabs, .tab-bar {
      position: fixed !important;
      bottom: 0 !important;
      left: 0 !important;
      right: 0 !important;
      z-index: 999 !important;
      display: flex !important;
      justify-content: space-around !important;
      align-items: center !important;
      background: rgba(23, 28, 35, 0.92) !important;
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
      font-weight: 600 !important;
      background: transparent !important;
      border: none !important;
      border-radius: 10px !important;
      color: var(--muted) !important;
    }

    nav button.active, .tabs button.active, .tab-bar button.active, .tab-btn.active {
      background: var(--accent-soft) !important;
      color: #dcebf5 !important;
    }

    /* شريط التقدم A1 - C1 */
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

    /* صناديق الملاحظات */
    #writingFeedback, .feedback-box {
      background: var(--card-elevated) !important;
      border: 1px solid var(--border) !important;
      border-right: 4px solid var(--accent) !important;
      border-radius: 12px !important;
      padding: 12px 14px !important;
      margin-top: 12px !important;
      font-size: 0.88rem !important;
    }

    /* تحسين شريط التمرير */
    ::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }
    ::-webkit-scrollbar-track {
      background: transparent;
    }
    ::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.14);
      border-radius: 99px;
    }
  `;

  const style = document.createElement("style");
  style.id = "english-hub-pro-theme";
  style.textContent = css;
  document.head.appendChild(style);
})();
