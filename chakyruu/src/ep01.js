// ===== «ЧАКЫРУУ» — 1-бөлүм (v2: интрига, реальные экраны шаблона и админки) =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const PHONE_WA = '+996 998 083 828';

// [начало, сцена, грейд]
const S = [
  [0.0, sHall, 'hall'], [1.7, sChat, 'hall'], [3.7, sBrideCU, 'hall'], [6.5, sTitle, 'black'],
  [8.6, sBurst, 'day'], [13.75, sDosCalm, 'day'], [18.4, sShowLaptop, 'day'], [21.2, sShowPhone, 'day'],
  [25.0, sList, 'day'], [26.8, sDosSus, 'cool'], [29.85, sAzPale, 'cool'], [33.5, sSend, 'cool'], [35.8, sTwoShot, 'dusk'],
  [38.2, sBedroom, 'night'], [39.8, sLock, 'night'], [42.4, sAzWhisper, 'night'], [44.3, sDoor, 'night'], [46.4, sAidanaCold, 'night'],
  [47.9, sAzFreeze, 'night'], [49.6, sDosNight, 'night'], [53.0, sLog, 'night'], [55.2, sToBe, 'black'], [57.7, sCTA, 'day'],
];
const END = 67.5;
const GRADE = {
  hall: { tint: 'rgba(255,165,80,0.22)', vignette: 0.6, bloom: 0.2 },
  day: { tint: 'rgba(255,205,150,0.10)', vignette: 0.42, bloom: 0.05 },
  cool: { tint: 'rgba(120,160,255,0.14)', vignette: 0.58, bloom: 0.12 },
  dusk: { tint: 'rgba(255,130,60,0.24)', vignette: 0.55, bloom: 0.16 },
  night: { tint: 'rgba(50,80,210,0.22)', vignette: 0.78, bloom: 0.2 },
  black: { tint: null, vignette: 0.3, bloom: 0.25 },
};

function cam(ctx, cx, cy, z, rot = 0) { ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(z, z); ctx.translate(-cx, -cy); }
function hand_held(ctx, t, a = 3) { const [x, y] = shake(t, a, 1.3, 5); ctx.translate(x, y); }
function bg(name, blur, draw, t) { const [c, x] = layer(name); draw(x, t); drawBlurred(ctx, c, blur); }
const A = { // персонажи (пресеты)
  az: (ex) => charAzamat(ex), dos: (ex) => charDos(ex), aid: (ex) => charAidana(Object.assign({ lipColor: 'rgba(200,80,95,0.85)' }, ex)),
  bride: (ex) => charAidana(Object.assign({ lipColor: 'rgba(205,70,90,0.9)', hairBack: hairBride.back, hairFront: hairBride.front, blush: 0.45 }, ex)),
};
const SUIT = '#24325e', SHIRT = '#eeecf2', LACE = 'rgba(248,240,236,0.93)';
function capTitle(ctx, text, a, y = 150, size = 40) { // кино-подпись (место/время)
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.font = `800 ${size}px Montserrat`; ctx.textAlign = 'center';
  const w = ctx.measureText(text).width + 60; ctx.fillStyle = 'rgba(10,8,14,0.55)'; ctx.beginPath(); ctx.roundRect(W / 2 - w / 2, y - size, w, size * 1.6, 12); ctx.fill();
  ctx.fillStyle = '#f4ecdc'; ctx.fillText(text, W / 2, y + size * 0.15); ctx.restore();
}
function pill(ctx, text, x, y, k, col = '#ff7aa8') { // всплывающая «фича»
  if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(x, y); const s = 0.7 + 0.3 * easeOut(k) + Math.sin(clamp(k) * Math.PI) * 0.06; ctx.scale(s, s);
  ctx.font = '900 46px Montserrat'; const w = ctx.measureText(text).width + 110;
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-w / 2, -44, w, 88, 44); ctx.fill(); ctx.shadowColor = 'transparent';
  ellipse(ctx, -w / 2 + 46, 0, 22, 22, col); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-w / 2 + 35, 0); ctx.lineTo(-w / 2 + 44, 10); ctx.lineTo(-w / 2 + 58, -10); ctx.stroke();
  ctx.fillStyle = '#2a1a24'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(text, -w / 2 + 84, 3); ctx.restore();
}
// ---------- реальные экраны (шаблон sakinah-day + админка sakinah.day) ----------
// screen point (cx,cy) in image px (800x1640) -> center of screen; z — доп. зум
function shotAt(c, w, h, name, cx, cy, z = 1, a = 1) {
  const im = SCR[name]; if (!im) return null;
  const s = Math.max(w / im.width, h / im.height) * z, iw = im.width * s, ih = im.height * s;
  const x = clamp(w / 2 - cx * s, w - iw, 0), y = clamp(h / 2 - cy * s, h - ih, 0);
  c.save(); c.beginPath(); c.roundRect(0, 0, w, h, 40); c.clip(); c.globalAlpha *= a; c.drawImage(im, x, y, iw, ih); c.restore();
  return { s, x, y, p: (px, py) => [x + px * s, y + py * s] };
}
function tapFx(c, x, y, k, col = '255,120,170') { // круг касания
  if (k <= 0 || k >= 1) return;
  c.save(); c.strokeStyle = `rgba(${col},${1 - k})`; c.lineWidth = 10; c.beginPath(); c.arc(x, y, 20 + k * 90, 0, 7); c.stroke();
  c.fillStyle = `rgba(${col},${0.35 * (1 - k)})`; c.beginPath(); c.arc(x, y, 34, 0, 7); c.fill(); c.restore();
}
function ringFx(c, x, y, rx, ry, k, col = '255,60,80') { // «обведено маркером»
  if (k <= 0) return;
  c.save(); c.strokeStyle = `rgba(${col},0.95)`; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath();
  const n = 60, e = Math.floor(n * clamp(k) * 1.15);
  for (let i = 0; i <= Math.min(e, n + 8); i++) { const a = -2.2 + i / n * Math.PI * 2, r = 1 + 0.03 * Math.sin(i * 0.7); const px = x + Math.cos(a) * rx * r, py = y + Math.sin(a) * ry * r; i ? c.lineTo(px, py) : c.moveTo(px, py); }
  c.stroke(); c.restore();
}
// админка: ответ Айпери (день / ночь) с подсветкой карточки
function admResp(name, k) { return (c, w, h) => {
  const z = 1 + easeInOut(clamp(k)) * 0.55, m = shotAt(c, w, h, name, 400, lerp(1000, 1180, easeInOut(clamp(k))), z);
  if (!m) return;
  const [x0, y0] = m.p(28, 950), [x1, y1] = m.p(772, 1372);
  const pulse = 0.5 + 0.5 * Math.sin(k * 14);
  c.save(); c.strokeStyle = `rgba(255,70,110,${0.5 + 0.4 * pulse})`; c.lineWidth = 6; c.beginPath(); c.roundRect(x0, y0, x1 - x0, y1 - y0, 26 * m.s); c.stroke(); c.restore();
}; }
function vibrate(t, lt, a, b) { return lt > a && lt < b ? shake(t, 9, 70, 2) : [0, 0]; }

