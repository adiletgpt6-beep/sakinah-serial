// ===== «УБАДА» — 2-бөлүм: «Отуз миң доллар» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const END = 105.78, STUDIO = 95.38;

function bgL(x, name, blur, draw, t) { const [c, y] = layer(name); draw(y, t); drawBlurred(x, c, blur); }

// ---------- дарыкана: Токтосун + Ильяс (recap и продолжение) ----------
function pharmacyThree(x, t, lt, phase) {
  // phase: 'recap' | 'talk'
  const angry = phase === 'talk' && lt > 4.9, leave = phase === 'talk' ? easeInOut(range(lt, 11.0, 13.0)) : 0;
  const fx = phase === 'recap' ? 700 : focusX(t, { ilyas: 360, toktosun: 760, amina: 560 }, 700);
  x.save(); cam(x, fx, H * 0.47, phase === 'recap' ? 1.1 + lt * 0.02 : 1.12);
  bgL(x, 'pt_bg', 7, pharmacyBg, t);
  person(x, 'aminaCoat', 560 + leave * 700, 1180, 0.95, t, { worry: 0.8, look: angry ? [0, 0.9] : [0.6, 0.2], eyeOpen: angry ? 0.55 : undefined, browRaise: 0.6 }, {});
  counter(x, 1400);
  person(x, 'toktosun', 840 + leave * 600, 1300, 1.08, t, { wide: phase === 'recap' && lt > 2.4 ? 1 : 0, browRaise: phase === 'recap' ? 0.9 : 0, anger: angry || phase === 'talk' ? 0.9 : 0, look: [-1, 0] }, {
    arms: (c, P, who) => { relaxArmL2(c, P, who); const pt = phase === 'talk' && lt > 5.2 && lt < 9.6; arm(c, P, who, 1, pt ? [-60, 140] : [182, 455], { pose: pt ? 'point' : 'fist', inward: pt }); } });
  person(x, 'ilyas', 220, 1330, 1.05, t, { worry: 0.7, browRaise: 0.6, smile: phase === 'talk' && lt < 4.5 ? 0.3 : 0, look: [lerp(0.8, 0.5, leave), 0] }, {
    arms: (c, P, who) => { const hc = phase === 'talk' && lt > 0.5 && lt < 4.8; relaxArmL2(c, P, who); arm(c, P, who, 1, hc ? [40, 200] : [182, 455], { pose: hc ? 'open' : 'open', inward: hc }); } });
  x.restore();
}
function relaxArmL2(c, P, who) { arm(c, P, who, -1, [-182, 455], { pose: 'open', hs: 0.95 }); }
function sRecap(ctx, t, lt) { pharmacyThree(ctx, t, lt, 'recap'); recapChrome(ctx, lt, 5.6); }
function sConfront(ctx, t, lt) { pharmacyThree(ctx, t, lt, 'talk'); }

