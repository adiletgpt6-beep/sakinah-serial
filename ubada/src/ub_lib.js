// ===== «УБАДА» — общие персонажи, фоны и помощники (подключается после движка «Чакыруу») =====
// Движок: ../../chakyruu/src/{engine, characters_base, props, kg_characters, kg_props, kg_rig, series, series2, series3}.js

Object.assign(SLV, {
  ilyas: ['#c9a273', '#3a5a48'], kadyr: ['#6a4a34', '#f2eee6'], kadyrY: ['#5a6a80', null], toktosun: ['#3a4050', '#e8e4dc'],
  toktosunY: ['#7a6a52', null], amina: ['#9bb8aa', null], aminaCoat: ['#f6f6f8', '#e6e6ea'], grandma: ['#3a4a6a', '#d8b850'],
  gulnara: ['#2a4a5a', '#d8b850'], bakyt: ['#8a6a3a', '#f2eee6'], erlan: ['#1e4aa8', '#f4f2f6'],
});
Object.assign(SHOULDER, { ilyas: 150, kadyr: 156, kadyrY: 146, toktosun: 162, toktosunY: 150, amina: 126, aminaCoat: 128, grandma: 160, gulnara: 164, bakyt: 170, erlan: 150 });

// ---------- название серии ----------
function openTitle(ctx, t) {
  const a = clamp((t - 0.2) / 0.4) * (1 - range(t, 3.4, 4.0)); if (a <= 0) return;
  const pop = 1 + (1 - easeOut(range(t, 0.2, 0.6))) * 0.15;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  ctx.translate(W / 2, 330); ctx.scale(pop, pop);
  ctx.font = '900 150px Montserrat'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 8;
  ctx.strokeStyle = 'rgba(30,14,6,0.9)'; ctx.lineWidth = 18; ctx.strokeText('УБАДА', 0, 0); ctx.shadowColor = 'transparent';
  ctx.fillStyle = lg(ctx, 0, -110, 0, 10, [[0, '#fff4c8'], [0.5, '#f0c860'], [1, '#b8862a']]); ctx.fillText('УБАДА', 0, 0);
  ctx.font = '900 62px Montserrat'; ctx.lineWidth = 10; ctx.strokeText(`${EP_NUM}-бөлүм`, 0, 95); ctx.fillStyle = '#ffffff'; ctx.fillText(`${EP_NUM}-бөлүм`, 0, 95);
  ctx.restore();
}
// субтитры: цвета новых героев
const SUB_COL = { ilyas: '#ffffff', amina: '#ffd6e2', kadyr: '#ffe14a', toktosun: '#ffc89a', grandma: '#e6d4ff', gulnara: '#bcd4ff', bakyt: '#ffb0a0', erlan: '#9fe6ff', dos: '#9ff0c8' };
function subs(ctx, t, yAt = () => 1560) {
  const l = lineAt(t); if (!l) return;
  const k = (t - l.start) / l.dur;
  const c = chunks(l).find((c) => k < c.b) || chunks(l).slice(-1)[0];
  const a = clamp((t - l.start + 0.05) / 0.12) * (1 - range(t, l.start + l.dur + 0.4, l.start + l.dur + 0.55));
  subtitle(ctx, c.ky, yAt(t), SUB_COL[l.speaker] || '#fff', 56, a);
}
// титр-карточка («1999-жыл», «25 жылдан кийин...»)
function captionCard(ctx, txt, lt, dur, y = 560) {
  const a = clamp(lt / 0.4) * (1 - range(lt, dur - 0.5, dur)); if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.font = 'italic 800 64px Montserrat'; ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(0,0,0,0.8)'; ctx.lineWidth = 12; ctx.strokeText(txt, W / 2, y); ctx.fillStyle = '#fff3d6'; ctx.fillText(txt, W / 2, y);
  ctx.restore();
}

// ---------- волосы / бороды ----------
const hairNeat = (base = '#16110f', light = 'rgba(140,130,140,0.5)') => ({
  back(ctx, o) { hairShade(ctx, [[-o.fw - 4, -30], [-o.fw - 10, -100], [-60, -168], [20, -178], [90, -160], [o.fw + 10, -100], [o.fw + 4, -30], [o.fw - 6, -60], [-o.fw + 6, -60]], base, light, '#050404'); },
  front(ctx, o) {
    // аккуратная стрижка с пробором слева
    hairShade(ctx, [[-o.fw - 4, -40], [-o.fw - 8, -104], [-70, -160], [-30, -176], [40, -176], [o.fw + 8, -128], [o.fw + 4, -50], [o.fw - 6, -92], [40, -124], [-20, -128], [-36, -138], [-o.fw + 6, -84]], base, light, '#060404');
    strands(ctx, [[-36, -140, 10, -168, 70, -150], [-10, -130, 30, -160, 80, -138]], 'rgba(170,160,170,0.3)', 3);
  },
});
const hairGrey = {
  back(ctx, o) { hairShade(ctx, [[-o.fw - 4, -30], [-o.fw - 10, -96], [-60, -160], [20, -170], [90, -152], [o.fw + 10, -96], [o.fw + 4, -30], [o.fw - 6, -60], [-o.fw + 6, -60]], '#6a6662', 'rgba(220,215,210,0.5)', '#3a3634'); },
  front(ctx, o) {
    hairShade(ctx, [[-o.fw - 4, -40], [-o.fw - 8, -100], [-60, -150], [10, -166], [80, -150], [o.fw + 8, -100], [o.fw + 4, -44], [o.fw - 6, -86], [30, -112], [-30, -116], [-o.fw + 6, -84]], '#8a8580', 'rgba(235,230,225,0.6)', '#4a4644');
    strands(ctx, [[-50, -118, -10, -150, 40, -146], [0, -116, 40, -142, 80, -120]], 'rgba(240,236,230,0.45)', 3);
  },
};
// лысеющий: волосы только по бокам
const hairBald = {
  back(ctx, o) { [-1, 1].forEach((s) => hairShade(ctx, [[s * (o.fw - 4), -100], [s * (o.fw + 12), -80], [s * (o.fw + 14), -20], [s * (o.fw - 2), 0], [s * (o.fw - 8), -60]], '#3a3230', 'rgba(150,140,140,0.4)', '#1a1614')); },
  front(ctx, o) {
    [-1, 1].forEach((s) => hairShade(ctx, [[s * (o.fw - 10), -104], [s * (o.fw + 6), -96], [s * (o.fw + 8), -30], [s * (o.fw - 4), -20], [s * (o.fw - 10), -60]], '#4a4240', 'rgba(170,160,160,0.4)', '#1a1614'));
    ctx.fillStyle = 'rgba(255,240,225,0.35)'; ellipse(ctx, -20, -128, 40, 12);
  },
};
// короткая борода + усы (рисуется поверх лица, рот остаётся открытым)
function beard(ctx, o, col = '#1c1614', a = 1) {
  ctx.save(); ctx.globalAlpha = a;
  const m = o.mouth, by = m.y;
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(-o.fw + 2, 30); ctx.quadraticCurveTo(-o.fw + 8, o.chin - 20, -30, o.chin + 4); ctx.quadraticCurveTo(0, o.chin + 16, 30, o.chin + 4);
  ctx.quadraticCurveTo(o.fw - 8, o.chin - 20, o.fw - 2, 30); ctx.lineTo(o.fw - 14, 34);
  ctx.quadraticCurveTo(o.fw - 26, by + 10, m.w + 10, by + (o.mOpen || 0) * m.maxOpen + 16);
  ctx.quadraticCurveTo(0, by + (o.mOpen || 0) * m.maxOpen + 30, -m.w - 10, by + (o.mOpen || 0) * m.maxOpen + 16);
  ctx.quadraticCurveTo(-o.fw + 26, by + 10, -o.fw + 14, 34); ctx.closePath(); ctx.fill();
  // усы
  [-1, 1].forEach((s) => { ctx.beginPath(); ctx.moveTo(s * 4, by - 18); ctx.bezierCurveTo(s * 22, by - 26, s * (m.w + 8), by - 20, s * (m.w + 10), by - 4); ctx.bezierCurveTo(s * (m.w - 4), by - 12, s * 16, by - 12, s * 4, by - 10); ctx.fill(); });
  ctx.restore();
}
function withBeard(hair, col, a) { return { back: hair.back, front(ctx, o) { beard(ctx, o, col, a); hair.front(ctx, o); } }; }
function withMustache(hair, col = '#2a2220') { return { back: hair.back, front(ctx, o) { ctx.fillStyle = col; [-1, 1].forEach((s) => { ctx.beginPath(); ctx.moveTo(0, o.mouth.y - 16); ctx.bezierCurveTo(s * 22, o.mouth.y - 30, s * 50, o.mouth.y - 24, s * 56, o.mouth.y - 2); ctx.bezierCurveTo(s * 36, o.mouth.y - 10, s * 16, o.mouth.y - 8, 0, o.mouth.y - 8); ctx.fill(); }); hair.front(ctx, o); } }; }

