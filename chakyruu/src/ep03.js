// ===== «ЧАКЫРУУ» — 3-бөлүм: «Шакек» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');

const S = [ // [начало, функция]
  [0.0, sRecap], [6.0, sHurt], [10.3, sPlead], [13.9, sRingOff], [17.1, sDosStop], [21.7, sWish],
  [29.3, sLaugh], [34.3, sInnocent], [37.2, sRingBack], [42.0, sCallBad], [48.0, sKantip], [50.0, sStudio],
];
const END = 59.9;
const TITLE_AT = 6.1; // название «ЧАКЫРУУ / 3-бөлүм» — после напоминания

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
// администратор тойканы
function charManager(ex = {}) {
  return Object.assign(charFather(), KG.skinA, { hairBack: hairMillionaire.back, hairFront: hairMillionaire.front }, { monolid: true, eye: KG_EYE({ x: 38, w: 25, h: 12, ir: 12, tilt: 2 }), stubble: 0.7, bags: 0.6, wrinkles: 0.4 }, ex);
}
// слёзы (капли по щекам)
function tearDrops(c, lt, k) {
  if (k <= 0) return;
  [-1, 1].forEach((s, i) => {
    const ph = (lt * 0.7 + i * 0.5) % 1;
    c.fillStyle = `rgba(190,230,255,${0.85 * k * (1 - ph)})`;
    c.beginPath(); c.ellipse(s * 42, 10 + ph * 90, 7, 11, 0, 0, 7); c.fill();
  });
}

// ---------- кольцо ----------
function ringShape(c, x, y, s, rot = 0, sparkle = 0.5) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  c.strokeStyle = '#b8862a'; c.lineWidth = 9; c.beginPath(); c.ellipse(0, 2, 24, 9, 0, 0, 7); c.stroke();
  c.strokeStyle = '#f2c94c'; c.lineWidth = 6; c.beginPath(); c.ellipse(0, 0, 24, 9, 0, 0, 7); c.stroke();
  c.fillStyle = '#e8f6ff'; c.beginPath(); c.moveTo(0, -26); c.lineTo(11, -14); c.lineTo(0, -6); c.lineTo(-11, -14); c.closePath(); c.fill();
  c.fillStyle = 'rgba(160,200,255,0.8)'; c.beginPath(); c.moveTo(0, -26); c.lineTo(11, -14); c.lineTo(0, -14); c.closePath(); c.fill();
  if (sparkle > 0) glow(c, 0, -16, 70, 'rgba(230,245,255,0.9)', sparkle);
  c.restore();
}
// ладонь (пальцы вверх) с кольцом на безымянном: k=0 — на месте, k=1 — снято за кончик
function handWithRing(c, x, y, s, P, rot, flip, k, sparkle) {
  handF(c, x, y, s, P, rot, 'open', flip, 0.25);
  if (k >= 1) return;
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * flip, s);
  const yy = lerp(-88, -150, k), xx = lerp(10, 13, k);
  ringShape(c, xx, yy, 0.62, 0.05, sparkle);
  c.restore();
}
function ringWorld(x, y, s, rot, flip, k) { // где кольцо в координатах кадра
  const lx = lerp(10, 13, k) * flip * s, ly = lerp(-88, -150, k) * s;
  return [x + lx * Math.cos(rot) - ly * Math.sin(rot), y + lx * Math.sin(rot) + ly * Math.cos(rot)];
}
function tableTop(x) { // стол крупно: дерево + скатерть
  x.fillStyle = lg(x, 0, 0, 0, H, [[0, '#7a4a28'], [1, '#4a2a14']]); x.fillRect(0, 0, W, H);
  for (let i = 0; i < 9; i++) { x.strokeStyle = 'rgba(30,14,6,0.25)'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 220 * i + 60); x.bezierCurveTo(300, 220 * i + 20, 700, 220 * i + 110, W, 220 * i + 70); x.stroke(); }
  glow(x, 540, 900, 700, 'rgba(255,200,140,0.35)');
}

