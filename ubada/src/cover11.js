const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); aminaHome(lx, t); drawBlurred(c, lc, 10);
  person(c, 'ilyas', 300, 1330, 1.0, t, { worry: 0.9, browRaise: 0.9, wide: 0.5, look: [0.8, 0] }, {});
  person(c, 'toktosun', 760, 1290, 1.05, t, { anger: 0.3, browRaise: 0.1, eyeOpen: 0.7, look: [-0.8, 0] }, { arms: (c2, P, who) => { arm(c2, P, who, -1, [-182, 455], { pose: 'open' }); arm(c2, P, who, 1, [-150, 200], { pose: 'point', inward: true }); } });
  c.save(); c.translate(900, 820); ellipse(c, 0, 0, 90, 90, '#f2c94c'); c.fillStyle = '#3a2a10'; c.font = '900 110px Montserrat'; c.textAlign = 'center'; c.fillText('2', 0, 40); c.restore();
  coverChrome(c, { num: 11, hook: 'ЭКИ ШАРТ!', note: null });
  post(c, t, { vignette: 0.4, tint: 'rgba(255,190,110,0.08)', grain: 0.04 });
}
window.drawCover = drawCover;
