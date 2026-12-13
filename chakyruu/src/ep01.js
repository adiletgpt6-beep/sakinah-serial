// ===== «ЧАКЫРУУ» — 1-бөлүм =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const SHOW_RU = false; // русские субтитры выключены по просьбе заказчика

const S = [ // [начало, функция]
  [0.0, sPropose], [4.6, sYes], [9.6, sApa], [13.7, sAzamatShock], [16.2, sApa2],
  [19.0, sAidanaCard], [22.0, sCardInsert], [24.8, sAzamatWhat], [26.4, sAidanaAngry], [29.5, sTrash],
  [33.6, sDos], [38.4, sPhone], [42.8, sAzamatHappy], [46.6, sNight], [50.6, sAidanaDoor], [54.4, sToBeCont], [56.9, sStudio],
];
const END = 66.8;   // конец эпизода (время эпизода)
const OFF = 2.5;    // заставка сериала перед эпизодом

function cam(ctx, cx, cy, z) { ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy); }
function bgLayer(name, blur, draw, t) { const [c, x] = layer(name); draw(x, t); drawBlurred(ctx, c, blur); }

// ---------- руки с локтями ----------
const SUITC = '#22305a', SHIRTC = '#eeecf2';
const SLV = { azamat: [SUITC, '#f4f2f6'], aidana: ['#d8949f', null], dos: [SHIRTC, '#ffffff'], apa: ['#4e1a3c', '#e2b84a'] };
// плечо (локальные коорд. тела) -> локоть (IK, локоть наружу) -> запястье -> кисть с пальцами
function arm(c, P, who, side, wr, o = {}) {
  const sh = [side * SHOULDER[who], 70], L1 = o.L1 ?? 215, L2 = o.L2 ?? 205;
  let el = o.el;
  if (!el) {
    const dx = wr[0] - sh[0], dy = wr[1] - sh[1], D = Math.hypot(dx, dy) || 1, d = Math.min(D, L1 + L2 - 2);
    const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, L1 * L1 - a * a));
    const ux = dx / D, uy = dy / D; let nx = -uy, ny = ux; const out = (o.inward ? -1 : 1) * side;
    if (nx * out * 0.6 + ny * (o.up ? -1 : 1) < 0) { nx = -nx; ny = -ny; }
    el = [sh[0] + ux * a + nx * hh, sh[1] + uy * a + ny * hh];
  }
  const [sl, cuff] = SLV[who];
  limb(c, sh, el, wr, o.sleeve || sl, { cuff: o.cuff === undefined ? cuff : o.cuff, w0: o.w0, w1: o.w1, w2: o.w2 });
  if (o.pose !== 'none') { const rot = o.rot ?? Math.atan2(wr[0] - el[0], -(wr[1] - el[1])); handF(c, wr[0], wr[1], o.hs ?? 1.0, P, rot + (o.drot || 0), o.pose || 'open', o.flip ?? -side, o.spread || 0); }
  return el;
}
// рисовать в локальных координатах персонажа (x, y, s)
function inLocal(ctx, x, y, s, fn) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fn(ctx); ctx.restore(); }
function ringBox(c, t) {
  rrect(c, -90, -20, 180, 100, 14); c.fillStyle = '#8a1a2a'; c.fill();
  c.save(); c.translate(0, -20); c.scale(1, -0.6); rrect(c, -90, 0, 180, 110, 14); c.fillStyle = '#a02434'; c.fill(); c.restore();
  ellipse(c, 0, 10, 70, 30, '#f6eef0');
  c.strokeStyle = '#f2c94c'; c.lineWidth = 10; c.beginPath(); c.ellipse(0, -6, 30, 20, 0, 0, 7); c.stroke();
  ellipse(c, 0, -32, 16, 14, '#e8f6ff'); glow(c, 0, -32, 90, 'rgba(220,240,255,0.9)', 0.6 + 0.4 * Math.sin(t * 6));
}
// реальные экраны шаблона/админки внутри телефона
function shotAt(c, w, h, name, cx, cy, z = 1, a = 1) {
  const im = SCR[name]; if (!im) return null;
  const s = Math.max(w / im.width, h / im.height) * z, iw = im.width * s, ih = im.height * s;
  const x = clamp(w / 2 - cx * s, w - iw, 0), y = clamp(h / 2 - cy * s, h - ih, 0);
  c.save(); c.beginPath(); c.roundRect(0, 0, w, h, 40); c.clip(); c.globalAlpha *= a; c.drawImage(im, x, y, iw, ih); c.restore();
  return { s, x, y, p: (px, py) => [x + px * s, y + py * s] };
}
function tapFx(c, x, y, k, col = '255,120,170') {
  if (k <= 0 || k >= 1) return;
  c.save(); c.strokeStyle = `rgba(${col},${1 - k})`; c.lineWidth = 10; c.beginPath(); c.arc(x, y, 20 + k * 90, 0, 7); c.stroke();
  c.fillStyle = `rgba(${col},${0.35 * (1 - k)})`; c.beginPath(); c.arc(x, y, 34, 0, 7); c.fill(); c.restore();
}
function pill(ctx, text, x, y, k, col = '#ff7aa8') {
  if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(x, y); const s = 0.7 + 0.3 * easeOut(clamp(k)) + Math.sin(clamp(k) * Math.PI) * 0.06; ctx.scale(s, s);
  ctx.font = '900 50px Montserrat'; const w = ctx.measureText(text).width + 120;
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-w / 2, -48, w, 96, 48); ctx.fill(); ctx.shadowColor = 'transparent';
  ellipse(ctx, -w / 2 + 50, 0, 24, 24, col); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-w / 2 + 38, 0); ctx.lineTo(-w / 2 + 47, 10); ctx.lineTo(-w / 2 + 62, -10); ctx.stroke();
  ctx.fillStyle = '#2a1a24'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(text, -w / 2 + 90, 3); ctx.restore();
}

