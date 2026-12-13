// ===== Персонажи: универсальная «кукла» головы + причёски =====
// Голова рисуется в локальных координатах: центр лица (0,0), ширина ~ 2*fw.

function facePts(o) {
  const fw = o.fw, top = o.top, ch = o.chin, j = o.jaw ?? 0.42;
  return [[0, top], [fw * 0.72, top * 0.9], [fw * 0.98, -62], [fw, 8], [fw * 0.86, ch * 0.62],
    [fw * j, ch * 0.96], [0, ch], [-fw * j, ch * 0.96], [-fw * 0.86, ch * 0.62], [-fw, 8], [-fw * 0.98, -62], [-fw * 0.72, top * 0.9]];
}

function drawEar(ctx, o, s) {
  const x = s * o.fw * 0.96, y = 12;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, 1);
  blob(ctx, [[-6, -28], [14, -32], [22, -8], [16, 20], [2, 30], [-6, 18]], o.skinShade);
  blob(ctx, [[-2, -20], [10, -22], [14, -6], [10, 12], [0, 18]], o.skinDeep);
  ctx.restore();
}

function drawEye(ctx, o, s) {
  const e = o.eye, wide = o.wide || 0;
  const cx = s * e.x, cy = e.y;
  const ew = e.w * (1 + wide * 0.12) * (1 + s * (o.turn || 0) * 0.16), eh = e.h * (1 + wide * 0.55);
  const open = clamp(o.eyeOpen ?? 1);
  const shape = () => {
    ctx.beginPath();
    ctx.moveTo(cx - ew, cy + 2);
    ctx.bezierCurveTo(cx - ew * 0.6, cy - eh * 1.25, cx + ew * 0.55, cy - eh * 1.3, cx + ew, cy - (e.tilt || 0) * s);
    ctx.bezierCurveTo(cx + ew * 0.55, cy + eh * 1.0, cx - ew * 0.6, cy + eh * 1.05, cx - ew, cy + 2);
    ctx.closePath();
  };
  // белок
  ctx.save(); shape(); ctx.clip();
  ctx.fillStyle = lg(ctx, 0, cy - eh, 0, cy + eh, [[0, '#d9cfc8'], [0.45, '#fbf7f2'], [1, '#efe6df']]);
  ctx.fillRect(cx - ew - 2, cy - eh * 1.4, ew * 2 + 4, eh * 2.8);
  // радужка
  const lx = (o.look?.[0] || 0) * ew * 0.42, ly = (o.look?.[1] || 0) * eh * 0.35;
  const ir = e.ir * (1 - wide * 0.12), ix = cx + lx, iy = cy + ly;
  ctx.fillStyle = rg(ctx, ix, iy - ir * 0.3, ir * 0.1, ir, [[0, e.iris2 || e.iris], [0.75, e.iris], [1, '#1a100a']]);
  ellipse(ctx, ix, iy, ir, ir);
  const pr = ir * (e.pupil ?? 0.46) * (1 - wide * 0.5);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 1.5; for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; ctx.beginPath(); ctx.moveTo(ix + Math.cos(a) * ir * 0.5, iy + Math.sin(a) * ir * 0.5); ctx.lineTo(ix + Math.cos(a) * ir * 0.9, iy + Math.sin(a) * ir * 0.9); ctx.stroke(); }
  ellipse(ctx, ix, iy, pr, pr, '#0c0705');
  ellipse(ctx, ix - ir * 0.32, iy - ir * 0.38, ir * 0.26, ir * 0.24, 'rgba(255,255,255,0.95)');
  ellipse(ctx, ix + ir * 0.35, iy + ir * 0.3, ir * 0.11, ir * 0.11, 'rgba(255,255,255,0.7)');
  if (o.tears) { // блеск слёз
    ctx.fillStyle = `rgba(190,225,255,${0.45 * o.tears})`;
    ctx.fillRect(cx - ew, cy + eh * 0.45, ew * 2, eh);
  }
  // тень от века
  ctx.fillStyle = lg(ctx, 0, cy - eh * 1.2, 0, cy, [[0, 'rgba(60,30,20,0.45)'], [1, 'rgba(60,30,20,0)']]);
  ctx.fillRect(cx - ew - 2, cy - eh * 1.4, ew * 2 + 4, eh * 1.4);
  // верхнее веко (моргание)
  const lidY = lerp(cy + eh * 1.05, cy - eh * 1.35, open);
  ctx.fillStyle = o.skin;
  ctx.beginPath(); ctx.moveTo(cx - ew - 4, cy - eh * 2); ctx.lineTo(cx + ew + 4, cy - eh * 2);
  ctx.lineTo(cx + ew + 4, lidY); ctx.quadraticCurveTo(cx, lidY + eh * 0.5 * (1 - open) + 4, cx - ew - 4, lidY); ctx.fill();
  ctx.restore();
  // ресницы / линия века
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = o.lash || '#2a1810'; ctx.lineWidth = e.lw || 5;
  if (open > 0.12) {
    ctx.beginPath(); ctx.moveTo(cx - ew, cy + 2);
    const k = open;
    ctx.bezierCurveTo(cx - ew * 0.6, cy + lerp(eh * 0.9, -eh * 1.25, k), cx + ew * 0.55, cy + lerp(eh * 0.9, -eh * 1.3, k), cx + ew, cy - (e.tilt || 0) * s);
    ctx.stroke();
    if (e.lashes) { // ресницы у девочки/мамы
      ctx.lineWidth = 3;
      for (let i = 0; i < 3; i++) {
        const px = cx + s * ew * (0.55 + i * 0.2), py = cy - eh * (0.95 - i * 0.35) * k;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + s * 10, py - 8); ctx.stroke();
      }
    }
    ctx.strokeStyle = 'rgba(80,40,30,0.5)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - ew * 0.8, cy + eh * 0.8); ctx.quadraticCurveTo(cx, cy + eh * 1.25, cx + ew * 0.85, cy + eh * 0.55); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(cx - ew, cy + 4); ctx.quadraticCurveTo(cx, cy + eh * 0.9, cx + ew, cy + 2); ctx.stroke();
  }
  // складка века (у монголоидного века — нет)
  if (!o.monolid) ctx.strokeStyle = 'rgba(90,45,30,0.35)'; else ctx.strokeStyle = 'rgba(0,0,0,0)'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(cx - ew * 0.8, cy - eh * 1.25 - 3); ctx.quadraticCurveTo(cx, cy - eh * 1.75 - 4, cx + ew * 0.9, cy - eh * 1.2 - 3); ctx.stroke();
  if (o.bags) { // мешки под глазами
    ctx.strokeStyle = `rgba(110,60,60,${0.5 * o.bags})`; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - ew * 0.7, cy + eh * 1.35); ctx.quadraticCurveTo(cx, cy + eh * 2.0, cx + ew * 0.8, cy + eh * 1.2); ctx.stroke();
    ctx.fillStyle = `rgba(120,60,80,${0.18 * o.bags})`; ellipse(ctx, cx, cy + eh * 1.3, ew * 0.9, eh * 0.6);
  }
  ctx.restore();
}

