// ===== Обложка 8-бөлүм: «СЮРПРИЗ — ЧОҢ АПА!» =====
const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3;
  c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv8_bg'); nightRoom(lx, t); drawBlurred(c, lc, 8); hearts(c, t, 8, 3);
  const PZ = charAzamat();
  drawChar2(c, 290, 1260, 1.05, bodyAzamatTee, PZ, charAzamat({ t, mOpen: 0.4, smile: 1, browRaise: 0.6, eyeOpen: 0.9, look: [0.5, 0] }), -0.03, {});
  const PG = charChongApa();
  drawChar2(c, 740, 1250, 1.1, bodyChongApa, PG, charChongApa({ t, mOpen: 0.5, smile: 1, browRaise: 0.8, eyeOpen: 0.8, blush: 0.5 }), 0.03, { front: (cc) => arm(cc, PG, 'chongapa', 1, [240, -200], { pose: 'open', hs: 1.0, spread: 0.6 }) });
  coverChrome(c, { num: 8, hook: 'СЮРПРИЗ!', note: () => sakinahNote(c, W / 2, 1370, 880, 1) });
  post(c, t, { vignette: 0.35, tint: 'rgba(255,200,150,0.05)', grain: 0.04 });
}
window.drawCover = drawCover;
