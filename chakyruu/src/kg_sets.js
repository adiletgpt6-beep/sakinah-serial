// ===== Декорации и экраны v2 =====

// ---------- свадебный зал (тойкана) ----------
function chandelier(ctx, x, y, s, t, seed = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = 'rgba(210,170,90,0.8)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -400); ctx.lineTo(0, -40); ctx.stroke();
  const r = rng(seed);
  // хрустальные нити
  for (let i = 0; i < 26; i++) {
    const a = i / 26 * Math.PI * 2, rx = Math.cos(a) * 150, ry = Math.sin(a) * 34, len = 90 + r() * 90;
    ctx.strokeStyle = 'rgba(255,240,210,0.35)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx * 0.85, ry + len); ctx.stroke();
    for (let k = 0; k < 5; k++) { const yy = ry + k / 5 * len, xx = lerp(rx, rx * 0.85, k / 5); const tw = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.3 + k); ellipse(ctx, xx, yy, 3.5, 5, `rgba(255,250,235,${0.5 + tw * 0.5})`); }
  }
  ctx.strokeStyle = '#d8b060'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(0, 0, 150, 34, 0, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -40, 90, 20, 0, 0, 7); ctx.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, bx = Math.cos(a) * 150, by = Math.sin(a) * 34 - 18; ellipse(ctx, bx, by, 8, 14, '#fff6dc'); glow(ctx, bx, by, 60, 'rgba(255,210,140,0.7)', 0.8 + 0.2 * Math.sin(t * 7 + i)); }
  glow(ctx, 0, 40, 380, 'rgba(255,200,130,0.35)');
  ctx.restore();
}
function hallTable(ctx, x, y, s, t, seed) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  softShadow(ctx, 0, 120, 260, 40, 0.5);
  // стулья с золотыми чехлами
  for (let i = 0; i < 5; i++) { const cx = -220 + i * 110; rrect(ctx, cx - 34, -150, 68, 190, 20); ctx.fillStyle = lg(ctx, cx - 34, 0, cx + 34, 0, [[0, '#b08840'], [0.5, '#f0d68a'], [1, '#a07830']]); ctx.fill(); ctx.fillStyle = '#f6ead0'; ctx.fillRect(cx - 34, -40, 68, 30); }
  // скатерть
  ctx.fillStyle = lg(ctx, 0, -20, 0, 140, [[0, '#fffaf2'], [1, '#e0d6c8']]);
  ctx.beginPath(); ctx.ellipse(0, 0, 250, 46, 0, Math.PI, 0); ctx.lineTo(260, 130); ctx.quadraticCurveTo(0, 170, -260, 130); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(160,140,120,0.3)'; ctx.lineWidth = 4; for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(i * 55, 30); ctx.quadraticCurveTo(i * 58, 90, i * 60, 150); ctx.stroke(); }
  ellipse(ctx, 0, 0, 250, 46, '#fffdf8');
  // цветы и свечи
  const r = rng(seed);
  for (let i = 0; i < 14; i++) ellipse(ctx, (r() - 0.5) * 110, -30 - r() * 60, 18, 16, ['#f6c6cc', '#ffffff', '#f0a8b4', '#e8f0e0'][i % 4]);
  for (let i = 0; i < 3; i++) { const cx = -140 + i * 140; ctx.fillStyle = '#fff4dc'; ctx.fillRect(cx - 6, -70, 12, 50); ellipse(ctx, cx, -78, 5, 9 + Math.sin(t * 9 + i) * 2, '#ffd27a'); glow(ctx, cx, -78, 70, 'rgba(255,190,100,0.8)', 0.7 + 0.3 * Math.sin(t * 8 + i * 2)); }
  for (let i = 0; i < 6; i++) { const cx = -200 + i * 80; ellipse(ctx, cx, 14, 22, 7, 'rgba(255,255,255,0.9)'); ctx.strokeStyle = 'rgba(200,180,150,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, 10); ctx.lineTo(cx, -26); ctx.stroke(); }
  ctx.restore();
}
function weddingHall(ctx, t, o = {}) {
  ctx.fillStyle = lg(ctx, 0, 0, 0, H, [[0, '#1c0e08'], [0.4, '#4a2a16'], [0.7, '#6a4020'], [1, '#2a160c']]); ctx.fillRect(-200, -200, W + 400, H + 400);
  // задняя стена с арками
  for (let i = -1; i < 5; i++) {
    const x = 40 + i * 260;
    ctx.fillStyle = lg(ctx, 0, 300, 0, 1200, [[0, '#7a4a24'], [1, '#4a2a14']]); ctx.fillRect(x - 20, 300, 40, 900);
    ctx.fillStyle = lg(ctx, 0, 380, 0, 1150, [[0, 'rgba(255,200,130,0.35)'], [1, 'rgba(120,60,20,0.2)']]);
    ctx.beginPath(); ctx.moveTo(x + 40, 1150); ctx.lineTo(x + 40, 520); ctx.quadraticCurveTo(x + 130, 360, x + 220, 520); ctx.lineTo(x + 220, 1150); ctx.fill();
    ctx.strokeStyle = 'rgba(230,190,110,0.55)'; ctx.lineWidth = 6; ctx.stroke();
  }
  // цветочная арка молодожёнов
  const r = rng(77);
  for (let i = 0; i < 90; i++) { const a = Math.PI + (i / 90) * Math.PI, rr = 330 + r() * 40; ellipse(ctx, 540 + Math.cos(a) * rr, 1180 + Math.sin(a) * rr * 1.25, 22 + r() * 14, 20 + r() * 12, ['#f8d4d8', '#ffffff', '#f0aab8', '#d8e8c8', '#fff0c8'][i % 5]); }
  // гирлянды-огоньки под потолком
  for (let k = 0; k < 3; k++) for (let i = 0; i < 30; i++) { const x = i / 29 * (W + 200) - 100, y = 160 + k * 90 + Math.sin(i / 29 * Math.PI) * 80; glow(ctx, x, y, 22, 'rgba(255,210,140,0.9)', 0.6 + 0.4 * Math.sin(t * 2 + i + k)); }
  chandelier(ctx, 230, 360, 0.8, t, 3); chandelier(ctx, 860, 300, 0.95, t, 5);
  // пол — паркет с отражениями
  ctx.fillStyle = lg(ctx, 0, 1180, 0, H, [[0, '#5a3218'], [1, '#2a140a']]); ctx.fillRect(-200, 1180, W + 400, H);
  ctx.globalAlpha = 0.25; for (let i = 0; i < 18; i++) { ctx.strokeStyle = '#2a1408'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(540 + (i - 9) * 30, 1180); ctx.lineTo(540 + (i - 9) * 180, H); ctx.stroke(); } ctx.globalAlpha = 1;
  glow(ctx, 540, 1250, 500, 'rgba(255,190,110,0.25)');
  hallTable(ctx, 160, 1300, 0.75, t, 11); hallTable(ctx, 940, 1330, 0.8, t, 12);
  hallTable(ctx, 540, 1560, 1.0, t, 13);
}
// боке-огоньки поверх (передний план)
function bokeh(ctx, t, n = 18, seed = 3, col = '255,200,130', amp = 1) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = r() * W + Math.sin(t * 0.3 + i) * 20, y = r() * H, rr = 30 + r() * 90, a = (0.08 + r() * 0.14) * amp;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = rg(ctx, x, y, rr * 0.6, rr, [[0, `rgba(${col},${a})`], [0.85, `rgba(${col},${a * 0.9})`], [1, `rgba(${col},0)`]]);
    ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.fill(); ctx.restore();
  }
}
// световые лучи
function lightRays(ctx, x, y, ang, spread, len, col, a = 0.18, t = 0) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 6; i++) {
    const aa = ang + (i - 2.5) * spread / 6, w = spread / 10 * (0.6 + 0.4 * Math.sin(t * 0.7 + i * 1.7));
    ctx.fillStyle = lg(ctx, x, y, x + Math.cos(aa) * len, y + Math.sin(aa) * len, [[0, `rgba(${col},${a})`], [1, `rgba(${col},0)`]]);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(aa - w) * len, y + Math.sin(aa - w) * len); ctx.lineTo(x + Math.cos(aa + w) * len, y + Math.sin(aa + w) * len); ctx.fill();
  }
  ctx.restore();
}
function dust(ctx, t, x0, y0, w, h, n = 40, seed = 4) {
  const r = rng(seed); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const x = x0 + ((r() * w + t * (8 + r() * 14)) % w), y = y0 + ((r() * h + Math.sin(t * 0.5 + i) * 30) % h); ellipse(ctx, x, y, 2 + r() * 2, 2 + r() * 2, `rgba(255,240,210,${0.25 + 0.25 * Math.sin(t + i)})`); }
  ctx.restore();
}

