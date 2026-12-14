const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); roomBg(lx, t); drawBlurred(c, lc, 10);
  elders(c, 700, 1, 7, 0.7);
  person(c, 'bakyt', 540, 1290, 1.15, t, { worry: 0.95, eyeOpen: 0.45, browRaise: 0.9, tears: 0.6, look: [0, 0.6] }, {});
  coverChrome(c, { num: 14, hook: '«МЕН АЛДЫМ...»', note: null });
  post(c, t, { vignette: 0.45, tint: 'rgba(120,60,40,0.08)', grain: 0.04 });
}
window.drawCover = drawCover;
