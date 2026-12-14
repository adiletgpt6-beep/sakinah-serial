const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); grandmaRoom(lx, t); drawBlurred(c, lc, 10);
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(40,50,110,0.5)'; c.fillRect(0, 0, W, H); c.restore();
  person(c, 'bakyt', 540, 1290, 1.05, t, { wide: 0.9, browRaise: 0.9, worry: 0.5, look: [0.6, 0.1] }, {});
  chest(c, 540, 1500, 0.9, 1);
  const fl = c.createRadialGradient(540, 1060, 10, 540, 1060, 380); fl.addColorStop(0, 'rgba(255,240,190,0.45)'); fl.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = fl; c.fillRect(0, 0, W, H);
  coverChrome(c, { num: 10, hook: 'САНДЫКТАГЫ СЫР!', note: null });
  post(c, t, { vignette: 0.4, tint: 'rgba(90,110,190,0.1)', grain: 0.04 });
}
window.drawCover = drawCover;