// ===================== COLD OPEN: день тоя =====================
function brideArms(P, lt, buzz) { // невеста держит телефон у груди
  return (c) => {
    const [vx, vy] = buzz;
    limb(c, [-120, 70], [-150, 330], [-40, 380], LACE, { w0: 74, w1: 62, w2: 50, outline: 'rgba(120,100,100,0.4)' });
    limb(c, [120, 70], [150, 330], [50, 390], LACE, { w0: 74, w1: 62, w2: 50, outline: 'rgba(120,100,100,0.4)' });
    phone(c, 10 + vx, 300 + vy, 0.36, 0, -0.08, (cc, w, h) => { if (lt > 1.2) admResp('adm_resp_day', 0)(cc, w, h); else { cc.fillStyle = '#0c0c10'; cc.beginPath(); cc.roundRect(0, 0, w, h, 40); cc.fill(); } });
    handF(c, 40, 470, 1.0, P, -0.1, 'phone', -1);
    handF(c, -40, 420, 0.95, P, 0.5, 'hold', 1);
  };
}
function sHall(ctx, t, lt) {
  ctx.save(); hand_held(ctx, t, 2.5); cam(ctx, W / 2, H * 0.42, 1.02 + lt * 0.035);
  bg('hall', 7, weddingHall, t);
  const P = A.bride(), buzz = vibrate(t, lt, 1.2, 1.65);
  const alarm = easeOut(range(lt, 1.25, 1.6));
  const h = A.bride({ t, smile: lerp(0.35, 0, alarm), worry: alarm * 0.6, eyeOpen: blink(lt, 1, 2.3) * 0.88, look: [0.15, 0.75], turn: 0.25, browRaise: alarm * 0.4 });
  drawChar2(ctx, 560, 1210, 1.32, bodyBride, P, h, 0.05, { arms: brideArms(P, lt, buzz) });
  if (lt > 1.2) glow(ctx, 560, 1560, 260, 'rgba(160,220,255,0.35)', 0.5 + 0.3 * Math.sin(lt * 30));
  ctx.restore();
  bokeh(ctx, t, 16, 4);
  capTitle(ctx, 'ТОЙ КҮНҮ · 17:40', clamp(lt * 3) * (1 - range(lt, 1.35, 1.65)), 190);
}
function sChat(ctx, t, lt) {
  ctx.save(); hand_held(ctx, t, 3); cam(ctx, W / 2, H * 0.5, 1.0 + lt * 0.05);
  bg('hall2', 16, weddingHall, t);
  ctx.fillStyle = 'rgba(20,10,5,0.35)'; ctx.fillRect(0, 0, W, H);
  const P = A.bride();
  limb(ctx, [1250, 2200], [900, 1900], [720, 1660], LACE, { w0: 200, w1: 170, w2: 130 });
  phone(ctx, 540, 900, 1.42, lt, -0.03, admResp('adm_resp_day', range(lt, 0.5, 1.8)));
  handF(ctx, 720, 1640, 2.6, P, -0.25, 'phone', -1);
  ctx.restore();
  bokeh(ctx, t, 12, 9, '255,200,130', 1.4);
  pill(ctx, 'Жаңы жооп · Айпери', W / 2, 170, range(lt, 0.15, 0.5), '#e0457a');
}

function sBrideCU(ctx, t, lt) {
  const beat = Math.max(0, Math.sin((t - 3.7) * Math.PI * 2 * 1.4)) ** 8;
  ctx.save(); cam(ctx, W / 2, H * 0.45, 1.0 + lt * 0.05 + beat * 0.012);
  bg('hall3', 18, weddingHall, t);
  const P = A.bride(), sp = lip('aidana', t);
  const h = A.bride({ t, mOpen: sp * 0.75, worry: 1, browRaise: 0.35, wide: 0.25, eyeOpen: blink(lt, 2, 2.9), tears: clamp(lt / 2), look: [-0.1, 0.1], turn: 0.12, smile: -0.25, blush: 0.5, rim: { x: 1, y: -0.4, c: 'rgba(255,190,120,0.9)' } });
  drawChar2(ctx, 540, 1420, 2.55, bodyBride, P, h, 0.02 + Math.sin(lt * 0.8) * 0.01);
  // слеза
  const tk = range(lt, 1.6, 2.7); if (tk > 0) { ctx.fillStyle = 'rgba(200,230,255,0.85)'; const ty = 1050 + easeInOut(tk) * 150; blob(ctx, [[640, ty - 16], [650, ty + 4], [640, ty + 14], [630, ty + 4]], 'rgba(210,235,255,0.85)'); }
  ctx.restore();
  bokeh(ctx, t, 14, 21, '255,200,130', 1.3);
}
function sTitle(ctx, t, lt) {
  ctx.fillStyle = '#07050a'; ctx.fillRect(0, 0, W, H);
  dust(ctx, t, 0, 0, W, H, 60, 3);
  const a = clamp(lt * 3) * (1 - range(lt, 1.85, 2.1));
  const pop = 1 + (1 - easeOut(range(lt, 0, 0.5))) * 0.25;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(W / 2, H * 0.43); ctx.scale(pop, pop);
  ctx.font = '900 150px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(255,180,80,0.8)'; ctx.shadowBlur = 50; ctx.fillStyle = lg(ctx, 0, -70, 0, 70, [[0, '#fff2c8'], [0.5, '#f0c050'], [1, '#b07820']]); ctx.fillText('ЧАКЫРУУ', 0, 0);
  ctx.shadowBlur = 0; ctx.font = '800 50px Montserrat'; ctx.fillStyle = '#f4ecdc'; ctx.fillText('1-бөлүм', 0, 120);
  ctx.restore();
  const txt = '3 КҮН МУРУН', n = Math.floor(range(lt, 0.7, 1.3) * txt.length);
  if (n > 0) { ctx.save(); ctx.globalAlpha = a; ctx.font = '800 54px Montserrat'; ctx.textAlign = 'center'; ctx.fillStyle = '#ffffff'; ctx.fillText(txt.slice(0, n) + (lt < 1.5 && Math.floor(lt * 6) % 2 ? '|' : ''), W / 2, H * 0.6); ctx.restore(); }
}

