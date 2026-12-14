// ===== «УБАДА» — 9-бөлүм: «Эки дос» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const L = (id) => (window.LINES || []).find((l) => l.id === id) || { start: 0, dur: 3 };
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
const st = (id) => L(id).start, en = (id) => L(id).start + (L(id).dur || 3);

function relaxL(c, P, who) { arm(c, P, who, -1, [-182, 455], { pose: 'open', hs: 0.95 }); }
function bgL(x, name, blur, draw, t) { const [c, y] = layer(name); draw(y, t); drawBlurred(x, c, blur); }
function envelope(c, x, y, r = -0.1) { c.save(); c.translate(x, y); c.rotate(r); c.fillStyle = '#e8dcc0'; c.fillRect(-70, -45, 140, 90); c.strokeStyle = '#b8a070'; c.lineWidth = 4; c.strokeRect(-70, -45, 140, 90); c.beginPath(); c.moveTo(-70, -45); c.lineTo(0, 5); c.lineTo(70, -45); c.stroke(); c.restore(); }

// ---------- эшиктин алды (түн) ----------
// фазалар: эшик жабык -> ачылат (i01) -> эки дос -> Бакыт менен Эрлан келишет (i05) -> Амина эшикте (i09) -> Бакыт кетет (i10)
function doorScene(x, t, o = {}) {
  const arrive = easeOut(range(t, st('i05') - 2.2, st('i05') - 0.2)), leave = easeInOut(range(t, en('i10') + 0.1, en('i10') + 1.6));
  const wide = o.wide ?? 0;
  x.save(); cam(x, lerp(700, 545, wide), lerp(1090, 1040, wide), lerp(1.25, 1.0, wide));
  bgL(x, 'ds_bg', 4, nightStreet, t);
  const op = easeInOut(range(t, st('i01') - 1.6, st('i01') - 0.4));
  doorFrame(x, 640, 380, 900, op, '#5a3a22');
  if (op > 0) { x.save(); x.globalAlpha = op; x.fillStyle = lg(x, 0, 420, 0, 1340, [[0, '#f6d8a0'], [1, '#c89060']]); x.fillRect(658, 458, 344, 882); glow(x, 830, 800, 380, 'rgba(255,220,150,0.45)'); x.restore(); }
  // Амина эшикте (көзүн төмөн салып)
  const am = range(t, st('i09') - 1.2, st('i09') - 0.2);
  if (am > 0) { x.save(); x.globalAlpha = am; person(x, 'amina', 965, 1265, 0.74, t, { worry: 0.4, smile: t > st('i09') ? 0.25 : 0, look: [-0.3, 0.8], eyeOpen: 0.5, browRaise: 0.3 }, {}); x.restore(); }
  const hug = t > st('i04') - 0.4 && t < st('i05') - 1.5;
  const kx = hug ? 640 : 560, sc = lerp(0.98, 0.8, arrive), tx = lerp(860, 790, arrive);
  person(x, 'toktosun', tx, 1330, sc, t, { wide: t > st('i01') - 0.4 && t < en('i01') ? 0.7 : 0, browRaise: t < st('i03') ? 0.9 : 0.4, worry: t > st('i03') - 0.3 && t < en('i04') ? 0.9 : 0.3, tears: t > st('i03') - 0.3 && t < st('i05') ? 0.6 : 0, smile: t > st('i04') && t < st('i05') ? 0.35 : 0, anger: t > st('i05') && t < en('i10') ? 0.4 : 0, look: t > st('i05') - 0.4 ? [-0.9, 0] : [-0.8, 0] }, {
    arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, hug ? [-200, 260] : [182, 455], { pose: 'open', inward: hug }); } });
  person(x, 'kadyr', kx, 1320, sc, t, { smile: t > st('i02') + 3 && t < st('i05') ? 0.4 : 0.1, worry: 0.2, browRaise: 0.3, anger: t > st('i05') && t < en('i10') ? 0.4 : 0, look: t > st('i05') - 0.4 ? [-0.9, 0] : [0.85, -0.05], tears: t > st('i03') && t < st('i05') ? 0.3 : 0 }, {
    arms: (c, P, who) => { relaxL(c, P, who); const give = t > st('i02') + 2 && t < st('i04'); arm(c, P, who, 1, hug ? [220, 260] : give ? [260, 260] : [200, 330], { pose: 'hold' }); if (!hug && t < st('i04')) envelope(c, give ? 300 : 230, give ? 260 : 330); } });
  if (arrive > 0 && leave < 1) {
    const ox = -leave * 700;
    person(x, 'erlan', lerp(-200, 345, arrive) + ox * 0.2, 1320, 0.8, t, { worry: t < st('i06') ? 0.6 : 0.3, anger: t > st('i06') && t < en('i06') ? 0.3 : 0, browRaise: 0.5, look: t > st('i09') - 0.2 && t < en('i09') + 0.5 ? [0.6, 0.6] : t > st('i06') - 0.3 ? [-0.8, 0] : [0.8, 0], eyeOpen: t > st('i09') ? 0.6 : undefined }, {});
    person(x, 'bakyt', lerp(-400, 125, arrive) + ox, 1310, 0.84, t, { smile: t < st('i06') ? 0.7 : 0, anger: t > st('i06') + 0.4 ? 0.9 : 0, wide: t > st('i07') - 0.3 && t < st('i07') + 1 ? 0.8 : 0, eyeOpen: t < st('i06') ? 0.65 : undefined, look: t > st('i06') ? [0.9, 0] : [0.9, 0] }, {
      arms: (c, P, who) => { relaxL(c, P, who); const pt = (t > st('i05') && t < en('i05')) || (t > st('i10') - 0.2 && t < en('i10')); arm(c, P, who, 1, pt ? [300, 160] : [182, 455], { pose: pt ? 'point' : 'fist' }); } });
  }
  x.restore();
}
function sRecap(ctx, t, lt) {
  doorScene(ctx, t);
  if (t > st('i00') + 2.4 && t < st('i00') + 3.4) knockText(ctx, 830, 520, range(t, st('i00') + 2.4, st('i00') + 3.4));
  recapChrome(ctx, lt, 5.9);
}
function sDoor(ctx, t, lt) {
  const w = easeInOut(range(t, st('i05') - 2.4, st('i05') - 0.8));
  doorScene(ctx, t, { wide: t > en('i10') + 0.2 ? 1 - range(t, en('i10') + 0.2, en('i10') + 1.6) * 0.4 : w });
  if (t > st('i07') - 0.05 && t < st('i07') + 0.2) { ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(0, 0, W, H); }
}
// ---------- Бакыт машинада: «баарын өрттөйбүз» ----------
function carCall(x, t, lt) {
  x.save(); cam(x, 600, 1080, 1.4 + lt * 0.03);
  bgL(x, 'cc_bg', 8, nightStreet, t);
  person(x, 'bakyt', 600, 1300, 1.0, t, { anger: 0.6, eyeOpen: 0.5, smile: 0.2, look: [-0.4, 0.1] }, {
    arms: (c, P, who) => { relaxL(c, P, who); phoneInHand(c, P, who, '#1a1a22', [120, 60], 1.4); } });
  x.fillStyle = 'rgba(10,14,30,0.55)'; x.fillRect(-200, 0, W + 400, 520); x.fillStyle = 'rgba(10,14,30,0.85)'; x.beginPath(); x.roundRect(-200, 1500, W + 400, 700, 40); x.fill();
  x.restore();
  x.save(); x.globalCompositeOperation = 'multiply'; x.fillStyle = 'rgba(80,90,160,0.35)'; x.fillRect(0, 0, W, H); x.restore();
}
function sCar(ctx, t, lt) {
  const fz = en('i11') + 0.15;
  if (t < fz) { carCall(ctx, t, lt); if (lt < 0.4) { ctx.fillStyle = `rgba(0,0,0,${1 - lt / 0.4})`; ctx.fillRect(0, 0, W, H); } return; }
  freezeFrame(ctx, 'c9_fr', fz, (x, tt) => { x.fillStyle = '#000'; x.fillRect(0, 0, W, H); carCall(x, tt, fz - (t - lt)); }, t - fz, 540, H * 0.36, 1.2);
  toBeContinued(ctx, t - fz - 0.1);
}

const S = [
  [0.0, sRecap], [5.9, sDoor], [en('i10') + 2.2, sCar], [STUDIO, sStudio],
];
const renderFrame = makeRender(S, { END, TITLE_AT: 6.0, cool: (t) => t < STUDIO, subsY: () => 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
