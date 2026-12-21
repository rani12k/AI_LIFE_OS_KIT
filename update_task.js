const fs = require('fs');
const db = JSON.parse(fs.readFileSync('./MY_DATA/TASKS_DB.json', 'utf8'));
const task = db.find(t => t.id === 'SYS-138');
if (task) {
  task.status = 'בביצוע';
  fs.writeFileSync('./MY_DATA/TASKS_DB.json', JSON.stringify(db, null, 2), 'utf8');
  console.log('SYS-138 updated');
}
