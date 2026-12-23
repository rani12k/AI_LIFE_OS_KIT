const fs = require("fs");
const path = require("path");
const { execSinc } = require("child_process");

function normalizeWhitespace(str) {
  return str.replace(/\r\n/g, "\n").replace(/[ \t]+/g, " ").trim();
}

function findFuzzyBlock(content, search) {
  if (content.includes(search)) return search;
  const contentLines = content.split(/\r?\n/);
  const searchLines = search.split(/\r?\n/);
  if (searchLines.length === 0) return null;
  for (let i = 0; i <= contentLines.length - searchLines.length; i++) {
    let match = true;
    for (let j = 0; j < searchLines.length; j++) {
      if (normalizeWhitespace(contentLines[i + j]) !== normalizeWhitespace(searchLines[j])) {
        match = false;
        break;
      }
    }
    if (match) return contentLines.slice(i, i + searchLines.length).join("\n");
  }
  return null;
}

function getContextSnippet(content, search) {
  const lines = content.split(/\r?\n/);
  const firstKey = (search.split(/\r?\n/).find(l => l.trim().length > 3) || "").trim();
  if (!firstKey) return lines.slice(0, 25).join("\n");
  const idx = lines.findIndex(l => l.includes(firstKey));
  const start = Math.max(0, (idx === -1 ? 0 : idx) - 10);
  return lines.slice(start, start + 30).join("\n");
}

function validateHtmlStructure(html) {
  const scriptOpen = (html.match(/<script\b/gi) || []).length;
  const scriptClose = (html.match(/<\/script>/gi) || []).length;
  if (scriptOpen !== scriptClose) {
    throw new Error(`mismatch <script> tags: open=${scriptOpen}, close=${scriptClose}`);
  }
}

function runDeterministicPatch(patchSpec) {
  const rootDir = path.resolve(__dirname, "..");
  const snapshotDir = path.join(rootDir, ".tmp_snapshots", String(Date.now()));
  const backups = new Map();

  try {
    fs.mkdirSync(snapshotDir, { recursive: true });
    const ops = patchSpec.operations || [];

    for (const op of ops) {
      const targetPath = path.resolve(rootDir, op.file);
      if (!targetPath.startsWith(rootDir)) throw new Error("Access denied outside root: " + op.file);

      if (!backups.has(targetPath)) {
        if (fs.existsSync(targetPath)) {
          const original = fs.readFileSync(targetPath, "utf8");
          backups.set(targetPath, original);
          const snapFile = path.join(snapshotDir, op.file.replace(/[\\/]/g, "_"));
          fs.writeFileSync(snapFile, original, "utf8");
        } else {
          backups.set(targetPath, null);
        }
      }

      if (op.action === "write") {
        fs.mkdirSync(path.dirname(targetPath), { recursive: true });
        fs.writeFileSync(targetPath, op.content, "utf8");
      } else if (op.action === "replace" || op.action === "insert_after" || op.action === "insert_before") {
        let current = fs.readFileSync(targetPath, "utf8");
        const matched = findFuzzyBlock(current, op.search || op.anchor);
        if (!matched) {
          const err = new Error(`Anchor/search not found in ${op.file}`);
          err.contextSnippet = getContextSnippet(current, op.search || op.anchor || "");
          throw err;
        }
        if (op.action === "replace") {
          current = current.replace(matched, op.replace);
        } else if (op.action === "insert_after") {
          current = current.replace(matched, matched + "\n" + op.content);
        } else if (op.action === "insert_before") {
          current = current.replace(matched, op.content + "\n" + matched);
        }
        fs.writeFileSync(targetPath, current, "utf8");
      }
    }

    for (const [targetPath] of backups) {
      if (targetPath.endsWith(".js")) {
        execSinc(`node --check "${targetPath}"`, { cwd: rootDir, stdio: "pipe" });
      } else if (targetPath.endsWith(".html")) {
        validateHtmlStructure(fs.readFileSync(targetPath, "utf8"));
      }
    }

    fs.rmSync(snapshotDir, { recursive: true, force: true });
    return { ok: true, version: "v2", filesUpdated: backups.size, message: "Patch applied, fuzzy-matched and verified (0 tokens)." };
  } catch (err) {
    for (const [targetPath, original] of backups) {
      try {
        if (original === null) {
          if (fs.existsSync(targetPath)) fs.unlinkSync(targetPath);
        } else {
          fs.writeFileSync(targetPath, original, "utf8");
        }
      } catch (_) {}
    }
    try { fs.rmSync(snapshotDir, { recursive: true, force: true }); } catch (_) {}
    return { ok: false, version: "v2", error: err.message, contextSnippet: err.contextSnippet || null, rolledBack: true };
  }
}

if (require.main === module) {
  const specFile = process.argv[2];
  if (!specFile) {
    console.error("Usage: node ENGINE/deterministic_runner.js <patch.json>");
    process.exit(1);
  }
  const spec = JSON.parse(fs.readFileSync(specFile, "utf8").replace(/^\uFEFF/, ""));
  const result = runDeterministicPatch(spec);
  console.log(JSON.stringify(result, null, 2));
  process.exit(result.ok ? 0 : 1);
}

module.exports = { runDeterministicPatch };