// ===================== ОФИС ДОСА =====================
function dosSeated(ctx, t, lt, x, y, s, head, arms) { const P = A.dos(); drawChar2(ctx, x, y, s, bodyDos, P, A.dos(Object.assign({ t }, head)), head.rot || 0, { arms: arms && arms(P) }); }
function door(ctx, x, open) { // дверь (слева), open 0..1
  ctx.fillStyle = '#3a2414'; ctx.fillRect(x - 24, 380, 268, 1300);
  ctx.fillStyle = lg(ctx, 0, 400, 0, 1680, [[0, '#fff2d8'], [1, '#e8c898']]); ctx.fillRect(x, 400, 220, 1280);
  glow(ctx, x + 110, 900, 400, 'rgba(255,230,180,0.4)', open);
  const w = 220 * (1 - open * 0.85);
  ctx.fillStyle = lg(ctx, x, 0, x + w, 0, [[0, '#8a5a34'], [1, '#6a4024']]); ctx.fillRect(x, 400, w, 1280);
  ellipse(ctx, x + w - 28, 1050, 12, 12, '#d8b060');
}
function sBurst(ctx, t, lt) {
  const bang = range(lt, 0.0, 0.15);
  ctx.save(); const [sx, sy] = shake(t, lt < 0.4 ? 14 * (1 - lt / 0.4) : 2, 22, 1); ctx.translate(sx, sy); cam(ctx, W / 2, H * 0.45, 1.04 + lt * 0.02);
  bg('office', 3, (x, t) => { office(x, t, { winX: 640, shelfX: 270, plantX: 1010 }); door(x, 10, easeOut(bang)); }, t);
  // Дос за столом справа
  const sp = lip('dos', t);
  dosSeated(ctx, t, lt, 800, 1170, 1.08, { mOpen: sp, smile: lt < 0.6 ? 0.1 : 0.3, browRaise: lt < 1 ? 0.8 : 0.3, wide: lt < 0.8 ? 0.4 : 0, eyeOpen: blink(lt, 3, 3), look: [-0.7, 0], turn: -0.35 },
    (P) => (c) => { limb(c, [-152, 70], [-200, 330], [-60, 420], SHIRT, { cuff: '#ffffff' }); limb(c, [152, 70], [190, 330], [80, 430], SHIRT, { cuff: '#ffffff' }); handF(c, -60, 430, 1.05, P, 1.3, 'fist', 1); handF(c, 80, 440, 1.05, P, -1.3, 'fist', -1); });
  desk(ctx, 1500, t); laptopBack(ctx, 780, 1520, 0.62); coffee(ctx, 1000, 1560, 0.8, t);
  // Азамат врывается
  const ent = easeOut(range(lt, 0.05, 0.6)), P = A.az(), sa = lip('azamat', t);
  const plead = smooth(range(lt, 0.7, 1.0)), wave = Math.sin(lt * 7) * 0.12 * (speaking('azamat', t) ? 1 : 0);
  const h = A.az({ t, mOpen: sa * 0.95 + 0.1, worry: 1, browRaise: 0.9, wide: 0.5, sweat: true, eyeOpen: blink(lt, 2, 2.5), look: [0.6, 0], turn: 0.3, bob: Math.sin(lt * 14) * 4 * (1 - ent) });
  drawChar2(ctx, lerp(-260, 330, ent), 1180 + Math.sin(lt * 9) * 6 * (1 - plead * 0.5), 1.25, bodyAzamat, P, h, 0.04 + wave * 0.3, {
    arms: (c) => {
      const hx = lerp(-150, -240, plead), hy = lerp(440, 120, plead);
      limb(c, [-150, 70], [-260, 280], [hx, hy], SUIT, { cuff: '#f4f2f6' }); limb(c, [150, 70], [270, 260], [lerp(150, 250, plead), lerp(440, 100, plead)], SUIT, { cuff: '#f4f2f6' });
      handF(c, hx, hy, 1.1, P, -0.4 + wave, 'open', 1, 1); handF(c, lerp(150, 250, plead), lerp(440, 100, plead), 1.1, P, 0.4 - wave, 'open', -1, 1);
    },
  });
  ctx.restore();
  if (lt < 0.12) { ctx.fillStyle = `rgba(255,250,240,${(0.12 - lt) * 4})`; ctx.fillRect(0, 0, W, H); }
}
function sDosCalm(ctx, t, lt) {
  ctx.save(); hand_held(ctx, t, 2); cam(ctx, W / 2, H * 0.42, 1.03 + lt * 0.025);
  bg('office2', 9, (x, t) => office(x, t, { winX: 560, shelfX: 20 }), t);
  const sp = lip('dos', t), calm = smooth(range(lt, 0, 0.4)) * (1 - smooth(range(lt, 2.2, 2.7)));
  const pointK = smooth(range(lt, 2.4, 3.0));
  dosSeated(ctx, t, lt, 560, 1220, 1.55, { mOpen: sp * 0.85, smile: 0.55, browRaise: 0.25, eyeOpen: blink(lt, 1, 2.8), look: [-0.35, -0.05], turn: -0.15, bob: Math.sin(t * 5) * 2 * (speaking('dos', t) ? 1 : 0), rim: { x: 1, y: -0.3, c: 'rgba(255,235,200,0.9)' } },
    (P) => (c) => {
      limb(c, [152, 70], [210, 330], [100, 440], SHIRT, { cuff: '#fff' }); handF(c, 100, 450, 1.05, P, -1.2, 'fist', -1);
      const hx = lerp(-260, -150, pointK), hy = lerp(80, 300, pointK) + Math.sin(t * 3) * 6 * calm;
      limb(c, [-152, 70], [-250, 300], [hx, hy], SHIRT, { cuff: '#fff' }); handF(c, hx, hy, 1.12, P, lerp(-0.2, -1.6, pointK), 'open', 1, 0.6);
    });
  desk(ctx, 1640, t); coffee(ctx, 880, 1700, 1.0, t); laptopBack(ctx, 300, 1690, 0.75);
  ctx.restore();
  // плечо Азамата на переднем плане (размытое)
  const [c, x] = layer('ots'); x.fillStyle = '#1a2246'; x.beginPath(); blobPath(x, [[-120, 1200], [120, 1150], [260, 1300], [300, 2000], [-120, 2000]]); x.fill(); x.fillStyle = '#141010'; x.beginPath(); blobPath(x, [[-60, 980], [120, 900], [200, 1060], [140, 1180], [-60, 1200]]); x.fill(); drawBlurred(ctx, c, 26, 0.95);
}
function sShowLaptop(ctx, t, lt) { // Дос в админке: «Жаңы чакыруу» -> «Чакыруу түзүү»
  ctx.save(); hand_held(ctx, t, 2); cam(ctx, W / 2, H * 0.5, 1.0 + lt * 0.03);
  bg('office3', 18, (x, t) => office(x, t, {}), t);
  const P = A.dos();
  limb(ctx, [1250, 2300], [960, 1950], [780, 1660], SHIRT, { w0: 200, w1: 170, w2: 130, cuff: '#fff' });
  const sw = easeInOut(range(lt, 1.75, 2.2));
  phone(ctx, 540, 940, 1.36, 0, 0.03, (c, w, h) => {
    const typed = 'Нурлан байке', n = Math.floor(range(lt, 0.1, 0.9) * typed.length);
    c.save(); c.translate(-sw * w, 0);
    const m = shotAt(c, w, h, 'adm_new', 400, 820, 1.0);
    if (m) {
      // поле ввода: печатаем имя поверх скриншота
      const [ix, iy] = m.p(66, 760), [ix2, iy2] = m.p(734, 846);
      c.fillStyle = '#ffffff'; c.fillRect(ix + 6, iy + 6, ix2 - ix - 12, iy2 - iy - 12);
      c.fillStyle = '#1a1a22'; c.font = `500 ${30 * m.s / 0.62}px Montserrat`; c.textBaseline = 'middle';
      c.fillText(typed.slice(0, n) + (Math.floor(lt * 4) % 2 && n < typed.length + 1 ? '|' : ''), ix + 26, (iy + iy2) / 2);
      const [bx, by] = m.p(400, 1170); tapFx(c, bx, by, range(lt, 1.05, 1.5), '90,110,220');
      if (lt > 1.2) { // тост «шилтеме даяр»
        const k = easeOut(range(lt, 1.2, 1.45)); c.save(); c.globalAlpha = k; c.fillStyle = '#1f6b4c'; c.beginPath(); c.roundRect(w * 0.08, h * 0.86 - (1 - k) * 30, w * 0.84, h * 0.07, 22); c.fill();
        c.fillStyle = '#fff'; c.font = `800 ${w * 0.045}px Montserrat`; c.textAlign = 'center'; c.fillText('✓ Жеке шилтеме даяр', w / 2, h * 0.895 - (1 - k) * 30); c.restore();
      }
    }
    c.translate(w, 0); shotAt(c, w, h, 'tpl_env_nurlan', 400, 600, 1.0);
    c.restore();
  });
  handF(ctx, 780, 1650, 2.6, P, -0.2, 'phone', -1);
  ctx.restore();
  pill(ctx, 'Ар бир коноктун аты', W / 2, 250, range(lt, 0.3, 0.7));
  pill(ctx, 'Жеке шилтеме — 1 баскыч', W / 2, 360, range(lt, 1.25, 1.65), '#4a5bd0');
}

