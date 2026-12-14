const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); roomBg(lx, t); drawBlurred(c, lc, 10);
  person(c, 'kadyr', 270, 1290, 1.0, t, { anger: 0.9, wide: 0.4, browRaise: 0.3, mAdd: 0.3, look: [0.9, 0] }, { arms: (q, P, who) => { arm(q, P, who, -1, [-182, 455], { pose: 'open' }); arm(q, P, who, 1, [320, 160], { pose: 'point' }); } });
  person(c, 'toktosun', 810, 1300, 1.02, t, { anger: 0.9, wide: 0.4, mAdd: 0.3, look: [-0.9, 0] }, {});
  dastorkon(c, 1500, t);
  coverChrome(c, { num: 6, hook: 'БЕТ МАҢДАЙ!', note: () => { phone(c, W / 2, 1180, 0.42, t, 0.04, (q, w, hh) => envNameScreen(q, w, hh, 'Кадыр агай', 1, 420, 1.15)); } });
  post(c, t, { vignette: 0.4, tint: 'rgba(255,170,110,0.08)', grain: 0.04 });
}
window.drawCover = drawCover;
