// Tuhaf Tahsin · Uzun bölüm 1 · Misafir Geliyor! (16:9, 20 fps). Zamanlar saniye (seslendirmeye göre).
import { TAHSIN } from "./tahsin.js";
import { SUBS } from "./subs.js";
const FPS = 20;
export const meta = { fps: FPS, frames: Math.round(179.6 * FPS), captions: false };

const P = (o) => ({ skin: "#ffffff", shoes: "#2b2633", ...o });
const NERMIN = P({ shirt: "#e8a23a", dress: "#2f8a9a", hair: "bun", hairCol: "#8a8a92", glasses: true, seed: 5 });
const RIZA = P({ shirt: "#7a5ab0", pants: "#3a3a44", hair: "short", hairCol: "#8a8a92", moustache: "#8a8a92", build: "stout", seed: 6 });
const COCUK = P({ shirt: "#3f8ad0", pants: "#f6c64a", shoes: "#ffffff", hair: "short", hairCol: "#6b3a1a", build: "kid", seed: 7 });
const TEYZE = ["#c4302e", "#57a860", "#a05ab8", "#3f8ad0", "#e87a9a", "#8a5a36", "#d99a2e", "#2f8a4a"].map((c, i) => P({ shirt: c, dress: c, hair: "bun", hairCol: i % 2 ? "#8a8a92" : "#c9c9d2", glasses: i % 3 === 0, build: i % 2 ? "stout" : "adult", seed: 10 + i }));
const G = [["#3f8ad0", "short"], ["#57a860", "long"], ["#c4302e", "spiky"], ["#e8a23a", "bun"], ["#a05ab8", "part"], ["#2f8a9a", "short"], ["#d9577a", "long"], ["#6e7687", "part"]].map(([c, h], i) => P({ shirt: c, pants: "#3a3a44", hair: h, hairCol: i % 2 ? "#6b3a1a" : "#1d1622", seed: 30 + i }));
const COLS = ["#e8562e", "#f6c64a", "#3f8ad0", "#57a860", "#a05ab8", "#e87a9a"];
const R = {};
// sahne merkezleri
const X = { kanca: 0, sabah: 40, temizlik: 80, market: 120, cay: 160, sofra: 200, kapi: 280, outro: 320 };

