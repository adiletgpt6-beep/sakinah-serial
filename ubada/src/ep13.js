// ===== «УБАДА» — 13-бөлүм: «Далил» =====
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
function money(c, x, y, n = 4, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? '#6aa86a' : '#5a9a5a'; c.fillRect(-90 + (i % 2) * 14, -i * 26, 180, 24); c.strokeStyle = '#2a5a2a'; c.lineWidth = 3; c.strokeRect(-90 + (i % 2) * 14, -i * 26, 180, 24); c.fillStyle = '#f2f0d8'; c.fillRect(-20 + (i % 2) * 14, -i * 26, 40, 24); } c.restore(); }
// ---------- бөлмө: Ильяс, Дос, Эрлан ----------
function roomShot(x, t, z = 1.2) {
  const fx = focusX(t, { dos: 200, ilyas: 540, erlan: 880 }, 540);
  x.save(); cam(x, lerp(560, fx, 0.4), 1100, z);
  bgL(x, 'rm_bg', 6, dayRoom, t);
  person(x, 'dos', 190, 1290, 0.95, t, { worry: t < st('m02') ? 0.7 : 0, smile: t > st('m02') ? 0.6 : 0, wide: t > st('m02') && t < st('m02') + 1 ? 0.6 : 0, browRaise: 0.8, look: [0.8, 0] }, {
    arms: (c, P, who) => { relaxL(c, P, who); const up = t > st('m02') + 0.4; if (up) phoneInHand(c, P, who, '#f6efe8', [120, 120], 1.4); else arm(c, P, who, 1, [182, 455], { pose: 'open' }); } });
  person(x, 'ilyas', 540, 1320, 1.0, t, { worry: t < st('m02') + 1 ? 0.9 : 0.2, smile: t > st('m03') ? 0.3 : 0, browRaise: 0.7, look: t > st('m03') - 0.3 ? [0.8, 0] : t > st('m02') ? [-0.8, 0] : [0.1, 0.7] }, {});
  bag(x, 560, 1580, 0.85, 1);
  person(x, 'erlan', 880, 1300, 0.95, t, { worry: 0.6, browRaise: 0.6, anger: t > st('m03') && t < en('m03') ? 0.2 : 0, look: [-0.8, 0] }, {});
  x.restore();
}
function sRecap(ctx, t, lt) { roomShot(ctx, t); recapChrome(ctx, lt, 4.6); }
function recClip(c, w, hh, t) {
  c.save(); c.scale(w / W, hh / H); grandmaRoom(c, t); person(c, 'bakyt', 470, 1290, 0.95, t, { wide: 0.9, browRaise: 0.9, look: [0.6, 0.1] }, {}); chest(c, 600, 1500, 0.8, 1);
  c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(40,50,110,0.45)'; c.fillRect(0, 0, W, H); c.restore();
  ellipse(c, 50, 60, 14, 14, Math.floor(t * 2) % 2 ? '#e8323c' : 'rgba(232,50,60,0.3)'); c.fillStyle = '#fff'; c.font = '900 34px Montserrat'; c.textAlign = 'left'; c.fillText('REC', 76, 72);
  c.fillStyle = 'rgba(0,0,0,0.5)'; c.fillRect(0, hh - 70, w, 70); c.fillStyle = '#fff'; c.font = '700 28px Montserrat'; c.fillText('▶  02:14 / 06:32', 30, hh - 25);
  return null;
}
function sRoom(ctx, t, lt) {
  if (t > st('m02') + 1.6 && t < en('m02') + 0.3) { const k = t - st('m02') - 1.6; phoneCloseup(ctx, t, k, (c, w, hh) => recClip(c, w, hh, t), charDos(), SHIRTC); return; }
  roomShot(ctx, t, t > st('m01') && t < en('m01') ? 1.35 : 1.2);
}
// ---------- чоң апанын сыры ----------
function grandShot(x, t, lt) {
  const fx = focusX(t, { grandma: 420, ilyas: 800 }, 560);
  x.save(); cam(x, lerp(560, fx, 0.4), 1060, 1.3 + lt * 0.005);
  bgL(x, 'gr_bg', 6, grandmaRoom, t);
  grandmaInBed(x, t, 420, 1400, 0.88, { worry: 0.7, tears: t > st('m07') ? 0.7 : 0, browRaise: 0.7, eyeOpen: t > st('m07') ? 0.55 : 0.75, look: [0.8, 0.05] });
  person(x, 'ilyas', 850, 1330, 0.98, t, { worry: 0.7, wide: t > st('m05') + 1 && t < en('m05') ? 0.5 : 0, browRaise: 0.8, tears: t > st('m07') + 2 ? 0.3 : 0, look: [-0.8, 0.1] }, {});
  x.restore();
}
function flash1999(x, t, lt) {
  x.save(); cam(x, 560, 1060, 1.12 + lt * 0.02);
  bgL(x, 'f9_bg', 5, roomBg, t);
  doorFrame(x, 70, 260, 900, 0.7, '#5a3a22');
  x.save(); x.globalAlpha = range(lt, 1.2, 2.0); person(x, 'grandma', 200, 1300, 0.8, t, { wide: 0.8, browRaise: 1, worry: 0.6, look: [0.9, 0] }, {}); x.restore();
  person(x, 'bakyt', 680, 1290, 0.95, t, { worry: 0.4, eyeOpen: 0.7, look: lt > 2.4 ? [-0.9, 0] : [0.2, 0.7], wide: lt > 2.4 ? 0.7 : 0 }, {
    arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, [80, 380], { pose: 'hold', inward: true }); } });
  bag(x, 700, 1560, 0.85, 1); money(x, 700, 1450 - Math.min(1, lt / 2) * 30, 5, 0.9);
  x.restore(); sepia(x, 0.7);
  captionCard(x, '1999-жыл', lt, 3.0, 420);
}
function sGrand(ctx, t, lt) {
  if (t > st('m05') + 0.6 && t < en('m05') + 0.4) { flash1999(ctx, t, t - st('m05') - 0.6); return; }
  grandShot(ctx, t, lt); fadeIn(ctx, lt);
}
// ---------- эки дос: «эртең бетме-бет» ----------
function fathers(x, t, lt) {
  const fx = focusX(t, { kadyr: 360, toktosun: 720 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.45), 1080, 1.28);
  bgL(x, 'ft_bg', 6, dayStreet, t);
  person(x, 'kadyr', 360, 1300, 1.0, t, { anger: 0.25, browRaise: 0.2, look: [0.8, 0] }, { arms: (c, P, who) => { relaxL(c, P, who); const f = t > st('m08') && t < st('m08') + 1.2; arm(c, P, who, 1, f ? [150, 250] : [182, 455], { pose: f ? 'fist' : 'open' }); } });
  person(x, 'toktosun', 730, 1300, 1.0, t, { browRaise: 0.3, smile: t > st('m09') + 1.5 ? 0.2 : 0, look: [-0.8, 0] }, {});
  x.restore(); x.save(); x.globalCompositeOperation = 'multiply'; x.fillStyle = 'rgba(255,170,110,0.35)'; x.fillRect(0, 0, W, H); x.restore();
}
function sFathers(ctx, t, lt) { fathers(ctx, t, lt); fadeIn(ctx, lt); }
// ---------- түн: Бакыт Досту тосуп алды ----------
function threat(x, t, lt) {
  const bk = easeOut(range(t, st('m10') - 1.6, st('m10') - 0.2));
  x.save(); cam(x, lerp(420, 600, bk), 1060, 1.3 + bk * 0.1);
  bgL(x, 'th_bg', 6, nightStreet, t);
  person(x, 'dos', lerp(300, 380, range(lt, 0, 1.6)), 1300, 1.0, t, { worry: bk * 0.9, wide: bk > 0.5 && t < st('m10') + 1.5 ? 0.7 : 0, browRaise: 0.4 + bk * 0.5, look: bk > 0.3 ? [0.9, 0] : [0.1, 0.6] }, {
    arms: (c, P, who) => { relaxL(c, P, who); phoneInHand(c, P, who, '#f6efe8', [110, 170], 1.4); } });
  if (bk > 0) { x.save(); x.globalAlpha = bk; person(x, 'bakyt', lerp(1200, 800, bk), 1290, 1.02, t, { smile: 0.4, eyeOpen: 0.55, anger: 0.3, look: [-0.9, 0.05] }, {
    arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, t > st('m10') + 2.4 ? [-160, 220] : [182, 455], { pose: 'open', inward: t > st('m10') + 2.4 }); } }); x.restore(); }
  x.restore(); night(x, 0.3);
}
function sThreat(ctx, t, lt) {
  const fz = en('m10') + 0.15;
  if (t < fz) { threat(ctx, t, lt); fadeIn(ctx, lt); return; }
  freezeFrame(ctx, 't13_fr', fz, (x, tt) => { x.fillStyle = '#000'; x.fillRect(0, 0, W, H); threat(x, tt, fz - (t - lt)); }, t - fz, 700, H * 0.36, 1.2);
  toBeContinued(ctx, t - fz - 0.1);
}
const S = [[0.0, sRecap], [4.6, sRoom], [en('m03') + 2.2, sGrand], [en('m07') + 2.2, sFathers], [en('m09') + 2.2, sThreat], [STUDIO, sStudio]];
const renderFrame = makeRender(S, { END, TITLE_AT: 4.7, cool: (t) => t < 4.6 || (t > en('m09') + 2.2 && t < STUDIO), subsY: (t) => (t > st('m02') + 1.6 && t < en('m02') + 0.3) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
