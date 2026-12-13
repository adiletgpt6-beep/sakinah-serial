// ===== «ЧАКЫРУУ» — 1-бөлүм =====
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const SHOW_RU = false; // русские субтитры выключены по просьбе заказчика

const S = [ // [начало, функция]
  [0.0, sPropose], [5.0, sYes], [9.4, sApa], [13.7, sAzamatShock], [16.2, sApa2],
  [19.0, sAidanaCard], [22.0, sCardInsert], [24.8, sAzamatWhat], [26.4, sAidanaAngry], [29.5, sTrash],
  [33.6, sDos], [39.0, sPhone], [42.8, sAzamatHappy], [46.6, sNight], [50.6, sAidanaDoor], [54.4, sToBeCont], [56.9, sStudio],
];
const END = 62.0;

function cam(ctx, cx, cy, z) { ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy); }
function bgLayer(name, blur, draw, t) { const [c, x] = layer(name); draw(x, t); drawBlurred(ctx, c, blur); }

// ---------- 1. Предложение ----------
function sPropose(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.45, 1.04 + lt * 0.02);
  bgLayer('night', 6, (x, t) => { nightCity(x, t); }, t);
  stringLights(ctx, t, 60, 70, 12);
  const P = charAzamat();
  const h = charAzamat({ t, mOpen: lip('azamat', t) * 0.8, smile: 0.25, worry: 0.5, browRaise: 0.2, eyeOpen: blink(lt, 1, 2.6), look: [0.15, -0.05], rim: { x: 1, y: -0.3, c: 'rgba(255,190,110,0.8)' }, blush: 0.25 });
  drawChar(ctx, 540, 1180, 1.5, bodyAzamat, P, h, 0.02 + Math.sin(lt * 1.2) * 0.01, -150);
  // коробочка с кольцом в руках
  const by = 1520 - easeOut(range(lt, 0, 0.8)) * 120;
  hand(ctx, 430, by + 40, 1.3, P, 0.2, 1); hand(ctx, 650, by + 40, 1.3, P, -0.2, -1);
  ctx.save(); ctx.translate(540, by);
  rrect(ctx, -90, -20, 180, 100, 14); ctx.fillStyle = '#8a1a2a'; ctx.fill();
  ctx.save(); ctx.translate(0, -20); ctx.scale(1, -0.6); rrect(ctx, -90, 0, 180, 110, 14); ctx.fillStyle = '#a02434'; ctx.fill(); ctx.restore();
  ellipse(ctx, 0, 10, 70, 30, '#f6eef0');
  ctx.strokeStyle = '#f2c94c'; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(0, -6, 30, 20, 0, 0, 7); ctx.stroke();
  ellipse(ctx, 0, -32, 16, 14, '#e8f6ff'); glow(ctx, 0, -32, 90, 'rgba(220,240,255,0.9)', 0.6 + 0.4 * Math.sin(t * 6));
  ctx.restore();
  ctx.restore();
}
function sYes(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.06 + lt * 0.03);
  bgLayer('night2', 9, (x, t) => { nightCity(x, t); stringLights(x, t, 100, 60, 10); }, t);
  const P = charAidana();
  const sp = lip('aidana', t);
  const h = charAidana({ t, mOpen: sp * 0.9 + 0.1, smile: 0.8, worry: 0.6, browRaise: 0.4, eyeOpen: 0.75 * blink(lt, 2, 2.4), tears: 0.9, rim: { x: -1, y: -0.3, c: 'rgba(255,190,110,0.8)' }, blush: 0.55 });
  drawChar(ctx, 540, 1220, 1.6, bodyAidana, P, h, -0.03 + Math.sin(lt * 2) * 0.015, -150);
  // руки у лица (от радости)
  const k = easeOut(range(lt, 0.1, 0.6));
  hand(ctx, 420, lerp(1700, 1250, k), 1.4, P, -0.3, 1); hand(ctx, 660, lerp(1700, 1250, k), 1.4, P, 0.3, -1);
  ctx.restore();
  // искры и сердечки
  const r = rng(5);
  for (let i = 0; i < 26; i++) {
    const ph = (lt * 0.25 + r()) % 1, x = r() * W, y = H - ph * H * 1.1;
    ctx.globalAlpha = Math.sin(ph * Math.PI) * clamp(lt * 2);
    if (i % 3 === 0) { ctx.fillStyle = '#ff7a9a'; ctx.font = `${30 + r() * 30}px serif`; ctx.fillText('♥', x, y); } else glow(ctx, x, y, 20, 'rgba(255,220,150,1)');
    ctx.globalAlpha = 1;
  }
}

