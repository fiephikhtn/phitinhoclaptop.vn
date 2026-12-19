/**
 * Copies ONLY the files that changed since the last run from `out/` to `out-changed/`.
 * Upload the contents of `out-changed/` to public_html (FTP / File Manager).
 *
 * Usage (after `next build`):
 *   node scripts/export-changed.js              compare with last run, save new record
 *   node scripts/export-changed.js --all        copy everything (first deploy / full re-upload)
 *   node scripts/export-changed.js --no-save    do not update the record (e.g. upload failed, try again)
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'out');
const DEST = path.join(ROOT, 'out-changed');
const MANIFEST = path.join(ROOT, '.deploy-manifest.json');
const DELETED = path.join(ROOT, 'deleted-files.txt');
const args = process.argv.slice(2);

if (!fs.existsSync(OUT)) {
  console.error('Folder "out" not found. Run "npm run build" first (next.config.js needs output: "export").');
  process.exit(1);
}

function walk(dir, base = '') {
  let files = [];
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const rel = base ? `${base}/${name}` : name;
    if (fs.statSync(full).isDirectory()) files = files.concat(walk(full, rel));
    else files.push(rel);
  }
  return files;
}
const hash = (file) => crypto.createHash('sha1').update(fs.readFileSync(file)).digest('hex');

const current = {};
for (const rel of walk(OUT)) current[rel] = hash(path.join(OUT, rel));

let previous = {};
if (!args.includes('--all') && fs.existsSync(MANIFEST)) {
  try { previous = JSON.parse(fs.readFileSync(MANIFEST, 'utf8')); } catch { previous = {}; }
}

const changed = Object.keys(current).filter((f) => previous[f] !== current[f]);
const deleted = Object.keys(previous).filter((f) => !(f in current));

fs.rmSync(DEST, { recursive: true, force: true });
for (const rel of changed) {
  const target = path.join(DEST, rel);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(OUT, rel), target);
}

if (deleted.length) fs.writeFileSync(DELETED, deleted.join('\n') + '\n');
else if (fs.existsSync(DELETED)) fs.rmSync(DELETED);

if (!args.includes('--no-save')) fs.writeFileSync(MANIFEST, JSON.stringify(current, null, 1));

console.log(`Total files in out/ : ${Object.keys(current).length}`);
console.log(`Changed / new files : ${changed.length}  -> copied to out-changed/`);
console.log(`Deleted files       : ${deleted.length}${deleted.length ? '  -> listed in deleted-files.txt' : ''}`);
if (!changed.length) console.log('Nothing to upload.');