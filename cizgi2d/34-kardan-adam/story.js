// Tuhaf Tahsin · Tahsin Kardan Adam Yapıyor! (16:9, 20 fps) — karlı park, çubuk adam Tahsin. Zamanlar saniye.
import { TAHSIN } from "./tahsin.js";
import { SUBS } from "./subs.js";
const FPS = 20;
export const meta = { fps: FPS, frames: Math.round(174.2 * FPS), captions: false };

const ST = (o) => ({ ...o, custom: "tahsin", stick: true, skin: "#ffffff", shoes: "#241f2b" });
const SPEC = {
  tahsin: ST(TAHSIN),
  tsnow: ST({ ...TAHSIN, hairCol: "#f4f8fc", shirt: "#f4f8fc", jacket: "#f4f8fc", pants: "#e6edf5", shoes: "#f0f4f8" }),
  nermin: ST({ shirt: "#f2c14e", dress: "#e0668f", hair: "bun", hairCol: "#9a9aa6", glasses: true, seed: 5 }),
  riza: ST({ shirt: "#7a5ab0", pants: "#3a3a44", hair: "short", hairCol: "#8a8a92", moustache: "#6a6a72", hat: "cap", hatCol: "#3f8ad0", seed: 6 }),
  halil: ST({ shirt: "#ffffff", pants: "#3a3a44", hair: "short", hairCol: "#3a2a20", hat: "chef", moustache: "#3a2a20", apron: "#f4f4f0", seed: 7 }),
};
[["#3f8ad0", "short"], ["#57a860", "bun"], ["#c4302e", "spiky"], ["#a05ab8", "tuft"], ["#2f8a9a", "short"], ["#e87a9a", "bun"]].forEach(([c, h], i) => (SPEC["n" + i] = ST({ shirt: c, pants: "#3a3a44", hair: h, hairCol: i % 2 ? "#6b3a1a" : "#1d1622", seed: 30 + i })));

const SX = { park: 0, ev: 300 };
const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const sp = (t, a, b) => ease((t - a) / (b - a));
const lin = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
const R = {};
const XB = 8.2; // kardan adamın yeri
const RB = 1.8; // gövde yarıçapı
const RH = 1.2; // kafa yarıçapı
const T_STOP = 62.0;

// kartopunun x'i ve yarıçapı
const ballX = (t) => (t < 50.3 ? -15 + 19 * lin(t, 38.1, 50.3) : 4.0 + (XB - 4.0) * lin(t, 50.3, T_STOP));
const ballR = (t) => 0.35 + 0.55 * lin(t, 38.1, 43.5) + 0.4 * lin(t, 43.5, 47.9) + 0.5 * lin(t, 47.9, 56.5);

