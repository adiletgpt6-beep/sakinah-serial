// ===== Сцены эпизода «Миллионер проснулся в теле чужого отца» (первые 20 секунд) =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');

const T = { s1: 0, s2: 2.5, s3: 5.1, s4: 8.1, s5: 12.7, s6: 15.1, s7: 18.55, end: 20.6 };

function shake(t, amp, speed = 18, seed = 0) {
  return [noise1(t * speed, seed) * amp, noise1(t * speed, seed + 9) * amp];
}

// ---------- общие части тела ----------
function drawShirtTorso(ctx, o) {
  // o: shoulders half width, h, tie flutter, collarOpen, jacket
  const sw = o.sw, hh = o.h;
  ctx.save();
  // шея
  ctx.fillStyle = o.skinShade; rrect(ctx, -44, -60, 88, 110, 30); ctx.fill();
  ctx.fillStyle = 'rgba(80,30,20,0.25)'; ellipse(ctx, 0, -30, 44, 18);
  // торс рубашки
  const body = [[-sw, 40], [-sw * 0.55, -6], [0, 10], [sw * 0.55, -6], [sw, 40], [sw * 1.05, hh], [-sw * 1.05, hh]];
  ctx.beginPath(); blobPath(ctx, body, true, 0.6);
  ctx.fillStyle = lg(ctx, -sw, 0, sw, 0, [[0, o.shirtD], [0.35, o.shirt], [0.7, o.shirt], [1, o.shirtD]]); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.strokeStyle = 'rgba(120,110,130,0.25)'; ctx.lineWidth = 14; ctx.filter = 'blur(6px)';
  [[-sw * 0.6, 60, -sw * 0.3, hh], [sw * 0.5, 70, sw * 0.2, hh], [-sw * 0.1, 160, sw * 0.15, hh]].forEach(([a, b, c, d]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + c) / 2 + 30, (b + d) / 2, c, d); ctx.stroke(); });
  ctx.filter = 'none';
  if (o.light) { ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = o.light; ctx.fillRect(-sw * 1.2, -20, sw * 2.4, hh + 40); }
  ctx.restore();
  // ворот
  ctx.fillStyle = o.skin; ctx.beginPath(); ctx.moveTo(-30, -2); ctx.lineTo(0, 80); ctx.lineTo(30, -2); ctx.fill();
  ctx.fillStyle = 'rgba(80,30,20,0.25)'; ctx.beginPath(); ctx.moveTo(-30, -2); ctx.lineTo(0, 80); ctx.lineTo(-6, 20); ctx.fill();
  [-1, 1].forEach((s) => { blob(ctx, [[s * 30, -10], [s * 70, 0], [s * 58, 60], [s * 8, 70]], o.shirt, 'rgba(120,110,120,0.6)', 3); });
  // галстук
  if (o.tie) {
    const f = o.flutter || 0;
    ctx.save(); ctx.translate(0, 70);
    const sway = (y) => Math.sin(o.t * 9 + y * 0.03) * f * y * 0.25 + f * y * 0.3;
    ctx.beginPath(); ctx.moveTo(-16, 0);
    for (let y = 0; y <= 200; y += 20) ctx.lineTo(-22 - y * 0.06 + sway(y), y);
    ctx.lineTo(sway(225), 228);
    for (let y = 200; y >= 0; y -= 20) ctx.lineTo(22 + y * 0.06 + sway(y), y);
    ctx.closePath(); ctx.fillStyle = lg(ctx, -30, 0, 30, 0, [[0, '#5a1424'], [0.5, '#8e2238'], [1, '#4a0f1c']]); ctx.fill();
    ctx.fillStyle = '#7a1a2e'; ctx.beginPath(); ctx.moveTo(-18, -16); ctx.lineTo(18, -16); ctx.lineTo(12, 14); ctx.lineTo(-12, 14); ctx.fill();
    ctx.restore();
  }
  // пуговицы
  ctx.fillStyle = 'rgba(230,225,235,0.9)'; for (let y = 120; y < hh; y += 70) ellipse(ctx, o.tie ? 34 : 4, y, 5, 5);
  ctx.restore();
}

function drawArm(ctx, sx, sy, ex, ey, hx, hy, o) {
  // рукав рубашки + предплечье + кулак
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = o.shirtD; ctx.lineWidth = o.w + 8; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.strokeStyle = o.shirt; ctx.lineWidth = o.w; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
  // закатанный рукав до середины предплечья
  const mx = lerp(ex, hx, 0.3), my = lerp(ey, hy, 0.3);
  ctx.strokeStyle = o.shirt; ctx.lineWidth = o.w * 0.95; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(mx, my); ctx.stroke();
  ctx.strokeStyle = o.skinShade; ctx.lineWidth = o.w * 0.62 + 6; ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(hx, hy); ctx.stroke();
  ctx.strokeStyle = o.skin; ctx.lineWidth = o.w * 0.62; ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(hx, hy); ctx.stroke();
  ctx.strokeStyle = 'rgba(150,140,160,0.7)'; ctx.lineWidth = 4; const a = Math.atan2(hy - ey, hx - ex) + Math.PI / 2;
  ctx.beginPath(); ctx.moveTo(mx + Math.cos(a) * o.w * 0.5, my + Math.sin(a) * o.w * 0.5); ctx.lineTo(mx - Math.cos(a) * o.w * 0.5, my - Math.sin(a) * o.w * 0.5); ctx.stroke();
  // кулак
  ctx.translate(hx, hy); ctx.rotate(Math.atan2(hy - ey, hx - ex) + Math.PI / 2);
  blob(ctx, [[-34, 10], [-36, -30], [-20, -52], [20, -54], [38, -30], [36, 12], [0, 26]], o.skin, o.skinDeep, 3);
  ctx.strokeStyle = o.skinDeep; ctx.lineWidth = 3;
  for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * 15, -52); ctx.lineTo(i * 15, -30); ctx.stroke(); }
  blob(ctx, [[-36, -18], [-10, -12], [8, -4], [-20, 6], [-40, 0]], o.skinShade, o.skinDeep, 2.5);
  ellipse(ctx, 8, -44, 16, 6, 'rgba(255,230,200,0.35)');
  ctx.restore();
}