// ---------- хиджаб (Амина) v2: облегающий, подшарф, обёртка под подбородком, драпировка ----------
function hijab(c = {}) {
  // мягкий шифоновый хиджаб пудрово-бежевого цвета (как на референсе)
  const base = c.base || '#d6b2a4', dark = c.dark || '#a98270', light = c.light || '#eed6cb', deep = c.deep || '#8e6a5a', inner = c.inner || '#c79e8e';
  const cut = (o) => { const fw = o.fw, ch = o.chin, j = o.jaw ?? 0.42; // овал лица (лоб прикрыт)
    return [[0, -104], [fw * 0.64, -96], [fw * 0.92, -50], [fw * 0.95, 8], [fw * 0.82, ch * 0.62], [fw * j * 0.98, ch * 0.95], [0, ch + 3], [-fw * j * 0.98, ch * 0.95], [-fw * 0.82, ch * 0.62], [-fw * 0.95, 8], [-fw * 0.92, -50], [-fw * 0.64, -96]]; };
  const outer = (o) => { const fw = o.fw; return [[0, -200], [fw * 0.8, -186], [fw + 34, -110], [fw + 40, -10], [fw + 40, 90], [fw + 30, 170], [44, o.chin + 46], [-44, o.chin + 46], [-fw - 30, 170], [-fw - 40, 90], [-fw - 40, -10], [-fw - 34, -110], [-fw * 0.8, -186]]; };
  const fold = (ctx, x0, y0, x1, y1, x2, y2, w = 10) => {
    ctx.strokeStyle = 'rgba(110,70,55,0.20)'; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x1, y1, x2, y2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,245,238,0.30)'; ctx.lineWidth = w * 0.5; ctx.beginPath(); ctx.moveTo(x0 + 12, y0 + 2); ctx.quadraticCurveTo(x1 + 12, y1, x2 + 12, y2 - 4); ctx.stroke();
  };
  return {
    back(ctx, o) {
      ctx.fillStyle = dark; ctx.beginPath(); blobPath(ctx, outer(o).map(([x, y]) => [x * 1.05, y * 1.02 - 4])); ctx.fill();
      ellipse(ctx, 0, -178, o.fw * 0.72, 42, dark);
    },
    front(ctx, o) {
      const fw = o.fw, ch = o.chin;
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      // 1) полотна ткани на плечах (длинные, мягко ниспадают)
      [-1, 1].forEach((s) => {
        ctx.beginPath(); ctx.moveTo(s * (fw + 30), 40);
        ctx.bezierCurveTo(s * (fw + 56), 150, s * (fw + 74), 260, s * (fw + 70), 370);
        ctx.bezierCurveTo(s * (fw + 30), 388, s * (fw - 6), 384, s * (fw - 24), 372);
        ctx.bezierCurveTo(s * (fw - 18), 280, s * (fw - 6), 190, s * (fw - 10), 120); ctx.closePath();
        ctx.fillStyle = lg(ctx, s * (fw - 30), 100, s * (fw + 110), 440, [[0, light], [0.5, base], [1, dark]]); ctx.fill();
        ctx.strokeStyle = 'rgba(120,80,65,0.35)'; ctx.lineWidth = 3; ctx.stroke();
        fold(ctx, s * (fw + 22), 150, s * (fw + 42), 260, s * (fw + 40), 370, 8);
      });
      // 2) нагрудная драпировка: конец платка лежит по диагонали через грудь
      ctx.beginPath(); ctx.moveTo(fw + 20, 120);
      ctx.bezierCurveTo(fw + 26, 210, fw - 14, 300, fw - 40, 360);
      ctx.bezierCurveTo(fw - 110, 400, -fw - 30, 400, -fw - 56, 360);
      ctx.bezierCurveTo(-fw - 50, 290, -fw - 18, 210, -fw + 6, 130); ctx.closePath();
      ctx.fillStyle = lg(ctx, fw, 120, -fw, 440, [[0, light], [0.45, base], [1, dark]]); ctx.fill();
      ctx.strokeStyle = 'rgba(120,80,65,0.38)'; ctx.lineWidth = 3; ctx.stroke();
      fold(ctx, fw - 4, 170, 20, 280, -fw - 26, 350, 10);
      fold(ctx, fw - 30, 240, 0, 320, -fw + 10, 384, 8);
      fold(ctx, 40, 160, -30, 250, -fw - 10, 300, 8);
      // 3) платок вокруг лица (вырез — evenodd)
      ctx.beginPath(); blobPath(ctx, outer(o)); blobPath(ctx, cut(o));
      ctx.fillStyle = rg(ctx, -fw * 0.45, -150, 20, 330, [[0, light], [0.5, base], [1, dark]]); ctx.fill('evenodd');
      // 4) складка, обнимающая подбородок и уходящая на левое плечо
      ctx.beginPath(); ctx.moveTo(fw + 38, 60);
      ctx.bezierCurveTo(fw + 6, ch + 10, 30, ch + 22, -fw - 24, 156);
      ctx.quadraticCurveTo(-fw - 46, 178, -fw - 14, 204);
      ctx.bezierCurveTo(24, ch + 74, fw + 30, 158, fw + 42, 108); ctx.closePath();
      ctx.save(); ctx.shadowColor = 'rgba(90,55,45,0.35)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 7;
      ctx.fillStyle = lg(ctx, fw, 60, -fw, 200, [[0, base], [0.5, light], [1, base]]); ctx.fill(); ctx.restore();
      ctx.strokeStyle = 'rgba(110,70,55,0.35)'; ctx.lineWidth = 3; ctx.stroke();
      // 5) мягкая тень по краю выреза + внутренний ободок (подшарф того же тона)
      ctx.save(); ctx.beginPath(); blobPath(ctx, cut(o)); ctx.clip();
      ctx.strokeStyle = 'rgba(120,70,55,0.22)'; ctx.lineWidth = 16; ctx.beginPath(); blobPath(ctx, cut(o)); ctx.stroke(); ctx.restore();
      ctx.strokeStyle = inner; ctx.lineWidth = 9; ctx.beginPath();
      ctx.moveTo(-fw * 0.94, -26); ctx.bezierCurveTo(-fw * 0.94, -94, -fw * 0.5, -112, 0, -112); ctx.bezierCurveTo(fw * 0.5, -112, fw * 0.94, -94, fw * 0.94, -26); ctx.stroke();
      // 6) блики и складки на голове
      ctx.strokeStyle = 'rgba(255,248,242,0.55)'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, -40, fw + 24, Math.PI * 1.12, Math.PI * 1.42); ctx.stroke();
      ctx.strokeStyle = 'rgba(110,70,55,0.25)'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(fw + 24, -110); ctx.quadraticCurveTo(fw + 40, -20, fw + 30, 60); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-fw - 24, -110); ctx.quadraticCurveTo(-fw - 40, -20, -fw - 30, 80); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-fw * 0.3, -190); ctx.quadraticCurveTo(-fw * 0.9, -150, -fw - 30, -60); ctx.stroke();
      ctx.strokeStyle = 'rgba(100,65,52,0.5)'; ctx.lineWidth = 3; ctx.beginPath(); blobPath(ctx, outer(o)); ctx.stroke();
      ctx.restore();
    },
  };
}
// макияж/черты лица Амины (поверх стандартного лица): стрелки, ресницы, губы
function aminaFace(ctx, o) {
  const e = o.eye, open = clamp(o.eyeOpen ?? 1), wide = o.wide || 0;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  [-1, 1].forEach((s) => {
    const cx = s * e.x, cy = e.y, ew = e.w * (1 + wide * 0.12), eh = e.h * (1 + wide * 0.55);
    const k = open, oX = cx + s * ew, oY = s > 0 ? cy - (e.tilt || 0) : cy + 2;
    // карие глаза: радужка + блики (под веком)
    if (k > 0.12) {
      ctx.save(); ctx.beginPath(); ctx.moveTo(cx - ew, cy + 2);
      ctx.bezierCurveTo(cx - ew * 0.6, cy - eh * 1.25, cx + ew * 0.55, cy - eh * 1.3, cx + ew, cy - (e.tilt || 0) * s);
      ctx.bezierCurveTo(cx + ew * 0.55, cy + eh * 1.0, cx - ew * 0.6, cy + eh * 1.05, cx - ew, cy + 2); ctx.closePath(); ctx.clip();
      const lx = (o.look?.[0] || 0) * ew * 0.42, ly = (o.look?.[1] || 0) * eh * 0.35, ir = e.ir * (1 - wide * 0.12), ix = cx + lx, iy = cy + ly + 1;
      ctx.fillStyle = rg(ctx, ix, iy + ir * 0.35, ir * 0.05, ir, [[0, e.iris2], [0.55, e.iris], [0.92, '#2a160c'], [1, '#1a0c06']]); ctx.beginPath(); ctx.arc(ix, iy, ir, 0, 7); ctx.fill();
      ellipse(ctx, ix, iy, ir * 0.42 * (1 - wide * 0.4), ir * 0.42 * (1 - wide * 0.4), '#120804');
      ellipse(ctx, ix - ir * 0.34, iy - ir * 0.36, ir * 0.3, ir * 0.27, 'rgba(255,255,255,0.95)');
      ellipse(ctx, ix + ir * 0.38, iy + ir * 0.34, ir * 0.13, ir * 0.13, 'rgba(255,255,255,0.75)');
      ctx.fillStyle = lg(ctx, 0, cy - eh * 1.2, 0, cy, [[0, 'rgba(60,30,20,0.45)'], [1, 'rgba(60,30,20,0)']]); ctx.fillRect(cx - ew - 2, cy - eh * 1.4, ew * 2 + 4, eh * 1.4);
      const lidY = lerp(cy + eh * 1.05, cy - eh * 1.35, k); ctx.fillStyle = o.skin;
      ctx.beginPath(); ctx.moveTo(cx - ew - 4, cy - eh * 2); ctx.lineTo(cx + ew + 4, cy - eh * 2); ctx.lineTo(cx + ew + 4, lidY); ctx.quadraticCurveTo(cx, lidY + eh * 0.5 * (1 - k) + 4, cx - ew - 4, lidY); ctx.fill();
      ctx.restore();
    }
    if (k > 0.25) {
      // жирная линия века
      ctx.strokeStyle = '#140a08'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx - ew, cy + 2);
      ctx.bezierCurveTo(cx - ew * 0.6, cy + lerp(eh * 0.9, -eh * 1.25, k), cx + ew * 0.55, cy + lerp(eh * 0.9, -eh * 1.3, k), cx + ew, cy - (e.tilt || 0) * s); ctx.stroke();
      // стрелка
      ctx.fillStyle = '#140a08'; ctx.beginPath(); ctx.moveTo(oX - s * 8, oY - 4 * k); ctx.lineTo(oX + s * 11, oY - 9 * k); ctx.lineTo(oX - s * 2, oY + 2); ctx.closePath(); ctx.fill();
      // ресницы веером
      ctx.lineWidth = 2.2; for (let i = 0; i < 3; i++) { const u = 0.62 + i * 0.13, px = cx + s * ew * (u * 2 - 1) * 0.95 + s * 2, py = cy - eh * 1.15 * k * Math.sin(Math.PI * (0.5 + (u - 0.5) * 0.9)) + 2; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + s * (4 + i * 2), py - 5); ctx.stroke(); }
      // нижние ресницы и тени
      ctx.strokeStyle = 'rgba(70,35,25,0.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - s * ew * 0.5, cy + eh * 0.95); ctx.quadraticCurveTo(cx + s * ew * 0.3, cy + eh * 1.1, cx + s * ew * 0.95, cy + eh * 0.15); ctx.stroke();
      ctx.fillStyle = rg(ctx, cx, cy - eh * 1.3, 0, ew * 1.1, [[0, 'rgba(190,120,100,0.28)'], [1, 'rgba(190,120,100,0)']]); ctx.fillRect(cx - ew * 1.2, cy - eh * 2.4, ew * 2.4, eh * 1.4);
    }
  });
  // носик — блик
  ellipse(ctx, 0, o.nose.y - 8, 3, 6, 'rgba(255,245,240,0.35)');
  // губы (в закрытом рте — мягкие персиковые)
  const m = o.mouth, smile = o.smile || 0, op = clamp(o.mOpen || 0) * m.maxOpen;
  if (op < 3) {
    const w = m.w * (1 + smile * 0.22), y = m.y, cy = y - smile * 7;
    ctx.fillStyle = lg(ctx, 0, cy - 10, 0, y + 16, [[0, '#d9776a'], [0.5, '#e88d7c'], [1, '#dc7e70']]);
    ctx.beginPath(); ctx.moveTo(-w, cy); ctx.quadraticCurveTo(-w * 0.55, cy - 9, -w * 0.18, cy - 8); ctx.quadraticCurveTo(0, cy - 4, w * 0.18, cy - 8); ctx.quadraticCurveTo(w * 0.55, cy - 9, w, cy);
    ctx.quadraticCurveTo(w * 0.5, y + 17 + smile * 6, 0, y + 17 + smile * 6); ctx.quadraticCurveTo(-w * 0.5, y + 17 + smile * 6, -w, cy); ctx.fill();
    ctx.strokeStyle = '#a84a42'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(-w, cy); ctx.quadraticCurveTo(0, y + 2 + smile * 8, w, cy); ctx.stroke();
    ellipse(ctx, -w * 0.15, y + 9 + smile * 4, w * 0.3, 3, 'rgba(255,235,225,0.55)');
  }
  ctx.restore();
}
// платок (как у апы) произвольного цвета
function scarf(col, col2, pat = 'rgba(255,240,230,0.6)') {
  return {
    back(ctx, o) { blob(ctx, [[-o.fw - 30, 40], [-o.fw - 40, -90], [-70, -190], [20, -205], [100, -180], [o.fw + 40, -90], [o.fw + 30, 40], [o.fw + 60, 170], [-o.fw - 60, 170]], col2); },
    front(ctx, o) {
      const pts = [[-o.fw - 26, 30], [-o.fw - 34, -80], [-60, -178], [20, -192], [96, -168], [o.fw + 34, -80], [o.fw + 26, 30], [o.fw + 4, 20], [o.fw - 2, -60], [50, -112], [0, -118], [-50, -112], [-o.fw + 2, -60], [-o.fw - 4, 20]];
      ctx.save(); ctx.beginPath(); blobPath(ctx, pts); ctx.fillStyle = col; ctx.fill(); ctx.clip();
      const r = rng(4); ctx.fillStyle = pat; for (let i = 0; i < 30; i++) ellipse(ctx, -200 + r() * 400, -220 + r() * 260, 5, 5);
      ctx.restore();
      strands(ctx, [[-40, -108, -20, -100, 10, -112]], '#4a3a34', 5);
    },
  };
}