// ---------- 0. Напоминание ----------
function sRecap(ctx, t, lt) {
  if (lt < 4.2) {
    ctx.save(); cam(ctx, W / 2, H * 0.38, 1.12 + lt * 0.04);
    bgLayer('rc_room', 6, roomBg, t);
    ctx.fillStyle = 'rgba(255,160,190,0.18)'; ctx.fillRect(0, 0, W, H);
    const P = charApa(), sp = lip('apa', t);
    const h = charApa({ t, mOpen: sp * 0.9, smile: 0.9, browRaise: 0.6, eyeOpen: 0.45, look: [0.3, -0.4], blush: 0.5 });
    drawChar2(ctx, 540, 1200, 1.6, bodyApa, P, h, 0.06 + Math.sin(lt * 2) * 0.03, { front: (c) => {
      arm(c, P, 'apa', -1, [-40, 190], { pose: 'open', hs: 1.0, drot: 0.6 }); arm(c, P, 'apa', 1, [40, 190], { pose: 'open', hs: 1.0, drot: -0.6 });
    } });
    ctx.restore();
    const r = rng(21); for (let i = 0; i < 12; i++) { const ph = (lt * 0.3 + r()) % 1, x = 200 + r() * 680, y = 1100 - ph * 700; ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.fillStyle = '#ff6a8a'; ctx.font = `${36 + r() * 30}px serif`; ctx.fillText('♥', x, y); }
    ctx.globalAlpha = 1;
  } else {
    const l2 = lt - 4.2, pun = easeOut(range(l2, 0, 0.25));
    ctx.save(); const [sx, sy] = shake(t, l2 < 0.4 ? 14 : 2, 20); ctx.translate(sx, sy); cam(ctx, W / 2, H * 0.36, 1.1 + pun * 0.35);
    bgLayer('rc_room2', 7, roomBg, t);
    const P = charAidana(), sp = lip('aidana', t);
    const h = charAidana({ t, mOpen: sp * 0.9 + 0.3, ooh: 0.6, wide: 1, browRaise: 1, anger: 0.4, eyeOpen: 1 });
    drawChar2(ctx, 540, 1230, 1.65, bodyAidana, P, h, -0.03, {});
    ctx.restore();
  }
  ctx.fillStyle = 'rgba(40,30,60,0.18)'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = clamp(lt * 4) * (1 - range(lt, 5.4, 5.8));
  ctx.textAlign = 'left'; ctx.font = 'italic 800 46px Montserrat'; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(0,0,0,0.75)'; ctx.lineWidth = 10;
  ctx.strokeText('Мурунку бөлүмдө...', 50, 110); ctx.fillStyle = '#ffffff'; ctx.fillText('Мурунку бөлүмдө...', 50, 110);
  ctx.restore();
  if (lt > 5.6) { ctx.fillStyle = `rgba(0,0,0,${range(lt, 5.6, 6.0)})`; ctx.fillRect(0, 0, W, H); }
}

// ---------- 1. Айдана обижена ----------
function sHurt(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.12 + lt * 0.035);
  bgLayer('h_room', 6, roomBg, t);
  ctx.fillStyle = 'rgba(60,70,120,0.16)'; ctx.fillRect(0, 0, W, H);
  const P = charAidana(), sp = lip('aidana', t);
  const sob = lt > 2.4 && lt < 3.0 ? Math.sin(lt * 30) * 3 : 0;
  const h = charAidana({ t, mOpen: sp * 0.85, anger: 0.5, worry: 0.9, smile: -0.5, browRaise: 0.6, eyeOpen: 0.8 * blink(lt, 2, 2.4), tears: 1, look: [0.3, 0.05], bob: sob });
  drawChar2(ctx, 540, 1230, 1.6, bodyAidana, P, h, 0.02, { front: (c) => {
    arm(c, P, 'aidana', 1, [-30, 250], { pose: 'open', hs: 0.95, drot: -1.2 }); // рука у сердца
    c.save(); c.translate(0, -150 + sob); tearDrops(c, lt, range(lt, 0.8, 1.6)); c.restore();
  } });
  ctx.restore();
}

