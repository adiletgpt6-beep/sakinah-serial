// ===== «УБАДА» — 15-бөлүм: «Кечирим» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const L = (id) => (window.LINES || []).find((l) => l.id === id) || { start: 0, dur: 3 };
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
const st = (id) => L(id).start, en = (id) => L(id).start + (L(id).dur || 3);
function relaxL(c, P, who) { arm(c, P, who, -1, [-182, 455], { pose: 'open', hs: 0.95 }); }
function bgL(x, name, blur, draw, t) { const [c, y] = layer(name); draw(y, t); drawBlurred(x, c, blur); }
function fadeIn(ctx, lt, d = 0.4, col = '0,0,0') { if (lt < d) { ctx.fillStyle = `rgba(${col},${1 - lt / d})`; ctx.fillRect(0, 0, W, H); } }
// ---------- recap: Эрлан ----------
function erlanPanic(x, t, lt) {
  x.save(); cam(x, 540, 1060, 1.5 + lt * 0.02);
  bgL(x, 'ep_bg', 8, roomBg, t); elders(x, 760, 0.8, 7, 0.62);
  person(x, 'erlan', 540, 1300, 1.0, t, { worry: 1, wide: 0.8, browRaise: 1, look: [0.3, 0.7] }, {});
  x.restore();
}
function sRecap(ctx, t, lt) { erlanPanic(ctx, t, lt); recapChrome(ctx, lt, 4.6); }
// ---------- ооруканадагы коридор ----------
function hallShot(x, t, lt) {
  const fx = focusX(t, { erlan: 230, ilyas: 520, aminaCoat: 880 }, 540);
  const am = easeOut(range(t, st('o02') - 1.6, st('o02') - 0.4));
  x.save(); cam(x, lerp(540, fx, 0.45), 1100, 1.12);
  bgL(x, 'hl_bg', 6, hospitalBg, t);
  person(x, 'erlan', 230, 1300, 0.92, t, { worry: 0.7, smile: t > st('o01') + 2 ? 0.2 : 0, eyeOpen: 0.65, tears: 0.3, look: [0.8, 0] }, {});
  person(x, 'ilyas', 520, 1320, 0.95, t, { worry: 0.5, smile: t > st('o02') + 2 ? 0.3 : 0, look: t > st('o02') - 0.4 ? [0.8, 0] : [-0.8, 0] }, {});
  if (am > 0) person(x, 'aminaCoat', lerp(1250, 880, am), 1290, 0.88, t, { smile: 0.2, look: [-0.6, 0.35], eyeOpen: 0.6 }, {
    arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, [60, 330], { pose: 'hold', inward: true }); c.fillStyle = '#f6f8fa'; c.fillRect(-10, 250, 150, 190); c.strokeStyle = '#8aa'; c.lineWidth = 4; c.strokeRect(-10, 250, 150, 190); } });
  x.restore();
}
function sHall(ctx, t, lt) { hallShot(ctx, t, lt); fadeIn(ctx, lt, 0.5); if (lt < 2.6) captionCard(ctx, 'Оорукана', lt, 2.6, 800); }
// ---------- палата: кечирим ----------
function wardShot(x, t, lt) {
  const fx = focusX(t, { bakyt: 540, kadyr: 190, toktosun: 900 }, 540);
  const tear = range(t, en('o06') - 0.8, en('o06') + 0.2);
  x.save(); cam(x, lerp(540, fx, 0.35), 1100, 1.08);
  bgL(x, 'wd_bg', 6, hospitalBg, t);
  person(x, 'kadyr', 170, 1300, 0.9, t, { worry: 0.3, browRaise: 0.4, smile: t > en('o04') ? 0.15 : 0, look: [0.8, 0.1] }, {});
  person(x, 'toktosun', 920, 1300, 0.9, t, { worry: 0.3, browRaise: 0.3, smile: t > en('o06') ? 0.25 : 0, look: [-0.8, 0.1] }, {});
  patientInBed(x, t, 'bakyt', 540, 1470, 0.74, { worry: 0.8, eyeOpen: 0.55, tears: t > st('o03') + 2 ? 0.6 : 0.2, browRaise: 0.8, look: t > st('o05') ? [0.4, 0.2] : [-0.3, 0.1] });
  if (t > st('o05') + 1.6 && t < en('o06') + 1.6) {
    const a = 1 - range(t, en('o06') + 0.6, en('o06') + 1.6);
    x.save(); x.globalAlpha = a;
    x.save(); x.translate(-tear * 90, tear * 40); x.rotate(-tear * 0.3); oldPaper(x, 430, 1400, 220, 280, -0.04, [['КАРЫЗ', -50, 38, '700 38px Georgia, serif'], ['10 000 $', 20, 34]]); x.restore();
    if (tear > 0) { x.save(); x.translate(tear * 90, tear * 50); x.rotate(tear * 0.35); oldPaper(x, 660, 1400, 220, 280, 0.04, [['Т.', 10, 46]]); x.restore(); }
    x.restore();
  }
  x.restore();
}
function erlanClose(x, t, lt) {
  x.save(); cam(x, 540, 1060, 1.5 + lt * 0.02);
  bgL(x, 'ec_bg', 8, hospitalBg, t);
  person(x, 'erlan', 540, 1300, 1.0, t, { smile: 0.2, browRaise: 0.4, eyeOpen: 0.8, look: [-0.5, 0] }, { arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, [-60, 180], { pose: 'open', inward: true }); } });
  x.restore();
}
function sWard(ctx, t, lt) {
  if (t > st('o07') - 0.3) { erlanClose(ctx, t, t - st('o07')); return; }
  wardShot(ctx, t, lt); fadeIn(ctx, lt);
}
// ---------- кубаныч — жана жаңы кабар ----------
function joyShot(x, t, lt) {
  const dz = easeOut(range(t, st('o10') - 1.2, st('o10') - 0.2));
  const fx = focusX(t, { toktosun: 300, ilyas: 720, dos: 760 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.45), 1080, 1.2);
  bgL(x, 'jy_bg', 6, hospitalBg, t);
  person(x, 'toktosun', 280, 1300, 0.98, t, { smile: 0.5, browRaise: 0.3, look: [0.8, 0] }, { arms: (c, P, who) => { relaxL(c, P, who); const g = t > st('o08') && t < st('o08') + 2; arm(c, P, who, 1, g ? [140, 240] : [182, 455], { pose: 'open' }); } });
  const shock = t > st('o10') + 0.3;
  person(x, 'ilyas', 680, 1320, 1.0, t, { smile: shock ? 0 : 0.8, wide: shock ? 0.9 : 0, worry: shock ? 0.9 : 0, browRaise: shock ? 1 : 0.4, tears: t > st('o08') + 2 && !shock ? 0.3 : 0, look: shock ? [0.8, 0] : [-0.8, 0] }, {});
  if (dz > 0) person(x, 'dos', lerp(1300, 940, dz), 1290, 0.95, t, { worry: 1, wide: 0.6, browRaise: 1, look: [-0.8, 0] }, {});
  x.restore();
}
function sJoy(ctx, t, lt) {
  const fz = en('o10') + 0.15;
  if (t < fz) { joyShot(ctx, t, lt); fadeIn(ctx, lt); return; }
  freezeFrame(ctx, 'j15_fr', fz, (x, tt) => { x.fillStyle = '#000'; x.fillRect(0, 0, W, H); joyShot(x, tt, 0); }, t - fz, 680, H * 0.38, 1.25);
  toBeContinued(ctx, t - fz - 0.1);
}
const S = [[0.0, sRecap], [4.6, sHall], [en('o02') + 2.2, sWard], [en('o07') + 2.2, sJoy], [STUDIO, sStudio]];
const renderFrame = makeRender(S, { END, TITLE_AT: 4.7, cool: (t) => t < 4.6 || (t > st('o10') && t < STUDIO), subsY: () => 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
