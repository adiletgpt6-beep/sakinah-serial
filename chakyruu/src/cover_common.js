// ===== Единый формат обложек сериала «Чакыруу» =====
// Сверху: золотое «ЧАКЫРУУ» (y 410) + красная плашка «N-БӨЛҮМ» (y 540).
// Посередине: сцена серии (персонажи). Внизу: элемент-интрига (y ~1370) + жёлтый крючок-вопрос (y 1640).
// Всё важное — в зоне 3:4 (y 240–1680), чтобы не обрезалось в сетке профиля.
function coverChrome(c, o) {
  // лёгкая виньетка + затемнение сверху под заголовок
  c.fillStyle = lg(c, 0, 0, 0, 760, [[0, 'rgba(10,4,12,0.85)'], [1, 'rgba(10,4,12,0)']]); c.fillRect(0, 0, W, 760);
  c.fillStyle = lg(c, 0, 1300, 0, H, [[0, 'rgba(10,4,12,0)'], [1, 'rgba(10,4,12,0.9)']]); c.fillRect(0, 1300, W, H - 1300);
  // название сериала
  c.save(); c.translate(W / 2, 410);
  c.font = '900 150px Montserrat'; c.textAlign = 'center'; c.lineJoin = 'round';
  c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10; c.strokeStyle = '#3a0c10'; c.lineWidth = 20; c.strokeText('ЧАКЫРУУ', 0, 0); c.shadowColor = 'transparent';
  c.fillStyle = lg(c, 0, -110, 0, 10, [[0, '#fff2b0'], [0.5, '#f2c94c'], [1, '#c08a2a']]); c.fillText('ЧАКЫРУУ', 0, 0);
  c.restore();
  // номер серии — крупно
  c.save(); c.translate(W / 2, 540);
  c.fillStyle = '#c4213f'; c.beginPath(); c.roundRect(-230, -66, 460, 132, 66); c.fill(); c.strokeStyle = '#f2c94c'; c.lineWidth = 6; c.stroke();
  c.fillStyle = '#fff'; c.font = '900 76px Montserrat'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(`${o.num}-БӨЛҮМ`, 0, 6);
  c.restore();
  // уведомление-интрига
  if (o.note) o.note();
  // крючок
  strokeText(c, o.hook, W / 2, 1640, '900 84px Montserrat', '#ffd83a', '#2a0a0e', 16);
}
function strokeText(c, txt, x, y, font, fill, stroke, lw) {
  c.font = font; c.textAlign = 'center'; c.lineJoin = 'round';
  c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.strokeStyle = stroke; c.lineWidth = lw; c.strokeText(txt, x, y); c.shadowColor = 'transparent';
  c.fillStyle = fill; c.fillText(txt, x, y);
}
