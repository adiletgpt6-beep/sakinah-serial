const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); dayRoom(lx, t); drawBlurred(c, lc, 10);
  person(c, 'ilyas', 540, 1300, 1.1, t, { worry: 1, wide: 0.9, browRaise: 1, look: [0, 0.6] }, {});
  c.save(); c.translate(540, 1580); c.strokeStyle = '#4a2a14'; c.lineWidth = 18; c.beginPath(); c.arc(0, -130, 100, Math.PI, 0); c.stroke(); c.fillStyle = '#7a4a24'; c.beginPath(); c.roundRect(-230, -130, 460, 290, 34); c.fill(); c.fillStyle = '#2a1808'; c.beginPath(); c.ellipse(0, -120, 200, 36, 0, 0, 7); c.fill(); c.restore();
  coverChrome(c, { num: 12, hook: 'ДЕПТЕР ЖОГОЛДУ!', note: null });
  post(c, t, { vignette: 0.45, tint: 'rgba(90,110,190,0.06)', grain: 0.04 });
}
window.drawCover = drawCover;
