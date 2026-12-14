// ===== «УБАДА» — 3-бөлүм: «Ак түйүнчөк» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const END = 112.12, STUDIO = 101.72;

function relaxL(c, P, who) { arm(c, P, who, -1, [-182, 455], { pose: 'open', hs: 0.95 }); }
function bgL(x, name, blur, draw, t) { const [c, y] = layer(name); draw(y, t); drawBlurred(x, c, blur); }
const morningRoom = (x, t) => { grandmaRoom(x, t); x.fillStyle = 'rgba(255,250,230,0.18)'; x.fillRect(0, 0, W, H); };

// ---------- recap + паника ----------
function bedScene(ctx, t, lt, o) {
  ctx.save(); cam(ctx, o.cx || 600, H * 0.46, (o.z || 1.1) + lt * 0.006);
  bgLayer('b_bg' + (o.morning ? 'm' : ''), 8, o.morning ? morningRoom : grandmaRoom, t);
  if (o.kadyr) person(ctx, 'kadyr', o.kx || 170, 1250, 1.0, t, o.kadyr, o.kadyrO || {});
  grandmaInBed(ctx, t, 680, 1300, 1.0, o.gm, { rot: o.gRot ?? 0.04, talk: 0 });
  if (o.ilyas) person(ctx, 'ilyas', o.ix || 380, 1360, 1.0, t, o.ilyas, o.ilyasO || {});
  ctx.restore();
}
function sRecap(ctx, t, lt) {
  bedScene(ctx, t, lt, { cx: 640, gm: { worry: 0.5, eyeOpen: 0.7 * blink(t, 3, 3.5), look: [-0.4, 0.2] }, kadyr: { wide: 0.6, browRaise: 0.8, worry: 0.6, look: [0.8, 0.1] }, ilyas: { worry: 0.8, browRaise: 0.8, look: [0.6, 0.2] } });
  recapChrome(ctx, lt, 5.7);
}
function sPanic(ctx, t, lt) {
  const [sx, sy] = shake(t, 4, 10); ctx.save(); ctx.translate(sx, sy);
  bedScene(ctx, t, lt, { cx: 520, z: 1.15, gRot: 0.29, gm: { eyeOpen: 0.05 },
    kadyr: { worry: 1, browRaise: 1, wide: 0.6, look: [0.8, 0.2] }, kadyrO: { arms: (c, P, who) => { relaxL(c, P, who); phoneAtEar(c, P, who, 1); } },
    ilyas: { worry: 1, browRaise: 1, wide: 0.8, look: [-0.6, 0] }, ilyasO: { arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, [270, 170], { pose: 'open', spread: 0.5 }); } } });
  ctx.restore();
}
// ---------- эртеси эртең менен ----------
function sMorning(ctx, t, lt) {
  bedScene(ctx, t, lt, { morning: true, cx: 500, z: 1.1, gm: { eyeOpen: 0.05, smile: 0.1 }, gRot: 0.12,
    kadyr: { worry: 0.4, look: [0.7, 0], eyeOpen: 0.85 }, kx: 200, ilyas: { worry: 0.6, look: [-0.7, 0] }, ix: 900 });
  captionCard(ctx, 'Эртеси эртең менен...', lt, 2.6, 380);
}
function sAsk(ctx, t, lt) {
  bedScene(ctx, t, lt, { morning: true, cx: 600, z: 1.25, gm: { eyeOpen: 0.45, worry: 0.4, look: [-0.6, 0.1] }, gRot: 0.08,
    ilyas: { worry: 0.6, browRaise: 0.5, look: [0.7, 0.1] }, ix: 330,
    ilyasO: {} });
}
// ---------- сандык + кагаз чакыруу ----------
function oldInvite(ctx, x, y, s, rot, side) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14;
  ctx.fillStyle = side === 'front' ? '#f2e2c8' : '#efe2c4'; ctx.fillRect(-360, -480, 720, 960); ctx.shadowColor = 'transparent';
  ctx.fillStyle = rg(ctx, 0, 0, 200, 700, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(120,80,30,0.35)']]); ctx.fillRect(-360, -480, 720, 960);
  ctx.textAlign = 'center';
  if (side === 'front') {
    ctx.strokeStyle = '#b8862a'; ctx.lineWidth = 8; ctx.strokeRect(-320, -440, 640, 880);
    ctx.fillStyle = '#9a2a2a'; ctx.font = '900 64px Georgia, serif'; ctx.fillText('ЧАКЫРУУ', 0, -300);
    ctx.fillStyle = '#4a3020'; ctx.font = 'italic 44px Georgia, serif';
    ['Урматтуу коноктор!', 'Сиздерди уулубуз', 'Кадырдын', 'үйлөнүү тоюна', 'чакырабыз.'].forEach((l, i) => ctx.fillText(l, 0, -170 + i * 70));
    ctx.font = '800 50px Georgia, serif'; ctx.fillText('1999-жыл', 0, 300);
  } else {
    ctx.fillStyle = '#1e2a6a'; ctx.font = 'italic 600 66px Georgia, serif';
    ['Кечиргиле.', 'Акча менде.', 'Кайтарам.'].forEach((l, i) => ctx.fillText(l, -20, -220 + i * 110));
    ctx.font = 'italic 900 110px Georgia, serif'; ctx.fillText('— Б.', 130, 220);
  }
  ctx.restore();
}
function sChest(ctx, t, lt) {
  // 20.0 .. 30.0
  if (lt < 2.0) {
    ctx.save(); cam(ctx, 540, 1150, 1.15 + lt * 0.05);
    bgLayer('c_bg', 10, morningRoom, t); ctx.fillStyle = 'rgba(20,10,6,0.25)'; ctx.fillRect(0, 0, W, H);
    chest(ctx, 540, 1250, 1.3, easeInOut(range(lt, 0.2, 1.2)));
    if (lt > 1.0) { ctx.save(); ctx.globalAlpha = range(lt, 1.0, 1.4); ellipse(ctx, 540, 1215, 130, 50, '#fbfaf6'); ctx.strokeStyle = '#ddd'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(480, 1190); ctx.lineTo(600, 1240); ctx.stroke(); ctx.restore(); }
    ctx.restore(); return;
  }
  bgLayer('c_bg2', 24, morningRoom, t); ctx.fillStyle = 'rgba(20,10,6,0.45)'; ctx.fillRect(0, 0, W, H);
  const flip = range(lt, 5.1, 5.6), sx = Math.abs(Math.cos(flip * Math.PI));
  ctx.save(); ctx.translate(W / 2, 900); ctx.scale(Math.max(0.02, sx), 1); ctx.translate(-W / 2, -900);
  oldInvite(ctx, W / 2, 900, lerp(0.9, 1.0, range(lt, 2, 5)), -0.03, flip < 0.5 ? 'front' : 'back');
  ctx.restore();
  if (flip >= 1) redCircle(ctx, W / 2 + 130, 900 + 190, 190, 120, range(lt, 7.6, 8.4));
  handF(ctx, 200, 1400, 2.2, charIlyas(), 0.4, 'hold', 1); handF(ctx, 880, 1400, 2.2, charIlyas(), -0.4, 'hold', -1);
}
// ---------- Дос келет ----------
function dosShot(ctx, t, lt, o = {}) {
  const fx = focusX(t, { ilyas: 380, dos: 720, kadyr: 300 }, 540);
  ctx.save(); cam(ctx, lerp(540, fx, 0.6), 1100, 1.22);
  bgLayer('d_bg', 6, dayRoom, t);
  if (o.kadyr) person(ctx, 'kadyr', lerp(-200, 180, easeOut(range(lt, o.kadyrIn, o.kadyrIn + 1))), 1260, 1.0, t, { worry: 0.5, look: [0.8, 0], browRaise: 0.4, eyeOpen: lt > o.kadyrIn + 4 ? 0.75 : undefined }, {});
  const walk = easeOut(range(lt, 0, 1.0));
  person(ctx, 'dos', lerp(1300, 760, walk), 1270, 1.05, t, Object.assign({ smile: 0.7, look: [-0.7, 0], browRaise: 0.4 }, o.dosEx || {}), {});
  person(ctx, 'ilyas', o.kadyr ? 470 : 340, 1300, 1.05, t, Object.assign({ smile: 0.3, look: [0.7, 0.1] }, o.ilEx || {}), {
    arms: (c, P, who) => { relaxL(c, P, who); if (o.paper) { arm(c, P, who, 1, [150, 230], { pose: 'hold', hs: 0.95 }); c.save(); c.translate(210, 140); c.scale(0.28, 0.28); oldInvite(c, 0, 0, 1, 0.1, 'front'); c.restore(); } else arm(c, P, who, 1, [182, 455], { pose: 'open' }); } });
  ctx.restore();
}
function sDos(ctx, t, lt) {
  // 30.0 .. 43.6
  dosShot(ctx, t, lt, { paper: true, ilEx: lt > 4.6 ? { worry: 0.5, browRaise: 0.4, smile: 0.2 } : {}, dosEx: lt > 6 ? { worry: 0.3, smile: 0.3, browRaise: 0.6 } : {} });
}
function sAd(ctx, t, lt) {
  // 43.6 .. 52.8 — каалоолор админкада
  const k = easeInOut(range(lt, 0.4, 3.0));
  phoneCloseup(ctx, t, lt, (c, w, hh) => wishScreen(c, w, hh, k), charDos(), SHIRTC);
  tagAt(ctx, lt, 0.5, 3.6, 'Коноктордун каалоолору', 200, '#ff7aa8');
  tagAt(ctx, lt, 3.6, 6.3, 'Баары админкада сакталат', 200, '#2a9a6a');
  tagAt(ctx, lt, 6.3, 9.3, 'Ким жазды — көрүнүп турат', 200, '#7a5ae8');
}
function partnersPhoto(ctx, k) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(W / 2, 620); const s = easeOut(k); ctx.scale(s, s); ctx.rotate(-0.03);
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 40; ctx.fillStyle = '#f6efe0'; ctx.fillRect(-420, -300, 840, 640); ctx.shadowColor = 'transparent';
  ctx.save(); ctx.beginPath(); ctx.rect(-380, -260, 760, 460); ctx.clip(); ctx.fillStyle = '#c8b090'; ctx.fillRect(-380, -260, 760, 460);
  [['kadyrY', -250], ['bakytY', 0], ['toktosunY', 250]].forEach(([key, x]) => {
    const cf = key === 'bakytY' ? (e) => charBakyt(Object.assign({ hairFront: withMustache(hairDos, '#1a1414').front, hairBack: hairDos.back, wrinkles: 0, bags: 0.2 }, e)) : CAST[key][0];
    const bf = key === 'bakytY' ? bodyBakyt : CAST[key][1];
    ctx.save(); ctx.translate(x, 60); ctx.scale(0.55, 0.55); bf(ctx, cf()); ctx.translate(0, -150); drawHead(ctx, cf({ smile: 0.7 })); ctx.restore();
  });
  ctx.globalCompositeOperation = 'color'; ctx.fillStyle = 'rgba(150,108,64,0.55)'; ctx.fillRect(-380, -260, 760, 460); ctx.globalCompositeOperation = 'source-over';
  ctx.restore();
  ctx.fillStyle = '#4a3020'; ctx.font = 'italic 800 40px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText('Кадыр · Бакыт · Токтосун  — 1998', 0, 280);
  ctx.restore();
}
function sB(ctx, t, lt) {
  // 52.8 .. 71.5 ; Кадыр кирет ~62.6
  dosShot(ctx, t, lt + 10, { paper: true, kadyr: lt > 9.6, kadyrIn: 19.6, ilEx: { worry: 0.6, browRaise: 0.5 }, dosEx: { worry: 0.4, browRaise: 0.7, smile: 0.1 } });
  const k = range(lt, 13.6, 14.1) * (1 - range(lt, 18.3, 18.7));
  if (k > 0) {
    ctx.save(); ctx.fillStyle = `rgba(0,0,0,${0.45 * k})`; ctx.fillRect(0, 0, W, H); ctx.restore();
    partnersPhoto(ctx, k);
    if (k >= 1) redCircle(ctx, W / 2 - 12, 600, 130, 170, range(lt, 15.0, 15.8));
  }
}
// ---------- куда түшүү ----------
function proposalShot(x, t, lt) {
  const X = { bakyt: 200, erlan: 425, amina: 890, toktosun: 660 };
  const recog = lt > 16.3, fx = focusX(t, X, 540);
  x.save(); x.translate(0, -200); cam(x, lerp(540, fx, 0.7), 1130, 1.32);
  bgL(x, 'pr_bg', 6, aminaHome, t);
  const nerv = lt > 21.3;
  person(x, 'bakyt', 200, 1290, 0.88, t, { smile: nerv ? 0.2 : 0.9, sweat: nerv, worry: nerv ? 0.8 : 0, wide: recog && !nerv ? 0.6 : 0, look: recog ? [0.8, 0] : [0.7, 0] }, {
    arms: (c, P, who) => { relaxL(c, P, who); const g = !recog && lt > 1 && lt < 7.2; arm(c, P, who, 1, g ? [260, 120] : [182, 455], { pose: 'open', spread: 0.6 }); if (g) { c.fillStyle = '#f2c94c'; c.beginPath(); c.roundRect(225, 150, 50, 34, 8); c.fill(); glow(c, 250, 167, 60, 'rgba(255,230,120,0.6)', 0.5 + 0.5 * Math.sin(t * 8)); } } });
  person(x, 'erlan', 425, 1300, 0.86, t, { smile: lt < 11.7 ? 0.8 : 0.1, look: [0.8, 0], browRaise: lt > 11.7 && lt < 16 ? 0.6 : 0 }, {});
  person(x, 'toktosun', 660, 1300, 0.88, t, { smile: recog ? 0 : 0.4, wide: recog ? 1 : 0, browRaise: recog ? 1 : 0, look: [-0.9, 0], anger: lt > 18 ? 0.4 : 0 }, {});
  person(x, 'amina', 890, 1290, 0.84, t, { look: [-0.2, 0.9], eyeOpen: 0.55, worry: 0.2, smile: 0.1 }, {});
  dastorkon(x, 1490, t);
  x.restore();
}
function sProposal(ctx, t, lt) {
  // 71.5 .. 101.72 ; стоп-кадр 99.9
  if (lt < 28.4) { proposalShot(ctx, t, lt); if (lt > 16.3 && lt < 16.55) { ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.fillRect(0, 0, W, H); } return; }
  freezeFrame(ctx, 'pr_fr', 71.5 + 28.35, (x, tt) => { x.fillStyle = '#000'; x.fillRect(0, 0, W, H); proposalShot(x, tt, 28.35); }, lt - 28.4, 300, H * 0.5, 1.35);
  toBeContinued(ctx, lt - 28.5);
}

const S = [
  [0.0, sRecap], [5.7, sPanic], [9.9, sMorning], [16.0, sAsk], [20.0, sChest], [30.0, sDos], [43.6, sAd], [52.8, sB], [71.5, sProposal], [STUDIO, sStudio],
];
const renderFrame = makeRender(S, { END, TITLE_AT: 5.8, cool: (t) => t < 5.7, subsY: (t) => (t >= 20 && t < 30) ? 1720 : (t >= 43.6 && t < 52.8) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
