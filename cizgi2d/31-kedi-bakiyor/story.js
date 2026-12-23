// Tuhaf Tahsin · Tahsin Kedi Bakıyor! (16:9, 20 fps). Zamanlar saniye (seslendirmeye göre).
import { TAHSIN } from "./tahsin.js";
import { SUBS } from "./subs.js";
const FPS = 20;
export const meta = { fps: FPS, frames: Math.round(173.6 * FPS), captions: false };

const P = (o) => ({ skin: "#ffffff", shoes: "#2b2633", ...o });
const NERMIN = P({ shirt: "#e8a23a", dress: "#2f8a9a", hair: "bun", hairCol: "#8a8a92", glasses: true, seed: 5 });
const RIZA = P({ shirt: "#7a5ab0", pants: "#3a3a44", hair: "short", hairCol: "#8a8a92", moustache: "#8a8a92", build: "stout", seed: 6 });
const ITF = P({ shirt: "#c4302e", pants: "#2b3a4a", hat: "hardhat", hatCol: "#e8562e", build: "stout", seed: 9 });
const G = [["#3f8ad0", "short"], ["#57a860", "long"], ["#c4302e", "spiky"], ["#e8a23a", "bun"], ["#a05ab8", "part"], ["#2f8a9a", "short"], ["#d9577a", "long"], ["#6e7687", "part"]].map(([c, h], i) => P({ shirt: c, pants: "#3a3a44", hair: h, hairCol: i % 2 ? "#6b3a1a" : "#1d1622", seed: 30 + i }));
const COLS = ["#e8562e", "#f6c64a", "#3f8ad0", "#57a860", "#a05ab8", "#e87a9a"];
const R = {};
// sahne merkezleri (zemin dışına taşmasın: -300..300)
const X = { salon: 0, sokak: 80, balkon: 160, parti: 240 };