// ---------- 1. Предложение ----------
function sPropose(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.45, 1.04 + lt * 0.02);
  bgLayer('night', 6, (x, t) => { nightCity(x, t); }, t);
  stringLights(ctx, t, 60, 70, 12);
  const P = charAzamat();
  const h = charAzamat({ t, mOpen: lip('azamat', t) * 0.8, smile: 0.25, worry: 0.5, browRaise: 0.2, eyeOpen: blink(lt, 1, 2.6), look: [0.15, -0.05], rim: { x: 1, y: -0.3, c: 'rgba(255,190,110,0.8)' }, blush: 0.25 });
  // коробочка с кольцом в обеих руках (руки с локтями)
  const byL = (1520 - easeOut(range(lt, 0, 0.8)) * 120 - 1180) / 1.5, tr = Math.sin(lt * 7) * 2;
  drawChar2(ctx, 540, 1180, 1.5, bodyAzamat, P, h, 0.02 + Math.sin(lt * 1.2) * 0.01, { front: (c) => {
    arm(c, P, 'azamat', -1, [-74, byL + 66 + tr], { pose: 'none' }); arm(c, P, 'azamat', 1, [74, byL + 66 - tr], { pose: 'none' });
    c.save(); c.translate(0, byL + tr * 0.5); c.scale(1 / 1.5, 1 / 1.5); ringBox(c, t); c.restore();
    handF(c, -74, byL + 66 + tr, 0.95, P, 0.05, 'hold', 1); handF(c, 74, byL + 66 - tr, 0.95, P, -0.05, 'hold', -1);
  } });
  ctx.restore();
}
function sYes(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.06 + lt * 0.03);
  bgLayer('night2', 9, (x, t) => { nightCity(x, t); stringLights(x, t, 100, 60, 10); }, t);
  const P = charAidana();
  const sp = lip('aidana', t);
  const h = charAidana({ t, mOpen: sp * 0.9 + 0.1, smile: 0.8, worry: 0.6, browRaise: 0.4, eyeOpen: 0.75 * blink(lt, 2, 2.4), tears: 0.9, rim: { x: -1, y: -0.3, c: 'rgba(255,190,110,0.8)' }, blush: 0.55 });
  // руки к щекам (от радости) — с локтями
  const k = easeOut(range(lt, 0.1, 0.7));
  drawChar2(ctx, 540, 1220, 1.6, bodyAidana, P, h, -0.03 + Math.sin(lt * 2) * 0.015, { front: (c) => {
    [-1, 1].forEach((sd) => arm(c, P, 'aidana', sd, [sd * lerp(180, 168, k), lerp(440, 20, k) + Math.sin(lt * 5 + sd) * 4], { pose: 'open', hs: 0.9, drot: -sd * 0.2 * k }));
  } });
  ctx.restore();
  // искры и сердечки
  const r = rng(5);
  for (let i = 0; i < 26; i++) {
    const ph = (lt * 0.25 + r()) % 1, x = r() * W, y = H - ph * H * 1.1;
    ctx.globalAlpha = Math.sin(ph * Math.PI) * clamp(lt * 2);
    if (i % 3 === 0) { ctx.fillStyle = '#ff7a9a'; ctx.font = `${30 + r() * 30}px serif`; ctx.fillText('♥', x, y); } else glow(ctx, x, y, 20, 'rgba(255,220,150,1)');
    ctx.globalAlpha = 1;
  }
}

// ---------- 2. Апа: «600 человек!» ----------
function roomBg(x, t) { kgRoom(x, t, { shyrdak: [140, 220, 800, 560], shelf: [700, 900] }); }
function sApa(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.02 + lt * 0.03);
  bgLayer('room', 4, roomBg, t);
  const P = charApa(), sp = lip('apa', t);
  const h = charApa({ t, mOpen: sp, smile: 0.45, browRaise: 0.6, anger: 0, eyeOpen: blink(lt, 3, 2.8) * 0.85, look: [0, 0] });
  const pump = speaking('apa', t) ? Math.sin(t * 9) * 6 : 0;
  // поднятая рука (жест «все родственники!») — плечо, локоть, кисть
  const up = easeOut(range(lt, 0.2, 0.6)), wv = Math.sin(t * 9) * 14;
  drawChar2(ctx, 540, 1160 + pump * 0.3, 1.55, bodyApa, P, h, Math.sin(t * 4.5) * 0.03, { arms: (c) => {
    arm(c, P, 'apa', -1, [-150, 440], { pose: 'fist', hs: 1.05 });
  }, front: (c) => {
    arm(c, P, 'apa', 1, [lerp(200, 250, up) + wv, lerp(420, -150, up) - pump * 1.2], { pose: 'wave', spread: 0.6, hs: 1.08 });
  } });
  dastorkon(ctx, 1480, t, {});
  ctx.restore();
  // счётчик «600»
  const k = easeOut(range(t, 11.2, 11.7));
  if (k > 0 && t < 13.6) { ctx.save(); ctx.translate(W / 2, 520); ctx.scale(k, k); ctx.rotate(-0.08); subtitle(ctx, '600 КИШИ!', 0, '#ffd83a', 120); ctx.restore(); }
}
function sAzamatShock(ctx, t, lt) {
  ctx.save(); const [sx, sy] = shake(t, lt < 0.4 ? 10 : 1, 20); ctx.translate(sx, sy); cam(ctx, W / 2, H * 0.4, 1.12 + lt * 0.05);
  bgLayer('room2', 7, roomBg, t);
  const P = charAzamat(), sp = lip('azamat', t);
  const h = charAzamat({ t, mOpen: sp * 0.9 + 0.15, ooh: 0.5, wide: 0.9, browRaise: 1, worry: 0.6, eyeOpen: 1, sweat: true });
  drawChar(ctx, 540, 1260, 1.75, bodyAzamat, P, h, -0.04, -150);
  ctx.restore();
}
function sApa2(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.38, 1.2 + lt * 0.02);
  bgLayer('room3', 5, roomBg, t);
  const P = charApa(), sp = lip('apa', t);
  const h = charApa({ t, mOpen: sp, smile: 0.1, anger: 0.7, browRaise: -0.2, eyeOpen: 0.8 * blink(lt, 1, 3) });
  drawChar(ctx, 540, 1200, 1.6, bodyApa, P, h, 0.03, -150);
  dastorkon(ctx, 1500, t, {});
  ctx.restore();
}

