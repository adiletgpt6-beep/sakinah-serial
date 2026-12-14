// ===== «УБАДА» — 12-бөлүм: «Тандоо» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const L = (id) => (window.LINES || []).find((l) => l.id === id) || { start: 0, dur: 3 };
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
const st = (id) => L(id).start, en = (id) => L(id).start + (L(id).dur || 3);
function relaxL(c, P, who) { arm(c, P, who, -1, [-182, 455], { pose: 'open', hs: 0.95 }); }
function bgL(x, name, blur, draw, t) { const [c, y] = layer(name); draw(y, t); drawBlurred(x, c, blur); }
function night(x, a = 0.6) { x.save(); x.globalCompositeOperation = 'multiply'; x.fillStyle = `rgba(40,50,110,${a})`; x.fillRect(0, 0, W, H); x.restore(); }
function fadeIn(ctx, lt, d = 0.4, col = '0,0,0') { if (lt < d) { ctx.fillStyle = `rgba(${col},${1 - lt / d})`; ctx.fillRect(0, 0, W, H); } }
function bag(c, x, y, s = 1, open = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = '#4a2a14'; c.lineWidth = 16; c.beginPath(); c.arc(0, -120, 90, Math.PI, 0); c.stroke();
  c.fillStyle = '#7a4a24'; c.beginPath(); c.roundRect(-200, -120, 400, 260, 30); c.fill();
  c.fillStyle = '#5a3418'; c.fillRect(-200, -120, 400, 40 + open * 30);
  if (open > 0) { c.fillStyle = '#2a1808'; c.beginPath(); c.ellipse(0, -110, 170 * open, 30 * open, 0, 0, 7); c.fill(); }
  c.restore();
}
// ---------- recap ----------
function ilyasNight(x, t, lt) {
  x.save(); cam(x, 540, 1020, 1.45 + lt * 0.015);
  bgL(x, 'in_bg', 8, nightStreet, t);
  person(x, 'ilyas', 540, 1300, 1.0, t, { worry: 0.95, browRaise: 0.8, eyeOpen: 0.65, look: [0, -0.2] }, {
    arms: (c, P, who) => { relaxL(c, P, who); phoneInHand(c, P, who, '#1a1a22', [110, 170], 1.4); } });
  x.restore(); night(x, 0.3);
}
function sRecap(ctx, t, lt) { ilyasNight(ctx, t, lt); recapChrome(ctx, lt, 6.2); }
// ---------- үй-бүлө: чоң апанын бөлмөсү ----------
function famShot(x, t) {
  const fx = focusX(t, { grandma: 340, kadyr: 960, ilyas: 720 }, 600);
  x.save(); cam(x, lerp(600, fx, 0.4), 1080, 1.12);
  bgL(x, 'fm_bg', 6, grandmaRoom, t);
  grandmaInBed(x, t, 340, 1400, 0.8, { smile: t > st('l03') + 1 ? 0.5 : 0.2, worry: 0.3, eyeOpen: 0.7, look: [0.8, 0] });
  person(x, 'kadyr', 980, 1290, 0.92, t, { worry: 0.3, smile: t > st('l03') + 1 ? 0.45 : 0.1, browRaise: 0.4, look: [-0.8, 0] }, {});
  const dec = t > st('l03') - 0.2;
  person(x, 'ilyas', 720, 1330, 0.93, t, { worry: dec ? 0 : 0.7, smile: dec ? 0.45 : 0, browRaise: dec ? 0.2 : 0.6, look: t < st('l02') ? [0.8, 0] : [-0.8, 0.1] }, {
    arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, dec && t < st('l03') + 2 ? [-120, 220] : [182, 455], { pose: 'open', inward: dec && t < st('l03') + 2 }); } });
  x.restore();
}
function sFam(ctx, t, lt) { famShot(ctx, t); fadeIn(ctx, lt); }
// ---------- Дос: студиянын шериги — жарнама ----------
function friendsShot(ctx, t, o = {}) {
  const fx = focusX(t, { ilyas: 360, dos: 740 }, 540);
  ctx.save(); cam(ctx, lerp(540, fx, 0.6), 1100, 1.22);
  bgLayer('fr_bg', 6, dayRoom, t);
  person(ctx, 'ilyas', 340, 1300, 1.05, t, Object.assign({ smile: 0.5, look: [0.7, 0.1], browRaise: 0.3 }, o.il || {}), {});
  person(ctx, 'dos', 760, 1270, 1.05, t, Object.assign({ smile: 0.8, look: [-0.7, 0], browRaise: 0.5 }, o.dos || {}), {
    arms: (c, P, who) => { relaxL(c, P, who); phoneInHand(c, P, who, '#f6efe8', [90, 160], 1.4); } });
  ctx.restore();
}
function rsvpAd(c, w, hh, k) { const m = shotAt(c, w, hh, 'tpl_rsvp', 400, lerp(520, 1000, easeInOut(range(k, 0.3, 2.4))), 1.12); if (m) { const [x, y] = m.p(140, 668); tapFx(c, x, y, range(k, 0.8, 1.3)); } return m; }
function sDos(ctx, t, lt) {
  const a1 = st('l05') - 0.3, a2 = st('l06') - 0.3, a3 = st('l06') + 2.0, a4 = en('l06') + 1.2;
  if (t > a1 && t < a2) { const k = t - a1, D = en('l05') - st('l05'), ru = k > D - 0.6;
    phoneCloseup(ctx, t, k, (c, w, hh) => { const m = langScreen(c, w, hh, ru ? 'ru' : 'ky', k > 1.6 && k < D - 0.4 ? range(k, 1.6, 1.9) : 0, 330, 1.12); if (m) { const [bx, by] = m.p(150, 70); tapFx(c, bx, by, range(k, 1.3, 1.8)); const [mx, my] = m.p(150, 230); tapFx(c, mx, my, range(k, D - 1.1, D - 0.6)); } return m; }, charDos(), SHIRTC);
    showTags(ctx, k, [[0.2, 'Бир чакыруу — 6 тилде', '#7a5ae8'], [2.2, 'KG · RU · KZ · UZ · TR · EN', '#2a9a6a'], [D - 0.8, 'Конок өзү тандайт', '#ff7aa8']], 200); return; }
  if (t > a2 && t < a3) { const k = t - a2; phoneCloseup(ctx, t, k, (c, w, hh) => rsvpAd(c, w, hh, k), charDos(), SHIRTC); showTags(ctx, k, [[0.2, 'Конок анкетасы', '#ff7aa8']], 200); return; }
  if (t > a3 && t < a4) { const k = t - a3; phoneCloseup(ctx, t, k, (c, w, hh) => admScreen(c, w, hh, { cy: lerp(560, 1060, easeInOut(range(k, 0.3, 2.6))), z: 1.06, hl: [1, range(k, 1.8, 2.8)] }), charDos(), SHIRTC); showTags(ctx, k, [[0.2, 'Жооп — дароо админкада', '#2a9a6a']], 200); return; }
  friendsShot(ctx, t, { il: t > st('l07') ? { smile: 0.7, look: [0.7, -0.05] } : {}, dos: t < en('l04') ? { smile: 1, wide: 0.4, browRaise: 0.9 } : {} });
  fadeIn(ctx, lt, 0.35, '255,255,255');
}
// ---------- Амина: истихара ----------
function mat(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#2a6a4a'; c.beginPath(); c.roundRect(-260, -60, 520, 140, 14); c.fill(); c.strokeStyle = '#e2c46a'; c.lineWidth = 8; c.strokeRect(-240, -46, 480, 112); c.fillStyle = '#e2c46a'; c.beginPath(); c.moveTo(-200, 10); c.quadraticCurveTo(-170, -40, -140, 10); c.fill(); c.restore(); }
function aminaShot(x, t, lt) {
  const fx = focusX(t, { amina: 640, gulnara: 330 }, 520);
  x.save(); cam(x, lerp(520, fx, 0.5), 1080, 1.25 + lt * 0.008);
  bgL(x, 'am_bg', 6, aminaHome, t);
  mat(x, 540, 1560, 1.1);
  person(x, 'gulnara', 330, 1280, 0.95, t, { smile: t > st('l09') ? 0.8 : 0.3, wide: t > st('l09') - 0.3 && t < st('l09') + 0.8 ? 0.5 : 0, tears: t > st('l09') ? 0.4 : 0, browRaise: 0.6, look: [0.8, 0] }, {});
  person(x, 'amina', 660, 1260, 0.92, t, { smile: 0.45, look: [-0.5, 0.5], eyeOpen: 0.6, blush: 0.35 }, {});
  x.restore();
  x.save(); x.fillStyle = 'rgba(255,230,180,0.12)'; x.fillRect(0, 0, W, H); x.restore();
}
function sAmina(ctx, t, lt) { aminaShot(ctx, t, lt); fadeIn(ctx, lt, 0.5); if (lt < 2.2) captionCard(ctx, 'Үч күндөн кийин...', lt, 2.2, 560); }
// ---------- сумка бош! ----------
function bagShot(x, t, lt) {
  const er = easeOut(range(t, st('l11') - 1.4, st('l11') - 0.2));
  x.save(); cam(x, 560, 1100, 1.2);
  bgL(x, 'bg_bg', 6, dayRoom, t);
  person(x, 'dos', 180, 1290, 0.95, t, { worry: t > st('l10') ? 0.8 : 0.2, wide: t > st('l11') ? 0.7 : 0, browRaise: 0.8, look: t > st('l11') - 0.6 ? [0.8, 0] : [0.8, 0.2] }, {});
  person(x, 'ilyas', 520, 1320, 1.0, t, { worry: 0.9, browRaise: 0.9, wide: t > st('l10') && t < st('l10') + 1.4 ? 0.8 : 0, look: t > st('l11') - 0.6 ? [0.8, 0] : [0.1, 0.8] }, {
    arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, [140, 400], { pose: 'open' }); } });
  bag(x, 560, 1560, 0.9, 1);
  if (er > 0) person(x, 'erlan', lerp(1300, 880, er), 1300, 0.95, t, { worry: 0.8, browRaise: 0.9, wide: 0.5, look: [-0.8, 0] }, {});
  x.restore();
}
function sBag(ctx, t, lt) {
  const fz = en('l11') + 0.15;
  if (t < fz) { bagShot(ctx, t, lt); fadeIn(ctx, lt); return; }
  freezeFrame(ctx, 'b12_fr', fz, (x, tt) => { x.fillStyle = '#000'; x.fillRect(0, 0, W, H); bagShot(x, tt, 0); }, t - fz, 700, H * 0.38, 1.2);
  toBeContinued(ctx, t - fz - 0.1);
}
const S = [[0.0, sRecap], [6.2, sFam], [en('l03') + 2.2, sDos], [en('l07') + 2.2, sAmina], [en('l09') + 2.2, sBag], [STUDIO, sStudio]];
const renderFrame = makeRender(S, { END, TITLE_AT: 6.3, cool: (t) => t < 6.2 || (t > en('l09') + 2.2 && t < STUDIO), subsY: (t) => (t > st('l05') - 0.3 && t < en('l06') + 1.2) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