function sShowPhone(ctx, t, lt) { // шаблон глазами гостя: конверт -> имена -> карта/таймер -> анкета
  ctx.save(); hand_held(ctx, t, 2); cam(ctx, W / 2, H * 0.5, 1.0 + lt * 0.03);
  bg('office4', 18, (x, t) => office(x, t, {}), t);
  const P = A.dos();
  limb(ctx, [1250, 2300], [960, 1950], [780, 1660], SHIRT, { w0: 200, w1: 170, w2: 130, cuff: '#fff' });
  const seq = [[0.0, 'tpl_env_nurlan', 400, 600, 400, 600], [0.7, 'tpl_names', 400, 500, 400, 700], [1.35, 'tpl_venue', 400, 500, 400, 900], [2.3, 'tpl_rsvp', 400, 700, 400, 760]];
  phone(ctx, 540, 940, 1.36, 0, 0.03, (c, w, h) => {
    let i = seq.length - 1; while (i > 0 && lt < seq[i][0]) i--;
    const [st, n, x0, y0, x1, y1] = seq[i], en = (seq[i + 1] || [3.8])[0], k = range(lt, st, en);
    if (i > 0) { const pv = seq[i - 1]; shotAt(c, w, h, pv[1], pv[4], pv[5]); }
    const f = easeOut(range(lt, st, st + 0.25)); c.save(); c.translate(0, (1 - f) * h * 0.25); c.globalAlpha = i > 0 ? f : 1;
    const m = shotAt(c, w, h, n, lerp(x0, x1, k), lerp(y0, y1, easeInOut(k)));
    c.restore();
    if (n === 'tpl_rsvp' && m) { const [bx, by] = m.p(270, 667); tapFx(c, bx, by, range(lt, 2.9, 3.4), '200,90,130'); }
    if (n === 'tpl_venue' && m) { const [bx, by] = m.p(400, 440); tapFx(c, bx, by, range(lt, 1.7, 2.1), '200,90,130'); }
  });
  handF(ctx, 780, 1650, 2.6, P, -0.2, 'phone', -1);
  ctx.restore();
  pill(ctx, 'Тойкананын картасы', W / 2, 250, range(lt, 1.4, 1.8));
  pill(ctx, 'Тойго чейинки таймер', W / 2, 360, range(lt, 1.7, 2.1));
  pill(ctx, '«Келем» деген жооп — дароо', W / 2, 470, range(lt, 2.5, 2.9), '#3ac27a');
}

function sList(ctx, t, lt) { // список гостей в админке — и в конце «Айпери»
  const stop = easeOut(range(lt, 0, 1.1)), zoom = easeInOut(range(lt, 1.1, 1.5));
  ctx.save(); cam(ctx, W / 2, 1000, 1.0 + zoom * 0.35);
  bg('office5', 16, (x, t) => office(x, t, {}), t);
  limb(ctx, [1250, 2300], [960, 1950], [780, 1660], SHIRT, { w0: 200, w1: 170, w2: 130, cuff: '#fff' });
  phone(ctx, 540, 940, 1.36, 0, 0.02, (c, w, h) => {
    const m = shotAt(c, w, h, 'adm_list', 400, lerp(300, 1200, stop), 1.12);
    if (m) { const [x, y] = m.p(400, 1336); ringFx(c, x, y, w * 0.5, 0.075 * h, range(lt, 1.15, 1.6)); }
  });
  handF(ctx, 780, 1650, 2.6, A.dos(), -0.2, 'phone', -1);
  ctx.restore();
  if (lt > 1.1 && lt < 1.25) { ctx.fillStyle = `rgba(255,255,255,${(1.25 - lt) * 3})`; ctx.fillRect(0, 0, W, H); }
}

