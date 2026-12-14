// ===== Общие сцены/персонажи для 7–10 бөлүм (подключается после series2.js) =====
// рукава и плечи новых персонажей
Object.assign(SLV, { chongapa: ['#2c3a6c', '#d8b850'], aiperi: ['#2f8f8a', null], nurbek: ['#4a525c', null], azamatT: ['#4a525c', null], bride: ['#f6f2ee', null] });
Object.assign(SHOULDER, { chongapa: 160, aiperi: 124, nurbek: 150, azamatT: 150, bride: 126 });

// ---------- чоң апа: белый платок, седые брови, морщины ----------
const scarfWhite = {
  back(ctx, o) {
    const pts = [[-o.fw - 30, 40], [-o.fw - 40, -90], [-70, -190], [20, -205], [100, -180], [o.fw + 40, -90], [o.fw + 30, 40], [o.fw + 60, 170], [-o.fw - 60, 170]];
    ctx.save(); ctx.beginPath(); blobPath(ctx, pts); ctx.fillStyle = '#e8e2d6'; ctx.fill(); ctx.clip();
    ctx.fillStyle = rg(ctx, -30, -120, 20, 260, [[0, 'rgba(255,255,255,0.3)'], [1, 'rgba(60,50,40,0.35)']]); ctx.fillRect(-300, -300, 600, 600);
    ctx.restore();
  },
  front(ctx, o) {
    const pts = [[-o.fw - 26, 30], [-o.fw - 34, -80], [-60, -178], [20, -192], [96, -168], [o.fw + 34, -80], [o.fw + 26, 30], [o.fw + 4, 20], [o.fw - 2, -60], [50, -112], [0, -118], [-50, -112], [-o.fw + 2, -60], [-o.fw - 4, 20]];
    ctx.save(); ctx.beginPath(); blobPath(ctx, pts); ctx.fillStyle = '#f8f5ee'; ctx.fill(); ctx.clip();
    ctx.fillStyle = rg(ctx, -30, -140, 20, 220, [[0, 'rgba(255,255,255,0.4)'], [1, 'rgba(70,60,50,0.3)']]); ctx.fillRect(-300, -300, 600, 600);
    ctx.strokeStyle = 'rgba(200,170,90,0.55)'; ctx.lineWidth = 3;
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-80 + i * 40, -150 + Math.abs(i - 2) * 10, 10, 0, 7); ctx.stroke(); }
    ctx.restore();
    ctx.strokeStyle = '#c8a040'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-o.fw + 2, -60); ctx.quadraticCurveTo(0, -128, o.fw - 2, -60); ctx.stroke();
    strands(ctx, [[-40, -108, -20, -100, 10, -112], [20, -110, 40, -104, 60, -100]], '#c8c0b6', 6);
  },
};
function charChongApa(ex = {}) {
  return Object.assign(charApa(), {
    hairBack: scarfWhite.back, hairFront: scarfWhite.front, wrinkles: 0.95, bags: 0.75, blush: 0.25,
    eye: KG_EYE({ x: 40, w: 23, h: 9, ir: 10.5, tilt: 3 }), brow: { y: -40, in: 14, out: 58, arch: 8, th: 8, color: '#a8a098' },
  }, ex);
}
// платье + камзол в цветах (как у апы)
function bodyVestFn(dress, vest, gold = '#e2b84a') {
  return function (ctx, P) {
    const sw = 190, h = 520;
    neck(ctx, P, 92);
    const pts = torsoShape(sw, h);
    fillTorso(ctx, pts, dress[0], dress[1], dress[2]);
    [-1, 1].forEach((s) => {
      ctx.save(); ctx.scale(s, 1);
      ctx.beginPath(); ctx.moveTo(40, 6); ctx.lineTo(sw * 0.6, 0); ctx.quadraticCurveTo(sw * 0.95, 30, sw * 0.98, 120); ctx.lineTo(sw, h); ctx.lineTo(50, h); ctx.lineTo(30, 120); ctx.closePath();
      ctx.fillStyle = lg(ctx, 0, 0, sw, 0, [[0, vest[0]], [1, vest[1]]]); ctx.fill();
      ctx.strokeStyle = gold; ctx.lineWidth = 7; ctx.stroke();
      ctx.lineWidth = 3; for (let y = 60; y < h; y += 46) { ctx.beginPath(); ctx.arc(44, y, 9, -Math.PI / 2, Math.PI / 2); ctx.stroke(); }
      ctx.restore();
    });
    ctx.fillStyle = P.skin; ctx.beginPath(); ctx.moveTo(-34, -4); ctx.lineTo(0, 40); ctx.lineTo(34, -4); ctx.fill();
    ctx.strokeStyle = gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-36, -4); ctx.lineTo(0, 42); ctx.lineTo(36, -4); ctx.stroke();
  };
}
const bodyChongApa = bodyVestFn(['#1c2650', '#34447a', '#141c3a'], ['#6a1a2a', '#3e0c18'], '#d8b850');

