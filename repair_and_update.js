const fs = require('fs');
let data = fs.readFileSync('./MY_DATA/TASKS_DB.json', 'utf8');

// Simple fix for common invalid commas in JSON
data = data.replace(/,\s*([\]}])/g, '$1'); // Trailing commas
data = data.replace(/\[\s*,/g, '['); // Leading commas
data = data.replace(/,\s*,\s*/g, ','); // Double commas

try {
  const db = JSON.parse(data);
  const task = db.find(t => t.id === 'SYS-138');
  if (task) {
    task.status = 'בביצוע';
    fs.writeFileSync('./MY_DATA/TASKS_DB.json', JSON.stringify(db, null, 2), 'utf8');
    console.log('SYS-138 updated successfully');
  } else {
    console.log('SYS-138 not found');
  }
} catch (e) {
  console.error('Failed to parse JSON even after cleaning:', e.message);
  // Log a snippet for manual inspection
  console.log(data.substring(0, 500));
}
