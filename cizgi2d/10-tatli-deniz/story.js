// Tuhaf Tahsin #10 · Ya deniz suyu tatlı olsaydı? (41,9 sn) · 2D çöp adam stili (cizgi-short)
import { TAHSIN } from "./tahsin.js";
import { shot, dof as dof_ } from "./kadraj.js";
export const meta = { fps: 30 };

// [ilk kare, ad]  (work/words.json ile hizalı)
const SHOTS = [[0, "hook"], [70, "invent"], [120, "invent2"], [205, "pull"], [303, "button"], [345, "sweet"], [420, "bucket"],
  [525, "fisher"], [619, "happy"], [667, "twist"], [722, "durmadi"], [761, "simit"], [810, "peynir"], [838, "tursu"],
  [905, "tatsiz"], [976, "pile"], [1080, "fact"], [1137, "fact2"], [1205, "end"]];
const END = 1278;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const PX = 200, RX = -200; // iskele ve bilgi odası x konumları; vapur güvertesi x = 0
const WY = -1.3;            // deniz seviyesi
const MAG = [1.7, 1.45, -4.55]; // mıknatıs uçları (vapur)
const MAG2 = [PX + 1.2, 3.1, -10.2]; // iskelede yanaşık vapurun mıknatısı
let R = {};

const RIZA = { skin: "#ffffff", shirt: "#3f6fb5", jacket: "#5a6a3a", pants: "#3a3a44", shoes: "#2b2633", hat: "cap", hatCol: "#2b3a5a", moustache: "#d8d4cc", build: "stout", seed: 21 };
const NERMIN = { skin: "#ffffff", shirt: "#b8566a", dress: "#b8566a", hair: "bun", hairCol: "#9a9a9a", shoes: "#5a3a2a", seed: 22 };
const KEMAL = { skin: "#ffffff", shirt: "#f4efe4", apron: "#e8a33c", pants: "#5a4a3a", hat: "cap", hatCol: "#b8262e", moustache: "#3a2a20", seed: 23 };
const GENC = { skin: "#ffffff", shirt: "#5d9a3a", pants: "#2b3a4a", hair: "short", hairCol: "#2a1f16", seed: 24 };
const COCUK = { skin: "#ffffff", shirt: "#f6c64a", pants: "#3f6fb5", hair: "part", hairCol: "#5a3a22", build: "kid", seed: 25 };

