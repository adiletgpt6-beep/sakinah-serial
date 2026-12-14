// ===== «УБАДА» — 4-бөлүм: «Сыр» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const END = 103.36, STUDIO = 92.96;

function relaxL(c, P, who) { arm(c, P, who, -1, [-182, 455], { pose: 'open', hs: 0.95 }); }
function bgL(x, name, blur, draw, t) { const [c, y] = layer(name); draw(y, t); drawBlurred(x, c, blur); }

// ---------- куда түшүү (уландысы) ----------
function proposalShot(x, t, lt, o = {}) {
  const X = { bakyt: 200, erlan: 425, toktosun: 660, amina: 890 };
  const fx = o.cx ?? focusX(t, X, 540);
  x.save(); x.translate(0, -200); cam(x, lerp(540, fx, 0.7), 1130, o.z || 1.32);
  bgL(x, 'pr_bg', 6, aminaHome, t);
  const nerv = o.nerv;
  person(x, 'bakyt', 200, 1290, 0.88, t, { smile: nerv ? 0.25 : 0.7, sweat: nerv, worry: nerv ? 0.6 : 0, look: [0.8, 0] }, {});
  person(x, 'erlan', 425, 1300, 0.86, t, { smile: o.erlanSmile ?? 0.2, look: o.erlanLook || [0.8, 0], browRaise: o.erlanBrow || 0 }, {});
  person(x, 'toktosun', 660, 1300, 0.88, t, Object.assign({ look: [-0.9, 0] }, o.tok || {}), {});
  person(x, 'amina', 890, 1290, 0.84, t, Object.assign({ look: [-0.2, 0.9], eyeOpen: 0.55, worry: 0.3, smile: 0.05 }, o.am || {}), {});
  dastorkon(x, 1490, t);
  x.restore();
}
function sRecap(ctx, t, lt) {
  proposalShot(ctx, t, lt, { nerv: true, cx: 300, z: 1.3 + lt * 0.01, tok: { anger: 0.5, browRaise: 0.6 } });
  recapChrome(ctx, lt, 7.8);
}
function sTalk(ctx, t, lt) {
  // 7.8 .. 32.0 ; d01 8.2, d02 14.0, d03 22.1, d04 26.4
  const g = t - 7.8;
  proposalShot(ctx, t, lt, {
    nerv: t > 8.2 && t < 14.5,
    tok: t < 22 ? { anger: 0.6, browRaise: 0.2, look: [-0.9, 0] } : t < 26.2 ? { worry: 0.4, look: [0.9, 0.1], browRaise: 0.4 } : { smile: 0.3, look: [0.9, 0.1] },
    am: t > 22 && t < 26.2 ? { look: [-0.5, 0.6], eyeOpen: 0.6, worry: 0.6, browRaise: 0.5 } : {},
    erlanLook: t > 14 && t < 22 ? [-0.8, 0] : [0.8, 0], erlanBrow: t > 8.2 && t < 14 ? 0.5 : 0,
  });
  if (g < 0.4) { ctx.fillStyle = `rgba(0,0,0,${1 - g / 0.4})`; ctx.fillRect(0, 0, W, H); }
}

// ---------- түнкү көчө: Бакыт + Эрлан ----------
function sStreet(ctx, t, lt) {
  // 32.0 .. 48.2 ; d05 33.2, d06 38.1, d07 42.2
  const fx = focusX(t, { bakyt: 330, erlan: 720 }, 540);
  ctx.save(); cam(ctx, lerp(540, fx, 0.4), 1080, 1.06 + lt * 0.004);
  bgLayer('ns_bg', 5, nightStreet, t);
  car(ctx, 600, 1210, 1.05);
  const order = t > 42.2;
  person(ctx, 'bakyt', 300, 1330, 0.95, t, { anger: t > 33 && t < 38 ? 0.5 : order ? 0.8 : 0.2, look: [0.8, 0], browRaise: 0.1 }, {
    arms: (c, P, who) => { relaxL(c, P, who); const pt = (t > 34.5 && t < 37.6) || (t > 43 && t < 46); arm(c, P, who, 1, pt ? [300, 160] : [182, 455], { pose: pt ? 'point' : 'fist' }); } });
  person(ctx, 'erlan', 770, 1330, 0.93, t, { worry: t > 38 ? 0.7 : 0.3, browRaise: t > 38 ? 0.7 : 0.2, look: [-0.8, 0], eyeOpen: order && t > 46 ? 0.6 : undefined }, {
    arms: (c, P, who) => { relaxL(c, P, who); const q = t > 38.1 && t < 41.8; arm(c, P, who, 1, q ? [230, 200] : [182, 455], { pose: 'open', spread: 0.5 }); } });
  ctx.restore();
  ctx.fillStyle = 'rgba(10,14,40,0.18)'; ctx.fillRect(0, 0, W, H);
  captionCard(ctx, 'Ошол түнү...', lt, 2.4, 380);
}

