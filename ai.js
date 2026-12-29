// ai.js: طريقة سريعة ومضمونة (نسخ الأمر الجاهز + فتح Gemini أو ChatGPT بضغطة زر)
(() => {
  const $ = id => document.getElementById(id);
  const level = () => getLevelInfo((state.totalMinutes || 0) / 60).name;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  async function copyAndOpen(promptText, target) {
    try {
      await navigator.clipboard.writeText(promptText);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = promptText;
      document.body.append(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    const url = target === "gemini" ? "https://gemini.google.com/app" : "https://chatgpt.com/";
    window.open(url, "_blank");
  }

  // ===== 1. المحادثة =====
  const speakCard = document.querySelector("#speaking .card");
  if (speakCard) {
    const grid = speakCard.querySelector(".source-grid");
    if (grid) grid.remove();
    const notice = $("aiPromptNotice");
    if (notice) notice.remove();

    speakCard.insertAdjacentHTML("beforeend", `
      <div class="source-card" style="margin-top:10px;">
        <h4>جلسة محادثة سريعة (مستواك: <span id="aiLevelTag">${level()}</span>)</h4>
        <p style="font-size:0.8rem; color:var(--muted); margin:6px 0 10px;">
          اضغط على أحد الزرين لنسخ أمر الجلسة تلقائياً ثم افتح المحادثة واعمل لصق.
        </p>
        <div class="btn-group">
          <button class="primary" id="openSpeakGemini">🤖 نسخ وفتح Gemini</button>
          <button id="openSpeakGPT">💬 نسخ وفتح ChatGPT</button>
        </div>
        <div id="speakCopyDone" style="font-size:0.78rem; color:var(--accent); margin-top:8px;"></div>
      </div>
    `);

    const getSpeakPrompt = () =>
      `Act as a friendly English conversation partner for a ${level()} learner. Ask me one short question at a time. Wait for my reply. If I make a mistake, first give one brief correction in Arabic starting with "تصحيح:", then continue in simple English.`;

    $("openSpeakGemini").onclick = () => {
      copyAndOpen(getSpeakPrompt(), "gemini");
      $("speakCopyDone").textContent = "✅ تم النسخ! اعمل لصق في Gemini وابدأ الكلام.";
    };
    $("openSpeakGPT").onclick = () => {
      copyAndOpen(getSpeakPrompt(), "chatgpt");
      $("speakCopyDone").textContent = "✅ تم النسخ! اعمل لصق في ChatGPT وابدأ الكلام.";
    };
  }

  // ===== 2. الكتابة =====
  const writeBtnGroup = document.querySelector("#writing .btn-group");
  if (writeBtnGroup) {
    writeBtnGroup.insertAdjacentHTML("afterend", `
      <div class="btn-group" style="margin-top:8px;">
        <button id="correctWriteGemini">🤖 تصحيح الفقرة في Gemini</button>
        <button id="correctWriteGPT">💬 تصحيح الفقرة في ChatGPT</button>
      </div>
      <div id="writeCopyDone" style="font-size:0.78rem; color:var(--accent); margin-top:6px;"></div>
    `);

    const getWritePrompt = () => {
      const raw = $("writingArea")?.value.trim() || "";
      if (!raw) return null;
      return `Correct my English writing for a ${level()} learner. Keep my meaning and level. List the mistakes briefly in Arabic, then give the improved version, and one short tip.\n\nText:\n${raw}`;
    };

    $("correctWriteGemini").onclick = () => {
      const p = getWritePrompt();
      if (!p) return alert("اكتب جملة واحدة على الأقل أولاً.");
      copyAndOpen(p, "gemini");
      $("writeCopyDone").textContent = "✅ تم نسخ الفقرة وأمر التصحيح! اعمل لصق في Gemini.";
    };
    $("correctWriteGPT").onclick = () => {
      const p = getWritePrompt();
      if (!p) return alert("اكتب جملة واحدة على الأقل أولاً.");
      copyAndOpen(p, "chatgpt");
      $("writeCopyDone").textContent = "✅ تم نسخ الفقرة وأمر التصحيح! اعمل لصق في ChatGPT.";
    };
  }
})();
