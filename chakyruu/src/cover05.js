// ===== Обложка 5-бөлүм: «КАНЧА КИШИ?!» (формат — cover_common.js) =====
const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function bigNum(c, txt, x, y, s, rot) {
  c.save(); c.translate(x, y); c.rotate(rot); c.font = `900 ${s}px Montserrat`; c.textAlign = 'center'; c.lineJoin = 'round';
  c.strokeStyle = '#7a1a2a'; c.lineWidth = s * 0.12; c.strokeText(txt, 0, 0); c.fillStyle = '#f2c94c'; c.fillText(txt, 0, 0); c.restore();
}
function drawCover() {
  const c = ctx, t = 1.3;
  c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv5_bg'); roomBg(lx, t); lx.fillStyle = 'rgba(200,60,60,0.12)'; lx.fillRect(0, 0, W, H);
  drawBlurred(c, lc, 8);
  // Апа считает на пальцах
  const PA = charApa();
  const hA = charApa({ t, mOpen: 0.3, smile: 0.4, browRaise: 0.8, eyeOpen: 0.8, look: [0.4, -0.5] });
  drawChar2(c, 290, 1250, 1.1, bodyApa, PA, hA, 0.03, { arms: (cc) => arm(cc, PA, 'apa', -1, [-160, 430], { pose: 'fist' }), front: (cc) => {
    arm(cc, PA, 'apa', 1, [230, -170], { pose: 'open', hs: 1.05, spread: 0.4 });
  } });
  // Айдана — в шоке
  const PI = charAidana();
  const hI = charAidana({ t, mOpen: 0.6, ooh: 0.7, wide: 1, browRaise: 1, worry: 0.9, eyeOpen: 1, look: [-0.3, 0] });
  drawChar2(c, 800, 1250, 1.1, bodyAidana, PI, hI, -0.03, { front: (cc) => {
    arm(cc, PI, 'aidana', -1, [-200, -180], { pose: 'open', hs: 1.0, spread: 0.5 }); arm(cc, PI, 'aidana', 1, [200, -180], { pose: 'open', hs: 1.0, spread: 0.5 });
  } });
  bigNum(c, '15', 470, 800, 100, -0.15); bigNum(c, '20', 600, 930, 110, 0.1); bigNum(c, '?', 540, 1120, 170, -0.05);
  coverChrome(c, { num: 5, hook: 'КАНЧА КИШИ?!', note: () => sakinahNote(c, W / 2, 1370, 880, 1) });
  post(c, t, { vignette: 0.35, tint: 'rgba(255,170,110,0.05)', grain: 0.04 });
}
window.drawCover = drawCover;
