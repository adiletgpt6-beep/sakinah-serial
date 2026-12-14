// ===== «УБАДА» — 20-бөлүм: «Нике» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
function ilyasMsg(x, t, lt) {
  x.save(); cam(x, 540, 1060, 1.45 + lt * 0.02);
  bgL(x, 'im_bg', 9, aminaHome, t); night(x, 0.35);
  person(x, 'ilyas', 540, 1300, 1.0, t, { worry: 1, wide: 0.4, browRaise: 1, look: [0, 0.5] }, { arms: phoneArm([60, 150]) });
  x.restore();
}
function sRecap(ctx, t, lt) { ilyasMsg(ctx, t, lt); recapChrome(ctx, lt, en('t00') + 1.2); }
// ---------- студия: достор ----------
function studio3(x, t) {
  const fx = focusX(t, { ilyas: 540, dos: 860, erlan: 200 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.4), 1090, 1.12);
  bgL(x, 's3_bg', 6, studioBg, t);
  person(x, 'erlan', 200, 1300, 0.95, t, { smile: 0.3, look: [0.8, 0] }, { arms: gestR(t, st('t03'), en('t03'), [130, 250]) });
  person(x, 'ilyas', 540, 1310, 1.0, t, { worry: t < st('t02') ? 0.8 : 0, smile: t > st('t02') ? 0.5 : 0, tears: t > st('t04') ? 0.3 : 0, look: t > st('t03') && t < en('t03') ? [-0.8, 0] : [0.8, 0] }, { arms: t > st('t04') && t < en('t04') ? heartHands : null });
  person(x, 'dos', 860, 1290, 0.98, t, { smile: 0.8, browRaise: 0.5, look: [-0.8, 0] }, { arms: gestR(t, st('t01'), en('t02'), [-150, 220]) });
  x.restore();
}
function sStud(ctx, t, lt) { studio3(ctx, t); fadeIn(ctx, lt, 0.5); }
// ---------- жарнама: той күнү ----------
function adSegs() {
  const a = st('t05') - 0.3, b = st('t06') - 0.2, c2 = st('t06') + 1.9, d = en('t06') + 1.2;
  return [
    [a, b, (c, w, hh, k) => countdown2(c, w, hh, k, [0, 3, 12]), [[0.2, 'Тойго чейин — 3 саат', '#7a5ae8']]],
    [b, c2, (c, w, hh, k) => { const m = shotAt(c, w, hh, 'tpl_venue', 400, 330, lerp(1.15, 1.25, clamp(k / 2))); if (m) { const [px, py] = m.p(400, 440); tapFx(c, px, py, range(k, 0.7, 1.3)); } return m; }, [[0.2, 'Дарек — картада', '#2a9a6a']]],
    [c2, d, (c, w, hh, k) => { const two = k > 2.0; return admX(c, w, hh, { cy: lerp(820, 1080, easeInOut(range(k, 0.1, 1.2))), z: 1.1, cnt: [64, 152, 4], tabs: [68, 64, 4], c1: two ? { name: 'Асановтар үй-бүлөсү', st: 'yes', wish: 'Құтты болсын! Бақытты болыңдар!' } : { name: 'Гүлсүм таеже', st: 'yes', wish: 'Tebrikler! Allah mesut etsin!' }, hide2: 1, hl: [1, range(k, two ? 2.1 : 0.8, two ? 3.0 : 1.8)] }); },
      [[0.2, 'Каалоо — Стамбулдан', '#f28a3a'], [2.0, 'Каалоо — Алматыдан', '#2a9a6a']]],
  ];
}
// ---------- нике ----------
const XN = { grandma: 160, kadyr: 380, toktosun: 620, gulnara: 620, amina: 860, ilyas: 540, bakyt: 900 };
function nikah(x, t, o = {}) {
  const fx = o.fx ?? focusX(t, { grandma: 200, kadyr: 400, toktosun: 640, amina: 860, ilyas: 540 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.3), 1080, o.z ?? 1.0);
  bgL(x, 'nk_bg', 5, weddingHall, t); balloons(x, t, 6);
  elders(x, 820, 0.7, 7, 0.55);
  person(x, 'grandma', 150, 1320, 0.84, t, { smile: 0.6, tears: t > st('t07') ? 0.4 : 0, look: [0.8, 0] }, { arms: cane });
  person(x, 'kadyr', 360, 1300, 0.88, t, { smile: 0.5, browRaise: 0.4, look: [0.8, 0] }, { arms: t > st('t08') && t < en('t08') + 0.6 ? prayHands : null });
  person(x, 'ilyas', 600, 1320, 0.92, t, { smile: 0.6, look: [0.8, 0] }, {});
  person(x, 'amina', 900, 1320, 0.88, t, { smile: 0.5, eyeOpen: 0.7, tears: t > st('t10') ? 0.3 : 0, look: [-0.6, 0.1] }, {});
  x.restore();
  if (t > en('t08') - 0.4) confetti(x, t - en('t08') + 0.4, 50);
}
function tokClose(x, t, lt) {
  x.save(); cam(x, 540, 1060, 1.3);
  bgL(x, 'tc_bg', 8, weddingHall, t);
  person(x, 'toktosun', 340, 1300, 1.0, t, { smile: 0.4, tears: 0.4, browRaise: 0.4, look: [0.8, 0] }, { arms: gestR(t, st('t09'), en('t09'), [150, 230]) });
  person(x, 'ilyas', 760, 1310, 0.98, t, { smile: 0.4, look: [-0.8, 0] }, {});
  x.restore();
}
function bakytAside(x, t) {
  x.save(); cam(x, 540, 1080, 1.35);
  bgL(x, 'ba_bg', 9, weddingHall, t); x.fillStyle = 'rgba(30,20,40,0.35)'; x.fillRect(0, 0, W, H);
  person(x, 'kadyr', 320, 1300, 1.0, t, { smile: t < st('t11') + 1.5 ? 0.3 : 0, worry: t > st('t11') + 2.5 ? 0.6 : 0, wide: t > en('t11') - 1.5 ? 0.6 : 0, browRaise: 0.8, look: [0.8, 0] }, {});
  person(x, 'bakyt', 760, 1300, 1.0, t, { worry: 0.9, eyeOpen: 0.6, browRaise: 0.6, look: [-0.8, 0.1] }, {});
  x.restore();
}
function sNikah(ctx, t, lt) {
  if (adBlock(ctx, t, adSegs())) return;
  if (t < st('t05') - 0.3) { const k = t - (en('t04') + 2.2); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); captionCard(ctx, 'Эки жумадан кийин...', k, 2.4, 900); return; }
  if (t > st('t11') - 1.0) { cliff(ctx, t, 'b20_fr', en('t11') + 0.15, bakytAside, 540, H * 0.38); return; }
  if (t > st('t09') - 0.3 && t < en('t09') + 0.2) { tokClose(ctx, t, t - st('t09')); return; }
  nikah(ctx, t, { z: t > st('t10') - 0.3 ? 1.15 : 1.0, fx: t > st('t10') - 0.3 ? 760 : undefined }); fadeIn(ctx, t - (en('t06') + 1.2), 0.6, '255,255,255');
}
const S = [[0.0, sRecap], [en('t00') + 1.2, sStud], [en('t04') + 2.2, sNikah], [STUDIO, sStudio]];
const renderFrame = makeRender(S, { END, TITLE_AT: en('t00') + 1.3, cool: (t) => t < en('t00') + 1.2 || (t > st('t11') - 1.0 && t < STUDIO), subsY: (t) => inAd(t, adSegs()) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