// ---------- 3. Ошибка в приглашениях ----------
function sAidanaCard(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.04 + lt * 0.03);
  bgLayer('room4', 5, (x, t) => kgRoom(x, t, { window: [620, 260, 360, 520], shelf: [60, 860] }), t);
  const P = charAidana(), sp = lip('aidana', t);
  const h = charAidana({ t, mOpen: sp * 0.85, worry: 0.8, browRaise: 0.2, eyeOpen: 0.85 * blink(lt, 1, 2.5), look: [0.1, 0.55] });
  // держит карточку двумя руками
  drawChar2(ctx, 540, 1160, 1.5, bodyAidana, P, h, 0.05, { front: (c) => {
    arm(c, P, 'aidana', -1, [-132, 262], { pose: 'none' }); arm(c, P, 'aidana', 1, [132, 246], { pose: 'none' });
    c.save(); c.translate(0, 213); c.scale(1 / 1.5, 1 / 1.5); paperCard(c, 0, 0, 360, 250, -0.06, true); c.restore();
    handF(c, -132, 262, 0.95, P, 0.08, 'hold', 1); handF(c, 132, 246, 0.95, P, -0.08, 'hold', -1);
  } });
  dastorkon(ctx, 1700, t, { tea: false, plateX: 900 });
  // стопка коробок с приглашениями
  for (let i = 0; i < 5; i++) { rrect(ctx, 40, 1660 - i * 60, 200, 58, 6); ctx.fillStyle = i % 2 ? '#f2e6d0' : '#e8d8bc'; ctx.fill(); ctx.strokeStyle = '#b08850'; ctx.lineWidth = 3; ctx.stroke(); }
  ctx.restore();
}
function sCardInsert(ctx, t, lt) {
  ctx.fillStyle = '#7a2420'; ctx.fillRect(0, 0, W, H);
  ctx.save(); cam(ctx, W / 2, H * 0.5, 1.0 + lt * 0.06);
  paperCard(ctx, W / 2, H * 0.5, 900, 640, -0.03, true);
  redCircle(ctx, W / 2 + 8, H * 0.5 + 100, 330, 90, range(lt, 0.6, 1.5));
  ctx.restore();
  if (lt > 1.6) { subtitle(ctx, '29-ФЕВРАЛЬ ?!', 560, '#ffd83a', 96, clamp((lt - 1.6) * 5), 1 + 0.1 * Math.sin(lt * 20) * (lt < 2 ? 1 : 0)); }
}
function sAzamatWhat(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.1 + lt * 0.02);
  bgLayer('room5', 6, roomBg, t);
  const P = charAzamat(), sp = lip('azamat', t);
  const h = charAzamat({ t, mOpen: sp * 0.8, smile: 0.2, browL: 0.5, browR: -0.1, eyeOpen: blink(lt, 2, 2.2), look: [-0.4, 0] });
  drawChar(ctx, 540, 1250, 1.7, bodyAzamat, P, h, -0.08, -150);
  ctx.restore();
}
function sAidanaAngry(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.38, 1.15 + lt * 0.05);
  bgLayer('room6', 6, (x, t) => kgRoom(x, t, { window: [620, 260, 360, 520], shelf: [60, 860] }), t);
  const P = charAidana(), sp = lip('aidana', t);
  const h = charAidana({ t, mOpen: sp, anger: 0.7, browRaise: 0.3, eyeOpen: blink(lt, 3, 2.4), smile: -0.2 });
  drawChar(ctx, 540, 1230, 1.65, bodyAidana, P, h, 0.03 + Math.sin(t * 8) * 0.02 * (speaking('aidana', t) ? 1 : 0), -150);
  ctx.restore();
}
function sTrash(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.45, 1.0 + lt * 0.02);
  bgLayer('room7', 5, roomBg, t);
  const P = charAzamat(), sp = lip('azamat', t);
  const h = charAzamat({ t, mOpen: sp * 0.9 + 0.1, smile: -0.8, worry: 1, browRaise: 0.4, eyeOpen: 0.8 * blink(lt, 1, 2.2), look: [0.3, 0.6] });
  const th = Math.sin(lt * 11) * (lt < 3.3 ? 1 : 0);
  drawChar2(ctx, 420, 1150, 1.45, bodyAzamat, P, h, 0.08, { arms: (c) => {
    arm(c, P, 'azamat', -1, [-170, 430], { pose: 'fist' });
  }, front: (c) => {
    arm(c, P, 'azamat', 1, [150 + th * 50, 170 - th * 30], { pose: 'open', spread: 0.3, hs: 1.0 });
  } });
  trashBin(ctx, 800, 1380, 1.3);
  // приглашения летят в мусорку
  const r = rng(8);
  for (let i = 0; i < 16; i++) {
    const st = 0.3 + i * 0.18, k = range(lt, st, st + 0.7);
    if (k <= 0) continue;
    const x0 = 500 + r() * 120, y0 = 1350, x = lerp(x0, 800 + (r() - 0.5) * 80, k), y = y0 - Math.sin(k * Math.PI) * 360 + k * 40;
    if (k < 1) paperCard(ctx, x, y, 140, 100, k * 6 + i, false);
  }
  // гора приглашений в корзине
  for (let i = 0; i < Math.min(10, Math.floor(lt * 3)); i++) paperCard(ctx, 740 + (i % 4) * 40, 1370 - Math.floor(i / 4) * 20, 120, 86, (i * 0.7) % 1 - 0.5, false);
  ctx.restore();
}