// ---------- үйдө: Гүлнара, Амина, Токтосун ----------
function erlanCard(ctx, k) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(W / 2, 520); const s = easeOut(k); ctx.scale(s, s); ctx.rotate(0.03);
  ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 30; ctx.fillStyle = '#fbf7f0'; ctx.fillRect(-190, -230, 380, 440); ctx.shadowColor = 'transparent';
  ctx.save(); ctx.beginPath(); ctx.rect(-160, -200, 320, 320); ctx.clip(); ctx.fillStyle = lg(ctx, 0, -200, 0, 120, [[0, '#9fd0f4'], [1, '#e8f2fa']]); ctx.fillRect(-160, -200, 320, 320);
  const P = charErlan(); ctx.save(); ctx.translate(0, -10); ctx.scale(0.8, 0.8); bodyErlan(ctx, P); ctx.restore();
  ctx.save(); ctx.translate(0, -130); ctx.scale(0.8, 0.8); drawHead(ctx, charErlan({ smile: 0.8 })); ctx.restore(); ctx.restore();
  ctx.fillStyle = '#2a1a24'; ctx.font = '900 44px Montserrat'; ctx.textAlign = 'center'; ctx.fillText('Эрлан', 0, 180);
  ctx.restore();
}
function sHome(ctx, t, lt) {
  const fx = focusX(t, { gulnara: 330, amina: 560, toktosun: 800 }, 560);
  ctx.save(); cam(ctx, lerp(540, fx, 0.75), 1130, 1.3 + Math.sin(lt * 0.2) * 0.02);
  bgLayer('h_bg', 6, aminaHome, t);
  person(ctx, 'gulnara', 290, 1260, 0.95, t, { worry: 0.7, look: [0.7, 0], browRaise: 0.4 }, {});
  person(ctx, 'amina', 560, 1250, 0.92, t, { worry: lt > 17 ? 0.8 : 0.4, look: lt > 9 ? [0.7, 0.1] : [-0.7, 0], browRaise: lt > 17.5 && lt < 22 ? 0.7 : 0.2 }, {});
  person(ctx, 'toktosun', 820, 1270, 1.0, t, { smile: lt > 12 && lt < 18 ? 0.6 : lt > 22 ? 0.3 : 0, anger: lt > 9.5 && lt < 11.5 ? 0.6 : 0, look: [-0.7, 0] }, {});
  dastorkon(ctx, 1480, t);
  ctx.restore();
  erlanCard(ctx, range(lt, 14.3, 14.8) * (1 - range(lt, 17.6, 18.0)));
}

// ---------- бабушка + чакыруу (реклама: тил тандоо) ----------
function phoneSmall(c, x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = '#1a1a1e'; c.beginPath(); c.roundRect(-46 * s, -90 * s, 92 * s, 180 * s, 14 * s); c.fill(); c.fillStyle = '#f6efe8'; c.beginPath(); c.roundRect(-38 * s, -80 * s, 76 * s, 160 * s, 9 * s); c.fill(); c.restore(); }
function grandmaPhoneShot(ctx, t, lt, happy) {
  ctx.save(); cam(ctx, 520, H * 0.48, 1.08 + lt * 0.003);
  bgLayer('gi_bg', 8, grandmaRoom, t);
  grandmaInBed(ctx, t, 660, 1280, 1.0, { smile: happy ? 1 : 0.2, worry: happy ? 0 : 0.6, browRaise: happy ? 0.6 : 0.3, look: happy ? [0, 0.5] : [-0.6, 0.1], eyeOpen: happy ? undefined : 0.7 }, {
    arms: (c, P, who) => { arm(c, P, who, 1, [182, 420], { pose: 'open' }); arm(c, P, who, -1, [-70, 260], { pose: 'none', inward: true }); phoneSmall(c, -70, 170, 1.1, -0.08); handF(c, -70, 260, 0.95, P, 0, 'phone', 1); } });
  person(ctx, 'ilyas', 260, 1330, 1.02, t, { smile: 0.5, look: [0.6, 0.2] }, {});
  ctx.restore();
}
function adScreen(lt) {
  return (c, w, hh) => {
    const ky = lt > 3.3, menu = lt > 1.8 && lt < 3.4 ? range(lt, 1.8, 2.1) : 0;
    const m = langScreen(c, w, hh, ky ? 'ky' : 'ru', menu, 300, 1.25);
    if (!m) return;
    const by = m.p(30, 28)[1], bx = Math.max(24, m.p(30, 28)[0]);
    tapFx(c, bx + 120 * m.s, by + 40 * m.s, range(lt, 1.5, 2.0));
    tapFx(c, bx + 120 * m.s, by + (80 + 12 + 40) * m.s, range(lt, 3.0, 3.5));
  };
}
function sInvite(ctx, t, lt) {
  // 45.6 .. 70.5 ; крупно телефон 54.6..61.4 и 63.6..66.6
  if (lt >= 9.0 && lt < 15.8) {
    const k = lt - 9.0; phoneCloseup(ctx, t, k, adScreen(k), charIlyas(), '#c9a273');
    tagAt(ctx, k, 0.6, 3.3, 'Чакыруу бир нече тилде', 200, '#7a5ae8');
    tagAt(ctx, k, 3.5, 6.8, 'Конок тилди өзү тандайт', 200, '#2a9a6a');
    return;
  }
  if (lt >= 18.0 && lt < 21.0) {
    const k = lt - 18.0; phoneCloseup(ctx, t, k, (c, w, hh) => { langScreen(c, w, hh, 'ky', 0, lerp(300, 260, k / 3), lerp(1.12, 1.35, k / 3)); }, charGrandma(), '#3a4a6a');
    return;
  }
  grandmaPhoneShot(ctx, t, lt, lt > 17);
}

