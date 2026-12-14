const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); pharmacyBg(lx, t); drawBlurred(c, lc, 10);
  person(c, 'aminaCoat', 540, 1230, 1.0, t, { worry: 0.6, look: [0, 0.8], eyeOpen: 0.6, browRaise: 0.4 }, {});
  person(c, 'ilyas', 230, 1300, 1.05, t, { wide: 0.8, browRaise: 1, worry: 0.6, look: [0.8, 0] }, {});
  person(c, 'toktosun', 860, 1300, 1.05, t, { wide: 1, browRaise: 1, anger: 0.6, mAdd: 0.4, look: [-1, 0] }, {});
  coverChrome(c, { num: 1, hook: 'КАДЫРДЫН УУЛУ?!', note: () => oldPaper(c, W / 2, 1390, 420, 150, -0.04, [['УБАДА · 1999', 18, 52, '900 52px Georgia, serif']]) });
  post(c, t, { vignette: 0.4, tint: 'rgba(255,170,110,0.08)', grain: 0.04 });
}
window.drawCover = drawCover;