// ---------- 2. Апа: «600 человек!» ----------
function roomBg(x, t) { kgRoom(x, t, { shyrdak: [140, 220, 800, 560], shelf: [700, 900] }); }
function sApa(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.02 + lt * 0.03);
  bgLayer('room', 4, roomBg, t);
  const P = charApa(), sp = lip('apa', t);
  const h = charApa({ t, mOpen: sp, smile: 0.45, browRaise: 0.6, anger: 0, eyeOpen: blink(lt, 3, 2.8) * 0.85, look: [0, 0] });
  const pump = speaking('apa', t) ? Math.sin(t * 9) * 6 : 0;
  drawChar(ctx, 540, 1160 + pump * 0.3, 1.55, bodyApa, P, h, Math.sin(t * 4.5) * 0.03, -150);
  // рука с поднятым пальцем
  ctx.save(); ctx.translate(820, 1000 - pump * 2); ctx.rotate(-0.2 + Math.sin(t * 9) * 0.08);
  ctx.strokeStyle = '#3e1430'; ctx.lineWidth = 90; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(60, 500); ctx.lineTo(0, 140); ctx.stroke();
  hand(ctx, 0, 60, 1.4, P, 0, -1);
  ctx.restore();
  dastorkon(ctx, 1480, t, {});
  ctx.restore();
  // счётчик «600»
  const k = easeOut(range(t, 11.2, 11.7));
  if (k > 0 && t < 13.6) { ctx.save(); ctx.translate(W / 2, 520); ctx.scale(k, k); ctx.rotate(-0.08); subtitle(ctx, '600 КИШИ!', 0, '#ffd83a', 120); ctx.restore(); }
}
function sAzamatShock(ctx, t, lt) {
  ctx.save(); const [sx, sy] = shake(t, lt < 0.4 ? 10 : 1, 20); ctx.translate(sx, sy); cam(ctx, W / 2, H * 0.4, 1.12 + lt * 0.05);
  bgLayer('room2', 7, roomBg, t);
  const P = charAzamat(), sp = lip('azamat', t);
  const h = charAzamat({ t, mOpen: sp * 0.9 + 0.15, ooh: 0.5, wide: 0.9, browRaise: 1, worry: 0.6, eyeOpen: 1, sweat: true });
  drawChar(ctx, 540, 1260, 1.75, bodyAzamat, P, h, -0.04, -150);
  ctx.restore();
}
function sApa2(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.38, 1.2 + lt * 0.02);
  bgLayer('room3', 5, roomBg, t);
  const P = charApa(), sp = lip('apa', t);
  const h = charApa({ t, mOpen: sp, smile: 0.1, anger: 0.7, browRaise: -0.2, eyeOpen: 0.8 * blink(lt, 1, 3) });
  drawChar(ctx, 540, 1200, 1.6, bodyApa, P, h, 0.03, -150);
  dastorkon(ctx, 1500, t, {});
  ctx.restore();
}

