// ===== «УБАДА» — 7-бөлүм: «Бет ачар» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const L = (id) => (window.LINES || []).find((l) => l.id === id) || { start: 0, dur: 3 };
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
const st = (id) => L(id).start, en = (id) => L(id).start + (L(id).dur || 3);

function relaxL(c, P, who) { arm(c, P, who, -1, [-182, 455], { pose: 'open', hs: 0.95 }); }
function bgL(x, name, blur, draw, t) { const [c, y] = layer(name); draw(y, t); drawBlurred(x, c, blur); }

// ---------- recap: эшик ачылат — Бакыт ----------
function doorShot(x, t, k) {
  x.save(); cam(x, 540, 1000, 1.12 + k * 0.015);
  bgL(x, 'dr_bg', 4, roomBg, t);
  const op = easeInOut(range(k, 0.6, 1.8));
  doorFrame(x, 300, 480, 1000, op);
  if (op > 0) { x.save(); x.globalAlpha = op; x.fillStyle = lg(x, 0, 420, 0, 1420, [[0, '#f6d8a0'], [1, '#c89060']]); x.fillRect(318, 438, 444, 964); x.restore(); }
  const sil = range(k, 1.4, 2.6);
  if (sil > 0) { x.save(); x.globalAlpha = sil; person(x, 'bakyt', 540, 1330, 0.95, t, { smile: 0.7, eyeOpen: 0.7, look: [0, 0.1] }, {}); x.restore(); }
  x.restore();
}
function sRecap(ctx, t, lt) {
  doorShot(ctx, t, lt);
  recapChrome(ctx, lt, 5.2);
}
// ---------- дасторкон: Бакыт келди ----------
const XS = { kadyr: 170, ilyas: 420, toktosun: 935, bakyt: 690 };
function tableShot(x, t, z = 1.12, fx = null) {
  const f = fx ?? focusX(t, XS, 540);
  x.save(); cam(x, lerp(540, f, 0.35), 1110, z);
  bgL(x, 'tb_bg', 6, roomBg, t);
  const walk = easeOut(range(t, 5.4, 8.6)), leave = easeInOut(range(t, st('g10') + L('g10').dur + 0.2, st('g10') + L('g10').dur + 2.2));
  const bx = lerp(1300, 690, walk) + leave * 700;
  const bAng = t > st('g04') && t < st('g04') + 3 ? 0.8 : 0, bMean = t > st('g08') - 0.3;
  person(x, 'kadyr', 170, 1290, 0.84, t, { anger: t > st('g02') - 0.3 ? 0.7 : 0.2, browRaise: t < st('g02') ? 0.6 : 0, worry: t > st('g09') ? 0.5 : 0, look: [0.9, -0.1] }, {
    arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, [182, 455], { pose: 'fist' }); } });
  person(x, 'toktosun', 935, 1300, 0.84, t, { anger: t > st('g05') - 0.3 && t < st('g08') ? 0.5 : 0, worry: t > st('g08') ? 0.9 : 0.2, browRaise: 0.4, look: [-0.9, 0], eyeOpen: t > st('g10') ? 0.6 : undefined }, {
    arms: (c, P, who) => { relaxL(c, P, who); const pt = t > st('g05') && t < en('g05'); arm(c, P, who, 1, pt ? [-120, 180] : [182, 455], { pose: pt ? 'point' : 'open', inward: pt }); } });
  if (bx < 1350) person(x, 'bakyt', bx, 1215, 0.84, t, { smile: bMean ? 0.5 : bAng ? 0.9 : 0.7, anger: t > st('g06') && t < en('g06') ? 0.7 : 0, eyeOpen: bMean ? 0.6 : undefined, look: [t > st('g08') ? 0.8 : -0.5, 0] }, {
    arms: (c, P, who) => { relaxL(c, P, who); const pt = t > st('g08') && t < en('g10'); arm(c, P, who, 1, pt ? [260, 190] : [182, 455], { pose: pt ? 'point' : 'open' }); } });
  person(x, 'ilyas', 420, 1330, 0.86, t, { worry: 0.4, anger: t > st('g03') && t < en('g07') ? 0.3 : 0, browRaise: 0.3, look: [0.6, 0] }, {
    arms: (c, P, who) => { relaxL(c, P, who); const sh = t > st('g03') - 0.2 && t < en('g03') + 0.5; arm(c, P, who, 1, sh ? [230, 200] : [182, 455], { pose: sh ? 'hold' : 'open' }); if (sh) oldPaper(c, 270, 150, 150, 110, -0.12, [['Б.', 20, 40]]); } });
  dastorkon(x, 1490, t);
  x.restore();
}
function noteCloseup(ctx, t, lt) {
  ctx.save(); cam(ctx, 540, 960, 1.0 + lt * 0.02); bgLayer('nc_bg', 22, roomBg, t); ctx.fillStyle = 'rgba(20,12,6,0.45)'; ctx.fillRect(0, 0, W, H);
  oldPaper(ctx, 540, 900, 760, 520, -0.04, [['Акча менде.', -90, 74], ['Кайтарам.', 10, 74], ['Б.', 150, 96, 'italic 700 96px Georgia, serif']], { ink: '#2a2a5a' });
  const k = range(lt, 1.8, 2.4); if (k > 0) { ctx.save(); ctx.strokeStyle = `rgba(232,50,60,${k})`; ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(540, 1050, 110 * easeOut(k), 90 * easeOut(k), 0, 0, 7); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function bakytClose(ctx, t, lt, mean = 0) {
  ctx.save(); cam(ctx, 560, 1060, 1.6 + lt * 0.02);
  bgLayer('bc_bg', 10, roomBg, t);
  person(ctx, 'bakyt', 560, 1250, 0.95, t, { smile: mean ? 0.45 : 0.6, eyeOpen: mean ? 0.55 : 0.8, anger: mean ? 0.3 : 0, look: [0.4, 0.05], browRaise: mean ? 0 : 0.2 }, {
    arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, [240, 150], { pose: 'point' }); } });
  ctx.restore();
  ctx.save(); ctx.fillStyle = `rgba(80,0,0,${0.18 * mean})`; ctx.fillRect(0, 0, W, H); ctx.restore();
}
function grandmaFlash(ctx, t, lt) {
  ctx.save(); cam(ctx, 540, 1000, 1.15); bgLayer('gf_bg', 6, grandmaRoom, t);
  grandmaInBed(ctx, t, 540, 1350, 0.9, { worry: 0.6, eyeOpen: 0.75, look: [0.4, -0.1] });
  ctx.restore(); sepia(ctx, 0.6);
  ctx.save(); ctx.globalAlpha = 0.5 * Math.sin(Math.min(1, lt / 3.4) * Math.PI); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H * 0.06); ctx.fillRect(0, H * 0.94, W, H * 0.06); ctx.restore();
}
function sTable(ctx, t, lt) {
  // g01 .. g10, Бакыт кетет
  if (t > st('g03') + 1.6 && t < en('g03') + 0.2) { noteCloseup(ctx, t, t - st('g03') - 1.6); return; }
  if (t > st('g07') + 1.4 && t < en('g07') + 0.4) { grandmaFlash(ctx, t, t - st('g07') - 1.4); return; }
  if (t > st('g10') - 0.2 && t < en('g10')) { bakytClose(ctx, t, t - st('g10'), 1); if (t > st('g10') + 3.2 && t < st('g10') + 3.45) { ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(0, 0, W, H); } return; }
  const z = t > st('g09') - 0.2 && t < st('g10') ? 1.22 : 1.04;
  tableShot(ctx, t, z);
  if (t > en('g10') + 1.6 && t < en('g10') + 2.0) { ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(0, 0, W, H); }
}
// ---------- Аминанын үйү: «үй күрөөдө» ----------
function homeShot(x, t, z = 1.3) {
  const fx = focusX(t, { gulnara: 290, amina: 560, toktosun: 820 }, 700);
  x.save(); cam(x, lerp(540, fx, 0.6), 1130, z);
  bgL(x, 'hm_bg', 6, aminaHome, t);
  const dec = t > st('g14') - 0.3;
  person(x, 'gulnara', 290, 1260, 0.95, t, { worry: 0.8, wide: t > st('g13') && t < st('g13') + 1 ? 0.7 : 0, anger: t > st('g13') && t < en('g13') ? 0.4 : 0, browRaise: 0.7, look: [0.8, 0] }, {});
  person(x, 'amina', 560, 1250, 0.92, t, { worry: dec ? 0.9 : 0.7, browRaise: dec ? 0.2 : 0.6, look: dec ? [0.1, 0.9] : [0.6, 0.1], eyeOpen: dec ? 0.5 : undefined, tears: dec ? 0.6 : 0 }, {});
  person(x, 'toktosun', 820, 1270, 1.0, t, { worry: 1, browRaise: 0.8, look: t > st('g12') + 2 ? [-0.5, 0.8] : [-0.7, 0], eyeOpen: t > st('g12') ? 0.6 : undefined }, {});
  dastorkon(x, 1480, t);
  x.restore();
}
function sHome(ctx, t, lt) {
  const z = t > st('g14') ? lerp(1.3, 1.9, easeInOut(range(t, st('g14'), st('g14') + 2.5))) : 1.3;
  if (t > st('g14')) { ctx.save(); const fx = 560; ctx.save(); cam(ctx, fx, lerp(1130, 900, easeInOut(range(t, st('g14'), st('g14') + 2.5))), z / 1.3); homeShot(ctx, t, 1.3); ctx.restore(); ctx.restore(); }
  else homeShot(ctx, t, 1.3);
  if (lt < 0.4) { ctx.fillStyle = `rgba(0,0,0,${1 - lt / 0.4})`; ctx.fillRect(0, 0, W, H); }
}
function sEnd(ctx, t, lt) {
  const t0 = STUDIO - 2.0 - lt;
  freezeFrame(ctx, 'e7_fr', en('g14'), (x, tt) => { x.fillStyle = '#000'; x.fillRect(0, 0, W, H); x.save(); cam(x, 560, 900, 1.9 / 1.3); homeShot(x, tt, 1.3); x.restore(); }, lt, 540, H * 0.38, 1.2);
  toBeContinued(ctx, lt - 0.1);
}

const S = [
  [0.0, sRecap], [5.2, sTable], [st('g10') + L('g10').dur + 2.4, sHome], [en('g14') + 0.15, sEnd], [STUDIO, sStudio],
];
const renderFrame = makeRender(S, { END, TITLE_AT: 5.3, cool: (t) => t < 5.2 || (t > en('g14') && t < STUDIO), subsY: () => 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
