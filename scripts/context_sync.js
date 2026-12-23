const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.join(__dirname, '..');
const OUTPUT_FILE = path.join(ROOT_DIR, 'DOCS', 'LIVE_SYSTEM_CONTEXT.md');

const ROOT_CORE_FILES = [
    'GEMINI.md',
    '.clinerules',
    'DEV_MEMORY.json',
    'CHAT_MEMORY.json'
];

const SCAN_DIRS = ['MY_DATA', 'ENGINE', 'DOCS'];
const ALLOWED_EXTENSIONS = ['.md', '.json', '.txt'];
const IGNORE_DIRS = ['node_modules', '.git', '.tmp_snapshots', '.tmp_w', 'ARCHIVE', '.vscode'];

let debounceTimer = null;

function generateFileTree(dir, prefix = '') {
    let tree = '';
    if (!fs.existsSync(dir)) return tree;

    const entries = fs.readdirSync(dir, { withFileTypes: true })
        .filter(e => !IGNORE_DIRS.includes(e.name) && e.name !== 'LIVE_SYSTEM_CONTEXT.md')
        .sort((a, b) => (b.isDirectory() - a.isDirectory()) || a.name.localeCompare(b.name));

    entries.forEach((entry, index) => {
        const isLast = index === entries.length - 1;
        const connector = isLast ? '└── ' : '├── ';
        tree += `${prefix}${connector}${entry.name}\n`;

        if (entry.isDirectory()) {
            const nextPrefix = prefix + (isLast ? '    ' : '│   ');
            tree += generateFileTree(path.join(dir, entry.name), nextPrefix);
        }
    });
    return tree;
}

function collectKnowledgeFiles() {
    const filesToInclude = [];

    for (const file of ROOT_CORE_FILES) {
        const fullPath = path.join(ROOT_DIR, file);
        if (fs.existsSync(fullPath)) {
            filesToInclude.push({ relPath: file, fullPath });
        }
    }

    function walkDir(currentDir) {
        if (!fs.existsSync(currentDir)) return;
        const entries = fs.readdirSync(currentDir, { withFileTypes: true });
        for (const entry of entries) {
            if (IGNORE_DIRS.includes(entry.name)) continue;
            const fullPath = path.join(currentDir, entry.name);
            if (entry.isDirectory()) {
                walkDir(fullPath);
            } else {
                const ext = path.extname(entry.name).toLowerCase();
                if (ALLOWED_EXTENSIONS.includes(ext) && entry.name !== 'LIVE_SYSTEM_CONTEXT.md') {
                    const relPath = path.relative(ROOT_DIR, fullPath).replace(/\\/g, '/');
                    filesToInclude.push({ relPath, fullPath });
                }
            }
        }
    }

    for (const dir of SCAN_DIRS) {
        walkDir(path.join(ROOT_DIR, dir));
    }

    return filesToInclude;
}

function buildFullBrainContext() {
    try {
        const timestamp = new Date().toLocaleString('he-IL', { timeZone: 'Asia/Jerusalem' });
        let output = `# AI LIFE OS - UNIFIED SYSTEM BRAIN (LIVE CONTEXT)\n`;
        output += `> **Last Auto-Synced:** ${timestamp}\n`;
        output += `> **Status:** Complete, Unfiltered Single Source of Truth\n\n`;

        output += `## 1. LIVE PROJECT ARCHITECTURE TREE\n\`\`\`text\n`;
        output += `AI_LIFE_OS_KIT/\n` + generateFileTree(ROOT_DIR);
        output += `\`\`\`\n\n---\n\n`;

        output += `## 2. COMPLETE SYSTEM KNOWLEDGE, MEMORY & GOVERNANCE\n`;
        const files = collectKnowledgeFiles();

        for (const file of files) {
            const content = fs.readFileSync(file.fullPath, 'utf8');
            const ext = path.extname(file.relPath).replace('.', '') || 'text';
            output += `\n### [SOURCE: ${file.relPath}]\n`;
            output += `\`\`\`${ext}\n${content}\n\`\`\`\n`;
        }

        fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
        fs.writeFileSync(OUTPUT_FILE, output, 'utf8');
        console.log(`[SystemBrain] Full context compiled (${files.length} sources) at ${timestamp}`);
    } catch (err) {
        console.error('[SystemBrain] Compilation error:', err.message);
    }
}

function triggerSync(filename) {
    if (filename && filename.includes('LIVE_SYSTEM_CONTEXT.md')) return;
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(buildFullBrainContext, 500);
}

function startWatcher() {
    buildFullBrainContext();

    ROOT_CORE_FILES.forEach(file => {
        const fullPath = path.join(ROOT_DIR, file);
        if (fs.existsSync(fullPath)) {
            fs.watch(fullPath, () => triggerSync(file));
        }
    });

    SCAN_DIRS.forEach(dir => {
        const fullDir = path.join(ROOT_DIR, dir);
        if (fs.existsSync(fullDir)) {
            fs.watch(fullDir, { recursive: true }, (eventType, filename) => {
                triggerSync(filename);
            });
        }
    });

    console.log('[SystemBrain] 24/7 Real-time brain watcher active.');
}

if (require.main === module) {
    startWatcher();
}

module.exports = { startWatcher, buildFullBrainContext };