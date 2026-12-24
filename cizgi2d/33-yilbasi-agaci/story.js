// Tuhaf Tahsin · Tahsin Yılbaşı Ağacını Süslüyor! (16:9, 20 fps) — gerçekçi dokulu ortamlar, çubuk adam Tahsin. Zamanlar saniye.
import { TAHSIN } from "./tahsin.js";
import { SUBS } from "./subs.js";
const FPS = 20;
export const meta = { fps: FPS, frames: Math.round(164.6 * FPS), captions: false };

const ST = (o) => ({ ...o, custom: "tahsin", stick: true, skin: "#ffffff", shoes: "#241f2b" });
const SPEC = {
  tahsin: ST(TAHSIN),
  nermin: ST({ shirt: "#f2c14e", dress: "#e0668f", hair: "bun", hairCol: "#9a9aa6", glasses: true, seed: 5 }),
  riza: ST({ shirt: "#7a5ab0", pants: "#3a3a44", hair: "short", hairCol: "#8a8a92", moustache: "#6a6a72", hat: "cap", hatCol: "#3f8ad0", seed: 6 }),
  halil: ST({ shirt: "#ffffff", pants: "#3a3a44", hair: "short", hairCol: "#3a2a20", hat: "chef", moustache: "#3a2a20", apron: "#f4f4f0", seed: 7 }),
};
[["#3f8ad0", "short"], ["#57a860", "bun"], ["#c4302e", "spiky"], ["#a05ab8", "tuft"], ["#2f8a9a", "short"], ["#e87a9a", "bun"]].forEach(([c, h], i) => (SPEC["n" + i] = ST({ shirt: c, pants: "#3a3a44", hair: h, hairCol: i % 2 ? "#6b3a1a" : "#1d1622", seed: 30 + i })));

const SX = { street: 0, salon: 300 };
const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const sp = (t, a, b) => ease((t - a) / (b - a));
const lin = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
const R = {};
const BALL = ["#d8222e", "#2f6fd0", "#f2c14e", "#3fa35a", "#a05ab8", "#e87a9a"];

