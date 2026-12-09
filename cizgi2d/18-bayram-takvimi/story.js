// Tuhaf Tahsin #18 · Ya bayram her hafta olsaydı? (41 sn) · 2D çöp adam stili (cizgi-short)
import { TAHSIN } from "./tahsin.js";
import { shot, dof as dof_ } from "./kadraj.js";
export const meta = { fps: 30 };

const SHOTS = [[0, "hook"], [64, "oda"], [134, "takvim"], [216, "pzt"], [306, "cocuk"], [381, "cep"], [434, "teyze"], [482, "baklava"],
  [535, "ziyaret"], [612, "kapi"], [677, "cuma"], [751, "yigil"], [813, "anla"], [886, "ozel"], [946, "fact"], [1000, "fact2"],
  [1058, "end"], [1111, "yarin"], [1176, "yarin2"]];
const END = 1253;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const SX = 60, RX = -200;   // mahalle sokağı ve bilgi odası; oturma odası x = 0
const WZ = -4.5;            // oda arka duvarı
const CX = 1.0;             // takvimin x'i
let R = {};

const TEYZE = { skin: "#ffffff", shirt: "#c8467a", dress: "#c8467a", shoes: "#6b3a3a", hair: "bun", hairCol: "#8a8a8a", seed: 81 };
const KID1 = { skin: "#ffffff", shirt: "#f6c64a", pants: "#2f5fb0", shoes: "#e8322e", hair: "spiky", hairCol: "#2a1a10", build: "kid", seed: 82 };
const KID2 = { skin: "#ffffff", shirt: "#e8742c", dress: "#e8742c", shoes: "#2b2633", hair: "long", hairCol: "#7a3a1a", build: "kid", seed: 83 };
const AMCA = { skin: "#ffffff", shirt: "#ffffff", jacket: "#2b3a5a", pants: "#2b3a5a", shoes: "#1d1622", hat: "cap", hatCol: "#5a5a62", moustache: "#9a9a9a", build: "stout", seed: 84 };
const GENC = { skin: "#ffffff", shirt: "#3f8a3a", jacket: "#2b2633", pants: "#3a3a44", shoes: "#ffffff", hair: "part", hairCol: "#2a1a10", seed: 85 };
const TEYZE2 = { skin: "#ffffff", shirt: "#2f8ac8", dress: "#2f8ac8", shoes: "#8a3a3a", hair: "long", hairCol: "#1d1622", seed: 86 };

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass(), 300, 0.22);
  S.hills(); S.clouds({ y: 30, z: -110 });

  // ---- ODA (x = 0) ----
  S.room({ w: 12, d: 9, h: 4.2, wall: T.wallpaper("#fbe6cf", "#f3d3a8", "stripe"), floor: T.planks("#b98a5a"), floorRep: 0.3, window: true, door: true });
  S.rug(-1.6, -0.6, 4.4, 2.8, "#8a3a3a");
  S.shelf(-5.0, -4.1, { seed: 5 });
  S.frame(-3.6, 2.5, WZ + 0.05, { w: 1.0, h: 0.75, kind: "landscape" });
  S.hangLamp(-1.6, 4.2, -1.2, { col: "#c8467a" });
  // duvar takvimi
  E.box(4.2, 1.9, 0.06, E.mat("#ffffff"), [CX, 2.2, WZ + 0.05]);
  E.box(4.35, 2.05, 0.04, E.mat("#c4302e"), [CX, 2.2, WZ + 0.02]);
  E.label(T.sign("HAFTALIK TAKVİM", { bg: "#c4302e", fg: "#ffffff" }), 2.6, 0.4, [CX, 3.45, WZ + 0.06]);
  E.label(T.sign("PZT  SAL  ÇAR  PER  CUM  CMT  PAZ", { bg: "#ffffff", fg: "#1d1622", size: 70 }), 3.9, 0.3, [CX, 2.8, WZ + 0.1]);
  R.stamps = [];
  for (let i = 0; i < 7; i++) {
    const x = CX - 1.8 + i * 0.6;
    E.box(0.5, 0.7, 0.03, E.mat("#f1ece0"), [x, 2.15, WZ + 0.1]);
    const st = E.label(T.sign("BAYRAM", { bg: "#e8742c", fg: "#ffffff", size: 56 }), 0.52, 0.5, [x, 2.15, WZ + 0.14]);
    st.visible = false; R.stamps.push(st);
  }
  // kanepe + sehpa + şekerlik
  E.box(2.6, 0.5, 0.9, E.mat("#3f6f6a"), [-4.3, 0.3, -1.2]);
  E.box(2.6, 0.7, 0.25, E.mat("#34605b"), [-4.3, 0.75, -1.6]);
  S.table(-1.6, -1.0, { w: 1.5, d: 0.9, h: 0.5, cloth: "#f4efe4" });
  E.cyl(0.26, 0.2, 0.18, E.mat("#ffffff"), [-1.9, 0.6, -1.0], { seg: 12 });
  for (let i = 0; i < 6; i++) E.sphere(0.07, E.mat(["#e8322e", "#f6c64a", "#3f8a3a", "#2f8ac8", "#e8742c", "#c8467a"][i]), [-1.9 + (i % 3 - 1) * 0.1, 0.74 + (i > 2 ? 0.06 : 0), -1.0 + (i % 2 - 0.5) * 0.1]);
  E.cyl(0.32, 0.3, 0.05, E.mat("#d9d2c4"), [-1.2, 0.56, -1.0], { seg: 14 });
  for (let i = 0; i < 4; i++) E.box(0.14, 0.08, 0.14, E.mat(i % 2 ? "#e8c890" : "#f3a8c0"), [-1.3 + (i % 2) * 0.16, 0.62, -1.08 + Math.floor(i / 2) * 0.16]);
  // baklava tepsisi masası
  S.table(3.4, -2.2, { w: 1.8, d: 1.0, h: 0.85, cloth: "#fbf5ea" });
  R.tray = E.group(null, [3.4, 0.86, -2.2]);
  E.box(1.0, 0.05, 0.6, E.mat("#b8bcc4"), [0, 0, 0], { parent: R.tray });
  for (let i = 0; i < 12; i++) E.box(0.16, 0.08, 0.16, E.mat("#e8b04a"), [-0.4 + (i % 6) * 0.16, 0.07, -0.12 + Math.floor(i / 6) * 0.24], { parent: R.tray });
  E.cyl(0.3, 0.28, 0.06, E.mat("#ffffff"), [4.1, 0.89, -2.0], { seg: 14 });
  for (let i = 0; i < 5; i++) E.cyl(0.05, 0.05, 0.16, E.mat("#7cc35a"), [4.0 + (i % 3) * 0.1, 0.96, -2.05 + Math.floor(i / 3) * 0.12], { seg: 8, rot: [0, 0, Math.PI / 2] });
  S.bush(5.5, -1.0, 0.5);

  // ---- MAHALLE SOKAĞI (x = SX) ----
  E.plane(60, 7, E.mat("#d9d2c4", { map: T.cobble() }), [SX, 0.012, 1.5], { rot: [-Math.PI / 2, 0, 0] });
  S.row(SX - 30, SX - 4.5, -8.0, { seed: 31 });
  S.building(SX, -8.0, { w: 8, floors: 2, wall: "#f3d6d9", roof: "#8a4a3a", shop: { text: "ŞEKERCİ", bg: "#c8467a" }, awning: "#c8467a" });
  S.row(SX + 4.5, SX + 30, -8.0, { seed: 33 });
  S.tree(SX - 5.2, -4.4, { type: "round", s: 1.2 }); S.tree(SX + 5.6, -4.8, { type: "round", s: 1.1 });
  S.lamp(SX - 4.2, -0.6, { on: false }); S.lamp(SX + 4.4, -0.6, { on: false });
  S.fence(SX - 7, SX - 4.6, -0.3);
  S.signpost(SX - 5.4, 2.4, "MAHALLE →", { bg: "#2f5fb0", fg: "#ffffff" });
  // bayram süsü: iki lamba arasında bayrak dizisi
  E.box(8.8, 0.04, 0.04, E.mat("#1d1622"), [SX, 3.7, -0.6]);
  for (let i = 0; i < 16; i++) E.box(0.32, 0.32, 0.03, E.mat(["#e8322e", "#f6c64a", "#3f8a3a", "#2f8ac8", "#c8467a"][i % 5]), [SX - 4.2 + i * 0.56, 3.5, -0.6], { rot: [0, 0, Math.PI / 4] });
  // kapı panosu (ziyaret)
  R.doorWall = E.group(null, [SX + 3.2, 0, -3.4]);
  E.box(2.6, 3.0, 0.2, E.mat("#e8d0b0"), [0, 1.5, 0], { parent: R.doorWall });
  E.box(1.0, 2.0, 0.08, E.mat("#8a5a36"), [0, 1.0, 0.14], { parent: R.doorWall });
  E.sphere(0.06, E.mat("#f6c64a"), [0.32, 1.0, 0.2], { parent: R.doorWall });
  E.label(T.sign("EVDE YOK", { bg: "#fbf5ea", fg: "#c4302e", size: 80 }), 0.9, 0.34, [SX + 3.2, 2.5, -3.24]);
  // cebinden taşan şekerler
  R.candy = [];
  for (let i = 0; i < 12; i++) R.candy.push(E.sphere(0.09, E.mat(["#e8322e", "#f6c64a", "#3f8a3a", "#2f8ac8", "#e8742c", "#c8467a"][i % 6]), [SX, -50, 0]));

  // ---- BİLGİ ODASI (x = RX), lila ----
  S.room({ x: RX, w: 9, d: 7, h: 4, wall: T.wallpaper("#e8dcf8", "#d9c8f0", "dots"), floor: T.planks("#b98a5a"), floorRep: 0.4, door: false, window: false });
  S.shelf(RX - 3.0, -3.25, { seed: 23 }); S.rug(RX, -1.4, 4, 2.6, "#8a5ac8"); S.hangLamp(RX, 4, -1.6, { col: "#8a5ac8" });
  E.box(2.8, 1.9, 0.06, E.mat("#ffffff"), [RX + 1.8, 1.3, -3.44]);
  E.box(2.95, 2.05, 0.04, E.mat("#8a5ac8"), [RX + 1.8, 1.22, -3.47]);
  E.label(T.sign("~11 GÜN", { bg: "#ffffff", fg: "#8a5ac8", size: 130 }), 2.3, 0.6, [RX + 1.8, 2.15, -3.4]);
  E.label(T.sign("HER YIL ERKEN", { bg: "#ffffff", fg: "#2f5fb0", size: 100 }), 2.3, 0.4, [RX + 1.8, 1.55, -3.4]);
  E.sphere(0.32, E.mat("#f6e08a"), [RX + 1.2, 0.95, -3.3], { scale: [1, 1, 0.4] });
  E.sphere(0.27, E.mat("#e8d8f8"), [RX + 1.3, 0.97, -3.2], { scale: [1, 1, 0.4] });
  E.sphere(0.34, E.mat("#f6a84a"), [RX + 2.3, 0.95, -3.3], { scale: [1, 1, 0.4] });

  // ---- karakterler ----
  E.actor("tahsin", TAHSIN);
  E.actor("teyze", TEYZE); E.actor("teyze2", TEYZE2); E.actor("kid1", KID1); E.actor("kid2", KID2); E.actor("amca", AMCA); E.actor("genc", GENC);
}