// ---------- Айпери: каре, бирюзовое платье ----------
const hairBob = {
  back(ctx, o) {
    hairShade(ctx, [[-o.fw - 22, -60], [-o.fw - 30, -130], [-50, -182], [40, -180], [o.fw + 30, -130], [o.fw + 22, -60], [o.fw + 34, 70], [o.fw + 14, 118], [-o.fw - 14, 118], [-o.fw - 34, 70]], '#3a2018', 'rgba(170,120,100,0.5)', '#160a06');
  },
  front(ctx, o) {
    hairShade(ctx, [[-o.fw - 14, -30], [-o.fw - 22, -120], [-60, -178], [30, -184], [o.fw + 22, -130], [o.fw + 16, -40], [o.fw - 2, -86], [50, -122], [0, -112], [-50, -86], [-o.fw + 2, -50]], '#43261c', 'rgba(200,150,130,0.5)', '#160a06');
    strands(ctx, [[-40, -150, 0, -130, 40, -118], [20, -160, 60, -140, 80, -110]], 'rgba(220,180,160,0.35)', 3);
  },
};
function charAiperi(ex = {}) {
  return Object.assign(charAidana(), KG.skinA, {
    hairBack: hairBob.back, hairFront: hairBob.front, lipColor: '#c04a58', blush: 0.28,
    eye: KG_EYE({ x: 38, w: 26, h: 14, ir: 13, lashes: true, tilt: 2 }), brow: { y: -44, in: 14, out: 58, arch: 8, th: 7, color: '#2a1612' },
  }, ex);
}
function bodyAiperi(ctx, P) {
  const sw = 140, h = 480;
  neck(ctx, P, 72);
  const pts = torsoShape(sw, h);
  fillTorso(ctx, pts, '#1f6f6c', '#3aa8a2', '#1a5c5a');
  ctx.fillStyle = P.skin; ctx.beginPath(); ctx.moveTo(-40, -6); ctx.lineTo(0, 56); ctx.lineTo(40, -6); ctx.fill();
  ctx.strokeStyle = '#f0cc66'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-30, -6); ctx.quadraticCurveTo(0, 34, 30, -6); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fillRect(-sw, 200, sw * 2, 10);
}
// Нурбек — жених Айпери (очки, свитер)
function charNurbek(ex = {}) {
  return Object.assign(charAzamat(), KG.skinD, { hairBack: hairDos.back, hairFront: hairDos.front, glasses: 'round', stubble: 0.3 }, ex);
}
// Невеста
function charBride(ex = {}) { return charAidana(Object.assign({ hairBack: hairBride.back, hairFront: hairBride.front }, ex)); }

