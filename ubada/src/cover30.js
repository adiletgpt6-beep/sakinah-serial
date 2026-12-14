const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); grandmaRoom(lx, t); drawBlurred(c, lc, 10);
  balloons(c, t, 7);
  person(c, 'ilyas', 220, 1310, 0.95, t, { smile: 0.7, look: [0.8, 0] }, {});
  person(c, 'grandma', 540, 1330, 0.95, t, { smile: 1, tears: 0.3, look: [0, 0.1] }, { arms: heartHands });
  person(c, 'amina', 870, 1310, 0.9, t, { smile: 0.7, eyeOpen: 0.75, look: [-0.8, 0] }, {});
  c.fillStyle = '#7a4a2a'; c.fillRect(330, 1560, 420, 36); cake80(c, 540, 1560, 0.8);
  confetti(c, 1.2, 50);
  coverChrome(c, { num: 30, hook: 'УБАДА АТКАРЫЛДЫ', note: null });
  post(c, t, { vignette: 0.4, tint: 'rgba(150,90,220,0.06)', grain: 0.04 });
}
window.drawCover = drawCover;
