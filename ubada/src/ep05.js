// ===== «УБАДА» — 5-бөлүм: «Конок» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const END = 110.15, STUDIO = 99.75;

function relaxL(c, P, who) { arm(c, P, who, -1, [-182, 455], { pose: 'open', hs: 0.95 }); }
function bgL(x, name, blur, draw, t) { const [c, y] = layer(name); draw(y, t); drawBlurred(x, c, blur); }

// ---------- recap: Бакыт телефондо ----------
function sRecap(ctx, t, lt) {
  ctx.save(); cam(ctx, 500, 1050, 1.25 + lt * 0.012);
  bgLayer('cl_bg', 7, nightStreet, t); car(ctx, 760, 1210, 1.0, '#14161c', false);
  person(ctx, 'bakyt', 430, 1320, 1.08, t, { anger: 0.5, look: [0.5, 0.2], eyeOpen: 0.6, smile: 0.2 }, { arms: (c, P, who) => { relaxL(c, P, who); phoneAtEar(c, P, who, 1); } });
  ctx.restore();
  ctx.save(); ctx.fillStyle = rg(ctx, W / 2, H * 0.45, 200, 1100, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(40,0,10,0.55)']]); ctx.fillRect(0, 0, W, H); ctx.restore();
  recapChrome(ctx, lt, 4.6);
}

// ---------- чоң апанын бөлмөсү: Бакыт келет ----------
function visitShot(x, t, lt, o = {}) {
  // Бакыт эшиктен кирет (сол жак), Ильяс ортодо, чоң апа төшөктө (оң жак)
  const fx = o.cx ?? focusX(t, { bakyt: 300, ilyas: 520, grandma: 760 }, 540);
  x.save(); cam(x, lerp(560, fx, 0.4), H * 0.47, o.z || 1.02);
  bgL(x, 'v_bg', 8, grandmaRoom, t);
  doorFrame(x, 40, 300, 760, o.door ?? 0);
  grandmaInBed(x, t, 830, 1300, 0.95, Object.assign({ worry: 0.4, eyeOpen: 0.75, look: [-0.6, 0.1] }, o.gm || {}), { rot: 0.06, talk: 0 });
  person(x, 'ilyas', o.ix ?? 540, 1340, 1.02, t, Object.assign({ worry: 0.4, look: [-0.7, 0], browRaise: 0.3 }, o.il || {}), o.ilO || {});
  const bk = o.bakyt;
  if (bk !== undefined && bk > -0.5) {
    person(x, 'bakyt', lerp(-160, 170, bk), 1300, 0.98, t, Object.assign({ smile: 0.8, look: [0.7, 0] }, o.bkEx || {}), {
      arms: (c, P, who) => { relaxL(c, P, who); if (o.gift) { arm(c, P, who, 1, [170, 260], { pose: 'none' }); giftBox(c, 175, 200, 1.0); handF(c, 170, 260, 0.95, P, 0, 'hold', -1); } else arm(c, P, who, 1, [182, 455], { pose: 'open' }); } });
  }
  x.restore();
}
function sKnock(ctx, t, lt) {
  // 4.6 .. 10.0 ; e01 5.2 чоң апа
  visitShot(ctx, t, lt, { cx: 680, z: 1.16, ix: 470, gm: { look: [-0.6, 0.1], eyeOpen: 0.8 }, il: { look: [0.7, 0.1], worry: 0.2, smile: 0.2 } });
  knockText(ctx, 240, 620, range(lt, 0.2, 1.5));
  if (lt < 0.4) { ctx.fillStyle = `rgba(0,0,0,${1 - lt / 0.4})`; ctx.fillRect(0, 0, W, H); }
}
function sVisit(ctx, t, lt) {
  // 10.0 .. 38.8 ; e02 10.3 Бакыт, e03 17.0 чоң апа, e04 21.0 Бакыт, e05 27.5 Ильяс, e06 33.4 Бакыт кетет 35.5..38
  const walkIn = easeOut(range(lt, 0, 1.4)), walkOut = easeInOut(range(t, 35.6, 37.8));
  const look = t > 21 && t < 27.4; // Бакыт бөлмөнү карап жатат
  visitShot(ctx, t, lt, {
    door: 1 - range(t, 37.6, 38.4), bakyt: walkIn - walkOut * 1.6, gift: t < 21,
    bkEx: look ? { smile: 0.4, look: [Math.sin(t * 1.3) * 0.9, -0.1], browRaise: 0.5 } : t > 33 ? { smile: 1, look: [0.7, 0], mAdd: t < 34.6 ? 0.2 : 0 } : t > 17 && t < 21 ? { smile: 0.2, worry: 0.4, sweat: true, look: [0.8, 0] } : {},
    gm: t > 17 && t < 21 ? { anger: 0.4, worry: 0.2, eyeOpen: 0.7, look: [-0.8, 0] } : { worry: 0.6, eyeOpen: 0.7, look: [-0.8, 0] },
    il: t > 27.4 && t < 33.2 ? { anger: 0.2, look: [-0.7, 0], browRaise: 0.1, smile: 0.1 } : { worry: 0.5, look: [-0.7, 0], browRaise: 0.4 },
    ilO: t > 29 && t < 33 ? { arms: (c, P, who) => { arm(c, P, who, -1, [-300, 220], { pose: 'open', spread: 0.6 }); arm(c, P, who, 1, [182, 455], { pose: 'open' }); } } : {},
  });
}
// ---------- чоң апа айтып берет ----------
function flashBakyt(ctx, t, k) {
  // эскерүү: түн, касса, жаш Бакыт акчаны баштыкка салат
  ctx.save(); cam(ctx, 540, 1100, 1.15 + k * 0.01);
  ctx.fillStyle = '#1a1410'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#2e241c'; ctx.fillRect(0, 1250, W, H);
  ctx.fillStyle = '#4a3a2a'; ctx.fillRect(560, 820, 380, 430); ctx.fillStyle = '#2a2018'; ctx.fillRect(600, 860, 300, 180); // сейф
  ellipse(ctx, 750, 950, 40, 40, '#8a7a5a');
  const P = charBakyt({ hairFront: withMustache(hairDos, '#1a1414').front, hairBack: hairDos.back, wrinkles: 0, bags: 0.2 });
  ctx.save(); ctx.translate(380, 1260); ctx.scale(1.0, 1.0);
  drawChar2(ctx, 0, 0, 1, bodyBakyt, P, charBakyt({ hairFront: withMustache(hairDos, '#1a1414').front, hairBack: hairDos.back, wrinkles: 0, bags: 0.2, look: [0.8, 0.3], worry: 0.4, t }), 0.05, {
    arms: (c) => { arm(c, P, 'bakyt', -1, [-182, 455], { pose: 'open' }); arm(c, P, 'bakyt', 1, [300, 260], { pose: 'hold' }); c.fillStyle = '#3a2a1a'; c.beginPath(); c.roundRect(240, 280, 200, 220, 30); c.fill(); for (let i = 0; i < 4; i++) { c.fillStyle = '#7ab07a'; c.fillRect(260 + i * 40, 250 - (i % 2) * 14, 36, 60); } }, seed: 3 });
  ctx.restore();
  glow(ctx, 760, 700, 500, 'rgba(255,200,120,0.25)');
  ctx.restore(); sepia(ctx, 0.5);
  if (k < 0.3) { ctx.fillStyle = `rgba(255,255,255,${1 - k / 0.3})`; ctx.fillRect(0, 0, W, H); }
}
function confessShot(x, t, lt, o = {}) {
  const fx = focusX(t, { ilyas: 460, grandma: 720 }, 620);
  x.save(); cam(x, lerp(600, fx, 0.6), H * 0.47, 1.26 + lt * 0.004);
  bgL(x, 'cf_bg', 8, grandmaRoom, t);
  grandmaInBed(x, t, 760, 1300, 1.0, Object.assign({ worry: 0.9, eyeOpen: 0.65, look: [-0.7, 0.1], browRaise: 0.6 }, o.gm || {}), { rot: 0.06, talk: 0 });
  person(x, 'ilyas', 400, 1360, 1.02, t, Object.assign({ worry: 0.7, browRaise: 0.6, look: [0.7, 0.1] }, o.il || {}), {});
  x.restore();
}
function sConfess(ctx, t, lt) {
  // 38.8 .. 59.8 ; e07 39.3 (эскерүү 41.5..45.6), e08 45.9 Ильяс, e09 48.3 чоң апа
  if (t >= 41.5 && t < 45.6) { flashBakyt(ctx, t, t - 41.5); return; }
  confessShot(ctx, t, lt, {
    il: t > 45.6 && t < 48.3 ? { anger: 0.5, wide: 0.6, browRaise: 1, worry: 0.5, look: [0.7, 0.1] } : t > 48.3 ? { worry: 1, browRaise: 0.9, look: [0.7, 0.1] } : {},
    gm: t > 52 ? { worry: 1, eyeOpen: 0.4, look: [-0.4, 0.5], browRaise: 0.8 } : {},
  });
  if (lt < 0.4) { ctx.fillStyle = `rgba(0,0,0,${1 - lt / 0.4})`; ctx.fillRect(0, 0, W, H); }
}
// ---------- дарыкана: Эрлан гүл алып келет ----------
function sFlowers(ctx, t, lt) {
  // 59.8 .. 79.8 ; e10 60.5 Эрлан, e11 64.4 Амина, e12 69.9 Эрлан, e13 74.1 Амина
  const fx = focusX(t, { erlan: 380, amina: 720 }, 560);
  ctx.save(); cam(ctx, lerp(560, fx, 0.5), H * 0.47, 1.12);
  bgLayer('ph_bg', 7, pharmacyBg, t);
  const down = t > 64.3; // Амина көзүн төмөн салат
  person(ctx, 'aminaCoat', 740, 1180, 1.0, t, { smile: t < 64 ? 0.2 : 0.05, worry: down ? 0.35 : 0.1, look: down ? [-0.2, 0.9] : [-0.6, 0.2], eyeOpen: down ? 0.55 : undefined }, {
    arms: (c, P, who) => { relaxArms(c, P, who, t, 0); } });
  counter(ctx, 1400);
  const offer = easeOut(range(t, 60.6, 61.4)) * (1 - easeInOut(range(t, 78.0, 79.0)));
  person(ctx, 'erlan', 330, 1330, 1.05, t, { smile: t < 64.4 ? 0.8 : t > 69.8 && t < 73.8 ? 0.3 : 0, worry: t > 64.4 && t < 69.8 ? 0.4 : t > 74 ? 0.6 : 0.1, look: [0.6, 0], browRaise: t > 74 ? 0.6 : 0.2 }, {
    rot: -0.02,
    arms: (c, P, who) => { relaxL(c, P, who); const wx = lerp(182, 300, offer), wy = lerp(455, 230, offer); arm(c, P, who, 1, [wx, wy], { pose: 'none' }); bouquet(c, wx + 10, wy - 110, 1.2 + offer * 0.15, 0.25 - offer * 0.15); handF(c, wx, wy, 1.0, P, 0, 'hold', -1); } });
  ctx.restore();
}
// ---------- дарыкананын алды ----------
function outsideShot(x, t, lt, o = {}) {
  const fx = focusX(t, { ilyas: 330, amina: 780 }, 560);
  x.save(); cam(x, o.cx ?? lerp(560, fx, 0.45), 1080, o.z || 1.08);
  bgL(x, 'os_bg', 5, dayStreet, t);
  person(x, 'ilyas', 300, 1330, 1.0, t, Object.assign({ worry: 0.6, browRaise: 0.4, look: [0.7, 0.2] }, o.il || {}), {});
  person(x, 'aminaCoat', 800, 1320, 0.95, t, Object.assign({ look: [-0.3, 0.8], eyeOpen: 0.55, worry: 0.4 }, o.am || {}), {});
  x.restore();
}
function sOutside(ctx, t, lt) {
  // 79.8 .. 92.4 ; e14 80.6 Ильяс, e15 87.9 Амина
  const shock = t > 87.7;
  outsideShot(ctx, t, lt, { am: shock ? { wide: 0.8, browRaise: 1, worry: 0.8, look: [-0.6, 0.1] } : {} });
  captionCard(ctx, 'Дарыкананын алдында...', lt, 2.4, 380);
}
// ---------- Эрлан сүрөткө тартат ----------
function snapShot(x, t, lt) {
  // бурчтан: Эрлан дарактын артында, телефон менен
  x.save(); cam(x, 380, 1050, 1.2);
  bgL(x, 'sn_bg', 10, dayStreet, t);
  x.save(); x.translate(700, 0); x.scale(0.55, 0.55);
  person(x, 'ilyas', 300, 2100, 1.0, t, { worry: 0.7, look: [0.7, 0.2] }, {});
  person(x, 'aminaCoat', 760, 2090, 0.95, t, { wide: 0.6, browRaise: 0.9, worry: 0.8, look: [-0.6, 0.1] }, {});
  x.restore();
  // дарак (алдыңкы план)
  x.fillStyle = '#5a3a22'; x.fillRect(60, 300, 90, 1400); ellipse(x, 100, 380, 260, 240, '#3f7a4c'); ellipse(x, 30, 520, 200, 180, '#4f8a5c');
  person(x, 'erlan', 260, 1380, 1.05, t, { smile: lt > 2.5 ? 0.6 : 0.2, look: [0.9, 0], eyeOpen: 0.7, browRaise: 0.1 }, {
    arms: (c, P, who) => { relaxL(c, P, who); phoneInHand(c, P, who, '#1a2a3a', [150, 120], 1.4); } });
  x.restore();
}
function photoCard(ctx, t, k) {
  if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(k * 2);
  phone(ctx, W / 2, 900, lerp(0.7, 0.95, easeOut(k)), t, -0.04, (c, w, hh) => {
    c.save(); c.beginPath(); c.roundRect(0, 0, w, hh, 40); c.clip();
    c.translate(0, 160); c.scale(w / W, w / W); dayStreet(c, t);
    c.save(); c.translate(-120, 0); person(c, 'ilyas', 300, 1330, 1.0, t, { worry: 0.7, look: [0.7, 0.2] }, {}); person(c, 'aminaCoat', 760, 1320, 0.95, t, { wide: 0.6, browRaise: 0.9, worry: 0.8, look: [-0.6, 0.1] }, {}); c.restore();
    c.restore();
    c.fillStyle = 'rgba(0,0,0,0.75)'; c.fillRect(0, hh - 160, w, 160); ellipse(c, w / 2, hh - 80, 46, 46, '#fff');
  });
  ctx.restore();
}
function sSnap(ctx, t, lt) {
  // 92.4 .. 99.75 ; e16 92.7 ; «чык» 96.6 ; стоп-кадр 98.3
  if (lt < 4.2) { snapShot(ctx, t, lt); return; }
  if (lt < 4.45) { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); return; }
  ctx.fillStyle = '#0c0c10'; ctx.fillRect(0, 0, W, H);
  photoCard(ctx, 96.6, range(lt, 4.45, 5.0));
  if (lt > 5.9) toBeContinued(ctx, lt - 5.9);
}

const S = [
  [0.0, sRecap], [4.6, sKnock], [10.0, sVisit], [38.8, sConfess], [59.8, sFlowers], [79.8, sOutside], [92.4, sSnap], [STUDIO, sStudio],
];
const renderFrame = makeRender(S, { END, TITLE_AT: 4.7, cool: (t) => t < 4.6 || (t >= 41.5 && t < 45.6), subsY: (t) => (t >= 96.6 && t < STUDIO) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
