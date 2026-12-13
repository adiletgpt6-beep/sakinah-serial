// node tools/preview.mjs 1.0 3.5 ...  -> build/preview/t_<time>.jpg
import { chromium } from 'playwright';
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const lines = JSON.parse(fs.readFileSync(path.join(root, 'build/lines.json'), 'utf8'));
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('console', (m) => console.log('[page]', m.text())); p.on('pageerror', (e) => console.log('[err]', e.message));
await p.addInitScript((l) => { window.LINES = l; }, lines);
await p.goto('file://' + path.join(root, 'src/index.html'));
await p.evaluate(async () => { await Promise.all(['800 60px Montserrat', '900 60px Montserrat'].map((f) => document.fonts.load(f, 'АБВ abc'))); await document.fonts.ready; });
fs.mkdirSync(path.join(root, 'build/preview'), { recursive: true });
for (const a of process.argv.slice(2)) {
  const url = await p.evaluate((t) => { renderFrame(isNaN(+t) ? t : +t); return document.getElementById('c').toDataURL('image/jpeg', 0.85); }, a);
  fs.writeFileSync(path.join(root, `build/preview/t_${a}.jpg`), Buffer.from(url.split(',')[1], 'base64'));
}
await b.close();
