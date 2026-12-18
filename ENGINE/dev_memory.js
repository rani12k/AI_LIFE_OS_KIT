const fs = require("fs");
const path = require("path");

const BASE_DIR = "G:\\האחסון שלי\\AI_LIFE_OS_KIT"; const getMemPath = (ns) => path.join(BASE_DIR, ns === "chat" ? "CHAT_MEMORY.json" : "DEV_MEMORY.json");
const STOP_WORDS = new Set(["מה", "זה", "של", "על", "עם", "את", "אני", "רוצה", "תעשה", "בבקשה", "איך", "למה", "הוא", "היא", "קובץ", "תמונה", "מסך", "צילום"]);

function loadTopics(ns = "dev") {
  try {
    if (!fs.existsSync(getMemPath(ns))) return [];
    const data = JSON.parse(fs.readFileSync(getMemPath(ns), "utf8"));
    return Array.isArray(data) ? data : [];
  } catch { return []; }
}

function saveTopics(list, ns = "dev") {
  fs.writeFileSync(getMemPath(ns), JSON.stringify(list.slice(0, 15), null, 2), "utf8");
}

function extractKeywords(text) {
  return [...new Set(
    String(text || "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s_-]/gu, " ")
      .split(/\s+/)
      .filter(w => w.length > 2 && !STOP_WORDS.has(w))
  )];
}

function getRelevantContexts(prompt, currentHistory = [], ns = "dev", lockedTopic = "") {
  const topics = loadTopics(ns).filter(t => t.status !== "ארכיון");
  if (!topics.length) return "";
  const qWords = extractKeywords(prompt + " " + currentHistory.map(h => h.text).join(" "));
  if (lockedTopic) { const exact = topics.filter(t => t.topic === lockedTopic); if (exact.length) return "\n--- הקשר נעול לפרויקט [" + lockedTopic + "] ---\n• " + exact[0].summary + "\n"; } if (!qWords.length) return "";

  const scored = topics.map(t => {
    const tWords = new Set([...(t.keywords || []), ...extractKeywords(t.topic + " " + t.summary)]);
    const overlap = qWords.filter(w => tWords.has(w)).length;
    return { t, score: overlap };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);

  if (!scored.length) return "";
  return "\n--- הקשרים קודמים רלוונטיים מהמערכת (זיכרון נושאי מזוקק) ---\n" +
    scored.map(x => `• נושא [${x.t.topic}] (עודכן ${x.t.updatedAt}): ${x.t.summary}`).join("\n") + "\n";
}

function upsertTopicMemory(prompt, summary, appliedFiles = [], ns = "dev") {
  const cleanP = String(prompt || "").trim();
  const cleanS = String(summary || "").trim();
  // סינון זבל: התעלמות מהודעות בדיקה קצרות או שאלות סרק ללא תוכן מהותי
  if (cleanP.length < 6 && !appliedFiles.length) return;
  if (/^(בדיקה|טסט|היי|שלום|מה המצב|מה זה הקובץ הזה)\??$/i.test(cleanP) && !appliedFiles.length) return;

  const topics = loadTopics(ns).filter(t => t.status !== "ארכיון");
  const newWords = extractKeywords(cleanP + " " + cleanS + " " + appliedFiles.join(" "));
  if (!newWords.length) return;

  // בדיקת התאמה לנושא קיים לצורך איחוד ומניעת כפילויות
  let bestIdx = -1, bestOverlap = 0;
  topics.forEach((t, idx) => {
    const existing = new Set(t.keywords || []);
    const overlap = newWords.filter(w => existing.has(w)).length;
    if (overlap >= 2 && overlap > bestOverlap) {
      bestOverlap = overlap;
      bestIdx = idx;
    }
  });

  const now = new Date().toLocaleDateString("he-IL");
  const compactSummary = cleanS.replace(/\s+/g, " ").slice(0, 420) + (appliedFiles.length ? ` [קבצים: ${appliedFiles.join(", ")}]` : "");

  if (bestIdx !== -1) {
    const old = topics[bestIdx];
    const mergedKeywords = [...new Set([...(old.keywords || []), ...newWords])].slice(0, 20);
    // איחוד התמצית הישנה והחדשה ללא כפילות טקסט
    const combined = old.summary.includes(compactSummary.slice(0, 40))
      ? compactSummary
      : `${old.summary.slice(0, 140)} | עדכון: ${compactSummary}`;
    topics.splice(bestIdx, 1);
    topics.unshift({ topic: old.topic, keywords: mergedKeywords, summary: combined.slice(0, 550), updatedAt: now, status: "פעיל" });
  } else {
    const title = cleanP.slice(0, 42);
    topics.unshift({ topic: title, keywords: newWords.slice(0, 20), summary: compactSummary, updatedAt: now, status: "פעיל" });
  }

  saveTopics(topics, ns);
}

module.exports = { getRelevantContexts, upsertTopicMemory, loadTopics };