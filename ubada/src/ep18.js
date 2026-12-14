// ===== «УБАДА» — 18-бөлүм: «Ойгонуу» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
function aminaSad(x, t, lt) {
  x.save(); cam(x, 540, 1060, 1.45 + lt * 0.02);
  bgL(x, 'as_bg', 8, corridorBg, t); night(x, 0.25);
  person(x, 'aminaCoat', 540, 1300, 1.0, t, { worry: 0.9, eyeOpen: 0.6, tears: 0.3, look: [-0.5, 0.2] }, {});
  x.restore();
}
function sRecap(ctx, t, lt) { aminaSad(ctx, t, lt); recapChrome(ctx, lt, en('r00') + 1.2); }
// ---------- палата: чоң апа ойгонот ----------
function ward(x, t, lt) {
  const fx = focusX(t, { ilyas: 260, grandma: 560, kadyr: 880 }, 540);
  const wake = t > st('r02') - 0.8, kd = easeOut(range(t, st('r04') - 1.4, st('r04') - 0.3));
  x.save(); cam(x, lerp(540, fx, 0.35), 1000, t < st('r02') + 1 ? 1.2 : 1.08);
  bgL(x, 'wd_bg', 6, hospitalBg, t);
  person(x, 'ilyas', 170, 1310, 0.92, t, { worry: wake ? 0 : 0.8, tears: 0.4, smile: t > st('r03') ? 0.8 : 0, browRaise: t > st('r02') ? 0.8 : 0.4, look: [0.7, 0.3] }, { arms: t < st('r02') ? prayHands : null });
  patientInBed(x, t, 'grandma', 560, 1330, 0.72, { eyeOpen: wake ? lerp(0, 0.6, range(t, st('r02') - 0.8, st('r02'))) : 0, smile: t > st('r03') ? 0.4 : 0, worry: 0.3, look: [-0.5, 0.1] });
  if (kd > 0) person(x, 'kadyr', lerp(1300, 900, kd), 1300, 0.9, t, { smile: 0.5, tears: 0.3, look: [-0.8, 0.1] }, {});
  x.restore();
}
function sWard(ctx, t, lt) { ward(ctx, t, lt); fadeIn(ctx, lt, 0.5); if (lt < 2.4) captionCard(ctx, 'Эртеси таңда', lt, 2.4, 760); }
// ---------- Токтосун менен Дос: админка ----------
function shopShot(x, t) {
  const fx = focusX(t, { toktosun: 330, dos: 760 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.5), 1100, 1.2);
  bgL(x, 'sh_bg', 6, roomBg, t);
  person(x, 'toktosun', 330, 1290, 1.02, t, { browRaise: 0.4, smile: t > st('r09') - 0.5 ? 0.7 : 0.1, worry: t < st('r06') ? 0.4 : 0, look: [0.8, 0] }, { arms: gestR(t, st('r09'), en('r09'), [150, 230]) });
  person(x, 'dos', 760, 1280, 1.02, t, { smile: 0.6, browRaise: 0.4, look: [-0.7, 0] }, { arms: phoneArm([90, 160]) });
  x.restore();
}
const C0 = [42, 118, 5];
function adSegs() {
  const a = st('r06') - 0.2, b = st('r07') - 0.2, c2 = st('r08') - 0.3, d = en('r08') + 1.0;
  return [
    [a, b, (c, w, hh, k) => admX(c, w, hh, { cy: 420, z: 1.0, cnt: C0, tabs: [47, 42, 5], ring: [20, 320, 780, 490, range(k, 0.6, 1.0)] }), [[0.2, 'Канча киши келет — админкада', '#2a9a6a']]],
    [b, c2, (c, w, hh, k) => {
      if (k < 2.8) return admX(c, w, hh, { cy: lerp(560, 900, easeInOut(range(k, 0, 0.6))), z: 1.05, cnt: C0, tabs: [1, 1, 0], search: 'Бүбүсара', searchK: range(k, 0.5, 1.8), c1: { name: 'Бүбүсара апа', st: 'yes', wish: 'Куттуктайм, балдарым!' }, hide2: range(k, 1.8, 2.1), hl: [1, range(k, 1.9, 2.8)] });
      const m = admX(c, w, hh, { cy: 400, z: 1.0, cnt: C0, csv: range(k, 3.6, 3.8) }); if (m) { const [px, py] = m.p(...ADM.csv); tapFx(c, px, py, range(k, 3.0, 3.6)); } return m; },
      [[0.2, 'Аты боюнча издөө', '#7a5ae8'], [2.8, 'CSV — ресторанга', '#2a9a6a']]],
    [c2, d, (c, w, hh, k) => k < 2.2 ? countdown2(c, w, hh, k, [14, 3, 27]) : venueTop(c, w, hh, k - 2.2, 0.4), [[0.2, 'Тойго чейин — таймер', '#7a5ae8'], [2.2, '🔊 Музыканы конок күйгүзөт', '#f28a3a']]],
  ];
}
function sShop(ctx, t, lt) { if (adBlock(ctx, t, adSegs())) return; shopShot(ctx, t); fadeIn(ctx, lt); }
// ---------- Эрлан: «Мени издебегиле» ----------
function erlanNote(x, t, lt) {
  const run = easeOut(range(lt, 0, 1.0));
  x.save(); cam(x, 540, 1060, 1.35 + lt * 0.02);
  bgL(x, 'en_bg', 8, roomBg, t);
  person(x, 'erlan', lerp(1200, 540, run), 1300, 1.0, t, { worry: 1, wide: 0.7, browRaise: 1, look: [-0.2, 0.2] }, { arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, [60, 200], { pose: 'hold', inward: true }); } });
  if (lt > 1.6) oldPaper(x, lerp(1200, 600, run), 1480, 300, 200, -0.06, [['Мени', -20, 44], ['издебегиле', 34, 44]], { bg: '#f6f2ea' });
  x.restore();
}
function sNote(ctx, t, lt) { cliff(ctx, t, 'n18_fr', en('r10') + 0.15, (x, tt) => erlanNote(x, tt, tt - S_[3][0]), 540, H * 0.42); }
const S_ = [[0.0, sRecap], [en('r00') + 1.2, sWard], [en('r04') + 2.2, sShop], [en('r09') + 2.2, sNote], [STUDIO, sStudio]];
const renderFrame = makeRender(S_, { END, TITLE_AT: en('r00') + 1.3, cool: (t) => t < en('r00') + 1.2 || (t > en('r09') + 2.2 && t < STUDIO), subsY: (t) => inAd(t, adSegs()) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
