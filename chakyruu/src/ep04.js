// ===== «ЧАКЫРУУ» — 4-бөлүм: «Жаңы тойкана» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');

const S = [
  [0.0, sRecap], [7.0, sApaPanic], [11.5, sAidanaWorry], [16.0, sFound], [19.3, sDosAd],
  [27.6, sApaProud], [31.4, sSMS], [36.3, sAidanaShock], [40.8, sStudio],
];
const END = 50.7;

function sRecap(ctx, t, lt) {
  if (lt < 5.3) {
    splitScreen(ctx, lt, () => {
      bgLayer('r_hall', 6, hallBg, t);
      const P = charManager(), sp = lip('manager', t);
      const h = charManager({ t, mOpen: sp * 0.8, smile: 0.1, worry: 0.7, browRaise: 0.6, eyeOpen: blink(lt, 1, 2.4), look: [0.5, 0.05] });
      drawChar2(ctx, 430, 740, 1.5, bodyAzamat, P, h, 0.04, { front: (c) => phoneAtEar(c, P, 'azamat', 1) });
    }, () => {
      bgLayer('r_room', 6, roomBg, t);
      const P = charAzamat(), fall = easeInOut(range(lt, 2.0, 4.5));
      const h = charAzamat({ t, mOpen: 0.05 + fall * 0.25, smile: lerp(0.8, -0.4, fall), worry: fall, browRaise: lerp(0.4, 1, fall), wide: fall * 0.7, eyeOpen: blink(lt, 2, 2.6), sweat: fall > 0.6, look: [-0.4, -0.1] });
      drawChar2(ctx, 650, 1700, 1.5, bodyAzamat, P, h, -0.04, { front: (c) => phoneAtEar(c, P, 'azamat', -1) });
    });
  } else {
    const l2 = lt - 5.3, pun = easeOut(range(l2, 0, 0.25));
    ctx.save(); const [sx, sy] = shake(t, l2 < 0.6 ? 16 : 3, 22); ctx.translate(sx, sy); cam(ctx, W / 2, H * 0.36, 1.15 + pun * 0.4);
    bgLayer('r_room2', 7, roomBg, t);
    const P = charAzamat(), sp = lip('azamat', t);
    const h = charAzamat({ t, mOpen: sp * 0.9 + 0.35, ooh: 0.7, wide: 1, browRaise: 1, worry: 0.8, eyeOpen: 1, sweat: true });
    drawChar2(ctx, 540, 1260, 1.7, bodyAzamat, P, h, -0.03, { front: (c) => phoneAtEar(c, P, 'azamat', 1) });
    ctx.restore();
  }
  recapChrome(ctx, lt, 7.0);
}

function hallBg(x, t) {
  x.fillStyle = lg(x, 0, 0, 0, H, [[0, '#5a2a1a'], [0.6, '#8a4a28'], [1, '#3a1a10']]); x.fillRect(0, 0, W, H);
  for (let i = 0; i < 4; i++) { const cx = 140 + i * 270; glow(x, cx, 260, 220, 'rgba(255,210,140,0.7)'); ellipse(x, cx, 260, 50, 22, '#ffe6a8'); }
  for (let i = 0; i < 3; i++) { const cx = 180 + i * 360; ellipse(x, cx, 1500, 170, 46, '#f4efe6'); x.fillStyle = '#e8e0d2'; x.fillRect(cx - 160, 1500, 320, 160); }
  x.fillStyle = 'rgba(200,40,60,0.35)'; x.fillRect(0, 620, W, 30);
}