export function build(E) {
  const { T } = E;
  const M = (c, o) => E.mat(c, o);
  const grp = (x, y = 0, z = 0, p = null) => E.group(p, [x, y, z]);
  const box = (p, w, h, d, c, pos) => E.box(w, h, d, typeof c === "string" ? M(c) : c, pos, p ? { parent: p } : {});
  const cyl = (p, rt, rb, h, c, pos, o = {}) => E.cyl(rt, rb, h, M(c), pos, { seg: 16, ...o, ...(p ? { parent: p } : {}) });
  const ball = (p, r, c, pos, scale) => E.sphere(r, M(c), pos, { seg: 14, ...(scale ? { scale } : {}), ...(p ? { parent: p } : {}) });
  const sign = (p, txt, w, h, pos, bg = "#2b2633", fg = "#ffffff") => { const m = E.label(T.sign(txt, { bg, fg, w: 1024, h: Math.round(1024 * h / w), size: Math.round(660 * h / w) }), w, h, pos); if (p) p.add(m); return m; };
  R.sign = sign;
  // zemin + duvar (yan duvarsız set)
  E.ground(T.planks("#a8764a"), 700, 1);
  const wall = (x, wpA, wpB, style = "stripe", segs = 6) => { const tex = T.wallpaper(wpA, wpB, style); for (let i = 0; i < segs; i++) { const cx = x + (i - (segs - 1) / 2) * 4; box(null, 4, 6.4, 0.2, M("#ffffff", { map: tex }), [cx, 0, -3.6]); box(null, 4, 0.25, 0.08, "#8a5a36", [cx, 0, -3.45]); } };
  const rug = (x, z, w, d, c) => box(null, w, 0.02, d, c, [x, 0, z]);
  const frame = (x, y, c) => { box(null, 1.2, 0.9, 0.08, "#6e4528", [x, y, -3.45]); box(null, 1.0, 0.7, 0.1, c, [x, y + 0.1, -3.43]); };
  const windowW = (x, y = 1.7) => { box(null, 2.0, 1.7, 0.08, "#fbf5ea", [x, y, -3.46]); box(null, 1.8, 1.5, 0.1, "#9fd0f0", [x, y + 0.1, -3.44]); box(null, 0.08, 1.5, 0.12, "#fbf5ea", [x, y + 0.1, -3.42]); ball(null, 0.22, "#f6c64a", [x + 0.45, y + 1.2, -3.36], [1, 1, 0.2]); };
  const sofa = (x, z, c = "#c4553f") => { const g = grp(x, 0, z); box(g, 2.6, 0.55, 0.9, c, [0, 0.15, 0]); box(g, 2.6, 0.9, 0.25, c, [0, 0.45, -0.4]); for (const d of [-1.4, 1.4]) box(g, 0.25, 0.85, 0.95, c, [d, 0.1, 0]); return g; };
  const table = (x, z, w, c = "#8a5a36", cloth) => { const g = grp(x, 0, z); box(g, w, 0.09, 1.0, cloth || c, [0, 0.8, 0]); for (const d of [-w / 2 + 0.12, w / 2 - 0.12]) box(g, 0.1, 0.8, 0.8, "#6e4528", [d, 0, 0]); if (cloth) box(g, w, 0.24, 0.04, cloth, [0, 0.62, 0.5]); return g; };
  const sock = (p, x, y, z, c) => { const g = grp(x, y, z, p); box(g, 0.14, 0.36, 0.08, c, [0, 0, 0]); box(g, 0.28, 0.14, 0.08, c, [0.08, 0, 0]); box(g, 0.15, 0.06, 0.09, "#ffffff", [0, 0.3, 0]); return g; };
  const pillow = (p, x, y, z, c) => { const g = grp(x, y, z, p); ball(g, 0.3, c, [0, 0, 0], [1.3, 0.9, 0.5]); return g; };
  const karpuz = (p, x, y, z) => { const g = grp(x, y, z, p); ball(g, 0.45, "#3f8a3f", [0, 0, 0], [1.15, 1, 1]); for (const a of [-0.6, 0, 0.6]) ball(g, 0.452, "#1f5a2a", [a * 0.25, 0, 0], [0.18, 1.0, 1.005]); return g; };
  const bike = (p, x, y, z) => { const g = grp(x, y, z, p); const TH = E.THREE; R.tor = R.tor || new TH.TorusGeometry(0.42, 0.055, 8, 26);
    for (const d of [-0.6, 0.6]) { const m = new TH.Mesh(R.tor, M("#2b2633")); m.position.set(d, 0, 0); m.castShadow = true; g.add(m); box(g, 0.8, 0.02, 0.02, "#9aa4b2", [d, 0, 0]); box(g, 0.02, 0.8, 0.02, "#9aa4b2", [d, -0.4, 0]); }
    const bar = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1); const b = grp((x1 + x2) / 2, (y1 + y2) / 2, 0.06, g); b.rotation.z = Math.atan2(y2 - y1, x2 - x1); box(b, L, 0.07, 0.07, "#e8562e", [0, -0.035, 0]); };
    bar(-0.6, 0, -0.15, 0.45); bar(-0.6, 0, 0.05, 0); bar(0.05, 0, -0.15, 0.45); bar(-0.15, 0.45, 0.45, 0.45); bar(0.05, 0, 0.45, 0.45); bar(0.6, 0, 0.42, 0.65);
    box(g, 0.3, 0.08, 0.14, "#1d1622", [-0.18, 0.5, 0.06]); box(g, 0.3, 0.06, 0.1, "#1d1622", [0.45, 0.66, 0.06]); return g; };
  const wardrobe = (x, z) => { const g = grp(x, 0, z); box(g, 2.0, 3.0, 0.1, "#5a3a22", [0, 0, -0.4]); for (const d of [-1.0, 1.0]) box(g, 0.1, 3.0, 0.9, "#8a5a36", [d, 0, 0]); box(g, 2.1, 0.12, 0.95, "#8a5a36", [0, 3.0, 0]); box(g, 2.1, 0.12, 0.95, "#8a5a36", [0, 0, 0]);
    const doors = [-1, 1].map((s) => { const h = grp(s * 0.98, 0.12, 0.45, g); box(h, 0.96, 2.88, 0.08, "#a86f42", [-s * 0.49, 0, 0]); box(h, 0.7, 2.4, 0.03, "#96603a", [-s * 0.49, 0.24, 0.05]); ball(h, 0.07, "#f6c64a", [-s * 0.86, 1.4, 0.09]); return h; });
    return { g, doors }; };
  const cat = (x, z) => { const g = grp(x, 0, z); ball(g, 0.28, "#e8923a", [0, 0.28, 0], [1.4, 1, 1]); ball(g, 0.22, "#e8923a", [0.38, 0.62, 0.05]); for (const d of [-0.11, 0.11]) E.cone(0.08, 0.18, M("#e8923a"), [0.38 + d, 0.76, 0.05], { parent: g }); for (const d of [-0.07, 0.07]) ball(g, 0.035, "#1d1622", [0.4 + d, 0.66, 0.26]); ball(g, 0.03, "#e87a9a", [0.4, 0.58, 0.28]);
    const tail = grp(-0.36, 0.3, 0, g); box(tail, 0.08, 0.55, 0.08, "#e8923a", [0, 0, 0]); tail.rotation.z = 0.7; for (const d of [-0.22, 0.22]) box(g, 0.1, 0.2, 0.1, "#e8923a", [d, 0, 0.1]); return { g, tail }; };
  const broom = (p, x, y, z) => { const g = grp(x, y, z, p); cyl(g, 0.035, 0.035, 1.3, "#d9a85a", [0, 0.35, 0]); box(g, 0.42, 0.4, 0.14, "#e8c24a", [0, 0, 0]); box(g, 0.3, 0.07, 0.16, "#c4302e", [0, 0.34, 0]); return g; };
  const cart = (x, z, seed) => { const g = grp(x, 0, z); const col = "#8f98a6"; box(g, 1.15, 0.06, 0.65, col, [0, 0.45, 0]); for (const zz of [-0.33, 0.33]) { box(g, 1.2, 0.05, 0.04, col, [0, 0.98, zz]); for (let i = 0; i < 7; i++) box(g, 0.03, 0.55, 0.03, col, [-0.57 + i * 0.19, 0.47, zz]); } for (const d of [-0.59, 0.59]) box(g, 0.04, 0.55, 0.66, col, [d, 0.47, 0]); box(g, 0.1, 0.08, 0.72, "#e8562e", [-0.65, 1.02, 0]);
    for (const dx of [-0.45, 0.45]) for (const zz of [-0.25, 0.25]) { box(g, 0.04, 0.3, 0.04, col, [dx, 0.14, zz]); ball(g, 0.09, "#2b2633", [dx, 0.09, zz]); }
    for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) box(g, 0.25, 0.28 + ((i + r + seed) % 3) * 0.07, 0.36, COLS[(i + r + seed) % 6], [-0.4 + i * 0.27, 0.5 + r * 0.31, 0]);
    return g; };

  // ---- 0 kanca: salon + titreyen dolap + dış kapıda Nermin ----
  wall(X.kanca, "#cfe0ff", "#bdd2fa", "dots"); rug(X.kanca, -0.8, 5, 2.4, "#c4553f");
  R.w0 = wardrobe(X.kanca - 0.6, -2.4); frame(X.kanca - 3.6, 2.4, "#57a860");
  const door = (x) => { box(null, 1.8, 3.4, 0.1, "#6e4528", [x, 0, -3.45]); const h = grp(x - 0.75, 0, -3.36); box(h, 1.5, 3.2, 0.08, "#3f8a8a", [0.75, 0, 0]); ball(h, 0.08, "#f6c64a", [1.3, 1.5, 0.08]); return h; };
  R.d0 = door(X.kanca + 2.9);
  R.k0z = karpuz(null, X.kanca - 2.3, 0.45, -1.6);

  // ---- 1 sabah: dağınık salon ----
  wall(X.sabah, "#fff0c4", "#fbe4a4"); windowW(X.sabah - 0.3, 2.0); rug(X.sabah, -0.6, 6, 2.6, "#3f8a8a");
  sofa(X.sabah - 2.6, -2.2); const pants = grp(X.sabah - 2.6, 0.75, -1.72); box(pants, 0.7, 0.22, 0.05, "#3a3a7a", [0, 0, 0]); for (const d of [-0.22, 0.22]) box(pants, 0.24, 0.6, 0.05, "#3a3a7a", [d, -0.55, 0]);
  cyl(null, 0.05, 0.05, 2.2, "#6e4528", [X.sabah + 1.1, 0, -2.6]); cyl(null, 0.35, 0.55, 0.5, "#e8b04a", [X.sabah + 1.1, 2.2, -2.6]); R.lsock = sock(null, X.sabah + 1.42, 2.3, -2.1, "#c4302e"); R.lsock.rotation.z = -0.5;
  R.fr = grp(X.sabah + 3.2, 0, -2.6); box(R.fr, 1.2, 0.1, 0.8, "#f2f5f8", [0, 0, 0]); box(R.fr, 1.2, 0.1, 0.8, "#f2f5f8", [0, 2.5, 0]); for (const d of [-0.58, 0.58]) box(R.fr, 0.08, 2.5, 0.8, "#f2f5f8", [d, 0.05, 0]); box(R.fr, 1.2, 2.5, 0.06, "#cfe6f2", [0, 0.05, -0.38]); for (const y of [0.9, 1.7]) box(R.fr, 1.1, 0.05, 0.7, "#9aa4b2", [0, y, 0]);
  const terlik = grp(0, 1.0, 0.1, R.fr); ball(terlik, 0.2, "#d9577a", [0, 0.05, 0], [1.7, 0.4, 1]); box(terlik, 0.16, 0.14, 0.4, "#a8325a", [0.08, 0.06, 0]);
  R.frd = grp(X.sabah + 2.6, 0.05, -2.17); R.frdoor = box(R.frd, 1.2, 2.5, 0.08, "#f2f5f8", [0.6, 0, 0]); box(R.frd, 0.07, 0.7, 0.08, "#6e7687", [1.05, 1.1, 0.07]);
  const junk = [[-1.2, -0.5, 0], [0.6, -1.2, 1], [2.2, 0.0, 2], [-3.3, 0.2, 3]]; junk.forEach(([dx, dz, i]) => { const s = sock(null, X.sabah + dx, 0.05, dz, COLS[i]); s.rotation.x = -Math.PI / 2; s.rotation.z = i; });
  pillow(null, X.sabah + 1.8, 0.2, -1.0, "#f6c64a");
  R.tel = grp(X.sabah - 0.55, 0, -0.9); table(X.sabah - 0.55, -0.9, 0.8); const ph = grp(0, 0.95, 0, R.tel); box(ph, 0.3, 0.55, 0.07, "#2b2633", [0, 0, 0]); box(ph, 0.25, 0.42, 0.08, "#7ee29a", [0, 0.07, 0]); R.ph = ph;

  // ---- 2 temizlik ----
  wall(X.temizlik, "#d8f0d0", "#c4e6ba"); rug(X.temizlik, -0.6, 6, 2.6, "#a05ab8"); R.w2 = wardrobe(X.temizlik + 1.2, -2.2); frame(X.temizlik - 2.8, 2.4, "#f6c64a"); sofa(X.temizlik - 3.6, -2.4, "#3f8ad0");
  R.fly = [];
  for (let i = 0; i < 9; i++) R.fly.push({ m: sock(null, 0, 0, 0, COLS[i % 6]), t: 41.4 + i * 0.13, from: [-3.4 + (i % 3) * 0.6, 0.2, -0.4], kind: 0 });
  for (let i = 0; i < 4; i++) R.fly.push({ m: pillow(null, 0, 0, 0, COLS[(i + 1) % 6]), t: 42.7 + i * 0.16, from: [-3.6 + i * 0.3, 0.3, -0.8], kind: 1 });
  R.fly.push({ m: bike(null, 0, 0, 0), t: 43.8, from: [-4.2, 0.5, -0.9], kind: 2 });
  R.gicir = null;

  // ---- 3 market ----
  wall(X.market, "#e6ecf6", "#d8e0ee", "stripe", 8);
  for (let i = -6; i <= 6; i++) { const g = grp(X.market + i * 1.9, 0, -3.0); box(g, 1.75, 3.2, 0.1, "#6e7687", [0, 0, -0.2]); for (let r = 0; r < 4; r++) { box(g, 1.75, 0.07, 0.45, "#c9ced6", [0, 0.3 + r * 0.75, 0]); for (let k = 0; k < 6; k++) box(g, 0.23, 0.32 + ((k * 5 + r + i + 12) % 3) * 0.09, 0.23, COLS[(k + r * 2 + i + 12) % 6], [-0.72 + k * 0.29, 0.37 + r * 0.75, 0.02]); } }
  box(null, 24, 0.03, 8, M("#ffffff", { map: T.tiles("#e9e2d2", "#d8cfbb", 16) }), [X.market, 0, 0]);
  R.list = sign(null, "HER ŞEY", 2.4, 0.8, [X.market + 0.9, 2.35, -0.4], "#fbf5ea", "#1d1622");
  R.carts = [-2.55, -0.85, 0.85, 2.55].map((dx, i) => { const c = cart(X.market + dx, -1.0 - (i % 2) * 0.45, i); c.userData.hx = X.market + dx; return c; });
  const props = grp(X.market, 0, 0.2); R.cheese = grp(-2.2, 0, 0, props); for (let i = 0; i < 12; i++) E.cyl(0.24, 0.24, 0.17, M(i % 2 ? "#f6c64a" : "#fbe9a0"), [(i % 4) * 0.5 - 0.75, Math.floor(i / 4) * 0.19, 0], { parent: R.cheese, seg: 14 });
  R.lemon = grp(0.2, 0, 0.1, props); box(R.lemon, 1.2, 0.4, 0.7, "#a86f42", [0, 0, 0]); for (let i = 0; i < 14; i++) ball(R.lemon, 0.14, "#f4dc3a", [-0.45 + (i % 5) * 0.22 + (i > 9 ? 0.1 : 0), 0.45 + Math.floor(i / 5) * 0.14, 0.1 - (i % 2) * 0.15], [1.25, 1, 1]);
  R.brooms = grp(2.3, 0, 0, props); [-0.45, 0, 0.45].forEach((d, i) => { const b = broom(R.brooms, d, 0, 0); b.rotation.z = (i - 1) * -0.12; });
  R.bags = grp(X.market, 0, -0.5); R.bagm = []; for (let i = 0; i < 47; i++) { const col = i % 3, row = Math.floor(i / 12), k = i % 12; const g = grp(-3.4 + k * 0.62 + (row % 2) * 0.3, row * 0.5, -0.2 * row, R.bags); box(g, 0.52, 0.52, 0.45, ["#f4efe4", "#e8d9b0", "#cfe6f2"][col], [0, 0, 0]); box(g, 0.2, 0.12, 0.05, "#8a5a36", [0, 0.52, 0]); box(g, 0.12, 0.3, 0.1, COLS[i % 6], [0.1, 0.45, 0]); R.bagm.push(g); }

  // ---- 4 çay ----
  wall(X.cay, "#ffd9c2", "#ffc4a4"); windowW(X.cay - 3.2, 2.0); box(null, 6.0, 1.0, 1.0, "#3f8a8a", [X.cay + 0.2, 0, -1.2]); box(null, 6.2, 0.1, 1.1, "#e9e2d2", [X.cay + 0.2, 1.0, -1.2]);
  const pot = grp(X.cay + 0.6, 1.1, -1.0); cyl(pot, 0.34, 0.45, 0.6, "#c9ced6", [0, 0, 0]); cyl(pot, 0.25, 0.3, 0.4, "#e8edf2", [0, 0.6, 0]); ball(pot, 0.07, "#2b2633", [0, 1.04, 0]); box(pot, 0.34, 0.08, 0.08, "#2b2633", [0.5, 0.72, 0]); const sp = box(pot, 0.4, 0.09, 0.09, "#c9ced6", [-0.5, 0.35, 0]); sp.rotation.z = -0.5; R.pot = pot;
  R.pack = grp(X.cay - 0.6, 2.2, -1.0); box(R.pack, 0.5, 0.7, 0.3, "#c4302e", [0, -0.35, 0]); sign(R.pack, "ÇAY 1 KG", 0.48, 0.2, [0, 0, 0.17], "#fbf5ea", "#c4302e");
  R.leaves = []; for (let i = 0; i < 26; i++) R.leaves.push(box(null, 0.07, 0.07, 0.07, "#3a2a1a", [0, 0, 0]));
  R.glass = grp(X.cay + 1.9, 1.1, -0.95); cyl(R.glass, 0.22, 0.17, 0.45, "#5a1a14", [0, 0, 0]); cyl(R.glass, 0.25, 0.2, 0.05, "#ffffff", [0, 0, 0]); R.spoon = grp(0.02, 0.3, 0, R.glass); box(R.spoon, 0.05, 0.6, 0.02, "#c9ced6", [0, 0, 0]); ball(R.spoon, 0.08, "#c9ced6", [0, 0.64, 0], [1, 1.4, 0.3]);
  R.cat = cat(X.cay + 2.6, 0.1);

  // ---- 5 sofra: salon → koridor → Rıza Bey (uzun set x..x+24) ----
  wall(X.sofra, "#cfe0ff", "#bdd2fa", "dots", 3); wall(X.sofra + 10, "#e6dccb", "#dbcfba", "stripe", 2); wall(X.sofra + 20, "#e6c4ee", "#d8b0e2", "diamond", 4);
  for (const d of [5.9, 14.1]) { box(null, 0.35, 6.4, 0.6, "#8a5a36", [X.sofra + d, 0, -3.3]); }
  sign(null, "KORİDOR", 1.8, 0.45, [X.sofra + 10, 3.4, -3.4]); sign(null, "RIZA BEY", 2.0, 0.5, [X.sofra + 18, 3.6, -3.4], "#7a5ab0"); frame(X.sofra - 2.5, 2.6, "#57a860"); frame(X.sofra + 21, 2.6, "#f6c64a");
  R.tbl = grp(X.sofra - 1.5, 0, -0.9); R.top = box(R.tbl, 1, 0.09, 1.0, "#c4302e", [0.5, 0.8, 0]); R.skirt = box(R.tbl, 1, 0.24, 0.04, "#c4302e", [0.5, 0.62, 0.5]);
  R.legs = []; for (let i = 0; i <= 12; i++) R.legs.push(box(R.tbl, 0.1, 0.8, 0.7, "#6e4528", [0, 0, 0]));
  R.plates = []; for (let i = 0; i < 34; i++) { const g = grp(0.6 + i * 0.66, 0.9, (i % 2) * 0.2 - 0.1, R.tbl); cyl(g, 0.2, 0.2, 0.03, "#ffffff", [0, 0, 0]); if (i % 4 === 1) ball(g, 0.12, "#f6c64a", [0, 0.1, 0], [1, 0.6, 1]); if (i % 6 === 3) cyl(g, 0.18, 0.14, 0.2, "#8f98a6", [0, 0.02, 0]); R.plates.push(g); }
  R.sbroom = [0, 1, 2].map(() => broom(null, 0, 0, 0));

  // ---- 6 kapı: salon + kapı + dolap ----
  wall(X.kapi, "#cfe0ff", "#bdd2fa", "dots"); rug(X.kapi, -0.6, 6, 2.6, "#c4553f"); R.w6 = wardrobe(X.kapi - 1.6, -2.2); R.d6 = door(X.kapi + 3.3); frame(X.kapi + 0.8, 2.4, "#f6c64a");
  R.burst = [];
  R.burst.push({ m: bike(null, 0, 0, 0), t: 146.05, to: [-0.9, 0.55, -0.7], rest: 0 });
  for (let i = 0; i < 16; i++) R.burst.push({ m: sock(null, 0, 0, 0, COLS[i % 6]), t: 147.2 + i * 0.05, to: [-4 + (i * 1.37 % 7.5), 0.05, -0.6 + (i % 5) * 0.4], rest: i });
  for (let i = 0; i < 3; i++) R.burst.push({ m: pillow(null, 0, 0, 0, COLS[(i + 1) % 6]), t: 147.35 + i * 0.12, to: [-3.6 + i * 2.6, 0.25, -0.9 + i * 0.3], rest: i });
  R.kz = karpuz(null, 0, 0, 0);
  R.headsock = sock(null, 0, 0, 0, "#c4302e");
  R.eyes = grp(0, 0, 0); for (const d of [-0.17, 0.17]) { ball(R.eyes, 0.13, "#ffffff", [d, 0, 0], [1, 1.15, 0.5]); ball(R.eyes, 0.06, "#1d1622", [d - 0.04, 0, 0.07]); }

  // ---- 7 kapanış ----
  wall(X.outro, "#ffe0a8", "#ffd48c", "dots"); rug(X.outro, -0.6, 7, 2.6, "#3f8a8a"); R.w7 = wardrobe(X.outro, -2.4); R.k7 = karpuz(null, X.outro + 0.9, 0.45, -0.9);

  E.actor("tahsin", TAHSIN); E.actor("nermin", NERMIN); E.actor("riza", RIZA); E.actor("cocuk", COCUK);
  TEYZE.forEach((s, i) => E.actor("t" + i, s)); G.forEach((s, i) => E.actor("g" + i, s));
}

