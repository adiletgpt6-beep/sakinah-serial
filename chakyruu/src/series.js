// ===== Общие функции сериала «Чакыруу» (все серии) =====
// window.EP_NUM — номер серии (название в начале и плашка «N+1-БӨЛҮМ ЖАКЫНДА»)
const EP_NUM = window.EP_NUM || 1;
const SHOW_RU = false; // русские субтитры выключены
const SUITC = '#22305a', SHIRTC = '#eeecf2';
const SLV = { azamat: [SUITC, '#f4f2f6'], aidana: ['#d8949f', null], dos: [SHIRTC, '#ffffff'], apa: ['#4e1a3c', '#e2b84a'] };
function cam(ctx, cx, cy, z) { ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy); }

function bgLayer(name, blur, draw, t) { const [c, x] = layer(name); draw(x, t); drawBlurred(ctx, c, blur); }

// плечо (локальные коорд. тела) -> локоть (IK, локоть наружу) -> запястье -> кисть с пальцами
function arm(c, P, who, side, wr, o = {}) {
  const sh = [side * SHOULDER[who], 70], L1 = o.L1 ?? 215, L2 = o.L2 ?? 205;
  let el = o.el;
  if (!el) {
    const dx = wr[0] - sh[0], dy = wr[1] - sh[1], D = Math.hypot(dx, dy) || 1, d = Math.min(D, L1 + L2 - 2);
    const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, L1 * L1 - a * a));
    const ux = dx / D, uy = dy / D; let nx = -uy, ny = ux; const out = (o.inward ? -1 : 1) * side;
    if (nx * out * 0.6 + ny * (o.up ? -1 : 1) < 0) { nx = -nx; ny = -ny; }
    el = [sh[0] + ux * a + nx * hh, sh[1] + uy * a + ny * hh];
  }
  const [sl, cuff] = SLV[who];
  limb(c, sh, el, wr, o.sleeve || sl, { cuff: o.cuff === undefined ? cuff : o.cuff, w0: o.w0, w1: o.w1, w2: o.w2 });
  if (o.pose !== 'none') { const rot = o.rot ?? Math.atan2(wr[0] - el[0], -(wr[1] - el[1])); handF(c, wr[0], wr[1], o.hs ?? 1.0, P, rot + (o.drot || 0), o.pose || 'open', o.flip ?? -side, o.spread || 0); }
  return el;
}

// рисовать в локальных координатах персонажа (x, y, s)
function inLocal(ctx, x, y, s, fn) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fn(ctx); ctx.restore(); }

function ringBox(c, t) {
  rrect(c, -90, -20, 180, 100, 14); c.fillStyle = '#8a1a2a'; c.fill();
  c.save(); c.translate(0, -20); c.scale(1, -0.6); rrect(c, -90, 0, 180, 110, 14); c.fillStyle = '#a02434'; c.fill(); c.restore();
  ellipse(c, 0, 10, 70, 30, '#f6eef0');
  c.strokeStyle = '#f2c94c'; c.lineWidth = 10; c.beginPath(); c.ellipse(0, -6, 30, 20, 0, 0, 7); c.stroke();
  ellipse(c, 0, -32, 16, 14, '#e8f6ff'); glow(c, 0, -32, 90, 'rgba(220,240,255,0.9)', 0.6 + 0.4 * Math.sin(t * 6));
}

// реальные экраны шаблона/админки внутри телефона
function shotAt(c, w, h, name, cx, cy, z = 1, a = 1) {
  const im = SCR[name]; if (!im) return null;
  const s = Math.max(w / im.width, h / im.height) * z, iw = im.width * s, ih = im.height * s;
  const x = clamp(w / 2 - cx * s, w - iw, 0), y = clamp(h / 2 - cy * s, h - ih, 0);
  c.save(); c.beginPath(); c.roundRect(0, 0, w, h, 40); c.clip(); c.globalAlpha *= a; c.drawImage(im, x, y, iw, ih); c.restore();
  return { s, x, y, p: (px, py) => [x + px * s, y + py * s] };
}

function tapFx(c, x, y, k, col = '255,120,170') {
  if (k <= 0 || k >= 1) return;
  c.save(); c.strokeStyle = `rgba(${col},${1 - k})`; c.lineWidth = 10; c.beginPath(); c.arc(x, y, 20 + k * 90, 0, 7); c.stroke();
  c.fillStyle = `rgba(${col},${0.35 * (1 - k)})`; c.beginPath(); c.arc(x, y, 34, 0, 7); c.fill(); c.restore();
}

function pill(ctx, text, x, y, k, col = '#ff7aa8') {
  if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(x, y); const s = 0.7 + 0.3 * easeOut(clamp(k)) + Math.sin(clamp(k) * Math.PI) * 0.06; ctx.scale(s, s);
  ctx.font = '900 50px Montserrat'; const w = ctx.measureText(text).width + 120;
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-w / 2, -48, w, 96, 48); ctx.fill(); ctx.shadowColor = 'transparent';
  ellipse(ctx, -w / 2 + 50, 0, 24, 24, col); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-w / 2 + 38, 0); ctx.lineTo(-w / 2 + 47, 10); ctx.lineTo(-w / 2 + 62, -10); ctx.stroke();
  ctx.fillStyle = '#2a1a24'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(text, -w / 2 + 90, 3); ctx.restore();
}

