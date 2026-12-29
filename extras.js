// extras.js: هدف اليوم + ربط موضوع الكتابة + بنك الكلمات والأخطاء + نسخ احتياطي (APK + متصفح)
(() => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ===== 1. ربط "موضوع اليوم" من المحادثة إلى الكتابة =====
  function syncDailyTopicToWriting() {
    const topicEl = $("todayTopicLabel");
    const writeArea = $("writingArea");
    if (!topicEl || !writeArea || $("dailyWriteHint")) return;

    const topic = topicEl.textContent.trim();
    const hint = document.createElement("div");
    hint.id = "dailyWriteHint";
    hint.style.cssText = "font-size:0.8rem; color:var(--muted); margin:6px 0 8px; padding:8px 10px; background:var(--card-elevated); border-radius:10px; border:1px solid var(--border);";
    hint.innerHTML = `✍️ اقتراح كتابة اليوم (3–4 جمل عن): <strong style="color:var(--accent);">${esc(topic)}</strong>`;
    writeArea.parentNode.insertBefore(hint, writeArea);

    const obs = new MutationObserver(() => {
      hint.innerHTML = `✍️ اقتراح كتابة اليوم (3–4 جمل عن): <strong style="color:var(--accent);">${esc(topicEl.textContent.trim())}</strong>`;
    });
    obs.observe(topicEl, { childList: true, characterData: true, subtree: true });
  }

  // ===== 2. بنك المفردات والتصحيحات الشخصية =====
  function initMistakesBank() {
    const writingTab = $("writing");
    if (!writingTab || $("ehVocabBank")) return;

    const STORAGE_KEY = "eh_vocab_bank";
    const loadBank = () => {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
      catch { return []; }
    };
    const saveBank = arr => localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));

    const wrapper = document.createElement("div");
    wrapper.id = "ehVocabBank";
    wrapper.innerHTML = `
      <button type="button" class="eh-accordion-toggle" id="ehVocabToggle">
        <span>📝 بنك كلماتي وتصحيحاتي (<span id="ehVocabCount">0</span>)</span>
        <span class="eh-arrow">▼</span>
      </button>
      <div class="eh-accordion-body" id="ehVocabBody">
        <div class="card" style="margin-top:8px;">
          <input id="ehNewEn" type="text" placeholder="الكلمة أو الجملة الصحيحة بالإنجليزية..." style="margin-bottom:8px; direction:ltr;" />
          <input id="ehNewAr" type="text" placeholder="المعنى أو ملاحظة التصحيح بالعربية..." style="margin-bottom:8px;" />
          <button type="button" class="primary" id="ehAddVocabBtn" style="width:100%;">➕ حفظ في البنك</button>
          <div id="ehVocabList" style="margin-top:12px; display:flex; flex-direction:column; gap:8px;"></div>
        </div>
      </div>
    `;
    writingTab.appendChild(wrapper);

    const toggleBtn = $("ehVocabToggle");
    const body = $("ehVocabBody");
    toggleBtn.onclick = () => {
      const isOpen = body.classList.toggle("open");
      toggleBtn.classList.toggle("open", isOpen);
    };

    function renderBank() {
      const items = loadBank();
      $("ehVocabCount").textContent = items.length;
      const list = $("ehVocabList");
      if (!items.length) {
        list.innerHTML = `<div style="font-size:0.8rem; color:var(--muted); text-align:center;">لا توجد عناصر محفوظة بعد.</div>`;
        return;
      }
      list.innerHTML = items.map((it, idx) => `
        <div style="background:var(--bg); border:1px solid var(--border); border-radius:10px; padding:10px; display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div style="flex:1;">
            <div style="direction:ltr; text-align:left; font-weight:600; font-size:0.9rem;">${esc(it.en)}</div>
            <div style="font-size:0.78rem; color:var(--muted);">${esc(it.ar)}</div>
          </div>
          <div style="display:flex; gap:4px;">
            <button type="button" data-speak="${idx}" title="استمع" style="padding:6px 10px !important;">🔊</button>
            <button type="button" data-del="${idx}" title="حذف" style="padding:6px 10px !important; color:#e08a8a !important;">🗑️</button>
          </div>
        </div>
      `).join("");

      list.querySelectorAll("[data-speak]").forEach(btn => {
        btn.onclick = () => {
          const text = items[btn.dataset.speak]?.en;
          if (!text) return;
          if (typeof speakText === "function") speakText(text);
          else {
            const u = new SpeechSynthesisUtterance(text);
            u.lang = "en-US";
            speechSynthesis.speak(u);
          }
        };
      });
      list.querySelectorAll("[data-del]").forEach(btn => {
        btn.onclick = () => {
          const next = loadBank();
          next.splice(Number(btn.dataset.del), 1);
          saveBank(next);
          renderBank();
        };
      });
    }

    $("ehAddVocabBtn").onclick = () => {
      const en = $("ehNewEn").value.trim();
      const ar = $("ehNewAr").value.trim();
      if (!en) return;
      const items = loadBank();
      items.unshift({ en, ar, date: new Date().toLocaleDateString("ar-SA") });
      saveBank(items);
      $("ehNewEn").value = "";
      $("ehNewAr").value = "";
      renderBank();
    };

    renderBank();
  }

  // ===== 3. زر النسخ الاحتياطي (يعمل في الـ APK والمتصفح) =====
  function initBackupButton() {
    if ($("ehBackupCard")) return;
    const targetTab = $("log") || $("progress") || document.body;

    const card = document.createElement("div");
    card.id = "ehBackupCard";
    card.className = "card";
    card.innerHTML = `
      <h4 style="margin-bottom:6px;">💾 نسخة احتياطية لبياناتك</h4>
      <p style="font-size:0.78rem; color:var(--muted); margin:0 0 10px;">
        ينسخ تقدمك وكتاباتك وبنك مفرداتك لتحفظها في الملاحظات أو الواتساب (ويعمل داخل تطبيق APK).
      </p>
      <div class="btn-group">
        <button type="button" class="primary" id="ehCopyBackupBtn" style="flex:1;">📋 نسخ بياناتي (مضمون في APK)</button>
        <button type="button" id="ehExportBtn">📥 ملف JSON</button>
      </div>
      <div id="ehBackupStatus" style="font-size:0.78rem; color:var(--accent); margin-top:8px;"></div>
    `;
    targetTab.appendChild(card);

    const getBackupText = () => JSON.stringify({
      exportedAt: new Date().toISOString(),
      state: typeof state !== "undefined" ? state : {},
      vocabBank: JSON.parse(localStorage.getItem("eh_vocab_bank") || "[]")
    }, null, 2);

    $("ehCopyBackupBtn").onclick = async () => {
      const text = getBackupText();
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.append(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      $("ehBackupStatus").textContent = "✅ تم نسخ بياناتك بالكامل! الصقها الآن في الملاحظات أو الواتساب لحفظها.";
    };

    $("ehExportBtn").onclick = () => {
      const blob = new Blob([getBackupText()], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `english-hub-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
  }

  function runAll() {
    syncDailyTopicToWriting();
    initMistakesBank();
    initBackupButton();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(runAll, 250));
  } else {
    setTimeout(runAll, 250);
  }
})();