// ---------- 3. Ошибка в приглашениях ----------
function sAidanaCard(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.04 + lt * 0.03);
  bgLayer('room4', 5, (x, t) => kgRoom(x, t, { window: [620, 260, 360, 520], shelf: [60, 860] }), t);
  const P = charAidana(), sp = lip('aidana', t);
  const h = charAidana({ t, mOpen: sp * 0.85, worry: 0.8, browRaise: 0.2, eyeOpen: 0.85 * blink(lt, 1, 2.5), look: [0.1, 0.55] });
  drawChar(ctx, 540, 1160, 1.5, bodyAidana, P, h, 0.05, -150);
  // держит карточку
  paperCard(ctx, 540, 1480, 360, 250, -0.06, true);
  hand(ctx, 360, 1500, 1.3, P, 0.3, 1); hand(ctx, 720, 1470, 1.3, P, -0.3, -1);
  dastorkon(ctx, 1700, t, { tea: false, plateX: 900 });
  // стопка коробок с приглашениями
  for (let i = 0; i < 5; i++) { rrect(ctx, 40, 1660 - i * 60, 200, 58, 6); ctx.fillStyle = i % 2 ? '#f2e6d0' : '#e8d8bc'; ctx.fill(); ctx.strokeStyle = '#b08850'; ctx.lineWidth = 3; ctx.stroke(); }
  ctx.restore();
}
function sCardInsert(ctx, t, lt) {
  ctx.fillStyle = '#7a2420'; ctx.fillRect(0, 0, W, H);
  ctx.save(); cam(ctx, W / 2, H * 0.5, 1.0 + lt * 0.06);
  paperCard(ctx, W / 2, H * 0.5, 900, 640, -0.03, true);
  redCircle(ctx, W / 2 + 8, H * 0.5 + 100, 330, 90, range(lt, 0.6, 1.5));
  ctx.restore();
  if (lt > 1.6) { subtitle(ctx, '29-ФЕВРАЛЬ ?!', 560, '#ffd83a', 96, clamp((lt - 1.6) * 5), 1 + 0.1 * Math.sin(lt * 20) * (lt < 2 ? 1 : 0)); }
}
function sAzamatWhat(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.1 + lt * 0.02);
  bgLayer('room5', 6, roomBg, t);
  const P = charAzamat(), sp = lip('azamat', t);
  const h = charAzamat({ t, mOpen: sp * 0.8, smile: 0.2, browL: 0.5, browR: -0.1, eyeOpen: blink(lt, 2, 2.2), look: [-0.4, 0] });
  drawChar(ctx, 540, 1250, 1.7, bodyAzamat, P, h, -0.08, -150);
  ctx.restore();
}
function sAidanaAngry(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.38, 1.15 + lt * 0.05);
  bgLayer('room6', 6, (x, t) => kgRoom(x, t, { window: [620, 260, 360, 520], shelf: [60, 860] }), t);
  const P = charAidana(), sp = lip('aidana', t);
  const h = charAidana({ t, mOpen: sp, anger: 0.7, browRaise: 0.3, eyeOpen: blink(lt, 3, 2.4), smile: -0.2 });
  drawChar(ctx, 540, 1230, 1.65, bodyAidana, P, h, 0.03 + Math.sin(t * 8) * 0.02 * (speaking('aidana', t) ? 1 : 0), -150);
  ctx.restore();
}
function sTrash(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.45, 1.0 + lt * 0.02);
  bgLayer('room7', 5, roomBg, t);
  const P = charAzamat(), sp = lip('azamat', t);
  const h = charAzamat({ t, mOpen: sp * 0.9 + 0.1, smile: -0.8, worry: 1, browRaise: 0.4, eyeOpen: 0.8 * blink(lt, 1, 2.2), look: [0.3, 0.6] });
  drawChar(ctx, 420, 1150, 1.45, bodyAzamat, P, h, 0.08, -150);
  trashBin(ctx, 800, 1380, 1.3);
  // приглашения летят в мусорку
  const r = rng(8);
  for (let i = 0; i < 16; i++) {
    const st = 0.3 + i * 0.18, k = range(lt, st, st + 0.7);
    if (k <= 0) continue;
    const x0 = 500 + r() * 120, y0 = 1350, x = lerp(x0, 800 + (r() - 0.5) * 80, k), y = y0 - Math.sin(k * Math.PI) * 360 + k * 40;
    if (k < 1) paperCard(ctx, x, y, 140, 100, k * 6 + i, false);
  }
  // гора приглашений в корзине
  for (let i = 0; i < Math.min(10, Math.floor(lt * 3)); i++) paperCard(ctx, 740 + (i % 4) * 40, 1370 - Math.floor(i / 4) * 20, 120, 86, (i * 0.7) % 1 - 0.5, false);
  ctx.restore();
}

