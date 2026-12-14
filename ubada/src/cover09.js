const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); nightStreet(lx, t); drawBlurred(c, lc, 10);
  person(c, 'kadyr', 330, 1300, 1.05, t, { smile: 0.4, tears: 0.3, look: [0.9, 0] }, { arms: (q, P, who) => { arm(q, P, who, -1, [-182, 455], { pose: 'open' }); arm(q, P, who, 1, [220, 260], { pose: 'open' }); } });
  person(c, 'toktosun', 760, 1310, 1.05, t, { smile: 0.3, worry: 0.8, tears: 0.6, look: [-0.9, 0] }, { arms: (q, P, who) => { arm(q, P, who, -1, [-182, 455], { pose: 'open' }); arm(q, P, who, 1, [-200, 260], { pose: 'open', inward: true }); } });
  coverChrome(c, { num: 9, hook: 'КЕЧИР, ДОСУМ...', note: null });
  post(c, t, { vignette: 0.4, tint: 'rgba(90,110,190,0.1)', grain: 0.04 });
}
window.drawCover = drawCover;
