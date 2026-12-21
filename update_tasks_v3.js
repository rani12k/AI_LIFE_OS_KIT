const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'MY_DATA/TASKS_DB.json');
const tasks = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const newTask = {
    "id": "SYS-144",
    "type": "admin",
    "domain": "מערכת",
    "title": "שדרוג פריסת דשבורד: Side-Rail בתוך ה-Chat, חלון צ'אט מוגדל ואיחוד כפתורי כלים",
    "priority": "גבוהה",
    "date": "2026-12-21",
    "createdAt": "2026-12-21",
    "completedAt": "",
    "status": "בביצוע",
    "tool": "Auto-Pilot"
};

tasks.unshift(newTask);
fs.writeFileSync(filePath, JSON.stringify(tasks, null, 4), 'utf8');
console.log('SYS-144 added successfully.');