export function build(E) {
  const { T, S } = E;
  const M = (c, o) => E.mat(c, o);
  const grp = (x, y = 0, z = 0, p = null) => E.group(p, [x, y, z]);
  const box = (p, w, h, d, c, pos) => E.box(w, h, d, typeof c === "string" ? M(c) : c, pos, p ? { parent: p } : {});
  const cyl = (p, rt, rb, h, c, pos, o = {}) => E.cyl(rt, rb, h, M(c), pos, { seg: 16, ...o, ...(p ? { parent: p } : {}) });
  const ball = (p, r, c, pos, scale) => E.sphere(r, M(c), pos, { seg: 14, ...(scale ? { scale } : {}), ...(p ? { parent: p } : {}) });
  const cone = (p, r, h, c, pos) => E.cone(r, h, M(c), pos, p ? { parent: p } : {});
  const sign = (p, txt, w, h, pos, bg = "#2b2633", fg = "#ffffff") => { const m = E.label(T.sign(txt, { bg, fg, w: 1024, h: Math.round(1024 * h / w), size: Math.round(660 * h / w) }), w, h, pos); if (p) p.add(m); return m; };
  R.sign = sign;
  E.ground(T.planks("#a8764a"), 700, 1);
  const wall = (x, wpA, wpB, style = "stripe", segs = 6) => { const tex = T.wallpaper(wpA, wpB, style); for (let i = 0; i < segs; i++) { const cx = x + (i - (segs - 1) / 2) * 4; box(null, 4, 6.4, 0.2, M("#ffffff", { map: tex }), [cx, 0, -3.6]); box(null, 4, 0.25, 0.08, "#8a5a36", [cx, 0, -3.45]); } };
  const rug = (x, z, w, d, c) => box(null, w, 0.02, d, c, [x, 0, z]);
  const windowW = (x, y = 1.7) => { box(null, 2.2, 1.9, 0.08, "#fbf5ea", [x, y, -3.46]); box(null, 2.0, 1.7, 0.1, "#9fd0f0", [x, y + 0.1, -3.44]); box(null, 0.08, 1.7, 0.12, "#fbf5ea", [x, y + 0.1, -3.42]); box(null, 2.0, 0.08, 0.12, "#fbf5ea", [x, y + 0.95, -3.42]); };
  const sofa = (x, z, c = "#c4553f") => { const g = grp(x, 0, z); box(g, 2.6, 0.55, 0.9, c, [0, 0.15, 0]); box(g, 2.6, 0.9, 0.25, c, [0, 0.45, -0.4]); for (const d of [-1.4, 1.4]) box(g, 0.25, 0.85, 0.95, c, [d, 0.1, 0]); return g; };
  const table = (x, z, w, c = "#8a5a36") => { const g = grp(x, 0, z); box(g, w, 0.09, 1.0, c, [0, 0.8, 0]); for (const d of [-w / 2 + 0.12, w / 2 - 0.12]) box(g, 0.1, 0.8, 0.8, "#6e4528", [d, 0, 0]); return g; };
  const door = (x) => { box(null, 1.8, 3.4, 0.1, "#6e4528", [x, 0, -3.45]); const h = grp(x - 0.75, 0, -3.36); box(h, 1.5, 3.2, 0.08, "#3f8a8a", [0.75, 0, 0]); ball(h, 0.08, "#f6c64a", [1.3, 1.5, 0.08]); return h; };
  const cat = (col, belly, stripes) => {
    const g = grp(0, 0, 0); ball(g, 0.28, col, [0, 0.3, 0], [1.5, 1, 1]); ball(g, 0.22, col, [0.42, 0.62, 0.02]);
    for (const d of [-0.09, 0.09]) cone(g, 0.08, 0.18, col, [0.4 + d, 0.82, 0.02]);
    for (const d of [-0.12, 0.12]) { ball(g, 0.055, "#ffffff", [0.58, 0.66, d * 1.4]); ball(g, 0.028, "#1d1622", [0.62, 0.66, d * 1.4]); }
    ball(g, 0.04, belly, [0.63, 0.58, 0], [1, 0.7, 1]);
    const tail = grp(-0.38, 0.32, 0, g); box(tail, 0.08, 0.55, 0.08, col, [0, 0, 0]); tail.rotation.z = 0.7;
    for (const d of [-0.2, 0.2]) { box(g, 0.1, 0.22, 0.1, col, [d, 0, 0.12]); box(g, 0.1, 0.22, 0.1, col, [d, 0, -0.12]); }
    if (stripes) for (let i = -2; i <= 2; i++) box(g, 0.05, 0.05, 0.5, stripes, [i * 0.14, 0.55, 0]);
    return { g, tail };
  };
  const ladder = (len, col = "#c79a5a") => { const g = grp(0, 0, 0); for (const d of [-0.28, 0.28]) box(g, 0.07, len, 0.07, col, [d, 0, 0]); for (let y = 0.3; y < len; y += 0.38) box(g, 0.56, 0.05, 0.05, col, [0, y, 0]); return g; };
  const cage = (x, y, z, p) => { const g = grp(x, y, z, p); cyl(g, 0.3, 0.3, 0.05, "#c9a23a", [0, 0, 0]); cyl(g, 0.22, 0.3, 0.05, "#c9a23a", [0, 0.62, 0]); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; box(g, 0.025, 0.6, 0.025, "#c9a23a", [Math.cos(a) * 0.27, 0.04, Math.sin(a) * 0.27]); } ball(g, 0.12, "#f6c64a", [0, 0.2, 0], [1, 0.9, 1]); cone(g, 0.04, 0.1, "#e8562e", [0.14, 0.2, 0]); cyl(g, 0.01, 0.01, 0.8, "#2b2633", [0, 0.66, 0]); return g; };

  // ---------- SALON (x = 0) ----------
  const x0 = X.salon;
  wall(x0, "#cfe0ff", "#bdd2fa", "dots", 6); rug(x0, -0.7, 8, 3.0, "#c4553f"); windowW(x0 - 4.4, 2.0);
  R.sofa = sofa(x0 - 2.4, -2.5, "#3f8ad0"); R.door = door(x0 + 4.0); R.dh = R.door;
  box(null, 0.12, 2.4, 0.12, "#6e4528", [x0 + 1.6, 0, -2.8]); cyl(null, 0.34, 0.5, 0.5, "#f6c64a", [x0 + 1.6, 2.3, -2.8]);
  R.tbl = table(x0 + 2.1, -2.5, 1.0);
  R.tin = grp(x0 + 2.1, 0.9, -2.5); cyl(R.tin, 0.2, 0.2, 0.3, "#c4302e", [0, 0, 0]); cyl(R.tin, 0.205, 0.205, 0.05, "#c9ced6", [0, 0.3, 0]);
  R.clock9 = sign(null, "09.00", 1.9, 0.62, [x0 + 0.2, 4.6, -3.38], "#fbf5ea", "#1d1622");
  R.clock16 = sign(null, "16.30", 1.9, 0.62, [x0 + 0.2, 4.6, -3.37], "#fbf5ea", "#1d1622");
  R.clock17 = sign(null, "17.00", 1.9, 0.62, [x0 + 0.2, 4.6, -3.36], "#c4302e", "#fbf5ea");
  // avize
  box(null, 40, 0.3, 12, "#efe8d8", [x0, 6.4, 2.4]); R.av = grp(x0 + 0.2, 0, -1.2); cyl(R.av, 0.02, 0.02, 2.8, "#2b2633", [0, 3.6, 0]);
  cyl(R.av, 0.55, 0.55, 0.1, "#c9a23a", [0, 3.45, 0]); cyl(R.av, 0.1, 0.1, 0.25, "#c9a23a", [0, 3.55, 0]);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; ball(R.av, 0.09, "#fff3b0", [Math.cos(a) * 0.5, 3.35, Math.sin(a) * 0.5]); }
  // sepet
  R.bask = grp(x0 + 3.0, 0, -0.9); box(R.bask, 0.9, 0.5, 0.6, "#c79a5a", [0, 0, 0]); box(R.bask, 0.95, 0.05, 0.65, "#a8763a", [0, 0.25, 0]);
  R.lid = grp(0, 0.5, -0.3, R.bask); box(R.lid, 0.94, 0.08, 0.64, "#b78246", [0, 0, 0.3]); cyl(R.lid, 0.07, 0.07, 0.12, "#6e4528", [0, 0.08, 0.3]);
  // mama kabı + yün + ip
  R.bowl = grp(x0 - 1.2, 0, -0.6); cyl(R.bowl, 0.3, 0.22, 0.12, "#e8562e", [0, 0, 0]); R.food = ball(R.bowl, 0.22, "#8a5a36", [0, 0.1, 0], [1, 0.55, 1]);
  R.yarn = ball(null, 0.2, "#d9577a", [0, 0, 0]);
  R.th = []; for (let i = 0; i < 22; i++) R.th.push(box(null, 1, 0.035, 0.035, i % 2 ? "#d9577a" : "#e8562e", [0, 0, 0]));
  // karton kale
  R.cart = [];
  [[0.9, 0.7, 0.8, -0.2, 0], [0.8, 0.6, 0.7, 0.6, 0], [0.7, 0.6, 0.7, 0.2, 0.7], [0.8, 0.8, 0.8, 0.9, 1.3]].forEach(([w, h, d, dx, dy], i) => { const m = box(null, w, h, d, i % 2 ? "#c79a5a" : "#b88a4a", [0, 0, 0]); box(m, w * 0.2, 0.01, d + 0.02, "#e8d5a8", [0, h - 0.01, 0]); R.cart.push({ m, dx, dy, t: 74.7 + i * 0.7 }); });
  R.bigbox = grp(0, 0, 0); box(R.bigbox, 1.1, 1.2, 1.1, "#c79a5a", [0, 0, 0]); box(R.bigbox, 0.28, 0.01, 1.12, "#e8d5a8", [0, 1.19, 0]); box(R.bigbox, 1.12, 0.12, 0.3, "#a8763a", [0, 1.1, 0.5]); sign(R.bigbox, "KALE", 0.7, 0.28, [0, 0.55, 0.56], "#c79a5a", "#4a2e16");
  R.simit = []; for (let i = 0; i < 3; i++) R.simit.push(ball(null, 0.16, "#c47a2e", [0, 0, 0], [1, 0.4, 1]));
  R.ladS = ladder(2.6); R.ladL = ladder(4.6, "#d9d9d9");
  R.cages = [cage(x0 - 5.5, 0.9, -1.9), cage(x0 - 4.9, 0.9, -1.6), cage(x0 - 4.3, 0.9, -1.9)]; R.ctbl = table(x0 - 4.9, -1.8, 1.9);
  R.kem = cat("#e8923a", "#f2b878", "#c0651c"); R.kem.g.scale.set(1.15, 1.15, 1.15);
  R.pas = cat("#8a8f9a", "#d6d9e0"); R.pas.g.scale.set(0.62, 0.62, 0.62);
  R.cup = []; // yok

  // ---------- SOKAK (x = 80) ----------
  const x1 = X.sokak;
  box(null, 70, 0.04, 14, M("#ffffff", { map: T.tiles("#cfcfc8", "#bdbdb4", 18) }), [x1, 0, -2.0]);
  S.row(x1 - 35, x1 + 35, -8.6, { seed: 4 }); S.tree(x1 - 6, -5.5, { type: "round", s: 1 }); S.tree(x1 + 9, -5.5, { type: "round", s: 1.1 }); S.lamp(x1 + 2, -4.5, { on: false }); S.lamp(x1 + 12, -4.5, { on: false });
  S.hills && S.hills(); S.clouds && S.clouds();

  // ---------- BALKON (x = 160) ----------
  const x2 = X.balkon;
  box(null, 70, 0.04, 14, M("#ffffff", { map: T.tiles("#cfcfc8", "#bdbdb4", 18) }), [x2, 0, -2.0]);
  wall(x2, "#f2d6b5", "#e8c49c", "stripe", 8); windowW(x2 - 2.6, 1.4); windowW(x2 + 4.0, 1.4); windowW(x2 - 5.2, 4.4); windowW(x2 + 6.2, 4.4);
  box(null, 5.2, 0.14, 1.6, "#8a5a36", [x2 + 1.2, 2.5, -2.7]); box(null, 5.2, 0.12, 0.1, "#6e4528", [x2 + 1.2, 3.55, -1.95]);
  for (let i = 0; i < 12; i++) box(null, 0.06, 1.0, 0.06, "#6e4528", [x2 + 1.2 - 2.45 + i * 0.445, 2.6, -1.95]);
  box(null, 5.4, 0.12, 0.12, "#2b2633", [x2 + 1.2, 5.4, -2.6]); box(null, 5.4, 0.5, 0.05, "#c4302e", [x2 + 1.2, 5.0, -2.0]);
  R.bc = [-0.5, 1.2, 2.9].map((dx) => { const c = cage(x2 + dx, 3.7, -2.5); return c; });
  door(x2 - 7.5);

  // ---------- PARTİ (x = 240) ----------
  const x3 = X.parti;
  wall(x3, "#ffe0f0", "#ffd0e6", "dots", 6); rug(x3, -0.7, 8, 3.0, "#a05ab8");
  sign(null, "SÜRPRİZ!", 4.2, 1.1, [x3, 4.3, -3.38], "#e8562e", "#fbf5ea");
  table(x3 + 1.2, -2.4, 3.0, "#f4efe4");
  { const g = grp(x3 + 1.2, 0.9, -2.4); cyl(g, 0.6, 0.6, 0.35, "#fbe9f0", [0, 0, 0]); cyl(g, 0.42, 0.42, 0.3, "#f6a8c4", [0, 0.35, 0]); cyl(g, 0.24, 0.24, 0.25, "#fbe9f0", [0, 0.65, 0]); ball(g, 0.09, "#c4302e", [0, 0.95, 0]); }
  const gift = (dx, w, c, q) => { const g = grp(x3 + dx, 0, -1.2); box(g, w, w * 0.8, w, c, [0, 0, 0]); box(g, w * 0.2, w * 0.82, w * 1.02, "#fbf5ea", [0, 0, 0]); if (q) sign(g, "?", 0.5, 0.5, [0, w * 0.4, w * 0.52], c, "#fbf5ea"); return g; };
  gift(3.4, 0.9, "#3f8ad0", true); gift(2.5, 0.6, "#57a860", false);
  for (let i = 0; i < 9; i++) { const bx = x3 - 4.5 + i * 1.15, by = 3.2 + (i % 3) * 0.5; ball(null, 0.3, COLS[i % 6], [bx, by, -2.6], [1, 1.15, 1]); box(null, 0.015, by - 0.1, 0.015, "#ffffff", [bx, 0, -2.6]); }
  R.pb = grp(0, 0, 0); for (let i = 0; i < 3; i++) { ball(R.pb, 0.32, COLS[(i + 1) % 6], [-0.35 + i * 0.35, 0.95 + (i % 2) * 0.25, 0], [1, 1.15, 1]); box(R.pb, 0.015, 0.9 + (i % 2) * 0.25, 0.015, "#ffffff", [-0.35 + i * 0.35, 0, 0]); }

  E.actor("tahsin", TAHSIN); E.actor("nermin", NERMIN); E.actor("riza", RIZA); E.actor("itf", ITF);
  G.forEach((s, i) => E.actor("g" + i, s));
}

