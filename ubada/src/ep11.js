// ===== «УБАДА» — 11-бөлүм: «Шарт» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const L = (id) => (window.LINES || []).find((l) => l.id === id) || { start: 0, dur: 3 };
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
const st = (id) => L(id).start, en = (id) => L(id).start + (L(id).dur || 3);
function relaxL(c, P, who) { arm(c, P, who, -1, [-182, 455], { pose: 'open', hs: 0.95 }); }
function bgL(x, name, blur, draw, t) { const [c, y] = layer(name); draw(y, t); drawBlurred(x, c, blur); }
function night(x, a = 0.6) { x.save(); x.globalCompositeOperation = 'multiply'; x.fillStyle = `rgba(40,50,110,${a})`; x.fillRect(0, 0, W, H); x.restore(); }
function fadeIn(ctx, lt, d = 0.4, col = '0,0,0') { if (lt < d) { ctx.fillStyle = `rgba(${col},${1 - lt / d})`; ctx.fillRect(0, 0, W, H); } }

// ---------- Токтосундун шарты ----------
function tokShot(x, t, lt, z = 1.35) {
  const fx = focusX(t, { toktosun: 720, ilyas: 300 }, 560);
  x.save(); cam(x, lerp(600, fx, 0.4), 1000, z + lt * 0.006);
  bgL(x, 'tk_bg', 6, aminaHome, t);
  const g1 = (t > st('k01') && t < st('k01') + 1.4), g2 = (t > st('k02') && t < st('k02') + 1.4);
  person(x, 'toktosun', 720, 1270, 1.0, t, { browRaise: 0.2, anger: t > st('k02') && t < en('k02') ? 0.25 : 0.1, eyeOpen: 0.72, smile: t > en('k03') ? 0.2 : 0, look: [-0.8, 0.05] }, {
    arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, g1 || g2 ? [-150, 200] : [182, 455], { pose: g1 || g2 ? 'point' : 'open', inward: g1 || g2 }); } });
  person(x, 'ilyas', 250, 1380, 1.05, t, { worry: t > st('k02') ? 0.75 : 0.5, browRaise: t > st('k02') && t < st('k03') ? 0.9 : 0.5, wide: t > st('k02') + 0.6 && t < st('k02') + 2 ? 0.6 : 0, look: [0.8, t > st('k03') && t < st('k03') + 1.5 ? 0.5 : 0] }, {});
  dastorkon(x, 1500, t);
  x.restore();
}
function counter2(ctx, lt) { // «1», «2» шарттардын белгиси
  const show = (n, a) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(900, 360); ctx.scale(0.8 + a * 0.2, 0.8 + a * 0.2); ellipse(ctx, 0, 0, 80, 80, '#f2c94c'); ctx.fillStyle = '#3a2a10'; ctx.font = '900 100px Montserrat'; ctx.textAlign = 'center'; ctx.fillText(n, 0, 36); ctx.restore(); };
  const t = lt;
  show('1', clamp((t - st('k01')) / 0.3) * (1 - range(t, en('k01') - 0.2, en('k01') + 0.4)));
  show('2', clamp((t - st('k02')) / 0.3) * (1 - range(t, en('k02') + 0.2, en('k02') + 0.8)));
}
function sRecap(ctx, t, lt) { tokShot(ctx, t, lt); recapChrome(ctx, lt, 6.0); }
function sTok(ctx, t, lt) { tokShot(ctx, t, lt + 6, t > st('k02') && t < en('k02') ? 1.5 : 1.35); counter2(ctx, t); }
// ---------- Аминанын үйү: сүйлөшүү (апасы жанында) ----------
const XT = { gulnara: 190, amina: 450, ilyas: 930 };
function talkShot(x, t, z = 1.18) {
  const fx = focusX(t, XT, 560);
  x.save(); cam(x, lerp(560, fx, 0.5), 1110, z);
  bgL(x, 'tl_bg', 6, aminaHome, t);
  const amEx = t > st('k08') - 0.2 ? { smile: 0.35, look: [0.3, 0.7], eyeOpen: 0.55, blush: 0.4 } : t > st('k06') - 0.2 && t < en('k06') ? { smile: 0.1, look: [0.5, 0.4], eyeOpen: 0.6 } : { worry: 0.3, look: [0.2, 0.85], eyeOpen: 0.5, blush: 0.25 };
  person(x, 'gulnara', 190, 1290, 0.86, t, Object.assign({ smile: t > st('k09') ? 0.5 : 0.3, look: t < en('k04') ? [0.9, 0] : [0.6, 0.1], browRaise: 0.3 }, {}), {});
  person(x, 'amina', 450, 1275, 0.84, t, amEx, {});
  person(x, 'ilyas', 930, 1300, 0.9, t, { worry: t < st('k07') ? 0.5 : 0.1, smile: t > st('k07') ? 0.35 : 0.1, look: [-0.8, t > st('k05') && t < en('k05') ? 0.2 : 0.05], blush: t > st('k05') && t < en('k05') ? 0.3 : 0 }, {});
  dastorkon(x, 1500, t);
  x.restore();
}
function sTalk(ctx, t, lt) {
  const z = t > st('k06') && t < en('k06') ? 1.3 : t > st('k08') && t < en('k08') ? 1.32 : 1.05;
  talkShot(ctx, t, z); fadeIn(ctx, lt);
}
// ---------- түн: Стамбулдан кат ----------
function ilyasNight(x, t, lt) {
  x.save(); cam(x, 540, 1020, 1.45 + lt * 0.015);
  bgL(x, 'in_bg', 8, nightStreet, t);
  person(x, 'ilyas', 540, 1300, 1.0, t, { worry: 0.95, browRaise: 0.8, eyeOpen: 0.65, look: t > st('k11') + 2 ? [0, -0.3] : [0.2, 0.5] }, {
    arms: (c, P, who) => { relaxL(c, P, who); phoneInHand(c, P, who, '#1a1a22', [110, 170], 1.4); } });
  x.restore(); night(x, 0.3);
}
function sNight(ctx, t, lt) {
  const fz = en('k11') + 0.2;
  if (t > st('k10') - 0.5 && t < en('k10') + 0.3) { const k = t - st('k10') + 0.5; phoneCloseup(ctx, t, k, (c, w, hh) => msgScreen(c, w, hh, range(k, 0.3, 1.2)), charIlyas(), '#c9a273'); night(ctx, 0.25); return; }
  if (t < fz) { ilyasNight(ctx, t, lt); fadeIn(ctx, lt); return; }
  freezeFrame(ctx, 'n11_fr', fz, (x, tt) => { x.fillStyle = '#000'; x.fillRect(0, 0, W, H); ilyasNight(x, tt, fz - (t - lt)); }, t - fz, 540, H * 0.36, 1.25);
  toBeContinued(ctx, t - fz - 0.1);
}
const S = [[0.0, sRecap], [6.0, sTok], [en('k03') + 2.0, sTalk], [en('k09') + 2.2, sNight], [STUDIO, sStudio]];
const renderFrame = makeRender(S, { END, TITLE_AT: 6.1, cool: (t) => t < 6.0 || (t > en('k09') + 2.2 && t < STUDIO), subsY: (t) => (t > st('k10') - 0.5 && t < en('k10') + 0.3) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
