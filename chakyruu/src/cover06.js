// ===== Обложка 6-бөлүм: «АЗАМАТ КАЙДА?!» (формат — cover_common.js) =====
const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3;
  c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv6_bg'); roomBg(lx, t); lx.fillStyle = 'rgba(60,70,130,0.22)'; lx.fillRect(0, 0, W, H);
  drawBlurred(c, lc, 8);
  // Айдана звонит — тревога
  const PI = charAidana();
  const hI = charAidana({ t, mOpen: 0.4, worry: 1, browRaise: 0.9, smile: -0.3, eyeOpen: 1, look: [0.4, 0.1] });
  drawChar2(c, 300, 1250, 1.1, bodyAidana, PI, hI, -0.03, { front: (cc) => phoneAtEar(cc, PI, 'aidana', 1) });
  // Апа держит пустой костюм жениха
  const PA = charApa();
  const hA = charApa({ t, mOpen: 0.5, ooh: 0.6, wide: 0.8, browRaise: 1, worry: 0.9, eyeOpen: 1, look: [-0.4, 0] });
  drawChar2(c, 720, 1250, 1.1, bodyApa, PA, hA, 0.03, { arms: (cc) => arm(cc, PA, 'apa', -1, [-160, 430], { pose: 'fist' }), front: (cc) => {
    suitOnHanger(cc, 215, 30, 0.75); arm(cc, PA, 'apa', 1, [225, -30], { pose: 'fist', hs: 1.0 });
  } });
  // большой «?»
  c.save(); c.font = '900 220px Montserrat'; c.textAlign = 'center'; c.lineJoin = 'round'; c.strokeStyle = '#7a1a2a'; c.lineWidth = 22;
  c.strokeText('?', 520, 900); c.fillStyle = '#f2c94c'; c.fillText('?', 520, 900); c.restore();
  coverChrome(c, { num: 6, hook: 'АЗАМАТ КАЙДА?!', note: () => sakinahNote(c, W / 2, 1370, 880, 1) });
  post(c, t, { vignette: 0.35, tint: 'rgba(120,140,220,0.05)', grain: 0.04 });
}
// костюм на вешалке (как в 6-бөлүм)
function suitOnHanger(c, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = '#8a6a3a'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -40); c.quadraticCurveTo(0, -70, 20, -70); c.stroke();
  c.beginPath(); c.moveTo(-120, 0); c.lineTo(0, -40); c.lineTo(120, 0); c.stroke();
  c.fillStyle = SUITC; c.beginPath(); c.moveTo(-120, 0); c.lineTo(120, 0); c.lineTo(110, 300); c.lineTo(-110, 300); c.closePath(); c.fill();
  c.fillStyle = '#f4f2f6'; c.beginPath(); c.moveTo(-40, 0); c.lineTo(40, 0); c.lineTo(0, 140); c.closePath(); c.fill();
  c.fillStyle = '#c0304a'; c.beginPath(); c.moveTo(-10, 10); c.lineTo(10, 10); c.lineTo(14, 120); c.lineTo(0, 140); c.lineTo(-14, 120); c.closePath(); c.fill();
  c.restore();
}
window.drawCover = drawCover;
