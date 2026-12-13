// ===== Риг персонажей v2: руки с пальцами, позы, новые костюмы =====

// капсула (сегмент конечности/пальца) с разной толщиной концов
function capsule(ctx, a, b, wa, wb) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  ctx.beginPath();
  ctx.moveTo(a[0] + nx * wa / 2, a[1] + ny * wa / 2); ctx.lineTo(b[0] + nx * wb / 2, b[1] + ny * wb / 2);
  ctx.lineTo(b[0] - nx * wb / 2, b[1] - ny * wb / 2); ctx.lineTo(a[0] - nx * wa / 2, a[1] - ny * wa / 2); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(a[0], a[1], wa / 2, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(b[0], b[1], wb / 2, 0, 7); ctx.fill();
}
// рука: плечо -> локоть -> запястье; рукав одежды
function limb(ctx, sh, el, wr, sleeve, opt = {}) {
  const w0 = opt.w0 ?? 96, w1 = opt.w1 ?? 78, w2 = opt.w2 ?? 62;
  ctx.save();
  ctx.fillStyle = opt.outline || 'rgba(20,15,30,0.55)';
  capsule(ctx, sh, el, w0 + 6, w1 + 6); capsule(ctx, el, wr, w1 + 6, w2 + 6);
  ctx.fillStyle = sleeve;
  capsule(ctx, sh, el, w0, w1); capsule(ctx, el, wr, w1, w2);
  // складки на сгибе
  ctx.strokeStyle = opt.fold || 'rgba(0,0,0,0.18)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(el[0] - 18, el[1] - 10); ctx.quadraticCurveTo(el[0], el[1] + 6, el[0] + 16, el[1] - 6); ctx.stroke();
  // блик вдоль руки
  ctx.globalAlpha = 0.22; ctx.fillStyle = '#ffffff';
  const off = (p) => [p[0] - 14, p[1] - 4];
  capsule(ctx, off(sh), off(el), w0 * 0.25, w1 * 0.22);
  ctx.globalAlpha = 1;
  if (opt.cuff) { ctx.fillStyle = opt.cuff; const dx = wr[0] - el[0], dy = wr[1] - el[1], L = Math.hypot(dx, dy); capsule(ctx, [wr[0] - dx / L * 14, wr[1] - dy / L * 14], wr, w2 + 4, w2 + 4); }
  ctx.restore();
}
// кисть с пальцами. (0,0) — запястье, ладонь вверх по -y. pose: open | fist | hold | point | wave | phone
function handF(ctx, x, y, s, P, rot = 0, pose = 'open', flip = 1, spread = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * flip, s);
  const fingers = [];
  const palm = [[-30, 4], [-38, -36], [-30, -70], [28, -72], [38, -38], [30, 4], [0, 10]];
  if (pose === 'open' || pose === 'wave') {
    [[-26, -66, -40 - spread * 14, -118, 17], [-9, -72, -12 - spread * 4, -134, 18], [9, -72, 12 + spread * 4, -132, 18], [26, -66, 38 + spread * 12, -112, 16]].forEach((f) => fingers.push(f));
    fingers.push([-34, -24, -66 - spread * 6, -58, 19]);
  } else if (pose === 'point') {
    fingers.push([-9, -72, -10, -140, 18]);
    [[-26, -66, -24, -86, 17], [9, -70, 10, -88, 18], [26, -64, 24, -82, 16]].forEach((f) => fingers.push(f));
    fingers.push([-34, -24, -50, -62, 19]);
  } else if (pose === 'fist') {
    [[-28, -70, -10, -74, 20], [-10, -74, 10, -76, 20], [10, -74, 28, -70, 20]].forEach((f) => fingers.push(f));
    fingers.push([-34, -30, -10, -50, 20]);
  } else if (pose === 'hold') { // пальцы обхватывают край предмета (рисуется поверх предмета)
    [[-34, -76, 22, -84, 19], [-36, -54, 24, -60, 19], [-36, -32, 22, -36, 18]].forEach((f) => fingers.push(f));
    fingers.push([-34, -10, -6, -100, 20]);
  } else if (pose === 'phone') { // держит телефон снизу, большой палец сбоку
    fingers.push([-34, -24, -48, -86, 20]);
    [[30, -60, 48, -100, 17], [30, -40, 50, -76, 17]].forEach((f) => fingers.push(f));
  }
  const out = P.skinDeep;
  ctx.fillStyle = out; ctx.beginPath(); blobPath(ctx, palm.map(([a, b]) => [a * 1.08, b * 1.06 + 1])); ctx.fill();
  fingers.forEach(([a, b, c, d, w]) => capsule(ctx, [a, b], [c, d], w + 5, w + 3));
  ctx.fillStyle = P.skin; ctx.beginPath(); blobPath(ctx, palm); ctx.fill();
  fingers.forEach(([a, b, c, d, w]) => capsule(ctx, [a, b], [c, d], w, w - 2));
  // объём ладони и костяшки
  ctx.fillStyle = 'rgba(255,240,225,0.28)'; ellipse(ctx, -6, -44, 18, 22);
  ctx.fillStyle = 'rgba(120,50,30,0.16)'; ellipse(ctx, 16, -20, 16, 22);
  if (pose === 'open' || pose === 'wave' || pose === 'point') { ctx.fillStyle = 'rgba(255,235,225,0.5)'; fingers.slice(0, 4).forEach(([a, b, c, d]) => ellipse(ctx, c, d + 4, 5, 6)); }
  ctx.restore();
}

