// ===== «УБАДА» — 30-бөлүм: «Аманат» (сезондун финалы) =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
function grandmaShot(x, t) {
  const fx = focusX(t, { grandma: 300, ilyas: 760 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.35), 1080, 1.3);
  bgL(x, 'gm_bg', 8, grandmaRoom, t);
  person(x, 'grandma', 300, 1320, 0.9, t, { smile: t > st('k03') ? 0.5 : 0.3, tears: 0.4, look: [0.8, 0] }, { arms: gestR(t, st('k03'), en('k03'), [150, 220]) });
  person(x, 'ilyas', 770, 1310, 1.0, t, { wide: t < st('k01') ? 0.6 : 0, tears: t > st('k03') ? 0.5 : 0.2, smile: t > st('k03') + 2 ? 0.4 : 0, browRaise: 0.6, look: [-0.8, 0] }, { arms: t > en('k03') - 1.5 ? prayHands : null });
  x.restore();
}
function sRecap(ctx, t, lt) { grandmaShot(ctx, t); if (t < en('k00') + 0.6) recapChrome(ctx, lt, en('k00') + 0.6); }
function letter(x, t, lt) {
  const two = t > st('k02') - 0.3;
  x.save(); cam(x, 540, 1000, 1.0 + lt * 0.008);
  bgL(x, 'lt_bg', 14, grandmaRoom, t); x.fillStyle = 'rgba(40,25,10,0.25)'; x.fillRect(0, 0, W, H);
  oldPaper(x, 540, 860, 780, 940, -0.02, two
    ? [['...Эгер бир күнү', -260, 44], ['ал убада аткарылса,', -190, 44], ['мен кубанам.', -120, 44], ['Сени жакшы көргөн', 60, 44], ['апаң.', 130, 46], ['♡', 260, 60, '400 60px Georgia, serif']]
    : [['Уулум Ильяс...', -300, 48], ['Атаң менен Токтосундун', -180, 42], ['убадасы —', -120, 42], ['биздин үй-бүлөнүн', -60, 42], ['аманаты.', 0, 42]], { bg: '#efe0b8', ink: '#4a3020' });
  x.restore();
}
function sLetter(ctx, t, lt) {
  if (t > st('k01') - 0.4 && t < en('k02') + 0.4) { letter(ctx, t, t - st('k01')); fadeIn(ctx, t - st('k01') + 0.4, 0.4); return; }
  grandmaShot(ctx, t); fadeIn(ctx, t - en('k02') - 0.4, 0.4);
}
// ---------- туулган күн ----------
const CAKE = (x) => { x.fillStyle = '#7a4a2a'; x.fillRect(330, 1500, 420, 36); cake80(x, 540, 1500, 0.75); };
function partyBg(x, t) { grandmaRoom(x, t); balloons(x, t, 7); x.fillStyle = '#e8b04a'; x.font = '900 54px Montserrat'; x.textAlign = 'center'; x.fillText('80 ЖАШ КУТ БОЛСУН!', 540, 230); }
function partyWide(x, t) {
  x.save(); cam(x, 540, 1100, 1.1);
  bgL(x, 'pw_bg', 4, partyBg, t);
  person(x, 'gulnara', 120, 1110, 0.8, t, { smile: 0.8, look: [0.8, 0] }, {});
  person(x, 'kadyr', 300, 1090, 0.86, t, { smile: 0.8, browRaise: 0.5, look: [0.8, 0] }, { arms: gestR(t, st('k04'), en('k04'), [150, 220]) });
  person(x, 'grandma', 540, 1110, 0.86, t, { smile: 1, tears: 0.3, look: [0, 0.1] }, { arms: heartHands });
  person(x, 'toktosun', 780, 1090, 0.86, t, { smile: 0.8, look: [-0.8, 0] }, {});
  person(x, 'amina', 960, 1110, 0.8, t, { smile: 0.7, eyeOpen: 0.75, look: [-0.8, 0] }, {});
  CAKE(x);
  x.restore();
  confetti(x, t - st('k04'), 40);
}
function elders2(x, t) {
  const fx = focusX(t, { toktosun: 330, kadyr: 760 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.35), 1080, 1.3);
  bgL(x, 'e2_bg', 8, partyBg, t);
  person(x, 'toktosun', 330, 1300, 1.0, t, { smile: 0.7, tears: 0.3, browRaise: 0.4, look: [0.8, 0] }, { arms: gestR(t, st('k07'), en('k07'), [150, 220]) });
  person(x, 'kadyr', 760, 1300, 1.0, t, { smile: 0.8, tears: 0.3, look: [-0.8, 0] }, { arms: t > st('k08') && t < en('k08') ? heartHands : null });
  x.restore();
}
function family3(x, t) {
  const fx = focusX(t, { ilyas: 220, grandma: 540, amina: 860 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.3), 1090, 1.15);
  bgL(x, 'f3_bg', 6, partyBg, t);
  person(x, 'ilyas', 220, 1310, 0.98, t, { smile: 0.6, tears: t > st('k10') ? 0.3 : 0, look: [0.8, 0] }, { arms: t > st('k11') && t < en('k11') + 0.5 ? heartHands : null });
  person(x, 'grandma', 540, 1330, 0.88, t, { smile: 0.8, tears: 0.4, eyeOpen: t > st('k10') && t < en('k10') ? 0.5 : 1, look: [0, 0.1] }, { arms: t > st('k10') && t < en('k10') ? prayHands : cane });
  person(x, 'amina', 860, 1310, 0.92, t, { smile: 0.6, eyeOpen: 0.75, tears: t > st('k10') ? 0.3 : 0, look: [-0.8, 0] }, { arms: t > st('k09') && t < en('k09') ? prayHands : null });
  x.restore();
}
function boys(x, t) {
  const fx = focusX(t, { ilyas: 220, erlan: 540, dos: 860 }, 540);
  const happy = t > st('k13');
  x.save(); cam(x, lerp(540, fx, 0.3), 1090, 1.15);
  bgL(x, 'by_bg', 6, partyBg, t);
  person(x, 'ilyas', 220, 1310, 0.98, t, { smile: happy ? 0.9 : 0.4, wide: t > st('k12') + 2.5 && !happy ? 0.5 : 0, browRaise: 0.6, look: [0.8, 0] }, {});
  person(x, 'erlan', 540, 1320, 0.95, t, { smile: 0.6, worry: t < st('k12') + 2 ? 0.3 : 0, look: [-0.3, 0] }, { arms: gestR(t, st('k12'), en('k12'), [140, 230]) });
  person(x, 'dos', 860, 1300, 0.98, t, { smile: happy ? 1 : 0.5, browRaise: 0.8, wide: t > st('k12') + 2.5 && !happy ? 0.5 : 0, look: [-0.8, 0] }, { arms: happy ? phoneArm([-60, 150]) : null });
  x.restore();
}
function finale(ctx, t, lt) {
  boys(ctx, en('k13'));
  confetti(ctx, lt, 60);
  const k = easeOut(range(lt, 0.1, 0.6)); ctx.save(); ctx.fillStyle = `rgba(0,0,0,${0.35 * k})`; ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = k; ctx.textAlign = 'center'; ctx.lineJoin = 'round'; ctx.translate(W / 2, 420); ctx.scale(1 + (1 - k) * 0.3, 1 + (1 - k) * 0.3);
  ctx.font = 'italic 900 72px Montserrat'; ctx.strokeStyle = 'rgba(0,0,0,0.85)'; ctx.lineWidth = 14; ctx.strokeText('1-сезондун соңу', 0, 0); ctx.fillStyle = '#ffd84a'; ctx.fillText('1-сезондун соңу', 0, 0);
  ctx.font = '800 46px Montserrat'; ctx.lineWidth = 10; ctx.strokeText('2-сезон — жакында!', 0, 90); ctx.fillStyle = '#fff'; ctx.fillText('2-сезон — жакында!', 0, 90);
  ctx.restore();
}
// ---------- жарнама ----------
const GREET = [
  [0, 'Урматтуу Айгүл эже!', 'Сизди үйлөнүү үлпөт тоюбузга чакырабыз!'],
  [1, 'Здравствуйте, Айгуль!', 'Приглашаем вас на нашу свадьбу!'],
  [3, 'Hurmatli Aygul opa!', 'Sizni nikoh to‘yimizga taklif qilamiz!'],
  [2, 'Құрметті Айгүл апа!', 'Сізді үйлену тойымызға шақырамыз!'],
];
function adSegs() {
  const a = st('k05') - 0.3, b = st('k06') - 0.2, c2 = st('k06') + 2.4, d = en('k06') + 1.0;
  return [
    [a, b, (c, w, hh, k) => { const i = Math.min(3, Math.floor(k / 1.5)); const [lg_, g, s] = GREET[i]; return envGreet(c, w, hh, { greet: g, sub: s, lang: lg_ }); }, [[0.2, '6 тил — ар кимге өз тилинде', '#7a5ae8']]],
    [b, c2, (c, w, hh, k) => { const m = shotAt(c, w, hh, 'tpl_venue', 400, 330, lerp(1.15, 1.25, clamp(k / 2))); if (m) { const [px, py] = m.p(400, 440); tapFx(c, px, py, range(k, 0.7, 1.3)); } return m; }, [[0.2, 'Жол — картада', '#2a9a6a']]],
    [c2, d, (c, w, hh, k) => admX(c, w, hh, { cy: 820, z: 1.15, cnt: [48, 120, 4], tabs: [52, 48, 4], ring: [285, 320, 515, 470, range(k, 0.4, 0.8)] }), [[0.2, 'Жалпы келет — 120 киши', '#f28a3a']]],
  ];
}
function sParty(ctx, t, lt) {
  if (adBlock(ctx, t, adSegs())) return;
  if (t > en('k13') + 0.2) { finale(ctx, t, t - en('k13') - 0.2); return; }
  if (t > en('k11') + 2.2) { boys(ctx, t); fadeIn(ctx, t - en('k11') - 2.2, 0.4); return; }
  if (t > st('k09') - 0.4) { family3(ctx, t); fadeIn(ctx, t - st('k09') + 0.4, 0.3); return; }
  if (t > en('k06') + 1.0) { elders2(ctx, t); fadeIn(ctx, t - en('k06') - 1.0, 0.4); return; }
  partyWide(ctx, t); fadeIn(ctx, lt, 0.6); if (lt < 2.4) captionCard(ctx, 'Бир айдан кийин', lt, 2.4, 760);
}
const S = [[0.0, sRecap], [en('k00') + 0.6, sLetter], [en('k03') + 2.2, sParty], [STUDIO, sStudio]];
const renderFrame = makeRender(S, { END, TITLE_AT: en('k00') + 0.7, cool: (t) => t < en('k00') + 0.6, subsY: (t) => inAd(t, adSegs()) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
