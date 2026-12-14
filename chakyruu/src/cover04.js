// ===== Обложка 4-бөлүм: «ДАРЕК ӨЗГӨРДҮ?!» (формат — cover_common.js) =====
const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3;
  c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv4_bg'); roomBg(lx, t); lx.fillStyle = 'rgba(200,60,60,0.14)'; lx.fillRect(0, 0, W, H);
  drawBlurred(c, lc, 8);
  // разлетающиеся бумажные приглашения
  const r = rng(4);
  for (let i = 0; i < 12; i++) {
    const x = r() * W, y = 120 + r() * 900, rot = (r() - 0.5) * 1.6;
    c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = '#fbf4ee'; c.fillRect(-60, -40, 120, 80);
    c.strokeStyle = '#d8b0b8'; c.lineWidth = 3; c.strokeRect(-52, -32, 104, 64); c.fillStyle = '#c87a8a'; c.beginPath(); c.arc(0, 0, 10, 0, 7); c.fill(); c.restore();
  }
  // Апа — паника, руки вверх
  const PA = charApa();
  const hA = charApa({ t, mOpen: 0.7, ooh: 0.5, wide: 0.9, browRaise: 1, worry: 1, eyeOpen: 1, look: [0.3, 0] });
  drawChar2(c, 300, 1250, 1.1, bodyApa, PA, hA, -0.04, { front: (cc) => {
    arm(cc, PA, 'apa', -1, [-240, -250], { pose: 'open', hs: 1.0, spread: 0.6 }); arm(cc, PA, 'apa', 1, [240, -250], { pose: 'open', hs: 1.0, spread: 0.6 });
  } });
  // Дос — спокоен, с телефоном
  const PD = charDos();
  const hD = charDos({ t, mOpen: 0.15, smile: 0.9, browRaise: 0.4, eyeOpen: 0.9, look: [-0.4, 0] });
  drawChar2(c, 800, 1250, 1.1, bodyDos, PD, hD, 0.03, { front: (cc) => phoneInHand(cc, PD, 'dos') });
  coverChrome(c, { num: 4, hook: 'ДАРЕК ӨЗГӨРДҮ?!', note: () => sakinahNote(c, W / 2, 1370, 880, 1) });
  post(c, t, { vignette: 0.35, tint: 'rgba(255,170,110,0.05)', grain: 0.04 });
}
window.drawCover = drawCover;
