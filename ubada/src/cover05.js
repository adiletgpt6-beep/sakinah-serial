const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); grandmaRoom(lx, t); drawBlurred(c, lc, 10);
  grandmaInBed(c, t, 760, 1300, 1.0, { worry: 1, eyeOpen: 0.6, browRaise: 0.8, look: [-0.7, 0.1] }, { rot: 0.06, talk: 0 });
  person(c, 'ilyas', 370, 1360, 1.08, t, { wide: 0.8, browRaise: 1, worry: 0.9, mAdd: 0.3, look: [0.7, 0.1] }, {});
  coverChrome(c, { num: 5, hook: 'ЧОҢ АПА БААРЫН КӨРГӨН!', hs: 64 });
  post(c, t, { vignette: 0.4, tint: 'rgba(255,170,110,0.08)', grain: 0.04 });
}
window.drawCover = drawCover;