// ---------- персонажи ----------
function charIlyas(ex = {}) {
  return Object.assign(charAzamat(), KG.skinD, { hairBack: hairNeat().back, hairFront: withBeard(hairNeat(), '#1c1614', 0.92).front,
    eye: KG_EYE({ x: 40, w: 27, h: 13, ir: 12.5, tilt: 2, iris: '#3a2418' }), brow: { y: -46, in: 14, out: 62, arch: 6, th: 10, color: '#141010' } }, ex);
}
function charKadyr(ex = {}) {
  return Object.assign(charUncle(), { hairBack: hairGrey.back, hairFront: withBeard(hairGrey, '#8a8580', 0.95).front, stubble: 0, wrinkles: 0.8,
    brow: { y: -46, in: 12, out: 60, arch: 6, th: 12, color: '#6a6460' } }, ex);
}
function charKadyrY(ex = {}) { // 1999-жыл
  return Object.assign(charAzamat(), KG.skinC, { hairBack: hairAzamat.back, hairFront: hairAzamat.front, stubble: 0.6 }, ex);
}
function charToktosun(ex = {}) {
  return Object.assign(charManager(), KG.skinA, { fw: 100, chin: 134, jaw: 0.56, hairBack: hairBald.back, hairFront: withMustache(hairBald, '#2a2422').front, stubble: 0.2, wrinkles: 0.7, bags: 0.7,
    brow: { y: -46, in: 12, out: 62, arch: 4, th: 14, color: '#2a2220' } }, ex);
}
function charToktosunY(ex = {}) {
  return Object.assign(charManager(), KG.skinA, { fw: 94, hairBack: hairDos.back, hairFront: withMustache(hairDos, '#1a1414').front, stubble: 0.5, wrinkles: 0, bags: 0.2 }, ex);
}
function charAmina(ex = {}) {
  const hj = hijab();
  return Object.assign(charAidana(), { skin: '#f8dccb', skinShade: '#ecc0aa', skinDeep: '#f4d2c0', skinLight: 'rgba(255,244,236,0.35)',
    fw: 84, top: -146, chin: 124, jaw: 0.34, monolid: false, softFace: true, hairBack: hj.back, hairFront: (ctx, o) => { aminaFace(ctx, o); hj.front(ctx, o); }, blush: 0.42, lipColor: '#e08878',
    eye: KG_EYE({ x: 36, y: -4, w: 26, h: 14, ir: 17.5, lashes: false, tilt: 4, iris: '#5a3420', iris2: '#c8925a', pupil: 0.34 }), lash: '#140a08',
    brow: { y: -42, in: 13, out: 60, arch: 9, th: 9, color: '#2a1812' },
    nose: { y: 32, w: 8, len: 18 }, mouth: { y: 74, w: 20, maxOpen: 26, line: '#b0544c' } }, ex, { eyeOpen: (ex.eyeOpen ?? 1) * 0.84 });
}
function charGrandma(ex = {}) { return charChongApa(ex); }
function charGulnara(ex = {}) { const sc = scarf('#3a6a8a', '#2a4e66'); return Object.assign(charApa(), { hairBack: sc.back, hairFront: sc.front }, ex); }
function charBakyt(ex = {}) {
  return Object.assign(charManager(), KG.skinA, { fw: 104, chin: 140, jaw: 0.6, hairBack: hairGrey.back, hairFront: withMustache(hairGrey, '#5a5450').front, stubble: 0, bags: 0.8, wrinkles: 0.6,
    brow: { y: -46, in: 12, out: 60, arch: 8, th: 10, color: '#4a4440' } }, ex);
}
function charErlan(ex = {}) {
  return Object.assign(charAzamat(), KG.skinA, { hairBack: hairAzamat.back, hairFront: hairAzamat.front, eye: KG_EYE({ x: 40, w: 26, h: 11, ir: 12, tilt: 5 }) }, ex);
}

