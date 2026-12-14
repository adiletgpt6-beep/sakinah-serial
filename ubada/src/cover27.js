const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); studioBroken(lx, t); drawBlurred(c, lc, 10);
  person(c, 'dos', 540, 1300, 1.1, t, { worry: 1, wide: 0.9, browRaise: 1, look: [0.2, 0.1] }, { arms: atEar });
  coverChrome(c, { num: 27, hook: 'СТУДИЯ ТАЛКАЛАНДЫ!', note: null });
  post(c, t, { vignette: 0.4, tint: 'rgba(150,90,220,0.06)', grain: 0.04 });
}
window.drawCover = drawCover;