// ---------- 4. Друг спасает ----------
function sDos(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.42, 1.0 + lt * 0.02);
  bgLayer('door', 5, (x, t) => { kgRoom(x, t, { shyrdak: [-200, 220, 600, 420] }); doorway(x, 420, 520); }, t);
  const P = charDos(), sp = lip('dos', t);
  const enter = easeOut(range(lt, 0, 0.6));
  const h = charDos({ t, mOpen: sp * 0.85, smile: 0.75, browRaise: 0.35, eyeOpen: blink(lt, 2, 2.7), look: [0, 0], bob: Math.sin(t * 6) * 3 * (speaking('dos', t) ? 1 : 0) });
  // телефон в руке (поднимает и показывает)
  const ph = easeOut(range(lt, 2.0, 2.6)), px = lerp(140, 122, ph), py = lerp(360, 187, ph), ra = 0.15;
  const wx = px - Math.sin(ra) * 105, wy = py + Math.cos(ra) * 105;
  drawChar2(ctx, lerp(1300, 600, enter), 1150, 1.55, bodyDos, P, h, Math.sin(lt * 1.6) * 0.02, { arms: (c) => {
    arm(c, P, 'dos', -1, [-185, 440], { pose: 'fist' });
  }, front: (c) => {
    arm(c, P, 'dos', 1, [wx, wy], { pose: 'none' });
    c.save(); c.translate(px, py); c.rotate(ra);
    phone(c, 0, 0, 0.32 / 1.55, 0.05, 0, (cc, w, hh, tt) => inviteScreen(cc, w, hh, tt));
    handF(c, 0, 105, 1.0, P, 0, "phone", -1);
    c.restore();
  } });
  ctx.restore();
  // хлопок двери: вспышка движения
  if (lt < 0.25) { ctx.fillStyle = `rgba(255,255,255,${(0.25 - lt) * 1.2})`; ctx.fillRect(0, 0, W, H); }
}
// диван (спинка / сиденье спереди)
function sofaBack(ctx) {
  ctx.fillStyle = lg(ctx, 0, 980, 0, 1600, [[0, '#2f6a66'], [1, '#1c4442']]); ctx.beginPath(); ctx.roundRect(-60, 980, W + 120, 640, 80); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(W / 2, 1010); ctx.lineTo(W / 2, 1560); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.roundRect(-20, 1000, W + 40, 40, 20); ctx.fill();
}
function sofaFront(ctx) {
  ctx.fillStyle = lg(ctx, 0, 1540, 0, H, [[0, '#3a7a74'], [0.15, '#2a5e5a'], [1, '#163634']]); ctx.beginPath(); ctx.roundRect(-60, 1540, W + 120, 520, 60); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.roundRect(-40, 1548, W + 80, 26, 13); ctx.fill();
}
// Дос сидит рядом с Азаматом и сам показывает ему телефон -> крупно экран в руке Доса
function sPhone(ctx, t, lt) {
  const CUT = 1.5;
  if (lt < CUT) {
    ctx.save(); cam(ctx, 470, 1240, 1.0 + 0.14 * easeInOut(range(lt, 0, CUT)));
    bgLayer('roomPh', 6, roomBg, t);
    sofaBack(ctx);
    const PA = charAzamat(), PD = charDos(), sp = lip('dos', t);
    const lean = easeOut(range(lt, 0.1, 0.7));
    const hA = charAzamat({ t, mOpen: 0.1 + 0.3 * lean, ooh: 0.4 * lean, smile: 0.3, browRaise: 0.6 * lean, eyeOpen: 1, look: [0.55, 0.65] });
    drawChar2(ctx, 300, 1130, 1.2, bodyAzamat, PA, hA, 0.03 + lean * 0.07, { arms: (c) => {
      arm(c, PA, 'azamat', -1, [-170, 430], { pose: 'fist' }); arm(c, PA, 'azamat', 1, [150, 420], { pose: 'fist' });
    } });
    const hD = charDos({ t, mOpen: sp * 0.85, smile: 0.8, browRaise: 0.3, eyeOpen: blink(lt, 2, 2.7), look: [-0.55, 0.45], bob: Math.sin(t * 6) * 3 * (speaking('dos', t) ? 1 : 0) });
    const pc = [lerp(-200, -262, lean), lerp(260, 120, lean) + Math.sin(lt * 3) * 3], ra = -0.2;
    drawChar2(ctx, 800, 1112, 1.2, bodyDos, PD, hD, -0.04, { arms: (c) => {
      arm(c, PD, 'dos', 1, [175, 430], { pose: 'fist' });
    }, front: (c) => {
      arm(c, PD, 'dos', -1, [pc[0] - Math.sin(ra) * 128, pc[1] + Math.cos(ra) * 128], { pose: 'none', inward: true });
      c.save(); c.translate(pc[0], pc[1]); c.rotate(ra);
      phone(c, 0, 0, 0.3 / 1.2, 0.05, 0, (cc, w, hh, tt) => inviteScreen(cc, w, hh, tt));
      glow(c, 0, 0, 160, 'rgba(255,240,220,0.25)');
      handF(c, 0, 128, 1.0, PD, 0, 'phone', 1);
      c.restore();
    } });
    sofaFront(ctx);
    ctx.restore();
  } else {
    // крупно: экран в руке Доса (белый рукав), реальные экраны шаблона
    ctx.save(); const [hx, hy] = shake(t, 2, 1.3, 5); ctx.translate(hx, hy); cam(ctx, W / 2, H * 0.5, 1.0 + (lt - CUT) * 0.03);
    bgLayer('roomPh2', 18, (x, t) => { roomBg(x, t); x.fillStyle = 'rgba(60,30,20,0.15)'; x.fillRect(0, 0, W, H); }, t);
    const P = charDos();
    limb(ctx, [1250, 2300], [960, 1960], [790, 1700], SHIRTC, { w0: 200, w1: 170, w2: 130, cuff: '#fff' });
    const seq = [[CUT, 'tpl_env_aiperi'], [2.2, 'tpl_venue'], [3.45, 'tpl_rsvp']];
    phone(ctx, 540, 1000, 1.3, 0, 0.03, (c, w, h) => {
      let i = seq.length - 1; while (i > 0 && lt < seq[i][0]) i--;
      const [st, n] = seq[i];
      const cy = n === 'tpl_env_aiperi' ? lerp(600, 650, range(lt, st, 2.2)) : n === 'tpl_venue' ? lerp(470, 960, easeInOut(range(lt, 2.8, 3.3))) : lerp(640, 700, range(lt, st, 4.4));
      if (i > 0) { const pv = seq[i - 1][1]; shotAt(c, w, h, pv, 400, pv === 'tpl_venue' ? 960 : 650); }
      const f = easeOut(range(lt, st, st + 0.25)); c.save(); c.translate(0, (1 - f) * h * 0.25); c.globalAlpha = i > 0 ? f : 1;
      const m = shotAt(c, w, h, n, 400, cy);
      c.restore();
      if (n === 'tpl_venue' && m) { const [bx, by] = m.p(400, 440); tapFx(c, bx, by, range(lt, 2.35, 2.75), '200,90,130'); }
      if (n === 'tpl_rsvp' && m) { const [bx, by] = m.p(270, 667); tapFx(c, bx, by, range(lt, 3.85, 4.3), '200,90,130'); }
    });
    handF(ctx, 790, 1690, 2.6, P, -0.2, 'phone', -1);
    ctx.restore();
    if (lt < CUT + 0.1) { ctx.fillStyle = `rgba(255,255,255,${(CUT + 0.1 - lt) * 6})`; ctx.fillRect(0, 0, W, H); }
  }
  // подписи функций
  const tags = [[0.3, 'Ар бир коноктун аты', '#ff7aa8'], [2.2, 'Тойкананын картасы', '#5a8af0'], [2.85, 'Тойго чейинки таймер', '#f0a83a'], [3.45, 'Анкета: «Келем» — дароо', '#3ac27a']];
  tags.forEach(([st, txt, col], i) => { const en = tags[i + 1]?.[0] ?? 9; if (lt >= st && lt < en) pill(ctx, txt, W / 2, 200, range(lt, st, st + 0.3), col); });
}
function sAzamatHappy(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.42, 1.06 + lt * 0.02);
  bgLayer('room8', 6, roomBg, t);
  const P = charAzamat(), sp = lip('azamat', t);
  const jump = Math.abs(Math.sin(lt * 5)) * 18 * (lt < 1.2 ? 1 : 0.3);
  const h = charAzamat({ t, mOpen: sp * 0.85 + 0.2, smile: 1, browRaise: 0.7, eyeOpen: lt < 1 ? 1 : blink(lt, 3, 2.2), wide: 0.3 });
  // кулаки вверх — руки с локтями
  const wv = Math.sin(lt * 10) * 8;
  drawChar2(ctx, 540, 1230 - jump, 1.65, bodyAzamat, P, h, Math.sin(lt * 4) * 0.04, { arms: (c) => {
    arm(c, P, 'azamat', -1, [-235, -150 + wv - jump * 0.6], { pose: 'fist', hs: 1.1 }); arm(c, P, 'azamat', 1, [235, -150 - wv - jump * 0.6], { pose: 'fist', hs: 1.1 });
  } });
  ctx.restore();
  const r = rng(12); for (let i = 0; i < 20; i++) { const ph = (lt * 0.5 + r()) % 1; ctx.fillStyle = ['#ff5a7a', '#ffd83a', '#5ad0ff', '#8aff7a'][i % 4]; ctx.save(); ctx.translate(r() * W, ph * H); ctx.rotate(lt * 4 + i); ctx.fillRect(-10, -5, 20, 10); ctx.restore(); }
}

