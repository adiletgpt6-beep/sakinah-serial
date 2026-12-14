// ===== «ЧАКЫРУУ» — 7-бөлүм: «Куёо кайда?» =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');

const S = [
  [0.0, sRecap], [9.4, sNightWait], [13.3, sApaWorry], [17.3, sAidanaSad], [20.9, sDosTimer],
  [30.0, sApaJoke], [34.2, sKnock], [38.6, sDoor], [45.9, sStudio],
];
const END = 56.3;

// деревянная дверь справа (open 0..1)
function roomDoor(ctx, x, w, open = 0, light = 0) {
  ctx.fillStyle = '#4a2a14'; ctx.fillRect(x - 24, 380, w + 48, 1300);
  ctx.fillStyle = `rgba(255,214,150,${0.3 + 0.7 * light})`; ctx.fillRect(x, 400, w, 1280);
  const pw = w * (1 - open * 0.85);
  ctx.fillStyle = lg(ctx, x, 0, x + pw, 0, [[0, '#8a5430'], [1, '#6a3c1e']]); ctx.fillRect(x, 400, pw, 1280);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 6; ctx.strokeRect(x + pw * 0.12, 470, pw * 0.76, 480); ctx.strokeRect(x + pw * 0.12, 1020, pw * 0.76, 560);
  ellipse(ctx, x + pw * 0.86, 1060, 12, 12, '#d8b050');
}