const font = (s, w = 900) => `${w} ${s}px CizgiFont, Nunito, sans-serif`;
const ACC = "#ffb27a";
const card = (lines, y0 = 300, chh = 520, acc = ACC) => (g, w, h) => {
  const k = w / 1080, x = 90 * k, y = y0 * k, cw = 900 * k, ch = chh * k;
  g.save(); g.fillStyle = "rgba(29,22,34,.9)"; g.beginPath(); g.roundRect(x, y, cw, ch, 36 * k); g.fill();
  g.fillStyle = acc; g.fillRect(x, y, cw, 14 * k);
  g.textAlign = "center"; g.textBaseline = "middle";
  for (const [t, size, col, dy] of lines) { g.font = font(size * k); g.fillStyle = col; g.fillText(t, x + cw / 2, y + dy * k); }
  g.restore();
};
const titleCard = (a) => (g, w, h) => { g.save(); g.globalAlpha = a; card([["YA BAYRAM", 100, "#fbf5ea", 95], ["HER HAFTA", 96, ACC, 200], ["OLSAYDI?", 100, ACC, 300]], 190, 390)(g, w, h); g.restore(); };
const tag = (title, sub, col = ACC) => (g, w, h) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = 680 * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = col; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = font(46 * k); g.fillStyle = "#fff"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = font(30 * k, 700); g.fillStyle = col; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};
const banner = (txt, a, col = "#c4302e") => (g, w, h) => {
  const k = w / 1080; g.save(); g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.roundRect(150 * k, 250 * k, 780 * k, 140 * k, 28 * k); g.fill();
  g.font = font(78 * k); g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 540 * k, 322 * k); g.restore();
};

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  let cam, light = "day", dof = { focus: 4, amount: 6 }, flash = 0, overlay = null, focusPt = null;
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);

  // --- dünya (saf) ---
  R.stamps.forEach((m, i) => (m.visible = f >= 150 + i * 8));
  R.candy.forEach((m, i) => {
    const a = f - (381 + i * 3);
    if (a < 0 || a > 50) { m.position.set(SX, -50, 0); return; }
    const u = a / 50, dir = i % 2 ? 1 : -1;
    m.position.set(SX + dir * (0.3 + 0.12 * (i % 4)) * (0.4 + 2.2 * u) + 0.0, 1.0 + 1.8 * Math.sin(Math.PI * Math.min(1, u * 1.2)) - 0.0 * u, 1.4 + 0.1 * (i % 3));
  });
  R.doorWall.visible = true;

  switch (sh.name) {
    case "hook": {
      A.push({ id: "tahsin", pos: [CX - 0.9, 0, WZ + 1.3], st: st(1, { face: "wow", arms: "hold", prop: { kind: "magnifier", hand: "r" }, lean: 0.15, look: 0.6 }) });
      cam = E.camAt(f, [{ f: 0, ...shot("yakin", [CX - 0.6, 0, WZ + 1.3], { lookDy: -0.1, side: 0.12, scale: 1.4 }) }, { f: 63, ...shot("yakin", [CX - 0.6, 0, WZ + 1.3], { lookDy: -0.05, side: 0.16, scale: 1.4, push: 0.4 }) }]);
      dof = dof_("yakin", [CX - 0.6, 1.2, WZ + 1.0]);
      FX.push({ kind: "question", pos: [CX - 0.5, 2.5, WZ + 1.3], size: 0.35, t: t / 30 });
      overlay = titleCard(1 - X.span(f, 54, 63));
      break;
    }
    case "oda": {
      A.push({ id: "tahsin", pos: [CX - 1.2, 0, WZ + 1.7], st: st(2, { face: "think", arms: "chin", prop: { kind: "magnifier", hand: "l" }, look: 0.6 }) });
      cam = E.camAt(f, [{ f: 64, ...shot("genis", [0.8, 0, -1.8], { side: 0.05, dy: 0.4, lookDy: 0.4 }) }, { f: 133, ...shot("genis", [0.9, 0, -1.8], { side: 0.1, dy: 0.4, lookDy: 0.4, push: 0.3 }) }]);
      dof = dof_("genis", [0.8, 1.2, -2.0]);
      if (f < 126) overlay = tag("Tuhaf Tahsin", "meraklı mucit, her takvimi kurcalar", "#8a5ac8");
      break;
    }
    case "takvim": {
      const stick = f >= 150 && f < 200;
      A.push({ id: "tahsin", pos: [CX - 0.3 + 0.9 * Math.sin(Math.min(1, (f - 134) / 66) * 2.4) , 0, WZ + 1.4], st: st(2, { face: f < 200 ? "determined" : "grin", arms: stick ? "reach" : "point", lean: stick ? 0.2 : 0, look: 0.7 }) });
      cam = E.camAt(f, [{ f: 134, ...shot("orta", [CX + 0.3, 0, WZ + 1.3], { side: 0.18, lookDy: 0.5 }) }, { f: 215, ...shot("orta", [CX + 0.6, 0, WZ + 1.3], { side: 0.22, lookDy: 0.5, push: 0.35 }) }]);
      for (let i = 0; i < 7; i++) { const a = f - (150 + i * 8); if (a >= 0 && a < 8) FX.push({ kind: "burst", pos: [CX - 1.8 + i * 0.6, 2.3, WZ + 0.9], size: 0.3, t: a / 8, opt: { text: "ÇAK!", size: 40 } }); }
      if (f >= 200) FX.push({ kind: "sparkle", pos: [CX, 2.2, WZ + 0.8], size: 0.8, t: ((f - 200) % 30) / 30 });
      dof = dof_("orta", [CX + 0.3, 1.5, WZ + 1.2]);
      break;
    }
    case "pzt": {
      const pp = [["teyze", [SX - 2.2, 0, 0.6], 6, "happy", "wave"], ["amca", [SX + 0.4, 0, 0.2], 7, "smug", "hip"], ["genc", [SX + 2.4, 0, 0.7], 8, "grin", "cheer"], ["teyze2", [SX - 0.8, 0, 1.6], 9, "happy", "present"]];
      pp.forEach(([id, p, s, face, arms], i) => A.push({ id, pos: [p[0], 0.06 * Math.abs(Math.sin(f / 7 + i)), p[2]], st: st(s, { face, arms, look: 0.3 }) }));
      A.push({ id: "tahsin", pos: [SX + 4.4, 0, 1.8], st: st(3, { face: "wow", arms: "point", look: -0.6 }) });
      light = ["day", "golden", 0.0];
      cam = E.camAt(f, [{ f: 216, ...shot("genis", [SX + 0.8, 0, 0.8], { side: 0.06, dy: 0.6, lookDy: 0.6 }) }, { f: 305, ...shot("genis", [SX + 0.8, 0, 0.8], { side: 0.1, dy: 0.6, lookDy: 0.6, push: 0.3 }) }]);
      overlay = banner("PAZARTESİ = BAYRAM!", X.span(f, 218, 228) * (1 - X.span(f, 290, 302)), "#e8742c");
      if (f % 20 < 4) FX.push({ kind: "stars", pos: [SX + 0.4, 3.0, 0.2], size: 0.5, t: (f % 20) / 4 });
      dof = dof_("genis", [SX + 0.8, 1.2, 0.8]);
      break;
    }
    case "cocuk": {
      const hop = 0.1 * Math.abs(Math.sin(f / 5));
      A.push({ id: "kid1", pos: [SX - 1.0 + 0.012 * t, hop, 1.4], st: st(10, { face: "laugh", arms: "reach", legs: "run", phase: (f / 12) % 1 }) });
      A.push({ id: "kid2", pos: [SX + 0.4 + 0.012 * t, hop, 1.5], st: st(11, { face: "grin", arms: "cheer", legs: "run", phase: (f / 12 + 0.5) % 1 }) });
      A.push({ id: "amca", pos: [SX + 3.0, 0, -0.6], st: st(7, { face: "happy", arms: "present", look: -0.6 }) });
      cam = E.camAt(f, [{ f: 306, ...shot("genis", [SX + 0.4, 0, 1.2], { side: 0.08, lookDy: 0.4, scale: 0.8 }) }, { f: 380, ...shot("genis", [SX + 0.8, 0, 1.2], { side: -0.04, lookDy: 0.4, scale: 0.8, push: 0.3 }) }]);
      if (f >= 330 && f < 352) FX.push({ kind: "burst", pos: [SX + 2.6, 2.0, -0.4], size: 0.45, t: (f - 330) / 22, opt: { text: "HARÇLIK!", size: 44 } });
      if (f < 372) overlay = tag("Deniz", "bu hafta üçüncü bayram harçlığı", "#e8742c");
      dof = dof_("genis", [SX + 0.4, 1.0, 1.2]);
      break;
    }
    case "cep": {
      A.push({ id: "kid1", pos: [SX - 0.5, 0, 1.4], st: st(10, { face: "wow", arms: "cheer", look: 0.3 }) });
      A.push({ id: "kid2", pos: [SX + 0.9, 0, 1.5], st: st(11, { face: "shock", arms: "up", look: -0.3 }) });
      cam = E.camAt(f, [{ f: 381, ...shot("orta", [SX + 0.2, 0, 1.4], { side: 0.1, lookDy: 0.3, scale: 1.1 }) }, { f: 433, ...shot("orta", [SX + 0.2, 0, 1.4], { side: 0.14, lookDy: 0.3, scale: 1.1, push: 0.3 }) }]);
      dof = dof_("orta", [SX + 0.2, 1.1, 1.4]);
      break;
    }
    case "teyze": {
      const roll = 0.1 * Math.sin(f / 4);
      A.push({ id: "teyze", pos: [3.0, 0, -1.0], roll, st: st(6, { face: "determined", arms: "count", look: 0.4 }) });
      A.push({ id: "teyze2", pos: [4.6, 0, -1.3], st: st(9, { face: "happy", arms: "hold", prop: { kind: "paper", hand: "l" }, look: -0.4 }) });
      cam = E.camAt(f, [{ f: 434, ...shot("orta", [3.4, 0, -1.4], { side: 0.12, lookDy: 0.3, scale: 1.1 }) }, { f: 481, ...shot("orta", [3.4, 0, -1.4], { side: 0.16, lookDy: 0.3, scale: 1.1, push: 0.3 }) }]);
      if (f % 12 < 3) FX.push({ kind: "lines", pos: [3.0, 1.4, -0.8], size: 0.3, t: (f % 12) / 3 });
      if (f < 474) overlay = tag("Fadime Teyze", "bu hafta üçüncü sarma", "#c8467a");
      dof = dof_("orta", [3.4, 1.2, -1.4]);
      break;
    }
    case "baklava": {
      A.push({ id: "teyze", pos: [2.5, 0, -0.9], st: st(6, { face: "shock", arms: "up", sweat: true, look: 0.3 }) });
      A.push({ id: "amca", pos: [4.8, 0, -1.2], st: st(7, { face: "scared", arms: "hold", look: -0.5 }) });
      cam = E.camAt(f, [{ f: 482, ...shot("genis", [3.6, 0, -1.6], { side: -0.08, dy: 0.4, lookDy: 0.4 }) }, { f: 534, ...shot("genis", [3.6, 0, -1.6], { side: -0.12, dy: 0.4, lookDy: 0.4, push: 0.3 }) }]);
      if (f >= 500 && f < 520) FX.push({ kind: "exclaim", pos: [2.5, 2.6, -0.9], size: 0.4, t: (f - 500) / 20 });
      dof = dof_("genis", [3.6, 1.1, -1.6]);
      break;
    }
    case "ziyaret": {
      const run = 0.045 * t;
      A.push({ id: "amca", pos: [SX - 3.5 + run * 1.6, 0, 1.2], st: st(7, { face: "determined", arms: "hold", legs: "run", phase: (f / 10) % 1, look: 0.8 }) });
      A.push({ id: "teyze", pos: [SX + 3.6 - run * 1.4, 0, 1.8], st: st(6, { face: "determined", arms: "hold", legs: "run", phase: (f / 10 + 0.4) % 1, look: -0.8 }), flip: true });
      A.push({ id: "genc", pos: [SX - 0.5 - run, 0, 2.2], st: st(8, { face: "nervous", arms: "hold", legs: "run", phase: (f / 10 + 0.7) % 1, look: -0.8 }) });
      cam = E.camAt(f, [{ f: 535, ...shot("genis", [SX, 0, 1.4], { side: 0.06, dy: 0.5, lookDy: 0.5, scale: 0.85 }) }, { f: 611, ...shot("genis", [SX, 0, 1.4], { side: 0.1, dy: 0.5, lookDy: 0.5, scale: 0.85, push: 0.3 }) }]);
      overlay = banner("SALI = ZİYARET GÜNÜ", X.span(f, 537, 547) * (1 - X.span(f, 598, 608)), "#2f5fb0");
      dof = dof_("genis", [SX, 1.2, 1.4]);
      break;
    }
    case "kapi": {
      const knock = Math.sin(f * 1.3) > 0.5 && t > 12;
      A.push({ id: "amca", pos: [SX + 2.8, 0, -2.5], st: st(7, { face: t > 40 ? "sad" : "neutral", arms: t > 40 ? "shrug" : knock ? "up" : "hold", sweat: t > 40, look: 0.3 }) });
      A.push({ id: "teyze2", pos: [SX + 4.4, 0, -2.3], st: st(9, { face: "nervous", arms: "shrug", look: -0.5 }) });
      cam = E.camAt(f, [{ f: 612, ...shot("orta", [SX + 3.4, 0, -2.4], { side: -0.1, lookDy: 0.45 }) }, { f: 676, ...shot("orta", [SX + 3.4, 0, -2.4], { side: -0.15, lookDy: 0.45, push: 0.35 }) }]);
      if (knock) FX.push({ kind: "burst", pos: [SX + 3.1, 2.1, -2.7], size: 0.3, t: (f % 6) / 6, opt: { text: "TAK!", size: 40 } });
      if (t > 44) FX.push({ kind: "question", pos: [SX + 2.8, 2.7, -2.5], size: 0.35, t: (t % 30) / 30 });
      dof = dof_("orta", [SX + 3.3, 1.2, -2.4]);
      break;
    }
    case "cuma": {
      light = ["day", "golden", X.span(f, 677, 730)];
      A.push({ id: "kid1", pos: [SX - 1.6, 0, 1.3], st: st(10, { face: "sad", arms: "hang", sweat: true, look: 0.2, lean: 0.25 }) });
      A.push({ id: "kid2", pos: [SX - 0.3, 0, 1.4], st: st(11, { face: "sad", arms: "hang", look: -0.2, lean: 0.3 }) });
      A.push({ id: "teyze", pos: [SX + 1.2, 0, 0.9], st: st(6, { face: "sad", arms: "hang", look: 0.3, lean: 0.2 }) });
      A.push({ id: "amca", pos: [SX + 2.7, 0, 0.6], st: st(7, { face: "sad", arms: "hang", look: -0.3, lean: 0.25 }) });
      cam = E.camAt(f, [{ f: 677, ...shot("genis", [SX + 0.4, 0, 1.0], { side: 0.06, dy: 0.5, lookDy: 0.5 }) }, { f: 750, ...shot("genis", [SX + 0.4, 0, 1.0], { side: 0.1, dy: 0.5, lookDy: 0.5, push: 0.3 }) }]);
      if (f < 716) overlay = banner("CUMA: ŞEKERDEN BIKTIK", X.span(f, 679, 689) * (1 - X.span(f, 704, 714)), "#8a3a3a");
      if (t % 24 < 12) FX.push({ kind: "sweat", pos: [SX - 1.3, 2.3, 1.3], size: 0.3, t: (t % 24) / 12 });
      dof = dof_("genis", [SX + 0.4, 1.1, 1.0]);
      break;
    }
    case "yigil": {
      light = ["golden", "golden", 0];
      const d = X.smooth(X.span(f, 760, 785));
      A.push({ id: "amca", pos: [SX - 0.6, -0.15 * d, 1.2], roll: 0.9 * d, st: st(7, { face: "sad", arms: "hang", look: 0.2 }) });
      A.push({ id: "teyze", pos: [SX + 1.0, -0.15 * d, 0.9], roll: -0.9 * d, st: st(6, { face: "sleep", arms: "hang", look: -0.2 }) });
      A.push({ id: "genc", pos: [SX + 2.6, -0.1 * d, 1.4], roll: 0.5 * d, st: st(8, { face: "sleep", arms: "hang", look: -0.2 }) });
      cam = E.camAt(f, [{ f: 751, ...shot("orta", [SX + 0.8, 0, 1.1], { side: -0.08, lookDy: 0.3, scale: 1.4 }) }, { f: 812, ...shot("orta", [SX + 0.8, 0, 1.1], { side: -0.12, lookDy: 0.3, scale: 1.4, push: 0.3 }) }]);
      if (f >= 775) FX.push({ kind: "exclaim", pos: [SX + 0.4, 2.8, 1.0], size: 0.0001, t: 0 });
      dof = dof_("orta", [SX + 0.8, 1.0, 1.1]);
      break;
    }
    case "anla": {
      light = "interior";
      A.push({ id: "tahsin", pos: [CX - 1.0, 0, WZ + 1.6], st: st(12, { face: f < 850 ? "think" : "wow", arms: f < 850 ? "chin" : "point", look: 0.6 }) });
      cam = E.camAt(f, [{ f: 813, ...shot("genis", [CX + 0.4, 0, -1.8], { side: -0.08, dy: 0.4, lookDy: 0.5 }) }, { f: 885, ...shot("genis", [CX + 0.4, 0, -1.8], { side: -0.12, dy: 0.4, lookDy: 0.5, push: 0.3 }) }]);
      if (f >= 850) FX.push({ kind: "check", pos: [CX - 1.0, 2.7, WZ + 1.6], size: 0.4, t: X.span(f, 850, 862) });
      dof = dof_("genis", [CX + 0.4, 1.3, -1.8]);
      break;
    }
    case "ozel": {
      light = "interior";
      const x1 = X.span(f, 886, 900);
      A.push({ id: "tahsin", pos: [CX - 0.8, 0, WZ + 1.6], st: st(13, { face: "happy", arms: "present", prop: { kind: "magnifier", hand: "l" }, look: 0.6 }) });
      cam = E.camAt(f, [{ f: 886, ...shot("orta", [CX - 0.5, 0, WZ + 1.5], { side: 0.05, lookDy: 0.55 }) }, { f: 945, ...shot("orta", [CX - 0.4, 0, WZ + 1.5], { side: 0.08, lookDy: 0.55, push: 0.3 }) }]);
      FX.push({ kind: "sparkle", pos: [CX + 0.2, 2.3, WZ + 0.9], size: 0.5, t: ((f - 886) % 30) / 30 });
      dof = dof_("orta", [CX + 0.2, 1.3, WZ + 1.5]);
      break;
    }
    case "fact": case "fact2": {
      light = "interior";
      const two = sh.name === "fact2";
      A.push({ id: "tahsin", pos: [RX - 0.6, 0, -1.4], st: st(20, { face: "happy", arms: two ? "point" : "present", prop: two ? undefined : { kind: "magnifier", hand: "l" }, look: 0.6 }) });
      cam = two ? E.camAt(f, [{ f: 1000, ...shot("orta", [RX + 0.5, 0, -1.8], { side: -0.18, lookDy: 0.7 }) }, { f: 1057, ...shot("orta", [RX + 0.5, 0, -1.8], { side: -0.12, lookDy: 0.7, push: 0.3 }) }])
        : E.camAt(f, [{ f: 946, ...shot("genis", [RX + 0.5, 0, -1.6], { side: 0.12, lookDy: 0.75, scale: 0.8 }) }, { f: 999, ...shot("genis", [RX + 0.5, 0, -1.6], { side: 0.18, lookDy: 0.75, scale: 0.75 }) }]);
      const show = X.span(f, 948, 960);
      if (show > 0) overlay = (g, w, h) => { g.save(); g.globalAlpha = show; card([["GERÇEKTE", 54, ACC, 80], ["bayramlar her yıl", 70, "#fbf5ea", 180], ["yaklaşık 11 gün", 84, ACC, 280], ["erken kutlanır", 66, "#fbf5ea", 380], ["(Ay takvimi, USNO)", 36, "#b8a8c8", 460]], 260, 520)(g, w, h); g.restore(); };
      dof = dof_(two ? "orta" : "genis", [RX + 0.3, 1.2, -1.6]);
      break;
    }
    case "end": {
      A.push({ id: "tahsin", pos: [CX - 1.0, 0, WZ + 1.6], st: st(21, { face: "nervous", arms: "shrug", sweat: true, look: 0.3 }) });
      light = "interior";
      cam = E.camAt(f, [{ f: 1058, ...shot("orta", [CX - 0.9, 0, WZ + 1.6], { lookDy: 0.45, side: 0.15, scale: 1.15 }) }, { f: 1110, ...shot("orta", [CX - 0.9, 0, WZ + 1.6], { lookDy: 0.5, side: 0.15, scale: 1.15, push: 0.9 }) }]);
      FX.push({ kind: "question", pos: [CX - 1.4, 2.7, WZ + 1.6], size: 0.5, t: t / 30 });
      const a = X.span(f, 1060, 1070);
      overlay = (g, w, h) => { g.save(); g.globalAlpha = a; card([["Peki sen olsan", 80, "#fbf5ea", 95], ["ne yapardın?", 92, ACC, 200]], 210, 290)(g, w, h); g.restore(); };
      dof = dof_("orta", [CX - 0.9, 1.3, WZ + 1.6]);
      break;
    }
    case "yarin": case "yarin2": {
      light = "interior";
      const jump = 0.12 * Math.abs(Math.sin(f / 6));
      A.push({ id: "tahsin", pos: [RX - 0.3, jump, -1.3], st: st(22, { face: f < 1130 ? "wow" : "laugh", arms: f < 1200 ? "wave" : "cheer", look: 0.3 }) });
      cam = sh.name === "yarin" ? E.camAt(f, [{ f: 1111, ...shot("orta", [RX + 0.3, 0, -1.4], { lookDy: 1.0 }) }, { f: 1175, ...shot("orta", [RX + 0.3, 0, -1.4], { lookDy: 1.0, push: 0.3 }) }])
        : E.camAt(f, [{ f: 1176, ...shot("orta", [RX + 0.2, 0, -1.4], { lookDy: 1.0, side: -0.12, push: 0.3 }) }, { f: END, ...shot("orta", [RX + 0.2, 0, -1.4], { lookDy: 1.0, side: -0.16, push: 0.5 }) }]);
      FX.push({ kind: "stars", pos: [RX + 0.3, 2.6, -1.3], size: 0.45, t: (t % 24) / 24 });
      const a = X.span(f, 1111, 1119), b = X.span(f, 1130, 1140), c = X.span(f, 1188, 1198);
      overlay = (g, w, h) => {
        const k = w / 1080; g.save(); g.globalAlpha = a;
        card([], 180, 560, "#e8742c")(g, w, h);
        g.textAlign = "center"; g.textBaseline = "middle";
        g.font = font(150 * k); g.fillStyle = "#ffb27a"; g.fillText("YARIN", w / 2, (180 + 130) * k);
        g.globalAlpha = a * b; g.font = font(78 * k); g.fillStyle = "#fbf5ea"; g.fillText("Ya gökten simit", w / 2, (180 + 270) * k);
        g.fillText("yağsaydı?", w / 2, (180 + 360) * k);
        g.globalAlpha = a * c; g.font = font(50 * k, 800); g.fillStyle = "#f6c64a"; g.fillText("Kaçırmamak için takip et!", w / 2, (180 + 480) * k);
        g.restore();
      };
      dof = dof_("orta", [RX + 0.3, 1.3, -1.4]);
      break;
    }
  }
  const o = { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
  if (sh.name === "yarin" || sh.name === "yarin2") o.caption = false;
  return o;
}
