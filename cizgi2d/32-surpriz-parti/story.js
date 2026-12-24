// Tuhaf Tahsin · Tahsin Sürpriz Parti Hazırlıyor! (16:9, 20 fps) — çubuk adam tarzı, gerçek perspektifli sokak. Zamanlar saniye.
import { TAHSIN } from "./tahsin.js";
import { SUBS } from "./subs.js";
import { ctex } from "./engine/paint.js";
const FPS = 20;
export const meta = { fps: FPS, frames: Math.round(177.4 * FPS), captions: false };

const ST = (o) => ({ ...o, custom: "tahsin", stick: true, skin: "#ffffff", shoes: "#241f2b" });
const SPEC = {
  tahsin: ST(TAHSIN),
  nermin: ST({ shirt: "#f2c14e", dress: "#e0668f", hair: "bun", hairCol: "#9a9aa6", glasses: true, seed: 5 }),
  riza: ST({ shirt: "#7a5ab0", pants: "#3a3a44", hair: "short", hairCol: "#8a8a92", moustache: "#6a6a72", hat: "cap", hatCol: "#3f8ad0", seed: 6 }),
  halil: ST({ shirt: "#ffffff", pants: "#3a3a44", hair: "short", hairCol: "#3a2a20", hat: "chef", moustache: "#3a2a20", apron: "#f4f4f0", seed: 7 }),
};
const NB = [["#3f8ad0", "short"], ["#57a860", "bun"], ["#c4302e", "spiky"], ["#a05ab8", "tuft"], ["#2f8a9a", "short"], ["#e87a9a", "bun"]];
NB.forEach(([c, h], i) => (SPEC["n" + i] = ST({ shirt: c, pants: "#3a3a44", hair: h, hairCol: i % 2 ? "#6b3a1a" : "#1d1622", seed: 30 + i })));

const SX = { street: 0, salon: 300 };
const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const sp = (t, a, b) => ease((t - a) / (b - a));
const lin = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
const R = {};

