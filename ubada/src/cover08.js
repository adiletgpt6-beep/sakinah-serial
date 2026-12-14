const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); nightStreet(lx, t); drawBlurred(c, lc, 10);
  doorFrame(c, 640, 380, 900, 0, '#5a3a22');
  person(c, 'kadyr', 380, 1320, 1.05, t, { worry: 0.2, browRaise: 0.4, look: [0.9, -0.1] }, { arms: (q, P, who) => { arm(q, P, who, -1, [-182, 455], { pose: 'open' }); arm(q, P, who, 1, [300, 60], { pose: 'fist' }); } });
  coverChrome(c, { num: 8, hook: 'КАРЫЗДЫ МЕН ТӨЛӨЙМ!', hs: 72, note: () => { phone(c, W / 2 + 250, 1150, 0.42, t, 0.04, (q, w, hh) => admScreen(q, w, hh, { cy: 700, z: 1.0 })); } });
  post(c, t, { vignette: 0.4, tint: 'rgba(90,110,190,0.1)', grain: 0.04 });
}
window.drawCover = drawCover;
