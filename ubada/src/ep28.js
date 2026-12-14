// ===== «УБАДА» — 28-бөлүм: «Булут» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
function dosCall(x, t) {
  x.save(); cam(x, 540, 1060, 1.45);
  bgL(x, 'dc_bg', 9, studioBroken, t);
  person(x, 'dos', 540, 1300, 1.0, t, { worry: 1, wide: 0.8, browRaise: 1, look: [0.3, 0.1] }, { arms: atEar });
  x.restore();
}
// ---------- талкаланган студия ----------
function broken(x, t) {
  const fx = focusX(t, { ilyas: 300, dos: 780, erlan: 540 }, 540);
  const ek = easeOut(range(t, st('i03') - 1.2, st('i03') - 0.2));
  x.save(); cam(x, lerp(540, fx, 0.4), 1090, 1.15);
  bgL(x, 'br_bg', 6, studioBroken, t);
  if (ek > 0) person(x, 'erlan', lerp(1300, 540, ek), 1330, 0.9, t, { smile: 0.3, browRaise: 0.4, look: [-0.8, 0] }, { arms: gestR(t, st('i03'), en('i03'), [-140, 230]) });
  person(x, 'ilyas', 240, 1310, 1.0, t, { worry: t < st('i02') + 1 ? 1 : 0.2, wide: t < st('i02') ? 0.6 : 0, smile: t > st('i03') ? 0.4 : 0, browRaise: 0.8, look: [0.8, 0] }, { arms: gestR(t, st('i01'), en('i01'), [140, 230]) });
  person(x, 'dos', 860, 1300, 1.0, t, { worry: t < st('i02') ? 0.8 : 0, smile: t > st('i02') + 0.8 ? 0.6 : 0, browRaise: 0.6, look: [-0.8, 0] }, { arms: t > st('i02') && t < en('i02') ? phoneArm([-60, 150]) : null });
  x.restore();
}
function sRecap(ctx, t, lt) { if (t < en('i00') + 0.5) { dosCall(ctx, t); recapChrome(ctx, lt, en('i00') + 0.5); return; } broken(ctx, t); fadeIn(ctx, t - en('i00') - 0.5, 0.4); }
// ---------- Токтосундун дүкөнү ----------
function shop(x, t) {
  x.save(); cam(x, 600, 1080, 1.15);
  bgL(x, 'sh_bg', 6, shopStreet, t);
  person(x, 'ilyas', 260, 1310, 0.98, t, { smile: t > st('i04') + 2 ? 0.8 : 0.2, tears: t > st('i04') + 2.5 ? 0.3 : 0, look: [0.8, 0] }, {});
  person(x, 'dos', 560, 1300, 0.96, t, { smile: t > st('i04') + 2 ? 0.9 : 0.3, browRaise: 0.5, look: [0.8, 0] }, {});
  person(x, 'toktosun', 880, 1300, 1.0, t, { smile: 0.5, browRaise: 0.4, look: [-0.8, 0] }, { arms: gestR(t, st('i04'), en('i04'), [-160, 220]) });
  x.restore();
}
function sShop(ctx, t, lt) { shop(ctx, t); fadeIn(ctx, lt, 0.5); }
// ---------- жаңы студия + жарнама ----------
function adSegs() {
  const a = st('i06') - 0.3, b = st('i06') + 1.9, c2 = st('i07') - 0.2, d = en('i07') + 0.8;
  return [
    [a, b, (c, w, hh, k) => countdown2(c, w, hh, k, [21, 6, 40]), [[0.2, 'Тойго чейин — таймер', '#7a5ae8']]],
    [b, c2, (c, w, hh, k) => venueTop(c, w, hh, k, 0.3), [[0.2, '🔊 Музыканы конок күйгүзөт', '#f28a3a']]],
    [c2, d, (c, w, hh, k) => { const n = 1 + Math.min(4, Math.floor(Math.max(0, k - 0.6) / 0.55)); const m = rsvpReal(c, w, hh, { cy: 900, z: 1.25, name: 'Сатыбалдиевдер үй-бүлөсү', count: n }); if (m) { for (let i = 0; i < 4; i++) { const [px, py] = m.p(...RSV.plus); tapFx(c, px, py, range(k, 0.5 + i * 0.55, 0.95 + i * 0.55)); } } return m; }, [[0.2, 'Канча киши келет — анкетада', '#2a9a6a']]],
  ];
}
function sNew(ctx, t, lt) {
  if (adBlock(ctx, t, adSegs())) return;
  studioDuo(ctx, t, { il: { smile: 0.6 }, ds: { smile: 0.8 } }); fadeIn(ctx, lt, 0.5); if (lt < 2.4) captionCard(ctx, 'Жаңы студия', lt, 2.4, 760);
}
// ---------- түн: Кадыр ----------
function kadyrCall(x, t) {
  x.save(); cam(x, 540, 1060, 1.4);
  bgL(x, 'kc_bg', 9, aminaHome, t); night(x, 0.45);
  person(x, 'kadyr', 540, 1300, 1.0, t, { worry: 1, wide: t > st('i09') + 2 ? 0.5 : 0.2, browRaise: 1, look: [0.3, 0.1] }, { arms: atEar });
  x.restore();
}
function sNight(ctx, t, lt) { if (t > en('i09') + 0.15) { cliff(ctx, t, 'i28_fr', en('i09') + 0.15, kadyrCall, 540, H * 0.36); return; } kadyrCall(ctx, t); fadeIn(ctx, lt, 0.6); if (lt < 2.4) captionCard(ctx, 'Соттун алдындагы түн', lt, 2.4, 760); }
const S = [[0.0, sRecap], [en('i03') + 2.2, sShop], [en('i04') + 2.2, sNew], [en('i08') + 2.2, sNight], [STUDIO, sStudio]];
const renderFrame = makeRender(S, { END, TITLE_AT: en('i00') + 0.6, cool: (t) => t < en('i00') + 0.5 || (t > en('i08') + 2.2 && t < STUDIO), subsY: (t) => inAd(t, adSegs()) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