export function build(E) {
  const { T, S } = E;
  const M = (c, o) => E.mat(c, o);
  const grp = (x, y = 0, z = 0, p = null) => E.group(p, [x, y, z]);
  const box = (p, w, h, d, c, pos) => E.box(w, h, d, typeof c === "string" ? M(c) : c, pos, p ? { parent: p } : {});
  const cyl = (p, rt, rb, h, c, pos, o = {}) => E.cyl(rt, rb, h, M(c), pos, { seg: 20, ...o, ...(p ? { parent: p } : {}) });
  const ball = (p, r, c, pos, scale) => E.sphere(r, M(c), pos, { seg: 16, ...(scale ? { scale } : {}), ...(p ? { parent: p } : {}) });
  const sign = (p, txt, w, h, pos, bg = "#2b2633", fg = "#ffffff") => { const m = E.label(T.sign(txt, { bg, fg, w: 1024, h: Math.round(1024 * h / w), size: Math.round(660 * h / w) }), w, h, pos); if (p) p.add(m); return m; };
  R.M = M; R.ball = ball; R.box = box; R.cyl = cyl; R.grp = grp;
  const DAY = { ...E.X.LIGHTS.day, sunI: 1.75, hemiI: 1.5, amb: 0.55, card: "#ffffff", sat: 1.3, con: 1.04, vig: 0.22, fog: "#cfe6ff", fogNear: 60, fogFar: 220, sky: "#cfe6ff", ground: "#a8b08a" };
  E.DAY = DAY;

  // ---------------- SOKAK (x=0) ----------------
  S.street({ len: 140, width: 7, z: 4, walk: 3.2, col: "#a8a6dc" });
  const dash = E.mat("#f4efd0"); for (let x = -70; x < 70; x += 4) E.box(2, 0.02, 0.22, dash, [x, 0.0, 4]);
  const WALL = ["#f08a4b", "#ee7fa8", "#43b6b0", "#8f7ae0", "#f2c14e", "#5aa0e8", "#ef6b6b", "#6fcf8a"], ROOF = ["#6a3f8a", "#2f5f8a", "#8a3f4a", "#2f6a5a"];
  const rr = (n) => Math.abs(Math.sin(n * 91.7) * 1000) % 1;
  let x = -62, i = 0;
  while (x < 62) { const w = 6.5 + rr(i) * 3.5, fl = 3 + Math.floor(rr(i + 9) * 3); S.building(x + w / 2, -6.2, { w, d: 7, floors: fl, fh: 3.1, wall: WALL[i % 8], roof: ROOF[i % 4], win: i % 3 === 0 ? "#8fb4e8" : "#ffe9a0", shutter: ["#1f6f8a", "#c4302e", "#2f8a5a", "#e8a23a"][i % 4], awning: ["#e0443e", "#2fa39a", "#f2a93a"][i % 3], shop: { text: ["KAHVE", "OYUNCAK", "DONDURMA", "KİTAP", "ÇİÇEK", "BAKKAL", "PİZZA"][i % 7], bg: ["#2f5f6a", "#8a3f4a", "#3f5f9a"][i % 3], fg: "#fff6dc" } }); x += w + 0.2; i++; }
  x = -62; i = 20; while (x < 62) { const w = 7 + rr(i) * 3; S.building(x + w / 2, 16.5, { w, d: 7, floors: 3 + Math.floor(rr(i + 3) * 3), fh: 3.1, wall: WALL[(i * 3) % 8], roof: ROOF[i % 4], win: "#ffe9a0", rot: Math.PI, shutter: "#2f8a5a" }); x += w + 0.3; i++; }
  for (let k = -56; k < 60; k += 11) { const tx = k + 6.5; if (tx > -14 && tx < 24) continue; S.tree(tx, 0.2, { s: 1.15, col: ["#4fb86a", "#62c47a", "#45a860"][Math.abs(k) % 3] }); }
  for (let k = -56; k < 60; k += 11) { const lx = k + 1.5; if (Math.abs(lx - 0.5) < 3) continue; S.lamp(lx, 1.6, { on: false }); }
  S.lamp(0.5, 1.6, { on: false });
  S.bench(-9, 1.5, 0); S.bench(18, 1.5, 0); S.car(-24, 5.6, { col: "#e0443e" }); S.car(30, 5.6, { col: "#3f8ad0" }); S.car(14, 5.8, { col: "#f2a93a" });
  S.clouds({ n: 9, y: 34, z: -90, seed: 4, spread: 220 });
  // FIRIN tabelası (arka sıranın önünde)
  box(null, 6.6, 0.15, 1.2, "#e0443e", [8, 3.1, -2.4]); for (let k = 0; k < 6; k++) box(null, 0.55, 0.16, 1.22, "#ffffff", [8 - 2.75 + 0.55 * (2 * k + 1) / 2 * 1 + (k - 2.5) * 0.0, 3.1, -2.4]);
  sign(null, "FIRIN", 4.6, 1.0, [8, 3.85, -2.6], "#8a4a2a", "#fff6dc");
  box(null, 6.2, 2.9, 0.12, "#ffd98a", [8, 0, -2.62]);

  // ---------------- SALON (x=300) ----------------
  const x0 = SX.salon;
  box(null, 70, 0.1, 30, M("#ffffff", { map: T.planks("#b9824f") }), [x0, -0.06, 4]);
  const wtex = T.wallpaper("#ffe3a8", "#ffd27a", "dots");
  for (let k = 0; k < 6; k++) { const cx = x0 + (k - 2.5) * 4.2; box(null, 4.2, 6.6, 0.2, M("#ffffff", { map: wtex }), [cx, 0, -3.6]); box(null, 4.2, 0.28, 0.08, "#8a5a36", [cx, 0, -3.45]); }
  box(null, 28, 0.04, 6, "#e8562e", [x0, 0.0, 0.0]); // halı
  // kapı (sol)
  box(null, 1.9, 3.5, 0.1, "#6e4528", [x0 - 8, 0, -3.45]); R.door = grp(x0 - 8.8, 0, -3.36); box(R.door, 1.6, 3.3, 0.08, "#3f8a8a", [0.8, 0, 0]); ball(R.door, 0.08, "#f6c64a", [1.4, 1.5, 0.08]);
  // pencere
  box(null, 2.4, 2.0, 0.08, "#fbf5ea", [x0 + 8.4, 1.7, -3.46]); box(null, 2.2, 1.8, 0.1, "#9fd8ff", [x0 + 8.4, 1.8, -3.44]);
  // masa + sandalye
  R.tbl = grp(x0 - 1.4, 0, -1.9); box(R.tbl, 2.6, 0.12, 1.2, "#a8763a", [0, 0.85, 0]); for (const d of [-1.1, 1.1]) box(R.tbl, 0.14, 0.85, 1.0, "#6e4528", [d, 0, 0]);
  // liste kâğıdı + satırlar
  box(null, 2.0, 2.5, 0.05, "#fffdf0", [x0 - 2.4, 2.1, -3.36]); box(null, 2.04, 0.2, 0.06, "#e8562e", [x0 - 2.4, 3.45, -3.35]);
  R.l0 = sign(null, "LİSTE", 1.6, 0.4, [x0 - 2.4, 3.2, -3.31], "#fffdf0", "#c4302e");
  R.l1 = sign(null, "• PASTA", 1.5, 0.34, [x0 - 2.4, 2.7, -3.31], "#fffdf0", "#2b2633");
  R.l2 = sign(null, "• BALON", 1.5, 0.34, [x0 - 2.4, 2.3, -3.31], "#fffdf0", "#2b2633");
  R.l3 = sign(null, "• HEDİYE", 1.5, 0.34, [x0 - 2.4, 1.9, -3.31], "#fffdf0", "#2b2633");
  R.l4 = sign(null, "SESSİZ OL!", 1.8, 0.5, [x0 - 2.4, 1.3, -3.31], "#fffdf0", "#c4302e");
  // takvim
  box(null, 2.2, 2.4, 0.06, "#ffffff", [x0 + 1.6, 2.0, -3.36]); box(null, 2.24, 0.5, 0.07, "#3f8ad0", [x0 + 1.6, 3.15, -3.35]);
  sign(null, "ARALIK", 1.7, 0.36, [x0 + 1.6, 3.15, -3.3], "#3f8ad0", "#ffffff");
  const cal = ctex("cal", 512, 400, (g, r, w, h) => { g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.fillStyle = "#2b2633"; g.font = "900 38px Nunito, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; for (let d = 1; d <= 31; d++) { const c = (d + 1) % 7, r = Math.floor((d + 1) / 7); g.fillStyle = d === 24 ? "#2b2633" : "#6a6f80"; g.fillText(String(d), 40 + c * 72, 34 + r * 66); } });
  E.label(cal, 2.0, 1.56, [x0 + 1.6, 1.75, -3.3], { lit: false });
  // kırmızı daire (24 → 24=(24+1)%7=4 sütun, satır 3)
  { const cx = x0 + 1.6 - 1.0 + (40 + 4 * 72) / 512 * 2.0, cy = 1.75 + 0.78 - (34 + 3 * 66) / 400 * 1.56; R.ring = grp(cx, cy, -3.27); for (let k = 0; k < 18; k++) { const a = k / 18 * 6.283; const m = box(R.ring, 0.1, 0.035, 0.02, "#e0242e", [Math.cos(a) * 0.3, Math.sin(a) * 0.25, 0]); m.rotation.z = a + 1.57; } }
  // dolap 1 (sağ): açık önlü kutu + iki kapı
  const closet = (cx, w, col) => { const g = grp(cx, 0, -2.45); box(g, w, 3.6, 0.1, "#3a2a20", [0, 0, -0.55]); box(g, 0.14, 3.6, 1.2, col, [-w / 2, 0, 0]); box(g, 0.14, 3.6, 1.2, col, [w / 2, 0, 0]); box(g, w + 0.2, 0.16, 1.3, col, [0, 3.6, 0]); box(g, w, 0.1, 1.2, "#2a1f18", [0, 0.0, 0]);
    const dl = grp(-w / 2, 0, 0.62, g), dr = grp(w / 2, 0, 0.62, g); box(dl, w / 2, 3.5, 0.1, col, [w / 4, 0, 0]); box(dr, w / 2, 3.5, 0.1, col, [-w / 4, 0, 0]); ball(dl, 0.07, "#f6c64a", [w / 2 - 0.15, 1.7, 0.08]); ball(dr, 0.07, "#f6c64a", [-w / 2 + 0.15, 1.7, 0.08]); return { g, dl, dr }; };
  R.c1 = closet(x0 + 5.0, 2.6, "#7a5ab0"); R.c2 = closet(x0 - 5.4, 2.6, "#3f8a8a");
  // pasta (3 katlı)
  const cake = (p) => { cyl(p, 0.75, 0.75, 0.5, "#fbe9f0", [0, 0, 0]); cyl(p, 0.52, 0.52, 0.45, "#f6a8c4", [0, 0.5, 0]); cyl(p, 0.32, 0.32, 0.4, "#fbe9f0", [0, 0.95, 0]); R.straw = []; for (let k = 0; k < 5; k++) { const a = k / 5 * 6.28; R.straw.push(ball(p, 0.1, "#d8222e", [Math.cos(a) * 0.18, 1.4, Math.sin(a) * 0.18], [1, 1.2, 1])); } };
  R.cake = grp(0, -50, 0); cake(R.cake);
  // balon + pompa
  R.balloon = ball(null, 1, "#e8562e", [x0, -50, -1]); R.bknot = null;
  R.pump = grp(0, -50, 0); cyl(R.pump, 0.08, 0.08, 0.7, "#c9ced6", [0, 0.3, 0]); box(R.pump, 0.5, 0.06, 0.3, "#3f8ad0", [0, 0.0, 0]); box(R.pump, 0.4, 0.06, 0.1, "#e8562e", [0, 1.0, 0]); R.ph = R.pump;
  // hediye kutuları (iç içe)
  R.gifts = [1.5, 1.05, 0.7, 0.42, 0.16].map((s, k) => { const g = grp(0, -50, 0); const c = ["#3f8ad0", "#57a860", "#e8562e", "#a05ab8", "#f2c14e"][k]; box(g, s, s * 0.75, s, c, [0, 0, 0]); box(g, s * 0.2, s * 0.77, s * 1.02, "#ffffff", [0, 0, 0]); box(g, s * 1.02, s * 0.77, s * 0.2, "#ffffff", [0, 0, 0]); return g; });
  R.note = sign(null, "Doğum günün kutlu olsun!", 3.6, 0.9, [0, -50, 0], "#fffdf0", "#c4302e");
  R.note2 = sign(null, "En büyük hediye: seni sevmemiz", 4.6, 0.8, [0, -50, 0], "#fffdf0", "#2b2633");
  // afiş
  R.banner = sign(null, "İYİ Kİ DOĞDUN TAHSİN!", 8, 1.3, [x0, -50, -3.2], "#e8562e", "#fff6dc");
  // balonlar (tavan) + konfeti
  R.bal = [];
  for (let k = 0; k < 9; k++) { const bx = x0 - 7.5 + k * 1.9, by = 4.6 + (k % 3) * 0.4; ball(null, 0.32, ["#e8562e", "#f6c64a", "#3f8ad0", "#57a860", "#a05ab8", "#e87a9a"][k % 6], [bx, by, -2.9], [1, 1.15, 1]); box(null, 0.015, by, 0.015, "#ffffff", [bx, 0, -2.9]); }
  R.conf = []; for (let k = 0; k < 70; k++) R.conf.push(box(null, 0.12, 0.02, 0.08, ["#e8562e", "#f6c64a", "#3f8ad0", "#57a860", "#a05ab8", "#e87a9a"][k % 6], [x0, -50, 0]));
  // ışık fırıncı pastası (sokak)
  R.scake = grp(0, -50, 0); cake(R.scake);
  Object.entries(SPEC).forEach(([id, sp_]) => E.actor(id, sp_));
}

// ---------- çekimler: [başlangıç, sahne, preset, odak x (sahne içi)] ----------
const SHOTS = [
  [0, "street", "med", 0], [3.2, "street", "wide", 0], [6.7, "street", "med", 0], [9.4, "street", "close", 0], [12, "street", "wide", 0], [14.7, "street", "med", 0],
  [16.5, "salon", "wide", -1], [20.5, "salon", "med", -2.5], [24.4, "salon", "close", -2.4], [27.4, "salon", "med", -2.2], [30.4, "salon", "close", 1.2], [34.5, "salon", "med", 0], [37.5, "salon", "wide", 0],
  [38.0, "street", "med", 7], [41.5, "street", "close", 8], [44.5, "street", "med", 8], [48.6, "street", "wide", 7], [52.5, "street", "med", 6], [56.3, "street", "close", 5], [59.3, "street", "med", 5], [62.2, "street", "wide", 5], [64.5, "street", "med", 3],
  [66.3, "street", "wide", 4], [69.2, "street", "med", 2], [72.4, "street", "wide", 1.5], [74.7, "street", "med", 0.5], [77.5, "street", "close", 0.5], [80, "street", "med", 1.5], [82.7, "street", "wide", 4],
  [85.1, "salon", "wide", -1], [88.5, "salon", "med", -1.5], [91.3, "salon", "close", -1.8], [94.5, "salon", "med", -2], [97, "salon", "wide", -2], [98.2, "salon", "med", 0], [101, "salon", "wide", 0], [104, "salon", "med", -1.5],
  [107, "salon", "med", -1.4], [110, "salon", "close", -1.4], [113, "salon", "close", -1.4], [116, "salon", "close", -1.4], [117.3, "salon", "note", -1.4], [124.2, "salon", "med", -1],
  [124.9, "salon", "wide", -3], [126.7, "salon", "wide", 1.5], [129.5, "salon", "med", 3], [132.5, "salon", "wide", 2], [133.6, "salon", "med", 4], [135.4, "salon", "close", 4], [137.9, "salon", "wide", 2], [141, "salon", "wide", 0], [142.7, "salon", "close", 1],
  [146, "salon", "med", -1], [150, "salon", "med", -1], [153.9, "salon", "wide", -2], [157.6, "salon", "wide", -1], [160.5, "salon", "wide", 0], [162, "salon", "cal", 1.6], [165, "salon", "med", 0], [169.4, "street", "med", 0], [173, "street", "wide", 0],
];
const CHAPTER = [[14.9, "LİSTE"], [38.04, "FIRIN"], [66.4, "SAKLAMBAÇ"], [85.23, "BALON"], [107.07, "HEDİYE"], [124.91, "SÜRPRİZ"]];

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
  const x0 = SX.salon, x1 = 0;
  const hide = (m) => { m.position.y = -50; };
  // görünürlük sıfırla
  R.cake.position.y = -50; R.scake.position.y = -50; R.balloon.position.y = -50; R.pump.position.y = -50; R.gifts.forEach(hide); R.note.position.y = -50; R.note2.position.y = -50; R.banner.position.y = -50; R.conf.forEach(hide);
  R.l1.visible = t >= 22.4; R.l2.visible = t >= 23.4; R.l3.visible = t >= 24.4; R.l4.visible = t >= 27.5; R.ring.visible = (t >= 31.4 && t < 37.6) || t >= 160;
  R.c1.dl.rotation.y = -1.9 * sp(t, 133.5, 134.1); R.c1.dr.rotation.y = 1.9 * sp(t, 133.5, 134.1); R.c2.dl.rotation.y = -1.9 * sp(t, 153.9, 154.5); R.c2.dr.rotation.y = 1.9 * sp(t, 153.9, 154.5);
  R.door.rotation.y = -1.3 * (sp(t, 124.9, 125.5) * (1 - sp(t, 128.2, 129.0)) + sp(t, 144.6, 145.2) * 0 );
  const face = (a, b, c) => (t < a ? b : c);

  // ======== INTRO + HOOK (sokak) ========
  if (t < 14.7) {
    act("tahsin", mv(-1.5, 0, 0, 1.5), -0.2, { seed: 1, face: t < 6.7 ? "happy" : t < 12 ? "grin" : "shock", arms: t < 4.2 ? alt("wave", "hang", 2.4) : t < 6.7 ? "present" : alt("cheer", "hang", 1.5), look: 0.4, ...walkO(0, 1.5) });
    if (t >= 6.7) { R.scake.position.set(x1 + 3, 0.2 + 1.7 + 0.5 * Math.sin(t * 3), -0.8); if (t < 9.6) R.scake.position.y = -50; }
    fx("burst", 2.2, 3.4, -0.6, 1.3, 7.4, 1.8, { text: "UÇAN PASTA", size: 62 });
    fx("burst", -2.4, 3.4, -0.6, 1.3, 9.9, 1.8, { text: "DEV BALON", size: 62 });
    fx("burst", 2.4, 3.4, -0.6, 1.3, 12.2, 2.0, { text: "DOLAP!", size: 80 });
    if (t >= 7.4 && t < 9.6) { R.scake.position.set(x1 + 3.2, 3.6 - 0.4 * Math.sin(t * 4), -0.9); }
  }
  // ======== LİSTE (salon) ========
  if (t >= 14.7 && t < 38.0) {
    const w = mv(-5, -1.4, 14.7, 17.0);
    act("tahsin", w, -1.0, { seed: 1, face: t < 22 ? "happy" : t < 27 ? "determined" : t < 31.4 ? "sly" : t < 34 ? "think" : "wow", arms: t < 17 ? "hang" : t < 22.5 ? "chin" : t < 27.5 ? alt("point", "hang", 3) : t < 31.4 ? "whisper" : "point", look: 0.6, prop: t >= 31.4 && t < 37 ? { kind: "magnifier", hand: "r" } : null, ...walkO(14.7, 17) });
    act("nermin", 9, -2.0, { seed: 5, face: "happy", arms: "hang" }, -50);
    if (t >= 16.65 && t < 22) fx("hearts", -1.2, 3.8, -0.8, 1.0, 16.65, 1.2);
    if (t >= 27.5 && t < 31.4) fx("burst", -0.6, 3.9, -0.8, 0.9, 27.6, 1.4, { text: "ŞŞŞ!", size: 90 });
    if (t >= 31.4 && t < 37.5) loop("question", 0, 3.7, -0.8, 0.65);
  }
  // ======== FIRIN (sokak) ========
  if (t >= 38.0 && t < 62.2) {
    act("halil", 9.4, -1.6, { seed: 7, face: t < 40.8 ? "happy" : "laugh", arms: t < 40.8 ? "hang" : "present", look: -0.4 });
    const cs = sp(t, 40.8, 41.5); R.scake.position.set(x1 + 8.0, 0.0 + (t >= 44 ? 0 : 0), -1.4); R.scake.scale.setScalar(Math.max(0.01, cs)); if (t < 40.8) R.scake.position.y = -50;
    R.straw.forEach((s) => (s.visible = t >= 43.5));
    act("tahsin", mv(3, 6.2, 38.0, 40.4), -0.4, { seed: 1, face: t < 40.8 ? "happy" : t < 43.5 ? "wow" : t < 56.9 ? "grin" : "sly", arms: t < 56.9 ? alt("present", "point", 1.2) : "whisper", look: 0.6, ...walkO(38.0, 40.4) });
    if (t >= 40.8 && t < 43.0) fx("stars", 6.8, 4.4, -0.8, 0.7, 40.8, 2.0);
    if (t >= 43.5 && t < 45.8) fx("burst", 8.0, 4.3, -1.0, 0.9, 43.5, 2.3, { text: "ÇİLEK!", size: 76 });
    if (t >= 48.8) { const rx = mv(17, 3.6, 48.8, 56.0); act("riza", rx, -0.3, { seed: 6, face: t < 56.9 ? "happy" : t < 59.5 ? "think" : "grin", arms: t < 59.5 ? "wave" : "chin", look: -0.5, ...walkO(48.8, 56.0) }); }
    if (t >= 56.9 && t < 58.4) fx("burst", 5.0, 4.0, -0.5, 0.9, 56.9, 1.5, { text: "ŞŞŞ!", size: 90 });
    if (t >= 59.5 && t < 61.4) fx("burst", 4.4, 4.1, -0.5, 1.0, 59.6, 1.8, { text: "AĞZIM MÜHÜRLÜ", size: 52 });
    if (t >= 62.2) {}
  }
  if (t >= 62.2 && t < 66.4) {
    act("tahsin", 6.2, -0.4, { seed: 1, face: "scared", arms: "up", sweat: true, look: 0.6 });
    act("riza", 3.6, -0.3, { seed: 6, face: "laugh", arms: "cheer", look: 0.5 });
    act("halil", 9.4, -1.6, { seed: 7, face: "shock", arms: "up" });
    R.scake.position.set(x1 + 8.0, 0, -1.4); R.scake.scale.setScalar(1);
    fx("burst", 3.6, 4.2, -0.4, 1.7, 62.4, 2.4, { text: "AĞZIM MÜHÜRLÜ!!!", size: 52 });
    [0, 1, 2].forEach((k) => act("n" + k, 12 + k * 1.1 - sp(t, 62.6, 63.2) * 0, -1.6 - k * 0.3, { seed: 30 + k, face: "shock", arms: "up", look: -0.6 }));
  }
  // ======== SAKLAMBAÇ (sokak) ========
  if (t >= 66.4 && t < 85.23) {
    const nx = t < 82.83 ? mv(18, 4.8, 66.4, 74.0) : mv(4.8, 18, 82.83, 85.3);
    const nm = t < 66.4 ? 0 : 0;
    act("nermin", nx, -0.5, { seed: 5, face: t < 79.9 ? "happy" : "wow", arms: t < 74.7 ? "hang" : "point", look: -0.5, ...(t < 74.0 || t >= 82.83 ? walkO(0, 1e9) : { legs: "stand" }), fog: t >= 79.88 && t < 82.83 }, 0, { flip: false });
    // Tahsin ve pasta
    let tx, cakeX;
    if (t < 69.36) { tx = 6.2; cakeX = 8.0; } else if (t < 74.73) { tx = mv(6.2, 0.9, 69.36, 71.0); cakeX = tx + 1.7; } else { tx = 0.5; cakeX = 1.9; }
    R.scake.position.set(x1 + cakeX, 0, -0.9); R.scake.scale.setScalar(t < 69.36 ? 1 : 1.3);
    if (t < 69.36) { R.scake.position.set(x1 + 8.0, 0, -1.4); R.scake.scale.setScalar(1); }
    act("tahsin", tx, t >= 74.73 ? -0.3 : -0.5, { seed: 1, face: t < 69.36 ? "happy" : t < 74.73 ? "scared" : t < 79.88 ? "nervous" : "wow", arms: t < 74.73 ? "up" : "hip", sweat: t >= 69.36 && t < 80, look: 0.5, ...walkO(69.36, 71.0) });
    if (t >= 66.4 && t < 69.0) fx("exclaim", nx, 4.4, -0.5, 0.7, 66.5, 2.4);
    if (t >= 77.63 && t < 79.6) fx("burst", 1.0, 4.4, -0.3, 1.0, 77.63, 2.0, { text: "KAFA KOCAMAN", size: 52 });
    if (t >= 79.88 && t < 82.83) fx("puff", nx, 3.7, -0.5, 0.6, 79.9, 2.9);
    act("riza", 12, -1.0, { seed: 6, face: "think" }, -50);
  }
  // ======== BALON (salon) ========
  if (t >= 85.23 && t < 107.07) {
    const bs = t < 91.45 ? 0.01 : t < 94.64 ? 0.01 + 0.8 * sp(t, 91.45, 92.0) : 0.8 + 0.9 * sp(t, 94.64, 95.9);
    const bx = t < 98.24 ? -1.0 + (t > 95.9 ? -2.4 * sp(t, 95.9, 96.2) : 0) : mv(-3.4, 1.8, 98.24, 101.0);
    const wallPin = t >= 95.9 && t < 98.24;
    R.pump.position.set(x0 - 2.6, 0.0, -0.4); R.pump.scale.setScalar(1.4);
    if (t >= 91.45) { R.balloon.position.set(x0 + bx + (t < 94.64 ? 0.8 : 0), bs, -0.7); R.balloon.scale.set(bs, bs * 1.1, bs); }
    const px = wallPin ? -5.3 : t < 95.9 ? -3.6 : mv(-5.3, -3.0, 98.24, 103.9);
    act("tahsin", mv(-1.0, -3.6, 85.23, 87.5) + (px > -3.6 && t >= 95.9 ? px + 3.6 : 0), -0.6, { seed: 1, face: t < 91.45 ? "happy" : t < 94.64 ? "wow" : t < 98.24 ? "shock" : t < 103.96 ? "think" : "happy", arms: t < 89.65 ? "hang" : t < 95.9 ? alt("up", "hold", 3.5) : t < 98.24 ? "up" : "chin", sq: wallPin ? -0.6 : 0, look: 0.5, ...walkO(85.23, 87.5) });
    act("riza", mv(10, 2.2, 85.23, 88), -0.3, { seed: 6, face: t < 98.24 ? "laugh" : "grin", arms: t < 98.24 ? "present" : alt("point", "present", 1.5), look: -0.4, ...walkO(85.23, 88) });
    act("halil", mv(12, 4.4, 85.23, 88.8), -0.5, { seed: 7, face: "happy", arms: "cheer", look: -0.4, ...walkO(85.23, 88.8) });
    if (t >= 91.45 && t < 92.4) fx("burst", -1.0, 3.2, -0.2, 0.9, 91.5, 1.0, { text: "PÜÜF", size: 80 });
    if (t >= 94.64 && t < 95.9) fx("burst", -1.0, 3.6, 0.2, 1.1, 94.7, 1.4, { text: "PÜÜÜF!!", size: 70 });
    if (t >= 98.24 && t < 100.5) fx("dust", 0.5, 1.0, 0.3, 0.9, 98.4, 1.5);
    if (t >= 103.96) fx("stars", -3.0, 4.2, -0.5, 0.7, 104.0, 2.2);
  }
  // ======== HEDİYE (salon) ========
  if (t >= 107.07 && t < 124.9) {
    const open = [109.0, 111.8, 114.6, 117.2].filter((a) => t >= a).length; // kaç kutu açıldı
    const gi = Math.min(4, open);
    R.gifts.forEach((g, k) => { if (k === gi) g.position.set(x0 - 1.4, 0.92, -1.9); });
    if (t >= 117.4) { R.gifts[4].position.set(x0 - 1.4, 0.92, -1.9); R.note.position.set(x0 - 1.4, 2.35, -1.2); R.note2.position.set(x0 - 1.4, 1.75, -1.2); }
    if (t < 117.4) { R.note.position.y = -50; }
    // açılan kutular
    [109.0, 111.8, 114.6, 117.2].forEach((a, k) => { if (t >= a && t < a + 1.0) fx("puff", -1.4, 1.9, -1.0, 0.8, a, 1.0); });
    const happy = t >= 117.4;
    act("tahsin", -3.0, -0.7, { seed: 1, face: t < 109 ? "grin" : happy ? "happy" : alt("wow", "grin", 2), arms: t < 109 ? "present" : alt("hold", "present", 1.4), look: 0.8 });
    act("riza", 1.2, -0.7, { seed: 6, face: happy ? "happy" : "think", arms: happy ? "cheer" : "chin", look: -0.8 });
    act("halil", 2.6, -0.8, { seed: 7, face: happy ? "happy" : "wow", arms: happy ? "cheer" : "hip", look: -0.8 });
    if (happy) fx("hearts", -1.4, 3.3, -0.8, 1.0, 117.4, 6.5);
  }
  // ======== SÜRPRİZ (salon) ========
  if (t >= 124.9 && t < 146.0) {
    const inCl = t >= 126.8 && t < 133.7, open = t >= 133.7;
    const hx = (k, base) => (inCl ? 5.0 + (k - 1) * 0.35 : t < 126.8 ? mv(base, 5.0 + (k - 1) * 0.5, 125.6, 126.8) : base);
    const hz = inCl ? -2.9 : -1.0;
    const hid = (id, k, base, o) => act(id, t < 126.8 ? mv(base, 5.0 + (k - 1) * 0.45, 125.6, 126.8) : (inCl || open ? 5.0 + (k - 1) * 0.45 : base), t < 126.8 ? -0.8 : -2.7, { ...o, ...(t >= 125.6 && t < 126.8 ? { legs: "run", phase: (t * 2.4) % 1 } : { legs: "stand" }) });
    hid("tahsin", 0, -3.0, { seed: 1, face: open ? (t < 142.9 ? "grin" : "shock") : inCl ? "nervous" : "wow", arms: open ? "cheer" : "hold", look: 0.2, sweat: inCl });
    hid("riza", 1, 1.0, { seed: 6, face: t >= 135.56 && t < 138.2 ? "shock" : open ? "grin" : "nervous", arms: t >= 135.56 ? "up" : "hold", look: -0.2 });
    hid("halil", 2, 2.4, { seed: 7, face: open ? "laugh" : "nervous", arms: open ? "cheer" : "hold", look: -0.3 });
    // Nermin kapıdan girer
    if (t >= 128.2) { const nxx = mv(-7.5, -1.4, 128.2, 132.6); act("nermin", nxx, -0.6, { seed: 5, face: t >= 134.19 ? "wow" : "happy", arms: t >= 134.19 ? "up" : "hang", look: 0.3, ...walkO(128.2, 132.6) }); }
    if (t >= 124.91 && t < 126.5) fx("burst", -7.0, 4.4, -1.0, 1.0, 124.91, 1.6, { text: "DİNG DONG", size: 52 });
    // dolap dışı: ortada balon
    if (t < 138.17) { R.balloon.position.set(x0 + (t < 134 ? -1.0 : -1.0), 1.7, -0.9); R.balloon.scale.set(1.7, 1.9, 1.7); }
    // Rıza hapşırır
    if (t >= 135.56 && t < 138.17) { fx("burst", 4.4, 3.9, -1.6, 0.9, 135.56, 1.0, { text: "HAPŞU!", size: 70 }); }
    if (t >= 134.19 && t < 136) { fx("burst", 1.5, 4.5, -0.8, 1.4, 134.19, 1.8, { text: "SÜRPRİZ!", size: 84 }); }
    if (t >= 138.17 && t < 140) fx("burst", -1.0, 2.6, -0.8, 1.6, 138.17, 1.4, { text: "PAT!", size: 120 });
    // konfeti
    if (t >= 134.19) { const c0 = t >= 138.17 ? 138.3 : 134.19; const cn = t >= 138.17 ? 70 : 24; R.conf.forEach((m, k) => { if (k >= cn) return; const u = (t - c0) % 4.5; if (t >= 138.17 && t < c0) return; const ang = k * 2.39996, rad = 1.2 + (k % 7) * 0.5; m.position.set(x0 + Math.cos(ang) * rad * (0.4 + u * 0.35) - 0.5, Math.max(0.05, 4.8 + 1.6 * Math.sin(k) - 1.15 * u * u - (t >= 138.17 ? 0 : 1) * 0), -0.8 + Math.sin(ang) * rad * 0.35); m.rotation.set(u * 6 + k, u * 5, u * 4); if (t >= 138.17 && t - 138.17 < 0.1) m.position.y = 3; }); }
    // pasta Tahsin'in kafasına
    if (t >= 140.2) { const fall = sp(t, 141.4, 142.92); const tx = x0 + 5.0 - 0.45; R.cake.position.set(tx - (x0 + 0) + x0 - 4.0 + 4.0 * 0 - (x0 - x0), 0, 0); const cxw = x0 + 5.0 - 0.0 - 0.0; const px = x0 + 4.55; R.cake.position.set(px, 7.5 - (7.5 - 3.25) * fall - (t > 142.92 ? 0 : 0), -1.6); R.cake.scale.setScalar(t >= 142.92 ? 0.55 : 0.8); if (t >= 142.92) R.cake.position.set(px, 3.15 + 0.04 * Math.sin((t - 142.92) * 20) * Math.max(0, 1 - (t - 142.92)), -1.6); }
    if (t >= 142.92 && t < 145) fx("burst", 3.4, 5.2, -1.0, 1.1, 142.92, 1.6, { text: "PAT!", size: 90 });
  }
  // ======== BİLİYORDUM (salon) ========
  if (t >= 146.0 && t < 165.0) {
    R.cake.position.set(x0 + 4.55 - 4.55 + 1.0, 0.0, -1.0); R.cake.scale.setScalar(0.8); if (t >= 146) R.cake.position.set(x0 + 5.8, 0.0, -1.5);
    if (t >= 140) for (let k = 0; k < 70; k++) { const m = R.conf[k]; const g_ = (k * 0.37) % 3; m.position.set(x0 - 6 + (k * 0.19) % 12, 0.03, -2 + (k * 0.13) % 3.5); m.rotation.set(k, k * 0.5, 0); }
    act("tahsin", mv(4.0, 1.0, 146.5, 148.5), -0.6, { seed: 1, face: t < 157.78 ? "shock" : t < 162 ? "wow" : "happy", arms: t < 150 ? "hang" : t < 157.78 ? "shrug" : t < 162 ? "point" : "cheer", look: -0.4, ...walkO(146.5, 148.5) });
    act("nermin", -1.8, -0.6, { seed: 5, face: t < 154 ? "smug" : "laugh", arms: t < 150 ? "hip" : t < 154 ? "present" : "cheer", look: 0.3 });
    act("riza", mv(4, 2.6, 146.3, 148), -0.6, { seed: 6, face: "grin", arms: "wave", look: -0.4, ...walkO(146.3, 148) });
    act("halil", mv(5.2, 3.7, 146.3, 148), -0.9, { seed: 7, face: "happy", arms: "cheer", look: -0.4, ...walkO(146.3, 148) });
    if (t >= 146.39 && t < 149) fx("burst", -1.8, 4.2, -0.5, 1.4, 146.4, 2.4, { text: "BİLİYORDUM!", size: 62 });
    if (t >= 154.07) { for (let k = 0; k < 6; k++) { const a0 = 154.3 + k * 0.45, nx = mv(-5.4, -7.5 + k * 1.15, a0, a0 + 1.6); if (t < a0) continue; act("n" + k, nx, -0.5 - (k % 3) * 0.55, { seed: 30 + k, face: "happy", arms: alt("cheer", "wave", 2.2), look: 0.4, ...walkO(a0, a0 + 1.6) }); } }
    if (t >= 157.78) { R.banner.position.set(x0, 4.3 + 1.6 * (1 - sp(t, 157.78, 158.6)), -3.2); }
    if (t >= 157.78 && t < 160.5) fx("stars", 0, 4.9, -0.8, 1.0, 157.8, 2.6);
    if (t >= 160) fx("hearts", 1.0, 4.0, -0.8, 1.1, 160.0, 3.0);
  }
  // ======== SORU + KAPANIŞ ========
  if (t >= 165.0) {
    if (t < 169.4) {
      act("tahsin", 0, -0.7, { seed: 1, face: "think", arms: "chin", look: 0.3, prop: { kind: "magnifier", hand: "r" } }); act("nermin", -2.3, -0.9, { seed: 5, face: "happy", arms: "wave" }); act("riza", 2.3, -0.9, { seed: 6, face: "grin", arms: "wave" }); act("halil", 3.8, -1.0, { seed: 7, face: "laugh", arms: "cheer" });
      loop("question", 0.6, 4.2, -0.7, 0.7); R.banner.position.set(x0, 4.3, -3.2);
    } else {
      const sx = 0; // sokak
      act("tahsin", 0, -0.3, { seed: 1, face: t < 172.4 ? "happy" : "grin", arms: alt("wave", "cheer", 2), look: 0.4 });
      act("nermin", -2.3, -0.5, { seed: 5, face: "happy", arms: "wave" }); act("riza", 2.3, -0.5, { seed: 6, face: "grin", arms: "wave" });
      if (t >= 172.4) fx("sparkle", 0.6, 4.2, -0.3, 0.8, 172.4, 5.0);
    }
  }
  for (const [at] of CHAPTER) if (t >= at && t < at + 0.15) { /* kısa parlama */ }
  const flash = CHAPTER.some(([at]) => t >= at && t < at + 0.12) ? 0.55 : 0;

  // ---- kamera ----
  const P = { med: [[-3.2, 1.9, 5.2, 0.2, 2.1, -0.4, 50], [-2.6, 1.9, 4.5, 0.2, 2.1, -0.4, 48]], wide: [[-5.2, 1.7, 7.4, 2.4, 3.8, -2.2, 58], [-4.0, 1.7, 6.6, 2.0, 3.6, -2.2, 56]], close: [[-1.9, 1.7, 3.8, 0.1, 2.2, -0.4, 44], [-1.4, 1.8, 3.4, 0.1, 2.3, -0.4, 42]] };
  const PS = { med: [[0, 2.1, 6.0, 0, 1.7, 0, 42], [0.4, 2.1, 5.3, 0.2, 1.7, 0, 42]], wide: [[0, 2.8, 9.0, 0, 2.0, 0, 44], [0.6, 2.8, 8.2, 0.3, 2.0, 0, 44]], close: [[0, 2.0, 5.2, 0, 1.9, 0, 40], [0.4, 2.0, 4.6, 0.2, 1.9, 0, 38]], note: [[0, 2.3, 4.6, 0, 2.1, 0, 40], [0, 2.3, 4.0, 0, 2.1, 0, 38]], cal: [[2, 2.3, 4.4, 1.6, 2.3, -3, 40], [1.6, 2.3, 3.2, 1.6, 2.3, -3, 38]] };
  const tab = set === "salon" ? PS : P; const [a, b] = tab[pre] || tab.med;
  const c = a.map((v, k) => v + (b[k] - v) * p);
  const cam = { pos: [x + fx0 + c[0], c[1], c[2]], look: [x + fx0 + c[3], c[4], c[5]], fov: c[6] };
  const light = E.DAY;

  const overlay = (g, w, h) => {
    const txt = (s, X0, Y0, size, col = "#fff", align = "center", lw = 14) => { g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; g.textAlign = align; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = lw; g.strokeStyle = "#1d1622"; if (lw) g.strokeText(s, X0, Y0); g.fillStyle = col; g.fillText(s, X0, Y0); };
    const card = (X0, Y0, W0, H0, accent) => { g.fillStyle = "rgba(29,22,34,0.92)"; g.beginPath(); g.roundRect(X0, Y0, W0, H0, 30); g.fill(); g.fillStyle = accent; g.fillRect(X0 + 30, Y0, W0 - 60, 12); };
    if (t < 6.7) { card(w / 2 - 560, 40, 1120, 250, "#ffc46a"); txt("TUHAF TAHSİN", w / 2, 128, 112, "#ffc46a", "center", 0); txt("Tahsin Sürpriz Parti Hazırlıyor!", w / 2, 232, 60, "#fbf5ea", "center", 0); }
    const ch = CHAPTER.find(([at]) => t >= at && t < at + 2.6); if (ch) { g.font = "900 56px CizgiFont, Nunito, sans-serif"; const W0 = g.measureText(ch[1]).width + 80; card(50, 46, W0, 106, "#e8562e"); txt(ch[1], 90, 104, 56, "#fbf5ea", "left", 0); }
    if (t >= 165 && t < 169.4) { card(w / 2 - 640, 60, 1280, 260, "#ffc46a"); txt("Sen olsan Nermin Teyze'ye", w / 2, 140, 74, "#fbf5ea", "center", 0); txt("ne hediye alırdın?", w / 2, 236, 86, "#ffc46a", "center", 0); if (t >= 167) txt("Yorumlara yaz!", w / 2, 390, 70, "#7ee29a"); }
    if (t >= 169.4) { card(w / 2 - 620, 46, 1240, 250, "#e8562e"); txt("YARIN · 16.00", w / 2, 128, 76, "#fbf5ea", "center", 0); txt("Tahsin Yılbaşı Ağacını Süslüyor!", w / 2, 222, 66, "#ffc46a", "center", 0); if (t >= 174.8) txt("Abone ol!", w / 2, 380, 76, "#7ee29a"); }
    const s = SUBS.find(([a, b]) => t >= a && t < b);
    if (s) { let size = 58; g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; while (g.measureText(s[2]).width > w - 160 && size > 36) { size -= 2; g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; } txt(s[2], w / 2, h - 80, size); }
  };
  return { cam, light, flash, dof: { focus: Math.max(3, Math.hypot(cam.pos[0] - cam.look[0], cam.pos[2] - cam.look[2])), amount: 0.5 }, actors: A, fx: FX, overlay };
}