export function build(E) {
  const { T, S } = E;
  const M = (c, o) => E.mat(c, o);
  const grp = (x, y = 0, z = 0, p = null) => E.group(p, [x, y, z]);
  const box = (p, w, h, d, c, pos) => E.box(w, h, d, typeof c === "string" ? M(c) : c, pos, p ? { parent: p } : {});
  const cyl = (p, rt, rb, h, c, pos, o = {}) => E.cyl(rt, rb, h, typeof c === "string" ? M(c) : c, pos, { seg: 20, ...o, ...(p ? { parent: p } : {}) });
  const ball = (p, r, c, pos, scale) => E.sphere(r, typeof c === "string" ? M(c) : c, pos, { seg: 16, ...(scale ? { scale } : {}), ...(p ? { parent: p } : {}) });
  const cone = (p, r, h, c, pos, seg = 12) => E.cone(r, h, M(c), pos, { seg, ...(p ? { parent: p } : {}) });
  const sign = (p, txt, w, h, pos, bg = "#2b2633", fg = "#ffffff") => { const m = E.label(T.sign(txt, { bg, fg, w: 1024, h: Math.round(1024 * h / w), size: Math.round(660 * h / w) }), w, h, pos); if (p) p.add(m); return m; };
  const DAY = { ...E.X.LIGHTS.day, sunI: 1.7, hemiI: 1.5, amb: 0.6, card: "#ffffff", sat: 1.22, con: 1.05, vig: 0.22, fog: "#d6e6f5", fogNear: 70, fogFar: 240, sky: "#d6e6f5", ground: "#a8b08a" };
  E.DAY = DAY;

  // ================= SOKAK / YILBAŞI PAZARI (x=0) =================
  S.street({ len: 140, width: 7, z: 4, walk: 3.2, col: "#b3a58a" });
  const dash = E.mat("#f4efd0"); for (let x = -70; x < 70; x += 4) E.box(2, 0.02, 0.22, dash, [x, 0.0, 4]);
  const WALL = ["#e8d2a8", "#d9a07a", "#b9c9a6", "#e2b8b0", "#c8d4e6", "#e9dc9a", "#c9876a", "#a9c5b8"], ROOF = ["#a8483a", "#4f607f", "#7a3f32", "#365f5a"];
  const rr = (n) => Math.abs(Math.sin(n * 91.7) * 1000) % 1;
  let x = -62, i = 0;
  while (x < 62) { const w = 6.5 + rr(i) * 3.5, fl = 3 + Math.floor(rr(i + 9) * 3); S.building(x + w / 2, -6.2, { w, d: 7, floors: fl, fh: 3.1, wall: WALL[i % 8], roof: ROOF[i % 4], win: i % 3 === 0 ? "#8fb4e8" : "#ffe9a0", shutter: ["#1f6f8a", "#8a2f2e", "#2f6a4a", "#b8822e"][i % 4], awning: ["#c4302e", "#2f8a82", "#d8962a"][i % 3], chimney: i % 2 === 0, shop: { text: ["KAHVE", "OYUNCAK", "DONDURMA", "KİTAP", "ÇİÇEK", "BAKKAL", "ECZANE"][i % 7], bg: ["#2f5f6a", "#6a2f3a", "#2f4f8a"][i % 3], fg: "#fff6dc" } }); x += w + 0.2; i++; }
  x = -62; i = 20; while (x < 62) { const w = 7 + rr(i) * 3; S.building(x + w / 2, 16.5, { w, d: 7, floors: 3 + Math.floor(rr(i + 3) * 3), fh: 3.1, wall: WALL[(i * 3) % 8], roof: ROOF[i % 4], win: "#ffe9a0", rot: Math.PI, shutter: "#2f6a4a" }); x += w + 0.3; i++; }
  for (let k = -56; k < 60; k += 11) { const tx = k + 6.5; if (tx > -20 && tx < 28) continue; S.tree(tx, 0.2, { s: 1.15, col: ["#4f9a58", "#5aa86a", "#43905a"][Math.abs(k) % 3] }); }
  for (let k = -56; k < 60; k += 11) { const lx = k + 1.5; if (lx > -20 && lx < 28) continue; S.lamp(lx, 1.6, { on: false }); }
  S.lamp(-20, 1.6, { on: false }); S.lamp(28, 1.6, { on: false });
  S.car(-34, 5.6, { col: "#9c2f2f" }); S.car(36, 5.6, { col: "#3a6fa8" });
  S.clouds({ n: 9, y: 34, z: -90, seed: 4, spread: 220 });
  // pazar tezgâhları (arka kaldırımda, binaların önünde)
  const stall = (cx, w, col1, goods) => {
    const g = grp(cx, 0, -2.0);
    S.counter(0, 0, { w, col: "#7a4a2a", top: "#c9b896", parent: g });
    for (const dx of [-w / 2 + 0.1, w / 2 - 0.1]) cyl(g, 0.05, 0.05, 3.4, "#5a4030", [dx, 0, -0.35], { seg: 8 });
    for (let k = 0; k < 8; k++) box(g, w / 8, 0.08, 1.6, k % 2 ? "#ffffff" : col1, [-w / 2 + (k + 0.5) * w / 8, 3.4 - 0.06 * 0, -0.2]).rotation.x = 0.28;
    goods(g, w);
    return g;
  };
  const oranges = (g, w) => { for (let k = 0; k < 10; k++) ball(g, 0.13, ["#f08a1e", "#e6a21e", "#c4302e"][k % 3], [-w / 2 + 0.5 + (k % 5) * 0.32, 1.28 + Math.floor(k / 5) * 0.14, -0.1 + (k % 2) * 0.12]); };
  const jars = (g, w) => { for (let k = 0; k < 6; k++) cyl(g, 0.13, 0.13, 0.32, ["#c4302e", "#e8a23a", "#7a4a2a"][k % 3], [-w / 2 + 0.5 + k * 0.4, 1.18, 0.0]); };
  stall(-8, 4.6, "#c4302e", oranges); stall(-2.6, 4.2, "#2f8a82", jars); stall(14, 5.2, "#d8962a", oranges);
  S.crate(-11.2, -1.0, 1, 0.2); S.crate(-11.2, -1.0, 0.8, 0.5).position.y = 0.9; S.barrel(17.4, -1.1, 1); S.sack(-5.4, -1.0, 1); S.sack(-5.0, -0.7, 0.8);
  // yılbaşı ağaçları standı (Rıza Amca): sıra çam ağaçları
  const stand = grp(7.2, 0, -2.2);
  S.counter(0, 0, { w: 3.6, col: "#7a4a2a", top: "#c9b896", parent: stand });
  [[4.2, 0.9], [5.3, 1.05], [6.4, 1.2], [8.4, 1.05], [9.6, 0.95]].forEach(([tx, sc], k) => S.tree(tx, -2.75, { type: "pine", s: sc * 0.8, col: ["#2f6f46", "#3a7a4e", "#2a6a42"][k % 3] }));
  sign(null, "YILBAŞI AĞAÇLARI", 3.6, 0.7, [7.2, 3.4, -2.5], "#8a2f2e", "#fff6dc");
  // flama
  for (let k = -16; k <= 22; k += 1.1) { const f = cone(null, 0.28, 0.5, ["#d8222e", "#2f6fd0", "#f2c14e", "#3fa35a"][Math.abs(Math.round(k)) % 4], [k, 5.6 - 0.35 * Math.sin((k + 16) / 38 * 3.14159), -2.3], 3); f.rotation.x = Math.PI; }
  // gerçek ağaç (büyük)
  R.tree = grp(0, -50, 0);
  cyl(R.tree, 0.22, 0.28, 0.7, "#6b4428", [0, 0, 0], { seg: 10 });
  [[1.9, 1.5, 0.6], [1.55, 1.4, 1.5], [1.2, 1.3, 2.4]].forEach(([r, h, y], k) => cone(R.tree, r, h, ["#2f6f46", "#2a6a42", "#357a4e"][k], [0, y + h / 2, 0], 14));
  R.top = grp(0, 3.45, 0, R.tree); cone(R.top, 0.85, 1.3, "#3a8456", [0, 0.65, 0], 14); R.starTop = grp(0, 1.4, 0, R.top);
  const star = (p, s = 1) => { const a = cone(p, 0.2 * s, 0.12 * s, "#ffd34d", [0, 0, 0], 5); const b = cone(p, 0.2 * s, 0.12 * s, "#ffd34d", [0, 0, 0], 5); b.rotation.x = Math.PI; return a; };
  star(R.starTop, 1.4);
  R.tballs = []; for (let k = 0; k < 9; k++) { const a = k * 2.2, lv = k % 3; R.tballs.push(ball(R.tree, 0.15, BALL[k % 6], [Math.cos(a) * (1.5 - lv * 0.4) * 0.95, 0.9 + lv * 0.9 + (k % 2) * 0.2, 0.9 - lv * 0.2 + Math.sin(a) * 0.2])); }
  // uçan yıldız
  R.star = grp(0, -50, 0); star(R.star, 1.3);
  // kutu (Nermin Teyze'nin süs kutusu)
  R.obox = grp(0, -50, 0); box(R.obox, 0.9, 0.55, 0.6, "#b0763a", [0, 0, 0]); box(R.obox, 0.94, 0.06, 0.64, "#8a5a2a", [0, 0.55, 0]);
  // yuvarlanan toplar
  R.rb = BALL.map((c) => ball(null, 0.3, c, [0, -50, 0]));
  // kâğıt zincir bantları
  R.chain = []; for (let k = 0; k < 7; k++) R.chain.push(box(null, 1.1, 0.1, 0.04, BALL[k % 6], [0, -50, 0]));

  // ================= SALON (x=300) =================
  const x0 = SX.salon;
  S.room({ w: 22, d: 8, h: 4.7, x: x0, z: 0.4, wall: T.wallpaper("#efe0c0", "#e6d0a0", "stripe"), floor: T.planks("#a87444"), ceiling: true, window: false, door: false });
  S.window(x0 + 5.2, 1.3, -3.55, { w: 2.2, h: 1.7 });
  S.window(x0 - 3.6, 1.3, -3.55, { w: 1.6, h: 1.7 });
  // perdeler
  for (const cx of [x0 + 3.6, x0 + 6.8, x0 - 4.6, x0 - 2.6]) box(null, 0.5, 2.7, 0.12, "#a8343e", [cx, 0.6, -3.42]);
  box(null, 4.2, 0.1, 0.12, "#4a3a2a", [x0 + 5.2, 3.4, -3.42]); box(null, 3.4, 0.1, 0.12, "#4a3a2a", [x0 - 3.6, 3.4, -3.42]);
  box(null, 0.12, 2.9, 1.6, "#f4efe4", [x0 - 10.9, 0, 1.0]); box(null, 0.14, 2.7, 1.35, "#7a4a2a", [x0 - 10.88, 0, 1.0]); ball(null, 0.07, "#e8c45a", [x0 - 10.78, 1.2, 1.5]);
  S.shelf(x0 + 9.6, -3.0, { rot: 0, seed: 2 }); S.shelf(x0 - 7.2, -3.1, { rot: 0, seed: 6 });
  S.frame(x0 + 1.2, 2.6, -3.5, { w: 1.5, h: 1.05, kind: "landscape" }); S.frame(x0 + 8.0, 3.0, -3.5, { w: 1.0, h: 1.3, kind: "portrait" }); S.frame(x0 - 5.8, 2.9, -3.5, { w: 1.2, h: 0.9, kind: "landscape" });
  S.rug(x0 + 1.4, 0.2, 9, 5.2, "#9c3a3a");
  // koltuk + sehpa
  { const g = grp(x0 + 7.6, 0, -1.6); box(g, 3.0, 0.7, 1.1, "#3f6a8a", [0, 0.0, 0]); box(g, 3.0, 1.2, 0.3, "#3f6a8a", [0, 0.2, -0.45]); for (const d of [-1.6, 1.6]) box(g, 0.3, 1.0, 1.15, "#35607e", [d, 0.0, 0]); for (const d of [-0.8, 0.8]) box(g, 1.1, 0.25, 0.9, "#4a7ea0", [d, 0.7, 0.05]); }
  S.table(x0 + 6.8, 0.6, { w: 1.5, d: 0.9, h: 0.55, col: "#7a4a2a" });
  S.table(x0 - 6.0, -2.4, { w: 1.4, d: 0.7, h: 0.8, col: "#7a4a2a" });
  // saksı bitkisi
  for (const [px, pz] of [[x0 - 8.6, -2.6], [x0 + 9.8, 0.8]]) { cyl(null, 0.35, 0.28, 0.6, "#a8604a", [px, 0, pz]); for (let k = 0; k < 6; k++) { const l = ball(null, 0.4, "#3f8a4a", [px + Math.cos(k) * 0.28, 1.0 + (k % 3) * 0.25, pz + Math.sin(k) * 0.28], [0.7, 1.2, 0.7]); } }
  E.hangLamp = S.hangLamp; S.hangLamp(x0 + 1.0, 4.5, -0.4, { col: "#c4553f", i: 5 });
  // liste kâğıdı
  box(null, 1.9, 2.0, 0.05, "#fffdf0", [x0 - 6.0, 2.2, -3.44]); box(null, 1.94, 0.18, 0.06, "#c4302e", [x0 - 6.0, 3.16, -3.43]);
  R.l0 = sign(null, "LİSTE", 1.5, 0.36, [x0 - 6.0, 2.9, -3.4], "#fffdf0", "#c4302e");
  R.l1 = sign(null, "• AĞAÇ", 1.4, 0.32, [x0 - 6.0, 2.45, -3.4], "#fffdf0", "#2b2633");
  R.l2 = sign(null, "• SÜS", 1.4, 0.32, [x0 - 6.0, 2.05, -3.4], "#fffdf0", "#2b2633");
  R.l3 = sign(null, "• YILDIZ", 1.4, 0.32, [x0 - 6.0, 1.65, -3.4], "#fffdf0", "#2b2633");
  Object.entries(SPEC).forEach(([id, s]) => E.actor(id, s));
}

