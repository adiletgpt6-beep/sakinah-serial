const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); courtBg(lx, t); drawBlurred(c, lc, 10);
  person(c, 'judge', 540, 860, 0.8, t, { browRaise: 0.6, look: [0, 0.2] }, {});
  c.fillStyle = '#4a3020'; c.fillRect(60, 1020, 960, 900); c.fillStyle = '#5a3a24'; c.fillRect(40, 1000, 1000, 36);
  person(c, 'zhol', 290, 1500, 0.95, t, { worry: 1, wide: 0.6, browRaise: 1, look: [0.6, -0.2] }, {});
  person(c, 'bakyt', 800, 1500, 0.95, t, { worry: 0.5, tears: 0.3, browRaise: 0.6, look: [-0.6, -0.1] }, {});
  coverChrome(c, { num: 29, hook: 'СОТ ЧЕЧИМИ!', note: null });
  post(c, t, { vignette: 0.4, tint: 'rgba(150,90,220,0.06)', grain: 0.04 });
}
window.drawCover = drawCover;