// ---------- 5. Ночь. «Айпери деген ким?» ----------
function nightRoom(x, t) {
  x.fillStyle = '#0c1024'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#121a3a'; x.fillRect(640, 180, 340, 520);
  x.strokeStyle = '#1e2850'; x.lineWidth = 14; x.strokeRect(640, 180, 340, 520);
  ellipse(x, 840, 300, 30, 30, 'rgba(230,240,255,0.8)');
  x.drawImage(shyrdakTex(), 40, 260, 520, 360); x.fillStyle = 'rgba(8,10,30,0.72)'; x.fillRect(40, 260, 520, 360);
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
// уведомление от админки sakinah.day (вместо мессенджера)
function sakinahNote(ctx, x, y, w, k) {
  if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(k * 1.5); ctx.translate(x, y + (1 - easeOut(k)) * -60);
  ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
  ctx.fillStyle = 'rgba(250,250,252,0.97)'; ctx.beginPath(); ctx.roundRect(-w / 2, 0, w, 150, 34); ctx.fill(); ctx.shadowColor = 'transparent';
  // логотип админки: тёмно-зелёный квадрат, конверт с сердцем
  const lx = -w / 2 + 70; ctx.fillStyle = '#123f33'; ctx.beginPath(); ctx.roundRect(lx - 44, 31, 88, 88, 22); ctx.fill();
  ctx.fillStyle = '#f6ecd6'; ctx.beginPath(); ctx.roundRect(lx - 28, 52, 56, 40, 5); ctx.fill();
  ctx.strokeStyle = '#123f33'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lx - 28, 54); ctx.lineTo(lx, 76); ctx.lineTo(lx + 28, 54); ctx.stroke();
  ctx.fillStyle = '#d0506a'; ctx.font = '900 24px Montserrat'; ctx.textAlign = 'center'; ctx.fillText('♥', lx, 86);
  ctx.textAlign = 'left'; ctx.fillStyle = '#777'; ctx.font = '800 28px Montserrat'; ctx.fillText('sakinah.day · Жаңы жооп', -w / 2 + 135, 52);
  ctx.fillStyle = '#111'; ctx.font = '900 40px Montserrat'; ctx.fillText('Айпери: Келет · 1 киши', -w / 2 + 135, 108);
  ctx.restore();
}
function sNight(ctx, t, lt) {
  // короткая вставка: экран телефона Азамата — карточка ответа в админке
  const ins = lt > 1.05 && lt < 2.45;
  if (ins) {
    const k = range(lt, 1.05, 2.45);
    ctx.fillStyle = '#070a18'; ctx.fillRect(0, 0, W, H);
    ctx.save(); const [sx, sy] = shake(t, 3, 2, 4); ctx.translate(sx, sy); cam(ctx, W / 2, 900, 1.0 + easeOut(k) * 0.1);
    phone(ctx, 540, 930, 1.32, 0, 0.02, (c, w, hh) => {
      const im = SCR.adm; if (!im) return;
      const z = lerp(1.15, 1.6, easeInOut(k)), s = Math.max(w / im.width, hh / im.height) * z;
      const cx = 400, cy = lerp(1100, 1170, k), iw = im.width * s, ih = im.height * s;
      const x = clamp(w / 2 - cx * s, w - iw, 0), y = clamp(hh / 2 - cy * s, hh - ih, 0);
      c.save(); c.beginPath(); c.roundRect(0, 0, w, hh, 40); c.clip(); c.drawImage(im, x, y, iw, ih);
      c.restore();
    });
    const P = charAzamat();
    limb(ctx, [1250, 2300], [980, 1960], [800, 1700], SUITC, { w0: 200, w1: 170, w2: 130, cuff: '#f4f2f6' });
    handF(ctx, 800, 1690, 2.5, P, -0.2, 'phone', -1);
    glow(ctx, 540, 900, 900, 'rgba(120,160,255,0.22)');
    ctx.restore();
    if (lt < 1.15) { ctx.fillStyle = `rgba(0,0,0,${(1.15 - lt) * 5})`; ctx.fillRect(0, 0, W, H); }
    return;
  }
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.05 + lt * 0.05 + (lt > 2.45 ? 0.08 : 0));
  bgLayer('night3', 5, nightRoom, t);
  const P = charAzamat(), sp = lip('azamat', t);
  const shock = easeOut(range(lt, 0.9, 1.3));
  const h = charAzamat({ t, mOpen: sp * 0.7, smile: lerp(0.3, -0.3, shock), wide: shock * 0.7, browRaise: shock, worry: shock * 0.6, eyeOpen: 1, look: [0, 0.6] });
  // держит телефон перед собой (рука с локтем)
  drawChar2(ctx, 540, 1200, 1.6, bodyAzamat, P, h, 0.02, { arms: (c) => {
    arm(c, P, 'azamat', -1, [-175, 430], { pose: 'fist' });
  }, front: (c) => {
    arm(c, P, 'azamat', 1, [20, 372], { pose: 'none', inward: true });
    c.save(); c.translate(0, 225); c.rotate(0.05);
    phone(c, 0, 0, 0.42 / 1.6, 0.98, 0, (cc, w, hh) => { cc.fillStyle = lg(cc, 0, 0, 0, hh, [[0, '#2a4a7a'], [1, '#0e1a2a']]); cc.beginPath(); cc.roundRect(0, 0, w, hh, 40); cc.fill(); });
    c.restore();
    handF(c, 10, 365, 1.0, P, 0.05, 'phone', -1);
  } });
  // холодный свет телефона на лице
  ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, 540, 1000, 520, 'rgba(120,170,255,0.55)'); ctx.restore();
  ctx.fillStyle = 'rgba(10,15,40,0.3)'; ctx.fillRect(0, 0, W, H);
  ctx.restore();
  // уведомление от сайта + вибро
  sakinahNote(ctx, W / 2, 170, 900, range(lt, 0.5, 0.9) * (lt < 2.45 ? 1 : 0));
  if (lt > 0.5 && lt < 0.9) { const [sx] = shake(t, 8, 60); ctx.translate(sx, 0); }
}
function sAidanaDoor(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.38, 1.0 + easeInOut(range(lt, 0, 3.6)) * 0.25);
  bgLayer('night4', 3, (x, t) => { nightRoom(x, t); x.fillStyle = '#e8b870'; x.fillRect(300, 0, 480, H); glow(x, 540, 700, 600, 'rgba(255,200,120,0.6)'); }, t);
  const P = charAidana(), sp = lip('aidana', t);
  const h = charAidana({ t, mOpen: sp * 0.8, anger: 0.8, smile: -0.3, eyeOpen: 0.7, look: [0, 0.1], rim: { x: 1, y: -0.2, c: 'rgba(255,200,120,0.9)' } });
  // силуэт в дверях, руки скрещены на груди (плечо-локоть-кисть)
  ctx.save(); ctx.filter = 'brightness(0.62)';
  drawChar2(ctx, 540, 1150, 1.5, bodyAidana, P, h, 0, { front: (c) => {
    arm(c, P, 'aidana', 1, [-70, 300], { el: [178, 330], pose: 'fist', hs: 0.9, rot: -1.75 });
    arm(c, P, 'aidana', -1, [80, 270], { el: [-176, 300], pose: 'fist', hs: 0.9, rot: 1.75 });
  } });
  ctx.restore();
  ctx.restore();
  if (lt > 2.9) { ctx.fillStyle = `rgba(0,0,0,${range(lt, 2.9, 3.8)})`; ctx.fillRect(0, 0, W, H); }
}
function sToBeCont(ctx, t, lt) {
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const a = clamp(lt * 3) * (1 - range(lt, 2.2, 2.5));
  subtitle(ctx, 'УЛАНДЫСЫ БАР...', H * 0.46, '#ffffff', 84, a, 1 + (1 - easeOut(range(lt, 0, 0.4))) * 0.3);
  subtitle(ctx, '2-бөлүм жакында', H * 0.53, '#ffd83a', 52, a);
}
function linkIcon(ctx, x, y, r) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#7a4adf'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  ctx.rotate(-Math.PI / 4); ctx.strokeStyle = '#fff'; ctx.lineWidth = r * 0.13;
  ctx.beginPath(); ctx.roundRect(-r * 0.62, -r * 0.2, r * 0.62, r * 0.4, r * 0.2); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(0, -r * 0.2, r * 0.62, r * 0.4, r * 0.2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-r * 0.25, 0); ctx.lineTo(r * 0.25, 0); ctx.stroke();
  ctx.restore();
}
function sStudio(ctx, t, lt) {
  studio(ctx, t);
  const P = charDos(), sp = lip('dos', t);
  const h = charDos({ t, mOpen: sp * 0.85, smile: 0.8, browRaise: 0.3, eyeOpen: blink(lt, 1, 2.6), bob: Math.sin(t * 5) * 2 });
  drawChar2(ctx, 540, 1180, 1.55, bodyDos, P, h, Math.sin(lt * 1.3) * 0.02, {});
  studioDesk(ctx);
  // руки на столе; правая показывает на плашку, в конце — «жазылыңыз»
  const g = easeInOut(range(lt, 0.7, 1.2)) * (1 - easeInOut(range(lt, 5.6, 6.0))), g2 = easeOut(range(lt, 6.1, 6.5));
  const wv = Math.sin(lt * 6) * 10;
  inLocal(ctx, 540, 1180, 1.55, (c) => {
    arm(c, P, 'dos', -1, [-120, 285], { pose: 'fist', hs: 1.0, rot: 0.5 });
    arm(c, P, 'dos', 1, [lerp(lerp(120, 270, g), 250, g2) + (g + g2) * wv * 0.5, lerp(lerp(285, -10, g), 20, g2)], { pose: g + g2 > 0.3 ? 'wave' : 'fist', spread: 0.5, hs: 1.05, rot: g + g2 > 0.3 ? undefined : -0.5 });
  });
  // плашка с призывом: ссылка в профиле + WhatsApp
  const k = easeOut(range(lt, 0.6, 1.0)), k1 = easeOut(range(lt, 2.2, 2.6)), k2 = easeOut(range(lt, 4.3, 4.7));
  if (k > 0) {
    ctx.save(); ctx.globalAlpha = k; ctx.translate(W / 2, 250 + (1 - k) * 40);
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
    ctx.fillStyle = 'rgba(253,246,240,0.97)'; ctx.beginPath(); ctx.roundRect(-470, -120, 940, 380, 36); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.textAlign = 'center'; ctx.fillStyle = '#9a4a68'; ctx.font = '900 40px Montserrat'; ctx.fillText('Онлайн чакыруу керекпи?', 0, -55);
    ctx.textAlign = 'left';
    if (k1 > 0) { ctx.save(); ctx.globalAlpha = k * k1; ctx.translate((1 - k1) * -40, 0);
      linkIcon(ctx, -370, 45, 50); ctx.fillStyle = '#1a1a1a'; ctx.font = '900 48px Montserrat'; ctx.fillText('Профилдеги шилтеме', -298, 40);
      ctx.fillStyle = '#777'; ctx.font = '800 30px Montserrat'; ctx.fillText('профилдин башында ↑', -298, 82); ctx.restore(); }
    if (k2 > 0) { ctx.save(); ctx.globalAlpha = k * k2; ctx.translate((1 - k2) * -40, 0);
      waIcon(ctx, -370, 175, 50); ctx.fillStyle = '#128c4a'; ctx.font = '900 32px Montserrat'; ctx.fillText("же WhatsApp'ка жазыңыз", -298, 150);
      ctx.fillStyle = '#1a1a1a'; ctx.font = '900 54px Montserrat'; ctx.fillText('+996 998 083 828', -298, 208); ctx.restore(); }
    ctx.restore();
  }
  // «2-бөлүм жакында» + кнопка подписки
  if (g2 > 0) {
    const tap = range(lt, 7.2, 7.7), on = lt > 7.45;
    ctx.save(); ctx.globalAlpha = g2; ctx.translate(W / 2, 1190 + (1 - g2) * 60);
    ctx.fillStyle = 'rgba(30,8,16,0.82)'; ctx.beginPath(); ctx.roundRect(-430, -110, 860, 220, 40); ctx.fill();
    ctx.strokeStyle = 'rgba(242,201,76,0.8)'; ctx.lineWidth = 4; ctx.stroke();
    ctx.textAlign = 'center'; ctx.fillStyle = '#ffd83a'; ctx.font = '900 50px Montserrat'; ctx.fillText('2-БӨЛҮМ ЖАКЫНДА', 0, -38);
    const bs = 1 + Math.sin(clamp(tap) * Math.PI) * -0.08;
    ctx.save(); ctx.translate(0, 45); ctx.scale(bs, bs);
    ctx.fillStyle = on ? '#4a4a52' : '#e0245e'; ctx.beginPath(); ctx.roundRect(-230, -40, 460, 80, 40); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = '900 40px Montserrat'; ctx.fillText(on ? '✓ Жазылдыңыз' : '+ Жазылуу', 0, 14);
    ctx.restore();
    tapFx(ctx, 120, 45, tap, '255,255,255');
    ctx.restore();
  }
}