// ---------- тела ----------
function shadeC(hex, d) { const n = parseInt(hex.slice(1), 16), f = (v) => Math.max(0, Math.min(255, v + d)); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; }
// мужчина: рубашка/свитер + пиджак (цвета параметрами)
function bodyMale(o) {
  return function (ctx, P) {
    const sw = o.sw || 165, h = 520;
    neck(ctx, P);
    if (o.jacket) { ctx.fillStyle = o.inner; ctx.beginPath(); ctx.moveTo(-80, 0); ctx.lineTo(80, 0); ctx.lineTo(50, h); ctx.lineTo(-50, h); ctx.fill(); }
    else fillTorso(ctx, torsoShape(sw, h), shadeC(o.inner, -30), o.inner, shadeC(o.inner, -45));
    if (o.collar) { ctx.fillStyle = P.skin; ctx.beginPath(); ctx.moveTo(-26, -4); ctx.lineTo(0, 46); ctx.lineTo(26, -4); ctx.fill(); [-1, 1].forEach((s) => blob(ctx, [[s * 28, -12], [s * 64, -2], [s * 52, 46], [s * 6, 52]], o.collar, 'rgba(120,115,130,0.6)', 3)); }
    else { ctx.fillStyle = o.innerDark || 'rgba(0,0,0,0.2)'; ctx.beginPath(); ctx.ellipse(0, 4, 58, 20, 0, 0, Math.PI); ctx.fill(); }
    if (o.dirt) { const r = rng(6); for (let i = 0; i < 30; i++) ellipse(ctx, -120 + r() * 240, r() * 400, 6 + r() * 10, 4 + r() * 6, 'rgba(80,60,40,0.35)'); }
    if (!o.jacket) return;
    [-1, 1].forEach((s) => {
      ctx.save(); ctx.scale(s, 1);
      ctx.beginPath(); ctx.moveTo(40, 0); ctx.lineTo(sw * 0.62, -4); ctx.quadraticCurveTo(sw, 20, sw, 60); ctx.lineTo(sw * 1.06, h); ctx.lineTo(36, h); ctx.lineTo(40, 320); ctx.lineTo(80, 180); ctx.closePath();
      ctx.fillStyle = lg(ctx, 0, 0, sw, 0, [[0, o.jacket[0]], [0.6, o.jacket[1]], [1, o.jacket[2]]]); ctx.fill();
      ctx.beginPath(); ctx.moveTo(40, 0); ctx.lineTo(80, 180); ctx.lineTo(40, 320); ctx.lineTo(100, 190); ctx.lineTo(80, 40); ctx.closePath();
      ctx.fillStyle = o.lapel || o.jacket[2]; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 3; ctx.stroke();
      ctx.restore();
    });
    if (o.gold) { ctx.strokeStyle = '#f2c94c'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-30, 20); ctx.quadraticCurveTo(0, 70, 30, 20); ctx.stroke(); }
  };
}
const bodyIlyas = bodyMale({ inner: '#3a5a48', innerDark: 'rgba(0,0,0,0.25)', jacket: ['#c9a273', '#b48c5e', '#8a6840'], lapel: '#a07a4e' });
const bodyKadyr = bodyMale({ inner: '#f2eee6', collar: '#fbf8f2', jacket: ['#6a4a34', '#5a3e2a', '#3a2818'], sw: 172 });
const bodyKadyrY = bodyMale({ inner: '#5a6a80', dirt: true, sw: 158 });
const bodyToktosun = bodyMale({ inner: '#e8e4dc', collar: '#f6f4ee', jacket: ['#3a4050', '#30364a', '#1e2230'], sw: 180 });
const bodyToktosunY = bodyMale({ inner: '#7a6a52', dirt: true, sw: 162 });
const bodyBakyt = bodyMale({ inner: '#f2eee6', collar: '#ffffff', jacket: ['#b08a4a', '#9a7638', '#6a5020'], lapel: '#5a4018', sw: 190, gold: true });
const bodyErlan = bodyMale({ inner: '#f4f2f6', collar: '#ffffff', jacket: ['#2a5ac8', '#1e4aa8', '#12306e'], lapel: '#0e2458', sw: 162 });
const bodyGrandma = bodyVestFn(['#2a3a5a', '#3a4a6a', '#1c2a44'], ['#5a2a3a', '#3a1622'], '#d8b850');
const bodyGulnara = bodyVestFn(['#1a3a48', '#2a4a5a', '#12303c'], ['#7a2a3a', '#4a1622'], '#d8b850');
// Амина: длинное платье (рукава через arm('amina')) или белый халат фармацевта
function bodyAmina(ctx, P) {
  // светлая блузка + шалфейная накидка с цветочной вышивкой
  const sw = 140, h = 520; neck(ctx, P, 72);
  fillTorso(ctx, torsoShape(sw, h), '#9bb8aa', '#b8d0c4', '#86a698');
  ctx.fillStyle = '#f4e8dc'; ctx.beginPath(); ctx.moveTo(-34, 60); ctx.lineTo(34, 60); ctx.lineTo(26, h); ctx.lineTo(-26, h); ctx.fill();
  for (let i = 0; i < 4; i++) ellipse(ctx, 0, 200 + i * 80, 6, 6, '#d8c8b8');
  // вышивка по краю накидки
  [-1, 1].forEach((s) => { for (let i = 0; i < 6; i++) { const y = 180 + i * 56, x = s * (52 + i * 3); ellipse(ctx, x, y, 13, 13, i % 2 ? '#e8a8a0' : '#4f9a8e'); ellipse(ctx, x, y, 6, 6, '#f6eadf'); ctx.strokeStyle = 'rgba(79,154,142,0.7)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x + s * 10, y + 10); ctx.quadraticCurveTo(x + s * 22, y + 26, x + s * 8, y + 40); ctx.stroke(); } });
}
function bodyAminaCoat(ctx, P) {
  const sw = 146, h = 520; neck(ctx, P, 72);
  fillTorso(ctx, torsoShape(sw, h), '#dcdce2', '#fafafc', '#d0d0d8');
  ctx.fillStyle = '#9bb8aa'; ctx.beginPath(); ctx.moveTo(-40, 60); ctx.lineTo(40, 60); ctx.lineTo(30, h); ctx.lineTo(-30, h); ctx.fill();
  ctx.strokeStyle = 'rgba(120,120,140,0.5)'; ctx.lineWidth = 3; [-1, 1].forEach((s) => { ctx.beginPath(); ctx.moveTo(s * 40, 60); ctx.lineTo(s * 30, h); ctx.stroke(); });
  // бейдж
  ctx.save(); ctx.translate(-92, 210); ctx.rotate(-0.04);
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-58, -30, 116, 60, 8); ctx.fill(); ctx.strokeStyle = '#2a9a6a'; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = '#2a9a6a'; ctx.fillRect(-58, -30, 22, 60); ctx.fillStyle = '#333'; ctx.fillRect(-28, -16, 74, 8); ctx.fillRect(-28, 2, 56, 6);
  ctx.restore();
}

// ---------- фоны ----------
// 1999: ночь, разрушенный дом, пыль
function ruinsBg(x, t) {
  x.fillStyle = lg(x, 0, 0, 0, H, [[0, '#0e0c18'], [0.6, '#2a2232'], [1, '#18121a']]); x.fillRect(0, 0, W, H);
  ellipse(x, 840, 300, 50, 50, 'rgba(255,240,210,0.7)'); glow(x, 840, 300, 200, 'rgba(255,220,170,0.25)');
  // остов дома
  x.fillStyle = '#2e2a30'; x.beginPath(); x.moveTo(60, 1500); x.lineTo(60, 700); x.lineTo(240, 560); x.lineTo(380, 760); x.lineTo(520, 640); x.lineTo(560, 900); x.lineTo(760, 780); x.lineTo(1000, 980); x.lineTo(1000, 1500); x.fill();
  x.fillStyle = '#16141a'; [[140, 820, 110, 150], [420, 900, 100, 140], [740, 960, 120, 160]].forEach(([a, b, c, d]) => x.fillRect(a, b, c, d));
  // балки и кирпичи
  x.save(); x.translate(520, 1240); x.rotate(-0.35); x.fillStyle = '#5a4030'; x.fillRect(-420, -28, 840, 56); x.restore();
  const r = rng(2); for (let i = 0; i < 70; i++) { x.fillStyle = r() > 0.5 ? '#6a4a3a' : '#4a3a34'; x.save(); x.translate(r() * W, 1300 + r() * 600); x.rotate(r() * 3); x.fillRect(-30, -14, 60, 28); x.restore(); }
  x.fillStyle = 'rgba(30,24,30,0.9)'; x.fillRect(0, 1500, W, 420);
}
function dust(ctx, t, n = 80, a = 0.35) {
  const r = rng(11);
  for (let i = 0; i < n; i++) { const x = (r() * W + t * (20 + r() * 40)) % W, y = (r() * H - t * (10 + r() * 30) + H * 3) % H, s = 2 + r() * 5; ellipse(ctx, x, y, s, s, `rgba(220,200,170,${a * (0.4 + r() * 0.6)})`); }
}
// аэропорт «Манас»: окна, табло, самолёт
function airportBg(x, t) {
  x.fillStyle = lg(x, 0, 0, 0, H, [[0, '#dfe8f0'], [1, '#c4ced8']]); x.fillRect(0, 0, W, H);
  x.fillStyle = lg(x, 0, 200, 0, 900, [[0, '#9fd0f4'], [1, '#e6f2fa']]); x.fillRect(0, 200, W, 700);
  x.fillStyle = '#8a98a8'; x.fillRect(0, 760, W, 30);
  // самолёт
  x.save(); x.translate(680 - ((t * 20) % 200), 640); x.fillStyle = '#f6f8fa'; x.beginPath(); x.ellipse(0, 0, 300, 44, 0, 0, 7); x.fill();
  x.fillStyle = '#d8e0e8'; x.beginPath(); x.moveTo(-40, 10); x.lineTo(-160, 120); x.lineTo(-90, 120); x.lineTo(40, 10); x.fill();
  x.fillStyle = '#c81e3a'; x.beginPath(); x.moveTo(220, -20); x.lineTo(300, -130); x.lineTo(320, -130); x.lineTo(300, -10); x.fill();
  for (let i = 0; i < 10; i++) ellipse(x, -200 + i * 40, -8, 8, 9, '#3a4a5a');
  x.restore();
  x.strokeStyle = '#6a7684'; x.lineWidth = 14; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 270, 200); x.lineTo(i * 270, 900); x.stroke(); }
  x.fillStyle = '#26303c'; x.fillRect(0, 900, W, 20);
  // табло
  x.fillStyle = '#1a2230'; x.fillRect(120, 80, 840, 100); x.fillStyle = '#ffd84a'; x.font = '900 52px Montserrat'; x.textAlign = 'center'; x.fillText('МАНАС · КЕЛҮҮ / ARRIVALS', W / 2, 148);
  x.fillStyle = lg(x, 0, 920, 0, H, [[0, '#b8c2cc'], [1, '#8a96a2']]); x.fillRect(0, 920, W, H - 920);
  x.fillStyle = 'rgba(255,255,255,0.25)'; for (let i = 0; i < 8; i++) x.fillRect(i * 150, 920, 4, H);
}
// дом Кадыра: комната бабушки (кровать, окно, сандык)
function grandmaRoom(x, t) { kgRoom(x, t, { window: [600, 280, 360, 500], shyrdak: [80, 330, 380, 300] }); }
function bed(ctx, x, y, w = 760) {
  ctx.fillStyle = '#6a3e20'; ctx.fillRect(x - w / 2, y - 60, 40, 260); ctx.fillRect(x + w / 2 - 40, y - 60, 40, 260);
  ctx.fillStyle = lg(ctx, 0, y, 0, y + 200, [[0, '#f2ece2'], [1, '#d8cfc2']]); ctx.beginPath(); ctx.roundRect(x - w / 2 + 20, y, w - 40, 200, 30); ctx.fill();
}
function blanket(ctx, x, y, w = 820, h = 420) {
  ctx.save(); ctx.beginPath(); ctx.roundRect(x - w / 2, y, w, h, 60); ctx.clip();
  ctx.fillStyle = lg(ctx, 0, y, 0, y + h, [[0, '#b83a4a'], [1, '#7a1e2c']]); ctx.fillRect(x - w / 2, y, w, h);
  ctx.strokeStyle = 'rgba(255,210,120,0.6)'; ctx.lineWidth = 6; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(x - w / 2 + 70 + i * 140, y + 120, 40, 0, Math.PI * 2); ctx.stroke(); }
  ctx.restore();
}
// дарыкана
function pharmacyBg(x, t) {
  x.fillStyle = lg(x, 0, 0, 0, H, [[0, '#eef6f2'], [1, '#d6e6de']]); x.fillRect(0, 0, W, H);
  const r = rng(5), cols = ['#e84a5a', '#4a8ae8', '#f2c94c', '#3ac27a', '#f28a3a', '#ffffff', '#9a6ae8'];
  for (let row = 0; row < 5; row++) {
    const y = 300 + row * 190; x.fillStyle = '#c8d6ce'; x.fillRect(40, y + 120, W - 80, 16);
    for (let i = 0; i < 16; i++) { const w = 40 + r() * 20, hh = 70 + r() * 50, px = 60 + i * 62; x.fillStyle = cols[Math.floor(r() * cols.length)]; x.fillRect(px, y + 120 - hh, w, hh); x.fillStyle = 'rgba(255,255,255,0.5)'; x.fillRect(px + 6, y + 120 - hh + 10, w - 12, 10); }
  }
  // вывеска
  x.fillStyle = '#2a9a6a'; x.beginPath(); x.roundRect(250, 90, 580, 140, 30); x.fill();
  x.fillStyle = '#fff'; x.fillRect(290, 140, 60, 20); x.fillRect(310, 120, 20, 60); x.font = '900 70px Montserrat'; x.textAlign = 'left'; x.fillText('ДАРЫКАНА', 380, 186);
}
function counter(ctx, y = 1380) {
  ctx.fillStyle = lg(ctx, 0, y, 0, H, [[0, '#f8fbf9'], [1, '#cfdcd4']]); ctx.fillRect(-20, y, W + 40, H - y + 20);
  ctx.fillStyle = '#2a9a6a'; ctx.fillRect(-20, y, W + 40, 18);
}
// дом Токтосуна вечером
function aminaHome(x, t) {
  kgRoom(x, t, { window: [640, 260, 330, 480], shelf: [80, 820] });
  x.fillStyle = lg(x, 0, 260, 0, 740, [[0, '#1a2050'], [1, '#4a3a6a']]); x.fillRect(640, 260, 330, 480);
  x.strokeStyle = '#fff8ee'; x.lineWidth = 16; x.strokeRect(640, 260, 330, 480);
  x.fillStyle = 'rgba(255,190,110,0.14)'; x.fillRect(0, 0, W, H);
}
// сандык (сундук) с открытой крышкой
function chest(ctx, x, y, s = 1, open = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#7a3a1a'; ctx.fillRect(-300, -40, 600, 300);
  ctx.strokeStyle = '#e2b84a'; ctx.lineWidth = 10; ctx.strokeRect(-300, -40, 600, 300);
  ctx.lineWidth = 5; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.arc(i * 120, 110, 36, 0, Math.PI * 2); ctx.stroke(); }
  ctx.save(); ctx.translate(0, -40); ctx.scale(1, 1 - open * 1.6);
  ctx.fillStyle = '#8a4a22'; ctx.beginPath(); ctx.moveTo(-300, 0); ctx.lineTo(-300, -90); ctx.quadraticCurveTo(0, -150, 300, -90); ctx.lineTo(300, 0); ctx.fill();
  ctx.strokeStyle = '#e2b84a'; ctx.lineWidth = 8; ctx.stroke(); ctx.restore();
  if (open > 0.5) { ctx.fillStyle = '#3a1a08'; ctx.fillRect(-280, -40, 560, 40); glow(ctx, 0, -30, 260, 'rgba(255,220,150,0.35)'); }
  ctx.restore();
}
// старое письмо / бумага с рукописным текстом
function oldPaper(ctx, x, y, w, h, rot, lines, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12;
  ctx.fillStyle = o.bg || '#efe0b8'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 10); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.fillStyle = rg(ctx, 0, 0, w * 0.2, w * 0.8, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(120,80,30,0.3)']]); ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = o.ink || '#3a2a50'; ctx.textAlign = 'center';
  lines.forEach(([txt, yy, size, font], i) => { ctx.font = font || `italic 600 ${size || 46}px Georgia, serif`; ctx.fillText(txt, 0, yy); });
  ctx.restore();
}
// пары/кадры
function inPhone(ctx, x, y, s, t, fn, rot = 0) { phone(ctx, x, y, s, t, rot, fn); }

