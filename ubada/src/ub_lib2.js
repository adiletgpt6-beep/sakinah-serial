// ===== «УБАДА» 16–30: кошумча жардамчылар =====
const st = (id) => L(id).start, en = (id) => L(id).start + (L(id).dur || 3);
function L(id) { return (window.LINES || []).find((l) => l.id === id) || { start: 0, dur: 3 }; }
function relaxL(c, P, who) { arm(c, P, who, -1, [-182, 455], { pose: 'open', hs: 0.95 }); }
function bgL(x, name, blur, draw, t) { const [c, y] = layer(name); draw(y, t); drawBlurred(x, c, blur); }
function night(x, a = 0.6) { x.save(); x.globalCompositeOperation = 'multiply'; x.fillStyle = `rgba(40,50,110,${a})`; x.fillRect(0, 0, W, H); x.restore(); }
function fadeIn(ctx, lt, d = 0.4, col = '0,0,0') { if (lt < d) { ctx.fillStyle = `rgba(${col},${1 - lt / d})`; ctx.fillRect(0, 0, W, H); } }
const phoneArm = (pc = [110, 170]) => (c, P, who) => { relaxL(c, P, who); phoneInHand(c, P, who, '#f6efe8', pc, 1.4); };
const gestR = (t, a, b, to = [140, 240]) => (c, P, who) => { relaxL(c, P, who); arm(c, P, who, 1, t > a && t < b ? to : [182, 455], { pose: 'open' }); };
const atEar = (c, P, who) => { relaxL(c, P, who); phoneAtEar(c, P, who, 1); };
const heartHands = (c, P, who) => { arm(c, P, who, -1, [-40, 200], { pose: 'open', inward: true }); arm(c, P, who, 1, [40, 200], { pose: 'open', inward: true }); };
const prayHands = (c, P, who) => { arm(c, P, who, -1, [-70, 150], { pose: 'open', inward: true }); arm(c, P, who, 1, [70, 150], { pose: 'open', inward: true }); };

// жаңы каармандар (үнсүз): Жолдошбек, сот
function charZhol(ex = {}) {
  return Object.assign(charManager(), KG.skinA, { fw: 100, chin: 136, jaw: 0.6, hairFront: withMustache(hairMillionaire, '#2a2220').front, stubble: 0.3, bags: 0.8, wrinkles: 0.5,
    brow: { y: -48, in: 10, out: 60, arch: 2, th: 14, color: '#2a2220' } }, ex);
}
const bodyZhol = bodyMale({ inner: '#ffffff', collar: '#ffffff', jacket: ['#2a2c34', '#1e2028', '#14161c'], lapel: '#101216', sw: 186 });
function charJudge(ex = {}) { return Object.assign(charUncle(), { hairBack: hairGrey.back, hairFront: hairGrey.front, wrinkles: 0.6 }, ex); }
const bodyJudge = bodyMale({ inner: '#f2eee6', collar: '#ffffff', jacket: ['#1a1a22', '#121218', '#0a0a10'], lapel: '#0a0a10', sw: 200 });
CAST.zhol = [charZhol, bodyZhol, 'zhol', 'zhol'];
CAST.judge = [charJudge, bodyJudge, 'judge', 'judge'];
Object.assign(SLV, { zhol: ['#1e2028', '#ffffff'], judge: ['#121218', '#ffffff'] }); Object.assign(SHOULDER, { zhol: 168, judge: 172 });

