// ===== Мини-движок 2D-мультфильма на Canvas =====
// Всё рисуется кодом: никаких готовых картинок.
const W = 1080, H = 1920, FPS = 30;

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const easeOut = (t) => 1 - Math.pow(1 - clamp(t), 3);
const easeInOut = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const range = (t, a, b) => clamp((t - a) / (b - a));

// детерминированный рандом
function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}
// 1D шум для дрожаний и «живых» движений
function noise1(x, seed = 0) {
  const h = (n) => { const v = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453; return v - Math.floor(v); };
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return lerp(h(i), h(i + 1), u) * 2 - 1;
}

// плавный замкнутый контур через точки (Catmull-Rom -> Безье)
function blobPath(ctx, pts, closed = true, tension = 1) {
  const n = pts.length;
  const p = (i) => closed ? pts[(i + n) % n] : pts[clamp(i, 0, n - 1)];
  ctx.moveTo(pts[0][0], pts[0][1]);
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = p(i - 1), p1 = p(i), p2 = p(i + 1), p3 = p(i + 2);
    const k = tension / 6;
    ctx.bezierCurveTo(p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k,
      p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k, p2[0], p2[1]);
  }
  if (closed) ctx.closePath();
}
function blob(ctx, pts, fill, stroke, lw = 0) {
  ctx.beginPath(); blobPath(ctx, pts);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}
function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
function rrect(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
}
function lg(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  stops.forEach(([o, c]) => g.addColorStop(o, c)); return g;
}
function rg(ctx, x, y, r0, r1, stops, x1, y1) {
  const g = ctx.createRadialGradient(x, y, r0, x1 ?? x, y1 ?? y, r1);
  stops.forEach(([o, c]) => g.addColorStop(o, c)); return g;
}
function glow(ctx, x, y, r, color, alpha = 1) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = alpha;
  ctx.fillStyle = rg(ctx, x, y, 0, r, [[0, color], [1, 'rgba(0,0,0,0)']]);
  ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore();
}
// мягкая тень под объектом
function softShadow(ctx, x, y, rx, ry, a = 0.35) {
  ctx.save(); ctx.fillStyle = rg(ctx, 0, 0, 0, 1, [[0, `rgba(20,10,5,${a})`], [1, 'rgba(20,10,5,0)']]);
  ctx.translate(x, y); ctx.scale(rx, ry); ctx.beginPath(); ctx.arc(0, 0, 1, 0, 7); ctx.fill(); ctx.restore();
}

// отрисовка в offscreen слой (для размытия глубины резкости)
const layers = {};
function layer(name, w = W, h = H) {
  if (!layers[name]) { const c = document.createElement('canvas'); c.width = w; c.height = h; layers[name] = c; }
  const c = layers[name], x = c.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, w, h); x.filter = 'none';
  return [c, x];
}
function drawBlurred(ctx, canvas, blur, alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha;
  if (blur > 0.3) ctx.filter = `blur(${blur.toFixed(1)}px)`;
  // компенсируем края при размытии
  const m = blur * 2;
  ctx.drawImage(canvas, -m, -m, W + 2 * m, H + 2 * m);
  ctx.restore();
}

// ---- пост-обработка: виньетка, зерно, цветокор ----
let grainTiles = null;
function makeGrain() {
  grainTiles = [];
  const r = rng(7);
  for (let k = 0; k < 6; k++) {
    const c = document.createElement('canvas'); c.width = 270; c.height = 480;
    const x = c.getContext('2d'), d = x.createImageData(270, 480);
    for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (r() - 0.5) * 90; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
    x.putImageData(d, 0, 0); grainTiles.push(c);
  }
}
function post(ctx, t, opt = {}) {
  const v = opt.vignette ?? 0.55;
  ctx.save();
  ctx.fillStyle = rg(ctx, W / 2, H * 0.48, H * 0.32, H * 0.78, [[0, 'rgba(0,0,0,0)'], [1, `rgba(10,5,15,${v})`]]);
  ctx.fillRect(0, 0, W, H);
  if (opt.tint) { ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = opt.tint; ctx.fillRect(0, 0, W, H); }
  if (!grainTiles) makeGrain();
  ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = opt.grain ?? 0.10;
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(grainTiles[Math.floor(t * FPS) % 6], 0, 0, W, H);
  ctx.restore();
}

// ---- субтитры в стиле шортсов ----
function subtitle(ctx, text, y, color = '#fff', size = 58, alpha = 1, pop = 1) {
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.font = `800 ${size}px Montserrat`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const lines = wrap(ctx, text, W - 80);
  const lh = size * 1.22;
  ctx.translate(W / 2, y); ctx.scale(pop, pop);
  lines.forEach((ln, i) => {
    const yy = (i - (lines.length - 1) / 2) * lh;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(0,0,0,0.85)'; ctx.lineWidth = size * 0.2; ctx.strokeText(ln, 0, yy);
    ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4;
    ctx.fillStyle = color; ctx.fillText(ln, 0, yy); ctx.shadowColor = 'transparent';
  });
  ctx.restore();
}
function wrap(ctx, text, maxW) {
  const words = text.split(' '); const out = []; let cur = '';
  for (const w of words) { const s = cur ? cur + ' ' + w : w; if (ctx.measureText(s).width > maxW && cur) { out.push(cur); cur = w; } else cur = s; }
  if (cur) out.push(cur); return out;
}

// ---- липсинк из огибающей громкости озвучки ----
function lip(speaker, t) {
  const L = (window.LINES || []).filter((l) => l.speaker === speaker);
  for (const l of L) {
    if (t >= l.start && t < l.start + l.dur) {
      const f = (t - l.start) * FPS, i = Math.floor(f), k = f - i;
      const a = l.env[i] || 0, b = l.env[i + 1] || 0;
      return clamp(lerp(a, b, k) * 1.05);
    }
  }
  return 0;
}
function speaking(speaker, t) {
  return (window.LINES || []).some((l) => l.speaker === speaker && t >= l.start - 0.1 && t < l.start + l.dur + 0.1);
}
function lineAt(t) {
  return (window.LINES || []).find((l) => t >= l.start - 0.05 && t < l.start + l.dur + 0.55);
}
// моргание: возвращает открытость глаз 0..1
function blink(t, seed = 0, every = 3.1) {
  const ph = (t + seed * 1.37) % every;
  const d = 0.16;
  if (ph < d) return Math.abs(ph / d * 2 - 1);
  return 1;
}
function shake(t, amp, speed = 18, seed = 0) { return [noise1(t * speed, seed) * amp, noise1(t * speed, seed + 9) * amp]; }
