// ===== «УБАДА» — 21-бөлүм: «Экинчи чындык» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
function bakytAside(x, t, lt) {
  x.save(); cam(x, 540, 1080, 1.35);
  bgL(x, 'ba_bg', 9, weddingHall, t); x.fillStyle = 'rgba(30,20,40,0.35)'; x.fillRect(0, 0, W, H);
  person(x, 'kadyr', 320, 1300, 1.0, t, { worry: 0.6, wide: 0.5, browRaise: 0.8, look: [0.8, 0] }, {});
  person(x, 'bakyt', 760, 1300, 1.0, t, { worry: 0.9, eyeOpen: 0.6, browRaise: 0.6, look: [-0.8, 0.1] }, {});
  x.restore();
}
function sRecap(ctx, t, lt) { bakytAside(ctx, t, lt); recapChrome(ctx, lt, en('u00') + 1.2); }
// ---------- бөлмө: Жолдошбек ким? ----------
const XR = { kadyr: 170, bakyt: 420, toktosun: 680, ilyas: 920 };
function room(x, t) {
  const fx = focusX(t, XR, 540);
  x.save(); cam(x, lerp(540, fx, 0.4), 1090, 1.12);
  bgL(x, 'rm_bg', 6, roomBg, t);
  person(x, 'kadyr', 170, 1300, 0.9, t, { anger: t > st('u02') && t < st('u05') ? 0.4 : 0, worry: 0.5, browRaise: 0.6, look: [0.8, 0] }, {});
  person(x, 'bakyt', 420, 1310, 0.9, t, { worry: 0.9, eyeOpen: 0.55, tears: 0.3, look: t > st('u02') ? [-0.6, 0.2] : [-0.8, 0] }, {});
  person(x, 'toktosun', 680, 1300, 0.9, t, { wide: t > st('u04') - 0.3 && t < en('u04') ? 0.8 : 0, worry: 0.6, browRaise: 0.7, look: [-0.8, 0] }, { arms: gestR(t, st('u04'), en('u04'), [150, 200]) });
  person(x, 'ilyas', 920, 1310, 0.92, t, { anger: t > st('u05') && t < en('u05') ? 0.2 : 0, browRaise: 0.5, look: [-0.8, 0] }, { arms: gestR(t, st('u05'), en('u05'), [-150, 230]) });
  x.restore();
}
// телевизор: депутат
function tvZhol(x, t, lt) {
  x.save(); cam(x, 540, 980, 1.0 + lt * 0.02);
  bgL(x, 'tv_bg', 12, roomBg, t); x.fillStyle = 'rgba(20,16,30,0.5)'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#121218'; x.beginPath(); x.roundRect(90, 520, 900, 620, 30); x.fill();
  x.save(); x.beginPath(); x.rect(120, 550, 840, 560); x.clip();
  x.fillStyle = lg(x, 0, 550, 0, 1110, [[0, '#2a4a8a'], [1, '#1a2a5a']]); x.fillRect(120, 550, 840, 560);
  x.fillStyle = '#e8112d'; x.fillRect(700, 600, 200, 130); ellipse(x, 800, 665, 34, 34, '#ffd200');
  person(x, 'zhol', 440, 990, 0.95, t, { smile: 0.4, eyeOpen: 0.6, look: [0.2, 0] }, { arms: gestR(t, 0, 99, [120, 220]) });
  x.fillStyle = '#e8323c'; x.fillRect(120, 1010, 840, 100); x.fillStyle = '#fff'; x.font = '900 44px Montserrat'; x.textAlign = 'left'; x.fillText('ДЕПУТАТ ЖОЛДОШБЕК', 150, 1075);
  x.restore();
  x.restore();
}
function sRoom(ctx, t, lt) { if (t > st('u03') - 0.3 && t < en('u03') + 0.3) { tvZhol(ctx, t, t - st('u03')); return; } room(ctx, t); fadeIn(ctx, lt); }
// ---------- чоң апа ----------
function gm(x, t) {
  const fx = focusX(t, { grandma: 300, amina: 780 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.4), 1080, 1.18);
  bgL(x, 'gm_bg', 6, grandmaRoom, t);
  person(x, 'grandma', 300, 1310, 0.95, t, { worry: 0.7, browRaise: 0.6, look: [0.8, 0] }, { arms: cane });
  person(x, 'amina', 780, 1310, 0.95, t, { smile: t > st('u07') ? 0.3 : 0, worry: 0.3, look: [-0.8, 0] }, {});
  x.restore();
}
const MSG = { title: 'Белгисиз номер', col: '#3a3a44', lines: ['Оозуңду жап, Бакыт.', 'Болбосо уулуң жооп берет.', '— Ж.'], time: '22:41' };
function erlanShock(x, t) {
  x.save(); cam(x, 540, 1080, 1.35);
  bgL(x, 'es_bg', 8, roomBg, t); night(x, 0.35);
  person(x, 'bakyt', 330, 1300, 1.0, t, { worry: 1, wide: 0.5, browRaise: 1, look: [0.8, 0] }, { arms: phoneArm([90, 170]) });
  person(x, 'erlan', 770, 1300, 1.0, t, { worry: 1, wide: 0.8, browRaise: 1, look: [-0.8, 0.2] }, {});
  x.restore();
}
function sGm(ctx, t, lt) {
  const a = st('u08') - 0.3, b = en('u08') + 0.3;
  if (t > a && t < b) { phoneCloseup(ctx, t, t - a, (c, w, hh) => msg2(c, w, hh, range(t - a, 0.3, 1.0), MSG), charBakyt(), '#b08a4a'); night(ctx, 0.25); return; }
  if (t >= b) { cliff(ctx, t, 'e21_fr', en('u09') + 0.15, erlanShock, 700, H * 0.38); return; }
  gm(ctx, t); fadeIn(ctx, lt);
}
const S = [[0.0, sRecap], [en('u00') + 1.2, sRoom], [en('u05') + 2.2, sGm], [STUDIO, sStudio]];
const renderFrame = makeRender(S, { END, TITLE_AT: en('u00') + 1.3, cool: (t) => t < en('u00') + 1.2 || (t > st('u08') - 0.3 && t < STUDIO), subsY: (t) => t > st('u08') - 0.3 && t < en('u08') + 0.3 ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
