// node tools/preview.mjs ep01 1.0 3.5 ...  -> build/<ep>/preview/t_<time>.jpg
import { chromium } from 'playwright';
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const [ep, ...times] = process.argv.slice(2);
const lines = JSON.parse(fs.readFileSync(path.join(root, `build/${ep}/lines.json`), 'utf8'));
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('console', (m) => console.log('[page]', m.text())); p.on('pageerror', (e) => console.log('[err]', e.message));
await p.addInitScript((l) => { window.LINES = l; }, lines);
await p.goto('file://' + path.join(root, `src/${ep}.html`));
await p.evaluate(async () => { await Promise.all(['800 60px Montserrat', '900 60px Montserrat'].map((f) => document.fonts.load(f, 'АБВ ҮӨҢ abc'))); await document.fonts.ready; await (window.SCR_READY || Promise.resolve()); });
const dir = path.join(root, `build/${ep}/preview`); fs.mkdirSync(dir, { recursive: true });
for (const a of times) {
  const url = await p.evaluate((t) => { renderFrame(t); return document.getElementById('c').toDataURL('image/jpeg', 0.85); }, +a);
  fs.writeFileSync(path.join(dir, `t_${a}.jpg`), Buffer.from(url.split(',')[1], 'base64'));
}
await b.close();
