const fs = require("fs");
const p = "MY_DATA/TASKS_DB.json";
const raw = JSON.parse(fs.readFileSync(p, "utf8").replace(/^\uFEFF/, ""));
const arr = Array.isArray(raw) ? raw : (raw.tasks || []);
const items = [
  { id: "SYS-176", type: "admin", domain: "׳׳¢׳¨׳›׳×", title: "AI Drive: ׳×׳¦׳•׳’׳” ׳׳§׳“׳™׳׳” (inline) ׳•׳”׳•׳¨׳“׳” ׳‘׳©׳ ׳׳§׳•׳¨׳™", status: "׳”׳•׳©׳׳", priority: "׳’׳‘׳•׳”׳”", date: "2026-12-22", createdAt: "2026-12-22T15:50:00.000Z", completedAt: "2026-12-22T15:52:00.000Z" },
  { id: "SYS-177", type: "admin", domain: "׳׳¢׳¨׳›׳×", title: "AI Drive: ׳—׳׳•׳ ׳™׳× ׳”׳¢׳‘׳¨׳” ׳•׳—׳™׳₪׳•׳© ׳©׳™׳—׳•׳×/׳ ׳•׳©׳׳™׳ (WhatsApp Forward)", status: "׳”׳•׳©׳׳", priority: "׳’׳‘׳•׳”׳”", date: "2026-12-22", createdAt: "2026-12-22T15:50:01.000Z", completedAt: "2026-12-22T15:52:00.000Z" },
  { id: "SYS-178", type: "admin", domain: "׳׳¢׳¨׳›׳×", title: "1-Click Governed Patch Runner & Diagnostics Center", status: "׳”׳•׳©׳׳", priority: "׳’׳‘׳•׳”׳”", date: "2026-12-22", createdAt: "2026-12-22T15:50:02.000Z", completedAt: "2026-12-22T15:52:00.000Z" }
];
items.forEach(it => { const idx = arr.findIndex(x => x && x.id === it.id); if (idx >= 0) arr[idx] = it; else arr.unshift(it); });
fs.writeFileSync(p, JSON.stringify(Array.isArray(raw) ? arr : { ...raw, tasks: arr }, null, 2), "utf8");
console.log("ADDED_SYS_176_TO_178_OK");