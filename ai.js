
// ai.js: المحادثة والكتابة بالذكاء الاصطناعي (Firebase AI Logic)
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app-check.js";
import { getAI, getGenerativeModel, GoogleAIBackend } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-ai.js";

const SITE_KEY = "ضع-مفتاح-reCAPTCHA-Enterprise-هنا";
const MODEL = "gemini-4-hydrogen"; // غيّره من صفحة Models إذا توقف

const app = initializeApp(firebase.app().options, "ai");
initializeAppCheck(app, { provider: new ReCaptchaEnterpriseProvider(SITE_KEY), isTokenAutoRefreshEnabled: true });
const ai = getAI(app, { backend: new GoogleAIBackend(), useLimitedUseAppCheckTokens: true });

const $ = id => document.getElementById(id);
const level = () => getLevelInfo((state.totalMinutes || 0) / 60).name;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fail = e => { console.error(e); return "تعذر الاتصال بالذكاء الاصطناعي. تحقق من الإنترنت وإعداد App Check."; };

// ===== المحادثة =====
const card = document.querySelector("#speaking .card");
card.querySelector(".source-grid").remove();
$("aiPromptNotice").remove();
card.insertAdjacentHTML("beforeend", `
  <div id="chatLog" style="max-height:45vh; overflow-y:auto;"></div>
  <textarea id="chatInput" placeholder="Type or tap the mic..." style="min-height:55px;"></textarea>
  <div class="btn-group">
    <button class="primary" id="micBtn">🎙️ تكلم</button>
    <button id="sendBtn">إرسال</button>
    <button id="newChatBtn">محادثة جديدة</button>
  </div>`);

let chat = null;
function newChat() {
  chat = getGenerativeModel(ai, {
    model: MODEL,
    systemInstruction: `You are a friendly English conversation partner for a ${level()} learner. Reply in simple English with one short question. If the learner made a mistake, first add one short correction in Arabic on its own line starting with "تصحيح:".`
  }).startChat();
  $("chatLog").textContent = "";
}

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
  if (!chat) newChat();
  bubble(text, true);
  $("chatInput").value = "";
  $("sendBtn").disabled = true;
  const out = bubble("...");
  try {
    const reply = (await chat.sendMessage(text)).response.text();
    out.textContent = reply;
    // يقرأ الأسطر الإنجليزية فقط
    speakText(reply.split("\n").filter(l => !/[\u0600-\u06FF]/.test(l)).join(" ").trim() || "OK");
  } catch (e) {
    out.textContent = fail(e);
    $("chatInput").value = text;
  }
  $("sendBtn").disabled = false;
}

$("sendBtn").onclick = send;
$("newChatBtn").onclick = () => { speechSynthesis?.cancel(); newChat(); };
$("micBtn").onclick = () => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return alert("الميكروفون غير مدعوم في هذا المتصفح. جرّب Chrome أو اكتب ردك.");
  window.speechSynthesis?.cancel();
  const rec = new SR();
  rec.lang = "en-US";
  rec.onstart = () => $("micBtn").textContent = "👂 أسمعك...";
  rec.onend = () => $("micBtn").textContent = "🎙️ تكلم";
  rec.onerror = () => alert("لم أسمعك. تأكد من إذن الميكروفون.");
  rec.onresult = e => { $("chatInput").value = e.results[0][0].transcript; send(); };
  rec.start();
};

// ===== الكتابة =====
const writer = getGenerativeModel(ai, {
  model: MODEL,
  generationConfig: { responseMimeType: "application/json" }
});
const saveBtn = document.querySelector("#writing .btn-group button.primary[onclick^='checkAndSave']");

window.checkAndSaveWriting = async () => {
  const raw = $("writingArea").value.trim();
  const box = $("writingFeedback");
  box.style.display = "block";
  if (!raw) { box.textContent = "اكتب جملة واحدة على الأقل أولاً."; return; }
  box.textContent = "⏳ جاري التصحيح...";
  saveBtn.disabled = true;
  try {
    const res = await writer.generateContent(
      `You correct English writing for a ${level()} learner. Return JSON: {"improved": string, "notes": [short explanations in Arabic], "tip": one Arabic tip}. Keep the learner's meaning and level. Text:\n${raw}`);
    const r = JSON.parse(res.response.text());
    const words = raw.split(/\s+/).length;
    box.innerHTML = `<strong>عدد الكلمات:</strong> ${words}<br>
      ${(r.notes || []).map(n => "• " + esc(n)).join("<br>") || "✅ لا توجد أخطاء"}
      <div class="en-text">${esc(r.improved)}</div>
      <p>💡 ${esc(r.tip || "")}</p>
      <button id="hearBtn">🔊 استمع</button>`;
    $("hearBtn").onclick = () => speakText(r.improved);
    state.writings = state.writings || [];
    state.writings.unshift({
      date: new Date().toLocaleDateString("ar-SA"), level: level(), words,
      original: esc(raw), improved: esc(r.improved)
    });
    saveState();
    renderWritingArchive();
  } catch (e) {
    box.textContent = fail(e);
  }
  saveBtn.disabled = false;
};
