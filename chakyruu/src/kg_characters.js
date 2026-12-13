// ===== Персонажи сериала «Чакыруу» =====
// Азамат (жених), Айдана (невеста), Апа (мама Азамата), Дос (друг — персонаж заказчика)

const KG = {
  skinA: { skin: '#e8b48a', skinShade: '#c68660', skinDeep: '#a06244', skinLight: 'rgba(255,228,205,0.55)' },
  skinB: { skin: '#f2c8a6', skinShade: '#d89a7a', skinDeep: '#b8785c', skinLight: 'rgba(255,236,222,0.7)' },
  skinC: { skin: '#e2a982', skinShade: '#c0805c', skinDeep: '#985a3e', skinLight: 'rgba(255,225,200,0.5)' },
  skinD: { skin: '#ecb78e', skinShade: '#ca8a64', skinDeep: '#a46648', skinLight: 'rgba(255,230,205,0.55)' },
};

// ---------- причёски ----------
const hairAzamat = {
  back(ctx, o) {
    hairShade(ctx, [[-o.fw - 4, -30], [-o.fw - 12, -95], [-60, -165], [20, -180], [90, -160], [o.fw + 12, -95], [o.fw + 4, -30], [o.fw - 6, -60], [-o.fw + 6, -60]], '#141010', 'rgba(110,100,110,0.5)', '#050404');
  },
  front(ctx, o) {
    const pts = [[-o.fw - 4, -34], [-o.fw - 10, -100], [-64, -160], [10, -178], [80, -168], [o.fw + 12, -110], [o.fw + 4, -40], [o.fw - 6, -82], [50, -112], [-20, -124], [-40, -98], [-60, -108], [-o.fw + 4, -76]];
    hairShade(ctx, pts, '#1a1414', 'rgba(140,130,150,0.55)', '#060404');
    strands(ctx, [[-30, -120, 20, -165, 80, -150], [-55, -110, -20, -160, 40, -172], [10, -125, 50, -150, 92, -120]], 'rgba(170,160,180,0.35)', 3);
  },
};
const hairAidana = {
  back(ctx, o) {
    const sw = Math.sin((o.t || 0) * 1.5) * 4;
    hairShade(ctx, [[-o.fw - 16, -60], [-o.fw - 26, -130], [-50, -178], [40, -176], [o.fw + 26, -130], [o.fw + 16, -60], [o.fw + 26 + sw, 120], [o.fw + 30 + sw, 300], [o.fw - 10, 330], [-o.fw + 10, 330], [-o.fw - 30 + sw, 300], [-o.fw - 26 + sw, 120]], '#151012', 'rgba(130,110,130,0.5)', '#050304');
  },
  front(ctx, o) {
    // пробор посередине + пряди, обрамляющие лицо
    hairShade(ctx, [[0, -150], [-40, -168], [-o.fw - 8, -120], [-o.fw - 14, -40], [-o.fw - 18, 60], [-o.fw - 10, 160], [-o.fw + 4, 150], [-o.fw + 2, 40], [-o.fw + 12, -60], [-50, -122], [-6, -138]], '#1a1416', 'rgba(150,130,150,0.5)', '#060405');
    hairShade(ctx, [[0, -150], [40, -168], [o.fw + 8, -120], [o.fw + 14, -40], [o.fw + 18, 60], [o.fw + 10, 160], [o.fw - 4, 150], [o.fw - 2, 40], [o.fw - 12, -60], [50, -122], [6, -138]], '#1a1416', 'rgba(150,130,150,0.5)', '#060405');
    strands(ctx, [[-20, -150, -70, -130, -90, -40], [20, -150, 70, -130, 92, -40], [-40, -150, -95, -90, -100, 60], [40, -150, 95, -90, 100, 60]], 'rgba(170,150,170,0.35)', 3);
    // серьги
    [-1, 1].forEach((s) => { ellipse(ctx, s * (o.fw + 4), 50, 6, 6, '#f2c94c'); ctx.strokeStyle = '#d9a82c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(s * (o.fw + 4), 56); ctx.lineTo(s * (o.fw + 4), 74); ctx.stroke(); ellipse(ctx, s * (o.fw + 4), 80, 7, 9, '#f6d77a'); });
  },
};
const scarfApa = {
  back(ctx, o) {
    const pts = [[-o.fw - 30, 40], [-o.fw - 40, -90], [-70, -190], [20, -205], [100, -180], [o.fw + 40, -90], [o.fw + 30, 40], [o.fw + 60, 170], [-o.fw - 60, 170]];
    ctx.save(); ctx.beginPath(); blobPath(ctx, pts); ctx.fillStyle = '#b0262e'; ctx.fill(); ctx.clip();
    floralPattern(ctx, -220, -240, 440, 440, 11);
    ctx.fillStyle = rg(ctx, -30, -120, 20, 260, [[0, 'rgba(255,220,200,0.25)'], [1, 'rgba(40,0,0,0.45)']]); ctx.fillRect(-300, -300, 600, 600);
    ctx.restore();
  },
  front(ctx, o) {
    // кромка платка на лбу
    const pts = [[-o.fw - 26, 30], [-o.fw - 34, -80], [-60, -178], [20, -192], [96, -168], [o.fw + 34, -80], [o.fw + 26, 30], [o.fw + 4, 20], [o.fw - 2, -60], [50, -112], [0, -118], [-50, -112], [-o.fw + 2, -60], [-o.fw - 4, 20]];
    ctx.save(); ctx.beginPath(); blobPath(ctx, pts); ctx.fillStyle = '#c02c34'; ctx.fill(); ctx.clip();
    floralPattern(ctx, -220, -240, 440, 440, 12);
    ctx.fillStyle = rg(ctx, -30, -140, 20, 220, [[0, 'rgba(255,230,210,0.3)'], [1, 'rgba(50,0,0,0.4)']]); ctx.fillRect(-300, -300, 600, 600);
    ctx.restore();
    ctx.strokeStyle = '#f0c040'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-o.fw + 2, -60); ctx.quadraticCurveTo(0, -128, o.fw - 2, -60); ctx.stroke();
    // седая прядка
    strands(ctx, [[-40, -108, -20, -100, 10, -112]], '#5a4a44', 5);
  },
};
function floralPattern(ctx, x, y, w, h, seed) {
  const r = rng(seed);
  for (let i = 0; i < 26; i++) {
    const px = x + r() * w, py = y + r() * h, s = 8 + r() * 10;
    ctx.fillStyle = r() > 0.5 ? 'rgba(255,214,90,0.8)' : 'rgba(255,240,230,0.75)';
    for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; ellipse(ctx, px + Math.cos(a) * s, py + Math.sin(a) * s, s * 0.6, s * 0.6); }
    ellipse(ctx, px, py, s * 0.45, s * 0.45, '#3a6a3a');
  }
}
const hairDos = {
  back(ctx, o) {
    hairShade(ctx, [[-o.fw - 6, -30], [-o.fw - 16, -110], [-70, -190], [10, -215], [90, -195], [o.fw + 16, -110], [o.fw + 6, -30], [o.fw - 6, -70], [-o.fw + 6, -70]], '#141012', 'rgba(110,100,110,0.5)', '#050404');
  },
  front(ctx, o) {
    // объёмная, слегка взъерошенная укладка вверх
    const pts = [[-o.fw - 6, -40], [-o.fw - 14, -112], [-80, -168], [-70, -205], [-30, -196], [-10, -232], [30, -205], [70, -222], [80, -186], [o.fw + 16, -150], [o.fw + 6, -46], [o.fw - 4, -88], [62, -118], [30, -106], [10, -126], [-24, -110], [-50, -122], [-o.fw + 6, -84]];
    hairShade(ctx, pts, '#1b1517', 'rgba(150,135,150,0.55)', '#060405');
    strands(ctx, [[-60, -130, -55, -180, -30, -198], [-10, -130, 0, -190, 20, -215], [30, -124, 55, -175, 72, -205], [60, -118, 90, -150, 98, -140], [-40, -118, -20, -160, 10, -180]], 'rgba(185,170,190,0.38)', 3.5);
  },
};

