// ===== Обложка 2-бөлүм: «БИРИНЧИ СҮЙҮҮСҮ?!» (формат — cover_common.js) =====
const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3;
  c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv2_bg'); roomBg(lx, t); lx.fillStyle = 'rgba(255,150,180,0.22)'; lx.fillRect(0, 0, W, H);
  drawBlurred(c, lc, 8);
  // Айдана — в шоке
  const PA = charAidana();
  const hA = charAidana({ t, mOpen: 0.5, ooh: 0.6, wide: 1, browRaise: 1, anger: 0.4, eyeOpen: 1, look: [0.5, 0] });
  drawChar2(c, 290, 1240, 1.12, bodyAidana, PA, hA, -0.05, {});
  // Апа — мечтательно, руки у груди
  const PP = charApa();
  const hP = charApa({ t, mOpen: 0.35, smile: 0.9, browRaise: 0.6, eyeOpen: 0.45, look: [0.3, -0.4], blush: 0.5 });
  drawChar2(c, 800, 1240, 1.12, bodyApa, PP, hP, 0.07, { front: (cc) => {
    arm(cc, PP, 'apa', -1, [-40, 190], { pose: 'open', hs: 1.0, drot: 0.6 }); arm(cc, PP, 'apa', 1, [40, 190], { pose: 'open', hs: 1.0, drot: -0.6 });
  } });
  const r = rng(21); c.fillStyle = '#ff6a8a'; for (let i = 0; i < 10; i++) { c.font = `${40 + r() * 30}px serif`; c.fillText('♥', 620 + r() * 400, 760 + r() * 300); }
  coverChrome(c, { num: 2, hook: 'БИРИНЧИ СҮЙҮҮСҮ?!', note: () => sakinahNote(c, W / 2, 1370, 880, 1) });
  post(c, t, { vignette: 0.35, tint: 'rgba(255,170,110,0.05)', grain: 0.04 });
}
window.drawCover = drawCover;