// ---------- СЦЕНА 1: кабриолет на закате ----------
function scene1(ctx, t) {
  const lt = t - T.s1;
  const [shx, shy] = shake(t, 3, 14);
  ctx.save();
  const zoom = 1.0 + lt * 0.035;
  ctx.translate(W / 2 + shx, H * 0.55 + shy); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H * 0.55);
  // небо
  ctx.fillStyle = lg(ctx, 0, 0, 0, 900, [[0, '#2c2457'], [0.3, '#7a3f78'], [0.6, '#e2735a'], [0.85, '#ffb35a'], [1, '#ffe08a']]);
  ctx.fillRect(-100, -100, W + 200, 1100);
  // облака
  ctx.save(); ctx.filter = 'blur(10px)';
  [[200, 260, 260, 28, 'rgba(255,170,170,0.55)'], [700, 330, 320, 22, 'rgba(255,190,160,0.5)'], [420, 470, 380, 26, 'rgba(255,200,150,0.55)'], [900, 560, 260, 18, 'rgba(255,220,170,0.6)'], [150, 620, 300, 16, 'rgba(255,210,160,0.5)']]
    .forEach(([x, y, rx, ry, c]) => ellipse(ctx, x - lt * 8, y, rx, ry, c));
  ctx.restore();
  // солнце
  glow(ctx, 820, 800, 520, 'rgba(255,190,90,0.7)'); glow(ctx, 820, 800, 160, 'rgba(255,240,190,1)');
  ellipse(ctx, 820, 800, 70, 70, '#fff3c8');
  // море
  ctx.fillStyle = lg(ctx, 0, 820, 0, 1250, [[0, '#d98a6a'], [0.2, '#8a5a7a'], [1, '#2a2a5a']]);
  ctx.fillRect(380, 815, 900, 500);
  ctx.save(); ctx.beginPath(); ctx.rect(380, 815, 900, 500); ctx.clip();
  const sr = rng(2);
  for (let i = 0; i < 90; i++) {
    const y = 820 + Math.pow(sr(), 1.6) * 420, x = 820 + (sr() - 0.5) * (80 + (y - 820) * 1.2) + Math.sin(t * 3 + i) * 6;
    ctx.fillStyle = `rgba(255,${200 + sr() * 50},150,${0.35 + sr() * 0.5})`; ctx.fillRect(x, y, 10 + sr() * 40, 3);
  }
  ctx.restore();
  // скалы слева
  blob(ctx, [[-100, 420], [80, 380], [230, 520], [330, 700], [420, 820], [460, 1100], [-100, 1300]], '#4a2a4a');
  blob(ctx, [[-100, 600], [60, 560], [200, 700], [300, 860], [340, 1100], [-100, 1300]], '#2e1a33');
  ctx.fillStyle = 'rgba(255,150,90,0.35)'; blob(ctx, [[80, 380], [230, 520], [330, 700], [300, 690], [200, 540]], 'rgba(255,150,100,0.45)');
  for (let i = 0; i < 9; i++) { const x = 60 + i * 28, y = 600 + (i % 3) * 40; ctx.fillStyle = '#ffd48a'; ctx.fillRect(x, y, 6, 6); glow(ctx, x + 3, y + 3, 16, 'rgba(255,200,120,0.5)'); }
  // дорога
  ctx.beginPath(); ctx.moveTo(340, 830); ctx.quadraticCurveTo(420, 900, 300, 1100); ctx.lineTo(1300, 1500); ctx.quadraticCurveTo(700, 960, 440, 830); ctx.closePath();
  ctx.fillStyle = lg(ctx, 0, 830, 0, 1400, [[0, '#8a6070'], [1, '#3a2a38']]); ctx.fill();
  // разметка бежит назад
  for (let i = 0; i < 8; i++) {
    const k = ((i / 8 + lt * 0.9) % 1); const p = Math.pow(1 - k, 2.2);
    const x = lerp(400, 820, p), y = lerp(835, 1440, p), s = lerp(0.1, 1, p);
    ctx.fillStyle = `rgba(255,210,110,${0.4 + p * 0.5})`; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.55); ctx.fillRect(-4 * s, -40 * s, 9 * s, 80 * s); ctx.restore();
  }
  // отбойник
  ctx.strokeStyle = '#cfc6cc'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(470, 830); ctx.quadraticCurveTo(820, 1000, 1200, 1250); ctx.stroke();
  for (let i = 0; i < 10; i++) {
    const k = ((i / 10 + lt * 0.9) % 1); const p = Math.pow(1 - k, 2);
    const x = lerp(470, 1200, p), y = lerp(830, 1250, p) - (Math.sin(p * Math.PI) * 40);
    ctx.fillStyle = '#8a8088'; ctx.fillRect(x - 3, y, 7 * (0.3 + p), 40 * (0.3 + p));
  }
  // скоростные полосы
  ctx.save(); ctx.globalAlpha = 0.25; ctx.strokeStyle = '#ffe9c4'; ctx.lineWidth = 3;
  for (let i = 0; i < 12; i++) { const k = (i / 12 + lt * 1.6) % 1; const y = 700 + i * 50; ctx.beginPath(); ctx.moveTo(-50 + k * 300, y); ctx.lineTo(80 + k * 300, y + 6); ctx.stroke(); }
  ctx.restore();

  // ---- машина и водитель ----
  const bob = Math.sin(t * 11) * 3;
  ctx.save(); ctx.translate(0, bob);
  // спинка сиденья
  blob(ctx, [[300, 1000], [330, 760], [520, 700], [720, 760], [760, 1000]], lg(ctx, 300, 0, 760, 0, [[0, '#3a0e14'], [0.5, '#6a1a22'], [1, '#2a080c']]));
  ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 4; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(360 + i * 90, 760); ctx.lineTo(370 + i * 90, 1000); ctx.stroke(); }
  // водитель
  const P = charMillionaire();
  const shirt = { shirt: '#f6f2f4', shirtD: '#c9bcc8', skin: P.skin, skinShade: P.skinShade, skinDeep: P.skinDeep };
  ctx.save(); ctx.translate(540, 900); ctx.scale(1.25, 1.25);
  // поднятая рука (кулак вверх)
  const pump = Math.sin(lt * 7.5) * 0.5 + 0.5;
  drawArm(ctx, -130, 40, -205, -110 + pump * 10, -170 - pump * 8, -300 + pump * 30, Object.assign({ w: 74 }, shirt));
  drawShirtTorso(ctx, Object.assign({ sw: 150, h: 360, tie: true, flutter: 0.6, t, light: 'rgba(255,150,80,0.6)' }, shirt));
  ctx.restore();
  // голова
  const sp = lip('hero', t);
  const head = charMillionaire({
    glasses: 'sun', smile: 0.85, mOpen: 0.25 + sp * 0.75, flutter: Math.sin(t * 12), browRaise: 0.3,
    rim: { x: 1, y: -0.2, c: 'rgba(255,170,90,0.75)' },
  });
  ctx.save(); ctx.translate(540 + Math.sin(lt * 7.5) * 4, 760); ctx.rotate(-0.05 + Math.sin(lt * 7.5) * 0.03); ctx.scale(1.25, 1.25);
  drawHead(ctx, head); ctx.restore();
  // руль
  ctx.save(); ctx.translate(640, 1120); ctx.rotate(-0.12 + Math.sin(t * 1.5) * 0.05);
  ctx.strokeStyle = '#1a1214'; ctx.lineWidth = 34; ctx.beginPath(); ctx.ellipse(0, 0, 200, 70, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,170,120,0.4)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, -6, 200, 64, 0, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  ctx.restore();
  // рука на руле
  drawArm(ctx, 700, 980, 800, 1080, 790, 1110, Object.assign({ w: 70 }, shirt));
  // лобовое стекло и рама
  ctx.save();
  ctx.fillStyle = lg(ctx, 0, 1000, 0, 1220, [[0, 'rgba(255,200,170,0.10)'], [1, 'rgba(255,220,200,0.04)']]);
  ctx.beginPath(); ctx.moveTo(150, 1010); ctx.quadraticCurveTo(540, 980, 930, 1010); ctx.lineTo(990, 1220); ctx.lineTo(90, 1220); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,240,220,0.35)'; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(220, 1200); ctx.lineTo(320, 1020); ctx.stroke();
  ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(280, 1210); ctx.lineTo(360, 1040); ctx.stroke();
  ctx.strokeStyle = lg(ctx, 150, 0, 930, 0, [[0, '#8a8090'], [0.5, '#fff4e8'], [1, '#7a7080']]); ctx.lineWidth = 14;
  ctx.beginPath(); ctx.moveTo(90, 1220); ctx.lineTo(150, 1010); ctx.quadraticCurveTo(540, 980, 930, 1010); ctx.lineTo(990, 1220); ctx.stroke();
  ctx.restore();
  // капот
  ctx.beginPath(); ctx.moveTo(-60, 1240); ctx.quadraticCurveTo(540, 1180, 1140, 1240); ctx.lineTo(1180, 1980); ctx.lineTo(-100, 1980); ctx.closePath();
  ctx.fillStyle = lg(ctx, 0, 1200, 0, 1920, [[0, '#f6e2d6'], [0.15, '#cbbcc6'], [0.35, '#8f88a0'], [0.6, '#c9bcc4'], [0.8, '#5e566e'], [1, '#22202c']]); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.filter = 'blur(18px)';
  ctx.fillStyle = 'rgba(255,200,140,0.35)'; ctx.beginPath(); ctx.ellipse(760, 1330, 300, 40, -0.08, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.ellipse(330, 1300, 260, 16, -0.03, 0, 7); ctx.fill();
  ctx.filter = 'none';
  ctx.fillStyle = 'rgba(255,240,230,0.25)'; ctx.beginPath(); ctx.moveTo(470, 1240); ctx.lineTo(610, 1240); ctx.lineTo(700, 1980); ctx.lineTo(380, 1980); ctx.fill();
  ctx.strokeStyle = 'rgba(60,50,70,0.45)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(380, 1250); ctx.quadraticCurveTo(300, 1600, 180, 1980); ctx.moveTo(700, 1250); ctx.quadraticCurveTo(780, 1600, 900, 1980); ctx.stroke();
  ctx.restore();
  // фары
  [[150, 1700, -0.35], [930, 1700, 0.35]].forEach(([x, y, r]) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(r);
    ellipse(ctx, 0, 0, 120, 46, '#2a2430'); ellipse(ctx, 0, 0, 108, 36, lg(ctx, -100, 0, 100, 0, [[0, '#fff'], [0.5, '#e8e4f0'], [1, '#9a94a8']]));
    ellipse(ctx, -30, -6, 30, 14, '#fffef4'); glow(ctx, -30, -6, 90, 'rgba(255,240,210,0.5)');
    ctx.restore();
  });
  // боковое зеркало
  blob(ctx, [[920, 1130], [1040, 1100], [1070, 1160], [990, 1200], [920, 1190]], lg(ctx, 920, 1100, 1070, 1200, [[0, '#eee'], [1, '#6a6278']]), '#3a3440', 4);
  ctx.restore();
  ctx.restore();
}

