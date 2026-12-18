const fs=require('fs'),path=require('path');
const R='G:\\\u05d4\u05d0\u05d7\u05e1\u05d5\u05df \u05e9\u05dc\u05d9\\AI_LIFE_OS_KIT';
const dashFile=path.join(R,'ENGINE','dashboard.js');
const tf=path.join(R,'MY_DATA','TASKS_DB.json');
let code=fs.readFileSync(dashFile,'utf8');
fs.writeFileSync(path.join(R,'ENGINE','_TMP','dashboard.js.bak'),code,'utf8');

// 1. Replace top block (ensureFollowUps .. revealLastSuggestions) cleanly
const startIdx=code.indexOf('function ensureFollowUps(');
const endIdx=code.indexOf('function extractDirectSummary(');
if(startIdx===-1||endIdx===-1)throw new Error('Markers not found in top block');

const cleanTop=`function ensureFollowUps(rawText, userPrompt) {
  if (!rawText) return rawText;
  let txt = String(rawText).trim();
  const idxExisting = txt.search(/\\n*###?\\s*(?:💡\\s*)?(?:הצעות המשך|שאלות המשך|אפשרויות המשך)/i);
  if (idxExisting >= 0) {
    const mainPart = txt.slice(0, idxExisting).trim();
    const tailPart = txt.slice(idxExisting).replace(/^\\n*###?[^\\n]+\\n*/i, '').trim();
    const parsed = tailPart.split(/\\n+/).map(l => l.replace(/^\\*\\s*\\[👉\\s*|\\]\\(followup:\\/\\/[^)]+\\)|^[\\s*\\-•\\d.)]+/g, '').trim()).filter(l => l.length > 4 && !/^(?:תרצה|האם תרצה|אם תרצה|איזה כיוון|אשמח).*[?:]$/.test(l));
    if (parsed.length) {
      const items = parsed.slice(0, 4).map(s => '* [👉 ' + s + '](followup://' + encodeURIComponent(s) + ')').join('\\n');
      return mainPart + '\\n\\n### 💡 הצעות המשך (לחץ להמשך שיחה)\\n' + items;
    }
  }
  const tailMatch = txt.match(/\\n\\n((?:אם תרצה|תרצה שא|תרצה ש|האם תרצה|אשמח לעזור|איזה כיוון|תרצה לבדוק|אפשר גם)[\\s\\S]+)$/);
  if (tailMatch) {
    const mainBody = txt.slice(0, tailMatch.index).trim();
    const rawLines = tailMatch[1].split(/\\n+/).map(l => l.replace(/^[\\s*\\-•\\d.)]+/, '').trim()).filter(Boolean);
    const actionLines = rawLines.filter(l => l.length > 6 && !/^(?:אם תרצה|תרצה שא|תרצה ש|האם תרצה|אשמח לעזור|איזה כיוון|תרצה לבדוק).*[?:]$/.test(l));
    const finalLines = actionLines.length ? actionLines : rawLines.filter(l => l.length > 8);
    if (finalLines.length) {
      const items = finalLines.slice(0, 4).map(s => '* [👉 ' + s + '](followup://' + encodeURIComponent(s) + ')').join('\\n');
      return mainBody + '\\n\\n### 💡 הצעות המשך (לחץ להמשך שיחה)\\n' + items;
    }
  }
  const cleanQ = (userPrompt || '').replace(/[?؟!.,]+$/g, '').trim();
  const s1 = cleanQ ? 'הרחב עוד בנושא: ' + cleanQ : 'הרחב עוד על הנושא';
  const s2 = cleanQ ? 'הצג נקודות מפתח ופרטים נוספים לגבי ' + cleanQ : 'הצג נקודות מפתח נוספות';
  const s3 = 'סכם לי את עיקרי הדברים ב-3 נקודות קצרות';
  const block = '\\n\\n### 💡 הצעות המשך (לחץ להמשך שיחה)\\n* [👉 ' + s1 + '](followup://' + encodeURIComponent(s1) + ')\\n* [👉 ' + s2 + '](followup://' + encodeURIComponent(s2) + ')\\n* [👉 ' + s3 + '](followup://' + encodeURIComponent(s3) + ')';
  return txt + block;
}

const apiPost = (url, body) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
function splitFollowUps(text) {
  const rawStr = String(text || '');
  const idxBlock = rawStr.search(/\\n*###?\\s*(?:💡\\s*)?(?:הצעות המשך|שאלות המשך|אפשרויות המשך)/);
  if (idxBlock >= 0) {
    return { mainText: rawStr.slice(0, idxBlock).trim(), sugText: rawStr.slice(idxBlock).trim() };
  }
  return { mainText: rawStr.trim(), sugText: '' };
}
function extractSuggestionItems(sugText) {
  if (!sugText) return [];
  return String(sugText)
    .replace(/^\\n*###?[^\\n]+\\n*/i, '')
    .split(/\\n+/)
    .map(l => {
      const linkMatch = l.match(/\\[👉\\s*([^\\]]+)\\]\\(followup:\\/\\//);
      if (linkMatch) return linkMatch[1].trim();
      return l.replace(/^[\\s*\\-•\\d.)]+/, '').trim();
    })
    .filter(l => l.length > 3 && !/^(?:הצעות המשך|תרצה|האם תרצה|אם תרצה).*[?:]$/.test(l));
}
function setFollowUpPref() {
  const val = document.getElementById('followUpMode')?.value || 'hide';
  localStorage.setItem('lifeos_followup_mode', val);
  refreshChatModes();
}
function revealLastSuggestions(btn) {
  const box = btn.parentElement.querySelector('.sug-box');
  if (box) { box.style.display = 'block'; btn.remove(); }
}
`;

