// ===== «УБАДА» — 19-бөлүм: «Издөө» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
function erlanNote(x, t, lt) {
  x.save(); cam(x, 540, 1060, 1.35 + lt * 0.02);
  bgL(x, 'en_bg', 8, roomBg, t);
  person(x, 'erlan', 540, 1300, 1.0, t, { worry: 1, wide: 0.7, browRaise: 1, look: [-0.2, 0.2] }, { arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, [60, 200], { pose: 'hold', inward: true }); } });
  oldPaper(x, 600, 1480, 300, 200, -0.06, [['Мени', -20, 44], ['издебегиле', 34, 44]], { bg: '#f6f2ea' });
  x.restore();
}
function sRecap(ctx, t, lt) { erlanNote(ctx, t, lt); recapChrome(ctx, lt, en('s00') + 1.2); }
// ---------- көчө: издөө ----------
function search(x, t, lt) {
  const fx = focusX(t, { ilyas: 340, erlan: 740 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.45), 1080, 1.2);
  bgL(x, 'ss_bg', 6, nightStreet, t);
  person(x, 'ilyas', 340, 1300, 1.0, t, { worry: 0.6, browRaise: 0.5, look: [0.8, 0] }, {});
  person(x, 'erlan', 740, 1300, 0.98, t, { worry: 0.9, browRaise: 0.8, eyeOpen: t > st('s02') ? 0.7 : 1, look: t > st('s02') + 1 ? [0.2, -0.3] : [-0.8, 0] }, { arms: gestR(t, st('s02') + 0.6, en('s02'), [200, 120]) });
  x.restore(); night(x, 0.3);
}
function sSearch(ctx, t, lt) { search(ctx, t, lt); fadeIn(ctx, lt, 0.5); }
// ---------- уранды: Бакыт ----------
const XR = { ilyas: 220, bakyt: 560, erlan: 880 };
function ruins(x, t, lt) {
  const fx = focusX(t, XR, 540), arr = easeOut(range(t, st('s04') - 2.4, st('s04') - 0.6));
  x.save(); cam(x, lerp(540, fx, 0.35), 1080, 1.1);
  bgL(x, 'rn_bg', 5, ruinsBg, t); dust(x, t, 50, 0.25);
  person(x, 'bakyt', 560, 1320, 0.95, t, { worry: 0.9, eyeOpen: 0.5, tears: t > st('s03') + 1 ? 0.5 : 0.2, smile: t > st('s07') + 1 ? 0.3 : 0, look: t > st('s04') ? [-0.6, 0.1] : [0, 0.5] }, {});
  if (arr > 0) { person(x, 'ilyas', lerp(-220, 220, arr), 1320, 0.95, t, { worry: 0.4, smile: t > st('s07') ? 0.4 : 0, look: [0.8, 0] }, {}); person(x, 'erlan', lerp(1300, 880, arr), 1320, 0.93, t, { worry: 0.6, tears: t > st('s05') ? 0.4 : 0, look: [-0.8, 0] }, { arms: gestR(t, st('s05'), en('s05'), [-120, 260]) }); }
  x.restore(); night(x, 0.2);
}
function sRuins(ctx, t, lt) { ruins(ctx, t, lt); fadeIn(ctx, lt, 0.6); if (lt < 2.6) captionCard(ctx, 'Эски кассанын орду', lt, 2.6, 760); }
// ---------- Кадырдын эшиги ----------
function door(x, t, lt) {
  const op = easeInOut(range(lt, 0.4, 1.4));
  x.save(); cam(x, 540, 1080, 1.12);
  bgL(x, 'dr_bg', 6, aminaHome, t);
  doorFrame(x, 640, 300, 700, op, '#7a4a2a');
  person(x, 'kadyr', lerp(1100, 860, op), 1300, 0.9, t, { smile: 0.4, tears: 0.3, look: [-0.8, 0] }, { arms: gestR(t, st('s08') + 0.5, en('s08') + 1, [-150, 200]) });
  person(x, 'bakyt', 380, 1310, 0.94, t, { worry: 0.6, eyeOpen: 0.6, tears: 0.5, smile: t > en('s08') ? 0.3 : 0, look: [0.8, 0] }, {});
  person(x, 'ilyas', 140, 1320, 0.9, t, { smile: 0.4, look: [0.8, 0] }, {});
  x.restore();
}
// ---------- Стамбулдан кат ----------
const MSG = { title: 'Istanbul Office', sub: 'Selim Bey', col: '#d84a5a', lines: ['Келишимди бузганың үчүн', '10 000 $ айып төлөйсүң.', 'Мөөнөтү — 10 күн.'], time: '23:05' };
function ilyasMsg(x, t) {
  x.save(); cam(x, 540, 1060, 1.45);
  bgL(x, 'im_bg', 9, aminaHome, t); night(x, 0.35);
  person(x, 'ilyas', 540, 1300, 1.0, t, { worry: 1, wide: 0.4, browRaise: 1, look: [0, 0.5] }, { arms: phoneArm([60, 150]) });
  x.restore();
}
function sDoor(ctx, t, lt) {
  const a = st('s09') - 0.3, b = en('s09') + 0.4;
  if (t > a && t < b) { phoneCloseup(ctx, t, t - a, (c, w, hh) => msg2(c, w, hh, range(t - a, 0.2, 1.0), MSG), charIlyas(), '#c9a273'); night(ctx, 0.2); return; }
  if (t > b) { cliff(ctx, t, 'm19_fr', en('s10') + 0.15, ilyasMsg, 540, H * 0.36); return; }
  door(ctx, t, lt); fadeIn(ctx, lt);
}
const S = [[0.0, sRecap], [en('s00') + 1.2, sSearch], [en('s02') + 2.2, sRuins], [en('s07') + 2.2, sDoor], [STUDIO, sStudio]];
const renderFrame = makeRender(S, { END, TITLE_AT: en('s00') + 1.3, cool: (t) => t < en('s00') + 1.2 || (t > st('s09') - 0.3 && t < STUDIO), subsY: (t) => t > st('s09') - 0.3 && t < en('s09') + 0.4 ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
