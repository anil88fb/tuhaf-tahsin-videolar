// Tuhaf Tahsin · Uzun bölüm 1 · Misafir Geliyor! (16:9, 20 fps). Zamanlar saniye (seslendirmeye göre).
import { TAHSIN } from "./tahsin.js";

const FPS = 20;
const GS = 12.2, YS = 12.0;
export const meta = { fps: FPS, frames: Math.round((GS + YS) * FPS), captions: false };
// altyazılar (giriş sesi 0,3 sn'de, yarın sesi GS+0,3'te başlar)
const SUBS = [[0.3, 2.95, "Merhaba! Tuhaf Tahsin'e hoş geldiniz!"], [3.05, 5.62, "Bugünkü hikâyemizde bir misafir,"], [5.62, 8.3, "bir dolap ve çok kötü bir plan var."], [8.5, 10.7, "Çayınızı alın, arkanıza yaslanın,"], [10.75, 12.2, "başlıyoruz!"],
  [12.5, 14.7, "Yarın saat dörtte yeni hikâye!"], [14.7, 18.3, "Tahsin, komşunun kedisine sadece bir günlüğüne bakacak."], [18.32, 19.85, "Sadece bir gün..."], [19.85, 21.0, "Ne olabilir ki?"], [21.0, 23.9, "Kaçırmamak için abone olun, görüşürüz!"]];

const P = (o) => ({ skin: "#ffffff", shoes: "#2b2633", ...o });
const NERMIN = P({ shirt: "#e8a23a", dress: "#2f8a9a", hair: "bun", hairCol: "#8a8a92", glasses: true, seed: 5 });
const RIZA = P({ shirt: "#7a5ab0", pants: "#3a3a44", hair: "short", hairCol: "#8a8a92", moustache: "#8a8a92", build: "stout", seed: 6 });
const COCUK = P({ shirt: "#3f8ad0", pants: "#f6c64a", shoes: "#ffffff", hair: "short", hairCol: "#6b3a1a", build: "kid", seed: 7 });
const TEYZE = ["#c4302e", "#57a860", "#a05ab8", "#3f8ad0", "#e87a9a", "#8a5a36", "#d99a2e", "#2f8a4a"].map((c, i) => P({ shirt: c, dress: c, hair: "bun", hairCol: i % 2 ? "#8a8a92" : "#c9c9d2", glasses: i % 3 === 0, build: i % 2 ? "stout" : "adult", seed: 10 + i }));
const G = [["#3f8ad0", "short"], ["#57a860", "long"], ["#c4302e", "spiky"], ["#e8a23a", "bun"], ["#a05ab8", "part"], ["#2f8a9a", "short"], ["#d9577a", "long"], ["#6e7687", "part"]].map(([c, h], i) => P({ shirt: c, pants: "#3a3a44", hair: h, hairCol: i % 2 ? "#6b3a1a" : "#1d1622", seed: 30 + i }));
const COLS = ["#e8562e", "#f6c64a", "#3f8ad0", "#57a860", "#a05ab8", "#e87a9a"];
const R = {};
// sahne merkezleri
const X = { kanca: 0, sabah: 40, temizlik: 80, market: 120, cay: 160, sofra: 200, kapi: 280, outro: 320, giris: -40, yarin: -80 };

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

  wall(X.giris, "#ffe0a8", "#ffd48c", "dots"); rug(X.giris, -0.6, 7, 2.6, "#c4553f"); R.gw = wardrobe(X.giris + 2.6, -2.3); frame(X.giris - 2.8, 2.4, "#57a860"); R.gk = karpuz(null, X.giris - 2.6, 0.45, -1.2);
  wall(X.yarin, "#cfe0ff", "#bdd2fa", "dots"); rug(X.yarin, -0.6, 7, 2.6, "#a05ab8"); sofa(X.yarin - 2.8, -2.3); frame(X.yarin + 2.6, 2.4, "#f6c64a");
  R.ycat = cat(X.yarin + 1.2, -0.4); R.yvase = grp(X.yarin + 2.9, 0, -1.2); table(X.yarin + 2.9, -1.2, 0.9); cyl(R.yvase, 0.16, 0.24, 0.55, "#3f8ad0", [0, 0.9, 0]); ball(R.yvase, 0.2, "#e87a9a", [0, 1.6, 0]);

  E.actor("tahsin", TAHSIN); E.actor("nermin", NERMIN); E.actor("riza", RIZA); E.actor("cocuk", COCUK);
  TEYZE.forEach((s, i) => E.actor("t" + i, s)); G.forEach((s, i) => E.actor("g" + i, s));
}

const SHOTS = [
  [0, "giris", [0, 2.6, 8.4, 0, 1.5, 42], [0, 2.2, 6.8, 0, 1.6, 40]],
  [5.6, "giris", [-1.0, 2.0, 5.6, -0.6, 1.5, 40], [-0.6, 2.0, 5.0, -0.4, 1.6, 40]],
  [8.5, "giris", [0, 2.2, 6.8, 0, 1.6, 40], [0, 2.0, 6.0, 0, 1.6, 40]],
  [12.2, "yarin", [0, 2.6, 8.4, 0.2, 1.4, 42], [0.2, 2.2, 7.0, 0.3, 1.4, 42]],
  [16.3, "yarin", [1.2, 1.9, 5.2, 0.9, 1.2, 40], [1.4, 1.8, 4.4, 1.2, 1.1, 40]],
  [20.2, "yarin", [0.6, 2.4, 7.8, 0.4, 1.4, 42], [0.4, 2.3, 7.2, 0.3, 1.4, 42]],
];
const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const sp = (t, a, b) => ease((t - a) / (b - a));