// ---------- Ильяс + Дос ----------
function friendsShot(ctx, t, lt, o = {}) {
  const fx = focusX(t, { ilyas: 360, dos: 740 }, 540);
  ctx.save(); cam(ctx, lerp(540, fx, 0.6), 1100, 1.22);
  bgLayer('fr_bg', 6, dayRoom, t);
  person(ctx, 'ilyas', 340, 1300, 1.05, t, Object.assign({ worry: 0.5, look: [0.7, 0.1], browRaise: 0.3 }, o.il || {}), {});
  person(ctx, 'dos', 760, 1270, 1.05, t, Object.assign({ smile: 0.6, look: [-0.7, 0], browRaise: 0.4 }, o.dos || {}), {
    arms: (c, P, who) => { relaxL(c, P, who); if (o.phone) phoneInHand(c, P, who, '#f6efe8', [90, 160], 1.4); else arm(c, P, who, 1, [182, 455], { pose: 'open' }); } });
  ctx.restore();
}
function sFriends(ctx, t, lt) {
  // 48.2 .. 63.3 ; d08 48.7 (Ильяс), d09 56.4 (Дос)
  friendsShot(ctx, t, lt, { phone: t > 56, il: t > 56.4 ? { worry: 0.3, browRaise: 0.5, smile: 0.1, look: [0.7, 0.1] } : { worry: 0.7, browRaise: 0.4, look: [0.7, 0.1] }, dos: t > 56.4 ? { smile: 0.9, browRaise: 0.6, look: [-0.7, 0] } : { worry: 0.3, look: [-0.7, 0] } });
}
function sAd(ctx, t, lt) {
  // 63.3 .. 69.5 — жеке чакыруу: «Урматтуу Кадыр агай!»
  phoneCloseup(ctx, t, lt, (c, w, hh) => envNameScreen(c, w, hh, 'Кадыр агай', range(lt, 0.4, 2.6), 420, lerp(1.1, 1.2, range(lt, 0, 6))), charDos(), SHIRTC);
  tagAt(ctx, lt, 0.5, 3.3, 'Ар бир конокко — өз аты', 200, '#ff7aa8');
  tagAt(ctx, lt, 3.3, 6.3, 'Жеке шилтеме', 200, '#7a5ae8');
}
function sFriends2(ctx, t, lt) {
  // 69.5 .. 72.2 ; d11 Ильяс
  friendsShot(ctx, t, lt, { phone: true, il: { worry: 0.4, browRaise: 0.7, look: [0.7, 0.1] }, dos: { smile: 0.7, look: [-0.7, 0] } });
}
function sThree(ctx, t, lt) {
  // 72.2 .. 79.3 ; d12 72.3
  threeInvites(ctx, t, lt, ['Кадыр агай', 'Токтосун агай', 'Бакыт агай'], { bg: dayRoom });
  tagAt(ctx, lt, 2.6, 7.1, 'Ар бирине — өзүнчө шилтеме', 300, '#2a9a6a');
}

// ---------- Бакыт телефондо ----------
function callShot(x, t, lt, o = {}) {
  x.save(); cam(x, 500, 1050, (o.z || 1.25) + lt * 0.012);
  bgL(x, 'cl_bg', 7, nightStreet, t);
  car(x, 760, 1210, 1.0, '#14161c', false);
  person(x, 'bakyt', 430, 1320, 1.08, t, { anger: 0.5, look: [0.5, 0.2], browRaise: 0, eyeOpen: o.squint ? 0.6 : undefined, smile: o.smirk ? 0.25 : 0 }, {
    arms: (c, P, who) => { relaxL(c, P, who); phoneAtEar(c, P, who, 1); } });
  x.restore();
  x.save(); x.fillStyle = rg(x, W / 2, H * 0.45, 200, 1100, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(40,0,10,0.55)']]); x.fillRect(0, 0, W, H); x.restore();
}
function sCall(ctx, t, lt) {
  // 79.3 .. 92.96 ; d13 79.7, d14 87.3 ; стоп-кадр 91.3
  if (lt < 12.0) { callShot(ctx, t, lt, { squint: t > 87, smirk: t > 89 }); return; }
  freezeFrame(ctx, 'cl_fr', 79.3 + 11.95, (x, tt) => { x.fillStyle = '#000'; x.fillRect(0, 0, W, H); callShot(x, tt, 11.95, { squint: true, smirk: true }); }, lt - 12.0, 460, H * 0.36, 1.3);
  toBeContinued(ctx, lt - 12.1);
}

const S = [
  [0.0, sRecap], [7.8, sTalk], [32.0, sStreet], [48.2, sFriends], [63.3, sAd], [69.5, sFriends2], [72.2, sThree], [79.3, sCall], [STUDIO, sStudio],
];
const renderFrame = makeRender(S, { END, TITLE_AT: 7.9, cool: (t) => t < 7.8 || (t >= 32 && t < 48.2) || (t >= 79.3 && t < STUDIO), subsY: (t) => (t >= 63.3 && t < 69.5) ? 1790 : (t >= 72.2 && t < 79.3) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