// ---------------- çekimler: [başlangıç sn, sahne, kamera A, kamera B] ; kamera = [x, y, z, bakışX, bakışY, fov] ----------------
const SHOTS = [
  [0, "salon", [0, 2.2, 6.8, 0, 1.5, 40], [0, 2.0, 5.8, 0, 1.5, 40]],
  [2.8, "salon", [1.8, 2.0, 6.0, 2.0, 1.4, 40], [2.0, 2.0, 5.2, 2.2, 1.4, 40]],
  [6.23, "salon", [-0.2, 2.0, 5.6, 0, 1.5, 40], [0, 1.9, 4.8, 0, 1.5, 40]],
  [8.54, "salon", [0, 1.9, 6.8, 0, 1.5, 40], [0.2, 1.8, 6.0, 0.2, 1.5, 40]],
  [10.44, "salon", [0, 1.2, 7.0, 0.2, 3.0, 42], [0.2, 1.4, 6.4, 0.2, 3.4, 42]],
  [13.07, "salon", [2, 2.4, 8.6, 1.2, 2.0, 42], [1.2, 2.4, 8.0, 0.8, 2.2, 42]],
  [14.92, "salon", [-1.5, 1.9, 6.4, -2.6, 1.2, 40], [-2.0, 1.8, 5.8, -2.8, 1.2, 40]],
  [17.74, "salon", [0, 1.9, 5.0, -0.2, 1.6, 38], [0, 1.9, 4.2, -0.2, 1.6, 38]],
  [19.87, "salon", [0, 3.0, 10.0, 0, 1.8, 44], [0, 3.2, 11.0, 0, 1.8, 44]],
  [22.67, "salon", [2.0, 2.1, 7.0, 2.8, 1.5, 40], [2.4, 2.0, 6.2, 3.0, 1.5, 40]],
  [24.68, "salon", [2.6, 1.9, 5.4, 3.0, 1.2, 38], [2.8, 1.8, 4.8, 3.0, 1.1, 38]],
  [26.68, "salon", [1.4, 1.9, 6.4, 1.6, 1.5, 40], [1.4, 1.9, 5.6, 1.6, 1.5, 40]],
  [31.83, "salon", [1.4, 2.0, 6.4, 1.6, 1.5, 40], [2.0, 1.9, 5.4, 2.2, 1.2, 38]],
  [35.86, "salon", [1.0, 2.0, 6.4, 1.6, 1.5, 40], [1.4, 2.0, 6.0, 1.8, 1.5, 40]],
  [37.59, "salon", [2.4, 2.0, 6.8, 3.0, 1.5, 40], [2.2, 2.0, 6.2, 2.8, 1.5, 40]],
  [38.86, "salon", [0, 2.8, 8.0, 0.2, 2.2, 42], [0, 2.8, 7.0, 0.2, 2.2, 42]],
  [41.7, "salon", [0.5, 1.9, 4.8, 0.5, 1.5, 38], [0.5, 1.9, 4.2, 0.5, 1.5, 38]],
  [42.65, "salon", [-3.2, 2.3, 6.4, -3.4, 2.0, 40], [-3.0, 2.1, 5.6, -3.0, 1.8, 40]],
  [44.75, "salon", [-2.4, 2.0, 7.0, -2.4, 1.0, 40], [-1.6, 2.0, 6.4, -1.4, 1.0, 40]],
  [46.84, "salon", [-1.0, 1.9, 5.8, -0.9, 1.4, 38], [-0.9, 1.9, 5.2, -0.9, 1.4, 38]],
  [48.26, "salon", [-1.4, 1.5, 4.6, -1.5, 0.8, 38], [-1.4, 1.5, 4.0, -1.5, 0.8, 38]],
  [49.89, "salon", [-0.8, 2.0, 6.6, -0.9, 1.5, 40], [-0.8, 2.0, 5.8, -0.9, 1.5, 40]],
  [53.4, "salon", [2.0, 1.8, 5.8, 2.8, 0.8, 40], [2.4, 1.8, 5.2, 3.0, 0.8, 40]],
  [55.31, "salon", [-0.6, 2.2, 6.0, -0.6, 1.6, 38], [-0.6, 2.1, 5.0, -0.6, 1.6, 36]],
  [56.41, "salon", [-0.8, 2.0, 6.6, -0.8, 1.2, 40], [-0.8, 2.0, 5.8, -0.8, 1.1, 40]],
  [59.9, "salon", [-0.8, 1.6, 5.0, -0.8, 0.6, 38], [-0.4, 1.8, 6.5, -0.4, 0.9, 40]],
  [62.1, "salon", [-0.5, 2.3, 7.6, -0.3, 1.6, 42], [0, 2.2, 8.0, 0, 1.6, 42]],
  [65.72, "salon", [0, 2.0, 6.2, 0, 1.3, 40], [0, 1.9, 5.2, 0, 1.3, 38]],
  [68.45, "salon", [0, 2.0, 5.4, 0, 1.4, 38], [0.1, 2.0, 4.8, 0, 1.4, 36]],
  [69.67, "salon", [0.8, 1.5, 5.6, 1.0, 0.7, 38], [0.9, 1.5, 4.8, 1.0, 0.7, 38]],
  [71.87, "salon", [0, 2.3, 6.8, 0, 1.4, 40], [0.3, 2.3, 6.2, 0.3, 1.4, 40]],
  [74.41, "salon", [0.4, 2.2, 7.4, 0.5, 1.4, 40], [0.6, 2.1, 6.6, 0.7, 1.4, 40]],
  [77.65, "salon", [0.8, 1.8, 5.6, 1.0, 1.0, 38], [0.8, 1.8, 5.0, 1.0, 1.0, 38]],
  [79.0, "salon", [1.4, 2.0, 6.8, 2.0, 1.0, 40], [2.4, 2.0, 6.4, 3.0, 1.0, 40]],
  [81.63, "sokak", [-3.5, 2.4, 8.4, -3.0, 1.2, 42], [-1.5, 2.2, 8.0, -1.0, 1.2, 42]],
  [83.07, "sokak", [-1.5, 2.0, 6.8, -1.0, 1.2, 40], [3.0, 2.0, 6.8, 3.5, 1.2, 40]],
  [84.83, "sokak", [3, 2.8, 9.5, 2.5, 1.4, 44], [8, 2.8, 9.5, 7.5, 1.4, 44]],
  [86.99, "sokak", [8.2, 2.0, 6.2, 8.6, 1.3, 40], [8.6, 2.0, 5.6, 8.9, 1.3, 40]],
  [88.94, "balkon", [-2.0, 2.4, 8.4, -1.0, 1.8, 42], [-1.0, 2.4, 7.8, -0.4, 2.0, 42]],
  [91.84, "balkon", [0.5, 3.0, 7.0, 1.0, 3.3, 44], [1.0, 3.2, 6.6, 1.4, 3.4, 44]],
  [94.19, "balkon", [-0.8, 1.8, 5.2, -0.8, 1.2, 38], [-0.8, 1.8, 4.6, -0.8, 1.2, 38]],
  [95.6, "balkon", [1.2, 3.2, 6.0, 1.4, 3.5, 40], [1.4, 3.2, 5.4, 1.4, 3.5, 40]],
  [97.07, "balkon", [-0.6, 1.9, 5.6, -0.8, 1.2, 38], [-0.8, 1.8, 5.0, -0.8, 1.2, 38]],
  [98.23, "balkon", [1.4, 3.2, 5.6, 1.4, 3.5, 38], [1.4, 3.2, 5.0, 1.4, 3.5, 38]],
  [99.66, "balkon", [0, 2.6, 9.8, 0.5, 1.6, 44], [0, 2.8, 10.8, 0.5, 1.6, 44]],
  [101.07, "salon", [0, 2.0, 7.6, 0.4, 2.2, 42], [0.2, 2.4, 8.2, 0.4, 2.6, 42]],
  [103.26, "salon", [-0.2, 2.2, 7.4, 0, 2.0, 42], [0, 2.3, 7.2, 0.2, 2.2, 42]],
  [105.36, "salon", [0.4, 2.6, 6.6, 0.4, 2.8, 40], [0.4, 2.5, 5.8, 0.4, 2.8, 40]],
  [107.14, "salon", [0, 2.6, 9.0, 0, 1.8, 44], [0, 2.8, 9.6, 0, 1.8, 44]],
  [108.76, "salon", [1.4, 2.4, 7.6, 1.6, 2.0, 42], [1.6, 2.4, 7.0, 1.8, 2.2, 42]],
  [109.62, "salon", [-2.4, 2.0, 6.4, -2.4, 1.2, 40], [-2.0, 2.0, 5.8, -2.0, 1.2, 40]],
  [112.14, "salon", [0, 2.6, 9.4, 0, 1.8, 44], [0, 2.8, 10.0, 0, 1.8, 44]],
  [113.35, "salon", [0.2, 3.0, 8.2, 0.3, 3.4, 42], [0.2, 3.0, 7.6, 0.3, 3.5, 42]],
  [114.32, "salon", [-0.6, 2.0, 5.6, -0.6, 1.3, 38], [-0.6, 2.0, 5.0, -0.6, 1.3, 38]],
  [115.95, "salon", [0.2, 2.0, 7.6, 0, 2.2, 42], [0, 2.0, 7.0, -0.2, 2.0, 42]],
  [119.02, "salon", [-0.2, 2.0, 5.6, -0.4, 1.6, 38], [-0.3, 2.0, 5.0, -0.4, 1.6, 38]],
  [120.47, "salon", [0, 2.6, 9.0, 0, 1.8, 44], [0, 2.6, 8.0, 0, 1.8, 44]],
  [122.03, "salon", [2.4, 2.1, 7.4, 3.0, 1.6, 40], [3.0, 2.0, 6.8, 3.4, 1.6, 40]],
  [123.71, "salon", [2.0, 2.1, 6.4, 2.6, 1.6, 40], [2.4, 2.1, 5.8, 2.4, 1.6, 40]],
  [125.34, "salon", [1.4, 2.0, 5.8, 1.4, 1.6, 38], [1.2, 2.0, 5.2, 1.2, 1.6, 38]],
  [127.18, "salon", [2.8, 1.8, 5.6, 3.0, 1.0, 38], [3.0, 1.8, 4.8, 3.0, 0.9, 36]],
  [130.39, "salon", [2.8, 1.7, 4.8, 3.0, 1.0, 36], [2.9, 1.7, 4.2, 3.0, 1.0, 36]],
  [132.86, "salon", [0.4, 2.2, 7.6, 0.4, 1.6, 42], [0.4, 2.2, 6.8, 0.4, 1.6, 40]],
  [134.09, "salon", [-1.0, 2.0, 6.6, -1.0, 1.5, 40], [-0.8, 2.0, 6.0, -0.8, 1.5, 40]],
  [137.19, "salon", [-0.2, 2.1, 6.0, 0, 1.5, 38], [0, 2.1, 5.4, 0, 1.5, 38]],
  [141.9, "salon", [1.4, 1.9, 6.4, 2.0, 1.2, 40], [1.8, 1.9, 5.8, 2.4, 1.2, 40]],
  [143.24, "salon", [-0.4, 2.1, 6.0, -0.4, 1.5, 38], [-0.6, 2.1, 5.4, -0.6, 1.4, 38]],
  [144.75, "salon", [-1.4, 1.4, 5.0, -1.4, 0.5, 38], [-1.4, 1.4, 4.4, -1.4, 0.5, 36]],
  [146.18, "salon", [-0.4, 1.5, 5.4, -0.8, 0.7, 38], [-0.2, 1.5, 4.8, -0.6, 0.7, 36]],
  [147.83, "salon", [-0.2, 1.4, 4.4, -0.2, 0.7, 36], [-0.2, 1.5, 3.8, -0.2, 0.8, 34]],
  [149.32, "salon", [0, 2.6, 9.0, 0, 1.5, 44], [0, 2.8, 10.0, 0, 1.6, 44]],
  [150.7, "salon", [-0.4, 2.0, 5.8, -0.5, 1.5, 40], [-0.5, 2.0, 4.6, -0.5, 1.5, 36]],
  [154.27, "parti", [-2.0, 2.0, 5.8, -1.8, 1.5, 40], [-1.6, 2.0, 5.2, -1.4, 1.5, 40]],
  [156.33, "parti", [0.6, 2.2, 6.4, 0.6, 1.6, 42], [0.4, 2.1, 5.6, 0.4, 1.6, 40]],
  [160.4, "parti", [1.8, 2.1, 6.2, 1.2, 1.4, 42], [1.0, 2.0, 5.4, 0.8, 1.4, 40]],
  [164.97, "parti", [2.2, 2.0, 5.8, 2.2, 1.4, 40], [2.2, 2.0, 5.0, 2.2, 1.4, 40]],
  [168.76, "parti", [0, 2.4, 6.8, 0, 1.7, 42], [0, 2.2, 6.0, 0, 1.7, 40]],
  [172.31, "parti", [0, 2.0, 5.6, 0, 1.6, 38], [0, 2.0, 4.8, 0, 1.6, 36]],
];
const CHAPTER = [[22.67, "SABAH · 09.00"], [42.65, "MİSAFİR KEDİ"], [56.41, "İP YUMAĞI"], [74.41, "KARTON KALE"], [88.94, "BALKON"], [101.07, "AVİZE"], [113.35, "SAAT 17.00"], [123.71, "TERS KÖŞE"]];

