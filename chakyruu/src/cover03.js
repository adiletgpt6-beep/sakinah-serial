// ===== Обложка 3-бөлүм: «ТОЙКАНА ЖОК?!» (формат — cover_common.js) =====
const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function cvPhoneAtEar(c, P, who, side) {
  const wr = [side * 172, -50];
  arm(c, P, who, side, wr, { pose: 'none' });
  c.save(); c.translate(wr[0] - side * 10, wr[1] - 60); c.rotate(side * 0.2);
  c.fillStyle = '#1a1a1e'; c.beginPath(); c.roundRect(-26, -70, 52, 140, 12); c.fill();
  c.fillStyle = '#2a4a7a'; c.beginPath(); c.roundRect(-20, -62, 40, 124, 8); c.fill();
  c.restore();
  handF(c, wr[0], wr[1] + 10, 0.95, P, side * 0.15, 'hold', -side);
}
function cvRing(c, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = '#b8862a'; c.lineWidth = 9; c.beginPath(); c.ellipse(0, 2, 24, 9, 0, 0, 7); c.stroke();
  c.strokeStyle = '#f2c94c'; c.lineWidth = 6; c.beginPath(); c.ellipse(0, 0, 24, 9, 0, 0, 7); c.stroke();
  c.fillStyle = '#e8f6ff'; c.beginPath(); c.moveTo(0, -26); c.lineTo(11, -14); c.lineTo(0, -6); c.lineTo(-11, -14); c.closePath(); c.fill();
  glow(c, 0, -16, 70, 'rgba(230,245,255,0.9)', 0.7);
  c.restore();
}
function drawCover() {
  const c = ctx, t = 1.3;
  c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv3_bg'); roomBg(lx, t); lx.fillStyle = 'rgba(200,60,60,0.16)'; lx.fillRect(0, 0, W, H);
  drawBlurred(c, lc, 8);
  // Айдана — с кольцом, встревожена
  const PA = charAidana();
  const hA = charAidana({ t, mOpen: 0.35, ooh: 0.5, worry: 0.8, browRaise: 1, wide: 0.6, eyeOpen: 1, look: [0.6, 0] });
  drawChar2(c, 280, 1240, 1.12, bodyAidana, PA, hA, -0.05, { front: (cc) => {
    arm(cc, PA, 'aidana', 1, [60, 80], { pose: 'open', hs: 1.0, drot: -0.3 });
  } });
  cvRing(c, 280 + 60 * 1.12, 1240 + 80 * 1.12 - 98 * 1.12, 1.2);
  // Азамат — в шоке, телефон у уха
  const PZ = charAzamat();
  const hZ = charAzamat({ t, mOpen: 0.6, ooh: 0.7, wide: 1, browRaise: 1, worry: 0.8, eyeOpen: 1, sweat: true, look: [-0.2, 0] });
  drawChar2(c, 790, 1240, 1.12, bodyAzamat, PZ, hZ, 0.05, { front: (cc) => cvPhoneAtEar(cc, PZ, 'azamat', 1) });
  coverChrome(c, { num: 3, hook: 'ТОЙКАНА ЖОК?!', note: () => sakinahNote(c, W / 2, 1370, 880, 1) });
  post(c, t, { vignette: 0.35, tint: 'rgba(255,170,110,0.05)', grain: 0.04 });
}
window.drawCover = drawCover;