function drawBrow(ctx, o, s) {
  const b = o.brow, raise = (o.browRaise || 0) + (s < 0 ? o.browL || 0 : o.browR || 0), worry = o.worry || 0;
  const by = b.y - raise * 14;
  const ix = s * b.in, ox = s * b.out;
  const iy = by - worry * 14 + (o.anger || 0) * 12, oy = by + worry * 6 - (o.anger || 0) * 4;
  const mx = (ix + ox) / 2, my = Math.min(iy, oy) - b.arch;
  const th = b.th;
  ctx.save(); ctx.fillStyle = b.color;
  ctx.beginPath();
  ctx.moveTo(ix, iy + th * 0.5);
  ctx.quadraticCurveTo(mx, my - th * 0.5, ox, oy - th * 0.1);
  ctx.quadraticCurveTo(mx, my + th * 0.6, ix, iy + th * 0.5 + th * 0.9);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

function drawNose(ctx, o) {
  const n = o.nose; const y = n.y;
  ctx.save();
  ctx.fillStyle = lg(ctx, -20, 0, 20, 0, [[0, 'rgba(0,0,0,0)'], [1, o.skinShade]]);
  ctx.globalAlpha = 0.55;
  blob(ctx, [[2, y - n.len], [n.w * 0.7, y - n.len * 0.3], [n.w, y + 4], [n.w * 0.4, y + 12], [6, y]], null);
  ctx.fill(); ctx.globalAlpha = 1;
  ellipse(ctx, 0, y + 2, n.w * 0.75, n.w * 0.55, o.skinLight);
  ctx.strokeStyle = o.skinDeep; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-n.w * 0.95, y + 2); ctx.quadraticCurveTo(-n.w * 0.6, y + 14, -n.w * 0.15, y + 10); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(n.w * 0.95, y + 2); ctx.quadraticCurveTo(n.w * 0.6, y + 14, n.w * 0.15, y + 10); ctx.stroke();
  ellipse(ctx, -n.w * 0.15, y - 6, n.w * 0.28, n.w * 0.18, 'rgba(255,240,230,0.55)');
  ctx.restore();
}