const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const sp = (t, a, b) => ease((t - a) / (b - a));
const lin = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
// kedi yolu: keys [t, x, y, z, rotY, hop]
const kpath = (t, keys) => {
  if (t <= keys[0][0]) return { x: keys[0][1], y: keys[0][2], z: keys[0][3], r: keys[0][4] || 0, moving: false };
  for (let i = 0; i < keys.length - 1; i++) { const a = keys[i], b = keys[i + 1]; if (t >= a[0] && t < b[0]) { const k = ease((t - a[0]) / (b[0] - a[0])); const hop = (b[5] || 0) * Math.sin(Math.PI * k); return { x: a[1] + (b[1] - a[1]) * k, y: a[2] + (b[2] - a[2]) * k + hop, z: a[3] + (b[3] - a[3]) * k, r: b[4] || 0, moving: true }; } }
  const l = keys[keys.length - 1]; return { x: l[1], y: l[2], z: l[3], r: l[4] || 0, moving: false };
};
const seg = (m, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2]; const L = Math.hypot(dx, dy, dz) || 0.01; m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.017, (a[2] + b[2]) / 2); m.scale.set(L, 1, 1); m.rotation.set(0, -Math.atan2(dz, Math.hypot(dx, dy) * (dx >= 0 ? 1 : -1)) * 0, Math.atan2(dy, dx)); m.visible = true; };

