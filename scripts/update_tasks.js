const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../MY_DATA/TASKS_DB.json');
const tasks = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

const action = process.argv[2]; // 'start' or 'complete'

if (action === 'start') {
    tasks.unshift({
        "id": "SYS-145",
        "type": "admin",
        "domain": "מערכת",
        "title": "ניקוי ממשק דשבורד: הסרת כפילויות, ארגון Sidebar-Rail, ושיפור רינדור Chips",
        "priority": "גבוהה",
        "date": "2026-12-21",
        "createdAt": "2026-12-21",
        "completedAt": "",
        "status": "בביצוע",
        "tool": "Auto-Pilot"
    });
} else if (action === 'complete') {
    const task = tasks.find(t => t.id === 'SYS-145');
    if (task) {
        task.status = "הושלם";
        task.completedAt = "2026-12-21";
    }
}

fs.writeFileSync(dbPath, JSON.stringify(tasks, null, 4), 'utf8');
console.log(`Task SYS-145 updated to ${action}`);