// ---------- субтитры ----------
function chunks(l) {
  // делим длинную реплику на предложения, время — пропорционально длине
  const parts = l.ky.match(/[^.!?:—]+[.!?:—…]*\s*/g).map((s) => s.trim()).filter(Boolean);
  const ru = l.ru.match(/[^.!?:—]+[.!?:—…]*\s*/g).map((s) => s.trim()).filter(Boolean);
  if (parts.length < 2 || l.ky.length < 45) return [{ a: 0, b: 1, ky: l.ky, ru: l.ru }];
  const tot = parts.reduce((s, p) => s + p.length, 0); let acc = 0;
  return parts.map((p, i) => { const a = acc / tot; acc += p.length; return { a, b: acc / tot, ky: p, ru: parts.length === ru.length ? ru[i] : (i === 0 ? l.ru : '') }; });
}
function subs(ctx, t) {
  const l = lineAt(t); if (!l) return;
  const k = (t - l.start) / l.dur;
  const c = chunks(l).find((c) => k < c.b) || chunks(l).slice(-1)[0];
  const a = clamp((t - l.start + 0.05) / 0.12) * (1 - range(t, l.start + l.dur + 0.4, l.start + l.dur + 0.55));
  const col = { azamat: '#ffffff', aidana: '#ffd6e2', apa: '#ffe14a', dos: '#9ff0c8' }[l.speaker] || '#fff';
  const y = t >= 39.9 && t < 42.8 ? 1770 : (t >= 38.4 && t < 39.9) || (t >= 47.6 && t < 49.1) ? 1700 : 1560;
  subtitle(ctx, c.ky, y, col, 56, a);
  if (SHOW_RU && c.ru) subtitle(ctx, c.ru, y + (c.ky.length > 30 ? 120 : 76), 'rgba(255,255,255,0.8)', 34, a * 0.9);
}