function drawMouth(ctx, o) {
  const m = o.mouth; const smile = o.smile || 0;
  const open = clamp(o.mOpen || 0) * m.maxOpen;
  const w = m.w * (1 + smile * 0.22 - (o.ooh || 0) * 0.35);
  const y = m.y, cy = y - smile * 9;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (open < 3) {
    ctx.strokeStyle = m.line || '#5a2418'; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(-w, cy); ctx.quadraticCurveTo(0, y + smile * 16 - (smile < 0 ? 4 : 0), w, cy); ctx.stroke();
    ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(90,40,30,0.4)';
    if (smile > 0.3) { [-1, 1].forEach((s) => { ctx.beginPath(); ctx.arc(s * (w + 4), cy - 4, 8, s > 0 ? -0.2 : Math.PI - 1.1, s > 0 ? 1.1 : Math.PI + 0.2); ctx.stroke(); }); }
    // нижняя губа
    ctx.fillStyle = o.lipColor || 'rgba(160,70,60,0.25)'; ellipse(ctx, 0, y + 9 + smile * 6, w * (o.lipColor ? 0.62 : 0.45), o.lipColor ? 8 : 6);
    if (o.lipColor) { ctx.fillStyle = 'rgba(255,230,230,0.4)'; ellipse(ctx, -w * 0.15, y + 6 + smile * 6, w * 0.2, 2.5); ctx.strokeStyle = o.lipColor; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-w * 0.8, cy - 1); ctx.quadraticCurveTo(-w * 0.3, y - 8, 0, y - 3); ctx.quadraticCurveTo(w * 0.3, y - 8, w * 0.8, cy - 1); ctx.stroke(); }
  } else {
    const top = y - open * 0.12 + smile * 2, bot = y + open + smile * 8;
    const path = () => {
      ctx.beginPath(); ctx.moveTo(-w, cy);
      ctx.bezierCurveTo(-w * 0.5, top - 4, w * 0.5, top - 4, w, cy);
      ctx.bezierCurveTo(w * 0.7, bot, -w * 0.7, bot, -w, cy); ctx.closePath();
    };
    path(); ctx.fillStyle = '#4a1410'; ctx.fill();
    ctx.save(); path(); ctx.clip();
    if (m.teeth !== false) { ctx.fillStyle = '#fbf6ee'; ctx.fillRect(-w, top - 6, w * 2, Math.min(open * 0.32, 14) + 6); }
    if (smile > 0.4 && open > 14) { ctx.fillStyle = '#f4ede4'; ctx.fillRect(-w, bot - 10, w * 2, 12); }
    ellipse(ctx, 0, bot + 2, w * 0.6, open * 0.32 + 4, '#c4555a');
    ctx.restore();
    ctx.strokeStyle = m.line || '#6a2a1e'; ctx.lineWidth = 3.5; path(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,220,210,0.25)'; ellipse(ctx, 0, bot + 9, w * 0.35, 4);
  }
  ctx.restore();
}

