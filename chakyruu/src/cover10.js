// ===== Обложка 10-бөлүм (финал): «ТОЙ!» =====
const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3;
  c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv10_bg'); toyHall(lx, t); drawBlurred(c, lc, 6); confetti(c, t, 60, 5); hearts(c, t, 10, 8);
  const PZ = charAzamat();
  drawChar2(c, 360, 1250, 1.1, bodyAzamat, PZ, charAzamat({ t, mOpen: 0.3, smile: 1, browRaise: 0.5, eyeOpen: 0.9, look: [0.6, 0], blush: 0.3 }), 0.05, {});
  const PB = charBride();
  drawChar2(c, 730, 1260, 1.08, bodyBride, PB, charBride({ t, mOpen: 0.3, smile: 1, browRaise: 0.5, eyeOpen: 0.9, look: [-0.6, 0], blush: 0.6 }), -0.05, {});
  coverChrome(c, { num: 10, hook: 'ТОЙ! ФИНАЛ', note: () => sakinahNote(c, W / 2, 1370, 880, 1) });
  post(c, t, { vignette: 0.3, tint: 'rgba(255,210,160,0.05)', grain: 0.04 });
}
window.drawCover = drawCover;
