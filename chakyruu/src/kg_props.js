// ===== Окружение сериала «Чакыруу» =====

// Ночной Бишкек: горы Ала-Тоо, огни города, звёзды
function nightCity(ctx, t, o = {}) {
  ctx.fillStyle = lg(ctx, 0, 0, 0, H, [[0, '#0b1030'], [0.45, '#1f2a5e'], [0.62, '#4a3a6e'], [0.75, '#1a1838'], [1, '#0a0a1a']]);
  ctx.fillRect(-100, -100, W + 200, H + 200);
  const r = rng(3);
  for (let i = 0; i < 120; i++) { const a = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i)); ellipse(ctx, r() * W, r() * H * 0.45, 1.5 + r() * 1.5, 1.5 + r() * 1.5, `rgba(255,255,240,${a * 0.8})`); }
  ellipse(ctx, 820, 260, 60, 60, '#fff6d8'); glow(ctx, 820, 260, 220, 'rgba(255,240,200,0.35)');
  // горы
  const m = [[-100, 1100], [80, 880], [220, 960], [380, 780], [520, 900], [680, 760], [820, 880], [980, 800], [1180, 1000], [1180, 1250], [-100, 1250]];
  blob(ctx, m, '#2a3060');
  ctx.save(); ctx.beginPath(); blobPath(ctx, m); ctx.clip();
  [[380, 780], [680, 760], [980, 800], [80, 880]].forEach(([x, y]) => blob(ctx, [[x - 70, y + 70], [x, y], [x + 70, y + 70], [x + 30, y + 60], [x, y + 85], [x - 30, y + 60]], 'rgba(230,235,255,0.85)'));
  ctx.restore();
  blob(ctx, [[-100, 1150], [200, 1060], [500, 1120], [800, 1040], [1180, 1120], [1180, 1300], [-100, 1300]], '#181a3a');
  // огни города
  for (let i = 0; i < 160; i++) { const x = r() * W, y = 1150 + r() * 160; const c = r() > 0.4 ? '255,200,120' : '255,240,220'; ellipse(ctx, x, y, 2.5, 2.5, `rgba(${c},0.9)`); if (i % 4 === 0) glow(ctx, x, y, 16, `rgba(${c},0.4)`); }
}

// гирлянда с лампочками
function stringLights(ctx, t, y0 = 120, sag = 90, n = 14, blur = 0) {
  ctx.save(); ctx.strokeStyle = 'rgba(40,30,20,0.9)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-40, y0); ctx.quadraticCurveTo(W / 2, y0 + sag * 2, W + 40, y0); ctx.stroke();
  for (let i = 0; i < n; i++) {
    const k = (i + 0.5) / n, x = lerp(-40, W + 40, k), y = (1 - k) * (1 - k) * y0 + 2 * (1 - k) * k * (y0 + sag * 2) + k * k * y0 + 18;
    const a = 0.75 + 0.25 * Math.sin(t * 3 + i * 1.7);
    glow(ctx, x, y, 70, `rgba(255,190,90,${0.55 * a})`); ellipse(ctx, x, y, 9, 12, `rgba(255,236,170,${a})`);
  }
  ctx.restore();
}

// Шырдак / туш кийиз на стене (кочкор мүйүз — бараньи рога)
function shyrdakTex() {
  return cached('shyrdak', 800, 560, (x, w, h) => {
    x.fillStyle = '#9e1c22'; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#f2e6cc'; x.lineWidth = 6; x.strokeRect(14, 14, w - 28, h - 28); x.strokeRect(40, 40, w - 80, h - 80);
    const horn = (cx, cy, s, col) => {
      x.save(); x.translate(cx, cy); x.scale(s, s); x.fillStyle = col;
      [-1, 1].forEach((d) => { x.save(); x.scale(d, 1); x.beginPath(); x.moveTo(0, 30); x.bezierCurveTo(10, -10, 60, -40, 70, 0); x.bezierCurveTo(78, 30, 40, 40, 38, 14); x.bezierCurveTo(36, 0, 54, -2, 52, 10); x.bezierCurveTo(50, 22, 30, 20, 22, 8); x.bezierCurveTo(14, 20, 12, 30, 12, 40); x.closePath(); x.fill(); x.restore(); });
      x.fillRect(-8, 20, 16, 40); x.restore();
    };
    for (let gy = 0; gy < 3; gy++) for (let gx = 0; gx < 4; gx++) horn(130 + gx * 180, 130 + gy * 150, 1.1, (gx + gy) % 2 ? '#f2e6cc' : '#1f3e6a');
    for (let i = 0; i < 26; i++) { x.fillStyle = i % 2 ? '#f0c040' : '#1f3e6a'; x.beginPath(); const px = 30 + i * (w - 60) / 25; x.moveTo(px, 20); x.lineTo(px + 10, 30); x.lineTo(px, 40); x.lineTo(px - 10, 30); x.fill(); x.beginPath(); x.moveTo(px, h - 40); x.lineTo(px + 10, h - 30); x.lineTo(px, h - 20); x.lineTo(px - 10, h - 30); x.fill(); }
    const r = rng(2); for (let i = 0; i < 5000; i++) { x.fillStyle = `rgba(0,0,0,${r() * 0.08})`; x.fillRect(r() * w, r() * h, 2, 2); }
  });
}

