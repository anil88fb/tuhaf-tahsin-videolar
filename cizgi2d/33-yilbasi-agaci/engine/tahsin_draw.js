// Tuhaf Tahsin v2 · özel çizim: uzun ince bacaklar, iri ayakkabılar, eldivenli eller, uçuşan önlük,
// yaylanan saç + tek tutam, parlayan büyük gözlük, squash & stretch. drawChar ile aynı st alanlarını kullanır
// (face, arms, legs, phase, look, talk, sweat, blush, prop, tilt, headTilt, bob, lean, blink) + yeni: t (sn), sq (-1..1).
import { Pen, rrect, FACES, ARMS, INK, shade, mix, drawProp, drawMouth } from "./cast.js";

const HEX = /^#[0-9a-f]{6}$/i;
const cool = (c, k) => mix(shade(c, k), "#7a6a86", 0.1);
// "kil/vinil oyuncak" kalemi: kalın siyah kontur yok; her şekil yumuşak hacim gradyanı + ince koyu kenar
class ClayPen extends Pen {
  constructor(g) { super(g); this.clay = true; }
  poly(pts, fill, ol = this.ol, edge) {
    const g = this.g; this.path(pts, true);
    if (fill) {
      if (typeof fill === "string" && HEX.test(fill)) {
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
        for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
        const w = x1 - x0, h = y1 - y0, r = Math.max(w, h, 1);
        const gr = g.createRadialGradient(x0 + w * 0.34, y0 + h * 0.26, r * 0.03, x0 + w * 0.5, y0 + h * 0.52, r * 0.78);
        gr.addColorStop(0, shade(fill, 1.08)); gr.addColorStop(0.42, fill); gr.addColorStop(1, cool(fill, 0.8));
        g.fillStyle = gr;
      } else g.fillStyle = fill;
      g.fill();
    }
    if (ol) { g.lineWidth = Math.min(ol, 3.2); g.strokeStyle = edge || (typeof fill === "string" && HEX.test(fill) ? cool(fill, 0.45) : "#6a3a20"); g.lineJoin = "round"; g.stroke(); }
  }
  limb(pts, col, w) {
    const g = this.g;
    this.stroke(pts, w + 5, HEX.test(col) ? cool(col, 0.5) : INK); this.stroke(pts, w, col);
    g.save(); g.globalAlpha = 0.55; g.translate(-w * 0.16, -w * 0.2); this.stroke(pts, w * 0.38, HEX.test(col) ? shade(col, 1.14) : col); g.restore();
  }
  crescent(pts, base, dark, cx, cy, R) {
    const g = this.g, gr = g.createRadialGradient(cx - 0.4 * R, cy - 0.46 * R, 0.1 * R, cx - 0.1 * R, cy - 0.05 * R, 1.55 * R);
    gr.addColorStop(0, shade(base, 1.04)); gr.addColorStop(0.55, base); gr.addColorStop(1, dark);
    this.path(pts, true); g.fillStyle = gr; g.fill();
    g.save(); this.path(pts, true); g.clip();
    const b = g.createRadialGradient(cx + 0.62 * R, cy + 0.66 * R, 0, cx + 0.62 * R, cy + 0.66 * R, 0.8 * R);
    b.addColorStop(0, "rgba(255,196,150,.22)"); b.addColorStop(1, "rgba(255,196,150,0)"); g.fillStyle = b; g.fillRect(cx - 2 * R, cy - 2 * R, 4 * R, 4 * R); g.restore();
  }
}

const rad = (d) => (d * Math.PI) / 180;
const W = "#ffffff";

const headShape = (cx, cy, a, b, n = 72) => {
  const out = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
    const e = s < 0 ? 2.25 : 2.6;
    let x = a * Math.sign(c) * Math.pow(Math.abs(c), 2 / e), y = b * Math.sign(s) * Math.pow(Math.abs(s), 2 / e);
    if (s > 0) x *= 1 - 0.1 * s * s;   // çene hafif toparlak
    out.push([cx + x, cy + y]);
  }
  return out;
};
const taper = (p, a, b, wa, wb, col = INK) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
  p.poly([[a[0] + nx * wa / 2, a[1] + ny * wa / 2], [b[0] + nx * wb / 2, b[1] + ny * wb / 2], [b[0] - nx * wb / 2, b[1] - ny * wb / 2], [a[0] - nx * wa / 2, a[1] - ny * wa / 2]], col, 0);
  p.dot(a[0], a[1], wa / 2, col); p.dot(b[0], b[1], wb / 2, col);
};
// eldivenli el: avuç + başparmak + 2 parmak çizgisi. (x,y) bilek, ang = ön kolun yönü (rad, 0 = aşağı)
const mitten = (p, g, x, y, ang, side, col) => {
  g.save(); g.translate(x, y); g.rotate(-ang * side); if (side < 0) g.scale(-1, 1);
  const dark = shade(col, 0.9);
  p.ell(0, 22, 25, 27, col, 8);                 // avuç
  p.ell(20, 12, 10, 16, col, 7, -28);            // başparmak
  p.stroke([[-6, 34], [-6, 48]], 3.6, "#8a8a95"); p.stroke([[6, 34], [6, 48]], 3.6, "#8a8a95");
  g.restore();
};

