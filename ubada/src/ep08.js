// ===== «УБАДА» — 8-бөлүм: «Заказ» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const L = (id) => (window.LINES || []).find((l) => l.id === id) || { start: 0, dur: 3 };
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
const st = (id) => L(id).start, en = (id) => L(id).start + (L(id).dur || 3);

function relaxL(c, P, who) { arm(c, P, who, -1, [-182, 455], { pose: 'open', hs: 0.95 }); }
function bgL(x, name, blur, draw, t) { const [c, y] = layer(name); draw(y, t); drawBlurred(x, c, blur); }

// ---------- recap: Амина макул болду ----------
function sRecap(ctx, t, lt) {
  ctx.save(); cam(ctx, 560, 930, 1.45 + lt * 0.02);
  bgLayer('rc_bg', 6, aminaHome, t);
  person(ctx, 'toktosun', 820, 1270, 1.0, t, { worry: 1, browRaise: 0.8, look: [-0.7, 0.2], eyeOpen: 0.6 }, {});
  person(ctx, 'amina', 560, 1250, 0.92, t, { worry: 0.9, browRaise: 0.2, look: [0.1, 0.9], eyeOpen: 0.5, tears: 0.6 }, {});
  ctx.restore();
  recapChrome(ctx, lt, 6.0);
}
// ---------- Ильяс жана Дос ----------
function friendsShot(ctx, t, o = {}) {
  const fx = focusX(t, { ilyas: 360, dos: 740 }, 540);
  ctx.save(); cam(ctx, lerp(540, fx, 0.6), 1100, o.z || 1.22);
  bgLayer('fr_bg', 6, dayRoom, t);
  person(ctx, 'ilyas', 340, 1300, 1.05, t, Object.assign({ worry: 0.5, look: [0.7, 0.1], browRaise: 0.3 }, o.il || {}), {});
  person(ctx, 'dos', 760, 1270, 1.05, t, Object.assign({ smile: 0.3, look: [-0.7, 0], browRaise: 0.4 }, o.dos || {}), {
    arms: (c, P, who) => { relaxL(c, P, who); phoneInHand(c, P, who, '#f6efe8', [90, 160], 1.4); } });
  ctx.restore();
}
function bakytCall(ctx, t, lt) {
  ctx.save(); cam(ctx, 600, 1060, 1.35 + lt * 0.01);
  bgLayer('bk_bg', 8, (x, tt) => kgRoom(x, tt, { window: [80, 240, 380, 560], shelf: [640, 820] }), t);
  person(ctx, 'bakyt', 640, 1290, 1.0, t, { smile: 0.4, eyeOpen: 0.65, look: [-0.3, 0], browRaise: 0.1 }, {
    arms: (c, P, who) => { relaxL(c, P, who); phoneInHand(c, P, who, '#1a1a22', [120, 60], 1.4); } });
  ctx.restore();
}
function rsvpAd(c, w, hh, k) { const m = shotAt(c, w, hh, 'tpl_rsvp', 400, lerp(520, 1150, easeInOut(range(k, 0.3, 4.5))), 1.12); if (m) { const [x, y] = m.p(140, 668); tapFx(c, x, y, range(k, 1.2, 1.7)); } return m; }
function sDos(ctx, t, lt) {
  // h01 .. h07
  if (t > st('h02') - 0.4 && t < st('h02') + 0.6) { friendsShot(ctx, t, { dos: { wide: 0.6, browRaise: 1, look: [0.3, 0.8] } }); return; }
  if (t > st('h03') - 0.3 && t < en('h03') + 0.2) { bakytCall(ctx, t, t - st('h03')); return; }
  if (t > st('h05') - 0.3 && t < st('h06') - 0.3) { const k = t - st('h05') + 0.3; phoneCloseup(ctx, t, k, (c, w, hh) => rsvpAd(c, w, hh, k), charDos(), SHIRTC); showTags(ctx, k, [[0.3, 'Конок анкетасы', '#ff7aa8'], [1.6, 'Келеби? Канча киши?', '#5a8af0'], [3.4, 'Каалоо же эскертүү', '#2a9a6a']], 200); return; }
  if (t > st('h06') - 0.3 && t < en('h06') + 0.3) { const k = t - st('h06') + 0.3; phoneCloseup(ctx, t, k, (c, w, hh) => admScreen(c, w, hh, { cy: lerp(560, 1060, easeInOut(range(k, 0.4, 4.2))), z: 1.06, hl: [1, range(k, 3.0, 4.6)] }), charDos(), SHIRTC); showTags(ctx, k, [[0.3, 'Жооптор — админкада', '#2a9a6a'], [2.0, 'Ким келет, ким келбейт', '#7a5ae8'], [3.4, 'Ар бир коноктун каалоосу', '#ff7aa8']], 200); return; }
  const dosEx = t < st('h02') ? { smile: 0, worry: 0.5 } : t < en('h04') ? { smile: 0.5, eyeOpen: 0.75, look: [-0.7, 0] } : { smile: 0.6 };
  const ilEx = t < st('h02') ? { worry: 0.9, browRaise: 0.6, look: [0.6, 0.5], eyeOpen: 0.6 } : t > st('h07') - 0.3 ? { anger: 0.3, worry: 0.1, smile: 0.1, look: [0.7, 0] } : { worry: 0.6 };
  friendsShot(ctx, t, { il: ilEx, dos: dosEx });
}
// ---------- Кадыр: «карызды мен төлөйм» ----------
function kadyrHome(ctx, t, lt) {
  const fx = focusX(t, { kadyr: 360, ilyas: 740 }, 540);
  ctx.save(); cam(ctx, lerp(540, fx, 0.55), 1100, 1.22);
  bgLayer('kh_bg', 6, roomBg, t);
  person(ctx, 'kadyr', 350, 1290, 1.05, t, { worry: 0.3, browRaise: 0.3, look: [0.7, 0.05], smile: t > st('h10') + 2 ? 0.25 : 0, eyeOpen: t > st('h10') ? 0.75 : undefined }, {});
  person(ctx, 'ilyas', 760, 1300, 1.05, t, { wide: t > st('h09') - 0.2 && t < en('h09') ? 0.8 : 0, browRaise: t > st('h09') - 0.2 ? 1 : 0.3, worry: 0.5, look: [-0.7, 0], smile: t > st('h10') + 3 ? 0.3 : 0 }, {});
  ctx.restore();
  if (lt < 0.4) { ctx.fillStyle = `rgba(0,0,0,${1 - lt / 0.4})`; ctx.fillRect(0, 0, W, H); }
}
function quakeFlash(ctx, t, lt) {
  ctx.save(); const [hx, hy] = shake(t, 6, 1, 8); ctx.translate(hx, hy); cam(ctx, 540, 1050, 1.15);
  bgLayer('qf_bg', 4, ruinsBg, t);
  person(ctx, 'toktosunY', 380, 1330, 0.95, t, { worry: 0.8, browRaise: 0.8, look: [0.8, 0] }, { arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, [300, 220], { pose: 'open' }); } });
  person(ctx, 'kadyrY', 720, 1320, 0.95, t, { smile: 0.2, look: [-0.8, 0] }, { arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, [-260, 220], { pose: 'open', inward: true }); } });
  dust(ctx, t, 60, 0.3);
  ctx.restore(); sepia(ctx, 0.6);
}
function sKadyr(ctx, t, lt) {
  if (t > st('h10') + 0.4 && t < st('h10') + 3.2) { quakeFlash(ctx, t, t - st('h10') - 0.4); return; }
  kadyrHome(ctx, t, lt);
}
// ---------- түн: Токтосундун эшиги ----------
function doorNight(x, t, lt) {
  x.save(); cam(x, 560, 1080, 1.15 + lt * 0.02);
  bgL(x, 'dn_bg', 4, nightStreet, t);
  doorFrame(x, 620, 380, 900, 0, '#5a3a22');
  x.save(); x.fillStyle = 'rgba(255,210,140,0.5)'; x.fillRect(640, 430, 340, 12); x.restore();
  person(x, 'kadyr', 360, 1320, 1.0, t, { worry: 0.2, browRaise: 0.3, look: [0.9, -0.1] }, {
    arms: (c, P, who) => { relaxL(c, P, who); const kn = t > st('h11') - 1.6 && t < st('h11'); arm(c, P, who, 1, kn ? [300, 40 + Math.sin(t * 18) * 20] : [200, 300], { pose: kn ? 'fist' : 'hold' }); if (!kn) { c.fillStyle = '#e8dcc0'; c.save(); c.translate(230, 300); c.rotate(-0.1); c.fillRect(-70, -45, 140, 90); c.strokeStyle = '#b8a070'; c.lineWidth = 4; c.strokeRect(-70, -45, 140, 90); c.restore(); } } });
  x.restore();
}
function sDoor(ctx, t, lt) {
  const fz = en('h11') + 0.15;
  if (t < fz) { doorNight(ctx, t, lt); if (t > st('h11') - 1.6 && t < st('h11')) knockText(ctx, 800, 520, range(t, st('h11') - 1.6, st('h11') - 0.6)); if (lt < 0.4) { ctx.fillStyle = `rgba(0,0,0,${1 - lt / 0.4})`; ctx.fillRect(0, 0, W, H); } return; }
  freezeFrame(ctx, 'd8_fr', fz, (x, tt) => { x.fillStyle = '#000'; x.fillRect(0, 0, W, H); doorNight(x, tt, fz - (t - lt)); }, t - fz, 540, H * 0.42, 1.2);
  toBeContinued(ctx, t - fz - 0.1);
}

const S = [
  [0.0, sRecap], [6.0, sDos], [en('h07') + 1.6, sKadyr], [en('h10') + 1.6, sDoor], [STUDIO, sStudio],
];
const renderFrame = makeRender(S, { END, TITLE_AT: 6.1, cool: (t) => t < 6.0 || t > en('h10') + 1.6 && t < STUDIO, subsY: (t) => (t > st('h05') - 0.3 && t < en('h06') + 0.3) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
