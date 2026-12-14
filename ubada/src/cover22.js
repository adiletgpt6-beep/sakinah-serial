const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); studioBg(lx, t); drawBlurred(c, lc, 10);
  person(c, 'ilyas', 300, 1300, 1.05, t, { worry: 1, wide: 0.6, browRaise: 1, look: [0.8, 0] }, {});
  person(c, 'dos', 790, 1290, 1.05, t, { worry: 1, wide: 0.9, browRaise: 1, look: [-0.8, 0] }, { arms: phoneArm([90, 160]) });
  coverChrome(c, { num: 22, hook: '300 КОНОК — ТУЗАКПЫ?', note: null });
  post(c, t, { vignette: 0.4, tint: 'rgba(150,90,220,0.06)', grain: 0.04 });
}
window.drawCover = drawCover;
