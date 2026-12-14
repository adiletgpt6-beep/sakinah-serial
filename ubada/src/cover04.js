const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); nightStreet(lx, t); drawBlurred(c, lc, 8);
  car(c, 640, 1210, 1.0, '#14161c', true);
  person(c, 'bakyt', 380, 1320, 1.15, t, { anger: 0.6, eyeOpen: 0.6, smile: 0.25, look: [0.6, 0.2] }, { arms: (q, P, who) => { arm(q, P, who, -1, [-182, 455], { pose: 'open' }); phoneAtEar(q, P, who, 1); } });
  c.save(); c.fillStyle = rg(c, W / 2, H * 0.45, 200, 1100, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(40,0,10,0.5)']]); c.fillRect(0, 0, W, H); c.restore();
  coverChrome(c, { num: 4, hook: 'ЭРТЕҢ ӨЗҮМ БАРАМ...' , hs: 70 });
  post(c, t, { vignette: 0.45, tint: 'rgba(80,60,160,0.08)', grain: 0.04 });
}
window.drawCover = drawCover;
