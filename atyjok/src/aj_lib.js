// ===== «АТЫ ЖОК КОНОК» — герои, фоны, помощники (после движка «Чакыруу» и ub_lib «Убады») =====

// ---------- название сериала ----------
function openTitle(ctx, t) {
  const a = clamp((t - 0.2) / 0.4) * (1 - range(t, 3.6, 4.2)); if (a <= 0) return;
  const pop = 1 + (1 - easeOut(range(t, 0.2, 0.6))) * 0.15;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  ctx.translate(W / 2, 300); ctx.scale(pop, pop);
  ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 8;
  ctx.font = '900 132px Montserrat'; ctx.strokeStyle = 'rgba(10,6,20,0.92)'; ctx.lineWidth = 18;
  ['АТЫ ЖОК', 'КОНОК'].forEach((s, i) => { ctx.strokeText(s, 0, i * 128); });
  ctx.shadowColor = 'transparent';
  ['АТЫ ЖОК', 'КОНОК'].forEach((s, i) => { ctx.fillStyle = lg(ctx, 0, -100 + i * 128, 0, 10 + i * 128, [[0, '#ffffff'], [0.55, '#e8d8ff'], [1, '#a88af0']]); ctx.fillText(s, 0, i * 128); });
  // знак вопроса вместо имени
  ctx.font = '900 64px Montserrat'; ctx.lineWidth = 10; ctx.strokeText(`${EP_NUM}-бөлүм`, 0, 236); ctx.fillStyle = '#ffd84a'; ctx.fillText(`${EP_NUM}-бөлүм`, 0, 236);
  ctx.restore();
}
Object.assign(SUB_COL, { nurlan: '#ffffff', meerim: '#ffd6e2', apa: '#ffe14a', ata: '#ffc89a', nurisa: '#9fe6ff', narr: '#e6d4ff', guest: '#ff9a9a', dos: '#9ff0c8' });
// субтитры: голос гостя — курсивом и красным
function subs(ctx, t, yAt = () => 1560) {
  const l = lineAt(t); if (!l) return;
  const k = (t - l.start) / l.dur;
  const c = chunks(l).find((c) => k < c.b) || chunks(l).slice(-1)[0];
  const a = clamp((t - l.start + 0.05) / 0.12) * (1 - range(t, l.start + l.dur + 0.4, l.start + l.dur + 0.55));
  subtitle(ctx, l.speaker === 'guest' ? `«${c.ky}»` : c.ky, yAt(t), SUB_COL[l.speaker] || '#fff', 56, a);
}

