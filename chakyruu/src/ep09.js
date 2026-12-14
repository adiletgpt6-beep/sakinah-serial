// ===== «ЧАКЫРУУ» — 9-бөлүм: «Айпери келди» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');

const S = [
  [0.0, sRecap], [5.6, sArrive], [10.2, sCouple], [16.2, sBrideRelief], [20.5, sAiperiAsk],
  [26.5, sDosOrder], [34.4, sCoupleHappy], [39.4, sApaPanic], [45.6, sAllStare], [51.5, sStudio],
];
const END = 62.7;
const venueStreet = (x, t) => streetBg(x, t, 'АЛА-ТОО', true);

function drawAiperi(ctx, x, y, s, h, rot, opt = {}) { drawChar2(ctx, x, y, s, bodyAiperi, charAiperi(), h, rot, opt); }
function drawNurbek(ctx, x, y, s, h, rot, opt = {}) { drawChar2(ctx, x, y, s, bodyAzamatTee, charNurbek(), h, rot, opt); }
function drawBride(ctx, x, y, s, h, rot, opt = {}) { drawChar2(ctx, x, y, s, bodyBride, charBride(), h, rot, opt); }

function sRecap(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.12 + lt * 0.05);
  bgLayer('r_room', 7, nightRoom, t);
  const P = charAidana(), sp = lip('aidana', t), shock = easeOut(range(lt, 3.3, 3.8));
  const h = charAidana({ t, mOpen: sp * 0.8 + shock * 0.2, worry: 0.6 + shock * 0.4, browRaise: 0.6 + shock * 0.4, wide: shock * 0.8, eyeOpen: 1, look: [0, 0.5 - shock * 0.5] });
  drawChar2(ctx, 540, 1260, 1.55, bodyAidanaHome, P, h, 0.02, { arms: (c) => arm(c, P, 'aidana', -1, [-170, 420], { pose: 'fist', sleeve: '#a07a80' }), front: (c) => phoneInHand(c, P, 'aidana', '#dfe8ff', [60, 200], 1.55) });
  ctx.restore();
  smsBubble(ctx, W / 2, 200, 860, 'Айпери', 'Тойго келем... бирок жалгыз эмес.', range(lt, 0.2, 0.6));
  recapChrome(ctx, lt, 5.6);
}
// ---------- у входа в «Ала-Тоо»: апа замечает гостей ----------
function sArrive(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.42, 1.05 + lt * 0.03);
  bgLayer('a_street', 3, venueStreet, t);
  const P = charApa(), sp = lip('apa', t);
  const h = charApa({ t, mOpen: sp * 0.9, smile: 0.3, browRaise: 1, wide: 0.6, eyeOpen: 1, look: [0.9, 0] });
  drawChar2(ctx, 380, 1250, 1.45, bodyApa, P, h, 0.05, { arms: (c) => arm(c, P, 'apa', -1, [-160, 430], { pose: 'fist' }), front: (c) => arm(c, P, 'apa', 1, [280, -150 + Math.sin(t * 8) * 12], { pose: 'wave', hs: 1.05, spread: 0.5 }) });
  ctx.restore();
}
function sCouple(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.42, 1.04 + lt * 0.02);
  bgLayer('c_street', 3, venueStreet, t);
  const walk = easeOut(range(lt, 0, 1.0));
  const hN = charNurbek({ t, mOpen: 0.05, smile: 0.8, eyeOpen: blink(lt, 3, 2.6), look: [-0.4, 0] });
  drawNurbek(ctx, lerp(1100, 760, walk), 1230, 1.3, hN, -0.03, { front: (c) => arm(c, charNurbek(), 'nurbek', 1, [230, -200 + Math.sin(t * 7) * 12], { pose: 'wave', hs: 1.0, spread: 0.5 }) });
  const sp = lip('aiperi', t);
  const hA = charAiperi({ t, mOpen: sp * 0.85, smile: 0.8, browRaise: 0.5, eyeOpen: blink(lt, 1, 2.6), look: [-0.3, 0] });
  drawAiperi(ctx, lerp(800, 380, walk), 1240, 1.4, hA, 0.03, { front: (c) => arm(c, charAiperi(), 'aiperi', 1, [210, 140], { pose: 'open', hs: 0.95, drot: -0.5 }) });
  ctx.restore();
}
function sBrideRelief(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.36, 1.22 + lt * 0.04);
  bgLayer('b_street', 6, venueStreet, t);
  const P = charBride(), sp = lip('aidana', t);
  const h = charBride({ t, mOpen: sp * 0.85, smile: 0.8, browRaise: 0.6, worry: 0.2, blush: 0.7, eyeOpen: lt > 2 ? 0.55 : blink(lt, 1, 2.6), look: [0.3, 0.1] });
  drawChar2(ctx, 540, 1270, 1.65, bodyBride, P, h, 0.03, { front: (c) => arm(c, P, 'bride', 1, [-20, 200], { pose: 'open', hs: 0.95, drot: -1.2 }) });
  ctx.restore();
}
function sAiperiAsk(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.42, 1.06 + lt * 0.02);
  bgLayer('ak_street', 4, venueStreet, t);
  const hN = charNurbek({ t, mOpen: 0.05, smile: 0.6, eyeOpen: blink(lt, 3, 2.6), look: [-0.4, 0.2], bob: Math.sin(t * 4) * 3 });
  drawNurbek(ctx, 800, 1230, 1.3, hN, -0.03, {});
  const P = charAiperi(), sp = lip('aiperi', t);
  const hA = charAiperi({ t, mOpen: sp * 0.85, smile: 0.7, browRaise: 0.6, eyeOpen: blink(lt, 1, 2.6), look: [0.2, 0.2] });
  drawAiperi(ctx, 360, 1240, 1.45, hA, 0.03, { front: (c) => phoneInHand(c, P, 'aiperi', '#fbeef0', [60, 200], 1.45) });
  ctx.restore();
}
// ---------- РЕКЛАМА: шаблоны и «Буйрутма берүү» → WhatsApp ----------
function sDosOrder(ctx, t, lt) {
  const C1 = 1.2;
  if (lt < C1) {
    ctx.save(); cam(ctx, W / 2, H * 0.42, 1.05 + lt * 0.03);
    bgLayer('do_street', 4, venueStreet, t);
    const PD = charDos(), sp = lip('dos', t);
    drawAiperi(ctx, 300, 1230, 1.25, charAiperi({ t, mOpen: 0.05, smile: 0.6, eyeOpen: blink(lt, 2, 2.4), look: [0.6, 0] }), 0.02, {});
    const hD = charDos({ t, mOpen: sp * 0.85, smile: 0.8, browRaise: 0.5, eyeOpen: blink(lt, 1, 2.6), look: [-0.6, 0.2] });
    drawChar2(ctx, 770, 1180, 1.3, bodyDos, PD, hD, -0.05, { front: (c) => phoneInHand(c, PD, 'dos', '#f6eef0', [60, 190], 1.3) });
    ctx.restore();
    return;
  }
  const l2 = lt - C1;
  let scr;
  if (lt < 2.3) scr = (c, w, hh) => envBottomScreen(c, w, hh, range(lt, 1.6, 2.2), 0);
  else if (lt < 4.5) scr = (c, w, hh) => templatesScreen(c, w, hh, range(lt, 2.3, 3.3), lt > 3.7 ? 0 : -1);
  else if (lt < 5.8) scr = (c, w, hh) => envBottomScreen(c, w, hh, 0, range(lt, 4.9, 5.5));
  else scr = (c, w, hh) => waChatScreen(c, w, hh, range(lt, 6.0, 7.4));
  phoneCloseup(ctx, t, l2, scr);
  [1.2, 2.3, 4.5, 5.8].forEach((cut) => { const d = lt - cut; if (d >= 0 && d < 0.1) { ctx.fillStyle = `rgba(255,255,255,${(0.1 - d) * 7})`; ctx.fillRect(0, 0, W, H); } });
  showTags(ctx, lt, [[1.3, 'Сайтта — шаблондор', '#ff7aa8'], [2.9, 'Жакканын тандайсыз', '#5a8af0'], [4.6, '«Буйрутма берүү» → WhatsApp', '#3ac27a']], 200);
}
function sCoupleHappy(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.42, 1.08 + lt * 0.03);
  bgLayer('ch_street', 4, venueStreet, t);
  const hN = charNurbek({ t, mOpen: 0.1, smile: 1, eyeOpen: 0.4, look: [-0.5, 0], blush: 0.3 });
  drawNurbek(ctx, 720, 1230, 1.35, hN, -0.06, {});
  const P = charAiperi(), sp = lip('aiperi', t), jump = Math.max(0, Math.sin(lt * 7)) * 18 * (lt < 1.5 ? 1 : 0);
  const hA = charAiperi({ t, mOpen: sp * 0.9 + 0.1, smile: 1, browRaise: 0.7, eyeOpen: lt < 1.2 ? 0.3 : blink(lt, 1, 2.6), look: [0.2, 0] });
  drawAiperi(ctx, 400, 1240 - jump, 1.42, hA, 0.06, { front: (c) => {
    arm(c, P, 'aiperi', -1, [-220, -200], { pose: 'open', hs: 0.95, spread: 0.6 }); arm(c, P, 'aiperi', 1, [210, 160], { pose: 'fist', hs: 0.9 });
  } });
  ctx.restore();
  hearts(ctx, t, 9, 5);
}
function sApaPanic(ctx, t, lt) {
  ctx.save(); const [sx, sy] = shake(t, 6, 14); ctx.translate(sx, sy); cam(ctx, W / 2, H * 0.4, 1.1 + lt * 0.03);
  bgLayer('ap_street', 4, venueStreet, t);
  const P = charApa(), sp = lip('apa', t);
  const h = charApa({ t, mOpen: sp * 0.9 + 0.1, ooh: 0.4, wide: 0.9, browRaise: 1, worry: 1, eyeOpen: 1, sweat: true, look: [0, 0] });
  drawChar2(ctx, 540, 1220, 1.55, bodyApa, P, h, Math.sin(t * 8) * 0.03, { front: (c) => {
    phoneAtEar(c, P, 'apa', 1); arm(c, P, 'apa', -1, [-240, -160 + Math.sin(t * 9) * 12], { pose: 'open', hs: 1.0, spread: 0.6 });
  } });
  ctx.restore();
}
// ---------- все смотрят на Доса ----------
function sAllStare(ctx, t, lt) {
  const z = easeInOut(range(lt, 0, 2.6));
  ctx.save(); cam(ctx, W / 2, H * 0.36, 1.05 + z * 0.35);
  bgLayer('as_street', 6, venueStreet, t);
  const PD = charDos(), sp = lip('dos', t);
  const hD = charDos({ t, mOpen: sp * 0.85 + 0.05, ooh: 0.3, smile: -0.1, worry: 0.8, browRaise: 1, wide: 0.9, eyeOpen: 1, sweat: true, look: [Math.sin(lt * 5) * 0.6, 0] });
  drawChar2(ctx, 540, 1250, 1.45, bodyDos, PD, hD, 0, { front: (c) => arm(c, PD, 'dos', 1, [150, 60], { pose: 'point', hs: 1.0, drot: -2.2 }) });
  ctx.restore();
  // лица по краям, все смотрят на Доса
  const ins = easeOut(range(lt, 0.3, 0.9));
  drawChar2(ctx, lerp(-260, 130, ins), 1100, 1.25, bodyApa, charApa(), charApa({ t, mOpen: 0.05, smile: 0.4, browRaise: 0.9, eyeOpen: 1, look: [1, 0] }), 0.15, {});
  drawChar2(ctx, lerp(1340, 950, ins), 1060, 1.25, bodyAzamat, charAzamat(), charAzamat({ t, mOpen: 0.05, smile: 0.5, browRaise: 0.9, eyeOpen: 1, look: [-1, 0] }), -0.15, {});
  drawChar2(ctx, lerp(1340, 900, ins), 1650, 1.2, bodyBride, charBride(), charBride({ t, mOpen: 0.05, smile: 0.6, browRaise: 0.8, eyeOpen: 1, look: [-1, -0.3] }), -0.2, {});
  if (lt > 4) { ctx.fillStyle = `rgba(0,0,0,${range(lt, 4.6, 5.9) * 0.8})`; ctx.fillRect(0, 0, W, H); }
}

const renderFrame = makeRender(S, { END, TITLE_AT: 5.7, cool: (t) => t < 5.6, subsY: (t) => (t >= 27.7 && t < 34.4) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