// ---------- экран: смена языка приглашения ----------
function langScreen(c, w, hh, lang, menu = 0, cy = 330, z = 1.12) {
  const m = shotAt(c, w, hh, 'tpl_env_aiperi', 400, cy, z); if (!m) return null;
  c.save(); c.beginPath(); c.roundRect(0, 0, w, hh, 40); c.clip();
  const band = (ya, yb) => { const [, y0] = m.p(0, ya), [, y1] = m.p(0, yb), f = 10 * m.s;
    c.fillStyle = lg(c, 0, y0 - f, 0, y1 + f, [[0, 'rgba(247,240,235,0)'], [0.12, 'rgba(247,241,236,1)'], [0.88, 'rgba(246,240,235,1)'], [1, 'rgba(246,240,235,0)']]); c.fillRect(0, y0 - f, w, y1 - y0 + 2 * f); };
  band(168, 200); band(205, 300);
  c.textAlign = 'center'; c.fillStyle = '#9a8460'; c.font = `500 ${26 * m.s}px Georgia, serif`; c.fillText(lang === 'ru' ? 'Н У Р И Я   &   А Д И Л Е Т' : 'Н У Р И Я   &   А Д И Л Е Т', w / 2, m.p(0, 194)[1]);
  const g = lang === 'ru' ? 'Уважаемая Бүбүсара апа!' : 'Урматтуу Бүбүсара апа!';
  let fs = 60 * m.s; c.font = `italic 600 ${fs}px Georgia, serif`; while (c.measureText(g).width > w * 0.9) { fs *= 0.95; c.font = `italic 600 ${fs}px Georgia, serif`; }
  c.fillStyle = '#8a5468'; c.fillText(g, w / 2, m.p(0, 272)[1]);
  if (lang === 'ru') { band(306, 350); c.fillStyle = '#5a3a4a'; c.font = `italic ${30 * m.s}px Georgia, serif`; c.fillText('Приглашаем вас на нашу свадьбу!', w / 2, m.p(0, 338)[1]); }
  // кнопка языка
  const by = m.p(30, 28)[1], bx = Math.max(24, m.p(30, 28)[0]), bw = 250 * m.s, bh = 80 * m.s;
  c.fillStyle = '#fbf8f2'; c.beginPath(); c.roundRect(bx, by, bw, bh, bh / 2); c.fill(); c.strokeStyle = '#d8c4a0'; c.lineWidth = 2; c.stroke();
  c.fillStyle = '#3a3030'; c.textAlign = 'left'; c.font = `${30 * m.s}px Georgia, serif`; c.fillText('🌐 ' + (lang === 'ru' ? 'Русский' : 'Кыргызча') + ' ˅', bx + 22 * m.s, by + 52 * m.s);
  if (menu > 0) {
    // реальный список языков сайта (src/i18n/dict.ts → LANGS)
    const L = ['Кыргызча', 'Русский', 'Қазақша', 'O‘zbekcha', 'Türkçe', 'English'], ih = 80 * m.s;
    c.save(); c.globalAlpha = clamp(menu * 2); const my = by + bh + 12 * m.s, mw = bw * 1.25;
    c.fillStyle = '#ffffff'; c.shadowColor = 'rgba(0,0,0,0.2)'; c.shadowBlur = 20; c.beginPath(); c.roundRect(bx, my, mw, ih * L.length, 20); c.fill(); c.shadowColor = 'transparent';
    c.fillStyle = '#f0e6ea'; c.fillRect(bx, my + (lang === 'ru' ? 1 : 0) * ih, mw, ih);
    c.fillStyle = '#3a3030'; c.font = `${30 * m.s}px Georgia, serif`; L.forEach((n, i) => c.fillText(n, bx + 24 * m.s, my + i * ih + 52 * m.s));
    c.restore();
  }
  c.restore();
  return m;
}
// экран админки «Жооптор» с каалоо гостя (реальный скриншот)
function wishScreen(c, w, hh, k) { return shotAt(c, w, hh, 'adm', 400, lerp(1000, 1200, k), lerp(1.0, 1.35, k)); }