export function drawTahsin(g, spec, st = {}) {
  if (spec.stick) return drawStick(g, spec, st);
  const clay = !!spec.clay;
  const p = clay ? new ClayPen(g) : new Pen(g); p.ol = clay ? 3 : 10;
  const soft = (px, fn) => { g.save(); g.filter = `blur(${px}px)`; fn(); g.restore(); };
  const skin = spec.skin || W, jacket = spec.jacket || "#f4f4f0", shirt = spec.shirt || "#2fa39a", pantsC = spec.pants || "#2b3a4a", shoeC = spec.shoes || "#3a2a20";
  const hairCol = spec.hairCol || "#e8742c";
  const t = st.t || 0, legs = st.legs || "stand", ph = (st.phase || 0) * Math.PI * 2, sit = legs === "sit";
  const moving = legs === "walk" || legs === "run";
  const sole = 975, cx = 300;

  // --- squash & stretch: nefes + anlık sq ---
  const breath = Math.sin(t * Math.PI * 2 * 0.75) * 0.014 + (moving ? 0 : 0);
  const sq = (st.sq || 0) + breath + (moving ? 0.05 * Math.sin(ph * 2) : 0);
  const sy = 1 + 0.10 * sq, sx = 1 - 0.07 * sq;
  g.save(); g.translate(cx, sole); g.rotate(rad(st.tilt || 0) * 0.35); g.scale(sx, sy); g.translate(-cx, -sole);

  const legLen = 255, torsoH = 205, torsoW = 150;
  const bob = legs === "walk" ? 16 * Math.abs(Math.sin(ph)) : legs === "run" ? 30 * Math.abs(Math.sin(ph)) : 0;
  const hipY = (sit ? sole - 150 : sole - legLen) - bob + (st.bob || 0);
  const top = hipY - torsoH, shoulderY = top + 34;
  const lean = (st.lean || 0) * 34 + (legs === "run" ? 26 : legs === "walk" ? 8 : 0);
  const swing = moving ? Math.sin(ph) : 0;

  // ---------- bacaklar ----------
  const hipL = [cx - 34, hipY - 4], hipR = [cx + 34, hipY - 4];
  let fL, fR, rotL = 0, rotR = 0;
  if (sit) { fL = [cx - 80, sole - 8]; fR = [cx + 80, sole - 8]; }
  else if (moving) {
    const amp = legs === "run" ? 70 : 42, lift = legs === "run" ? 62 : 28;
    fL = [hipL[0] + amp * Math.sin(ph), sole - Math.max(0, lift * Math.sin(ph + Math.PI))];
    fR = [hipR[0] + amp * Math.sin(ph + Math.PI), sole - Math.max(0, lift * Math.sin(ph))];
    rotL = -0.35 * Math.cos(ph) - (fL[1] < sole - 2 ? 0.25 : 0); rotR = 0.35 * Math.cos(ph) - (fR[1] < sole - 2 ? 0.25 : 0);
  } else { fL = [hipL[0] - 12, sole]; fR = [hipR[0] + 12, sole]; }
  const lw = 25;
  const legC = mix(pantsC, INK, 0.1);
  const shoe = (f, side, rot) => {
    g.save(); g.translate(f[0], f[1]); g.rotate(rot);
    const sx0 = side * 16;
    p.ell(sx0, -18, 58, 27, shoeC, 9);                         // gövde
    p.ell(sx0 + side * 36, -16, 26, 21, "#f4f4f0", 0);         // burun kapağı
    p.arc(sx0 + side * 36, -16, 26, 21, side > 0 ? -80 : 100, side > 0 ? 80 : 260, 4, INK);
    p.stroke([[sx0 - 54, -5], [sx0 + 54, -5]], 7, "#f4f4f0");  // taban şeridi
    p.stroke([[sx0 - 58, 3], [sx0 + 58, 3]], 6, INK);
    g.restore();
  };
  for (const [h, f, side, rot] of [[hipL, fL, -1, rotL], [hipR, fR, 1, rotR]]) {
    if (sit) { p.limb([h, [f[0] * 0.3 + h[0] * 0.7, h[1] + 14], [f[0], h[1] + 18], [f[0], sole - 22]], legC, lw); shoe([f[0], sole], side, 0); }
    else {
      const bend = moving ? 12 * Math.sin(ph + (side > 0 ? 0 : Math.PI)) : 0;
      const knee = [(h[0] + f[0]) / 2 + side * 8 + (moving ? bend * 0.6 : 0), (h[1] + (f[1] - 20)) / 2 - (moving && f[1] < sole - 2 ? 22 : 0)];
      p.limb([h, knee, [f[0], f[1] - 20]], legC, lw);
      shoe(f, side, rot);
    }
  }

  // ---------- önlük (arkada kalan kuyruklar) ----------
  const hem = hipY + 70, hemW = 128 + (moving ? 14 : 0);
  const flutter = (k) => (moving ? 26 * Math.sin(ph + k) : 6 * Math.sin(t * 2.2 + k)) + lean * 0.5;
  const coat = [
    [cx - 66 + lean * 0.4, top + 2], [cx + 66 + lean * 0.4, top + 2],
    [cx + 84 + lean * 0.2, top + 70], [cx + 92, top + 150],
    [cx + hemW + flutter(0.5), hem + 4], [cx + 62 + flutter(1.1), hem + 24], [cx + 8 + flutter(1.6) * 0.4, hem - 6],
    [cx - 8 + flutter(2.2) * 0.4, hem - 6], [cx - 62 + flutter(2.8), hem + 24], [cx - hemW + flutter(3.3), hem + 4],
    [cx - 92, top + 150], [cx - 84 + lean * 0.2, top + 70],
  ];
  const cg = g.createLinearGradient(cx - 90, top, cx + 90, hem);
  cg.addColorStop(0, jacket); cg.addColorStop(0.6, jacket); cg.addColorStop(1, shade(jacket, 0.82));
  p.poly(coat, cg, p.ol, "#a9a69c");
  // gömlek V
  p.clip(coat, () => {
    p.poly([[cx - 38 + lean * 0.4, top - 4], [cx + 38 + lean * 0.4, top - 4], [cx + lean * 0.2, top + torsoH * 0.78]], shirt, 0);
    const mid = [[cx - 38 + lean * 0.4, top - 4], [cx + lean * 0.2, top + torsoH * 0.78], [cx + 38 + lean * 0.4, top - 4]];
    p.stroke(mid, 7);
    p.stroke([[cx + lean * 0.2, top + torsoH * 0.78], [cx - 4 + flutter(2) * 0.1, hem - 6]], 5);
    p.poly(rrect(cx + 40, top + 80, cx + 78, top + 128, 7), shade(jacket, 0.94), 5);          // cep
    p.stroke([[cx + 50, top + 80], [cx + 52, top + 50]], 9, "#d9433a"); p.stroke([[cx + 66, top + 80], [cx + 64, top + 54]], 9, "#2f6fd0"); // kalemler
  });
  p.poly(coat, null, p.ol, "#a9a69c");

  if (clay) p.clip(coat, () => {
    soft(14, () => { g.fillStyle = "rgba(70,60,80,.28)"; g.beginPath(); g.ellipse(cx + lean * 0.4 + 8, top + 6, 120, 34, 0, 0, 7); g.fill(); });   // kafanın gölgesi
    soft(12, () => { g.fillStyle = "rgba(80,70,90,.22)"; g.beginPath(); g.ellipse(cx + 70, hem - 10, 70, 90, 0, 0, 7); g.fill(); });       // sağ yan gölge
    soft(10, () => { g.fillStyle = "rgba(255,255,255,.7)"; g.beginPath(); g.ellipse(cx - 56, top + 90, 14, 60, 0.1, 0, 7); g.fill(); });  // ışık şeridi
  });
  // ---------- kollar (ip gibi ince, uzun; eldivenli) ----------
  let arms = st.arms || "hang";
  const sway = moving ? (legs === "run" ? 44 : 24) * Math.sin(ph) : 0;
  const armC = mix(jacket, INK, 0.07), aw = 21, U = 98, L = 90;
  const hands = [];
  const idleSw = !moving ? 2.2 * Math.sin(t * 1.9) : 0;
  if (arms === "cross") {
    p.limb([[cx - 52, shoulderY], [cx - 38, shoulderY + 96], [cx + 40, shoulderY + 78]], armC, aw);
    p.limb([[cx + 52, shoulderY], [cx + 38, shoulderY + 96], [cx - 40, shoulderY + 86]], armC, aw);
    p.ell(cx + 40, shoulderY + 82, 17, 15, skin, 6); p.ell(cx - 40, shoulderY + 90, 17, 15, skin, 6);
  } else {
    const A = typeof arms === "string" ? ARMS[arms] || ARMS.hang : arms;
    [[-1, A[0], sway], [1, A[1], -sway]].forEach(([side, [ua, la], sw]) => {
      const sx = cx + side * 74 + lean * 0.4, sy = shoulderY;
      const waveA = arms === "wave" && side === 1 ? 22 * Math.sin((t || st.phase || 0) * (st.t != null ? 9 : Math.PI * 6)) : 0;
      const a1 = rad(ua + sw * 0.45 * side + idleSw * side), a2 = rad(ua + la + waveA + sw * 0.25 * side + idleSw * 1.5 * side);
      const e = [sx + side * U * Math.sin(a1), sy + U * Math.cos(a1)], h = [e[0] + side * L * Math.sin(a2), e[1] + L * Math.cos(a2)];
      p.limb([[sx, sy], e, h], armC, aw);
      p.dot(e[0], e[1], 11, armC);
      p.stroke([[h[0] - side * 6 * Math.cos(a2) * 0, h[1]], [h[0], h[1]]], 1, armC);
      mitten(p, g, h[0] - side * 2, h[1] - 6, a2, side, skin);
      hands.push([h[0], h[1] + 14]);
    });
  }

  // ---------- kafa ----------
  const headA = 180, headB = 160;
  const hTilt = rad(st.headTilt || 0) + rad(st.tilt || 0) * 0.3 + (moving ? 0.03 * Math.sin(ph * 2) : 0.012 * Math.sin(t * 1.7));
  const hc = top - headB + 30 + (moving ? 6 * Math.sin(ph * 2 + 1) : 0), crown = hc - headB;
  g.save(); g.translate(cx + lean * 0.5, top + 14); g.rotate(hTilt); g.translate(-(cx + lean * 0.5), -(top + 14));
  const hx = cx + lean * 0.5;
  const head = headShape(hx, hc, headA, headB);
  for (const side of [-1, 1]) p.ell(hx + side * (headA - 4), hc + 26, 15, 24, skin, 7);   // kulaklar
  p.crescent(head, skin, clay ? "#e6d5c8" : "#d5dde8", hx, hc, headA);
  p.poly(head, null, p.ol + 1);

  // saç: 5 düzgün diken (taç), sapma + titreme
  const sw = -(st.headTilt || 0) * 0.9 + (moving ? 10 * Math.sin(ph * 2 - 0.8) : 3 * Math.sin(t * 2.6)) - lean * 0.2;
  const H = clay ? [1.06, 1.38, 1.2, 1.38, 1.06] : [1.0, 1.3, 1.12, 1.3, 1.0];
  const Lx = hx - headA * 0.97, Rx = hx + headA * 0.97, span = Rx - Lx;
  const hline = (x) => { const k = (x - hx) / headA; return hc - headB * (clay ? 0.44 : 0.56) + 0.12 * headB * (1 - k * k); };
  const hp = [[Lx, hc - headB * 0.2]];
  const tips = [];
  for (let i = 0; i < 5; i++) {
    const x0 = Lx + (i * span) / 5, x1 = x0 + span / 10;
    const tip = [x1 + sw * (H[i] - 0.6), hc - headB * H[i] - 10];
    tips.push(tip);
    hp.push([x0, hc - headB * 0.78 + (i === 0 ? 30 : 0)], tip);
  }
  hp.push([Rx, hc - headB * 0.78 + 30], [Rx, hc - headB * 0.2]);
  for (let i = 12; i >= 0; i--) { const x = Lx + (i / 12) * span; hp.push([x, hline(x)]); }
  const hg = g.createLinearGradient(hx - headA, crown, hx + headA * 0.6, hc);
  hg.addColorStop(0, shade(hairCol, 1.14)); hg.addColorStop(0.55, hairCol); hg.addColorStop(1, shade(hairCol, 0.78));
  p.poly(hp, hg, p.ol, "#8a3f10");
  p.clip(hp, () => {
    for (let i = 0; i < 5; i++) { const tip = tips[i], x0 = Lx + (i * span) / 5; p.poly([[x0 + 6, hc - headB * 0.72], tip, [tip[0] - 4, tip[1] + 70]], shade(hairCol, 1.16), 0); }
  });
  p.poly(hp, null, p.ol, "#8a3f10");
  if (clay) {
    p.clip(hp, () => { soft(5, () => { g.strokeStyle = "rgba(255,236,170,.75)"; g.lineWidth = 10; g.lineCap = "round"; for (let i = 0; i < 5; i++) { const tip = tips[i], x0 = Lx + (i * span) / 5; g.beginPath(); g.moveTo(x0 + 22, hc - headB * 0.7); g.lineTo(tip[0] - 8, tip[1] + 40); g.stroke(); } }); });
    p.clip(head, () => soft(9, () => { g.strokeStyle = "rgba(90,50,40,.30)"; g.lineWidth = 18; g.beginPath(); for (let i = 0; i <= 12; i++) { const x = Lx + (i / 12) * span, y = hline(x) + 10; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }));
    p.clip(head, () => soft(16, () => { g.fillStyle = "rgba(255,255,255,.55)"; g.beginPath(); g.ellipse(hx - headA * 0.38, hc - headB * 0.22, 40, 26, -0.4, 0, 7); g.fill(); }));
  }
  // tek tutam (anten) — gecikmeli yaylanır
  const cw = sw * 1.6 + (moving ? 14 * Math.sin(ph * 2 - 1.4) : 5 * Math.sin(t * 3.1 - 0.9));
  const base = [tips[2][0], tips[2][1] + 34];
  const cl = [base, [base[0] + cw * 0.3, base[1] - 34], [base[0] + 18 + cw * 0.7, base[1] - 62], [base[0] + 6 + cw, base[1] - 82]];
  p.limb(cl, hairCol, 9); p.ell(cl[3][0] + cw * 0.05, cl[3][1] - 8, 13, 13, hairCol, 6);

  // yüz
  const F = FACES[st.face || "neutral"] || FACES.neutral;
  const uu = headA / 50, look = st.look ?? F.look ?? 0, ey = hc + 10 * uu, ex = 20 * uu, mx = hx + look * 5 * uu, my = hc + 38 * uu;
  const blink = st.blink || (Math.sin(t * 1.3 + 2) > 0.994 ? 1 : 0);
  const lensR = [13.4 * uu, 12.8 * uu];
  for (const side of [-1, 1]) {
    const lx = hx + side * ex + look * 3 * uu;
    // mercek: hafif mavi
    p.ell(lx, ey, lensR[0], lensR[1], "#f2fbff", 0);
    eye(p, F.eye, lx, ey, uu, side, look, blink);
    p.ell(lx, ey, lensR[0], lensR[1], null, clay ? 3.6 * uu * 0.9 : 4.6 * uu * 0.78);
    if (clay) { p.clip(lensPts(lx, ey, lensR), () => { g.fillStyle = "rgba(190,225,255,.22)"; g.fillRect(lx - 60, ey - 60, 120, 120); g.fillStyle = "rgba(255,255,255,.28)"; g.beginPath(); g.moveTo(lx - lensR[0], ey + 2 * uu); g.lineTo(lx - 2 * uu, ey - lensR[1]); g.lineTo(lx + 6 * uu, ey - lensR[1]); g.lineTo(lx - lensR[0], ey + 12 * uu); g.fill(); }); }
    // parıltı
    p.stroke([[lx - 7.2 * uu, ey - 6 * uu], [lx - 3.4 * uu, ey - 9.4 * uu]], 2.2 * uu, "rgba(255,255,255,.95)");
  }
  p.stroke([[hx - ex + lensR[0] + look * 3 * uu, ey - 1.5 * uu], [hx + ex - lensR[0] + look * 3 * uu, ey - 1.5 * uu]], 3.6 * uu * 0.8);
  for (const side of [-1, 1]) p.stroke([[hx + side * (ex + lensR[0]), ey - 2 * uu], [hx + side * (headA - 3), ey - 5 * uu]], 3.4 * uu * 0.8);
  // kaşlar (gözlük üstü, kalın)
  const [bi, bo] = F.brow;
  for (const side of [-1, 1]) taper(p, [hx + side * (ex - 9 * uu) + look * 3 * uu, ey - 17.5 * uu + bi * uu * 0.7], [hx + side * (ex + 10 * uu) + look * 3 * uu, ey - 18.5 * uu + bo * uu * 0.7], 5.4 * uu, 3.4 * uu);
  if (st.blush || F.mouth === "grin" || F.mouth === "smile") for (const side of [-1, 1]) p.ell(hx + side * 33 * uu, my - 8 * uu, 8 * uu, 4.6 * uu, "rgba(244,130,130,.55)", 0);
  drawMouth(p, F.mouth, mx, my, uu, st.talk || 0);
  if (st.sweat) p.poly([[hx + headA * 0.74, hc - 52], [hx + headA * 0.88, hc - 14], [hx + headA * 0.62, hc - 14]], "#8fd0ff", 4);
  g.restore();

  // eldeki obje
  if (st.prop && hands.length) {
    const h = st.prop.hand === "l" ? hands[0] : hands[hands.length - 1];
    drawProp(p, st.prop.kind, h[0] + (st.prop.dx || 0), h[1] - 30 + (st.prop.dy || 0), 1.15, st.prop);
  }
  g.restore();
}

// iri, ifadeli gözler (gözlük camının içinde)
const lensPts = (x, y, r) => { const o = []; for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; o.push([x + r[0] * Math.cos(a), y + r[1] * Math.sin(a)]); } return o; };
function eye(p, kind, x, y, u, side, look, blink) {
  const lx = x + look * 4.4 * u, w = 3.6 * u;
  if (blink >= 0.85 && kind !== "happy" && kind !== "closed") kind = "line";
  const pupil = (rx, ry, hi = true) => { if (p.clay) { p.ell(lx, y + 0.6 * u, rx * 1.3 * u, ry * 1.2 * u, "#6b4630", 0); p.ell(lx, y + 0.8 * u, rx * 0.72 * u, ry * 0.8 * u, "#1d1622", 0); if (hi) { p.dot(lx - 2.4 * u, y - 3.2 * u, 2.3 * u, W); p.dot(lx + 2.6 * u, y + 3 * u, 1.1 * u, "rgba(255,255,255,.8)"); } return; } p.ell(lx, y + 0.6 * u, rx * u, ry * u, INK, 0); if (hi) p.dot(lx - 2 * u, y - 2.8 * u, 1.9 * u, W); };
  switch (kind) {
    case "dot": pupil(6, 7.4); break;
    case "wide": pupil(7, 8.6); break;
    case "shock": pupil(2.8, 3.2, false); break;
    case "lid": pupil(6, 6.4); p.poly([[x - 12.4 * u, y - 12 * u], [x + 12.4 * u, y - 12 * u], [x + 12.4 * u, y - 0.6 * u], [x - 12.4 * u, y - 0.6 * u]], "#f2fbff", 0); p.stroke([[x - 12 * u, y - 0.6 * u], [x + 12 * u, y - 0.6 * u]], w); break;
    case "happy": p.arc(x, y + 4 * u, 8.5 * u, 7.5 * u, 205, 335, w * 1.25); break;
    case "closed": p.arc(x, y - 2 * u, 8.5 * u, 6 * u, 20, 160, w * 1.25); break;
    case "line": p.stroke([[x - 8 * u, y], [x + 8 * u, y]], w); break;
    case "angry": pupil(5.6, 6.2); break;
    case "sad": pupil(5.8, 7, true); break;
    case "squint": p.stroke([[x + 7 * u * side, y - 5 * u], [x - 7 * u * side, y], [x + 7 * u * side, y + 5 * u]], w); break;
  }
}