function torus(E, r, t, mat, pos, o = {}) {
  const m = new E.THREE.Mesh(new E.THREE.TorusGeometry(r, t, 10, 24), mat);
  m.position.set(...pos); if (o.rot) m.rotation.set(...o.rot);
  return E.add(m, o.parent);
}
function waterPlane(E, x, y, tint) {
  const t = E.T.water("#3f8fd0").clone(); t.needsUpdate = true; t.repeat.set(300 / 8, 300 / 8);
  const mat = new E.THREE.MeshToonMaterial({ color: new E.THREE.Color(tint), map: t });
  const m = E.plane(300, 300, mat, [x, y, 0], { rot: [-Math.PI / 2, 0, 0] }); m.castShadow = false;
  return { m, mat, t };
}
function magnet(E, parent, pos) { // ∩ biçimli kırmızı mıknatıs, uçları gümüş
  const g = E.group(parent, pos);
  const red = E.mat("#d8322e"), sil = E.mat("#d9dde6");
  E.box(0.95, 0.26, 0.28, red, [0, 0.82, 0], { parent: g });
  for (const s of [-0.34, 0.34]) { E.box(0.27, 0.66, 0.28, red, [s, 0.2, 0], { parent: g }); E.box(0.27, 0.2, 0.29, sil, [s, 0, 0], { parent: g }); }
  const halo = E.sphere(0.22, E.mat("#fff6c4", { emissive: "#ffe27a", glow: 1.6, transparent: true, opacity: 0.6 }), [0, -0.05, 0], { parent: g });
  halo.castShadow = false; halo.visible = false;
  return { g, halo };
}
function ferry(E, x, z, o = {}) { // vapur gövdesi + kabin + baca (güverte üstü y=0)
  const g = E.group(null, [x, 0, z]);
  const w = o.w || 14, d = o.d || 7;
  E.box(w, 0.3, d, E.mat("#c9a46a", { map: E.T.planks("#c9a46a", 6) }), [0, -0.3, 0], { parent: g });
  E.box(w + 0.4, 1.7, d + 0.4, E.mat("#f4f1ea"), [0, -2.0, 0], { parent: g });
  E.box(w + 0.42, 0.28, d + 0.42, E.mat("#b8262e"), [0, -1.2, 0], { parent: g });
  E.box(w + 0.42, 0.18, d + 0.42, E.mat("#1d2a4a"), [0, -0.5, 0], { parent: g });
  // kabin
  const cx = o.cabinX ?? -4.6;
  E.box(3.6, 2.5, 3.0, E.mat("#f4f1ea"), [cx, 0, -d / 2 + 1.6], { parent: g });
  E.box(3.8, 0.16, 3.2, E.mat("#1d2a4a"), [cx, 2.5, -d / 2 + 1.6], { parent: g });
  for (let i = 0; i < 3; i++) E.box(0.7, 0.6, 0.05, E.mat("#8fd0ff"), [cx - 1.1 + i * 1.1, 1.4, -d / 2 + 3.12], { parent: g });
  E.label(E.T.sign(o.name || "MARTI VAPURU", { bg: "#1d2a4a", fg: "#ffffff", size: 120 }), 2.6, 0.5, [cx, 0.55, -d / 2 + 3.13], { parent: g });
  E.cyl(0.42, 0.48, 1.7, E.mat("#f6c64a"), [cx + 0.6, 2.6, -d / 2 + 1.4], { parent: g });
  E.cyl(0.43, 0.43, 0.35, E.mat("#1d1622"), [cx + 0.6, 4.3, -d / 2 + 1.4], { parent: g });
  // arka korkuluk
  const zr = -d / 2 + 0.1;
  for (let xx = -w / 2 + 0.3; xx <= w / 2 - 0.2; xx += 0.7) E.box(0.07, 1.0, 0.07, E.mat("#f4f1ea"), [xx, 0, zr], { parent: g });
  E.box(w - 0.4, 0.09, 0.1, E.mat("#f4f1ea"), [0, 1.0, zr], { parent: g });
  E.box(w - 0.4, 0.06, 0.08, E.mat("#f4f1ea"), [0, 0.5, zr], { parent: g });
  // yan korkuluklar
  for (const s of [-1, 1]) { for (let zz = zr; zz <= d / 2 - 0.2; zz += 0.7) E.box(0.07, 1.0, 0.07, E.mat("#f4f1ea"), [s * (w / 2 - 0.1), 0, zz], { parent: g }); E.box(0.1, 0.09, d - 0.3, E.mat("#f4f1ea"), [s * (w / 2 - 0.1), 1.0, 0.05], { parent: g }); }
  // can simidi
  torus(E, 0.32, 0.09, E.mat("#e8742c"), [o.ringX ?? 4.2, 0.75, zr + 0.08], { parent: g });
  return g;
}
function shore(E, x, z) { // karşı kıyı: rıhtım, evler, tepeler
  E.box(220, 1.3, 26, E.mat("#9fb07a", { map: E.T.grass("#9fb07a") }), [x, WY, z - 13]);
  E.box(220, 1.32, 1.4, E.mat("#cfc2a8", { map: E.T.stone("#cfc2a8") }), [x, WY, z]);
  E.S.row(x - 70, x + 70, z - 3, { seed: x === 0 ? 3 : 7 });
  E.S.row(x - 70, x + 70, z - 12, { seed: x === 0 ? 5 : 9 });
  for (let i = 0; i < 6; i++) E.S.tree(x - 60 + i * 23, z - 20, { type: i % 2 ? "cypress" : "round", s: 1.6 });
}
function bridge(E, x, z) { // uzakta asma köprü
  const m = E.mat("#c9cdd6");
  for (const s of [-28, 28]) { E.box(1.6, 26, 1.6, m, [x + s, WY, z]); E.box(3.6, 1.2, 1.8, m, [x + s, 20, z]); }
  E.box(110, 1.2, 3, E.mat("#9aa3b2"), [x, 12, z]);
  for (let i = -26; i <= 26; i += 4) { const top = 13.2 + 11.5 * (i / 28) ** 2; E.box(0.15, top - 13.2, 0.15, m, [x + i, 13.2, z]); E.box(4.1, 0.3, 0.3, m, [x + i + 2, top + 0.15 + 11.5 * (((i + 2) / 28) ** 2 - (i / 28) ** 2), z]); }
}
function jar(E, x, y, z, col) {
  const g = E.group(null, [x, y, z]);
  E.cyl(0.18, 0.18, 0.42, E.mat("#bfe3c0", { transparent: true, opacity: 0.75 }), [0, 0, 0], { parent: g });
  for (let i = 0; i < 3; i++) E.cyl(0.04, 0.04, 0.3, E.mat(col), [-0.08 + i * 0.08, 0.05, 0.02], { parent: g });
  E.cyl(0.19, 0.19, 0.06, E.mat("#d8322e"), [0, 0.42, 0], { parent: g });
  return g;
}
function stall(E, x, z, title, col) { // tente + direk
  const g = E.group(null, [x, 0, z]);
  for (const s of [-1.1, 1.1]) E.box(0.08, 2.5, 0.08, E.mat("#6b4428"), [s, 0, 0.4], { parent: g });
  E.box(2.5, 0.12, 1.3, E.mat(col), [0, 2.5, 0], { parent: g });
  E.label(E.T.sign(title, { bg: "#fbf5ea", fg: "#1d1622", size: 160 }), 1.6, 0.42, [0, 2.15, 0.66], { parent: g });
  return g;
}

