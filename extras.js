// ===== 3. زر النسخ الاحتياطي (يعمل في الـ APK والمتصفح) =====
  function initBackupButton() {
    const logTab = $("log");
    if (!logTab || $("ehBackupCard")) return;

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
    logTab.appendChild(card);

    const getBackupText = () => JSON.stringify({
      exportedAt: new Date().toISOString(),
      state: typeof state !== "undefined" ? state : {},
      vocabBank: JSON.parse(localStorage.getItem("eh_vocab_bank") || "[]")
    }, null, 2);

    // 1. نسخ للحافظة (مضمون داخل APK)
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

    // 2. تنزيل كملف (يعمل في Chrome)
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