// ---------- ÇUBUK ADAM TARZI (kalın siyah kontur, dev yuvarlak kafa, ince siyah uzuvlar, neşeli) ----------
function drawStick(g, spec, st = {}) {
  const p = new Pen(g); p.ol = 12;
  const hairCol = spec.hairCol || "#e8742c", scarf = spec.shirt || "#2fa39a";
  const t = st.t || 0, legs = st.legs || "stand", ph = (st.phase || 0) * Math.PI * 2, sit = legs === "sit";
  const moving = legs === "walk" || legs === "run", sole = 975, cx = 300, LW = 15;
  const sq = (st.sq || 0) + Math.sin(t * Math.PI * 2 * 0.8) * 0.012 + (moving ? 0.05 * Math.sin(ph * 2) : 0);
  g.save(); g.translate(cx, sole); g.rotate(rad(st.tilt || 0) * 0.35); g.scale(1 - 0.06 * sq, 1 + 0.09 * sq); g.translate(-cx, -sole);
  const legLen = 340, torso = 150;
  const bob = legs === "walk" ? 14 * Math.abs(Math.sin(ph)) : legs === "run" ? 28 * Math.abs(Math.sin(ph)) : 0;
  const hipY = (sit ? sole - 150 : sole - legLen) - bob + (st.bob || 0);
  const neckY = hipY - torso, lean = (st.lean || 0) * 30 + (legs === "run" ? 30 : legs === "walk" ? 10 : 0);
  const hip = [cx, hipY], neck = [cx + lean, neckY];
  const stroke = (pts, w = LW) => p.stroke(pts, w, INK);
  // bacaklar
  const mk = (side) => {
    let f;
    if (sit) f = [cx + side * 90, sole - 8];
    else if (moving) { const amp = legs === "run" ? 95 : 58, lift = legs === "run" ? 80 : 38, a = ph + (side > 0 ? Math.PI : 0); f = [cx + amp * Math.sin(a), sole - Math.max(0, lift * Math.sin(a + Math.PI))]; }
    else f = [cx + side * 34, sole];
    const knee = sit ? [cx + side * 80, hipY + 14] : [(hip[0] + f[0]) / 2 + side * 10 + (moving ? 22 * Math.sin(ph + (side > 0 ? Math.PI : 0)) : 0), (hip[1] + f[1]) / 2 - (moving && f[1] < sole - 2 ? 18 : 0)];
    stroke([hip, knee, f]);
    p.ell(f[0] + side * 14, f[1] - 4, 40, 17, INK, 0, moving ? 8 * Math.cos(ph) * side : 0);
  };
  mk(-1); mk(1);
  // gövde + atkı
  stroke([hip, neck], LW + 2);
  // kollar
  const arms = st.arms || "hang", A = typeof arms === "string" ? ARMS[arms] || ARMS.hang : arms, sway = moving ? (legs === "run" ? 50 : 28) * Math.sin(ph) : 0;
  const hands = [], idle = !moving ? 2.4 * Math.sin(t * 1.9) : 0;
  const U = 118, L = 108;
  if (arms === "cross") { stroke([[neck[0] - 4, neckY + 34], [cx - 40, neckY + 100], [cx + 44, neckY + 88]]); stroke([[neck[0] + 4, neckY + 34], [cx + 40, neckY + 108], [cx - 44, neckY + 96]]); p.ell(cx + 44, neckY + 88, 14, 12, INK, 0); p.ell(cx - 44, neckY + 96, 14, 12, INK, 0); hands.push([cx - 44, neckY + 96], [cx + 44, neckY + 88]); }
  else [[-1, A[0], sway], [1, A[1], -sway]].forEach(([side, [ua, la], sw]) => {
    const sx = neck[0] + side * 6, sy = neckY + 36;
    const wv = arms === "wave" && side === 1 ? 24 * Math.sin(t * 9) : 0;
    const a1 = rad(ua + sw * 0.5 * side + idle * side), a2 = rad(ua + la + wv + sw * 0.3 * side + idle * 1.5 * side);
    const e = [sx + side * U * Math.sin(a1), sy + U * Math.cos(a1)], h = [e[0] + side * L * Math.sin(a2), e[1] + L * Math.cos(a2)];
    stroke([[sx, sy], e, h]); p.ell(h[0], h[1] + 6, 15, 13, INK, 0); hands.push([h[0], h[1] + 8]);
  });
  if (spec.dress) p.poly([[neck[0] - 30, neckY + 24], [neck[0] + 30, neckY + 24], [hip[0] + 92 + (moving ? 10 * Math.sin(ph) : 0), hipY + 78], [hip[0] - 92 + (moving ? 10 * Math.sin(ph) : 0), hipY + 78]], spec.dress, 8);
  if (spec.apron) p.poly([[neck[0] - 24, neckY + 40], [neck[0] + 24, neckY + 40], [hip[0] + 46, hipY + 56], [hip[0] - 46, hipY + 56]], spec.apron, 7);
  // atkı (turkuaz, uçuşan kuyruk)
  const fl = (moving ? 30 : 8) * Math.sin(t * 6 + ph) - lean;
  p.poly([[neck[0] - 42, neckY - 6], [neck[0] + 42, neckY - 6], [neck[0] + 38, neckY + 26], [neck[0] - 38, neckY + 26]], scarf, 7);
  p.poly([[neck[0] + 20, neckY + 18], [neck[0] + 74 + fl, neckY + 40 + fl * 0.3], [neck[0] + 66 + fl, neckY + 78], [neck[0] + 12, neckY + 40]], scarf, 7);
  // kafa
  const headA = 180, headB = 168, hTilt = rad(st.headTilt || 0) + (moving ? 0.04 * Math.sin(ph * 2) : 0.015 * Math.sin(t * 1.7));
  const hx = cx + lean * 0.9, hc = neckY - headB + 36 + (moving ? 6 * Math.sin(ph * 2 + 1) : 0);
  g.save(); g.translate(neck[0], neckY); g.rotate(hTilt); g.translate(-neck[0], -neckY);
  const head = headShape(hx, hc, headA, headB);
  p.poly(head, W, 13);
  // saç
  const hk = spec.hair || "spiky", sw = -(st.headTilt || 0) * 0.8 + (moving ? 12 * Math.sin(ph * 2 - 0.8) : 4 * Math.sin(t * 2.6)) - lean * 0.2;
  if (hk === "spiky") {
  const hp = [], N = 5, Lx = hx - headA * 0.8, Rx = hx + headA * 0.8, span = Rx - Lx, Hh = [0.5, 0.78, 0.62, 0.8, 0.5];
  hp.push([Lx, hc - headB * 0.7]);
  for (let i = 0; i < N; i++) { const x0 = Lx + (i * span) / N; hp.push([x0 + 4, hc - headB * 0.9 + 6], [x0 + span / (2 * N) + sw * Hh[i] * 0.7, hc - headB * (0.98 + Hh[i] * 0.5)]); }
  hp.push([Rx, hc - headB * 0.7]);
  p.poly(hp, hairCol, 11);
  const cw = sw * 1.5 + (moving ? 16 * Math.sin(ph * 2 - 1.4) : 6 * Math.sin(t * 3 - 0.9)), tb = hp[6];
  stroke([[tb[0], tb[1] + 20], [tb[0] + cw * 0.3, tb[1] - 24], [tb[0] + 20 + cw * 0.7, tb[1] - 50], [tb[0] + 8 + cw, tb[1] - 70]], 10); p.ell(tb[0] + 8 + cw, tb[1] - 78, 12, 12, INK, 0);
  } else if (hk === "bun") {
    p.ell(hx, hc - headB - 18, 42, 36, hairCol, 10);
    p.poly([[hx - headA * 0.9, hc - headB * 0.35], [hx - headA * 0.7, hc - headB * 0.85], [hx, hc - headB * 1.02], [hx + headA * 0.7, hc - headB * 0.85], [hx + headA * 0.9, hc - headB * 0.35], [hx + headA * 0.45, hc - headB * 0.62], [hx, hc - headB * 0.5], [hx - headA * 0.45, hc - headB * 0.62]], hairCol, 10);
  } else if (hk === "short") {
    p.poly([[hx - headA * 0.92, hc - headB * 0.3], [hx - headA * 0.75, hc - headB * 0.88], [hx, hc - headB * 1.04], [hx + headA * 0.75, hc - headB * 0.88], [hx + headA * 0.92, hc - headB * 0.3], [hx + headA * 0.5, hc - headB * 0.66], [hx - headA * 0.1, hc - headB * 0.58], [hx - headA * 0.55, hc - headB * 0.7]], hairCol, 10);
  } else if (hk === "tuft") {
    for (let k = -1; k <= 1; k++) stroke([[hx + k * 34, hc - headB * 0.98], [hx + k * 44 + sw * 0.6, hc - headB * 1.2]], 10);
  }
  if (spec.hat === "chef") { for (const [dx, dy, r] of [[-60, -26, 54], [0, -52, 62], [60, -26, 54]]) p.ell(hx + dx, hc - headB + dy, r, r * 0.9, "#ffffff", 9); p.poly([[hx - 96, hc - headB + 10], [hx + 96, hc - headB + 10], [hx + 90, hc - headB - 20], [hx - 90, hc - headB - 20]], "#ffffff", 9); }
  if (spec.hat === "cap") { p.poly([[hx - headA * 0.9, hc - headB * 0.5], [hx - headA * 0.6, hc - headB * 1.02], [hx + headA * 0.6, hc - headB * 1.02], [hx + headA * 0.9, hc - headB * 0.5]], spec.hatCol || "#3f6fb5", 10); p.poly([[hx - headA * 0.2, hc - headB * 0.52], [hx + headA * 1.15, hc - headB * 0.46], [hx + headA * 1.12, hc - headB * 0.34], [hx - headA * 0.2, hc - headB * 0.4]], spec.hatCol || "#3f6fb5", 9); }
  // yüz
  const F = FACES[st.face || "neutral"] || FACES.neutral, look = st.look ?? F.look ?? 0;
  const ey = hc + 8, ex = 66, ER = [52, 58], blink = st.blink || (Math.sin(t * 1.3 + 2) > 0.994 ? 1 : 0);
  for (const side of [-1, 1]) {
    const lx = hx + side * ex;
    p.ell(lx, ey, ER[0], ER[1], W, 9);
    stickEye(p, F.eye, lx, ey, look, side, blink, ER);
  }
  p.stroke([[hx - ex + ER[0] - 4, ey - 4], [hx + ex - ER[0] + 4, ey - 4]], 8);
  if (spec.glasses) for (const side of [-1, 1]) p.stroke([[hx + side * (ex + ER[0] - 2), ey - 6], [hx + side * (headA - 4), ey - 12]], 7);
  const [bi, bo] = F.brow;
  for (const side of [-1, 1]) taper(p, [hx + side * (ex - 26), ey - 78 + bi * 2.2], [hx + side * (ex + 26), ey - 82 + bo * 2.2], 14, 9);
  const uu = 4.3, mx = hx + look * 14, my = hc + 108;
  drawMouth(p, F.mouth, mx, my, uu, st.talk || 0);
  if (spec.moustache) { taper(p, [mx - 4, my - 34], [mx - 54, my - 24], 18, 8, spec.moustache); taper(p, [mx + 4, my - 34], [mx + 54, my - 24], 18, 8, spec.moustache); }
  if (st.blush || F.mouth === "grin" || F.mouth === "smile") for (const side of [-1, 1]) p.ell(hx + side * 108, my - 22, 20, 12, "rgba(244,120,130,.55)", 0);
  if (st.sweat) p.poly([[hx + headA * 0.74, hc - 70], [hx + headA * 0.9, hc - 24], [hx + headA * 0.6, hc - 24]], "#8fd0ff", 5);
  g.restore();
  if (st.prop && hands.length) { const h = st.prop.hand === "l" ? hands[0] : hands[hands.length - 1]; drawProp(p, st.prop.kind, h[0] + (st.prop.dx || 0), h[1] - 26 + (st.prop.dy || 0), 1.2, st.prop); }
  g.restore();
}
function stickEye(p, kind, x, y, look, side, blink, R) {
  const lx = x + look * 14, w = 8;
  if (blink >= 0.85 && kind !== "happy" && kind !== "closed") kind = "line";
  const pupil = (rx, ry, up = 0) => { p.ell(lx, y + 6 - up, rx, ry, INK, 0); p.dot(lx - 8, y - 8 - up, 7, W); };
  switch (kind) {
    case "dot": pupil(21, 26); break;
    case "wide": pupil(24, 30); break;
    case "shock": p.ell(lx, y, 9, 10, INK, 0); break;
    case "lid": pupil(20, 22); p.poly([[x - R[0], y - R[1] - 4], [x + R[0], y - R[1] - 4], [x + R[0], y - 2], [x - R[0], y - 2]], "#ffffff", 0); p.stroke([[x - R[0] + 4, y - 2], [x + R[0] - 4, y - 2]], w); break;
    case "happy": p.poly([[x - R[0], y], [x + R[0], y]], null, 0); p.arc(x, y + 14, 36, 30, 200, 340, w + 2); break;
    case "closed": p.arc(x, y - 6, 36, 26, 20, 160, w + 2); break;
    case "line": p.stroke([[x - 38, y + 4], [x + 38, y + 4]], w); break;
    case "angry": pupil(19, 22); break;
    case "sad": pupil(20, 28); break;
    case "squint": p.stroke([[x + 30 * side, y - 22], [x - 30 * side, y], [x + 30 * side, y + 22]], w); break;
  }
}
