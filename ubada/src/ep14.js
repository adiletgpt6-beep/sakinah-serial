// ===== «УБАДА» — 14-бөлүм: «Жыйын» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const L = (id) => (window.LINES || []).find((l) => l.id === id) || { start: 0, dur: 3 };
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
const st = (id) => L(id).start, en = (id) => L(id).start + (L(id).dur || 3);
function relaxL(c, P, who) { arm(c, P, who, -1, [-182, 455], { pose: 'open', hs: 0.95 }); }
function bgL(x, name, blur, draw, t) { const [c, y] = layer(name); draw(y, t); drawBlurred(x, c, blur); }
function night(x, a = 0.6) { x.save(); x.globalCompositeOperation = 'multiply'; x.fillStyle = `rgba(40,50,110,${a})`; x.fillRect(0, 0, W, H); x.restore(); }
function fadeIn(ctx, lt, d = 0.4, col = '0,0,0') { if (lt < d) { ctx.fillStyle = `rgba(${col},${1 - lt / d})`; ctx.fillRect(0, 0, W, H); } }
// ---------- түн: Бакыт пара сунат ----------
function threat(x, t, lt) {
  const lv = easeInOut(range(t, en('n02') + 0.3, en('n02') + 1.8));
  x.save(); cam(x, 580, 1060, 1.3);
  bgL(x, 'th_bg', 6, nightStreet, t);
  person(x, 'dos', 300, 1300, 1.0, t, { worry: t < st('n01') ? 0.9 : 0.2, anger: t > st('n01') ? 0.15 : 0, smile: t > st('n01') + 2 && t < st('n02') ? 0.25 : 0, wide: t > st('n02') && t < en('n02') ? 0.5 : 0, browRaise: 0.6, look: [0.9, 0] }, {
    arms: (c, P, who) => { relaxL(c, P, who); phoneInHand(c, P, who, '#f6efe8', [110, 170], 1.4); } });
  person(x, 'bakyt', 870 + lv * 600, 1290, 1.02, t, { smile: t < st('n01') ? 0.4 : 0, eyeOpen: 0.55, anger: t > st('n01') + 1 ? 0.9 : 0.3, look: [-0.9, 0.05] }, {
    arms: (c, P, who) => { relaxL(c, P, who); const pt = t > st('n02') && t < en('n02'); arm(c, P, who, 1, pt ? [-200, 180] : t < st('n01') ? [-160, 220] : [182, 455], { pose: pt ? 'point' : 'open', inward: true }); } });
  x.restore(); night(x, 0.3);
}
function sRecap(ctx, t, lt) { threat(ctx, t, lt); recapChrome(ctx, lt, 6.6); }
function sThreat(ctx, t, lt) { threat(ctx, t, lt + 6.6); }
// ---------- Кадыр жана Дос: аксакалдарга чакыруу — жарнама ----------
function kdShot(x, t, lt) {
  const fx = focusX(t, { kadyr: 340, dos: 760 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.55), 1100, 1.22);
  bgL(x, 'kd_bg', 6, roomBg, t);
  person(x, 'kadyr', 340, 1290, 1.02, t, { browRaise: 0.3, anger: 0.1, smile: t > st('n05') ? 0.3 : 0, look: [0.8, 0] }, {});
  person(x, 'dos', 760, 1280, 1.02, t, { smile: 0.6, browRaise: 0.5, look: [-0.7, 0] }, {
    arms: (c, P, who) => { relaxL(c, P, who); phoneInHand(c, P, who, '#f6efe8', [90, 160], 1.4); } });
  x.restore();
}
function sAd(ctx, t, lt) {
  const a1 = st('n04') - 0.2, a2 = st('n04') + 2.2, a3 = st('n05') - 0.5, a4 = en('n05') + 0.8;
  if (t > a1 && t < a2) { const k = t - a1; phoneCloseup(ctx, t, k, (c, w, hh) => envNameScreen(c, w, hh, 'Асан ата', range(k, 0.2, 1.4), 420, 1.15), charDos(), SHIRTC); showTags(ctx, k, [[0.2, 'Ар бирине — өз аты менен', '#7a5ae8']], 200); return; }
  if (t > a2 && t < a3) { const k = t - a2; phoneCloseup(ctx, t, k, (c, w, hh) => { const m = shotAt(c, w, hh, 'tpl_venue', 400, 330, lerp(1.2, 1.3, clamp(k / 3))); if (m) { const [bx, by] = m.p(400, 440); tapFx(c, bx, by, range(k, 0.8, 1.4)); } return m; }, charDos(), SHIRTC); showTags(ctx, k, [[0.2, 'Дарек — картада', '#2a9a6a']], 200); return; }
  if (t > a3 && t < a4) { const k = t - a3, two = k > 2.2;
    phoneCloseup(ctx, t, k, (c, w, hh) => admScreen(c, w, hh, { cy: lerp(760, 1080, easeInOut(range(k, 0.2, 2.0))), z: 1.1, cnt: two ? [12, 12, 0] : [11, 11, 0], tabs: two ? [12, 12, 0] : [11, 11, 0], c1: { name: 'Асан ата', st: 'yes', wish: 'Сөзсүз барам.' }, c2: { name: 'Мамыт ата', st: 'yes' }, hide2: 1 - range(k, 2.0, 2.4), hl: [two ? 2 : 1, range(k, two ? 2.4 : 1.2, two ? 3.6 : 2.2)] }), charDos(), SHIRTC);
    showTags(ctx, k, [[0.2, 'Ким келет — админкада', '#2a9a6a'], [2.2, 'Мамыт ата — Келет', '#7a5ae8']], 200); return; }
  kdShot(ctx, t, lt); fadeIn(ctx, lt);
}
// ---------- жыйын ----------
const XG = { kadyr: 170, grandma: 450, dos: 450, bakyt: 860, erlan: 640 };
function gather(x, t, z = 1.08, o = {}) {
  const fx = o.fx ?? focusX(t, XG, 540);
  const fall = ((k) => k * k)(range(t, st('n10') - 1.0, st('n10') - 0.2));
  const er = easeOut(range(t, st('n10') - 0.6, st('n10') + 0.4));
  x.save(); cam(x, lerp(540, fx, 0.35), 1080 + fall * 60, z);
  bgL(x, 'gt_bg', 6, roomBg, t);
  elders(x, 760, 1, 7, 0.62);
  person(x, 'kadyr', 170, 1300, 0.88, t, { browRaise: 0.4, anger: t < st('n09') ? 0.2 : 0, wide: t > st('n10') - 0.8 ? 0.6 : 0, worry: t > st('n09') ? 0.5 : 0, look: [0.8, 0] }, {
    arms: (c, P, who) => { relaxL(c, P, who); const g = t > st('n06') && t < st('n06') + 2; arm(c, P, who, 1, g ? [150, 230] : [182, 455], { pose: 'open' }); } });
  person(x, 'grandma', 450, 1310, 0.84, t, { worry: 0.4, browRaise: 0.5, wide: t > st('n10') - 0.8 ? 0.6 : 0, look: [0.8, 0] }, {});
  x.save(); x.translate(860, 1290 + fall * 200); x.rotate(-fall * 0.9); x.translate(-860, -1290);
  person(x, 'bakyt', 860, 1290, 0.9, t, { worry: t > st('n09') ? 0.9 : 0.4, anger: t < st('n08') ? 0.4 : 0, eyeOpen: t > st('n09') ? 0.5 : 0.7, wide: t > st('n08') + 1 && t < st('n09') ? 0.6 : 0, tears: t > st('n09') + 1 ? 0.4 : 0, look: t > st('n09') ? [-0.2, 0.7] : [-0.8, 0] }, {
    arms: (c, P, who) => { relaxL(c, P, who); const h = t > st('n09') + 2; arm(c, P, who, 1, h ? [-60, 160] : [182, 455], { pose: h ? 'fist' : 'open', inward: h }); } });
  x.restore();
  if (er > 0) person(x, 'erlan', lerp(-200, 600, er), 1320, 0.88, t, { worry: 1, wide: 0.8, browRaise: 1, look: [0.8, 0.3] }, {});
  x.restore();
}
function recClip(c, w, hh, t) {
  c.save(); c.scale(w / W, hh / H); grandmaRoom(c, t); person(c, 'bakyt', 470, 1290, 0.95, t, { wide: 0.9, browRaise: 0.9, look: [0.6, 0.1] }, {}); chest(c, 600, 1500, 0.8, 1);
  c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(40,50,110,0.45)'; c.fillRect(0, 0, W, H); c.restore();
  ellipse(c, 50, 60, 14, 14, Math.floor(t * 2) % 2 ? '#e8323c' : 'rgba(232,50,60,0.3)'); c.fillStyle = '#fff'; c.font = '900 34px Montserrat'; c.textAlign = 'left'; c.fillText('REC', 76, 72);
  return null;
}
function bakytClose(ctx, t, lt) {
  ctx.save(); cam(ctx, 560, 1060, 1.6 + lt * 0.02);
  bgLayer('bc_bg', 10, roomBg, t);
  person(ctx, 'bakyt', 560, 1250, 0.95, t, { worry: 0.95, eyeOpen: 0.45, browRaise: 0.8, tears: lt > 1.5 ? 0.6 : 0, look: [0, 0.6] }, {
    arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, lt > 2.5 ? [-60, 160] : [182, 455], { pose: lt > 2.5 ? 'fist' : 'open', inward: lt > 2.5 }); } });
  ctx.restore();
}
function sGather(ctx, t, lt) {
  const fz = en('n10') + 0.15;
  if (t > st('n08') + 0.5 && t < en('n08') + 0.3) { const k = t - st('n08') - 0.5; phoneCloseup(ctx, t, k, (c, w, hh) => recClip(c, w, hh, t), charDos(), SHIRTC); return; }
  if (t > st('n09') - 0.2 && t < en('n09') + 0.2) { bakytClose(ctx, t, t - st('n09')); return; }
  if (t < fz) { gather(ctx, t, t > st('n07') && t < en('n07') ? 1.12 : 0.95); fadeIn(ctx, lt); if (t > st('n10') - 0.4 && t < st('n10') - 0.2) { ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(0, 0, W, H); } return; }
  freezeFrame(ctx, 'g14_fr', fz, (x, tt) => { x.fillStyle = '#000'; x.fillRect(0, 0, W, H); gather(x, tt, 0.95); }, t - fz, 720, H * 0.42, 1.25);
  toBeContinued(ctx, t - fz - 0.1);
}
const S = [[0.0, sRecap], [6.6, sThreat], [en('n02') + 2.2, sAd], [en('n05') + 2.2, sGather], [STUDIO, sStudio]];
const renderFrame = makeRender(S, { END, TITLE_AT: 6.7, cool: (t) => t < en('n02') + 2.2 || (t > en('n10') && t < STUDIO), subsY: (t) => ((t > st('n04') - 0.2 && t < en('n05') + 0.8) || (t > st('n08') + 0.5 && t < en('n08') + 0.3)) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
