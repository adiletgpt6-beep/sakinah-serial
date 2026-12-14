const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); aminaHome(lx, t); drawBlurred(c, lc, 10);
  night(c, 0.45);
  person(c, 'kadyr', 540, 1300, 1.1, t, { worry: 1, wide: 0.5, browRaise: 1, look: [0.3, 0.1] }, { arms: atEar });
  coverChrome(c, { num: 28, hook: 'БАКЫТ КАЙДА?', note: null });
  post(c, t, { vignette: 0.4, tint: 'rgba(150,90,220,0.06)', grain: 0.04 });
}
window.drawCover = drawCover;