function drawHead(ctx, o) {
  ctx.save();
  if (o.hairBack) o.hairBack(ctx, o);
  const tn = o.turn || 0;
  ctx.save(); ctx.translate(-tn * o.fw * 0.16, 0);
  if (tn < 0.55) drawEar(ctx, o, 1); if (tn > -0.55) drawEar(ctx, o, -1); ctx.restore();
  // лицо
  const pts = facePts(o);
  ctx.save(); ctx.beginPath(); blobPath(ctx, pts); ctx.clip();
  ctx.fillStyle = o.skin; ctx.fillRect(-300, -300, 600, 600);
  // объём: тень по краям, свет на лбу/щеках
  ctx.fillStyle = rg(ctx, 0, -20, o.fw * 0.5, o.fw * 1.3, [[0, 'rgba(255,255,255,0)'], [0.75, 'rgba(0,0,0,0)'], [1, o.skinDeep]]);
  ctx.globalAlpha = 0.5; ctx.fillRect(-300, -300, 600, 600); ctx.globalAlpha = 1;
  ellipse(ctx, -o.fw * 0.25, -70, o.fw * 0.45, 34, 'rgba(255,245,235,0.22)');
  // тень от причёски на лбу
  ctx.fillStyle = lg(ctx, 0, o.top, 0, o.top + 90, [[0, 'rgba(60,30,20,0.45)'], [1, 'rgba(60,30,20,0)']]);
  ctx.fillRect(-300, o.top, 600, 90);
  // румянец
  if (o.blush) { [-1, 1].forEach((s) => { ctx.fillStyle = rg(ctx, s * o.fw * 0.55, 42, 0, 34, [[0, `rgba(235,110,110,${o.blush})`], [1, 'rgba(235,110,110,0)']]); ctx.fillRect(-300, -300, 600, 600); }); }
  // щетина
  if (o.stubble) {
    const r = rng(42); ctx.fillStyle = `rgba(60,40,35,${0.22 * o.stubble})`;
    ctx.beginPath(); ctx.ellipse(0, o.chin * 0.72, o.fw * 0.82, o.chin * 0.42, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = `rgba(40,25,20,${0.5 * o.stubble})`;
    for (let i = 0; i < 380; i++) { const a = r() * Math.PI, rr = r(); const x = Math.cos(a) * o.fw * 0.85 * rr * (r() > 0.5 ? 1 : -1), y = o.chin * (0.45 + 0.55 * Math.sin(a) * (0.6 + rr * 0.4)); ctx.fillRect(x, y, 2, 2); }
  }
  // свет-контур (rim light) со стороны источника
  if (o.rim) {
    ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.45;
    ctx.fillStyle = rg(ctx, -o.rim.x * o.fw * 0.3, -o.rim.y * 60 - 10, 0, o.fw * 1.32, [[0, 'rgba(0,0,0,0)'], [0.74, 'rgba(0,0,0,0)'], [1, o.rim.c]]);
    ctx.fillRect(-300, -300, 600, 600); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  }
  if (o.wrinkles) {
    ctx.strokeStyle = `rgba(120,60,45,${0.35 * o.wrinkles})`; ctx.lineWidth = 2.5;
    [[-1], [1]].forEach(([s]) => { ctx.beginPath(); ctx.moveTo(s * 22, 48); ctx.quadraticCurveTo(s * 40, 68, s * 34, 92); ctx.stroke(); });
    for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.moveTo(-40, -92 + i * 12); ctx.quadraticCurveTo(0, -98 + i * 12, 40, -92 + i * 12); ctx.stroke(); }
  }
  if (o.freckles) {
    const r = rng(9); ctx.fillStyle = 'rgba(170,90,60,0.45)';
    for (let i = 0; i < 22; i++) { const s = i % 2 ? 1 : -1; ellipse(ctx, s * (28 + r() * 40), 22 + r() * 26, 2.2, 2); }
  }
  ctx.restore();
  // контур лица
  ctx.strokeStyle = 'rgba(110,55,40,0.45)'; ctx.lineWidth = 2.5; ctx.beginPath(); blobPath(ctx, pts); ctx.stroke();

  ctx.save(); ctx.translate(tn * o.fw * 0.24, 0);
  ctx.save(); ctx.translate(tn * o.fw * 0.08, 0); drawNose(ctx, o); ctx.restore();
  drawMouth(ctx, o);
  if (o.glasses === 'sun') drawSunglasses(ctx, o);
  else { drawEye(ctx, o, -1); drawEye(ctx, o, 1); }
  drawBrow(ctx, o, -1); drawBrow(ctx, o, 1);
  if (o.glasses === 'round') drawRoundGlasses(ctx, o);
  ctx.restore();
  // тень на дальней стороне лица при повороте
  if (Math.abs(tn) > 0.05) { ctx.save(); ctx.beginPath(); blobPath(ctx, pts); ctx.clip(); const sx = -Math.sign(tn) * o.fw; ctx.fillStyle = lg(ctx, sx, 0, sx + Math.sign(tn) * o.fw * 0.8, 0, [[0, `rgba(80,35,25,${0.35 * Math.abs(tn)})`], [1, 'rgba(80,35,25,0)']]); ctx.fillRect(-300, -300, 600, 600); ctx.restore(); }
  if (o.hairFront) { ctx.save(); ctx.translate(tn * o.fw * 0.05, 0); o.hairFront(ctx, o); ctx.restore(); }
  if (o.sweat) { ctx.fillStyle = 'rgba(200,235,255,0.8)'; blob(ctx, [[o.fw * 0.7, -70], [o.fw * 0.78, -48], [o.fw * 0.7, -40], [o.fw * 0.62, -48]], 'rgba(210,240,255,0.85)'); }
  ctx.restore();
}