// ---------- СЦЕНА 2: крупный план, свет фар, шок ----------
function scene2(ctx, t) {
  const lt = t - T.s2;
  const shock = smooth(range(lt, 1.35, 1.6));
  const light = smooth(range(lt, 1.2, 2.3));
  const [shx, shy] = shake(t, 2 + shock * 14, 22);
  ctx.save();
  const zoom = 1 + lt * 0.03 + shock * 0.12;
  ctx.translate(W / 2 + shx, H * 0.42 + shy); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H * 0.42);
  // фон: вечерняя дорога в боке
  const [bg, bx] = layer('s2bg');
  bx.fillStyle = lg(bx, 0, 0, 0, H, [[0, '#1c1a3e'], [0.45, '#5a3a6a'], [0.75, '#c66a5a'], [1, '#2a1a2a']]); bx.fillRect(0, 0, W, H);
  const r = rng(12);
  for (let i = 0; i < 40; i++) { const x = r() * W, y = 300 + r() * 900; const c = r() > 0.5 ? 'rgba(255,190,110,0.5)' : 'rgba(255,120,140,0.4)'; glow(bx, x - lt * 60 * (0.5 + r()), y, 20 + r() * 40, c); }
  bx.fillStyle = '#1a1022'; for (let i = 0; i < 14; i++) { const x = i * 90 - (lt * 120) % 90; bx.beginPath(); bx.moveTo(x, 900); bx.lineTo(x + 45, 600 - r() * 200); bx.lineTo(x + 90, 900); bx.fill(); }
  drawBlurred(ctx, bg, 14);
  // салон: подголовник
  rrect(ctx, 90, 200, 900, 1200, 260); ctx.fillStyle = lg(ctx, 90, 0, 990, 0, [[0, '#3a0e14'], [0.5, '#7a1e28'], [1, '#2a080c']]); ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,180,0.35)'; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); rrect(ctx, 120, 230, 840, 1140, 230); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = 'rgba(40,15,5,0.35)'; ctx.lineWidth = 6; [180, 900].forEach((xx) => { ctx.beginPath(); ctx.moveTo(xx, 400); ctx.lineTo(xx, 1300); ctx.stroke(); });
  // тело
  const P = charMillionaire();
  const shirt = { shirt: '#f2eef2', shirtD: '#bdb0c0', skin: P.skin, skinShade: P.skinShade, skinDeep: P.skinDeep };
  ctx.save(); ctx.translate(540, 1080); ctx.scale(2.1, 2.1);
  drawShirtTorso(ctx, Object.assign({ sw: 160, h: 420, tie: true, flutter: 0.2, t, light: 'rgba(255,140,100,0.4)' }, shirt));
  // ремень безопасности
  ctx.strokeStyle = '#2a2a30'; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(-170, 20); ctx.lineTo(130, 420); ctx.stroke();
  ctx.restore();
  // голова
  const happy = 1 - shock;
  const head = charMillionaire({
    smile: lerp(0.75, -0.2, shock), mOpen: shock * (0.75 + Math.sin(t * 30) * 0.05), ooh: shock * 0.6,
    wide: shock, browRaise: shock * 1.1 + happy * 0.2, worry: shock * 0.5, anger: happy * 0.25,
    eyeOpen: shock ? 1 : lerp(0.75, 0.75, 1) * blink(t, 1, 2.2), look: [0, shock * 0.1],
    rim: { x: 1, y: -0.3, c: 'rgba(255,150,120,0.6)' }, sweat: shock > 0.5,
  });
  if (!shock) head.eyeOpen = 0.78 * blink(lt + 0.6, 0, 2.4);
  ctx.save(); ctx.translate(540, 700); ctx.rotate(-0.03 - shock * 0.04); ctx.scale(2.55, 2.55);
  drawHead(ctx, head); ctx.restore();
  // руки на руле (крупно, передний план)
  ctx.save(); ctx.translate(540, 1640);
  ctx.strokeStyle = '#140c10'; ctx.lineWidth = 70; ctx.beginPath(); ctx.ellipse(0, 40, 520, 190, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,170,140,0.35)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(0, 20, 520, 180, 0, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
  [-1, 1].forEach((s) => {
    ctx.save(); ctx.lineCap = 'round';
    ctx.strokeStyle = '#a89cb0'; ctx.lineWidth = 196; ctx.beginPath(); ctx.moveTo(s * 640, 420); ctx.lineTo(s * 430, -40); ctx.stroke();
    ctx.strokeStyle = '#ece6ee'; ctx.lineWidth = 180; ctx.beginPath(); ctx.moveTo(s * 640, 420); ctx.lineTo(s * 430, -40); ctx.stroke();
    ctx.strokeStyle = 'rgba(150,140,170,0.5)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(s * 520, 120); ctx.quadraticCurveTo(s * 470, 100, s * 450, 40); ctx.stroke();
    ctx.restore();
  });
  [-1, 1].forEach((s) => {
    const sq = shock * 8;
    ctx.save(); ctx.translate(s * 390, -110 + sq); ctx.scale(s, 1);
    blob(ctx, [[-90, 40], [-70, -50], [0, -70], [80, -50], [110, 20], [60, 80], [-40, 90]], P.skin, P.skinDeep, 4);
    ctx.strokeStyle = P.skinDeep; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-30 + i * 34, -64); ctx.quadraticCurveTo(-20 + i * 34, -20, -30 + i * 34, 10); ctx.stroke(); }
    ellipse(ctx, 0, -40, 50, 14, 'rgba(255,230,200,0.3)');
    ctx.restore();
  });
  ctx.restore();
  // свет встречных фар
  if (light > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = rg(ctx, W * 0.5, H * 0.38, 0, H * 0.9, [[0, `rgba(255,255,245,${light})`], [0.4, `rgba(220,235,255,${light * 0.7})`], [1, 'rgba(0,0,0,0)']]);
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = light * 0.8;
    ctx.fillStyle = lg(ctx, 0, 0, W, 0, [[0, 'rgba(120,170,255,0)'], [0.5, 'rgba(200,230,255,0.9)'], [1, 'rgba(120,170,255,0)']]);
    ctx.fillRect(-200, H * 0.12 - 6, W + 400, 12); ctx.restore();
  }
  ctx.restore();
}