const SHOTS = [
  [0, "street", "med", 0], [3.2, "street", "wide", 2], [6.6, "street", "wide", 2], [9.2, "street", "med", 0], [12.2, "street", "close", 0], [14.3, "street", "wide", 0],
  [16.5, "salon", "wide", 0], [20, "salon", "med", 1], [22.1, "salon", "close", 0], [23.9, "salon", "med", -5], [27.9, "salon", "wide", -3],
  [28.2, "street", "med", 4], [30.4, "street", "wide", 6], [33.0, "street", "close", 5], [36.4, "street", "close", 6.6], [39.4, "street", "med", 6.5], [43.4, "street", "wide", 7], [46.0, "street", "med", 6], [47.8, "street", "wide", 0], [50.3, "street", "med", -3], [53.5, "street", "wide", -8],
  [56.4, "salon", "wide", -6], [58.4, "salon", "med", -8], [62.0, "salon", "wide", -5], [64.6, "salon", "wide", 0], [66.2, "salon", "med", 0], [69.5, "salon", "close", 1],
  [72.7, "salon", "wide", -3], [76.5, "salon", "med", 0], [83.4, "salon", "med", 0], [86.0, "salon", "wide", -4], [90.4, "salon", "wide", -3], [95.0, "street", "wide", -4], [99.5, "salon", "med", -3], [101.8, "salon", "wide", 0],
  [103.0, "salon", "med", 0], [106.0, "salon", "close", 1], [109.0, "salon", "close", 1], [111.2, "salon", "med", 1], [115.0, "salon", "wide", 0],
  [117.3, "salon", "wide", 0], [119.0, "salon", "med", 1], [122.7, "salon", "close", 2], [124.8, "salon", "wide", 0], [128.5, "salon", "med", 1], [130.4, "salon", "wide", 1], [132.0, "salon", "med", 0],
  [137.6, "salon", "wide", -3], [142.0, "salon", "med", -5], [147.0, "salon", "wide", -5], [150.5, "salon", "med", -3], [152.6, "salon", "med", 0], [156.7, "street", "med", 2], [160, "street", "wide", 2],
];
const CHAPTER = [[16.7, "LİSTE"], [28.2, "PAZAR"], [56.5, "KAPI"], [72.8, "SÜSLER"], [103.0, "ZİNCİR"], [117.4, "YILDIZ"]];

