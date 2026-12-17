// ===== «АТЫ ЖОК КОНОК» — 1-бөлүм: «Жаңы жооп» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
const NIGHT_A = en('b05') + 0.6;
const T_COLD = en('a01') + 0.9, T_SELF = st('a02') - 0.6, T_HOME = en('a02') + 0.3, T_AD1 = st('a06') - 0.3, T_ATA = en('a07') + 0.5,
  T_AD2 = st('a10') - 0.3, T_PH = en('a11') + 0.4, T_AD3 = st('b04') - 0.8, T_GU = st('a13') - 0.4, T_APA = en('a13') + 0.3, T_ALONE = en('a17') + 0.5;
const DROP = en('a14') + 0.5; // пиала падает

// ---------- 0. холодное начало: двери тоя ----------
function sCold(ctx, t, lt) {
  const open = easeInOut(range(lt, 0.6, 3.6)), z = lerp(1.0, 1.22, easeInOut(range(lt, 0, 6.5)));
  ctx.save(); cam(ctx, 540, 960, z);
  bgL(ctx, 'cold_bg', 0, (x) => hallDoors(x, 0, open), t);
  silhouette(ctx, 540, 1230, 0.95, clamp(open * 1.6 - 0.3));
  guestsRow(ctx, 1900, 7, 1.25, '#1a0a14');
  ctx.restore();
  night(ctx, 0.2);
  if (lt > 6.2) { ctx.fillStyle = `rgba(255,250,240,${range(lt, 6.2, 6.5) * (1 - range(lt, 6.5, 7.0))})`; ctx.fillRect(0, 0, W, H); }
}
// ---------- 0b. «Жети күн мурун» ----------
function sCaption(ctx, t, lt) {
  ctx.fillStyle = '#07060c'; ctx.fillRect(0, 0, W, H);
  captionCard(ctx, 'Жети күн мурун...', lt - 0.6, 2.6, 1020);
}
// ---------- 1. селфи Нурисы ----------
function sSelfie(ctx, t, lt) {
  ctx.save(); cam(ctx, 560, 1020, 1.5);
  bgL(ctx, 'home_bg', 6, homeBg, t);
  person(ctx, 'nurisa', 540, 1330, 1.0, t, { smile: 0.9, browRaise: 0.6, wide: 0.2, look: [0.3, -0.2] }, { arms: (c, P, who) => { relaxL(c, P, who); phoneInHand(c, P, who, '#1c1c24', [175, -30], 1.4); } });
  ctx.restore();
  // интерфейс записи
  ctx.save(); ctx.globalAlpha = clamp(lt * 3); ellipse(ctx, 90, 120, 16, 16, Math.sin(lt * 6) > 0 ? '#ff3040' : 'rgba(255,48,64,0.3)');
  ctx.font = '900 40px Montserrat'; ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.fillText('REC', 118, 134); ctx.restore();
  fadeIn(ctx, lt, 0.4);
}
// ---------- 2. дом: Нурлан с чакыруулар ----------
function home1(x, t, enter = 1) {
  const fx = focusX(t, { meerim: 220, apa: 520, nurlan: 840 }, 640);
  x.save(); cam(x, lerp(540, fx, 0.4), 1080, 1.18);
  bgL(x, 'home_bg', 6, homeBg, t);
  person(x, 'meerim', 210, 1320, 0.95, t, { smile: 0.6, eyeOpen: 0.8, look: [0.8, 0] }, {});
  person(x, 'apa', 520, 1310, 1.0, t, { worry: t > st('a04') && t < en('a04') ? 0.6 : 0, smile: t > st('a05') ? 0.4 : 0.2, browRaise: 0.4, look: [0.8, 0] }, {});
  person(x, 'nurlan', lerp(1250, 850, easeOut(enter)), 1310, 1.0, t, { smile: 0.7, browRaise: 0.3, look: [-0.8, 0] }, { arms: t > st('a05') ? phoneArm([100, 150]) : null });
  x.restore();
}
function sHome1(ctx, t, lt) { home1(ctx, t, range(lt, 0, 1.2)); fadeIn(ctx, lt, 0.3); }
// ---------- реклама 1: личная ссылка ----------
function ad1() {
  const a = T_AD1, b = st('a07') + 0.2, d = T_ATA;
  return [
    [a, b, (c, w, hh, k) => envGreet(c, w, hh, { names: 'Н У Р Л А Н   &   М Э Э Р И М', greet: 'Урматтуу Гүлзат апа!', type: range(k, 0.3, 1.6), sub: 'Сизди тоюбузга чакырабыз!', cy: 330, z: 1.12 }), [[0.2, 'Өз аты менен', '#7a5ae8']]],
    [b, d, (c, w, hh, k) => { const nm = ['Асан таяке', 'Айгүл жеңе', 'Бакыт агай'][Math.floor(k / 1.3) % 3]; return envGreet(c, w, hh, { names: 'Н У Р Л А Н   &   М Э Э Р И М', greet: `Урматтуу ${nm}!`, type: range(k % 1.3, 0.0, 0.7), sub: 'Сизди тоюбузга чакырабыз!', cy: 330, z: 1.12 }); },
      [[0.0, 'Ар бир конокко — жеке шилтеме', '#2a9a6a']]],
  ];
}
// ---------- 3. Ата и Нуриса ----------
function sAta(ctx, t, lt) {
  const fx = focusX(t, { ata: 330, nurisa: 760 }, 540);
  ctx.save(); cam(ctx, lerp(540, fx, 0.4), 1090, 1.3);
  bgL(ctx, 'home_bg', 6, homeBg, t);
  person(ctx, 'ata', 330, 1310, 1.0, t, { browRaise: t > en('a09') - 0.6 ? 0.9 : 0, wide: t > en('a09') - 0.6 ? 0.3 : 0, look: [0.8, 0] },
    { front: (c) => { c.save(); c.rotate(-0.05); c.fillStyle = '#efe9dc'; c.fillRect(-150, 160, 300, 210); c.fillStyle = '#9a948a'; for (let i = 0; i < 7; i++) c.fillRect(-130, 190 + i * 24, i % 3 ? 260 : 120, 8); c.fillStyle = '#2a2420'; c.font = '900 26px Montserrat'; c.textAlign = 'center'; c.fillText('КАБАР', 0, 186); c.restore(); } });
  person(ctx, 'nurisa', 770, 1330, 0.95, t, { smile: t > st('a09') ? 1 : 0.5, browRaise: 0.6, look: [-0.8, 0] }, { arms: phoneArm([110, 160]) });
  ctx.restore(); fadeIn(ctx, lt, 0.3);
}
// ---------- реклама 2: админка ----------
function ad2() {
  const a = T_AD2, b = st('a11') - 0.2, d = T_PH;
  return [
    [a, b, (c, w, hh, k) => admX(c, w, hh, { cy: lerp(700, 1000, easeInOut(range(k, 1.2, 3.0))), z: 1.12, cnt: [Math.round(lerp(96, 124, clamp(k / 3))), Math.round(lerp(210, 263, clamp(k / 3))), 6], tabs: [130, 124, 6],
      c1: { name: 'Асан таяке', st: 'yes', wish: 'Бактылуу болгула, балдар!' }, c2: { name: 'Айгүл жеңе', st: 'yes' } }), [[0.2, 'Жооптор — админкада', '#7a5ae8'], [2.2, 'Ким келет — дароо көрүнөт', '#2a9a6a']]],
    [b, d, (c, w, hh, k) => admX(c, w, hh, { cy: 1000, z: 1.12, cnt: [124, 263, 6], tabs: [130, 124, 6], c1: { name: 'Асан таяке', st: 'yes', wish: 'Бактылуу болгула, балдар!' }, c2: { name: 'Айгүл жеңе', st: 'yes' }, hl: [Math.floor(k / 1.2) % 2 + 1, (k % 1.2) / 1.2] }),
      [[0.0, 'Келет ✓', '#2a9a6a']]],
  ];
}
// ---------- 4. фото на полке ----------
function sPhoto(ctx, t, lt) {
  if (t < st('b02') - 0.15) { // наезд на фото
    const z = lerp(1.6, 2.6, easeInOut(range(lt, 0, 2.6)));
    ctx.save(); cam(ctx, 210, 810, z); bgL(ctx, 'home_bg', 0, homeBg, t); ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.9; phone(ctx, 860, 1500, 0.55, t, -0.15, (c, w, hh) => { c.fillStyle = '#c8b490'; c.fillRect(0, 0, w, hh); ellipse(c, 80, 80, 20, 20, '#ff3040'); }); ctx.restore();
    fadeIn(ctx, lt, 0.3); return;
  }
  if (t < st('b03') - 0.1) { // Апа нервничает
    ctx.save(); cam(ctx, 540, 1020, 1.55); bgL(ctx, 'home_bg', 8, homeBg, t);
    person(ctx, 'apa', 540, 1310, 1.0, t, { worry: 1, wide: 0.5, browRaise: 1, look: [t < st('b02') + 0.7 ? -0.6 : 0.7, 0.1] }, {}); ctx.restore(); return;
  }
  if (t < en('b03') + 0.4) { // Ата строго
    ctx.save(); cam(ctx, 540, 1000, 1.7); bgL(ctx, 'home_bg', 10, homeBg, t);
    person(ctx, 'ata', 540, 1310, 1.0, t, { browRaise: -0.6, worry: 0.2, look: [-0.3, 0], eyeOpen: 0.75 }, {}); ctx.restore(); return;
  }
  // Апа смотрит на фото — тишина
  const k = t - en('b03') - 0.4;
  ctx.save(); cam(ctx, lerp(380, 300, k / 2), 960, 1.4); bgL(ctx, 'home_bg', 5, homeBg, t);
  person(ctx, 'apa', 640, 1330, 1.0, t, { worry: 0.8, tears: 0.4, eyeOpen: 0.7, look: [-0.9, -0.2] }, {}); ctx.restore();
}
// ---------- реклама 3: вечер, «Жалпы келет» ----------
function ad3() {
  const a = T_AD3, b = st('b05') - 0.2, d = NIGHT_A;
  return [
    [a, b, (c, w, hh, k) => { const n = Math.round(lerp(241, 280, easeOut(range(k, 0.5, 2.4)))); return admX(c, w, hh, { cy: 600, z: 1.22, cnt: [136, n, 9], tabs: [145, 136, 9], c1: { name: 'Бакыт агай', st: 'yes', wish: 'Тоюңар куттуу болсун!' }, ring: [330, 370, 472, 462, range(k, 2.3, 2.7)] }); },
      [[0.2, 'Жалпы келет — сан даяр', '#2a9a6a']]],
    [b, d, (c, w, hh, k) => admX(c, w, hh, { cy: 600, z: 1.22, cnt: [136, 280, 9], tabs: [145, 136, 9], c1: { name: 'Бакыт агай', st: 'yes', wish: 'Тоюңар куттуу болсун!' }, ring: [330, 370, 472, 462, 1] }), [[0.0, 'Тойканага — так сан', '#7a5ae8']]],
  ];
}
// ---------- 5. ночь: новый ответ ----------
function meerimNight(x, t, o = {}) {
  x.save(); cam(x, o.cx ?? 540, 1040, o.z ?? 1.5);
  bgL(x, 'night_bg', 8, homeNight, t);
  person(x, 'meerim', o.mx ?? 540, 1320, 0.98, t, Object.assign({ eyeOpen: 0.8, look: [0.2, 0.4] }, o.ex || {}), { arms: phoneArm([90, 150]) });
  glow(x, (o.mx ?? 540) + 60, 1180, 380, 'rgba(170,200,255,0.35)');
  x.restore();
}
function sNight(ctx, t, lt) {
  const ping = st('a12') - 1.6;
  meerimNight(ctx, t, { ex: { wide: t > ping ? 0.3 : 0, browRaise: t > ping ? 0.6 : 0, eyeOpen: t > ping ? 0.9 : 0.55 } });
  notification(ctx, 70, 170, 940, range(t, ping, ping + 0.5) * (1 - range(t, en('a12') - 0.4, en('a12'))), 'sakinah.day · 02:47', 'Жаңы жооп: «?» — Келет');
  fadeIn(ctx, lt, 0.6); if (lt < 2.6) captionCard(ctx, 'Ошол түнү', lt, 2.6, 760);
}
// аноним в админке
const WISH = 'Он эки жыл күттүм. Тойдо баарын айтам.';
function adGuest() {
  return [[T_GU, T_APA, (c, w, hh, k) => { const m = admX(c, w, hh, { cy: lerp(1000, 1180, easeInOut(range(k, 0.4, 2.2))), z: lerp(1.12, 1.4, easeInOut(range(k, 0.4, 2.2))), cnt: [137, 281, 9], tabs: [146, 137, 9],
    c1: { name: '?', st: 'yes', wish: WISH.slice(0, Math.round(clamp((k - 0.4) / 1.9) * WISH.length)) }, hide2: 1, hl: [1, range(k, 0.1, 1.1)] });
    cardMeta(c, w, hh, m, { badge: 'gen', time: '13.12.2026, 02:47' });
    if (m) { c.save(); c.fillStyle = `rgba(120,0,20,${0.12 + 0.08 * Math.sin(k * 5)})`; c.fillRect(0, 0, w, hh); c.restore(); } return m; },
    [[0.2, 'Аты жок конок', '#c33050']]]];
}
// ---------- 6. Апа входит ----------
function sApa(ctx, t, lt) {
  const enter = easeOut(range(t, st('a14') + 0.4, st('a14') + 2.0)), shock = t > DROP - 0.4;
  const fx = focusX(t, { meerim: 330, apa: 760 }, 540);
  ctx.save(); cam(ctx, lerp(540, fx, 0.35), 1060, 1.3);
  bgL(ctx, 'night_bg', 6, homeNight, t);
  person(ctx, 'meerim', 330, 1320, 0.98, t, { worry: 0.7, wide: t > DROP ? 0.6 : 0.2, browRaise: 0.8, look: [0.8, 0] }, { arms: phoneArm([110, 140]) });
  person(ctx, 'apa', lerp(1150, 770, enter), 1310, 1.0, t, { worry: shock ? 1 : 0.3, wide: shock ? 0.9 : 0, browRaise: shock ? 1 : 0.4, tears: t > st('a16') ? 0.5 : 0, eyeOpen: shock ? 1 : 0.85, look: [-0.8, 0.2] },
    { arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, t < DROP ? [100, 200] : [170, 420], { pose: 'open' }); if (t < DROP) piala(c, 100, 180, 1.0); } });
  if (t >= DROP) piala(ctx, 880, 1500, 1.0, t - DROP, 1740);
  glow(ctx, 400, 1180, 300, 'rgba(170,200,255,0.3)');
  ctx.restore(); fadeIn(ctx, lt, 0.3);
  // крупно: пиала разбивается
  if (t > DROP && t < DROP + 1.2) {
    const k = t - DROP; ctx.fillStyle = lg(ctx, 0, 0, 0, H, [[0, '#1a1a30'], [0.62, '#2a2440'], [0.63, '#4a3428'], [1, '#2a1c14']]); ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(540, 0); ctx.scale(2.4, 2.4); piala(ctx, -20, 80, 1.0, k, 540); ctx.restore();
    if (k > 0.45 && k < 0.6) { ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(0, 0, W, H); }
  }
}
// ---------- 7. Апа одна с фото ----------
function apaAlone(x, t) {
  x.save(); cam(x, 540, 1150, 1.45);
  bgL(x, 'alone_bg', 10, (y, tt) => homeNight(y, tt, 0.45), t);
  glow(x, 760, 520, 500, 'rgba(180,200,255,0.25)');
  person(x, 'apa', 540, 1320, 1.0, t, { worry: 1, tears: 0.8, eyeOpen: 0.55, look: [0, 0.6] },
    { arms: (c, P, who) => { arm(c, P, who, -1, [-80, 230], { pose: 'open', inward: true }); arm(c, P, who, 1, [80, 230], { pose: 'open', inward: true }); }, front: (c) => oldPhoto(c, 0, 250, 0.85, 0.04, 0.6) });
  x.restore();
}
function sAlone(ctx, t, lt) { const fz = en('b06') + 0.5; if (t > fz) { cliff(ctx, t, 'aj01_fr', fz, apaAlone, 540, H * 0.55); return; } apaAlone(ctx, t); fadeIn(ctx, lt, 0.8); }