export function build(E) {
  const { T, S } = E;
  const M = (c, o) => E.mat(c, o);
  const grp = (x, y = 0, z = 0, p = null) => E.group(p, [x, y, z]);
  const box = (p, w, h, d, c, pos) => E.box(w, h, d, typeof c === "string" ? M(c) : c, pos, p ? { parent: p } : {});
  const cyl = (p, rt, rb, h, c, pos, o = {}) => E.cyl(rt, rb, h, typeof c === "string" ? M(c) : c, pos, { seg: 20, ...o, ...(p ? { parent: p } : {}) });
  const ball = (p, r, c, pos, scale) => E.sphere(r, typeof c === "string" ? M(c) : c, pos, { seg: 20, ...(scale ? { scale } : {}), ...(p ? { parent: p } : {}) });
  const cone = (p, r, h, c, pos, seg = 12) => E.cone(r, h, M(c), pos, { seg, ...(p ? { parent: p } : {}) });
  const sign = (p, txt, w, h, pos, bg = "#2b2633", fg = "#ffffff") => { const m = E.label(T.sign(txt, { bg, fg, w: 1024, h: Math.round(1024 * h / w), size: Math.round(660 * h / w) }), w, h, pos); if (p) p.add(m); return m; };
  const SNOW = "#f4f8fc";
  const DAY = { ...E.X.LIGHTS.day, sunI: 1.5, hemiI: 1.6, amb: 0.7, card: "#ffffff", sat: 1.1, con: 1.04, vig: 0.2, fog: "#dbe7f3", fogNear: 60, fogFar: 230, sky: "#cfe0ee", ground: "#f0f4f8" };
  E.DAY = DAY;

  // ================= KARLI PARK (x=0) =================
  box(null, 160, 0.3, 40, M(SNOW, { map: T.sand ? T.sand("#f2f6fb") : null }), [0, -0.3, 2]);
  box(null, 160, 0.05, 14, SNOW, [0, 0.0, 1.0]);
  // yürüyüş yolu (hafif gri)
  box(null, 160, 0.06, 3, "#dfe6ee", [0, 0.01, 2.2]);
  const WALL = ["#e8d2a8", "#d9a07a", "#b9c9a6", "#e2b8b0", "#c8d4e6", "#e9dc9a", "#c9876a", "#a9c5b8"];
  const rr = (n) => Math.abs(Math.sin(n * 91.7) * 1000) % 1;
  let bx = -62, bi = 0;
  while (bx < 62) { const w = 6.5 + rr(bi) * 3.5, fl = 3 + Math.floor(rr(bi + 9) * 3); S.building(bx + w / 2, -11.5, { w, d: 7, floors: fl, fh: 3.1, wall: WALL[bi % 8], roof: "#f2f6fb", win: bi % 3 === 0 ? "#8fb4e8" : "#ffe9a0", shutter: ["#1f6f8a", "#8a2f2e", "#2f6a4a", "#b8822e"][bi % 4], chimney: bi % 2 === 0 }); bx += w + 0.2; bi++; }
  for (let k = -56; k < 60; k += 9) { const tx = k + 3; S.tree(tx, -5.6 - (Math.abs(k) % 3), { type: Math.abs(k) % 2 ? "pine" : "round", s: 1.2, col: Math.abs(k) % 2 ? "#4a7d62" : "#e7eef0" }); }
  for (let k = -56; k < 60; k += 12) S.lamp(k + 1.5, -3.2, { on: false });
  S.fence(-60, 60, -7.8, { col: "#ffffff" });
  S.bench(-6.5, -2.0, 0);
  S.bench(XB + 2.9, 0.2, 0);
  S.bench(-18, -2.0, 0);
  S.car(XB + 3.8, -5.0, { col: "#e8eef4" });
  S.clouds({ n: 9, y: 34, z: -90, seed: 4, spread: 220 });
  [[-12, -4.6], [18, -4.6], [26, -3.2], [-24, -3.4]].forEach(([sx, sz]) => S.bush(sx, sz, 1.1, "#e6eef2"));

  // kartopu / gövde / kafa
  R.ball = ball(null, 1, SNOW, [0, -50, 0]);
  R.body = ball(null, RB, SNOW, [0, -50, 0]);
  R.head = ball(null, RH, SNOW, [0, -50, 0]);
  R.hat = grp(0, -50, 0); cyl(R.hat, 0.55, 0.45, 0.7, "#7a8aa0", [0, 0, 0], { seg: 16 }); cyl(R.hat, 0.7, 0.7, 0.08, "#7a8aa0", [0, 0.68, 0], { seg: 16 });
  // karlı Tahsin için kova (Rıza'nın kovası)
  R.bucket = grp(0, -50, 0); cyl(R.bucket, 0.5, 0.36, 0.7, "#3f8ad0", [0, 0, 0], { seg: 18 }); cyl(R.bucket, 0.55, 0.55, 0.06, "#2a6aa8", [0, 0.68, 0], { seg: 18 });
  // yürüyüşteki "yeşil" havuç: Nermin'in çantası + havuç
  R.bag = grp(0, -50, 0); box(R.bag, 0.9, 0.7, 0.45, "#a05a3a", [0, 0, 0]); box(R.bag, 0.95, 0.12, 0.5, "#7a3f28", [0, 0.7, 0]);
  R.bagCarrot = grp(0, -50, 0); { const c = cone(R.bagCarrot, 0.14, 1.0, "#f08a1e", [0, 0, 0], 10); c.rotation.z = Math.PI; c.position.y = 0.5; box(R.bagCarrot, 0.06, 0.2, 0.06, "#4aa860", [0, 1.1, 0]); }
  R.carrot = grp(0, -50, 0); { const c = cone(R.carrot, 0.16, 0.95, "#f08a1e", [0, 0, 0], 10); c.rotation.x = Math.PI / 2; c.position.z = 0.48; }
  // yutulan eşyalar
  R.shawl = grp(0, -50, 0); box(R.shawl, 1.3, 0.28, 0.16, "#d8222e", [0, 0, 0]); box(R.shawl, 0.25, 0.6, 0.14, "#d8222e", [0.5, -0.3, 0]);
  R.cap = grp(0, -50, 0); box(R.cap, 0.8, 0.3, 0.7, "#3f8ad0", [0, 0, 0]); box(R.cap, 0.6, 0.08, 0.5, "#2a6aa8", [0.5, -0.1, 0.1]);
  R.tray = grp(0, -50, 0); cyl(R.tray, 0.95, 0.95, 0.07, "#b8c0c8", [0, 0, 0], { seg: 24 }); for (let k = 0; k < 4; k++) { const s = ball(R.tray, 0.2, "#e3a23a", [-0.5 + k * 0.33, 0.12, 0], [1, 0.8, 1]); }
  R.oranges = []; for (let k = 0; k < 5; k++) R.oranges.push(ball(null, 0.28, "#f08a1e", [0, -50, 0]));
  R.sun = ball(null, 2.4, M("#fff2a8", { emissive: "#ffd34d" }), [0, -50, 0]);
  R.puffs = []; for (let k = 0; k < 16; k++) R.puffs.push(ball(null, 0.28 + (k % 4) * 0.08, SNOW, [0, -50, 0]));
  R.puddle = cyl(null, 1, 1, 0.1, M("#e4eef8"), [0, -50, 0], { seg: 28 });
  R.flakes = []; for (let k = 0; k < 70; k++) R.flakes.push(ball(null, 0.07, "#ffffff", [0, -50, 0]));

  // ================= EV (x=300) =================
  const x0 = SX.ev;
  S.room({ w: 22, d: 8, h: 4.7, x: x0, z: 0.4, wall: T.wallpaper("#efe0c0", "#e6d0a0", "stripe"), floor: T.planks("#a87444"), ceiling: true, window: false, door: false });
  S.window(x0 + 2.0, 1.3, -3.55, { w: 3.0, h: 2.0 });
  box(null, 2.7, 1.8, 0.04, M("#f4f8fc"), [x0 + 2.0, 1.35, -3.58]);
  R.curL = box(null, 1.0, 3.0, 0.12, "#a8343e", [x0 + 1.05, 0.6, -3.35]); R.curR = box(null, 1.0, 3.0, 0.12, "#a8343e", [x0 + 2.95, 0.6, -3.35]);
  box(null, 4.2, 0.1, 0.12, "#4a3a2a", [x0 + 2.0, 3.6, -3.35]);
  S.shelf(x0 + 9.6, -3.0, { rot: 0, seed: 2 }); S.shelf(x0 - 7.2, -3.1, { rot: 0, seed: 6 });
  S.frame(x0 - 3.0, 2.8, -3.5, { w: 1.5, h: 1.05, kind: "landscape" }); S.frame(x0 + 7.0, 3.0, -3.5, { w: 1.0, h: 1.3, kind: "portrait" });
  S.rug(x0 + 1.4, 0.2, 9, 5.2, "#3f6a8a");
  { const g = grp(x0 + 7.6, 0, -1.6); box(g, 3.0, 0.7, 1.1, "#9c3a3a", [0, 0.0, 0]); box(g, 3.0, 1.2, 0.3, "#9c3a3a", [0, 0.2, -0.45]); for (const d of [-1.6, 1.6]) box(g, 0.3, 1.0, 1.15, "#8a3030", [d, 0.0, 0]); }
  S.table(x0 - 6.0, -2.4, { w: 1.4, d: 0.7, h: 0.8, col: "#7a4a2a" });
  for (const [px, pz] of [[x0 - 8.6, -2.6], [x0 + 9.8, 0.8]]) { cyl(null, 0.35, 0.28, 0.6, "#a8604a", [px, 0, pz]); for (let k = 0; k < 6; k++) ball(null, 0.4, "#3f8a4a", [px + Math.cos(k) * 0.28, 1.0 + (k % 3) * 0.25, pz + Math.sin(k) * 0.28], [0.7, 1.2, 0.7]); }
  S.hangLamp(x0 + 1.0, 4.5, -0.4, { col: "#c4553f", i: 5 });
  // liste kâğıdı
  box(null, 1.9, 2.0, 0.05, "#fffdf0", [x0 - 6.0, 2.2, -3.44]); box(null, 1.94, 0.18, 0.06, "#3f8ad0", [x0 - 6.0, 3.16, -3.43]);
  R.l0 = sign(null, "LİSTE", 1.5, 0.36, [x0 - 6.0, 2.9, -3.4], "#fffdf0", "#3f8ad0");
  R.l1 = sign(null, "• KARDAN ADAM", 1.7, 0.3, [x0 - 6.0, 2.45, -3.4], "#fffdf0", "#2b2633");
  R.l2 = sign(null, "• HAVUÇ", 1.7, 0.3, [x0 - 6.0, 2.05, -3.4], "#fffdf0", "#2b2633");
  R.l3 = sign(null, "• ŞAPKA", 1.7, 0.3, [x0 - 6.0, 1.65, -3.4], "#fffdf0", "#2b2633");
  // hediye (yarın kartı sahnesi)
  R.gift = grp(x0 + 4.2, 0.2, -0.6); box(R.gift, 2.6, 2.0, 2.0, "#d8222e", [0, 0, 0]); box(R.gift, 2.7, 2.05, 0.35, "#ffd34d", [0, -0.02, 0]); box(R.gift, 0.35, 2.05, 2.1, "#ffd34d", [0, -0.02, 0]); ball(R.gift, 0.4, "#ffd34d", [-0.3, 2.2, 0], [1.3, 0.7, 1]); ball(R.gift, 0.4, "#ffd34d", [0.3, 2.2, 0], [1.3, 0.7, 1]);
  R.paper = box(null, 1.1, 0.06, 0.8, "#9ad0f0", [x0 - 1.2, 0.26, 0.6]);
  R.tape = grp(x0 - 3.2, 0.2, 0.9); cyl(R.tape, 0.45, 0.45, 0.28, "#ffd34d", [0, 0, 0], { seg: 20 }); cyl(R.tape, 0.28, 0.28, 0.3, "#efe6c8", [0, -0.01, 0], { seg: 20 });
  Object.entries(SPEC).forEach(([id, s]) => E.actor(id, s));
}

