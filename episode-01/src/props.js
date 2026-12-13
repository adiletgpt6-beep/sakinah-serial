// ===== Реквизит и окружение (кешируемые текстуры) =====
const cache = {};
function cached(key, w, h, draw) {
  if (!cache[key]) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); cache[key] = c; }
  return cache[key];
}

// Ковёр на стене (процедурный орнамент)
function carpetTex() {
  return cached('carpet', 700, 900, (x, w, h) => {
    x.fillStyle = '#7e1c1c'; x.fillRect(0, 0, w, h);
    const border = (inset, col, wd) => { x.strokeStyle = col; x.lineWidth = wd; x.strokeRect(inset, inset, w - inset * 2, h - inset * 2); };
    border(18, '#2a1410', 26); border(48, '#c99a4a', 10); border(70, '#3a1a3a', 22); border(92, '#d7b46a', 4);
    // бордюр: ромбы
    for (let i = 0; i < 34; i++) {
      const p = 40 + i * (w - 80) / 33; [[p, 70], [p, h - 70]].forEach(([a, b]) => { x.fillStyle = i % 2 ? '#e0b860' : '#2f6f6a'; x.beginPath(); x.moveTo(a, b - 9); x.lineTo(a + 8, b); x.lineTo(a, b + 9); x.lineTo(a - 8, b); x.fill(); });
    }
    for (let i = 0; i < 44; i++) {
      const p = 40 + i * (h - 80) / 43; [[70, p], [w - 70, p]].forEach(([a, b]) => { x.fillStyle = i % 2 ? '#e0b860' : '#2f6f6a'; x.beginPath(); x.moveTo(a, b - 9); x.lineTo(a + 8, b); x.lineTo(a, b + 9); x.lineTo(a - 8, b); x.fill(); });
    }
    // поле с орнаментом
    const cx = w / 2, cy = h / 2;
    for (let gy = 140; gy < h - 120; gy += 70) for (let gx = 140; gx < w - 120; gx += 70) {
      x.save(); x.translate(gx, gy); x.rotate(Math.PI / 4);
      x.fillStyle = (gx + gy) % 140 ? '#a83226' : '#5a1416'; x.fillRect(-16, -16, 32, 32);
      x.fillStyle = '#d8a850'; x.fillRect(-5, -5, 10, 10); x.restore();
    }
    // медальон
    const med = (r, c) => { x.fillStyle = c; x.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, rr = i % 2 ? r * 0.72 : r; x.lineTo(cx + Math.cos(a) * rr * 0.8, cy + Math.sin(a) * rr); } x.fill(); };
    med(250, '#1f2a4a'); med(215, '#d4a54e'); med(190, '#8a1f22'); med(140, '#2d5f63'); med(100, '#e7c47a'); med(60, '#7a1515'); med(25, '#f0d590');
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; x.fillStyle = '#e6c071'; x.beginPath(); x.ellipse(cx + Math.cos(a) * 160, cy + Math.sin(a) * 200, 14, 26, a, 0, 7); x.fill(); }
    // угловые ромбы
    [[160, 190], [w - 160, 190], [160, h - 190], [w - 160, h - 190]].forEach(([a, b]) => { x.fillStyle = '#1f2a4a'; x.beginPath(); x.moveTo(a, b - 60); x.lineTo(a + 50, b); x.lineTo(a, b + 60); x.lineTo(a - 50, b); x.fill(); x.fillStyle = '#d4a54e'; x.beginPath(); x.moveTo(a, b - 30); x.lineTo(a + 25, b); x.lineTo(a, b + 30); x.lineTo(a - 25, b); x.fill(); });
    // ворс и потёртость
    const r = rng(11);
    for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(${r() > 0.5 ? '255,220,180' : '0,0,0'},${r() * 0.08})`; x.fillRect(r() * w, r() * h, 2, 2); }
  });
}

// Обои
function wallpaperTex() {
  return cached('wallpaper', 400, 400, (x, w, h) => {
    x.fillStyle = '#c9a77c'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) { x.fillStyle = 'rgba(120,80,40,0.12)'; x.fillRect(i * 100 + 46, 0, 8, h); }
    for (let gy = 0; gy < 4; gy++) for (let gx = 0; gx < 4; gx++) {
      const px = gx * 100 + (gy % 2) * 50, py = gy * 100 + 50;
      x.fillStyle = 'rgba(140,70,50,0.28)';
      for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; x.beginPath(); x.ellipse(px + Math.cos(a) * 10, py + Math.sin(a) * 10, 7, 12, a, 0, 7); x.fill(); }
      x.fillStyle = 'rgba(80,100,60,0.25)'; x.beginPath(); x.ellipse(px + 18, py + 18, 5, 12, 0.8, 0, 7); x.fill();
    }
    const r = rng(5); for (let i = 0; i < 3000; i++) { x.fillStyle = `rgba(80,50,20,${r() * 0.07})`; x.fillRect(r() * w, r() * h, 3, 3); }
  });
}

// Клетчатый плед
function plaidTex(key = 'plaid', a = '#8a2a22', b = '#3a2a40', c = '#e8d2a8') {
  return cached(key, 240, 240, (x, w, h) => {
    x.fillStyle = a; x.fillRect(0, 0, w, h);
    x.fillStyle = b; x.globalAlpha = 0.75; x.fillRect(0, 40, w, 50); x.fillRect(40, 0, 50, h);
    x.fillStyle = c; x.globalAlpha = 0.6; x.fillRect(0, 150, w, 10); x.fillRect(150, 0, 10, h);
    x.fillStyle = '#d9a440'; x.globalAlpha = 0.5; x.fillRect(0, 200, w, 5); x.fillRect(200, 0, 5, h);
    x.globalAlpha = 1; const r = rng(3);
    for (let i = 0; i < 2500; i++) { x.fillStyle = `rgba(0,0,0,${r() * 0.12})`; x.fillRect(r() * w, r() * h, 2, 4); }
  });
}
function patternFill(ctx, tex, ox = 0, oy = 0, scale = 1, rot = 0) {
  const p = ctx.createPattern(tex, 'repeat');
  p.setTransform(new DOMMatrix().translate(ox, oy).rotate(rot).scale(scale));
  return p;
}

// Складчатая ткань: заливка узором + тени складок
function cloth(ctx, pts, tex, folds = [], scale = 1, rot = 0, shade = 0.35) {
  ctx.save(); ctx.beginPath(); blobPath(ctx, pts); ctx.fillStyle = patternFill(ctx, tex, 0, 0, scale, rot); ctx.fill(); ctx.clip();
  folds.forEach(([x0, y0, x1, y1, wd]) => {
    ctx.strokeStyle = `rgba(20,5,10,${shade})`; ctx.lineWidth = wd; ctx.filter = 'blur(10px)';
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2 + 30, (y0 + y1) / 2, x1, y1); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,230,200,0.12)'; ctx.lineWidth = wd * 0.5;
    ctx.beginPath(); ctx.moveTo(x0 + wd, y0); ctx.quadraticCurveTo((x0 + x1) / 2 + 30 + wd, (y0 + y1) / 2, x1 + wd, y1); ctx.stroke();
  });
  ctx.filter = 'none'; ctx.restore();
}

// Окно со снежной зимней улицей
function drawWindow(ctx, x, y, w, h, t, o = {}) {
  ctx.save();
  // вид за окном
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = lg(ctx, 0, y, 0, y + h, [[0, o.night ? '#1d2c5a' : '#6d86b8'], [1, o.night ? '#4a5a8e' : '#b8c6e0']]);
  ctx.fillRect(x, y, w, h);
  const r = rng(21);
  for (let i = 0; i < 4; i++) { // дома-панельки
    const bx = x + i * w / 3.2 - 20, bw = w / 3.6, bh = h * (0.45 + r() * 0.3), by = y + h - bh;
    ctx.fillStyle = o.night ? '#2a3358' : '#8a96b4'; ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = '#e9eef8'; ctx.fillRect(bx, by - 4, bw, 6);
    for (let wy = by + 14; wy < y + h - 10; wy += 22) for (let wx = bx + 8; wx < bx + bw - 10; wx += 20) {
      const lit = r() > (o.night ? 0.55 : 0.85);
      ctx.fillStyle = lit ? '#ffcf73' : (o.night ? '#1c2244' : '#6a7898'); ctx.fillRect(wx, wy, 10, 12);
      if (lit && o.night) glow(ctx, wx + 5, wy + 6, 14, 'rgba(255,190,90,0.35)');
    }
  }
  // снег
  const sr = rng(8);
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  for (let i = 0; i < 70; i++) {
    const sx = x + ((sr() * w + Math.sin(t * 1.3 + i) * 12) % w), sy = y + ((sr() * h + t * (30 + sr() * 40)) % h);
    ellipse(ctx, sx, sy, 1.5 + sr() * 2.5, 1.5 + sr() * 2.5);
  }
  // иней по углам
  ctx.fillStyle = rg(ctx, x, y + h, 0, w * 0.5, [[0, 'rgba(235,245,255,0.85)'], [1, 'rgba(235,245,255,0)']]); ctx.fillRect(x, y, w, h);
  ctx.fillStyle = rg(ctx, x + w, y + h, 0, w * 0.4, [[0, 'rgba(235,245,255,0.7)'], [1, 'rgba(235,245,255,0)']]); ctx.fillRect(x, y, w, h);
  ctx.restore();
  // рама
  ctx.strokeStyle = '#e8e2d4'; ctx.lineWidth = 18; ctx.strokeRect(x, y, w, h);
  ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.moveTo(x, y + h * 0.3); ctx.lineTo(x + w, y + h * 0.3); ctx.stroke();
  ctx.strokeStyle = 'rgba(120,100,80,0.5)'; ctx.lineWidth = 3; ctx.strokeRect(x - 9, y - 9, w + 18, h + 18);
  // подоконник
  ctx.fillStyle = '#efe8da'; ctx.fillRect(x - 40, y + h + 6, w + 80, 26); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x - 40, y + h + 30, w + 80, 10);
  // тюль
  if (o.tulle !== false) {
    ctx.save(); ctx.globalAlpha = 0.42;
    for (let i = 0; i < 9; i++) { const px = x - 30 + i * (w + 60) / 8; ctx.fillStyle = i % 2 ? 'rgba(255,250,240,0.9)' : 'rgba(240,230,215,0.6)'; ctx.fillRect(px, y - 40, (w + 60) / 8 + 2, h + 40); }
    ctx.globalAlpha = 0.25; ctx.fillStyle = '#fff';
    const tr = rng(4); for (let i = 0; i < 60; i++) ellipse(ctx, x + tr() * w, y + tr() * h, 8, 8);
    ctx.restore();
  }
  ctx.restore();
}

function drawRadiator(ctx, x, y, w, h) {
  ctx.save();
  const n = Math.floor(w / 34);
  for (let i = 0; i < n; i++) {
    const px = x + i * 34; rrect(ctx, px, y, 30, h, 12);
    ctx.fillStyle = lg(ctx, px, 0, px + 30, 0, [[0, '#c9c2b4'], [0.5, '#efe9dc'], [1, '#a9a294']]); ctx.fill();
  }
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x, y + h - 8, n * 34, 8);
  ctx.restore();
}

// Настольная лампа с бахромой
function drawLamp(ctx, x, y, s = 1, glowA = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  glow(ctx, 0, -40, 380, 'rgba(255,170,70,0.55)', glowA);
  ctx.fillStyle = lg(ctx, -20, 0, 20, 0, [[0, '#5a3a20'], [0.5, '#b08050'], [1, '#4a2a14']]);
  ctx.fillRect(-10, -10, 20, 120); ellipse(ctx, 0, 112, 50, 14, '#3a2414');
  ctx.beginPath(); ctx.moveTo(-60, -110); ctx.lineTo(60, -110); ctx.lineTo(100, 0); ctx.lineTo(-100, 0); ctx.closePath();
  ctx.fillStyle = lg(ctx, 0, -110, 0, 0, [[0, '#ffd890'], [1, '#ffb050']]); ctx.fill();
  ctx.fillStyle = 'rgba(200,120,60,0.3)'; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 17, -110); ctx.lineTo(i * 29, 0); ctx.lineTo(i * 29 + 6, 0); ctx.lineTo(i * 17 + 4, -110); ctx.fill(); }
  ctx.strokeStyle = '#e09a4a'; ctx.lineWidth = 3; for (let i = -98; i <= 98; i += 7) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 16); ctx.stroke(); }
  glow(ctx, 0, -50, 150, 'rgba(255,220,150,0.8)', glowA);
  ctx.restore();
}

function drawClock(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 0, 44, 44, '#b02a2a'); ellipse(ctx, 0, 0, 36, 36, '#f4ecd8');
  ellipse(ctx, -30, -40, 14, 14, '#c8a050'); ellipse(ctx, 30, -40, 14, 14, '#c8a050');
  ctx.strokeStyle = '#222'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -24); ctx.moveTo(0, 0); ctx.lineTo(18, 6); ctx.stroke();
  ctx.strokeStyle = '#c33'; ctx.lineWidth = 2; const a = Math.floor(t) * 0.1; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(a) * 30, -Math.cos(a) * 30); ctx.stroke();
  ctx.fillStyle = '#5a1a1a'; ctx.fillRect(-28, 36, 10, 14); ctx.fillRect(18, 36, 10, 14);
  ctx.restore();
}

function drawMug(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -30, -40, 60, 70, 10); ctx.fillStyle = lg(ctx, -30, 0, 30, 0, [[0, '#d8d0c4'], [0.4, '#fffaf0'], [1, '#b0a898']]); ctx.fill();
  ctx.strokeStyle = '#e8e0d0'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(34, -6, 16, -1.4, 1.4); ctx.stroke();
  ctx.fillStyle = '#c33'; ctx.fillRect(-30, -14, 60, 8);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { ctx.beginPath(); const ph = t * 1.5 + i * 2; ctx.moveTo(-10 + i * 10, -48); ctx.bezierCurveTo(-30 + i * 10 + Math.sin(ph) * 12, -80, 10 + i * 10 + Math.cos(ph) * 12, -100, -5 + i * 10, -140); ctx.stroke(); }
  ctx.restore();
}

function drawPlant(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#a2552e'; ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(34, 0); ctx.lineTo(26, 54); ctx.lineTo(-26, 54); ctx.fill();
  for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.32; ctx.fillStyle = i % 2 ? '#3d7a3a' : '#2c5e2e'; ctx.beginPath(); ctx.ellipse(Math.cos(a) * 40, Math.sin(a) * 40 - 6, 14, 34, a + Math.PI / 2, 0, 7); ctx.fill(); }
  ctx.restore();
}

function drawTeddy(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const c = '#b98a62';
  ellipse(ctx, 0, 40, 46, 52, c); ellipse(ctx, 0, -30, 40, 36, c);
  ellipse(ctx, -30, -60, 14, 14, c); ellipse(ctx, 30, -60, 14, 14, c);
  ellipse(ctx, 0, -18, 16, 12, '#e8c8a8'); ellipse(ctx, -12, -36, 4, 5, '#222'); ellipse(ctx, 12, -36, 4, 5, '#222');
  ellipse(ctx, -38, 30, 14, 24, c); ellipse(ctx, 38, 30, 14, 24, c);
  ctx.fillStyle = '#d33a4a'; ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(-22, -8); ctx.lineTo(-22, 12); ctx.closePath(); ctx.moveTo(0, 2); ctx.lineTo(22, -8); ctx.lineTo(22, 12); ctx.fill();
  ctx.restore();
}

// Стена со старыми обоями
function drawWall(ctx, x, y, w, h, scale = 1) {
  ctx.save(); ctx.fillStyle = patternFill(ctx, wallpaperTex(), x, y, scale); ctx.fillRect(x, y, w, h); ctx.restore();
}
function drawCarpet(ctx, x, y, w, h) {
  ctx.save();
  ctx.drawImage(carpetTex(), x, y, w, h);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x + w, y + 10, 14, h);
  ctx.strokeStyle = '#e8d6b0'; ctx.lineWidth = 3;
  for (let i = 0; i < w; i += 9) { ctx.beginPath(); ctx.moveTo(x + i, y + h); ctx.lineTo(x + i + 2, y + h + 18); ctx.stroke(); }
  ctx.restore();
}