export function frame(f, E) {
  const t = f / FPS; let i = SHOTS.length - 1; while (i > 0 && SHOTS[i][0] > t) i--;
  const [t0, key, A0, A1] = SHOTS[i], t1 = i + 1 < SHOTS.length ? SHOTS[i + 1][0] : meta.frames / FPS, p = ease((t - t0) / (t1 - t0));
  const x = X[key], A = [], FX = [], c = A0.map((v, k) => v + (A1[k] - v) * p);
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const act = (id, dx, z, o, y = 0, extra = {}) => A.push({ id, pos: [x + dx, y, z], st: st(o.seed || id.length + 1, o), ...extra });
  const tah = (dx, z, o, y) => act("tahsin", dx, z, { seed: 1, ...o }, y);
  const alt = (a, b, hz = 3) => (Math.floor(t * hz) % 2 ? a : b);
  const fx = (kind, dx, y, z, size, at, dur = 1.0, opt) => { if (t >= at && t < at + dur) FX.push({ kind, pos: [x + dx, y - (kind === "burst" ? 0.25 : 0), z], size: kind === "burst" ? size * 1.6 : size, t: (t - at) / dur, ...(opt ? { opt } : {}) }); };
  const loop = (kind, dx, y, z, size) => FX.push({ kind, pos: [x + dx, y, z], size, t: (t % 1.2) / 1.2 });
  const walk = (from, to, a, b) => { const k = sp(t, a, b); return { x: from + (to - from) * k, o: k > 0 && k < 1 ? { legs: "walk", phase: (t * 1.6) % 1 } : { legs: "stand" } }; };
  const talk = (a, b) => (t >= a && t < b ? E.talk(f, a * FPS, b * FPS) : 0);
  let light = "day", flash = 0;
  const SX = X.salon; const hookOn = t >= 8.54 && t < 22.67;

  // ---- sahne görünürlükleri ----
  const inSalon = key === "salon";
  R.th.forEach((m) => (m.visible = false)); R.simit.forEach((m) => (m.visible = false)); R.cart.forEach((o) => (o.m.visible = false));
  R.bigbox.visible = false; R.ladS.visible = false; R.ladL.visible = false; R.yarn.visible = false;
  R.kem.g.visible = false; R.pas.g.visible = false; R.pb.visible = false;
  R.cages.forEach((g) => (g.visible = false)); R.ctbl.visible = false;
  R.bask.visible = inSalon;
  R.clock9.visible = inSalon && t < 101; R.clock16.visible = inSalon && t >= 101 && t < 112.5; R.clock17.visible = inSalon && t >= 112.5;
  R.bowl.visible = inSalon && t >= 115.6; R.food.scale.set(1, 0.55 * (1 - 0.9 * sp(t, 144.8, 146.2)), 1); R.food.scale.x = 1 - 0.3 * sp(t, 144.8, 146.2);
  // kapı
  const doorOpen = Math.max(sp(t, 22.4, 23.0) * (1 - sp(t, 25.0, 25.8)), sp(t, 37.9, 38.4) * (1 - sp(t, 39.0, 39.6)), sp(t, 121.8, 122.4) * (1 - sp(t, 125.5, 126.3)));
  R.dh.rotation.y = -doorOpen * 1.25;
  // avize sallanma
  R.av.rotation.z = t > 102.7 && t < 120 ? 0.06 * Math.sin(t * 3.1) * (t < 104 ? 1.6 : 0.8) : 0;
  const tailw = (c2, k = 4) => (c2.tail.rotation.z = 0.7 + 0.35 * Math.sin(t * k));
  const setCat = (c2, pth, o = {}) => { const g = c2.g; g.visible = o.visible !== false; g.position.set(pth.x, pth.y, pth.z); g.rotation.y = pth.r; g.rotation.z = o.rz || 0; };

  if (key === "salon") {
    // ===== Tahsin =====
    let tx = -0.3, tz = -0.8, ty = 0, to = { face: "happy", arms: "hang" };
    const sleepyWalk = (fr, to2, a, b) => walk(fr, to2, a, b);
    if (t < 2.8) { to = { face: "happy", arms: alt("wave", "present", 3), look: 0.2 }; }
    else if (t < 6.23) { const w = walk(-0.3, 1.5, 2.8, 3.7); tx = w.x; to = { face: "grin", arms: t < 3.7 ? "hang" : "point", look: 0.9, ...w.o }; }
    else if (t < 8.54) { const w = walk(1.5, -0.2, 6.2, 7.0); tx = w.x; to = { face: t < 7.0 ? "think" : "nervous", arms: t < 7.4 ? "chin" : "shrug", sweat: t > 7.2, look: -0.4, ...w.o }; }
    else if (t < 22.67) { tx = -0.5; tz = -0.8; to = { face: t < 17.74 ? "nervous" : "nervous", arms: t < 13 ? "shrug" : "hip", sweat: true, look: t < 14.92 ? 0.9 : 0.2, headTilt: t >= 10.44 && t < 13 ? -0.15 : 0 }; }
    else if (t < 33.4) { tx = -0.2; to = { face: t < 26 ? "happy" : "smug", arms: t < 26.7 ? "wave" : "present", look: 0.9 }; }
    else if (t < 35.5) { const w = walk(-0.2, 2.1, 33.4, 34.4); tx = w.x; to = { face: "happy", arms: "hold", look: 0.5, ...w.o }; }
    else if (t < 37.6) { tx = 2.0; to = { face: "grin", arms: t < 36.8 ? "cheer" : "wave", look: 0.9 }; }
    else if (t < 41.7) { const w = walk(2.0, 0.1, 38.5, 39.4); tx = w.x; to = { face: t < 40 ? "smug" : "grin", arms: t < 40.2 ? "hip" : "cheer", look: 0.4, ...w.o }; }
    else if (t < 42.65) { tx = 0.1; to = { face: "grin", arms: "cheer", look: 0.2 }; }
    else if (t < 56.41) {
      tx = t < 46.84 ? 0.0 : -0.2; to = { face: t < 44.7 ? "happy" : t < 48.3 ? "shock" : t < 49.89 ? "nervous" : t < 53.4 ? "happy" : "nervous", arms: t < 44.7 ? "cheer" : t < 49.89 ? "shrug" : t < 53.4 ? "present" : "shrug", sweat: t > 47 && (t < 49.9 || t > 55), look: t < 53.4 ? -0.9 : 0.5 };
      if (t >= 47 && t < 49.5) loop("question", tx - 0.1, 3.0, -0.8, 0.5);
      if (t >= 55.31 && t < 56.4) fx("burst", 0.6, 3.1, -0.5, 0.7, 55.4, 1.0, { text: "HATA!", size: 70 });
    }
    else if (t < 74.41) {
      tx = -0.2; to = { face: t < 59.5 ? "happy" : t < 62 ? "wow" : t < 68.45 ? "shock" : t < 69.67 ? "nervous" : t < 71.87 ? "sad" : "nervous", arms: t < 57 ? "reach" : t < 62 ? "present" : t < 68.45 ? "up" : "hang", sweat: t > 66, look: -0.7 };
      if (t >= 68.45 && t < 71.87) to.arms = "hang";
      if (t >= 71.87) { to.face = "nervous"; to.arms = alt("shrug", "up", 2.4); to.sweat = true; tx = -0.2 + 0.08 * Math.sin(t * 9); }
    }
    else if (t < 81.4) { tx = t < 77 ? -0.8 : -0.3; to = { face: t < 77.65 ? "determined" : t < 79 ? "happy" : "shock", arms: t < 77 ? alt("hold", "present", 3) : t < 79 ? "cheer" : "up", look: 0.8, sweat: t > 80 }; if (t >= 80.2) { const w = walk(-0.3, 3.2, 80.2, 81.4); tx = w.x; to = { ...to, legs: "run", phase: (t * 2.4) % 1 }; } }
    else if (t < 101.07) { /* sokak/balkon: aşağıda */ }
    else if (t < 103.26) { tx = -1.0; to = { face: "shock", arms: "up", sweat: true, look: 0.9 }; }
    else if (t < 107.14) { const k = sp(t, 103.4, 104.3); tx = 0.15; tz = -1.4; ty = 0; to = { face: t < 105.36 ? "determined" : "shock", arms: t < 105.4 ? "reach" : "up", sweat: t > 105.4, look: 0.1 }; if (t >= 103.4) { ty = 0.5 + 1.0 * k - (t > 106 ? 0.9 * sp(t, 106, 106.8) : 0); } }
    else if (t < 113.35) { tx = -0.5; to = { face: "nervous", arms: t < 109 ? "shrug" : t < 111 ? "hip" : "shrug", sweat: true, look: 0.9 }; }
    else if (t < 114.32) { tx = -0.5; to = { face: "wow", arms: "up", look: 0.9 }; if (t >= 113.4 && t < 114.3) loop("exclaim", -0.5, 3.0, -0.8, 0.5); }
    else if (t < 115.95) { const w = walk(-0.5, -0.6, 114.32, 114.8); tx = w.x; to = { face: "determined", arms: "present", look: 0.5 }; fx("burst", 0.0, 2.6, -0.4, 0.55, 114.9, 0.9, { text: "TIK!", size: 80 }); }
    else if (t < 122.03) { tx = -0.6; to = { face: t < 119.0 ? "wow" : "happy", arms: t < 119 ? "up" : "cheer", look: 0.5 }; }
    else if (t < 132.86) { tx = -0.5; to = { face: t < 125.34 ? "happy" : t < 127.18 ? "happy" : "grin", arms: t < 125.34 ? "cheer" : "present", look: 0.9 }; }
    else if (t < 150.7) { tx = -0.5; to = { face: t < 143.24 ? "shock" : t < 144.75 ? "nervous" : t < 147 ? "think" : "nervous", arms: t < 143.24 ? "up" : t < 146 ? "chin" : "shrug", sweat: t > 142, look: t < 143.24 ? 0.9 : 0.3 }; }
    else { tx = -0.5; to = { face: "nervous", arms: "shrug", sweat: true, look: 0.3 }; }
    if (t >= 113.35) tz = -0.3;
    if (t < 81.4 || t >= 101.07) {
      // Tahsin üstünde kedi taşıyıp taşımadığına göre
      tah(tx, tz, to, ty);
    }
    R.ladS.visible = t >= 103.26 && t < 107.14; if (R.ladS.visible) { R.ladS.position.set(SX + 0.4, 0, -1.6); R.ladS.rotation.z = -0.28; }
    const ladLon = t < 22.67 || t >= 108.76; R.ladL.visible = (hookOn || t >= 108.76) && t < 154; if (R.ladL.visible) { R.ladL.position.set(SX + 2.0, 0, -1.5); R.ladL.rotation.z = 0.42; }
    // taşan sepet
    const RX = (t < 24.68 ? 3.9 : t < 34 ? 3.0 : 3.9);
    const bk = { x: 3.0, y: 0, z: -0.9 };
    if (t >= 22.67 && t < 33.4) { bk.x = 3.0 + 0.1; bk.y = 0.55; bk.z = -1.0; }
    else if (t >= 33.4 && t < 35.5) { const k = sp(t, 33.4, 35.2); bk.x = 3.1 + (3.0 - 3.1) * k; bk.y = 0.55 * (1 - k); }
    if (t >= 22.67 && t < 22.9) bk.x = 3.1 + 0.6 * (1 - sp(t, 22.67, 22.9));
    R.bask.position.set(SX + bk.x, bk.y, bk.z);
    // Rıza
    const rizaIn = (t >= 22.67 && t < 39.6) || (t >= 122.03);
    if (rizaIn) {
      let rx = 3.0, rz = -1.0, ro = { face: "happy", arms: "hold", look: -0.9, talk: 0 };
      if (t >= 22.67 && t < 39.6) { const wi = walk(4.0, 3.0, 22.67, 23.6), wo = walk(3.0, 4.0, 37.6, 38.6); rx = t < 30 ? wi.x : wo.x; ro = { ...(t < 30 ? wi.o : wo.o), face: "happy", arms: t < 33.4 ? (t < 26.68 ? "hold" : alt("hold", "present", 2.2)) : t < 37.6 ? "wave" : "wave", look: -0.9, talk: talk(24.68, 31.5) + talk(31.8, 35.4) };
        if (t >= 33.4 && t < 37.6) { ro.arms = "present"; } if (t >= 38.6) { ro.arms = "wave"; } }
      else { const wi = walk(4.0, 1.8, 122.03, 123.9), wo = 0; rx = wi.x; ro = { ...wi.o, face: t < 127.2 ? "happy" : "laugh", arms: t < 125.3 ? "hold" : t < 127.2 ? "cheer" : t < 128.6 ? "reach" : "present", look: -0.9, talk: talk(125.34, 127.18) }; rz = -0.9; if (t >= 134.4) ro.face = "shock"; if (t >= 140 && t < 143.24) { ro.arms = "shrug"; ro.face = "nervous"; } if (t >= 146.18) { ro.face = "sad"; ro.arms = "shrug"; } }
      act("riza", rx, rz, { seed: 6, ...ro });
    }
    // tablo (hook) ve kalabalık
    const crowdT = [[-3.6, -0.7], [-2.7, -1.5], [1.6, -1.9], [2.6, -2.2], [-1.6, -2.1], [3.4, -1.3]];
    const showCrowd = hookOn || (t >= 107.14 && t < 154);
    if (showCrowd) {
      const tl = hookOn ? 0 : t < 122 ? 1 : 2;
      crowdT.forEach(([cx, cz], k) => {
        const appear = hookOn ? 0 : 107.14 + k * 0.28; if (t < appear) return;
        let o = { face: "wow", arms: alt("cheer", "point", 2 + k * 0.4), look: -0.3 + (k % 3) * 0.3 };
        if (tl === 0) o = { face: k % 2 ? "wow" : "happy", arms: k % 3 === 0 ? "point" : "cheer", look: 0.1 };
        if (t >= 109.62 && t < 112.5 && k === 2) o.prop = { kind: "cup", hand: "r" };
        if (t >= 110.6 && t < 113 && k === 3) o.prop = { kind: "cup", hand: "r" };
        if (t >= 113.35 && t < 115.95) { o.face = "wow"; o.arms = "up"; }
        if (t >= 120.47 && t < 122.5) { o = { face: "laugh", arms: "cheer", look: 0, ...(o.prop ? { prop: o.prop } : {}) }; }
        if (t >= 122.5) { o = { face: t >= 134 ? "shock" : "grin", arms: t >= 134 ? "up" : "present", look: t >= 132.86 ? -0.3 : 0.9 }; }
        if (t >= 150) { o.face = "laugh"; o.arms = alt("cheer", "present", 2); }
        act("g" + k, cx, cz, { seed: 30 + k, ...o });
      });
    }
    if (hookOn || (t >= 108.76 && t < 154)) act("itf", 2.7, -0.6, { seed: 9, face: t < 22.67 ? "determined" : t < 112 ? "determined" : "shrug", arms: t < 22.67 ? "hold" : "hold", look: -0.4 });
    if ((t >= 107.5 && t < 154) || hookOn) act("nermin", -0.9, -1.3, { seed: 5, face: t >= 134 && t < 140 ? "angry" : t < 22.67 ? "nervous" : "wow", arms: t >= 134 && t < 142.9 ? "point" : t >= 142.9 ? "shrug" : alt("cheer", "point", 2), look: 0.4 });
    if (t >= 134.09 && t < 142.9) fx("burst", -1.2, 3.4, -1.3, 0.8, 136.0, 3.5, { text: "KEMAL!", size: 78 });
    if (t >= 134.09 && t < 136) fx("exclaim", -1.3, 3.3, -1.3, 0.6, 134.1, 1.8);
    R.cages.forEach((g) => (g.visible = hookOn || (t >= 107.14 && t < 154))); R.ctbl.visible = R.cages[0].visible;
    R.simit.forEach((m, k) => { m.visible = t >= 110.8 && t < 154; m.position.set(SX - 3.1 + k * 0.3 - 0.3 + 0.0, 0.0 + 0.0, -1.2); m.position.y = 0.9 + k * 0.001; m.position.z = -1.0 + (k % 2) * 0.2; m.position.x = SX - 3.3 + 0.0 + k * 0.0; });

    // ===== Kemal =====
    let K = null, kEat = false, kz = 0;
    if (hookOn) { K = { x: 0.2, y: 3.62, z: -1.2, r: 0 }; tailw(R.kem, 3); }
    else if (t >= 44.75 && t < 59.5) K = kpath(t, [[44.75, -5.2, 2.6, -2.6, 0, 0], [45.9, -3.4, 0, -1.4, 0, 0.7], [47.2, -1.5, 0, -0.9, 0, 0.1], [59.5, -1.5, 0, -0.9, 0, 0]]);
    else if (t >= 59.5 && t < 74.41) K = kpath(t, [[59.5, -1.5, 0, -0.9, 0, 0], [60.3, -0.6, 0, -0.7, 0, 0.35], [62.0, -2.2, 0.8, -2.1, Math.PI, 0.7], [63.8, 1.2, 0, -1.0, 0, 1.0], [65.5, -1.0, 0, -0.5, Math.PI, 0.6], [67.5, 1.0, 0, -0.5, 0, 0.6], [69.67, 1.3, 0, -0.6, 0, 0.4], [70.6, 1.4, 0, -0.6, 0, 0], [74.41, 1.4, 0, -0.6, 0, 0]]);
    else if (t >= 74.41 && t < 81.4) K = kpath(t, [[74.41, 1.4, 0, -0.6, 0, 0], [77.4, 1.4, 0, -0.6, 0, 0], [78.4, 1.8, 0.35, -0.9, 0, 0.8], [81.4, 1.8, 0.35, -0.9, 0, 0]]);
    else if (t >= 101.07 && t < 154) K = kpath(t, [[101.07, 1.6, 0, -0.8, 0, 0], [102.0, 1.6, 0, -0.8, 0, 0], [102.9, 0.2, 3.62, -1.2, 0, 1.6], [115.95, 0.2, 3.62, -1.2, 0, 0], [117.3, -0.9, 4.1, -1.0, 0, 0.0], [119.0, -0.25, 1.1, -0.35, 0, 0.3], [143.3, -0.25, 1.1, -0.35, 0, 0], [144.5, -1.6, 0, -0.6, 0, 0.9], [154, -1.6, 0, -0.6, 0, 0]]);
    if (K) {
      const asleep = t >= 70.6 && t < 74.41; const eating = t >= 144.75 && t < 147;
      setCat(R.kem, K, { rz: asleep ? 0.02 : eating ? 0.1 * Math.sin(t * 9) : 0 });
      { const sc = t >= 119.5 && t < 143.3 ? 0.85 : 1.15; R.kem.g.scale.set(sc, asleep ? 0.8 : sc, sc); }
      tailw(R.kem, asleep ? 0.8 : K.moving ? 7 : 3);
      if (t >= 44.75 && t < 59.5) fx("hearts", K.x, 1.8, K.z, 0.01, 0, 0.01);
      if (asleep) loop("zzz", K.x, 1.2, K.z, 0.5);
      if (t >= 117.3 && t < 119) R.kem.g.rotation.z = 6.28 * sp(t, 117.3, 119);
    }
    // ===== Paşa =====
    if (t >= 128.6) {
      const PK = kpath(t, [[128.6, 3.0, 0.3, -0.9, Math.PI, 0], [130.4, 3.0, 0.75, -0.9, Math.PI, 0.05], [132.5, 2.4, 0, -0.8, Math.PI, 0.8], [146.18, 2.4, 0, -0.8, Math.PI, 0], [147.4, -0.5, 0, -0.5, Math.PI, 0.2], [154, -0.5, 0, -0.5, Math.PI, 0]]);
      setCat(R.pas, PK); tailw(R.pas, 5);
      if (t >= 147.83 && t < 150.4) { FX.push({ kind: "burst", pos: [x - 0.5, 1.4, -0.4], size: 1.5 + 0.0, t: lin(t, 147.83, 150.4), opt: { text: "MİYAAAV…", size: 70 } }); }
    }
    R.lid.rotation.x = -1.8 * sp(t, 127.2, 128.2) + 0 ; R.lid.position.set(0, 0.5, -0.3);
    if (t < 127.2) R.lid.rotation.x = 0;
    // ===== ip yumağı / iplikler =====
    if (t >= 56.8 && t < 74.41) {
      R.yarn.visible = true; let yp;
      if (t < 57.6) { const k = sp(t, 56.8, 57.6); yp = [-0.5 - 0.7 * k, 1.1 - 0.9 * k + 0.4 * Math.sin(Math.PI * k), -0.6]; }
      else if (t < 59.9) yp = [-1.2, 0.2, -0.6];
      else { const k = sp(t, 59.9, 62.5); yp = [-1.2 + 2.6 * k, 0.2 + 0.6 * Math.sin(Math.PI * k), -0.5]; if (t >= 62.5) yp = [1.4, 0.2, -0.5]; }
      R.yarn.position.set(SX + yp[0], yp[1] + 0.2, yp[2]); R.yarn.rotation.z = t * 6;
      const SOF = [-2.4, 1.3, -2.2], LAMP = [1.55, 2.3, -2.7], TH = (dy) => [-0.2 + 0.05 * Math.sin(t * 5), dy, -0.7];
      const S2 = [[62.1, SOF, TH(1.0)], [62.3, [-2.4, 0.9, -2.2], LAMP], [63.82, LAMP, TH(1.5)], [64.2, LAMP, TH(0.5)], [65.72, SOF, TH(0.3)], [66.3, [1.4, 0.1, -0.5], TH(0.3)], [66.9, [-1.4, 0.1, -0.6], TH(0.6)], [67.4, [1.55, 1.8, -2.7], TH(0.9)], [67.8, SOF, TH(1.4)]];
      S2.forEach(([ts, a, b], k) => { if (t >= ts && t < 72.5 + k * 0.15) seg(R.th[k], [SX + a[0], a[1], a[2]], [SX + b[0], b[1], b[2]]); });
      if (t >= 68.45 && t < 73.9) { const fade = t < 72.2 ? 1 : 0; [0.4, 0.8, 1.2, 1.6].forEach((yy, k) => { if (!fade && t > 72.2 + k * 0.4) return; seg(R.th[10 + k], [SX - 0.62, yy, -0.45], [SX + 0.22, yy + 0.05, -0.45]); }); seg(R.th[14], [SX - 0.6, 0.3, -0.45], [SX + 0.2, 1.7, -0.45]); seg(R.th[15], [SX - 0.6, 1.7, -0.45], [SX + 0.2, 0.3, -0.45]); }
      if (t >= 69.67 && t < 71.5) seg(R.th[16], [SX + 1.2, 0.3, -0.6], [SX - 0.1, 0.8, -0.6]);
    }
    // ===== karton kale =====
    if (t >= 74.7 && t < 81.4) {
      R.cart.forEach((o, k) => { const a = lin(t, o.t, o.t + 0.4); if (a <= 0) return; o.m.visible = true; o.m.position.set(SX + 0.2 + o.dx - 0.9 + (k > 1 ? 0.9 : 0), o.dy - (1 - ease(a)) * 1.5, -1.6 + (k % 2) * 0.2); });
    }
    if (t >= 77.0 && t < 81.4) { R.bigbox.visible = true; R.bigbox.position.set(SX + 1.8 + (t > 79 ? 2.0 * sp(t, 79, 81.4) : 0), 0, -0.9); R.bigbox.rotation.z = t > 79 ? 0.06 * Math.sin(t * 9) : 0; if (t > 79) { R.kem.g.position.x = R.bigbox.position.x; } }
    if (t >= 74.41 && t < 77.6) { /* Tahsin kutu hazırlığı: yan mimik */ }
    if (t >= 77.65 && t < 79) fx("burst", 1.8, 2.4, -0.5, 0.5, 78.0, 0.9, { text: "HOP!", size: 70 });
    if (t >= 79.0 && t < 81.4) { fx("burst", 2.4, 2.8, -0.5, 0.55, 79.2, 1.2, { text: "?!", size: 90 }); }
  }

  if (key === "sokak") {
    const bx = -3.0 + 11.0 * lin(t, 81.63, 88.5);
    R.bigbox.visible = true; R.bigbox.position.set(x + bx, 0.04 + 0.06 * Math.abs(Math.sin(t * 8)), -0.9); R.bigbox.rotation.z = 0.07 * Math.sin(t * 8);
    setCat(R.kem, { x: x + bx, y: 0.35, z: -0.9, r: 0 }); R.kem.g.scale.set(1.15, 1.15, 1.15);
    const run = { legs: "run", phase: (t * 2.6) % 1 };
    tah(bx - 1.9, -0.7, { face: "shock", arms: "up", sweat: true, look: 0.9, ...run });
    for (let k = 0; k < 8; k++) { if (t < 83.0 + k * 0.5) continue; const bk = bx - 3.2 - k * 0.75; act("g" + k, bk - x + x, -0.5 - (k % 3) * 0.55, { seed: 30 + k, face: k % 2 ? "laugh" : "grin", arms: alt("cheer", "up", 3), look: 0.9, ...{ legs: "run", phase: (t * 2.4 + k * 0.17) % 1 } }); }
    // yolda kalan: yeni gelenler
    if (t >= 86.99) { act("g7", bx + 1.6, -1.2, { seed: 37, face: "think", arms: "shrug", look: -0.8 }); fx("burst", bx + 1.6, 3.2, -1.2, 0.6, 87.9, 0.7, { text: "MAÇ MI?", size: 56 }); }
    if (t < 83) fx("burst", bx, 2.0, -0.9, 0.5, 81.7, 1.0, { text: "KUTU!", size: 70 });
  }
  if (key === "balkon") {
    R.bigbox.visible = true; R.bigbox.position.set(x - 0.9, 0, -0.5); R.bigbox.rotation.z = 0;
    setCat(R.kem, { x: x - 0.9, y: 0.35, z: -0.5, r: 0 }); R.kem.g.scale.set(1.15, 1.15, 1.15); tailw(R.kem, 6);
    tah(-3.0, -0.4, { face: t < 91.84 ? "nervous" : t < 97 ? "think" : "shock", arms: t < 97 ? "shrug" : "up", sweat: true, look: 0.9 });
    act("nermin", 1.6, -2.7, { seed: 5, face: t < 94 ? "happy" : t < 97 ? "wow" : "shock", arms: t < 97 ? alt("wave", "present", 2) : "up", look: -0.2 }, 2.6);
    const back = sp(t, 99.66, 100.7);
    for (let k = 0; k < 6; k++) act("g" + k, -4.5 + k * 0.7 - back * 1.0 * (k % 2 ? 1 : -1) + back * 0.0, -0.6 - (k % 3) * 0.55, { seed: 30 + k, face: t < 97 ? "wow" : "shock", arms: t < 97 ? "point" : "up", look: 0.2 });
    if (t >= 97.07 && t < 98.3) fx("burst", -0.9, 1.9, -0.5, 0.7, 97.07, 1.2, { text: "MİYAV!", size: 80 });
    if (t >= 98.23 && t < 99.7) R.bc.forEach((g, k) => fx("burst", 0.3 + k * 1.3, 4.7, -2.4, 0.5, 98.23 + k * 0.12, 1.2, { text: "miyav", size: 46 }));
    if (t >= 94.19 && t < 97) fx("hearts", 0.4, 4.6, -2.4, 0.01, 0, 0.01);
    R.bc.forEach((g, k) => { g.rotation.z = 0.05 * Math.sin(t * 3 + k) * (t > 95.6 ? 1.4 : 0.5); });
  }
  if (key === "parti") {
    const w = walk(-1.8, -0.3, 154.4, 155.6);
    const pa = t < 156.33 ? { face: "happy", arms: "cheer", look: 0.6, ...w.o } : t < 164.97 ? { face: "grin", arms: alt("present", "cheer", 1.6), look: 0.8 } : t < 168.76 ? { face: "think", arms: "chin", look: 0.8 } : t < 172.31 ? { face: "happy", arms: "wave", look: 0.5 } : { face: "laugh", arms: "wave", look: 0.5 };
    let px = t < 156.33 ? w.x : t < 164.97 ? -0.3 + 0.0 : 1.9; if (t >= 164.97) px = 1.9; if (t >= 168.76) px = 0;
    tah(px, -0.8, pa);
    R.pb.visible = t < 168.76 ? true : true; R.pb.position.set(x + px + 0.55, 1.0, -0.6 + 0.0);
    if (t >= 156.33 && t < 164.97) fx("burst", 0.8, 3.0, -1.4, 0.7, 157.0, 2.2, { text: "PARTİ!", size: 80 });
    if (t >= 164.97 && t < 168.76) loop("question", px, 3.1, -0.8, 0.55);
    if (t >= 168.76) loop("sparkle", px + 0.6, 2.8, -0.8, 0.5);
    if (t >= 170 && t < 172) fx("stars", -1.5, 2.2, -0.8, 0.8, 170.0, 1.2);
  }
  for (const [at] of CHAPTER) if (t >= at && t < at + 0.15) flash = Math.max(flash, 0.7 * (1 - (t - at) / 0.15));
  if (t >= 113.35 && t < 122.03) light = "golden";
  const cam = { pos: [x + c[3] + (c[0] - c[3]) * 0.85, c[4] + (c[1] - c[4]) * 0.85, -1 + (c[2] + 1) * 0.84], look: [x + c[3], c[4], -1], fov: c[5] };

  const overlay = (g, w, h) => {
    const txt = (s, X0, Y0, size, col = "#fff", align = "center", lw = 14) => { g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; g.textAlign = align; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = lw; g.strokeStyle = "#1d1622"; if (lw) g.strokeText(s, X0, Y0); g.fillStyle = col; g.fillText(s, X0, Y0); };
    const card = (X0, Y0, W0, H0, accent) => { g.fillStyle = "rgba(29,22,34,0.92)"; g.beginPath(); g.roundRect(X0, Y0, W0, H0, 30); g.fill(); g.fillStyle = accent; g.fillRect(X0 + 30, Y0, W0 - 60, 12); };
    if (t < 8.54) { card(w / 2 - 560, 40, 1120, 250, "#ffc46a"); txt("TUHAF TAHSİN", w / 2, 128, 112, "#ffc46a", "center", 0); txt("Tahsin Kedi Bakıyor!", w / 2, 232, 66, "#fbf5ea", "center", 0); }
    const ch = CHAPTER.find(([at]) => t >= at && t < at + 2.6); if (ch) { g.font = "900 56px CizgiFont, Nunito, sans-serif"; const W0 = g.measureText(ch[1]).width + 80; card(50, 46, W0, 106, "#e8562e"); txt(ch[1], 90, 104, 56, "#fbf5ea", "left", 0); }
    if (t >= 150.7 && t < 154.27) { card(w / 2 - 600, 60, 1200, 260, "#ffc46a"); txt("Sen olsan o kediye", w / 2, 140, 78, "#fbf5ea", "center", 0); txt("ne yapardın?", w / 2, 236, 88, "#ffc46a", "center", 0); if (t >= 152.2) txt("Yorumlara yaz!", w / 2, 390, 70, "#7ee29a"); }
    if (t >= 154.27) { card(w / 2 - 620, 46, 1240, 250, "#e8562e"); txt("YARIN · 16.00", w / 2, 128, 76, "#fbf5ea", "center", 0); txt("Tahsin Sürpriz Parti Hazırlıyor!", w / 2, 222, 70, "#ffc46a", "center", 0); if (t >= 168.76) txt("Abone ol!", w / 2, 380, 76, "#7ee29a"); }
    const s = SUBS.find(([a, b]) => t >= a && t < b);
    if (s) { let size = 58; g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; while (g.measureText(s[2]).width > w - 160 && size > 36) { size -= 2; g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; } txt(s[2], w / 2, h - 80, size); }
  };
  return { cam, light, flash, dof: { focus: Math.max(3, c[2] + 1), amount: 1.5 }, actors: A, fx: FX, overlay };
}