// ---------- 4. Друг спасает ----------
function sDos(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.42, 1.0 + lt * 0.02);
  bgLayer('door', 5, (x, t) => { kgRoom(x, t, { shyrdak: [-200, 220, 600, 420] }); doorway(x, 420, 520); }, t);
  const P = charDos(), sp = lip('dos', t);
  const enter = easeOut(range(lt, 0, 0.6));
  const h = charDos({ t, mOpen: sp * 0.85, smile: 0.75, browRaise: 0.35, eyeOpen: blink(lt, 2, 2.7), look: [0, 0], bob: Math.sin(t * 6) * 3 * (speaking('dos', t) ? 1 : 0) });
  drawChar(ctx, lerp(1300, 600, enter), 1150, 1.55, bodyDos, P, h, Math.sin(lt * 1.6) * 0.02, -150);
  // телефон в руке
  if (lt > 0.6) {
    const ph = easeOut(range(lt, 2.0, 2.6));
    ctx.save(); ctx.translate(lerp(820, 790, ph), lerp(1700, 1440, ph)); ctx.rotate(0.15);
    phone(ctx, 0, 0, 0.32, 0.05, 0, (c, w, hh, tt) => inviteScreen(c, w, hh, tt));
    hand(ctx, 0, 120, 1.3, P, 0, -1);
    ctx.restore();
  }
  ctx.restore();
  // хлопок двери: вспышка движения
  if (lt < 0.25) { ctx.fillStyle = `rgba(255,255,255,${(0.25 - lt) * 1.2})`; ctx.fillRect(0, 0, W, H); }
}
function sPhone(ctx, t, lt) {
  ctx.fillStyle = lg(ctx, 0, 0, 0, H, [[0, '#f3d9d2'], [1, '#d9a9b0']]); ctx.fillRect(0, 0, W, H);
  const r = rng(6); for (let i = 0; i < 30; i++) glow(ctx, r() * W, r() * H, 60 + r() * 60, 'rgba(255,255,255,0.35)');
  const P = charDos();
  const k = range(lt, 0, 3.6);
  ctx.save(); ctx.translate(W / 2, H * 0.5 + (1 - easeOut(range(lt, 0, 0.4))) * 300);
  phone(ctx, 0, 60, 1.32, k, -0.04, (c, w, hh, tt) => inviteScreen(c, w, hh, tt));
  hand(ctx, 330, 420, 2.4, P, -0.3, -1);
  ctx.restore();
  // подписи функций
  const tags = [[0.4, '👤 Ар бир коноктун аты'], [1.4, '📍 Карта'], [2.2, '⏳ Таймер'], [3.0, '✅ Анкета']];
  tags.forEach(([st, txt], i) => { const a = clamp((lt - st) * 4); if (a > 0) subtitle(ctx, txt, 190, '#ffffff', 60, lt < (tags[i + 1]?.[0] ?? 9) ? a : 0); });
}
function sAzamatHappy(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.42, 1.06 + lt * 0.02);
  bgLayer('room8', 6, roomBg, t);
  const P = charAzamat(), sp = lip('azamat', t);
  const jump = Math.abs(Math.sin(lt * 5)) * 18 * (lt < 1.2 ? 1 : 0.3);
  const h = charAzamat({ t, mOpen: sp * 0.85 + 0.2, smile: 1, browRaise: 0.7, eyeOpen: lt < 1 ? 1 : blink(lt, 3, 2.2), wide: 0.3 });
  drawChar(ctx, 540, 1230 - jump, 1.65, bodyAzamat, P, h, Math.sin(lt * 4) * 0.04, -150);
  // кулаки вверх
  hand(ctx, 220, 1000 - jump * 2 + Math.sin(lt * 10) * 10, 1.6, P, -0.4, 1); hand(ctx, 860, 1000 - jump * 2 - Math.sin(lt * 10) * 10, 1.6, P, 0.4, -1);
  ctx.restore();
  const r = rng(12); for (let i = 0; i < 20; i++) { const ph = (lt * 0.5 + r()) % 1; ctx.fillStyle = ['#ff5a7a', '#ffd83a', '#5ad0ff', '#8aff7a'][i % 4]; ctx.save(); ctx.translate(r() * W, ph * H); ctx.rotate(lt * 4 + i); ctx.fillRect(-10, -5, 20, 10); ctx.restore(); }
}