// заставка сериала: «ЧАКЫРУУ · мультсериал · 1-бөлүм» (T — время ролика, 0..OFF)
function seriesIntro(ctx, T) {
  ctx.fillStyle = rg(ctx, W / 2, H * 0.45, 0, 1200, [[0, '#6a1a2e'], [0.55, '#2c0a18'], [1, '#0a0306']]); ctx.fillRect(0, 0, W, H);
  const tex = shyrdakTex(); ctx.save(); ctx.globalAlpha = 0.16; ctx.drawImage(tex, -100, 80, W + 200, 320); ctx.drawImage(tex, -100, H - 400, W + 200, 320); ctx.restore();
  // тундук (купол юрты) — золотое кольцо
  const ap = easeOut(range(T, 0, 0.6));
  ctx.save(); ctx.translate(W / 2, 900); ctx.rotate(T * 0.12); ctx.globalAlpha = 0.55 * ap; ctx.strokeStyle = '#e2b84a'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, 0, 400 * (0.8 + 0.2 * ap), 0, 7); ctx.stroke(); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 370 * (0.8 + 0.2 * ap), 0, 7); ctx.stroke();
  for (let i = 0; i < 24; i++) { ctx.rotate(Math.PI / 12); ctx.beginPath(); ctx.moveTo(380, 0); ctx.lineTo(410, 0); ctx.stroke(); }
  ctx.restore();
  // золотые искры
  const r = rng(77); for (let i = 0; i < 40; i++) { const ph = (T * 0.25 + r()) % 1, x = r() * W, y = H - ph * H; ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.8; glow(ctx, x, y, 8 + r() * 16, 'rgba(255,214,120,1)'); }
  ctx.globalAlpha = 1;
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  // «мультсериал»
  const a1 = clamp(T / 0.3); ctx.globalAlpha = a1; ctx.letterSpacing = '14px'; ctx.fillStyle = '#f6e3b8'; ctx.font = '800 44px Montserrat'; ctx.fillText('МУЛЬТСЕРИАЛ', W / 2 + 7, 700); ctx.letterSpacing = '0px';
  // ЧАКЫРУУ — большие золотые буквы
  const pop = easeOut(range(T, 0.1, 0.55)), sc = 0.6 + 0.4 * pop + Math.sin(range(T, 0.1, 0.7) * Math.PI) * 0.06;
  ctx.save(); ctx.globalAlpha = clamp(pop * 2); ctx.translate(W / 2, 900); ctx.scale(sc, sc);
  ctx.font = '900 178px Montserrat'; ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12; ctx.strokeStyle = '#3a0c10'; ctx.lineWidth = 22; ctx.strokeText('ЧАКЫРУУ', 0, 60); ctx.shadowColor = 'transparent';
  ctx.fillStyle = lg(ctx, 0, -80, 0, 70, [[0, '#fff2b0'], [0.45, '#f2c94c'], [1, '#b8781e']]); ctx.fillText('ЧАКЫРУУ', 0, 60);
  // блик
  const sx = lerp(-700, 700, range(T, 0.7, 1.4)); ctx.globalCompositeOperation = 'source-atop';
  ctx.fillStyle = lg(ctx, sx - 120, 0, sx + 120, 0, [[0, 'rgba(255,255,255,0)'], [0.5, 'rgba(255,255,255,0.85)'], [1, 'rgba(255,255,255,0)']]); ctx.fillRect(-700, -120, 1400, 220);
  ctx.restore();
  // орнамент-линия
  const a2 = easeOut(range(T, 0.5, 0.9)); ctx.globalAlpha = a2; ctx.strokeStyle = '#e2b84a'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(W / 2 - 330 * a2, 1010); ctx.lineTo(W / 2 - 30, 1010); ctx.moveTo(W / 2 + 30, 1010); ctx.lineTo(W / 2 + 330 * a2, 1010); ctx.stroke();
  ctx.fillStyle = '#ff7a9a'; ctx.font = '900 40px Montserrat'; ctx.fillText('♥', W / 2, 1024);
  // плашка 1-БӨЛҮМ
  const a3 = easeOut(range(T, 0.7, 1.05)); if (a3 > 0) {
    ctx.save(); ctx.globalAlpha = a3; ctx.translate(W / 2, 1110); ctx.scale(0.8 + 0.2 * a3, 0.8 + 0.2 * a3);
    ctx.fillStyle = '#c4213f'; ctx.beginPath(); ctx.roundRect(-190, -52, 380, 104, 52); ctx.fill(); ctx.strokeStyle = '#f2c94c'; ctx.lineWidth = 5; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = '900 56px Montserrat'; ctx.fillText('1-БӨЛҮМ', 0, 20); ctx.restore();
  }
  const a4 = clamp((T - 1.1) * 3); ctx.globalAlpha = a4; ctx.fillStyle = 'rgba(255,240,230,0.92)'; ctx.font = 'italic 800 44px Montserrat'; ctx.fillText('Бир чакыруу тойду буза жаздады...', W / 2, 1250);
  ctx.globalAlpha = 1;
  post(ctx, T, { vignette: 0.5, tint: 'rgba(255,170,110,0.06)', grain: 0.06 });
  const fo = range(T, OFF - 0.3, OFF); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); }
}
// маленький значок серии в углу (чтобы было понятно: это сериал)
function seriesBadge(ctx, t) {
  if (t >= 54.4) return;
  const a = clamp(t / 0.6) * 0.9; ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgba(20,6,12,0.55)'; ctx.beginPath(); ctx.roundRect(36, 44, 350, 62, 31); ctx.fill();
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#f2c94c'; ctx.font = '900 30px Montserrat'; ctx.fillText('ЧАКЫРУУ', 62, 77);
  const wq = ctx.measureText('ЧАКЫРУУ').width; ctx.fillStyle = '#ffffff'; ctx.font = '800 26px Montserrat'; ctx.fillText('· 1-бөлүм', 62 + wq + 14, 77);
  ctx.restore();
}

