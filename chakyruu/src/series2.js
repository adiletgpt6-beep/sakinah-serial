// ===== Общие сцены/помощники для 4–6 бөлүм (подключается после series.js) =====
const dayRoom = (x, t) => kgRoom(x, t, { window: [620, 260, 360, 520], shelf: [60, 860] });
const crossArms = (P, who) => (c) => {
  arm(c, P, who, 1, [-70, 300], { el: [178, 330], pose: 'fist', hs: 0.9, rot: -1.75 });
  arm(c, P, who, -1, [80, 270], { el: [-176, 300], pose: 'fist', hs: 0.9, rot: 1.75 });
};
function phoneAtEar(c, P, who, side) {
  const wr = [side * 172, -50];
  arm(c, P, who, side, wr, { pose: 'none' });
  c.save(); c.translate(wr[0] - side * 10, wr[1] - 60); c.rotate(side * 0.2);
  c.fillStyle = '#1a1a1e'; c.beginPath(); c.roundRect(-26, -70, 52, 140, 12); c.fill();
  c.fillStyle = '#2a4a7a'; c.beginPath(); c.roundRect(-20, -62, 40, 124, 8); c.fill();
  c.restore();
  handF(c, wr[0], wr[1] + 10, 0.95, P, side * 0.15, 'hold', -side);
}
// телефон в руке перед грудью (экран к зрителю не виден — светится)
function phoneInHand(c, P, who, col = '#f6f4f0', pc = [60, 190], s = 1.4) {
  arm(c, P, who, 1, [pc[0], pc[1] + 120], { pose: 'none', inward: true });
  c.save(); c.translate(pc[0], pc[1]); c.rotate(-0.1);
  phone(c, 0, 0, 0.3 / s, 0, 0, (q, w, hh) => { q.fillStyle = col; q.beginPath(); q.roundRect(0, 0, w, hh, 40); q.fill(); });
  c.restore();
  handF(c, pc[0], pc[1] + 120, 1.0, P, -0.1, 'phone', -1);
}
function charManager(ex = {}) {
  return Object.assign(charFather(), KG.skinA, { hairBack: hairMillionaire.back, hairFront: hairMillionaire.front }, { monolid: true, eye: KG_EYE({ x: 38, w: 25, h: 12, ir: 12, tilt: 2 }), stubble: 0.7, bags: 0.6, wrinkles: 0.4 }, ex);
}
// Таяке (дядя из села): калпак, усы
function charUncle(ex = {}) {
  return Object.assign(charFather(), KG.skinC, { hairBack: null, hairFront: null }, { monolid: true, eye: KG_EYE({ x: 38, w: 24, h: 11, ir: 11.5, tilt: 3 }), brow: { y: -46, in: 12, out: 60, arch: 6, th: 12, color: '#2a2220' }, stubble: 0.3, bags: 0.7, wrinkles: 0.7 }, ex);
}
function kalpak(c) {
  c.save();
  c.fillStyle = '#f7f3ea'; c.beginPath(); c.moveTo(-112, -96); c.bezierCurveTo(-110, -230, -40, -330, 10, -335); c.bezierCurveTo(60, -320, 112, -230, 112, -96); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(0,0,0,0.12)'; c.lineWidth = 3; c.stroke();
  c.fillStyle = 'rgba(0,0,0,0.06)'; c.beginPath(); c.moveTo(20, -330); c.bezierCurveTo(70, -300, 110, -220, 112, -96); c.lineTo(60, -96); c.closePath(); c.fill();
  // чёрные отвороты с узором
  c.fillStyle = '#18161a';
  c.beginPath(); c.moveTo(-116, -92); c.lineTo(-112, -160); c.quadraticCurveTo(-60, -170, -8, -150); c.lineTo(-14, -92); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(116, -92); c.lineTo(112, -160); c.quadraticCurveTo(60, -170, 8, -150); c.lineTo(14, -92); c.closePath(); c.fill();
  c.strokeStyle = '#d8b050'; c.lineWidth = 3;
  [-1, 1].forEach((s) => { c.beginPath(); c.moveTo(s * 100, -110); c.bezierCurveTo(s * 80, -140, s * 50, -140, s * 30, -112); c.stroke(); });
  c.restore();
}
function mustache(c) {
  c.fillStyle = '#2a2220';
  [-1, 1].forEach((s) => { c.beginPath(); c.moveTo(0, 62); c.bezierCurveTo(s * 20, 50, s * 46, 54, s * 52, 74); c.bezierCurveTo(s * 34, 66, s * 16, 70, 0, 70); c.fill(); });
}
function drawUncle(ctx, x, y, s, h, rot = 0, opt = {}) {
  const P = charUncle();
  drawChar2(ctx, x, y, s, bodyAzamat, P, h, rot, Object.assign({}, opt, { front: (c) => {
    c.save(); c.translate(0, -150 + (h.bob || 0)); c.rotate(rot); mustache(c); kalpak(c); c.restore();
    if (opt.front) opt.front(c, P);
  } }));
}
// улица у ресторана (вывеска, шары, машина)
function streetBg(x, t, sign = 'АК САРАЙ', party = true) {
  x.fillStyle = lg(x, 0, 0, 0, 900, [[0, '#8ec5ef'], [1, '#d8ecf8']]); x.fillRect(0, 0, W, H);
  ellipse(x, 160, 300, 120, 40, 'rgba(255,255,255,0.8)'); ellipse(x, 880, 200, 150, 46, 'rgba(255,255,255,0.75)');
  x.fillStyle = '#e8dccb'; x.fillRect(80, 380, 920, 980);
  x.fillStyle = '#d6c6b0'; for (let i = 0; i < 4; i++) x.fillRect(140 + i * 220, 620, 140, 220);
  x.fillStyle = '#7ab0d8'; for (let i = 0; i < 4; i++) x.fillRect(152 + i * 220, 632, 116, 196);
  x.fillStyle = '#5a2a1a'; x.fillRect(420, 1000, 240, 360); x.fillStyle = '#f0c870'; x.fillRect(436, 1016, 208, 344);
  x.fillStyle = '#7a1a2a'; x.beginPath(); x.roundRect(440, 440, 540, 130, 20); x.fill();
  x.fillStyle = '#f2c94c'; x.font = '900 76px Montserrat'; x.textAlign = 'center'; x.fillText(sign, 710, 532);
  if (party) { const r = rng(5); for (let i = 0; i < 14; i++) { const bx = 120 + r() * 840, by = 900 + r() * 200 + Math.sin(t * 2 + i) * 8; x.strokeStyle = 'rgba(0,0,0,0.3)'; x.lineWidth = 2; x.beginPath(); x.moveTo(bx, by + 40); x.lineTo(bx + 4, by + 140); x.stroke(); ellipse(x, bx, by, 32, 40, ['#ff6a8a', '#f2c94c', '#ffffff', '#7ab8ff'][i % 4]); } }
  x.fillStyle = '#9a9a9e'; x.fillRect(0, 1360, W, H - 1360); x.fillStyle = '#e8e8e8'; for (let i = 0; i < 6; i++) x.fillRect(i * 200 + 30, 1600, 120, 16);
}
// машина таяке (сбоку)
function carSide(ctx, x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#e4e6ea'; ctx.beginPath(); ctx.roundRect(-300, -120, 600, 150, 40); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-180, -120); ctx.lineTo(-110, -230); ctx.lineTo(130, -230); ctx.lineTo(210, -120); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8fb8d8'; ctx.beginPath(); ctx.moveTo(-150, -125); ctx.lineTo(-100, -210); ctx.lineTo(0, -210); ctx.lineTo(0, -125); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(14, -125); ctx.lineTo(14, -210); ctx.lineTo(120, -210); ctx.lineTo(180, -125); ctx.closePath(); ctx.fill();
  [-180, 180].forEach((wx) => { ellipse(ctx, wx, 30, 62, 62, '#222'); ellipse(ctx, wx, 30, 30, 30, '#aaa'); });
  ctx.restore();
}
// экран приглашения: блок тойканы (реальный шаблон) + наложения
// o: { strike 0..1, swap 0..1, tap 0..1 }
const NEW_VENUE = { name: '«АЛА-ТОО»', addr: 'Бишкек ш., Манас проспекти, 25', hall: 'Чоң «Ордо» залы' };
function venueScreen(c, w, hh, o = {}, cy = 330, z = 1) {
  const m = shotAt(c, w, hh, 'tpl_venue', 400, cy, z); if (!m) return null;
  const box = (x0, y0, x1, y1) => { const [a, b] = m.p(x0, y0), [d, e] = m.p(x1, y1); return [a, b, d - a, e - b]; };
  const N = box(220, 58, 665, 140), A = box(160, 220, 640, 275), Hh = box(270, 285, 530, 325);
  if (o.strike > 0 && !(o.swap >= 1)) {
    c.save(); c.strokeStyle = 'rgba(220,40,60,0.9)'; c.lineWidth = 8; c.lineCap = 'round';
    [N, A].forEach(([x, y, ww, hh2], i) => { const k = clamp(o.strike * 2 - i * 0.6); c.beginPath(); c.moveTo(x, y + hh2 * 0.55); c.lineTo(x + ww * k, y + hh2 * 0.5); c.stroke(); });
    c.restore();
  }
  if (o.swap > 0) {
    c.save(); c.globalAlpha = clamp(o.swap);
    [N, A, Hh].forEach(([x, y, ww, hh2]) => { c.fillStyle = 'rgb(248,242,237)'; c.beginPath(); c.roundRect(x - 10, y - 4, ww + 20, hh2 + 8, 12); c.fill(); });
    c.fillStyle = '#b8955a'; c.textAlign = 'center'; c.font = `500 ${N[3] * 0.82}px Georgia, serif`; c.fillText(NEW_VENUE.name, N[0] + N[2] / 2, N[1] + N[3] * 0.82);
    c.fillStyle = '#4a3a34'; c.font = `${A[3] * 0.62}px Georgia, serif`; c.fillText(NEW_VENUE.addr, A[0] + A[2] / 2, A[1] + A[3] * 0.72);
    c.font = `italic ${Hh[3] * 0.7}px Georgia, serif`; c.fillStyle = '#6a5a54'; c.fillText(NEW_VENUE.hall, Hh[0] + Hh[2] / 2, Hh[1] + Hh[3] * 0.78);
    if (o.swap < 1) { c.globalAlpha = 1 - o.swap; c.fillStyle = 'rgba(255,255,255,0.8)'; c.fillRect(N[0], N[1], N[2], A[1] + A[3] - N[1]); }
    c.restore();
  }
  const [bx, by] = m.p(400, 441);
  if (o.tap > 0) tapFx(c, bx, by, o.tap);
  return { m, btn: [bx, by] };
}
// нарисованная карта с маршрутом
function mapScreen(c, w, hh, k) {
  c.fillStyle = '#f1ede4'; c.fillRect(0, 0, w, hh);
  c.fillStyle = '#cfe6c4'; c.beginPath(); c.roundRect(w * 0.55, hh * 0.08, w * 0.35, hh * 0.2, 30); c.fill(); c.beginPath(); c.roundRect(w * 0.06, hh * 0.62, w * 0.3, hh * 0.16, 30); c.fill();
  c.strokeStyle = '#9fd0f0'; c.lineWidth = 34; c.beginPath(); c.moveTo(-20, hh * 0.35); c.bezierCurveTo(w * 0.3, hh * 0.3, w * 0.5, hh * 0.5, w + 20, hh * 0.45); c.stroke();
  c.strokeStyle = '#ffffff'; c.lineWidth = 26;
  [[0, 0.18, 1, 0.22], [0, 0.55, 1, 0.6], [0, 0.85, 1, 0.82], [0.25, 0, 0.2, 1], [0.7, 0, 0.75, 1]].forEach(([a, b, d, e]) => { c.beginPath(); c.moveTo(a * w, b * hh); c.lineTo(d * w, e * hh); c.stroke(); });
  const pts = [[0.2, 0.92], [0.2, 0.57], [0.72, 0.6], [0.73, 0.2]].map(([a, b]) => [a * w, b * hh]);
  const segL = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), tot = segL.reduce((a, b) => a + b, 0);
  let left = tot * clamp(k); c.strokeStyle = '#2f7bf0'; c.lineWidth = 16; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(...pts[0]);
  for (let i = 0; i < segL.length && left > 0; i++) { const f = Math.min(1, left / segL[i]); c.lineTo(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f); left -= segL[i]; }
  c.stroke();
  ellipse(c, pts[0][0], pts[0][1], 22, 22, '#2f7bf0'); ellipse(c, pts[0][0], pts[0][1], 10, 10, '#fff');
  const [px, py] = pts[3], pk = easeOut(range(k, 0.0, 0.3));
  c.save(); c.translate(px, py - (1 - pk) * 60); c.globalAlpha = pk;
  c.fillStyle = '#e0334a'; c.beginPath(); c.arc(0, -60, 34, Math.PI, 0); c.lineTo(0, 0); c.closePath(); c.fill(); ellipse(c, 0, -60, 13, 13, '#fff');
  c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-120, -170, 240, 64, 20); c.fill(); c.fillStyle = '#1c1c22'; c.font = '800 34px Montserrat'; c.textAlign = 'center'; c.fillText('«Ала-Тоо»', 0, -126);
  c.restore();
  c.fillStyle = 'rgba(255,255,255,0.95)'; c.beginPath(); c.roundRect(30, hh - 150, w - 60, 110, 28); c.fill();
  c.fillStyle = '#1c1c22'; c.font = '800 38px Montserrat'; c.textAlign = 'left'; c.fillText('Маршрут · 10 мүн', 70, hh - 80);
}
// SMS-уведомление
function smsBubble(ctx, x, y, w, from, text, k) {
  if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(k * 1.5); ctx.translate(x, y + (1 - easeOut(clamp(k))) * -60);
  ctx.font = '700 38px Montserrat'; const ls = wrapLines(ctx, text, w - 70); const h = 100 + ls.length * 50;
  ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
  ctx.fillStyle = 'rgba(250,250,252,0.97)'; ctx.beginPath(); ctx.roundRect(-w / 2, 0, w, h, 34); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#2f7bf0'; ctx.font = '900 36px Montserrat'; ctx.textAlign = 'left'; ctx.fillText('✉ ' + from, -w / 2 + 36, 58);
  ctx.fillStyle = '#222'; ctx.font = '700 38px Montserrat'; ls.forEach((l, i) => ctx.fillText(l, -w / 2 + 36, 112 + i * 50));
  ctx.restore();
}
function wrapLines(c, text, maxW) {
  const words = text.split(' '), out = []; let cur = '';
  words.forEach((w) => { const s = cur ? cur + ' ' + w : w; if (c.measureText(s).width > maxW && cur) { out.push(cur); cur = w; } else cur = s; });
  if (cur) out.push(cur); return out;
}
// подпись «Мурунку бөлүмдө...» + выцветание
function recapChrome(ctx, lt, end) {
  ctx.fillStyle = 'rgba(40,30,60,0.18)'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = clamp(lt * 4) * (1 - range(lt, end - 0.6, end - 0.2));
  ctx.textAlign = 'left'; ctx.font = 'italic 800 46px Montserrat'; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(0,0,0,0.75)'; ctx.lineWidth = 10;
  ctx.strokeText('Мурунку бөлүмдө...', 50, 110); ctx.fillStyle = '#ffffff'; ctx.fillText('Мурунку бөлүмдө...', 50, 110);
  ctx.restore();
  if (lt > end - 0.4) { ctx.fillStyle = `rgba(0,0,0,${range(lt, end - 0.4, end)})`; ctx.fillRect(0, 0, W, H); }
}
// раздельный экран для звонка
function splitScreen(ctx, lt, top, bottom) {
  const half = (y0, fn) => { ctx.save(); ctx.beginPath(); ctx.rect(0, y0, W, H / 2); ctx.clip(); fn(); ctx.restore(); };
  const k = easeOut(range(lt, 0, 0.35));
  half(0, () => { ctx.translate(0, (1 - k) * -300); top(); });
  half(H / 2, () => { ctx.translate(0, (1 - k) * 300); bottom(); });
  ctx.fillStyle = '#f2c94c'; ctx.fillRect(0, H / 2 - 4, W, 8);
}
// телефон крупно в руке (как в 2–3 бөлүм)
function phoneCloseup(ctx, t, lt, screenFn, P = charDos(), sleeve = SHIRTC) {
  ctx.save(); const [hx, hy] = shake(t, 2, 1.3, 5); ctx.translate(hx, hy); cam(ctx, W / 2, H * 0.5, 1.0 + lt * 0.006);
  bgLayer('pc_bg', 18, roomBg, t);
  limb(ctx, [1250, 2300], [960, 1960], [790, 1700], sleeve, { w0: 200, w1: 170, w2: 130, cuff: '#fff' });
  let r = null; phone(ctx, 540, 1000, 1.3, 0, 0.03, (c, w, hh) => { r = screenFn(c, w, hh); });
  handF(ctx, 790, 1690, 2.6, P, -0.2, 'phone', -1);
  ctx.restore(); return r;
}
function showTags(ctx, lt, tags, y = 200) {
  tags.forEach(([st, txt, col], i) => { const en = tags[i + 1]?.[0] ?? 99; if (lt >= st && lt < en) pill(ctx, txt, W / 2, y, range(lt, st, st + 0.3), col); });
}
// общий кадр: S — сцены, opts: {END, TITLE_AT, subsY(t), tint(t)}
function makeRender(S, o) {
  return function renderFrame(t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    let i = S.length - 1; while (i > 0 && t < S[i][0]) i--;
    ctx.save(); S[i][1](ctx, t, t - S[i][0]); ctx.restore();
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    const cool = o.cool ? o.cool(t) : false;
    post(ctx, t, { vignette: cool ? 0.6 : 0.42, tint: cool ? 'rgba(90,110,190,0.12)' : 'rgba(255,170,110,0.12)', grain: 0.07 });
    S.forEach(([c]) => { const d = Math.abs(t - c); if (c > 0 && d < 0.07) { ctx.fillStyle = `rgba(0,0,0,${(1 - d / 0.07) * 0.35})`; ctx.fillRect(0, 0, W, H); } });
    openTitle(ctx, t - o.TITLE_AT);
    subs(ctx, t, o.subsY || (() => 1560));
    const fe = range(t, o.END - 0.4, o.END); if (fe > 0) { ctx.fillStyle = `rgba(0,0,0,${fe})`; ctx.fillRect(0, 0, W, H); }
  };
}
// звонящий телефон в руке + дуги
function ringingArcs(ctx, x, y, lt) {
  ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.globalAlpha = 0.5 + 0.5 * Math.sin(lt * 30);
  [50, 85].forEach((r) => { ctx.beginPath(); ctx.arc(x, y, r, -0.8, 0.8); ctx.stroke(); }); ctx.restore();
}