export function build(E) {
  const { S, T } = E;
  // ---- vapur güvertesi (x = 0), Boğaz ----
  R.sea = waterPlane(E, 0, WY, "#ffffff");
  R.ferry = ferry(E, 0, -0.5);
  S.bench(-1.6, -3.1); S.bench(1.4 - 4.6 + 6.4, -3.1); S.bench(-2.4, 1.6, Math.PI);
  // mıknatıs makinesi
  E.cyl(0.07, 0.07, 2.3, E.mat("#6b7280"), [MAG[0], 0, -3.75], { seg: 10 });
  E.box(0.12, 0.12, 0.95, E.mat("#6b7280"), [MAG[0], 2.25, -4.15]);
  R.mag = magnet(E, null, [MAG[0], MAG[1], MAG[2]]);
  E.box(0.7, 1.0, 0.5, E.mat("#9aa3b2", { map: T.metal ? T.metal("#9aa3b2") : null }), [0.75, 0, -3.3]);
  R.button = E.cyl(0.13, 0.15, 0.1, E.mat("#d8322e"), [0.75, 1.0, -3.3]);
  E.label(T.sign("TUZ MIKNATISI", { bg: "#f6c64a", size: 110 }), 0.66, 0.2, [0.75, 0.72, -3.04]);
  for (let i = 0; i < 3; i++) E.sphere(0.04, E.mat(["#3fbf6a", "#f6c64a", "#3f6fb5"][i], { emissive: ["#3fbf6a", "#f6c64a", "#3f6fb5"][i], glow: 0.8 }), [0.55 + i * 0.2, 0.9, -3.04]);
  // olta (Rıza Amca)
  R.rod = E.group(null, [-3.4, 0, -3.6]);
  E.cyl(0.025, 0.03, 2.6, E.mat("#6b4428"), [0, 0, 0], { parent: R.rod, seg: 6, rot: [-0.6, 0, 0] });
  E.box(0.012, 2.6, 0.012, E.mat("#f4f1ea"), [0, -1.4, -1.55], { parent: R.rod });
  E.cyl(0.1, 0.12, 0.35, E.mat("#9aa3b2"), [-2.9, 0, -3.2]); // kova
  // Boğaz: karşı kıyı, köprü, tekneler
  shore(E, 0, -62); bridge(E, -10, -100);
  for (const [x, z, c] of [[-14, -20, "#2f5fb0"], [12, -28, "#8a4a2a"], [26, -16, "#2fa39a"]]) { const b = S.boat(x, z, { col: c, s: 0.8, rot: 0.3 }); b.position.y = WY - 0.1; }
  S.hills({ z: -100 }); S.clouds();

  // ---- iskele (x = 200) ----
  R.sea2 = waterPlane(E, PX, WY - 0.02, "#ffffff");
  E.box(40, 1.3, 14, E.mat("#d8ccb4", { map: T.stone("#d8ccb4") }), [PX, WY, 1]);
  E.box(40, 0.2, 0.5, E.mat("#9a8a6a"), [PX, 0, -5.8]);
  for (let i = -3; i <= 3; i++) E.cyl(0.16, 0.2, 0.55, E.mat("#2b2f3a"), [PX + i * 2.6 + 0.6, 0, -5.4], { seg: 10 });
  const f2 = ferry(E, PX, -10.2, { w: 12, d: 6, cabinX: -2.8, ringX: 3.2 }); f2.position.y = -0.3;
  R.mag2 = magnet(E, null, MAG2);
  E.cyl(0.07, 0.07, 3.2, E.mat("#6b7280"), [MAG2[0], -0.3, -8.6], { seg: 10 });
  E.box(0.12, 0.12, 1.6, E.mat("#6b7280"), [MAG2[0], 2.9, -9.4]);
  shore(E, PX, -45);
  // simitçi tezgâhı
  stall(E, PX - 1.7, -3.2, "SİMİT", "#b8262e");
  S.counter(PX - 1.7, -3.1, { w: 2.0, col: "#8a5a36" });
  R.simits = [];
  const sm = E.mat("#c27a35", { map: T.wood ? null : null });
  for (let i = 0; i < 6; i++) R.simits.push(torus(E, 0.14, 0.05, sm, [PX - 2.4 + (i % 3) * 0.45, 1.24 + Math.floor(i / 3) * 0.02, -3.25 + Math.floor(i / 3) * 0.3], { rot: [-Math.PI / 2, 0, 0] }));
  // turşu & peynir tezgâhı
  stall(E, PX + 1.9, -3.4, "TURŞU · PEYNİR", "#3f8a4a");
  S.table(PX + 1.9, -3.3, { w: 2.0, d: 0.9, h: 1.0, cloth: "#f4efe4" });
  R.jars = [jar(E, PX + 2.3, 1.0, -3.3, "#5d9a3a"), jar(E, PX + 2.75, 1.0, -3.25, "#c84a3a"), jar(E, PX + 1.85, 1.0, -3.45, "#5d9a3a")];
  R.cheese = E.box(0.55, 0.22, 0.32, E.mat("#fbf3d6"), [PX + 1.25, 1.0, -3.25]);
  S.signpost(PX - 4.4, -4.4, "İSKELE", { bg: "#1d2a4a", fg: "#ffffff" });
  S.lamp(PX + 4.6, -4.8); S.lamp(PX - 6.0, -4.8); S.bench(PX + 4.0, -2.0, -0.4); S.crate(PX - 3.6, -2.4, 0.7, 0.3); S.barrel(PX + 3.9, -3.6);
  // tuz yığını (Tahsin'in üstüne)
  R.pile = E.cone(0.95, 1.25, E.mat("#ffffff", { emissive: "#ffffff", glow: 0.3 }), [PX - 0.1, 0, -1.05], { seg: 18 });
  R.pile.visible = false;

  // ---- bilgi odası (x = -200), deniz temalı ----
  S.room({ x: RX, w: 9, d: 7, h: 4, wall: T.wallpaper("#cfe2f2", "#b4cfe6", "dots"), floor: T.planks("#c9a46a"), floorRep: 0.4, door: false });
  S.shelf(RX + 3.0, -3.25, {}); S.rug(RX, -1.4, 4, 2.6, "#2fa39a"); S.hangLamp(RX, 4, -1.6, { i: 8, col: "#1d2a4a" });
  S.frame(RX - 2.5, 2.4, -3.45, { w: 1.3, h: 1, kind: "landscape" });
  // küre
  E.cyl(0.05, 0.2, 0.9, E.mat("#6b4428"), [RX - 2.6, 0, -2.2]);
  R.globe = E.sphere(0.42, E.mat("#3f8fd0"), [RX - 2.6, 1.3, -2.2]);
  for (const [a, b, s] of [[0.3, 0.2, 0.18], [-0.25, 0.1, 0.14], [0.05, -0.3, 0.12]]) E.sphere(s, E.mat("#5d9a3a"), [RX - 2.6 + a * 0.5, 1.3 + b * 0.8, -2.2 + 0.33], { scale: [1, 0.7, 0.35] });
  // akvaryum
  E.box(1.4, 0.8, 0.6, E.mat("#6b4428"), [RX + 1.8, 0, -2.8]);
  E.box(1.3, 0.8, 0.55, E.mat("#8fd0ff", { transparent: true, opacity: 0.7 }), [RX + 1.8, 0.8, -2.8]);
  R.fish = [E.sphere(0.09, E.mat("#e8742c"), [RX + 1.6, 1.2, -2.6], { scale: [1.5, 1, 0.5] }), E.sphere(0.07, E.mat("#f6c64a"), [RX + 2.1, 1.05, -2.6], { scale: [1.5, 1, 0.5] })];
  // tuz ve su kavanozları (masa)
  S.table(RX - 0.2, -2.9, { w: 1.6, d: 0.7, h: 0.9 });
  E.cyl(0.14, 0.14, 0.34, E.mat("#ffffff"), [RX - 0.6, 0.9, -2.9]);
  E.cyl(0.14, 0.14, 0.34, E.mat("#8fd0ff", { transparent: true, opacity: 0.8 }), [RX + 0.2, 0.9, -2.9]);

  // ---- tuz zerreleri ----
  R.salt = [];
  const sm2 = E.mat("#ffffff", { emissive: "#ffffff", glow: 0.5 });
  for (let i = 0; i < 48; i++) { const b = E.box(0.08, 0.08, 0.08, sm2, [0, -50, 0]); b.castShadow = false; R.salt.push(b); }

  // ---- karakterler ----
  E.actor("tahsin", TAHSIN);
  E.actor("riza", RIZA); E.actor("nermin", NERMIN); E.actor("kemal", KEMAL);
  E.actor("genc", GENC); E.actor("cocuk", COCUK);
}

