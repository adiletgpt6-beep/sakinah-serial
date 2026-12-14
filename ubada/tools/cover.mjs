// node tools/cover.mjs 01 -> out/cover_ep01.png
import { chromium } from 'playwright';
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const n = process.argv[2] || '01';
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', (e) => console.log('[err]', e.message));
await p.goto('file://' + path.join(root, `src/cover${n}.html`));
await p.evaluate(async () => { await Promise.all(['800 60px Montserrat', '900 60px Montserrat'].map((f) => document.fonts.load(f, 'АБВ ҮӨҢ abc'))); await document.fonts.ready; });
await p.evaluate(() => window.SCR_READY);
const url = await p.evaluate(() => { drawCover(); return document.getElementById('c').toDataURL('image/png'); });
fs.mkdirSync(path.join(root, 'out'), { recursive: true });
const out = path.join(root, `out/cover_ep${n}.png`);
fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64'));
await b.close(); console.log('cover ->', out);
