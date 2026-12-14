// ===== «УБАДА» — 27-бөлүм: «Сүйүнчү» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
function homeDuo(x, t) {
  const fx = focusX(t, { ilyas: 330, amina: 780 }, 540);
  const joy = t > st('h02');
  x.save(); cam(x, lerp(540, fx, 0.35), 1080, 1.3);
  bgL(x, 'hd_bg', 8, aminaHome, t);
  person(x, 'ilyas', 320, 1310, 1.0, t, { worry: t < st('h01') + 2 ? 0.8 : 0, wide: t > st('h01') + 2 && !joy ? 0.6 : 0, smile: joy ? 0.9 : 0, tears: joy ? 0.4 : 0, browRaise: 0.8, look: [0.8, 0] }, { arms: joy && t < en('h02') ? prayHands : null });
  person(x, 'amina', 780, 1310, 0.95, t, { smile: t > st('h01') ? 0.6 : 0.25, eyeOpen: 0.75, tears: joy ? 0.3 : 0, look: [-0.6, 0.2] }, {});
  x.restore();
}
function sRecap(ctx, t, lt) { homeDuo(ctx, t); if (t < en('h00') + 0.6) recapChrome(ctx, lt, en('h00') + 0.6); }
// ---------- чоң апанын бөлмөсү ----------
function family(x, t) {
  const fx = focusX(t, { grandma: 200, gulnara: 840, amina: 540 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.35), 1090, 1.12);
  bgL(x, 'fm_bg', 6, grandmaRoom, t);
  person(x, 'grandma', 200, 1320, 0.86, t, { smile: 0.9, tears: 0.4, look: [0.8, 0] }, { arms: t > st('h03') && t < st('h03') + 1.8 ? heartHands : cane });
  person(x, 'amina', 540, 1310, 0.92, t, { smile: 0.6, eyeOpen: 0.75, look: t > st('h04') ? [0.8, 0] : [-0.8, 0] }, {});
  person(x, 'gulnara', 860, 1310, 0.94, t, { smile: 0.7, browRaise: 0.4, look: [-0.8, 0] }, { arms: gestR(t, st('h04'), en('h04'), [-150, 220]) });
  x.restore();
}
function sFam(ctx, t, lt) { family(ctx, t); fadeIn(ctx, lt, 0.5); }
// ---------- көчө: сот кабары ----------
function elders2(x, t) {
  const fx = focusX(t, { kadyr: 330, toktosun: 760 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.35), 1080, 1.28);
  bgL(x, 'el_bg', 8, courtBg, t);
  person(x, 'kadyr', 330, 1300, 1.0, t, { browRaise: 0.5, smile: 0.2, look: [0.8, 0] }, { arms: gestR(t, st('h05'), en('h05'), [150, 220]) });
  person(x, 'toktosun', 760, 1300, 1.0, t, { tears: t > st('h06') ? 0.3 : 0, browRaise: 0.4, look: [-0.8, 0] }, { arms: t > st('h06') && t < en('h06') ? prayHands : null });
  x.restore();
}
function sCourt(ctx, t, lt) { elders2(ctx, t); fadeIn(ctx, lt, 0.5); if (lt < 2.4) captionCard(ctx, 'Прокуратурада', lt, 2.4, 760); }
// ---------- түн: белгисиз номер ----------
const SMS = { title: '+996 *** *** ***', sub: 'Белгисиз номер', col: '#5a5a6a', lines: ['Сотто сүйлөсөңөр,', 'өкүнөсүңөр.'], time: '23:14' };
function nightDuo(x, t) {
  const fx = focusX(t, { ilyas: 330, kadyr: 760 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.35), 1080, 1.3);
  bgL(x, 'nd_bg', 8, aminaHome, t); night(x, 0.45);
  person(x, 'ilyas', 330, 1310, 1.0, t, { worry: 0.8, browRaise: 0.8, look: [0.8, 0] }, { arms: phoneArm([60, 150]) });
  person(x, 'kadyr', 770, 1300, 1.0, t, { browRaise: 0.4, look: [-0.8, 0] }, { arms: gestR(t, st('h08'), en('h08'), [-150, 220]) });
  x.restore();
}
function dosCall(x, t) {
  x.save(); cam(x, 540, 1060, 1.45);
  bgL(x, 'dc_bg', 9, studioBroken, t);
  person(x, 'dos', 540, 1300, 1.0, t, { worry: 1, wide: 0.8, browRaise: 1, look: [0.3, 0.1] }, { arms: atEar });
  x.restore();
}
function sNight(ctx, t, lt) {
  const a = st('h07') - 0.3, b = en('h07') + 0.3;
  if (t > a && t < b) { phoneCloseup(ctx, t, t - a, (c, w, hh) => msg2(c, w, hh, range(t - a, 0.2, 1.0), SMS), charIlyas(), '#c9a273'); night(ctx, 0.2); return; }
  if (t > st('h09') - 0.4) { cliff(ctx, t, 'h27_fr', en('h09') + 0.15, dosCall, 540, H * 0.36); return; }
  nightDuo(ctx, t); fadeIn(ctx, t < a ? lt : t - b, 0.4);
}
const S = [[0.0, sRecap], [en('h02') + 2.2, sFam], [en('h04') + 2.2, sCourt], [en('h06') + 2.2, sNight], [STUDIO, sStudio]];
const renderFrame = makeRender(S, { END, TITLE_AT: en('h00') + 0.7, cool: (t) => t < en('h00') + 0.6 || (t > en('h06') + 2.2 && t < STUDIO), subsY: (t) => t > st('h07') - 0.3 && t < en('h07') + 0.3 ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