export function frame(f, E) {
  const t = f / FPS; let i = SHOTS.length - 1; while (i > 0 && SHOTS[i][0] > t) i--;
  const [t0, key, A0, A1] = SHOTS[i], t1 = i + 1 < SHOTS.length ? SHOTS[i + 1][0] : meta.frames / FPS, p = ease((t - t0) / (t1 - t0));
  const x = X[key], A = [], FX = [], c = A0.map((v, k) => v + (A1[k] - v) * p);
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const tah = (dx, z, o) => A.push({ id: "tahsin", pos: [x + dx, 0, z], st: st(1, o) });
  const fx = (kind, dx, y, z, size, at, dur, opt) => { if (t >= at && t < at + dur) FX.push({ kind, pos: [x + dx, y, z], size, t: (t - at) / dur, ...(opt ? { opt } : {}) }); };
  const loop = (kind, dx, y, z, size) => FX.push({ kind, pos: [x + dx, y, z], size, t: (t % 1.2) / 1.2 });
  for (const o of [...R.burst, ...R.fly]) o.m.visible = false;
  for (const m of [R.kz, R.headsock, R.eyes, ...R.leaves, ...R.sbroom]) m.visible = false;
  let flash = 0;
  if (key === "giris") {
    R.gw.doors.forEach((d, k) => (d.rotation.y = (k ? 1 : -1) * (t > 6 && t < 8.4 ? 0.05 + 0.12 * Math.abs(Math.sin(t * 16)) : 0.02)));
    tah(-0.3, -0.5, { face: t < 5.6 ? "happy" : t < 8.5 ? "nervous" : "laugh", arms: t < 2.8 ? "wave" : t < 5.6 ? "present" : t < 8.5 ? "shrug" : t < 10.5 ? "hold" : "cheer", sweat: t > 6 && t < 8.5, look: t > 5.6 && t < 8.5 ? 0.9 : 0 });
    if (t < 3) loop("sparkle", -1.8, 2.8, -0.5, 0.45);
  }
  if (key === "yarin") {
    const jump = sp(t, 18.4, 19.4), fall = sp(t, 19.4, 20.0);
    const cx = 1.2 + 1.7 * jump, cy = Math.sin(Math.PI * jump) * 1.1 + 0.89 * jump;
    R.ycat.g.position.set(X.yarin + cx, cy, -0.4 - 0.8 * jump); R.ycat.tail.rotation.z = 0.7 + 0.35 * Math.sin(t * 6);
    R.yvase.position.x = X.yarin + 2.9 + 0.7 * fall; R.yvase.rotation.z = -1.5 * fall; R.yvase.position.y = 0;
    tah(-0.9, -0.4, { face: t < 16.3 ? "happy" : t < 18.4 ? "smug" : t < 19.6 ? "think" : t < 21 ? "shock" : "nervous", arms: t < 16.3 ? "present" : t < 18.4 ? "hip" : t < 19.6 ? "chin" : t < 21.4 ? "up" : "wave", sweat: t > 19.8, look: 0.8 });
    if (t >= 16.3 && t < 18.4) loop("hearts", 1.6, 1.7, 0, 0.4);
    fx("burst", 2.7, 1.7, 0, 0.9, 20.0, 1.3, { text: "ŞANGIR!", size: 70 });
  }
  if (t >= 12.2 && t < 12.35) flash = 0.7 * (1 - (t - 12.2) / 0.15);
  const cam = { pos: [x + c[3] + (c[0] - c[3]) * 0.85, c[4] + (c[1] - c[4]) * 0.85, -1 + (c[2] + 1) * 0.84], look: [x + c[3], c[4], -1], fov: c[5] };
  const overlay = (g, w, h) => {
    const txt = (s, X0, Y0, size, col = "#fff", align = "center", lw = 14) => { g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; g.textAlign = align; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = lw; g.strokeStyle = "#1d1622"; if (lw) g.strokeText(s, X0, Y0); g.fillStyle = col; g.fillText(s, X0, Y0); };
    const card = (X0, Y0, W0, H0, accent) => { g.fillStyle = "rgba(29,22,34,0.92)"; g.beginPath(); g.roundRect(X0, Y0, W0, H0, 30); g.fill(); g.fillStyle = accent; g.fillRect(X0 + 30, Y0, W0 - 60, 12); };
    if (key === "giris") { card(w / 2 - 520, 46, 1040, 230, "#ffc46a"); txt("TUHAF TAHSİN", w / 2, 140, 100, "#ffc46a", "center", 0); txt("Günlük hayat hikâyeleri", w / 2, 226, 52, "#fbf5ea", "center", 0); }
    if (key === "yarin") { card(w / 2 - 560, 46, 1120, 240, "#e8562e"); txt("YARIN · 16.00", w / 2, 128, 76, "#fbf5ea", "center", 0); txt("Tahsin Kedi Bakıyor!", w / 2, 222, 88, "#ffc46a", "center", 0); if (t >= 21) txt("Abone ol!", w / 2, 360, 76, "#7ee29a"); }
    const s = SUBS.find(([a, b]) => t >= a && t < b);
    if (s) { let size = 58; g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; while (g.measureText(s[2]).width > w - 160 && size > 36) { size -= 2; g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; } txt(s[2], w / 2, h - 80, size); }
  };
  return { cam, light: "day", flash, dof: { focus: Math.max(3, c[2] + 1), amount: 1.5 }, actors: A, fx: FX, overlay };
}