function sDosSus(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.12 + lt * 0.06);
  bg('office6', 12, (x, t) => office(x, t, {}), t);
  ctx.fillStyle = 'rgba(10,20,50,0.25)'; ctx.fillRect(0, 0, W, H);
  const sp = lip('dos', t), turn = lerp(0, -0.45, smooth(range(lt, 1.3, 1.8)));
  dosSeated(ctx, t, lt, 540, 1300, 1.75, { mOpen: sp * 0.8, smile: -0.15, browL: 0.7, browR: -0.1, anger: 0.25, eyeOpen: blink(lt, 1, 3.2) * 0.85, look: [lerp(0, -0.8, smooth(range(lt, 1.3, 1.8))), 0.35], turn, rim: { x: -1, y: 0.4, c: 'rgba(140,190,255,0.9)' } });
  keyLight(ctx, 540, 1500, 700, 'rgba(120,170,255,1)', 0.6);
  ctx.restore();
}
function sAzPale(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.1 + lt * 0.035, 0.035);
  bg('office7', 12, (x, t) => office(x, t, { winX: 0, shelfX: 640 }), t);
  const P = A.az(), sp = lip('azamat', t), back = smooth(range(lt, 1.5, 2.0));
  const h = A.az({ t, mOpen: sp * 0.8, worry: 1, browRaise: 0.6, wide: 0.35, sweat: true, eyeOpen: blink(lt, 3, 2.4), look: [lerp(0.4, -0.3, back), lerp(0.6, 0, back)], turn: lerp(0.2, -0.2, back), smile: -0.4 });
  drawChar2(ctx, 540, 1290, 1.7, bodyAzamat, P, h, -0.03, {
    arms: (c) => { limb(c, [-150, 70], [-190, 340], [-120, 520], SUIT, { cuff: '#f4f2f6' }); limb(c, [150, 70], [190, 340], [130, 520], SUIT, { cuff: '#f4f2f6' }); },
  });
  ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgba(128,128,128,0.35)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.restore();
}
function sSend(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, 900, 1.15 - lt * 0.05);
  bg('office8', 14, (x, t) => office(x, t, {}), t);
  ctx.fillStyle = 'rgba(10,15,40,0.3)'; ctx.fillRect(0, 0, W, H);
  desk(ctx, 1250, t);
  const k = range(lt, 0.15, 1.7);
  laptopFront(ctx, 540, 960, 1.0, (c, w, h) => sendScreen(c, w, h, k));
  // конверты улетают
  const r = rng(14);
  for (let i = 0; i < 26; i++) { const st = 0.2 + i * 0.055, q = range(lt, st, st + 0.9); if (q <= 0 || q >= 1) continue; const x0 = 540 + (r() - 0.5) * 500, x = x0 + (r() - 0.5) * 500 * q, y = 900 - q * 1100; ctx.save(); ctx.translate(x, y); ctx.rotate((r() - 0.5) * 1.2 + q * 2); ctx.globalAlpha = 1 - q; rrect(ctx, -34, -22, 68, 44, 6); ctx.fillStyle = '#fff4f6'; ctx.fill(); ctx.strokeStyle = '#e8a0b0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-34, -22); ctx.lineTo(0, 4); ctx.lineTo(34, -22); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function sTwoShot(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.45, 1.0 + lt * 0.03);
  bg('office9', 5, (x, t) => office(x, t, { winX: 600, shelfX: 20, plantX: 2000 }), t);
  const Pa = A.az(), sa = lip('azamat', t);
  drawChar2(ctx, 300, 1150, 1.1, bodyAzamat, Pa, A.az({ t, mOpen: sa, worry: 1, browRaise: 0.6, eyeOpen: blink(lt, 1, 2.2) * 0.9, look: [0.5, 0.6], turn: 0.3, smile: -0.5 }), 0.06, {
    arms: (c) => { limb(c, [-150, 70], [-250, -80], [-110, -240], SUIT, { cuff: '#f4f2f6' }); limb(c, [150, 70], [260, -70], [110, -250], SUIT, { cuff: '#f4f2f6' }); },
    front: (c) => { handF(c, -110, -230, 1.05, Pa, -2.6, 'open', 1, 0.3); handF(c, 110, -240, 1.05, Pa, 2.6, 'open', -1, 0.3); },
  });
  const sp = lip('dos', t);
  dosSeated(ctx, t, lt, 790, 1230, 1.1, { mOpen: sp * 0.8, worry: 0.7, browRaise: 0.3, smile: -0.35, eyeOpen: blink(lt, 2, 2.7), look: [-0.2, 0.7], turn: -0.25 },
    (P) => (c) => { limb(c, [-152, 70], [-210, 320], [-70, 200], SHIRT, { cuff: '#fff' }); handF(c, -60, 190, 1.05, P, -0.3, 'fist', 1); });
  desk(ctx, 1520, t); laptopBack(ctx, 640, 1540, 0.6, '255,150,190'); coffee(ctx, 980, 1580, 0.8, t);
  ctx.restore();
  capTitle(ctx, 'ОШОЛ ЭЛЕ КЕЧ', clamp(lt * 3) * (1 - range(lt, 1.6, 1.9)), 190);
}

