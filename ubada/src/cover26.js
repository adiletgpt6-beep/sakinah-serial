const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); aminaHome(lx, t); drawBlurred(c, lc, 10);
  person(c, 'ilyas', 300, 1300, 1.05, t, { wide: 0.6, browRaise: 1, worry: 0.5, look: [0.8, 0] }, {});
  person(c, 'amina', 780, 1310, 1.0, t, { smile: 0.3, eyeOpen: 0.7, look: [-0.6, 0.2] }, {});
  coverChrome(c, { num: 26, hook: 'АМИНАНЫН СЫРЫ', note: null });
  post(c, t, { vignette: 0.4, tint: 'rgba(150,90,220,0.06)', grain: 0.04 });
}
window.drawCover = drawCover;
