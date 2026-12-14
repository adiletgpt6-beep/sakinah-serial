const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); grandmaRoom(lx, t); drawBlurred(c, lc, 10);
  person(c, 'kadyr', 200, 1280, 1.0, t, { wide: 0.7, browRaise: 1, worry: 0.7, look: [0.8, 0] }, {});
  grandmaInBed(c, t, 700, 1320, 1.0, { worry: 0.6, look: [-0.5, 0.1], eyeOpen: 0.8, mAdd: 0.3 }, {});
  person(c, 'ilyas', 420, 1380, 1.0, t, { wide: 1, browRaise: 1, worry: 1, look: [0.6, 0], mAdd: 0.3 }, {});
  coverChrome(c, { num: 2, hook: 'АКЧАНЫ КИМ АЛГАН?!', hs: 74, note: () => { c.save(); c.textAlign = 'center'; c.font = '900 120px Montserrat'; c.lineJoin = 'round'; c.strokeStyle = '#0a2a10'; c.lineWidth = 18; c.strokeText('$30 000', W / 2, 1420); c.fillStyle = '#9fe08a'; c.fillText('$30 000', W / 2, 1420); c.restore(); } });
  post(c, t, { vignette: 0.4, tint: 'rgba(255,170,110,0.08)', grain: 0.04 });
}
window.drawCover = drawCover;