// ---------- Кадыр айтып берет + эскерүү ----------
function moneyCase(ctx, x, y, s, full) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#1e1a18'; ctx.beginPath(); ctx.roundRect(-220, -20, 440, 220, 18); ctx.fill();
  ctx.fillStyle = '#2e2622'; ctx.beginPath(); ctx.roundRect(-220, -190, 440, 170, 18); ctx.fill();
  ctx.fillStyle = '#3a302a'; ctx.fillRect(-200, -10, 400, 190);
  if (full) { for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { ctx.fillStyle = (r + i) % 2 ? '#7ab07a' : '#8ac08a'; ctx.fillRect(-190 + i * 64, 10 + r * 54, 58, 48); ctx.fillStyle = '#e8e0c0'; ctx.fillRect(-190 + i * 64, 28 + r * 54, 58, 10); } }
  ctx.restore();
}
function officeBg(x, t) {
  x.fillStyle = lg(x, 0, 0, 0, H, [[0, '#d8c8a8'], [1, '#a89070']]); x.fillRect(0, 0, W, H);
  x.fillStyle = '#6a4a30'; x.fillRect(0, 1250, W, H);
  x.fillStyle = '#e8dcc0'; x.fillRect(640, 300, 300, 380); x.strokeStyle = '#7a5a3a'; x.lineWidth = 12; x.strokeRect(640, 300, 300, 380);
  x.fillStyle = '#2a1a10'; x.fillRect(80, 360, 260, 900); // дверь
}
function sStory(ctx, t, lt) {
  // 70.5 .. 86.9 ; эскерүү 79.4 .. 86.6
  if (lt >= 8.9 && lt < 16.1) {
    const k = lt - 8.9, empty = k > 3.4;
    ctx.save(); cam(ctx, 540, 1150, 1.15 + k * 0.01);
    bgLayer('o_bg', 5, officeBg, t);
    // силуэт «Б» в дверях
    const sil = range(k, 3.6, 4.4) * (1 - range(k, 6.2, 6.8));
    if (sil > 0) { ctx.save(); ctx.globalAlpha = sil; ctx.fillStyle = '#0a0806'; ellipse(ctx, 210, 620, 70, 84); ctx.beginPath(); ctx.roundRect(110, 700, 200, 560, 60); ctx.fill(); ctx.restore(); }
    person(ctx, 'kadyrY', 330, 1250, 1.0, t, { anger: empty ? 1 : 0, smile: empty ? 0 : 0.6, look: [0.7, 0], mAdd: empty ? 0.4 : 0 }, {
      arms: (c, P, who) => { relaxArmL2(c, P, who); arm(c, P, who, 1, empty ? [330, 150] : [182, 455], { pose: empty ? 'point' : 'open' }); } });
    person(ctx, 'toktosunY', 760, 1250, 1.0, t, { anger: empty ? 1 : 0, smile: empty ? 0 : 0.6, look: [-0.7, 0], mAdd: empty ? 0.4 : 0 }, {
      arms: (c, P, who) => { arm(c, P, who, 1, [182, 455], { pose: 'open' }); arm(c, P, who, -1, empty ? [-330, 150] : [-182, 455], { pose: empty ? 'point' : 'open' }); } });
    ctx.fillStyle = '#5a3a24'; ctx.fillRect(140, 1560, 800, 60);
    moneyCase(ctx, 540, 1420, 0.9, !empty);
    if (!empty) { ctx.textAlign = 'center'; ctx.font = '900 90px Montserrat'; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(0,0,0,0.7)'; ctx.lineWidth = 14; ctx.strokeText('$30 000', 540, 860); ctx.fillStyle = '#9fe08a'; ctx.fillText('$30 000', 540, 860); }
    else { ctx.textAlign = 'center'; ctx.font = '900 110px Montserrat'; ctx.fillStyle = '#e8323c'; ctx.strokeStyle = 'rgba(0,0,0,0.7)'; ctx.lineWidth = 14; ctx.strokeText('?!', 540, 860); ctx.fillText('?!', 540, 860); }
    ctx.restore(); sepia(ctx, 0.45);
    if (k < 0.3) { ctx.fillStyle = `rgba(255,255,255,${1 - k / 0.3})`; ctx.fillRect(0, 0, W, H); }
    return;
  }
  const fx = focusX(t, { ilyas: 360, kadyr: 740 }, 540);
  ctx.save(); cam(ctx, lerp(540, fx, 0.7), H * 0.5, 1.12);
  bgLayer('k_bg', 6, roomBg, t); ctx.fillStyle = 'rgba(255,170,90,0.1)'; ctx.fillRect(0, 0, W, H);
  person(ctx, 'ilyas', 320, 1300, 1.05, t, { worry: 0.6, look: [0.7, 0], browRaise: 0.4 }, {});
  person(ctx, 'kadyr', 770, 1290, 1.05, t, { worry: 0.5, anger: lt > 6 ? 0.4 : 0, look: lt > 6.5 ? [0, 0.6] : [-0.7, 0], eyeOpen: lt > 6.5 ? 0.7 : undefined }, {});
  ctx.restore();
}
// ---------- «мен билем» ----------
function knowsShot(x, t, lt) {
  const shock = lt > 5.7;
  x.save(); cam(x, shock ? 600 : 640, H * 0.46, (shock ? 1.25 : 1.1) + lt * 0.01);
  bgL(x, 'kn_bg', 8, grandmaRoom, t);
  person(x, 'kadyr', 170, 1250, 1.0, t, { wide: 0.6, browRaise: 0.8, worry: 0.6, look: [0.8, 0.1] }, {});
  const faint = easeInOut(range(lt, 5.1, 5.7));
  grandmaInBed(x, t, 680, 1300, 1.0, { worry: 0.5, eyeOpen: lerp(0.7 * blink(t, 3, 3.5), 0.05, faint), look: [-0.4, 0.2] }, { rot: 0.04 + faint * 0.25, talk: 0 });
  person(x, 'ilyas', 380, 1360, 1.0, t, { wide: shock ? 1 : 0.4, browRaise: 1, worry: 1, look: [0.6, 0.2], mAdd: shock ? 0.3 : 0 }, {
    arms: (c, P, who) => { relaxArmL2(c, P, who); arm(c, P, who, 1, shock ? [260, 200] : [182, 455], { pose: 'open', spread: 0.6 }); } });
  x.restore();
}
function sKnows(ctx, t, lt) {
  if (lt < 6.6) { knowsShot(ctx, t, lt); return; }
  freezeFrame(ctx, 'kn_fr', 86.9 + 6.55, (x, tt) => { x.fillStyle = '#000'; x.fillRect(0, 0, W, H); knowsShot(x, tt, 6.55); }, lt - 6.6, 600, H * 0.42, 1.2);
  toBeContinued(ctx, lt - 6.7);
}

const S = [
  [0.0, sRecap], [5.6, sConfront], [18.6, sHome], [45.6, sInvite], [70.5, sStory], [86.9, sKnows], [STUDIO, sStudio],
];
const renderFrame = makeRender(S, { END, TITLE_AT: 5.7, cool: (t) => t < 5.6 || (t >= 79.4 && t < 86.6), subsY: (t) => ((t >= 54.6 && t < 61.4) || (t >= 63.6 && t < 66.6)) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