// ---------- 5. Ночь. «Айпери деген ким?» ----------
function nightRoom(x, t) {
  x.fillStyle = '#0c1024'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#121a3a'; x.fillRect(640, 180, 340, 520);
  x.strokeStyle = '#1e2850'; x.lineWidth = 14; x.strokeRect(640, 180, 340, 520);
  ellipse(x, 840, 300, 30, 30, 'rgba(230,240,255,0.8)');
  x.drawImage(shyrdakTex(), 40, 260, 520, 360); x.fillStyle = 'rgba(8,10,30,0.72)'; x.fillRect(40, 260, 520, 360);
}
// иконка WhatsApp-подобного чата (зелёный пузырь с трубкой)
function waIcon(ctx, x, y, r) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#25d366'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-r * 0.75, r * 0.55); ctx.lineTo(-r * 0.95, r * 1.0); ctx.lineTo(-r * 0.35, r * 0.85); ctx.fill();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = r * 0.1; ctx.beginPath(); ctx.arc(0, 0, r * 0.68, 0, 7); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.rotate(-0.6);
  rrect(ctx, -r * 0.14, -r * 0.42, r * 0.28, r * 0.84, r * 0.12); ctx.fill();
  ctx.restore();
}
// уведомление от админки sakinah.day (вместо мессенджера)
function sakinahNote(ctx, x, y, w, k) {
  if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(k * 1.5); ctx.translate(x, y + (1 - easeOut(k)) * -60);
  ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
  ctx.fillStyle = 'rgba(250,250,252,0.97)'; ctx.beginPath(); ctx.roundRect(-w / 2, 0, w, 150, 34); ctx.fill(); ctx.shadowColor = 'transparent';
  // логотип админки: тёмно-зелёный квадрат, конверт с сердцем
  const lx = -w / 2 + 70; ctx.fillStyle = '#123f33'; ctx.beginPath(); ctx.roundRect(lx - 44, 31, 88, 88, 22); ctx.fill();
  ctx.fillStyle = '#f6ecd6'; ctx.beginPath(); ctx.roundRect(lx - 28, 52, 56, 40, 5); ctx.fill();
  ctx.strokeStyle = '#123f33'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lx - 28, 54); ctx.lineTo(lx, 76); ctx.lineTo(lx + 28, 54); ctx.stroke();
  ctx.fillStyle = '#d0506a'; ctx.font = '900 24px Montserrat'; ctx.textAlign = 'center'; ctx.fillText('♥', lx, 86);
  ctx.textAlign = 'left'; ctx.fillStyle = '#777'; ctx.font = '800 28px Montserrat'; ctx.fillText('sakinah.day · Жаңы жооп', -w / 2 + 135, 52);
  ctx.fillStyle = '#111'; ctx.font = '900 40px Montserrat'; ctx.fillText('Айпери: Келет · 1 киши', -w / 2 + 135, 108);
  ctx.restore();
}
function sNight(ctx, t, lt) {
  // короткая вставка: экран телефона Азамата — карточка ответа в админке
  const ins = lt > 1.05 && lt < 2.45;
  if (ins) {
    const k = range(lt, 1.05, 2.45);
    ctx.fillStyle = '#070a18'; ctx.fillRect(0, 0, W, H);
    ctx.save(); const [sx, sy] = shake(t, 3, 2, 4); ctx.translate(sx, sy); cam(ctx, W / 2, 900, 1.0 + easeOut(k) * 0.1);
    phone(ctx, 540, 930, 1.42, 0, 0.02, (c, w, hh) => {
      const im = SCR.adm; if (!im) return;
      const z = lerp(1.15, 1.6, easeInOut(k)), s = Math.max(w / im.width, hh / im.height) * z;
      const cx = 400, cy = lerp(1100, 1170, k), iw = im.width * s, ih = im.height * s;
      const x = clamp(w / 2 - cx * s, w - iw, 0), y = clamp(hh / 2 - cy * s, hh - ih, 0);
      c.save(); c.beginPath(); c.roundRect(0, 0, w, hh, 40); c.clip(); c.drawImage(im, x, y, iw, ih);
      c.restore();
    });
    const P = charAzamat(); hand(ctx, 760, 1640, 2.4, P, -0.2, -1);
    glow(ctx, 540, 900, 900, 'rgba(120,160,255,0.22)');
    ctx.restore();
    if (lt < 1.15) { ctx.fillStyle = `rgba(0,0,0,${(1.15 - lt) * 5})`; ctx.fillRect(0, 0, W, H); }
    return;
  }
  ctx.save(); cam(ctx, W / 2, H * 0.4, 1.05 + lt * 0.05 + (lt > 2.45 ? 0.08 : 0));
  bgLayer('night3', 5, nightRoom, t);
  const P = charAzamat(), sp = lip('azamat', t);
  const shock = easeOut(range(lt, 0.9, 1.3));
  const h = charAzamat({ t, mOpen: sp * 0.7, smile: lerp(0.3, -0.3, shock), wide: shock * 0.7, browRaise: shock, worry: shock * 0.6, eyeOpen: 1, look: [0, 0.6] });
  drawChar(ctx, 540, 1200, 1.6, bodyAzamat, P, h, 0.02, -150);
  // холодный свет телефона на лице
  ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, 540, 1000, 520, 'rgba(120,170,255,0.55)'); ctx.restore();
  ctx.fillStyle = 'rgba(10,15,40,0.35)'; ctx.fillRect(0, 0, W, H);
  phone(ctx, 540, 1560, 0.42, 0.98, 0.05, (c, w, hh, tt) => { c.fillStyle = '#0e1a2a'; c.beginPath(); c.roundRect(0, 0, w, hh, 40); c.fill(); });
  hand(ctx, 540, 1700, 1.6, P, 0, 1);
  ctx.restore();
  // уведомление от сайта + вибро
  sakinahNote(ctx, W / 2, 170, 900, range(lt, 0.5, 0.9) * (lt < 2.45 ? 1 : 0));
  if (lt > 0.5 && lt < 0.9) { const [sx] = shake(t, 8, 60); ctx.translate(sx, 0); }
}
function sAidanaDoor(ctx, t, lt) {
  ctx.save(); cam(ctx, W / 2, H * 0.38, 1.0 + easeInOut(range(lt, 0, 3.6)) * 0.25);
  bgLayer('night4', 3, (x, t) => { nightRoom(x, t); x.fillStyle = '#e8b870'; x.fillRect(300, 0, 480, H); glow(x, 540, 700, 600, 'rgba(255,200,120,0.6)'); }, t);
  const P = charAidana(), sp = lip('aidana', t);
  const h = charAidana({ t, mOpen: sp * 0.8, anger: 0.8, smile: -0.3, eyeOpen: 0.7, look: [0, 0.1], rim: { x: 1, y: -0.2, c: 'rgba(255,200,120,0.9)' } });
  ctx.save(); ctx.filter = 'brightness(0.62)';
  drawChar(ctx, 540, 1150, 1.5, bodyAidana, P, h, 0, -150);
  ctx.restore();
  // скрещённые руки
  ctx.save(); ctx.filter = 'brightness(0.62)'; ctx.translate(540, 1500);
  ctx.strokeStyle = '#a05a68'; ctx.lineWidth = 80; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-200, -160); ctx.quadraticCurveTo(-160, 20, 100, 10); ctx.moveTo(200, -160); ctx.quadraticCurveTo(160, 40, -100, 40); ctx.stroke();
  ctx.restore();
  ctx.restore();
  if (lt > 2.9) { ctx.fillStyle = `rgba(0,0,0,${range(lt, 2.9, 3.8)})`; ctx.fillRect(0, 0, W, H); }
}
function sToBeCont(ctx, t, lt) {
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const a = clamp(lt * 3) * (1 - range(lt, 2.2, 2.5));
  subtitle(ctx, 'УЛАНДЫСЫ БАР...', H * 0.46, '#ffffff', 84, a, 1 + (1 - easeOut(range(lt, 0, 0.4))) * 0.3);
  subtitle(ctx, '2-бөлүм жакында', H * 0.53, '#ffd83a', 52, a);
}
function sStudio(ctx, t, lt) {
  studio(ctx, t);
  const P = charDos(), sp = lip('dos', t);
  const h = charDos({ t, mOpen: sp * 0.85, smile: 0.8, browRaise: 0.3, eyeOpen: blink(lt, 1, 2.6), bob: Math.sin(t * 5) * 2 });
  drawChar(ctx, 540, 1180, 1.55, bodyDos, P, h, Math.sin(lt * 1.3) * 0.02, -150);
  studioDesk(ctx);
  hand(ctx, 400, 1600, 1.5, P, 0.1, 1); hand(ctx, 680, 1600, 1.5, P, -0.1, -1);
  // плашка с призывом
  const k = easeOut(range(lt, 2.4, 2.9));
  if (k > 0) {
    ctx.save(); ctx.globalAlpha = k; ctx.translate(W / 2, 250 + (1 - k) * 40);
    ctx.fillStyle = 'rgba(253,246,240,0.96)'; ctx.beginPath(); ctx.roundRect(-450, -110, 900, 290, 34); ctx.fill();
    waIcon(ctx, -340, -10, 58);
    ctx.textAlign = 'left'; ctx.fillStyle = '#128c4a'; ctx.font = '900 42px Montserrat'; ctx.fillText("WhatsApp'ка жазыңыз", -255, -30);
    ctx.fillStyle = '#1a1a1a'; ctx.font = '900 58px Montserrat'; ctx.fillText('+996 998 083 828', -255, 40);
    ctx.textAlign = 'center'; ctx.fillStyle = '#9a4a68'; ctx.font = '800 36px Montserrat'; ctx.fillText('Онлайн чакыруу · 1 күндө даяр', 0, 135);
    ctx.restore();
  }
}