// ---------- СЦЕНА 3: пробуждение, потолок с лампочкой ----------
function roomCeilingView(ctx, t) {
  // потолок
  ctx.fillStyle = lg(ctx, 0, 0, 0, 900, [[0, '#cdbfa4'], [1, '#a9967a']]); ctx.fillRect(0, 0, W, 900);
  ctx.save(); ctx.filter = 'blur(18px)';
  [[300, 220, 220, 90, 'rgba(140,100,50,0.45)'], [760, 160, 180, 70, 'rgba(120,80,40,0.4)'], [900, 420, 200, 120, 'rgba(110,80,50,0.35)'], [150, 520, 160, 60, 'rgba(120,90,50,0.3)']]
    .forEach(([x, y, rx, ry, c]) => ellipse(ctx, x, y, rx, ry, c));
  ctx.filter = 'none'; ctx.restore();
  ctx.strokeStyle = 'rgba(70,50,30,0.6)'; ctx.lineWidth = 3;
  [[[100, 80], [260, 160], [330, 140], [480, 260], [560, 250]], [[1080, 300], [900, 330], [860, 420], [700, 470]], [[600, 0], [640, 120], [610, 200]]].forEach((pl) => { ctx.beginPath(); pl.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); });
  // отслоившаяся штукатурка
  blob(ctx, [[820, 520], [960, 500], [1080, 560], [1080, 680], [940, 640]], '#e6dcc8', 'rgba(80,60,40,0.5)', 3);
  // стена с окном
  ctx.fillStyle = '#6a5a48'; ctx.fillRect(0, 880, W, 30);
  drawWall(ctx, 0, 900, W, 1020, 1.4);
  ctx.fillStyle = 'rgba(30,20,10,0.35)'; ctx.fillRect(0, 900, W, 1020);
  drawWindow(ctx, 330, 1000, 420, 420, t, { night: false });
  drawPlant(ctx, 470, 1395, 0.9);
  drawRadiator(ctx, 380, 1470, 330, 130);
  // шкаф справа, шторы слева
  ctx.fillStyle = lg(ctx, 860, 0, 1080, 0, [[0, '#3a2414'], [1, '#5a3a20']]); ctx.fillRect(860, 900, 240, 900);
  ctx.strokeStyle = '#2a180c'; ctx.lineWidth = 5; ctx.strokeRect(880, 960, 180, 700);
  ctx.fillStyle = lg(ctx, 120, 0, 300, 0, [[0, '#5a2a2a'], [0.5, '#8a4a3a'], [1, '#4a2020']]); ctx.fillRect(140, 930, 170, 750);
  // лампочка на проводе
  const sw = Math.sin(t * 1.4) * 0.04;
  ctx.save(); ctx.translate(560, 0); ctx.rotate(sw);
  ctx.strokeStyle = '#1a1410'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(10, 200, 0, 360); ctx.stroke();
  ctx.fillStyle = '#2a2420'; rrect(ctx, -16, 350, 32, 34, 4); ctx.fill();
  glow(ctx, 0, 420, 520, 'rgba(255,180,90,0.55)'); glow(ctx, 0, 420, 140, 'rgba(255,230,170,1)');
  ellipse(ctx, 0, 420, 34, 42, '#fff2c0');
  ctx.restore();
  // плед на переднем плане
  cloth(ctx, [[-100, 1650], [200, 1560], [500, 1620], [800, 1540], [1180, 1620], [1180, 2000], [-100, 2000]], plaidTex(), [[0, 1700, 400, 1950, 60], [600, 1620, 900, 1950, 70], [300, 1640, 500, 1900, 40]], 1.6, 8);
}

function eyelids(ctx, open) {
  // веки POV: тёмные дуги сверху и снизу
  if (open >= 0.999) return;
  const k = 1 - clamp(open);
  ctx.save(); ctx.fillStyle = '#0a0506';
  const top = lerp(-80, H * 0.52, k), bot = lerp(H + 80, H * 0.48, k);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, top); ctx.quadraticCurveTo(W / 2, top + 260 * (1 - k * 0.6), 0, top); ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(W, H); ctx.lineTo(W, bot); ctx.quadraticCurveTo(W / 2, bot - 200 * (1 - k * 0.6), 0, bot); ctx.fill();
  ctx.restore();
}

function scene3(ctx, t) {
  const lt = t - T.s3;
  const [c, x] = layer('s3');
  const drift = Math.sin(lt * 0.8) * 10;
  x.save(); x.translate(drift, lt * -6); roomCeilingView(x, t); x.restore();
  const blur = lerp(34, 0, easeInOut(range(lt, 0.3, 2.6)));
  drawBlurred(ctx, c, blur);
  // мягкий тёплый туман
  ctx.fillStyle = `rgba(255,240,220,${0.35 * (1 - range(lt, 0.4, 2.4))})`; ctx.fillRect(0, 0, W, H);
  // веки: открытие, моргание
  let open = smooth(range(lt, 0.15, 0.9));
  if (lt > 1.3 && lt < 1.75) open = 1 - Math.sin(range(lt, 1.3, 1.75) * Math.PI) * 0.85;
  eyelids(ctx, open);
  // белая вспышка от аварии
  const white = 1 - smooth(range(lt, 0, 0.7));
  if (white > 0) { ctx.fillStyle = `rgba(255,255,255,${white})`; ctx.fillRect(0, 0, W, H); }
}

// ---------- комната (общий фон для сцен 4-7) ----------
function roomBack(ctx, t, o = {}) {
  drawWall(ctx, -200, -200, W + 400, H + 400, 1.3);
  ctx.fillStyle = 'rgba(60,30,10,0.28)'; ctx.fillRect(-200, -200, W + 400, H + 400);
  if (o.carpet) drawCarpet(ctx, ...o.carpet);
  if (o.window) { drawWindow(ctx, ...o.window, t, { night: true }); drawRadiator(ctx, o.window[0] + 10, o.window[1] + o.window[3] + 60, o.window[2] - 20, 120); }
}