// Кыргызская гостиная
function kgRoom(ctx, t, o = {}) {
  ctx.fillStyle = lg(ctx, 0, 0, 0, H, [[0, '#e8d2b0'], [1, '#c8a880']]); ctx.fillRect(-200, -200, W + 400, H + 400);
  const r = rng(9); ctx.fillStyle = 'rgba(160,110,60,0.12)';
  for (let i = 0; i < 40; i++) { const px = r() * W, py = r() * H; for (let k = 0; k < 4; k++) { const a = k / 4 * 6.28; ellipse(ctx, px + Math.cos(a) * 9, py + Math.sin(a) * 9, 6, 6); } }
  if (o.shyrdak) { const [x, y, w, h] = o.shyrdak; ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x + 12, y + 12, w, h); ctx.drawImage(shyrdakTex(), x, y, w, h); }
  if (o.window) {
    const [x, y, w, h] = o.window;
    ctx.fillStyle = lg(ctx, 0, y, 0, y + h, [[0, '#f8e6c0'], [1, '#f0c890']]); ctx.fillRect(x, y, w, h);
    glow(ctx, x + w / 2, y + h / 2, w, 'rgba(255,230,170,0.35)');
    ctx.strokeStyle = '#fff8ee'; ctx.lineWidth = 16; ctx.strokeRect(x, y, w, h); ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.stroke();
    [[x - 90, 1], [x + w + 10, -1]].forEach(([cx]) => { ctx.fillStyle = lg(ctx, cx, 0, cx + 80, 0, [[0, '#c86a3a'], [0.5, '#e8945a'], [1, '#b05a30']]); ctx.fillRect(cx, y - 60, 80, h + 140); });
  }
  if (o.shelf) { // полка с пиалами
    const [x, y] = o.shelf; ctx.fillStyle = '#6a3e20'; ctx.fillRect(x, y, 300, 16);
    for (let i = 0; i < 5; i++) { ctx.fillStyle = '#f6f2ea'; ctx.beginPath(); ctx.arc(x + 30 + i * 60, y, 22, Math.PI, 0); ctx.fill(); ctx.strokeStyle = '#2a5aa0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x + 30 + i * 60, y - 2, 18, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); }
  }
}

