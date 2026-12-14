// ===== Обложка 9-бөлүм: «АЙПЕРИ КЕЛДИ!» =====
const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
const venueStreet = (x, t) => streetBg(x, t, 'АЛА-ТОО', true);
function drawCover() {
  const c = ctx, t = 1.3;
  c.setTransform(1, 0, 0, 1, 0, 0);
  const [lc, lx] = layer('cv9_bg'); venueStreet(lx, t); drawBlurred(c, lc, 8);
  drawChar2(c, 820, 1270, 0.95, bodyAzamatTee, charNurbek(), charNurbek({ t, mOpen: 0.05, smile: 0.8, eyeOpen: 1, look: [-0.4, 0] }), 0.03, {});
  const PP = charAiperi();
  drawChar2(c, 560, 1260, 1.08, bodyAiperi, PP, charAiperi({ t, mOpen: 0.35, smile: 0.9, browRaise: 0.6, eyeOpen: 1, look: [-0.3, 0] }), 0.02, {});
  const PI = charAidana();
  drawChar2(c, 200, 1280, 0.95, bodyAidana, PI, charAidana({ t, mOpen: 0.55, ooh: 0.8, wide: 1, browRaise: 1, worry: 0.6, eyeOpen: 1, look: [0.7, 0] }), -0.04, {});
  coverChrome(c, { num: 9, hook: 'АЙПЕРИ КЕЛДИ!', note: () => sakinahNote(c, W / 2, 1370, 880, 1) });
  post(c, t, { vignette: 0.35, tint: 'rgba(255,200,150,0.04)', grain: 0.04 });
}
window.drawCover = drawCover;
