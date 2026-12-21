const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'MY_DATA/TASKS_DB.json');
let data = fs.readFileSync(filePath, 'utf8');
if (data.charCodeAt(0) === 0xFEFF) {
    data = data.slice(1);
}
const tasks = JSON.parse(data);

const taskIndex = tasks.findIndex(t => t.id === "SYS-144");
if (taskIndex !== -1) {
    tasks[taskIndex].status = "הושלם";
    tasks[taskIndex].completedAt = "2026-12-21";
}

fs.writeFileSync(filePath, JSON.stringify(tasks, null, 4), 'utf8');
console.log('SYS-144 marked as completed.');

const statePath = path.join(__dirname, 'MY_DATA/SYSTEM_STATE.md');
let state = fs.readFileSync(statePath, 'utf8');
state = state.replace(/- \[2026-12-21\] בביצוע \(SYS-144\).*/, '- [2026-12-21] הושלם (SYS-144): שדרוג פריסת דשבורד.');
fs.writeFileSync(statePath, state, 'utf8');
console.log('SYSTEM_STATE.md updated.');
