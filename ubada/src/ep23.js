// ===== «УБАДА» — 23-бөлүм: «Харам акча» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
function shock(x, t) { studioDuo(x, t, { z: 1.3, il: { worry: 1, wide: 0.5, browRaise: 1, smile: 0 }, ds: { worry: 1, wide: t < en('w00') ? 0.9 : 0.2, browRaise: 1, smile: 0 } }); }
function sRecap(ctx, t, lt) { shock(ctx, t); recapChrome(ctx, lt, en('w00') + 0.8); }
function sStud(ctx, t, lt) { studioDuo(ctx, t, { z: 1.22, il: { smile: 0, worry: 0.5, anger: 0.2 }, ds: { smile: 0, worry: 0.4, anger: t > st('w02') ? 0.3 : 0 } }); fadeIn(ctx, lt); }
// ---------- үй: Кадырдын кеңеши ----------
function home(x, t) {
  const fx = focusX(t, { kadyr: 220, ilyas: 560, amina: 900 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.4), 1090, 1.15);
  bgL(x, 'hm_bg', 6, aminaHome, t);
  person(x, 'kadyr', 220, 1300, 0.95, t, { browRaise: 0.4, look: [0.8, 0] }, { arms: gestR(t, st('w03'), en('w03'), [150, 220]) });
  person(x, 'ilyas', 560, 1310, 0.98, t, { worry: t < st('w05') ? 0.4 : 0, smile: t > st('w05') ? 0.3 : 0, look: t > st('w04') && t < st('w05') ? [0.8, 0] : [-0.8, 0] }, {});
  person(x, 'amina', 900, 1310, 0.92, t, { smile: 0.25, look: [-0.8, 0] }, {});
  x.restore();
}
function sHome(ctx, t, lt) {
  const a = st('w06') - 0.3, b = en('w06') + 1.0;
  if (t > a && t < b) { phoneCloseup(ctx, t, t - a, (c, w, hh) => msg2(c, w, hh, 1, { title: 'Жаңы буйрутма', sub: 'Банкет', col: '#e2b84a', lines: ['Тилекке каршы,', 'кабыл ала албайбыз.', '✓✓ Жөнөтүлдү'], time: '19:02' }), charDos(), SHIRTC); return; }
  home(ctx, t); fadeIn(ctx, lt);
}
// ---------- түн: чакыруу кагаз ----------
function nightDoor(x, t, lt) {
  const knock = t > st('w07') - 1.8 && t < st('w07') - 0.2;
  x.save(); cam(x, 540, 1080, 1.15);
  bgL(x, 'nd_bg', 6, aminaHome, t); night(x, 0.45);
  person(x, 'ilyas', 420, 1310, 1.0, t, { worry: 0.6, browRaise: 0.8, look: [0.8, 0] }, {});
  person(x, 'amina', 820, 1310, 0.92, t, { worry: 0.6, look: [-0.6, 0] }, {});
  x.restore();
  if (knock) knockText(x, 880, 700, range(t, st('w07') - 1.8, st('w07') - 0.6), 'ТУК-ТУК!');
}
function paperClose(x, t, lt) {
  x.save(); cam(x, 540, 1000, 1.0 + lt * 0.01);
  bgL(x, 'pc_bg', 14, aminaHome, t); night(x, 0.5);
  oldPaper(x, 540, 860, 760, 900, -0.02, [['ЧАКЫРУУ КАГАЗ', -320, 48, '900 46px Montserrat'], ['Ильяс Кадыров', -200, 44], ['Стамбулдагы компаниядан', -90, 40], ['акча уурдаган деген', -30, 40], ['арыз боюнча', 30, 40], ['эртең саат 10:00дө', 120, 40], ['тергөөчүгө келиңиз.', 180, 40], ['ТЕРГӨӨ БӨЛҮМҮ', 320, 34, '800 32px Montserrat']], { bg: '#f6f2ea', ink: '#2a2a3a' });
  x.save(); x.translate(760, 1180); x.rotate(-0.3); x.strokeStyle = 'rgba(40,60,160,0.7)'; x.lineWidth = 8; x.beginPath(); x.arc(0, 0, 90, 0, 7); x.stroke(); x.restore();
  x.restore();
}
function finalShot(x, t) {
  x.save(); cam(x, 540, 1080, 1.35);
  bgL(x, 'fs_bg', 8, aminaHome, t); night(x, 0.45);
  person(x, 'ilyas', 380, 1300, 1.0, t, { anger: t > st('w10') + 1 ? 0.5 : 0.1, worry: 0.4, eyeOpen: t > st('w10') + 1 ? 0.7 : 1, browRaise: 0.4, look: [0.3, 0] }, { arms: (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, [80, 240], { pose: 'fist', inward: true }); } });
  person(x, 'amina', 800, 1310, 0.95, t, { worry: 0.9, tears: 0.3, look: [-0.8, 0] }, {});
  x.restore();
}
function sNight(ctx, t, lt) {
  if (t > st('w08') - 0.3 && t < en('w08') + 0.2) { paperClose(ctx, t, t - st('w08')); return; }
  if (t >= en('w08') + 0.2) { cliff(ctx, t, 'w23_fr', en('w10') + 0.15, finalShot, 420, H * 0.38); return; }
  nightDoor(ctx, t, lt); fadeIn(ctx, lt, 0.6);
}
const S = [[0.0, sRecap], [en('w00') + 0.8, sStud], [en('w02') + 2.2, sHome], [en('w06') + 1.0, sNight], [STUDIO, sStudio]];
const renderFrame = makeRender(S, { END, TITLE_AT: en('w00') + 0.9, cool: (t) => t < en('w00') + 0.8 || (t > en('w06') + 1.0 && t < STUDIO), subsY: (t) => (t > st('w06') - 0.3 && t < en('w06') + 1.0) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
