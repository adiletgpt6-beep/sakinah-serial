const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); aminaHome(lx, t); drawBlurred(c, lc, 10);
  night(c, 0.45);
  person(c, 'ilyas', 540, 1300, 1.1, t, { worry: 0.7, anger: 0.4, browRaise: 0.6, look: [0, 0.4] }, {});
  oldPaper(c, 540, 1500, 600, 340, -0.04, [['ЧАКЫРУУ КАГАЗ', -60, 52, '900 50px Montserrat'], ['Тергөө бөлүмү', 40, 40]], { bg: '#f6f2ea', ink: '#2a2a3a' });
  coverChrome(c, { num: 23, hook: 'ТЕРГӨӨГӨ ЧАКЫРУУ!', note: null });
  post(c, t, { vignette: 0.4, tint: 'rgba(150,90,220,0.06)', grain: 0.04 });
}
window.drawCover = drawCover;
