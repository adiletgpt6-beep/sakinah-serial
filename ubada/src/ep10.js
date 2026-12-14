// ===== «УБАДА» — 10-бөлүм: «Сандык» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const L = (id) => (window.LINES || []).find((l) => l.id === id) || { start: 0, dur: 3 };
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
const st = (id) => L(id).start, en = (id) => L(id).start + (L(id).dur || 3);

function relaxL(c, P, who) { arm(c, P, who, -1, [-182, 455], { pose: 'open', hs: 0.95 }); }
function bgL(x, name, blur, draw, t) { const [c, y] = layer(name); draw(y, t); drawBlurred(x, c, blur); }
function night(x, a = 0.6) { x.save(); x.globalCompositeOperation = 'multiply'; x.fillStyle = `rgba(40,50,110,${a})`; x.fillRect(0, 0, W, H); x.restore(); }

// ---------- recap: Бакыт телефондо ----------
function sRecap(ctx, t, lt) {
  ctx.save(); cam(ctx, 600, 1080, 1.4 + lt * 0.02);
  bgLayer('rc_bg', 8, nightStreet, t);
  person(ctx, 'bakyt', 600, 1300, 1.0, t, { anger: 0.6, eyeOpen: 0.5, smile: 0.2, look: [-0.4, 0.1] }, {
    arms: (c, P, who) => { relaxL(c, P, who); phoneInHand(c, P, who, '#1a1a22', [120, 60], 1.4); } });
  ctx.restore(); night(ctx, 0.35);
  recapChrome(ctx, lt, 6.4);
}
// ---------- түн: чоң апанын бөлмөсү ----------
function grandmaNight(ctx, t, lt) {
  const fx = focusX(t, { grandma: 420, ilyas: 760 }, 560);
  ctx.save(); cam(ctx, lerp(540, fx, 0.4), 1080, 1.2);
  bgLayer('gn_bg', 6, grandmaRoom, t);
  const up = easeInOut(range(t, en('j02') - 0.4, en('j02') + 1.2));
  grandmaInBed(ctx, t, 420, 1380, 0.85, { worry: 0.8, browRaise: 0.8, eyeOpen: 0.8, look: [0.8, -0.1] });
  person(ctx, 'ilyas', 800 + up * 300, 1330, 0.95, t, { worry: 0.6, browRaise: 0.7, look: [t < st('j02') ? 0.6 : -0.8, -0.05] }, {});
  ctx.restore(); night(ctx, 0.55);
  if (lt < 0.5) { ctx.fillStyle = `rgba(0,0,0,${1 - lt / 0.5})`; ctx.fillRect(0, 0, W, H); }
}
// ---------- сандык жанында: Бакыт кармалды ----------
function chestScene(x, t, lt) {
  const on = t > st('j03') + 0.2; // жарык күйдү
  x.save(); cam(x, 560, 1100, 1.12);
  bgL(x, 'cs_bg', 6, grandmaRoom, t);
  const drawChest = () => { chest(x, 600, 1470, 0.75, 1);
  if (t < st('j06') - 0.3) { x.save(); x.translate(600, 1420); for (let i = 0; i < 3; i++) { x.fillStyle = ['#efe0b8', '#e6d4a8', '#f4e8c8'][i]; x.save(); x.rotate(-0.2 + i * 0.18); x.fillRect(-120 + i * 30, -60 - i * 8, 200, 140); x.restore(); } x.restore(); } };
  const dosIn = easeOut(range(t, st('j05') - 0.8, st('j05') + 0.3)), ilIn = easeOut(range(t, st('j03') - 1.0, st('j03')));
  person(x, 'bakyt', 420, 1290, 0.86, t, { wide: t > st('j03') && t < st('j04') ? 0.9 : 0, worry: t > st('j05') ? 0.7 : 0.2, anger: t > st('j04') && t < en('j04') ? 0.6 : 0, eyeOpen: t > st('j07') ? 0.5 : undefined, look: t > st('j05') ? [0.8, 0] : [0.7, 0.1], browRaise: t > st('j07') ? 0.6 : 0.3 }, {
    arms: (c, P, who) => { relaxL(c, P, who); if (!on) { arm(c, P, who, 1, [180, 330], { pose: 'hold' }); } else arm(c, P, who, 1, [182, 455], { pose: 'open' }); } });
  drawChest();
  if (ilIn > 0) person(x, 'ilyas', lerp(1300, 870, ilIn), 1310, 0.88, t, { anger: t < st('j06') ? 0.6 : 0.3, browRaise: 0.3, look: [-0.8, 0] }, {
    arms: (c, P, who) => { relaxL(c, P, who); const sh = t > st('j06') - 0.2; arm(c, P, who, 1, sh ? [-200, 200] : [182, 455], { pose: sh ? 'hold' : 'fist', inward: sh }); if (sh) { c.fillStyle = '#3a4a6a'; c.save(); c.translate(-240, 200); c.rotate(0.1); c.fillRect(-70, -90, 140, 180); c.fillStyle = '#e8dcc0'; c.fillRect(-60, -80, 120, 160); c.restore(); } } });
  if (dosIn > 0) { x.save(); x.globalAlpha = dosIn; person(x, 'dos', 130 - (1 - dosIn) * 300, 1330, 0.8, t, { smile: 0.4, browRaise: 0.6, look: [0.8, 0] }, {
    arms: (c, P, who) => { relaxL(c, P, who); phoneInHand(c, P, who, '#f6efe8', [120, 40], 1.4); } }); x.restore();
    // коңшулардын силуэттери
    x.save(); x.globalAlpha = 0.3 * range(t, st('j05') + 0.8, st('j05') + 2.0); x.fillStyle = '#1a1420'; [[110, 900], [280, 920], [980, 910]].forEach(([sx, sy]) => { ellipse(x, sx, sy, 60, 70, '#1a1420'); x.beginPath(); x.roundRect(sx - 95, sy + 70, 190, 600, [80, 80, 0, 0]); x.fill(); }); x.restore(); }
  x.restore();
  if (!on) { night(x, 0.72); const fl = x.createRadialGradient(560, 1380, 10, 560, 1380, 300); fl.addColorStop(0, 'rgba(255,240,190,0.55)'); fl.addColorStop(1, 'rgba(255,240,190,0)'); x.fillStyle = fl; x.fillRect(0, 0, W, H); }
  else night(x, 0.25 * (1 - range(t, st('j03') + 0.2, st('j03') + 0.6)) + 0.12);
  if (t > st('j05') && t < en('j05') + 1) { x.save(); x.fillStyle = '#e8323c'; ellipse(x, 120, 140, 18, 18, Math.floor(t * 2) % 2 ? '#e8323c' : 'rgba(232,50,60,0.3)'); x.fillStyle = '#fff'; x.font = '900 40px Montserrat'; x.textAlign = 'left'; x.fillText('REC', 150, 154); x.restore(); }
}
function ledgerClose(ctx, t, lt) {
  ctx.save(); cam(ctx, 540, 960, 1.0 + lt * 0.015); bgLayer('lg_bg', 22, grandmaRoom, t); ctx.fillStyle = 'rgba(20,12,6,0.5)'; ctx.fillRect(0, 0, W, H);
  oldPaper(ctx, 540, 900, 820, 640, -0.03, [['КАССА ДЕПТЕРИ — 1999', -220, 40, '700 40px Georgia, serif'], ['12.03 — 4 500 $', -120, 48], ['27.05 — 30 000 $', -20, 58, 'italic 700 58px Georgia, serif'], ['Б. алды', 90, 80, 'italic 700 80px Georgia, serif'], ['03.06 — 1 200 $', 190, 48]], { ink: '#2a2a5a', bg: '#ece0bc' });
  const k = range(lt, 3.0, 3.6); if (k > 0) { ctx.save(); ctx.strokeStyle = `rgba(232,50,60,${k})`; ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(540, 920, 330 * easeOut(k), 140 * easeOut(k), -0.03, 0, 7); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function sChest(ctx, t, lt) {
  if (t > st('j06') + 1.0 && t < en('j06') + 0.1) { ledgerClose(ctx, t, t - st('j06') - 1.0); return; }
  chestScene(ctx, t, lt);
  if (t > st('j03') + 0.15 && t < st('j03') + 0.35) { ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(0, 0, W, H); }
}
// ---------- Дос: чыныгы той — жарнама ----------
function friendsShot(ctx, t, o = {}) {
  const fx = focusX(t, { ilyas: 360, dos: 740 }, 540);
  ctx.save(); cam(ctx, lerp(540, fx, 0.6), 1100, 1.22);
  bgLayer('fr_bg', 6, dayRoom, t);
  person(ctx, 'ilyas', 340, 1300, 1.05, t, Object.assign({ smile: 0.5, look: [0.7, 0.1], browRaise: 0.3 }, o.il || {}), {});
  person(ctx, 'dos', 760, 1270, 1.05, t, Object.assign({ smile: 0.8, look: [-0.7, 0], browRaise: 0.5 }, o.dos || {}), {
    arms: (c, P, who) => { relaxL(c, P, who); phoneInHand(c, P, who, '#f6efe8', [90, 160], 1.4); } });
  ctx.restore();
}
function sDos(ctx, t, lt) {
  const a1 = st('j08') + 0.3, a2 = st('j08') + 3.2, a3 = st('j09') - 0.2, a4 = st('j09') + 1.8, a5 = en('j09') + 0.2;
  if (t > a1 && t < a2) { const k = t - a1; phoneCloseup(ctx, t, k, (c, w, hh) => { const m = shotAt(c, w, hh, 'tpl_venue', 400, 330, lerp(1.2, 1.3, clamp(k / 3))); if (m) { const [bx, by] = m.p(400, 440); tapFx(c, bx, by, range(k, 1.0, 1.6)); } return m; }, charDos(), SHIRTC); showTags(ctx, k, [[0.2, 'Дарек — картада', '#2a9a6a']], 200); return; }
  if (t > a2 && t < a3) { const k = t - a2; phoneCloseup(ctx, t, k, (c, w, hh) => countdownScreen(c, w, hh, k, 1.55, [26, 4, 18]), charDos(), SHIRTC); showTags(ctx, k, [[0.2, 'Тойго чейин — таймер', '#f28a3a']], 200); return; }
  if (t > a3 && t < a4) { const k = t - a3; phoneCloseup(ctx, t, k, (c, w, hh) => envNameScreen(c, w, hh, 'Бүбүсара апа', range(k, 0.2, 1.4), 420, 1.15), charDos(), SHIRTC); showTags(ctx, k, [[0.2, 'Ар бир конокко — жеке шилтеме', '#7a5ae8']], 200); return; }
  if (t > a4 && t < a5) { const k = t - a4; phoneCloseup(ctx, t, k, (c, w, hh) => admScreen(c, w, hh, { cy: lerp(900, 1180, easeInOut(range(k, 0.2, 2.2))), z: 1.15, hl: [1, range(k, 0.8, 2.4)] }), charDos(), SHIRTC); showTags(ctx, k, [[0.2, 'Каалоолор — админкада', '#2a9a6a']], 200); return; }
  friendsShot(ctx, t, { il: t > st('j10') - 0.3 ? { smile: 0.3, worry: 0.3, browRaise: 0.4, look: [0.7, 0] } : {} });
  if (lt < 0.4) { ctx.fillStyle = `rgba(255,255,255,${1 - lt / 0.4})`; ctx.fillRect(0, 0, W, H); }
}
// ---------- Токтосундун шарты ----------
function tokShot(x, t, lt) {
  x.save(); cam(x, 640, 1000, 1.35 + lt * 0.02);
  bgL(x, 'tk_bg', 6, aminaHome, t);
  person(x, 'toktosun', 720, 1270, 1.0, t, { browRaise: 0.1, anger: 0.15, eyeOpen: 0.7, look: [-0.8, 0.05] }, {
    arms: (c, P, who) => { relaxL(c, P, who); const g = t > st('j11') + 2.2 && t < st('j11') + 3.6; arm(c, P, who, 1, g ? [-160, 260] : [182, 455], { pose: 'open', inward: g }); } });
  person(x, 'ilyas', 250, 1380, 1.05, t, { worry: 0.6, browRaise: 0.5, look: [0.8, 0] }, {});
  dastorkon(x, 1500, t);
  x.restore();
}
function sTok(ctx, t, lt) {
  const fz = en('j11') + 0.15;
  if (t < fz) { tokShot(ctx, t, lt); if (lt < 0.4) { ctx.fillStyle = `rgba(0,0,0,${1 - lt / 0.4})`; ctx.fillRect(0, 0, W, H); } return; }
  freezeFrame(ctx, 't10_fr', fz, (x, tt) => { x.fillStyle = '#000'; x.fillRect(0, 0, W, H); tokShot(x, tt, fz - (t - lt)); }, t - fz, 600, H * 0.4, 1.25);
  toBeContinued(ctx, t - fz - 0.1);
}

const S = [
  [0.0, sRecap], [6.4, grandmaNight], [en('j02') + 1.6, sChest], [en('j07') + 2.2, sDos], [en('j10') + 2.0, sTok], [STUDIO, sStudio],
];
const renderFrame = makeRender(S, { END, TITLE_AT: 6.5, cool: (t) => t < en('j07') + 2.2 || (t > en('j11') && t < STUDIO), subsY: (t) => (t > st('j08') + 0.3 && t < en('j09') + 0.2) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