const font = (s, w = 900) => `${w} ${s}px CizgiFont, Nunito, sans-serif`;
const card = (lines, y0 = 300, chh = 520) => (g, w, h) => {
  const k = w / 1080, x = 90 * k, y = y0 * k, cw = 900 * k, ch = chh * k;
  g.save(); g.fillStyle = "rgba(29,22,34,.9)"; g.beginPath(); g.roundRect(x, y, cw, ch, 36 * k); g.fill();
  g.fillStyle = "#2f8fd0"; g.fillRect(x, y, cw, 14 * k);
  g.textAlign = "center"; g.textBaseline = "middle";
  for (const [t, size, col, dy] of lines) { g.font = font(size * k); g.fillStyle = col; g.fillText(t, x + cw / 2, y + dy * k); }
  g.restore();
};
const titleCard = (a) => (g, w, h) => { g.save(); g.globalAlpha = a; card([["YA DENİZ SUYU", 92, "#fbf5ea", 95], ["TATLI OLSAYDI?", 92, "#8fd8ff", 200]], 210, 290)(g, w, h); g.restore(); };
const nameCard = (g, w, h) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = 470 * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = "#e8742c"; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = font(46 * k); g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText("Tuhaf Tahsin", x + 34 * k, y + 40 * k);
  g.font = font(30 * k, 700); g.fillStyle = "#e8742c"; g.fillText("vapur mucidi", x + 34 * k, y + 82 * k); g.restore();
};
const tag = (title, sub) => (g, w, h) => { // yan karakter isim kartı
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = 500 * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = "#2f8fd0"; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = font(46 * k); g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = font(30 * k, 700); g.fillStyle = "#8fd8ff"; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};

