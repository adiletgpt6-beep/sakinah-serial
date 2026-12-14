const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); hospitalBg(lx, t); drawBlurred(c, lc, 10);
  person(c, 'kadyr', 180, 1290, 0.95, t, { worry: 0.3, browRaise: 0.4, look: [0.8, 0.1] }, {});
  person(c, 'toktosun', 900, 1290, 0.95, t, { worry: 0.3, browRaise: 0.3, look: [-0.8, 0.1] }, {});
  patientInBed(c, t, 'bakyt', 540, 1480, 0.85, { worry: 0.9, eyeOpen: 0.5, tears: 0.6, browRaise: 0.9, look: [0, 0.1] });
  coverChrome(c, { num: 15, hook: 'КЕЧИРГИЛЕ...', note: null });
  post(c, t, { vignette: 0.4, tint: 'rgba(120,170,200,0.08)', grain: 0.04 });
}
window.drawCover = drawCover;
