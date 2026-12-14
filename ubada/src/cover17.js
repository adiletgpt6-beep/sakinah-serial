const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); corridorBg(lx, t); drawBlurred(c, lc, 10);
  person(c, 'bakyt', 540, 1290, 1.1, t, { worry: 0.6, browRaise: 0.7, look: [0, 0.1] }, {});
  bag2(c, 540, 1560, 1.6, 1); money2(c, 540, 1480, 4, 1.4);
  coverChrome(c, { num: 17, hook: 'БАКЫТТЫН АКЧАСЫ', note: null });
  post(c, t, { vignette: 0.4, tint: 'rgba(150,90,220,0.06)', grain: 0.04 });
}
window.drawCover = drawCover;
