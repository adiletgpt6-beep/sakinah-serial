// ===== «УБАДА» — 6-бөлүм: «Үч чакыруу» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const END = 94.72, STUDIO = 84.32;

function relaxL(c, P, who) { arm(c, P, who, -1, [-182, 455], { pose: 'open', hs: 0.95 }); }
function bgL(x, name, blur, draw, t) { const [c, y] = layer(name); draw(y, t); drawBlurred(x, c, blur); }

// ---------- recap: Эрлан сүрөткө тартат ----------
function sRecap(ctx, t, lt) {
  ctx.save(); cam(ctx, 380, 1050, 1.2 + lt * 0.01);
  bgLayer('sn_bg', 10, dayStreet, t);
  ctx.save(); ctx.translate(700, 0); ctx.scale(0.55, 0.55);
  person(ctx, 'ilyas', 300, 2100, 1.0, t, { worry: 0.7, look: [0.7, 0.2] }, {});
  person(ctx, 'aminaCoat', 760, 2090, 0.95, t, { wide: 0.6, browRaise: 0.9, worry: 0.8, look: [-0.6, 0.1] }, {});
  ctx.restore();
  ctx.fillStyle = '#5a3a22'; ctx.fillRect(60, 300, 90, 1400); ellipse(ctx, 100, 380, 260, 240, '#3f7a4c'); ellipse(ctx, 30, 520, 200, 180, '#4f8a5c');
  person(ctx, 'erlan', 260, 1380, 1.05, t, { smile: 0.6, look: [0.9, 0], eyeOpen: 0.7 }, { arms: (c, P, who) => { relaxL(c, P, who); phoneInHand(c, P, who, '#1a2a3a', [150, 120], 1.4); } });
  ctx.restore();
  recapChrome(ctx, lt, 5.9);
}
// ---------- Токтосундун үйү ----------
function photoOnPhone(c, w, hh, t) {
  c.save(); c.beginPath(); c.roundRect(0, 0, w, hh, 40); c.clip();
  c.translate(0, 160); c.scale(w / W, w / W); dayStreet(c, t);
  c.save(); c.translate(-120, 0); person(c, 'ilyas', 300, 1330, 1.0, 96.6, { worry: 0.7, look: [0.7, 0.2] }, {}); person(c, 'aminaCoat', 760, 1320, 0.95, 96.6, { wide: 0.6, browRaise: 0.9, worry: 0.8, look: [-0.6, 0.1] }, {}); c.restore();
  c.restore();
}
function sHome(ctx, t, lt) {
  // 5.9 .. 29.0 ; f01 6.5 Токтосун, f02 11.4 Амина, f03 17.3 Токтосун, f04 22.9 Гүлнара
  const fx = focusX(t, { gulnara: 290, amina: 560, toktosun: 820 }, 700);
  ctx.save(); cam(ctx, lerp(540, fx, 0.7), 1130, 1.3);
  bgLayer('h_bg', 6, aminaHome, t);
  person(ctx, 'gulnara', 290, 1260, 0.95, t, { worry: t > 22.8 ? 0.3 : 0.7, smile: t > 22.8 ? 0.2 : 0, look: t > 22.8 ? [0.9, 0] : [0.7, 0], browRaise: 0.4 }, {});
  person(ctx, 'amina', 560, 1250, 0.92, t, { worry: 0.7, look: t > 11.3 && t < 17 ? [0.6, 0.3] : [0.1, 0.9], eyeOpen: t > 11.3 && t < 17 ? undefined : 0.55, browRaise: 0.5 }, {});
  const showPh = t < 11.2;
  person(ctx, 'toktosun', 820, 1270, 1.0, t, { anger: t < 17 ? 0.8 : t < 22.8 ? 0.4 : 0.1, worry: t > 17.2 ? 0.6 : 0, browRaise: t > 17.2 && t < 22.8 ? 0.6 : 0, look: t > 22.8 ? [-1, 0] : [-0.7, 0], eyeOpen: t > 25 ? 0.75 : undefined }, {
    arms: (c, P, who) => { relaxL(c, P, who); if (showPh) { arm(c, P, who, 1, [-40, 200], { pose: 'none', inward: true }); phone(c, -60, 40, 0.3, t, -0.2, (q, w, hh) => photoOnPhone(q, w, hh, t)); handF(c, -40, 200, 1.0, P, -0.1, 'phone', -1); } else arm(c, P, who, 1, [182, 455], { pose: 'fist' }); } });
  dastorkon(ctx, 1480, t);
  ctx.restore();
  if (lt < 0.4) { ctx.fillStyle = `rgba(0,0,0,${1 - lt / 0.4})`; ctx.fillRect(0, 0, W, H); }
}
// ---------- Дос: үч жеке чакыруу + карта + таймер + админка ----------
function friendsShot(ctx, t, lt, o = {}) {
  const fx = focusX(t, { ilyas: 360, dos: 740 }, 540);
  ctx.save(); cam(ctx, lerp(540, fx, 0.6), 1100, 1.22);
  bgLayer('fr_bg', 6, dayRoom, t);
  person(ctx, 'ilyas', 340, 1300, 1.05, t, Object.assign({ worry: 0.3, look: [0.7, 0.1], browRaise: 0.2 }, o.il || {}), {});
  person(ctx, 'dos', 760, 1270, 1.05, t, Object.assign({ smile: 0.6, look: [-0.7, 0], browRaise: 0.4 }, o.dos || {}), {
    arms: (c, P, who) => { relaxL(c, P, who); phoneInHand(c, P, who, '#f6efe8', [90, 160], 1.4); } });
  ctx.restore();
}
function venueScreen(c, w, hh, k) {
  const m = shotAt(c, w, hh, 'tpl_venue', 400, 330, 1.25); if (!m) return null;
  const [bx, by] = m.p(400, 440); tapFx(c, bx, by, range(k, 0.6, 1.0));
  const mk = easeOut(range(k, 1.0, 1.5)); if (mk <= 0) return m;
  // картанын терезеси (баскычты басканда ачылат)
  c.save(); c.globalAlpha = mk; const y0 = hh * 0.42 + (1 - mk) * 80;
  c.fillStyle = '#e8ecdf'; c.beginPath(); c.roundRect(30, y0, w - 60, hh * 0.5, 30); c.fill(); c.save(); c.clip();
  c.strokeStyle = '#ffffff'; c.lineWidth = 26; [[0, y0 + 120, w, y0 + 200], [120, y0, 260, y0 + 600], [w, y0 + 60, 200, y0 + 520]].forEach(([a, b, d, e]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); });
  c.fillStyle = '#bfe0b0'; c.fillRect(w - 200, y0 + 260, 150, 120); c.fillStyle = '#a8cce8'; c.fillRect(40, y0 + 330, 140, 90);
  const px = w * 0.55, py = y0 + 230 - Math.abs(Math.sin(k * 6)) * 14;
  c.fillStyle = '#e8323c'; c.beginPath(); c.arc(px, py, 34, Math.PI, 0); c.lineTo(px, py + 70); c.closePath(); c.fill(); ellipse(c, px, py, 13, 13, '#fff');
  c.fillStyle = '#2a1a24'; c.font = '800 30px Montserrat'; c.textAlign = 'center'; c.fillText('«Ак Сарай»', px, py + 112);
  c.restore(); c.restore();
  return m;
}
function sDos(ctx, t, lt) {
  // 29.0 .. 49.6 ; f05 29.8 (үч чакыруу 30.6..36.6), f06 36.8 (карта 36.8..39.3, таймер 39.3..41.6, админка 41.6..44.0), f07 44.0 Ильяс
  if (t < 30.6) { friendsShot(ctx, t, lt, { dos: { smile: 0.9, browRaise: 0.6, look: [-0.7, 0] } }); return; }
  if (t < 36.7) { const k = t - 30.6; threeInvites(ctx, t, k, ['Кадыр агай', 'Токтосун агай', 'Бакыт агай'], { bg: dayRoom }); tagAt(ctx, k, 2.2, 6.1, 'Үч жеке шилтеме', 300, '#7a5ae8'); return; }
  if (t < 39.3) { const k = t - 36.7; phoneCloseup(ctx, t, k, (c, w, hh) => venueScreen(c, w, hh, k), charDos(), SHIRTC); tagAt(ctx, k, 0.2, 2.6, 'Дарек — картада', 200, '#2a9a6a'); return; }
  if (t < 41.6) { const k = t - 39.3; phoneCloseup(ctx, t, k, (c, w, hh) => countdownScreen(c, w, hh, k, 1.55, [12, 5, 40]), charDos(), SHIRTC); tagAt(ctx, k, 0.2, 2.3, 'Тойго чейин — таймер', 200, '#f28a3a'); return; }
  if (t < 44.0) { const k = t - 41.6; phoneCloseup(ctx, t, k, (c, w, hh) => rsvpScreen(c, w, hh, [['Кадыр агай', 'yes'], ['Токтосун агай', 'no'], ['Бакыт агай', 'no']], range(k, 0.1, 1.2)), charDos(), SHIRTC); tagAt(ctx, k, 0.2, 2.4, 'Ким келет — админкада', 200, '#ff7aa8'); return; }
  friendsShot(ctx, t, lt, { il: { worry: 0.2, smile: 0.1, browRaise: 0.1, anger: 0.1, look: [0.7, 0.1] }, dos: { smile: 0.4, look: [-0.7, 0] } });
}
// ---------- Кадыр жана Токтосун чакырууну окушат ----------
function readShot(ctx, t, lt, key, bg, ex) {
  ctx.save(); cam(ctx, 540, 1080, 1.25 + lt * 0.01);
  bgLayer('rd_' + key, 8, bg, t);
  person(ctx, key, 520, 1320, 1.08, t, ex, { arms: (c, P, who) => { relaxL(c, P, who); phoneInHand(c, P, who, '#f6efe8', [70, 150], 1.4); } });
  ctx.restore();
  // кичинекей экран — жеке аты
  const k = easeOut(range(lt, 0.3, 0.8)); if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = k; phone(ctx, 840, 560, 0.46, t, 0.05, (c, w, hh) => envNameScreen(c, w, hh, key === 'kadyr' ? 'Кадыр агай' : 'Токтосун агай', 1, 420, 1.15)); ctx.restore();
}
function sRead(ctx, t, lt) {
  // 49.6 .. 58.6 ; f08 50.0 Кадыр, f09 54.8 Токтосун
  if (t < 54.5) readShot(ctx, t, t - 49.6, 'kadyr', dayRoom, { worry: 0.3, browRaise: 0.6, look: [0.3, 0.6], smile: t > 52.5 ? 0.2 : 0 });
  else readShot(ctx, t, t - 54.5, 'toktosun', aminaHome, { browRaise: 0.7, worry: 0.2, look: [0.3, 0.6], smile: t > 56.5 ? 0.15 : 0 });
}
function sAdmin(ctx, t, lt) {
  // 58.6 .. 65.4 ; f10 59.0 Дос: админка
  phoneCloseup(ctx, t, lt, (c, w, hh) => rsvpScreen(c, w, hh, [['Кадыр агай', t > 59.6 ? 'yes' : 'no'], ['Токтосун агай', t > 61.2 ? 'yes' : 'no'], ['Бакыт агай', 'no']], range(lt, 0.1, 1.3)), charDos(), SHIRTC);
  tagAt(ctx, lt, 0.3, 6.8, 'Жооптор — админкада', 200, '#2a9a6a');
}
// ---------- дасторкон: бет маңдай ----------
function meetShot(x, t, lt) {
  const X = { kadyr: 200, ilyas: 540, toktosun: 880 }, fx = focusX(t, X, 540);
  x.save(); cam(x, lerp(540, fx, 0.25), 1130, 1.12);
  bgL(x, 'mt_bg', 6, roomBg, t);
  const kIn = easeOut(range(t, 65.4, 66.6)), tIn = easeOut(range(t, 65.8, 67.0));
  person(x, 'kadyr', lerp(-200, 235, kIn), 1270, 0.88, t, { anger: t > 66.9 ? 0.9 : 0, wide: t > 66.6 && t < 67.4 ? 1 : 0, browRaise: t < 67.4 ? 1 : 0.2, look: [0.9, 0] }, {
    arms: (c, P, who) => { relaxL(c, P, who); const pt = t > 67 && t < 70; arm(c, P, who, 1, pt ? [320, 160] : [182, 455], { pose: pt ? 'point' : 'fist' }); } });
  person(x, 'toktosun', lerp(1300, 845, tIn), 1280, 0.9, t, { anger: t > 66.9 ? 0.9 : 0, wide: t > 66.6 && t < 67.4 ? 1 : 0, browRaise: t < 67.4 ? 1 : 0.2, look: [-0.9, 0] }, {
    arms: (c, P, who) => { relaxL(c, P, who); const pt = t > 70.4 && t < 72.6; arm(c, P, who, 1, pt ? [-120, 160] : [182, 455], { pose: pt ? 'point' : 'fist', inward: pt }); } });
  person(x, 'ilyas', 540, 1330, 0.92, t, { worry: t < 73 ? 0.6 : 0.2, browRaise: 0.4, look: [Math.sin(t * 0.8) * 0.7, 0.1] }, {
    arms: (c, P, who) => { const g = t > 73 && t < 77.4; arm(c, P, who, -1, g ? [-280, 250] : [-182, 455], { pose: 'open', spread: 0.5 }); arm(c, P, who, 1, g ? [280, 250] : [182, 455], { pose: 'open', spread: 0.5 }); } });
  dastorkon(x, 1490, t);
  x.restore();
}
function sMeet(ctx, t, lt) {
  // 65.4 .. 77.9 ; f11 67.0 Кадыр «Сен?!», f12 70.4 Токтосун, f13 73.0 Ильяс
  meetShot(ctx, t, lt);
  if (t > 66.9 && t < 67.15) { ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.fillRect(0, 0, W, H); }
}
// ---------- Дос шыбырайт + эшиктин алдында Бакыт ----------
function doorShot(x, t, lt) {
  x.save(); cam(x, 540, 1000, 1.12 + lt * 0.015);
  bgL(x, 'dr_bg', 4, roomBg, t);
  doorFrame(x, 300, 480, 1000, easeInOut(range(t, 80.6, 81.8)));
  const op = easeInOut(range(t, 80.6, 81.8)); if (op > 0) { x.save(); x.globalAlpha = op; x.fillStyle = lg(x, 0, 420, 0, 1420, [[0, '#f6d8a0'], [1, '#c89060']]); x.fillRect(318, 438, 444, 964); glow(x, 540, 800, 400, 'rgba(255,220,150,0.5)'); x.restore(); }
  const sil = range(t, 81.0, 82.0);
  if (sil > 0) { x.save(); x.globalAlpha = sil; x.fillStyle = '#0a0806'; ellipse(x, 540, 640, 78, 94, '#0a0806'); x.fillRect(515, 720, 50, 40); x.beginPath(); x.roundRect(390, 750, 300, 700, [110, 110, 10, 10]); x.fill(); x.fillStyle = 'rgba(255,220,160,0.35)'; x.fillRect(300, 420, 22, 1000); x.restore(); }
  x.restore();
}
function sDoor(ctx, t, lt) {
  // 77.9 .. 84.32 ; f14 78.3 Дос ; эшик 80.6 ; стоп-кадр 82.6
  if (t < 80.4) {
    ctx.save(); cam(ctx, 600, 1050, 1.35);
    bgLayer('ws_bg', 6, dayRoom, t);
    person(ctx, 'ilyas', 380, 1300, 1.05, t, { wide: t > 79.4 ? 0.8 : 0, worry: 0.8, browRaise: 1, look: [0.7, 0] }, {});
    person(ctx, 'dos', 760, 1280, 1.05, t, { worry: 0.8, browRaise: 0.9, look: [-0.7, 0] }, { arms: (c, P, who) => { relaxL(c, P, who); phoneInHand(c, P, who, '#f6efe8', [90, 160], 1.4); } });
    ctx.restore(); return;
  }
  if (t < 82.6) { doorShot(ctx, t, t - 80.4); knockText(ctx, 540, 380, range(t, 80.4, 81.4)); return; }
  freezeFrame(ctx, 'dr_fr', 82.55, (x, tt) => { x.fillStyle = '#000'; x.fillRect(0, 0, W, H); doorShot(x, tt, 2.15); }, t - 82.6, 540, H * 0.38, 1.25);
  toBeContinued(ctx, t - 82.7);
}

const S = [
  [0.0, sRecap], [5.9, sHome], [29.0, sDos], [49.6, sRead], [58.6, sAdmin], [65.4, sMeet], [77.9, sDoor], [STUDIO, sStudio],
];
const renderFrame = makeRender(S, { END, TITLE_AT: 6.0, cool: (t) => t < 5.9 || (t >= 80.4 && t < STUDIO), subsY: (t) => ((t >= 30.6 && t < 44) || (t >= 58.6 && t < 65.4)) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