function renderFrame(T) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  if (T < OFF) { ctx.save(); seriesIntro(ctx, T); ctx.restore(); return; }
  const t = T - OFF;
  let i = S.length - 1; while (i > 0 && t < S[i][0]) i--;
  ctx.save(); S[i][1](ctx, t, t - S[i][0]); ctx.restore();
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  const night = t >= 46.6 && t < 56.9;
  post(ctx, t, { vignette: night ? 0.7 : 0.42, tint: night ? 'rgba(80,110,200,0.15)' : 'rgba(255,170,110,0.12)', grain: 0.07 });
  // мягкие склейки
  S.forEach(([c]) => { const d = Math.abs(t - c); if (c > 0 && d < 0.07) { ctx.fillStyle = `rgba(0,0,0,${(1 - d / 0.07) * 0.35})`; ctx.fillRect(0, 0, W, H); } });
  if (t < 0.25) { ctx.fillStyle = `rgba(0,0,0,${1 - t / 0.25})`; ctx.fillRect(0, 0, W, H); }
  seriesBadge(ctx, t);
  subs(ctx, t);
  const fe = range(t, END - 0.4, END); if (fe > 0) { ctx.fillStyle = `rgba(0,0,0,${fe})`; ctx.fillRect(0, 0, W, H); }
}
window.renderFrame = renderFrame;
window.EP_DURATION = OFF + END;
