// ===== Обложки «УБАДА»: тот же формат, что у «Чакыруу», своё название =====
function coverChrome(c, o) {
  c.fillStyle = lg(c, 0, 0, 0, 760, [[0, 'rgba(10,4,12,0.85)'], [1, 'rgba(10,4,12,0)']]); c.fillRect(0, 0, W, 760);
  c.fillStyle = lg(c, 0, 1300, 0, H, [[0, 'rgba(10,4,12,0)'], [1, 'rgba(10,4,12,0.9)']]); c.fillRect(0, 1300, W, H - 1300);
  c.save(); c.translate(W / 2, 410);
  c.font = '900 170px Montserrat'; c.textAlign = 'center'; c.lineJoin = 'round';
  c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10; c.strokeStyle = '#2a1206'; c.lineWidth = 20; c.strokeText('УБАДА', 0, 0); c.shadowColor = 'transparent';
  c.fillStyle = lg(c, 0, -120, 0, 10, [[0, '#fff4c8'], [0.5, '#f0c860'], [1, '#b8862a']]); c.fillText('УБАДА', 0, 0);
  c.restore();
  c.save(); c.translate(W / 2, 540);
  c.fillStyle = '#1f6a52'; c.beginPath(); c.roundRect(-230, -66, 460, 132, 66); c.fill(); c.strokeStyle = '#f2c94c'; c.lineWidth = 6; c.stroke();
  c.fillStyle = '#fff'; c.font = '900 76px Montserrat'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(`${o.num}-БӨЛҮМ`, 0, 6);
  c.restore();
  if (o.note) o.note();
  strokeText(c, o.hook, W / 2, 1640, `900 ${o.hs || 84}px Montserrat`, '#ffd83a', '#2a0a0e', 16);
}
