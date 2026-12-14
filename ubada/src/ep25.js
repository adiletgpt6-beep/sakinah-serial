// ===== «УБАДА» — 25-бөлүм: «Күбө» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
function erlanClose(x, t, lt) {
  x.save(); cam(x, 540, 1060, 1.45 + lt * 0.02);
  bgL(x, 'ec_bg', 8, studioBg, t);
  person(x, 'erlan', 540, 1300, 1.0, t, { anger: 0.3, browRaise: 0.6, look: [-0.2, 0] }, { arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, [60, 220], { pose: 'hold', inward: true }); } });
  x.restore();
}
function sRecap(ctx, t, lt) { erlanClose(ctx, t, lt); recapChrome(ctx, lt, en('y00') + 1.0); }
// ---------- Бакыттын чечими ----------
const XB = { bakyt: 260, erlan: 540, toktosun: 800, kadyr: 1000 };
function decide(x, t) {
  const fx = focusX(t, { bakyt: 280, erlan: 540, toktosun: 760, kadyr: 900 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.4), 1090, 1.12);
  bgL(x, 'dc_bg', 6, roomBg, t);
  person(x, 'bakyt', 230, 1300, 0.94, t, { browRaise: 0.4, anger: t > st('y03') ? 0.2 : 0, eyeOpen: 0.8, tears: t > st('y03') ? 0.3 : 0, look: [0.8, 0] }, { arms: gestR(t, st('y01'), en('y01'), [150, 220]) });
  person(x, 'erlan', 480, 1310, 0.92, t, { worry: 0.8, browRaise: 0.8, look: [-0.8, 0] }, {});
  person(x, 'toktosun', 730, 1300, 0.92, t, { browRaise: 0.4, smile: 0.2, look: [-0.8, 0] }, { arms: gestR(t, st('y04'), en('y04'), [-150, 230]) });
  person(x, 'kadyr', 950, 1300, 0.9, t, { browRaise: 0.3, look: [-0.8, 0] }, {});
  x.restore();
}
function sDecide(ctx, t, lt) { decide(ctx, t); fadeIn(ctx, lt); }
// ---------- чоң апанын убадасы ----------
function promise(x, t) {
  const fx = focusX(t, { grandma: 300, ilyas: 760 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.35), 1080, 1.05);
  bgL(x, 'pm_bg', 6, grandmaRoom, t);
  elders(x, 760, 0, 7, 0.6);
  person(x, 'grandma', 300, 1310, 0.92, t, { smile: 0.4, tears: 0.3, browRaise: 0.4, look: [0.8, 0] }, { arms: cane });
  person(x, 'ilyas', 620, 1320, 0.9, t, { smile: t > st('y07') ? 0.5 : 0.2, look: [-0.8, 0] }, { arms: t > st('y07') - 0.2 && t < en('y07') + 0.8 ? heartHands : null });
  person(x, 'erlan', 880, 1320, 0.86, t, { smile: 0.2, look: [-0.8, 0] }, {});
  x.restore();
}
// ---------- түн: машина ээрчийт ----------
function chase(x, t, lt) {
  x.save(); cam(x, 540, 1060, 1.0);
  bgL(x, 'ch_bg', 4, nightStreet, t); night(x, 0.25);
  const k = lt * 220; car(x, 760 - k * 0.6, 1420, 1.0, '#6a5a3a', true); car(x, 1300 - k * 0.55, 1430, 1.0, '#14161c', true);
  x.restore();
}
function bakytCall(x, t) {
  x.save(); cam(x, 540, 1060, 1.45);
  bgL(x, 'bc_bg', 9, mosqueNight, t);
  person(x, 'bakyt', 540, 1300, 1.0, t, { worry: 1, wide: 0.5, browRaise: 1, look: [0.6, 0] }, { arms: atEar });
  x.restore();
}
function erlanPanic(x, t) {
  x.save(); cam(x, 540, 1060, 1.45);
  bgL(x, 'ep_bg', 8, roomBg, t); night(x, 0.4);
  person(x, 'erlan', 540, 1300, 1.0, t, { worry: 1, wide: 0.9, browRaise: 1, look: [0.4, 0.1] }, { arms: atEar });
  x.restore();
}
function sNight(ctx, t, lt) {
  if (t < st('y08') - 0.2) { promise(ctx, t); fadeIn(ctx, lt); return; }
  if (t < st('y08') + 1.6) { chase(ctx, t, t - st('y08') + 0.2); return; }
  if (t < en('y08') + 0.3) { splitScreen(ctx, t - st('y08') - 1.6, () => { ctx.translate(0, -620); bakytCall(ctx, t); }, () => { ctx.translate(0, 220); erlanPanic(ctx, t); }); return; }
  cliff(ctx, t, 'y25_fr', en('y09') + 0.15, erlanPanic, 540, H * 0.36);
}
const S = [[0.0, sRecap], [en('y00') + 1.0, sDecide], [en('y05') + 2.2, sNight], [STUDIO, sStudio]];
const renderFrame = makeRender(S, { END, TITLE_AT: en('y00') + 1.1, cool: (t) => t < en('y00') + 1.0 || (t > st('y08') - 0.2 && t < STUDIO), subsY: (t) => t > st('y08') + 1.6 && t < en('y08') + 0.3 ? 1000 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