// ---------------- çekimler: [başlangıç sn, sahne, kamera A, kamera B] ; kamera = [x, y, z, bakışX, bakışY, fov] (x'ler sahneye göre) ----
const SHOTS = [
  [0, "kanca", [0.4, 2.0, 6.0, 0, 1.6, 38], [0.0, 1.9, 5.2, -0.2, 1.6, 38]],
  [5.0, "kanca", [-0.6, 2.0, 7.4, -0.3, 1.6, 40], [-0.9, 2.0, 6.6, -0.8, 1.5, 40]],
  [8.6, "kanca", [2.6, 1.9, 4.6, 2.8, 1.6, 36], [2.8, 1.8, 4.0, 2.9, 1.6, 36]],
  [10.3, "kanca", [0, 2.6, 8.8, 0, 1.6, 42], [0, 2.2, 7.4, 0, 1.6, 42]],
  [14.4, "sabah", [-1.0, 2.6, 8.4, -0.4, 1.4, 42], [-0.6, 2.2, 7.0, -0.4, 1.4, 42]],
  [20.6, "sabah", [-0.9, 1.7, 3.9, -0.6, 1.45, 38], [-0.7, 1.7, 3.3, -0.6, 1.45, 38]],
  [25.3, "sabah", [1.2, 2.3, 7.6, 0, 1.5, 40], [-1.2, 2.3, 7.6, -0.8, 1.5, 40]],
  [26.9, "sabah", [-2.2, 1.8, 3.8, -2.5, 0.9, 40], [-2.0, 1.8, 3.4, -2.4, 0.9, 40]],
  [28.1, "sabah", [1.2, 2.5, 3.6, 1.2, 2.3, 36], [1.3, 2.5, 3.0, 1.3, 2.35, 36]],
  [29.3, "sabah", [2.8, 1.8, 3.6, 3.2, 1.3, 40], [3.1, 1.6, 2.4, 3.2, 1.25, 38]],
  [32.8, "temizlik", [-0.6, 2.2, 7.0, -0.3, 1.5, 40], [0.4, 2.0, 6.2, 0.5, 1.5, 40]],
  [41.2, "temizlik", [-0.8, 2.6, 8.4, -0.8, 1.5, 44], [0.2, 2.3, 7.4, 0.2, 1.5, 44]],
  [45.3, "temizlik", [1.6, 2.0, 5.4, 1.2, 1.6, 40], [1.4, 1.9, 4.4, 1.2, 1.6, 40]],
  [50.0, "temizlik", [0.2, 2.2, 6.6, 0.8, 1.7, 40], [1.0, 2.0, 5.0, 1.2, 1.7, 40]],
  [54.8, "market", [-3.5, 2.4, 8.4, -1.5, 1.4, 42], [-1.0, 2.2, 7.0, 0, 1.4, 42]],
  [59.3, "market", [0.3, 2.0, 5.6, 0.2, 1.7, 40], [0.5, 2.0, 4.8, 0.4, 1.8, 40]],
  [62.8, "market", [0, 2.8, 9.2, 0, 1.2, 42], [0, 2.4, 8.0, 0, 1.2, 42]],
  [65.0, "market", [-2.4, 2.0, 5.4, -2.2, 0.8, 40], [2.4, 2.0, 5.4, 2.2, 1.0, 40]],
  [70.0, "market", [0, 3.0, 8.0, 0, 1.0, 44], [0, 3.4, 10.0, 0, 1.2, 44]],
  [73.6, "market", [0, 2.6, 7.4, 0, 1.6, 40], [0, 2.4, 6.0, 0, 1.6, 40]],
  [75.4, "cay", [-0.8, 2.6, 7.6, 0.2, 1.6, 40], [0, 2.4, 6.6, 0.4, 1.6, 40]],
  [80.3, "cay", [0.3, 2.2, 4.8, 0.3, 1.7, 40], [0.5, 2.1, 4.2, 0.5, 1.6, 40]],
  [86.8, "cay", [1.7, 2.2, 3.6, 1.6, 1.6, 40], [1.9, 2.0, 2.8, 1.9, 1.6, 38]],
  [91.0, "cay", [2.2, 1.6, 5.2, 2.0, 1.0, 40], [3.4, 1.4, 5.0, 3.6, 0.8, 40]],
  [93.9, "sofra", [-0.5, 2.4, 7.6, 0, 1.3, 42], [1.5, 2.4, 7.6, 1.8, 1.3, 42]],
  [100.9, "sofra", [3, 2.8, 9, 3, 1.2, 44], [17, 2.8, 9, 17.5, 1.2, 44]],
  [106.0, "sofra", [17.5, 2.3, 6.4, 17.8, 1.4, 40], [18.2, 2.2, 5.6, 18.3, 1.4, 40]],
  [108.9, "sofra", [3, 3.4, 10, 3.5, 1.0, 46], [12, 3.4, 10, 12, 1.0, 46]],
  [112.3, "sofra", [1.0, 2.0, 5.2, 0.6, 1.4, 40], [0.6, 2.0, 4.6, 0.3, 1.5, 40]],
  [115.0, "sofra", [3.2, 2.0, 5.6, 3.2, 1.3, 40], [3.2, 2.0, 5.0, 3.2, 1.3, 40]],
  [117.2, "sofra", [5, 3.0, 11, 5, 1.2, 46], [5, 2.8, 10, 5, 1.2, 46]],
  [120.1, "sofra", [0.2, 2.0, 5.0, 0, 1.6, 40], [0.4, 2.0, 4.4, 0.2, 1.6, 40]],
  [123.9, "sofra", [4, 2.5, 8.0, 3.2, 1.3, 42], [2.0, 2.3, 7.0, 2.0, 1.4, 42]],
  [128.0, "kapi", [1.4, 2.2, 7.2, 1.0, 1.6, 40], [2.2, 2.1, 6.4, 1.8, 1.6, 40]],
  [134.9, "kapi", [-0.6, 2.0, 5.2, -0.6, 1.5, 40], [-0.9, 2.0, 4.8, -0.9, 1.5, 40]],
  [138.3, "kapi", [1.8, 2.1, 5.8, 1.6, 1.6, 40], [1.4, 2.0, 5.2, 1.2, 1.6, 40]],
  [143.6, "kapi", [-1.0, 2.0, 6.0, -1.0, 1.6, 40], [-1.3, 1.9, 4.8, -1.4, 1.6, 40]],
  [146.0, "kapi", [0, 2.6, 8.6, 0, 1.3, 42], [0, 2.4, 7.8, 0, 1.2, 42]],
  [149.1, "kapi", [0.9, 1.6, 6.0, 0.8, 0.9, 40], [1.0, 1.5, 4.8, 1.0, 0.8, 40]],
  [153.1, "kapi", [1.2, 1.9, 4.8, 1.3, 1.6, 40], [1.3, 1.9, 4.2, 1.4, 1.6, 40]],
  [157.1, "kapi", [0.2, 2.2, 6.8, 0.2, 1.2, 40], [0.1, 2.1, 6.0, 0.2, 1.1, 40]],
  [160.3, "kapi", [-1.2, 1.7, 4.4, -1.1, 1.4, 38], [-1.2, 1.7, 3.8, -1.1, 1.4, 38]],
  [162.3, "kapi", [1.0, 1.4, 4.4, 0.8, 0.8, 38], [1.0, 1.4, 3.8, 0.8, 0.8, 38]],
  [164.2, "kapi", [1.6, 1.9, 5.0, 1.5, 1.5, 40], [1.6, 1.9, 4.4, 1.5, 1.5, 40]],
  [166.0, "kapi", [0.8, 2.6, 9.4, 0.8, 1.4, 44], [1.2, 2.4, 8.6, 1.0, 1.4, 44]],
  [171.0, "kapi", [-1.4, 2.0, 6.2, -1.4, 1.4, 40], [-1.5, 1.8, 5.2, -1.5, 1.2, 40]],
  [173.6, "outro", [0, 2.2, 7.0, 0, 1.7, 40], [0, 2.1, 6.2, 0, 1.7, 40]],
];
const CHAPTER = [[14.4, "SABAH"], [32.8, "TEMİZLİK"], [54.8, "MARKET"], [75.4, "ÇAY"], [93.9, "SOFRA · 18.00"], [115.0, "EKMEK KRİZİ"], [128.0, "KAPI · 19.00"], [153.1, "TERS KÖŞE"]];