// Дасторкон: стол с чайником, пиалами, боорсоками
function dastorkon(ctx, y, t, o = {}) {
  ctx.fillStyle = lg(ctx, 0, y, 0, H, [[0, '#a82a2a'], [1, '#6a1414']]);
  ctx.beginPath(); ctx.moveTo(-100, y); ctx.lineTo(W + 100, y); ctx.lineTo(W + 100, H + 100); ctx.lineTo(-100, H + 100); ctx.fill();
  ctx.strokeStyle = '#f0c040'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-100, y + 16); ctx.lineTo(W + 100, y + 16); ctx.stroke();
  const r = rng(4);
  if (o.boorsok !== false) { // тарелка с боорсоками
    const px = o.plateX ?? 240, py = y + 120;
    ellipse(ctx, px, py, 150, 46, '#f4efe6'); ellipse(ctx, px, py - 4, 130, 36, '#e8e0d2');
    for (let i = 0; i < 18; i++) { const x = px + (r() - 0.5) * 210, yy = py - 10 + (r() - 0.5) * 40 - Math.abs(x - px) * -0.02; rrect(ctx, x - 16, yy - 10, 32, 22, 8); ctx.fillStyle = r() > 0.5 ? '#d89a48' : '#c8822e'; ctx.fill(); }
  }
  if (o.tea !== false) {
    const px = o.teaX ?? 820, py = y + 90;
    ellipse(ctx, px, py + 40, 80, 20, 'rgba(0,0,0,0.25)');
    blob(ctx, [[px - 70, py + 40], [px - 80, py - 20], [px - 40, py - 70], [px + 40, py - 70], [px + 80, py - 20], [px + 70, py + 40]], '#f6f2ea', '#c8c0b0', 3);
    ctx.strokeStyle = '#2a5aa0'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(px - 70, py - 10); ctx.lineTo(px + 70, py - 10); ctx.stroke();
    ctx.strokeStyle = '#f6f2ea'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(px - 76, py); ctx.quadraticCurveTo(px - 130, py - 20, px - 140, py - 60); ctx.stroke();
    ellipse(ctx, px, py - 74, 26, 10, '#e8e0d0');
    for (let i = 0; i < 2; i++) { const qx = px - 260 + i * 120 + 200, qy = y + 210; ellipse(ctx, qx, qy, 46, 18, '#f6f2ea'); ctx.fillStyle = '#f6f2ea'; ctx.beginPath(); ctx.moveTo(qx - 46, qy); ctx.quadraticCurveTo(qx, qy + 60, qx + 46, qy); ctx.fill(); ellipse(ctx, qx, qy, 40, 13, '#b8642a'); }
  }
}

// Бумажное приглашение (карточка)
function paperCard(ctx, x, y, w, h, rot = 0, big = false) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(-w / 2 + 8, -h / 2 + 10, w, h);
  ctx.fillStyle = lg(ctx, 0, -h / 2, 0, h / 2, [[0, '#fffaf0'], [1, '#f2e6d0']]); ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.strokeStyle = '#c9a050'; ctx.lineWidth = Math.max(2, w * 0.012); ctx.strokeRect(-w / 2 + w * 0.05, -h / 2 + w * 0.05, w * 0.9, h - w * 0.1);
  if (big) {
    ctx.textAlign = 'center'; ctx.fillStyle = '#8a6a3a';
    ctx.font = `800 ${w * 0.045}px Montserrat`; ctx.fillText('ҮЙЛӨНҮҮ ТОЮНА ЧАКЫРУУ', 0, -h * 0.32);
    ctx.fillStyle = '#b08040'; ctx.font = `900 ${w * 0.072}px Montserrat`; ctx.fillText('АЗАМАТ & АЙДАНА', 0, -h * 0.16);
    ctx.fillStyle = '#5a4020'; ctx.font = `800 ${w * 0.05}px Montserrat`; ctx.fillText('Тойдун күнү:', 0, h * 0.0);
    ctx.fillStyle = '#9a2a2a'; ctx.font = `900 ${w * 0.1}px Montserrat`; ctx.fillText('29-ФЕВРАЛЬ', 0, h * 0.18);
    ctx.fillStyle = '#5a4020'; ctx.font = `800 ${w * 0.042}px Montserrat`; ctx.fillText('саат 17:00 · «Ак Сарай»', 0, h * 0.32);
  } else {
    ctx.fillStyle = '#b08040'; ctx.fillRect(-w * 0.3, -h * 0.2, w * 0.6, h * 0.05); ctx.fillRect(-w * 0.2, -h * 0.05, w * 0.4, h * 0.04); ctx.fillRect(-w * 0.25, h * 0.08, w * 0.5, h * 0.04);
  }
  ctx.restore();
}

// Красный маркер-обводка
function redCircle(ctx, x, y, rx, ry, k) {
  ctx.save(); ctx.strokeStyle = '#e02020'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, -0.05, -0.4, -0.4 + Math.PI * 2.15 * clamp(k)); ctx.stroke(); ctx.restore();
}

function trashBin(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = lg(ctx, -120, 0, 120, 0, [[0, '#4a5a6a'], [0.5, '#8a9aaa'], [1, '#3a4a5a']]);
  ctx.beginPath(); ctx.moveTo(-120, 0); ctx.lineTo(120, 0); ctx.lineTo(95, 300); ctx.lineTo(-95, 300); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 6; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 40, 30); ctx.lineTo(i * 32, 280); ctx.stroke(); }
  ellipse(ctx, 0, 0, 124, 26, '#2a3440'); ellipse(ctx, 0, -2, 112, 20, '#141a20');
  ctx.restore();
}

