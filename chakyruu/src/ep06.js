// ===== «ЧАКЫРУУ» — 6-бөлүм: «Адашкан таяке» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');

const S = [
  [0.0, sRecap], [9.5, sUrgent], [13.2, sUncleLost], [18.5, sDosMap], [25.8, sUncleHappy],
  [30.9, sRelief], [34.5, sApaWhere], [39.6, sAidanaCall], [43.8, sStudio],
];
const END = 53.7;
const uncleStreet = (x, t) => streetBg(x, t, 'АК САРАЙ', true);

function sRecap(ctx, t, lt) {
  if (lt < 6.5) {
    splitScreen(ctx, lt, () => {
      bgLayer('r_street', 4, uncleStreet, t);
      const h = charUncle({ t, mOpen: lip('uncle', t) * 0.85, worry: 0.6, browRaise: 0.8, eyeOpen: blink(lt, 1, 2.4), look: [0.4, 0] });
      drawUncle(ctx, 250, 820, 1.35, h, 0.04, { front: (c, P) => phoneAtEar(c, P, 'azamat', 1) });
    }, () => {
      bgLayer('r_room', 6, roomBg, t);
      const P = charAzamat(), fall = easeInOut(range(lt, 2.5, 5.5));
      const h = charAzamat({ t, mOpen: 0.05 + fall * 0.25, smile: lerp(0.6, -0.4, fall), worry: fall, browRaise: lerp(0.4, 1, fall), wide: fall * 0.7, eyeOpen: blink(lt, 2, 2.6), sweat: fall > 0.6, look: [-0.4, -0.1] });
      drawChar2(ctx, 650, 1700, 1.5, bodyAzamat, P, h, -0.04, { front: (c) => phoneAtEar(c, P, 'azamat', -1) });
    });
  } else {
    ctx.save(); const [sx, sy] = shake(t, lt < 6.9 ? 10 : 2, 20); ctx.translate(sx, sy); cam(ctx, W / 2, H * 0.36, 1.25 + (lt - 6.5) * 0.1);
    bgLayer('r_room2', 7, roomBg, t);
    const P = charAzamat(), sp = lip('azamat', t);
    const h = charAzamat({ t, mOpen: sp * 0.8 + 0.1, worry: 1, browRaise: 1, wide: 0.8, eyeOpen: 1, sweat: true, smile: -0.3 });
    drawChar2(ctx, 540, 1260, 1.7, bodyAzamat, P, h, -0.03, { front: (c) => phoneAtEar(c, P, 'azamat', 1) });
    ctx.restore();
  }
  recapChrome(ctx, lt, 9.5);
}
// ---------- Азамат: «чакырууну кайра ачыңыз!» ----------
function sUrgent(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.45, 1.0 + lt * 0.02);
  bgLayer('u_room', 5, roomBg, t);
  const PZ = charAzamat(), PD = charDos(), sz = lip('azamat', t);
  const hZ = charAzamat({ t, mOpen: sz * 0.9 + 0.1, worry: 0.9, browRaise: 0.9, eyeOpen: blink(lt, 1, 2.2), sweat: true, look: [0.4, 0] });
  drawChar2(ctx, 320, 1170, 1.3, bodyAzamat, PZ, hZ, 0.04, { front: (c) => {
    phoneAtEar(c, PZ, 'azamat', 1);
    arm(c, PZ, 'azamat', -1, [-200, 120 + Math.sin(t * 8) * 12], { pose: 'open', hs: 0.95, drot: 0.6 });
  } });
  const hD = charDos({ t, mOpen: 0.05, smile: 0.4, browRaise: 0.5, eyeOpen: blink(lt, 2, 2.6), look: [-0.5, 0] });
  drawChar2(ctx, 800, 1190, 1.25, bodyDos, PD, hD, -0.03, { front: crossArms(PD, 'dos') });
  ctx.restore();
}
// ---------- таяке у «Ак Сарая» смотрит в телефон ----------
function sUncleLost(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.45, 1.0 + lt * 0.02);
  bgLayer('l_street', 3, uncleStreet, t);
  carSide(ctx, 760, 1500, 1.1);
  const sp = lip('uncle', t);
  const h = charUncle({ t, mOpen: sp * 0.85, worry: 0.8, browRaise: 0.9, eyeOpen: lt > 1 ? 0.6 : blink(lt, 1, 2.4), look: [0.1, 0.6] });
  drawUncle(ctx, 360, 1250, 1.35, h, Math.sin(lt * 1.5) * 0.04, { front: (c, P) => phoneInHand(c, P, 'azamat', '#f6eef0', [60, 200], 1.35) });
  // знак вопроса
  ctx.save(); ctx.globalAlpha = range(lt, 2.4, 2.8); ctx.font = '900 150px Montserrat'; ctx.fillStyle = '#f2c94c'; ctx.strokeStyle = '#7a1a2a'; ctx.lineWidth = 14; ctx.lineJoin = 'round'; ctx.textAlign = 'center';
  const qy = 620 + Math.sin(lt * 4) * 10; ctx.strokeText('?', 620, qy); ctx.fillText('?', 620, qy); ctx.restore();
  ctx.restore();
}
// ---------- РЕКЛАМА: «Картадан көрүү» ----------
function sDosMap(ctx, t, lt) {
  const C1 = 1.4, C2 = 4.1; // Дос → экран приглашения → карта
  if (lt < C1) {
    ctx.save(); cam(ctx, W / 2, H * 0.42, 1.05 + lt * 0.03);
    bgLayer('dm_room', 5, roomBg, t);
    const PZ = charAzamat(), PD = charDos(), sp = lip('dos', t);
    const hZ = charAzamat({ t, mOpen: 0.1, worry: 0.6, browRaise: 0.6, eyeOpen: blink(lt, 2, 2.4), look: [0.5, 0.3] });
    drawChar2(ctx, 330, 1190, 1.3, bodyAzamat, PZ, hZ, 0.03, { front: (c) => phoneInHand(c, PZ, 'azamat', '#25d366', [120, 160], 1.3) });
    const hD = charDos({ t, mOpen: sp * 0.85, smile: 0.7, browRaise: 0.4, eyeOpen: blink(lt, 1, 2.6), look: [-0.6, 0.3] });
    drawChar2(ctx, 760, 1180, 1.3, bodyDos, PD, hD, -0.08, { front: (c) => arm(c, PD, 'dos', -1, [-230, 140], { pose: 'open', hs: 1.0, drot: 0.8 }) });
    ctx.restore();
    return;
  }
  const PU = charUncle();
  if (lt < C2) {
    const l2 = lt - C1;
    phoneCloseup(ctx, t, l2, (c, w, hh) => venueScreen(c, w, hh, { swap: 1, tap: range(lt, 3.0, 3.6) }, 300, lerp(1.3, 1.4, range(lt, C1, C2))), PU, SUITC);
    if (l2 < 0.1) { ctx.fillStyle = `rgba(255,255,255,${(0.1 - l2) * 8})`; ctx.fillRect(0, 0, W, H); }
  } else {
    const l3 = lt - C2;
    phoneCloseup(ctx, t, l3, (c, w, hh) => mapScreen(c, w, hh, easeInOut(range(l3, 0.2, 2.4))), PU, SUITC);
    if (l3 < 0.12) { ctx.fillStyle = `rgba(255,255,255,${(0.12 - l3) * 7})`; ctx.fillRect(0, 0, W, H); }
  }
  showTags(ctx, lt, [[1.5, 'Дарек — чакыруунун ичинде', '#5a8af0'], [2.9, '«Картадан көрүү» — бир басуу', '#ff7aa8'], [C2 + 0.3, 'Карта жолду өзү көрсөтөт', '#3ac27a']], 200);
}
// ---------- таяке доволен ----------
function sUncleHappy(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.42, 1.08 + lt * 0.03);
  bgLayer('h_street', 3, uncleStreet, t);
  carSide(ctx, 780, 1500, 1.1);
  const sp = lip('uncle', t), laugh = lt > 0.3 && lt < 1.8;
  const h = charUncle({ t, mOpen: sp * 0.9 + (laugh ? 0.15 : 0), smile: 1, browRaise: 0.5, eyeOpen: laugh ? 0.3 : blink(lt, 1, 2.4), look: [0.2, 0], bob: laugh ? Math.sin(t * 22) * 4 : 0 });
  drawUncle(ctx, 380, 1250, 1.4, h, -0.03, { front: (c, P) => {
    phoneInHand(c, P, 'azamat', '#f1ede4', [60, 200], 1.4);
    arm(c, P, 'azamat', -1, [-240, -200 + Math.sin(t * 8) * 14], { pose: 'wave', hs: 1.05, spread: 0.6 });
  } });
  ctx.restore();
}
function sRelief(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.12 + lt * 0.03);
  bgLayer('rl_room', 6, roomBg, t);
  const P = charAidana(), sp = lip('aidana', t);
  const h = charAidana({ t, mOpen: sp * 0.8, smile: 0.6, worry: 0.2, eyeOpen: lt < 1.5 ? 0.3 : blink(lt, 1, 2.5), look: [0, 0.1], blush: 0.3 });
  drawChar2(ctx, 540, 1230, 1.6, bodyAidana, P, h, 0.02 + Math.sin(lt * 1.2) * 0.02, { front: (c) => {
    arm(c, P, 'aidana', 1, [-30, 250], { pose: 'open', hs: 0.95, drot: -1.2 });
  } });
  ctx.restore();
}
// ---------- апа с костюмом ----------
function suitOnHanger(c, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = '#8a6a3a'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -40); c.quadraticCurveTo(0, -70, 20, -70); c.stroke();
  c.beginPath(); c.moveTo(-120, 0); c.lineTo(0, -40); c.lineTo(120, 0); c.stroke();
  c.fillStyle = SUITC; c.beginPath(); c.moveTo(-120, 0); c.lineTo(120, 0); c.lineTo(110, 300); c.lineTo(-110, 300); c.closePath(); c.fill();
  c.fillStyle = '#f4f2f6'; c.beginPath(); c.moveTo(-40, 0); c.lineTo(40, 0); c.lineTo(0, 140); c.closePath(); c.fill();
  c.fillStyle = '#c0304a'; c.beginPath(); c.moveTo(-10, 10); c.lineTo(10, 10); c.lineTo(14, 120); c.lineTo(0, 140); c.lineTo(-14, 120); c.closePath(); c.fill();
  c.restore();
}
function sApaWhere(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.42, 1.04 + lt * 0.02);
  bgLayer('aw_room', 5, roomBg, t);
  const P = charApa(), sp = lip('apa', t);
  const look = Math.sin(lt * 2.2);
  const h = charApa({ t, mOpen: sp * 0.9, smile: 0.3, browRaise: 0.8, worry: lt > 2 ? 0.5 : 0, eyeOpen: blink(lt, 2, 2.6), look: [look * 0.7, 0] });
  drawChar2(ctx, 420, 1200, 1.5, bodyApa, P, h, look * 0.04, { arms: (c) => arm(c, P, 'apa', -1, [-160, 430], { pose: 'fist' }), front: (c) => {
    suitOnHanger(c, 330, 20, 0.8);
    arm(c, P, 'apa', 1, [340, -40], { pose: 'fist', hs: 1.0 });
  } });
  ctx.restore();
}
// ---------- клиффхэнгер: телефон Азамата выключен ----------
function sAidanaCall(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.38, 1.15 + lt * 0.05);
  bgLayer('ac_room', 6, roomBg, t);
  ctx.fillStyle = 'rgba(60,70,130,0.18)'; ctx.fillRect(0, 0, W, H);
  const P = charAidana(), sp = lip('aidana', t);
  const h = charAidana({ t, mOpen: sp * 0.8, worry: 1, browRaise: 0.9, smile: -0.3, eyeOpen: blink(lt, 2, 2.8), look: [-0.4, 0.1] });
  drawChar2(ctx, 540, 1230, 1.6, bodyAidana, P, h, 0.02, { front: (c) => phoneAtEar(c, P, 'aidana', 1) });
  ctx.restore();
  // плашка вызова
  if (lt > 0.4) {
    const k = easeOut(range(lt, 0.4, 0.8));
    ctx.save(); ctx.globalAlpha = k; ctx.translate(W / 2, 260);
    ctx.fillStyle = 'rgba(20,20,26,0.92)'; ctx.beginPath(); ctx.roundRect(-380, -70, 760, 150, 40); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = '900 46px Montserrat'; ctx.textAlign = 'center'; ctx.fillText('Азамат ❤', 0, -8);
    ctx.fillStyle = '#ff6a6a'; ctx.font = '800 34px Montserrat'; ctx.fillText(lt > 1.6 ? 'Абонент жеткиликсиз' : 'Чалып жатат...', 0, 48);
    ctx.restore();
  }
  if (lt > 3.6) { ctx.fillStyle = `rgba(0,0,0,${range(lt, 3.6, 4.1)})`; ctx.fillRect(0, 0, W, H); }
}

const renderFrame = makeRender(S, { END, TITLE_AT: 9.6, cool: (t) => t < 9.5 || (t >= 39.6 && t < 43.8), subsY: (t) => (t >= 19.9 && t < 30.9) ? 1790 : (t < 6.5) ? 1860 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