// ---------- 2. Апа: «600 человек!» ----------
function roomBg(x, t) { kgRoom(x, t, { shyrdak: [140, 220, 800, 560], shelf: [700, 900] }); }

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

// диван (спинка / сиденье спереди)
function sofaBack(ctx) {
  ctx.fillStyle = lg(ctx, 0, 980, 0, 1600, [[0, '#2f6a66'], [1, '#1c4442']]); ctx.beginPath(); ctx.roundRect(-60, 980, W + 120, 640, 80); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(W / 2, 1010); ctx.lineTo(W / 2, 1560); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.roundRect(-20, 1000, W + 40, 40, 20); ctx.fill();
}

function sofaFront(ctx) {
  ctx.fillStyle = lg(ctx, 0, 1540, 0, H, [[0, '#3a7a74'], [0.15, '#2a5e5a'], [1, '#163634']]); ctx.beginPath(); ctx.roundRect(-60, 1540, W + 120, 520, 60); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.roundRect(-40, 1548, W + 80, 26, 13); ctx.fill();
}

function linkIcon(ctx, x, y, r) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#7a4adf'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  ctx.rotate(-Math.PI / 4); ctx.strokeStyle = '#fff'; ctx.lineWidth = r * 0.13;
  ctx.beginPath(); ctx.roundRect(-r * 0.62, -r * 0.2, r * 0.62, r * 0.4, r * 0.2); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(0, -r * 0.2, r * 0.62, r * 0.4, r * 0.2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-r * 0.25, 0); ctx.lineTo(r * 0.25, 0); ctx.stroke();
  ctx.restore();
}

function sStudio(ctx, t, lt) {
  studio(ctx, t);
  const P = charDos(), sp = lip('dos', t);
  const h = charDos({ t, mOpen: sp * 0.85, smile: 0.8, browRaise: 0.3, eyeOpen: blink(lt, 1, 2.6), bob: Math.sin(t * 5) * 2 });
  drawChar2(ctx, 540, 1180, 1.55, bodyDos, P, h, Math.sin(lt * 1.3) * 0.02, {});
  studioDesk(ctx);
  // руки на столе; правая показывает на плашку, в конце — «жазылыңыз»
  const g = easeInOut(range(lt, 0.7, 1.2)) * (1 - easeInOut(range(lt, 5.6, 6.0))), g2 = easeOut(range(lt, 6.1, 6.5));
  const wv = Math.sin(lt * 6) * 10;
  inLocal(ctx, 540, 1180, 1.55, (c) => {
    arm(c, P, 'dos', -1, [-120, 285], { pose: 'fist', hs: 1.0, rot: 0.5 });
    arm(c, P, 'dos', 1, [lerp(lerp(120, 270, g), 250, g2) + (g + g2) * wv * 0.5, lerp(lerp(285, -10, g), 20, g2)], { pose: g + g2 > 0.3 ? 'wave' : 'fist', spread: 0.5, hs: 1.05, rot: g + g2 > 0.3 ? undefined : -0.5 });
  });
  // плашка с призывом: ссылка в профиле + WhatsApp
  const k = easeOut(range(lt, 0.6, 1.0)), k1 = easeOut(range(lt, 2.2, 2.6)), k2 = easeOut(range(lt, 4.3, 4.7));
  if (k > 0) {
    ctx.save(); ctx.globalAlpha = k; ctx.translate(W / 2, 250 + (1 - k) * 40);
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
    ctx.fillStyle = 'rgba(253,246,240,0.97)'; ctx.beginPath(); ctx.roundRect(-470, -120, 940, 380, 36); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.textAlign = 'center'; ctx.fillStyle = '#9a4a68'; ctx.font = '900 40px Montserrat'; ctx.fillText('Онлайн чакыруу керекпи?', 0, -55);
    ctx.textAlign = 'left';
    if (k1 > 0) { ctx.save(); ctx.globalAlpha = k * k1; ctx.translate((1 - k1) * -40, 0);
      linkIcon(ctx, -370, 45, 50); ctx.fillStyle = '#1a1a1a'; ctx.font = '900 48px Montserrat'; ctx.fillText('Профилдеги шилтеме', -298, 40);
      ctx.fillStyle = '#777'; ctx.font = '800 30px Montserrat'; ctx.fillText('профилдин башында ↑', -298, 82); ctx.restore(); }
    if (k2 > 0) { ctx.save(); ctx.globalAlpha = k * k2; ctx.translate((1 - k2) * -40, 0);
      waIcon(ctx, -370, 175, 50); ctx.fillStyle = '#128c4a'; ctx.font = '900 32px Montserrat'; ctx.fillText("же WhatsApp'ка жазыңыз", -298, 150);
      ctx.fillStyle = '#1a1a1a'; ctx.font = '900 54px Montserrat'; ctx.fillText('+996 998 083 828', -298, 208); ctx.restore(); }
    ctx.restore();
  }
  // «2-бөлүм жакында» + кнопка подписки
  if (g2 > 0) {
    const tap = range(lt, 7.2, 7.7), on = lt > 7.45;
    ctx.save(); ctx.globalAlpha = g2; ctx.translate(W / 2, 1190 + (1 - g2) * 60);
    ctx.fillStyle = 'rgba(30,8,16,0.82)'; ctx.beginPath(); ctx.roundRect(-430, -110, 860, 220, 40); ctx.fill();
    ctx.strokeStyle = 'rgba(242,201,76,0.8)'; ctx.lineWidth = 4; ctx.stroke();
    ctx.textAlign = 'center'; ctx.fillStyle = '#ffd83a'; ctx.font = '900 50px Montserrat'; ctx.fillText(window.STUDIO_NEXT || `${EP_NUM + 1}-БӨЛҮМ ЖАКЫНДА`, 0, -38);
    const bs = 1 + Math.sin(clamp(tap) * Math.PI) * -0.08;
    ctx.save(); ctx.translate(0, 45); ctx.scale(bs, bs);
    ctx.fillStyle = on ? '#4a4a52' : '#e0245e'; ctx.beginPath(); ctx.roundRect(-230, -40, 460, 80, 40); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = '900 40px Montserrat'; ctx.fillText(on ? (window.STUDIO_BTN_ON || '✓ Жазылдыңыз') : (window.STUDIO_BTN || '+ Жазылуу'), 0, 14);
    ctx.restore();
    tapFx(ctx, 120, 45, tap, '255,255,255');
    ctx.restore();
  }
}