// ---------- микрофон / бокал ----------
function micInHand(c, P, who, side, wr, rot = 0) {
  arm(c, P, who, side, wr, { pose: 'none' });
  c.save(); c.translate(wr[0], wr[1] - 30); c.rotate(rot);
  c.fillStyle = '#1a1a1e'; c.beginPath(); c.roundRect(-14, -10, 28, 130, 12); c.fill();
  ellipse(c, 0, -36, 30, 34, '#3a3a42'); c.strokeStyle = '#6a6a74'; c.lineWidth = 3;
  for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(-26, -36 + i * 10); c.lineTo(26, -36 + i * 10); c.stroke(); }
  c.restore();
  handF(c, wr[0], wr[1] + 20, 0.95, P, rot, 'hold', -side);
}
function glassInHand(c, P, who, side, wr) {
  arm(c, P, who, side, wr, { pose: 'none' });
  c.save(); c.translate(wr[0], wr[1] - 70);
  c.fillStyle = 'rgba(240,248,255,0.55)'; c.beginPath(); c.moveTo(-26, -60); c.lineTo(26, -60); c.lineTo(18, 30); c.lineTo(-18, 30); c.closePath(); c.fill();
  c.fillStyle = 'rgba(220,170,60,0.75)'; c.beginPath(); c.moveTo(-22, -30); c.lineTo(22, -30); c.lineTo(18, 28); c.lineTo(-18, 28); c.closePath(); c.fill();
  c.fillStyle = 'rgba(240,248,255,0.6)'; c.fillRect(-4, 30, 8, 50); ellipse(c, 0, 82, 26, 7, 'rgba(240,248,255,0.6)');
  c.restore();
  handF(c, wr[0], wr[1], 0.95, P, 0, 'hold', -side);
}

// ---------- фоны ----------
function nightRoom(x, t) {
  kgRoom(x, t, { window: [620, 260, 360, 520], shelf: [60, 860] });
  x.fillStyle = lg(x, 0, 260, 0, 780, [[0, '#0c1436'], [1, '#2a3266']]); x.fillRect(620, 260, 360, 520);
  const r = rng(5); for (let i = 0; i < 26; i++) ellipse(x, 630 + r() * 340, 270 + r() * 300, 2, 2, 'rgba(255,255,240,0.8)');
  ellipse(x, 880, 360, 36, 36, '#f6f0d8'); glow(x, 880, 360, 120, 'rgba(255,245,210,0.4)');
  x.strokeStyle = '#d8c8b0'; x.lineWidth = 16; x.strokeRect(620, 260, 360, 520); x.beginPath(); x.moveTo(800, 260); x.lineTo(800, 780); x.stroke();
  x.fillStyle = 'rgba(14,18,48,0.5)'; x.fillRect(-200, -200, W + 400, H + 400);
  glow(x, 200, 760, 420, 'rgba(255,190,110,0.35)');
}
function toyHall(x, t) {
  x.fillStyle = lg(x, 0, 0, 0, H, [[0, '#2a0e22'], [0.5, '#5a1e36'], [1, '#22091a']]); x.fillRect(-200, -200, W + 400, H + 400);
  for (let i = 0; i < 12; i++) { const px = i * 96; x.fillStyle = lg(x, px, 0, px + 96, 0, [[0, 'rgba(255,220,180,0.05)'], [0.5, 'rgba(255,220,180,0.18)'], [1, 'rgba(255,220,180,0.05)']]); x.fillRect(px, 0, 96, 1300); }
  // арка с цветами
  x.save(); x.translate(W / 2, 980);
  x.strokeStyle = '#f0e2c8'; x.lineWidth = 22; x.beginPath(); x.arc(0, 0, 420, Math.PI, 0); x.stroke();
  const r = rng(12); for (let i = 0; i < 46; i++) { const a = Math.PI + (i / 45) * Math.PI, rr = 420 + (r() - 0.5) * 40; ellipse(x, Math.cos(a) * rr, Math.sin(a) * rr, 26 + r() * 14, 22 + r() * 12, ['#fbe4ea', '#f4b8c6', '#ffffff', '#e8909c'][i % 4]); }
  x.restore();
  // надпись
  x.save(); x.textAlign = 'center'; x.font = '900 70px Montserrat'; x.fillStyle = lg(x, 0, 430, 0, 500, [[0, '#fff2b0'], [1, '#d8a03a']]);
  x.fillText('АЗАМАТ ♥ АЙДАНА', W / 2, 500); x.restore();
  // люстры
  [[200, 160], [880, 160]].forEach(([cx, cy]) => { glow(x, cx, cy, 200, 'rgba(255,220,150,0.5)'); ellipse(x, cx, cy, 50, 20, '#f6e2a8'); });
  stringLights(x, t, 260, 60, 16);
  // столы
  [[120, 1480], [960, 1480], [540, 1600]].forEach(([cx, cy]) => { ellipse(x, cx, cy, 220, 60, '#f8f2ea'); x.fillStyle = '#e8dccc'; x.fillRect(cx - 220, cy, 440, 160); ellipse(x, cx, cy - 30, 18, 40, '#e8909c'); });
}
// конфетти
function confetti(ctx, t, n = 60, seed = 4) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = r() * W + Math.sin(t * 1.5 + i) * 30, sp = 120 + r() * 160, y = ((r() * H + t * sp) % (H + 100)) - 50, rot = t * (r() * 6 - 3);
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = ['#f2c94c', '#ff7aa8', '#7ad0ff', '#9ff0c8', '#ffffff'][i % 5]; ctx.fillRect(-8, -4, 16, 8); ctx.restore();
  }
}
function hearts(ctx, t, n = 10, seed = 7) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const ph = (t * 0.25 + r()) % 1, x = 100 + r() * (W - 200) + Math.sin(t * 2 + i) * 30, y = 1500 - ph * 1300, s = 18 + r() * 16;
    ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85; ctx.translate(x, y); ctx.fillStyle = '#ff6a8a';
    ctx.beginPath(); ctx.moveTo(0, s * 0.6); ctx.bezierCurveTo(-s * 1.4, -s * 0.4, -s * 0.5, -s * 1.3, 0, -s * 0.5); ctx.bezierCurveTo(s * 0.5, -s * 1.3, s * 1.4, -s * 0.4, 0, s * 0.6); ctx.fill(); ctx.restore();
  }
}