// ---------- СЦЕНА 4: «Это не мои руки…» ----------
function drawHand(ctx, o) {
  // локально: ладонь в (0,0), пальцы вверх. back=true — тыльная сторона.
  const skin = o.skin, deep = o.deep, shade = o.shade;
  const spread = o.spread ?? 1, curl = o.curl ?? 0, side = o.side; // side: 1 — правая (большой палец справа)
  const ol = 7;
  const fingers = [[-54, -70, 120, 30, -0.22], [-18, -84, 138, 31, -0.07], [18, -82, 130, 30, 0.07], [52, -66, 104, 27, 0.2]];
  const seg = (bx, by, len, wd, ang, k) => {
    const pts = [[bx, by]]; let a = ang * spread - Math.PI / 2, x = bx, y = by;
    const L = [0.42, 0.32, 0.26];
    for (let i = 0; i < 3; i++) { const c = curl * (0.35 + i * 0.25); a += c * 0.15; const l = len * L[i] * (1 - curl * 0.35 * (i + 1) / 3); x += Math.cos(a) * l; y += Math.sin(a) * l; pts.push([x, y]); }
    return pts;
  };
  const fingerPaths = fingers.map(([bx, by, len, wd, ang], i) => ({ p: seg(bx * side, by, len, wd, ang * side, i), wd }));
  const thumb = { p: [[66 * side, 20], [96 * side, -26], [118 * side, -70]], wd: 36 };
  thumb.p[1][0] += Math.cos(spread) * 0; thumb.p[2] = [lerp(84, 124, spread) * side, lerp(-60, -78, spread)];
  const all = [...fingerPaths, thumb];
  const strokePath = (f, col, w) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); f.p.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  const palm = [[-78, -66], [0, -84], [78, -62], [86, 30], [62, 120], [-62, 120], [-86, 30]].map(([x, y]) => [x * side, y]);
  // запястье/предплечье + рукав
  ctx.save();
  ctx.strokeStyle = deep; ctx.lineWidth = 138 + ol; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(0, 60); ctx.lineTo(o.armDX || 0, 520); ctx.stroke();
  ctx.strokeStyle = skin; ctx.lineWidth = 138; ctx.beginPath(); ctx.moveTo(0, 60); ctx.lineTo(o.armDX || 0, 520); ctx.stroke();
  // контур
  all.forEach((f) => strokePath(f, deep, f.wd + ol));
  blob(ctx, palm, deep); ctx.lineWidth = ol; ctx.strokeStyle = deep; ctx.stroke();
  // заливка
  blob(ctx, palm, skin);
  all.forEach((f) => strokePath(f, skin, f.wd));
  // объём
  ctx.save(); ctx.beginPath(); blobPath(ctx, palm); ctx.clip();
  ctx.fillStyle = rg(ctx, 0, 10, 10, 140, [[0, o.back ? 'rgba(0,0,0,0)' : 'rgba(255,220,200,0.45)'], [1, 'rgba(90,40,30,0.35)']]); ctx.fillRect(-150, -150, 300, 300);
  ctx.restore();
  all.forEach((f) => { ctx.save(); ctx.globalAlpha = 0.35; strokePath(f, o.back ? 'rgba(255,225,200,0.6)' : 'rgba(255,230,210,0.7)', f.wd * 0.35); ctx.restore(); });
  if (!o.back) {
    // линии ладони
    ctx.strokeStyle = 'rgba(110,50,40,0.6)'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(-70 * side, -30); ctx.quadraticCurveTo(0, -10, 70 * side, -42); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-74 * side, 0); ctx.quadraticCurveTo(-10 * side, 10, 40 * side, -10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(52 * side, -20); ctx.quadraticCurveTo(20 * side, 40, 30 * side, 110); ctx.stroke();
    // сгибы пальцев
    fingerPaths.forEach((f) => { [1, 2].forEach((j) => { const [x, y] = f.p[j]; ctx.beginPath(); ctx.moveTo(x - f.wd * 0.4, y + 2); ctx.lineTo(x + f.wd * 0.4, y - 2); ctx.stroke(); }); });
  } else {
    // костяшки, вены, ногти, волоски
    fingerPaths.forEach((f) => {
      const [x0, y0] = f.p[0]; ellipse(ctx, x0, y0 + 6, f.wd * 0.4, 7, 'rgba(120,60,40,0.35)');
      const [x, y] = f.p[3], [px, py] = f.p[2]; const a = Math.atan2(y - py, x - px);
      ctx.save(); ctx.translate(lerp(px, x, 0.7), lerp(py, y, 0.7)); ctx.rotate(a + Math.PI / 2);
      rrect(ctx, -f.wd * 0.3, -14, f.wd * 0.6, 26, 9); ctx.fillStyle = '#e6c0a4'; ctx.fill(); ctx.strokeStyle = 'rgba(110,60,40,0.6)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = 'rgba(70,40,20,0.6)'; ctx.fillRect(-f.wd * 0.28, -15, f.wd * 0.56, 4);
      ctx.restore();
      [1, 2].forEach((j) => { const [kx, ky] = f.p[j]; ctx.strokeStyle = 'rgba(110,50,40,0.45)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(kx, ky, f.wd * 0.28, 0.3, Math.PI - 0.3); ctx.stroke(); });
    });
    ctx.strokeStyle = 'rgba(80,90,140,0.35)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-20 * side, 200); ctx.quadraticCurveTo(-30 * side, 60, -40 * side, -50); ctx.moveTo(-28 * side, 80); ctx.quadraticCurveTo(10 * side, 20, 20 * side, -60); ctx.stroke();
    const r = rng(99); ctx.strokeStyle = 'rgba(60,40,30,0.5)'; ctx.lineWidth = 1.5;
    for (let i = 0; i < 60; i++) { const x = (r() - 0.5) * 120, y = 100 + r() * 300; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 6, y - 8); ctx.stroke(); }
  }
  // грязь и пятна
  const r = rng(o.seed || 1); ctx.fillStyle = 'rgba(70,45,30,0.35)';
  for (let i = 0; i < 26; i++) { ellipse(ctx, (r() - 0.5) * 150, -60 + r() * 200, 2 + r() * 5, 2 + r() * 4); }
  // вязаный рукав
  ctx.save(); ctx.translate(o.armDX ? o.armDX * 0.6 : 0, 330);
  blob(ctx, [[-95, 0], [95, -10], [110, 300], [-110, 300]], '#cbb59a');
  ctx.strokeStyle = 'rgba(120,100,80,0.6)'; ctx.lineWidth = 5; for (let i = -80; i <= 80; i += 18) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i * 1.1, 90); ctx.stroke(); }
  ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(-110, 90, 220, 10);
  ctx.restore();
  ctx.restore();
}

function scene4(ctx, t) {
  const lt = t - T.s4;
  const [c, x] = layer('s4');
  x.save(); x.translate(Math.sin(lt * 0.7) * 14, 0);
  roomBack(x, t, { carpet: [-60, 120, 640, 820], window: [700, 260, 360, 470] });
  drawLamp(x, 520, 1080, 1.0);
  // кровать
  x.fillStyle = '#4a2a1a'; x.fillRect(-50, 1180, 1200, 60);
  cloth(x, [[-80, 1250], [300, 1210], [700, 1260], [1160, 1220], [1160, 1700], [-80, 1700]], plaidTex(), [[100, 1260, 300, 1650, 50], [700, 1260, 900, 1650, 60]], 1.2, 10, 0.4);
  ellipse(x, 160, 1210, 180, 60, '#e9e2d6');
  x.restore();
  drawBlurred(ctx, c, 7);
  ctx.fillStyle = 'rgba(40,20,10,0.12)'; ctx.fillRect(0, 0, W, H);
  // руки
  const rise = easeOut(range(lt, 0, 0.8));
  const turn = smooth(range(lt, 2.3, 3.2)); // поворот кистей
  const pal = { skin: '#d6a07c', deep: '#7a4630', shade: '#b07858' };
  [-1, 1].forEach((s) => {
    const [tx, ty] = shake(t + s, 6, 16, s + 3);
    const flex = (Math.sin(lt * 2.4 + s) * 0.5 + 0.5) * 0.25 + (lt > 3.4 ? 0.35 : 0);
    const sx = Math.cos(turn * Math.PI);
    ctx.save();
    ctx.translate(540 + s * 250 + tx, lerp(2300, 1180, rise) + ty);
    ctx.rotate(s * (0.18 - turn * 0.08) + noise1(t * 3, s) * 0.03);
    ctx.scale(1.75 * (Math.abs(sx) * 0.75 + 0.25) * (sx >= 0 ? 1 : -1), 1.75);
    drawHand(ctx, Object.assign({ side: s, spread: 1 - flex * 0.5, curl: flex, back: sx < 0, seed: s + 5, armDX: s * 120 }, pal));
    ctx.restore();
  });
  ctx.fillStyle = 'rgba(255,170,80,0.07)'; ctx.fillRect(0, 0, W, H);
}

