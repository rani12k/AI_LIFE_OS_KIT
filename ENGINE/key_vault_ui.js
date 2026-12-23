window.openKeyVaultModal = async function() {
  document.getElementById("gSide")?.classList.remove("open");
  if (window.closeGModal) window.closeGModal();
  document.getElementById("gMTit").textContent = "🔐 כספת וניהול מפתחות (Key Vault)";
  const b = document.getElementById("gMBody");
  b.innerHTML = '<div style="padding:16px;color:#94a3b8;">טוען נתוני כספת...</div>';
  document.getElementById("gMod")?.classList.add("open");

  const getIssuerUrl = (k) => {
    if (/GEMINI/i.test(k)) return "https://google.com";
    if (/GITHUB/i.test(k)) return "https://github.com";
    if (/OPENAI/i.test(k)) return "https://openai.com";
    if (/GROQ/i.test(k)) return "https://groq.com";
    if (/ANTHROPIC|CLAUDE/i.test(k)) return "https://anthropic.com";
    return "https://google.com";
  };

  const draw = (items) => {
    b.innerHTML = '<div style="max-width:860px;margin:0 auto;display:flex;flex-direction:column;gap:12px;">' +
      '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:12px 16px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">' +
        '<span style="font-size:0.88rem;color:#cbd5e1;">ניהול ממוסך של מפתחות API, תאריכי הפקה ומיקומי הטמעה</span>' +
        '<button type="button" class="g-btn" style="background:#2563eb;border-color:#2563eb;color:#fff;" onclick="window.rotKv(\'\',\'\',\'מחשב מקומי + Render Cloud\')">➕ הוסף מפתח חדש</button>' +
      '</div>' +
      items.map(it => {
        const badge = it.needsRotation
          ? '<span style="font-size:0.75rem;padding:2px 8px;border-radius:999px;background:rgba(239,68,68,0.2);color:#fca5a5;">⚠️ דורש רענון</span>'
          : '<span style="font-size:0.75rem;padding:2px 8px;border-radius:999px;background:rgba(16,185,129,0.2);color:#6ee7b7;">✅ תקין (' + it.daysOld + ' ימים)</span>';
        const safeP = (it.purpose || '').replace(/'/g, '');
        const safeW = (it.whereUsed || '').replace(/'/g, '');
        return '<div style="background:#1e293b;border:1px solid ' + (it.needsRotation ? '#ef4444' : '#334155') + ';border-radius:12px;padding:14px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">' +
          '<div style="min-width:220px;flex:1;">' +
            '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
              '<strong style="color:#f8fafc;font-size:0.96rem;">' + it.keyName + '</strong>' +
              '<code style="background:#0f172a;padding:2px 8px;border-radius:6px;color:#38bdf8;font-size:0.82rem;direction:ltr;">' + it.fingerprint + '</code>' +
              badge +
            '</div>' +
            '<div style="font-size:0.82rem;color:#cbd5e1;margin-top:6px;line-height:1.5;"><b>ייעוד:</b> ' + it.purpose + ' &nbsp;|&nbsp; <b>מיקום:</b> ' + it.whereUsed + ' &nbsp;|&nbsp; <b>תאריך הפקה:</b> ' + it.rotatedAt + '</div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '<a href="' + getIssuerUrl(it.keyName) + '" target="_blank" rel="noopener" class="g-btn" style="background:#1d4ed8;border-color:#1d4ed8;color:#fff;">🔗 הפק אצל הספק</a>' +
            '<button type="button" class="g-btn" style="background:#0f766e;border-color:#0f766e;color:#fff;" onclick="window.rotKv(\'' + it.keyName + '\',\'' + safeP + '\',\'' + safeW + '\')">🔄 עדכן מפתח</button>' +
          '</div>' +
        '</div>';
      }).join('') +
      '<div id="kvBox" style="display:none;background:#0b1120;border:1px solid #3b82f6;border-radius:12px;padding:14px;flex-direction:column;gap:8px;">' +
        '<strong id="kvT" style="color:#60a5fa;"></strong>' +
        '<input id="kvN" placeholder="שם משתנה (למשל: OPENAI_API_KEY)" style="padding:8px 10px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;direction:ltr;">' +
        '<input id="kvV" type="password" placeholder="הדבק מפתח חדש (יישמר ממוסך)..." style="padding:8px 10px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;direction:ltr;">' +
        '<input id="kvP" placeholder="ייעוד המפתח" style="padding:8px 10px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;">' +
        '<input id="kvW" placeholder="מיקום הטמעה (למשל: מחשב מקומי + Render)" style="padding:8px 10px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;">' +
        '<div style="display:flex;gap:8px;">' +
          '<button type="button" class="g-btn" style="background:#10b981;border-color:#10b981;color:#fff;" id="kvS">💾 שמור בכספת</button>' +
          '<button type="button" class="g-btn" onclick="document.getElementById(\'kvBox\').style.display=\'none\'">ביטול</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  };

  window.rotKv = (k, p, w) => {
    const box = document.getElementById("kvBox");
    box.style.display = "flex";
    document.getElementById("kvT").textContent = k ? ("🔄 עדכון מפתח: " + k) : "➕ הוספת מפתח חדש לכספת";
    const inpN = document.getElementById("kvN");
    inpN.value = k; inpN.readOnly = Boolean(k);
    document.getElementById("kvV").value = "";
    document.getElementById("kvP").value = p;
    document.getElementById("kvW").value = w;
    document.getElementById("kvS").onclick = async () => {
      const res = await fetch("/api/vault/rotate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          keyName: inpN.value.trim(),
          newValue: document.getElementById("kvV").value,
          purpose: document.getElementById("kvP").value,
          whereUsed: document.getElementById("kvW").value
        })
      });
      const r = await res.json();
      if (r.ok) {
        if (window.gToast) window.gToast("✅ המפתח נשמר ותועד בכספת!");
        draw(r.items);
      }
    };
  };

  try {
    const r = await fetch("/api/vault/ledger");
    const d = await r.json();
    if (d.ok) draw(d.items);
  } catch (e) {
    b.innerHTML = '<div style="padding:16px;color:#fca5a5;">שגיאה בטעינת הכספת: ' + e.message + '</div>';
  }
};

setInterval(() => {
  const s = document.getElementById("gSide");
  if (s && !document.getElementById("gVaultBtn")) {
    const b = document.createElement("button");
    b.id = "gVaultBtn"; b.type = "button"; b.className = "g-nav";
    b.textContent = "🔐 כספת וניהול מפתחות";
    b.onclick = window.openKeyVaultModal;
    s.insertBefore(b, s.lastElementChild);
  }
}, 800);
