/**
 * Quick project check (about 5 seconds). Finds the errors that make `next build` fail:
 * syntax errors, missing files, wrong imports, duplicate declarations.
 *
 *   npm run check
 *
 * Uses esbuild, which is already installed together with vitest.
 */
import { build } from 'esbuild';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const root = process.cwd();

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, out);
    else if (/^(page|layout|not-found)\.js$/.test(name)) out.push(full);
  }
  return out;
}

const entries = walk(path.join(root, 'app'));
const problems = new Map();            // "file:line:col message" -> Set(entry pages)

for (const entry of entries) {
  try {
    await build({
      entryPoints: [entry], bundle: true, write: false, platform: 'node', format: 'esm',
      outdir: path.join(os.tmpdir(), 'dangphi-check'), jsx: 'automatic', loader: { '.js': 'jsx' }, alias: { '@': root }, logLevel: 'silent',
      external: ['next', 'next/*', 'react', 'react/*', 'react-dom', 'react-dom/*', '/images/*', '/files/*'],
    });
  } catch (err) {
    for (const e of err.errors ?? [{ text: String(err), location: null }]) {
      const where = e.location ? `${e.location.file}:${e.location.line}:${e.location.column}` : '(no location)';
      const key = `${where}  ${e.text}`;
      if (!problems.has(key)) problems.set(key, new Set());
      problems.get(key).add(path.relative(root, entry).split(path.sep).join('/'));
    }
  }
}

if (problems.size === 0) {
  console.log(`OK - ${entries.length} pages checked, no errors found.`);
} else {
  console.log(`Found ${problems.size} problem(s):\n`);
  for (const [key, pages] of problems) {
    console.log(`  ${key}`);
    console.log(`      affects ${pages.size} page(s), e.g. ${[...pages].slice(0, 2).join(', ')}\n`);
  }
  process.exit(1);
}
