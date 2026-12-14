// ===== Обложки «УБАДА» — 2-стиль: фиолет + бирюза + малина (1-сезондун бардык 30 бөлүмү) =====
function coverChrome(c, o) {
  // түс градациясы: көлөкөлөр — фиолет, жарык — бирюза
  c.save(); c.globalCompositeOperation = 'soft-light'; c.globalAlpha = 0.55; c.fillStyle = lg(c, 0, 600, 0, H, [[0, '#b06aff'], [0.6, '#ff8ac0'], [1, '#3a1060']]); c.fillRect(0, 0, W, H); c.restore();
  c.fillStyle = lg(c, 0, 1350, 0, H, [[0, 'rgba(36,16,78,0)'], [1, 'rgba(36,16,78,0.85)']]); c.fillRect(0, 1350, W, H - 1350);
  // үстүңкү толкундуу тилке
  c.save(); c.beginPath(); c.moveTo(0, 0); c.lineTo(W, 0); c.lineTo(W, 610);
  for (let x = W; x >= 0; x -= 20) c.lineTo(x, 640 + Math.sin(x / 120) * 22);
  c.closePath(); c.fillStyle = lg(c, 0, 0, 0, 660, [[0, '#24104e'], [0.7, '#4a1f86'], [1, '#6a2aa6']]); c.fill();
  c.strokeStyle = '#35e0e6'; c.lineWidth = 8; c.beginPath(); for (let x = 0; x <= W; x += 20) c.lineTo(x, 640 + Math.sin(x / 120) * 22); c.stroke();
  const r = rng(7); c.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 40; i++) { const s = 1 + r() * 3; c.fillRect(r() * W, r() * 560, s, s); }
  c.restore();
  // аталышы: ак + бирюза 3D көлөкө
  c.save(); c.translate(W / 2, 360); c.font = '900 176px Montserrat'; c.textAlign = 'center'; c.lineJoin = 'round';
  for (let i = 12; i > 0; i -= 2) { c.fillStyle = i > 6 ? '#12807f' : '#35e0e6'; c.fillText('УБАДА', i, i); }
  c.fillStyle = lg(c, 0, -130, 0, 10, [[0, '#ffffff'], [1, '#e4dcff']]); c.fillText('УБАДА', 0, 0);
  c.restore();
  // бөлүмдүн номери
  c.save(); c.translate(W / 2, 505);
  c.fillStyle = '#35e0e6'; c.beginPath(); c.roundRect(-220, -60, 440, 120, 22); c.fill();
  c.fillStyle = '#24104e'; c.font = '900 72px Montserrat'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(`${o.num}-БӨЛҮМ`, 0, 6);
  c.restore();
  if (o.note) o.note();
  // илгич: малина плашка
  c.save(); let fs = o.hs || 80; c.font = `900 ${fs}px Montserrat`; while (c.measureText(o.hook).width > W - 160) { fs -= 2; c.font = `900 ${fs}px Montserrat`; }
  const tw = c.measureText(o.hook).width, bw = tw + 90, bh = fs + 70;
  c.translate(W / 2, 1630); c.rotate(-0.025);
  c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 30; c.shadowOffsetY = 10; c.fillStyle = '#ff2f86'; c.beginPath(); c.roundRect(-bw / 2, -bh / 2, bw, bh, 26); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = '#ffffff'; c.lineWidth = 6; c.stroke();
  c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.hook, 0, 6);
  c.restore();
}
