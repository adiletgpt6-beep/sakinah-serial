const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); aminaHome(lx, t); drawBlurred(c, lc, 10);
  person(c, 'toktosun', 790, 1300, 1.05, t, { wide: 1, browRaise: 1, anger: 0.5, mAdd: 0.3, look: [-1, 0] }, {});
  person(c, 'bakyt', 300, 1290, 1.1, t, { sweat: true, worry: 1, smile: 0.3, wide: 0.6, look: [0.8, 0] }, {});
  coverChrome(c, { num: 3, hook: '«Б» — БУЛ КИМ?!', note: () => { oldPaper(c, W / 2, 1400, 520, 170, 0.03, [['Акча менде. — Б.', 18, 56, 'italic 600 56px Georgia, serif']], { ink: '#1e2a6a' }); } });
  post(c, t, { vignette: 0.4, tint: 'rgba(255,170,110,0.08)', grain: 0.04 });
}
window.drawCover = drawCover;
