// ===== «ЧАКЫРУУ» — 2-бөлүм: «Айпери деген ким?» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');

const S = [ // [начало, функция]
  [0.0, sRecap], [4.0, sMorning], [8.6, sAidanaCold], [13.2, sCall], [17.0, sDosAdmin],
  [25.6, sAzamatApam], [27.2, sApaProud], [33.2, sRelief], [36.4, sApaTwist], [41.1, sAidanaWhat], [44.0, sStudio],
];
const END = 53.9;
const TITLE_AT = 4.2; // название «ЧАКЫРУУ / 2-бөлүм» — после короткого напоминания

const dayRoom = (x, t) => kgRoom(x, t, { window: [620, 260, 360, 520], shelf: [60, 860] });
// руки скрещены на груди
const crossArms = (P, who) => (c) => {
  arm(c, P, who, 1, [-70, 300], { el: [178, 330], pose: 'fist', hs: 0.9, rot: -1.75 });
  arm(c, P, who, -1, [80, 270], { el: [-176, 300], pose: 'fist', hs: 0.9, rot: 1.75 });
};
// телефон у уха (локальные координаты тела)
function phoneAtEar(c, P, who, side) {
  const wr = [side * 172, -50];
  arm(c, P, who, side, wr, { pose: 'none' });
  c.save(); c.translate(wr[0] - side * 10, wr[1] - 60); c.rotate(side * 0.2);
  c.fillStyle = '#1a1a1e'; c.beginPath(); c.roundRect(-26, -70, 52, 140, 12); c.fill();
  c.fillStyle = '#2a4a7a'; c.beginPath(); c.roundRect(-20, -62, 40, 124, 8); c.fill();
  c.restore();
  handF(c, wr[0], wr[1] + 10, 0.95, P, side * 0.15, 'hold', -side);
}

// ---------- 0. Напоминание: «Мурунку бөлүмдө...» ----------
function sRecap(ctx, t, lt) {
  if (lt < 1.1) {
    ctx.save(); cam(ctx, W / 2, H * 0.4, 1.1 + lt * 0.08);
    bgLayer('r_night', 5, nightRoom, t);
    const P = charAzamat();
    const h = charAzamat({ t, mOpen: 0.2, wide: 0.7, browRaise: 1, worry: 0.6, eyeOpen: 1, look: [0, 0.6] });
    drawChar2(ctx, 540, 1200, 1.6, bodyAzamat, P, h, 0.02, { front: (c) => {
      arm(c, P, 'azamat', 1, [20, 372], { pose: 'none', inward: true });
      c.save(); c.translate(0, 225); phone(c, 0, 0, 0.42 / 1.6, 0, 0, (q, w, hh) => { q.fillStyle = lg(q, 0, 0, 0, hh, [[0, '#2a4a7a'], [1, '#0e1a2a']]); q.beginPath(); q.roundRect(0, 0, w, hh, 40); q.fill(); }); c.restore();
      handF(c, 10, 365, 1.0, P, 0.05, 'phone', -1);
    } });
    ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, 540, 1000, 520, 'rgba(120,170,255,0.55)'); ctx.restore();
    ctx.restore();
    sakinahNote(ctx, W / 2, 170, 900, 0.6 + lt);
  } else {
    ctx.save(); cam(ctx, W / 2, H * 0.38, 1.05 + (lt - 1.1) * 0.06);
    bgLayer('r_door', 3, (x, t) => { nightRoom(x, t); x.fillStyle = '#e8b870'; x.fillRect(300, 0, 480, H); glow(x, 540, 700, 600, 'rgba(255,200,120,0.6)'); }, t);
    const P = charAidana(), sp = lip('aidana', t);
    const h = charAidana({ t, mOpen: sp * 0.8, anger: 0.8, smile: -0.3, eyeOpen: 0.7, look: [0, 0.1], rim: { x: 1, y: -0.2, c: 'rgba(255,200,120,0.9)' } });
    ctx.save(); ctx.filter = 'brightness(0.7)'; drawChar2(ctx, 540, 1150, 1.5, bodyAidana, P, h, 0, { front: crossArms(P, 'aidana') }); ctx.restore();
    ctx.restore();
  }
  // «как кадры из прошлой серии»: чуть выцветший тон + подпись
  ctx.fillStyle = 'rgba(40,30,60,0.18)'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = clamp(lt * 4) * (1 - range(lt, 3.6, 4.0));
  ctx.textAlign = 'left'; ctx.font = 'italic 800 46px Montserrat'; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(0,0,0,0.75)'; ctx.lineWidth = 10;
  ctx.strokeText('Мурунку бөлүмдө...', 50, lt < 1.1 ? 400 : 110); ctx.fillStyle = '#ffffff'; ctx.fillText('Мурунку бөлүмдө...', 50, lt < 1.1 ? 400 : 110);
  ctx.restore();
  if (lt > 3.6) { ctx.fillStyle = `rgba(0,0,0,${range(lt, 3.6, 4.0)})`; ctx.fillRect(0, 0, W, H); }
}

