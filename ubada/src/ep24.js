// ===== «УБАДА» — 24-бөлүм: «Жасалма кагаз» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
function finalShot(x, t) {
  x.save(); cam(x, 540, 1080, 1.35);
  bgL(x, 'fs_bg', 8, aminaHome, t); night(x, 0.45);
  person(x, 'ilyas', 380, 1300, 1.0, t, { anger: 0.4, worry: 0.4, eyeOpen: 0.75, browRaise: 0.4, look: [0.3, 0] }, {});
  person(x, 'amina', 800, 1310, 0.95, t, { worry: 0.9, look: [-0.8, 0] }, {});
  x.restore();
}
function sRecap(ctx, t, lt) { finalShot(ctx, t); recapChrome(ctx, lt, en('x00') + 1.0); }
function home(x, t) {
  const fx = focusX(t, { kadyr: 300, ilyas: 760 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.45), 1090, 1.2);
  bgL(x, 'hm_bg', 6, aminaHome, t);
  person(x, 'kadyr', 300, 1300, 1.0, t, { browRaise: 0.4, worry: 0.3, look: [0.8, 0] }, { arms: gestR(t, st('x01'), en('x01'), [150, 220]) });
  person(x, 'ilyas', 760, 1310, 1.0, t, { worry: 0.4, browRaise: 0.4, look: [-0.8, 0] }, { arms: t > st('x02') + 1.5 ? phoneArm([80, 160]) : null });
  x.restore();
}
function sHome(ctx, t, lt) { home(ctx, t); fadeIn(ctx, lt); if (lt < 2.2) captionCard(ctx, 'Эртең менен', lt, 2.2, 760); }
// ---------- жарнама: англисче ----------
function adSegs() {
  const a = st('x03') + 0.6, b = st('x05') - 0.3, d = en('x05') + 1.0;
  return [
    [a, b, (c, w, hh, k) => { const en_ = k > 1.8; const m = envGreet(c, w, hh, { names: 'E M M A   &   T I M U R', greet: en_ ? 'Dear Michael!' : 'Урматтуу Michael!', sub: en_ ? 'You’re invited to our wedding!' : 'Сизди үйлөнүү үлпөт тоюбузга чакырабыз!', lang: en_ ? 5 : 0, menu: k > 0.8 && k < 1.8 ? range(k, 0.8, 1.1) : 0, sel: 5 }); if (m) { tapFx(c, m.lang[0], m.lang[1], range(k, 0.4, 0.9)); if (m.menuY) tapFx(c, m.menuX, m.menuY(5), range(k, 1.3, 1.8)); } return m; },
      [[0.2, 'English — англисче', '#2f7bf0'], [2.0, 'Dear Michael!', '#7a5ae8']]],
    [b, d, (c, w, hh, k) => admX(c, w, hh, { cy: lerp(700, 1000, easeInOut(range(k, 0.2, 1.4))), z: 1.1, cnt: [31, 88, 2], tabs: [33, 31, 2], c1: { name: 'Michael Brown', st: 'yes', wish: 'Congratulations! See you there!' }, hide2: 1, hl: [1, range(k, 1.4, 2.4)] }), [[0.2, 'Жооп — админкада', '#2a9a6a']]],
  ];
}
const MSG = { title: 'Selim Bey', sub: 'Istanbul Office', col: '#d84a5a', lines: ['Биз эч кандай арыз', 'жазган эмеспиз.', 'Бул кагаз — жасалма.'], time: '15:37' };
function trio(x, t, o = {}) {
  const fx = focusX(t, { ilyas: 320, dos: 760, erlan: 760 }, 540);
  const er = easeOut(range(t, st('x08') - 1.4, st('x08') - 0.3));
  x.save(); cam(x, lerp(540, fx, 0.45), 1090, o.z ?? 1.18);
  bgL(x, 'tr_bg', 6, studioBg, t);
  person(x, 'ilyas', 320, 1300, 1.0, t, { smile: t > st('x06') && t < st('x07') ? 0.5 : 0, wide: t > st('x08') ? 0.5 : 0, browRaise: 0.6, look: [0.8, 0] }, {});
  person(x, 'dos', lerp(760, 960, er), 1290, 1.0, t, { wide: t > st('x07') ? 0.6 : 0, browRaise: 0.8, look: [-0.8, 0] }, {});
  if (er > 0) person(x, 'erlan', lerp(1300, 700, er), 1310, 0.98, t, { anger: 0.3, browRaise: 0.6, eyeOpen: 0.8, look: [-0.8, 0] }, { arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, [60, 220], { pose: 'hold', inward: true }); } });
  x.restore();
}
function sStud(ctx, t, lt) {
  if (adBlock(ctx, t, adSegs())) return;
  const a = st('x06') - 0.3, b = en('x06') + 0.3;
  if (t > a && t < b) { phoneCloseup(ctx, t, t - a, (c, w, hh) => msg2(c, w, hh, range(t - a, 0.3, 1.0), MSG), charIlyas(), '#c9a273'); return; }
  if (t >= st('x08') - 0.3) { cliff(ctx, t, 'x24_fr', en('x08') + 0.15, (x, tt) => trio(x, tt, { z: 1.3 }), 640, H * 0.38); return; }
  if (t < a) studioDuo(ctx, t, { il: { smile: 0.2 } }); else trio(ctx, t);
  fadeIn(ctx, lt);
}
const S = [[0.0, sRecap], [en('x00') + 1.0, sHome], [en('x02') + 2.2, sStud], [STUDIO, sStudio]];
const renderFrame = makeRender(S, { END, TITLE_AT: en('x00') + 1.1, cool: (t) => t < en('x00') + 1.0 || (t > st('x08') - 0.3 && t < STUDIO), subsY: (t) => inAd(t, adSegs()) || (t > st('x06') - 0.3 && t < en('x06') + 0.3) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
