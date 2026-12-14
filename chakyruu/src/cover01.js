// ===== Обложка рилса: «ЧАКЫРУУ · 1-бөлүм · Айпери деген ким?!» =====
// Важное — в центральной зоне 3:4 (y 240–1680), чтобы не обрезалось в сетке профиля.
function strokeText(c, txt, x, y, font, fill, stroke, lw) {
  c.font = font; c.textAlign = 'center'; c.lineJoin = 'round';
  c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.strokeStyle = stroke; c.lineWidth = lw; c.strokeText(txt, x, y); c.shadowColor = 'transparent';
  c.fillStyle = fill; c.fillText(txt, x, y);
}
function drawCover() {
  const c = ctx, t = 1.3;
  c.setTransform(1, 0, 0, 1, 0, 0);
  // фон: слева тёплая дверь (Айдана), справа ночь (Азамат)
  const [lc, lx] = layer('cv_bg'); nightRoom(lx, t);
  lx.fillStyle = '#e8b870'; lx.beginPath(); lx.moveTo(0, 0); lx.lineTo(560, 0); lx.lineTo(420, H); lx.lineTo(0, H); lx.fill();
  glow(lx, 260, 900, 700, 'rgba(255,200,120,0.7)');
  drawBlurred(c, lc, 6);
  // Айдана — злая, руки скрещены
  const PA = charAidana();
  const hA = charAidana({ t, mOpen: 0.12, anger: 0.9, smile: -0.4, eyeOpen: 0.72, look: [0.45, 0.05], rim: { x: 1, y: -0.2, c: 'rgba(255,200,120,0.9)' } });
  drawChar2(c, 300, 1230, 1.12, bodyAidana, PA, hA, -0.04, { front: (cc) => {
    arm(cc, PA, 'aidana', 1, [-70, 300], { el: [178, 330], pose: 'fist', hs: 0.9, rot: -1.75 });
    arm(cc, PA, 'aidana', -1, [80, 270], { el: [-176, 300], pose: 'fist', hs: 0.9, rot: 1.75 });
  } });
  // Азамат — в шоке, с телефоном
  const PZ = charAzamat();
  const hZ = charAzamat({ t, mOpen: 0.45, ooh: 0.7, wide: 1, browRaise: 1, worry: 0.8, eyeOpen: 1, sweat: true, look: [-0.5, 0.1] });
  drawChar2(c, 790, 1215, 1.12, bodyAzamat, PZ, hZ, 0.05, { arms: (cc) => {
    arm(cc, PZ, 'azamat', 1, [175, 430], { pose: 'fist' });
  }, front: (cc) => {
    arm(cc, PZ, 'azamat', -1, [-60, 330], { pose: 'none', inward: true });
    cc.save(); cc.translate(-70, 200); cc.rotate(-0.12);
    phone(cc, 0, 0, 0.3, 0, 0, (q, w, hh) => { q.fillStyle = lg(q, 0, 0, 0, hh, [[0, '#4a7ad0'], [1, '#18284a']]); q.beginPath(); q.roundRect(0, 0, w, hh, 40); q.fill(); });
    cc.restore();
    handF(cc, -76, 330, 1.0, PZ, -0.1, 'phone', 1);
  } });
  c.save(); c.globalCompositeOperation = 'screen'; glow(c, 720, 1180, 420, 'rgba(120,170,255,0.45)'); c.restore();
  coverChrome(c, { num: 1, hook: 'АЙПЕРИ ДЕГЕН КИМ?!', note: () => sakinahNote(c, W / 2, 1370, 880, 1) });
  post(c, t, { vignette: 0.35, tint: 'rgba(255,170,110,0.05)', grain: 0.04 });
}
window.drawCover = drawCover;
