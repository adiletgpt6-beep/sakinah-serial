// ===== «ЧАКЫРУУ» — 8-бөлүм: «Сюрприз» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');

const S = [
  [0.0, sRecap], [7.3, sPuzzled], [10.3, sGrandmaReveal], [13.9, sAidanaJoy], [17.0, sExplain],
  [22.4, sGrandmaPout], [27.4, sDosPersonal], [35.8, sGrandmaHappy], [42.4, sAiperiMsg], [50.3, sStudio],
];
const END = 60.6;

// проём двери с тёплым светом подъезда
function doorFrame(ctx, op = 1) {
  ctx.fillStyle = '#1a1628'; ctx.fillRect(-200, -200, W + 400, H + 400);
  ctx.fillStyle = lg(ctx, 0, 0, 0, H, [[0, '#f0d8a8'], [1, '#c8a070']]); ctx.fillRect(140, 200, 800, 1720);
  glow(ctx, 540, 600, 700, 'rgba(255,230,170,0.5)');
}
function doorFront(ctx, op = 1) {
  ctx.fillStyle = lg(ctx, 0, 0, 160, 0, [[0, '#6a3c1e'], [1, '#8a5430']]); ctx.fillRect(140, 200, 160 * (1 - op) + 40, 1720);
  ctx.fillStyle = '#4a2a14'; ctx.fillRect(110, 170, 860, 40); ctx.fillRect(110, 170, 40, 1760); ctx.fillRect(930, 170, 40, 1760);
}
function drawAzamatTravel(ctx, x, y, s, h, rot, front) {
  const P = charAzamat();
  drawChar2(ctx, x, y, s, bodyAzamatTee, P, h, rot, { front: (c) => {
    c.fillStyle = '#6a4a2a'; c.fillRect(-120, 0, 34, 360); c.fillRect(86, 0, 34, 360);
    if (front) front(c, P);
  } });
}
function drawChongApa(ctx, x, y, s, h, rot, opt = {}) { drawChar2(ctx, x, y, s, bodyChongApa, charChongApa(), h, rot, opt); }

