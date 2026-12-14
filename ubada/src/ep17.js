// ===== «УБАДА» — 17-бөлүм: «Үмүт» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
function aminaAlarm(x, t, lt) {
  x.save(); cam(x, 540, 1060, 1.5 + lt * 0.03);
  bgL(x, 'aa_bg', 8, hospitalBg, t);
  person(x, 'aminaCoat', 540, 1300, 1.0, t, { worry: 1, wide: 0.8, browRaise: 1, look: [-0.5, 0.2] }, { arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, [150, 150], { pose: 'open' }); } });
  x.restore(); const a = 0.2 + 0.14 * Math.sin(t * 12); x.fillStyle = `rgba(230,40,60,${a})`; x.fillRect(0, 0, W, H);
}
function sRecap(ctx, t, lt) { aminaAlarm(ctx, t, lt); recapChrome(ctx, lt, en('q00') + 1.2); }
// ---------- коридор: операция ----------
const XC = { kadyr: 180, gulnara: 420, ilyas: 640, amina: 920, bakyt: 880 };
function corridor(x, t, o = {}) {
  const fx = o.fx ?? focusX(t, XC, 540);
  const bk = easeOut(range(t, st('q05') - 1.8, st('q05') - 0.4));
  const am = t < st('q05') - 2.0;
  x.save(); cam(x, lerp(540, fx, 0.4), 1080, o.z ?? 1.1);
  bgL(x, 'cr_bg', 6, corridorBg, t);
  person(x, 'kadyr', 170, 1300, 0.9, t, { worry: t < st('q07') ? 0.7 : 0.2, browRaise: 0.6, tears: t > st('q07') ? 0.4 : 0, smile: t > st('q07') ? 0.2 : 0, look: t > st('q05') ? [0.8, 0] : [0.8, 0.1] }, {});
  person(x, 'gulnara', 410, 1310, 0.86, t, { worry: 0.7, look: [0.6, 0.1], tears: t > st('q05') ? 0.3 : 0 }, {});
  person(x, 'ilyas', 640, 1320, 0.92, t, { worry: 0.8, browRaise: 0.7, look: t > st('q05') - 0.4 ? [0.8, 0] : [0.7, 0.1] }, {});
  if (am) person(x, 'aminaCoat', lerp(920, 1400, easeInOut(range(t, st('q05') - 3.2, st('q05') - 2.0))), 1300, 0.86, t, { worry: 0.6, eyeOpen: 0.7, look: [-0.8, 0.1] }, {});
  if (bk > 0) person(x, 'bakyt', lerp(1300, 900, bk), 1300, 0.92, t, { worry: 0.6, eyeOpen: 0.6, tears: t > st('q06') ? 0.4 : 0, smile: t > en('q07') ? 0.2 : 0, look: [-0.8, 0] }, {
    arms: (c, P, who) => { relaxL(c, P, who); const give = t > st('q05') + 1.2; arm(c, P, who, 1, give ? [-150, 260] : [150, 380], { pose: 'fist', inward: give }); } });
  if (bk > 0) bag2(x, lerp(1300, 900, bk) - (t > st('q05') + 1.2 ? 260 : -60), t > st('q05') + 1.2 ? 1460 : 1560, 0.55, t > st('q05') + 2.0 ? 1 : 0);
  if (t > st('q05') + 2.0 && t < en('q07') + 1) money2(x, 640, 1440, 5, 0.6);
  x.restore();
}
function sCorr(ctx, t, lt) { corridor(ctx, t, { z: t > st('q05') && t < en('q07') ? 1.22 : 1.1 }); fadeIn(ctx, lt, 0.5); if (lt < 2.4) captionCard(ctx, 'Түн. Оорукана', lt, 2.4, 760); }
// ---------- дуба ----------
function pray(x, t, lt) {
  x.save(); cam(x, 540, 1060, 1.45 + lt * 0.015);
  bgL(x, 'pr_bg', 9, corridorBg, t); night(x, 0.35);
  person(x, 'ilyas', 540, 1290, 1.0, t, { eyeOpen: t < en('q08') ? 0.1 : 0.7, worry: 0.6, tears: 0.5, look: [0, 0.4] }, { arms: t < en('q08') + 0.5 ? prayHands : null });
  if (t > st('q09') - 0.8) person(x, 'gulnara', 180, 1340, 0.9, t, { worry: 0.4, smile: 0.2, look: [0.8, 0] }, {});
  x.restore();
}
function ilyasShock(x, t) {
  x.save(); cam(x, 540, 1080, 1.4);
  bgL(x, 'is_bg', 8, corridorBg, t); night(x, 0.25);
  person(x, 'ilyas', 380, 1300, 0.95, t, { worry: 1, wide: t > st('q10') + 2 ? 0.9 : 0.3, browRaise: 1, look: [0.8, 0] }, {});
  person(x, 'aminaCoat', 820, 1300, 0.9, t, { worry: 0.9, eyeOpen: 0.6, tears: 0.3, look: [-0.8, 0.2] }, {});
  x.restore();
}
function sPray(ctx, t, lt) {
  if (t > st('q10') - 1.2) { cliff(ctx, t, 'q17_fr', en('q10') + 0.15, ilyasShock, 400, H * 0.38); return; }
  pray(ctx, t, lt); fadeIn(ctx, lt);
}
const S = [[0.0, sRecap], [en('q00') + 1.2, sCorr], [en('q07') + 2.2, sPray], [STUDIO, sStudio]];
const renderFrame = makeRender(S, { END, TITLE_AT: en('q00') + 1.3, cool: (t) => t < en('q00') + 1.2 || t > st('q10') - 1.2 && t < STUDIO, subsY: () => 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