// ---------- тело «отца» в майке ----------
function drawFatherBody(ctx, P, t, o = {}) {
  // майка
  const tank = [[-160, 60], [-120, -10], [-70, -20], [-48, 60], [0, 120], [48, 60], [70, -20], [120, -10], [160, 60], [170, 520], [-170, 520]];
  ctx.save();
  // плечи и руки
  ctx.lineCap = 'round';
  [-1, 1].forEach((s) => {
    ctx.strokeStyle = P.skinDeep; ctx.lineWidth = 86; ctx.beginPath(); ctx.moveTo(s * 130, 10); ctx.quadraticCurveTo(s * 215, 160, s * 200, 380); ctx.stroke();
    ctx.strokeStyle = P.skin; ctx.lineWidth = 78; ctx.beginPath(); ctx.moveTo(s * 130, 10); ctx.quadraticCurveTo(s * 215, 160, s * 200, 380); ctx.stroke();
    ctx.strokeStyle = 'rgba(120,60,40,0.25)'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(s * 160, 40); ctx.quadraticCurveTo(s * 228, 170, s * 218, 380); ctx.stroke();
  });
  // шея
  ctx.fillStyle = P.skinShade; rrect(ctx, -46, -90, 92, 130, 30); ctx.fill();
  ctx.fillStyle = 'rgba(70,30,20,0.25)'; ellipse(ctx, 0, -60, 46, 20);
  ctx.beginPath(); blobPath(ctx, tank, true, 0.5);
  ctx.fillStyle = lg(ctx, -170, 0, 170, 0, [[0, '#a8a090'], [0.4, '#e8e2d2'], [1, '#9a9282']]); ctx.fill();
  ctx.save(); ctx.clip();
  // пятна на майке
  ctx.filter = 'blur(6px)';
  [[40, 200, 30, 22], [-60, 300, 22, 30], [70, 360, 18, 14]].forEach(([x, y, rx, ry]) => ellipse(ctx, x, y, rx, ry, 'rgba(170,130,60,0.45)'));
  ctx.filter = 'none';
  ctx.strokeStyle = 'rgba(90,80,70,0.25)'; ctx.lineWidth = 3; for (let i = -150; i < 170; i += 12) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + 6, 520); ctx.stroke(); }
  ctx.restore();
  // ключицы и грудь
  ctx.strokeStyle = 'rgba(110,60,40,0.5)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-60, 10); ctx.quadraticCurveTo(-30, 30, -6, 20); ctx.moveTo(60, 10); ctx.quadraticCurveTo(30, 30, 6, 20); ctx.stroke();
  const r = rng(77); ctx.strokeStyle = 'rgba(60,35,20,0.6)'; ctx.lineWidth = 2;
  for (let i = 0; i < 40; i++) { const x = (r() - 0.5) * 70, y = 40 + r() * 60; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 4, y - 6); ctx.stroke(); }
  ctx.restore();
}

// ---------- СЦЕНА 5: «Ты кто?» ----------
function scene5(ctx, t) {
  const lt = t - T.s5;
  const zoom = 1.04 + lt * 0.035;
  ctx.save(); ctx.translate(W / 2, H * 0.4); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H * 0.4);
  const [c, x] = layer('s5');
  roomBack(x, t, { carpet: [60, 140, 760, 900], window: [880, 200, 300, 520] });
  drawLamp(x, 900, 980, 0.9);
  x.fillStyle = '#3a2214'; x.fillRect(780, 1080, 320, 40); x.fillRect(800, 1110, 280, 300);
  drawClock(x, 1000, 1040, 0.9, t); drawMug(x, 840, 1060, 0.85, t);
  drawBlurred(ctx, c, 3.5);
  ctx.fillStyle = 'rgba(40,20,10,0.15)'; ctx.fillRect(0, 0, W, H);
  // подушки
  blob(ctx, [[160, 1000], [480, 940], [820, 1000], [800, 1240], [180, 1250]], lg(ctx, 0, 940, 0, 1250, [[0, '#f0e8dc'], [1, '#bdb2a2']]));
  const P = charFather();
  const breathe = Math.sin(t * 2.2) * 4;
  ctx.save(); ctx.translate(500, 1060 + breathe); ctx.scale(1.55, 1.55);
  drawFatherBody(ctx, P, t); ctx.restore();
  const sp = lip('hero', t);
  const head = charFather({
    mOpen: sp * 0.9 + 0.08, wide: 0.45, worry: 0.7, browRaise: 0.4, look: [0.75, -0.05],
    eyeOpen: blink(lt + 0.4, 2, 2.3), flutter: Math.sin(t * 2),
    rim: { x: 1, y: -0.2, c: 'rgba(255,170,90,0.55)' },
  });
  ctx.save(); ctx.translate(505, 790 + breathe * 0.6); ctx.rotate(0.06 + Math.sin(lt * 1.5) * 0.015); ctx.scale(1.5, 1.5);
  drawHead(ctx, head); ctx.restore();
  // плед
  cloth(ctx, [[-120, 1430], [200, 1380], [520, 1440], [820, 1370], [1200, 1420], [1200, 2050], [-120, 2050]], plaidTex(), [[150, 1440, 250, 1950, 60], [560, 1440, 640, 1950, 70], [900, 1420, 900, 1950, 50]], 1.5, 8, 0.45);
  // рука сжимает плед
  ctx.save(); ctx.translate(250, 1420 + breathe);
  blob(ctx, [[-60, 0], [-40, -50], [30, -60], [80, -20], [70, 30], [-40, 40]], P.skin, P.skinDeep, 4);
  ctx.strokeStyle = P.skinDeep; ctx.lineWidth = 3.5; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-20 + i * 26, -56); ctx.lineTo(-14 + i * 26, -10); ctx.stroke(); }
  ctx.restore();
  ctx.restore();
}

