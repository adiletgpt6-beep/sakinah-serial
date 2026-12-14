const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); nightStreet(lx, t); drawBlurred(c, lc, 10);
  person(c, 'ilyas', 540, 1300, 1.1, t, { worry: 1, wide: 0.9, browRaise: 1, look: [0, 0.4] }, { arms: phoneArm([60, 150]) });
  coverChrome(c, { num: 19, hook: '10 000 $ АЙЫП!', note: null });
  post(c, t, { vignette: 0.4, tint: 'rgba(150,90,220,0.06)', grain: 0.04 });
}
window.drawCover = drawCover;
