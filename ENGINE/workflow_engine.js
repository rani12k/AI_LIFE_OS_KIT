window.LifeOSWorkflowEngine = {
  render(cfg) {
    const step = cfg.currentStep || 1;
    const stepsHtml = cfg.steps.map((s, idx) => {
      const done = step > s.n, active = step === s.n, reRun = (cfg.allowBackStep && step === s.n + 1), locked = !active && !reRun;
      const st = reRun ? "background:rgba(16,185,129,0.16);border:1px solid #10b981;color:#34d399;cursor:pointer;"
        : done ? "background:rgba(16,185,129,0.12);border:1px solid #065f46;color:#34d399;opacity:0.75;cursor:default;"
        : active ? "background:#2563eb;border:1px solid #60a5fa;color:#fff;font-weight:700;box-shadow:0 0 0 2px rgba(59,130,246,0.35);cursor:pointer;"
        : "background:#0f172a;border:1px solid #1e293b;color:#475569;opacity:0.55;cursor:not-allowed;";
      const arrow = idx > 0 ? '<span style="color:#475569;font-size:0.8rem;">←</span>' : '';
      const dis = locked ? 'disabled ' : '';
      return arrow + (s.isFile
        ? '<label id="' + s.id + '" class="g-btn" style="font-size:0.76rem;padding:5px 11px;border-radius:8px;' + st + '">' + (done ? "✓ " : "") + s.lbl + '<input id="' + s.inputId + '" type="file" accept="' + (s.accept || '*') + '" ' + dis + 'style="display:none;"></label>'
        : '<button type="button" id="' + s.id + '" ' + dis + 'class="g-btn" style="font-size:0.76rem;padding:5px 11px;border-radius:8px;' + st + '">' + (done ? "✓ " : "") + s.lbl + '</button>');
    }).join('');
    const subs = (cfg.subFlows && cfg.subFlows[step]) || [];
    const subHtml = subs.map((x, i) => {
      const css = x.d ? "background:rgba(16,185,129,0.12);border:1px solid #065f46;color:#34d399;"
        : x.a ? "background:rgba(37,99,235,0.22);border:1px solid #3b82f6;color:#93c5fd;font-weight:600;"
        : "background:#0b0f19;border:1px solid #1e293b;color:#475569;";
      return (i > 0 ? '<span style="color:#334155;font-size:0.72rem;">←</span>' : '') + '<span style="font-size:0.72rem;padding:3px 9px;border-radius:999px;' + css + '">' + x.l + '</span>';
    }).join('');
    const backBtn = (cfg.backBtnId && step > 1) ? '<button type="button" id="' + cfg.backBtnId + '" style="margin-right:auto;background:transparent;border:1px solid #334155;color:#94a3b8;border-radius:8px;padding:4px 9px;font-size:0.74rem;cursor:pointer;">↩ חזור שלב</button>' : '';
    return '<div style="display:flex;flex-direction:column;gap:8px;padding-top:10px;border-top:1px solid #1e293b;"><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' + stepsHtml + backBtn + '</div>' + (subHtml ? '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;background:#0f172a;padding:7px 10px;border-radius:8px;border:1px solid #1e293b;">' + subHtml + '</div>' : '') + '</div>';
  }
};