// ---------- девочка: тело ----------
function drawGirlBody(ctx, P, t) {
  ctx.save();
  // ноги
  ctx.fillStyle = lg(ctx, -90, 0, 90, 0, [[0, '#c8657a'], [0.5, '#e89aac'], [1, '#b8566a']]);
  blob(ctx, [[-100, 380], [100, 380], [110, 760], [10, 770], [0, 520], [-10, 770], [-110, 760]]);
  ctx.fill();
  ellipse(ctx, -60, 790, 56, 22, '#f4f0ea'); ellipse(ctx, 60, 790, 56, 22, '#f4f0ea');
  // кофта (вязаная, жёлтая)
  const card = [[-150, 30], [-60, -20], [0, 0], [60, -20], [150, 30], [170, 260], [160, 480], [-160, 480], [-170, 260]];
  ctx.beginPath(); blobPath(ctx, card, true, 0.6);
  ctx.fillStyle = lg(ctx, -160, 0, 160, 0, [[0, '#b8861a'], [0.35, '#e8b830'], [0.65, '#f0c43c'], [1, '#a87810']]); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.strokeStyle = 'rgba(150,100,10,0.45)'; ctx.lineWidth = 3;
  for (let y = 0; y < 500; y += 14) for (let xx = -170; xx < 170; xx += 16) { ctx.beginPath(); ctx.moveTo(xx, y); ctx.lineTo(xx + 8, y + 8); ctx.lineTo(xx + 16, y); ctx.stroke(); }
  // розовая футболка между полами
  ctx.fillStyle = '#e88aa0'; ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(40, 0); ctx.lineTo(24, 480); ctx.lineTo(-24, 480); ctx.fill();
  // карманы
  [-1, 1].forEach((s) => { ctx.fillStyle = 'rgba(160,110,10,0.5)'; rrect(ctx, s * 95 - 45, 320, 90, 90, 14); ctx.fill(); });
  ctx.restore();
  // планка и пуговицы
  [-1, 1].forEach((s) => { ctx.strokeStyle = '#c8961c'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(s * 34, 10); ctx.lineTo(s * 26, 480); ctx.stroke(); });
  for (let y = 120; y < 470; y += 80) ellipse(ctx, -30, y, 10, 10, '#7a4a1a');
  // шея
  ctx.fillStyle = P.skinShade; rrect(ctx, -34, -60, 68, 80, 24); ctx.fill();
  // руки сложены у груди
  ctx.lineCap = 'round';
  [-1, 1].forEach((s) => {
    ctx.strokeStyle = '#a87810'; ctx.lineWidth = 82; ctx.beginPath(); ctx.moveTo(s * 130, 60); ctx.quadraticCurveTo(s * 160, 220, s * 40, 190); ctx.stroke();
    ctx.strokeStyle = '#e0ae2a'; ctx.lineWidth = 70; ctx.beginPath(); ctx.moveTo(s * 130, 60); ctx.quadraticCurveTo(s * 160, 220, s * 40, 190); ctx.stroke();
  });
  const tr = Math.sin(t * 20) * 2;
  blob(ctx, [[-50, 160 + tr], [0, 130 + tr], [50, 160 + tr], [40, 210 + tr], [-40, 210 + tr]], P.skin, P.skinDeep, 3);
  ctx.strokeStyle = P.skinDeep; ctx.lineWidth = 2.5; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * 16, 140 + tr); ctx.lineTo(i * 16, 165 + tr); ctx.stroke(); }
  ctx.restore();
}

function girlHead(t, ex = {}) {
  const sp = lip('girl', t);
  const lt = t;
  return charGirl(Object.assign({
    mOpen: sp * 0.95, smile: -0.45, worry: 1, browRaise: 0.15, wide: 0.15,
    eyeOpen: blink(lt, 3, 2.7), tears: 0.8 + Math.sin(t * 3) * 0.2, sway: Math.sin(t * 2),
    look: [0, 0.05], rim: { x: -1, y: -0.2, c: 'rgba(255,170,90,0.5)' },
  }, ex));
}

// ---------- СЦЕНА 6: «Мама! Мам! Он проснулся!» ----------
function scene6(ctx, t) {
  const lt = t - T.s6;
  const zoom = 1.0 + lt * 0.025;
  ctx.save(); ctx.translate(W / 2, H * 0.45); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H * 0.45);
  const [c, x] = layer('s6');
  roomBack(x, t, { window: [380, 200, 420, 560] });
  drawLamp(x, 180, 900, 1.0);
  x.fillStyle = '#3a2214'; x.fillRect(60, 1010, 260, 300);
  // кроватка с пледом и мишкой
  x.fillStyle = '#d8d0c0'; x.fillRect(-40, 1000, 30, 400);
  cloth(x, [[-80, 1150], [200, 1120], [420, 1160], [440, 1500], [-80, 1500]], plaidTex('plaid2', '#8a2030', '#2a3a5a', '#f0e0c0'), [[100, 1160, 140, 1480, 40]], 1.1, 10, 0.4);
  drawTeddy(x, 120, 1080, 0.9);
  drawPlant(x, 720, 745, 0.8);
  // пол
  x.fillStyle = lg(x, 0, 1450, 0, H, [[0, '#6a3a20'], [1, '#3a1e10']]); x.fillRect(0, 1450, W, 500);
  x.strokeStyle = 'rgba(0,0,0,0.3)'; x.lineWidth = 4; for (let i = 0; i < 12; i++) { x.beginPath(); x.moveTo(i * 120 - 300, H); x.lineTo(i * 90 + 40, 1450); x.stroke(); }
  drawBlurred(ctx, c, 5);
  ctx.fillStyle = 'rgba(30,20,40,0.12)'; ctx.fillRect(0, 0, W, H);
  // девочка
  const P = charGirl();
  const sob = Math.abs(Math.sin(t * 5)) * 6 * (speaking('girl', t) ? 1 : 0.3);
  ctx.save(); ctx.translate(540, 1000); ctx.scale(1.3, 1.3); ctx.translate(-540, -1000);
  softShadow(ctx, 540, 1830, 260, 40, 0.45);
  ctx.save(); ctx.translate(540, 1000 + sob * 0.5); ctx.scale(1.08, 1.08);
  drawGirlBody(ctx, P, t); ctx.restore();
  ctx.save(); ctx.translate(540, 820 + sob); ctx.rotate(Math.sin(lt * 1.3) * 0.025); ctx.scale(1.35, 1.35);
  drawHead(ctx, girlHead(t)); ctx.restore();
  ctx.restore();
  // дверной проём (передний план)
  ctx.fillStyle = lg(ctx, 0, 0, 120, 0, [[0, '#2a160a'], [1, '#5a3418']]); ctx.fillRect(-20, -20, 120, H + 40);
  ctx.save(); ctx.translate(W, 0);
  ctx.fillStyle = lg(ctx, -260, 0, 0, 0, [[0, '#7a5a3a'], [0.2, '#c8a478'], [1, '#8a6440']]); ctx.beginPath(); ctx.moveTo(-250, -20); ctx.lineTo(20, -60); ctx.lineTo(20, H + 60); ctx.lineTo(-250, H + 20); ctx.fill();
  ctx.strokeStyle = 'rgba(60,40,20,0.5)'; ctx.lineWidth = 6; ctx.strokeRect(-210, 150, 180, 600); ctx.strokeRect(-210, 950, 180, 700);
  ellipse(ctx, -220, 900, 18, 18, '#d8b060'); glow(ctx, -225, 895, 30, 'rgba(255,220,150,0.4)');
  const r = rng(31); ctx.fillStyle = 'rgba(240,230,210,0.5)'; for (let i = 0; i < 20; i++) ellipse(ctx, -240 + r() * 240, r() * H, 6 + r() * 10, 3 + r() * 5);
  ctx.restore();
  ctx.restore();
}