function drawSunglasses(ctx, o) {
  const e = o.eye;
  ctx.save();
  [-1, 1].forEach((s) => {
    const cx = s * e.x;
    const pts = [[cx - 36, e.y - 18], [cx + 36, e.y - 20], [cx + 32, e.y + 14], [cx + 4, e.y + 26], [cx - 28, e.y + 18]];
    blob(ctx, pts, lg(ctx, 0, e.y - 20, 0, e.y + 26, [[0, '#3a2a30'], [0.5, '#15101a'], [1, '#2a1a22']]), '#0a0608', 5);
    ctx.save(); ctx.beginPath(); blobPath(ctx, pts); ctx.clip();
    ctx.fillStyle = lg(ctx, cx - 30, e.y - 20, cx + 30, e.y + 20, [[0, 'rgba(255,190,120,0)'], [0.35, 'rgba(255,190,120,0.55)'], [0.45, 'rgba(255,220,180,0.1)'], [1, 'rgba(255,120,80,0.25)']]);
    ctx.fillRect(cx - 40, e.y - 30, 80, 60); ctx.restore();
  });
  ctx.strokeStyle = '#0a0608'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-e.x + 34, e.y - 12); ctx.quadraticCurveTo(0, e.y - 20, e.x - 34, e.y - 12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-e.x - 36, e.y - 16); ctx.lineTo(-o.fw - 4, e.y - 10); ctx.moveTo(e.x + 36, e.y - 18); ctx.lineTo(o.fw + 4, e.y - 10); ctx.stroke();
  ctx.restore();
}