// ---------- каст: [голова, тело, рукава/плечи, голос] ----------
const CAST = {
  ilyas: [charIlyas, bodyIlyas, 'ilyas', 'ilyas'], amina: [charAmina, bodyAmina, 'amina', 'amina'], aminaCoat: [charAmina, bodyAminaCoat, 'aminaCoat', 'amina'],
  kadyr: [charKadyr, bodyKadyr, 'kadyr', 'kadyr'], kadyrY: [charKadyrY, bodyKadyrY, 'kadyrY', 'kadyr'], toktosun: [charToktosun, bodyToktosun, 'toktosun', 'toktosun'],
  toktosunY: [charToktosunY, bodyToktosunY, 'toktosunY', 'toktosun'], grandma: [charGrandma, bodyGrandma, 'grandma', 'grandma'], gulnara: [charGulnara, bodyGulnara, 'gulnara', 'gulnara'],
  bakyt: [charBakyt, bodyBakyt, 'bakyt', 'bakyt'], erlan: [charErlan, bodyErlan, 'erlan', 'erlan'], dos: [charDos, bodyDos, 'dos', 'dos'],
};
// руки по умолчанию: вдоль тела; при речи — лёгкий жест
function relaxArms(c, P, who, t, talk = 0) {
  arm(c, P, who, -1, [-182, 455], { pose: 'open', hs: 0.95 });
  const g = talk * (0.6 + 0.4 * Math.sin(t * 3.1));
  arm(c, P, who, 1, [lerp(182, 150, g), lerp(455, 250, g)], { pose: 'open', hs: 0.95, spread: g * 0.4 });
}
// персонаж с липсинком/морганием. ex — опции головы, o.arms(c,P,who) / o.front / o.armsBack / o.rot
function person(ctx, key, x, y, s, t, ex = {}, o = {}) {
  const [cf, bf, who, spk] = CAST[key]; const P = cf(); const sp = lip(spk, t);
  const h = cf(Object.assign({ t, mOpen: sp * 0.9, eyeOpen: blink(t, key.length + x * 0.01, 3.3), bob: Math.sin(t * 1.6 + x) * 2 }, ex));
  if (ex.mAdd) h.mOpen = Math.max(h.mOpen, ex.mAdd);
  const talk = o.talk ?? (speaking(spk, t) ? 1 : 0);
  drawChar2(ctx, x, y, s, bf, P, h, o.rot || 0, {
    armsBack: o.armsBack ? (c) => o.armsBack(c, P, who) : null,
    arms: o.arms === null ? null : (c) => (o.arms ? o.arms(c, P, who) : relaxArms(c, P, who, t, talk)),
    front: o.front ? (c) => o.front(c, P, who) : null, headDY: o.headDY, seed: x,
  });
  return P;
}
// плавная камера на говорящего: X = {speaker: x}
function focusX(t, X, def) {
  const L = (window.LINES || []).filter((l) => X[l.speaker] !== undefined);
  let cur = -1; L.forEach((l, i) => { if (l.start - 0.3 <= t) cur = i; });
  if (cur < 0) return def;
  const l = L[cur], prev = cur > 0 ? X[L[cur - 1].speaker] : def;
  return lerp(prev, X[l.speaker], easeInOut(range(t, l.start - 0.3, l.start + 0.25)));
}
// сепия «воспоминание»
function sepia(ctx, a = 0.55) {
  ctx.save(); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = `rgba(150,108,64,${a})`; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(255,226,180,0.35)'; ctx.fillRect(0, 0, W, H); ctx.restore();
}
// финальная заставка серии: «Уландысы бар...»
function toBeContinued(ctx, lt) {
  const k = easeOut(range(lt, 0, 0.5)); if (k <= 0) return;
  ctx.save(); ctx.fillStyle = `rgba(0,0,0,${0.35 * k})`; ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = k; ctx.textAlign = 'center'; ctx.font = 'italic 900 78px Montserrat'; ctx.lineJoin = 'round';
  ctx.translate(W / 2, 420); const s = 1 + (1 - k) * 0.3; ctx.scale(s, s);
  ctx.strokeStyle = 'rgba(0,0,0,0.85)'; ctx.lineWidth = 14; ctx.strokeText('Уландысы бар...', 0, 0);
  ctx.fillStyle = '#ffd84a'; ctx.fillText('Уландысы бар...', 0, 0); ctx.restore();
}
// «застывший кадр» с наездом: рисует fn в слой один раз на момент t0
function freezeFrame(ctx, name, t0, fn, lt, cx = W / 2, cy = H * 0.4, z1 = 1.25) {
  const [cnv, x] = layer(name); x.setTransform(1, 0, 0, 1, 0, 0); fn(x, t0);
  ctx.save(); cam(ctx, cx, cy, lerp(1, z1, easeOut(range(lt, 0, 0.4)))); ctx.drawImage(cnv, 0, 0); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = `rgba(60,60,70,${0.6 * range(lt, 0, 0.4)})`; ctx.fillRect(0, 0, W, H); ctx.restore();
}
// бабушка в постели (x — центр кровати)
function grandmaInBed(ctx, t, x, y, s, ex = {}, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#6a3e20'; ctx.beginPath(); ctx.roundRect(-430, -560, 860, 700, [40, 40, 0, 0]); ctx.fill();
  ctx.strokeStyle = '#e2b84a'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-400, -530, 800, 640, 30); ctx.stroke();
  ellipse(ctx, -170, -160, 200, 110, '#f6f1e6'); ellipse(ctx, 170, -150, 200, 110, '#efe8da');
  ctx.restore();
  const gx = x + (o.dx || 0) * s;
  person(ctx, 'grandma', gx, y - 40 * s, 0.95 * s, t, ex, Object.assign({ rot: o.rot || 0.04 }, o));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); blanket(ctx, 0, 260, 900, 600); ctx.restore();
}
// чемодан
function suitcase(ctx, x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#2a3a5a'; ctx.beginPath(); ctx.roundRect(-110, -10, 220, 300, 24); ctx.fill();
  ctx.strokeStyle = '#1a2440'; ctx.lineWidth = 6; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * 60, 10); ctx.lineTo(i * 60, 270); ctx.stroke(); }
  ctx.fillStyle = '#9aa4b4'; ctx.fillRect(-50, -120, 12, 112); ctx.fillRect(38, -120, 12, 112); ctx.fillRect(-50, -130, 100, 16);
  ellipse(ctx, -80, 300, 16, 16, '#111'); ellipse(ctx, 80, 300, 16, 16, '#111');
  ctx.restore();
}
// коробка лекарства
function medBox(ctx, x, y, s, col, name, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-70, -100, 140, 200, 10); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = col; ctx.fillRect(-70, -100, 140, 60); ctx.fillRect(-70, 70, 140, 30);
  ctx.fillStyle = '#222'; ctx.font = '900 30px Montserrat'; ctx.textAlign = 'center'; ctx.fillText(name, 0, 10); ctx.font = '800 20px Montserrat'; ctx.fillText('10 мг', 0, 44);
  ctx.restore();
}
// значок «нельзя вместе»
function warnX(ctx, x, y, k) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); const s = easeOut(clamp(k)) * (1 + Math.sin(k * 12) * 0.05); ctx.scale(s, s);
  ellipse(ctx, 0, 0, 70, 70, '#e8323c'); ctx.strokeStyle = '#fff'; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-28, -28); ctx.lineTo(28, 28); ctx.moveTo(28, -28); ctx.lineTo(-28, 28); ctx.stroke(); ctx.restore();
}
// крупно: бейдж фармацевта
function badgeClose(ctx, k) {
  ctx.save(); ctx.translate(W / 2, 900); ctx.rotate(-0.03); const s = lerp(1.0, 1.12, k); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-420, -170, 840, 340, 30); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = '#2a9a6a'; ctx.lineWidth = 12; ctx.stroke(); ctx.fillStyle = '#2a9a6a'; ctx.beginPath(); ctx.roundRect(-420, -170, 160, 340, [30, 0, 0, 30]); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.fillRect(-368, -14, 56, 28); ctx.fillRect(-354, -42, 28, 84);
  ctx.textAlign = 'left'; ctx.fillStyle = '#1a2a24'; ctx.font = '900 58px Montserrat'; ctx.fillText('Амина', -220, -40);
  ctx.fillStyle = '#c8202c'; ctx.fillText('Токтосунова', -220, 34); ctx.fillStyle = '#5a6a64'; ctx.font = '800 36px Montserrat'; ctx.fillText('фармацевт', -220, 100);
  ctx.restore();
}
// дорожка/дверь
function doorFrame(ctx, x, w, h, open, col = '#7a4a2a') {
  ctx.fillStyle = '#2a1a10'; ctx.fillRect(x, 1420 - h, w, h);
  ctx.save(); ctx.translate(x, 0); ctx.scale(1 - open * 0.85, 1); ctx.fillStyle = col; ctx.fillRect(0, 1420 - h, w, h);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 6; ctx.strokeRect(30, 1420 - h + 40, w - 60, h * 0.4); ctx.strokeRect(30, 1420 - h * 0.5, w - 60, h * 0.4);
  ellipse(ctx, w - 40, 1420 - h * 0.5, 12, 12, '#e2b84a'); ctx.restore();
  ctx.strokeStyle = '#f2e6d0'; ctx.lineWidth = 18; ctx.strokeRect(x, 1420 - h, w, h);
}
// тексты сцены поверх (свои плашки)
function tagAt(ctx, lt, a, b, text, y = 200, col = '#2a9a6a') { if (lt >= a && lt < b) pill(ctx, text, W / 2, y, range(lt, a, a + 0.3), col); }