// ---------- 2. Азамат умоляет ----------
function sPlead(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.45, 1.0 + lt * 0.015);
  bgLayer('p_room', 5, roomBg, t);
  const PA = charAidana(), PZ = charAzamat(), sz = lip('azamat', t);
  const hA = charAidana({ t, mOpen: 0.05, anger: 0.7, worry: 0.5, smile: -0.4, eyeOpen: 0.7 * blink(lt, 2, 2.6), tears: 0.8, look: [0.5, 0.05] });
  drawChar2(ctx, 290, 1170, 1.25, bodyAidana, PA, hA, -0.03, { front: crossArms(PA, 'aidana') });
  const beg = Math.sin(t * 7) * (speaking('azamat', t) ? 1 : 0);
  const hZ = charAzamat({ t, mOpen: sz * 0.9 + 0.1, smile: 0.05, worry: 1, browRaise: 0.9, eyeOpen: blink(lt, 1, 2.2), sweat: true, look: [-0.5, 0] });
  drawChar2(ctx, 790, 1170, 1.25, bodyAzamat, PZ, hZ, -0.06 + beg * 0.02, { front: (c) => {
    arm(c, PZ, 'azamat', -1, [-30, 150 + beg * 8], { pose: 'open', hs: 0.95, drot: 0.5 });
    arm(c, PZ, 'azamat', 1, [30, 150 + beg * 8], { pose: 'open', hs: 0.95, drot: -0.5 });
  } });
  ctx.restore();
}

// ---------- 3. Айдана снимает кольцо ----------
function sRingOff(ctx, t, lt) {
  const PA = charAidana();
  if (lt < 1.5) {
    ctx.save(); const z = 1 + lt * 0.05; cam(ctx, W / 2, H * 0.5, z);
    bgLayer('ro_bg', 14, roomBg, t);
    ctx.fillStyle = 'rgba(30,20,40,0.25)'; ctx.fillRect(0, 0, W, H);
    // левая ладонь пальцами вверх; правая «щепоткой» стягивает кольцо
    const k = easeInOut(range(lt, 0.3, 1.2));
    const hx = 470, hy = 1300, s = 2.3, rot = 0.12;
    limb(ctx, [380, 2300], [420, 1900], [hx, hy + 10], SLV.aidana[0], { w0: 190, w1: 160, w2: 120, cuff: '#fff' });
    handWithRing(ctx, hx, hy, s, PA, rot, 1, k, 0.4);
    const [rx, ry] = ringWorld(hx, hy, s, rot, 1, k);
    if (lt > 0.15) {
      const a = easeOut(range(lt, 0.0, 0.3));
      ctx.globalAlpha = a; limb(ctx, [1250, 2300], [1050, 1500], [rx + 120, ry + 150], SLV.aidana[0], { w0: 170, w1: 140, w2: 110, cuff: '#fff' });
      handF(ctx, rx + 95, ry + 95, 1.7, PA, -1.0, 'fist', -1); ctx.globalAlpha = 1;
    }
    ctx.restore();
  } else {
    // кольцо кладут на стол перед Азаматом
    const l2 = lt - 1.5;
    ctx.save(); cam(ctx, W / 2, H * 0.55, 1.05 + l2 * 0.03);
    bgLayer('ro_table', 4, tableTop, t);
    const drop = ((v) => v * v)(range(l2, 0.2, 0.55)), bounce = Math.abs(Math.sin(range(l2, 0.55, 1.1) * Math.PI * 2)) * (1 - range(l2, 0.55, 1.1)) * 40;
    const ry = lerp(800, 1100, drop) - bounce;
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(540, 1112, 70 * (0.5 + drop * 0.5), 18, 0, 0, 7); ctx.fill();
    ringShape(ctx, 540, ry, 2.4, Math.sin(l2 * 3) * 0.05, 0.4 + 0.3 * Math.sin(t * 5));
    const hk = range(l2, 0.55, 1.1); // рука уходит
    if (hk < 1) {
      limb(ctx, [1250, 2300], [1000, 1100 - (1 - hk) * 200 - hk * -400], [600 + hk * 500, 700 - hk * 100], SLV.aidana[0], { w0: 190, w1: 160, w2: 120, cuff: '#fff' });
      handF(ctx, 580 + hk * 500, 690 - hk * 100, 2.4, PA, 2.9, l2 < 0.4 ? 'fist' : 'open', 1);
    }
    // Азамат смотрит сверху (часть лица в кадре)
    const PZ = charAzamat();
    const hZ = charAzamat({ t, mOpen: 0.15, worry: 1, browRaise: 1, wide: 0.6, eyeOpen: 1, look: [0, 0.8], sweat: true });
    ctx.save(); ctx.translate(540, 200); ctx.scale(1.5, 1.5); drawHead(ctx, hZ); ctx.restore();
    ctx.restore();
  }
}

