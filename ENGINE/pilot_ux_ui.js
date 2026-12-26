(function(){
  let mode = "single", timer = null;
  async function drawCockpit() {
    const strip = document.getElementById("govKpiStrip");
    if (!strip) return;
    let box = document.getElementById("pilotEnhancedCockpit");
    if (!box) {
      box = document.createElement("div"); box.id = "pilotEnhancedCockpit";
      box.style.cssText = "margin-top:14px;background:#0b1120;border:1px solid #334155;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:12px;direction:rtl;color:#f8fafc;";
      strip.appendChild(box);
    }
    let tasks = [];
    try { const r = await (await fetch("/api/tasks")).json(); tasks = Array.isArray(r) ? r : (r.tasks || []); } catch (_) {}
    const q = tasks.filter(t => t.autoPilot || t.status === "ממתין לטייס" || t.wfStage === "QUEUED");
    const bl = tasks.filter(t => !q.includes(t) && t.status !== "הושלם" && t.wfStage !== "DONE").slice(0, 8);

    box.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;border-bottom:1px solid #1e293b;padding-bottom:10px;">
        <div style="display:flex;align-items:center;gap:8px;"><strong style="color:#38bdf8;">🎛️ מרכז שליטה לטייס האוטומטי</strong><span style="background:#1e293b;padding:2px 10px;border-radius:999px;font-size:0.8rem;color:#fbbf24;">בתור: ${q.length}</span></div>
        <div style="display:flex;gap:6px;">
          <button type="button" data-pm="single" style="padding:4px 10px;border-radius:8px;border:1px solid #3b82f6;background:${mode==='single'?'#2563eb':'#1e293b'};color:#fff;font-size:0.78rem;cursor:pointer;">🎯 בודדת</button>
          <button type="button" data-pm="continuous" style="padding:4px 10px;border-radius:8px;border:1px solid #10b981;background:${mode==='continuous'?'#059669':'#1e293b'};color:#fff;font-size:0.78rem;cursor:pointer;">♾️ רציף</button>
          <button type="button" data-pm="paused" style="padding:4px 10px;border-radius:8px;border:1px solid #f59e0b;background:${mode==='paused'?'#d97706':'#1e293b'};color:#fff;font-size:0.78rem;cursor:pointer;">⏸️ השהיה</button>
        </div>
      </div>
      <div style="display:flex;gap:8px;">
        <input id="pQInp" placeholder="✍️ הקלד משימה חדשה להוספה לתור הטייס..." style="flex:1;background:#020617;border:1px solid #475569;color:#f8fafc;border-radius:8px;padding:8px 12px;font-size:0.86rem;">
        <button id="pQAdd" type="button" style="background:#3b82f6;color:#fff;border:none;border-radius:8px;padding:8px 14px;font-weight:700;font-size:0.84rem;cursor:pointer;">➕ הוסף לתור</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:10px;">
        <div style="background:#020617;border:1px solid #1e293b;border-radius:8px;padding:10px;">
          <div style="font-weight:700;color:#fbbf24;font-size:0.84rem;margin-bottom:6px;">🚀 בתור הטייס (${q.length})</div>
          <div style="display:flex;flex-direction:column;gap:5px;max-height:150px;overflow-y:auto;">${q.length ? q.map(t => `<div style="background:#0f172a;padding:6px 8px;border-radius:6px;font-size:0.8rem;"><strong>[${t.id}]</strong> ${t.title}</div>`).join("") : '<span style="color:#64748b;font-size:0.8rem;">התור ריק</span>'}</div>
        </div>
        <div style="background:#020617;border:1px solid #1e293b;border-radius:8px;padding:10px;">
          <div style="font-weight:700;color:#93c5fd;font-size:0.84rem;margin-bottom:6px;">📋 משימות פתוחות ב-Backlog</div>
          <div style="display:flex;flex-direction:column;gap:5px;max-height:150px;overflow-y:auto;">${bl.length ? bl.map(t => `<div style="background:#0f172a;padding:6px 8px;border-radius:6px;font-size:0.8rem;display:flex;justify-content:space-between;gap:6px;"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><strong>[${t.id}]</strong> ${t.title}</span><button type="button" data-qt="${t.id}" style="background:#1e293b;border:1px solid #38bdf8;color:#38bdf8;border-radius:5px;padding:2px 7px;font-size:0.74rem;cursor:pointer;">➕ לתור</button></div>`).join("") : '<span style="color:#64748b;font-size:0.8rem;">אין משימות פתוחות</span>'}</div>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.78rem;color:#94a3b8;">
        <span>שלבים: 1. תכנון ➔ 2. ביצוע אטומי ➔ 3. אימות חוזים ➔ 4. סנכרון</span>
        <button id="pClrLog" type="button" style="background:#1e293b;border:1px solid #475569;color:#cbd5e1;border-radius:6px;padding:4px 10px;cursor:pointer;">🧹 נקה לוג</button>
      </div>
    `;

    box.querySelectorAll("[data-pm]").forEach(b => b.onclick = () => {
      mode = b.getAttribute("data-pm"); clearInterval(timer);
      if (mode === "continuous") timer = setInterval(() => { if (mode === "continuous") document.querySelector("#govKpiStrip button")?.click(); }, 8000);
      window.gToast && window.gToast("מצב טייס: " + (mode === "continuous" ? "רציף ♾️" : mode === "paused" ? "השהיה ⏸️" : "בודדת 🎯"));
      drawCockpit();
    });
    const add = async () => {
      const inp = box.querySelector("#pQInp"), title = inp.value.trim(); if (!title) return;
      inp.value = ""; await fetch("/api/pilot/queue-task", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title }) });
      window.gToast && window.gToast("✅ נוסף לתור!"); drawCockpit();
    };
    box.querySelector("#pQAdd").onclick = add;
    box.querySelector("#pQInp").onkeydown = e => { if (e.key === "Enter") add(); };
    box.querySelectorAll("[data-qt]").forEach(b => b.onclick = async () => {
      await fetch("/api/pilot/queue-task", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ taskId: b.getAttribute("data-qt") }) });
      window.gToast && window.gToast("✅ הוכנס לתור!"); drawCockpit();
    });
    box.querySelector("#pClrLog").onclick = async () => {
      await fetch("/api/pilot/clear-log", { method: "POST" });
      Array.from(document.querySelectorAll("#govKpiStrip button")).find(x => (x.textContent || "").includes("רענן לוג"))?.click();
      window.gToast && window.gToast("🧹 הלוג נוקה");
    };
  }
  document.addEventListener("click", ev => {
    const b = ev.target && ev.target.closest("button");
    if (b && ((b.textContent || "").includes("טייס אוטונומי") || (b.textContent || "").includes("רענן לוג"))) setTimeout(drawCockpit, 180);
  }, true);
})();