// ===== «УБАДА» — 22-бөлүм: «Буйрутма» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const STUDIO = L('z1').start - 0.7, END = STUDIO + 10.4;
function erlanShock(x, t) {
  x.save(); cam(x, 540, 1080, 1.35);
  bgL(x, 'es_bg', 8, roomBg, t); night(x, 0.35);
  person(x, 'bakyt', 330, 1300, 1.0, t, { worry: 1, browRaise: 1, look: [0.8, 0] }, {});
  person(x, 'erlan', 770, 1300, 1.0, t, { worry: 1, wide: t < en('v00') ? 0.8 : 0.2, browRaise: 1, look: [-0.8, 0.2] }, {});
  x.restore();
}
function kadErlan(x, t, lt) {
  const kd = easeOut(range(lt, 0, 1.0));
  x.save(); cam(x, 600, 1080, 1.3);
  bgL(x, 'ke_bg', 8, roomBg, t); night(x, 0.3);
  person(x, 'erlan', 770, 1300, 1.0, t, { worry: 0.6, tears: 0.3, look: [-0.8, 0.1] }, {});
  person(x, 'kadyr', lerp(-100, 330, kd), 1300, 1.0, t, { browRaise: 0.4, look: [0.8, 0] }, { arms: gestR(t, st('v01'), en('v01'), [150, 230]) });
  x.restore();
}
function sRecap(ctx, t, lt) { if (t < en('v00') + 0.6) { erlanShock(ctx, t); recapChrome(ctx, lt, en('v00') + 0.6); return; } kadErlan(ctx, t, t - en('v00') - 0.6); fadeIn(ctx, t - en('v00') - 0.6); }
// ---------- студия: чыпкалар ----------
function adSegs() {
  const a = st('v03') - 0.2, b = st('v04') - 0.3, d = en('v04') + 1.0;
  return [
    [a, b, (c, w, hh, k) => { const per = k < 3.0; const m = admX(c, w, hh, { cy: 820, z: 1.15, cnt: [86, 204, 9], tabs: per ? [61, 55, 6] : [34, 31, 3], ring: per ? [440, 760, 760, 830, range(k, 0.7, 1.0)] : [190, 760, 610, 830, range(k, 3.3, 3.6)] }); if (m) { const [x1, y1] = m.p(...ADM.fPer), [x2, y2] = m.p(...ADM.fGen); tapFx(c, x1, y1, range(k, 0.3, 0.9)); tapFx(c, x2, y2, range(k, 3.0, 3.6)); } return m; },
      [[0.2, 'Жеке шилтеме', '#7a5ae8'], [3.0, 'Жалпы шилтеме', '#2a9a6a']]],
    [b, d, (c, w, hh, k) => { const m = admX(c, w, hh, { cy: lerp(820, 1000, easeInOut(range(k, 0.8, 1.6))), z: 1.15, cnt: [86, 204, 9], tabs: [95, 86, 9], c1: k > 0.9 ? { name: 'Эрмек байке', st: 'no', wish: 'Кечирип коюңуздар, командировкадамын.' } : undefined, hide2: k > 0.9 ? 1 : 0, ring: [600, 890, 780, 958, range(k, 0.6, 0.9)] }); if (m) { const [px, py] = m.p(...ADM.tNo); tapFx(c, px, py, range(k, 0.3, 0.9)); } return m; },
      [[0.2, '«Келишпейт» — бир баскыч', '#c35970']]],
  ];
}
const ORD = { title: 'Жаңы буйрутма', sub: 'Банкет', col: '#e2b84a', lines: ['Банкет — 300 конок.', 'Буйрутмачы:', 'Депутат Жолдошбек'], time: '18:20' };
function shock(x, t) { studioDuo(x, t, { z: 1.3, il: { worry: 1, wide: 0.6, browRaise: 1, smile: 0 }, ds: { worry: 1, wide: 0.9, browRaise: 1, smile: 0 } }); }
function sStud(ctx, t, lt) {
  if (adBlock(ctx, t, adSegs())) return;
  const a = st('v06') - 0.2, b = en('v06') + 0.3;
  if (t > a && t < b) { phoneCloseup(ctx, t, t - a, (c, w, hh) => msg2(c, w, hh, range(t - a, 0.3, 1.0), ORD), charDos(), SHIRTC); return; }
  if (t >= b) { cliff(ctx, t, 'd22_fr', en('v08') + 0.15, shock, 700, H * 0.38); return; }
  studioDuo(ctx, t, { il: { smile: t > st('v05') ? 0.7 : 0.3 } }); fadeIn(ctx, lt, 0.5); if (lt < 2.4) captionCard(ctx, 'Студия', lt, 2.4, 760);
}
const S = [[0.0, sRecap], [en('v01') + 2.2, sStud], [STUDIO, sStudio]];
const renderFrame = makeRender(S, { END, TITLE_AT: en('v00') + 0.7, cool: (t) => t < en('v01') + 2.2 || (t > st('v06') && t < STUDIO), subsY: (t) => inAd(t, adSegs()) || (t > st('v06') - 0.2 && t < en('v06') + 0.3) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
