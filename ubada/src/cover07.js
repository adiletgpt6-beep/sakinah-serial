const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); aminaHome(lx, t); drawBlurred(c, lc, 10);
  person(c, 'toktosun', 830, 1310, 1.0, t, { worry: 1, browRaise: 0.8, eyeOpen: 0.6, look: [-0.7, 0.3] }, {});
  person(c, 'amina', 380, 1260, 1.08, t, { worry: 0.9, browRaise: 0.3, look: [0.1, 0.9], eyeOpen: 0.5, tears: 0.6 }, {});
  coverChrome(c, { num: 7, hook: 'ҮЙ КҮРӨӨДӨ!', note: () => { oldPaper(c, W / 2 + 40, 1470, 300, 200, -0.08, [['Акча менде.', -30, 34], ['Б.', 50, 48]]); } });
  post(c, t, { vignette: 0.4, tint: 'rgba(255,170,110,0.08)', grain: 0.04 });
}
window.drawCover = drawCover;