// ---------- субтитры ----------
function chunks(l) {
  // делим длинную реплику на предложения, время — пропорционально длине
  const parts = l.ky.match(/[^.!?:—]+[.!?:—…]*\s*/g).map((s) => s.trim()).filter(Boolean);
  const ru = (l.ru || "").match(/[^.!?:—]+[.!?:—…]*\s*/g)?.map((s) => s.trim()).filter(Boolean) || [];
  if (parts.length < 2 || l.ky.length < 45) return [{ a: 0, b: 1, ky: l.ky, ru: l.ru }];
  const tot = parts.reduce((s, p) => s + p.length, 0); let acc = 0;
  return parts.map((p, i) => { const a = acc / tot; acc += p.length; return { a, b: acc / tot, ky: p, ru: parts.length === ru.length ? ru[i] : (i === 0 ? l.ru : '') }; });
}

function subs(ctx, t, yAt = () => 1560) {
  const l = lineAt(t); if (!l) return;
  const k = (t - l.start) / l.dur;
  const c = chunks(l).find((c) => k < c.b) || chunks(l).slice(-1)[0];
  const a = clamp((t - l.start + 0.05) / 0.12) * (1 - range(t, l.start + l.dur + 0.4, l.start + l.dur + 0.55));
  const col = { azamat: '#ffffff', aidana: '#ffd6e2', apa: '#ffe14a', dos: '#9ff0c8', manager: '#bcd4ff', uncle: '#ffc89a', chongapa: '#e6d4ff', aiperi: '#9fe6ff' }[l.speaker] || '#fff';
  const y = yAt(t);
  subtitle(ctx, c.ky, y, col, 56, a);
  if (SHOW_RU && c.ru) subtitle(ctx, c.ru, y + (c.ky.length > 30 ? 120 : 76), 'rgba(255,255,255,0.8)', 34, a * 0.9);
}

// название сериала и номер серии — просто текстом поверх первой сцены (без плашек)
function openTitle(ctx, t) {
  const a = clamp((t - 0.2) / 0.4) * (1 - range(t, 3.4, 4.0)); if (a <= 0) return;
  const pop = 1 + (1 - easeOut(range(t, 0.2, 0.6))) * 0.15;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  ctx.translate(W / 2, 330); ctx.scale(pop, pop);
  ctx.font = '900 130px Montserrat'; ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8;
  ctx.strokeStyle = 'rgba(40,10,14,0.85)'; ctx.lineWidth = 16; ctx.strokeText('ЧАКЫРУУ', 0, 0); ctx.shadowColor = 'transparent';
  ctx.fillStyle = lg(ctx, 0, -100, 0, 10, [[0, '#fff2b0'], [0.5, '#f2c94c'], [1, '#c08a2a']]); ctx.fillText('ЧАКЫРУУ', 0, 0);
  ctx.font = '900 62px Montserrat'; ctx.lineWidth = 10; ctx.strokeText(`${EP_NUM}-бөлүм`, 0, 95); ctx.fillStyle = '#ffffff'; ctx.fillText(`${EP_NUM}-бөлүм`, 0, 95);
  ctx.restore();
}
