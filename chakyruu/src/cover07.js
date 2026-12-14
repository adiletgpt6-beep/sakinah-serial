// ===== Обложка 7-бөлүм: «ТУК-ТУК! КИМ?!» =====
const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3;
  c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv7_bg'); nightRoom(lx, t); drawBlurred(c, lc, 8);
  const PI = charAidana();
  drawChar2(c, 330, 1250, 1.1, bodyAidanaHome, PI, charAidana({ t, mOpen: 0.5, ooh: 0.6, wide: 0.9, browRaise: 1, worry: 0.6, eyeOpen: 1, look: [0.7, 0] }), -0.03, {});
  const PA = charApa();
  drawChar2(c, 760, 1260, 1.05, bodyApa, PA, charApa({ t, mOpen: 0.4, ooh: 0.7, wide: 0.9, browRaise: 1, worry: 1, eyeOpen: 1, look: [0.6, 0] }), 0.03, {});
  knockText(c, 300, 740, 0.5); knockText(c, 780, 860, 0.5);
  coverChrome(c, { num: 7, hook: 'ТУК-ТУК! КИМ?!', note: () => sakinahNote(c, W / 2, 1370, 880, 1) });
  post(c, t, { vignette: 0.4, tint: 'rgba(90,110,200,0.08)', grain: 0.04 });
}
window.drawCover = drawCover;
