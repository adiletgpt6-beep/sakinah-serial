// обложка 1-бөлүм: ночь, Апа в шоке, телефон с ответом «?»
const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
function drawCover() {
  const c = ctx, t = 1.3; c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv_bg'); homeNight(lx, t, 0.55); drawBlurred(c, lc, 10);
  c.save(); cam(c, 540, 1150, 1.25);
  person(c, 'apa', 300, 1330, 1.0, t, { worry: 1, wide: 0.9, browRaise: 1, tears: 0.4, look: [0.8, 0.2] }, {});
  person(c, 'meerim', 820, 1330, 0.95, t, { worry: 0.8, wide: 0.5, browRaise: 0.8, look: [-0.8, 0.1] }, { arms: phoneArm([90, 150]) });
  c.restore();
  // большой телефон с анонимным ответом
  c.save(); c.translate(0, 0);
  phone(c, 560, 1200, 0.62, t, 0.06, (p, w, hh) => { const m = admX(p, w, hh, { cy: 1180, z: 1.4, cnt: [137, 281, 9], tabs: [146, 137, 9], c1: { name: '?', st: 'yes', wish: 'Он эки жыл күттүм. Тойдо баарын айтам.' }, hide2: 1 }); cardMeta(p, w, hh, m, { badge: 'gen', time: '13.12.2026, 02:47' }); p.fillStyle = 'rgba(120,0,20,0.12)'; p.fillRect(0, 0, w, hh); });
  c.restore();
  glow(c, 560, 1200, 420, 'rgba(255,60,90,0.18)');
  // название
  c.fillStyle = lg(c, 0, 0, 0, 640, [[0, 'rgba(10,6,24,0.95)'], [1, 'rgba(10,6,24,0)']]); c.fillRect(0, 0, W, 640);
  c.textAlign = 'center'; c.lineJoin = 'round'; c.font = '900 150px Montserrat'; c.strokeStyle = '#0a0618'; c.lineWidth = 20;
  ['АТЫ ЖОК', 'КОНОК'].forEach((s, i) => { c.strokeText(s, 540, 210 + i * 148); c.fillStyle = lg(c, 0, 90 + i * 148, 0, 220 + i * 148, [[0, '#ffffff'], [1, '#c8b0ff']]); c.fillText(s, 540, 210 + i * 148); });
  c.font = '900 64px Montserrat'; c.lineWidth = 12; c.strokeText('1-бөлүм', 540, 470); c.fillStyle = '#ffd84a'; c.fillText('1-бөлүм', 540, 470);
  // крючок
  c.save(); c.translate(540, 1720); c.rotate(-0.03); c.fillStyle = '#e0245e'; c.beginPath(); c.roundRect(-430, -80, 860, 150, 30); c.fill();
  c.fillStyle = '#fff'; c.font = '900 76px Montserrat'; c.fillText('БУЛ КОНОК КИМ?', 0, 24); c.restore();
  post(c, t, { vignette: 0.45, tint: 'rgba(90,110,190,0.08)', grain: 0.04 });
}
window.drawCover = drawCover;