code = code.slice(0, startIdx) + cleanTop + code.slice(endIdx);

// 2. Replace renderBubbleContent so it renders clean clickable AI buttons without duplication
const rStart = code.indexOf('function renderBubbleContent(');
const rEnd = code.indexOf('function refreshChatModes(');
if (rStart !== -1 && rEnd !== -1) {
  const cleanRender = `function renderBubbleContent(el, isLast) {
  const raw = decodeURIComponent(el.dataset.raw || '');
  const q = decodeURIComponent(el.dataset.q || '');
  const body = el.querySelector('.bubble-body');
  if (!raw || !body) return;
  const fMode = el.dataset.fuMode || document.getElementById('followUpMode')?.value || localStorage.getItem('lifeos_followup_mode') || 'hide';
  const { mainText, sugText } = splitFollowUps(raw);
  window.triggerFollowUp = (txt) => { const inp = document.getElementById('taskInput'); if (inp) { inp.value = txt; runTask(); } };
  const baseRendered = renderRichMarkdown(applyResponseMode(mainText, q), 'hide');
  const items = extractSuggestionItems(sugText);
  let sugHtml = '';
  if (fMode === 'show' && items.length) {
    const btns = items.map(s => '<button type="button" onclick="triggerFollowUp(this.dataset.q)" data-q="' + s.replace(/"/g, '&quot;') + '" style="display:block;width:100%;text-align:right;background:#1e293b;color:#93c5fd;border:1px solid #3b82f6;border-radius:8px;padding:7px 12px;margin-top:6px;cursor:pointer;font-size:0.86rem;">💬 ' + s + '</button>').join('');
    sugHtml = '<div class="ai-sug-container" style="margin-top:12px;padding:10px 12px;background:#0f172a;border:1px solid #334155;border-radius:10px;"><div style="font-size:0.82rem;color:#60a5fa;font-weight:bold;margin-bottom:4px;">💡 הצעות המשך (לחץ להמשך שיחה):</div>' + btns + '</div>';
  }
  body.innerHTML = baseRendered + sugHtml;
}
`;
  code = code.slice(0, rStart) + cleanRender + code.slice(rEnd);
}

// 3. Fix runTask pipeline: extract follow-ups BEFORE applyResponseMode, then use renderBubbleContent
code = code.replace(
  /const baseText = formatErgonomicText\(d\.result \|\| d\.error \|\| 'אין תשובה'\); const modeText = \(typeof applyResponseMode === 'function'\) \? applyResponseMode\(baseText, prompt\) : baseText; const rawClean = ensureFollowUps\(modeText, prompt\); const cleanOut = rawClean;/,
  "const baseText = formatErgonomicText(d.result || d.error || 'אין תשובה'); const rawClean = ensureFollowUps(baseText, prompt); const cleanOut = rawClean;"
);
code = code.replace(
  /aiBubble\.querySelector\('\.bubble-body'\)\.innerHTML = renderRichMarkdown\(rawClean, defaultFuMode\);/,
  "renderBubbleContent(aiBubble, true);"
);

// 4. Neutralize legacy generic override block (.controlled-sug-box) at bottom of dashboard.js
code = code.replace(
  /window\.toggleBubbleSuggestions\s*=\s*function\s*\(btn\)\s*\{[\s\S]*?function syncAllBubblesFollowUpMode\(\)\s*\{[\s\S]*?\n\s*\}/,
  `window.toggleBubbleSuggestions = function(btn) {
      var bubble = btn.closest('[data-raw]') || btn.parentElement;
      if (!bubble) return;
      var cur = bubble.dataset.fuMode || 'hide';
      var next = cur === 'hide' ? 'show' : 'hide';
      bubble.dataset.fuMode = next;
      btn.textContent = next === 'show' ? '🚫 הסתר הצעת המשך' : '💬 כלול הצעת המשך';
      if (typeof renderBubbleContent === 'function') renderBubbleContent(bubble, true);
    };
    function syncAllBubblesFollowUpMode() {
      var mode = (document.getElementById('followUpMode') && document.getElementById('followUpMode').value) || localStorage.getItem('lifeos_followup_mode') || 'hide';
      document.querySelectorAll('.ai-bubble-raw').forEach(function(b, idx, arr) {
        b.dataset.fuMode = mode;
        var btn = b.querySelector('button[onclick*="toggleBubble"]');
        if (btn) btn.textContent = mode === 'show' ? '🚫 הסתר הצעת המשך' : '💬 כלול הצעת המשך';
        if (typeof renderBubbleContent === 'function') renderBubbleContent(b, idx === arr.length - 1);
      });
    }`
);

fs.writeFileSync(dashFile, code, 'utf8');

// 5. Mark task completed in TASKS_DB.json
try {
  let db = JSON.parse(fs.readFileSync(tf, 'utf8'));
  const list = Array.isArray(db) ? db : (db.tasks || []);
  for (let i = list.length - 1; i >= 0; i--) {
    if (list[i].status === 'in_progress') {
      list[i].status = 'completed';
      list[i].completedAt = new Date().toISOString();
      break;
    }
  }
  fs.writeFileSync(tf, JSON.stringify(db, null, 2), 'utf8');
} catch (e) {}
console.log('PATCH_APPLIED_SUCCESSFULLY');