const SEA_SALTY = [0.62, 0.78, 1.0], SEA_SWEET = [0.72, 1.12, 1.08];

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  let cam, light = "day", dof = { focus: 4, amount: 6 }, flash = 0, overlay = null, focusPt = null;
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);

  // --- dünya durumu ---
  const sweetT = X.span(f, 335, 395);
  for (const s of [R.sea, R.sea2]) {
    const c = SEA_SALTY.map((v, i) => v + (SEA_SWEET[i] - v) * sweetT); s.mat.color.setRGB(c[0], c[1], c[2]);
    s.t.offset.set((f * 0.0009) % 1, (f * 0.0006) % 1);
  }
  R.button.position.y = 1.0 - (Math.abs(f - 332) < 5 ? 0.05 : 0);
  const pulse = 1 + 0.12 * Math.sin(f / 3);
  R.mag.halo.visible = (f >= 205 && f < 300) || (f >= 332 && f < 722);
  R.mag.halo.scale.setScalar(pulse * (f >= 667 ? 1.3 : 1));
  R.mag2.halo.visible = f >= 722 && f < 1060; R.mag2.halo.scale.setScalar(pulse * 1.3);
  R.salt.forEach((b) => b.position.set(0, -50, 0));
  R.pile.visible = false; R.rod.rotation.z = 0;
  R.fish[0].position.x = RX + 1.8 + 0.4 * Math.sin(f / 25); R.fish[1].position.x = RX + 1.8 - 0.35 * Math.sin(f / 30 + 1);
  R.globe.rotation.y = f / 60;
  const stream = (srcs, dst, n = 48, speed = 0.022, arc = 1.2) => {
    for (let i = 0; i < n; i++) {
      const s = srcs[i % srcs.length], u = (f * speed + i / n * 1.7) % 1;
      const jx = ((i * 37) % 11) / 11 - 0.5, jz = ((i * 53) % 13) / 13 - 0.5;
      const p0 = [s[0] + jx * (s[3] || 0.6), s[1], s[2] + jz * (s[3] || 0.6)];
      const e = X.smooth ? u * u * (3 - 2 * u) : u;
      R.salt[i].position.set(p0[0] + (dst[0] - p0[0]) * e, p0[1] + (dst[1] - p0[1]) * e + Math.sin(u * Math.PI) * arc, p0[2] + (dst[2] - p0[2]) * e);
      R.salt[i].rotation.set(u * 6 + i, u * 4, 0);
    }
  };
  const seaSrc = [[-1.5, WY, -9, 3], [1, WY, -12, 3], [3.5, WY, -8, 3], [-0.5, WY, -15, 4], [2.2, WY, -6.5, 2]];
  const tip = [MAG[0], MAG[1] - 0.05, MAG[2]], tip2 = [MAG2[0], MAG2[1] - 0.05, MAG2[2]];
  const simitSrc = [[PX - 2.0, 1.3, -3.1, 1.0]], cheeseSrc = [[PX + 1.25, 1.2, -3.25, 0.4]], jarSrc = [[PX + 2.3, 1.45, -3.3, 0.9]];

  switch (sh.name) {
    case "hook": {
      A.push({ id: "tahsin", pos: [0.1, 0, -2.6], st: st(1, { face: "wow", arms: "point", look: 0.8 }) });
      cam = E.camAt(f, [{ f: 0, ...shot("yakin", [0.5, 0, -2.6], { lookDy: -0.05, side: 0.25, scale: 1.5 }) }, { f: 69, ...shot("yakin", [0.6, 0, -2.6], { lookDy: -0.05, side: 0.3, scale: 1.5, push: 0.4 }) }]);
      dof = dof_("yakin", [0.3, 1.4, -2.6]);
      FX.push({ kind: "question", pos: [-0.45, 2.45, -2.6], size: 0.4, t: t / 30 });
      overlay = titleCard(1 - X.span(f, 58, 68));
      break;
    }
    case "invent": {
      A.push({ id: "tahsin", pos: [0.0, 0, -2.4], st: st(2, { face: "happy", arms: "wave", look: 0.4 }) });
      A.push({ id: "nermin", pos: [-2.0, 0, -2.9], st: st(3, { face: "neutral", arms: "hang", look: 0.3 }) });
      A.push({ id: "genc", pos: [3.2, 0, -2.7], st: st(4, { face: "neutral", arms: "hip", look: -0.4 }) });
      cam = E.camAt(f, [{ f: 70, ...shot("genis", [0.2, 0, -2.4], { side: -0.2, dy: 0.4 }) }, { f: 119, ...shot("genis", [0.2, 0, -2.4], { side: -0.1, dy: 0.4, push: 0.35 }) }]);
      dof = dof_("genis", [0.2, 1.2, -2.4]);
      overlay = nameCard;
      break;
    }
    case "invent2": {
      const on = f >= 163;
      A.push({ id: "tahsin", pos: [-0.2, 0, -2.5], st: st(2, { face: on ? "grin" : "think", arms: on ? "present" : "chin", look: 0.8 }) });
      cam = E.camAt(f, [{ f: 120, ...shot("orta", [0.7, 0, -2.9], { side: 0.3, lookDy: 0.3 }) }, { f: 204, ...shot("orta", [0.7, 0, -2.9], { side: 0.22, lookDy: 0.3, push: 0.35 }) }]);
      if (on) FX.push({ kind: "sparkle", pos: [1.7, 2.1, -4.3], size: 0.6, t: (f - 163) / 30 });
      else FX.push({ kind: "idea", pos: [-0.2, 2.5, -2.5], size: 0.5, t: t / 30 });
      flash = flashIn(165, 5) * 0.35;
      dof = dof_("orta", [0.5, 1.3, -2.9]);
      break;
    }
    case "pull": {
      stream(seaSrc, tip, 48, 0.02, 1.6);
      A.push({ id: "tahsin", pos: [1.35, 0, -2.75], st: st(3, { face: "wow", arms: "up", look: 0.9 }) });
      cam = E.camAt(f, [{ f: 205, ...shot("orta", [1.2, 0, -3.6], { side: -0.55, dy: 0.5, lookDy: 0.2 }) }, { f: 302, ...shot("orta", [1.2, 0, -3.6], { side: -0.45, dy: 0.5, lookDy: 0.2, push: 0.4 }) }]);
      FX.push({ kind: "sparkle", pos: [MAG[0], MAG[1] + 0.3, MAG[2]], size: 0.6, t: (t % 25) / 25 });
      dof = dof_("orta", [1.2, 1.3, -3.6]);
      break;
    }
    case "button": {
      const pr = f >= 328;
      A.push({ id: "tahsin", pos: [0.15, 0, -2.85], st: st(4, { face: pr ? "determined" : "sly", arms: pr ? "point" : "reach", look: 0.7 }) });
      cam = E.camAt(f, [{ f: 303, ...shot("orta", [0.45, 0, -3.0], { side: 0.15, lookDy: -0.05 }) }, { f: 344, ...shot("orta", [0.45, 0, -3.0], { side: 0.1, lookDy: -0.05, push: 0.4 }) }]);
      flash = flashIn(333, 5) * 0.6;
      if (pr) FX.push({ kind: "burst", pos: [0.75, 1.25, -3.2], size: 0.45, t: (f - 328) / 15, opt: { text: "TIK", size: 120 } });
      const [sx, sy] = E.shake(f, 333, 0.05, 10); cam.pos[0] += sx; cam.pos[1] += sy;
      dof = dof_("orta", [0.5, 1.1, -3.0]);
      break;
    }
    case "sweet": {
      stream(seaSrc, tip, 48, 0.03, 1.8);
      A.push({ id: "tahsin", pos: [-0.3, 0, -2.8], st: st(5, { face: f > 380 ? "laugh" : "wow", arms: f > 380 ? "cheer" : "up", look: 0.2 }) });
      A.push({ id: "nermin", pos: [-2.4, 0, -3.0], st: st(6, { face: "shock", arms: "up", look: 0.6 }) });
      A.push({ id: "genc", pos: [2.6, 0, -2.9], st: st(7, { face: "wow", arms: "point", look: -0.6 }) });
      cam = E.camAt(f, [{ f: 345, ...shot("genis", [0, 0, -3.0], { dy: 2.0, lookDy: -0.4 }) }, { f: 419, ...shot("genis", [0, 0, -3.0], { dy: 2.4, lookDy: -0.6, push: 0.2 }) }]);
      if (f > 370) FX.push({ kind: "check", pos: [0.0, 2.9, -3.6], size: 0.5, t: (f - 370) / 20 });
      dof = dof_("genis", [0, 1.0, -3.0]);
      break;
    }
    case "bucket": {
      const drink = f >= 478;
      A.push({ id: "nermin", pos: [-1.0, 0, -2.6], st: st(6, { face: drink ? "happy" : "wow", arms: "holdR", prop: { kind: "cup", hand: "r", col: "#9aa3b2" }, look: 0.4 }) });
      A.push({ id: "genc", pos: [0.4, 0, -2.75], st: st(7, { face: drink ? "laugh" : "grin", arms: drink ? "holdR" : "reach", prop: { kind: "cup", hand: "r", col: "#3f6fb5" }, look: -0.3 }) });
      A.push({ id: "cocuk", pos: [1.5, 0, -2.5], st: st(8, { face: "happy", arms: "cheer", look: -0.5 }) });
      cam = E.camAt(f, [{ f: 420, ...shot("orta", [0.2, 0, -2.7], { side: -0.15 }) }, { f: 524, ...shot("orta", [0.2, 0, -2.7], { side: -0.05, push: 0.4 }) }]);
      if (drink) FX.push({ kind: "hearts", pos: [-0.7, 2.2, -2.6], size: 0.45, t: ((f - 478) % 40) / 40 }, { kind: "sparkle", pos: [0.6, 1.9, -2.7], size: 0.45, t: ((f - 478) % 30) / 30 });
      dof = dof_("orta", [0.2, 1.1, -2.7]);
      break;
    }
    case "fisher": {
      const drop = f >= 575;
      R.rod.rotation.z = drop ? -0.35 * X.span(f, 575, 590) : 0;
      A.push({ id: "riza", pos: [-2.6, 0, -2.85], st: st(9, { face: f >= 590 ? "laugh" : "smug", arms: f >= 590 ? "holdR" : "hold", prop: f >= 590 ? { kind: "cup", hand: "r", col: "#9aa3b2" } : null, look: 0.5 }) });
      A.push({ id: "tahsin", pos: [-1.0, 0, -2.6], st: st(10, { face: "grin", arms: "hip", look: -0.6 }) });
      cam = E.camAt(f, [{ f: 525, ...shot("orta", [-2.1, 0, -2.9], { side: 0.25 }) }, { f: 618, ...shot("orta", [-2.1, 0, -2.9], { side: 0.15, push: 0.35 }) }]);
      if (f < 600) overlay = tag("Balıkçı Rıza Amca", "30 yıldır bu vapurda");
      if (f >= 590) FX.push({ kind: "hearts", pos: [-2.4, 2.3, -2.85], size: 0.45, t: ((f - 590) % 40) / 40 });
      dof = dof_("orta", [-2.0, 1.1, -2.9]);
      break;
    }
    case "happy": {
      A.push({ id: "tahsin", pos: [0.0, 0, -2.5], st: st(11, { face: "laugh", arms: "cheer" }) });
      A.push({ id: "riza", pos: [-1.7, 0, -2.8], st: st(9, { face: "laugh", arms: "cheer" }) });
      A.push({ id: "nermin", pos: [1.5, 0, -2.8], st: st(6, { face: "happy", arms: "wave" }) });
      A.push({ id: "genc", pos: [-3.2, 0, -3.0], st: st(7, { face: "grin", arms: "cheer" }) });
      A.push({ id: "cocuk", pos: [2.8, 0, -2.6], st: st(8, { face: "laugh", arms: "cheer", bob: 0.05 * Math.abs(Math.sin(f / 4)) }) });
      cam = E.camAt(f, [{ f: 619, ...shot("genis", [0, 0, -2.7], { dy: 0.3 }) }, { f: 666, ...shot("genis", [0, 0, -2.7], { dy: 0.3, push: 0.35 }) }]);
      for (let i = 0; i < 3; i++) FX.push({ kind: "hearts", pos: [-1.6 + i * 1.6, 2.4, -2.8], size: 0.45, t: ((t + i * 13) % 40) / 40 });
      dof = dof_("genis", [0, 1.2, -2.7]);
      break;
    }
    case "twist": {
      light = ["day", "dramatic", X.span(f, 667, 690)];
      stream(seaSrc, tip, 48, 0.045, 2.0);
      A.push({ id: "tahsin", pos: [0.3, 0, -2.7], st: st(12, { face: "nervous", arms: "shrug", sweat: true, look: 0.8 }) });
      cam = E.camAt(f, [{ f: 667, ...shot("orta", [0.9, 0, -3.3], { side: -0.3, lookDy: 0.25 }) }, { f: 721, ...shot("orta", [0.9, 0, -3.3], { side: -0.25, lookDy: 0.25, push: 0.8 }) }]);
      const [sx, sy] = E.shake(f, 694, 0.08, 12); cam.pos[0] += sx; cam.pos[1] += sy;
      FX.push({ kind: "exclaim", pos: [MAG[0] + 0.5, MAG[1] + 1.1, MAG[2]], size: 0.5, t: t / 20 });
      dof = dof_("orta", [0.8, 1.2, -3.3]);
      break;
    }
    case "durmadi": {
      light = "dramatic";
      stream([...simitSrc, ...jarSrc, ...cheeseSrc], tip2, 48, 0.02, 1.5);
      A.push({ id: "kemal", pos: [PX - 0.4, 0, -2.4], st: st(13, { face: "shock", arms: "up", look: 0.6 }) });
      A.push({ id: "nermin", pos: [PX + 0.9, 0, -2.2], st: st(6, { face: "shock", arms: "facepalm" }) });
      cam = E.camAt(f, [{ f: 722, ...shot("genis", [PX, 0, -3.2], { dy: 1.2, lookDy: 0.6 }) }, { f: 760, ...shot("genis", [PX, 0, -3.2], { dy: 1.0, lookDy: 0.6, push: 0.25 }) }]);
      dof = dof_("genis", [PX, 1.4, -3.2]);
      break;
    }
    case "simit": {
      light = "dramatic";
      stream(simitSrc, tip2, 48, 0.03, 1.2);
      A.push({ id: "kemal", pos: [PX - 0.35, 0, -2.45], st: st(13, { face: "shock", arms: "reach", sweat: true, look: -0.7 }) });
      cam = E.camAt(f, [{ f: 761, ...shot("orta", [PX - 1.2, 0, -2.8], { side: 0.2, lookDy: 0.1 }) }, { f: 809, ...shot("orta", [PX - 1.2, 0, -2.8], { side: 0.12, lookDy: 0.1, push: 0.35 }) }]);
      overlay = tag("Simitçi Kemal", "iskelenin en taze simidi");
      dof = dof_("orta", [PX - 1.3, 1.2, -2.9]);
      break;
    }
    case "peynir": {
      light = "dramatic";
      stream(cheeseSrc, tip2, 48, 0.04, 1.0);
      A.push({ id: "nermin", pos: [PX + 0.5, 0, -2.5], st: st(6, { face: "shock", arms: "up", look: 0.6 }) });
      cam = E.camAt(f, [{ f: 810, ...shot("orta", [PX + 1.2, 0, -2.9], { side: -0.2, lookDy: 0.15 }) }, { f: 837, ...shot("orta", [PX + 1.2, 0, -2.9], { side: -0.15, lookDy: 0.15, push: 0.3 }) }]);
      dof = dof_("orta", [PX + 1.2, 1.2, -3.0]);
      break;
    }
    case "tursu": {
      light = "dramatic";
      stream(jarSrc, tip2, 48, 0.04, 1.3);
      R.jars.forEach((j, i) => { j.position.y = 1.0 + (f >= 879 ? 0.05 * Math.abs(Math.sin(f / 2 + i)) : 0); });
      A.push({ id: "nermin", pos: [PX + 0.6, 0, -2.4], st: st(6, { face: "angry", arms: "point", look: 0.7 }) });
      A.push({ id: "tahsin", pos: [PX - 0.7, 0, -2.2], st: st(14, { face: "nervous", arms: "shrug", sweat: true, look: 0.5 }) });
      cam = E.camAt(f, [{ f: 838, ...shot("orta", [PX + 0.9, 0, -2.9], { side: 0.2, lookDy: 0.15 }) }, { f: 904, ...shot("orta", [PX + 0.9, 0, -2.9], { side: 0.28, lookDy: 0.15, push: 0.45 }) }]);
      if (f >= 879) { const [sx, sy] = E.shake(f, 879, 0.06, 10); cam.pos[0] += sx; cam.pos[1] += sy; FX.push({ kind: "anger", pos: [PX + 0.9, 2.2, -2.4], size: 0.35, t: (f - 879) / 20 }); }
      dof = dof_("orta", [PX + 0.6, 1.2, -2.8]);
      break;
    }
    case "tatsiz": {
      light = ["dramatic", "golden", X.span(f, 905, 930)];
      A.push({ id: "kemal", pos: [PX - 1.4, 0, -2.3], st: st(13, { face: "sad", arms: "hold", look: 0.3 }) });
      A.push({ id: "nermin", pos: [PX - 0.1, 0, -2.2], st: st(6, { face: "sad", arms: "hold", look: -0.2 }) });
      A.push({ id: "genc", pos: [PX + 1.2, 0, -2.4], st: st(7, { face: "sad", arms: "hold", look: -0.5 }) });
      // ellerinde tatsız simitler
      [[PX - 1.4, -2.15], [PX - 0.1, -2.05], [PX + 1.2, -2.25]].forEach(([x, z], i) => { const s = R.simits[i]; s.position.set(x, 1.0, z); s.rotation.set(0, 0, 0); });
      cam = E.camAt(f, [{ f: 905, ...shot("orta", [PX - 0.1, 0, -2.3], { side: 0 }) }, { f: 975, ...shot("orta", [PX - 0.1, 0, -2.3], { side: 0.05, push: 0.4 }) }]);
      for (let i = 0; i < 3; i++) FX.push({ kind: "question", pos: [PX - 1.4 + i * 1.3, 2.3, -2.3], size: 0.3, t: X.span(f, 930 + i * 6, 945 + i * 6) });
      dof = dof_("orta", [PX - 0.1, 1.1, -2.3]);
      break;
    }
    case "pile": {
      light = "golden";
      const fall = X.span(f, 1000, 1058);
      const g2 = X.span(f, 1010, 1060);
      A.push({ id: "tahsin", pos: [PX - 0.1, 0, -1.2], st: st(15, { face: fall > 0.6 ? "nervous" : (f >= 1000 ? "shock" : "wow"), arms: fall > 0.6 ? "shrug" : "up", sweat: fall > 0.6, look: 0 }) });
      // gökten düşen tuz
      if (f >= 995) for (let i = 0; i < 48; i++) { const u = ((f - 995) * 0.05 + i / 48) % 1; const jx = ((i * 37) % 11) / 11 - 0.5, jz = ((i * 53) % 13) / 13 - 0.5; R.salt[i].position.set(PX - 0.1 + jx * 1.3, 4.5 - u * 3.0, -1.05 + jz * 0.6); R.salt[i].rotation.set(u * 7, i, 0); }
      if (g2 > 0) { R.pile.visible = true; R.pile.scale.set(0.3 + 0.7 * g2, Math.max(0.02, g2), 0.3 + 0.7 * g2); }
      cam = E.camAt(f, [{ f: 976, ...shot("orta", [PX - 0.1, 0, -1.2], { lookDy: 0.25 }) }, { f: 1079, ...shot("orta", [PX - 0.1, 0, -1.2], { lookDy: 0.35, push: 0.6 }) }]);
      if (f >= 1052) FX.push({ kind: "puff", pos: [PX - 0.1, 0.9, -0.9], size: 0.9, t: X.span(f, 1052, 1075) });
      dof = dof_("orta", [PX - 0.1, 1.2, -1.2]);
      break;
    }
    case "fact": case "fact2": {
      light = "interior";
      const two = sh.name === "fact2";
      A.push({ id: "tahsin", pos: [RX - 0.6, 0, -1.3], st: st(16, { face: "happy", arms: "present", prop: { kind: "magnifier", hand: "l" }, look: -0.5 }) });
      cam = two ? E.camAt(f, [{ f: 1137, ...shot("orta", [RX - 1.0, 0, -1.6], { side: -0.2, lookDy: 0.6 }) }, { f: 1204, ...shot("orta", [RX - 1.0, 0, -1.6], { side: -0.15, lookDy: 0.6, push: 0.3 }) }])
        : E.camAt(f, [{ f: 1080, ...shot("genis", [RX - 0.6, 0, -1.5], { side: 0.12, lookDy: 0.7, scale: 0.8 }) }, { f: 1136, ...shot("genis", [RX - 0.6, 0, -1.5], { side: 0.18, lookDy: 0.7, scale: 0.75 }) }]);
      const show = X.span(f, 1100, 1115);
      if (show > 0) overlay = (g, w, h) => { g.save(); g.globalAlpha = show; card([["GERÇEKTE", 54, "#8fd8ff", 80], ["Dünya'daki suyun", 72, "#fbf5ea", 180], ["%97", 170, "#8fd8ff", 310], ["tuzlu", 64, "#fbf5ea", 420], ["(USGS)", 34, "#e8742c", 482]])(g, w, h); g.restore(); };
      dof = dof_(two ? "orta" : "genis", [RX - 0.8, 1.2, -1.5]);
      break;
    }
    case "end": {
      light = "interior";
      A.push({ id: "tahsin", pos: [RX - 0.3, 0, -1.2], st: st(17, { face: "nervous", arms: "shrug", sweat: true, look: 0 }) });
      cam = E.camAt(f, [{ f: 1205, ...shot("orta", [RX - 0.3, 0, -1.2], { lookDy: 0.35 }) }, { f: END, ...shot("orta", [RX - 0.3, 0, -1.2], { lookDy: 0.4, push: 0.9 }) }]);
      FX.push({ kind: "question", pos: [RX + 0.25, 2.7, -1.2], size: 0.55, t: t / 30 });
      const a = X.span(f, 1208, 1220);
      overlay = (g, w, h) => { g.save(); g.globalAlpha = a; card([["Peki sen olsan", 80, "#fbf5ea", 95], ["ne yapardın?", 92, "#8fd8ff", 200]], 210, 290)(g, w, h); g.restore(); };
      dof = dof_("orta", [RX - 0.3, 1.5, -1.2]);
      break;
    }
  }
  if (sh.name !== "tatsiz") R.simits.forEach((s, i) => { s.position.set(PX - 2.4 + (i % 3) * 0.45, 1.24 + Math.floor(i / 3) * 0.02, -3.25 + Math.floor(i / 3) * 0.3); s.rotation.set(-Math.PI / 2, 0, 0); });
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
}
