// ===== «УБАДА» — 29-бөлүм: «Сот» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
function kadyrCall(x, t) {
  x.save(); cam(x, 540, 1060, 1.4);
  bgL(x, 'kc_bg', 9, aminaHome, t); night(x, 0.45);
  person(x, 'kadyr', 540, 1300, 1.0, t, { worry: 1, wide: 0.4, browRaise: 1, look: [0.3, 0.1] }, { arms: atEar });
  x.restore();
}
function sRecap(ctx, t, lt) { kadyrCall(ctx, t); recapChrome(ctx, lt, en('j00') + 0.6); }
// ---------- сот залы ----------
function bench(x) { x.fillStyle = '#4a3020'; x.fillRect(90, 820, 900, 560); x.fillStyle = '#5a3a24'; x.fillRect(70, 800, 940, 34); x.fillStyle = '#e8c070'; ellipse(x, 540, 900, 46, 46, '#c8a050'); }
function judgeBehind(x, t, o = {}) { person(x, 'judge', 540, 690, 0.8, t, Object.assign({ browRaise: 0.3, eyeOpen: 0.8, look: [0, 0.2] }, o), {}); bench(x); }
const arrested = (t) => t > st('j06') + 0.6;
function courtWide(x, t, lt) {
  const fx = focusX(t, { erlan: 700, ilyas: 420, zhol: 170 }, 540);
  const bk = easeOut(range(t, st('j03') - 1.4, st('j03') - 0.2));
  x.save(); cam(x, lerp(540, fx, 0.3), 1120, 1.0);
  bgL(x, 'ct_bg', 4, courtBg, t);
  judgeBehind(x, t);
  person(x, 'zhol', 170, 1560, 0.9, t, arrested(t) ? { worry: 1, wide: 0.6, browRaise: 1, look: [0.6, 0] } : { smile: t > st('j02') ? 0.5 : 0.2, eyeOpen: 0.6, look: [0.8, 0] }, {});
  person(x, 'ilyas', 430, 1580, 0.9, t, { worry: arrested(t) ? 0 : 0.7, smile: arrested(t) ? 0.7 : 0, look: [-0.6, 0] }, {});
  person(x, 'erlan', 690, 1580, 0.9, t, { worry: bk > 0 ? 0.2 : 0.9, smile: bk > 0.5 ? 0.5 : 0, look: bk > 0 ? [0.8, 0] : [-0.6, 0] }, { arms: gestR(t, st('j01'), en('j01'), [140, 230]) });
  if (bk > 0) person(x, 'bakyt', lerp(1400, 940, bk), 1570, 0.9, t, { worry: 0.6, tears: 0.2, browRaise: 0.6, look: [-0.8, 0] }, { arms: gestR(t, st('j03'), en('j04'), [-150, 220]) });
  else person(x, 'kadyr', 940, 1570, 0.9, t, { worry: 0.8, browRaise: 0.6, look: [-0.8, 0] }, {});
  x.restore();
}
function witness(x, t) {
  x.save(); cam(x, 600, 1040, 1.3);
  bgL(x, 'wt_bg', 8, courtBg, t);
  judgeBehind(x, t, { browRaise: 0.6 });
  person(x, 'bakyt', 760, 1500, 0.95, t, { worry: 0.6, tears: 0.3, browRaise: 0.6, look: [-0.6, 0] }, { arms: t > st('j04') + 4 ? prayHands : gestR(t, st('j04'), en('j04'), [-150, 220]) });
  x.restore();
}
const VID = (c, w, hh) => { c.fillStyle = '#1a1a22'; c.fillRect(0, 0, w, hh); oldPaper(c, w / 2, hh / 2, w * 0.82, hh * 0.6, 0.02, [['КАССА · 1999', -150, 34, '800 32px Montserrat'], ['Бакыт — 15 000 $', -40, 30], ['Жолдошбек — 15 000 $', 20, 30], ['Бардыгы: 30 000 $', 110, 32]], { bg: '#efe0b8', ink: '#3a2a20' }); c.fillStyle = '#e33'; ellipse(c, 60, 60, 14, 14, '#e33'); c.fillStyle = '#fff'; c.font = '700 26px Montserrat'; c.textAlign = 'left'; c.fillText('REC', 84, 70); };
function verdict(x, t, lt) {
  x.save(); cam(x, 420, 1100, 1.15);
  bgL(x, 'vd_bg', 6, courtBg, t);
  judgeBehind(x, t, { browRaise: 0.6, eyeOpen: 1 });
  person(x, 'zhol', 260, 1540, 0.95, t, { worry: 1, wide: 0.5, browRaise: 1, anger: 0.4, look: [0.6, -0.2] }, {});
  person(x, 'kadyr', 760, 1540, 0.95, t, { tears: 0.4, smile: 0.4, browRaise: 0.6, look: [-0.8, 0] }, { arms: t > en('j06') - 2 ? prayHands : null });
  x.restore();
  knockText(x, 540, 560, range(lt, 0.3, 1.4), 'ТАК!');
}
function friends(x, t) {
  const fx = focusX(t, { toktosun: 330, kadyr: 760 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.35), 1080, 1.3);
  bgL(x, 'fr_bg', 8, courtStreet, t);
  person(x, 'toktosun', 330, 1300, 1.0, t, { tears: 0.5, worry: 0.4, browRaise: 0.6, look: [0.8, 0] }, { arms: t < en('j07') ? heartHands : null });
  person(x, 'kadyr', 760, 1300, 1.0, t, { smile: 0.6, tears: 0.3, browRaise: 0.4, look: [-0.8, 0] }, { arms: gestR(t, st('j08'), en('j08'), [-150, 220]) });
  x.restore();
}
function grandmaShot(x, t) {
  const fx = focusX(t, { grandma: 300, ilyas: 760 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.35), 1080, 1.3);
  bgL(x, 'gm_bg', 8, grandmaRoom, t);
  person(x, 'grandma', 300, 1320, 0.9, t, { smile: 0.3, tears: 0.4, look: [0.8, 0] }, { arms: gestR(t, st('j09'), en('j09'), [150, 220]) });
  person(x, 'ilyas', 770, 1310, 1.0, t, { wide: t > st('j10') ? 0.8 : 0, worry: t > st('j10') ? 0.8 : 0.2, browRaise: t > st('j10') ? 1 : 0.4, look: [-0.8, 0] }, {});
  x.restore();
}
function sCourt(ctx, t, lt) {
  const a = st('j05') - 0.2, b = en('j05') + 1.2;
  if (t > a && t < b) { phoneCloseup(ctx, t, t - a, VID, charDos(), SHIRTC); return; }
  if (t > st('j04') - 0.2 && t < en('j04') + 0.2) { witness(ctx, t); return; }
  if (t >= b) { verdict(ctx, t, t - b); fadeIn(ctx, t - b, 0.3); return; }
  courtWide(ctx, t, lt); fadeIn(ctx, lt, 0.5); if (lt < 2.4) captionCard(ctx, 'Сот', lt, 2.4, 700);
}
function sAfter(ctx, t, lt) { friends(ctx, t); fadeIn(ctx, lt, 0.5); if (lt < 2.4) captionCard(ctx, 'Соттон кийин', lt, 2.4, 760); }
function sGrand(ctx, t, lt) { if (t > en('j10') + 0.15) { cliff(ctx, t, 'j29_fr', en('j10') + 0.15, grandmaShot, 700, H * 0.36); return; } grandmaShot(ctx, t); fadeIn(ctx, lt, 0.6); }
const S = [[0.0, sRecap], [en('j00') + 0.8, sCourt], [en('j06') + 0.4, sAfter], [en('j08') + 2.2, sGrand], [STUDIO, sStudio]];
const renderFrame = makeRender(S, { END, TITLE_AT: en('j00') + 0.9, cool: (t) => t < en('j00') + 0.8, subsY: (t) => t > st('j05') - 0.2 && t < en('j05') + 1.2 ? 1790 : (t > en('j00') + 0.8 && t < st('j04') - 0.2 ? 1840 : 1560) });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