function drawRoundGlasses(ctx, o) {
  const e = o.eye; const r = e.w * 1.28;
  ctx.save();
  [-1, 1].forEach((s) => {
    const cx = s * e.x;
    ctx.fillStyle = 'rgba(255,230,240,0.10)'; ellipse(ctx, cx, e.y + 2, r, r * 0.95);
    ctx.strokeStyle = '#d97a96'; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(cx, e.y + 2, r, r * 0.95, 0, 0, 7); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, e.y + 2, r * 0.78, 3.6, 4.4); ctx.stroke();
  });
  ctx.strokeStyle = '#d97a96'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-e.x + r, e.y - 4); ctx.quadraticCurveTo(0, e.y - 14, e.x - r, e.y - 4); ctx.stroke();
  ctx.restore();
}

// ---------- Причёски ----------
function hairShade(ctx, pts, base, light, dark) {
  ctx.save(); ctx.beginPath(); blobPath(ctx, pts);
  ctx.fillStyle = base; ctx.fill(); ctx.clip();
  ctx.fillStyle = rg(ctx, -40, -160, 10, 220, [[0, light], [0.5, 'rgba(0,0,0,0)'], [1, dark]]);
  ctx.fillRect(-400, -400, 800, 800);
  ctx.restore();
}
function strands(ctx, list, color, lw = 3) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round';
  list.forEach((p) => { ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(p[2], p[3], p[4], p[5]); ctx.stroke(); });
  ctx.restore();
}

// Миллионер: зачёс назад, седые виски
const hairMillionaire = {
  back(ctx, o) {
    const f = o.flutter || 0;
    hairShade(ctx, [[-o.fw - 4, -40], [-o.fw - 14, -90], [-70, -170], [10, -190 + f * 6], [90, -170], [o.fw + 14, -90], [o.fw + 4, -40], [o.fw - 6, -60], [-o.fw + 6, -60]], '#2a201d', 'rgba(120,100,95,0.6)', '#120c0a');
  },
  front(ctx, o) {
    const f = o.flutter || 0;
    const pts = [[-o.fw - 6, -30], [-o.fw - 10, -95], [-60, -165 + f * 4], [20, -182 + f * 8], [95, -158 + f * 6], [o.fw + 10, -95], [o.fw + 6, -32], [o.fw - 4, -70], [60, -112], [0, -118], [-58, -110], [-o.fw + 2, -70]];
    hairShade(ctx, pts, '#2e2420', 'rgba(170,150,140,0.55)', '#0f0a08');
    // седые виски
    [-1, 1].forEach((s) => { blob(ctx, [[s * (o.fw + 3), -36], [s * (o.fw + 8), -90], [s * (o.fw - 6), -76], [s * (o.fw - 3), -40]], 'rgba(150,145,150,0.55)'); });
    strands(ctx, [[-60, -125, -10, -175, 60, -160], [-30, -118, 20, -160, 85, -140], [-75, -105, -50, -150, 10, -170], [0, -120, 40, -150, 95, -125]], 'rgba(200,190,185,0.35)', 3);
  },
};

