const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); grandmaRoom(lx, t); drawBlurred(c, lc, 10);
  person(c, 'erlan', 540, 1300, 1.1, t, { worry: 1, wide: 0.6, browRaise: 1, look: [0, 0.3] }, {});
  oldPaper(c, 540, 1500, 520, 300, -0.05, [['Мени', -40, 56], ['издебегиле...', 40, 56]], { bg: '#f6f2ea', ink: '#2a2a3a' });
  coverChrome(c, { num: 18, hook: 'ЭРЛАН КАЙДА?', note: null });
  post(c, t, { vignette: 0.4, tint: 'rgba(150,90,220,0.06)', grain: 0.04 });
}
window.drawCover = drawCover;
