// ai.js: المحادثة والكتابة بالذكاء الاصطناعي (مفتاح محلي في localStorage فقط)
(() => {
  const MODEL = "gemini-2.5-flash";
  const $ = id => document.getElementById(id);
  const level = () => getLevelInfo((state.totalMinutes || 0) / 60).name;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ===== 1. إضافة مربع حفظ المفتاح في تبويب "تقدمي" =====
  const logTab = $("log");
  if (logTab) {
    logTab.insertAdjacentHTML("beforeend", `
      <div class="card">
        <div class="section-head">
          <h3>🤖 مفتاح الذكاء الاصطناعي (Gemini)</h3>
        </div>
        <p style="color:var(--muted); font-size:0.75rem; margin:4px 0 8px;">
          يُحفظ المفتاح على جوالك فقط داخل المتصفح ولا يُرفع على GitHub.
        </p>
        <div style="display:flex; gap:6px;">
          <input id="geminiKeyInput" type="password" placeholder="AIza..." style="flex:1; background:var(--card); color:var(--text); border:1px solid var(--border); border-radius:10px; padding:8px 10px; font-size:0.85rem; direction:ltr;" />
          <button class="primary" id="saveKeyBtn">حفظ</button>
        </div>
        <div id="keyStatus" style="font-size:0.74rem; color:var(--accent); margin-top:6px;"></div>
      </div>
    `);

    const saved = localStorage.getItem("geminiApiKey");
    if (saved) {
      $("geminiKeyInput").value = saved;
      $("keyStatus").textContent = "🟢 المفتاح محفوظ وجاهز للاستخدام.";
    }

    $("saveKeyBtn").onclick = () => {
      const k = $("geminiKeyInput").value.trim();
      if (!k) {
        localStorage.removeItem("geminiApiKey");
        $("keyStatus").textContent = "تم مسح المفتاح.";
      } else {
        localStorage.setItem("geminiApiKey", k);
        $("keyStatus").textContent = "✅ تم حفظ المفتاح محلياً بنجاح!";
      }
    };
  }

  // ===== 2. دالة الاتصال المباشر بـ Gemini API =====
  async function askGemini(promptText, isJson = false) {
    const apiKey = localStorage.getItem("geminiApiKey");
    if (!apiKey) throw new Error("NO_KEY");

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const body = { contents: [{ parts: [{ text: promptText }] }] };
    if (isJson) body.generationConfig = { responseMimeType: "application/json" };

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error?.message || "API Error");
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
  }

  const handleErr = e => {
    if (e.message === "NO_KEY") return "⚠️ أضف مفتاح Gemini أولاً في تبويب «تقدمي» بالأسفل.";
    console.error(e);
    return "تعذر الاتصال بالذكاء الاصطناعي. تأكد من صحة المفتاح والإنترنت.";
  };

  // ===== 3. المحادثة التفاعلية =====
  const card = document.querySelector("#speaking .card");
  if (card) {
    const grid = card.querySelector(".source-grid");
    if (grid) grid.remove();
    const notice = $("aiPromptNotice");
    if (notice) notice.remove();

    card.insertAdjacentHTML("beforeend", `
      <div id="chatLog" style="max-height:45vh; overflow-y:auto; display:flex; flex-direction:column; gap:6px; margin-top:8px;"></div>
      <textarea id="chatInput" placeholder="اكتب ردك أو استخدم مايك الكيبورد..." style="min-height:55px;"></textarea>
      <div class="btn-group">
        <button class="primary" id="sendBtn">إرسال</button>
        <button id="micBtn">🎙️ تكلم</button>
        <button id="newChatBtn">🔄 حوار جديد</button>
      </div>
    `);

    let chatHistory = [];

    function bubble(text, mine) {
      const d = document.createElement("div");
      d.className = "en-text";
      d.dir = "auto";
      d.style.textAlign = "start";
      if (mine) d.style.borderColor = "var(--accent)";
      d.textContent = text;
      $("chatLog").append(d);
      $("chatLog").scrollTop = $("chatLog").scrollHeight;
      return d;
    }

    async function send() {
      const text = $("chatInput").value.trim();
      if (!text || $("sendBtn").disabled) return;
      bubble(text, true);
      chatHistory.push(`Learner: ${text}`);
      $("chatInput").value = "";
      $("sendBtn").disabled = true;
      const out = bubble("...");

      try {
        const prompt = `You are a friendly English conversation partner for a ${level()} learner.
Continue the conversation below. Reply in 1-2 simple English sentences with one short follow-up question.
If the learner made a mistake in their last message, first add one brief Arabic correction on its own line starting with "تصحيح:".

Conversation so far:
${chatHistory.slice(-10).join("\n")}`;

        const reply = await askGemini(prompt);
        out.textContent = reply;
        chatHistory.push(`Partner: ${reply}`);
        // يقرأ الأسطر الإنجليزية فقط
        const engOnly = reply.split("\n").filter(l => !/[\u0600-\u06FF]/.test(l)).join(" ").trim();
        if (engOnly) speakText(engOnly);
      } catch (e) {
        out.textContent = handleErr(e);
        $("chatInput").value = text;
      }
      $("sendBtn").disabled = false;
    }

    $("sendBtn").onclick = send;
    $("newChatBtn").onclick = () => {
      window.speechSynthesis?.cancel();
      chatHistory = [];
      $("chatLog").textContent = "";
    };
    $("micBtn").onclick = () => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) return alert("الميكروفون المباشر غير مدعوم هنا؛ استخدم مايك الكيبورد أو Chrome.");
      window.speechSynthesis?.cancel();
      const rec = new SR();
      rec.lang = "en-US";
      rec.onstart = () => $("micBtn").textContent = "👂 أسمعك...";
      rec.onend = () => $("micBtn").textContent = "🎙️ تكلم";
      rec.onerror = () => alert("لم أسمعك. تأكد من إذن الميكروفون.");
      rec.onresult = e => { $("chatInput").value = e.results[0][0].transcript; send(); };
      rec.start();
    };
  }

  // ===== 4. تصحيح الكتابة بالذكاء الاصطناعي =====
  const saveBtn = document.querySelector("#writing .btn-group button.primary[onclick^='checkAndSave']");
  window.checkAndSaveWriting = async () => {
    const raw = $("writingArea").value.trim();
    const box = $("writingFeedback");
    box.style.display = "block";
    if (!raw) { box.textContent = "اكتب جملة واحدة على الأقل أولاً."; return; }

    box.textContent = "⏳ جاري التصحيح بالذكاء الاصطناعي...";
    if (saveBtn) saveBtn.disabled = true;

    try {
      const rawJson = await askGemini(
        `You correct English writing for a ${level()} learner. Return JSON: {"improved": string, "notes": [short explanations in Arabic], "tip": one Arabic tip}. Keep the learner's meaning and level. Text:\n${raw}`,
        true
      );
      const r = JSON.parse(rawJson);
      const words = raw.split(/\s+/).length;
      box.innerHTML = `<strong>عدد الكلمات:</strong> ${words}<br>
        ${(r.notes || []).map(n => "• " + esc(n)).join("<br>") || "✅ لا توجد أخطاء"}
        <div class="en-text">${esc(r.improved)}</div>
        <p>💡 ${esc(r.tip || "")}</p>
        <button id="hearBtn">🔊 استمع</button>`;
      $("hearBtn").onclick = () => speakText(r.improved);

      state.writings = state.writings || [];
      state.writings.unshift({
        date: new Date().toLocaleDateString("ar-SA"),
        level: level(),
        words,
        original: esc(raw),
        improved: esc(r.improved)
      });
      saveState();
      renderWritingArchive();
    } catch (e) {
      box.textContent = handleErr(e);
    }
    if (saveBtn) saveBtn.disabled = false;
  };
})();