// ---------- 1. Утро: Азамат оправдывается ----------
function sMorning(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.45, 1.0 + lt * 0.015);
  bgLayer('m_room', 5, dayRoom, t);
  const PA = charAidana(), PZ = charAzamat(), sz = lip('azamat', t);
  const hA = charAidana({ t, mOpen: 0.05, anger: 0.75, smile: -0.3, eyeOpen: 0.75 * blink(lt, 2, 2.6), look: [0.5, 0.05] });
  drawChar2(ctx, 290, 1170, 1.25, bodyAidana, PA, hA, -0.03, { front: crossArms(PA, 'aidana') });
  const beg = Math.sin(t * 7) * (speaking('azamat', t) ? 1 : 0);
  const hZ = charAzamat({ t, mOpen: sz * 0.9 + 0.1, smile: 0.1, worry: 1, browRaise: 0.8, eyeOpen: blink(lt, 1, 2.2), sweat: true, look: [-0.5, 0] });
  drawChar2(ctx, 790, 1170, 1.25, bodyAzamat, PZ, hZ, -0.06 + beg * 0.02, { front: (c) => {
    arm(c, PZ, 'azamat', -1, [-30, 150 + beg * 8], { pose: 'open', hs: 0.95, drot: 0.5 });
    arm(c, PZ, 'azamat', 1, [30, 150 + beg * 8], { pose: 'open', hs: 0.95, drot: -0.5 });
  } });
  ctx.restore();
}
function sAidanaCold(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.38, 1.12 + lt * 0.04);
  bgLayer('c_room', 6, dayRoom, t);
  const P = charAidana(), sp = lip('aidana', t);
  const turn = easeInOut(range(lt, 4.0, 4.5));
  const h = charAidana({ t, mOpen: sp * 0.9, anger: 0.9, smile: -0.4, browRaise: 0.2, eyeOpen: 0.7 * blink(lt, 3, 3), look: [lerp(0, -0.8, turn), 0], turn: -turn * 0.4 });
  drawChar2(ctx, lerp(540, 380, turn), 1230, 1.6, bodyAidana, P, h, 0.02 - turn * 0.05, { front: crossArms(P, 'aidana') });
  ctx.restore();
  if (lt > 4.4) { const k = range(lt, 4.4, 4.6); ctx.fillStyle = `rgba(0,0,0,${k * 0.9})`; ctx.fillRect(0, 0, W, H); }
}

// ---------- 2. Звонок другу (раздельный экран) ----------
function sCall(ctx, t, lt) {
  const half = (y0, fn) => { ctx.save(); ctx.beginPath(); ctx.rect(0, y0, W, H / 2); ctx.clip(); fn(); ctx.restore(); };
  const k = easeOut(range(lt, 0, 0.35));
  half(0, () => { // Азамат шепчет в коридоре
    ctx.translate(0, (1 - k) * -300);
    bgLayer('call_a', 6, (x, t) => { kgRoom(x, t, {}); doorway(x, 700, 520); x.fillStyle = 'rgba(30,20,40,0.25)'; x.fillRect(0, 0, W, H); }, t);
    const P = charAzamat(), sp = lip('azamat', t);
    const h = charAzamat({ t, mOpen: sp * 0.7, worry: 1, browRaise: 0.7, eyeOpen: blink(lt, 1, 2), sweat: true, look: [0.6, -0.1] });
    drawChar2(ctx, 430, 740, 1.5, bodyAzamat, P, h, 0.06, { front: (c) => phoneAtEar(c, P, 'azamat', 1) });
  });
  half(H / 2, () => { // Дос дома, берёт трубку
    ctx.translate(0, (1 - k) * 300);
    bgLayer('call_d', 6, (x, t) => { kgRoom(x, t, { shyrdak: [80, 1100, 520, 360] }); x.fillStyle = 'rgba(255,200,140,0.12)'; x.fillRect(0, 0, W, H); }, t);
    const P = charDos();
    const h = charDos({ t, mOpen: 0.05, smile: 0.5, browRaise: 0.4, eyeOpen: blink(lt, 2, 2.6), look: [-0.4, -0.1] });
    drawChar2(ctx, 650, 1700, 1.5, bodyDos, P, h, -0.04, { front: (c) => phoneAtEar(c, P, 'dos', -1) });
  });
  ctx.fillStyle = '#f2c94c'; ctx.fillRect(0, H / 2 - 4, W, 8);
}

