// ===== «ЧАКЫРУУ» — 10-бөлүм (финал): «Той!» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');

const END = 64.7;
const venueStreet = (x, t) => streetBg(x, t, 'АЛА-ТОО', true);

function sRecap(ctx, t, lt) {
  if (lt < 5.6) {
    ctx.save(); const [sx, sy] = shake(t, 6, 14); ctx.translate(sx, sy); cam(ctx, W / 2, H * 0.4, 1.1 + lt * 0.03);
    bgLayer('r_street', 4, venueStreet, t);
    const P = charApa(), sp = lip('apa', t);
    const h = charApa({ t, mOpen: sp * 0.9 + 0.1, ooh: 0.4, wide: 0.9, browRaise: 1, worry: 1, eyeOpen: 1, sweat: true });
    drawChar2(ctx, 540, 1220, 1.55, bodyApa, P, h, Math.sin(t * 8) * 0.03, { front: (c) => {
      phoneAtEar(c, P, 'apa', 1); arm(c, P, 'apa', -1, [-240, -160 + Math.sin(t * 9) * 12], { pose: 'open', hs: 1.0, spread: 0.6 });
    } });
    ctx.restore();
  } else {
    ctx.save(); cam(ctx, W / 2, H * 0.36, 1.3);
    bgLayer('r_street2', 6, venueStreet, t);
    const PD = charDos(), sp = lip('dos', t);
    const hD = charDos({ t, mOpen: sp * 0.85 + 0.05, worry: 0.8, browRaise: 1, wide: 0.9, eyeOpen: 1, sweat: true, look: [Math.sin(lt * 5) * 0.6, 0] });
    drawChar2(ctx, 540, 1250, 1.45, bodyDos, PD, hD, 0, {});
    ctx.restore();
  }
  recapChrome(ctx, lt, 9.0);
}
// ---------- Дос — тамада ----------
function sTamada(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.42, 1.04 + lt * 0.03);
  bgLayer('t_hall', 5, toyHall, t);
  const P = charDos(), sp = lip('dos', t);
  const h = charDos({ t, mOpen: sp * 0.9, smile: 0.9, browRaise: 0.7, eyeOpen: blink(lt, 1, 2.6), look: [0, 0], bob: Math.sin(t * 6) * 3 });
  drawChar2(ctx, 540, 1200, 1.5, bodyDos, P, h, Math.sin(lt * 2) * 0.03, { front: (c) => {
    micInHand(c, P, 'dos', 1, [120, -20], -0.2);
    arm(c, P, 'dos', -1, [-260, -220 + Math.sin(t * 6) * 14], { pose: 'open', hs: 1.05, spread: 0.6 });
  } });
  ctx.restore();
  if (lt > 3) confetti(ctx, t, 70, 2);
}
function toastScene(name, drawFn) {
  return function (ctx, t, lt) {
    ctx.save(); cam(ctx, W / 2, H * 0.4, 1.1 + lt * 0.03);
    bgLayer(name, 6, toyHall, t);
    drawFn(ctx, t, lt);
    ctx.restore();
  };
}
const sToastApa = toastScene('ta_hall', (ctx, t, lt) => {
  const P = charApa(), sp = lip('apa', t);
  const h = charApa({ t, mOpen: sp * 0.9, smile: 0.9, browRaise: 0.6, eyeOpen: blink(lt, 1, 2.4), tears: 0.6, blush: 0.5 });
  drawChar2(ctx, 540, 1220, 1.5, bodyApa, P, h, 0.02, { front: (c) => glassInHand(c, P, 'apa', 1, [240, -40]) });
});
const sToastUncle = toastScene('tu_hall', (ctx, t, lt) => {
  const sp = lip('uncle', t), laugh = lt > 3.6;
  const h = charUncle({ t, mOpen: sp * 0.9 + (laugh ? 0.15 : 0), smile: 1, browRaise: 0.6, eyeOpen: laugh ? 0.3 : blink(lt, 1, 2.4), bob: laugh ? Math.sin(t * 22) * 4 : 0 });
  drawUncle(ctx, 540, 1240, 1.45, h, 0.02, { front: (c, P) => glassInHand(c, P, 'azamat', 1, [240, -40]) });
});
const sToastGrandma = toastScene('tg_hall', (ctx, t, lt) => {
  const P = charChongApa(), sp = lip('chongapa', t);
  const h = charChongApa({ t, mOpen: sp * 0.9, smile: 1, browRaise: 0.7, eyeOpen: 0.75, blush: 0.5 });
  drawChar2(ctx, 540, 1230, 1.5, bodyChongApa, P, h, Math.sin(lt * 2) * 0.03, { front: (c) => {
    arm(c, P, 'chongapa', 1, [30, 160], { pose: 'open', hs: 1.0, drot: -1.3 });
    arm(c, P, 'chongapa', -1, [-250, -120 + Math.sin(t * 6) * 10], { pose: 'open', hs: 1.0, spread: 0.6 });
  } });
});
const sToastAiperi = toastScene('tai_hall', (ctx, t, lt) => {
  drawChar2(ctx, 760, 1230, 1.3, bodyAzamatTee, charNurbek(), charNurbek({ t, mOpen: 0.05, smile: 0.9, eyeOpen: blink(lt, 3, 2.6), look: [-0.4, 0] }), -0.04, {});
  const P = charAiperi(), sp = lip('aiperi', t);
  const h = charAiperi({ t, mOpen: sp * 0.9, smile: 0.9, browRaise: 0.6, eyeOpen: blink(lt, 1, 2.6), look: [0.1, 0] });
  drawChar2(ctx, 370, 1240, 1.42, bodyAiperi, P, h, 0.03, { front: (c) => glassInHand(c, P, 'aiperi', -1, [-210, -40]) });
});
// ---------- РЕКЛАМА (одна, итоговая): всё в одной ссылке ----------
function sMontage(ctx, t, lt) {
  bgLayer('m_hall', 14, toyHall, t);
  ctx.fillStyle = 'rgba(20,6,16,0.55)'; ctx.fillRect(0, 0, W, H);
  // интро: один большой телефон-приглашение, потом сетка 2×2
  const ki = range(lt, 0.2, 0.6) * (1 - range(lt, 2.7, 3.1));
  if (ki > 0) {
    ctx.save(); ctx.globalAlpha = ki; ctx.translate(W / 2, 900);
    phone(ctx, 0, 0, 1.0 + 0.04 * lt, t, 0, (c, w, hh) => shotAt(c, w, hh, 'tpl_env_aiperi', 400, 820, 1.0));
    ctx.restore();
    pill(ctx, 'Бир чакыруу', W / 2, 200, range(lt, 0.4, 0.8), '#f2a03a');
  }
  const items = [
    [3.1, 290, 470, 'Дарек', '#5a8af0', (c, w, hh) => venueScreen(c, w, hh, { swap: 1 }, 330, 1.0)],
    [3.8, 790, 470, 'Карта', '#3ac27a', (c, w, hh) => mapScreen(c, w, hh, 1)],
    [4.5, 290, 1160, 'Анкета', '#ff7aa8', (c, w, hh) => shotAt(c, w, hh, 'tpl_rsvp', 400, 760, 1.0)],
    [5.3, 790, 1160, 'Жеке шилтеме', '#7a4adf', (c, w, hh) => envNameScreen(c, w, hh, 'Чоң апа', 1, 330, 1.32)],
  ];
  items.forEach(([st, x, y, label, col, fn], i) => {
    const k = easeOut(range(lt, st, st + 0.4)); if (k <= 0) return;
    ctx.save(); ctx.globalAlpha = clamp(k * 1.5); ctx.translate(x, y + (1 - k) * 80);
    phone(ctx, 0, 0, 0.55 + 0.015 * Math.sin(lt * 2 + i), t, (i % 2 ? 0.05 : -0.05), fn);
    ctx.restore();
    pill(ctx, label, x, y + 305, range(lt, st + 0.1, st + 0.4), col);
  });
  const kf = range(lt, 6.6, 7.0);
  if (kf > 0) pill(ctx, 'Баары — бир шилтемеде!', W / 2, 110, kf, '#f2a03a');
}
function sCouple(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.1 + lt * 0.03);
  bgLayer('c_hall', 5, toyHall, t);
  hearts(ctx, t, 12, 8);
  const PZ = charAzamat(), spZ = lip('azamat', t);
  const hZ = charAzamat({ t, mOpen: spZ * 0.85, smile: 0.9, browRaise: 0.5, eyeOpen: blink(lt, 1, 2.6), look: [0.6, 0], blush: 0.3 });
  drawChar2(ctx, 330, 1230, 1.4, bodyAzamat, PZ, hZ, 0.05, { front: (c) => arm(c, PZ, 'azamat', 1, [230, 180], { pose: 'open', hs: 1.0, drot: -0.6 }) });
  const PB = charBride(), spB = lip('aidana', t);
  const hB = charBride({ t, mOpen: spB * 0.85, smile: 0.95, browRaise: 0.5, eyeOpen: blink(lt, 2, 2.6), look: [-0.6, 0], blush: 0.6 });
  drawChar2(ctx, 750, 1240, 1.38, bodyBride, PB, hB, -0.05, { front: (c) => arm(c, PB, 'bride', -1, [-230, 180], { pose: 'open', hs: 0.95, drot: 0.6 }) });
  ctx.restore();
}
// финал: общее семейное фото (без танцев) — вспышка, кадр застывает фотокарточкой
function familyGroup(x, t, lt) {
  toyHall(x, t);
  x.save(); cam(x, W / 2, H * 0.45, 1.02);
  const still = (k) => Math.sin(t * 2 + k) * 2;
  drawChar2(x, 140, 1330, 0.95, bodyChongApa, charChongApa(), charChongApa({ t, mOpen: 0.1, smile: 1, eyeOpen: 0.7, blush: 0.4 }), 0.03, {});
  drawChar2(x, 940, 1330, 0.95, bodyApa, charApa(), charApa({ t, mOpen: 0.1, smile: 1, eyeOpen: blink(lt, 4, 2.2), blush: 0.4 }), -0.03, {});
  drawChar2(x, 260, 1420, 0.85, bodyDos, charDos(), charDos({ t, mOpen: 0.2, smile: 1, eyeOpen: blink(lt, 5, 2.4) }), 0.04, {});
  drawChar2(x, 830, 1420, 0.85, bodyAiperi, charAiperi(), charAiperi({ t, mOpen: 0.1, smile: 1, eyeOpen: blink(lt, 6, 2.5) }), -0.04, {});
  const PZ = charAzamat(), PB = charBride();
  drawChar2(x, 420, 1260 + still(1), 1.25, bodyAzamat, PZ, charAzamat({ t, mOpen: 0.15, smile: 1, eyeOpen: blink(lt, 1, 2.6), look: [0, 0] }), 0.04, {});
  drawChar2(x, 670, 1270 + still(2), 1.22, bodyBride, PB, charBride({ t, mOpen: 0.15, smile: 1, eyeOpen: blink(lt, 2, 2.6), look: [0, 0], blush: 0.6 }), -0.04, {});
  x.restore();
}
function sPhoto(ctx, t, lt) {
  const SNAP = 0.8;
  if (lt < SNAP) {
    const [, x] = layer('fp_live'); familyGroup(x, t, lt); ctx.drawImage(layers['fp_live'], 0, 0);
    // «камера» — рамка видоискателя
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 8; const m = 90, L = 90;
    [[m, m + 120, 1, 1], [W - m, m + 120, -1, 1], [m, H - m - 260, 1, -1], [W - m, H - m - 260, -1, -1]].forEach(([px, py, sx, sy]) => { ctx.beginPath(); ctx.moveTo(px, py + sy * L); ctx.lineTo(px, py); ctx.lineTo(px + sx * L, py); ctx.stroke(); });
    ctx.restore();
    return;
  }
  // застывший кадр (снимок в момент SNAP)
  const [ph, x] = layer('fp_snap'); familyGroup(x, 50.6 + SNAP, SNAP);
  bgLayer('fp_bg', 14, toyHall, t); ctx.fillStyle = 'rgba(20,6,16,0.45)'; ctx.fillRect(0, 0, W, H); hearts(ctx, t, 8, 9);
  const k = easeOut(range(lt, SNAP, SNAP + 0.5));
  ctx.save(); ctx.translate(W / 2, 860); ctx.rotate(-0.04 * k); const s = lerp(1.0, 0.78, k); ctx.scale(s, s);
  const pw = W * 0.92, phh = H * 0.62, pad = 34, bottom = 210;
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 40 * k; ctx.fillStyle = '#fbf7f0';
  ctx.fillRect(-pw / 2 - pad, -phh / 2 - pad, pw + pad * 2, phh + pad + bottom); ctx.shadowBlur = 0;
  ctx.drawImage(ph, W * 0.04, H * 0.14, pw, phh, -pw / 2, -phh / 2, pw, phh);
  ctx.textAlign = 'center'; ctx.font = '900 84px Montserrat'; ctx.fillStyle = lg(ctx, 0, phh / 2 + 60, 0, phh / 2 + 160, [[0, '#d8a03a'], [1, '#a8702a']]);
  ctx.fillText('БАКТЫЛУУ БОЛГУЛА!', 0, phh / 2 + 130);
  ctx.restore();
  const f = range(lt, SNAP, SNAP + 0.35); if (f < 1) { ctx.fillStyle = `rgba(255,255,255,${1 - f})`; ctx.fillRect(0, 0, W, H); }
}

const S = [
  [0.0, sRecap], [9.0, sTamada], [15.0, sToastApa], [20.8, sToastUncle], [25.7, sToastGrandma],
  [30.6, sToastAiperi], [35.9, sMontage], [44.4, sCouple], [50.6, sPhoto], [52.8, sStudio],
];
const renderFrame = makeRender(S, { END, TITLE_AT: 9.1, cool: (t) => t < 9.0, subsY: (t) => (t >= 35.9 && t < 44.4) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