function sRecap(ctx, t, lt) {
  if (lt < 5.4) {
    ctx.save(); cam(ctx, W / 2, H * 0.42, 1.04 + lt * 0.02);
    bgLayer('r_room', 5, roomBg, t);
    const P = charApa(), sp = lip('apa', t);
    const h = charApa({ t, mOpen: sp * 0.9, smile: 0.2, browRaise: 0.8, worry: lt > 2 ? 0.5 : 0, eyeOpen: blink(lt, 2, 2.6), look: [Math.sin(lt * 2.2) * 0.7, 0] });
    drawChar2(ctx, 420, 1200, 1.5, bodyApa, P, h, 0.02, { arms: (c) => arm(c, P, 'apa', -1, [-160, 430], { pose: 'fist' }), front: (c) => {
      suitOnHanger(c, 330, 20, 0.8); arm(c, P, 'apa', 1, [340, -40], { pose: 'fist', hs: 1.0 });
    } });
    ctx.restore();
  } else {
    ctx.save(); cam(ctx, W / 2, H * 0.38, 1.15 + (lt - 5.4) * 0.05);
    bgLayer('r_room2', 6, roomBg, t);
    ctx.fillStyle = 'rgba(60,70,130,0.18)'; ctx.fillRect(0, 0, W, H);
    const P = charAidana(), sp = lip('aidana', t);
    const h = charAidana({ t, mOpen: sp * 0.8, worry: 1, browRaise: 0.9, smile: -0.3, eyeOpen: blink(lt, 2, 2.8), look: [-0.4, 0.1] });
    drawChar2(ctx, 540, 1230, 1.6, bodyAidana, P, h, 0.02, { front: (c) => phoneAtEar(c, P, 'aidana', 1) });
    ctx.restore();
    ctx.save(); ctx.translate(W / 2, 260);
    ctx.fillStyle = 'rgba(20,20,26,0.92)'; ctx.beginPath(); ctx.roundRect(-380, -70, 760, 150, 40); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = '900 46px Montserrat'; ctx.textAlign = 'center'; ctx.fillText('Азамат ❤', 0, -8);
    ctx.fillStyle = '#ff6a6a'; ctx.font = '800 34px Montserrat'; ctx.fillText('Абонент жеткиликсиз', 0, 48); ctx.restore();
  }
  recapChrome(ctx, lt, 9.4);
}
// ---------- ночь: Айдана ждёт с телефоном ----------
function sNightWait(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.42, 1.08 + lt * 0.03);
  bgLayer('n_room', 6, nightRoom, t);
  const P = charAidana(), sp = lip('aidana', t);
  const h = charAidana({ t, mOpen: sp * 0.8, worry: 0.9, browRaise: 0.6, smile: -0.2, eyeOpen: 0.75 * blink(lt, 1, 2.8), look: [0.1, 0.6] });
  drawChar2(ctx, 540, 1240, 1.55, bodyAidanaHome, P, h, 0.02, { arms: (c) => arm(c, P, 'aidana', -1, [-170, 420], { pose: 'fist', sleeve: '#a07a80' }), front: (c) => phoneInHand(c, P, 'aidana', '#dfe8ff', [60, 200], 1.55) });
  glow(ctx, 600, 1000, 260, 'rgba(170,200,255,0.35)');
  ctx.restore();
  drawClock(ctx, 150, 640, 0.8, 0);
}
// ---------- апа ходит из угла в угол ----------
function sApaWorry(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.42, 1.06 + lt * 0.02);
  bgLayer('aw_room', 6, nightRoom, t);
  const P = charApa(), sp = lip('apa', t), px = 540 + Math.sin(lt * 1.6) * 90;
  const h = charApa({ t, mOpen: sp * 0.9 + 0.05, worry: 1, browRaise: 1, wide: 0.5, eyeOpen: 1, look: [Math.cos(lt * 1.6) * 0.6, 0] });
  drawChar2(ctx, px, 1210, 1.5, bodyApa, P, h, Math.sin(lt * 1.6) * 0.04, { front: (c) => {
    arm(c, P, 'apa', -1, [-240, -120 + Math.sin(t * 7) * 10], { pose: 'open', hs: 1.0, spread: 0.6 }); arm(c, P, 'apa', 1, [240, -120 - Math.sin(t * 7) * 10], { pose: 'open', hs: 1.0, spread: 0.6 });
  } });
  ctx.restore();
}
function sAidanaSad(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.36, 1.25 + lt * 0.04);
  bgLayer('as_room', 8, nightRoom, t);
  const P = charAidana(), sp = lip('aidana', t);
  const h = charAidana({ t, mOpen: sp * 0.75, worry: 1, browRaise: 0.8, smile: -0.5, eyeOpen: 0.7 * blink(lt, 3, 3), tears: lt > 1 ? 1 : 0, look: [-0.3, 0.4] });
  drawChar2(ctx, 540, 1260, 1.7, bodyAidanaHome, P, h, -0.03, {});
  ctx.restore();
}
// ---------- РЕКЛАМА: таймер в приглашении ----------
function sDosTimer(ctx, t, lt) {
  const C1 = 1.5;
  if (lt < C1) {
    ctx.save(); cam(ctx, W / 2, H * 0.42, 1.05 + lt * 0.03);
    bgLayer('dt_room', 5, nightRoom, t);
    const PA = charAidana(), PD = charDos(), sp = lip('dos', t);
    const hA = charAidana({ t, mOpen: 0.05, worry: 0.8, browRaise: 0.6, eyeOpen: blink(lt, 2, 2.4), look: [0.5, 0], tears: 0.5 });
    drawChar2(ctx, 320, 1200, 1.3, bodyAidanaHome, PA, hA, 0.03, {});
    const hD = charDos({ t, mOpen: sp * 0.85, smile: 0.7, browRaise: 0.5, eyeOpen: blink(lt, 1, 2.6), look: [-0.6, 0.2] });
    drawChar2(ctx, 770, 1180, 1.3, bodyDos, PD, hD, -0.05, { front: (c) => phoneInHand(c, PD, 'dos', '#f6eef0', [60, 190], 1.3) });
    ctx.restore();
    return;
  }
  const l2 = lt - C1;
  phoneCloseup(ctx, t, l2, (c, w, hh) => countdownScreen(c, w, hh, lt, lerp(1.25, 1.36, easeInOut(range(lt, C1, 8)))));
  if (l2 < 0.1) { ctx.fillStyle = `rgba(255,255,255,${(0.1 - l2) * 8})`; ctx.fillRect(0, 0, W, H); }
  showTags(ctx, lt, [[1.7, 'Таймер — чакыруунун ичинде', '#ff7aa8'], [3.6, 'Күн · саат · мүнөт · секунд', '#5a8af0'], [5.2, 'Ар бир конок көрүп турат', '#3ac27a']], 200);
}
// ---------- апа шутит, Дос пожимает плечами ----------
function sApaJoke(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.42, 1.06 + lt * 0.02);
  bgLayer('aj_room', 6, nightRoom, t);
  const PA = charApa(), PD = charDos(), sp = lip('apa', t);
  const hD = charDos({ t, mOpen: 0.1, smile: 0.2, browRaise: 0.8, worry: 0.3, eyeOpen: blink(lt, 2, 2.5), look: [-0.6, 0] });
  drawChar2(ctx, 800, 1200, 1.25, bodyDos, PD, hD, -0.04, { front: (c) => {
    arm(c, PD, 'dos', -1, [-220, 200 - Math.sin(lt * 3) * 10], { pose: 'open', hs: 1.0, drot: 0.5 }); arm(c, PD, 'dos', 1, [220, 200 - Math.sin(lt * 3) * 10], { pose: 'open', hs: 1.0, drot: -0.5 });
  } });
  const h = charApa({ t, mOpen: sp * 0.9, smile: 0.5, browRaise: 0.9, worry: 0.4, eyeOpen: blink(lt, 1, 2.4), look: [0.5, 0] });
  drawChar2(ctx, 340, 1200, 1.4, bodyApa, PA, h, 0.03, { front: (c) => {
    arm(c, PA, 'apa', -1, [-210, 330], { pose: 'fist', hs: 1.0 }); arm(c, PA, 'apa', 1, [210, 330], { pose: 'fist', hs: 1.0 });
  } });
  ctx.restore();
}
// ---------- стук в дверь ----------
function sKnock(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.42, 1.04 + lt * 0.02);
  bgLayer('k_room', 6, nightRoom, t);
  roomDoor(ctx, 800, 260, 0, 0);
  ctx.fillStyle = 'rgba(10,14,40,0.25)'; ctx.fillRect(0, 0, W, H);
  const P = charAidana(), sp = lip('aidana', t), turn = easeInOut(range(lt, 0.3, 0.8));
  const h = charAidana({ t, mOpen: sp * 0.8 + turn * 0.1, worry: 0.8, browRaise: 1, wide: 0.6 * turn, eyeOpen: 1, look: [lerp(-0.2, 0.9, turn), -0.1] });
  drawChar2(ctx, 380, 1240, 1.5, bodyAidanaHome, P, h, 0.03, { front: (c) => arm(c, P, 'aidana', -1, [-60, 120], { pose: 'fist', hs: 0.95, sleeve: '#a07a80' }) });
  ctx.restore();
  knockText(ctx, 820, 720, range(lt, 0.2, 0.9)); knockText(ctx, 860, 880, range(lt, 0.9, 1.6));
}
// ---------- дверь открывается: Азамат + чей-то силуэт ----------
function sDoor(ctx, t, lt) {
  const zoom = easeInOut(range(lt, 4.6, 6.8));
  ctx.save(); cam(ctx, lerp(W / 2, 860, zoom), H * 0.42, 1.0 + lt * 0.02 + zoom * 0.5);
  ctx.fillStyle = '#1a1628'; ctx.fillRect(-200, -200, W + 400, H + 400);
  // проём, тёплый свет подъезда
  const op = easeOut(range(lt, 0, 0.8));
  ctx.fillStyle = lg(ctx, 0, 0, 0, H, [[0, '#f0d8a8'], [1, '#c8a070']]); ctx.fillRect(140, 200, 800, 1720);
  glow(ctx, 540, 600, 700, 'rgba(255,230,170,0.5)');
  // силуэт за Азаматом (белый платок)
  ctx.save(); ctx.globalAlpha = 0.95; ctx.fillStyle = '#2a2230';
  ctx.beginPath(); ctx.ellipse(860, 900, 120, 140, 0, 0, 7); ctx.fill(); ctx.fillRect(700, 1000, 320, 900);
  ctx.fillStyle = '#e8e2d6'; ctx.beginPath(); ctx.ellipse(860, 860, 150, 130, 0, Math.PI * 0.95, Math.PI * 2.05); ctx.fill(); ctx.fillRect(712, 860, 296, 60); ctx.restore();
  const P = charAzamat(), sp = lip('azamat', t);
  const h = charAzamat({ t, mOpen: sp * 0.85, smile: 0.4, worry: 0.6, browRaise: 0.7, eyeOpen: blink(lt, 1, 2.6), sweat: true, look: [-0.2, 0] });
  drawChar2(ctx, 470, 1260, 1.45, bodyAzamatTee, P, h, -0.02, { front: (c) => {
    c.fillStyle = '#6a4a2a'; c.fillRect(-120, 0, 34, 360); c.fillRect(86, 0, 34, 360); // лямки рюкзака
    c.fillStyle = 'rgba(140,110,80,0.35)'; ellipse(c, -40, 220, 30, 16); ellipse(c, 70, 320, 40, 18); // пыль
    arm(c, P, 'azamatT', 1, [250, -230 + Math.sin(t * 7) * 12], { pose: 'wave', hs: 1.0, spread: 0.5 });
  } });
  // дверь (открыта) — створка слева
  ctx.fillStyle = lg(ctx, 0, 0, 160, 0, [[0, '#6a3c1e'], [1, '#8a5430']]); ctx.fillRect(140, 200, 160 * (1 - op) + 40, 1720);
  ctx.fillStyle = '#4a2a14'; ctx.fillRect(110, 170, 860, 40); ctx.fillRect(110, 170, 40, 1760); ctx.fillRect(930, 170, 40, 1760);
  ctx.restore();
  if (lt > 4.8) { ctx.fillStyle = `rgba(0,0,0,${range(lt, 5.8, 7.2) * 0.85})`; ctx.fillRect(0, 0, W, H); }
  if (lt < 0.25) { ctx.fillStyle = `rgba(255,240,210,${(0.25 - lt) * 3})`; ctx.fillRect(0, 0, W, H); }
}

const renderFrame = makeRender(S, { END, TITLE_AT: 9.5, cool: (t) => (t >= 9.4 && t < 20.9) || (t >= 30 && t < 38.6), subsY: (t) => (t >= 22.4 && t < 30) ? 1790 : 1560 });
window.renderFrame = renderFrame;
window.EP_DURATION = END;