// ---------- сборка ----------
function sAds(segs, fallback, P, sleeve) { return (ctx, t, lt) => { if (adBlock(ctx, t, segs(), P, sleeve)) return; fallback(ctx, t, lt); }; }
const S = [
  [0.0, sCold], [T_COLD, sCaption], [T_SELF, sSelfie], [T_HOME, sHome1],
  [T_AD1, sAds(ad1, sHome1, charMama(), '#3a5a48')], [T_ATA, sAta],
  [T_AD2, sAds(ad2, sAta, charNurlan(), '#3a4056')], [T_PH, sPhoto],
  [T_AD3, (ctx, t, lt) => { if (adBlock(ctx, t, ad3(), charMeerim(), '#a796c8')) { if (lt < 2.2) captionCard(ctx, 'Кечинде', lt, 2.2, 160); return; } }],
  [NIGHT_A, sNight], [T_GU, (ctx, t, lt) => { adBlock(ctx, t, adGuest(), charMeerim(), '#a796c8'); night(ctx, 0.25); }],
  [T_APA, sApa], [T_ALONE, sAlone], [STUDIO, sStudio],
];
const renderFrame = makeRender(S, { END, TITLE_AT: T_COLD + 0.1,
  cool: (t) => t < T_COLD || (t > NIGHT_A && t < STUDIO),
  subsY: (t) => inAd(t, ad1()) || inAd(t, ad2()) || inAd(t, ad3()) || inAd(t, adGuest()) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