// ===== 4–6-бөлүмдөр үчүн =====
// түнкү көчө: үйлөр, терезелер, фонарь
function nightStreet(x, t) {
  x.fillStyle = lg(x, 0, 0, 0, H, [[0, '#070a1c'], [0.55, '#1a2046'], [1, '#0c0e1c']]); x.fillRect(0, 0, W, H);
  const r = rng(9); for (let i = 0; i < 40; i++) ellipse(x, r() * W, r() * 500, 2, 2, `rgba(255,255,240,${0.3 + r() * 0.5})`);
  ellipse(x, 220, 230, 46, 46, '#f4eed8'); glow(x, 220, 230, 180, 'rgba(240,235,210,0.25)');
  [[-40, 520, 300], [240, 640, 260], [480, 460, 330], [790, 580, 330]].forEach(([bx, by, bw], j) => {
    x.fillStyle = j % 2 ? '#141830' : '#1a1e38'; x.fillRect(bx, by, bw, 1300 - by);
    for (let yy = by + 50; yy < 1180; yy += 110) for (let xx = bx + 30; xx < bx + bw - 50; xx += 80) {
      const on = r() > 0.55; x.fillStyle = on ? '#f2c870' : '#262a48'; x.fillRect(xx, yy, 44, 60); if (on) glow(x, xx + 22, yy + 30, 50, 'rgba(255,200,110,0.18)');
    }
  });
  x.fillStyle = '#1c1c26'; x.fillRect(0, 1240, W, 80); x.fillStyle = '#26262f'; x.fillRect(0, 1320, W, H);
  x.fillStyle = '#3a3a48'; x.fillRect(0, 1236, W, 10);
  // фонарь
  x.fillStyle = '#2a2a34'; x.fillRect(930, 620, 16, 640); x.fillRect(870, 610, 90, 14);
  ellipse(x, 878, 636, 26, 14, '#ffe6a8'); glow(x, 878, 680, 360, 'rgba(255,214,140,0.35)');
  x.fillStyle = 'rgba(255,214,140,0.10)'; x.beginPath(); x.moveTo(860, 640); x.lineTo(640, 1320); x.lineTo(1080, 1320); x.lineTo(900, 640); x.fill();
}
// күндүзгү көчө (дарыкананын алды)
function dayStreet(x, t) {
  x.fillStyle = lg(x, 0, 0, 0, 900, [[0, '#8cc4ec'], [1, '#dcecf6']]); x.fillRect(0, 0, W, H);
  ellipse(x, 160, 300, 120, 40, 'rgba(255,255,255,0.8)'); ellipse(x, 260, 280, 90, 44, 'rgba(255,255,255,0.8)');
  x.fillStyle = '#4a7a5a'; ellipse(x, 120, 760, 190, 220, '#4f8a5c'); ellipse(x, 60, 640, 130, 150, '#5f9a6a'); x.fillStyle = '#6a4a30'; x.fillRect(100, 800, 40, 460);
  // дарыкананын фасады
  x.fillStyle = '#eef2ee'; x.fillRect(360, 380, 760, 880); x.fillStyle = '#d8e0da'; x.fillRect(360, 380, 760, 40);
  x.fillStyle = '#2a9a6a'; x.beginPath(); x.roundRect(430, 450, 560, 120, 24); x.fill();
  x.fillStyle = '#fff'; x.fillRect(460, 500, 50, 18); x.fillRect(476, 484, 18, 50); x.font = '900 62px Montserrat'; x.textAlign = 'left'; x.fillText('ДАРЫКАНА', 540, 534);
  x.fillStyle = lg(x, 0, 640, 0, 1240, [[0, '#a8d0e4'], [1, '#d8eef6']]); x.fillRect(440, 640, 260, 600); x.fillRect(760, 640, 300, 420);
  x.strokeStyle = '#7a8a84'; x.lineWidth = 10; x.strokeRect(440, 640, 260, 600); x.strokeRect(760, 640, 300, 420);
  x.fillStyle = '#c8ccc8'; x.fillRect(0, 1240, W, 100); x.fillStyle = '#9aa09e'; x.fillRect(0, 1330, W, H);
  x.fillStyle = 'rgba(255,255,255,0.4)'; for (let i = 0; i < 8; i++) x.fillRect(i * 150, 1240, 4, 100);
}
// кара машина (капталынан)
function car(ctx, x, y, s = 1, col = '#14161c', lights = true) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 130, 420, 26, 'rgba(0,0,0,0.5)');
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-420, 90); ctx.lineTo(-410, -10); ctx.lineTo(-250, -40); ctx.lineTo(-150, -150); ctx.lineTo(170, -150); ctx.lineTo(280, -40); ctx.lineTo(410, -20); ctx.lineTo(420, 90); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3a4a64'; ctx.beginPath(); ctx.moveTo(-130, -130); ctx.lineTo(0, -130); ctx.lineTo(0, -46); ctx.lineTo(-220, -46); ctx.fill();
  ctx.beginPath(); ctx.moveTo(20, -130); ctx.lineTo(160, -130); ctx.lineTo(250, -46); ctx.lineTo(20, -46); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-400, 0); ctx.lineTo(400, 10); ctx.stroke();
  [-260, 260].forEach((wx) => { ellipse(ctx, wx, 90, 70, 70, '#0a0a0c'); ellipse(ctx, wx, 90, 36, 36, '#8a8e96'); });
  if (lights) { ellipse(ctx, 404, 0, 14, 18, '#fff4c8'); glow(ctx, 470, 10, 160, 'rgba(255,240,190,0.45)'); ellipse(ctx, -410, 10, 10, 16, '#e8323c'); }
  ctx.restore();
}
// белек кутуча
function giftBox(ctx, x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#b8283a'; ctx.beginPath(); ctx.roundRect(-70, -50, 140, 110, 8); ctx.fill();
  ctx.fillStyle = '#c8323e'; ctx.fillRect(-78, -64, 156, 30);
  ctx.fillStyle = '#f2c94c'; ctx.fillRect(-10, -64, 20, 124); ctx.fillRect(-78, -54, 156, 12);
  ctx.strokeStyle = '#f2c94c'; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(-22, -76, 24, 14, -0.4, 0, 7); ctx.ellipse(22, -76, 24, 14, 0.4, 0, 7); ctx.stroke();
  ctx.restore();
}
// гүл десте
function bouquet(ctx, x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.strokeStyle = '#3a7a3a'; ctx.lineWidth = 8; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 4, 120); ctx.lineTo(i * 22, -40); ctx.stroke(); }
  const cols = ['#e84a6a', '#f27a9a', '#ffffff', '#e8323c', '#f2a0b8', '#ffd0dc', '#d82a4a'];
  [[-60, -60], [0, -90], [60, -60], [-30, -20], [30, -20], [-80, -10], [80, -10]].forEach(([fx, fy], i) => {
    ellipse(ctx, fx, fy, 34, 30, cols[i]); ellipse(ctx, fx, fy, 16, 14, 'rgba(0,0,0,0.12)');
  });
  ctx.fillStyle = '#f6eadf'; ctx.beginPath(); ctx.moveTo(-90, 10); ctx.lineTo(90, 10); ctx.lineTo(24, 150); ctx.lineTo(-24, 150); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e84a6a'; ctx.fillRect(-28, 90, 56, 16);
  ctx.restore();
}
// үч телефон: ар бирине жеке чакыруу (өз аты менен)
function threeInvites(ctx, t, lt, names, o = {}) {
  bgLayer('ti_bg', 22, o.bg || roomBg, t); ctx.fillStyle = 'rgba(20,14,30,0.55)'; ctx.fillRect(0, 0, W, H);
  names.forEach((nm, i) => {
    const k = easeOut(range(lt, 0.2 + i * 0.5, 0.8 + i * 0.5)); if (k <= 0) return;
    const x = 190 + i * 350, y = 900 + (1 - k) * 300 + (i === 1 ? -60 : 30);
    ctx.save(); ctx.globalAlpha = k;
    phone(ctx, x, y, 0.63, t, (i - 1) * 0.06, (c, w, hh) => { envNameScreen(c, w, hh, nm, range(lt, 0.6 + i * 0.5, 1.8 + i * 0.5), 420, 1.15); });
    ctx.restore();
    const kl = range(lt, 1.0 + i * 0.5, 1.4 + i * 0.5); if (kl > 0) { ctx.save(); ctx.globalAlpha = kl; ctx.font = '900 36px Montserrat'; ctx.textAlign = 'center'; const tw = ctx.measureText(nm).width + 44; ctx.fillStyle = ['#7a5ae8', '#f28a3a', '#2a9a6a'][i % 3]; ctx.beginPath(); ctx.roundRect(x - tw / 2, y + 360, tw, 64, 32); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(nm, x, y + 404); ctx.restore(); }
  });
}
// админка: ким келет (RSVP тизмеси)
function rsvpScreen(c, w, hh, rows, k = 1) {
  c.fillStyle = '#f7f3ef'; c.beginPath(); c.roundRect(0, 0, w, hh, 40); c.fill();
  c.fillStyle = '#2a1a24'; c.textAlign = 'left'; c.font = '900 44px Montserrat'; c.fillText('Коноктор', 40, 150);
  c.fillStyle = '#9a8a90'; c.font = '700 26px Montserrat'; c.fillText('Жооптор (RSVP)', 40, 196);
  rows.forEach(([name, st], i) => {
    const kk = range(k, i * 0.25, i * 0.25 + 0.3); if (kk <= 0) return;
    const y = 250 + i * 150; c.save(); c.globalAlpha = kk;
    c.fillStyle = '#fff'; c.beginPath(); c.roundRect(28, y, w - 56, 124, 24); c.fill(); c.strokeStyle = '#ece4de'; c.lineWidth = 3; c.stroke();
    ellipse(c, 92, y + 62, 34, 34, ['#7a5ae8', '#f28a3a', '#2a9a6a'][i % 3]); c.fillStyle = '#fff'; c.font = '900 30px Montserrat'; c.textAlign = 'center'; c.fillText(name[0], 92, y + 73);
    c.textAlign = 'left'; c.fillStyle = '#2a1a24'; c.font = '800 30px Montserrat'; c.fillText(name, 142, y + 56);
    const ok = st === 'yes'; c.fillStyle = ok ? '#2a9a6a' : '#b0a4a8'; c.font = '800 26px Montserrat'; c.fillText(ok ? '✓ Келет' : '… жооп жок', 142, y + 96);
    c.restore();
  });
}