// ---------- 3. Дос открывает админку (реклама: ответы гостей видны) ----------
function sDosAdmin(ctx, t, lt) {
  const CUT = 1.9;
  if (lt < CUT) {
    ctx.save(); cam(ctx, W / 2, H * 0.42, 1.04 + lt * 0.03);
    bgLayer('d_room', 6, (x, t) => kgRoom(x, t, { shyrdak: [80, 300, 520, 360] }), t);
    sofaBack(ctx);
    const P = charDos(), sp = lip('dos', t);
    const h = charDos({ t, mOpen: sp * 0.85, smile: 0.7, browRaise: 0.4, eyeOpen: blink(lt, 1, 2.6), look: [0.1, 0.5], bob: Math.sin(t * 6) * 3 * (speaking('dos', t) ? 1 : 0) });
    const pc = [60, 190];
    drawChar2(ctx, 540, 1130, 1.4, bodyDos, P, h, 0.02, { arms: (c) => arm(c, P, 'dos', -1, [-185, 430], { pose: 'fist' }), front: (c) => {
      arm(c, P, 'dos', 1, [pc[0], pc[1] + 120], { pose: 'none', inward: true });
      c.save(); c.translate(pc[0], pc[1]); c.rotate(-0.1);
      phone(c, 0, 0, 0.3 / 1.4, 0, 0, (q, w, hh) => { q.fillStyle = '#f6f4f0'; q.beginPath(); q.roundRect(0, 0, w, hh, 40); q.fill(); });
      glow(c, 0, 0, 160, 'rgba(255,255,255,0.25)');
      c.restore();
      handF(c, pc[0], pc[1] + 120, 1.0, P, -0.1, 'phone', -1);
    } });
    sofaFront(ctx);
    ctx.restore();
  } else {
    // крупно: админка в руке Доса — карточка «Айпери · Келет»
    const k = range(lt, CUT, 8.6), zin = easeInOut(range(lt, 3.6, 4.6));
    ctx.save(); const [hx, hy] = shake(t, 2, 1.3, 5); ctx.translate(hx, hy); cam(ctx, W / 2, H * 0.5, 1.0 + k * 0.04);
    bgLayer('d_room2', 18, (x, t) => kgRoom(x, t, { shyrdak: [80, 300, 520, 360] }), t);
    const P = charDos();
    limb(ctx, [1250, 2300], [960, 1960], [790, 1700], SHIRTC, { w0: 200, w1: 170, w2: 130, cuff: '#fff' });
    phone(ctx, 540, 1000, 1.3, 0, 0.03, (c, w, hh) => {
      const m = shotAt(c, w, hh, 'adm', 400, lerp(700, 1160, zin), lerp(1.0, 1.45, zin));
      if (m && lt > 4.8) { // обводка карточки Айпери
        const [x0, y0] = m.p(40, 1010), [x1, y1] = m.p(760, 1380), a = easeOut(range(lt, 4.8, 5.3));
        c.save(); c.strokeStyle = `rgba(230,60,90,${a})`; c.lineWidth = 9; c.beginPath(); c.roundRect(x0, y0, x1 - x0, y1 - y0, 26); c.stroke(); c.restore();
      }
    });
    handF(ctx, 790, 1690, 2.6, P, -0.2, 'phone', -1);
    ctx.restore();
    if (lt < CUT + 0.1) { ctx.fillStyle = `rgba(255,255,255,${(CUT + 0.1 - lt) * 6})`; ctx.fillRect(0, 0, W, H); }
    const tags = [[2.0, 'Ким ачты — көрүнөт', '#5a8af0'], [3.0, 'Ким «келем» деди — дароо', '#3ac27a'], [4.8, 'Ар бир коноктун жеке шилтемеси', '#ff7aa8']];
    tags.forEach(([st, txt, col], i) => { const en = tags[i + 1]?.[0] ?? 99; if (lt >= st && lt < en) pill(ctx, txt, W / 2, 200, range(lt, st, st + 0.3), col); });
  }
}
function sAzamatApam(ctx, t, lt) {
  ctx.save(); const [sx, sy] = shake(t, lt < 0.5 ? 12 : 2, 20); ctx.translate(sx, sy); cam(ctx, W / 2, H * 0.38, 1.25 + lt * 0.1);
  bgLayer('ap_room', 7, (x, t) => { kgRoom(x, t, {}); doorway(x, 700, 520); }, t);
  const P = charAzamat(), sp = lip('azamat', t);
  const h = charAzamat({ t, mOpen: sp * 0.9 + 0.2, ooh: 0.7, wide: 1, browRaise: 1, worry: 0.5, eyeOpen: 1, sweat: true });
  drawChar2(ctx, 540, 1260, 1.7, bodyAzamat, P, h, -0.04, { front: (c) => phoneAtEar(c, P, 'azamat', 1) });
  ctx.restore();
}