// ===================== НОЧЬ =====================
function bedAzamat(ctx, t, lt, x, y, s, head, armsFn) {
  const P = A.az();
  drawChar2(ctx, x, y, s, bodyAzamatTee, P, A.az(Object.assign({ t }, head)), head.rot || 0, { arms: armsFn && armsFn(P) });
  // одеяло
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = lg(ctx, 0, 320, 0, 700, [[0, '#2a3270'], [1, '#141838']]); ctx.beginPath(); blobPath(ctx, [[-700, 360], [-200, 300], [200, 330], [700, 300], [700, 900], [-700, 900]]); ctx.fill();
  ctx.strokeStyle = 'rgba(140,160,255,0.15)'; ctx.lineWidth = 8; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 150, 340); ctx.quadraticCurveTo(i * 170 + 40, 520, i * 190, 800); ctx.stroke(); }
  ctx.restore();
}
function teeArm(c, P, sh, el, wr) { limb(c, sh, el, wr, P.skin, { outline: P.skinDeep, w0: 78, w1: 66, w2: 56 }); c.fillStyle = '#4a5058'; capsule(c, sh, [lerp(sh[0], el[0], 0.45), lerp(sh[1], el[1], 0.45)], 96, 84); }
function sBedroom(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.45, 1.0 + lt * 0.04);
  bg('bed', 3, (x, t) => bedroomNight(x, t, {}), t);
  const lit = lt > 0.8, buzz = vibrate(t, lt, 0.8, 1.4), lift = easeOut(range(lt, 0.95, 1.5));
  bedAzamat(ctx, t, lt, 600, 1320, 1.2, { eyeOpen: lt < 0.8 ? 0.55 + 0.1 * Math.sin(lt * 2) : 1, worry: 0.5, look: lit ? [-0.6, 0.5] : [0, -0.3], turn: lit ? -0.3 : 0, wide: lit ? 0.3 : 0, rim: lit ? { x: -1, y: 0.5, c: 'rgba(140,190,255,0.9)' } : null },
    (P) => (c) => { teeArm(c, P, [-140, 70], [-200, 320], [lerp(-230, -120, lift), lerp(380, 150, lift)]); handF(c, lerp(-230, -120, lift), lerp(380, 150, lift), 1.0, P, -0.2, 'phone', 1); });
  // телефон на тумбочке / в руке
  const px = lerp(250, 600 - 120 * 1.2, lift) + buzz[0], py = lerp(1360, 1320 + 150 * 1.2 - 140, lift) + buzz[1];
  phone(ctx, px, py, 0.2, 0, lerp(1.5, 0.1, lift), (c, w, h) => { c.fillStyle = lit ? '#6a7ad8' : '#05060c'; c.beginPath(); c.roundRect(0, 0, w, h, 40); c.fill(); });
  if (lit) glow(ctx, px, py, 420, 'rgba(120,170,255,0.6)', 0.8);
  ctx.restore();
}
function sLock(ctx, t, lt) { // уведомление -> разблокировка -> «Жооптор» в админке
  ctx.save(); const [tx, ty] = shake(t, 4, 3, 7); ctx.translate(tx, ty); cam(ctx, W / 2, H * 0.48, 1.0 + lt * 0.04);
  bg('bed2', 20, (x, t) => bedroomNight(x, t, { clock: false }), t);
  const P = A.az(), u = easeInOut(range(lt, 1.35, 1.7));
  phone(ctx, 540, 930, 1.42, 0, 0.02, (c, w, h) => {
    admResp('adm_resp_night', range(lt, 1.6, 2.6))(c, w, h);
    if (u < 1) { c.save(); c.translate(0, -u * h); lockScreen(c, w, h, t, range(lt, 0.25, 0.6)); c.restore(); }
  });
  handF(ctx, 760, 1650, 2.6, P, -0.2, 'phone', -1);
  glow(ctx, 540, 900, 900, 'rgba(120,160,255,0.25)');
  ctx.restore();
}

