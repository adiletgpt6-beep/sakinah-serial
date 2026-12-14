const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); roomBg(lx, t); drawBlurred(c, lc, 10);
  person(c, 'zhol', 540, 1300, 1.1, t, { smile: 0.5, eyeOpen: 0.55, look: [0, 0] }, {});
  coverChrome(c, { num: 21, hook: 'ДЕПУТАТ ЖОЛДОШБЕК', note: null });
  post(c, t, { vignette: 0.4, tint: 'rgba(150,90,220,0.06)', grain: 0.04 });
}
window.drawCover = drawCover;