// ---------- 4. Дос: «Токтогула!» ----------
function sDosStop(ctx, t, lt) {
  ctx.save(); const [sx, sy] = shake(t, lt < 0.4 ? 10 : 0, 20); ctx.translate(sx, sy); cam(ctx, W / 2, H * 0.42, 1.04 + lt * 0.03);
  bgLayer('ds_room', 6, (x, t) => { roomBg(x, t); doorway(x, 720, 360); }, t);
  const P = charDos(), sp = lip('dos', t);
  const enter = easeOut(range(lt, 0, 0.45));
  const h = charDos({ t, mOpen: sp * 0.85, smile: lt < 1 ? 0.1 : 0.7, browRaise: lt < 1 ? 1 : 0.4, wide: lt < 1 ? 0.6 : 0, eyeOpen: blink(lt, 1, 2.6), look: [0, 0.1], bob: Math.sin(t * 6) * 3 * (speaking('dos', t) ? 1 : 0) });
  const pc = [60, 120 - easeOut(range(lt, 1.0, 1.5)) * 80];
  drawChar2(ctx, lerp(1300, 560, enter), 1180, 1.45, bodyDos, P, h, 0.02, { arms: (c) => {
    arm(c, P, 'dos', -1, lt < 1.0 ? [-230, -160] : [-185, 430], { pose: lt < 1.0 ? 'open' : 'fist', hs: 1.05 }); // «стоп» ладонью
  }, front: (c) => {
    arm(c, P, 'dos', 1, [pc[0], pc[1] + 120], { pose: 'none', inward: true });
    c.save(); c.translate(pc[0], pc[1]); c.rotate(-0.1);
    phone(c, 0, 0, 0.3 / 1.45, 0, 0, (q, w, hh) => { q.fillStyle = '#f6f4f0'; q.beginPath(); q.roundRect(0, 0, w, hh, 40); q.fill(); });
    glow(c, 0, 0, 160, 'rgba(255,255,255,0.25)');
    c.restore();
    handF(c, pc[0], pc[1] + 120, 1.0, P, -0.1, 'phone', -1);
  } });
  ctx.restore();
}