// ---------- мама ----------
function drawMomBody(ctx, P, t) {
  ctx.save();
  const robe = [[-190, 50], [-90, -10], [0, 20], [90, -10], [190, 50], [220, 900], [-220, 900]];
  ctx.beginPath(); blobPath(ctx, robe, true, 0.6);
  ctx.fillStyle = lg(ctx, -200, 0, 200, 0, [[0, '#6a5a8a'], [0.4, '#a898c8'], [0.7, '#b0a0d0'], [1, '#5a4a7a']]); ctx.fill();
  ctx.save(); ctx.clip();
  const r = rng(13); for (let i = 0; i < 60; i++) { const x = (r() - 0.5) * 420, y = r() * 900; ctx.fillStyle = 'rgba(240,220,250,0.55)'; for (let k = 0; k < 5; k++) { const a = k / 5 * 6.28; ellipse(ctx, x + Math.cos(a) * 6, y + Math.sin(a) * 6, 4, 4); } ellipse(ctx, x, y, 3, 3, '#e8c060'); }
  ctx.restore();
  // шея и вырез
  ctx.fillStyle = P.skinShade; rrect(ctx, -40, -70, 80, 110, 26); ctx.fill();
  ctx.fillStyle = P.skin; ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(0, 80); ctx.lineTo(50, 0); ctx.fill();
  [-1, 1].forEach((s) => blob(ctx, [[s * 60, -6], [s * 110, 10], [s * 30, 300], [s * 4, 160]], '#9a8ac0', 'rgba(60,40,90,0.5)', 3));
  // сантиметровая лента на шее
  ctx.strokeStyle = '#f0d860'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-70, -10); ctx.quadraticCurveTo(-90, 200, -80, 520); ctx.moveTo(70, -10); ctx.quadraticCurveTo(90, 200, 80, 460); ctx.stroke();
  ctx.strokeStyle = '#333'; ctx.lineWidth = 2; for (let y = 20; y < 500; y += 16) { ctx.beginPath(); ctx.moveTo(-86, y); ctx.lineTo(-76, y); ctx.moveTo(84, y); ctx.lineTo(76, y); ctx.stroke(); }
  ctx.restore();
}

// ---------- СЦЕНА 7: мама за девочкой ----------
function scene7(ctx, t) {
  const lt = t - T.s7;
  const zoom = 1.06 + lt * 0.03;
  ctx.save(); ctx.translate(W / 2, H * 0.4); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H * 0.4);
  const [c, x] = layer('s7');
  roomBack(x, t, { window: [620, 300, 380, 560] });
  drawLamp(x, 880, 1060, 1.1);
  glow(x, 160, 520, 220, 'rgba(255,180,90,0.5)'); ellipse(x, 160, 520, 40, 26, '#ffd890');
  x.fillStyle = 'rgba(30,15,5,0.25)'; x.fillRect(0, 0, W, H);
  drawBlurred(ctx, c, 6);
  // мама
  const M = charMom();
  ctx.save(); ctx.translate(540, 860); ctx.scale(1.25, 1.25); drawMomBody(ctx, M, t); ctx.restore();
  const msp = lip('mom', t);
  const mh = charMom({ mOpen: msp * 0.85, anger: 0.75, worry: 0.1, eyeOpen: 0.62 * blink(lt + 0.2, 4, 2.6), smile: -0.35, look: [0, 0.05], rim: { x: 1, y: -0.2, c: 'rgba(255,170,90,0.55)' } });
  ctx.save(); ctx.translate(540, 650); ctx.rotate(-0.03); ctx.scale(1.3, 1.3); drawHead(ctx, mh); ctx.restore();
  // девочка впереди
  const P = charGirl();
  ctx.save(); ctx.translate(560, 1330); ctx.scale(1.0, 1.0); drawGirlBody(ctx, P, t); ctx.restore();
  ctx.save(); ctx.translate(560, 1160 + Math.abs(Math.sin(t * 5)) * 4); ctx.scale(1.2, 1.2);
  drawHead(ctx, girlHead(t, { smile: -0.7, mOpen: 0.15 + Math.abs(Math.sin(t * 4)) * 0.1, look: [0, -0.15] })); ctx.restore();
  // руки мамы на плечах девочки
  [-1, 1].forEach((s) => {
    ctx.save(); ctx.lineCap = 'round';
    ctx.strokeStyle = '#5a4a7a'; ctx.lineWidth = 96; ctx.beginPath(); ctx.moveTo(540 + s * 215, 960); ctx.quadraticCurveTo(540 + s * 300, 1200, 560 + s * 150, 1290); ctx.stroke();
    ctx.strokeStyle = '#9a8ac0'; ctx.lineWidth = 84; ctx.beginPath(); ctx.moveTo(540 + s * 215, 960); ctx.quadraticCurveTo(540 + s * 300, 1200, 560 + s * 150, 1290); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(540 + s * 200, 980); ctx.quadraticCurveTo(540 + s * 270, 1180, 560 + s * 150, 1270); ctx.stroke();
    ctx.translate(560 + s * 130, 1330); ctx.scale(s * 0.85, 0.85); ctx.rotate(0.3);
    blob(ctx, [[-50, -40], [40, -50], [70, 0], [50, 60], [-40, 60], [-60, 10]], M.skin, M.skinDeep, 4);
    ctx.strokeStyle = M.skinDeep; ctx.lineWidth = 3; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * 22, 10); ctx.lineTo(i * 22 + 4, 58); ctx.stroke(); }
    ctx.restore();
  });
  ctx.restore();
}

// ---------- титр и сборка кадра ----------
function title(ctx, t) {
  const a = 1 - smooth(range(t, 3.7, 4.1));
  if (a <= 0) return;
  const pop = 1 + (1 - easeOut(range(t, 0, 0.35))) * 0.15;
  subtitle(ctx, 'МИЛЛИОНЕР ПРОСНУЛСЯ', 190, '#ffffff', 58, a * clamp(t / 0.2), pop);
  subtitle(ctx, 'В ТЕЛЕ ЧУЖОГО ОТЦА', 262, '#ffd83a', 58, a * clamp(t / 0.2), pop);
}

function subtitles(ctx, t) {
  const l = lineAt(t);
  if (!l) return;
  const a = clamp((t - l.start + 0.05) / 0.12) * (1 - range(t, l.start + l.dur + 0.4, l.start + l.dur + 0.55));
  const pop = 1 + (1 - easeOut(range(t, l.start - 0.05, l.start + 0.15))) * 0.12;
  // реплики одной сцены объединяем как в оригинале
  let text = l.text;
  if (l.id === 'l2' || l.id === 'l3') text = t >= 10.3 ? 'Это не мои руки... Я где вообще?' : 'Это не мои руки...';
  if (l.id === 'l5' || l.id === 'l6') text = t >= 17.05 ? 'Мама! Мам! Он проснулся!' : 'Мама! Мам!';
  const color = l.speaker === 'girl' ? '#ffe14a' : '#ffffff';
  subtitle(ctx, text, 1540, color, 60, a, pop);
}

function renderFrame(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  if (t < T.s2) scene1(ctx, t);
  else if (t < T.s3) scene2(ctx, t);
  else if (t < T.s4) scene3(ctx, t);
  else if (t < T.s5) scene4(ctx, t);
  else if (t < T.s6) scene5(ctx, t);
  else if (t < T.s7) scene6(ctx, t);
  else scene7(ctx, t);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  // белая вспышка в конце сцены 2
  if (t >= T.s2 && t < T.s3) { const w = smooth(range(t, T.s3 - 0.35, T.s3)); if (w > 0) { ctx.fillStyle = `rgba(255,255,255,${w})`; ctx.fillRect(0, 0, W, H); } }
  const tint = t < T.s3 ? 'rgba(255,140,90,0.18)' : 'rgba(255,170,90,0.14)';
  post(ctx, t, { vignette: t >= T.s3 ? 0.6 : 0.45, tint, grain: 0.08 });
  // короткие «склейки» с затемнением между сценами в квартире
  [T.s5, T.s6, T.s7].forEach((c) => { const d = Math.abs(t - c); if (d < 0.08) { ctx.fillStyle = `rgba(0,0,0,${(1 - d / 0.08) * 0.5})`; ctx.fillRect(0, 0, W, H); } });
  title(ctx, t);
  subtitles(ctx, t);
  // финальное затемнение
  const fe = range(t, T.end - 0.35, T.end); if (fe > 0) { ctx.fillStyle = `rgba(0,0,0,${fe})`; ctx.fillRect(0, 0, W, H); }
}
window.renderFrame = renderFrame;