// ---------- субтитры ----------
function chunks(l) {
  // делим длинную реплику на предложения, время — пропорционально длине
  const parts = l.ky.match(/[^.!?:—]+[.!?:—…]*\s*/g).map((s) => s.trim()).filter(Boolean);
  const ru = l.ru.match(/[^.!?:—]+[.!?:—…]*\s*/g).map((s) => s.trim()).filter(Boolean);
  if (parts.length < 2 || l.ky.length < 45) return [{ a: 0, b: 1, ky: l.ky, ru: l.ru }];
  const tot = parts.reduce((s, p) => s + p.length, 0); let acc = 0;
  return parts.map((p, i) => { const a = acc / tot; acc += p.length; return { a, b: acc / tot, ky: p, ru: parts.length === ru.length ? ru[i] : (i === 0 ? l.ru : '') }; });
}
function subs(ctx, t) {
  const l = lineAt(t); if (!l) return;
  const k = (t - l.start) / l.dur;
  const c = chunks(l).find((c) => k < c.b) || chunks(l).slice(-1)[0];
  const a = clamp((t - l.start + 0.05) / 0.12) * (1 - range(t, l.start + l.dur + 0.4, l.start + l.dur + 0.55));
  const col = { azamat: '#ffffff', aidana: '#ffd6e2', apa: '#ffe14a', dos: '#9ff0c8' }[l.speaker] || '#fff';
  const y = (t >= 39 && t < 42.8) || (t >= 47.6 && t < 49.1) ? 1700 : 1560;
  subtitle(ctx, c.ky, y, col, 56, a);
  if (SHOW_RU && c.ru) subtitle(ctx, c.ru, y + (c.ky.length > 30 ? 120 : 76), 'rgba(255,255,255,0.8)', 34, a * 0.9);
}