// ---------- герои ----------
const hijabBlue = hijab({ base: '#b9cbe0', dark: '#8299b6', light: '#e2ebf5', deep: '#64799a', inner: '#9fb4cf' });
function charMeerim(ex = {}) {
  return charAmina(Object.assign({ hairBack: hijabBlue.back, hairFront: (ctx, o) => { aminaFace(ctx, o); hijabBlue.front(ctx, o); }, iris: '#3a2418' }, ex));
}
function bodyMeerim(ctx, P) {
  const sw = 140, h = 520; neck(ctx, P, 72);
  fillTorso(ctx, torsoShape(sw, h), '#a796c8', '#c4b6e0', '#8e7cb4');
  ctx.fillStyle = '#f6efe8'; ctx.beginPath(); ctx.moveTo(-30, 60); ctx.lineTo(30, 60); ctx.lineTo(24, h); ctx.lineTo(-24, h); ctx.fill();
  [-1, 1].forEach((s) => { for (let i = 0; i < 6; i++) { const y = 180 + i * 56, x = s * (50 + i * 3); ellipse(ctx, x, y, 11, 11, i % 2 ? '#f2c8d4' : '#ffffff'); ellipse(ctx, x, y, 5, 5, '#8e7cb4'); } });
}
function charNurlan(ex = {}) {
  return Object.assign(charAzamat(), KG.skinD, { hairBack: hairNeat('#1a1210').back, hairFront: hairNeat('#1a1210').front, stubble: 0.25,
    eye: KG_EYE({ x: 40, w: 27, h: 12, ir: 12.5, tilt: 3, iris: '#2a1a10' }), brow: { y: -46, in: 14, out: 62, arch: 5, th: 11, color: '#141010' } }, ex);
}
const bodyNurlan = bodyMale({ inner: '#ffffff', collar: '#ffffff', jacket: ['#4a5068', '#3a4056', '#22263a'], lapel: '#2a2e44', sw: 162 });
const scarfMama = scarf('#7a2e4e', '#5a1e38', 'rgba(255,220,150,0.55)');
function charMama(ex = {}) { return Object.assign(charApa(), { hairBack: scarfMama.back, hairFront: scarfMama.front, wrinkles: 0.55 }, ex); }
const bodyMama = bodyVestFn(['#2a4a3a', '#3a5a48', '#1c3428'], ['#7a2e4e', '#4a1630'], '#e2b84a');
function charAta(ex = {}) {
  const hf = withMustache(hairGrey, '#5a5450');
  return Object.assign(charUncle(), { hairBack: null, hairFront: (ctx, o) => { hf.front(ctx, o); kalpak(ctx); }, stubble: 0.15, wrinkles: 0.85, bags: 0.8,
    brow: { y: -46, in: 12, out: 60, arch: 3, th: 14, color: '#4a4440' } }, ex);
}
const bodyAta = bodyMale({ inner: '#ece8e0', collar: '#f6f4ee', jacket: ['#3e4a3a', '#323e2e', '#1e281c'], lapel: '#1a2418', sw: 178 });
function charNurisa(ex = {}) {
  return Object.assign(charAzamat(), KG.skinB, { fw: 84, chin: 118, hairBack: hairAzamat.back, hairFront: hairAzamat.front, blush: 0.2,
    eye: KG_EYE({ x: 38, w: 27, h: 14, ir: 13, tilt: 3 }), brow: { y: -44, in: 14, out: 58, arch: 8, th: 9, color: '#1a1010' } }, ex);
}
const bodyNurisa = bodyMale({ inner: '#e8703a', innerDark: 'rgba(120,40,10,0.35)', sw: 150 });
Object.assign(SLV, { nurlan: ['#3a4056', '#ffffff'], meerim: ['#a796c8', null], mama: ['#3a5a48', '#e2b84a'], ata: ['#323e2e', '#f6f4ee'], nurisa: ['#e0643a', null] });
Object.assign(SHOULDER, { nurlan: 152, meerim: 126, mama: 164, ata: 166, nurisa: 140 });
Object.assign(CAST, {
  nurlan: [charNurlan, bodyNurlan, 'nurlan', 'nurlan'], meerim: [charMeerim, bodyMeerim, 'meerim', 'meerim'],
  apa: [charMama, bodyMama, 'mama', 'apa'], ata: [charAta, bodyAta, 'ata', 'ata'], nurisa: [charNurisa, bodyNurisa, 'nurisa', 'nurisa'],
});