// «Отец»: растрёпанные волосы
const hairFather = {
  back(ctx, o) {
    const r = rng(3); const pts = [];
    for (let i = 0; i <= 16; i++) {
      const a = Math.PI * (1.05 + i / 16 * 0.9); const rr = (i % 2 ? 150 : 185) + r() * 20 + (o.flutter || 0) * Math.sin(i) * 6;
      pts.push([Math.cos(a) * rr * 0.95, Math.sin(a) * rr * 0.92 - 10]);
    }
    pts.push([o.fw + 10, 20], [-o.fw - 10, 20]);
    hairShade(ctx, pts, '#4a3324', 'rgba(170,120,90,0.5)', '#1e130c');
  },
  front(ctx, o) {
    const pts = [[-o.fw - 4, -40], [-o.fw - 22, -110], [-80, -150], [-100, -185], [-40, -160], [-10, -205], [20, -158], [80, -195], [70, -150], [o.fw + 25, -140], [o.fw + 4, -50], [o.fw - 10, -85], [55, -100], [30, -80], [10, -110], [-25, -78], [-45, -108], [-o.fw + 5, -80]];
    hairShade(ctx, pts, '#553a28', 'rgba(190,140,100,0.45)', '#21150d');
    strands(ctx, [[-70, -120, -60, -170, -95, -180], [10, -125, 20, -170, -5, -195], [50, -118, 80, -160, 75, -185], [-20, -100, -10, -140, 15, -150]], 'rgba(210,160,120,0.35)', 3);
  },
};

// Девочка: чёлка и два хвостика
const hairGirl = {
  back(ctx, o) {
    const sw = o.sway || 0;
    [-1, 1].forEach((s) => {
      ctx.save(); ctx.translate(s * (o.fw + 18), 10); ctx.rotate(s * (0.25 + sw * 0.05));
      hairShade(ctx, [[0, -10], [s * 34, 10], [s * 40, 70], [s * 22, 128], [0, 150], [s * -6, 90], [s * -10, 30]], '#7a4a2c', 'rgba(220,160,110,0.5)', '#3a2214');
      ctx.restore();
      // резинки
      ellipse(ctx, s * (o.fw + 14), 4, 14, 10, s < 0 ? '#9b7ad8' : '#6fd0b0');
    });
    hairShade(ctx, [[-o.fw - 12, 30], [-o.fw - 22, -70], [-60, -165], [10, -178], [80, -160], [o.fw + 22, -70], [o.fw + 12, 30]], '#6e4228', 'rgba(220,160,110,0.5)', '#2e1a0e');
  },
  front(ctx, o) {
    const pts = [[-o.fw - 8, -10], [-o.fw - 12, -90], [-50, -150], [20, -160], [85, -130], [o.fw + 10, -70], [o.fw + 2, -20], [o.fw - 14, -55], [70, -62], [48, -85], [30, -58], [5, -80], [-18, -56], [-40, -82], [-62, -60], [-o.fw + 10, -50]];
    hairShade(ctx, pts, '#7d4b2d', 'rgba(235,175,120,0.55)', '#3a2214');
    strands(ctx, [[-50, -120, -20, -150, 30, -145], [-80, -90, -60, -140, -20, -150], [20, -120, 60, -130, 80, -100], [-10, -95, 10, -120, 40, -120]], 'rgba(240,190,140,0.4)', 3);
    // выбившиеся пряди
    strands(ctx, [[-o.fw, -60, -o.fw - 25, -30, -o.fw - 12, 10], [o.fw - 4, -60, o.fw + 26, -20, o.fw + 8, 20]], '#6a3e24', 3);
  },
};

// Мама: небрежный пучок
const hairMom = {
  back(ctx, o) {
    hairShade(ctx, [[-o.fw - 10, 40], [-o.fw - 20, -70], [-60, -160], [10, -175], [80, -160], [o.fw + 20, -70], [o.fw + 10, 40]], '#5e3a24', 'rgba(210,150,100,0.5)', '#2a180c');
    hairShade(ctx, [[-60, -170], [-70, -230], [-20, -268], [40, -262], [72, -220], [55, -168]], '#6a4129', 'rgba(220,160,110,0.55)', '#2a180c');
    strands(ctx, [[-50, -200, -10, -250, 40, -230], [-40, -180, 0, -230, 60, -200], [-20, -260, -60, -280, -80, -250], [30, -262, 70, -290, 85, -260]], 'rgba(120,80,50,0.9)', 4);
  },
  front(ctx, o) {
    const pts = [[-o.fw - 8, -20], [-o.fw - 10, -95], [-40, -150], [30, -152], [90, -120], [o.fw + 8, -40], [o.fw - 6, -80], [40, -110], [-10, -112], [-60, -100], [-o.fw + 2, -70]];
    hairShade(ctx, pts, '#64402a', 'rgba(220,160,110,0.5)', '#2a180c');
    strands(ctx, [[-o.fw + 5, -60, -o.fw - 30, 10, -o.fw - 10, 70], [o.fw - 5, -60, o.fw + 30, 10, o.fw + 14, 60], [-20, -110, -40, -60, -30, -40]], '#5a3820', 3.5);
  },
};

