// ===== «УБАДА» — 26-бөлүм: «Мечит» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
function erlanPanic(x, t) {
  x.save(); cam(x, 540, 1060, 1.45);
  bgL(x, 'ep_bg', 8, roomBg, t); night(x, 0.4);
  person(x, 'erlan', 540, 1300, 1.0, t, { worry: 1, wide: 0.9, browRaise: 1, look: [0.4, 0.1] }, { arms: atEar });
  x.restore();
}
function sRecap(ctx, t, lt) { erlanPanic(ctx, t); recapChrome(ctx, lt, en('g00') + 0.8); }
// ---------- мечиттин алды ----------
function mosque(x, t) {
  const fx = focusX(t, { ilyas: 240, bakyt: 560, kadyr: 860 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.4), 1090, 1.12);
  bgL(x, 'mq_bg', 6, mosqueNight, t);
  person(x, 'ilyas', 230, 1310, 0.98, t, { worry: t < st('g02') ? 0.8 : 0.2, browRaise: 0.6, look: [0.8, 0] }, { arms: gestR(t, st('g01'), en('g01'), [140, 230]) });
  person(x, 'bakyt', 560, 1300, 0.98, t, { worry: 0.6, tears: 0.3, smile: t > st('g02') + 1 && t < en('g02') ? 0.2 : 0, look: t > st('g03') ? [0.8, 0] : [-0.6, 0] }, { arms: t > st('g02') && t < st('g02') + 1.6 ? prayHands : null });
  person(x, 'kadyr', 870, 1300, 0.98, t, { browRaise: 0.5, look: [-0.8, 0] }, { arms: gestR(t, st('g03'), en('g03'), [-150, 220]) });
  x.restore();
}
function sMosque(ctx, t, lt) { mosque(ctx, t); fadeIn(ctx, lt, 0.5); if (lt < 2.4) captionCard(ctx, 'Мечиттин алды', lt, 2.4, 760); }
// ---------- студия + жарнама ----------
const WISH = 'Бактылуу болгула! Алла ынтымак берсин!';
function adSegs() {
  const a = st('g05') - 0.3, b = st('g05') + 1.9, c2 = st('g06') - 0.2, d = en('g06') + 0.8;
  return [
    [a, b, (c, w, hh, k) => { const n = Math.floor(clamp((k - 0.2) / 1.3) * WISH.length); const m = rsvpReal(c, w, hh, { cy: 1180, z: 1.15, wish: WISH.slice(0, n) }); if (m) { const [px, py] = m.p(...RSV.send); tapFx(c, px, py, range(k, 1.6, 2.1)); } return m; }, [[0.2, 'Конок каалоосун жазат', '#c35970']]],
    [b, c2, (c, w, hh, k) => admX(c, w, hh, { cy: lerp(820, 1080, easeInOut(range(k, 0.1, 1.0))), z: 1.1, cnt: [41, 97, 3], tabs: [44, 41, 3], c1: { name: 'Нургүл эже', st: 'yes', wish: WISH }, hide2: 1, hl: [1, range(k, 0.9, 1.9)] }), [[0.2, 'Ошол замат — админкада', '#7a5ae8']]],
    [c2, d, (c, w, hh, k) => { const no = k > 1.7; const m = admX(c, w, hh, { cy: 820, z: 1.15, cnt: [41, 97, 3], tabs: [44, 41, 3], ring: no ? [600, 890, 780, 958, range(k, 1.9, 2.2)] : [360, 890, 520, 958, range(k, 0.6, 0.9)] }); if (m) { const [x1, y1] = m.p(...ADM.tYes), [x2, y2] = m.p(...ADM.tNo); tapFx(c, x1, y1, range(k, 0.3, 0.9)); tapFx(c, x2, y2, range(k, 1.6, 2.2)); } return m; },
      [[0.2, 'Келет — 41', '#2a9a6a'], [1.7, 'Келишпейт — 3', '#c35970']]],
  ];
}
function sStud(ctx, t, lt) {
  if (adBlock(ctx, t, adSegs())) return;
  studioDuo(ctx, t, { il: { smile: t > st('g04') + 1 ? 0.7 : 0.3, tears: t > st('g07') ? 0.2 : 0 }, ds: { smile: 0.8 } }); fadeIn(ctx, lt, 0.5); if (lt < 2.4) captionCard(ctx, 'Эртеси күнү', lt, 2.4, 760);
}
// ---------- үй: Амина ----------
function homeDuo(x, t) {
  const fx = focusX(t, { ilyas: 330, amina: 780 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.35), 1080, 1.3);
  bgL(x, 'hd_bg', 8, aminaHome, t);
  person(x, 'ilyas', 320, 1310, 1.0, t, { worry: t > st('g09') ? 0.9 : 0, wide: t > st('g09') ? 0.4 : 0, smile: t < st('g09') ? 0.4 : 0, browRaise: t > st('g09') ? 1 : 0.3, look: [0.8, 0] }, {});
  person(x, 'amina', 780, 1310, 0.95, t, { smile: 0.25, eyeOpen: 0.75, look: [-0.6, 0.2] }, {});
  x.restore();
}
function sHome(ctx, t, lt) { if (t > en('g09') + 0.15) { cliff(ctx, t, 'g26_fr', en('g09') + 0.15, homeDuo, 540, H * 0.38); return; } homeDuo(ctx, t); fadeIn(ctx, lt, 0.6); if (lt < 2.4) captionCard(ctx, 'Кечинде', lt, 2.4, 760); }
const S = [[0.0, sRecap], [en('g00') + 0.8, sMosque], [en('g03') + 2.2, sStud], [en('g07') + 2.2, sHome], [STUDIO, sStudio]];
const renderFrame = makeRender(S, { END, TITLE_AT: en('g00') + 0.9, cool: (t) => t < en('g03') + 2.2, subsY: (t) => inAd(t, adSegs()) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