// ---------- реквизит ----------
// старая фотография мальчика в рамке (тайна сериала)
function oldPhoto(ctx, x, y, s = 1, rot = 0, glowA = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (glowA > 0) glow(ctx, 0, 0, 260, `rgba(255,220,160,${0.5 * glowA})`);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-104, -128, 216, 266);
  ctx.fillStyle = '#7a4a24'; ctx.fillRect(-110, -136, 220, 272); ctx.fillStyle = '#5a3418'; ctx.fillRect(-110, 120, 220, 16);
  ctx.fillStyle = '#d8c4a0'; ctx.fillRect(-90, -116, 180, 232);
  ctx.save(); ctx.beginPath(); ctx.rect(-90, -116, 180, 232); ctx.clip();
  ctx.fillStyle = lg(ctx, 0, -116, 0, 116, [[0, '#c8b490'], [1, '#a8906a']]); ctx.fillRect(-90, -116, 180, 232);
  ctx.translate(0, 20); ctx.scale(0.5, 0.5);
  ctx.fillStyle = '#5a4a3a'; ctx.beginPath(); ctx.moveTo(-150, 260); ctx.quadraticCurveTo(-150, 120, 0, 110); ctx.quadraticCurveTo(150, 120, 150, 260); ctx.fill();
  drawHead(ctx, charNurisa({ t: 0, mOpen: 0, eyeOpen: 1, bob: 0, smile: 0.5, skin: '#e8c8a0', skinShade: '#c8a880', skinDeep: '#a88a60' }));
  ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = 'rgba(150,110,60,0.6)'; ctx.fillRect(-90, -116, 180, 232); ctx.restore();
  ctx.fillStyle = 'rgba(255,250,240,0.18)'; ctx.beginPath(); ctx.moveTo(-90, -116); ctx.lineTo(10, -116); ctx.lineTo(-90, 40); ctx.fill();
  ctx.restore();
}
// пиала с чаем; k — падение 0..1, потом осколки
function piala(ctx, x, y, s = 1, fall = 0, floor = 1500) {
  ctx.save();
  if (fall <= 0) { ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#f6f2ea'; ctx.beginPath(); ctx.arc(0, 0, 46, 0, Math.PI); ctx.fill(); ctx.fillStyle = '#a8642a'; ctx.beginPath(); ctx.ellipse(0, 0, 46, 12, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#2a5aa0'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 4, 38, 0.3, Math.PI - 0.3); ctx.stroke(); ctx.restore(); return; }
  const k = clamp(fall / 0.45), fy = y + easeInOutQ(k) * (floor - 20 - y);
  if (fall < 0.45) { ctx.translate(x + k * 60, fy); ctx.rotate(k * 2.4); ctx.scale(s, s); ctx.fillStyle = '#f6f2ea'; ctx.beginPath(); ctx.arc(0, 0, 46, 0, Math.PI); ctx.fill(); ctx.strokeStyle = '#2a5aa0'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 4, 38, 0.3, Math.PI - 0.3); ctx.stroke(); ctx.restore(); return; }
  const b = clamp((fall - 0.45) / 0.5), r = rng(11);
  ellipse(ctx, x + 60, floor, 40 + 150 * easeOut(b), 14 + 30 * easeOut(b), 'rgba(140,80,30,0.55)');
  for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.1 + r() * 0.8), d = easeOut(b) * (80 + r() * 160); ctx.save(); ctx.translate(x + 60 + Math.cos(a) * d * 1.6, floor - 10 + Math.sin(a) * d * 0.4 + easeInOutQ(b) * 10); ctx.rotate(r() * 6); ctx.fillStyle = i % 3 ? '#f6f2ea' : '#2a5aa0'; ctx.beginPath(); ctx.moveTo(-14, -6); ctx.lineTo(16, -10); ctx.lineTo(6, 12); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