// ---------- фондор ----------
function studioBg(x, t) {
  kgRoom(x, t, { window: [640, 260, 340, 480] });
  x.fillStyle = '#6a4a34'; x.fillRect(60, 1060, 960, 40); x.fillStyle = '#4a3424'; x.fillRect(90, 1100, 30, 200); x.fillRect(960, 1100, 30, 200);
  [[180, 860], [560, 860]].forEach(([mx, my]) => { x.fillStyle = '#1c1e26'; x.beginPath(); x.roundRect(mx, my, 300, 190, 14); x.fill(); x.fillStyle = lg(x, 0, my, 0, my + 190, [[0, '#f4d6e0'], [1, '#e8b8c8']]); x.fillRect(mx + 12, my + 12, 276, 160); x.fillStyle = '#2a2c34'; x.fillRect(mx + 135, my + 190, 30, 50); });
  x.fillStyle = '#ffffff'; x.font = '900 40px Montserrat'; x.textAlign = 'center'; x.fillStyle = '#8a3a5a'; x.fillText('SAKINAH STUDIO', 300, 220);
}
function studioBroken(x, t) {
  studioBg(x, t); x.fillStyle = 'rgba(30,20,20,0.35)'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#efe6dc'; x.fillRect(150, 860, 760, 200); // компьютерлер жок
  x.strokeStyle = '#3a2a20'; x.lineWidth = 5; [[200, 900, 260, 1000], [600, 880, 700, 1020]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); });
  x.fillStyle = '#f6f2ea'; for (let i = 0; i < 9; i++) { x.save(); x.translate(120 + i * 105, 1240 + (i % 3) * 30); x.rotate((i % 4 - 1.5) * 0.4); x.fillRect(-40, -28, 80, 56); x.restore(); }
}
function courtBg(x, t) {
  x.fillStyle = lg(x, 0, 0, 0, H, [[0, '#7a5a40'], [0.6, '#6a4a30'], [1, '#3a2818']]); x.fillRect(0, 0, W, H);
  for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.04)'; x.fillRect(i * 140, 0, 140, 1000); }
  // желек жана герб
  x.fillStyle = '#e8112d'; x.fillRect(430, 180, 220, 140); ellipse(x, 540, 250, 40, 40, '#ffd200'); x.strokeStyle = '#e8112d'; x.lineWidth = 5; x.beginPath(); x.arc(540, 250, 24, 0, 7); x.stroke();
  x.fillStyle = '#4a3020'; x.fillRect(90, 820, 900, 260); x.fillStyle = '#5a3a24'; x.fillRect(70, 800, 940, 34);
  x.fillStyle = lg(x, 0, 1080, 0, H, [[0, '#5a4030'], [1, '#2a1c12']]); x.fillRect(0, 1080, W, H - 1080);
}
function mosqueNight(x, t) {
  x.fillStyle = lg(x, 0, 0, 0, H, [[0, '#0e1430'], [0.6, '#1e2a50'], [1, '#2a2a3a']]); x.fillRect(0, 0, W, H);
  const r = rng(5); x.fillStyle = '#fff'; for (let i = 0; i < 60; i++) { x.globalAlpha = 0.3 + r() * 0.6; x.fillRect(r() * W, r() * 700, 3, 3); } x.globalAlpha = 1;
  ellipse(x, 860, 220, 50, 50, '#f4ecd0'); ellipse(x, 880, 210, 46, 46, '#0e1430');
  x.fillStyle = '#d8d0c0'; x.fillRect(220, 700, 640, 480); x.fillStyle = '#c8bca8'; x.beginPath(); x.arc(540, 700, 230, Math.PI, 0); x.fill();
  x.fillStyle = '#d8c070'; x.fillRect(536, 420, 8, 60); x.fillStyle = '#d8d0c0'; x.fillRect(900, 380, 70, 800); x.beginPath(); x.moveTo(890, 380); x.lineTo(935, 280); x.lineTo(980, 380); x.fill();
  x.fillStyle = '#f2d890'; x.beginPath(); x.roundRect(480, 900, 120, 280, [60, 60, 0, 0]); x.fill();
  [300, 720].forEach((wx) => { x.fillStyle = '#f2d890'; x.beginPath(); x.roundRect(wx, 820, 70, 130, [35, 35, 0, 0]); x.fill(); });
  x.fillStyle = '#2a2a34'; x.fillRect(0, 1180, W, H - 1180);
}
function corridorBg(x, t) { hospitalBg(x, t); x.fillStyle = 'rgba(255,255,255,0.18)'; x.fillRect(0, 0, W, H); }
function weddingHall(x, t) {
  kgRoom(x, t, { shyrdak: [140, 220, 800, 560] });
  for (let i = 0; i < 3; i++) { x.strokeStyle = ['#f4c8d8', '#fbe6c4', '#d8ecd8'][i]; x.lineWidth = 14; x.beginPath(); x.moveTo(0, 140 + i * 40); x.quadraticCurveTo(540, 320 + i * 40, W, 140 + i * 40); x.stroke(); }
  const r = rng(9); for (let i = 0; i < 26; i++) { const px = r() * W, py = 160 + r() * 200; ellipse(x, px, py, 10, 10, ['#ffd27a', '#ffb0c8', '#ffffff'][i % 3]); }
}
function balloons(ctx, t, n = 8) {
  const r = rng(3); for (let i = 0; i < n; i++) { const x = 60 + r() * 960, y = 260 + r() * 300 + Math.sin(t * 1.3 + i) * 12, c = ['#f06a8a', '#ffd27a', '#7ac8f0', '#a88af0'][i % 4];
    ctx.strokeStyle = 'rgba(80,60,60,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y + 60); ctx.lineTo(x + 10, y + 220); ctx.stroke(); ellipse(ctx, x, y, 48, 60, c); ellipse(ctx, x - 14, y - 20, 10, 16, 'rgba(255,255,255,0.5)'); }
}
function cake80(ctx, x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#f6e6d8'; ctx.beginPath(); ctx.roundRect(-150, -120, 300, 120, 16); ctx.fill(); ctx.fillStyle = '#f2c8d4'; ctx.beginPath(); ctx.roundRect(-100, -210, 200, 95, 14); ctx.fill();
  ctx.fillStyle = '#e8b04a'; ctx.font = '900 70px Montserrat'; ctx.textAlign = 'center'; ctx.fillText('80', 0, -230);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(-170, 0, 340, 14); ctx.restore();
}
function cane(c, P, who) { relaxL(c, P, who); arm(c, P, who, 1, [150, 430], { pose: 'fist' }); c.strokeStyle = '#6a4a2a'; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(160, 420); c.lineTo(190, 980); c.stroke(); }

// ---------- телефон экрандары ----------
// жалпы билдирүү: o = {title, lines:[], time, col, sub}
function msg2(c, w, hh, k, o) {
  c.fillStyle = '#f2f3f7'; c.fillRect(0, 0, w, hh);
  c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, 150); ellipse(c, 70, 80, 36, 36, o.col || '#8a8a9a');
  c.fillStyle = '#1a1a2a'; c.font = '700 38px Montserrat'; c.textAlign = 'left'; let tf = 38; while (c.measureText(o.title).width > w - 170) { tf -= 1; c.font = `700 ${tf}px Montserrat`; } c.fillText(o.title, 124, 94);
  if (o.sub) { c.fillStyle = '#8a8a9a'; c.font = '500 24px Montserrat'; c.fillText(o.sub, 124, 128); }
  const a = clamp(k * 2); c.save(); c.globalAlpha = a; c.translate(0, (1 - easeOut(clamp(k * 2))) * 40);
  let fs = 34; c.font = `600 ${fs}px Montserrat`; const wid = Math.max(...o.lines.map((s) => c.measureText(s).width)); if (wid > w - 120) { fs = Math.floor(fs * (w - 120) / wid); c.font = `600 ${fs}px Montserrat`; }
  const bh = 120 + o.lines.length * fs * 1.6;
  c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(24, 220, w - 60, bh, 28); c.fill();
  c.fillStyle = '#1a1a2a'; o.lines.forEach((s, i) => c.fillText(s, 50, 300 + i * fs * 1.6));
  c.fillStyle = '#8a8a9a'; c.font = '500 28px Montserrat'; c.fillText(o.time || '22:14', 60, 220 + bh - 30);
  c.restore();
}
// чакыруу (реалдуу скриншот): тил, саламдашуу жана текст алмашат. o = {names, greet, sub, lang, cy, z, menu, sel, type}
const LANGS6 = ['Кыргызча', 'Русский', 'Қазақша', 'O‘zbekcha', 'Türkçe', 'English'];
function envGreet(c, w, hh, o) {
  const m = shotAt(c, w, hh, 'tpl_env_aiperi', 400, o.cy ?? 330, o.z ?? 1.12); if (!m) return null;
  c.save(); c.beginPath(); c.roundRect(0, 0, w, hh, 40); c.clip();
  const band = (ya, yb) => { const [, y0] = m.p(0, ya), [, y1] = m.p(0, yb), f = 10 * m.s;
    c.fillStyle = lg(c, 0, y0 - f, 0, y1 + f, [[0, 'rgba(247,240,235,0)'], [0.12, 'rgba(247,241,236,1)'], [0.88, 'rgba(246,240,235,1)'], [1, 'rgba(246,240,235,0)']]); c.fillRect(0, y0 - f, w, y1 - y0 + 2 * f); };
  band(168, 200); band(205, 300); band(306, 350);
  c.textAlign = 'center'; c.fillStyle = '#9a8460'; c.font = `500 ${26 * m.s}px Georgia, serif`; c.fillText(o.names || 'Н У Р И Я   &   А Д И Л Е Т', w / 2, m.p(0, 194)[1]);
  const full = o.greet, n = o.type !== undefined ? Math.round(clamp(o.type) * full.length) : full.length;
  let fs = 60 * m.s; c.font = `italic 600 ${fs}px Georgia, serif`; while (c.measureText(full).width > w * 0.9) { fs *= 0.95; c.font = `italic 600 ${fs}px Georgia, serif`; }
  c.fillStyle = '#8a5468'; const tw = c.measureText(full).width; c.textAlign = 'left'; c.fillText(full.slice(0, n), w / 2 - tw / 2, m.p(0, 272)[1]); c.textAlign = 'center';
  if (o.sub) { c.fillStyle = '#5a3a4a'; let sf = 30 * m.s; c.font = `italic ${sf}px Georgia, serif`; while (c.measureText(o.sub).width > w * 0.92) { sf *= 0.95; c.font = `italic ${sf}px Georgia, serif`; } c.fillText(o.sub, w / 2, m.p(0, 338)[1]); }
  const by = m.p(30, 28)[1], bx = Math.max(24, m.p(30, 28)[0]), bw = 250 * m.s, bh = 80 * m.s;
  c.fillStyle = '#fbf8f2'; c.beginPath(); c.roundRect(bx, by, bw, bh, bh / 2); c.fill(); c.strokeStyle = '#d8c4a0'; c.lineWidth = 2; c.stroke();
  c.fillStyle = '#3a3030'; c.textAlign = 'left'; c.font = `${30 * m.s}px Georgia, serif`; c.fillText('🌐 ' + LANGS6[o.lang ?? 0] + ' ˅', bx + 22 * m.s, by + 52 * m.s);
  if (o.menu > 0) {
    const ih = 80 * m.s; c.save(); c.globalAlpha = clamp(o.menu * 2); const my = by + bh + 12 * m.s, mw = bw * 1.25;
    c.fillStyle = '#ffffff'; c.shadowColor = 'rgba(0,0,0,0.2)'; c.shadowBlur = 20; c.beginPath(); c.roundRect(bx, my, mw, ih * 6, 20); c.fill(); c.shadowColor = 'transparent';
    c.fillStyle = '#f0e6ea'; c.fillRect(bx, my + (o.sel ?? o.lang ?? 0) * ih, mw, ih);
    c.fillStyle = '#3a3030'; c.font = `${30 * m.s}px Georgia, serif`; LANGS6.forEach((nn, i) => c.fillText(nn, bx + 24 * m.s, my + i * ih + 52 * m.s));
    m.menuY = (i) => my + i * ih + ih / 2; m.menuX = bx + mw / 2;
    c.restore();
  }
  m.lang = [bx + bw / 2, by + bh / 2];
  c.restore(); return m;
}
// конок анкетасы (реалдуу скриншот tpl_rsvp). o = {cy, z, name, count, wish, nameK}
function rsvpReal(c, w, hh, o) {
  const m = shotAt(c, w, hh, 'tpl_rsvp', 400, o.cy ?? 700, o.z ?? 1.0); if (!m) return null;
  c.save(); c.beginPath(); c.roundRect(0, 0, w, hh, 40); c.clip(); c.translate(m.x, m.y); c.scale(m.s, m.s);
  const G = '400 30px Georgia, serif';
  if (o.name !== undefined) { c.fillStyle = '#f9efe8'; c.fillRect(80, 412, 600, 52); const n = Math.round(clamp(o.nameK ?? 1) * o.name.length); c.fillStyle = '#5a4a48'; c.font = G; c.textAlign = 'left'; c.fillText(o.name.slice(0, n), 92, 450); }
  if (o.count !== undefined) { c.fillStyle = '#fcf8f5'; c.beginPath(); c.arc(276, 1027, 30, 0, 7); c.fill(); c.fillStyle = '#7a5a5a'; c.font = '400 34px Georgia, serif'; c.textAlign = 'center'; c.fillText(String(o.count), 276, 1039); }
  if (o.wish !== undefined) { c.fillStyle = '#f9f3ef'; c.fillRect(70, 1212, 620, 110); c.fillStyle = '#5a4a48'; c.font = '400 27px Georgia, serif'; c.textAlign = 'left'; const ls = wrapLines(c, o.wish, 590); ls.slice(0, 3).forEach((l, i) => c.fillText(l, 82, 1250 + i * 36)); }
  c.restore(); return m;
}
// админка + издөө/чыпка/CSV. o — admScreen параметрлери + {search, searchK, ring:[x0,y0,x1,y1,k], csv}
function admX(c, w, hh, o) {
  const m = admScreen(c, w, hh, o); if (!m) return null;
  c.save(); c.beginPath(); c.roundRect(0, 0, w, hh, 40); c.clip(); c.translate(m.x, m.y); c.scale(m.s, m.s);
  const SF = 'Arial, "Helvetica Neue", "Liberation Sans", sans-serif';
  if (o.search !== undefined) { c.fillStyle = '#ffffff'; c.fillRect(100, 640, 640, 60); const n = Math.round(clamp(o.searchK ?? 1) * o.search.length); c.fillStyle = '#23283b'; c.font = `400 32px ${SF}`; c.textAlign = 'left'; c.fillText(o.search.slice(0, n) + ((o.searchK ?? 1) < 1 ? '|' : ''), 118, 680); }
  if (o.ring) { const [x0, y0, x1, y1, k] = o.ring; if (k > 0) { c.strokeStyle = `rgba(255,122,168,${Math.min(1, k * 3)})`; c.lineWidth = 8; c.beginPath(); c.roundRect(x0, y0, x1 - x0, y1 - y0, 20); c.stroke(); } }
  if (o.csv > 0) { c.save(); c.globalAlpha = clamp(o.csv * 3); c.fillStyle = '#23283b'; c.beginPath(); c.roundRect(140, 1480, 520, 90, 45); c.fill(); c.fillStyle = '#fff'; c.font = `700 30px ${SF}`; c.textAlign = 'center'; c.fillText('⬇  CSV — жүктөлдү', 400, 1536); c.restore(); }
  c.restore(); return m;
}
// админкадагы реалдуу элементтердин координаталары (800×1640)
const ADM = { refresh: [155, 239], csv: [375, 239], search: [399, 667], fAll: [156, 795], fGen: [399, 795], fPer: [640, 795], tAll: [156, 923], tYes: [399, 923], tNo: [640, 923] };
const RSV = { name: [300, 440], yes: [267, 667], minus: [165, 1027], plus: [423, 1027], wish: [399, 1263], send: [399, 1522] };
// чакыруудагы музыка баскычы (tpl_venue)
function venueTop(c, w, hh, k, tapAt = 0.8) { const m = shotAt(c, w, hh, 'tpl_venue', 400, 300, 1.15); if (m) { const [bx, by] = m.p(730, 66); tapFx(c, bx, by, range(k, tapAt, tapAt + 0.6)); if (k > tapAt + 0.3) { c.strokeStyle = 'rgba(160,90,110,0.7)'; c.lineWidth = 4; for (let i = 0; i < 3; i++) { const p = ((k * 1.2 + i / 3) % 1); c.globalAlpha = 1 - p; c.beginPath(); c.arc(bx, by, 40 + p * 90, -0.6, 0.6); c.stroke(); } c.globalAlpha = 1; } } return m; }
// жалпы жарнама блогу: segs = [[t0, t1, fn(c,w,hh,k), tags]], subs көтөрүлөт
function adBlock(ctx, t, segs, P = charDos(), sleeve = SHIRTC) {
  for (const [a, b, fn, tags] of segs) if (t >= a && t < b) { const k = t - a; phoneCloseup(ctx, t, k, (c, w, hh) => fn(c, w, hh, k), P, sleeve); if (tags) showTags(ctx, k, tags, 200); return true; }
  return false;
}
function inAd(t, segs) { return segs.some(([a, b]) => t >= a && t < b); }
// студия (Дос менен Ильяс)
function studioDuo(x, t, o = {}) {
  const fx = focusX(t, { ilyas: 320, dos: 760, erlan: 540 }, 540);
  x.save(); cam(x, lerp(540, fx, 0.45), 1090, o.z ?? 1.18);
  bgL(x, 'sd_bg', 6, o.bg || studioBg, t);
  person(x, 'ilyas', 320, 1300, 1.0, t, Object.assign({ smile: 0.35, look: [0.8, 0] }, o.il || {}), o.ilO || {});
  person(x, 'dos', 760, 1290, 1.0, t, Object.assign({ smile: 0.6, browRaise: 0.4, look: [-0.8, 0] }, o.ds || {}), o.dsO || { arms: phoneArm([90, 160]) });
  x.restore();
}
// бул бөлүмдүн финалы: freeze + «Уландысы бар»
function cliff(ctx, t, name, fz, fn, cx = 540, cy = H * 0.4) {
  if (t < fz) { fn(ctx, t); return; }
  freezeFrame(ctx, name, fz, (x, tt) => { x.fillStyle = '#000'; x.fillRect(0, 0, W, H); fn(x, tt); }, t - fz, cx, cy, 1.25);
  toBeContinued(ctx, t - fz - 0.1);
}
function bag2(c, x, y, s = 1, open = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = '#4a2a14'; c.lineWidth = 16; c.beginPath(); c.arc(0, -120, 90, Math.PI, 0); c.stroke();
  c.fillStyle = '#7a4a24'; c.beginPath(); c.roundRect(-200, -120, 400, 260, 30); c.fill();
  c.fillStyle = '#5a3418'; c.fillRect(-200, -120, 400, 40 + open * 30);
  if (open > 0) { c.fillStyle = '#2a1808'; c.beginPath(); c.ellipse(0, -110, 170 * open, 30 * open, 0, 0, 7); c.fill(); }
  c.restore();
}
function money2(c, x, y, n = 4, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? '#6aa86a' : '#5a9a5a'; c.fillRect(-90 + (i % 2) * 14, -i * 26, 180, 24); c.strokeStyle = '#2a5a2a'; c.lineWidth = 3; c.strokeRect(-90 + (i % 2) * 14, -i * 26, 180, 24); c.fillStyle = '#f2f0d8'; c.fillRect(-20 + (i % 2) * 14, -i * 26, 40, 24); } c.restore(); }
// таймер (реалдуу скриншот) — экранга батат, кесилген
function countdown2(c, w, hh, k, vals) { c.save(); c.beginPath(); c.roundRect(0, 0, w, hh, 40); c.clip(); const m = countdownScreen(c, w, hh, k, 1.2, vals); c.restore(); return m; }
// көчө, башка жазуу менен (дарыкананын ордуна)
function signStreet(label, col) { return (x, t) => { dayStreet(x, t); x.fillStyle = col; x.beginPath(); x.roundRect(430, 450, 560, 120, 24); x.fill(); x.fillStyle = '#fff'; x.font = '900 62px Montserrat'; x.textAlign = 'center'; x.fillText(label, 710, 534); }; }
const shopStreet = signStreet('ДҮКӨН', '#d9822b');
const courtStreet = signStreet('СОТ', '#2a3a6a');
