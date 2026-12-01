// Tuhaf Tahsin #13 · Ya renkler bir gün kaybolsaydı? (41,3 sn) · 2D çöp adam stili (cizgi-short)
import { TAHSIN } from "./tahsin.js";
import { shot, dof as dof_ } from "./kadraj.js";
export const meta = { fps: 30 };

// [ilk kare, ad]  (work/phrases.json ile hizalı)
const SHOTS = [[0, "hook"], [68, "intro"], [111, "vacuum"], [199, "shop"], [296, "vinn"], [330, "guller"], [370, "laleler"],
  [424, "onluk"], [496, "kos"], [553, "kapanmiyor"], [605, "agac"], [650, "kaydirak"], [729, "siyahbeyaz"], [810, "ters"],
  [883, "pof"], [911, "karisti"], [987, "cimen"], [1024, "gokyuzu"], [1075, "fact"], [1141, "fact2"], [1197, "end"]];
const END = 1260;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const PX = 200, RX = -200; // park ve bilgi odası x konumları; çiçekçi x = 0
let R = {};
const TR = {}; // renk takibi: ad -> [[malzeme, ilk renk]]

const DAY = { sun: "#fff0d8", sunI: 1.55, az: -35, el: 50, sky: "#bcd8ff", ground: "#9a8a66", hemiI: 0.9, amb: 0.2, top: "#3f8fe0", bot: "#cfe7ff", fog: "#cfe2f4", fogNear: 45, fogFar: 190, card: "#ffffff", sat: 1.12, warm: 0.0, con: 1.06, vig: 0.28 };
const GRAY = { ...DAY, sat: 0.0, con: 1.12 };
const WEIRD = { ...DAY, top: "#ff6a1a", bot: "#ffc27a", fog: "#ffcf9a", sky: "#ffc8a0", sun: "#ffe0c0", sat: 1.2 };
const INFO = { sun: "#fff1dc", sunI: 0.9, az: -30, el: 60, sky: "#ffe8c8", ground: "#5a4030", hemiI: 1.0, amb: 0.3, top: "#f3e2c4", bot: "#f3e2c4", fog: "#e9d6b5", fogNear: 30, fogFar: 120, card: "#fff6ea", sat: 1.08, warm: 0.03, con: 1.06, vig: 0.34 };

const T_ = { ...TAHSIN };
const GULSUM = { skin: "#ffffff", shirt: "#f6c64a", dress: "#e8467c", apron: "#3fbf6a", shoes: "#5a3a2a", hair: "bun", hairCol: "#5a2a1a", seed: 41 };
const GULSUM_G = { ...GULSUM, apron: "#9a9a9a" };
const CEMIL = { skin: "#ffffff", shirt: "#ffffff", jacket: "#3f8fd0", pants: "#2b3a4a", shoes: "#2b2633", hat: "chef", moustache: "#2a1f16", hair: "short", hairCol: "#2a1f16", seed: 42 };
const ECE = { skin: "#ffffff", shirt: "#f48fb1", dress: "#f48fb1", shoes: "#c2643a", hair: "long", hairCol: "#7a4a22", build: "kid", seed: 43 };
const GENC = { skin: "#ffffff", shirt: "#3fbf6a", pants: "#3a3a44", hair: "spiky", hairCol: "#2a1f16", seed: 44 };
const TEYZE = { skin: "#ffffff", shirt: "#8a4a9a", dress: "#8a4a9a", hair: "bun", hairCol: "#9a9a9a", shoes: "#5a3a2a", seed: 45 };

// ---- renk takibi ----
function track(name, ...objs) {
  const list = TR[name] || (TR[name] = []);
  for (const o of objs) o.traverse((m) => { if (m.isMesh && m.material && m.material.color) { m.material = m.material.clone(); list.push([m.material, m.material.color.clone()]); } });
}
// k: 0 = gerçek renk, 1 = gri
function gray(name, k) {
  for (const [m, c] of TR[name] || []) { const l = 0.3 * c.r + 0.59 * c.g + 0.11 * c.b; m.color.setRGB(c.r + (l - c.r) * k, c.g + (l - c.g) * k, c.b + (l - c.b) * k); }
}
// karışık renkler: ton kaydır
function hue(name, dh, k = 1) {
  for (const [m, c] of TR[name] || []) { m.color.copy(c); if (k > 0) m.color.offsetHSL(dh * k, 0.1 * k, 0); }
}

function flower(E, parent, x, y, z, col, kind = "rose") {
  E.cyl(0.012, 0.012, 0.45, E.mat("#3f8a3a"), [x, y, z], { parent, seg: 5 });
  if (kind === "rose") E.sphere(0.075, E.mat(col), [x, y + 0.48, z], { parent, seg: 10 });
  else if (kind === "tulip") E.sphere(0.07, E.mat(col), [x, y + 0.5, z], { parent, seg: 10, scale: [0.85, 1.35, 0.85] });
  else { E.sphere(0.11, E.mat(col), [x, y + 0.5, z], { parent, seg: 10, scale: [1, 1, 0.4] }); E.sphere(0.05, E.mat("#6b4428"), [x, y + 0.5, z + 0.04], { parent, seg: 8 }); }
}
function bucket(E, x, z, h, cols, kind, n = 9) {
  const g = E.group(null, [x, 0, z]);
  E.box(0.5, h, 0.5, E.mat("#8a5a36"), [0, 0, 0], { parent: g });
  E.cyl(0.2, 0.15, 0.3, E.mat("#b8c2cc"), [0, h, 0], { parent: g, seg: 14 });
  const fl = E.group(g, [0, 0, 0]);
  for (let i = 0; i < n; i++) { const a = i * 2.4, r = 0.05 + 0.08 * ((i * 7) % 3) / 2; flower(E, fl, Math.cos(a) * r, h + 0.15 + 0.06 * (i % 3), Math.sin(a) * r, cols[i % cols.length], kind); }
  return fl;
}
function vacuum(E) {
  const g = E.group(null, [0, -50, 0]); const b = E.group(g, [0, 0, 0]);
  const cols = ["#e8322e", "#f6a02c", "#f6d84a", "#3fbf6a", "#3f8fd0", "#8a4ac9"];
  cols.forEach((c, i) => E.cyl(0.19, 0.19, 0.085, E.mat(c, { u: "vac" + i }), [0, 0.1 + i * 0.085, 0], { parent: b, seg: 16 }));
  E.sphere(0.19, E.mat("#d9dde6"), [0, 0.61, 0], { parent: b, scale: [1, 0.55, 1] });
  for (const s of [-1, 1]) E.cyl(0.07, 0.07, 0.05, E.mat("#2b2633"), [s * 0.12, 0.07, 0.12], { parent: b, rot: [Math.PI / 2, 0, 0], center: true, seg: 10 });
  // hortum + ağız
  const hose = E.cyl(0.045, 0.045, 0.72, E.mat("#5a5a62"), [0, 0, 0], { parent: b, center: true, seg: 8 });
  hose.position.set(0.3, 0.42, 0.02); hose.rotation.z = Math.PI / 2 - 0.72;
  E.box(0.34, 0.07, 0.16, E.mat("#e8322e"), [0.6, 0.12, 0.02], { parent: b, center: true });
  E.label(E.T.sign("RENK-O-MAT", { bg: "#1d1622", fg: "#ffffff", size: 100 }), 0.34, 0.11, [0, 0.38, 0.195], { parent: b });
  R.vacGlow = E.sphere(0.05, E.mat("#ff4ad0", { emissive: "#ff4ad0", glow: 1.5 }), [0, 0.74, 0], { parent: b });
  return g;
}