// Дверной проём
function doorway(ctx, x, w, open = 1) {
  ctx.fillStyle = '#5a3418'; ctx.fillRect(x - 30, -50, w + 60, H + 100);
  ctx.fillStyle = lg(ctx, 0, 0, 0, H, [[0, '#f0dcb8'], [1, '#d0b088']]); ctx.fillRect(x, 0, w, H);
  glow(ctx, x + w / 2, H * 0.3, w, 'rgba(255,230,180,0.4)');
}

// ===== Экран телефона с онлайн-приглашением =====
function inviteScreen(ctx, w, h, t, guest = 'Айпери') {
  // t — время прокрутки 0..1
  ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 40); ctx.clip();
  ctx.fillStyle = lg(ctx, 0, 0, 0, h, [[0, '#fdf2ee'], [1, '#f4dcd8']]); ctx.fillRect(0, 0, w, h);
  const scroll = easeInOut(t) * h * 1.9;
  ctx.translate(0, -scroll);
  // розы по углам
  const rose = (x, y, r) => { for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; ellipse(ctx, x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5, r * 0.6, r * 0.6, i % 2 ? '#f6c6cc' : '#f0b0b8'); } ellipse(ctx, x, y, r * 0.5, r * 0.5, '#e8909c'); };
  rose(30, 240, 40); rose(w - 20, 300, 46); rose(40, 620, 36); rose(w - 30, 680, 40);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#9a7a6a'; ctx.font = `800 ${w * 0.04}px Montserrat`; ctx.fillText('АЗАМАТ & АЙДАНА', w / 2, 90);
  ctx.fillStyle = '#9a4a68'; ctx.font = `900 ${w * 0.085}px Montserrat`; ctx.fillText(`Урматтуу ${guest}!`, w / 2, 160);
  ctx.fillStyle = '#7a5a5a'; ctx.font = `800 ${w * 0.038}px Montserrat`; ctx.fillText('Сизди үйлөнүү тоюбузга чакырабыз!', w / 2, 210);
  // конверт с печатью
  ctx.save(); ctx.translate(w / 2, 420);
  rrect(ctx, -w * 0.38, -110, w * 0.76, 220, 16); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.strokeStyle = '#ead8d4'; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-w * 0.38, -110); ctx.lineTo(0, 10); ctx.lineTo(w * 0.38, -110); ctx.strokeStyle = '#e4d0cc'; ctx.stroke();
  ellipse(ctx, 0, 10, 40, 40, '#e8a0a8'); ellipse(ctx, 0, 10, 28, 28, '#f0b8be');
  ctx.restore();
  // календарь
  ctx.fillStyle = '#9a4a68'; ctx.font = `900 ${w * 0.08}px Montserrat`; ctx.fillText('Март', w / 2, 680);
  for (let i = 0; i < 31; i++) {
    const cx = w * 0.14 + (i % 7) * w * 0.12, cy = 740 + Math.floor(i / 7) * 56;
    if (i + 1 === 14) { ellipse(ctx, cx, cy - 10, 24, 24, '#e8909c'); ctx.fillStyle = '#fff'; } else ctx.fillStyle = '#7a6a6a';
    ctx.font = `800 ${w * 0.04}px Montserrat`; ctx.fillText(String(i + 1), cx, cy);
  }
  // карта
  rrect(ctx, w * 0.1, 1060, w * 0.8, 200, 24); ctx.fillStyle = '#e8f0e4'; ctx.fill();
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(w * 0.1, 1200); ctx.lineTo(w * 0.9, 1110); ctx.moveTo(w * 0.4, 1060); ctx.lineTo(w * 0.5, 1260); ctx.stroke();
  ellipse(ctx, w * 0.55, 1140, 20, 20, '#e04a5a'); ellipse(ctx, w * 0.55, 1140, 8, 8, '#fff');
  rrect(ctx, w * 0.2, 1290, w * 0.6, 70, 35); ctx.fillStyle = '#b06a88'; ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = `800 ${w * 0.042}px Montserrat`; ctx.fillText('КАРТАДАН КӨРҮҮ', w / 2, 1336);
  // таймер
  ctx.fillStyle = '#9a4a68'; ctx.font = `900 ${w * 0.07}px Montserrat`; ctx.fillText('Тойго чейин', w / 2, 1450);
  const sec = 59 - Math.floor((t * 40) % 60);
  [['03', 'күн'], ['12', 'саат'], ['41', 'мүнөт'], [String(sec).padStart(2, '0'), 'сек']].forEach(([v, l], i) => {
    const cx = w * 0.17 + i * w * 0.22; ellipse(ctx, cx, 1530, 54, 54, '#ffffff'); ctx.strokeStyle = '#ead0cc'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, 1530, 54, 0, 7); ctx.stroke();
    ctx.fillStyle = '#7a5a5a'; ctx.font = `900 ${w * 0.055}px Montserrat`; ctx.fillText(v, cx, 1542); ctx.font = `800 ${w * 0.03}px Montserrat`; ctx.fillText(l, cx, 1610);
  });
  // анкета
  ctx.fillStyle = '#9a4a68'; ctx.font = `900 ${w * 0.07}px Montserrat`; ctx.fillText('Конок анкетасы', w / 2, 1720);
  rrect(ctx, w * 0.1, 1760, w * 0.8, 70, 35); ctx.fillStyle = '#f8e4e8'; ctx.fill(); ctx.strokeStyle = '#e8a0a8'; ctx.lineWidth = 3; ctx.stroke();
  ellipse(ctx, w * 0.18, 1795, 12, 12, '#e8909c'); ctx.fillStyle = '#7a5a5a'; ctx.font = `800 ${w * 0.042}px Montserrat`; ctx.fillText('Ооба, келем', w / 2, 1808);
  ctx.restore();
}
function phone(ctx, x, y, s, t, rot = 0, screenFn) {
  const w = 520, h = 1060;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(14, 20, w, h, 64); ctx.fill();
  ctx.fillStyle = '#1a1a1e'; ctx.beginPath(); ctx.roundRect(0, 0, w, h, 64); ctx.fill();
  ctx.strokeStyle = '#5a5a64'; ctx.lineWidth = 4; ctx.stroke();
  ctx.save(); ctx.translate(18, 18); screenFn(ctx, w - 36, h - 36, t); ctx.restore();
  ctx.fillStyle = '#0a0a0c'; ctx.beginPath(); ctx.roundRect(w / 2 - 60, 30, 120, 30, 15); ctx.fill();
  ctx.restore();
}