// Пресеты персонажей
function charMillionaire(ex = {}) {
  return Object.assign({
    fw: 92, top: -150, chin: 138, jaw: 0.5,
    skin: '#eab48e', skinShade: '#c98a66', skinDeep: '#a8654a', skinLight: 'rgba(255,225,200,0.6)',
    eye: { x: 40, y: -8, w: 27, h: 16, ir: 14, iris: '#5b6e7c', iris2: '#9fb4c2', tilt: 3 },
    brow: { y: -44, in: 14, out: 64, arch: 8, th: 11, color: '#2a1d18' },
    nose: { y: 36, w: 15, len: 46 }, mouth: { y: 80, w: 34, maxOpen: 40 },
    hairBack: hairMillionaire.back, hairFront: hairMillionaire.front,
  }, ex);
}
function charFather(ex = {}) {
  return Object.assign({
    fw: 86, top: -148, chin: 140, jaw: 0.4,
    skin: '#dba582', skinShade: '#b98063', skinDeep: '#93583e', skinLight: 'rgba(255,215,190,0.5)',
    eye: { x: 37, y: -8, w: 26, h: 17, ir: 13.5, iris: '#6b4b2e', iris2: '#a88050', tilt: -2 },
    brow: { y: -46, in: 12, out: 60, arch: 6, th: 10, color: '#3a2618' },
    nose: { y: 38, w: 17, len: 54 }, mouth: { y: 84, w: 30, maxOpen: 34 },
    stubble: 1, bags: 1, wrinkles: 0.6,
    hairBack: hairFather.back, hairFront: hairFather.front,
  }, ex);
}
function charGirl(ex = {}) {
  return Object.assign({
    fw: 100, top: -140, chin: 112, jaw: 0.5,
    skin: '#f4c9a8', skinShade: '#dc9c7c', skinDeep: '#bf7a5c', skinLight: 'rgba(255,235,220,0.7)',
    eye: { x: 44, y: 0, w: 30, h: 24, ir: 19, iris: '#2f6fb8', iris2: '#8cc4f2', pupil: 0.42, lw: 5.5, lashes: true },
    brow: { y: -44, in: 16, out: 60, arch: 6, th: 7, color: '#6a3e24' },
    nose: { y: 38, w: 11, len: 26 }, mouth: { y: 72, w: 24, maxOpen: 34 },
    blush: 0.35, freckles: true, glasses: 'round', lash: '#2a1408',
    hairBack: hairGirl.back, hairFront: hairGirl.front,
  }, ex);
}
function charMom(ex = {}) {
  return Object.assign({
    fw: 84, top: -146, chin: 128, jaw: 0.42,
    skin: '#ecbe9e', skinShade: '#cc9274', skinDeep: '#a86a50', skinLight: 'rgba(255,230,210,0.6)',
    eye: { x: 36, y: -6, w: 26, h: 16, ir: 13.5, iris: '#5a4030', iris2: '#9a7050', lashes: true, tilt: 2 },
    brow: { y: -42, in: 12, out: 58, arch: 7, th: 7, color: '#4a2c1a' },
    nose: { y: 36, w: 12, len: 40 }, mouth: { y: 78, w: 26, maxOpen: 30 },
    bags: 0.8, lash: '#24140a',
    hairBack: hairMom.back, hairFront: hairMom.front,
  }, ex);
}