// ---------- офис-студия Доса ----------
function bishkekView(ctx, x, y, w, h, t, night) {
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = night ? lg(ctx, 0, y, 0, y + h, [[0, '#0a1030'], [0.6, '#24285a'], [1, '#3a2a50']]) : lg(ctx, 0, y, 0, y + h, [[0, '#8cc4ec'], [0.55, '#cfe6f4'], [1, '#f4e8d8']]);
  ctx.fillRect(x, y, w, h);
  const m = [[x - 50, y + h * 0.62], [x + w * 0.12, y + h * 0.36], [x + w * 0.28, y + h * 0.5], [x + w * 0.46, y + h * 0.28], [x + w * 0.64, y + h * 0.46], [x + w * 0.82, y + h * 0.3], [x + w + 50, y + h * 0.5], [x + w + 50, y + h], [x - 50, y + h]];
  blob(ctx, m, night ? '#1a2048' : '#7f97b8');
  ctx.save(); ctx.beginPath(); blobPath(ctx, m); ctx.clip();
  [[0.12, 0.36], [0.46, 0.28], [0.82, 0.3]].forEach(([a, b]) => blob(ctx, [[x + w * a - 70, y + h * b + 70], [x + w * a, y + h * b], [x + w * a + 70, y + h * b + 70], [x + w * a + 20, y + h * b + 56], [x + w * a - 20, y + h * b + 64]], night ? 'rgba(200,210,255,0.5)' : '#f4f8ff'));
  ctx.restore();
  // дома
  const r = rng(21);
  for (let i = 0; i < 14; i++) {
    const bx = x + i * w / 13 - 20, bw = 50 + r() * 60, bh = h * (0.18 + r() * 0.28), by = y + h - bh;
    ctx.fillStyle = night ? '#141634' : ['#c8b8a8', '#d8ccc0', '#b8a898'][i % 3]; ctx.fillRect(bx, by, bw, bh);
    for (let k = 0; k < 18; k++) { const wx = bx + 8 + (k % 3) * (bw / 3), wy = by + 12 + Math.floor(k / 3) * 26; if (wy > y + h - 10) break; ctx.fillStyle = night ? (r() > 0.45 ? 'rgba(255,210,130,0.9)' : 'rgba(40,40,70,1)') : 'rgba(120,150,180,0.6)'; ctx.fillRect(wx, wy, 10, 14); }
  }
  // деревья
  if (!night) for (let i = 0; i < 9; i++) ellipse(ctx, x + i * w / 8, y + h - 10, 60, 40, i % 2 ? '#6a9a5a' : '#5a8a4c');
  if (night) for (let i = 0; i < 40; i++) ellipse(ctx, x + r() * w, y + r() * h * 0.3, 1.5, 1.5, `rgba(255,255,240,${0.5 + 0.5 * Math.sin(t * 2 + i)})`);
  ctx.restore();
}
function neonSign(ctx, x, y, text, t, col = '255,90,150', size = 64, on = 1) {
  ctx.save(); ctx.font = `900 ${size}px Montserrat`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const fl = on * (0.85 + 0.15 * Math.sin(t * 23) * Math.sin(t * 7));
  ctx.shadowColor = `rgba(${col},${fl})`; ctx.shadowBlur = 40; ctx.fillStyle = `rgba(${col},${0.9 * fl})`; ctx.fillText(text, x, y);
  ctx.shadowBlur = 10; ctx.fillStyle = `rgba(255,235,245,${fl})`; ctx.fillText(text, x, y);
  ctx.restore();
  glow(ctx, x, y, size * 5, `rgba(${col},0.35)`, fl);
}
function framedCard(ctx, x, y, w, h, rot, tone) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  softShadow(ctx, 6, h / 2 + 4, w * 0.6, 12, 0.3);
  ctx.fillStyle = '#e8dccc'; ctx.fillRect(-w / 2 - 8, -h / 2 - 8, w + 16, h + 16);
  ctx.fillStyle = tone; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.strokeStyle = 'rgba(180,140,80,0.8)'; ctx.lineWidth = 2; ctx.strokeRect(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16);
  ctx.fillStyle = 'rgba(150,90,100,0.6)'; ctx.fillRect(-w * 0.3, -h * 0.15, w * 0.6, 6); ctx.fillRect(-w * 0.2, 0, w * 0.4, 4); ctx.fillRect(-w * 0.25, h * 0.12, w * 0.5, 4);
  ctx.restore();
}
function plant(ctx, x, y, s, seed = 1, dark = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const r = rng(seed);
  for (let i = 0; i < 11; i++) { const a = -Math.PI / 2 + (r() - 0.5) * 2.2, L = 90 + r() * 80; ctx.save(); ctx.rotate(a + Math.PI / 2); blob(ctx, [[0, 0], [16, -L * 0.5], [0, -L], [-16, -L * 0.5]], dark ? '#1a3024' : ['#3f7a4a', '#4f8f56', '#2f6a3c'][i % 3]); ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -L * 0.9); ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = dark ? '#2a2020' : lg(ctx, -50, 0, 50, 0, [[0, '#b06a40'], [0.5, '#d88a58'], [1, '#9a5a34']]);
  ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(50, 0); ctx.lineTo(38, 90); ctx.lineTo(-38, 90); ctx.fill();
  ctx.restore();
}
function office(ctx, t, o = {}) {
  const night = !!o.night;
  ctx.fillStyle = night ? lg(ctx, 0, 0, 0, H, [[0, '#0e1022'], [1, '#141830']]) : lg(ctx, 0, 0, 0, H, [[0, '#efe4d4'], [1, '#d8c6b0']]);
  ctx.fillRect(-200, -200, W + 400, H + 400);
  // фактура стены (кирпич)
  ctx.globalAlpha = night ? 0.12 : 0.2;
  for (let row = 0; row < 40; row++) for (let c = -1; c < 12; c++) { const bx = c * 120 + (row % 2) * 60, by = row * 50; ctx.strokeStyle = night ? '#2a2e4a' : '#b89a7a'; ctx.lineWidth = 3; ctx.strokeRect(bx, by, 120, 50); }
  ctx.globalAlpha = 1;
  // большое окно
  const wx = o.winX ?? 560, wy = 180, ww = 560, wh = 900;
  bishkekView(ctx, wx, wy, ww, wh, t, night);
  ctx.strokeStyle = night ? '#1a1c30' : '#2a2a30'; ctx.lineWidth = 22; ctx.strokeRect(wx, wy, ww, wh);
  ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.moveTo(wx, wy + wh * 0.45); ctx.lineTo(wx + ww, wy + wh * 0.45); ctx.stroke();
  if (!night) { lightRays(ctx, wx + 120, wy + 80, 2.3, 0.9, 1600, '255,235,200', 0.11, t); dust(ctx, t, 0, 300, W, 1200, 50, 9); }
  // полка с образцами приглашений
  const sx = o.shelfX ?? 40;
  ctx.fillStyle = night ? '#1e1a20' : '#7a5232'; ctx.fillRect(sx, 640, 440, 18); ctx.fillRect(sx, 900, 440, 18);
  framedCard(ctx, sx + 80, 560, 110, 150, -0.04, night ? '#3a3040' : '#fbf2ee');
  framedCard(ctx, sx + 220, 570, 100, 130, 0.03, night ? '#2e2a3a' : '#f6e6ea');
  plant(ctx, sx + 360, 560, 0.55, 3, night);
  for (let i = 0; i < 7; i++) { ctx.fillStyle = night ? '#25202a' : ['#c86a5a', '#e8c070', '#6a8ab0', '#9ab07a', '#d89aa8', '#8a6a9a', '#e0d0b0'][i]; ctx.fillRect(sx + 20 + i * 34, 900 - 120 + (i % 2) * 10, 28, 120 - (i % 2) * 10); }
  ellipse(ctx, sx + 340, 880, 40, 22, night ? '#2a2630' : '#f0e8dc');
  // неон
  neonSign(ctx, sx + 220, 420, 'ЧАКЫРУУ', t, '255,90,150', 62, o.neon ?? 1);
  // фикус в углу
  plant(ctx, o.plantX ?? 980, 1500, 1.1, 8, night);
}
function desk(ctx, y, t, o = {}) {
  const night = !!o.night;
  ctx.fillStyle = night ? lg(ctx, 0, y, 0, H, [[0, '#3a2a22'], [1, '#140c08']]) : lg(ctx, 0, y, 0, H, [[0, '#c89060'], [1, '#7a4a28']]);
  ctx.fillRect(-100, y, W + 200, H - y + 100);
  ctx.fillStyle = night ? 'rgba(120,150,255,0.15)' : 'rgba(255,240,210,0.45)'; ctx.fillRect(-100, y, W + 200, 6);
  ctx.globalAlpha = 0.18; for (let i = 0; i < 10; i++) { ctx.strokeStyle = '#3a2010'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-100, y + 20 + i * 40); ctx.bezierCurveTo(300, y + 30 + i * 40, 700, y + 10 + i * 42, W + 100, y + 24 + i * 40); ctx.stroke(); } ctx.globalAlpha = 1;
}
function coffee(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  softShadow(ctx, 0, 70, 70, 14, 0.4);
  ctx.fillStyle = lg(ctx, -50, 0, 50, 0, [[0, '#d8d0c8'], [0.5, '#ffffff'], [1, '#c8c0b8']]); rrect(ctx, -50, -10, 100, 80, 18); ctx.fill();
  ctx.strokeStyle = '#e8e0d8'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(55, 25, 22, -1.2, 1.2); ctx.stroke();
  ellipse(ctx, 0, -10, 50, 12, '#5a3420');
  for (let i = 0; i < 3; i++) { ctx.strokeStyle = `rgba(255,255,255,${0.25 - i * 0.06})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-14 + i * 14, -20); ctx.bezierCurveTo(-30 + i * 14 + Math.sin(t * 2 + i) * 10, -60, 10 + i * 14, -80, -6 + i * 14 + Math.sin(t * 1.5 + i) * 12, -130); ctx.stroke(); }
  ctx.restore();
}
// ноутбук (вид сзади-сбоку: экран к персонажу) — светится
function laptopBack(ctx, x, y, s, glowCol = '170,200,255') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  softShadow(ctx, 0, 10, 260, 26, 0.45);
  ctx.fillStyle = lg(ctx, -240, 0, 240, 0, [[0, '#7a7e88'], [0.5, '#c8ccd4'], [1, '#6a6e78']]); rrect(ctx, -240, -330, 480, 330, 18); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.8)'; ellipse(ctx, 0, -170, 22, 26);
  ctx.fillStyle = '#9a9ea8'; rrect(ctx, -260, -6, 520, 18, 8); ctx.fill();
  ctx.restore();
  glow(ctx, x, y - 300 * s, 420 * s, `rgba(${glowCol},0.18)`);
}

// ---------- ночная спальня ----------
function bedroomNight(ctx, t, o = {}) {
  ctx.fillStyle = lg(ctx, 0, 0, 0, H, [[0, '#070a1a'], [1, '#0e1430']]); ctx.fillRect(-200, -200, W + 400, H + 400);
  // окно с жалюзи
  const wx = 600, wy = 200, ww = 420, wh = 640;
  bishkekView(ctx, wx, wy, ww, wh, t, true);
  for (let i = 0; i < 22; i++) { ctx.fillStyle = 'rgba(14,18,40,0.85)'; ctx.fillRect(wx, wy + i * 30, ww, 16); }
  ctx.strokeStyle = '#0a0c1c'; ctx.lineWidth = 18; ctx.strokeRect(wx, wy, ww, wh);
  // полосы лунного света на стене
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.transform(1, 0.35, -0.55, 1, 0, 0);
  for (let i = 0; i < 12; i++) { ctx.fillStyle = 'rgba(110,140,230,0.07)'; ctx.fillRect(-100 + i * 6, 700 + i * 40, 520, 18); }
  ctx.restore();
  // изголовье кровати
  ctx.fillStyle = lg(ctx, 0, 1050, 0, 1500, [[0, '#1c2040'], [1, '#0c0e22']]); rrect(ctx, -60, 1050, W + 120, 600, 40); ctx.fill();
  ctx.strokeStyle = 'rgba(120,140,220,0.15)'; ctx.lineWidth = 4; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(i * 130, 1070); ctx.lineTo(i * 130, 1600); ctx.stroke(); }
  // тумбочка и часы
  if (o.clock !== false) {
    ctx.fillStyle = '#10142a'; ctx.fillRect(o.clockX ?? 60, 1380, 260, 400);
    const cx = (o.clockX ?? 60) + 130;
    ctx.fillStyle = '#05060e'; rrect(ctx, cx - 100, 1290, 200, 90, 14); ctx.fill();
    ctx.save(); ctx.font = '900 64px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = '#ff3040'; ctx.shadowBlur = 24; ctx.fillStyle = '#ff4a5a';
    ctx.fillText(Math.floor(t * 2) % 2 ? '02:47' : '02 47', cx, 1338); ctx.restore();
    glow(ctx, cx, 1338, 220, 'rgba(255,50,60,0.3)');
  }
}

// ---------- экраны ----------
function uiFont(c, w, k, wt = 800) { c.font = `${wt} ${w * k}px Montserrat`; }
// мессенджер: переписка
function chatScreen(c, w, h, t, msgs) {
  c.save(); c.beginPath(); c.roundRect(0, 0, w, h, 40); c.clip();
  c.fillStyle = '#e8ddd4'; c.fillRect(0, 0, w, h);
  const r = rng(5); c.globalAlpha = 0.08; for (let i = 0; i < 60; i++) { c.strokeStyle = '#7a6a5a'; c.lineWidth = 3; c.beginPath(); c.arc(r() * w, r() * h, 10 + r() * 14, 0, 4); c.stroke(); } c.globalAlpha = 1;
  c.fillStyle = '#1f5c4c'; c.fillRect(0, 0, w, 170);
  ellipse(c, 90, 110, 44, 44, '#c87a9a'); c.fillStyle = '#fff'; uiFont(c, w, 0.08, 900); c.textAlign = 'center'; c.fillText('А', 90, 138);
  c.textAlign = 'left'; uiFont(c, w, 0.062, 900); c.fillText('Айпери', 150, 104); uiFont(c, w, 0.04); c.fillStyle = 'rgba(255,255,255,0.75)'; c.fillText(t > 0.3 ? 'жазып жатат...' : 'онлайн', 150, 146);
  let y = 230;
  msgs.forEach((m) => {
    if (t < m.at) return;
    const k = easeOut(range(t, m.at, m.at + 0.25));
    uiFont(c, w, 0.05); const lines = wrap(c, m.text, w * 0.66); const bh = 40 + lines.length * w * 0.066;
    const bw = Math.max(...lines.map((l) => c.measureText(l).width)) + 60, bx = m.me ? w - bw - 26 : 26;
    c.save(); c.globalAlpha = k; c.translate(0, (1 - k) * 30);
    c.fillStyle = m.me ? '#d6f5c4' : '#ffffff'; c.shadowColor = 'rgba(0,0,0,0.15)'; c.shadowBlur = 6; c.shadowOffsetY = 3; c.beginPath(); c.roundRect(bx, y, bw, bh, 26); c.fill(); c.shadowColor = 'transparent';
    c.fillStyle = '#222'; lines.forEach((l, i) => c.fillText(l, bx + 30, y + 52 + i * w * 0.066));
    c.fillStyle = '#8a9a8a'; uiFont(c, w, 0.032); c.fillText(m.time || '17:42', bx + bw - 100, y + bh - 14);
    c.restore(); y += bh + 24;
  });
  if (msgs.some((m) => t < m.at && t > m.at - 1.2)) { // «печатает...»
    c.fillStyle = '#fff'; c.beginPath(); c.roundRect(26, y, 150, 70, 30); c.fill();
    for (let i = 0; i < 3; i++) ellipse(c, 66 + i * 34, y + 35 + Math.sin(t * 10 + i) * 5, 9, 9, '#9aa');
  }
  c.restore();
}
// конструктор приглашений на ноутбуке
function builderScreen(c, w, h, t, guest) {
  c.fillStyle = '#f6f2f0'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#2a2232'; c.fillRect(0, 0, w * 0.26, h);
  c.fillStyle = '#ff7aa8'; uiFont(c, w, 0.026, 900); c.textAlign = 'left'; c.fillText('ЧАКЫРУУ', w * 0.03, h * 0.09);
  ['Дизайн', 'Конок тизмеси', 'Карта', 'Таймер', 'Анкета'].forEach((s, i) => { c.fillStyle = i === 1 ? 'rgba(255,122,168,0.25)' : 'transparent'; c.fillRect(0, h * 0.15 + i * h * 0.09 - h * 0.05, w * 0.26, h * 0.08); c.fillStyle = '#e8e0ee'; uiFont(c, w, 0.02); c.fillText(s, w * 0.04, h * 0.15 + i * h * 0.09); });
  // превью карточки
  const cx = w * 0.63, cw = w * 0.5;
  c.fillStyle = '#fff'; c.shadowColor = 'rgba(0,0,0,0.15)'; c.shadowBlur = 20; c.fillRect(cx - cw / 2, h * 0.08, cw, h * 0.84); c.shadowColor = 'transparent';
  c.strokeStyle = '#e0b0bc'; c.lineWidth = 3; c.strokeRect(cx - cw / 2 + 16, h * 0.08 + 16, cw - 32, h * 0.84 - 32);
  c.textAlign = 'center'; c.fillStyle = '#9a7a6a'; uiFont(c, w, 0.02); c.fillText('АЗАМАТ & АЙДАНА', cx, h * 0.2);
  c.fillStyle = '#9a4a68'; uiFont(c, w, 0.036, 900);
  const shown = guest.slice(0, Math.floor(range(t, 0, 0.7) * guest.length + 0.001));
  c.fillText(`Урматтуу ${shown}${Math.floor(t * 4) % 2 ? '|' : ''}`, cx, h * 0.34);
  c.fillStyle = '#7a5a5a'; uiFont(c, w, 0.019); c.fillText('Сизди үйлөнүү тоюбузга чакырабыз!', cx, h * 0.44);
  c.fillStyle = '#b06a88'; uiFont(c, w, 0.03, 900); c.fillText('14-март · 17:00', cx, h * 0.6);
  c.fillStyle = '#8a6a6a'; uiFont(c, w, 0.02); c.fillText('«Ак Сарай» тойканасы', cx, h * 0.69);
  c.fillStyle = '#e8909c'; c.beginPath(); c.roundRect(cx - w * 0.12, h * 0.76, w * 0.24, h * 0.08, 30); c.fill(); c.fillStyle = '#fff'; uiFont(c, w, 0.02, 900); c.fillText('Ооба, келем', cx, h * 0.815);
}
// список гостей
const GUESTS = ['Нурлан байке', 'Гүлзада эже', 'Бакыт таеке', 'Жылдыз жеңе', 'Эрлан', 'Чолпон', 'Мирлан', 'Асел эже', 'Самат байке', 'Динара', 'Улан', 'Айпери', 'Нургүл', 'Тилек', 'Айбек'];
function guestList(c, w, h, scroll, hl) {
  c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#2a2232'; c.fillRect(0, 0, w, h * 0.12);
  c.fillStyle = '#fff'; uiFont(c, w, 0.034, 900); c.textAlign = 'left'; c.fillText('Конок тизмеси · 600', w * 0.05, h * 0.08);
  c.save(); c.beginPath(); c.rect(0, h * 0.12, w, h * 0.88); c.clip();
  const rowH = h * 0.11;
  GUESTS.forEach((g, i) => {
    const y = h * 0.12 + i * rowH - scroll * rowH;
    if (y < h * 0.05 || y > h) return;
    const isH = g === 'Айпери' && hl > 0;
    c.fillStyle = isH ? `rgba(255,70,90,${0.18 + 0.12 * hl})` : (i % 2 ? '#faf6f8' : '#ffffff'); c.fillRect(0, y, w, rowH);
    ellipse(c, w * 0.08, y + rowH / 2, rowH * 0.3, rowH * 0.3, ['#e8a0b0', '#a0c0e8', '#b0d8a0', '#e8d0a0'][i % 4]);
    c.fillStyle = '#fff'; uiFont(c, w, 0.03, 900); c.textAlign = 'center'; c.fillText(g[0], w * 0.08, y + rowH * 0.62);
    c.textAlign = 'left'; c.fillStyle = isH ? '#c01830' : '#2a2a30'; uiFont(c, w, 0.034, isH ? 900 : 800); c.fillText(g, w * 0.16, y + rowH * 0.62);
    c.fillStyle = '#8ac08a'; uiFont(c, w, 0.026); c.textAlign = 'right'; c.fillText('✓ даяр', w * 0.95, y + rowH * 0.62);
  });
  c.restore();
}
// отправка
function sendScreen(c, w, h, k) {
  c.fillStyle = '#1a1424'; c.fillRect(0, 0, w, h);
  c.textAlign = 'center'; c.fillStyle = '#ffffff'; uiFont(c, w, 0.042, 900); c.fillText(k < 1 ? 'Чакыруулар жөнөтүлүүдө...' : 'Бардыгы жөнөтүлдү!', w / 2, h * 0.3);
  c.fillStyle = k < 1 ? '#ff7aa8' : '#6ae0a0'; uiFont(c, w, 0.16, 900); c.fillText(String(Math.floor(easeInOut(k) * 600)), w / 2, h * 0.58);
  c.fillStyle = 'rgba(255,255,255,0.6)'; uiFont(c, w, 0.03); c.fillText('/ 600 конок', w / 2, h * 0.68);
  c.fillStyle = 'rgba(255,255,255,0.12)'; c.beginPath(); c.roundRect(w * 0.12, h * 0.78, w * 0.76, 24, 12); c.fill();
  c.fillStyle = k < 1 ? '#ff7aa8' : '#6ae0a0'; c.beginPath(); c.roundRect(w * 0.12, h * 0.78, w * 0.76 * easeInOut(k), 24, 12); c.fill();
}
// экран блокировки с уведомлением RSVP
function lockScreen(c, w, h, t, k) {
  c.save(); c.beginPath(); c.roundRect(0, 0, w, h, 40); c.clip();
  c.fillStyle = lg(c, 0, 0, w, h, [[0, '#1a1440'], [1, '#3a1a3a']]); c.fillRect(0, 0, w, h);
  c.textAlign = 'center'; c.fillStyle = 'rgba(255,255,255,0.92)'; uiFont(c, w, 0.24, 900); c.fillText('02:47', w / 2, h * 0.22);
  uiFont(c, w, 0.045); c.fillText('Бейшемби, 17-декабрь', w / 2, h * 0.28);
  if (k > 0) {
    const y = h * 0.36 + (1 - easeOut(k)) * -60;
    c.save(); c.globalAlpha = clamp(k * 2);
    c.fillStyle = 'rgba(245,245,250,0.95)'; c.beginPath(); c.roundRect(w * 0.05, y, w * 0.9, h * 0.25, 34); c.fill();
    ellipse(c, w * 0.14, y + 64, 30, 30, '#ff7aa8'); c.fillStyle = '#fff'; uiFont(c, w, 0.05, 900); c.fillText('Ч', w * 0.14, y + 82);
    c.textAlign = 'left'; c.fillStyle = '#666'; uiFont(c, w, 0.038); c.fillText('sakinah.day · азыр', w * 0.21, y + 76);
    c.fillStyle = '#111'; uiFont(c, w, 0.05, 900); c.fillText('Айпери: «Ооба, келем»', w * 0.1, y + 150);
    c.fillStyle = '#333'; uiFont(c, w, 0.044); wrap(c, '«Азамат сага баарын айттыбы? Тойдо көрүшөбүз.»', w * 0.78).forEach((l, i) => c.fillText(l, w * 0.1, y + 210 + i * 54));
    c.restore();
  }
  c.restore();
}
// журнал изменений списка
function logScreen(c, w, h, t, typed) {
  c.fillStyle = '#0e0c16'; c.fillRect(0, 0, w, h);
  c.textAlign = 'left'; c.fillStyle = '#ff7aa8'; uiFont(c, w, 0.03, 900); c.fillText('Коноктордун тизмеси · тарых', w * 0.05, h * 0.1);
  const rows = [['Нурлан байке', 'кошулду', 'Азамат'], ['Гүлзада эже', 'кошулду', 'Азамат'], ['Бакыт таеке', 'кошулду', 'Апа'], ['Айпери', 'кошулду', null]];
  rows.forEach(([n, a, who], i) => {
    const y = h * 0.22 + i * h * 0.17, last = who === null;
    c.fillStyle = last ? 'rgba(255,60,80,0.16)' : 'rgba(255,255,255,0.05)'; c.fillRect(w * 0.04, y - h * 0.08, w * 0.92, h * 0.14);
    c.fillStyle = last ? '#ff5a6a' : '#e8e4f0'; uiFont(c, w, 0.03, 900); c.fillText(n, w * 0.07, y);
    c.fillStyle = 'rgba(255,255,255,0.5)'; uiFont(c, w, 0.022); c.fillText(`${a} · ${last ? '16-декабрь, 23:14' : '14-декабрь'}`, w * 0.07, y + h * 0.045);
    c.textAlign = 'right'; c.fillStyle = 'rgba(255,255,255,0.75)'; uiFont(c, w, 0.024);
    c.fillText(last ? `Кошкон: ${typed}${Math.floor(t * 3) % 2 ? '█' : ''}` : `Кошкон: ${who}`, w * 0.94, y + h * 0.02); c.textAlign = 'left';
  });
}
// корпус ноутбука спереди (экран к зрителю)
function laptopFront(ctx, x, y, s, screenFn) {
  const w = 900, h = 580;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  softShadow(ctx, 0, h / 2 + 50, w * 0.6, 40, 0.5);
  ctx.fillStyle = '#1e1e24'; rrect(ctx, -w / 2, -h / 2, w, h, 26); ctx.fill();
  ctx.save(); ctx.translate(-w / 2 + 24, -h / 2 + 24); ctx.beginPath(); ctx.rect(0, 0, w - 48, h - 60); ctx.clip(); screenFn(ctx, w - 48, h - 60); ctx.restore();
  ctx.fillStyle = lg(ctx, 0, h / 2, 0, h / 2 + 60, [[0, '#c8ccd4'], [1, '#8a8e98']]); ctx.beginPath(); ctx.moveTo(-w / 2 - 40, h / 2); ctx.lineTo(w / 2 + 40, h / 2); ctx.lineTo(w / 2 + 70, h / 2 + 46); ctx.lineTo(-w / 2 - 70, h / 2 + 46); ctx.fill();
  ctx.restore();
}
// иконка WhatsApp-подобного чата (зелёный пузырь с трубкой)
function waIcon(ctx, x, y, r) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#25d366'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-r * 0.75, r * 0.55); ctx.lineTo(-r * 0.95, r * 1.0); ctx.lineTo(-r * 0.35, r * 0.85); ctx.fill();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = r * 0.1; ctx.beginPath(); ctx.arc(0, 0, r * 0.68, 0, 7); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.rotate(-0.6);
  rrect(ctx, -r * 0.14, -r * 0.42, r * 0.28, r * 0.84, r * 0.12); ctx.fill();
  ctx.restore();
}