export function build(E) {
  const { S, T } = E;
  // ======== çiçekçi (x = 0) ========
  S.room({ w: 10, d: 7, h: 4, wall: T.wallpaper("#fde3ec", "#f7c9d8", "dots"), floor: T.tiles("#f4f1ea", "#e2d6c8", 8), floorRep: 0.4, window: false, door: false });
  E.label(T.sign("ÇİÇEKÇİ GÜLSÜM", { bg: "#e8467c", fg: "#ffffff", size: 120, sub: "her renk çiçek" }), 2.4, 0.7, [-0.6, 3.05, -3.44]);
  // arka basamaklı stant (diğer çiçekler)
  const others = E.group(null, [0, 0, 0]);
  E.box(4.6, 1.25, 0.4, E.mat("#a8743f", { map: T.wood("#a8743f") }), [-1.0, 0, -3.2]);
  const pc = ["#f6c64a", "#8a4ac9", "#ff7a3a", "#ffffff", "#e8322e", "#3f8fd0", "#f48fb1"];
  for (let i = 0; i < 9; i++) {
    const x = -3.0 + i * 0.5, pot = E.group(others, [x, 1.25, -3.2]);
    E.cyl(0.14, 0.1, 0.22, E.mat("#c2643a"), [0, 0, 0], { parent: pot, seg: 12 });
    for (let j = 0; j < 4; j++) flower(E, pot, (j - 1.5) * 0.06, -0.1, 0.02 * (j % 2), pc[(i + j) % pc.length], j % 2 ? "rose" : "daisy");
  }
  // ayçiçekleri
  const sun = E.group(others, [-3.6, 0, -2.4]);
  E.cyl(0.22, 0.18, 0.5, E.mat("#3f6fb5"), [0, 0, 0], { parent: sun, seg: 12 });
  for (let i = 0; i < 3; i++) { E.cyl(0.02, 0.02, 1.3 + i * 0.2, E.mat("#3f8a3a"), [(i - 1) * 0.15, 0.4, 0], { parent: sun, seg: 5 }); E.sphere(0.2, E.mat("#f6c64a"), [(i - 1) * 0.15, 1.75 + i * 0.2, 0.05], { parent: sun, scale: [1, 1, 0.3], seg: 12 }); E.sphere(0.09, E.mat("#6b4428"), [(i - 1) * 0.15, 1.75 + i * 0.2, 0.1], { parent: sun, seg: 8 }); }
  // asılı saksılar
  for (const x of [-2.6, 1.4]) { E.cyl(0.01, 0.01, 0.8, E.mat("#2b2f3a"), [x, 3.2, -1.8], { parent: others }); const hp = E.group(others, [x, 2.95, -1.8]); E.sphere(0.2, E.mat("#c2643a"), [0, 0, 0], { parent: hp, scale: [1, 0.6, 1] }); for (let k = 0; k < 5; k++) E.sphere(0.08, E.mat(pc[k]), [Math.cos(k) * 0.15, 0.12, Math.sin(k) * 0.15], { parent: hp, seg: 8 }); }
  R.roses = bucket(E, -1.55, -1.7, 0.55, ["#e8322e", "#d81b3a", "#ff4a5a"], "rose", 11);
  R.tulips = bucket(E, -2.45, -2.2, 0.75, ["#f6c64a", "#8a4ac9", "#ff7a3a"], "tulip", 10);
  track("roses", R.roses); track("tulips", R.tulips); track("others", others);
  // tezgâh (sağ arka)
  S.counter(2.4, -2.9, { w: 2.4, col: "#e8467c", top: "#f4f1ea" });
  E.box(0.45, 0.3, 0.3, E.mat("#d9dde6"), [2.9, 1.18, -2.9]);
  const bq = E.group(null, [1.9, 1.18, -2.85]); for (let k = 0; k < 6; k++) flower(E, bq, (k - 2.5) * 0.05, -0.3, 0, pc[k], "rose");
  E.cone(0.14, 0.35, E.mat("#ffffff"), [1.9, 1.0, -2.85], { parent: null, seg: 10 });
  track("others", bq);
  S.hangLamp(0, 4, -1.4, { i: 6, col: "#e8467c" });
  S.rug(-0.2, -0.9, 3.6, 1.8, "#e8467c");
  E.box(0.6, 0.02, 3, E.mat("#f6c64a"), [-4.4, 1.6, -1.5]);

  // ======== park (x = 200) ========
  const gr = E.plane(140, 140, E.mat("#6fbf4a", { u: "grass" }), [PX, 0, -30], { rot: [-Math.PI / 2, 0, 0] }); gr.castShadow = false;
  R.grass = gr.material; track("grass", gr);
  const pth = E.plane(80, 2.4, E.mat("#e8d4a0"), [PX, 0.01, 0.4], { rot: [-Math.PI / 2, 0, 0] }); pth.castShadow = false;
  const trees = E.group(null, [0, 0, 0]);
  for (const [x, z, s] of [[-6, -8, 1.2], [-3.4, -10, 1.3], [4.2, -9, 1.2], [7, -6.5, 1.1], [-7.5, -4, 1.0], [0.8, -12, 1.4], [-1.6, -7.8, 0.9], [9, -11, 1.3], [-9.5, -9, 1.2]]) S.tree(PX + x, z, { s, parent: trees, col: "#4f9e3a" });
  for (const [x, z] of [[-5, -2.5], [5.6, -3.2], [-2.0, -4.8]]) S.bush(PX + x, z, 0.7, "#5f9e4a");
  track("trees", trees);
  S.row(PX - 40, PX + 40, -24, { seed: 5 });
  S.fence(PX - 10, PX + 10, -13, { col: "#f4efe4" });
  S.bench(PX - 3.6, -2.4, 0); S.lamp(PX - 5.5, -1.2); S.lamp(PX + 5.8, -1.4);
  // kaydırak + salıncak
  const pl = E.group(null, [PX + 1.8, 0, -4.2]);
  for (const [x, z] of [[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]]) E.cyl(0.05, 0.05, 1.6, E.mat("#3f8fd0"), [x, 0, z], { parent: pl, seg: 8 });
  E.box(0.9, 0.08, 0.9, E.mat("#f6c64a"), [0, 1.6, 0], { parent: pl });
  E.cone(0.65, 0.6, E.mat("#e8322e"), [0, 2.4, 0], { parent: pl, seg: 4, rot: [0, Math.PI / 4, 0] });
  for (const x of [-0.4, 0.4]) E.cyl(0.05, 0.05, 0.8, E.mat("#3f8fd0"), [x, 1.6, 0.4], { parent: pl, seg: 8 });
  const ch = E.box(0.6, 0.06, 2.2, E.mat("#e8322e"), [0, 0, 0], { parent: pl, center: true }); ch.position.set(1.1, 0.85, 0); ch.rotation.set(0, Math.PI / 2, 0); ch.rotation.z = -0.68; ch.rotation.order = "YXZ"; ch.rotation.set(0.68, Math.PI / 2, 0);
  for (let i = 0; i < 5; i++) E.box(0.8, 0.05, 0.08, E.mat("#f6c64a"), [-0.0, 0.3 + i * 0.3, -0.5], { parent: pl, rot: [0, 0, 0] });
  const sw = E.group(null, [PX - 2.4, 0, -5.2]);
  for (const s of [-1, 1]) { E.cyl(0.05, 0.05, 2.5, E.mat("#8a4ac9"), [s * 1.1, 0, -0.4], { parent: sw, rot: [0.3, 0, 0], seg: 8 }); E.cyl(0.05, 0.05, 2.5, E.mat("#8a4ac9"), [s * 1.1, 0, 0.4], { parent: sw, rot: [-0.3, 0, 0], seg: 8 }); }
  E.cyl(0.05, 0.05, 2.4, E.mat("#8a4ac9"), [0, 2.38, 0], { parent: sw, rot: [0, 0, Math.PI / 2], center: true, seg: 8 });
  for (const x of [-0.5, 0.5]) { E.cyl(0.01, 0.01, 1.7, E.mat("#2b2f3a"), [x - 0.15, 0.6, 0], { parent: sw }); E.cyl(0.01, 0.01, 1.7, E.mat("#2b2f3a"), [x + 0.15, 0.6, 0], { parent: sw }); E.box(0.4, 0.05, 0.2, E.mat("#f6a02c"), [x, 0.58, 0], { parent: sw }); }
  track("slide", pl, sw);
  // dondurma arabası
  const ic = E.group(null, [PX + 3.4, 0, -1.9]);
  E.box(1.4, 0.8, 0.7, E.mat("#ffffff"), [0, 0.3, 0], { parent: ic });
  E.box(1.42, 0.18, 0.72, E.mat("#f48fb1"), [0, 0.65, 0], { parent: ic });
  for (const s of [-1, 1]) E.cyl(0.18, 0.18, 0.06, E.mat("#2b2633"), [s * 0.45, 0.18, 0.37], { parent: ic, rot: [Math.PI / 2, 0, 0], center: true, seg: 12 });
  E.cyl(0.03, 0.03, 1.4, E.mat("#9aa3b2"), [0, 1.1, 0], { parent: ic, seg: 6 });
  E.cone(0.9, 0.45, E.mat("#3fbf6a"), [0, 2.4, 0], { parent: ic, seg: 8 });
  E.label(T.sign("DONDURMA", { bg: "#3f8fd0", fg: "#ffffff", size: 110 }), 1.1, 0.26, [0, 0.62, 0.36], { parent: ic });
  for (const [x, c] of [[-0.45, "#f48fb1"], [-0.15, "#8b5a3a"], [0.15, "#fbf5ea"], [0.45, "#9be27a"]]) { E.cone(0.06, 0.2, E.mat("#d8a25a"), [x, 1.1, 0.1], { parent: ic, rot: [Math.PI, 0, 0], seg: 8 }); E.sphere(0.08, E.mat(c), [x, 1.32, 0.1], { parent: ic, seg: 10 }); }
  track("ice", ic);
  // Ece'nin balonları
  R.balloons = E.group(null, [0, -50, 0]);
  for (const [x, y, c] of [[0, 0.75, "#e8322e"], [-0.25, 0.6, "#3f8fd0"], [0.25, 0.62, "#f6c64a"], [-0.1, 0.95, "#3fbf6a"], [0.15, 0.9, "#8a4ac9"]]) { E.sphere(0.17, E.mat(c), [x, y, 0], { parent: R.balloons, scale: [1, 1.2, 1], seg: 12 }); E.cyl(0.004, 0.004, y, E.mat("#ffffff"), [x * 0.5, 0, 0], { parent: R.balloons, seg: 4 }); }
  track("balloons", R.balloons);
  for (const [x, y, z, s, sd] of [[-30, 26, -90, 1.4, 3], [10, 30, -100, 1.8, 5], [40, 24, -85, 1.3, 7], [-5, 18, -70, 1.0, 9]]) E.cloud(PX + x, y, z, s, sd);

  // ======== bilgi odası (x = -200) ========
  S.room({ x: RX, w: 9, d: 7, h: 4, wall: T.wallpaper("#e4dcfa", "#d2c6f4", "diamond"), floor: T.planks("#c9a46a"), floorRep: 0.4, door: false, window: false });
  S.shelf(RX - 3.0, -3.25, { seed: 6 }); S.rug(RX, -1.4, 4, 2.6, "#8a4ac9"); S.hangLamp(RX, 4, -1.6, { i: 8, col: "#1d2a4a" });
  // renk çemberi panosu
  E.box(2.5, 2.0, 0.06, E.mat("#ffffff"), [RX + 1.6, 1.2, -3.44]);
  E.box(2.65, 2.15, 0.04, E.mat("#1d2a4a"), [RX + 1.6, 1.12, -3.47]);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, c = "hsl(" + (i * 30) + ",80%,55%)"; E.sphere(0.17, E.mat(c), [RX + 1.6 + Math.cos(a) * 0.6, 2.35 + Math.sin(a) * 0.6, -3.38], { scale: [1, 1, 0.3], seg: 12 }); }
  E.sphere(0.32, E.mat("#ffffff"), [RX + 1.6, 2.35, -3.37], { scale: [1.5, 0.85, 0.12] });
  E.sphere(0.16, E.mat("#3f8fd0"), [RX + 1.6, 2.35, -3.33], { scale: [1, 1, 0.1] });
  E.sphere(0.07, E.mat("#1d1622"), [RX + 1.6, 2.35, -3.3], { scale: [1, 1, 0.1] });
  E.label(T.sign("~1.000.000 RENK", { bg: "#ffffff", fg: "#1d2a4a", size: 100 }), 2.1, 0.32, [RX + 1.6, 1.4, -3.4]);
  S.table(RX - 0.4, -2.9, { w: 1.4, d: 0.7, h: 0.9 });
  for (let i = 0; i < 5; i++) E.box(0.18, 0.28, 0.02, E.mat(["#e8322e", "#f6c64a", "#3fbf6a", "#3f8fd0", "#8a4ac9"][i]), [RX - 0.85 + i * 0.22, 0.9, -2.85], { rot: [0, 0, 0.1 * (i - 2)] });

  // ======== renk akışı parçacıkları ========
  R.dots = [];
  const dc = ["#e8322e", "#f6a02c", "#f6d84a", "#3fbf6a", "#3f8fd0", "#8a4ac9", "#f48fb1"];
  for (let i = 0; i < 42; i++) { const b = E.sphere(0.045, E.mat(dc[i % 7], { emissive: dc[i % 7], glow: 0.6 }), [0, -50, 0], { seg: 8 }); b.castShadow = false; R.dots.push(b); }
  R.vac = vacuum(E);

  // ======== karakterler ========
  E.actor("tahsin", T_);
  E.actor("gulsum", GULSUM); E.actor("gulsumG", GULSUM_G);
  E.actor("cemil", CEMIL); E.actor("ece", ECE);
  E.actor("genc", GENC); E.actor("teyze", TEYZE);
}

