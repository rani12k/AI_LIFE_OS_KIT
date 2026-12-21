const fs = require('fs');
const path = require('path');

const MY_DATA_DIR = path.resolve(__dirname, '../../MY_DATA');
const BACKUPS_DIR = path.resolve(process.env.SystemDrive || 'C:', 'AI_LIFE_OS_BACKUPS');

function createBackup() {
  try {
    if (!fs.existsSync(MY_DATA_DIR)) return;
    if (!fs.existsSync(BACKUPS_DIR)) {
      fs.mkdirSync(BACKUPS_DIR, { recursive: true });
    }

    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const timestamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}_${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}`;
    const targetFolder = path.join(BACKUPS_DIR, `backup_${timestamp}`);

    function copyRecursive(srcDir, destDir) {
      const items = fs.readdirSync(srcDir, { withFileTypes: true });
      for (const item of items) {
        const srcPath = path.join(srcDir, item.name);
        if (item.isDirectory()) {
          if (item.name === 'BACKUPS') continue;
          const subDest = path.join(destDir, item.name);
          copyRecursive(srcPath, subDest);
        } else if (item.isFile()) {
          const ext = path.extname(item.name).toLowerCase();
          if (ext === '.json' || ext === '.md') {
            if (!fs.existsSync(destDir)) {
              fs.mkdirSync(destDir, { recursive: true });
            }
            fs.copyFileSync(srcPath, path.join(destDir, item.name));
          }
        }
      }
    }

    copyRecursive(MY_DATA_DIR, targetFolder);
    console.log(`[BACKUP] Created local backup at ${targetFolder}`);

    // Rotation: keep only the last 7 backups
    const backupDirs = fs.readdirSync(BACKUPS_DIR, { withFileTypes: true })
      .filter(d => d.isDirectory() && d.name.startsWith('backup_'))
      .map(d => ({
        name: d.name,
        path: path.join(BACKUPS_DIR, d.name),
        time: fs.statSync(path.join(BACKUPS_DIR, d.name)).mtimeMs
      }))
      .sort((a, b) => b.time - a.time);

    if (backupDirs.length > 7) {
      const excess = backupDirs.slice(7);
      for (const oldBackup of excess) {
        try {
          fs.rmSync(oldBackup.path, { recursive: true, force: true });
          console.log(`[BACKUP ROTATION] Removed old backup: ${oldBackup.name}`);
        } catch (e) {
          console.error(`[BACKUP ROTATION] Failed to remove ${oldBackup.name}:`, e.message);
        }
      }
    }
  } catch (err) {
    console.error('[BACKUP ERROR]', err.message);
  }
}

module.exports = { createBackup };
