// ===== «УБАДА» — 16-бөлүм: «Дуба» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
// ---------- recap: Дос телефондо ----------
function dosCall(x, t, lt) {
  x.save(); cam(x, 540, 1060, 1.45 + lt * 0.02);
  bgL(x, 'dc_bg', 8, nightStreet, t);
  person(x, 'dos', 540, 1300, 1.0, t, { worry: 1, wide: 0.6, browRaise: 1, look: [0.3, 0] }, { arms: atEar });
  x.restore(); night(x, 0.25);
}
function sRecap(ctx, t, lt) { dosCall(ctx, t, lt); recapChrome(ctx, lt, en('p00') + 1.2); }
// ---------- оорукана коридору ----------
function hall(x, t, lt) {
  const run = easeOut(range(lt, 0, 1.6));
  const fx = focusX(t, { ilyas: 380, amina: 800 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.4), 1100, 1.15);
  bgL(x, 'hl_bg', 6, corridorBg, t);
  person(x, 'ilyas', lerp(-200, 360, run), 1320, 1.0, t, { worry: 0.9, browRaise: 0.9, wide: 0.3, look: [0.8, 0] }, {});
  person(x, 'aminaCoat', 800, 1290, 0.9, t, { worry: 0.5, eyeOpen: 0.7, look: [-0.7, 0.2] }, {});
  x.restore();
}
function sHall(ctx, t, lt) { hall(ctx, t, lt); fadeIn(ctx, lt, 0.5); if (lt < 2.4) captionCard(ctx, 'Оорукана', lt, 2.4, 800); }
// ---------- палата ----------
function ward(x, t, o = {}) {
  const fx = o.fx ?? focusX(t, { grandma: 560, ilyas: 220, dos: 880, amina: 900 }, 540);
  const alarm = t > st('p10') - 0.6;
  x.save(); cam(x, lerp(540, fx, 0.35), 1000 + (o.dy || 0), o.z ?? 1.08);
  bgL(x, 'wd_bg', 6, hospitalBg, t);
  person(x, 'ilyas', 200, 1310, 0.92, t, { worry: alarm ? 1 : 0.5, wide: alarm ? 0.8 : 0, tears: t > st('p03') + 2 && t < st('p06') ? 0.4 : 0, smile: t > st('p09') && !alarm ? 0.3 : 0, look: alarm ? [0.6, 0.3] : [0.7, 0.3] }, {
    arms: (c, P, who) => { relaxL(c, P, who); const h = t > st('p04') && t < en('p04'); arm(c, P, who, 1, h ? [120, 300] : [182, 455], { pose: 'open', inward: h }); } });
  patientInBed(x, t, 'grandma', 560, 1330, 0.72, { worry: 0.5, eyeOpen: alarm ? 0.0 : 0.55, smile: t > st('p09') && !alarm ? 0.35 : t > st('p05') ? 0.15 : 0, look: [-0.4, 0.1] });
  if (t > st('p06') - 1.2) person(x, 'dos', 900, 1300, 0.9, t, { smile: alarm ? 0 : 0.5, worry: alarm ? 1 : 0, wide: alarm ? 0.7 : 0, look: [-0.8, 0.1] }, { arms: alarm ? null : phoneArm([90, 170]) });
  else person(x, 'aminaCoat', 920, 1300, 0.88, t, { worry: 0.4, look: [-0.8, 0.1], eyeOpen: 0.7 }, {});
  x.restore();
  if (alarm) { const a = 0.18 + 0.12 * Math.sin(t * 12); x.fillStyle = `rgba(230,40,60,${a})`; x.fillRect(0, 0, W, H); }
}
function aminaAlarm(x, t, lt) {
  x.save(); cam(x, 540, 1060, 1.5 + lt * 0.03);
  bgL(x, 'aa_bg', 8, hospitalBg, t);
  person(x, 'aminaCoat', 540, 1300, 1.0, t, { worry: 1, wide: 0.8, browRaise: 1, look: [-0.5, 0.2] }, { arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, [150, 150], { pose: 'open' }); } });
  x.restore(); const a = 0.2 + 0.14 * Math.sin(t * 12); x.fillStyle = `rgba(230,40,60,${a})`; x.fillRect(0, 0, W, H);
}
// ---------- жарнама: түркчө, казакча, анкетада саны ----------
const A1 = () => st('p06') + 1.2, A2 = () => st('p07') - 0.2, A3 = () => st('p08') - 0.4, A4 = () => en('p08') + 1.2;
function adSegs() {
  return [
    [A1(), A2(), (c, w, hh, k) => { const open = k > 0.9 && k < 2.0, tr = k > 2.0; const m = envGreet(c, w, hh, { greet: tr ? 'Sevgili Gülsüm teyze!' : 'Урматтуу Гүлсүм таеже!', sub: tr ? 'Sizi düğünümüze davet ediyoruz!' : 'Сизди үйлөнүү үлпөт тоюбузга чакырабыз!', lang: tr ? 4 : 0, menu: open ? range(k, 0.9, 1.2) : 0, sel: 4 }); if (m) { tapFx(c, m.lang[0], m.lang[1], range(k, 0.5, 1.0)); if (m.menuY) tapFx(c, m.menuX, m.menuY(4), range(k, 1.5, 2.0)); } return m; },
      [[0.2, 'Ар бир тууганга — жеке шилтеме', '#7a5ae8'], [2.1, 'Türkçe — түркчө', '#f28a3a']]],
    [A2(), A3(), (c, w, hh, k) => envGreet(c, w, hh, { greet: 'Құрметті Асановтар отбасы!', sub: 'Сіздерді үйлену тойымызға шақырамыз!', lang: 2, type: range(k, 0.2, 1.6) }),
      [[0.2, 'Қазақша — казакча', '#2a9a6a'], [2.4, 'Үй-бүлөгө — «Сиздерди»', '#7a5ae8']]],
    [A3(), A4(), (c, w, hh, k) => { const n = 1 + Math.min(3, Math.floor(Math.max(0, k - 0.8) / 0.7)); const m = rsvpReal(c, w, hh, { cy: 900, z: 1.25, name: 'Асановтар үй-бүлөсү', count: n }); if (m) { for (let i = 0; i < 3; i++) { const [px, py] = m.p(...RSV.plus); tapFx(c, px, py, range(k, 0.7 + i * 0.7, 1.2 + i * 0.7)); } } return m; },
      [[0.2, 'Коноктордун саны: 4', '#2a9a6a']]],
  ];
}
function sWard(ctx, t, lt) {
  const S = adSegs(); if (adBlock(ctx, t, S)) return;
  const fz = en('p10') + 0.15;
  if (t > st('p10') - 0.2) { cliff(ctx, t, 'a16_fr', fz, (x, tt) => aminaAlarm(x, tt, tt - st('p10') + 0.2), 540, H * 0.36); return; }
  ward(ctx, t, { z: t > st('p03') && t < en('p05') ? 1.2 : 1.08, fx: t > st('p03') && t < en('p05') ? 420 : undefined }); fadeIn(ctx, lt);
}
const S = [[0.0, sRecap], [en('p00') + 1.2, sHall], [en('p02') + 2.2, sWard], [STUDIO, sStudio]];
const renderFrame = makeRender(S, { END, TITLE_AT: en('p00') + 1.3, cool: (t) => t < en('p00') + 1.2 || (t > st('p10') && t < STUDIO), subsY: (t) => inAd(t, adSegs()) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