// ---------- экраны телефона (реальные скриншоты + аккуратные правки) ----------
// таймер «Тойго чейин» из шаблона: подставляем живые цифры
function countdownScreen(c, w, hh, lt, z = 1.55, vals = [4, 3, 27]) {
  const m = shotAt(c, w, hh, 'tpl_venue', 400, 990, z); if (!m) return null;
  const sec = 59 - (Math.floor(lt + 35) % 60), v = [...vals, sec];
  [128, 308, 488, 670].forEach((cx, i) => {
    const [px, py] = m.p(cx, 996), r = 47 * m.s;
    c.fillStyle = rg(c, px, py - r * 0.3, 0, r, [[0, '#fdfaf5'], [1, '#f3ebe2']]); c.beginPath(); c.arc(px, py, r, 0, 7); c.fill();
    c.fillStyle = '#7a4e5c'; c.textAlign = 'center'; c.font = `${46 * m.s}px Georgia, serif`; c.fillText(String(v[i]).padStart(2, '0'), px, py + 16 * m.s);
  });
  return m;
}
// конверт «Урматтуу ...!» — имя гостя печатается
function envNameScreen(c, w, hh, name, k = 1, cy = 420, z = 1.15) {
  const m = shotAt(c, w, hh, 'tpl_env_aiperi', 400, cy, z); if (!m) return null;
  const [x0, y0] = m.p(110, 200), [x1, y1] = m.p(695, 305);
  const fy = 14 * m.s, band = lg(c, 0, y0 - fy, 0, y1 + fy, [[0, 'rgba(247,240,235,0)'], [fy / (y1 - y0 + 2 * fy), 'rgba(247,240,235,1)'], [1 - fy / (y1 - y0 + 2 * fy), 'rgba(246,239,234,1)'], [1, 'rgba(246,239,234,0)']]);
  c.fillStyle = band; c.fillRect(0, y0 - fy, w, y1 - y0 + 2 * fy);
  const full = `Урматтуу ${name}!`, n = Math.round(clamp(k) * full.length), txt = full.slice(0, n);
  c.fillStyle = '#8a5468'; c.textAlign = 'center'; c.font = `italic 600 ${64 * m.s}px Georgia, serif`;
  let fs = 74 * m.s; c.font = `italic 600 ${fs}px Georgia, serif`; while (c.measureText(full).width > Math.min(x1 - x0, w * 0.92)) { fs *= 0.95; c.font = `italic 600 ${fs}px Georgia, serif`; }
  const tw0 = c.measureText(full).width; c.textAlign = 'left'; c.fillText(txt, w / 2 - tw0 / 2, m.p(0, 272)[1]); c.textAlign = 'center';
  if (k < 1 && Math.floor(k * 30) % 2 === 0) { const tw = c.measureText(full).width, cw = c.measureText(txt).width; c.fillRect(w / 2 - tw / 2 + cw + 4, m.p(0, 222)[1], 4 * m.s, 56 * m.s); }
  return m;
}
// витрина шаблонов (реальные скриншоты как превью)
function templatesScreen(c, w, hh, k, pick = -1) {
  c.fillStyle = '#faf6f2'; c.fillRect(0, 0, w, hh);
  c.fillStyle = '#3a2a30'; c.font = '900 44px Montserrat'; c.textAlign = 'left'; c.fillText('Шаблондор', 36, 110);
  const names = ['tpl_env_aiperi', 'tpl_venue', 'tpl_rsvp'], cw = (w - 36 * 3) / 2, ch = cw * 1.6;
  names.forEach((nm, i) => {
    const kk = easeOut(range(k, i * 0.15, i * 0.15 + 0.4)); if (kk <= 0) return;
    const x = 36 + (i % 2) * (cw + 36), y = 150 + Math.floor(i / 2) * (ch + 36);
    c.save(); c.globalAlpha = kk; c.translate(x + cw / 2, y + ch / 2); const sc = (0.85 + 0.15 * kk) * (pick === i ? 1.04 : 1); c.scale(sc, sc); c.translate(-cw / 2, -ch / 2);
    c.shadowColor = 'rgba(0,0,0,0.25)'; c.shadowBlur = 20; c.fillStyle = '#fff'; c.beginPath(); c.roundRect(0, 0, cw, ch, 22); c.fill(); c.shadowColor = 'transparent';
    c.save(); c.beginPath(); c.roundRect(6, 6, cw - 12, ch - 12, 18); c.clip(); const im = SCR[nm]; if (im) c.drawImage(im, 0, 0, 800, 1280, 6, 6, cw - 12, ch - 12); c.restore();
    if (pick === i) { c.strokeStyle = '#e0245e'; c.lineWidth = 8; c.beginPath(); c.roundRect(0, 0, cw, ch, 22); c.stroke(); }
    c.restore();
  });
}
// чат WhatsApp: сообщение пишется
function waChatScreen(c, w, hh, k) {
  c.fillStyle = '#ece5dd'; c.fillRect(0, 0, w, hh);
  c.fillStyle = '#075e54'; c.fillRect(0, 0, w, 150);
  waIcon(c, 70, 95, 34); c.fillStyle = '#fff'; c.font = '900 38px Montserrat'; c.textAlign = 'left'; c.fillText('Sakinah', 120, 108);
  const msg = 'Саламатсызбы! Ушул шаблон менен чакыруу буйрутма кылгым келет 💍', n = Math.round(clamp(k) * msg.length);
  if (n > 0) {
    c.font = '700 34px Montserrat'; const ls = wrapLines(c, msg.slice(0, n), w - 200), bh = 50 + ls.length * 46;
    c.fillStyle = '#dcf8c6'; c.beginPath(); c.roundRect(110, 230, w - 140, bh, 24); c.fill();
    c.fillStyle = '#1a1a1a'; ls.forEach((l, i) => c.fillText(l, 136, 286 + i * 46));
    if (k >= 1) { c.fillStyle = '#34b7f1'; c.font = '800 26px Montserrat'; c.textAlign = 'right'; c.fillText('✓✓', w - 50, 230 + bh - 14); }
  }
  c.fillStyle = '#fff'; c.beginPath(); c.roundRect(24, hh - 110, w - 48, 80, 40); c.fill();
}
// кнопки внизу шаблона: «Шаблондор» и «Буйрутма берүү»
function envBottomScreen(c, w, hh, tapA = 0, tapB = 0) {
  const m = shotAt(c, w, hh, 'tpl_env_aiperi', 400, 1300, 1.05); if (!m) return null;
  const [ax, ay] = m.p(135, 1455), [bx, by] = m.p(395, 1455);
  if (tapA > 0) tapFx(c, ax, ay, tapA); if (tapB > 0) tapFx(c, bx, by, tapB, '60,200,110');
  return { a: [ax, ay], b: [bx, by] };
}
// фото-вставка «нет связи» (горы, юрта)
function noSignalCard(ctx, x, y, k) {
  if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(x, y); const s = 0.8 + 0.2 * easeOut(clamp(k)); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 30; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-300, -200, 600, 400, 30); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.save(); ctx.beginPath(); ctx.roundRect(-284, -184, 568, 368, 22); ctx.clip();
  ctx.fillStyle = lg(ctx, 0, -184, 0, 184, [[0, '#8ec5ef'], [1, '#d8ecf8']]); ctx.fillRect(-300, -200, 600, 400);
  blob(ctx, [[-300, 60], [-180, -90], [-60, 20], [60, -120], [200, 0], [300, -60], [300, 200], [-300, 200]], '#6a8a9a');
  blob(ctx, [[-90, -50], [-60, 20], [-120, 20]], '#fff'); blob(ctx, [[60, -120], [100, -60], [20, -60]], '#fff');
  ctx.fillStyle = '#5a9a4a'; ctx.fillRect(-300, 90, 600, 120);
  ctx.fillStyle = '#f4efe6'; ctx.beginPath(); ctx.moveTo(-40, 110); ctx.lineTo(-40, 60); ctx.quadraticCurveTo(10, 10, 60, 60); ctx.lineTo(60, 110); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8a4a2a'; ctx.fillRect(0, 80, 22, 30);
  ctx.restore();
  ctx.fillStyle = 'rgba(20,20,26,0.88)'; ctx.beginPath(); ctx.roundRect(-150, 120, 300, 64, 32); ctx.fill();
  ctx.fillStyle = '#ff6a6a'; ctx.font = '900 32px Montserrat'; ctx.textAlign = 'center'; ctx.fillText('✕ Байланыш жок', 0, 164);
  ctx.restore();
}
// стук в дверь — «ТУК-ТУК»
function knockText(ctx, x, y, k, txt = 'ТУК-ТУК!') {
  if (k <= 0 || k >= 1) return;
  ctx.save(); ctx.globalAlpha = Math.sin(k * Math.PI); ctx.translate(x, y); const s = 0.8 + 0.4 * easeOut(k); ctx.scale(s, s); ctx.rotate(-0.12);
  ctx.font = '900 96px Montserrat'; ctx.textAlign = 'center'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#2a0e14'; ctx.lineWidth = 16; ctx.strokeText(txt, 0, 0); ctx.fillStyle = '#f2c94c'; ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function suitOnHanger(c, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = '#8a6a3a'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -40); c.quadraticCurveTo(0, -70, 20, -70); c.stroke();
  c.beginPath(); c.moveTo(-120, 0); c.lineTo(0, -40); c.lineTo(120, 0); c.stroke();
  c.fillStyle = SUITC; c.beginPath(); c.moveTo(-120, 0); c.lineTo(120, 0); c.lineTo(110, 300); c.lineTo(-110, 300); c.closePath(); c.fill();
  c.fillStyle = '#f4f2f6'; c.beginPath(); c.moveTo(-40, 0); c.lineTo(40, 0); c.lineTo(0, 140); c.closePath(); c.fill();
  c.fillStyle = '#c0304a'; c.beginPath(); c.moveTo(-10, 10); c.lineTo(10, 10); c.lineTo(14, 120); c.lineTo(0, 140); c.lineTo(-14, 120); c.closePath(); c.fill();
  c.restore();
}