const font = (s, w = 900) => `${w} ${s}px CizgiFont, Nunito, sans-serif`;
const RAIN = ["#e8322e", "#f6a02c", "#f6d84a", "#3fbf6a", "#3f8fd0", "#8a4ac9"];
const card = (lines, y0 = 300, chh = 520) => (g, w, h) => {
  const k = w / 1080, x = 90 * k, y = y0 * k, cw = 900 * k, ch = chh * k;
  g.save(); g.fillStyle = "rgba(29,22,34,.9)"; g.beginPath(); g.roundRect(x, y, cw, ch, 36 * k); g.fill();
  RAIN.forEach((c, i) => { g.fillStyle = c; g.fillRect(x + 30 * k + i * (cw - 60 * k) / 6, y, (cw - 60 * k) / 6, 14 * k); });
  g.textAlign = "center"; g.textBaseline = "middle";
  for (const [t, size, col, dy] of lines) { g.font = font(size * k); g.fillStyle = col; g.fillText(t, x + cw / 2, y + dy * k); }
  g.restore();
};
const titleCard = (a) => (g, w, h) => { g.save(); g.globalAlpha = a; card([["YA RENKLER", 92, "#fbf5ea", 95], ["KAYBOLSAYDI?", 92, "#ffb3d0", 200]], 210, 290)(g, w, h); g.restore(); };
const tag = (title, sub, col = "#e8467c") => (g, w, h) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = 520 * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = col; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = font(46 * k); g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = font(30 * k, 700); g.fillStyle = col; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};
// siyah-beyaz fotoğraf çerçevesi
const photo = (a) => (g, w, h) => {
  const k = w / 1080, b = 46 * k;
  g.save(); g.globalAlpha = a; g.fillStyle = "#f4f1ea";
  g.fillRect(0, 0, w, b); g.fillRect(0, h - b * 3.2, w, b * 3.2); g.fillRect(0, 0, b, h); g.fillRect(w - b, 0, b, h);
  g.strokeStyle = "#1d1622"; g.lineWidth = 6 * k; g.strokeRect(b, b, w - 2 * b, h - b * 4.2);
  g.restore();
};

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  let cam, light = DAY, dof = { focus: 4, amount: 6 }, flash = 0, overlay = null;
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);

  // --- dünya sıfırla (saf fonksiyon) ---
  for (const n of ["roses", "tulips", "others", "trees", "balloons", "slide", "ice", "grass"]) gray(n, 0);
  R.dots.forEach((b) => b.position.set(0, -50, 0));
  R.vac.position.set(0, -50, 0); R.vac.rotation.set(0, 0, 0);
  R.balloons.position.set(0, -50, 0); R.balloons.rotation.set(0, 0, 0);
  R.vacGlow.scale.setScalar(1 + 0.3 * Math.sin(f / 3));

  // süpürge: x,z = karakter ayağı; dir 1 sağa, -1 sola
  const vac = (x, z, dir = 1, shake = 0, flip = 0) => {
    R.vac.position.set(x + dir * 0.42 + shake * Math.sin(f * 2.7) * 0.03, flip * 0.75 + shake * Math.abs(Math.sin(f * 3.1)) * 0.02, z + 0.12);
    R.vac.rotation.set(0, dir > 0 ? 0 : Math.PI, flip * Math.PI);
  };
  const nozzle = (x, z, dir = 1) => [x + dir * (0.42 + 0.6), 0.15, z + 0.14];
  // renk akışı: src -> dst
  const stream = (src, dst, n = 30, sp = 0.05, off = 0) => {
    for (let i = 0; i < n; i++) {
      const u = (f * sp + i / n) % 1, b = R.dots[(i + off) % R.dots.length];
      const w = Math.sin(u * Math.PI) * 0.25;
      b.position.set(src[0] + (dst[0] - src[0]) * u + w * Math.sin(i * 1.7), src[1] + (dst[1] - src[1]) * u + w * Math.cos(i * 2.3), src[2] + (dst[2] - src[2]) * u);
    }
  };
  const balloons = (x, z) => { R.balloons.position.set(x + 0.32, 0.95, z + 0.05); R.balloons.rotation.z = 0.06 * Math.sin(f / 13); };
  // park sonrası karışık renkler
  const mixed = () => { hue("grass", 0, 0); R.grass.color.set("#f48fb1"); hue("trees", 0.55); hue("balloons", 0.4); hue("slide", 0.5); hue("ice", 0.33); };
  const parkFig = (seedBase, face = "happy") => {
    A.push({ id: "teyze", pos: [PX - 3.6, 0, -2.6], st: st(seedBase, { face, arms: "hang", legs: "sit", look: 0.4 }) });
    A.push({ id: "genc", pos: [PX + 5.0, 0, -4.2], st: st(seedBase + 1, { face, arms: "wave", look: -0.4 }) });
  };

  switch (sh.name) {
    case "hook": {
      A.push({ id: "tahsin", pos: [-0.2, 0, -1.2], st: st(1, { face: "wow", arms: "point", look: -0.6 }) });
      vac(-0.2, -1.2, -1);
      cam = E.camAt(f, [{ f: 0, ...shot("yakin", [-0.6, 0, -1.3], { lookDy: -0.25, side: -0.25, scale: 1.6 }) }, { f: 67, ...shot("yakin", [-0.6, 0, -1.3], { lookDy: -0.25, side: -0.3, scale: 1.6, push: 0.4 }) }]);
      dof = dof_("yakin", [-0.4, 1.2, -1.3]);
      FX.push({ kind: "question", pos: [-0.2, 2.45, -1.2], size: 0.4, t: t / 30 });
      overlay = titleCard(1 - X.span(f, 58, 67));
      break;
    }
    case "intro": {
      A.push({ id: "tahsin", pos: [-0.2, 0, -1.1], st: st(2, { face: "happy", arms: "wave", look: 0.2 }) });
      vac(-0.2, -1.1, -1);
      cam = E.camAt(f, [{ f: 68, ...shot("genis", [-0.5, 0, -1.6], { side: 0.12, dy: 0.4 }) }, { f: 110, ...shot("genis", [-0.5, 0, -1.6], { side: 0.06, dy: 0.4, push: 0.2 }) }]);
      dof = dof_("genis", [-0.5, 1.2, -1.6]);
      overlay = tag("Tuhaf Tahsin", "meraklı mucit", "#e8742c");
      break;
    }
    case "vacuum": {
      const on = f >= 150;
      A.push({ id: "tahsin", pos: [-0.6, 0, -1.1], st: st(3, { face: on ? "grin" : "think", arms: on ? "present" : "chin", look: 0.8 }) });
      vac(-0.6, -1.1, 1);
      cam = E.camAt(f, [{ f: 111, ...shot("orta", [-0.1, 0, -1.2], { side: 0.2, lookDy: -0.1 }) }, { f: 198, ...shot("orta", [-0.1, 0, -1.2], { side: 0.12, lookDy: -0.1, push: 0.35 }) }]);
      if (!on) { FX.push({ kind: "idea", pos: [-0.6, 2.45, -1.1], size: 0.45, t: t / 30 }); FX.push({ kind: "dust", pos: [0.6, 0.3, -1.0], size: 0.3, t: (t % 15) / 15 }); FX.push({ kind: "cross", pos: [0.6, 0.7, -1.0], size: 0.25, t: X.span(f, 118, 128) }); }
      else { FX.push({ kind: "sparkle", pos: [-0.2, 1.0, -0.9], size: 0.5, t: ((f - 150) % 22) / 22 }); stream([0.9, 1.2, -1.0], nozzle(-0.6, -1.1, 1), 14, 0.04); }
      dof = dof_("orta", [-0.2, 1.0, -1.2]);
      break;
    }
    case "shop": {
      A.push({ id: "gulsum", pos: [1.5, 0, -1.6], st: st(4, { face: "happy", arms: "wave", look: -0.6 }) });
      A.push({ id: "tahsin", pos: [-0.2, 0, -1.0], st: st(5, { face: "smug", arms: "hip", look: 0.6 }) });
      vac(-0.2, -1.0, -1);
      cam = E.camAt(f, [{ f: 199, ...shot("genis", [0.0, 0, -1.6], { side: -0.15, dy: 0.5 }) }, { f: 295, ...shot("genis", [0.0, 0, -1.6], { side: -0.05, dy: 0.5, push: 0.3 }) }]);
      if (f >= 225) overlay = tag("Gülsüm Hanım", "mahallenin çiçekçisi");
      FX.push({ kind: "hearts", pos: [1.5, 2.3, -1.6], size: 0.35, t: (t % 30) / 30 });
      dof = dof_("genis", [0.0, 1.2, -1.6]);
      break;
    }
    case "vinn": {
      A.push({ id: "tahsin", pos: [-0.3, 0, -1.0], st: st(6, { face: "laugh", arms: "holdR", look: -0.6, lean: -0.1 }) });
      A.push({ id: "gulsum", pos: [1.3, 0, -1.5], st: st(4, { face: f < 305 ? "neutral" : "wow", arms: f < 305 ? "hang" : "up", look: -0.7 }) });
      vac(-0.3, -1.0, -1, 1);
      cam = E.camAt(f, [{ f: 296, ...shot("orta", [-0.4, 0, -1.3], { side: 0.1 }) }, { f: 329, ...shot("orta", [-0.4, 0, -1.3], { side: 0.05, push: 0.3 }) }]);
      { const sk = E.shake(f, 298, 0.05, 20); cam = { ...cam, pos: cam.pos.map((v, i) => v + sk[i]) }; }
      if (f >= 297 && f < 315) FX.push({ kind: "burst", pos: [-1.0, 1.6, -0.9], size: 0.6, t: (f - 297) / 18, opt: { text: "VINNN!", size: 78 } });
      FX.push({ kind: "lines", pos: [-1.1, 0.5, -0.9], size: 0.4, t: (t % 10) / 10 });
      dof = dof_("orta", [-0.4, 1.1, -1.3]);
      break;
    }
    case "guller": {
      const k = X.span(f, 336, 362);
      gray("roses", k);
      A.push({ id: "tahsin", pos: [-0.4, 0, -1.0], st: st(7, { face: k < 0.5 ? "grin" : "wow", arms: "holdR", look: -0.7 }) });
      vac(-0.4, -1.0, -1, 1);
      if (f < 364) stream([-1.55, 1.0, -1.7], nozzle(-0.4, -1.0, -1), 26, 0.06);
      cam = E.camAt(f, [{ f: 330, ...shot("orta", [-1.1, 0, -1.4], { side: -0.25, lookDy: -0.15 }) }, { f: 369, ...shot("orta", [-1.1, 0, -1.4], { side: -0.2, lookDy: -0.15, push: 0.45 }) }]);
      dof = dof_("orta", [-1.3, 1.0, -1.5]);
      break;
    }
    case "laleler": {
      gray("roses", 1);
      const k = X.span(f, 376, 402);
      gray("tulips", k);
      A.push({ id: "tahsin", pos: [-0.9, 0, -0.9], st: st(8, { face: "shock", arms: "holdR", look: -0.7, sweat: f > 395 }) });
      vac(-0.9, -0.9, -1, 1);
      if (f < 404) stream([-2.45, 1.3, -2.2], nozzle(-0.9, -0.9, -1), 26, 0.06);
      cam = E.camAt(f, [{ f: 370, ...shot("orta", [-1.6, 0, -1.6], { side: 0.2, lookDy: -0.05 }) }, { f: 423, ...shot("orta", [-1.6, 0, -1.6], { side: 0.25, lookDy: -0.05, push: 0.4 }) }]);
      if (f > 404) FX.push({ kind: "exclaim", pos: [-0.9, 2.45, -0.9], size: 0.4, t: X.span(f, 404, 416) });
      dof = dof_("orta", [-1.6, 1.0, -1.6]);
      break;
    }
    case "onluk": {
      gray("roses", 1); gray("tulips", 1); gray("others", X.span(f, 430, 470) * 0.85);
      const g = f >= 448;
      A.push({ id: g ? "gulsumG" : "gulsum", pos: [1.0, 0, -1.5], st: st(4, { face: g ? "shock" : "neutral", arms: g ? "facepalm" : "hang", look: -0.6 }) });
      A.push({ id: "tahsin", pos: [-0.7, 0, -1.1], st: st(9, { face: "nervous", arms: "holdR", look: 0.6, sweat: true }) });
      vac(-0.7, -1.1, 1, 1);
      if (f < 452) stream([1.0, 1.0, -1.4], nozzle(-0.7, -1.1, 1), 20, 0.07);
      if (f >= 446 && f < 460) FX.push({ kind: "puff", pos: [1.0, 1.0, -1.4], size: 0.6, t: (f - 446) / 14 });
      cam = E.camAt(f, [{ f: 424, ...shot("orta", [0.2, 0, -1.4], { side: 0.15 }) }, { f: 495, ...shot("orta", [0.2, 0, -1.4], { side: 0.08, push: 0.35 }) }]);
      if (g) FX.push({ kind: "anger", pos: [1.3, 2.35, -1.5], size: 0.35, t: ((f - 448) % 24) / 24 });
      dof = dof_("orta", [0.2, 1.1, -1.4]);
      break;
    }
    case "kos": {
      const u = X.span(f, 496, 545), x = PX - 2.8 + 2.8 * X.easeOut(u);
      A.push({ id: "tahsin", pos: [x, 0, -0.6], st: st(10, { face: "scared", arms: "holdR", legs: u < 1 ? "run" : "stand", phase: f / 9, lean: u < 1 ? 0.25 : 0, sweat: true }) });
      vac(x, -0.6, 1, 1);
      A.push({ id: "ece", pos: [PX + 1.4, 0, -2.0], st: st(11, { face: "happy", arms: "holdR", look: -0.5 }) }); balloons(PX + 1.4, -2.0);
      A.push({ id: "cemil", pos: [PX + 3.4, 0, -1.2], st: st(12, { face: "happy", arms: "hip", look: -0.5 }) });
      parkFig(13);
      cam = E.camAt(f, [{ f: 496, ...shot("genis", [PX, 0, -1.6], { side: -0.1, dy: 0.6 }) }, { f: 552, ...shot("genis", [PX + 0.4, 0, -1.6], { side: -0.02, dy: 0.6, push: 0.25 }) }]);
      if (u < 1) FX.push({ kind: "dust", pos: [x - 0.5, 0.2, -0.6], size: 0.35, t: (t % 10) / 10 });
      dof = dof_("genis", [PX, 1.2, -1.6]);
      break;
    }
    case "kapanmiyor": {
      A.push({ id: "tahsin", pos: [PX, 0, -0.8], st: st(14, { face: "nervous", arms: f % 20 < 10 ? "reach" : "holdR", look: 0.7, sweat: true, lean: 0.15 }) });
      vac(PX, -0.8, 1, 1.6);
      cam = E.camAt(f, [{ f: 553, ...shot("orta", [PX + 0.3, 0, -0.9], { side: 0.25 }) }, { f: 604, ...shot("orta", [PX + 0.3, 0, -0.9], { side: 0.18, push: 0.4 }) }]);
      if (f > 565) FX.push({ kind: "burst", pos: [PX + 0.45, 1.15, -0.6], size: 0.35, t: ((f - 565) % 16) / 16, opt: { text: "KAPAN!", size: 64 } });
      FX.push({ kind: "lines", pos: [PX + 0.9, 0.6, -0.6], size: 0.35, t: (t % 10) / 10 });
      dof = dof_("orta", [PX + 0.3, 1.0, -0.9]);
      break;
    }
    case "agac": {
      gray("trees", X.span(f, 607, 626)); gray("balloons", X.span(f, 630, 646));
      A.push({ id: "tahsin", pos: [PX - 0.6, 0, -0.6], st: st(15, { face: "shock", arms: "holdR", look: 0.3, sweat: true }) });
      vac(PX - 0.6, -0.6, 1, 1.2);
      A.push({ id: "ece", pos: [PX + 1.3, 0, -1.8], st: st(11, { face: f < 632 ? "happy" : "shock", arms: "holdR", look: -0.6 }) }); balloons(PX + 1.3, -1.8);
      if (f < 628) stream([PX + 0.2, 3.0, -6.5], nozzle(PX - 0.6, -0.6, 1), 30, 0.05);
      else stream([PX + 1.65, 1.8, -1.75], nozzle(PX - 0.6, -0.6, 1), 22, 0.07);
      cam = E.camAt(f, [{ f: 605, ...shot("genis", [PX + 0.4, 0, -2.0], { side: 0.1, dy: 1.0, lookDy: 0.8 }) }, { f: 628, ...shot("genis", [PX + 0.4, 0, -1.6], { side: 0.15, dy: 0.5 }) }, { f: 649, ...shot("orta", [PX + 0.6, 0, -1.4], { side: 0.15, scale: 1.2 }) }]);
      dof = dof_("genis", [PX + 0.4, 1.2, -1.8]);
      break;
    }
    case "kaydirak": {
      gray("trees", 1); gray("balloons", 1); gray("slide", X.span(f, 652, 670)); gray("ice", X.span(f, 680, 702));
      A.push({ id: "tahsin", pos: [PX + 0.6, 0, -0.5], st: st(16, { face: "nervous", arms: "holdR", look: 0.6, sweat: true }) });
      vac(PX + 0.6, -0.5, 1, 1.2);
      A.push({ id: "cemil", pos: [PX + 3.4, 0, -1.2], st: st(12, { face: f < 682 ? "happy" : "shock", arms: f < 682 ? "hip" : "up", look: -0.5 }) });
      A.push({ id: "ece", pos: [PX - 0.9, 0, -1.9], st: st(11, { face: "sad", arms: "holdR", look: 0.5 }) }); balloons(PX - 0.9, -1.9);
      if (f < 672) stream([PX + 2.4, 1.4, -4.0], nozzle(PX + 0.6, -0.5, 1), 26, 0.06);
      else if (f < 704) stream([PX + 3.4, 1.3, -1.8], nozzle(PX + 0.6, -0.5, 1), 22, 0.07);
      cam = E.camAt(f, [{ f: 650, ...shot("genis", [PX + 1.8, 0, -2.6], { side: 0.0, dy: 0.4 }) }, { f: 676, ...shot("genis", [PX + 1.8, 0, -2.6], { side: 0.05, dy: 0.4 }) }, { f: 700, ...shot("orta", [PX + 2.6, 0, -1.4], { side: 0.15 }) }, { f: 728, ...shot("orta", [PX + 2.6, 0, -1.4], { side: 0.1, push: 0.25 }) }]);
      if (f > 690) overlay = tag("Dondurmacı Cemil", "külahlar griye döndü!", "#3f8fd0");
      dof = dof_("genis", [PX + 2.0, 1.2, -2.0]);
      break;
    }
    case "siyahbeyaz": {
      for (const n of ["trees", "balloons", "slide", "ice"]) gray(n, 1);
      const k = X.span(f, 730, 755);
      light = ["day", GRAY, k];
      A.push({ id: "tahsin", pos: [PX + 0.2, 0, -0.6], st: st(17, { face: "sad", arms: "holdR", look: 0, sweat: true }) });
      vac(PX + 0.2, -0.6, 1, 0.6);
      A.push({ id: "ece", pos: [PX - 1.2, 0, -1.9], st: st(11, { face: "sad", arms: "holdR", look: 0.5 }) }); balloons(PX - 1.2, -1.9);
      A.push({ id: "cemil", pos: [PX + 3.4, 0, -1.2], st: st(12, { face: "sad", arms: "hang", look: -0.5 }) });
      parkFig(18, "sad");
      cam = E.camAt(f, [{ f: 729, ...shot("genis", [PX + 0.6, 0, -2.0], { side: -0.08, dy: 1.4, lookDy: 0.4, scale: 1.15 }) }, { f: 809, ...shot("genis", [PX + 0.6, 0, -2.0], { side: 0.0, dy: 1.4, lookDy: 0.4, scale: 1.1 }) }]);
      const pa = X.span(f, 760, 770); if (pa > 0) overlay = photo(pa);
      flash = flashIn(762, 5) * 0.6;
      dof = dof_("genis", [PX + 0.6, 1.2, -2.0]);
      break;
    }
    case "ters": {
      for (const n of ["trees", "balloons", "slide", "ice"]) gray(n, 1);
      light = GRAY;
      const fl = X.smooth(X.span(f, 832, 856));
      A.push({ id: "tahsin", pos: [PX, 0, -0.8], st: st(19, { face: fl < 1 ? "think" : "determined", arms: fl > 0 && fl < 1 ? "up" : (fl < 1 ? "chin" : "holdR"), look: 0.6 }) });
      vac(PX, -0.8, 1, 0, fl);
      if (f < 832) FX.push({ kind: "idea", pos: [PX, 2.5, -0.8], size: 0.45, t: X.span(f, 812, 830) });
      cam = E.camAt(f, [{ f: 810, ...shot("orta", [PX + 0.3, 0, -0.9], { side: -0.2 }) }, { f: 882, ...shot("orta", [PX + 0.3, 0, -0.9], { side: -0.12, push: 0.45 }) }]);
      dof = dof_("orta", [PX + 0.3, 1.0, -0.9]);
      break;
    }
    case "pof": {
      const after = f >= 886;
      if (!after) { for (const n of ["trees", "balloons", "slide", "ice"]) gray(n, 1); light = GRAY; } else { mixed(); light = WEIRD; }
      A.push({ id: "tahsin", pos: [PX, 0, -0.8], st: st(20, { face: after ? "wow" : "determined", arms: after ? "up" : "holdR", look: 0.4 }) });
      vac(PX, -0.8, 1, 0, 1);
      flash = flashIn(886, 6) * 0.9;
      if (f >= 884 && f < 902) FX.push({ kind: "burst", pos: [PX + 0.6, 1.6, -0.6], size: 0.65, t: (f - 884) / 18, opt: { text: "POF!", size: 90 } });
      if (after) { FX.push({ kind: "stars", pos: [PX + 0.4, 2.2, -0.8], size: 0.5, t: ((f - 886) % 20) / 20 }); stream([PX + 0.45, 0.8, -0.65], [PX + 1.8, 3.4, -2.5], 40, 0.06); }
      cam = E.camAt(f, [{ f: 883, ...shot("orta", [PX + 0.3, 0, -0.9], { side: -0.12, push: 0.45 }) }, { f: 910, ...shot("orta", [PX + 0.3, 0, -0.9], { side: -0.05, push: 0.1 }) }]);
      dof = dof_("orta", [PX + 0.3, 1.0, -0.9]);
      break;
    }
    case "karisti": {
      mixed(); light = WEIRD;
      A.push({ id: "tahsin", pos: [PX - 0.2, 0, -0.7], st: st(21, { face: "wow", arms: "hang", look: 0.4 }) });
      vac(PX - 0.2, -0.7, 1, 0, 1);
      A.push({ id: "ece", pos: [PX + 1.3, 0, -1.9], st: st(11, { face: "laugh", arms: "holdR", look: -0.5 }) }); balloons(PX + 1.3, -1.9);
      A.push({ id: "cemil", pos: [PX + 3.4, 0, -1.2], st: st(12, { face: "wow", arms: "up", look: -0.5 }) });
      parkFig(22, "wow");
      cam = E.camAt(f, [{ f: 911, ...shot("genis", [PX + 0.8, 0, -2.0], { side: 0.12, dy: 1.2, lookDy: 0.6 }) }, { f: 986, ...shot("genis", [PX + 0.8, 0, -2.0], { side: 0.2, dy: 1.2, lookDy: 0.6, push: 0.3 }) }]);
      FX.push({ kind: "question", pos: [PX - 0.2, 2.45, -0.7], size: 0.4, t: (t % 30) / 30 });
      dof = dof_("genis", [PX + 0.8, 1.2, -2.0]);
      break;
    }
    case "cimen": {
      mixed(); light = WEIRD;
      A.push({ id: "ece", pos: [PX + 0.6, 0, -1.4], st: st(11, { face: "laugh", arms: "holdR", look: 0.3, bob: 0.05 * Math.abs(Math.sin(f / 4)) }) }); balloons(PX + 0.6, -1.4);
      A.push({ id: "tahsin", pos: [PX - 0.8, 0, -1.2], st: st(23, { face: "nervous", arms: "hang", look: 0.6, sweat: true }) });
      vac(PX - 0.8, -1.2, -1, 0, 1);
      cam = E.camAt(f, [{ f: 987, ...shot("orta", [PX, 0, -1.3], { side: 0.2, dy: -0.9, lookDy: -0.35 }) }, { f: 1023, ...shot("orta", [PX, 0, -1.3], { side: 0.28, dy: -0.9, lookDy: -0.35, push: 0.3 }) }]);
      FX.push({ kind: "hearts", pos: [PX + 0.6, 1.9, -1.4], size: 0.3, t: (t % 24) / 24 });
      dof = dof_("orta", [PX, 0.8, -1.3]);
      break;
    }
    case "gokyuzu": {
      mixed(); light = WEIRD;
      A.push({ id: "tahsin", pos: [PX, 0, -0.9], st: st(24, { face: "shock", arms: "point", look: 0, headTilt: -14 }) });
      vac(PX, -0.9, 1, 0, 1);
      A.push({ id: "cemil", pos: [PX + 1.4, 0, -1.6], st: st(12, { face: "wow", arms: "up", look: -0.4, headTilt: -10 }) });
      const u = X.smooth(X.span(f, 1026, 1060));
      const c0 = shot("orta", [PX + 0.5, 0, -1.2], { side: -0.1 });
      cam = { pos: [c0.pos[0], c0.pos[1] - 0.6 * u, c0.pos[2] + 0.5 * u], look: [c0.look[0], c0.look[1] + 4.5 * u, c0.look[2] - 6 * u], fov: c0.fov + 6 * u };
      dof = { focus: [PX + 0.5, 1.2, -1.2], amount: 2 };
      break;
    }
    case "fact": case "fact2": {
      light = INFO;
      const two = sh.name === "fact2";
      A.push({ id: "tahsin", pos: [RX - 0.6, 0, -1.3], st: st(25, { face: "happy", arms: "present", prop: { kind: "magnifier", hand: "l" }, look: 0.6 }) });
      cam = two ? E.camAt(f, [{ f: 1141, ...shot("orta", [RX + 0.4, 0, -1.8], { side: -0.2, lookDy: 0.6 }) }, { f: 1196, ...shot("orta", [RX + 0.4, 0, -1.8], { side: -0.15, lookDy: 0.6, push: 0.3 }) }])
        : E.camAt(f, [{ f: 1075, ...shot("genis", [RX + 0.3, 0, -1.5], { side: 0.12, lookDy: 0.7, scale: 0.8 }) }, { f: 1140, ...shot("genis", [RX + 0.3, 0, -1.5], { side: 0.18, lookDy: 0.7, scale: 0.75 }) }]);
      const show = X.span(f, 1080, 1094);
      if (show > 0) overlay = (g, w, h) => { g.save(); g.globalAlpha = show; card([["GERÇEKTE", 54, "#ffb3d0", 80], ["insan gözü", 74, "#fbf5ea", 185], ["yaklaşık", 64, "#fbf5ea", 275], ["1 milyon rengi", 74, "#ffb3d0", 365], ["ayırt edebilir", 64, "#ffb3d0", 450]])(g, w, h); g.restore(); };
      dof = dof_(two ? "orta" : "genis", [RX + 0.3, 1.2, -1.5]);
      break;
    }
    case "end": {
      mixed(); light = WEIRD;
      A.push({ id: "tahsin", pos: [PX - 0.2, 0, -1.0], st: st(26, { face: "nervous", arms: "shrug", sweat: true, look: 0 }) });
      vac(PX - 0.2, -1.0, -1, 0, 1);
      A.push({ id: "ece", pos: [PX + 1.1, 0, -1.8], st: st(11, { face: "laugh", arms: "holdR", look: -0.5 }) }); balloons(PX + 1.1, -1.8);
      cam = E.camAt(f, [{ f: 1197, ...shot("orta", [PX + 0.1, 0, -1.0], { lookDy: 0.35 }) }, { f: END, ...shot("orta", [PX - 0.1, 0, -1.0], { lookDy: 0.4, push: 0.9 }) }]);
      FX.push({ kind: "question", pos: [PX + 0.35, 2.7, -1.0], size: 0.55, t: t / 30 });
      const a = X.span(f, 1200, 1212);
      overlay = (g, w, h) => { g.save(); g.globalAlpha = a; card([["Peki sen olsan", 80, "#fbf5ea", 95], ["ne yapardın?", 92, "#ffb3d0", 200]], 210, 290)(g, w, h); g.restore(); };
      dof = dof_("orta", [PX - 0.1, 1.5, -1.0]);
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay };
}