// ---------- 5. Реклама: каалоо гостя в админке ----------
const WISH = 'Азамат, тойдо көрүшөбүз! Айданага салам айт — биз университетте бирге окуганбыз 🙂';
function wrapLines(c, text, maxW) {
  const words = text.split(' '), out = []; let cur = '';
  words.forEach((w) => { const s = cur ? cur + ' ' + w : w; if (c.measureText(s).width > maxW && cur) { out.push(cur); cur = w; } else cur = s; });
  if (cur) out.push(cur); return out;
}
function sWish(ctx, t, lt) {
  const zin = easeInOut(range(lt, 0.2, 1.2)), k = range(lt, 0, 7.6);
  ctx.save(); const [hx, hy] = shake(t, 2, 1.3, 5); ctx.translate(hx, hy); cam(ctx, W / 2, H * 0.5, 1.0 + k * 0.04);
  bgLayer('w_room', 18, roomBg, t);
  const P = charDos();
  limb(ctx, [1250, 2300], [960, 1960], [790, 1700], SHIRTC, { w0: 200, w1: 170, w2: 130, cuff: '#fff' });
  const RD = 23.0 - 21.7; // начало чтения
  phone(ctx, 540, 1000, 1.3, 0, 0.03, (c, w, hh) => {
    const m = shotAt(c, w, hh, 'adm', 400, lerp(900, 1100, zin), lerp(1.0, 1.2, zin));
    if (!m) return;
    const [x0, y0] = m.p(40, 1010), [x1, y1] = m.p(760, 1380);
    if (lt > 1.0) { const a = easeOut(range(lt, 1.0, 1.4)); c.save(); c.strokeStyle = `rgba(58,194,122,${a})`; c.lineWidth = 9; c.beginPath(); c.roundRect(x0, y0, x1 - x0, y1 - y0, 26); c.stroke(); c.restore(); }
    if (lt > RD - 0.5) { const [kx0, ky0] = m.p(165, 1200), [kx1, ky1] = m.p(735, 1340); const a = easeOut(range(lt, RD - 0.5, RD - 0.1)); c.save(); c.fillStyle = `rgba(255,214,90,${0.3 * a})`; c.beginPath(); c.roundRect(kx0, ky0, kx1 - kx0, ky1 - ky0, 16); c.fill(); c.restore(); }
  });
  handF(ctx, 790, 1690, 2.6, P, -0.2, 'phone', -1);
  ctx.restore();
  if (lt < 0.1) { ctx.fillStyle = `rgba(255,255,255,${(0.1 - lt) * 8})`; ctx.fillRect(0, 0, W, H); }
  // крупная карточка «Каалоо» — полный текст (то, что гость написал в анкете)
  const e = easeOut(range(lt, RD - 0.4, RD + 0.1));
  if (e > 0) {
    const bw = 940, bx0 = (W - bw) / 2, by0 = 300 + (1 - e) * 200, pad = 40;
    ctx.save(); ctx.globalAlpha = e;
    ctx.font = '700 50px Montserrat'; const ls = wrapLines(ctx, WISH, bw - pad * 2);
    const bh = 120 + ls.length * 68 + 30;
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12;
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(bx0, by0, bw, bh, 34); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#3aa86a'; ctx.beginPath(); ctx.roundRect(bx0, by0, 14, bh, [34, 0, 0, 34]); ctx.fill();
    ctx.fillStyle = '#1c1c22'; ctx.font = '900 46px Montserrat'; ctx.textAlign = 'left'; ctx.fillText('Айпери', bx0 + pad, by0 + 64);
    ctx.fillStyle = '#237a4a'; ctx.font = '800 38px Montserrat'; ctx.textAlign = 'right'; ctx.fillText('Каалоо', bx0 + bw - pad, by0 + 62); ctx.textAlign = 'left';
    ctx.font = '700 50px Montserrat';
    let shown = Math.floor(clamp((lt - RD) / 5.6) * WISH.length);
    ls.forEach((ln, i) => {
      const vis = ln.slice(0, Math.max(0, shown)); shown -= ln.length + 1; const yy = by0 + 140 + i * 68;
      if (vis.length) { ctx.fillStyle = 'rgba(255,214,90,0.45)'; ctx.fillRect(bx0 + pad - 6, yy - 48, ctx.measureText(vis).width + 12, 62); }
      ctx.fillStyle = '#1c1c22'; ctx.fillText(ln, bx0 + pad, yy);
    });
    ctx.restore();
  }
  const tags = [[0.3, 'Конок «келем» десе — дароо көрөсүз', '#3ac27a'], [RD + 0.2, 'Коноктун каалоосу — админкада', '#ff7aa8']];
  tags.forEach(([st, txt, col], i) => { const en = tags[i + 1]?.[0] ?? 99; if (lt >= st && lt < en) pill(ctx, txt, W / 2, st > 1 ? 1000 + 560 : 200, range(lt, st, st + 0.3), col); });
}

// ---------- 6. Айдана смеётся ----------
function sLaugh(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.15 + lt * 0.03);
  bgLayer('l_room', 6, roomBg, t);
  const P = charAidana(), sp = lip('aidana', t);
  const laugh = lt > 1.9 ? 1 : 0, shakeL = laugh * Math.sin(t * 22) * 4;
  const h = charAidana({ t, mOpen: sp * 0.9 + laugh * 0.2, smile: lt < 1.9 ? 0.1 : 1, ooh: lt < 1.9 ? 0.5 : 0, browRaise: lt < 1.9 ? 1 : 0.5, wide: lt < 1.9 ? 0.8 : 0, eyeOpen: laugh ? 0.35 : 1, blush: 0.5, look: [0, 0.1], bob: shakeL });
  drawChar2(ctx, 540, 1230, 1.6, bodyAidana, P, h, 0.03 + laugh * 0.04, { front: (c) => {
    if (laugh) arm(c, P, 'aidana', 1, [-10, 40 + shakeL], { pose: 'open', hs: 0.9, drot: -0.4 }); // ладонь у рта
    else arm(c, P, 'aidana', 1, [170, 420], { pose: 'fist' });
  } });
  ctx.restore();
}

