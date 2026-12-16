const fs = require('fs'), path = require('path');
const DATA = path.join(__dirname, '..', '..', 'MY_DATA');
const clean = s => s.replace(/^\uFEFF/, '');
module.exports = {
  readJson: (f, fb) => { try { const p = path.join(DATA, f); return fs.existsSync(p) ? JSON.parse(clean(fs.readFileSync(p, 'utf8'))) : fb; } catch { return fb; } },
  writeJson: (f, d) => fs.writeFileSync(path.join(DATA, f), JSON.stringify(d, null, 2), 'utf8'),
  readText: (f) => { try { const p = path.join(DATA, f); return fs.existsSync(p) ? clean(fs.readFileSync(p, 'utf8')) : ''; } catch { return ''; } },
  appendText: (f, t) => { try { fs.appendFileSync(path.join(DATA, f), t, 'utf8'); } catch {} }
};