const SHOTS = [
  // giriş + kanca (park)
  [0, "park", "med", 0], [3.0, "park", "wide", 1], [6.1, "park", "wide", 6], [9.4, "park", "close", 4.5], [11.9, "park", "med", 5.5], [13.9, "park", "wide", 0],
  // sabah (ev)
  [15.84, "ev", "wide", 0], [17.4, "ev", "med", 2], [19.0, "ev", "close", 1], [20.2, "ev", "med", -1], [22.4, "ev", "close", -2.5],
  // park: Tahsin koşuyor, tanışma
  [24.2, "park", "wide", -4], [25.7, "park", "med", -6], [29.0, "park", "close", -6.5], [31.64, "park", "med", -1], [34.46, "park", "med", 3.5],
  // kartopu yuvarlanıyor (takip)
  [38.14, "park", "wide", "ball"], [41.8, "park", "med", "ball"], [43.5, "park", "med", "ball"], [45.85, "park", "wide", "ball"], [47.93, "park", "wide", "ball"], [50.33, "park", "wide", 1], [53.05, "park", "wide", "ball"], [54.56, "park", "wide", "ball"], [56.48, "park", "wide", 9], [58.0, "park", "wide", "ball"], [60.4, "park", "wide", "ball"],
  [62.04, "park", "wide", 6], [64.4, "park", "wide", 3], [67.4, "park", "xwide", 4],
  // düğmeler
  [70.38, "park", "med", 3], [75.9, "park", "wide", 7], [77.2, "park", "wide", -4], [79.0, "park", "med", -7], [81.0, "park", "close", -8],
  // kafa
  [84.03, "park", "wide", 0], [88.38, "park", "med", -2], [93.6, "park", "wide", 2], [96.25, "park", "xwide", 6], [100.38, "park", "wide", 8], [103.0, "park", "med", 4],
  // Tahsin nerede
  [105.34, "park", "xwide", 3], [107.0, "park", "wide", 0], [110.14, "park", "close", 4.6], [114.94, "park", "med", 3], [120.6, "park", "close", 4.6], [124.86, "park", "med", 5],
  [127.26, "park", "close", 4.6], [128.83, "park", "wide", 2],
  // güneş / erime
  [130.75, "park", "xwide", 7], [134.75, "park", "wide", 6], [138.84, "park", "med", 6], [141.18, "park", "wide", 4], [144.22, "park", "med", 2],
  // hapşırık
  [146.52, "park", "med", 4.5], [148.75, "park", "close", 4.6], [149.05, "park", "wide", 4.6], [151.0, "park", "med", 4.6], [153.47, "park", "wide", 3], [155.13, "park", "med", 3],
  // soru + kapanış
  [158.97, "park", "med", 3], [162.68, "ev", "wide", 0], [166.0, "ev", "med", 2.5], [170.0, "ev", "wide", 1],
];
const CHAPTER = [[15.9, "SABAH"], [38.2, "KARTOPU"], [70.5, "DÜĞMELER"], [84.1, "KAFA"], [105.4, "TAHSİN NEREDE?"], [130.8, "GÜNEŞ"]];