function easeInOutQ(k) { return k * k; }
// дом: день
function homeBg(x, t) {
  kgRoom(x, t, { window: [640, 250, 340, 500], shyrdak: [80, 300, 460, 300] });
  x.fillStyle = '#6a3e20'; x.fillRect(110, 900, 380, 18); // полка
  oldPhoto(x, 200, 800, 0.55, -0.04); // старое фото
  x.fillStyle = '#e2b84a'; x.beginPath(); x.roundRect(330, 760, 110, 140, 12); x.fill(); x.fillStyle = '#f6efe8'; x.fillRect(342, 772, 86, 116); // грамота
}
// дом: ночь (тот же интерьер)
function homeNight(x, t, a = 0.62) { homeBg(x, t); x.save(); x.globalCompositeOperation = 'multiply'; x.fillStyle = `rgba(40,50,110,${a})`; x.fillRect(0, 0, W, H); x.restore(); }
// той: зал и двери (холодное начало)
function hallDoors(x, t, open) {
  toyHall(x, t); hallBanner(x);
  x.fillStyle = '#1a0a14'; x.fillRect(330, 520, 420, 900);
  if (open > 0) { x.save(); x.globalAlpha = open; x.fillStyle = lg(x, 540, 520, 540, 1420, [[0, '#fff8e8'], [1, '#ffd8a0']]); x.fillRect(330 + (1 - open) * 210, 520, 420 * open, 900); x.restore(); glow(x, 540, 960, 520 * open, `rgba(255,236,200,${0.55 * open})`); }
  [-1, 1].forEach((s) => { x.save(); x.translate(s < 0 ? 330 : 750, 0); x.scale(s * (1 - open * 0.8), 1); x.fillStyle = lg(x, 0, 0, 210, 0, [[0, '#6a3a22'], [1, '#4a2614']]); x.fillRect(0, 520, 210, 900); x.strokeStyle = '#e2b84a'; x.lineWidth = 6; x.strokeRect(28, 560, 154, 380); x.strokeRect(28, 980, 154, 380); x.restore(); });
  x.strokeStyle = '#f0e2c8'; x.lineWidth = 24; x.strokeRect(318, 508, 444, 924);
}
// силуэт в дверях
function silhouette(ctx, x, y, s, a = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#120a10';
  ctx.beginPath(); ctx.ellipse(0, -330, 62, 76, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-70, -250); ctx.quadraticCurveTo(-170, -230, -180, -100); ctx.lineTo(-170, 260); ctx.lineTo(-90, 260); ctx.lineTo(-80, 520); ctx.lineTo(80, 520); ctx.lineTo(90, 260); ctx.lineTo(170, 260); ctx.lineTo(180, -100); ctx.quadraticCurveTo(170, -230, 70, -250); ctx.fill();
  ctx.restore();
}
// гости за столами (силуэты)
function guestsRow(ctx, y, n = 9, s = 1, col = '#2a1420') {
  for (let i = 0; i < n; i++) { const x = (i + 0.5) * (W / n) + (i % 2) * 20; ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y - 120 * s, 44 * s, 52 * s, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.roundRect(x - 80 * s, y - 70 * s, 160 * s, 200 * s, 50 * s); ctx.fill(); }
}

// карточка ответа: бейдж ссылки и время (поверх реального скриншота админки)
function cardMeta(c, w, hh, m, o) {
  if (!m) return; c.save(); c.beginPath(); c.roundRect(0, 0, w, hh, 40); c.clip(); c.translate(m.x, m.y); c.scale(m.s, m.s);
  const SF = 'Arial, "Helvetica Neue", "Liberation Sans", sans-serif';
  if (o.badge) { c.fillStyle = '#ffffff'; c.fillRect(160, 1074, 290, 56); const gen = o.badge === 'gen'; c.fillStyle = gen ? '#e3f3ea' : '#e8ecfb'; c.beginPath(); c.roundRect(166, 1080, gen ? 270 : 258, 44, 22); c.fill();
    c.fillStyle = gen ? '#1c7348' : '#3a4aa8'; c.font = `700 27px ${SF}`; c.textAlign = 'left'; c.fillText(gen ? '🔗 Жалпы шилтеме' : '🔗 Жеке шилтеме', 184, 1112); }
  if (o.time) { c.fillStyle = '#ffffff'; c.fillRect(160, 1136, 290, 44); c.fillStyle = '#8a8f9a'; c.font = `400 28px ${SF}`; c.textAlign = 'left'; c.fillText(o.time, 168, 1168); }
  c.restore();
}
// баннер тоя с именами героев (поверх старого)
function hallBanner(x) { x.fillStyle = '#4a1630'; x.beginPath(); x.roundRect(80, 360, 920, 170, 30); x.fill(); x.font = '900 70px Montserrat'; x.textAlign = 'center'; x.fillStyle = '#e8c070'; x.fillText('НУРЛАН ♥ МЭЭРИМ', 540, 470); }