const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const sp = (t, a, b) => ease((t - a) / (b - a));

export function frame(f, E) {
  const t = f / FPS; let i = SHOTS.length - 1; while (i > 0 && SHOTS[i][0] > t) i--;
  const [t0, key, A0, A1] = SHOTS[i], t1 = i + 1 < SHOTS.length ? SHOTS[i + 1][0] : meta.frames / FPS, p = ease((t - t0) / (t1 - t0));
  const x = X[key], A = [], FX = [], c = A0.map((v, k) => v + (A1[k] - v) * p);
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const act = (id, dx, z, o, y = 0) => A.push({ id, pos: [x + dx, y, z], st: st(o.seed || id.length, o) });
  const tah = (dx, z, o, y) => act("tahsin", dx, z, { seed: 1, ...o }, y);
  const ner = (dx, z, o) => act("nermin", dx, z, { seed: 5, ...o });
  const alt = (a, b, hz = 3) => (Math.floor(t * hz) % 2 ? a : b);
  const fx = (kind, dx, y, z, size, at, dur = 1.0, opt) => { if (t >= at && t < at + dur) FX.push({ kind, pos: [x + dx, y - (kind === "burst" ? 0.25 : 0), z], size: kind === "burst" ? size * 1.6 : size, t: (t - at) / dur, ...(opt ? { opt } : {}) }); };
  const loop = (kind, dx, y, z, size) => FX.push({ kind, pos: [x + dx, y, z], size, t: (t % 1.2) / 1.2 });
  const walk = (from, to, a, b) => { const k = sp(t, a, b); return { x: from + (to - from) * k, o: k > 0 && k < 1 ? { legs: "walk", phase: (t * 1.6) % 1 } : { legs: "stand" } }; };
  let light = "day", flash = 0;

  // --- hareketli nesneler ---
  for (const o of [...R.burst, ...R.fly]) o.m.visible = false;
  for (const m of [R.kz, R.headsock, R.eyes, ...R.leaves, ...R.sbroom]) m.visible = false;
  if (key === "kanca") {
    const sh = 0.05 * Math.sin(t * 38) * (Math.sin(t * 5.3) > 0 ? 1 : 0.15); R.w0.g.position.x = X.kanca - 0.6 + sh; R.w0.doors.forEach((d, k) => (d.rotation.y = (k ? 1 : -1) * (0.05 + Math.abs(sh) * 2.4)));
    const push = sp(t, 0, 0.8);
    tah(-0.55, -1.55, { face: t < 10.3 ? "scared" : "nervous", arms: t < 13 ? "cheer" : "shrug", sweat: true, lean: -0.08 * push, look: t < 8.6 ? 0.3 : 0.9 });
    R.d0.rotation.y = 0; R.k0z.visible = t > 6.8;
    if (t >= 8.6) { ner(2.9, -2.6, { face: "happy", arms: alt("wave", "present"), look: -0.6 }); fx("burst", 2.3, 3.2, -1.5, 0.55, 8.7, 1.6, { text: "DİNG!", size: 70 }); }
    if (t >= 10.3 && t < 14.4) loop("question", -1.9, 3.1, -1.0, 0.5);
    loop("sweat", -0.1, 2.5, -1.2, 0.3);
  }
  if (key === "sabah") {
    const ring = t > 19.2 && t < 20.6; R.ph.rotation.z = ring ? 0.18 * Math.sin(t * 45) : 0;
    const open = sp(t, 29.3, 30.3); R.frd.rotation.y = -open * 1.9; R.frd.position.x = X.sabah + 2.6;
    R.lsock.rotation.z = -0.5 + 0.15 * Math.sin(t * 2.4);
    if (t < 25.3) {
      tah(-1.6, -0.7, { face: t < 19.2 ? "happy" : t < 20.6 ? "wow" : "shock", arms: t < 17 ? "cheer" : t < 20.6 ? "present" : "up", sweat: t > 22, look: 0.7 });
      if (t < 19.2) loop("sparkle", -2.3, 2.7, -0.5, 0.35);
      fx("burst", -0.3, 2.3, -0.5, 0.55, 19.2, 1.3, { text: "ZIRR!", size: 70 });
      if (t >= 20.6 && t < 24) { ner(0.7, -0.9, { face: "happy", arms: alt("present", "point", 2), look: -0.7 }); fx("burst", 1.6, 2.8, -0.5, 0.6, 20.8, 3.0, { text: "7'DE!", size: 80 }); }
    } else {
      tah(t < 26.9 ? -0.9 : -0.3, -0.8, { face: t < 26.9 ? "shock" : "nervous", arms: "shrug", sweat: true, look: Math.sin(t * 3) });
      if (t >= 25.3 && t < 26.9) loop("exclaim", -0.9, 3.0, -0.8, 0.5);
      if (t >= 30.5) loop("question", 2.2, 2.7, -0.8, 0.5);
    }
  }
  if (key === "temizlik") {
    const inX = 1.2, closing = sp(t, 45.3, 46.4), bounce = t > 45.6 && t < 49.6 ? 0.12 * Math.abs(Math.sin(t * 7)) : 0;
    let open = 1 - sp(t, 44.6, 45.4) * 0.82 - sp(t, 48.9, 49.3) * 0.18;
    R.w2.doors.forEach((d, k) => (d.rotation.y = (k ? 1 : -1) * (1.9 * open)));
    R.w2.g.position.x = X.temizlik + inX + (t > 50.0 && t < 52 ? 0.06 * Math.sin(t * 40) : 0);
    R.fly.forEach((o, k) => { const a = sp(t, o.t, o.t + 0.75); const q = (t - o.t) / 0.75;
      o.m.visible = t >= 35 && q < 1.02; const tx = inX + ((k % 3) - 1) * 0.3, ty = 0.5 + (k % 4) * 0.45, tz = -2.2;
      o.m.position.set(X.temizlik + o.from[0] + (tx - o.from[0]) * a, o.from[1] + (ty - o.from[1]) * a + Math.sin(Math.PI * a) * 2.0, o.from[2] + (tz - o.from[2]) * a); o.m.rotation.z = a * 7 + k; });
    if (t < 41.2) {
      ner(-2.2, -0.9, { face: "smug", arms: alt("point", "present", 1.4), look: 0.6 });
      tah(-0.3, -0.8, { face: t < 37 ? "think" : "grin", arms: t < 37 ? "chin" : "point", look: t < 37 ? -0.6 : 0.8 });
      fx("idea", -0.3, 3.0, -0.8, 0.55, 37.6, 2.0);
    } else if (t < 45.3) {
      tah(-2.0, -0.5, { face: "laugh", arms: alt("up", "present", 5), look: 0.8 });
    } else if (t < 50.0) {
      // Tahsin dolaba yaslanıp kapağı bastırır (üstüne oturur)
      const up = sp(t, 46.2, 47.2);
      tah(inX, -0.95, { face: t < 48.9 ? "determined" : "grin", arms: "shrug", legs: "sit", sweat: t < 48.9 }, 0.25 * up + bounce);
      if (t >= 47.5) loop("lines", inX - 1.3, 1.6, -1.0, 0.5);
    } else {
      tah(-0.3, -0.9, { face: t < 52.2 ? "shock" : "grin", arms: t < 52.2 ? "present" : "cheer", look: 0.8 });
      fx("burst", 2.4, 2.9, -1.2, 0.65, 50.1, 2.0, { text: "GICIR!", size: 76 });
      fx("burst", -1.4, 2.9, -0.8, 0.6, 52.3, 2.2, { text: "EVET!", size: 80 });
    }
  }
  if (key === "market") {
    R.list.visible = t >= 59.3 && t < 62.8;
    R.carts.forEach((m, k) => { const a = sp(t, 62.8 + k * 0.4, 63.4 + k * 0.4); m.visible = t < 62.8 ? k === 0 : t < 64.9; if (t >= 62.8) m.position.x = m.userData.hx + 9 * (1 - a) * (k ? 1 : 0); else m.position.x = X.market - 2.4 + 0.8 * sp(t, 54.8, 58); });
    R.cheese.visible = t >= 65.0 && t < 70; R.lemon.visible = t >= 66.0 && t < 70; R.brooms.visible = t >= 66.6 && t < 70;
    R.bags.visible = t >= 70; R.bagm.forEach((m, k) => (m.visible = t >= 70.1 + k * 0.045));
    if (t < 62.8) { const w = walk(-4.6, -1.3, 54.8, 58.2); tah(w.x, -0.4, { face: t < 59.3 ? "determined" : "happy", arms: t < 59.3 ? "hold" : "present", look: 0.7, ...w.o }); }
    else if (t < 65) tah(0, 0.2, { face: "laugh", arms: "cheer" });
    else if (t < 70) { tah(t < 68 ? -0.6 : 1.1, -1.2, { face: t < 67.2 ? "grin" : "think", arms: t < 67.2 ? "present" : "chin" }); if (t >= 67.2) loop("question", 2.3, 2.6, 0.2, 0.6); }
    else if (t < 73.6) tah(0, 1.0, { face: "smug", arms: alt("point", "cheer", 2) });
    else { tah(0, 1.0, { face: "shock", arms: "up", sweat: true }); fx("burst", 1.9, 2.9, 0.6, 0.85, 73.7, 1.7, { text: "0 EKMEK", size: 62 }); }
  }
  if (key === "cay") {
    const dump = sp(t, 84.6, 85.4);
    R.pack.visible = t >= 80.3 && t < 87; R.pack.rotation.z = -dump * 2.2; R.pack.position.set(X.cay - 0.6 + dump * 0.95, 2.35 + dump * 0.15, -1.0);
    R.leaves.forEach((m, k) => { let vis = false, ph = 0;
      if (t >= 80.6 && t < 84 && k < 8) { ph = ((t * 1.2 + k * 0.11) % 1.2) / 1.2; vis = k < (t < 82.7 ? 3 : 8); }
      if (t >= 85.1 && t < 87) { ph = (t * 1.8 + k * 0.137) % 1; vis = true; }
      m.visible = vis; m.position.set(X.cay + 0.55 + Math.sin(k * 7.1) * 0.14, 2.9 - ph * 0.9, -1.0 + Math.cos(k * 3.3) * 0.1); });
    R.glass.visible = t >= 87; R.spoon.rotation.z = t < 89.2 ? 0.5 * (1 - sp(t, 88.6, 89.2)) : 0.03 * Math.sin(t * 20) * Math.max(0, 1 - (t - 89.2));
    R.pot.rotation.z = t > 85.6 && t < 87 ? 0.04 * Math.sin(t * 30) : 0;
    const run = sp(t, 92.6, 93.8); R.cat.g.position.set(X.cay + 2.6 + run * 4.5, t > 92.6 ? Math.abs(Math.sin(t * 9)) * 0.3 : 0, 0.1); R.cat.g.visible = t >= 90.0; R.cat.tail.rotation.z = 0.7 + 0.3 * Math.sin(t * 6);
    if (t < 80.3) { ner(-2.2, -0.2, { face: "happy", arms: "present", look: 0.7 }); tah(-0.9, -0.1, { face: "happy", arms: t < 78 ? "cheer" : "present", look: -0.3 }); if (t < 78) loop("hearts", -1.5, 2.8, 0, 0.45); }
    else if (t < 86.8) { tah(-1.35, -0.2, { face: t < 82.7 ? "think" : t < 84.6 ? "determined" : "laugh", arms: t < 84.6 ? "reach" : "up", look: 0.8 }); fx("burst", 1.9, 2.8, -0.8, 0.5, 84.7, 1.6, { text: "1 KİLO!", size: 66 }); }
    else { tah(0.6, -0.2, { face: t < 89 ? "wow" : t < 91 ? "nervous" : "shock", arms: t < 91 ? "present" : "shrug", sweat: t > 89.5, look: 0.8 }); if (t >= 92.6) FX.push({ kind: "puff", pos: [x + 2.9, 0.4, 0.2], size: 0.55, t: Math.min(1, (t - 92.6) / 1) }); }
  }
  if (key === "sofra") {
    // masa boyu
    const len = 2.6 + 2.4 * sp(t, 96.0, 97.4) + 2.5 * sp(t, 99.0, 100.2) + 15.5 * sp(t, 101.0, 105.6);
    R.top.scale.x = len; R.top.position.x = len / 2; R.skirt.scale.x = len; R.skirt.position.x = len / 2;
    R.legs.forEach((m, k) => (m.position.x = 0.12 + (len - 0.24) * (k / 12)));
    R.plates.forEach((m, k) => (m.visible = 0.8 + k * 0.66 < len));
    const guests = (at0) => {
      const list = ["g0", "g1", "g2", "g3", "g4", "g5", "g6", "g7", "cocuk", "t0", "t1", "t2"];
      list.forEach((id, k) => { const a = at0 + k * 0.18; if (t < a) return; const dx = 0.6 + k * 1.0 + (k > 4 ? 0.3 : 0); A.push({ id, pos: [x + dx, 0, -1.75], st: st(30 + k, { face: t >= 118 && t < 120.3 ? "shock" : t >= 124 ? (k % 2 ? "laugh" : "wow") : k % 3 ? "happy" : "laugh", arms: t >= 118 && t < 120.3 ? "hip" : k % 2 ? alt("present", "hold", 1.5 + k * 0.1) : "hold", look: k % 2 ? 0.5 : -0.5 }) }); });
    };
    R.sbroom.forEach((m, k) => { m.visible = t >= 120.4; const a = sp(t, 123.9 + k * 0.35, 124.8 + k * 0.35); m.position.set(x + 0.55 + k * 0.25 + (1.3 + k * 1.3) * a, 0.3 + 0.75 * a + Math.sin(Math.PI * a) * 0.9, -0.35 - a * 0.45); m.rotation.z = 0.15 - k * 0.15 + a * 1.5; });
    if (t < 100.9) {
      tah(-2.4, -0.5, { face: t < 96 ? "think" : "grin", arms: t < 96 ? "chin" : alt("present", "point", 2), look: 0.8 });
      fx("burst", 2.2, 2.6, -0.6, 0.5, 96.2, 1.4, { text: "UZAT!", size: 72 }); fx("burst", 4.2, 2.6, -0.6, 0.55, 99.1, 1.4, { text: "DAHA!", size: 72 });
    } else if (t < 108.9) {
      tah(-2.4, -0.5, { face: "laugh", arms: "cheer" });
      const sur = t >= 107.5; act("riza", 18.8, -1.7, { seed: 6, face: t < 106 ? "neutral" : "happy", arms: sur ? "hold" : "hip", look: -0.6 });
      if (sur) fx("sparkle", 18.8, 2.7, -1.0, 0.45, 107.5, 1.4);
    } else if (t < 112.3) {
      act("riza", 18.8, -1.7, { seed: 6, face: "happy", arms: "hold" }); guests(109.0);
      tah(-1.2, -0.2, { face: "wow", arms: "present" }); fx("burst", 7.5, 3.4, -1, 0.9, 111.0, 1.3, { text: "14 KİŞİ!", size: 64 });
    } else if (t < 115) {
      guests(0); tah(-0.4, 0.0, { face: "nervous", arms: "shrug", sweat: true, look: Math.sin(t * 4) }); loop("question", -0.2, 3.0, 0, 0.55);
    } else if (t < 120.1) {
      guests(0);
      tah(t < 117.2 ? -0.8 : -0.6, 0.0, { face: t < 117.2 ? "happy" : "shock", arms: t < 117.2 ? "present" : "up", sweat: t > 118 });
      if (t >= 115.2 && t < 117.2) fx("burst", 3.6, 2.9, -0.8, 0.75, 115.2, 2.0, { text: "EKMEK?", size: 72 });
      if (t >= 118) loop("sweat", 2.0, 2.6, -1.0, 0.3);
    } else {
      guests(0);
      tah(-0.2, 0.0, { face: t < 121.6 ? "think" : "grin", arms: t < 121.6 ? "chin" : t < 123.9 ? "point" : alt("present", "reach", 2), look: 0.7 });
      fx("idea", -0.2, 3.1, 0, 0.6, 121.0, 1.8);
      if (t >= 126) loop("stars", 3.0, 3.0, -1.0, 0.5);
    }
  }
  if (key === "kapi") {
    const bt = t - 146.0;
    let open = sp(t, 146.0, 146.25);
    R.w6.g.position.x = X.kapi - 1.6 + (t > 144.0 && t < 146 ? 0.09 * Math.sin(t * 42) * sp(t, 144, 146) : 0) + (t > 134 && t < 134.9 ? 0.04 * Math.sin(t * 40) : 0);
    R.w6.doors.forEach((d, k) => (d.rotation.y = (k ? 1 : -1) * 2.0 * open));
    const faint = sp(t, 171.8, 172.6); R.w6.g.rotation.x = 0; R.w6.g.rotation.z = faint * 1.35;
    R.d6.rotation.y = -1.6 * sp(t, 135.0, 135.8);
    R.burst.forEach((o) => { const a = sp(t, o.t, o.t + 0.8); o.m.visible = t >= o.t; o.m.position.set(X.kapi - 1.6 + (o.to[0] + 1.6) * a, 1.2 + (o.to[1] - 1.2) * a + Math.sin(Math.PI * a) * 1.3, -2.1 + (o.to[2] + 2.1) * a); o.m.rotation.z = o.m.userData.r0 = (1 - a) * 9 + (o.rest ? o.rest : 0) * a; o.m.rotation.x = a > 0.98 && o.to[1] < 0.1 ? -Math.PI / 2 : 0; });
    // karpuz: en son, ağır ağır
    const k1 = sp(t, 148.8, 149.6), k2 = sp(t, 149.6, 152.2); R.kz.visible = t >= 148.8;
    R.kz.position.set(X.kapi - 1.6 + 0.4 * k1 + 2.2 * k2, 1.4 - 0.95 * k1 + (t > 149.6 && t < 150.2 ? 0.25 * Math.sin((t - 149.6) / 0.6 * Math.PI) : 0), -2.1 + 1.6 * k1 + 1.1 * k2); R.kz.rotation.z = -k2 * Math.PI * 1.5;
    R.headsock.visible = t >= 148 && t < 171; R.eyes.visible = t >= 162.3 && t < 164.3; R.eyes.position.set(R.kz.position.x, R.kz.position.y + 0.1, R.kz.position.z + 0.5);
    const nerIn = walk(3.6, 1.5, 138.3, 139.8);
    let tx = -0.4, tz = -0.8, to = { face: "nervous", arms: "present" };
    if (t < 134.9) { const w = walk(1.6, 1.2, 128, 129); tx = w.x; to = { face: t < 130 ? "shock" : "determined", arms: t < 132 ? "up" : t < 133.2 ? alt("chin", "hip", 4) : "point", look: t > 133.2 ? -0.9 : 0.8 }; fx("burst", 3.0, 3.3, -1.5, 0.7, 129.0, 1.4, { text: "ZZZRR!", size: 66 }); fx("burst", -0.2, 3.0, -0.5, 0.55, 133.2, 1.6, { text: "SAKIN!", size: 70 }); }
    else if (t < 143.6) { const w = walk(1.2, -0.3, 135, 136); tx = w.x; to = { face: t < 141 ? "nervous" : "happy", arms: t < 141 ? "present" : "cheer", look: 0.9, ...w.o }; if (t >= 140.5) { loop("sparkle", 0.6, 3.0, -0.8, 0.5); fx("burst", 2.6, 3.0, -0.6, 0.6, 140.6, 2.6, { text: "PIRIL PIRIL!", size: 46 }); } }
    else if (t < 146) { const k = sp(t, 143.6, 145.6); tx = -0.3 - 0.65 * k; tz = -0.8 - 0.65 * k; to = { face: "laugh", arms: "hip", lean: -0.15 * k }; }
    else if (t < 153.1) { const k = sp(t, 146, 146.5); tx = -0.95 - 2.3 * k; tz = -1.3 + 1.0 * k; to = { face: "shock", arms: "up", sweat: true, look: 0.9 }; fx("burst", -0.4, 3.3, -0.8, 1.0, 146.0, 1.4, { text: "BUM!", size: 110 }); }
    else { tx = -2.3; tz = -0.2; to = { face: t < 160.3 ? "nervous" : t < 162.3 ? "think" : t < 164.2 ? "neutral" : t < 169 ? "nervous" : "shock", arms: t < 166 ? "shrug" : "up", sweat: t > 155, look: t < 164.2 ? 0.9 : 0.5 }; }
    tah(tx, tz, to);
    R.headsock.position.set(x + tx + 0.32, 2.3, tz + 0.35); R.headsock.rotation.z = -0.9;
    if (t >= 135.4) {
      const n = { face: t < 146 ? "happy" : t < 153 ? "shock" : t < 157 ? "think" : t < 160.3 ? "nervous" : t < 166 ? "neutral" : "laugh", arms: t < 138 ? "wave" : t < 140.3 ? "hip" : t < 146 ? "cheer" : t < 153.1 ? "up" : t < 157.1 ? "hold" : t < 166 ? "present" : alt("present", "point", 2), look: -0.7, ...(t < 153.1 ? nerIn.o : {}) };
      if (t >= 153.6 && t < 157.5) n.prop = { kind: "phone", hand: "l" };
      ner(t < 138.3 ? 3.3 : nerIn.x, t < 138.3 ? -1.6 : -0.6, n);
    }
    if (t >= 157.1 && t < 160.3) fx("burst", 1.6, 3.1, -0.5, 0.8, 157.6, 2.6, { text: "YARIN!", size: 80 });
    if (t >= 160.3 && t < 164.2) loop("question", tx, 3.0, tz, 0.5);
    if (t >= 169.2 && t < 171) fx("burst", 1.6, 3.4, -0.5, 0.9, 169.2, 1.8, { text: "9 KİŞİ!", size: 76 });
    if (t >= 167.2 && t < 171.0) for (let k = 0; k < 8; k++) { if (t < 167.2 + k * 0.22) continue; const col = k % 4, row = Math.floor(k / 4); act("t" + k, 2.6 + col * 0.8 + row * 0.35, -1.0 - row * 1.0, { seed: 10 + k, face: k % 2 ? "happy" : "laugh", arms: alt("wave", "present", 2 + (k % 3) * 0.4), look: -0.6 }); }
    if (t >= 146.0 && t < 146.2) flash = 0.6 * (1 - (t - 146) / 0.2);
    if (t >= 172.6) fx("stars", -1.2, 1.9, -1.0, 0.9, 172.6, 1.0);
  }
  if (key === "outro") {
    R.w6.g.rotation.z = 0;
    A.length = 0;
    A.push({ id: "tahsin", pos: [x - 2.9, 0, -0.4], st: st(1, { face: t < 176.2 ? "grin" : "laugh", arms: t < 176.2 ? "present" : "wave", look: 0.6 }) });
    A.push({ id: "nermin", pos: [x + 2.9, 0, -0.4], st: st(5, { face: "smug", arms: "point", look: -0.6 }) });
  }
  for (const [at] of CHAPTER) if (t >= at && t < at + 0.15) flash = Math.max(flash, 0.7 * (1 - (t - at) / 0.15));

  const cam = { pos: [x + c[3] + (c[0] - c[3]) * 0.85, c[4] + (c[1] - c[4]) * 0.85, -1 + (c[2] + 1) * 0.84], look: [x + c[3], c[4], -1], fov: c[5] };
  const overlay = (g, w, h) => {
    const txt = (s, X0, Y0, size, col = "#fff", align = "center", lw = 14) => { g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; g.textAlign = align; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = lw; g.strokeStyle = "#1d1622"; g.strokeText(s, X0, Y0); g.fillStyle = col; g.fillText(s, X0, Y0); };
    const card = (X0, Y0, W0, H0, accent) => { g.fillStyle = "rgba(29,22,34,0.92)"; g.beginPath(); g.roundRect(X0, Y0, W0, H0, 30); g.fill(); g.fillStyle = accent; g.fillRect(X0 + 30, Y0, W0 - 60, 12); };
    if (t < 4.0) { card(w / 2 - 520, 46, 1040, 190, "#ffc46a"); txt("MİSAFİR GELİYOR!", w / 2, 148, 104, "#ffc46a", "center", 0); }
    const ch = CHAPTER.find(([at]) => t >= at && t < at + 2.6); if (ch) { g.font = "900 56px CizgiFont, Nunito, sans-serif"; const W0 = g.measureText(ch[1]).width + 80; card(50, 46, W0, 106, "#e8562e"); txt(ch[1], 90, 104, 56, "#fbf5ea", "left", 0); }
    if (key === "outro") { card(w / 2 - 560, 60, 1120, 250, "#ffc46a"); txt("Sen olsan dolaba", w / 2, 140, 78, "#fbf5ea", "center", 0); txt("ne saklardın?", w / 2, 236, 88, "#ffc46a", "center", 0); if (t >= 176.2) txt("Yorumlara yaz!", w / 2, 380, 70, "#7ee29a"); }
    const s = SUBS.find(([a, b]) => t >= a && t < b);
    if (s) { let size = 58; g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; while (g.measureText(s[2]).width > w - 160 && size > 36) { size -= 2; g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; } txt(s[2], w / 2, h - 80, size); }
  };
  return { cam, light, flash, dof: { focus: Math.max(3, c[2] + 1), amount: 1.5 }, actors: A, fx: FX, overlay };
}
