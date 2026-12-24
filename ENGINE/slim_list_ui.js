// CORE REUSABLE COMPONENT: LifeOS Slim Row List Engine (Standardized Lean UI)
window.LifeOSSlimList = {
  renderRow: function({ id, badge, domain, title, metaRight, controlsHtml, bgTint }) {
    return '<div class="slim-row" data-id="' + id + '" style="background:' + (bgTint || '#151d2e') + ';border:1px solid #1e293b;border-radius:10px;padding:8px 14px;display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:6px;transition:border-color .15s;">' +
      '<div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">' +
        (badge || '') +
        '<span style="font-size:0.74rem;color:#64748b;white-space:nowrap;">' + (domain || '') + '</span>' +
        '<span style="font-size:0.86rem;font-weight:500;color:#f1f5f9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="' + (title || '').replace(/"/g, '&quot;') + '">' + (title || '') + '</span>' +
        (metaRight || '') +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">' + (controlsHtml || '') + '</div>' +
    '</div>';
  }
};
