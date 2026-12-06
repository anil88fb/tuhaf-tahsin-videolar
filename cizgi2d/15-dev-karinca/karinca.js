// Tuhaf Tahsin #15 · çöp-kart dev karınca çizimi (cast.js stiline uyumlu düz 2D kart)
// spec: { draw: drawAnt, col, belly, seed }
// st:   { pose: stand|walk, phase, arms: hang|up|hold|wave|dig, face: happy|wow|smug|determined|shock|sad, blink, look, headTilt, bob, cube }
// Kart: E.actor(id, spec, { h: 2.2, wide: 1.6 }) → mantıksal alan 960 x 1000, taban y = 975. Sağa bakar (flip: true sola).
const INK = "#1d1622";

function shape(g, fn, fill, lw = 7) {
  g.beginPath(); fn(); if (fill) { g.fillStyle = fill; g.fill(); }
  if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = "round"; g.lineCap = "round"; g.stroke(); }
}
const ell = (g, x, y, rx, ry, rot = 0) => () => g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);

function limb(g, pts, col, w = 20) {
  g.lineCap = "round"; g.lineJoin = "round";
  for (const [c, lw] of [[INK, w + 12], [col, w]]) {
    g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
    g.stroke();
  }
}

export function drawAnt(g, spec, st = {}) {
  const col = spec.col || "#b5462e", dark = shade(col, 0.78), belly = spec.belly || shade(col, 1.18);
  const pose = st.pose || "stand", ph = (st.phase || 0) * Math.PI * 2, walk = pose === "walk";
  const sole = 975, bob = (walk ? 10 * Math.abs(Math.sin(ph)) : 0) + (st.bob || 0);
  const oy = -bob;
  g.save();
  // --- arka (uzak) bacaklar ---
  const stride = (k) => (walk ? 42 * Math.sin(ph + k * Math.PI) : 0);
  const lift = (k) => (walk ? Math.max(0, 26 * Math.sin(ph + k * Math.PI + Math.PI / 2)) : 0);
  const legs = [
    [[455, 700 + oy], [370, 800 + oy], [315 + stride(0), sole - lift(0)], dark],
    [[540, 700 + oy], [640, 800 + oy], [690 + stride(1), sole - lift(1)], dark],
  ];
  for (const [h, k, f, c] of legs) limb(g, [h, k, f], c, 18);
  // karın (arka büyük boğum)
  shape(g, ell(g, 330, 735 + oy, 165, 118, -0.35), col, 8);
  g.save(); g.globalAlpha = 0.35; g.strokeStyle = INK; g.lineWidth = 6;
  for (const d of [-60, 0, 60]) { g.beginPath(); g.ellipse(330 + d, 735 + oy - d * 0.35, 18, 100, -0.35, -1.2, 1.2); g.stroke(); }
  g.restore();
  shape(g, ell(g, 280, 690 + oy, 50, 28, -0.35), "rgba(255,255,255,.35)", 0);
  // bel
  shape(g, ell(g, 470, 665 + oy, 34, 28), dark, 7);
  // göğüs (dik)
  shape(g, ell(g, 530, 575 + oy, 70, 118, 0.22), col, 8);
  shape(g, ell(g, 548, 590 + oy, 34, 70, 0.22), belly, 0);
  // ön (yakın) bacaklar
  const near = [
    [[480, 700 + oy], [420, 830 + oy], [405 + stride(1), sole - lift(1)], col],
    [[560, 690 + oy], [670, 820 + oy], [585 + stride(0), sole - lift(0)], col],
  ];
  for (const [h, k, f, c] of near) { limb(g, [h, k, f], c, 20); shape(g, ell(g, f[0] + 12, f[1] - 4, 24, 12), dark, 6); }

  // --- kollar (ön bacak çifti) ---
  const arms = st.arms || "hang", sh1 = [560, 520 + oy], sh2 = [590, 540 + oy];
  const wav = arms === "wave" ? 40 * Math.sin((st.phase || 0) * Math.PI * 8) : 0;
  const dig = arms === "dig" ? Math.sin((st.phase || 0) * Math.PI * 4) : 0;
  const A = {
    hang: [[[620, 600], [640, 700]], [[650, 610], [680, 710]]],
    up: [[[610, 400], [560, 270]], [[660, 410], [640, 270]]],
    hold: [[[650, 540], [740, 520]], [[680, 560], [770, 560]]],
    wave: [[[620, 600], [640, 700]], [[690, 430], [760 + wav, 300]]],
    dig: [[[650, 620 + 30 * dig], [700, 760 + 80 * dig]], [[690, 630 - 30 * dig], [740, 760 - 80 * dig]]],
  }[arms] || [[[620, 600], [640, 700]], [[650, 610], [680, 710]]];
  const ad = (p) => [p[0], p[1] + oy];
  limb(g, [sh1, ad(A[0][0]), ad(A[0][1])], dark, 18);
  shape(g, ell(g, ...ad(A[0][1]), 20, 16), dark, 6);

  // --- baş ---
  const hx = 625, hy = 360 + oy;
  g.save(); g.translate(hx, hy); g.rotate(((st.headTilt || 0) * Math.PI) / 180);
  // antenler
  const aw = Math.sin((st.phase || 0) * Math.PI * 4 + (spec.seed || 0)) * 10;
  for (const [x0, mx, my, ex, ey] of [[-40, -80, -170, -150 + aw, -190], [20, 40, -190, 0 - aw, -240]]) {
    g.lineCap = "round"; g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.moveTo(x0, -90); g.quadraticCurveTo(mx, my, ex, ey); g.stroke();
    g.strokeStyle = dark; g.lineWidth = 6; g.beginPath(); g.moveTo(x0, -90); g.quadraticCurveTo(mx, my, ex, ey); g.stroke();
    shape(g, ell(g, ex, ey, 18, 18), col, 6);
  }
  shape(g, ell(g, 0, 0, 125, 112), col, 8);
  shape(g, ell(g, 40, 50, 70, 45), belly, 0);
  shape(g, ell(g, -40, -55, 34, 18, -0.4), "rgba(255,255,255,.35)", 0);
  // çeneler (mandibula)
  shape(g, () => { g.moveTo(95, 60); g.quadraticCurveTo(150, 70, 140, 110); g.quadraticCurveTo(120, 90, 92, 88); g.closePath(); }, dark, 6);
  // gözler (kocaman, sevimli)
  const face = st.face || "happy", blink = st.blink > 0.5, look = st.look || 0;
  const big = face === "wow" || face === "shock" ? 1.25 : 1;
  for (const [ex, ey, s] of [[10, -15, 1], [72, -10, 0.85]]) {
    if (blink) { g.lineWidth = 8; g.strokeStyle = INK; g.beginPath(); g.moveTo(ex - 22 * s, ey); g.lineTo(ex + 22 * s, ey); g.stroke(); continue; }
    shape(g, ell(g, ex, ey, 30 * s * big, 36 * s * big), "#ffffff", 6);
    shape(g, ell(g, ex + 6 + look * 9, ey + 4, 14 * s * big, 17 * s * big), INK, 0);
    g.fillStyle = "#fff"; g.beginPath(); g.arc(ex + 10 + look * 9, ey - 4, 5 * s, 0, Math.PI * 2); g.fill();
  }
  // kaşlar
  g.lineWidth = 8; g.strokeStyle = INK; g.lineCap = "round"; g.beginPath();
  if (face === "determined" || face === "smug") { g.moveTo(-18, -70); g.lineTo(34, -52); g.moveTo(56, -52); g.lineTo(98, -62); }
  else if (face === "sad" || face === "shock") { g.moveTo(-15, -58); g.lineTo(30, -74); g.moveTo(58, -72); g.lineTo(96, -56); }
  else { g.moveTo(-15, -64); g.quadraticCurveTo(10, -80, 35, -66); g.moveTo(52, -64); g.quadraticCurveTo(74, -78, 96, -62); }
  g.stroke();
  // ağız
  if (face === "wow" || face === "shock") shape(g, ell(g, 62, 62, 18, 24), "#7a1f2a", 6);
  else {
    g.lineWidth = 7; g.beginPath();
    if (face === "sad") { g.moveTo(32, 74); g.quadraticCurveTo(60, 56, 88, 72); }
    else if (face === "smug") { g.moveTo(30, 58); g.quadraticCurveTo(64, 78, 92, 50); }
    else { g.moveTo(26, 52); g.quadraticCurveTo(60, 96, 96, 54); }
    g.stroke();
    if (face === "happy") shape(g, ell(g, 64, 74, 13, 12), "#ff7a8a", 5);
  }
  if (st.blush) for (const bx of [-20, 108]) shape(g, ell(g, bx, 30, 18, 10), "rgba(255,110,140,.55)", 0);
  g.restore();

  // yakın kol (başın önünde)
  limb(g, [sh2, ad(A[1][0]), ad(A[1][1])], col, 20);
  shape(g, ell(g, ...ad(A[1][1]), 22, 18), dark, 6);
  // şeker küpü (2D, kollarda)
  if (st.cube) {
    const [cx, cy] = arms === "up" ? [600, 200 + oy] : [770, 470 + oy];
    shape(g, () => g.roundRect(cx - 90, cy - 90, 180, 170, 18), "#ffffff", 8);
    g.fillStyle = "#e8eef8"; for (const [dx, dy] of [[-50, -40], [20, -55], [40, 20], [-30, 30], [-60, -5]]) { g.beginPath(); g.arc(cx + dx, cy + dy, 9, 0, Math.PI * 2); g.fill(); }
  }
  g.restore();
}

function shade(hex, k = 0.86) {
  const n = parseInt(hex.slice(1), 16), c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(v * k))));
  return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
}