// расположение плеч для каждого тела (в локальных координатах тела)
const SHOULDER = { azamat: 150, dos: 152, aidana: 126, apa: 168 };

// персонаж v2: тело + руки (сзади/спереди) + голова + «после головы»
function drawChar2(ctx, x, y, s, bodyFn, P, head, rot = 0, opt = {}) {
  const headDY = opt.headDY ?? -150, br = Math.sin((head.t || 0) * 1.7 + (opt.seed || 0)) * 0.006;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s * (1 + br));
  ctx.save(); ctx.translate(0, headDY + (head.bob || 0)); ctx.rotate(rot); if (head.hairBack) head.hairBack(ctx, head); ctx.restore();
  if (opt.armsBack) opt.armsBack(ctx);
  bodyFn(ctx, P, head);
  if (opt.arms) opt.arms(ctx);
  ctx.save(); ctx.translate(0, headDY + (head.bob || 0)); ctx.rotate(rot); drawHead(ctx, Object.assign({}, head, { hairBack: null })); ctx.restore();
  if (opt.front) opt.front(ctx);
  ctx.restore();
}

// ---------- новые костюмы ----------
// Невеста: атласный корсет + кружевные рукава
function bodyBride(ctx, P, o = {}) {
  const sw = 140, h = 560;
  neck(ctx, P, 70);
  const pts = torsoShape(sw, h);
  fillTorso(ctx, pts, '#d8d0cc', '#fbf8f4', '#d2c8c4');
  ctx.save(); ctx.beginPath(); blobPath(ctx, pts, true, 0.6); ctx.clip();
  // кружевные плечи (полупрозрачные)
  ctx.fillStyle = P.skin; ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.moveTo(-sw * 1.2, -20); ctx.lineTo(sw * 1.2, -20); ctx.lineTo(sw * 1.2, 90); ctx.quadraticCurveTo(sw * 0.4, 40, 0, 120); ctx.quadraticCurveTo(-sw * 0.4, 40, -sw * 1.2, 90); ctx.fill(); ctx.globalAlpha = 1;
  const r = rng(31); ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 2;
  for (let i = 0; i < 70; i++) { const px = (r() - 0.5) * sw * 2.2, py = -10 + r() * 90; if (py > 90 - Math.abs(px) * 0.3) continue; ctx.beginPath(); ctx.arc(px, py, 5 + r() * 6, 0, 6.3); ctx.stroke(); }
  // вырез «сердечком»
  ctx.fillStyle = lg(ctx, 0, 60, 0, 200, [[0, '#ffffff'], [1, '#efe8e4']]);
  ctx.beginPath(); ctx.moveTo(-sw * 1.2, 100); ctx.quadraticCurveTo(-60, 70, 0, 128); ctx.quadraticCurveTo(60, 70, sw * 1.2, 100); ctx.lineTo(sw * 1.2, h); ctx.lineTo(-sw * 1.2, h); ctx.fill();
  ctx.strokeStyle = 'rgba(180,165,160,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-sw * 1.2, 100); ctx.quadraticCurveTo(-60, 70, 0, 128); ctx.quadraticCurveTo(60, 70, sw * 1.2, 100); ctx.stroke();
  // складки атласа и блёстки
  ctx.strokeStyle = 'rgba(160,140,140,0.25)'; ctx.lineWidth = 6;
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 40, 160); ctx.quadraticCurveTo(i * 46 + 10, 330, i * 56, h); ctx.stroke(); }
  for (let i = 0; i < 40; i++) { const a = 0.5 + 0.5 * Math.sin((o.t || 0) * 5 + i * 2.1); ellipse(ctx, (r() - 0.5) * sw * 1.8, 140 + r() * 380, 2.2, 2.2, `rgba(255,255,255,${a})`); }
  ctx.restore();
  // колье
  ctx.strokeStyle = '#f4f0e8'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-36, -6); ctx.quadraticCurveTo(0, 44, 36, -6); ctx.stroke();
  for (let i = 0; i < 9; i++) { const k = i / 8, x = lerp(-34, 34, k), yy = -6 + Math.sin(k * Math.PI) * 48; ellipse(ctx, x, yy, 4.5, 4.5, '#ffffff'); }
  glow(ctx, 0, 44, 22, 'rgba(220,240,255,0.9)', 0.7);
}
const hairBride = {
  back(ctx, o) {
    // фата
    const sw = Math.sin((o.t || 0) * 1.2) * 8;
    ctx.save(); ctx.globalAlpha = 0.55;
    ctx.fillStyle = lg(ctx, 0, -200, 0, 900, [[0, 'rgba(255,255,255,0.9)'], [1, 'rgba(255,255,255,0.35)']]);
    ctx.beginPath(); blobPath(ctx, [[0, -190], [o.fw + 40, -160], [o.fw + 120 + sw, 200], [o.fw + 210 + sw, 820], [0, 880], [-o.fw - 210 + sw, 820], [-o.fw - 120 + sw, 200], [-o.fw - 40, -160]]); ctx.fill();
    ctx.globalAlpha = 0.25; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
    for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 30, -150); ctx.quadraticCurveTo(i * 70 + sw, 300, i * 95 + sw, 860); ctx.stroke(); }
    ctx.restore();
    hairAidana.back(ctx, Object.assign({}, o, { fw: o.fw * 0.92 }));
    // пучок
    hairShade(ctx, [[-50, -150], [-60, -205], [0, -232], [60, -205], [50, -150]], '#161012', 'rgba(150,130,150,0.5)', '#050304');
  },
  front(ctx, o) {
    hairAidana.front(ctx, o);
    // диадема
    ctx.save(); ctx.strokeStyle = '#f4ecd8'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-70, -150); ctx.quadraticCurveTo(0, -196, 70, -150); ctx.stroke();
    for (let i = 0; i < 7; i++) { const k = i / 6, x = lerp(-62, 62, k), yy = -150 - Math.sin(k * Math.PI) * 38; ellipse(ctx, x, yy - 6, 6, 9, '#ffffff'); glow(ctx, x, yy - 6, 18, 'rgba(220,240,255,1)', 0.35 + 0.35 * Math.sin((o.t || 0) * 6 + i)); }
    ctx.restore();
  },
};
// Азамат дома: футболка
function bodyAzamatTee(ctx, P, o = {}) {
  const sw = 160, h = 520;
  neck(ctx, P, 84);
  const pts = torsoShape(sw, h);
  fillTorso(ctx, pts, '#3a4048', '#5a626c', '#30363e');
  ctx.save(); ctx.beginPath(); blobPath(ctx, pts, true, 0.6); ctx.clip();
  ctx.strokeStyle = 'rgba(0,0,0,0.2)'; ctx.lineWidth = 8; for (let i = -1; i <= 1; i += 2) { ctx.beginPath(); ctx.moveTo(i * 60, 120); ctx.quadraticCurveTo(i * 90, 300, i * 70, h); ctx.stroke(); }
  ctx.restore();
  ctx.fillStyle = P.skin; ctx.beginPath(); ctx.moveTo(-38, -6); ctx.quadraticCurveTo(0, 40, 38, -6); ctx.fill();
  ctx.strokeStyle = '#2a2e34'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-42, -6); ctx.quadraticCurveTo(0, 44, 42, -6); ctx.stroke();
}
// Айдана дома: мягкий кардиган поверх майки
function bodyAidanaHome(ctx, P, o = {}) {
  const sw = 136, h = 500;
  neck(ctx, P, 70);
  const pts = torsoShape(sw, h);
  fillTorso(ctx, pts, '#d8c8b8', '#efe4d6', '#c8b8a6');
  ctx.fillStyle = P.skin; ctx.beginPath(); ctx.moveTo(-40, -6); ctx.quadraticCurveTo(0, 60, 40, -6); ctx.fill();
  [-1, 1].forEach((sd) => { ctx.save(); ctx.scale(sd, 1); ctx.beginPath(); ctx.moveTo(30, -8); ctx.lineTo(sw * 0.62, -6); ctx.quadraticCurveTo(sw * 1.02, 20, sw, 70); ctx.lineTo(sw * 1.08, h); ctx.lineTo(60, h); ctx.lineTo(44, 100); ctx.closePath(); ctx.fillStyle = lg(ctx, 0, 0, sw, 0, [[0, '#b48a90'], [1, '#8a6066']]); ctx.fill(); ctx.restore(); });
}

// подсветка «рисующим светом» поверх персонажа (направленный тёплый/холодный ключ)
function keyLight(ctx, x, y, r, color, a = 0.5) {
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = a;
  ctx.fillStyle = rg(ctx, x, y, 0, r, [[0, color], [1, 'rgba(0,0,0,0)']]); ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore();
}