// ---------- пресеты ----------
const KG_EYE = (ex) => Object.assign({ x: 40, y: -6, w: 27, h: 13, ir: 12.5, iris: '#3a2418', iris2: '#7a5038', tilt: 2, pupil: 0.5 }, ex);
function charAzamat(ex = {}) {
  return Object.assign({}, KG.skinA, {
    fw: 90, top: -148, chin: 132, jaw: 0.46, monolid: true,
    eye: KG_EYE({}), brow: { y: -46, in: 14, out: 62, arch: 7, th: 10, color: '#141010' },
    nose: { y: 36, w: 15, len: 36 }, mouth: { y: 78, w: 32, maxOpen: 36 },
    hairBack: hairAzamat.back, hairFront: hairAzamat.front,
  }, ex);
}
function charAidana(ex = {}) {
  return Object.assign({}, KG.skinB, {
    fw: 88, top: -146, chin: 124, jaw: 0.4, monolid: true,
    eye: KG_EYE({ x: 38, w: 27, h: 15, ir: 13.5, lashes: true, tilt: 3 }), lash: '#120808',
    brow: { y: -42, in: 14, out: 60, arch: 7, th: 7, color: '#1a1010' },
    nose: { y: 34, w: 11, len: 28 }, mouth: { y: 74, w: 25, maxOpen: 30, line: '#a0303a' },
    blush: 0.32, lipColor: '#c8505a',
    hairBack: hairAidana.back, hairFront: hairAidana.front,
  }, ex);
}
function charApa(ex = {}) {
  return Object.assign({}, KG.skinC, {
    fw: 98, top: -140, chin: 128, jaw: 0.52, monolid: true,
    eye: KG_EYE({ x: 40, w: 25, h: 11, ir: 11.5, tilt: 3 }),
    brow: { y: -40, in: 14, out: 60, arch: 7, th: 8, color: '#2a1c18' },
    nose: { y: 36, w: 16, len: 32 }, mouth: { y: 80, w: 30, maxOpen: 32 },
    blush: 0.3, wrinkles: 0.45, bags: 0.4,
    hairBack: scarfApa.back, hairFront: scarfApa.front,
  }, ex);
}
function charDos(ex = {}) {
  return Object.assign({}, KG.skinD, {
    fw: 92, top: -150, chin: 136, jaw: 0.48, monolid: true,
    eye: KG_EYE({ x: 40, w: 26, h: 12, ir: 12.5, tilt: 4 }),
    brow: { y: -48, in: 14, out: 64, arch: 8, th: 11, color: '#120c0c' },
    nose: { y: 38, w: 16, len: 36 }, mouth: { y: 82, w: 34, maxOpen: 38 },
    hairBack: hairDos.back, hairFront: hairDos.front,
  }, ex);
}

