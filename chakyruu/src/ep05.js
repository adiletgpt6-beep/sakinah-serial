// ===== «ЧАКЫРУУ» — 5-бөлүм: «Канча киши?» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');

const S = [
  [0.0, sRecap], [8.8, sApaCount], [14.4, sExasp], [18.4, sDosAd], [27.2, sAidanaSend],
  [31.8, sBoorsok], [36.8, sUncleCall], [44.0, sOops], [47.2, sStudio],
];
const END = 57.1;

function sRecap(ctx, t, lt) {
  if (lt < 4.5) {
    ctx.save(); cam(ctx, W / 2, H * 0.42, 1.08 + lt * 0.03);
    bgLayer('r_room', 6, roomBg, t);
    const P = charAzamat(), fall = easeInOut(range(lt, 1.2, 3.8));
    const h = charAzamat({ t, mOpen: lip('azamat', t) * 0.8, smile: lerp(0.5, -0.3, fall), worry: fall, browRaise: lerp(0.3, 1, fall), eyeOpen: blink(lt, 1, 2.4), sweat: fall > 0.7, look: [0.1, 0.6] });
    drawChar2(ctx, 540, 1230, 1.55, bodyAzamat, P, h, 0.02, { front: (c) => phoneInHand(c, P, 'azamat', '#e8f0ff', [60, 200], 1.55) });
    ctx.restore();
    smsBubble(ctx, W / 2, 250, 920, '«Ала-Тоо» ресторан', 'Эртеңге чейин коноктордун так санын жибериңиз, болбосо брондоо жокко чыгат.', range(lt, 0.1, 0.4));
  } else {
    const l2 = lt - 4.5, pun = easeOut(range(l2, 0, 0.25));
    ctx.save(); const [sx, sy] = shake(t, l2 < 0.4 ? 14 : 2, 20); ctx.translate(sx, sy); cam(ctx, W / 2, H * 0.36, 1.1 + pun * 0.3);
    bgLayer('r_room2', 7, roomBg, t);
    const P = charAidana(), sp = lip('aidana', t);
    const h = charAidana({ t, mOpen: sp * 0.9 + 0.2, ooh: 0.5, wide: 1, browRaise: 1, worry: 0.7, eyeOpen: 1 });
    drawChar2(ctx, 540, 1230, 1.65, bodyAidana, P, h, -0.03, { front: (c) => {
      arm(c, P, 'aidana', -1, [-240, -200], { pose: 'open', hs: 0.95, spread: 0.6 }); arm(c, P, 'aidana', 1, [240, -200], { pose: 'open', hs: 0.95, spread: 0.6 });
    } });
    ctx.restore();
  }
  recapChrome(ctx, lt, 8.8);
}
// ---------- апа считает на пальцах ----------
function sApaCount(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.08 + lt * 0.03);
  bgLayer('c_room', 5, roomBg, t);
  const P = charApa(), sp = lip('apa', t);
  const h = charApa({ t, mOpen: sp * 0.9, smile: 0.6, browRaise: 0.7, eyeOpen: 0.8 * blink(lt, 2, 2.6), look: [0.5, -0.5] });
  const tick = Math.floor(lt * 2.2) % 2;
  drawChar2(ctx, 500, 1220, 1.55, bodyApa, P, h, 0.03, { arms: (c) => arm(c, P, 'apa', -1, [-160, 430], { pose: 'fist' }), front: (c) => {
    arm(c, P, 'apa', 1, [230, -170 + tick * 14], { pose: tick ? 'open' : 'fist', hs: 1.05, spread: 0.4 });
  } });
  ctx.restore();
  // всплывающие числа
  [[1.4, '15', 840, 760], [3.0, '20', 880, 960], [4.4, '?', 820, 1160]].forEach(([st, txt, x, y]) => {
    const k = easeOut(range(lt, st, st + 0.3)); if (k <= 0) return;
    ctx.save(); ctx.globalAlpha = k; ctx.translate(x, y); ctx.scale(0.6 + k * 0.4, 0.6 + k * 0.4);
    ctx.font = '900 120px Montserrat'; ctx.textAlign = 'center'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#7a1a2a'; ctx.lineWidth = 14; ctx.strokeText(txt, 0, 0); ctx.fillStyle = '#f2c94c'; ctx.fillText(txt, 0, 0);
    ctx.restore();
  });
}
function sExasp(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.45, 1.0 + lt * 0.015);
  bgLayer('e_room', 5, roomBg, t);
  const PA = charApa(), PZ = charAzamat(), sz = lip('azamat', t);
  const hA = charApa({ t, mOpen: 0.1, smile: 0.4, browRaise: 0.6, eyeOpen: blink(lt, 2, 2.6), look: [0.5, 0] });
  drawChar2(ctx, 290, 1170, 1.25, bodyApa, PA, hA, 0.03, { arms: (c) => { arm(c, PA, 'apa', -1, [-160, 430], { pose: 'fist' }); arm(c, PA, 'apa', 1, [160, 430], { pose: 'fist' }); } });
  const sh = Math.sin(t * 8) * (speaking('azamat', t) ? 1 : 0);
  const hZ = charAzamat({ t, mOpen: sz * 0.9 + 0.1, smile: -0.1, worry: 0.9, browRaise: 0.9, eyeOpen: blink(lt, 1, 2.2), look: [-0.5, 0] });
  drawChar2(ctx, 790, 1170, 1.25, bodyAzamat, PZ, hZ, -0.05, { front: (c) => {
    arm(c, PZ, 'azamat', -1, [-250, 60 + sh * 10], { pose: 'open', hs: 0.95, spread: 0.4 }); arm(c, PZ, 'azamat', 1, [250, 60 - sh * 10], { pose: 'open', hs: 0.95, spread: 0.4 });
  } });
  ctx.restore();
}
// ---------- РЕКЛАМА: анкета → жалпы сан в админке ----------
function sDosAd(ctx, t, lt) {
  const C1 = 1.5, C2 = 4.6;
  if (lt < C1) {
    ctx.save(); cam(ctx, W / 2, H * 0.42, 1.04 + lt * 0.03);
    bgLayer('d_room', 6, roomBg, t);
    const P = charDos(), sp = lip('dos', t);
    const h = charDos({ t, mOpen: sp * 0.85, smile: 0.8, browRaise: 0.5, eyeOpen: blink(lt, 1, 2.6), look: [-0.2, 0.1], bob: Math.sin(t * 6) * 3 });
    drawChar2(ctx, 560, 1180, 1.45, bodyDos, P, h, 0.02, { arms: (c) => arm(c, P, 'dos', -1, [-185, 430], { pose: 'fist' }), front: (c) => phoneInHand(c, P, 'dos') });
    ctx.restore();
    return;
  }
  if (lt < C2) { // анкета гостя
    const l2 = lt - C1;
    phoneCloseup(ctx, t, l2, (c, w, hh) => {
      const m = shotAt(c, w, hh, 'tpl_rsvp', 400, 760, 1.25); if (!m) return;
      const sel = range(lt, 2.2, 2.5);
      if (sel > 0) { const [x0, y0] = m.p(84, 620), [x1, y1] = m.p(716, 716); c.save(); c.globalAlpha = sel; c.strokeStyle = '#3ac27a'; c.lineWidth = 7; c.beginPath(); c.roundRect(x0, y0, x1 - x0, y1 - y0, 40); c.stroke(); c.restore(); const [tx, ty] = m.p(140, 668); tapFx(c, tx, ty, range(lt, 2.0, 2.6)); }
      const plus = range(lt, 3.5, 3.9);
      if (plus > 0) {
        const [px, py] = m.p(422, 1026); tapFx(c, px, py, plus);
        const [nx, ny] = m.p(276, 1026); c.save(); c.fillStyle = 'rgb(250,245,242)'; c.beginPath(); c.arc(nx, ny, 30, 0, 7); c.fill(); c.fillStyle = '#6a4a54'; c.font = '600 46px Georgia, serif'; c.textAlign = 'center'; c.fillText(lt > 3.7 ? '4' : '1', nx, ny + 16); c.restore();
      }
    });
    if (l2 < 0.1) { ctx.fillStyle = `rgba(255,255,255,${(0.1 - l2) * 8})`; ctx.fillRect(0, 0, W, H); }
  } else { // админка: жалпы сан
    const l3 = lt - C2;
    phoneCloseup(ctx, t, l3, (c, w, hh) => {
      const m = shotAt(c, w, hh, 'adm', 400, 420, 1.15); if (!m) return;
      const a = easeOut(range(l3, 0.3, 0.7)); const [x0, y0] = m.p(284, 318), [x1, y1] = m.p(516, 482);
      c.save(); c.strokeStyle = `rgba(58,194,122,${a})`; c.lineWidth = 8; c.beginPath(); c.roundRect(x0, y0, x1 - x0, y1 - y0, 24); c.stroke(); c.restore();
      const n = Math.round(280 * easeOut(range(l3, 0.5, 2.0))); const [bx, by] = m.p(400, 420);
      c.save(); c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(bx - 60, by - 24, 120, 64, 10); c.fill(); c.restore();
      c.save(); c.fillStyle = '#237a4a'; const fs = (m.p(400, 460)[1] - m.p(400, 420)[1]) * 1.4; c.font = `800 ${fs}px Montserrat`; c.textAlign = 'center'; c.fillText(String(n), bx, by + fs * 0.36); c.restore();
      if (l3 > 2.2) { const [cx0, cy0] = m.p(296, 200), [cx1, cy1] = m.p(460, 282); c.save(); c.strokeStyle = `rgba(90,138,240,${easeOut(range(l3, 2.2, 2.5))})`; c.lineWidth = 7; c.beginPath(); c.roundRect(cx0, cy0, cx1 - cx0, cy1 - cy0, 18); c.stroke(); c.restore(); }
    });
    if (l3 < 0.1) { ctx.fillStyle = `rgba(255,255,255,${(0.1 - l3) * 8})`; ctx.fillRect(0, 0, W, H); }
    // крупная карточка «Жалпы келет»
    const e = easeOut(range(l3, 0.4, 0.8));
    if (e > 0) {
      const n = Math.round(280 * easeOut(range(l3, 0.5, 2.0)));
      ctx.save(); ctx.globalAlpha = e; ctx.translate(W / 2, 330 + (1 - e) * 120);
      ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-330, -30, 660, 250, 40); ctx.fill(); ctx.shadowColor = 'transparent';
      ctx.textAlign = 'center'; ctx.fillStyle = '#5a5a64'; ctx.font = '800 44px Montserrat'; ctx.fillText('Жалпы келет', 0, 40);
      ctx.fillStyle = '#237a4a'; ctx.font = '900 140px Montserrat'; ctx.fillText(String(n), 0, 180);
      ctx.restore();
    }
  }
  showTags(ctx, lt, [[1.6, 'Конок өзү жооп берет', '#ff7aa8'], [3.4, 'Канча киши келет — анкетада', '#5a8af0'], [C2 + 0.3, 'Жалпы сан — админкада даяр', '#3ac27a'], [C2 + 2.2, 'Тизмени CSV менен жүктөп аласыз', '#5a8af0']], C2 <= lt ? 1560 : 200);
}
function sAidanaSend(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.42, 1.1 + lt * 0.03);
  bgLayer('s_room', 6, roomBg, t);
  const P = charAidana(), sp = lip('aidana', t);
  const h = charAidana({ t, mOpen: sp * 0.85, smile: 1, browRaise: 0.4, eyeOpen: blink(lt, 1, 2.4), look: [0.1, 0.5], blush: 0.4 });
  drawChar2(ctx, 540, 1230, 1.55, bodyAidana, P, h, 0.02, { arms: (c) => arm(c, P, 'aidana', -1, [-170, 420], { pose: 'fist' }), front: (c) => phoneInHand(c, P, 'aidana', '#e8f0ff', [60, 200], 1.55) });
  ctx.restore();
  // «отправлено»: самолётик
  const k = range(lt, 2.6, 3.8);
  if (k > 0 && k < 1) {
    ctx.save(); ctx.translate(lerp(620, 1100, k), lerp(1100, 300, k) - Math.sin(k * Math.PI) * 120); ctx.rotate(-0.6);
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#2f7bf0'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(60, 0); ctx.lineTo(-50, -36); ctx.lineTo(-24, 0); ctx.lineTo(-50, 36); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  if (lt > 3.3) pill(ctx, '280 киши — жиберилди ✓', W / 2, 220, range(lt, 3.3, 3.6), '#3ac27a');
}
// ---------- апа и гора боорсоков ----------
function sBoorsok(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.45, 1.0 + lt * 0.02);
  bgLayer('b_room', 5, roomBg, t);
  const P = charApa(), sp = lip('apa', t);
  const h = charApa({ t, mOpen: sp * 0.9, smile: lt < 1.8 ? -0.2 : 0.5, worry: lt < 1.8 ? 0.8 : 0.3, browRaise: 0.9, eyeOpen: blink(lt, 2, 2.6), look: [0.6, 0.3] });
  drawChar2(ctx, 330, 1160, 1.35, bodyApa, P, h, 0.04, { arms: (c) => arm(c, P, 'apa', -1, [-160, 430], { pose: 'fist' }), front: (c) => arm(c, P, 'apa', 1, [330, 160], { pose: 'open', hs: 1.0, drot: -1.0 }) });
  dastorkon(ctx, 1480, t, { boorsok: false, tea: false });
  // гора боорсоков
  const r = rng(11);
  for (let row = 0; row < 9; row++) for (let i = 0; i <= 8 - row; i++) {
    const x = 760 + (i - (8 - row) / 2) * 58 + (r() - 0.5) * 10, y = 1560 - row * 40 + (r() - 0.5) * 8;
    rrect(ctx, x - 26, y - 16, 52, 34, 12); ctx.fillStyle = r() > 0.5 ? '#d89a48' : '#c8822e'; ctx.fill();
  }
  ctx.restore();
}
// ---------- таяке звонит от «Ак Сарая» ----------
function sUncleCall(ctx, t, lt) {
  const ANS = 0.8;
  if (lt < ANS) {
    ctx.save(); cam(ctx, W / 2, H * 0.42, 1.05);
    bgLayer('u_room', 5, roomBg, t);
    const P = charAzamat();
    const h = charAzamat({ t, smile: 0.7, browRaise: 0.6, eyeOpen: 1, look: [0.2, 0.7] });
    const [jx] = shake(t, 6, 40);
    drawChar2(ctx, 540, 1200, 1.5, bodyAzamat, P, h, -0.02, { front: (c) => phoneInHand(c, P, 'azamat', '#25d366', [60 + jx, 200], 1.5) });
    ctx.restore();
    ringingArcs(ctx, 700, 920, lt);
    return;
  }
  const l2 = lt - ANS;
  splitScreen(ctx, l2, () => {
    bgLayer('u_street', 4, (x, t) => streetBg(x, t, 'АК САРАЙ', true), t);
    const sp = lip('uncle', t);
    const h = charUncle({ t, mOpen: sp * 0.85, smile: 0.1, worry: 0.6, browRaise: 0.8, eyeOpen: blink(l2, 1, 2.4), look: [0.4, 0] });
    drawUncle(ctx, 250, 820, 1.35, h, 0.04, { front: (c, P) => phoneAtEar(c, P, 'azamat', 1) });
  }, () => {
    bgLayer('u_room2', 6, roomBg, t);
    const P = charAzamat(), fall = easeInOut(range(lt, 3.5, 6.0));
    const h = charAzamat({ t, mOpen: 0.05 + fall * 0.25, smile: lerp(0.6, -0.4, fall), worry: fall, browRaise: lerp(0.4, 1, fall), wide: fall * 0.7, eyeOpen: blink(l2, 2, 2.6), sweat: fall > 0.6, look: [-0.4, -0.1] });
    drawChar2(ctx, 650, 1700, 1.5, bodyAzamat, P, h, -0.04, { front: (c) => phoneAtEar(c, P, 'azamat', -1) });
  });
}
function sOops(ctx, t, lt) {
  ctx.save(); const [sx, sy] = shake(t, lt < 0.4 ? 10 : 2, 20); ctx.translate(sx, sy); cam(ctx, W / 2, H * 0.36, 1.25 + lt * 0.1);
  bgLayer('o_room', 7, roomBg, t);
  const P = charAzamat(), sp = lip('azamat', t);
  const h = charAzamat({ t, mOpen: sp * 0.8 + 0.1, worry: 1, browRaise: 1, wide: 0.8, eyeOpen: 1, sweat: true, smile: -0.3 });
  drawChar2(ctx, 540, 1260, 1.7, bodyAzamat, P, h, -0.03, { front: (c) => phoneAtEar(c, P, 'azamat', 1) });
  ctx.restore();
  if (lt > 2.6) { ctx.fillStyle = `rgba(0,0,0,${range(lt, 2.6, 3.0)})`; ctx.fillRect(0, 0, W, H); }
}

const renderFrame = makeRender(S, { END, TITLE_AT: 8.9, cool: (t) => t < 8.8, subsY: (t) => (t >= 19.9 && t < 23.0) ? 1790 : (t >= 23.0 && t < 27.2) ? 1790 : (t >= 37.6 && t < 44.0) ? 1860 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