function sAzWhisper(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.0 + lt * 0.04);
  bg('bed3', 10, (x, t) => { bedroomNight(x, t, { clock: false }); const k = smooth(range(lt, 1.2, 1.9)); if (k > 0) { x.save(); x.globalCompositeOperation = 'lighter'; x.fillStyle = `rgba(255,180,90,${0.55 * k})`; x.beginPath(); x.moveTo(820, 0); x.lineTo(820 + 60 * k, 0); x.lineTo(1100, H); x.lineTo(900, H); x.fill(); x.restore(); } }, t);
  const P = A.az(), sp = lip('azamat', t);
  const h = A.az({ t, mOpen: sp * 0.6, wide: 0.6, worry: 0.9, browRaise: 0.8, eyeOpen: 1, look: [0, 0.75], smile: -0.3, rim: { x: 0, y: 1, c: 'rgba(120,170,255,1)' } });
  drawChar2(ctx, 520, 1400, 2.3, bodyAzamatTee, P, h, 0.0);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = lg(ctx, 0, 300, 0, 1300, [[0, 'rgba(20,25,60,0.9)'], [1, 'rgba(255,255,255,1)']]); ctx.fillRect(0, 0, W, H); ctx.restore();
  keyLight(ctx, 520, 1500, 800, 'rgba(140,180,255,1)', 0.7);
  ctx.restore();
}
function sDoor(ctx, t, lt) {
  const op = easeInOut(range(lt, 0.0, 1.0));
  ctx.save(); cam(ctx, 800, 900, 1.0 + easeInOut(range(lt, 0.4, 2.1)) * 0.22);
  bg('door2', 2, (x, t) => {
    bedroomNight(x, t, { clockX: -400 });
    // дверь справа: свет из коридора
    x.fillStyle = '#05060e'; x.fillRect(700, 300, 330, 1250);
    x.fillStyle = lg(x, 0, 300, 0, 1550, [[0, '#ffcf8a'], [1, '#e89a50']]); x.fillRect(700, 300, 330 * op, 1250);
    x.save(); x.globalCompositeOperation = 'lighter'; x.fillStyle = `rgba(255,170,80,${0.35 * op})`; x.beginPath(); x.moveTo(700, 1550); x.lineTo(700 + 330 * op, 1550); x.lineTo(1300, H); x.lineTo(200, H); x.fill(); x.restore();
    x.fillStyle = '#1a1420'; x.beginPath(); x.moveTo(700 + 330 * op, 300); x.lineTo(1030, 260); x.lineTo(1030, 1600); x.lineTo(700 + 330 * op, 1550); x.fill();
  }, t);
  // силуэт Айданы в проёме
  const P = A.aid(), sa = lip('aidana', t);
  if (op > 0.3) {
    ctx.save(); ctx.filter = 'brightness(0.25) saturate(0.6)'; ctx.globalAlpha = clamp((op - 0.3) * 2);
    drawChar2(ctx, 860, 1060, 0.82, bodyAidanaHome, P, A.aid({ t, mOpen: sa * 0.7, anger: 0.5, eyeOpen: 0.8, look: [-0.6, 0.1], turn: -0.3 }), -0.03, { arms: (c) => { limb(c, [-126, 70], [-170, 330], [60, 300], '#9a7076'); limb(c, [126, 70], [170, 320], [-50, 330], '#9a7076'); } });
    ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, 860, 800, 260, 'rgba(255,170,90,0.35)'); ctx.restore();
  }
  // Азамат на переднем плане слева (тёмный силуэт, светится телефоном)
  const turn = smooth(range(lt, 0.6, 1.1));
  bedAzamat(ctx, t, lt, 230, 1500, 1.35, { eyeOpen: 1, wide: 0.5, worry: 0.8, browRaise: 0.6, look: [lerp(0, 0.9, turn), lerp(0.6, -0.1, turn)], turn: lerp(-0.1, 0.55, turn), rim: { x: 1, y: 0, c: 'rgba(255,170,90,0.7)' } });
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(70,80,140,0.55)'; ctx.fillRect(0, 0, 520, H); ctx.restore();
  ctx.restore();
}
function sAidanaCold(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.42, 1.05 + lt * 0.05);
  ctx.fillStyle = '#05050c'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lg(ctx, 0, 0, W, 0, [[0, 'rgba(0,0,0,0)'], [0.6, 'rgba(255,170,80,0.25)'], [1, 'rgba(255,190,110,0.75)']]); ctx.fillRect(0, 0, W, H); ctx.restore();
  const P = A.aid(), sa = lip('aidana', t);
  const h = A.aid({ t, mOpen: sa * 0.8, anger: 0.55, worry: 0.35, eyeOpen: blink(lt, 1, 4) * 0.85, look: [0, 0], tears: 0.8, smile: -0.35, turn: 0.1, rim: { x: 1, y: -0.3, c: 'rgba(255,180,100,1)' } });
  drawChar2(ctx, 540, 1400, 2.2, bodyAidanaHome, P, h, 0.0);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = lg(ctx, 0, 0, W, 0, [[0, 'rgba(40,40,90,1)'], [0.55, 'rgba(160,150,190,1)'], [1, 'rgba(255,255,255,1)']]); ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.restore();
}
function sAzFreeze(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, 780, 1.0 + easeIn2(range(lt, 0, 1.3)) * 0.5);
  ctx.fillStyle = '#05060e'; ctx.fillRect(0, 0, W, H);
  const P = A.az();
  const h = A.az({ t, wide: 1, worry: 1, browRaise: 1, eyeOpen: 1, look: [0.15, 0], mOpen: 0.15, ooh: 0.6, sweat: true, rim: { x: 1, y: 0, c: 'rgba(255,170,90,0.9)' } });
  drawChar2(ctx, 540, 1600, 3.7, bodyAzamatTee, P, h, 0);
  keyLight(ctx, 540, 1100, 900, 'rgba(130,170,255,1)', 0.6);
  ctx.restore();
  const bk = range(lt, 1.25, 1.45); if (bk > 0) { ctx.fillStyle = `rgba(0,0,0,${bk})`; ctx.fillRect(0, 0, W, H); }
}
function easeIn2(k) { return k * k; }
function sDosNight(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.42, 1.0 + lt * 0.07);
  bg('onight', 7, (x, t) => office(x, t, { night: true, neon: 0.7 }), t);
  const sp = lip('dos', t), lean = smooth(range(lt, 0.4, 1.6));
  dosSeated(ctx, t, lt, 540, 1300 - lean * 40, 1.5 + lean * 0.15, { mOpen: sp * 0.75, anger: 0.4, browL: 0.5, worry: 0.2, eyeOpen: blink(lt, 2, 3.5) * lerp(1, 0.7, lean), look: [0, 0.55], rim: { x: 0, y: 1, c: 'rgba(140,190,255,1)' }, smile: -0.2 },
    (P) => (c) => { limb(c, [-152, 70], [-220, 360], [-90, 470], SHIRT, { cuff: '#fff' }); limb(c, [152, 70], [220, 360], [90, 470], SHIRT, { cuff: '#fff' }); });
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = lg(ctx, 0, 200, 0, 1500, [[0, 'rgba(30,35,80,1)'], [1, 'rgba(230,235,255,1)']]); ctx.fillRect(0, 0, W, H); ctx.restore();
  keyLight(ctx, 540, 1550, 800, 'rgba(140,180,255,1)', 0.75);
  desk(ctx, 1640, t, { night: true }); laptopBack(ctx, 540, 1720, 0.85, '140,180,255');
  ctx.restore();
  capTitle(ctx, 'ОШОЛ ЭЛЕ ТҮНҮ', clamp((lt - 0.1) * 3) * (1 - range(lt, 1.4, 1.7)), 190);
}
function sLog(ctx, t, lt) {
  const z = easeInOut(range(lt, 0, 2.0));
  ctx.save(); cam(ctx, 840, 1180, 1.0 + z * 0.9);
  ctx.fillStyle = '#05060e'; ctx.fillRect(0, 0, W, H);
  laptopFront(ctx, 540, 960, 1.0, (c, w, h) => logScreen(c, w, h, t, lt > 0.7 ? 'А' : ''));
  ctx.restore();
  // глитч
  const g = range(lt, 1.55, 2.0);
  if (g > 0) {
    const r = rng(Math.floor(t * 30));
    for (let i = 0; i < 10; i++) { const y = r() * H, hh = 10 + r() * 60, dx = (r() - 0.5) * 120 * g; ctx.drawImage(cv, 0, y, W, hh, dx, y, W, hh); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,0,60,${0.12 * g})`; ctx.fillRect(0, 0, W, H); ctx.restore();
  }
  if (lt > 2.0) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); }
}
function sToBe(ctx, t, lt) {
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const a = clamp((lt - 0.1) * 3) * (1 - range(lt, 2.2, 2.5));
  subtitle(ctx, 'УЛАНДЫСЫ БАР...', H * 0.44, '#ffffff', 84, a, 1 + (1 - easeOut(range(lt, 0.1, 0.5))) * 0.3);
  subtitle(ctx, '2-бөлүм: Аны тизмеге ким кошкон?', H * 0.52, '#ffd83a', 46, clamp((lt - 0.6) * 3) * (1 - range(lt, 2.2, 2.5)));
}
function sCTA(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.5, 1.0 + lt * 0.012);
  bg('cta', 8, (x, t) => office(x, t, { winX: 560, shelfX: 20 }), t);
  const sp = lip('dos', t), waveK = 1 - smooth(range(lt, 1.6, 2.1)), pointK = smooth(range(lt, 5.6, 6.2));
  dosSeated(ctx, t, lt, 540, 1250, 1.45, { mOpen: sp * 0.85, smile: 0.85, browRaise: 0.3, eyeOpen: blink(lt, 1, 2.6), bob: Math.sin(t * 5) * 2 * (speaking('dos', t) ? 1 : 0), rim: { x: 1, y: -0.3, c: 'rgba(255,235,200,0.9)' } },
    (P) => (c) => {
      limb(c, [152, 70], [210, 340], [100, 450], SHIRT, { cuff: '#fff' }); handF(c, 100, 460, 1.05, P, -1.2, 'fist', -1);
      const hx = lerp(lerp(-150, -280, waveK), -210, pointK), hy = lerp(lerp(380, -60, waveK), -120, pointK);
      limb(c, [-152, 70], [lerp(-260, -330, waveK), lerp(300, 120, waveK)], [hx, hy], SHIRT, { cuff: '#fff' });
      handF(c, hx, hy, 1.15, P, waveK > 0.3 ? -0.3 + Math.sin(lt * 10) * 0.3 : lerp(-0.4, -0.2, pointK), 'wave', 1, 0.8);
    });
  desk(ctx, 1650, t); coffee(ctx, 900, 1710, 1.0, t);
  ctx.restore();
  // плашка WhatsApp
  const k = easeOut(range(lt, 2.4, 2.9));
  if (k > 0) {
    const pul = 1 + Math.max(0, Math.sin((lt - 6) * 4)) * 0.03 * (lt > 6 ? 1 : 0);
    ctx.save(); ctx.globalAlpha = k; ctx.translate(W / 2, 300 + (1 - k) * 50); ctx.scale(pul, pul);
    ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14; ctx.fillStyle = 'rgba(255,253,250,0.97)'; ctx.beginPath(); ctx.roundRect(-470, -150, 940, 330, 40); ctx.fill(); ctx.shadowColor = 'transparent';
    waIcon(ctx, -350, -40, 62);
    ctx.textAlign = 'left'; ctx.fillStyle = '#128c4a'; ctx.font = '900 44px Montserrat'; ctx.fillText("WhatsApp'ка жазыңыз", -262, -62);
    ctx.fillStyle = '#1a1a1a'; ctx.font = '900 64px Montserrat'; ctx.fillText(PHONE_WA, -262, 16);
    ctx.textAlign = 'center'; ctx.fillStyle = '#9a4a68'; ctx.font = '800 38px Montserrat'; ctx.fillText('Онлайн чакыруу · 1 күндө даяр', 0, 122);
    ctx.restore();
  }
  if (lt > 6.4) subtitle(ctx, '2-бөлүм жакында', 1560, '#ffd83a', 50, clamp((lt - 6.4) * 3));
}

// ---------- субтитры-караоке ----------
const HL = { azamat: '#7ad8ff', aidana: '#ff9ac0', dos: '#9ff0c8' };
function chunks(l) {
  const parts = l.ky.match(/[^.!?]+[.!?…]*\s*/g).map((s) => s.trim()).filter(Boolean);
  if (parts.length < 2 || l.ky.length < 40) return [{ a: 0, b: 1, ky: l.ky }];
  const tot = parts.reduce((s, p) => s + p.length, 0); let acc = 0;
  return parts.map((p) => { const a = acc / tot; acc += p.length; return { a, b: acc / tot, ky: p }; });
}
function subs(ctx, t) {
  const l = lineAt(t); if (!l) return;
  const k = (t - l.start) / l.dur;
  const cs = chunks(l), c = cs.find((c) => k < c.b) || cs[cs.length - 1];
  const a = clamp((t - l.start + 0.05) / 0.12) * (1 - range(t, l.start + l.dur + 0.4, l.start + l.dur + 0.55));
  const ck = clamp((k - c.a) / (c.b - c.a));
  const size = 56, y = (t >= 18.4 && t < 26.8) || (t >= 39.8 && t < 42.4) || (t >= 1.7 && t < 3.7) ? 1790 : 1590;
  ctx.save(); ctx.globalAlpha = a; ctx.font = `900 ${size}px Montserrat`; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const lines = wrap(ctx, c.ky, W - 120), words = c.ky.split(' ');
  let wi = 0; const tot = c.ky.length; let acc = 0;
  lines.forEach((ln, li) => {
    const yy = y + (li - (lines.length - 1) / 2) * size * 1.25;
    let x = W / 2 - ctx.measureText(ln).width / 2;
    ln.split(' ').forEach((wd) => {
      const ws = acc / tot, we = (acc + wd.length) / tot; acc += wd.length + 1; wi++;
      const on = ck >= ws - 0.02, cur = ck >= ws - 0.02 && ck < we + 0.02;
      const s = cur ? 1.08 : 1, ww = ctx.measureText(wd).width;
      ctx.save(); ctx.translate(x + ww / 2, yy); ctx.scale(s, s);
      ctx.strokeStyle = 'rgba(0,0,0,0.9)'; ctx.lineWidth = 12; ctx.textAlign = 'center'; ctx.strokeText(wd, 0, 0);
      ctx.fillStyle = cur ? HL[l.speaker] || '#ffd83a' : (on ? '#ffffff' : 'rgba(255,255,255,0.78)'); ctx.fillText(wd, 0, 0);
      ctx.restore();
      x += ww + ctx.measureText(' ').width;
    });
  });
  ctx.restore();
}

// ---------- кадр ----------
function bloom(ctx, a) {
  if (a <= 0) return;
  const [c, x] = layer('bloom', 270, 480); x.filter = 'brightness(0.7) contrast(2.2) blur(5px)'; x.drawImage(cv, 0, 0, 270, 480);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a; ctx.drawImage(c, 0, 0, W, H); ctx.restore();
}
function renderFrame(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  let i = S.length - 1; while (i > 0 && t < S[i][0]) i--;
  ctx.save(); S[i][1](ctx, t, t - S[i][0]); ctx.restore();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = GRADE[S[i][2]];
  bloom(ctx, g.bloom);
  post(ctx, t, { vignette: g.vignette, tint: g.tint, grain: 0.08 });
  // склейки: короткий «вздох» затемнения + вспышки на ударных
  S.forEach(([c]) => { const d = t - c; if (c > 0 && d >= 0 && d < 0.1) { ctx.fillStyle = `rgba(0,0,0,${(1 - d / 0.1) * 0.5})`; ctx.fillRect(0, 0, W, H); } });
  [[26.8, 0.25], [47.9, 0.3]].forEach(([c, a]) => { const d = t - c; if (d >= 0 && d < 0.15) { ctx.fillStyle = `rgba(255,255,255,${(1 - d / 0.15) * a})`; ctx.fillRect(0, 0, W, H); } });
  subs(ctx, t);
  const fi = 1 - range(t, 0, 0.35); if (fi > 0) { ctx.fillStyle = `rgba(0,0,0,${fi})`; ctx.fillRect(0, 0, W, H); }
  const fe = range(t, END - 0.5, END); if (fe > 0) { ctx.fillStyle = `rgba(0,0,0,${fe})`; ctx.fillRect(0, 0, W, H); }
}
window.renderFrame = renderFrame;
window.EP_DURATION = END;
