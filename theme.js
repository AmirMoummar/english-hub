// theme.js: مظهر جديد (لكل مهارة لون + خط الرحلة A1 → C1)
(() => {
  const font = document.createElement("link");
  font.rel = "stylesheet";
  font.href = "https://fonts.googleapis.com/css2?family=Readex+Pro:wght@300;500;700&display=swap";
  document.head.append(font);

  document.head.insertAdjacentHTML("beforeend", `<style>
  :root{--bg:#f3f5fb;--card:#fff;--card-hover:#eef0f8;--text:#1c2340;--muted:#626a85;--border:#dfe3f0;--accent:#0b7f79;--soft:#f7f8fd}
  @media (prefers-color-scheme:dark){:root{--bg:#12162b;--card:#1b2140;--card-hover:#262d52;--text:#eef0fa;--muted:#a3a9c6;--border:#2e365f;--soft:#161b36}}
  body[data-tab=reading]{--accent:#a86800}
  body[data-tab=speaking]{--accent:#c94a3d}
  body[data-tab=writing]{--accent:#6b4fd8}
  body[data-tab=log]{--accent:#2863c4}
  *{font-family:"Readex Pro",system-ui,sans-serif}
  header{background:var(--accent);color:#fff;border:0;border-radius:6px 6px 28px 28px;padding:18px;transition:background .3s}
  header .sub-rule,header .sync-status{color:#fff!important}
  header h1{font-size:1.15rem}
  .badge{background:#fff;color:#1c2340;border:0}
  .timer-bar{border-radius:40px;padding:8px 16px}
  .timer-display,.source-card h4,.sync-status{color:var(--accent)}
  .card,.mini-stat-box{border-radius:20px;border:0;box-shadow:0 2px 0 var(--border)}
  .card .section-head h3{font-size:1.15rem;font-weight:700}
  .source-card,.feedback-box,.archive-item{background:var(--soft);border-radius:14px}
  .source-card{border-top:4px solid var(--accent)}
  .en-text,textarea{background:var(--card);color:var(--text);border-radius:12px}
  button,.btn-link{border-radius:30px}
  .progress-bar{background:var(--border);height:10px}
  button.danger{color:#c9362c}
  :focus-visible{outline:3px solid var(--accent);outline-offset:2px}
  .bottom-nav{background:var(--card);border-color:var(--border)}
  .bottom-nav button.active{color:var(--accent)}
  .bottom-nav button.active .icon{background:var(--accent);border-radius:20px;padding:4px 14px}
  #journey{display:flex;margin:0 6px 14px;direction:ltr}
  #journey div{flex:1;text-align:center;font-size:.75rem;color:var(--muted);position:relative;padding-top:24px}
  #journey div:before{content:"";position:absolute;top:8px;left:-50%;width:100%;height:4px;background:var(--border)}
  #journey div:first-child:before{display:none}
  #journey div:after{content:"";position:absolute;top:2px;left:calc(50% - 8px);width:16px;height:16px;border-radius:50%;background:var(--card);border:3px solid var(--border);box-sizing:border-box}
  #journey .done:before,#journey .now:before{background:var(--accent)}
  #journey .done:after{background:var(--accent);border-color:var(--accent)}
  #journey .now:after{border:5px solid var(--accent);transform:scale(1.3)}
  #journey .now{color:var(--text);font-weight:700}
  </style>`);

  document.querySelector("header").insertAdjacentHTML("afterend", `<div id="journey" aria-label="رحلة المستويات"></div>`);

  function drawJourney() {
    const now = getLevelInfo((state.totalMinutes || 0) / 60).name;
    const all = ["A1", "A2", "B1", "B2", "C1"];
    const at = (state.totalMinutes || 0) / 60 >= 700 ? 4 : all.indexOf(now);
    document.getElementById("journey").innerHTML = all.map((l, i) =>
      `<div class="${i < at ? "done" : i === at ? "now" : ""}">${l}</div>`).join("");
  }

  const oldRender = window.renderUI;
  window.renderUI = () => { oldRender(); drawJourney(); };
  const oldSwitch = window.switchTab;
  window.switchTab = (id, btn) => { document.body.dataset.tab = id; oldSwitch(id, btn); };
  document.body.dataset.tab = "listening";
  drawJourney();
})();