// ---------- апа в панике: «кайра бастырабызбы?!» ----------
function sApaPanic(ctx, t, lt) {
  ctx.save(); const [sx, sy] = shake(t, 4, 14); ctx.translate(sx, sy); cam(ctx, W / 2, H * 0.4, 1.1 + lt * 0.03);
  bgLayer('ap_room', 6, roomBg, t);
  const P = charApa(), sp = lip('apa', t);
  const h = charApa({ t, mOpen: sp * 0.9 + 0.1, ooh: 0.4, wide: 0.8, browRaise: 1, worry: 1, eyeOpen: 1, look: [0, 0] });
  drawChar2(ctx, 540, 1220, 1.55, bodyApa, P, h, Math.sin(t * 9) * 0.03, { front: (c) => {
    arm(c, P, 'apa', -1, [-250, -260 + Math.sin(t * 9) * 12], { pose: 'open', hs: 1.0, spread: 0.6 }); arm(c, P, 'apa', 1, [250, -260 - Math.sin(t * 9) * 12], { pose: 'open', hs: 1.0, spread: 0.6 });
  } });
  ctx.restore();
  // летят бумажные приглашения
  const r = rng(9);
  for (let i = 0; i < 16; i++) {
    const ph = (lt * 0.35 + r()) % 1, x = r() * W, y = -100 + ph * 2100, rot = lt * (r() - 0.5) * 4;
    ctx.save(); ctx.translate(x + Math.sin(lt * 2 + i) * 40, y); ctx.rotate(rot); ctx.fillStyle = '#fbf4ee'; ctx.fillRect(-60, -40, 120, 80);
    ctx.strokeStyle = '#d8b0b8'; ctx.lineWidth = 3; ctx.strokeRect(-52, -32, 104, 64); ctx.fillStyle = '#c87a8a'; ctx.beginPath(); ctx.arc(0, 0, 10, 0, 7); ctx.fill(); ctx.restore();
  }
}
// ---------- Айдана: «алты эле күн калды» ----------
function sAidanaWorry(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.42, 1.06 + lt * 0.03);
  bgLayer('aw_room', 5, (x, t) => {
    roomBg(x, t);
    x.fillStyle = '#ffffff'; x.beginPath(); x.roundRect(700, 620, 260, 280, 18); x.fill();
    x.fillStyle = '#d0344a'; x.beginPath(); x.roundRect(700, 620, 260, 80, [18, 18, 0, 0]); x.fill();
    x.fillStyle = '#fff'; x.font = '900 40px Montserrat'; x.textAlign = 'center'; x.fillText('ТОЙГО', 830, 675);
    x.fillStyle = '#1c1c22'; x.font = '900 130px Montserrat'; x.fillText('6', 830, 830); x.font = '800 36px Montserrat'; x.fillText('күн', 830, 880);
  }, t);
  const P = charAidana(), sp = lip('aidana', t);
  const h = charAidana({ t, mOpen: sp * 0.85, worry: 1, smile: -0.3, browRaise: 0.7, eyeOpen: 0.85 * blink(lt, 2, 2.4), look: [0.4, -0.1] });
  drawChar2(ctx, 420, 1230, 1.5, bodyAidana, P, h, -0.02, { front: (c) => {
    arm(c, P, 'aidana', 1, [40, 30], { pose: 'fist', hs: 0.9 }); // рука у подбородка
    arm(c, P, 'aidana', -1, [140, 330], { el: [-170, 330], pose: 'fist', hs: 0.9, rot: 1.75 });
  } });
  ctx.restore();
}
// ---------- Азамат нашёл зал ----------
function sFound(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.12 + lt * 0.03);
  bgLayer('f_room', 6, roomBg, t);
  ctx.fillStyle = 'rgba(255,220,120,0.12)'; ctx.fillRect(0, 0, W, H);
  const P = charAzamat(), sp = lip('azamat', t);
  const h = charAzamat({ t, mOpen: sp * 0.9 + 0.1, smile: 1, browRaise: 0.7, eyeOpen: blink(lt, 1, 2.2), look: [0.3, 0] });
  const pump = Math.sin(lt * 10) * 10 * (lt > 0.3 && lt < 1.4 ? 1 : 0);
  drawChar2(ctx, 540, 1230, 1.6, bodyAzamat, P, h, -0.03, { front: (c) => {
    phoneAtEar(c, P, 'azamat', 1);
    arm(c, P, 'azamat', -1, [-230, -60 + pump], { pose: 'fist', hs: 1.05 });
  } });
  ctx.restore();
}
// ---------- РЕКЛАМА: дарек жаңырат, шилтеме ошол эле ----------
function sDosAd(ctx, t, lt) {
  const CUT = 1.6;
  if (lt < CUT) {
    ctx.save(); cam(ctx, W / 2, H * 0.42, 1.04 + lt * 0.03);
    bgLayer('d_room', 6, roomBg, t);
    const P = charDos(), sp = lip('dos', t);
    const h = charDos({ t, mOpen: sp * 0.85, smile: 0.7, browRaise: 0.4, eyeOpen: blink(lt, 1, 2.6), look: [-0.3, 0.1], bob: Math.sin(t * 6) * 3 });
    drawChar2(ctx, 600, 1180, 1.45, bodyDos, P, h, 0.02, { arms: (c) => arm(c, P, 'dos', -1, [-230, 40], { pose: 'open', hs: 1.05, drot: 0.4 }), front: (c) => phoneInHand(c, P, 'dos') });
    ctx.restore();
    return;
  }
  const l2 = lt - CUT;
  phoneCloseup(ctx, t, l2, (c, w, hh) => venueScreen(c, w, hh, { strike: range(lt, 2.4, 3.2), swap: range(lt, 3.6, 4.1) }, 300, lerp(1.3, 1.38, range(lt, 2, 7))));
  if (l2 < 0.1) { ctx.fillStyle = `rgba(255,255,255,${(0.1 - l2) * 8})`; ctx.fillRect(0, 0, W, H); }
  // плашка-ссылка: «шилтеме ошол эле»
  if (lt > 4.8) {
    const k = easeOut(range(lt, 4.8, 5.2));
    ctx.save(); ctx.globalAlpha = k; ctx.translate(W / 2, 1220 + (1 - k) * 40);
    ctx.fillStyle = '#ffffff'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-400, -60, 800, 120, 60); ctx.fill(); ctx.shadowColor = 'transparent';
    linkIcon(ctx, -320, 0, 36);
    ctx.fillStyle = '#1c1c22'; ctx.font = '800 44px Montserrat'; ctx.textAlign = 'left'; ctx.fillText('Шилтеме ошол эле', -260, 15);
    ctx.fillStyle = '#3ac27a'; ctx.beginPath(); ctx.arc(330, 0, 36, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(312, 0); ctx.lineTo(326, 16); ctx.lineTo(350, -14); ctx.stroke();
    ctx.restore();
  }
  showTags(ctx, lt, [[1.8, 'Кайра басуунун кереги жок', '#ff7aa8'], [3.6, 'Дарек чакырууда жаңырды', '#5a8af0'], [6.3, 'Ким ачса — жаңы даректи көрөт', '#3ac27a']], 200);
}
// ---------- апа гордится ----------
function sApaProud(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.45, 1.0 + lt * 0.02);
  bgLayer('pr_room', 5, roomBg, t);
  const PA = charApa(), PD = charDos(), sp = lip('apa', t);
  const hA = charApa({ t, mOpen: sp, smile: 0.9, browRaise: 0.5, eyeOpen: 0.6, look: [0.5, 0], blush: 0.4 });
  const pat = Math.sin(lt * 9) * 10;
  drawChar2(ctx, 300, 1180, 1.25, bodyApa, PA, hA, 0.04, { arms: (c) => arm(c, PA, 'apa', -1, [-160, 420], { pose: 'fist' }), front: (c) => arm(c, PA, 'apa', 1, [330, -60 + pat], { pose: 'open', hs: 1.0, drot: -0.8 }) });
  const hD = charDos({ t, mOpen: 0.15, smile: 1, blush: 0.5, eyeOpen: 0.4, look: [-0.4, 0] });
  drawChar2(ctx, 790, 1180, 1.25, bodyDos, PD, hD, -0.05, { arms: (c) => { arm(c, PD, 'dos', -1, [-170, 430], { pose: 'fist' }); arm(c, PD, 'dos', 1, [170, 430], { pose: 'fist' }); } });
  dastorkon(ctx, 1560, t, { tea: true });
  ctx.restore();
  const r = rng(3); for (let i = 0; i < 8; i++) { const ph = (lt * 0.4 + r()) % 1; ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.fillStyle = '#ff6a8a'; ctx.font = `${40 + r() * 24}px serif`; ctx.fillText('♥', 150 + r() * 780, 1000 - ph * 600); }
  ctx.globalAlpha = 1;
}
// ---------- SMS из нового ресторана ----------
function sSMS(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.42, 1.08 + lt * 0.03);
  bgLayer('s_room', 6, roomBg, t);
  const P = charAzamat(), fall = easeInOut(range(lt, 1.5, 4.0));
  const h = charAzamat({ t, mOpen: lip('azamat', t) * 0.8, smile: lerp(0.6, -0.3, fall), worry: fall, browRaise: lerp(0.3, 1, fall), eyeOpen: blink(lt, 1, 2.4), sweat: fall > 0.7, look: [0.1, 0.6] });
  const [bx] = shake(t, lt < 0.5 ? 5 : 0, 40);
  drawChar2(ctx, 540, 1230, 1.55, bodyAzamat, P, h, 0.02, { front: (c) => phoneInHand(c, P, 'azamat', '#e8f0ff', [60 + bx, 200], 1.55) });
  ctx.restore();
  smsBubble(ctx, W / 2, 250, 920, '«Ала-Тоо» ресторан', 'Эртеңге чейин коноктордун так санын жибериңиз, болбосо брондоо жокко чыгат.', range(lt, 0.2, 0.6));
}
function sAidanaShock(ctx, t, lt) {
  const pun = easeOut(range(lt, 0, 0.25));
  ctx.save(); const [sx, sy] = shake(t, lt < 0.4 ? 14 : 2, 20); ctx.translate(sx, sy); cam(ctx, W / 2, H * 0.36, 1.1 + pun * 0.3);
  bgLayer('as_room', 7, roomBg, t);
  const P = charAidana(), sp = lip('aidana', t);
  const h = charAidana({ t, mOpen: sp * 0.9 + 0.2, ooh: 0.5, wide: 1, browRaise: 1, worry: 0.7, eyeOpen: 1 });
  drawChar2(ctx, 540, 1230, 1.65, bodyAidana, P, h, -0.03, { front: (c) => {
    arm(c, P, 'aidana', -1, [-240, -200], { pose: 'open', hs: 0.95, spread: 0.6 }); arm(c, P, 'aidana', 1, [240, -200], { pose: 'open', hs: 0.95, spread: 0.6 });
  } });
  ctx.restore();
  if (lt > 3.9) { ctx.fillStyle = `rgba(0,0,0,${range(lt, 3.9, 4.4)})`; ctx.fillRect(0, 0, W, H); }
}

const renderFrame = makeRender(S, { END, TITLE_AT: 7.1, cool: (t) => t < 7.0, subsY: (t) => (t >= 20.9 && t < 27.6) ? 1790 : (t < 5.3) ? 1860 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