export function frame(f, E) {
  const t = f / FPS; let i = SHOTS.length - 1; while (i > 0 && SHOTS[i][0] > t) i--;
  const [t0, set, pre, fxr] = SHOTS[i], t1 = i + 1 < SHOTS.length ? SHOTS[i + 1][0] : meta.frames / FPS, p = ease((t - t0) / (t1 - t0));
  const x = SX[set], A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const SC = set === "ev" ? 1.2 : 1.45;
  const act = (id, dx, z, o = {}, y = 0, extra = {}) => A.push({ id, pos: [x + dx, y, z], scale: SC, st: st(o.seed || id.length + 1, o), ...extra });
  const alt = (a, b, hz = 3) => (Math.floor(t * hz) % 2 ? a : b);
  const fx = (kind, dx, y, z, size, at, dur = 1.0, opt) => { if (t >= at && t < at + dur) FX.push({ kind, pos: [x + dx, y, z], size, t: (t - at) / dur, ...(opt ? { opt } : {}) }); };
  const loop = (kind, dx, y, z, size) => FX.push({ kind, pos: [x + dx, y, z], size, t: (t % 1.2) / 1.2 });
  const walkO = (a, b, hz = 1.7) => (t >= a && t < b ? { legs: "walk", phase: (t * hz) % 1 } : { legs: "stand" });
  const mv = (from, to, a, b) => from + (to - from) * sp(t, a, b);
  const x0 = SX.ev;
  const hide = (m) => { m.position.y = -50; };
  [R.ball, R.body, R.head, R.hat, R.bucket, R.bag, R.bagCarrot, R.carrot, R.shawl, R.cap, R.tray, R.sun, R.puddle].forEach(hide); R.oranges.forEach(hide); R.puffs.forEach(hide);
  R.shawl.rotation.set(0, 0, 0); R.cap.rotation.set(0, 0, 0); R.tray.rotation.set(0, 0, 0);
  R.l1.visible = t >= 21.7; R.l2.visible = t >= 22.7; R.l3.visible = t >= 23.3;
  const open = sp(t, 17.0, 18.2);
  R.curL.position.x = x0 + 1.05 - 0.6 * open; R.curR.position.x = x0 + 2.95 + 0.6 * open; R.curL.scale.x = 1 - 0.5 * open; R.curR.scale.x = 1 - 0.5 * open;
  R.gift.visible = set === "ev" && t >= 162; R.paper.visible = R.gift.visible; R.tape.visible = R.gift.visible;

  const SNOWSTATE = t >= 64.4 && t < 150.5; // Tahsin karla kaplı
  const THS = SNOWSTATE ? "tsnow" : "tahsin";
  // ----- yardımcı: eşya konumları (yutulma) -----
  const surf = (bxv, byv, rad, ang, spin) => [bxv + rad * 0.82 * Math.cos(ang - spin), byv + rad * 0.82 * Math.sin(ang - spin), 0.55 * rad + 0.2];
  const eaten = [[R.shawl, 43.6, 45.2, -6.5, 1.3, 0.9], [R.cap, 46.0, 47.4, -1.0, 1.9, 2.3], [R.tray, 48.0, 49.5, 3.5, 3.6, 0.2]];

  // ======== ARKA PLAN: kartopu / gövde ========
  let bxv = 0, brv = 0, spin = 0;
  if (t >= 38.14 && t < T_STOP) {
    bxv = ballX(t); brv = ballR(t); spin = (bxv / brv) * 1.0;
    R.ball.position.set(x + bxv, brv, 0.5); R.ball.scale.setScalar(brv); R.ball.rotation.z = -spin;
  }
  let bodyOn = t >= T_STOP && t < 134;
  let melt = sp(t, 132.5, 141.5);
  if (t >= T_STOP && t < 150.5) {
    const sy = 1 - 0.9 * melt, sxz = 1 + 0.45 * melt;
    R.body.position.set(x + XB, RB * sy, 0.5); R.body.scale.set(sxz, sy, sxz);
  }
  if (t >= T_STOP && t < 133) { R.body.visible = true; } else if (t >= 133 && t < 150.5) R.body.visible = t < 141.6 ? true : true;
  // yutulan eşyalar: kartopuna yapışık, sonra gövdeye yapışık, erirken yere düşer
  eaten.forEach(([m, a, b, ox, ang, gz], k) => {
    const gp = [ox + (k - 1) * 0.0, 0.2, gz];
    const rev = [134.75, 136.86, 138.84][k];
    if (t < a) { /* sahibinin elinde */ }
    else if (t < b) { const q = sp(t, a, b), bxn = ballX(b), brn = ballR(b), tgt = surf(bxn, brn, brn, ang, 0); const sx0 = x + ox, sy0 = 2.2; m.position.set(sx0 + (x + tgt[0] - sx0) * q, sy0 + (tgt[1] - sy0) * q + 1.5 * Math.sin(Math.PI * q), 0.5 + (tgt[2] - 0.5) * q); }
    else if (t < T_STOP) { const bxn = ballX(t), brn = ballR(t); const tg = surf(bxn, brn, brn, ang, (bxn / brn) - ((ballX(b) / ballR(b)))); m.position.set(x + tg[0], tg[1], tg[2] + 0.5); m.rotation.z = (bxn / brn) * -1.0; }
    else if (t < rev) { const tg = surf(XB, RB * (1 - 0.9 * melt), RB * (1 + 0.0 * melt), ang, 0); m.position.set(x + tg[0], tg[1], 0.5 + tg[2]); m.rotation.z = 0; }
    else { const q = sp(t, rev, rev + 1.0); const tg = surf(XB, RB * (1 - 0.9 * sp(rev, 132.5, 141.5)), RB, ang, 0); const gx = XB + (k - 1) * 2.4 + (k === 0 ? -1.8 : k === 2 ? 1.6 : 0), gzz = 1.6 + (k === 1 ? 0.6 : 0); m.position.set(x + tg[0] + (gx - tg[0]) * q, tg[1] * (1 - q) + 0.2 * q + 1.8 * Math.sin(Math.PI * q), 0.5 + tg[2] * (1 - q) + gzz * q); m.rotation.z = 0.0; }
  });
  // Nermin Teyze'nin şalı vs. eşyaları sahiplerinin üstünde (yutulmadan önce)
  if (t < 43.6 && t >= 24.2) R.shawl.position.set(x - 6.5, 2.2, -1.6);
  if (t < 46.0 && t >= 24.2) { R.cap.position.set(x - 1.0, 4.5, -1.8); R.cap.scale.setScalar(0.8); }
  if (t < 48.0 && t >= 24.2) { R.tray.position.set(x + 3.5, 4.6, -1.8); R.tray.rotation.x = 0.0; }
  if (t >= 48 && t < 49.5) R.tray.scale.setScalar(0.8);
  R.shawl.visible = t >= 24.2 && t < 150.5 || (t >= 150.5 && t < 153); R.cap.visible = R.shawl.visible; R.tray.visible = R.shawl.visible;
  // erimeden sonra eşyalar yerde kalır (150+ da)
  // Hook tableau (0–14): erimiş kardan adam, eşyalar, Tahsin
  const tableau = t >= 6.0 && t < 14.0;
  if (tableau) {
    R.puddle.position.set(x + XB, 0.05, 0.5); R.puddle.scale.set(3.0, 1, 2.2);
    R.shawl.visible = R.cap.visible = R.tray.visible = true;
    R.shawl.position.set(x + XB - 2.6, 0.2, 1.4); R.cap.position.set(x + XB + 0.5, 0.2, 1.0); R.cap.scale.setScalar(1); R.tray.position.set(x + XB + 2.3, 0.15, 1.8); R.tray.scale.setScalar(1);
  }
  if (!tableau && t >= 141.5 && t < 150.5) { R.puddle.position.set(x + XB, 0.05, 0.5); R.puddle.scale.set(3.4, 1, 2.6); }

  // ======== SAHNELER ========
  // ----- giriş + kanca (park) -----
  if (t < 15.84) {
    if (t < 6.0) act("tahsin", mv(-3, 0, 0, 1.6), 0.3, { seed: 1, face: t < 3.0 ? "happy" : "grin", arms: t < 2.6 ? alt("wave", "hang", 2.4) : t < 5.9 ? "present" : "hang", look: 0.4, ...walkO(0, 1.6) });
    else if (t < 14.0) {
      // sonuç görüntüsü: karlı, burnunda havuç, kovalı Tahsin
      R.carrot.position.set(x + XB - 3.3, 1.88, 0.9); R.bucket.position.set(x + XB - 3.3, 2.2, 0.5);
      act("tsnow", XB - 3.3, 0.5, { seed: 1, face: t < 11.9 ? "shock" : "neutral", arms: "hang", look: 0.1, sweat: t >= 12 });
      if (t >= 9.4) fx("burst", XB - 3.3, 5.0, 0.4, 1.0, 11.4, 2.0, { text: "HAVUÇ BURUN", size: 52 });
      fx("burst", XB, 3.6, 1.0, 1.2, 6.2, 2.2, { text: "ERİMİŞ KARDAN ADAM", size: 44 });
      fx("burst", XB, 3.6, 1.0, 1.0, 9.5, 2.0, { text: "KAYIP EŞYALAR", size: 48 });
    } else act("tahsin", mv(0, -3, 14, 15.8), 0.3, { seed: 1, face: "happy", arms: alt("wave", "hang", 2), look: 0.4 });
  }
  // ----- sabah (ev) -----
  if (t >= 15.84 && t < 24.2) {
    const dx = t < 17.0 ? mv(-6, 1.0, 15.84, 17.0) : t < 20 ? 1.0 : mv(1.0, -4.0, 22.4, 24.0);
    act("tahsin", dx, -0.7, { seed: 1, face: t < 17.4 ? "neutral" : t < 19.0 ? "wow" : t < 21 ? "grin" : "happy", arms: t < 17.0 ? "hang" : t < 18.4 ? "reach" : t < 19.8 ? "cheer" : t < 23.0 ? alt("point", "hang", 3) : "hang", look: 0.4, ...(t < 17.0 || t >= 22.4 ? walkO(0, 1e9) : { legs: "stand" }) });
    if (t >= 19.04 && t < 20.4) fx("burst", 1.0, 4.4, -0.6, 1.0, 19.04, 1.4, { text: "HER YER KAR!", size: 56 });
  }
  // ----- park: tanışma -----
  if (t >= 24.2 && t < 38.14) {
    act("tahsin", t < 25.7 ? mv(-16, -9, 24.2, 25.7) : t < 34.5 ? mv(-9, -4.3, 25.7, 28.0) : mv(-4.3, -14, 36.0, 38.1), 0.4, { seed: 1, face: t < 25.7 ? "happy" : t < 31 ? "wow" : "happy", arms: "hang", look: 0.4, ...walkO(24.2, 25.7, 2.0), ...(t >= 25.7 && t < 28.0 ? walkO(25.7, 28.0, 1.7) : {}), ...(t >= 36.0 ? walkO(36.0, 38.1, 1.8) : {}) });
    // Nermin Teyze bankta
    act("nermin", -6.5, -1.9, { seed: 5, face: "happy", arms: t < 30 ? "hold" : "hang", look: 0.4, legs: "sit" }, 0.0);
    R.bag.position.set(x - 5.2, 1.0, -1.2); R.bagCarrot.position.set(x - 5.2, 1.5, -1.0); R.bagCarrot.rotation.z = 0.25;
    // Rıza Amca kürüyor
    act("riza", -1.0, -1.8, { seed: 6, face: "happy", arms: alt("reach", "hang", 1.3), look: -0.3 });
    R.bucket.position.set(x - 2.4, 0.35, -1.6);
    // Halil Usta simit tepsisini çıkardı
    act("halil", 3.5, -1.8, { seed: 7, face: "determined", arms: "up", look: -0.2 });
  }
  // ----- kartopu yuvarlama -----
  if (t >= 38.14 && t < T_STOP) {
    const rb = ballR(t), bxn = ballX(t);
    const dragged = t >= 58.0;
    const px = bxn - rb - (dragged ? 0.6 : 1.1);
    act(THS === "tsnow" ? "tahsin" : "tahsin", px, 0.55, { seed: 1, face: t < 43.5 ? "determined" : t < 56 ? "wow" : "scared", arms: dragged ? "reach" : "reach", sweat: t > 52, look: 0.3, legs: "run", phase: (bxn * 0.45) % 1, lean: 0.2 });
    // sahipleri
    const gone = (tt) => t >= tt;
    act("nermin", -6.5, -1.9, { seed: 5, face: t < 43.5 ? "happy" : t < 50.3 ? "shock" : "scared", arms: t < 43.5 ? "hang" : t < 50.3 ? "up" : "cheer", legs: t < 50.3 ? "sit" : "stand", look: 0.5 });
    act("riza", -1.0, -1.8, { seed: 6, face: t < 45.85 ? "happy" : "shock", arms: t < 45.85 ? alt("reach", "hang", 1.3) : "up", look: 0.5 });
    act("halil", 3.5, -1.8, { seed: 7, face: t < 47.93 ? "determined" : "shock", arms: "up", look: 0.5 });
    if (t < 50.33) { R.bag.position.set(x - 5.2, 1.0, -1.2); R.bagCarrot.position.set(x - 5.2, 1.5, -1.0); R.bagCarrot.rotation.z = 0.25; } else { R.bag.position.set(x - 5.2, 1.0, -1.2); R.bagCarrot.position.set(x - 5.2, 1.5, -1.0); R.bagCarrot.rotation.z = 0.25; }
    R.bucket.position.set(x - 2.4, 0.35, -1.6);
    if (t >= 50.33 && t < 52.8) { fx("burst", 0.5, 5.4, -1.0, 1.2, 51.7, 1.5, { text: "EŞYALARIM!", size: 60 }); }
    if (t >= 45.0 && t < 46.2) fx("stars", -6.5, 4.0, 0.6, 0.7, 45.0, 1.2);
    if (t >= 54.56 && t < 56.3) fx("burst", ballX(t), 6.2, 0.5, 1.2, 54.6, 1.7, { text: "KEDİDEN BÜYÜK", size: 44 });
    if (t >= 56.48 && t < 58.0) fx("burst", ballX(t), 6.8, 0.5, 1.2, 56.5, 1.5, { text: "ARABADAN BÜYÜK", size: 42 });
    if (t >= 61.0 && t < 62.0) fx("exclaim", ballX(t) - 4.0, 4.6, 0.6, 0.7, 61.0, 1.0);
    if (t >= 62.0) { /* çarpma */ }
  }
  // ----- çarpma, karla kaplanma -----
  if (t >= T_STOP && t < 70.38) {
    const q = lin(t, T_STOP, 64.4);
    act(t < 64.4 ? "tahsin" : "tsnow", XB - RB - 0.8 - (t < 64.4 ? 0 : 1.5 * sp(t, 64.4, 66.0)), 0.55, { seed: 1, face: t < 64.4 ? "shock" : t < 67.4 ? "neutral" : "grin", arms: t < 64.4 ? "up" : t < 69.4 ? "hang" : "present", look: 0.2, sq: t >= T_STOP && t < 62.7 ? -0.5 : 0, sweat: false });
    if (t >= T_STOP && t < 63.6) fx("burst", XB - 1.0, 4.8, 0.8, 1.3, 62.1, 1.5, { text: "PAT!", size: 110 });
    if (t >= 62.1 && t < 64.4) fx("dust", XB - 2.2, 1.6, 0.8, 1.3, 62.2, 2.2);
    if (t >= 64.4 && t < 66.0) fx("stars", XB - 3.0, 3.4, 0.8, 1.0, 64.4, 1.6);
    act("nermin", -6.5, -1.9, { seed: 5, face: "shock", arms: "up", legs: "stand", look: 0.6 }); act("riza", -1.0, -1.8, { seed: 6, face: "shock", arms: "up", look: 0.6 }); act("halil", 3.5, -1.8, { seed: 7, face: "shock", arms: "up", look: 0.6 });
    R.bucket.position.set(x - 2.4, 0.35, -1.6);
    if (t >= 67.39) { fx("burst", XB - 2.0, 6.4, 0.6, 1.1, 69.2, 1.2, { text: "GÖVDE TAMAM!", size: 52 }); }
  }
  // ----- düğmeler (portakal) -----
  if (t >= 70.38 && t < 84.03) {
    const nx = t < 72.0 ? mv(-6.5, 1.8, 70.4, 72.0) : 1.8;
    act("nermin", nx, -0.6, { seed: 5, face: t < 75.9 ? "happy" : t < 77.2 ? "grin" : "shock", arms: t < 72.0 ? "hold" : t < 77.3 ? "present" : "up", look: 0.4, ...walkO(70.4, 72.0) });
    R.bag.position.set(x + nx + 0.8, 1.2, -0.3); R.bagCarrot.position.set(x + nx + 0.8, 1.7, -0.1); R.bagCarrot.rotation.z = 0.25;
    act("tsnow", XB - 5.6, 0.5, { seed: 1, face: t < 77 ? "grin" : "wow", arms: t < 75.9 ? "present" : "hang", look: 0.2 });
    act("riza", -1.5, -1.8, { seed: 6, face: "happy", arms: "hang", look: 0.3 });
    // portakallar: 0,1 düğme; 2-4 yokuş aşağı
    const bagP = [nx + 0.8, 1.7, -0.1];
    const btn = [[XB - 0.35, 3.0], [XB + 0.35, 2.3]];
    [0, 1].forEach((k) => { const a = 72.6 + k * 0.4, b = k === 0 ? 76.4 : 77.0; if (t >= a && t < b) { const q = sp(t, a, b); const px = bagP[0] + (btn[k][0] - bagP[0]) * q, py = bagP[1] + (btn[k][1] - bagP[1]) * q + 2.0 * Math.sin(Math.PI * q); R.oranges[k].position.set(x + px, py, 1.9 * q + (1 - q) * bagP[2]); } else if (t >= b) R.oranges[k].position.set(x + btn[k][0], btn[k][1], 1.85); });
    [2, 3, 4].forEach((k) => { const a = 77.2 + (k - 2) * 0.25; if (t >= a) { const q = lin(t, a, 81.0); const px = 2.0 - 16 * q, py = 0.3 + 0.9 * Math.exp(-q * 6) * Math.abs(Math.sin(q * 18)); R.oranges[k].position.set(x + px, py, 0.9 + (k - 2) * 0.35); R.oranges[k].rotation.z = q * 40; } });
    const hx = t < 78.97 ? 3.0 : t < 80.8 ? mv(3.0, -8.0, 78.97, 80.8) : -8.0;
    act("halil", hx, -0.2, { seed: 7, face: t < 80.8 ? "determined" : "shock", arms: t < 80.8 ? "reach" : "up", look: -0.6, legs: t >= 81.3 ? "sit" : (t >= 78.97 && t < 81.0 ? "run" : "stand"), phase: (t * 2.3) % 1 }, t >= 81.3 ? 0.0 : 0);
    if (t >= 81.3 && t < 83.4) fx("burst", hx, 3.6, -0.2, 1.0, 81.3, 1.8, { text: "ŞAPLAK!", size: 62 });
    if (t >= 75.9 && t < 77.4) fx("stars", XB, 3.0, 1.9, 0.8, 76.0, 1.4);
    if (t >= 77.2 && t < 78.6) loop("question", 1.0, 4.8, -0.5, 0.6);
  }
  // ----- kafa -----
  if (t >= 84.03 && t < 105.34) {
    const crowd = [["nermin", 5, "happy"], ["riza", 6, "determined"], ["halil", 7, "determined"], ["n0", 30, "happy"], ["n1", 31, "grin"], ["n2", 32, "determined"], ["n3", 33, "happy"]];
    // kafa topunun yeri
    let hxp, hyp;
    if (t < 88.38) { hxp = -4.0; hyp = RH; }
    else if (t < 95.55) { hxp = -4.0; hyp = RH + 0.25 * Math.abs(Math.sin((t - 93.6) * 5)) * (t > 93.6 ? 1 : 0); }
    else if (t < 98.4) { const q = lin(t, 95.55, 98.4); hxp = -4.0 + (XB + 5.0 + 4.0) * q; hyp = RH + 12 * Math.sin(Math.PI * q) + 2.0 * (1 - q) * 0; }
    else if (t < 100.38) { hxp = XB + 5.0; hyp = RH + 0.5 * Math.abs(Math.sin((t - 98.4) * 6)) * Math.exp(-(t - 98.4) * 1.5); }
    else if (t < 101.6) { const q = sp(t, 100.38, 101.6); hxp = XB + 5.0 + (XB - XB - 5.0) * q; hyp = RH + (2 * RB + RH * 0.7 - RH) * q + 3.0 * Math.sin(Math.PI * q); }
    else { hxp = XB; hyp = 2 * RB + RH * 0.7; }
    R.head.position.set(x + hxp, hyp, 0.5); R.head.scale.setScalar(1);
    crowd.forEach(([id, sd, fc], k) => {
      let cx, cz = -0.2 - (k % 3) * 0.45, arms = "hang", face = fc, legs = "stand", ph = 0;
      if (t < 88.38) { cx = mv(-12 - k * 1.2, -7.5 + k * 0.0, 84.03, 85.5) + (k % 2) * 0.0; cx = t < 85.5 ? mv(-18 + k, -9 + k * 1.0, 84.03, 85.5) : -9 + k * 1.0; legs = t < 85.5 ? "walk" : "stand"; ph = (t * 1.8) % 1; arms = t < 85.4 ? "hang" : "shrug"; face = t >= 85.4 ? "nervous" : face; }
      else if (t < 95.55) { cx = -9.3 + k * 0.7 + (t >= 88.38 && t < 93.5 ? 0 : 0); arms = t < 93.6 ? "present" : "reach"; legs = "stand"; face = t < 93.6 ? "determined" : "grin"; cx = -9 + k * 1.1 - 1.0; if (t >= 93.6) { arms = "up"; } }
      else if (t < 100.38) { cx = -6.5 + k * 1.2 + (t > 95.55 ? 0 : 0); arms = t < 98.4 ? "up" : "shrug"; face = t < 98.4 ? "shock" : "nervous"; legs = "stand"; cx = mv(-9 + k * 1.1 - 1.0, XB + 0.0 + k * 1.3 - 2.0, 98.4, 100.3) ; if (t < 98.4) cx = -9 + k * 1.1 - 1.0 + 0.2 * Math.sin(t * 20); legs = t >= 98.4 ? "walk" : "stand"; ph = (t * 1.8) % 1; }
      else if (t < 103.87) { cx = XB + 1.0 + k * 1.1 - 2.0; arms = t < 101.6 ? "up" : "cheer"; face = t < 101.6 ? "determined" : "happy"; }
      else { cx = XB + 1.0 + k * 1.1 - 2.0; arms = "cheer"; face = "laugh"; }
      act(id, cx, cz, { seed: sd, face, arms, legs, phase: ph, look: 0.3 });
    });
    act("tsnow", XB - 6.4, 0.7, { seed: 1, face: t < 103.87 ? "wow" : "happy", arms: t < 93.6 ? "hang" : t < 103.87 ? alt("up", "hang", 2) : "cheer", look: 0.2 });
    if (t >= 93.6 && t < 96.4) { const n = t < 94.03 ? "1" : t < 95.04 ? "2" : t < 95.55 ? "3" : "HOP!"; fx("burst", XB - 3.0, 6.6, 0.6, 0.9, t < 94.03 ? 93.6 : t < 95.04 ? 94.03 : t < 95.55 ? 95.04 : 95.55, t < 94.03 ? 0.43 : t < 95.04 ? 1.0 : t < 95.55 ? 0.51 : 0.9, { text: n, size: n === "HOP!" ? 96 : 110 }); }
    if (t >= 98.4 && t < 99.6) fx("burst", XB + 5.0, 4.4, 0.6, 1.1, 98.4, 1.2, { text: "BAM!", size: 90 });
    if (t >= 101.6 && t < 103.0) fx("stars", XB, 8.0, 0.5, 1.0, 101.6, 1.4);
    if (t >= 103.87) fx("sparkle", XB, 7.0, 0.5, 1.2, 103.9, 1.2);
  }
  // body & head baseline pre-melt
  if (t >= 105.34 && t < 150.5) {
    const sy = 1 - 0.9 * melt, sxz = 1 + 0.45 * melt;
    const topY = 2 * RB * sy + RH * 0.7 * (1 - 0.82 * melt);
    R.head.position.set(x + XB, topY, 0.5); R.head.scale.set(1 + 0.4 * melt, 1 - 0.85 * melt, 1 + 0.4 * melt);
    if (t >= 141.6) hide(R.head);
  }
  if (t >= 84.03 && t < 105.34) { /* head handled above */ }
  // ----- Tahsin nerede (105.34-130.75) -----
  if (t >= 105.34 && t < 130.75) {
    const TX = XB - 3.8;
    const crowd = [["nermin", 5], ["riza", 6], ["halil", 7], ["n0", 30], ["n1", 31], ["n2", 32], ["n3", 33]];
    crowd.forEach(([id, sd], k) => {
      let cx, cz = -0.8 - (k % 3) * 0.6, arms = "hang", face = "shock", legs = "stand", ph = 0, look = 0.3;
      const searching = t < 114.94;
      if (id === "nermin" && t >= 114.94) {
        cx = mv(XB - 11.0, TX - 1.5, 114.94, 116.6); legs = t < 116.6 ? "walk" : "stand"; ph = (t * 1.8) % 1; cz = 0.2; arms = t < 116.6 ? "hang" : t < 117.4 ? "up" : t < 120.6 ? "present" : t < 122.9 ? "reach" : t < 124.55 ? "reach" : "present"; face = t < 116.6 ? "think" : t < 119.7 ? "happy" : "grin"; look = -0.5;
      } else if (id === "riza" && t >= 124.5) {
        cx = mv(XB - 9.5, TX + 1.6, 124.5, 125.4); legs = t < 125.4 ? "walk" : "stand"; ph = (t * 1.8) % 1; cz = 0.2; arms = t < 126.9 ? "reach" : "present"; face = "grin"; look = -0.5;
      } else if (searching) {
        const sw = Math.sin(t * 1.3 + k * 1.7); cx = XB - 9.5 + k * 1.6 + 3.0 * sw; legs = "walk"; ph = (t * 2.2 + k * 0.2) % 1; arms = k % 2 ? "up" : "hand" in {} ? "hang" : "reach"; face = k % 2 ? "scared" : "shock"; look = sw > 0 ? 0.6 : -0.6;
      } else { cx = XB - 9.5 + k * 1.6; arms = "hang"; face = "wow"; look = -0.4; }
      act(id, cx, cz, { seed: sd, face, arms, legs, phase: ph, look });
    });
    // karlı Tahsin
    const sn = t >= 125.0;
    act("tsnow", TX, 0.7, { seed: 1, face: t < 111.2 ? "neutral" : t < 124.55 ? "neutral" : t < 127.26 ? "scared" : "nervous", arms: "hang", look: 0.1, sweat: t >= 127.3 });
    // havuç ve kova
    if (t >= 120.6 && t < 122.94) { R.carrot.position.set(x + (TX - 1.5) + 0.8 * (t - 120.6), 2.4 + 0.15 * Math.sin(t * 8), 0.9); }
    else if (t >= 122.94 && t < 124.55) { const q = sp(t, 122.94, 124.0); R.carrot.position.set(x + TX, 1.88, 1.1); }
    else if (t >= 124.55) R.carrot.position.set(x + TX, 1.88, 1.1);
    if (t >= 124.86 && t < 126.5) { const q = sp(t, 124.86, 126.2); R.bucket.position.set(x + (TX + 1.6) + (TX - TX - 1.6) * q, 1.0 + 1.2 * q + 0.4 * Math.sin(Math.PI * q), 0.7); }
    else if (t >= 126.5) R.bucket.position.set(x + TX, 2.2, 0.7);
    else R.bucket.position.set(x - 2.4, 0.35, -1.6);
    if (t >= 106.97 && t < 108.4) fx("burst", XB - 3.8, 5.8, 0.4, 1.2, 106.97, 1.4, { text: "TAHSİN NEREDE?", size: 46 });
    if (t >= 108.19 && t < 110.2) loop("question", XB - 7.0, 5.2, 0.6, 0.8);
    if (t >= 116.81 && t < 118.0) fx("burst", TX - 0.5, 5.6, 0.4, 1.0, 116.81, 1.3, { text: "AAA!", size: 80 });
    if (t >= 128.83 && t < 130.4) fx("burst", TX, 5.8, 0.4, 1.0, 128.83, 1.5, { text: "...", size: 120 });
  }
  // ----- güneş ve erime (130.75 - 146.52) -----
  if (t >= 130.75 && t < 146.52) {
    const TX = XB - 3.8;
    R.sun.position.set(x + XB + 9, 12 + 0.0 * t, -10); R.sun.scale.setScalar(0.6 + 0.4 * sp(t, 130.75, 132.3));
    fx("sparkle", XB + 9, 12, -9, 2.0, 130.8, 2.0);
    act("tsnow", TX, 0.7, { seed: 1, face: t < 144.22 ? "nervous" : "neutral", arms: "hang", look: 0.1, sweat: true });
    if (t < 146.5) { R.carrot.position.set(x + TX, 1.88, 1.1); R.bucket.position.set(x + TX, 2.2, 0.7); }
    const ppl = [["nermin", 5, -3.2], ["riza", 6, -5.6], ["halil", 7, -7.8], ["n0", 30, -10.0], ["n1", 31, 2.4], ["n2", 32, 3.0], ["n3", 33, 5.4]];
    ppl.forEach(([id, sd, ox], k) => {
      const cheer = t >= 134.75;
      act(id, XB + ox + (id === "nermin" ? 0 : 0), -0.6 - (k % 3) * 0.5, { seed: sd, face: t < 134.75 ? "wow" : t < 141.18 ? "grin" : t < 144.22 ? "laugh" : "shock", arms: t < 134.75 ? "up" : t < 141.18 ? alt("cheer", "point", 2) : t < 144.22 ? "cheer" : "up", legs: t >= 141.18 && t < 144.22 ? "run" : "stand", phase: (t * 2.5 + k * 0.1) % 1, look: 0.3 }, t >= 141.18 && t < 144.22 ? 0.5 * Math.abs(Math.sin(t * 9 + k)) : 0);
    });
    if (t >= 132.33 && t < 133.8) fx("burst", XB, 8.2, 0.6, 1.2, 132.33, 1.5, { text: "ERİYOR!", size: 80 });
    if (t >= 134.75 && t < 136.0) fx("stars", XB - 2.6, 2.4, 1.6, 0.8, 134.8, 1.2);
    if (t >= 136.86 && t < 138.2) fx("stars", XB, 2.4, 1.6, 0.8, 136.9, 1.2);
    if (t >= 138.84 && t < 140.2) fx("stars", XB + 2.4, 2.4, 1.8, 0.8, 138.9, 1.2);
    if (t >= 144.22 && t < 146.2) { loop("question", XB - 0.5, 6.0, 0.4, 0.8); }
  }
  // ----- hapşırık (146.52 - 158.97) -----
  if (t >= 146.52 && t < 158.97) {
    const TX = XB - 3.8;
    const shake = t >= 148.0 && t < 149.05 ? Math.sin(t * 60) * 0.12 : 0;
    const reveal = t >= 150.56;
    act(reveal ? "tahsin" : "tsnow", TX + shake, 0.7, { seed: 1, face: t < 148.0 ? "nervous" : t < 149.05 ? "scared" : t < 150.56 ? "shock" : t < 153.47 ? "sad" : t < 155.13 ? "smug" : "grin", arms: t < 150.56 ? "hang" : t < 155.13 ? "hang" : "shrug", look: 0.1, sweat: t < 149.05, sq: t >= 148.0 && t < 149.05 ? 0.35 * (t - 148.0) : t >= 149.05 && t < 149.5 ? -0.4 : 0 });
    // havuç ve kova
    if (t < 149.05) { R.carrot.position.set(x + TX + shake, 1.88, 1.1); R.bucket.position.set(x + TX + shake, 2.2, 0.7); }
    else { const q = lin(t, 149.05, 152.2); R.carrot.position.set(x + TX + 0.5 + 6.5 * q, 1.88 + 5.0 * Math.sin(Math.PI * Math.min(1, q * 1.0)) - 3.4 * q * q * 0, 1.0 + 1.5 * q); R.carrot.rotation.z = q * 14; const q2 = lin(t, 149.05, 151.6); R.bucket.position.set(x + TX - 1.0 - 4.0 * q2, 2.2 + 4.0 * Math.sin(Math.PI * q2), 0.7); R.bucket.rotation.z = q2 * 9; if (t > 152.2) { R.carrot.position.set(x + TX + 7.0, 0.15, 2.5); R.carrot.rotation.set(0, 0, 0); } if (t > 151.6) { R.bucket.position.set(x + TX - 5.0, 0.35, 0.4); R.bucket.rotation.set(0, 0, 0); } }
    // kar parçaları
    if (t >= 149.05 && t < 151.5) { R.puffs.forEach((m, k) => { const q = lin(t, 149.05, 151.5), ang = (k / 16) * Math.PI * 2, rad = 3.5 * q + (k % 3) * 0.5; m.position.set(x + TX + Math.cos(ang) * rad, 3.0 + Math.sin(ang) * rad * 0.7 + 3.0 * q - 6.0 * q * q * 0.6, 0.6 + Math.sin(ang * 3) * 0.5); m.scale.setScalar(1 - 0.5 * q); }); }
    const ppl = [["nermin", 5, -6.2], ["riza", 6, 1.6], ["halil", 7, 3.8], ["n0", 30, -9.5], ["n1", 31, -2.8], ["n2", 32, 5.8], ["n3", 33, 7.4]];
    ppl.forEach(([id, sd, ox], k) => act(id, TX + ox, -0.6 - (k % 3) * 0.5, { seed: sd, face: t < 149.05 ? "wow" : t < 151 ? "shock" : t < 158.5 ? "laugh" : "happy", arms: t < 149.05 ? "hang" : t < 153.47 ? "up" : t < 155.13 ? "cheer" : alt("point", "hang", 3), look: 0.4 }, t >= 153.47 && t < 155.13 ? 0.4 * Math.abs(Math.sin(t * 8 + k)) : 0));
    if (t >= 148.75 && t < 150.2) fx("burst", TX, 6.0, 0.4, 1.4, 148.9, 1.5, { text: "HAPŞU!", size: 100 });
    if (t >= 150.56 && t < 152.4) fx("stars", TX, 4.4, 0.6, 1.0, 150.56, 1.8);
    if (t >= 153.47 && t < 155.0) loop("hearts", TX + 0.5, 4.8, 0.6, 0.9);
    if (t >= 155.13 && t < 158.6) fx("burst", TX, 6.4, 0.4, 1.2, 156.0, 2.0, { text: "KARŞILARINDAYDI!", size: 44 });
  }
  // ----- soru -----
  if (t >= 158.97 && t < 162.68) {
    const TX = XB - 3.8;
    act("tahsin", TX, 0.7, { seed: 1, face: "think", arms: "chin", look: 0.3 });
    [["nermin", 5, -2.0], ["riza", 6, 2.0], ["halil", 7, 3.8]].forEach(([id, sd, ox]) => act(id, TX + ox, -0.6, { seed: sd, face: "happy", arms: "wave", look: 0.3 }));
    R.bucket.position.set(x + TX - 5.0, 0.35, 0.4); R.carrot.position.set(x + TX + 7.0, 0.15, 2.5);
    loop("question", TX + 0.3, 4.9, 0.6, 0.8);
    R.puddle.position.set(x + XB, 0.05, 0.5); R.puddle.scale.set(3.4, 1, 2.6);
  }
  // ----- yarın: hediye (ev) -----
  if (t >= 162.68) {
    const wob = Math.sin(t * 3) * 0.1;
    act("tahsin", mv(-3, 0.8, 162.7, 164.2), 0.8, { seed: 1, face: t < 165.5 ? "happy" : t < 167.5 ? "wow" : t < 169 ? "nervous" : "grin", arms: t < 165.5 ? alt("wave", "hang", 2) : t < 169 ? "reach" : alt("wave", "cheer", 2), look: 0.4, ...walkO(162.7, 164.2) });
    R.paper.position.set(x0 - 1.2, 0.26, 0.6); R.tape.position.set(x0 - 3.2, 0.2, 0.9);
    if (t >= 167.5 && t < 169.0) fx("question", 0, 4.2, 0.5, 0.7, 167.5, 1.5);
    if (t >= 171.8) fx("sparkle", 0.6, 4.2, 0.2, 0.8, 171.8, 2.0);
  }
  // Sahipsiz havuç / kova / tepsi vs. durumları
  if (t < 120.6 && t >= 105.34) { R.carrot.position.set(x + 99, -50, 0); }

  // kar yağışı (yalnızca dışarıda)
  R.flakes.forEach((m, k) => { const fxp = (k * 37.7) % 40 - 20, base = (k * 13.3) % 14, yy = ((base - t * (0.9 + (k % 5) * 0.15)) % 14 + 14) % 14 + 0.2; const camx = typeof fxr === "function" ? fxr(t) : (typeof fxr === "number" ? fxr : 0); m.position.set(set === "park" ? x + camx + fxp * 0.9 + Math.sin(t * 0.8 + k) * 0.4 : 0, set === "park" ? yy : -50, -4 + ((k * 7.1) % 12)); });
  const flash = CHAPTER.some(([at]) => t >= at && t < at + 0.12) ? 0.5 : 0;

  // ---- kamera ----
  const P = {
    med: [[-3.2, 2.1, 5.8, 0.2, 2.4, -0.4, 50], [-2.6, 2.1, 5.0, 0.2, 2.4, -0.4, 48]],
    wide: [[-2.0, 3.0, 11.0, 0.5, 2.8, -1.0, 52], [-0.8, 3.0, 10.0, 0.5, 2.8, -1.0, 52]],
    xwide: [[0.0, 3.8, 16.5, 0.0, 3.2, -1.0, 52], [0.8, 3.8, 15.0, 0.0, 3.2, -1.0, 52]],
    close: [[-1.9, 2.0, 4.2, 0.1, 2.6, -0.4, 44], [-1.4, 2.1, 3.7, 0.1, 2.7, -0.4, 42]],
  };
  const PE = {
    med: [[0, 2.1, 6.0, 0, 1.7, 0, 42], [0.4, 2.1, 5.3, 0.2, 1.7, 0, 42]],
    wide: [[0, 2.7, 9.2, 0, 2.2, 0, 46], [0.6, 2.7, 8.4, 0.3, 2.2, 0, 46]],
    close: [[0, 2.0, 5.2, 0, 1.9, 0, 40], [0.4, 2.0, 4.6, 0.2, 1.9, 0, 38]],
  };
  const tab = set === "ev" ? PE : P; const [a, b] = tab[pre] || tab.med;
  const c = a.map((v, k) => v + (b[k] - v) * p);
  const fxv = typeof fxr === "string" ? ballX(Math.min(t, T_STOP)) + (pre === "close" ? 0.5 : 2.5) : fxr;
  const cam = { pos: [x + fxv + c[0], c[1], c[2]], look: [x + fxv + c[3], c[4], c[5]], fov: c[6] };
  const lit = sp(t, 130.75, 132.5) * (1 - sp(t, 150, 152));
  const light = { ...E.DAY, sunI: 1.5 + 0.9 * lit, hemiI: 1.6 + 0.3 * lit, sat: 1.1 + 0.12 * lit };

  const overlay = (g, w, h) => {
    const txt = (s, X0, Y0, size, col = "#fff", align = "center", lw = 14) => { g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; g.textAlign = align; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = lw; g.strokeStyle = "#1d1622"; if (lw) g.strokeText(s, X0, Y0); g.fillStyle = col; g.fillText(s, X0, Y0); };
    const card = (X0, Y0, W0, H0, accent) => { g.fillStyle = "rgba(29,22,34,0.92)"; g.beginPath(); g.roundRect(X0, Y0, W0, H0, 30); g.fill(); g.fillStyle = accent; g.fillRect(X0 + 30, Y0, W0 - 60, 12); };
    if (t < 6.1) { card(w / 2 - 600, 40, 1200, 250, "#ffc46a"); txt("TUHAF TAHSİN", w / 2, 128, 112, "#ffc46a", "center", 0); txt("Tahsin Kardan Adam Yapıyor!", w / 2, 232, 62, "#fbf5ea", "center", 0); }
    const ch = CHAPTER.find(([at]) => t >= at && t < at + 2.6); if (ch) { g.font = "900 56px CizgiFont, Nunito, sans-serif"; const W0 = g.measureText(ch[1]).width + 80; card(50, 46, W0, 106, "#3f8ad0"); txt(ch[1], 90, 104, 56, "#fbf5ea", "left", 0); }
    if (t >= 158.97 && t < 162.68) { card(w / 2 - 660, 60, 1320, 260, "#ffc46a"); txt("Sen olsan kardan adama", w / 2, 140, 74, "#fbf5ea", "center", 0); txt("ne takardın?", w / 2, 236, 86, "#ffc46a", "center", 0); if (t >= 160.8) txt("Yorumlara yaz!", w / 2, 390, 70, "#7ee29a"); }
    if (t >= 162.68) { card(w / 2 - 620, 46, 1240, 250, "#e8562e"); txt("YARIN · 16.00", w / 2, 128, 76, "#fbf5ea", "center", 0); txt("Tahsin Hediye Paketliyor!", w / 2, 222, 66, "#ffc46a", "center", 0); if (t >= 171.8) txt("Abone ol!", w / 2, 380, 76, "#7ee29a"); }
    const s = SUBS.find(([a, b]) => t >= a && t < b);
    if (s) { let size = 58; g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; while (g.measureText(s[2]).width > w - 160 && size > 36) { size -= 2; g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; } txt(s[2], w / 2, h - 80, size); }
  };
  return { cam, light, flash, dof: { focus: Math.max(3, Math.hypot(cam.pos[0] - cam.look[0], cam.pos[2] - cam.look[2])), amount: 0.4 }, actors: A, fx: FX, overlay };
}
