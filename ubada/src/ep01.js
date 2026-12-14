// ===== «УБАДА» — 1-бөлүм: «Убада» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const END = 125.52, STUDIO = 115.12;

// ---------- 1999: жер титирөө ----------
function beamAt(ctx, lift) {
  ctx.save(); ctx.translate(620, 1330 - lift * 160); ctx.rotate(-0.22 - lift * 0.35);
  ctx.fillStyle = lg(ctx, 0, -40, 0, 40, [[0, '#7a5a40'], [1, '#4a3020']]); ctx.fillRect(-460, -40, 920, 80);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 4; for (let i = -4; i < 5; i++) { ctx.beginPath(); ctx.moveTo(i * 100, -40); ctx.lineTo(i * 100 + 30, 40); ctx.stroke(); }
  ctx.restore();
}
function rubble(ctx, y0 = 1480) {
  const r = rng(21);
  for (let i = 0; i < 40; i++) { ctx.fillStyle = ['#5a4436', '#6e5444', '#40322a'][i % 3]; ctx.save(); ctx.translate(r() * W, y0 + r() * 300); ctx.rotate(r() * 3); ctx.fillRect(-50, -24, 100, 48); ctx.restore(); }
  ctx.fillStyle = '#2a2026'; ctx.fillRect(0, y0 + 160, W, H);
}
function sQuake(ctx, t, lt) {
  const amp = lerp(14, 3, range(lt, 0, 10)) + (lt > 14.8 && lt < 16 ? 10 : 0);
  const [sx, sy] = shake(t, amp, 16); ctx.save(); ctx.translate(sx, sy);
  const fx = lt < 6.6 ? 380 : lt < 12.3 ? 680 : 540, z = lt < 12.3 ? 1.25 : 1.05;
  cam(ctx, lerp(540, fx, 1), H * 0.62, z + lt * 0.004);
  bgLayer('q_bg', 3, ruinsBg, t);
  const lift = easeInOut(range(lt, 15.0, 16.4));
  // Токтосун лежит под балкой
  person(ctx, 'toktosunY', 700 - lift * 40, 1420 - lift * 120, 0.95, t, { worry: 1, eyeOpen: lt < 6.8 ? 0.35 : 0.7, sweat: true, look: [-0.6, 0], browRaise: 0.4 }, { rot: 0.5 - lift * 0.4,
    arms: (c, P, who) => { arm(c, P, who, -1, [-250, 120], { pose: 'open', hs: 0.95, spread: 0.6 }); arm(c, P, who, 1, [200, 380], { pose: 'open', hs: 0.95 }); } });
  beamAt(ctx, lift);
  // Кадыр тянет балку
  person(ctx, 'kadyrY', 330, 1280, 1.0, t, { anger: 0.5, worry: 0.8, browRaise: 0.5, sweat: true, look: [0.7, 0.3], mAdd: lt > 14.8 && lt < 16.5 ? 0.6 : 0 }, { rot: 0.08,
    arms: (c, P, who) => { const up = lift * 120; arm(c, P, who, -1, [120, 160 - up], { pose: 'fist', hs: 0.95 }); arm(c, P, who, 1, [300, 120 - up], { pose: 'fist', hs: 0.95 }); } });
  rubble(ctx);
  dust(ctx, t, 90, 0.4);
  ctx.restore();
  sepia(ctx, 0.35);
  captionCard(ctx, '1999-жыл', lt - 0.2, 2.6, 520);
}
// ---------- убада ----------
function sPromise(ctx, t, lt) {
  const hs = range(lt, 11.7, 12.3), hand = easeInOut(range(lt, 11.5, 12.1));
  ctx.save(); cam(ctx, 540, lerp(H * 0.55, 1330, easeInOut(hs)), lerp(1.08 + lt * 0.008, 1.7, easeInOut(hs)));
  bgLayer('p_bg', 6, ruinsBg, t);
  ctx.fillStyle = 'rgba(255,170,90,0.12)'; ctx.fillRect(0, 0, W, H);
  const shake2 = (c) => {};
  person(ctx, 'kadyrY', 320, 1240, 1.0, t, { smile: 0.2, worry: 0.3, look: [0.7, 0], browRaise: 0.4, wide: lt > 4 ? 0.5 : 0 }, { rot: 0.04,
    arms: (c, P, who) => { arm(c, P, who, -1, [-182, 455], { pose: 'open' }); arm(c, P, who, 1, [lerp(170, 205, hand), lerp(440, 170, hand)], { pose: hand > 0.5 ? 'fist' : 'open', hs: 0.95 }); } });
  person(ctx, 'toktosunY', 760, 1260, 1.0, t, { worry: 0.6, smile: lt > 5 ? 0.4 : 0, tears: lt > 3 ? 0.6 : 0, look: [-0.7, 0], browRaise: 0.6 }, { rot: -0.05,
    arms: (c, P, who) => { arm(c, P, who, 1, [182, 455], { pose: 'open' }); arm(c, P, who, -1, [lerp(-170, -232, hand), lerp(440, 150, hand)], { pose: hand > 0.5 ? 'fist' : 'open', hs: 0.95 }); } });
  if (hand > 0.6) glow(ctx, 530, 1400, 220, 'rgba(255,220,150,0.5)', range(lt, 11.9, 12.6));
  rubble(ctx, 1560);
  dust(ctx, t, 60, 0.3);
  ctx.restore();
  sepia(ctx, 0.35);
}
// ---------- заставка: письмо + «25 жылдан кийин» ----------
function sLetterCard(ctx, t, lt) {
  ctx.fillStyle = rg(ctx, W / 2, H * 0.45, 100, 1100, [[0, '#3a2a1c'], [1, '#0c0806']]); ctx.fillRect(0, 0, W, H);
  oldPaper(ctx, W / 2, 1000, 760, 900, -0.05 + lt * 0.006, [['УБАДА', -300, 80, '900 80px Georgia, serif'], ['Мен, Токтосун,', -150, 46], ['досум Кадырга убада берем:', -80, 44], ['менин кызым менен', 0, 46], ['анын уулу бир үй-бүлө болсун.', 70, 44], ['Алла буйруса.', 160, 46], ['1999-ж.        Т.  /  К.', 300, 40]]);
  ctx.fillStyle = `rgba(0,0,0,${0.35 + 0.4 * range(lt, 2.0, 3.0)})`; ctx.fillRect(0, 0, W, H);
  captionCard(ctx, '25 жылдан кийин...', lt - 2.2, 2.6, 1300);
}
// ---------- аэропорт ----------
function sAirport(ctx, t, lt) {
  const zIl = range(lt, 4.0, 4.4) * (1 - range(lt, 8.0, 8.4)), zKa = range(lt, 8.1, 8.5);
  const cx = lerp(lerp(540, 720, zIl), 330, zKa), z = 1.0 + 0.3 * Math.max(zIl, zKa);
  ctx.save(); cam(ctx, cx, H * 0.5, z);
  bgLayer('a_bg', 8, airportBg, t);
  const walk = easeOut(range(lt, 0, 2.2)), ix = lerp(1300, 740, walk), bob = Math.abs(Math.sin(lt * 7)) * 14 * (1 - walk);
  const near = range(lt, 8.0, 9.0);
  person(ctx, 'kadyr', 330 + near * 60, 1250, 1.05, t, { smile: 0.8, look: [0.7, 0], browRaise: 0.5, tears: lt > 8 ? 0.4 : 0 }, {
    arms: (c, P, who) => { const open = range(lt, 0.2, 0.8) * (1 - near);
      arm(c, P, who, -1, [lerp(-182, -260, open), lerp(455, 120, open)], { pose: 'open', spread: 0.5 });
      arm(c, P, who, 1, near > 0.5 ? [lerp(260, 330, near), 60] : [lerp(182, 260, open), lerp(455, 120, open)], { pose: 'open', spread: 0.5 }); } });
  suitcase(ctx, ix + 230, 1560 - bob, 0.95);
  person(ctx, 'ilyas', ix, 1260 - bob, 1.05, t, { smile: lt > 3.5 ? 0.3 : 0.7, worry: lt > 4 && lt < 8 ? 0.6 : 0, look: [-0.7, 0] }, {
    arms: (c, P, who) => { arm(c, P, who, 1, [200, 300], { pose: 'fist', hs: 0.95 }); relaxArmL(c, P, who, t); } });
  ctx.restore();
}
function relaxArmL(c, P, who, t) { arm(c, P, who, -1, [-182, 455], { pose: 'open', hs: 0.95 }); }
// ---------- комната бабушки ----------
function sGrandma(ctx, t, lt) {
  // 50.2 .. 73.0 ; вставка письма 60.4 .. 65.6
  if (lt >= 10.2 && lt < 15.4) {
    ctx.fillStyle = '#2a1c14'; ctx.fillRect(0, 0, W, H);
    bgLayer('g_bg2', 22, grandmaRoom, t); ctx.fillStyle = 'rgba(20,10,6,0.45)'; ctx.fillRect(0, 0, W, H);
    const k = easeOut(range(lt, 10.2, 10.8)), rd = range(lt, 10.6, 14.6);
    oldPaper(ctx, W / 2, lerp(1300, 860, k), 820, 1000, -0.03, [['УБАДА', -330, 80, '900 84px Georgia, serif'], ['Мен, Токтосун,', -170, 50], ['досум Кадырга убада берем:', -95, 46], ['менин кызым менен', -10, 50], ['анын уулу бир үй-бүлө болсун.', 70, 46], ['Алла буйруса.', 170, 50], ['1999-ж.        Т.  /  К.', 330, 42]]);
    ctx.fillStyle = 'rgba(255,220,120,0.25)'; ctx.fillRect(140, lerp(520, 1180, rd), 800, 70);
    handF(ctx, 150, 1300, 2.2, charIlyas(), 0.4, 'hold', 1);
    handF(ctx, 930, 1300, 2.2, charIlyas(), -0.4, 'hold', -1);
    return;
  }
  const close = lt < 10.2 ? range(lt, 6.0, 6.6) : 0;
  ctx.save(); cam(ctx, lerp(540, 470, close), H * 0.48, 1.05 + 0.18 * close + lt * 0.003);
  bgLayer('g_bg', 8, grandmaRoom, t);
  const give = easeInOut(range(lt, 5.6, 6.6)) * (1 - (lt > 10.2 ? 1 : 0));
  grandmaInBed(ctx, t, 660, 1280, 1.0, { worry: 0.4, smile: 0.4, eyeOpen: 0.6 * blink(t, 2, 3.8), look: [-0.6, 0.1], tears: lt > 15.5 ? 0.4 : 0 }, {
    arms: (c, P, who) => { arm(c, P, who, 1, [182, 420], { pose: 'open' });
      const wr = [lerp(-150, -330, give), lerp(400, 230, give)]; arm(c, P, who, -1, wr, { pose: give > 0.1 && lt < 10.2 ? 'hold' : 'open', hs: 0.95 });
      if (give > 0.1 && lt < 10.2) oldPaper(c, wr[0] - 60, wr[1] - 70, 170, 210, -0.2, [['УБАДА', -40, 30, '900 30px Georgia, serif']]); } });
  const reading = lt >= 15.4;
  person(ctx, 'ilyas', 260, 1330, 1.02, t, { worry: 0.6, look: [0.6, reading ? 0.3 : 0], browRaise: 0.5 }, {
    arms: (c, P, who) => { relaxArmL(c, P, who, t);
      if (reading) { arm(c, P, who, 1, [150, 230], { pose: 'hold', hs: 0.95 }); oldPaper(c, 200, 170, 190, 240, 0.1, [['УБАДА', -50, 32, '900 32px Georgia, serif']]); }
      else arm(c, P, who, 1, [182, 455], { pose: 'open' }); } });
  ctx.restore();
}
// ---------- Кадыр ачууланат ----------
function sAngry(ctx, t, lt) {
  // 73.0 .. 83.6 ; хлопок двери ~81.6
  const gone = range(lt, 8.2, 8.7), slam = lt > 8.6 && lt < 9.2;
  const [sx, sy] = slam ? shake(t, 18, 30) : [0, 0];
  ctx.save(); ctx.translate(sx, sy); cam(ctx, lt < 8.6 ? 420 : 640, H * 0.48, lt < 8.6 ? 1.08 + lt * 0.01 : 1.15 + (lt - 8.6) * 0.04);
  bgLayer('ag_bg', 6, grandmaRoom, t);
  doorFrame(ctx, 60, 330, 900, lt < 8.4 ? 1 : 1 - range(lt, 8.4, 8.6), '#7a4a2a');
  if (gone < 1) {
    ctx.save(); ctx.globalAlpha = 1 - gone;
    person(ctx, 'kadyr', 280 - gone * 160, 1240, 1.05, t, { anger: lt > 3 ? 1 : 0.6, browRaise: lt < 3 ? 0.6 : 0, look: [0.7, 0], wide: lt < 3 ? 0.6 : 0 }, {
      arms: (c, P, who) => { relaxArmL(c, P, who, t); const pt = lt > 3.2 && lt < 7.5; arm(c, P, who, 1, pt ? [330, 150 + Math.sin(t * 6) * 10] : [182, 455], { pose: pt ? 'point' : 'fist', hs: 0.95 }); } });
    ctx.restore();
  }
  person(ctx, 'ilyas', 770, 1300, 1.05, t, { worry: 0.8, browRaise: 0.6, look: lt < 8.6 ? [-0.7, 0] : [0, 0.5], wide: lt > 8.6 && lt < 9.6 ? 0.8 : 0 }, {
    arms: (c, P, who) => { arm(c, P, who, -1, [-120, 240], { pose: 'hold', hs: 0.95 }); oldPaper(c, -170, 180, 190, 240, -0.1, [['УБАДА', -50, 32, '900 32px Georgia, serif']]); arm(c, P, who, 1, [182, 455], { pose: 'open' }); } });
  ctx.restore();
  if (slam) { ctx.fillStyle = `rgba(255,255,255,${0.5 * (1 - range(lt, 8.6, 8.9))})`; ctx.fillRect(0, 0, W, H); knockText(ctx, 300, 600, range(lt, 8.6, 9.2), 'ТАРС!'); }
}
// ---------- дарыкана ----------
function pharmacyScene(ctx, t, lt, o = {}) {
  bgLayer('ph_bg', 7, pharmacyBg, t);
  const shy = lt > 16.3; // после «Рахмат» — взгляд вниз
  person(ctx, 'aminaCoat', 720, 1180, 1.0, t, { smile: lt > 11 ? 0.5 : 0.2, worry: lt > 3.8 && lt < 10.6 ? 0.5 : 0, look: shy ? [-0.2, 0.9] : [-0.6, 0.2], browRaise: lt > 3.8 && lt < 6 ? 0.6 : 0, eyeOpen: shy ? 0.55 : undefined }, {
    arms: (c, P, who) => { if (range(lt, 3.9, 4.5) * (1 - range(lt, 10.6, 11.2)) <= 0) relaxArms(c, P, who, t, 0); },
    front: (c, P, who) => {
      const show = range(lt, 3.9, 4.5) * (1 - range(lt, 10.6, 11.2)); if (show <= 0) return;
      arm(c, P, who, -1, [lerp(-182, -120, show), lerp(455, 210, show)], { pose: 'none' }); medBox(c, -120, lerp(420, 110, show), 0.9, '#4a8ae8', 'ДАРЫ-А', -0.08); handF(c, -120, lerp(455, 210, show), 0.9, P, 0, 'hold', 1);
      arm(c, P, who, 1, [lerp(182, 120, show), lerp(455, 210, show)], { pose: 'none' }); medBox(c, 120, lerp(420, 110, show), 0.9, '#e8823a', 'ДАРЫ-Б', 0.08); handF(c, 120, lerp(455, 210, show), 0.9, P, 0, 'hold', -1);
    } });
  if (o.warn !== false) warnX(ctx, 720, 760, range(lt, 5.6, 6.1) * (1 - range(lt, 10.4, 10.7)));
  counter(ctx, 1400);
  person(ctx, 'ilyas', 300, 1330, 1.05, t, { smile: lt > 11 && lt < 16 ? 0.6 : 0.1, worry: lt > 3.8 && lt < 11 ? 0.6 : 0, look: [0.6, 0], browRaise: lt > 4 && lt < 11 ? 0.5 : 0.1 }, { rot: -0.03 });
  if (lt < 3.8) { ctx.save(); ctx.translate(520, 1450); ctx.rotate(-0.1); ctx.fillStyle = '#fff'; ctx.fillRect(-90, -50, 180, 110); ctx.fillStyle = '#9aa'; for (let i = 0; i < 4; i++) ctx.fillRect(-70, -30 + i * 22, 140 - i * 20, 8); ctx.restore(); }
}
function sPharmacy(ctx, t, lt) {
  // 83.5 .. 104.6 ; бейдж 104.6 .. 107.6
  if (lt >= 21.1) {
    bgLayer('ph_b', 24, pharmacyBg, t); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, 0, W, H);
    badgeClose(ctx, range(lt, 21.1, 24.1)); return;
  }
  const fx = focusX(t, { ilyas: 380, amina: 680 }, 540);
  ctx.save(); cam(ctx, fx, H * 0.5, 1.12);
  pharmacyScene(ctx, t, lt);
  ctx.restore();
  tagAt(ctx, lt, 5.8, 10.6, 'Бирге ичүүгө болбойт!', 230, '#e8323c');
}
// ---------- Токтосун кирет ----------
function toktosunEnter(x, t, lt) {
  // x — контекст, lt — от 107.6
  const shock = lt > 3.2;
  x.save(); cam(x, shock ? 700 : 600, H * 0.46, shock ? 1.12 + range(lt, 3.2, 3.5) * 0.2 : 1.05);
  bgLayer2(x, 'te_bg', 7, pharmacyBg, t);
  person(x, 'aminaCoat', 520, 1180, 0.95, t, { worry: shock ? 0.8 : 0.2, look: shock ? [0.7, 0] : [0.6, 0], browRaise: shock ? 0.8 : 0 }, {});
  counter(x, 1400);
  const walk = easeOut(range(lt, 0, 1.2));
  person(x, 'toktosun', lerp(1250, 850, walk), 1300, 1.08, t, { smile: shock ? 0 : 0.6, wide: shock ? 1 : 0, browRaise: shock ? 1 : 0.3, anger: lt > 4.3 ? 0.6 : 0, look: shock ? [-1, 0] : [-0.6, 0] }, {});
  person(x, 'ilyas', 180, 1330, 1.05, t, { worry: 0.7, browRaise: 0.6, look: [0.8, 0] }, {});
  x.restore();
}
function bgLayer2(x, name, blur, draw, t) { const [c, y] = layer(name); draw(y, t); drawBlurred(x, c, blur); }
function sToktosun(ctx, t, lt) {
  if (lt < 5.6) { toktosunEnter(ctx, t, lt); if (lt > 3.2 && lt < 3.45) { ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.fillRect(0, 0, W, H); } return; }
  freezeFrame(ctx, 'te_freeze', 107.6 + 5.55, (x, tt) => { x.fillStyle = '#000'; x.fillRect(0, 0, W, H); toktosunEnter(x, tt, 5.55); }, lt - 5.6, 560, H * 0.45, 1.2);
  toBeContinued(ctx, lt - 5.7);
}

const S = [
  [0.0, sQuake], [17.7, sPromise], [31.6, sLetterCard], [36.4, sAirport], [50.2, sGrandma],
  [73.0, sAngry], [83.5, sPharmacy], [107.6, sToktosun], [STUDIO, sStudio],
];
const renderFrame = makeRender(S, { END, TITLE_AT: 30.7, cool: (t) => t < 36.4, subsY: (t) => (t >= 60.4 && t < 65.6) ? 1700 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