// ---------- НАСТОЯЩАЯ админка sakinah.day (скриншот adm_night_v1) с подстановкой имён ----------
// o: {cy, z, c1:{name, st:'yes'|'no', wish}, c2:{name, st}, cnt:[ок, жалпы, баш тартты], tabs:[баары, келишет, келишпейт], hl:[card, k]}
function admScreen(c, w, hh, o = {}) {
  const m = shotAt(c, w, hh, 'adm', 400, o.cy ?? 900, o.z ?? 1.0); if (!m) return null;
  c.save(); c.beginPath(); c.roundRect(0, 0, w, hh, 40); c.clip(); c.translate(m.x, m.y); c.scale(m.s, m.s);
  const SF = 'Arial, "Helvetica Neue", "Liberation Sans", sans-serif';
  const box = (x0, y0, x1, y1, col) => { c.fillStyle = col; c.fillRect(x0, y0, x1 - x0, y1 - y0); };
  const txt = (s, x, y, font, col, al = 'left') => { c.fillStyle = col; c.font = font; c.textAlign = al; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); };
  if (o.cnt) {
    [[128, 168, 147, '#1c7348'], [376, 426, 400, '#1c7348'], [626, 676, 651, '#a13849']].forEach(([a, b, cx, col], i) => {
      box(a, 392, b, 448, '#ffffff'); txt(String(o.cnt[i]), cx, 441, `700 58px ${SF}`, col, 'center'); });
  }
  if (o.tabs) {
    box(196, 908, 222, 942, '#ffffff'); txt(String(o.tabs[0]), 209, 934, `700 26px ${SF}`, '#3a5aa8', 'center');
    box(456, 908, 480, 942, '#eeede8'); txt(String(o.tabs[1]), 467, 933, `500 26px ${SF}`, '#5a5a5a', 'center');
    box(716, 908, 742, 942, '#eeede8'); txt(String(o.tabs[2]), 727, 933, `500 26px ${SF}`, '#5a5a5a', 'center');
  }
  const card = (cd, y0, nameY, stY, iconY, stripe) => {
    if (!cd) return;
    if (cd.name) { box(160, nameY - 36, 470, nameY + 12, '#ffffff'); let fs = 34; c.font = `700 ${fs}px ${SF}`; while (c.measureText(cd.name).width > 300) { fs -= 1; c.font = `700 ${fs}px ${SF}`; } txt(cd.name, 167, nameY, `700 ${fs}px ${SF}`, '#23283b'); }
    if (cd.st) {
      const ok = cd.st === 'yes', col = ok ? '#2e8b5f' : '#b03c52';
      box(500, stY - 30, 662, stY + 10, '#ffffff'); txt(ok ? 'Келет' : 'Келбейт', 650, stY, `700 28px ${SF}`, col, 'right');
      c.fillStyle = '#ffffff'; c.beginPath(); c.arc(106, iconY, 42, 0, 7); c.fill();
      c.fillStyle = ok ? '#e1f2e8' : '#fce9eb'; c.beginPath(); c.arc(106, iconY, 34, 0, 7); c.fill();
      c.strokeStyle = col; c.lineWidth = 4.5; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
      if (ok) { c.moveTo(94, iconY + 1); c.lineTo(103, iconY + 10); c.lineTo(119, iconY - 9); } else { c.moveTo(96, iconY - 10); c.lineTo(116, iconY + 10); c.moveTo(116, iconY - 10); c.lineTo(96, iconY + 10); }
      c.stroke(); box(32, stripe[0], 41, stripe[1], ok ? '#2e8b5f' : '#c35970');
    }
    if (cd.wish) { box(186, 1278, 716, 1326, '#f7f6f2'); let fs = 30; c.font = `400 ${fs}px ${SF}`; while (c.measureText(cd.wish).width > 500) { fs -= 1; c.font = `400 ${fs}px ${SF}`; } txt(cd.wish, 191, 1313, `400 ${fs}px ${SF}`, '#2b2f3a'); }
  };
  card(o.c1, 994, 1060, 1053, 1063, [1010, 1360]);
  card(o.c2, 1396, 1460, 1453, 1464, [1410, 1640]);
  if (o.hide2 > 0) { c.save(); c.globalAlpha = clamp(o.hide2); box(20, 1386, 780, 1512, '#f3f2ee'); c.restore(); }
  if (o.hl) { const [ci, k] = o.hl; if (k > 0 && k < 1) { const y0 = ci === 1 ? 994 : 1396, a = Math.sin(k * Math.PI); c.strokeStyle = `rgba(255,122,168,${a})`; c.lineWidth = 8; c.beginPath(); c.roundRect(28, y0, 744, ci === 1 ? 384 : 300, 28); c.stroke(); } }
  c.restore(); return m;
}
// drawHead с мягкой светотенью лица (o.softFace) — переопределение только для «Убада»
function drawHead(ctx, o) {
  ctx.save();
  if (o.hairBack) o.hairBack(ctx, o);
  drawEar(ctx, o, -1); drawEar(ctx, o, 1);
  // лицо
  const pts = facePts(o);
  ctx.save(); ctx.beginPath(); blobPath(ctx, pts); ctx.clip();
  ctx.fillStyle = o.skin; ctx.fillRect(-300, -300, 600, 600);
  // объём: тень по краям, свет на лбу/щеках
  if (o.softFace) { ctx.fillStyle = rg(ctx, 0, 10, o.fw * 0.7, o.fw * 1.7, [[0, 'rgba(232,170,150,0)'], [1, 'rgba(232,170,150,0.45)']]); ctx.fillRect(-300, -300, 600, 600); }
  else {
  ctx.fillStyle = rg(ctx, 0, -20, o.fw * 0.5, o.fw * 1.3, [[0, 'rgba(255,255,255,0)'], [0.75, 'rgba(0,0,0,0)'], [1, o.skinDeep]]);
  ctx.globalAlpha = 0.5; ctx.fillRect(-300, -300, 600, 600); ctx.globalAlpha = 1;
  }
  ellipse(ctx, -o.fw * 0.25, -70, o.fw * 0.45, 34, 'rgba(255,245,235,0.22)');
  // тень от причёски на лбу
  if (!o.softFace) {
  ctx.fillStyle = lg(ctx, 0, o.top, 0, o.top + 90, [[0, 'rgba(60,30,20,0.45)'], [1, 'rgba(60,30,20,0)']]);
  ctx.fillRect(-300, o.top, 600, 90);
  }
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

  drawNose(ctx, o);
  drawMouth(ctx, o);
  if (o.glasses === 'sun') drawSunglasses(ctx, o);
  else { drawEye(ctx, o, -1); drawEye(ctx, o, 1); }
  drawBrow(ctx, o, -1); drawBrow(ctx, o, 1);
  if (o.glasses === 'round') drawRoundGlasses(ctx, o);
  if (o.hairFront) o.hairFront(ctx, o);
  if (o.sweat) { ctx.fillStyle = 'rgba(200,235,255,0.8)'; blob(ctx, [[o.fw * 0.7, -70], [o.fw * 0.78, -48], [o.fw * 0.7, -40], [o.fw * 0.62, -48]], 'rgba(210,240,255,0.85)'); }
  ctx.restore();
}


// ===== 11–15-бөлүмдөр үчүн =====
// оорукана: ак-жашыл дубал, терезе, жарык
function hospitalBg(x, t) {
  x.fillStyle = lg(x, 0, 0, 0, H, [[0, '#eaf2f0'], [0.62, '#dbe8e4'], [1, '#b8c8c4']]); x.fillRect(0, 0, W, H);
  x.fillStyle = '#c4dcd6'; x.fillRect(0, 980, W, 300); x.fillStyle = '#9fbfb8'; x.fillRect(0, 976, W, 8);
  x.fillStyle = lg(x, 0, 260, 0, 760, [[0, '#9fcff0'], [1, '#d8eef8']]); x.fillRect(620, 260, 360, 500);
  x.strokeStyle = '#ffffff'; x.lineWidth = 18; x.strokeRect(620, 260, 360, 500); x.beginPath(); x.moveTo(800, 260); x.lineTo(800, 760); x.stroke();
  x.fillStyle = 'rgba(255,255,255,0.5)'; x.fillRect(560, 240, 40, 560); x.fillRect(1000, 240, 40, 560);
  // кызыл крест белгиси
  x.fillStyle = '#ffffff'; x.beginPath(); x.roundRect(120, 300, 220, 220, 30); x.fill(); x.fillStyle = '#e04a5a'; x.fillRect(195, 330, 70, 160); x.fillRect(150, 375, 160, 70);
  // монитор
  x.fillStyle = '#2a3a44'; x.beginPath(); x.roundRect(110, 640, 240, 170, 16); x.fill(); x.strokeStyle = '#3ae08a'; x.lineWidth = 5; x.beginPath();
  for (let i = 0; i <= 40; i++) { const px = 130 + i * 5, ph = (i + Math.floor(t * 20)) % 20; x.lineTo(px, 730 - (ph === 10 ? 50 : ph === 11 ? -30 : 0)); } x.stroke();
  x.fillStyle = '#6a7a80'; x.fillRect(222, 810, 16, 440);
  x.fillStyle = lg(x, 0, 1280, 0, H, [[0, '#c8d4d2'], [1, '#a8b6b4']]); x.fillRect(0, 1280, W, H - 1280);
}
// ооруканадагы керебет: who — каарман (жатат)
function patientInBed(ctx, t, who, x, y, s, ex = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#8a9aa2'; ctx.fillRect(-420, -260, 26, 420); ctx.fillRect(394, -260, 26, 420); ctx.fillRect(-420, -260, 840, 22); ctx.fillRect(-420, -150, 840, 14);
  ellipse(ctx, 0, -120, 280, 100, '#ffffff');
  ctx.restore();
  person(ctx, who, x, y - 40 * s, 0.95 * s, t, ex, { rot: 0.03 });
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.roundRect(-450, 260, 900, 600, 60); ctx.clip();
  ctx.fillStyle = lg(ctx, 0, 260, 0, 860, [[0, '#f4f8fa'], [1, '#c8d8e0']]); ctx.fillRect(-450, 260, 900, 600);
  ctx.strokeStyle = 'rgba(90,140,170,0.35)'; ctx.lineWidth = 6; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-450, 330 + i * 70); ctx.lineTo(450, 330 + i * 70); ctx.stroke(); }
  ctx.restore();
}
// аксакалдардын катары (калпакчан силуэттер), k — көрүнүү
function elders(ctx, y, k = 1, n = 7, s = 1, col = '#3a3040') {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; const r = rng(21);
  for (let i = 0; i < n; i++) {
    const x = 70 + i * (940 / (n - 1)), h = 1 + (r() - 0.5) * 0.12;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * h, s * h);
    ctx.fillStyle = ['#5a4a3a', '#3a4a5a', '#4a3a3a', '#3a3a2a'][i % 4]; ctx.beginPath(); ctx.roundRect(-95, 70, 190, 420, [90, 90, 0, 0]); ctx.fill();
    ellipse(ctx, 0, 20, 58, 66, '#e2b48a'); ellipse(ctx, 0, 66, 34, 26, '#f2f0ea');
    ctx.fillStyle = '#f6f2e6'; ctx.beginPath(); ctx.moveTo(-62, -18); ctx.quadraticCurveTo(0, -150, 62, -18); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#1a1a1a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-50, -40); ctx.quadraticCurveTo(0, -120, 50, -40); ctx.stroke();
    ctx.fillStyle = '#1a1a1a'; ctx.fillRect(-64, -24, 128, 12);
    ctx.restore();
  }
  ctx.restore();
}
// телефондогу билдирүү (Стамбулдан кат) — сүрөттөлгөн экран
function msgScreen(c, w, hh, k) {
  c.fillStyle = '#f2f3f7'; c.fillRect(0, 0, w, hh);
  c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, 150); c.fillStyle = '#1a1a2a'; c.font = '700 40px Montserrat'; c.textAlign = 'left'; c.fillText('Istanbul Office', 40, 100);
  ellipse(c, w - 70, 80, 36, 36, '#d84a5a');
  const a = clamp(k * 2); c.save(); c.globalAlpha = a; c.translate(0, (1 - easeOut(clamp(k * 2))) * 40);
  c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(24, 220, w - 60, 300, 28); c.fill();
  c.fillStyle = '#1a1a2a'; let fs = 34; c.font = `600 ${fs}px Montserrat`; while (c.measureText('Ильяс, дүйшөмбүгө чейин').width > w - 120) { fs -= 1; c.font = `600 ${fs}px Montserrat`; }
  ['Ильяс, дүйшөмбүгө чейин', 'кайтпасаң, келишим', 'жокко чыгат.'].forEach((s, i) => c.fillText(s, 50, 300 + i * fs * 1.6));
  c.fillStyle = '#8a8a9a'; c.font = '500 28px Montserrat'; c.fillText('21:47', 60, 490);
  c.restore();
}