// Уведомление мессенджера
function notification(ctx, x, y, w, k, name, text) {
  if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(k * 1.5); ctx.translate(x, y + (1 - easeOut(k)) * -60);
  ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
  ctx.fillStyle = 'rgba(250,250,252,0.97)'; ctx.beginPath(); ctx.roundRect(-w / 2, 0, w, 150, 34); ctx.fill(); ctx.shadowColor = 'transparent';
  ellipse(ctx, -w / 2 + 70, 75, 44, 44, '#25d366');
  ctx.fillStyle = '#fff'; ctx.font = '900 46px Montserrat'; ctx.textAlign = 'center'; ctx.fillText(name[0], -w / 2 + 70, 92);
  ctx.textAlign = 'left'; ctx.fillStyle = '#111'; ctx.font = '900 40px Montserrat'; ctx.fillText(name, -w / 2 + 135, 62);
  ctx.fillStyle = '#333'; ctx.font = '800 38px Montserrat'; ctx.fillText(text, -w / 2 + 135, 112);
  ctx.fillStyle = '#e0334a'; ctx.font = '800 40px Montserrat'; ctx.fillText('♥', -w / 2 + 135 + ctx.measureText(text).width + 6, 112);
  ctx.restore();
}

// Студия: бордовый занавес и стол (как в видео заказчика)
function studio(ctx, t) {
  ctx.fillStyle = '#4a0e18'; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 18; i++) {
    const x = i * 64 + Math.sin(t * 0.8 + i) * 3;
    ctx.fillStyle = lg(ctx, x, 0, x + 64, 0, [[0, '#3a0810'], [0.5, '#7a1a2a'], [1, '#3a0810']]); ctx.fillRect(x, 0, 66, H);
  }
  glow(ctx, W / 2, H * 0.35, 600, 'rgba(255,160,140,0.25)');
}
function studioDesk(ctx) {
  ctx.fillStyle = lg(ctx, 0, 1560, 0, H, [[0, '#c8823a'], [1, '#8a5020']]);
  ctx.beginPath(); ctx.moveTo(-50, 1560); ctx.lineTo(W + 50, 1560); ctx.lineTo(W + 50, H); ctx.lineTo(-50, H); ctx.fill();
  ctx.fillStyle = 'rgba(255,230,190,0.35)'; ctx.fillRect(-50, 1560, W + 100, 8);
}
