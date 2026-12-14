const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); hospitalBg(lx, t); drawBlurred(c, lc, 10);
  grandmaInBed(c, t, 540, 1500, 1.0, { eyeOpen: 0.1 });
  person(c, 'ilyas', 190, 1290, 0.95, t, { worry: 0.8, tears: 0.5, browRaise: 0.8, look: [0.8, 0.2] }, { arms: prayHands });
  person(c, 'amina', 900, 1300, 0.9, t, { worry: 0.7, tears: 0.4, look: [-0.8, 0.2] }, { arms: prayHands });
  coverChrome(c, { num: 16, hook: 'ДУБА КЫЛГЫЛА...', note: null });
  post(c, t, { vignette: 0.4, tint: 'rgba(150,90,220,0.06)', grain: 0.04 });
}
window.drawCover = drawCover;
