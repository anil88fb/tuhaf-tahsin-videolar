// Tuhaf Tahsin #9 · çöp-kart köpek çizimi (cast.js stiline uyumlu düz 2D kart)
// spec: { draw: drawDog, col, ear, patch, spots, bag, seed }
// st:   { pose: stand|walk|sit|up, phase, face: happy|talk|sing|smug|angry|shock|sad|neutral, talk, blink, wag, look, bag, glasses, cap, chalk, headTilt, bob }
const INK = "#1d1622";
const rad = (d) => (d * Math.PI) / 180;

function shape(g, fn, fill, lw = 7) {
  g.beginPath(); fn(); if (fill) { g.fillStyle = fill; g.fill(); }
  if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = "round"; g.lineCap = "round"; g.stroke(); }
}
const ell = (g, x, y, rx, ry, rot = 0) => () => g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);

function leg(g, x0, y0, x1, y1, col) {
  g.lineCap = "round";
  g.strokeStyle = INK; g.lineWidth = 34; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
  g.strokeStyle = col; g.lineWidth = 22; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
  shape(g, ell(g, x1 + 8, y1 - 2, 22, 13), col, 6);
}

export function drawDog(g, spec, st = {}) {
  const col = spec.col || "#c98a4a", ear = spec.ear || "#6b4428", patch = spec.patch || null;
  const pose = st.pose || "stand", ph = (st.phase || 0) * Math.PI * 2;
  const sole = 972;
  const walk = pose === "walk";
  const bob = (walk ? 10 * Math.abs(Math.sin(ph)) : 0) + (st.bob || 0);
  // gövde açısı: stand 0, sit -32°, up -62° (arka ayaklar üstünde)
  const ang = pose === "sit" ? -32 : pose === "up" ? -62 : 0;
  const hipX = 210, hipY = (pose === "sit" || pose === "up" ? sole - 70 : sole - 150) - bob;
  g.save();

  // arka ayaklar (gövdeden önce)
  if (pose === "stand" || walk) {
    const a = walk ? 34 * Math.sin(ph) : 0;
    leg(g, 200, hipY, 190 - a, sole, col); leg(g, 230, hipY, 250 + a, sole, shade(col));
  } else {
    // oturur: katlı arka bacak
    shape(g, ell(g, hipX + 5, sole - 55, 72, 52, -0.2), col, 7);
    shape(g, ell(g, hipX + 60, sole - 10, 34, 14), col, 6);
  }

  // kuyruk (sallanır)
  const wag = st.wag ?? 0.6, tw = Math.sin(ph * 2 + (st.seedT || 0)) * 22 * wag;
  g.save(); g.translate(hipX - 10, hipY - 40);
  if (ang) g.rotate(rad(ang) * 0.5);
  g.strokeStyle = INK; g.lineWidth = 30; g.lineCap = "round"; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-70, -30 + tw, -95, -110 + tw * 2); g.stroke();
  g.strokeStyle = spec.tail || col; g.lineWidth = 18; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-70, -30 + tw, -95, -110 + tw * 2); g.stroke();
  g.restore();

  // gövde: kalça noktası etrafında döner
  g.save(); g.translate(hipX, hipY); g.rotate(rad(ang));
  const bx = 110, by = -45;
  // ön ayaklar (stand/walk) gövdeyle birlikte
  if (pose === "stand" || walk) {
    const a = walk ? 34 * Math.sin(ph + Math.PI) : 0;
    leg(g, bx + 95, by + 40, bx + 95 + a, sole - hipY, shade(col)); leg(g, bx + 125, by + 40, bx + 135 - a, sole - hipY, col);
  }
  shape(g, ell(g, bx, by, 150, 82), col, 8);
  if (patch) shape(g, ell(g, bx - 30, by - 30, 62, 40, 0.2), patch, 0);
  if (spec.spots) for (const [sx, sy, r] of [[-60, -10, 20], [40, -40, 16], [80, 10, 14], [-10, 30, 12]]) shape(g, ell(g, bx + sx, by + sy, r, r * 0.8), spec.spots, 0);
  // çanta (Tahsin'in icadı): sırtta
  if (st.bag) {
    const bc = typeof st.bag === "string" ? st.bag : "#e8742c";
    g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(bx + 55, by - 70); g.lineTo(bx + 70, by + 70); g.stroke();
    shape(g, () => g.roundRect(bx - 75, by - 135, 140, 105, 26), bc, 8);
    shape(g, () => g.roundRect(bx - 50, by - 92, 90, 46, 12), "#f6d36b", 6);
    if (st.bagGlow) { g.save(); g.globalAlpha = st.bagGlow; g.fillStyle = "#fff3a0"; g.beginPath(); g.arc(bx - 5, by - 82, 95, 0, Math.PI * 2); g.fill(); g.restore(); }
  }
  // ön ayak / pati: oturuşta düz, "up" pozunda kalkık pati (tebeşir)
  const sx = bx + 120, sy = by + 10;
  if (pose === "sit") {
    // dünyaya göre dikey ön bacaklar
    g.save(); g.rotate(-rad(ang));
    const p0 = rot([sx - 10, sy + 30], rad(ang));
    leg(g, p0[0], p0[1], p0[0] + 18, sole - hipY, shade(col)); leg(g, p0[0] + 28, p0[1], p0[0] + 46, sole - hipY, col);
    g.restore();
  } else if (pose === "up") {
    const raise = st.paw ?? 0.5;
    g.save(); g.translate(sx, sy); g.rotate(-rad(ang));
    leg(g, 0, 0, 70, 40 - raise * 120, col);
    leg(g, -10, 10, 40, 95, shade(col));
    if (st.chalk) shape(g, () => g.roundRect(70, 40 - raise * 120 - 30, 18, 46, 4), "#ffffff", 5);
    g.restore();
  }

  // baş: gövdenin önünde, dünyaya göre dik
  const neck = rot([bx + 140, by - 55], rad(ang));
  g.restore();
  const hx = hipX + neck[0] + 20, hy = hipY + neck[1] - 50;
  g.save(); g.translate(hx, hy); g.rotate(rad(st.headTilt || 0));
  // kulak arka
  shape(g, ell(g, -55, -20, 34, 62, 0.35), ear, 7);
  // kafa (beyaz yuvarlak yüz değil: köpekler kendi renginde, ağız bölgesi açık)
  shape(g, ell(g, 0, 0, 98, 88), col, 8);
  shape(g, ell(g, 70, 32, 62, 44), spec.muzzle || "#fbf3e4", 7);
  // burun
  shape(g, ell(g, 122, 14, 20, 15), INK, 0);
  // tercüme tasması (Tahsin'in icadı)
  if (st.tasma) {
    shape(g, () => g.roundRect(-72, 62, 124, 30, 14), "#2f8ad0", 7);
    shape(g, () => g.roundRect(-26, 76, 58, 50, 12), "#f6c64a", 7);
    shape(g, ell(g, 3, 101, 12, 12), st.led ? "#5ae87a" : "#e8562e", 5);
  }
  // göz
  const blink = st.blink > 0.5, look = st.look || 0;
  if (st.glasses) { g.lineWidth = 7; g.strokeStyle = INK; g.beginPath(); g.arc(28, -20, 30, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.moveTo(-2, -22); g.lineTo(-60, -30); g.stroke(); }
  if (blink) { g.lineWidth = 7; g.strokeStyle = INK; g.beginPath(); g.moveTo(14, -20); g.lineTo(44, -20); g.stroke(); }
  else {
    const big = st.face === "shock" ? 1.3 : 1;
    shape(g, ell(g, 28, -20, 19 * big, 22 * big), "#ffffff", 5);
    shape(g, ell(g, 32 + look * 7, -18, 9 * big, 11 * big), INK, 0);
    g.fillStyle = "#fff"; g.beginPath(); g.arc(35 + look * 7, -23, 3.5, 0, Math.PI * 2); g.fill();
  }
  // kaş
  const face = st.face || "happy";
  g.lineWidth = 8; g.strokeStyle = INK; g.lineCap = "round"; g.beginPath();
  if (face === "angry" || face === "smug") { g.moveTo(8, -56); g.lineTo(50, -42); }
  else if (face === "sad" || face === "shock") { g.moveTo(10, -46); g.lineTo(48, -58); }
  else { g.moveTo(10, -52); g.quadraticCurveTo(30, -62, 50, -52); }
  g.stroke();
  // ağız
  const talk = Math.max(st.talk || 0, face === "sing" ? 0.9 : face === "shock" ? 0.7 : 0);
  if (talk > 0.05) {
    shape(g, ell(g, 82, 58, 24 - (face === "sing" ? 6 : 0), 6 + talk * 20), "#7a1f2a", 6);
    if (face !== "sing") shape(g, ell(g, 86, 66 + talk * 8, 12, 8), "#ff7a8a", 0);
  } else {
    g.lineWidth = 7; g.strokeStyle = INK; g.beginPath();
    if (face === "sad" || face === "angry") { g.moveTo(58, 66); g.quadraticCurveTo(84, 52, 108, 64); }
    else if (face === "smug") { g.moveTo(60, 56); g.quadraticCurveTo(90, 70, 112, 48); }
    else { g.moveTo(56, 50); g.quadraticCurveTo(84, 82, 112, 52); }
    g.stroke();
    if (face === "happy") shape(g, ell(g, 90, 76, 13, 16), "#ff7a8a", 5); // dil
  }
  // kulak ön (sarkık)
  shape(g, ell(g, -30, 8, 30, 58, 0.25), ear, 7);
  // kep (mezuniyet şapkası)
  if (st.cap) {
    shape(g, () => { g.moveTo(-90, -78); g.lineTo(10, -112); g.lineTo(100, -84); g.lineTo(0, -52); g.closePath(); }, "#2b2633", 6);
    shape(g, () => g.rect(-38, -86, 76, 34), "#2b2633", 6);
    g.strokeStyle = "#f6c64a"; g.lineWidth = 7; g.beginPath(); g.moveTo(10, -84); g.lineTo(80, -60); g.lineTo(84, -20); g.stroke();
  }
  g.restore();
  g.restore();
}
function rot([x, y], a) { return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; }
function shade(hex, k = 0.86) {
  const n = parseInt(hex.slice(1), 16), r = ((n >> 16) & 255) * k, gg = ((n >> 8) & 255) * k, b = (n & 255) * k;
  return "#" + [r, gg, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
}