// ---------- 7. Азамат: «Мен күнөөсүзмүн!» ----------
function sInnocent(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.12 + lt * 0.03);
  bgLayer('i_room', 6, roomBg, t);
  ctx.fillStyle = 'rgba(255,220,120,0.12)'; ctx.fillRect(0, 0, W, H);
  const P = charAzamat(), sp = lip('azamat', t);
  const h = charAzamat({ t, mOpen: sp * 0.9 + 0.1, smile: 1, browRaise: 0.6, eyeOpen: blink(lt, 1, 2.2), look: [-0.3, 0] });
  const up = easeOut(range(lt, 0.1, 0.5));
  drawChar2(ctx, 540, 1230, 1.6, bodyAzamat, P, h, -0.03, { front: (c) => {
    arm(c, P, 'azamat', -1, [lerp(-180, -260, up), lerp(420, -120, up)], { pose: 'open', hs: 1.0, spread: 0.5 });
    arm(c, P, 'azamat', 1, [lerp(180, 260, up), lerp(420, -120, up)], { pose: 'open', hs: 1.0, spread: 0.5 });
  } });
  ctx.restore();
}

// ---------- 8. Кольцо обратно ----------
function sRingBack(ctx, t, lt) {
  if (lt < 3.2) {
    ctx.save(); cam(ctx, W / 2, H * 0.45, 1.0 + lt * 0.02);
    bgLayer('rb_room', 5, roomBg, t);
    const PA = charAidana(), PZ = charAzamat(), sa = lip('aidana', t);
    const hA = charAidana({ t, mOpen: sa * 0.8, smile: 0.8, eyeOpen: 0.8 * blink(lt, 1, 2.5), look: [0.5, 0.05], blush: 0.5, browRaise: 0.3 });
    const ext = easeOut(range(lt, 1.6, 2.3));
    drawChar2(ctx, 300, 1170, 1.25, bodyAidana, PA, hA, 0.03, { arms: (c) => arm(c, PA, 'aidana', -1, [-170, 420], { pose: 'fist' }), front: (c) => {
      arm(c, PA, 'aidana', 1, [lerp(170, 330, ext), lerp(420, 200, ext)], { pose: 'open', hs: 0.95, drot: lerp(0, -1.4, ext) });
    } });
    const hZ = charAzamat({ t, mOpen: 0.15, smile: 0.9, eyeOpen: blink(lt, 2, 2.4), look: [-0.4, 0.1], blush: 0.2 });
    drawChar2(ctx, 790, 1170, 1.25, bodyAzamat, PZ, hZ, -0.03, { arms: (c) => arm(c, PZ, 'azamat', 1, [175, 430], { pose: 'fist' }), front: (c) => {
      arm(c, PZ, 'azamat', -1, [-150, 260], { pose: 'fist', hs: 0.95 });
      ringShape(c, -150, 175, 0.7, 0, 0.6);
    } });
    ctx.restore();
  } else {
    const l2 = lt - 3.2, PA = charAidana(), PZ = charAzamat();
    ctx.save(); cam(ctx, W / 2, H * 0.5, 1.02 + l2 * 0.03);
    bgLayer('rb_bg', 14, roomBg, t);
    ctx.fillStyle = 'rgba(255,170,190,0.18)'; ctx.fillRect(0, 0, W, H);
    const k = 1 - easeInOut(range(l2, 0.1, 0.9)); // кольцо надевается
    const hx = 470, hy = 1300, s = 2.3, rot = 0.12;
    limb(ctx, [380, 2300], [420, 1900], [hx, hy + 10], SLV.aidana[0], { w0: 190, w1: 160, w2: 120, cuff: '#fff' });
    handWithRing(ctx, hx, hy, s, PA, rot, 1, k, 0.35);
    const [rx, ry] = ringWorld(hx, hy, s, rot, 1, k);
    const away = range(l2, 1.0, 1.5);
    limb(ctx, [1250, 2300], [1050, 1500], [rx + 120 + away * 300, ry + 150 + away * 200], SUITC, { w0: 180, w1: 150, w2: 120, cuff: '#fff' });
    handF(ctx, rx + 95 + away * 300, ry + 95 + away * 200, 1.7, PZ, -1.0, 'fist', -1);
    ctx.restore();
    if (k < 0.05) { // искры и сердечки
      const a = range(l2, 0.9, 1.1);
      
      const r = rng(7); for (let i = 0; i < 12; i++) { const ph = ((l2 - 0.9) * 0.6 + r()) % 1, x = 200 + r() * 680, y = 1200 - ph * 800; ctx.globalAlpha = a * Math.sin(ph * Math.PI); ctx.fillStyle = '#ff6a8a'; ctx.font = `${40 + r() * 30}px serif`; ctx.fillText('♥', x, y); }
      ctx.globalAlpha = 1;
    }
  }
}

