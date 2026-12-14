// Рендер всех кадров в браузере (Canvas) и склейка в MP4 через ffmpeg.
// node tools/render.mjs [out.mp4]
import { chromium } from 'playwright';
import { spawn } from 'child_process';
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const EP = process.argv[2] || 'ep01';
const out = process.argv[3] || path.join(root, `out/chakyruu_${EP}.mp4`);
const FPS = 30, DUR = +(process.env.DUR || ({ ep02: 53.9, ep03: 59.9, ep04: 50.7, ep05: 57.1, ep06: 53.7, ep07: 56.3, ep08: 60.6, ep09: 62.7, ep10: 64.7 }[EP] ?? 64.3)), N = Math.round(FPS * DUR);
const lines = JSON.parse(fs.readFileSync(path.join(root, `build/${EP}/lines.json`), 'utf8'));
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', (e) => { console.error('[err]', e.message); process.exit(1); });
await p.addInitScript((l) => { window.LINES = l; }, lines);
await p.goto('file://' + path.join(root, `src/${EP}.html`));
await p.evaluate(async () => { await Promise.all(['800 60px Montserrat', '900 60px Montserrat'].map((f) => document.fonts.load(f, 'АБВ ҮӨҢ abc'))); await document.fonts.ready; await (window.SCR_READY || Promise.resolve()); });
const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
  '-i', path.join(root, `build/${EP}/audio.wav`), '-map', '0:v', '-map', '1:a',
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high',
  '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', out], { stdio: ['pipe', 'inherit', 'inherit'] });
const t0 = Date.now();
for (let i = 0; i < N; i++) {
  const url = await p.evaluate((t) => { renderFrame(t); return document.getElementById('c').toDataURL('image/jpeg', 0.95); }, i / FPS);
  const buf = Buffer.from(url.split(',')[1], 'base64');
  if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  if (i % 60 === 0) console.log(`frame ${i}/${N}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}
ff.stdin.end();
await new Promise((r) => ff.on('close', r));
await b.close();
console.log('done ->', out);