function titleCard(ctx, t) {
  const a = clamp(t / 0.25) * (1 - range(t, 3.6, 4.1)); if (a <= 0) return;
  const pop = 1 + (1 - easeOut(range(t, 0, 0.35))) * 0.2;
  subtitle(ctx, 'ЧАКЫРУУ', 170, '#ffd83a', 96, a, pop);
  subtitle(ctx, '1-бөлүм', 260, '#ffffff', 46, a);
  subtitle(ctx, 'Бир чакыруу тойду буза жаздады...', 340, '#ffffff', 42, a);
}

function renderFrame(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  let i = S.length - 1; while (i > 0 && t < S[i][0]) i--;
  ctx.save(); S[i][1](ctx, t, t - S[i][0]); ctx.restore();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const night = t >= 46.6 && t < 56.9;
  post(ctx, t, { vignette: night ? 0.7 : 0.42, tint: night ? 'rgba(80,110,200,0.15)' : 'rgba(255,170,110,0.12)', grain: 0.07 });
  // мягкие склейки
  S.forEach(([c]) => { const d = Math.abs(t - c); if (c > 0 && d < 0.07) { ctx.fillStyle = `rgba(0,0,0,${(1 - d / 0.07) * 0.35})`; ctx.fillRect(0, 0, W, H); } });
  titleCard(ctx, t);
  subs(ctx, t);
  const fe = range(t, END - 0.4, END); if (fe > 0) { ctx.fillStyle = `rgba(0,0,0,${fe})`; ctx.fillRect(0, 0, W, H); }
}
window.renderFrame = renderFrame;
window.EP_DURATION = END;