// ---------- 9. Звонок из тойканы ----------
function hallBg(x, t) {
  x.fillStyle = lg(x, 0, 0, 0, H, [[0, '#5a2a1a'], [0.6, '#8a4a28'], [1, '#3a1a10']]); x.fillRect(0, 0, W, H);
  for (let i = 0; i < 4; i++) { const cx = 140 + i * 270; glow(x, cx, 260, 220, 'rgba(255,210,140,0.7)'); ellipse(x, cx, 260, 50, 22, '#ffe6a8'); } // люстры
  for (let i = 0; i < 3; i++) { const cx = 180 + i * 360; ellipse(x, cx, 1500, 170, 46, '#f4efe6'); x.fillStyle = '#e8e0d2'; x.fillRect(cx - 160, 1500, 320, 160); } // столы
  x.fillStyle = 'rgba(200,40,60,0.35)'; x.fillRect(0, 620, W, 30);
}
function sCallBad(ctx, t, lt) {
  const ANS = 0.9; // берёт трубку
  if (lt < ANS) {
    ctx.save(); cam(ctx, W / 2, H * 0.42, 1.02);
    bgLayer('cb_room', 5, roomBg, t);
    const PA = charAidana(), PZ = charAzamat();
    const hA = charAidana({ t, smile: 0.7, eyeOpen: 1, look: [0.5, 0.1], blush: 0.4 });
    drawChar2(ctx, 300, 1170, 1.25, bodyAidana, PA, hA, 0.03, {});
    const hZ = charAzamat({ t, smile: 0.6, browRaise: 0.6, eyeOpen: 1, look: [0.2, 0.7] });
    drawChar2(ctx, 790, 1170, 1.25, bodyAzamat, PZ, hZ, -0.03, { front: (c) => {
      arm(c, PZ, 'azamat', 1, [60, 330], { pose: 'none', inward: true });
      const [jx] = shake(t, 6, 40);
      c.save(); c.translate(60 + jx, 230); phone(c, 0, 0, 0.3 / 1.25, 0, 0, (q, w, hh) => { q.fillStyle = '#25d366'; q.beginPath(); q.roundRect(0, 0, w, hh, 40); q.fill(); }); c.restore();
      handF(c, 60, 330, 1.0, PZ, 0, 'phone', -1);
    } });
    ctx.restore();
    // «дзынь» — значки звонка
    ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.globalAlpha = 0.5 + 0.5 * Math.sin(lt * 30);
    [[880, 880], [1000, 1000]].forEach(([r]) => { ctx.beginPath(); ctx.arc(880, 1000, r / 8, -0.8, 0.8); ctx.stroke(); }); ctx.restore();
    return;
  }
  const l2 = lt - ANS;
  const half = (y0, fn) => { ctx.save(); ctx.beginPath(); ctx.rect(0, y0, W, H / 2); ctx.clip(); fn(); ctx.restore(); };
  const k = easeOut(range(l2, 0, 0.35));
  half(0, () => { // администратор в банкетном зале
    ctx.translate(0, (1 - k) * -300);
    bgLayer('cb_hall', 6, hallBg, t);
    const P = charManager(), sp = lip('manager', t);
    const h = charManager({ t, mOpen: sp * 0.8, smile: 0.1, worry: 0.7, browRaise: 0.6, eyeOpen: blink(l2, 1, 2.4), look: [0.5, 0.05] });
    drawChar2(ctx, 430, 740, 1.5, bodyAzamat, P, h, 0.04, { front: (c) => phoneAtEar(c, P, 'azamat', 1) });
  });
  half(H / 2, () => { // Азамат дома — улыбка сползает
    ctx.translate(0, (1 - k) * 300);
    bgLayer('cb_room2', 6, roomBg, t);
    const P = charAzamat(), fall = easeInOut(range(lt, 3.2, 5.6));
    const h = charAzamat({ t, mOpen: 0.05 + fall * 0.25, smile: lerp(0.8, -0.4, fall), worry: fall, browRaise: lerp(0.4, 1, fall), wide: fall * 0.7, eyeOpen: blink(l2, 2, 2.6), sweat: fall > 0.6, look: [-0.4, -0.1] });
    drawChar2(ctx, 650, 1700, 1.5, bodyAzamat, P, h, -0.04, { front: (c) => phoneAtEar(c, P, 'azamat', -1) });
  });
  ctx.fillStyle = '#f2c94c'; ctx.fillRect(0, H / 2 - 4, W, 8);
}
function sKantip(ctx, t, lt) {
  const pun = easeOut(range(lt, 0, 0.25));
  ctx.save(); const [sx, sy] = shake(t, lt < 0.6 ? 16 : 3, 22); ctx.translate(sx, sy); cam(ctx, W / 2, H * 0.36, 1.15 + pun * 0.4);
  bgLayer('k_room', 7, roomBg, t);
  ctx.fillStyle = 'rgba(200,40,40,0.15)'; ctx.fillRect(0, 0, W, H);
  const P = charAzamat(), sp = lip('azamat', t);
  const h = charAzamat({ t, mOpen: sp * 0.9 + 0.35, ooh: 0.7, wide: 1, browRaise: 1, worry: 0.8, eyeOpen: 1, sweat: true });
  drawChar2(ctx, 540, 1260, 1.7, bodyAzamat, P, h, -0.03, { front: (c) => phoneAtEar(c, P, 'azamat', 1) });
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.5 * (1 - range(lt, 0.2, 1.0)); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6;
  for (let i = 0; i < 24; i++) { const a = i / 24 * 6.28; ctx.beginPath(); ctx.moveTo(540 + Math.cos(a) * 520, 800 + Math.sin(a) * 900); ctx.lineTo(540 + Math.cos(a) * 900, 800 + Math.sin(a) * 1300); ctx.stroke(); }
  ctx.restore();
  if (lt > 1.6) { ctx.fillStyle = `rgba(0,0,0,${range(lt, 1.6, 2.0)})`; ctx.fillRect(0, 0, W, H); }
}

function renderFrame(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  let i = S.length - 1; while (i > 0 && t < S[i][0]) i--;
  ctx.save(); S[i][1](ctx, t, t - S[i][0]); ctx.restore();
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  const cool = t >= 6.0 && t < 17.1;
  post(ctx, t, { vignette: cool ? 0.6 : 0.42, tint: cool ? 'rgba(90,110,190,0.12)' : 'rgba(255,170,110,0.12)', grain: 0.07 });
  S.forEach(([c]) => { const d = Math.abs(t - c); if (c > 0 && d < 0.07) { ctx.fillStyle = `rgba(0,0,0,${(1 - d / 0.07) * 0.35})`; ctx.fillRect(0, 0, W, H); } });
  openTitle(ctx, t - TITLE_AT);
  subs(ctx, t, (t) => (t >= 21.7 && t < 29.3) ? 1790 : (t >= 42.9 && t < 48.0) ? 1860 : 1560);
  const fe = range(t, END - 0.4, END); if (fe > 0) { ctx.fillStyle = `rgba(0,0,0,${fe})`; ctx.fillRect(0, 0, W, H); }
}
window.renderFrame = renderFrame;
window.EP_DURATION = END;