// ---------- тела (локально: (0,0) — основание шеи) ----------
function neck(ctx, P, w = 84) {
  ctx.fillStyle = P.skinShade; rrect(ctx, -w / 2, -80, w, 120, 30); ctx.fill();
  ctx.fillStyle = 'rgba(70,30,20,0.25)'; ellipse(ctx, 0, -50, w / 2, 18);
}
function torsoShape(sw, h) { return [[-sw, 50], [-sw * 0.6, -4], [0, 8], [sw * 0.6, -4], [sw, 50], [sw * 1.06, h], [-sw * 1.06, h]]; }
function fillTorso(ctx, pts, c0, c1, c2) {
  ctx.beginPath(); blobPath(ctx, pts, true, 0.6);
  ctx.fillStyle = lg(ctx, -200, 0, 200, 0, [[0, c0], [0.4, c1], [0.65, c1], [1, c2]]); ctx.fill();
}

function bodyAzamat(ctx, P, o = {}) {
  const sw = 165, h = 520;
  neck(ctx, P);
  // рубашка
  ctx.fillStyle = '#f4f2f6'; ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(70, 0); ctx.lineTo(40, h); ctx.lineTo(-40, h); ctx.fill();
  ctx.fillStyle = P.skin; ctx.beginPath(); ctx.moveTo(-26, -4); ctx.lineTo(0, 46); ctx.lineTo(26, -4); ctx.fill();
  [-1, 1].forEach((s) => blob(ctx, [[s * 28, -12], [s * 64, -2], [s * 52, 46], [s * 6, 52]], '#fbfafc', 'rgba(120,115,130,0.6)', 3));
  // пиджак
  [-1, 1].forEach((s) => {
    ctx.save(); ctx.scale(s, 1);
    ctx.beginPath(); ctx.moveTo(30, 0); ctx.lineTo(sw * 0.62, -4); ctx.quadraticCurveTo(sw, 20, sw, 60); ctx.lineTo(sw * 1.06, h); ctx.lineTo(18, h); ctx.lineTo(22, 300); ctx.lineTo(70, 180); ctx.closePath();
    ctx.fillStyle = lg(ctx, 0, 0, sw, 0, [[0, '#2a3a66'], [0.6, '#22305a'], [1, '#141c38']]); ctx.fill();
    // лацкан
    ctx.beginPath(); ctx.moveTo(30, 0); ctx.lineTo(70, 180); ctx.lineTo(22, 300); ctx.lineTo(90, 190); ctx.lineTo(70, 40); ctx.closePath();
    ctx.fillStyle = '#1a2650'; ctx.fill(); ctx.strokeStyle = 'rgba(160,180,230,0.35)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.restore();
  });
  if (o.boutonniere) { ellipse(ctx, -110, 130, 16, 16, '#f4f0f0'); ellipse(ctx, -110, 130, 7, 7, '#f0c4c8'); }
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ellipse(ctx, 0, h, sw, 30);
}
function bodyAidana(ctx, P, o = {}) {
  const sw = 140, h = 480;
  neck(ctx, P, 72);
  const pts = torsoShape(sw, h);
  fillTorso(ctx, pts, '#b8707e', '#e8a6b2', '#a6606e');
  ctx.save(); ctx.beginPath(); blobPath(ctx, pts, true, 0.6); ctx.clip();
  // вырез-лодочка
  ctx.fillStyle = P.skin; ctx.beginPath(); ctx.moveTo(-sw * 0.62, -10); ctx.quadraticCurveTo(0, 70, sw * 0.62, -10); ctx.lineTo(sw * 0.62, -40); ctx.lineTo(-sw * 0.62, -40); ctx.fill();
  ctx.fillStyle = 'rgba(80,20,30,0.18)'; ctx.beginPath(); ctx.moveTo(-sw * 0.62, -10); ctx.quadraticCurveTo(0, 70, sw * 0.62, -10); ctx.quadraticCurveTo(0, 90, -sw * 0.62, -10); ctx.fill();
  // кружево
  ctx.strokeStyle = 'rgba(255,240,245,0.45)'; ctx.lineWidth = 3;
  for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(-120 + i * 30, 70 + Math.abs(i - 4) * -8 + 40, 12, 0, Math.PI); ctx.stroke(); }
  ctx.restore();
  // цепочка
  ctx.strokeStyle = '#f0cc66'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-34, -10); ctx.quadraticCurveTo(0, 40, 34, -10); ctx.stroke();
  ellipse(ctx, 0, 30, 6, 7, '#f6d77a');
}
function bodyApa(ctx, P, o = {}) {
  const sw = 190, h = 520;
  neck(ctx, P, 92);
  const pts = torsoShape(sw, h);
  fillTorso(ctx, pts, '#3e1430', '#6a2450', '#2e0e24'); // бархатное платье
  // камзол (безрукавка) с золотой вышивкой
  [-1, 1].forEach((s) => {
    ctx.save(); ctx.scale(s, 1);
    ctx.beginPath(); ctx.moveTo(40, 6); ctx.lineTo(sw * 0.6, 0); ctx.quadraticCurveTo(sw * 0.95, 30, sw * 0.98, 120); ctx.lineTo(sw, h); ctx.lineTo(50, h); ctx.lineTo(30, 120); ctx.closePath();
    ctx.fillStyle = lg(ctx, 0, 0, sw, 0, [[0, '#1c3a3a'], [1, '#0f2424']]); ctx.fill();
    ctx.strokeStyle = '#e2b84a'; ctx.lineWidth = 7; ctx.stroke();
    ctx.lineWidth = 3; for (let y = 60; y < h; y += 46) { ctx.beginPath(); ctx.arc(44, y, 9, -Math.PI / 2, Math.PI / 2); ctx.stroke(); }
    ctx.restore();
  });
  // ворот платья
  ctx.fillStyle = P.skin; ctx.beginPath(); ctx.moveTo(-34, -4); ctx.lineTo(0, 40); ctx.lineTo(34, -4); ctx.fill();
  ctx.strokeStyle = '#e2b84a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-36, -4); ctx.lineTo(0, 42); ctx.lineTo(36, -4); ctx.stroke();
}
function bodyDos(ctx, P, o = {}) {
  const sw = 168, h = 540;
  neck(ctx, P, 88);
  // футболка тёмно-коричневая с принтом гор и юрты
  const tee = torsoShape(sw * 0.9, h);
  fillTorso(ctx, tee, '#2c1e1a', '#46302a', '#241814');
  ctx.save(); ctx.translate(0, 210); ctx.strokeStyle = 'rgba(232,215,190,0.85)'; ctx.lineWidth = 3.5; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-90, 30); ctx.lineTo(-45, -40); ctx.lineTo(-20, -8); ctx.lineTo(10, -62); ctx.lineTo(55, 0); ctx.lineTo(70, -20); ctx.lineTo(95, 30); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-10, -40); ctx.lineTo(10, -62); ctx.lineTo(28, -38); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-40, 60); ctx.quadraticCurveTo(-36, 32, 0, 24); ctx.quadraticCurveTo(36, 32, 40, 60); ctx.closePath(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-10, 60); ctx.lineTo(-10, 42); ctx.lineTo(10, 42); ctx.lineTo(10, 60); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-110, 70); ctx.lineTo(110, 70); ctx.stroke();
  ctx.restore();
  ctx.fillStyle = P.skin; ctx.beginPath(); ctx.moveTo(-40, -6); ctx.quadraticCurveTo(0, 40, 40, -6); ctx.fill();
  ctx.strokeStyle = '#1e1410'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-44, -6); ctx.quadraticCurveTo(0, 44, 44, -6); ctx.stroke();
  // белая расстёгнутая рубашка
  [-1, 1].forEach((s) => {
    ctx.save(); ctx.scale(s, 1);
    ctx.beginPath(); ctx.moveTo(48, -8); ctx.lineTo(sw * 0.62, -6); ctx.quadraticCurveTo(sw * 1.02, 20, sw, 70); ctx.lineTo(sw * 1.08, h); ctx.lineTo(sw * 0.62, h); ctx.lineTo(sw * 0.55, 200); ctx.lineTo(70, 60); ctx.closePath();
    ctx.fillStyle = lg(ctx, 0, 0, sw, 0, [[0, '#ffffff'], [0.7, '#eceaf0'], [1, '#c8c4d0']]); ctx.fill();
    ctx.strokeStyle = 'rgba(120,115,130,0.6)'; ctx.lineWidth = 3; ctx.stroke();
    // воротник
    blob(ctx, [[46, -16], [96, -14], [100, 30], [74, 70], [60, 20]], '#fafafc', 'rgba(120,115,130,0.6)', 3);
    ctx.strokeStyle = 'rgba(150,145,165,0.4)'; ctx.lineWidth = 10; ctx.filter = 'blur(5px)';
    ctx.beginPath(); ctx.moveTo(sw * 0.8, 120); ctx.quadraticCurveTo(sw * 0.7, 300, sw * 0.9, h); ctx.stroke(); ctx.filter = 'none';
    ctx.restore();
  });
}