// ---------- 4. Апа всё объясняет ----------
function sApaProud(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.02 + lt * 0.02);
  bgLayer('apa_room', 4, roomBg, t);
  const P = charApa(), sp = lip('apa', t);
  const enter = easeOut(range(lt, 0, 0.5));
  const h = charApa({ t, mOpen: sp, smile: 0.8, browRaise: 0.5, eyeOpen: blink(lt, 3, 2.8) * 0.85, look: [0, 0] });
  const wv = Math.sin(t * 8) * 12 * (speaking('apa', t) ? 1 : 0);
  drawChar2(ctx, lerp(1250, 540, enter), 1160, 1.55, bodyApa, P, h, Math.sin(t * 4.5) * 0.03, { arms: (c) => {
    arm(c, P, 'apa', -1, [-160, 430], { pose: 'fist', hs: 1.05 });
  }, front: (c) => {
    arm(c, P, 'apa', 1, [240 + wv, -120], { pose: 'wave', spread: 0.6, hs: 1.08 });
  } });
  dastorkon(ctx, 1480, t, {});
  ctx.restore();
}
function sRelief(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.45, 1.0 + lt * 0.02);
  bgLayer('rel_room', 5, roomBg, t);
  const PA = charAidana(), PZ = charAzamat(), sa = lip('aidana', t);
  const hA = charAidana({ t, mOpen: sa * 0.8, smile: 0.45, worry: 0.2, eyeOpen: 0.8 * blink(lt, 1, 2.5), look: [0.4, 0.05], blush: 0.3 });
  drawChar2(ctx, 300, 1170, 1.25, bodyAidana, PA, hA, 0.03, { arms: (c) => { arm(c, PA, 'aidana', -1, [-170, 420], { pose: 'fist' }); arm(c, PA, 'aidana', 1, [160, 420], { pose: 'fist' }); } });
  const wipe = Math.sin(lt * 6) * 14;
  const hZ = charAzamat({ t, mOpen: 0.25, smile: 0.6, worry: 0.3, eyeOpen: lt < 1.2 ? 0.35 : blink(lt, 2, 2.4), browRaise: 0.4, look: [-0.4, 0] });
  drawChar2(ctx, 790, 1170, 1.25, bodyAzamat, PZ, hZ, -0.03, { arms: (c) => arm(c, PZ, 'azamat', 1, [175, 430], { pose: 'fist' }), front: (c) => {
    arm(c, PZ, 'azamat', -1, [-60 + wipe, -260], { pose: 'open', hs: 0.95, drot: 1.4 }); // вытирает пот со лба
  } });
  dastorkon(ctx, 1560, t, { tea: true });
  ctx.restore();
}
function sApaTwist(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.38, 1.15 + lt * 0.04);
  bgLayer('tw_room', 6, roomBg, t);
  ctx.fillStyle = 'rgba(255,160,190,0.18)'; ctx.fillRect(0, 0, W, H);
  const P = charApa(), sp = lip('apa', t);
  const h = charApa({ t, mOpen: sp * 0.9, smile: 0.9, browRaise: 0.6, eyeOpen: 0.45, look: [0.3, -0.4], blush: 0.5 });
  drawChar2(ctx, 540, 1200, 1.6, bodyApa, P, h, 0.06 + Math.sin(lt * 2) * 0.03, { front: (c) => {
    arm(c, P, 'apa', -1, [-40, 190], { pose: 'open', hs: 1.0, drot: 0.6 }); arm(c, P, 'apa', 1, [40, 190], { pose: 'open', hs: 1.0, drot: -0.6 });
  } });
  ctx.restore();
  const r = rng(21); for (let i = 0; i < 14; i++) { const ph = (lt * 0.3 + r()) % 1, x = 200 + r() * 680, y = 1100 - ph * 700; ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.fillStyle = '#ff6a8a'; ctx.font = `${36 + r() * 30}px serif`; ctx.fillText('♥', x, y); }
  ctx.globalAlpha = 1;
}
function sAidanaWhat(ctx, t, lt) {
  if (lt < 1.3) {
    const pun = easeOut(range(lt, 0, 0.25));
    ctx.save(); const [sx, sy] = shake(t, lt < 0.4 ? 14 : 2, 20); ctx.translate(sx, sy); cam(ctx, W / 2, H * 0.36, 1.1 + pun * 0.35);
    bgLayer('w_room', 7, roomBg, t);
    const P = charAidana(), sp = lip('aidana', t);
    const h = charAidana({ t, mOpen: sp * 0.9 + 0.3, ooh: 0.6, wide: 1, browRaise: 1, anger: 0.4, eyeOpen: 1 });
    drawChar2(ctx, 540, 1230, 1.65, bodyAidana, P, h, -0.03, {});
    ctx.restore();
    // «зум»-линии
    ctx.save(); ctx.globalAlpha = 0.5 * (1 - range(lt, 0.2, 1.0)); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6;
    for (let i = 0; i < 24; i++) { const a = i / 24 * 6.28; ctx.beginPath(); ctx.moveTo(540 + Math.cos(a) * 520, 800 + Math.sin(a) * 900); ctx.lineTo(540 + Math.cos(a) * 900, 800 + Math.sin(a) * 1300); ctx.stroke(); }
    ctx.restore();
  } else {
    // Азамат сглатывает
    ctx.save(); cam(ctx, W / 2, H * 0.36, 1.3 + (lt - 1.3) * 0.05);
    bgLayer('w_room2', 7, roomBg, t);
    const P = charAzamat();
    const gulp = Math.sin(range(lt, 1.6, 2.0) * Math.PI);
    const h = charAzamat({ t, mOpen: 0.05, smile: -0.2, worry: 1, browRaise: 0.9, wide: 0.6, eyeOpen: 1, sweat: true, look: [-0.7, 0], bob: gulp * 8 });
    drawChar2(ctx, 540, 1260, 1.7, bodyAzamat, P, h, 0.03, {});
    ctx.restore();
    if (lt > 2.5) { ctx.fillStyle = `rgba(0,0,0,${range(lt, 2.5, 2.9)})`; ctx.fillRect(0, 0, W, H); }
  }
}

function renderFrame(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  let i = S.length - 1; while (i > 0 && t < S[i][0]) i--;
  ctx.save(); S[i][1](ctx, t, t - S[i][0]); ctx.restore();
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  const night = t < 4.0;
  post(ctx, t, { vignette: night ? 0.7 : 0.42, tint: night ? 'rgba(80,110,200,0.15)' : 'rgba(255,170,110,0.12)', grain: 0.07 });
  S.forEach(([c]) => { const d = Math.abs(t - c); if (c > 0 && d < 0.07) { ctx.fillStyle = `rgba(0,0,0,${(1 - d / 0.07) * 0.35})`; ctx.fillRect(0, 0, W, H); } });
  openTitle(ctx, t - TITLE_AT);
  subs(ctx, t, (t) => (t >= 18.9 && t < 25.6) ? 1770 : (t >= 13.2 && t < 17.0) ? 1860 : 1560);
  const fe = range(t, END - 0.4, END); if (fe > 0) { ctx.fillStyle = `rgba(0,0,0,${fe})`; ctx.fillRect(0, 0, W, H); }
}
window.renderFrame = renderFrame;
window.EP_DURATION = END;
