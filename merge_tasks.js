const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'MY_DATA/TASKS_DB.json');
const BACKUPS_DIR = path.join(__dirname, 'MY_DATA/BACKUPS');

function loadJson(p) {
    try {
        return JSON.parse(fs.readFileSync(p, 'utf8'));
    } catch (e) {
        console.error('Failed to load ' + p, e);
        return [];
    }
}

function mergeTasks() {
    const existing = loadJson(DB_PATH);
    const backupFolders = fs.readdirSync(BACKUPS_DIR).map(f => path.join(BACKUPS_DIR, f));
    
    let allTasks = [...existing];
    const seenIds = new Set(allTasks.map(t => t.id));

    for (const folder of backupFolders) {
        if (fs.lstatSync(folder).isDirectory()) {
            const dbFile = path.join(folder, 'TASKS_DB.json');
            if (fs.existsSync(dbFile)) {
                const bTasks = loadJson(dbFile);
                for (const t of bTasks) {
                    if (!seenIds.has(t.id)) {
                        allTasks.push(t);
                        seenIds.add(t.id);
                    }
                }
            }
        }
    }

    // Sort by SYS-ID logic if possible, or just date
    // User wants SYS-119 to SYS-143
    // Let's just deduplicate and sort by ID reverse
    allTasks.sort((a, b) => {
        const idA = parseInt(a.id.replace('SYS-', '').replace('LIFE-', '')) || 0;
        const idB = parseInt(b.id.replace('SYS-', '').replace('LIFE-', '')) || 0;
        return idB - idA;
    });

    // Write backup
    fs.writeFileSync(DB_PATH + '.bak', JSON.stringify(existing, null, 4), 'utf8');
    fs.writeFileSync(DB_PATH, JSON.stringify(allTasks, null, 4), 'utf8');
    console.log('Merged and restored tasks.');
}

mergeTasks();