function sRecap(ctx, t, lt) {
  if (lt < 2.3) {
    ctx.save(); cam(ctx, W / 2, H * 0.42, 1.04 + lt * 0.02);
    bgLayer('r_room', 6, nightRoom, t);
    const P = charAidana(), sp = lip('aidana', t);
    const h = charAidana({ t, mOpen: sp * 0.8, worry: 0.8, browRaise: 1, wide: 0.5, eyeOpen: 1, look: [0.9, -0.1] });
    drawChar2(ctx, 420, 1240, 1.5, bodyAidanaHome, P, h, 0.03, { front: (c) => arm(c, P, 'aidana', -1, [-60, 120], { pose: 'fist', hs: 0.95, sleeve: '#a07a80' }) });
    ctx.restore();
  } else {
    ctx.save(); cam(ctx, W / 2, H * 0.42, 1.0 + (lt - 2.3) * 0.02);
    doorFrame(ctx);
    ctx.fillStyle = '#2a2230'; ctx.beginPath(); ctx.ellipse(860, 900, 120, 140, 0, 0, 7); ctx.fill(); ctx.fillRect(700, 1000, 320, 900);
    ctx.fillStyle = '#e8e2d6'; ctx.beginPath(); ctx.ellipse(860, 860, 150, 130, 0, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
    const sp = lip('azamat', t);
    drawAzamatTravel(ctx, 470, 1260, 1.45, charAzamat({ t, mOpen: sp * 0.85, smile: 0.4, worry: 0.6, browRaise: 0.7, eyeOpen: blink(lt, 1, 2.6), sweat: true, look: [-0.2, 0] }), -0.02);
    doorFront(ctx);
    ctx.restore();
  }
  recapChrome(ctx, lt, 7.3);
}
function sPuzzled(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.38, 1.18 + lt * 0.03);
  bgLayer('p_room', 7, nightRoom, t);
  glow(ctx, 1000, 700, 600, 'rgba(255,220,160,0.35)');
  const P = charAidana(), sp = lip('aidana', t);
  const h = charAidana({ t, mOpen: sp * 0.85, worry: 0.3, browRaise: 1, browR: 0.6, eyeOpen: blink(lt, 2, 2.8), look: [0.6, 0], tears: 0.4 });
  drawChar2(ctx, 520, 1250, 1.6, bodyAidanaHome, P, h, 0.05, { front: (c) => arm(c, P, 'aidana', 1, [150, 60], { pose: 'open', hs: 1.0, drot: -0.6, sleeve: '#a07a80' }) });
  ctx.restore();
}
function sGrandmaReveal(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.42, 1.02 + lt * 0.03);
  doorFrame(ctx);
  const step = easeInOut(range(lt, 0, 0.9));
  drawAzamatTravel(ctx, lerp(470, 250, step), 1270, 1.4, charAzamat({ t, mOpen: 0.1, smile: 0.9, eyeOpen: blink(lt, 1, 2.5), look: [0.6, 0] }), 0.03);
  const sp = lip('chongapa', t);
  const h = charChongApa({ t, mOpen: sp * 0.85, smile: 0.9, browRaise: 0.6, eyeOpen: 0.7 * blink(lt, 2, 2.6), look: [-0.3, 0] });
  drawChongApa(ctx, lerp(900, 680, step), 1240, 1.4, h, -0.03, { front: (c) => {
    const P = charChongApa();
    arm(c, P, 'chongapa', -1, [-250, 140 + Math.sin(t * 5) * 8], { pose: 'open', hs: 1.0, spread: 0.6 }); arm(c, P, 'chongapa', 1, [260, -60 - Math.sin(t * 5) * 8], { pose: 'open', hs: 1.0, spread: 0.6 });
  } });
  doorFront(ctx);
  ctx.restore();
  if (lt < 0.2) { ctx.fillStyle = `rgba(255,240,210,${(0.2 - lt) * 4})`; ctx.fillRect(0, 0, W, H); }
}
function sAidanaJoy(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.36, 1.25 + lt * 0.04);
  bgLayer('j_room', 8, nightRoom, t);
  glow(ctx, 1000, 700, 600, 'rgba(255,220,160,0.4)');
  const P = charAidana(), sp = lip('aidana', t);
  const h = charAidana({ t, mOpen: sp * 0.85 + 0.15, ooh: 0.3, smile: 0.7, browRaise: 1, wide: 0.6, eyeOpen: 1, tears: 0.8, blush: 0.6, look: [0.4, 0] });
  drawChar2(ctx, 540, 1260, 1.7, bodyAidanaHome, P, h, 0.02, { front: (c) => {
    arm(c, P, 'aidana', -1, [-200, -20], { pose: 'open', hs: 0.95, drot: 0.4, sleeve: '#a07a80' }); arm(c, P, 'aidana', 1, [200, -20], { pose: 'open', hs: 0.95, drot: -0.4, sleeve: '#a07a80' });
  } });
  ctx.restore();
  hearts(ctx, t, 8, 3);
}
function sExplain(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.44, 1.06 + lt * 0.02);
  bgLayer('e_room', 6, nightRoom, t);
  const sp = lip('azamat', t);
  drawAzamatTravel(ctx, 540, 1300, 1.45, charAzamat({ t, mOpen: sp * 0.85, smile: 0.4, worry: 0.6, browRaise: 0.8, eyeOpen: blink(lt, 1, 2.4), sweat: true, look: [0.2, 0.1] }), 0.04, (c, P) => {
    arm(c, P, 'azamatT', 1, [150, -290 + Math.sin(t * 9) * 8], { pose: 'fist', hs: 1.0, drot: -0.5 });
  });
  ctx.restore();
  noSignalCard(ctx, W / 2, 470, range(lt, 1.0, 1.6));
}
function sGrandmaPout(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.12 + lt * 0.03);
  bgLayer('gp_room', 6, nightRoom, t);
  glow(ctx, 540, 800, 500, 'rgba(255,210,150,0.25)');
  const sp = lip('chongapa', t), turn = easeInOut(range(lt, 1.5, 2.1));
  const h = charChongApa({ t, mOpen: sp * 0.85, smile: lt < 1.6 ? 0.5 : -0.4, anger: turn * 0.4, browRaise: 0.4, eyeOpen: lt > 2 ? 0.55 : blink(lt, 2, 2.5), look: [lerp(0, -0.8, turn), -0.2] });
  const P = charChongApa();
  drawChongApa(ctx, 540, 1230, 1.5, h, -turn * 0.06, { front: crossArms(P, 'chongapa') });
  ctx.restore();
}
// ---------- РЕКЛАМА: личная ссылка — приглашение с именем гостя ----------
function sDosPersonal(ctx, t, lt) {
  const C1 = 1.4;
  if (lt < C1) {
    ctx.save(); cam(ctx, W / 2, H * 0.42, 1.05 + lt * 0.03);
    bgLayer('dp_room', 5, nightRoom, t);
    const PD = charDos(), sp = lip('dos', t);
    const hG = charChongApa({ t, mOpen: 0, smile: -0.3, eyeOpen: 0.6, look: [0.6, 0] });
    drawChongApa(ctx, 300, 1220, 1.25, hG, 0.02, { front: crossArms(charChongApa(), 'chongapa') });
    const hD = charDos({ t, mOpen: sp * 0.85, smile: 0.8, browRaise: 0.5, eyeOpen: blink(lt, 1, 2.6), look: [-0.6, 0.2] });
    drawChar2(ctx, 770, 1180, 1.3, bodyDos, PD, hD, -0.05, { front: (c) => phoneInHand(c, PD, 'dos', '#f6eef0', [60, 190], 1.3) });
    ctx.restore();
    return;
  }
  const l2 = lt - C1;
  phoneCloseup(ctx, t, l2, (c, w, hh) => envNameScreen(c, w, hh, 'Чоң апа', range(lt, 3.0, 4.6), 330, lerp(1.32, 1.4, range(lt, C1, 8))));
  if (l2 < 0.1) { ctx.fillStyle = `rgba(255,255,255,${(0.1 - l2) * 8})`; ctx.fillRect(0, 0, W, H); }
  showTags(ctx, lt, [[1.6, 'Ар бир конокко — жеке шилтеме', '#7a4adf'], [4.3, 'Коноктун аты менен ачылат', '#ff7aa8'], [6.6, 'Урматтуу Чоң апа! ✓', '#3ac27a']], 200);
}
function sGrandmaHappy(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.1 + lt * 0.03);
  bgLayer('gh_room', 6, nightRoom, t);
  glow(ctx, 540, 800, 500, 'rgba(255,210,150,0.3)');
  const sp = lip('chongapa', t), laugh = lt > 4.6;
  const h = charChongApa({ t, mOpen: sp * 0.9 + (laugh ? 0.2 : 0), smile: 1, browRaise: 0.8, eyeOpen: laugh ? 0.25 : 0.8, blush: 0.5, look: [0, 0.4], bob: laugh ? Math.sin(t * 20) * 4 : 0 });
  const P = charChongApa();
  drawChongApa(ctx, 540, 1230, 1.5, h, Math.sin(lt * 2) * 0.03, { front: (c) => {
    phoneInHand(c, P, 'chongapa', '#fbeef0', [60, 200], 1.5);
    arm(c, P, 'chongapa', -1, [-250, -120 + Math.sin(t * 6) * 12], { pose: 'open', hs: 1.0, spread: 0.6 });
  } });
  ctx.restore();
  hearts(ctx, t, 10, 9);
}
function sAiperiMsg(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.12 + lt * 0.05);
  bgLayer('am_room', 7, nightRoom, t);
  const P = charAidana(), sp = lip('aidana', t), shock = easeOut(range(lt, 3.3, 3.8));
  const h = charAidana({ t, mOpen: sp * 0.8 + shock * 0.2, worry: 0.6 + shock * 0.4, browRaise: 0.6 + shock * 0.4, wide: shock * 0.8, eyeOpen: 1, look: [0, 0.5 - shock * 0.5] });
  drawChar2(ctx, 540, 1260, 1.55, bodyAidanaHome, P, h, 0.02, { arms: (c) => arm(c, P, 'aidana', -1, [-170, 420], { pose: 'fist', sleeve: '#a07a80' }), front: (c) => phoneInHand(c, P, 'aidana', '#dfe8ff', [60, 200], 1.55) });
  glow(ctx, 600, 1000, 260, 'rgba(170,200,255,0.35)');
  ctx.restore();
  smsBubble(ctx, W / 2, 200, 860, 'Айпери', 'Тойго келем... бирок жалгыз эмес.', range(lt, 0.4, 0.9));
  if (lt > 5.4) { ctx.fillStyle = `rgba(0,0,0,${range(lt, 6.4, 7.9) * 0.8})`; ctx.fillRect(0, 0, W, H); }
}

const renderFrame = makeRender(S, { END, TITLE_AT: 7.4, cool: (t) => (t < 2.3) || (t >= 42.4 && t < 50.3), subsY: (t) => (t >= 28.8 && t < 35.8) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