function drawChar(ctx, x, y, s, bodyFn, P, head, rot = 0, headDY = -150) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // задние волосы/платок — позади тела
  ctx.save(); ctx.translate(0, headDY + (head.bob || 0)); ctx.rotate(rot); if (head.hairBack) head.hairBack(ctx, head); ctx.restore();
  bodyFn(ctx, P, head);
  ctx.save(); ctx.translate(0, headDY + (head.bob || 0)); ctx.rotate(rot); drawHead(ctx, Object.assign({}, head, { hairBack: null })); ctx.restore();
  ctx.restore();
}

// простая кисть руки (кулак/держит предмет)
function hand(ctx, x, y, s, P, rot = 0, flip = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * flip, s);
  blob(ctx, [[-44, 20], [-46, -26], [-24, -48], [24, -50], [46, -24], [44, 22], [0, 36]], P.skin, P.skinDeep, 3.5);
  ctx.strokeStyle = P.skinDeep; ctx.lineWidth = 3;
  for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * 16, -48); ctx.lineTo(i * 16, -24); ctx.stroke(); }
  blob(ctx, [[-46, -10], [-14, -6], [6, 4], [-24, 14], [-48, 8]], P.skinShade, P.skinDeep, 2.5);
  ellipse(ctx, 10, -40, 18, 6, 'rgba(255,235,210,0.35)');
  ctx.restore();
}
