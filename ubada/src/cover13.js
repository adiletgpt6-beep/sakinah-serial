const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); grandmaRoom(lx, t); drawBlurred(c, lc, 10);
  grandmaInBed(c, t, 540, 1460, 1.0, { worry: 0.8, tears: 0.7, browRaise: 0.8, eyeOpen: 0.6, look: [0.3, 0.1] });
  c.save(); c.globalAlpha = 0.9; c.translate(800, 760); c.rotate(0.06); c.fillStyle = '#e8d8b0'; c.fillRect(-170, -120, 340, 240); c.strokeStyle = '#fff'; c.lineWidth = 12; c.strokeRect(-170, -120, 340, 240); c.fillStyle = '#6a4a2a'; c.font = '900 60px Montserrat'; c.textAlign = 'center'; c.fillText('1999', 0, 22); c.restore();
  coverChrome(c, { num: 13, hook: 'ЧОҢ АПАНЫН СЫРЫ', note: null });
  post(c, t, { vignette: 0.45, tint: 'rgba(200,150,90,0.1)', grain: 0.05 });
}
window.drawCover = drawCover;