export function frame(f, E) {
  const t = f / FPS; let i = SHOTS.length - 1; while (i > 0 && SHOTS[i][0] > t) i--;
  const [t0, set, pre, fx0] = SHOTS[i], t1 = i + 1 < SHOTS.length ? SHOTS[i + 1][0] : meta.frames / FPS, p = ease((t - t0) / (t1 - t0));
  const x = SX[set], A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const SC = set === "salon" ? 1.2 : 1.45;
  const act = (id, dx, z, o = {}, y = 0, extra = {}) => A.push({ id, pos: [x + dx, y, z], scale: SC, st: st(o.seed || id.length + 1, o), ...extra });
  const alt = (a, b, hz = 3) => (Math.floor(t * hz) % 2 ? a : b);
  const fx = (kind, dx, y, z, size, at, dur = 1.0, opt) => { if (t >= at && t < at + dur) FX.push({ kind, pos: [x + dx, y, z], size, t: (t - at) / dur, ...(opt ? { opt } : {}) }); };
  const loop = (kind, dx, y, z, size) => FX.push({ kind, pos: [x + dx, y, z], size, t: (t % 1.2) / 1.2 });
  const walkO = (a, b) => (t >= a && t < b ? { legs: "walk", phase: (t * 1.7) % 1 } : { legs: "stand" });
  const mv = (from, to, a, b) => from + (to - from) * sp(t, a, b);
  const x0 = SX.salon;
  const hide = (m) => { m.position.y = -50; };
  hide(R.tree); hide(R.star); hide(R.obox); R.rb.forEach(hide); R.chain.forEach(hide);
  R.l1.visible = t >= 25.5; R.l2.visible = t >= 26.2; R.l3.visible = t >= 27.0;
  R.tballs.forEach((b, k) => (b.visible = t >= 100 + k * 0.2 && t < 1e9));
  R.top.rotation.z = 0; R.tree.scale.setScalar(1); R.tree.rotation.set(0, 0, 0);
  const treeAt = (tx, ty, tz, sc = 1) => { R.tree.position.set(tx, ty, tz); R.tree.scale.setScalar(sc); };

  // ======== GİRİŞ + KANCA (sokak) ========
  if (t < 16.5) {
    act("tahsin", mv(-1.5, 0, 0, 1.5), -0.2, { seed: 1, face: t < 6.6 ? "happy" : t < 12 ? "grin" : "shock", arms: t < 4.2 ? alt("wave", "hang", 2.4) : t < 6.6 ? "present" : alt("cheer", "hang", 1.5), look: 0.4, ...walkO(0, 1.5) });
    if (t >= 6.8 && t < 14.5) { const k = lin(t, 6.8, 14.5); treeAt(x + 14 - 30 * k, 0, 0.4, 0.7); R.tree.rotation.z = 0.03 * Math.sin(t * 7); act("riza", 14 - 30 * k + 0.2, -0.9, { seed: 6, face: "determined", arms: "up", legs: "walk", phase: (t * 1.9) % 1, look: 0.3 }); }
    fx("burst", 2.2, 3.5, -0.6, 1.3, 7.0, 1.8, { text: "YÜRÜYEN AĞAÇ", size: 52 });
    fx("burst", -2.4, 3.5, -0.6, 1.3, 9.6, 1.8, { text: "SÜS TOPLARI", size: 56 });
    fx("burst", 2.4, 3.5, -0.6, 1.3, 11.8, 2.0, { text: "YANLIŞ YILDIZ", size: 50 });
  }
  // ======== LİSTE (salon) ========
  if (t >= 16.5 && t < 28.2) {
    const dx = t < 20 ? mv(-8, 0, 16.5, 19.4) : mv(0, -6.0, 23.9, 27.9);
    act("tahsin", dx, -1.0, { seed: 1, face: t < 22.1 ? "happy" : t < 23.9 ? "shock" : "determined", arms: t < 22.1 ? "hang" : t < 23.9 ? "up" : alt("point", "hang", 3), look: 0.5, ...(t < 19.4 || t >= 23.9 ? walkO(0, 1e9) : { legs: "stand" }) });
    if (t >= 22.1 && t < 24) { fx("burst", 0, 4.1, -0.8, 1.0, 22.1, 1.8, { text: "AĞAÇ YOK!", size: 70 }); loop("question", 1.2, 3.9, -0.8, 0.6); }
  }
  // ======== PAZAR (sokak) ========
  if (t >= 28.0 && t < 56.4) {
    const tw = lin(t, 47.8, 55.8);
    // Rıza Amca tezgâh arkasında; ağaç yürüyünce ağacın arkasında
    if (t < 47.8) act("riza", 7.2, -2.7, { seed: 6, face: t < 36.7 ? "happy" : t < 39.4 ? "laugh" : "grin", arms: t < 33 ? "wave" : t < 36.7 ? "hang" : "present", look: -0.4 });
    else act("riza", 7.0 - 24 * tw, -1.0, { seed: 6, face: "determined", arms: "up", legs: "walk", phase: (t * 2.0) % 1, look: -0.3 });
    // Tahsin
    if (t < 46.0) act("tahsin", mv(-3, 3.8, 28.2, 30.4), -0.3, { seed: 1, face: t < 33 ? "happy" : t < 35.8 ? "think" : t < 39.4 ? "wow" : "shock", arms: t < 33.7 ? "hang" : t < 35.1 ? "chin" : "shock" === 0 ? "hang" : "up", look: 0.5, ...walkO(28.2, 30.4) });
    else if (t < 47.8) act("tahsin", 4.4, -0.4, { seed: 1, face: "wow", arms: "hold", look: 0.3 });
    else act("tahsin", 6.0 - 24 * tw - 1.2, -0.1, { seed: 1, face: t < 54 ? "shock" : "scared", arms: "hold", sweat: t > 50, look: 0.2 }, 0.5);
    // ağaç
    if (t >= 40 && t < 43.5) { const k = sp(t, 41.5, 43.4); treeAt(x + 9.8, 0, -0.3, 0.2 + 0.8 * k); if (t < 41.5) hide(R.tree); }
    else if (t >= 43.5 && t < 47.8) treeAt(x + 9.8, 0, -0.3, 1);
    else if (t >= 47.8) { treeAt(x + 7.0 - 24 * tw + 0.1, 0, -0.5, 0.95); R.tree.rotation.z = 0.025 * Math.sin(t * 6); }
    if (t >= 33.7 && t < 35.1) fx("burst", 4.4, 4.6, -0.3, 0.9, 33.7, 1.4, { text: "KÜÇÜK?", size: 66 });
    if (t >= 36.7 && t < 38.7) fx("burst", 7.2, 4.4, -2.5, 1.0, 36.7, 2.0, { text: "EN BÜYÜĞÜ?", size: 52 });
    if (t >= 43.5 && t < 45.5) fx("stars", 9.8, 4.8, -0.3, 0.9, 43.5, 2.0);
    if (t >= 47.8 && t < 49.5) fx("burst", 3.5, 4.6, -0.3, 1.0, 47.8, 1.7, { text: "YÜRÜDÜ!", size: 70 });
    if (t >= 50.3) [0, 1, 2, 3].forEach((k) => act("n" + k, -2 - k * 4.2 + (k % 2) * 1.0, -0.6 - (k % 2) * 0.5, { seed: 30 + k, face: "shock", arms: alt("point", "up", 2), look: 0.7 }));
    if (t >= 54.1 && t < 56.1) fx("exclaim", -12, 4.6, -0.6, 0.7, 54.1, 2.0);
    if (t < 28.5) { /* geçiş */ }
  }
  // ======== KAPI (salon) ========
  if (t >= 56.4 && t < 72.7) {
    const dr = -10.0;
    let tx;
    if (t < 62.2) { tx = dr + 1.6 * (Math.sin((t - 56.4) * 5) > 0 ? 1 : 0.5) * (t < 58.5 ? 0.3 : 1); if (t >= 58.5) tx = dr + 0.2 + 0.9 * Math.abs(Math.sin((t - 58.5) * 4)) * (1 - lin(t, 58.5, 62.2)); } else tx = mv(-9.4, -5.0, 62.2, 63.5);
    if (t >= 64.8) tx = mv(-5.0, 0, 64.8, 66.2);
    treeAt(x + tx, 0, -1.0, 1);
    if (t >= 66.3 && t < 69) R.top.rotation.z = -0.7 * sp(t, 66.3, 66.9); else if (t >= 69) R.top.rotation.z = -0.7;
    const ty = t >= 62.2 && t < 63.2 ? 0 : 0;
    act("riza", tx - 0.7, -1.9, { seed: 6, face: "determined", arms: "up", sweat: true, look: 0.4 });
    act("tahsin", tx + (t < 62.2 ? -1.4 : t < 64.8 ? -1.2 : t < 66.2 ? -1.5 : 1.8) + (t >= 69 ? 0.5 : 0), -0.4, { seed: 1, face: t < 62.2 ? "nervous" : t < 64.8 ? "shock" : t < 69.6 ? "grin" : "smug", arms: t < 64.8 ? "hold" : t < 69.6 ? alt("point", "present", 1.6) : "hip", sweat: t < 62.2, look: 0.2, sq: t >= 62.2 && t < 62.8 ? -0.6 : 0 });
    if (t >= 62.2 && t < 63.6) fx("burst", -7, 3.0, -0.4, 1.3, 62.2, 1.4, { text: "PAT!", size: 110 });
    if (t >= 62.2 && t < 64) fx("dust", -7.5, 0.8, -0.2, 1.0, 62.3, 1.6);
    if (t >= 56.4 && t < 62.0) fx("burst", -9.0, 4.4, 0.2, 0.9, 56.5 + Math.floor((t - 56.4) / 1.6) * 1.6, 1.2, { text: alt("SIKIŞTI!", "İT!", 1.2), size: 56 });
    if (t >= 66.3 && t < 68.5) fx("burst", 0, 5.2, -0.6, 1.0, 66.4, 1.8, { text: "EĞRİ AĞAÇ", size: 52 });
  }
  // ======== SÜSLER (salon + sokak) ========
  if (t >= 72.7 && t < 103.0) {
    const inStreet = t >= 95.0 && t < 99.5;
    if (!inStreet) { treeAt(x + 0, 0, -1.0, 1); R.top.rotation.z = -0.7; }
    const nx = mv(-10, -2.4, 72.7, 77.0);
    if (!inStreet) {
      act("nermin", nx, -0.5, { seed: 5, face: "happy", arms: t < 77 ? "hold" : "present", look: 0.4, ...walkO(72.7, 77.0) });
      if (t >= 72.7 && t < 100) { R.obox.position.set(x + nx + 0.55, 1.1, -0.2); if (t >= 77.2) R.obox.position.set(x - 2.1 + 0.3, 1.1, -0.2); }
      act("tahsin", t < 83.6 ? -0.2 : t < 100 ? 1.2 : 0.4, -0.5, { seed: 1, face: t < 83.6 ? "happy" : t < 86.1 ? "grin" : t < 95 ? "shock" : "sad", arms: t < 83.6 ? "present" : t < 86.1 ? "hold" : "up", look: -0.3 });
    }
    // toplar
    const rolls = [[86.1, 88.6, 0], [90.6, 92.4, 1], [93.5, 95.0, 2]];
    rolls.forEach(([a, b, k]) => { if (t >= a && t < b) { const q = sp(t, a, b); R.rb[k].position.set(x + 1.0 - 10.5 * q, 0.3, 0.2 + k * 0.2); R.rb[k].rotation.z = q * 20; } });
    // süs kutusu görünürlüğü ve top gösterimi
    if (t >= 78.8 && t < 86.1) [78.8, 80.6, 81.9].forEach((a, k) => { if (t >= a) R.rb[k].position.set(x + nx0(t) + 0.2 + k * 0.5 - 0.6, 1.5, -0.2); });
    function nx0() { return -2.4; }
    if (t >= 83.6 && t < 86.1) R.rb[0].position.set(x + 1.0, 2.6, -0.9);
    if (t >= 86.1 && t < 88.6) { /* top yuvarlanıyor */ }
    if (!inStreet && t >= 86.1 && t < 88.1) fx("burst", 1.0, 4.4, -0.6, 0.9, 86.1, 1.4, { text: "?!", size: 100 });
    if (!inStreet && t >= 90.6 && t < 92) fx("burst", 0, 4.4, -0.6, 0.9, 90.6, 1.4, { text: "YİNE!", size: 80 });
    // sokak
    if (inStreet) {
      for (let k = 0; k < 6; k++) { const q = lin(t, 95.0 + k * 0.1, 99.4); R.rb[k].position.set(x + 8 - 20 * q, 0.3, 0.8 + (k % 3) * 0.5); R.rb[k].rotation.z = q * 40; }
      for (let k = 0; k < 6; k++) { const q = lin(t, 95.4, 99.4), px = 12 - 20 * q + k * 1.0 - 3; act(k === 0 ? "halil" : "n" + (k - 1), px, -0.2 - (k % 3) * 0.45, { seed: 20 + k, face: k % 2 ? "laugh" : "grin", arms: "cheer", legs: "run", phase: (t * 2.5 + k * 0.17) % 1, look: -0.6 }); }
      if (t >= 97.6 && t < 99.2) fx("burst", -4, 4.0, -0.4, 1.0, 97.6, 1.6, { text: "SİMİT?!", size: 60 });
    }
    // geri dönüş
    if (t >= 99.5) { for (let k = 0; k < 6; k++) { const a = 99.5 + k * 0.15, q = sp(t, a, a + 1.2); R.rb[k].position.set(x - 9 + (-4 + k * 1.6 + 9) * q, 0.3, 0.9 - (k % 2) * 0.4); } act("halil", mv(-10, 2.6, 99.5, 101.0), -0.5, { seed: 7, face: "happy", arms: "cheer", legs: "walk", phase: (t * 1.8) % 1, look: -0.4 }); if (t >= 101.1) fx("stars", 0, 4.6, -0.5, 0.9, 101.1, 1.9); }
  }
  // ======== ZİNCİR (salon) ========
  if (t >= 103.0 && t < 117.3) {
    treeAt(x, 0, -1.0, 1); R.top.rotation.z = -0.7;
    const wrapped = t >= 106.3;
    const tx = t < 111.3 ? 0.6 : 0.6;
    act("tahsin", tx, -0.4, { seed: 1, face: t < 106.3 ? "grin" : t < 109.2 ? "wow" : t < 111.3 ? "scared" : "sad", arms: t < 106.3 ? "present" : t < 109.2 ? "wave" : "hang", look: -0.2, sq: wrapped ? Math.sin(t * 6) * 0.15 : 0 });
    if (wrapped) R.chain.forEach((m, k) => { const q = Math.min(1, (t - 106.3) / 3.0), sh = lin(t, 106.3 + k * 0.3, 106.3 + k * 0.3 + 0.5); if (sh > 0) { m.position.set(x + tx + (k % 2 ? 0.1 : -0.1), 0.55 + k * 0.28, -0.1); m.rotation.z = (k % 2 ? 0.5 : -0.5); m.scale.set(1.25, 1, 1); } });
    act("nermin", t < 111.3 ? mv(-8, -2.0, 103.4, 106.0) : -2.0, -0.4, { seed: 5, face: t < 109 ? "happy" : "laugh", arms: t < 111.3 ? "present" : alt("point", "present", 2), look: 0.3, ...walkO(103.4, 106.0) });
    if (t >= 111.3) act("riza", mv(7, 2.2, 111.3, 113.0), -0.4, { seed: 6, face: t < 115.3 ? "nervous" : "shock", arms: "hang", look: -0.4, ...walkO(111.3, 113.0) });
    if (t >= 105.5 && t < 106.5) fx("burst", 0.6, 4.2, -0.4, 0.9, 105.5, 1.2, { text: "KOLAY İŞ!", size: 58 });
    if (t >= 115.3 && t < 117.3) fx("burst", 1.4, 4.2, -0.4, 1.0, 115.3, 2.0, { text: "YAPIŞTI!", size: 60 });
  }
  // ======== YILDIZ (salon) ========
  if (t >= 117.3 && t < 137.8) {
    treeAt(x, 0, -1.0, 1);
    const bend = t < 119 ? -0.7 : t < 122.9 ? -0.7 + 0.7 * sp(t, 119, 121) - 0.0 : 0;
    let tz = t < 122.9 ? bend : (t < 125.3 ? 0.5 : 0.35 * Math.sin((t - 125.3) * 14) * Math.exp(-(t - 125.3) * 1.4));
    R.top.rotation.z = t < 117.3 ? -0.7 : tz;
    // yıldız: önce Tahsin'in elinde, sonra uçar, sonra kafasında
    const tx = 1.4;
    if (t < 122.9) R.star.position.set(x + tx + 0.5, 2.0 + 0.2 * Math.sin(t * 3), -0.2);
    else if (t < 126.6) { const q = (t - 122.9) / 3.7; R.star.position.set(x + tx + 0.5 - 1.0 * q, 2.0 + 5.2 * Math.sin(Math.PI * Math.min(1, q * 1.0)) * (1 - q * 0.0) + 0.0, -0.2); R.star.rotation.z = q * 18; }
    else { R.star.position.set(x + tx - 0.3, 3.02, -0.35); R.star.rotation.z = 0; }
    act("tahsin", tx, -0.4, { seed: 1, face: t < 122.9 ? "determined" : t < 126.6 ? "shock" : t < 130.4 ? "nervous" : "happy", arms: t < 122.9 ? "up" : "hang", look: -0.2 });
    act("rıza".replace("ı", "i") === "riza" ? "riza" : "riza", 2.9, -0.5, { seed: 6, face: t < 122.9 ? "nervous" : t < 123.4 ? "shock" : t < 130.4 ? "scared" : "happy", arms: t < 122.9 ? "hang" : "up", look: -0.4 });
    act("nermin", -2.0, -0.5, { seed: 5, face: t < 130.4 ? "wow" : t < 136.1 ? "happy" : "laugh", arms: t < 132.2 ? "hang" : "cheer", look: 0.3 });
    act("halil", 4.6, -0.8, { seed: 7, face: t < 130.4 ? "shock" : "laugh", arms: t < 132.2 ? "hang" : "cheer", look: -0.4 });
    if (t >= 122.9 && t < 124.6) fx("burst", 2.9, 4.4, -0.5, 1.0, 122.9, 1.7, { text: "HAPŞU!", size: 72 });
    if (t >= 126.6 && t < 128.4) fx("burst", 1.4, 4.7, -0.5, 1.0, 126.6, 1.8, { text: "TAK!", size: 90 });
    if (t >= 130.4 && t < 132.2) loop("question", 1.4, 4.8, -0.5, 0.6);
    if (t >= 133.8) fx("stars", -2.0, 4.6, -0.5, 0.9, 133.8, 3.0);
    if (t >= 134.5 && t < 137.8) loop("hearts", 0.2, 4.0, -0.5, 1.0);
  }
  // ======== TERS KÖŞE (salon) ========
  if (t >= 137.8 && t < 152.6) {
    const q = sp(t, 137.8, 142.0);
    const tx = -q * 9.0;
    treeAt(x + tx, 0, -1.0, 1); R.top.rotation.z = 0;
    act("riza", t < 142.0 ? tx - 0.2 : mv(tx - 0.2, tx + 1.4, 142.0, 143.4), -1.9, { seed: 6, face: t < 144.3 ? "determined" : t < 147.1 ? "grin" : "sad", arms: t < 142.0 ? "up" : t < 147.1 ? "present" : "shrug", look: 0.3, ...(t < 142 ? { legs: "walk", phase: (t * 1.9) % 1 } : { legs: "stand" }) }, 0, t >= 142.0 ? { } : {});
    act("tahsin", 1.2, -0.4, { seed: 1, face: t < 142 ? "shock" : "laugh", arms: t < 142 ? "up" : "hip", look: -0.6 });
    act("nermin", -3.2 + 0, -0.5, { seed: 5, face: t < 142 ? "shock" : "laugh", arms: t < 142 ? "up" : "cheer", look: 0.5 });
    act("halil", 3.2, -0.6, { seed: 7, face: t < 142 ? "wow" : "laugh", arms: "present", look: -0.4 });
    R.star.position.set(x + 1.2 - 0.3, 3.02, -0.35);
    if (t >= 142 && t < 144) fx("burst", tx, 4.6, -0.6, 1.2, 142.0, 2.0, { text: "RIZA AMCA?!", size: 58 });
    if (t >= 148.4 && t < 151.4) fx("burst", tx + 1.4, 4.4, -0.4, 1.2, 148.4, 3.0, { text: "ÇIKAMADIM!", size: 66 });
  }
  // ======== SORU + KAPANIŞ ========
  if (t >= 152.6) {
    if (t < 156.7) {
      treeAt(x - 8.6, 0, -1.0, 1); R.top.rotation.z = 0; R.star.position.set(x + 1.2 - 0.3, 3.02, -0.35);
      act("tahsin", 1.2, -0.7, { seed: 1, face: "think", arms: "chin", look: 0.3 }); act("nermin", -2.0, -0.9, { seed: 5, face: "happy", arms: "wave" }); act("riza", 2.9, -0.9, { seed: 6, face: "grin", arms: "wave" }); act("halil", 4.4, -1.0, { seed: 7, face: "laugh", arms: "cheer" });
      loop("question", 2.0, 4.6, -0.7, 0.7);
    } else {
      treeAt(x + 12, 0, -0.9, 0.9); R.tree.position.y = 0;
      act("tahsin", 0, -0.3, { seed: 1, face: t < 160 ? "happy" : "grin", arms: alt("wave", "cheer", 2), look: 0.4 });
      act("nermin", -2.3, -0.5, { seed: 5, face: "happy", arms: "wave" }); act("riza", 2.3, -0.5, { seed: 6, face: "grin", arms: "wave" });
      if (t >= 159.8) fx("sparkle", 0.6, 4.2, -0.3, 0.8, 159.8, 5.0);
    }
  }
  const flash = CHAPTER.some(([at]) => t >= at && t < at + 0.12) ? 0.5 : 0;

  // ---- kamera ----
  const P = { med: [[-3.2, 1.9, 5.2, 0.2, 2.1, -0.4, 50], [-2.6, 1.9, 4.5, 0.2, 2.1, -0.4, 48]], wide: [[-5.2, 1.7, 7.4, 2.4, 3.8, -2.2, 58], [-4.0, 1.7, 6.6, 2.0, 3.6, -2.2, 56]], close: [[-1.9, 1.7, 3.8, 0.1, 2.2, -0.4, 44], [-1.4, 1.8, 3.4, 0.1, 2.3, -0.4, 42]] };
  const PS = { med: [[0, 2.1, 6.0, 0, 1.7, 0, 42], [0.4, 2.1, 5.3, 0.2, 1.7, 0, 42]], wide: [[0, 2.7, 9.2, 0, 2.2, 0, 46], [0.6, 2.7, 8.4, 0.3, 2.2, 0, 46]], close: [[0, 2.0, 5.2, 0, 1.9, 0, 40], [0.4, 2.0, 4.6, 0.2, 1.9, 0, 38]] };
  const tab = set === "salon" ? PS : P; const [a, b] = tab[pre] || tab.med;
  const c = a.map((v, k) => v + (b[k] - v) * p);
  const cam = { pos: [x + fx0 + c[0], c[1], c[2]], look: [x + fx0 + c[3], c[4], c[5]], fov: c[6] };
  const light = E.DAY;

  const overlay = (g, w, h) => {
    const txt = (s, X0, Y0, size, col = "#fff", align = "center", lw = 14) => { g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; g.textAlign = align; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = lw; g.strokeStyle = "#1d1622"; if (lw) g.strokeText(s, X0, Y0); g.fillStyle = col; g.fillText(s, X0, Y0); };
    const card = (X0, Y0, W0, H0, accent) => { g.fillStyle = "rgba(29,22,34,0.92)"; g.beginPath(); g.roundRect(X0, Y0, W0, H0, 30); g.fill(); g.fillStyle = accent; g.fillRect(X0 + 30, Y0, W0 - 60, 12); };
    if (t < 6.6) { card(w / 2 - 600, 40, 1200, 250, "#ffc46a"); txt("TUHAF TAHSİN", w / 2, 128, 112, "#ffc46a", "center", 0); txt("Tahsin Yılbaşı Ağacını Süslüyor!", w / 2, 232, 60, "#fbf5ea", "center", 0); }
    const ch = CHAPTER.find(([at]) => t >= at && t < at + 2.6); if (ch) { g.font = "900 56px CizgiFont, Nunito, sans-serif"; const W0 = g.measureText(ch[1]).width + 80; card(50, 46, W0, 106, "#e8562e"); txt(ch[1], 90, 104, 56, "#fbf5ea", "left", 0); }
    if (t >= 152.6 && t < 156.7) { card(w / 2 - 640, 60, 1280, 260, "#ffc46a"); txt("Sen olsan yılbaşı ağacına", w / 2, 140, 74, "#fbf5ea", "center", 0); txt("ne asardın?", w / 2, 236, 86, "#ffc46a", "center", 0); if (t >= 154.5) txt("Yorumlara yaz!", w / 2, 390, 70, "#7ee29a"); }
    if (t >= 156.7) { card(w / 2 - 620, 46, 1240, 250, "#e8562e"); txt("YARIN · 16.00", w / 2, 128, 76, "#fbf5ea", "center", 0); txt("Tahsin Kardan Adam Yapıyor!", w / 2, 222, 66, "#ffc46a", "center", 0); if (t >= 161.5) txt("Abone ol!", w / 2, 380, 76, "#7ee29a"); }
    const s = SUBS.find(([a, b]) => t >= a && t < b);
    if (s) { let size = 58; g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; while (g.measureText(s[2]).width > w - 160 && size > 36) { size -= 2; g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; } txt(s[2], w / 2, h - 80, size); }
  };
  return { cam, light, flash, dof: { focus: Math.max(3, Math.hypot(cam.pos[0] - cam.look[0], cam.pos[2] - cam.look[2])), amount: 0.5 }, actors: A, fx: FX, overlay };
}
