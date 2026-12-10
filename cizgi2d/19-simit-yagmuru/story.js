// Tuhaf Tahsin #19 · Ya gökten simit yağsaydı? (37 sn) · 2D çöp adam stili (cizgi-short)
import { TAHSIN } from "./tahsin.js";
import { shot, dof as dof_ } from "./kadraj.js";
export const meta = { fps: 30 };

const SHOTS = [[0, "hook"], [53, "makine"], [145, "yagmur"], [231, "semsiye"], [313, "balkon"], [378, "marti"], [433, "firin"],
  [506, "firin2"], [543, "susam"], [615, "otobus"], [677, "bikti"], [740, "kapat"], [785, "pogaca"], [837, "fact"], [888, "fact2"],
  [941, "end"], [989, "yarin"], [1050, "yarin2"]];
const END = 1117;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const FX0 = 60, RX = -200;   // fırın ve bilgi odası; meydan x = 0
const MX = 2.6, MZ = -2.2;   // simit bulutu makinesi
const AX = -3.6;             // balkonlu apartman
const BX = 9.6;              // otobüs
let R = {};

const HALIL = { skin: "#ffffff", shirt: "#ffffff", apron: "#f4efe4", pants: "#4a4a52", shoes: "#2b2633", hat: "chef", hatCol: "#ffffff", moustache: "#2a1a10", build: "stout", seed: 91 };
const NAZLI = { skin: "#ffffff", shirt: "#3f8a6a", dress: "#3f8a6a", shoes: "#6b3a3a", hair: "bun", hairCol: "#9a9a9a", glasses: true, seed: 92 };
const CAN = { skin: "#ffffff", shirt: "#e8322e", pants: "#2f5fb0", shoes: "#f6c64a", hair: "spiky", hairCol: "#2a1a10", build: "kid", seed: 93 };
const GENC = { skin: "#ffffff", shirt: "#f6c64a", jacket: "#2f5fb0", pants: "#3a3a44", shoes: "#ffffff", hair: "part", hairCol: "#5a3a1a", seed: 94 };
const AMCA = { skin: "#ffffff", shirt: "#ffffff", jacket: "#6b4a3a", pants: "#3a3a44", shoes: "#1d1622", hat: "cap", hatCol: "#4a4a52", moustache: "#9a9a9a", build: "stout", seed: 95 };
const TEYZE = { skin: "#ffffff", shirt: "#c8467a", dress: "#c8467a", shoes: "#2b2633", hair: "long", hairCol: "#1d1622", seed: 96 };

const SIMIT = "#c47a34";
export function build(E) {
  const { S, T } = E, TH = E.THREE;
  const tor = new TH.TorusGeometry(0.15, 0.055, 8, 18);
  const smat = E.mat(SIMIT);
  const simit = (pos, parent, s = 1) => { const m = new TH.Mesh(tor, smat); m.position.set(...pos); m.scale.setScalar(s); m.rotation.x = Math.PI / 2; return E.add(m, parent); };
  E.ground(T.grass(), 300, 0.22);
  S.hills(); S.clouds({ y: 30, z: -110 });

  // ---- MEYDAN (x = 0) ----
  E.plane(40, 16, E.mat("#d9d2c4", { map: T.cobble() }), [0, 0.012, -1], { rot: [-Math.PI / 2, 0, 0] });
  S.row(-26, -7.4, -8.5, { seed: 41 });
  S.building(AX, -8.5, { w: 6.4, d: 6, floors: 3, wall: "#f3dcc0", roof: "#8a4a3a", shutter: "#2f5f8a" });
  S.building(2.2, -8.5, { w: 5.6, floors: 2, wall: "#dfe8d0", roof: "#5a6b4a", shop: { text: "BAKKAL", bg: "#3f8a3a" }, awning: "#3f8a3a" });
  S.row(5.4, 26, -8.5, { seed: 43 });
  // balkon (apartman ön yüzü z = -5.5)
  E.box(2.4, 0.15, 1.1, E.mat("#b8b0a4"), [AX, 3.05, -4.9]);
  E.box(2.4, 0.6, 0.06, E.mat("#2b2f3a"), [AX, 3.2, -4.37]);
  E.box(0.06, 0.6, 1.1, E.mat("#2b2f3a"), [AX - 1.17, 3.2, -4.9]); E.box(0.06, 0.6, 1.1, E.mat("#2b2f3a"), [AX + 1.17, 3.2, -4.9]);
  for (let i = 0; i < 3; i++) E.cyl(0.13, 0.1, 0.22, E.mat("#c4602e"), [AX - 0.9 + i * 0.25, 3.82, -4.42], { seg: 10 });
  R.rope = E.box(0.02, 1, 0.02, E.mat("#6b4a2a"), [AX + 0.6, 0, -4.3]); R.rope.userData.noink = true;
  R.basket = E.group(null, [AX + 0.6, 2.0, -4.3]);
  E.cyl(0.26, 0.2, 0.3, E.mat("#b8864a", { map: T.planks("#b8864a", 4) }), [0, 0, 0], { parent: R.basket, seg: 12 });
  R.basketSimit = [0, 1, 2].map((i) => simit([-0.08 + i * 0.08, 0.32 + i * 0.03, 0], R.basket, 0.8));
  // makine
  E.box(1.4, 0.9, 1.0, E.mat("#8a5ac8"), [MX, 0, MZ]);
  E.box(1.5, 0.12, 1.1, E.mat("#2b2633"), [MX, 0.9, MZ]);
  E.cone(0.55, 0.7, E.mat("#e8742c"), [MX - 0.3, 1.0, MZ], { rot: [Math.PI, 0, 0], seg: 14 });
  E.cyl(0.08, 0.08, 4.4, E.mat("#9aa0aa"), [MX + 0.45, 1.0, MZ], { seg: 8 });
  E.label(T.sign("SİMİT BULUTU", { bg: "#f6c64a", fg: "#2b2633", size: 70 }), 1.2, 0.3, [MX, 0.55, MZ + 0.52]);
  R.lamp = E.sphere(0.09, E.mat("#3f8a3a", { emissive: "#7cff6a", glow: 0.8 }), [MX + 0.4, 0.75, MZ + 0.52]);
  R.lampOff = E.sphere(0.09, E.mat("#8a3a3a"), [MX + 0.4, 0.75, MZ + 0.52]); R.lampOff.visible = false;
  E.sphere(0.24, E.mat("#f0e6c8"), [MX - 0.3, 1.55, MZ], { scale: [1, 0.35, 1] });
  // bulut (pembe hamur bulutu)
  R.cloud = E.group(null, [MX + 0.4, 6.0, MZ - 0.5]);
  for (let j = 0; j < 7; j++) E.sphere(0.8 + (j % 3) * 0.25, E.mat(j % 2 ? "#f3b8c8" : "#f8d0dc"), [(j - 3) * 0.85, ((j * 7) % 3) * 0.25, ((j * 5) % 3) * 0.35 - 0.3], { parent: R.cloud, scale: [1.2, 0.75, 1] });
  // otobüs durağı + otobüs
  S.signpost(BX - 2.4, -1.8, "DURAK", { bg: "#2f5fb0", fg: "#ffffff" });
  R.bus = E.group(null, [BX, 0, 0.6], -Math.PI / 2);
  E.box(1.9, 2.0, 5.2, E.mat("#e8742c"), [0, 0.35, 0], { parent: R.bus });
  E.box(1.95, 0.7, 4.6, E.mat("#2b3a5a"), [0, 1.35, 0.1], { parent: R.bus });
  E.box(1.95, 0.12, 5.25, E.mat("#ffffff"), [0, 1.2, 0], { parent: R.bus });
  for (const zz of [-1.7, 1.7]) for (const xx of [-0.95, 0.95]) E.cyl(0.38, 0.38, 0.3, E.mat("#1d1622"), [xx, 0.38, zz], { parent: R.bus, rot: [0, 0, Math.PI / 2], seg: 14, center: true });
  E.label(T.sign("34 SİMİT", { bg: "#1d1622", fg: "#f6c64a", size: 70 }), 1.4, 0.3, [0, 2.0, 2.62], { parent: R.bus });
  S.lamp(-1.0, -4.2, { on: false }); S.lamp(6.8, -4.2, { on: false });
  S.tree(-7.4, -4.0, { type: "round", s: 1.1 }); S.bush(0.2, -4.6, 0.6);
  S.bench(-0.6, -3.6);
  // susam kaplı yer + simit tepeleri
  R.sesame = E.plane(30, 14, E.mat("#ecd38a"), [0, 0.02, -0.5], { rot: [-Math.PI / 2, 0, 0] }); R.sesame.castShadow = false;
  R.mounds = [];
  for (const [x, z, s] of [[BX - 1.4, 1.8, 1.4], [-1.4, 1.2, 1.0], [1.4, -1.2, 0.9], [-5.0, -0.8, 1.1], [3.6, 2.6, 0.8]]) {
    const g = E.group(null, [x, 0, z]);
    E.sphere(1.0 * s, E.mat("#b8702e"), [0, 0, 0], { parent: g, scale: [1.3, 0.55, 1.0] });
    for (let k = 0; k < 6; k++) { const m = simit([(k % 3 - 1) * 0.45 * s, 0.45 * s + (k > 2 ? 0.1 : 0), (Math.floor(k / 3) - 0.5) * 0.5 * s], g); m.rotation.y = k; m.rotation.x = Math.PI / 2 + 0.4 * ((k % 2) - 0.5); }
    R.mounds.push(g);
  }
  // düşen simitler + yerdekiler
  R.fall = []; for (let i = 0; i < 80; i++) R.fall.push(simit([0, -50, 0]));
  R.floor = []; for (let i = 0; i < 40; i++) { const r1 = (i * 0.6180339) % 1, r2 = (i * 0.7548776) % 1; const m = simit([-7 + 14 * r1, 0.06, -3.5 + 7 * r2]); m.rotation.z = i; R.floor.push(m); }
  // şemsiyeler (ters)
  R.umb = [];
  for (const col of ["#2f8ac8", "#e8322e"]) {
    const g = E.group(null, [0, -50, 0]);
    E.cyl(0.02, 0.02, 0.9, E.mat("#2b2633"), [0, 0, 0], { parent: g, seg: 6 });
    E.cone(0.7, 0.36, E.mat(col), [0, 0.95, 0], { parent: g, seg: 12, rot: [Math.PI, 0, 0] });
    for (let k = 0; k < 3; k++) simit([(k - 1) * 0.18, 1.1 + 0.04 * k, 0.05 * (k % 2)], g, 0.85);
    R.umb.push(g);
  }
  // martılar
  R.gulls = [];
  for (let i = 0; i < 5; i++) {
    const g = E.group(null, [0, -50, 0]);
    E.sphere(0.22, E.mat("#ffffff"), [0, 0, 0], { parent: g, scale: [1.8, 0.8, 0.9] });
    E.sphere(0.13, E.mat("#ffffff"), [0.38, 0.1, 0], { parent: g });
    E.cone(0.05, 0.16, E.mat("#f6a82c"), [0.52, 0.08, 0], { parent: g, rot: [0, 0, -Math.PI / 2], seg: 6 });
    E.cone(0.1, 0.22, E.mat("#2b2633"), [-0.5, 0.0, 0], { parent: g, rot: [0, 0, Math.PI / 2], seg: 6 });
    const wl = E.group(g, [0, 0.08, 0.12]); E.box(0.3, 0.025, 0.6, E.mat("#f4f6f8"), [0, 0, 0.3], { parent: wl });
    const wr = E.group(g, [0, 0.08, -0.12]); E.box(0.3, 0.025, 0.6, E.mat("#f4f6f8"), [0, 0, -0.3], { parent: wr });
    simit([0.6, 0.0, 0], g, 0.7).rotation.x = 0;
    R.gulls.push({ g, wl, wr });
  }

  // ---- HALİL USTA'NIN FIRINI (x = FX0) ----
  S.room({ x: FX0, w: 11, d: 8, h: 4, wall: T.wallpaper("#fbe9cf", "#f3d8b0", "diamond"), floor: T.tiles("#d9cbb4", "#b8a68a", 8), floorRep: 0.4, window: true, door: true });
  E.plane(11, 8, E.mat("#ffffff", { map: T.tiles("#d9cbb4", "#b8a68a", 8) }), [FX0, 0.03, 0], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  // taş fırın
  E.box(3.4, 1.0, 1.6, E.mat("#c9c0b4", { map: T.stone() }), [FX0 - 2.4, 0, -3.1]);
  E.sphere(1.5, E.mat("#b8a898", { map: T.brick() }), [FX0 - 2.4, 1.0, -3.2], { scale: [1.1, 0.85, 0.6] });
  E.box(1.0, 0.7, 0.1, E.mat("#2b1a14", { emissive: "#e8742c", glow: 0.5 }), [FX0 - 2.4, 1.1, -2.28]);
  E.cyl(0.25, 0.25, 1.6, E.mat("#8a7a6a"), [FX0 - 2.0, 2.2, -3.4], { seg: 10 });
  E.label(T.sign("HALİL USTA FIRINI", { bg: "#8a3a2a", fg: "#f6c64a", size: 64 }), 2.8, 0.45, [FX0 + 1.8, 3.3, -3.95]);
  // tezgâh + simit tepsileri
  S.counter(FX0 + 1.6, -1.6, { w: 3.4 });
  R.trays = [];
  for (let k = 0; k < 2; k++) {
    E.box(1.2, 0.05, 0.6, E.mat("#b8bcc4"), [FX0 + 0.9 + k * 1.4, 1.02, -1.6]);
    for (let i = 0; i < 8; i++) simit([FX0 + 0.5 + k * 1.4 + (i % 4) * 0.26, 1.1 + Math.floor(i / 4) * 0.06, -1.75 + Math.floor(i / 4) * 0.28], null, 0.8);
  }
  E.label(T.sign("SİMİT 25₺", { bg: "#ffffff", fg: "#c4302e", size: 80 }), 0.9, 0.36, [FX0 + 3.1, 1.4, -1.25]);
  R.pogaca = E.sphere(0.14, E.mat("#e8b04a"), [FX0 + 0.3, 1.12, -1.4], { scale: [1.3, 0.75, 1] });
  // raf: simit dizili çubuklar
  for (let r = 0; r < 2; r++) { E.box(3.0, 0.06, 0.4, E.mat("#8a5a36"), [FX0 + 1.8, 1.9 + r * 0.6, -3.75]); for (let i = 0; i < 9; i++) { const m = simit([FX0 + 0.6 + i * 0.3, 2.12 + r * 0.6, -3.7], null, 0.8); m.rotation.x = 0; } }
  S.shelf(FX0 - 5.0, -3.4, { seed: 9 });
  for (let i = 0; i < 3; i++) S.sack(FX0 - 4.6 + i * 0.6, -1.0);

  // ---- BİLGİ ODASI (x = RX), hardal sarısı ----
  S.room({ x: RX, w: 9, d: 7, h: 4, wall: T.wallpaper("#fbe9b8", "#f3d890", "stripe"), floor: T.planks("#b98a5a"), floorRep: 0.4, door: false, window: false });
  S.shelf(RX - 3.0, -3.25, { seed: 27 }); S.rug(RX, -1.4, 4, 2.6, "#c4802e"); S.hangLamp(RX, 4, -1.6, { col: "#c4802e" });
  E.box(2.8, 1.9, 0.06, E.mat("#ffffff"), [RX + 1.8, 1.3, -3.44]);
  E.box(2.95, 2.05, 0.04, E.mat("#c4802e"), [RX + 1.8, 1.22, -3.47]);
  E.label(T.sign("500+ YIL", { bg: "#ffffff", fg: "#c4602e", size: 130 }), 2.3, 0.6, [RX + 1.8, 2.15, -3.4]);
  E.label(T.sign("1525 KAYITLARI", { bg: "#ffffff", fg: "#2f5fb0", size: 90 }), 2.3, 0.36, [RX + 1.8, 1.55, -3.4]);
  for (let i = 0; i < 3; i++) { const m = simit([RX + 1.2 + i * 0.6, 0.95, -3.3], null, 1.3); m.rotation.x = 0; }

  // ---- karakterler ----
  E.actor("tahsin", TAHSIN);
  E.actor("halil", HALIL); E.actor("nazli", NAZLI); E.actor("can", CAN); E.actor("genc", GENC); E.actor("amca", AMCA); E.actor("teyze", TEYZE);
}

const font = (s, w = 900) => `${w} ${s}px CizgiFont, Nunito, sans-serif`;
const ACC = "#ffc46a";
const card = (lines, y0 = 300, chh = 520, acc = ACC) => (g, w, h) => {
  const k = w / 1080, x = 90 * k, y = y0 * k, cw = 900 * k, ch = chh * k;
  g.save(); g.fillStyle = "rgba(29,22,34,.9)"; g.beginPath(); g.roundRect(x, y, cw, ch, 36 * k); g.fill();
  g.fillStyle = acc; g.fillRect(x, y, cw, 14 * k);
  g.textAlign = "center"; g.textBaseline = "middle";
  for (const [t, size, col, dy] of lines) { g.font = font(size * k); g.fillStyle = col; g.fillText(t, x + cw / 2, y + dy * k); }
  g.restore();
};
const titleCard = (a) => (g, w, h) => { g.save(); g.globalAlpha = a; card([["YA GÖKTEN", 100, "#fbf5ea", 95], ["SİMİT", 112, ACC, 205], ["YAĞSAYDI?", 100, ACC, 305]], 190, 390)(g, w, h); g.restore(); };
const tag = (title, sub, col = ACC) => (g, w, h) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = 700 * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = col; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = font(46 * k); g.fillStyle = "#fff"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = font(30 * k, 700); g.fillStyle = col; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};
const banner = (txt, a, col = "#c4302e") => (g, w, h) => {
  const k = w / 1080; g.save(); g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.roundRect(130 * k, 250 * k, 820 * k, 140 * k, 28 * k); g.fill();
  g.font = font(74 * k); g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 540 * k, 322 * k); g.restore();
};

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  let cam, light = "day", dof = { focus: 4, amount: 6 }, flash = 0, overlay = null, focusPt = null;

  // --- dünya (saf) ---
  const cloudS = f < 110 ? 0 : f < 760 ? X.smooth(X.span(f, 110, 140)) : 1 - X.smooth(X.span(f, 750, 772));
  R.cloud.scale.setScalar(Math.max(0.001, cloudS));
  R.cloud.visible = cloudS > 0.01;
  R.cloud.position.y = 6.0 + 0.15 * Math.sin(f / 20);
  const on = f >= 100 && f < 752;
  R.lamp.visible = on; R.lampOff.visible = !on;
  const raining = f >= 140 && f < 765;
  // düşen simitler
  R.fall.forEach((m, i) => {
    if (!raining || sh.name === "firin" || sh.name === "firin2" || sh.name === "pogaca" || f >= 837) { m.position.set(0, -50, 0); return; }
    const rx = (i * 0.6180339) % 1, rz = (i * 0.7548776) % 1, ph = (i * 0.5698403) % 1, h = 9;
    let cx = 0, cz = 0, w = 14, d = 7;
    if (sh.name === "balkon") { cx = AX; cz = -3.0; w = 6; d = 4; }
    if (sh.name === "makine" || sh.name === "kapat") { cx = MX; cz = MZ + 1; w = 6; d = 4; }
    const u = ((f - 140) * 0.17 / h + ph) % 1;
    m.position.set(cx + (rx - 0.5) * w, 0.1 + h * (1 - u), cz + (rz - 0.5) * d);
    m.rotation.set(Math.PI / 2 + f * 0.08 + i, f * 0.05 + i, 0);
  });
  // yerdeki simitler
  const nFloor = f < 170 ? 0 : Math.floor(40 * X.span(f, 170, 540));
  R.floor.forEach((m, i) => (m.visible = i < nFloor || f >= 540));
  R.sesame.visible = f >= 560 && f < 837;
  const mg = X.smooth(X.span(f, 548, 600));
  R.mounds.forEach((g, i) => { g.visible = f >= 548; g.scale.setScalar(Math.max(0.001, i === 0 ? Math.max(mg, X.smooth(X.span(f, 600, 620))) : mg)); });
  // sepet
  const bk = sh.name === "balkon" ? X.smooth(X.span(f, 318, 345)) : 0;
  const by = 3.05 - 1.9 * bk;
  R.basket.position.y = by; R.rope.position.y = by + 0.3; R.rope.scale.y = Math.max(0.001, 3.6 - by - 0.3); R.rope.visible = sh.name === "balkon";
  R.basket.visible = sh.name === "balkon";
  R.basketSimit.forEach((m, i) => (m.visible = f >= 345 + i * 8));
  // şemsiyeler, martılar gizli
  R.umb.forEach((u) => u.position.set(0, -50, 0));
  R.gulls.forEach(({ g }) => g.position.set(0, -50, 0));
  R.bus.position.set(BX, 0, 0.6); R.bus.rotation.z = 0;
  R.pogaca.visible = f < 800;

  const flap = (k) => { const a = 0.7 * Math.sin(f * 0.5 + k); R.gulls[k].wl.rotation.x = -a; R.gulls[k].wr.rotation.x = a; };

  switch (sh.name) {
    case "hook": {
      A.push({ id: "tahsin", pos: [MX - 1.3, 0, MZ + 0.9], st: st(1, { face: "wow", arms: "hold", prop: { kind: "magnifier", hand: "r" }, lean: 0.1, look: 0.7 }) });
      cam = E.camAt(f, [{ f: 0, ...shot("yakin", [MX - 1.15, 0, MZ + 0.9], { lookDy: -0.15, side: 0.05, scale: 1.5 }) }, { f: 52, ...shot("yakin", [MX - 1.1, 0, MZ + 0.9], { lookDy: -0.1, side: 0.1, scale: 1.5, push: 0.4 }) }]);
      dof = dof_("yakin", [MX - 0.6, 1.2, MZ + 0.7]);
      FX.push({ kind: "question", pos: [MX - 1.1, 2.5, MZ + 0.9], size: 0.35, t: t / 30 });
      overlay = titleCard(1 - X.span(f, 44, 52));
      break;
    }
    case "makine": {
      const pour = f < 110;
      A.push({ id: "tahsin", pos: [MX - 1.3, 0, MZ + 0.8], st: st(2, { face: pour ? "determined" : "wow", arms: pour ? "reach" : "point", lean: pour ? 0.2 : 0, look: pour ? 0.7 : 0.4, prop: pour ? { kind: "bag", hand: "r" } : undefined }) });
      cam = E.camAt(f, [{ f: 53, ...shot("genis", [MX - 0.4, 0, MZ + 0.4], { side: 0.12, dy: 0.6, lookDy: 1.0 }) }, { f: 144, ...shot("genis", [MX - 0.4, 0, MZ + 0.4], { side: 0.18, dy: 0.6, lookDy: 1.6, push: 0.2 }) }]);
      if (pour && f % 10 < 5) FX.push({ kind: "dust", pos: [MX - 0.4, 1.7, MZ], size: 0.3, t: (f % 10) / 5 });
      if (f >= 110 && f < 130) FX.push({ kind: "burst", pos: [MX + 0.4, 4.6, MZ], size: 0.6, t: (f - 110) / 20, opt: { text: "PUF!", size: 50 } });
      if (f < 128) overlay = tag("Tuhaf Tahsin", "meraklı mucit, bugün bulutları kurcalıyor", "#c4802e");
      dof = dof_("genis", [MX - 0.4, 1.3, MZ + 0.4]);
      break;
    }
    case "yagmur": {
      const pp = [["amca", [-2.6, 0, 0.6], 7, "wow", "up"], ["teyze", [-0.6, 0, 1.4], 9, "shock", "reach"], ["genc", [1.4, 0, 0.8], 8, "laugh", "cheer"], ["can", [0.4, 0, 2.2], 10, "grin", "up"]];
      pp.forEach(([id, p, s, face, arms]) => A.push({ id, pos: p, st: st(s, { face, arms, look: 0.1, headTilt: -8 }) }));
      A.push({ id: "tahsin", pos: [MX - 1.0, 0, MZ + 0.8], st: st(3, { face: "grin", arms: "cheer" }) });
      cam = E.camAt(f, [{ f: 145, ...shot("genis", [0.2, 0, 0.6], { side: -0.06, dy: 0.4, lookDy: 1.3 }) }, { f: 230, ...shot("genis", [0.2, 0, 0.6], { side: -0.12, dy: 0.4, lookDy: 1.4, push: 0.3 }) }]);
      overlay = banner("SİMİT YAĞMURU!", X.span(f, 150, 160) * (1 - X.span(f, 214, 226)), "#e8742c");
      dof = dof_("genis", [0.2, 1.2, 0.6]);
      break;
    }
    case "semsiye": {
      const pCan = [-0.7, 0, 1.0], pGenc = [0.9, 0, 0.7];
      A.push({ id: "can", pos: pCan, st: st(10, { face: "laugh", arms: "up", look: 0.2 }) });
      A.push({ id: "genc", pos: pGenc, st: st(8, { face: "grin", arms: "up", look: -0.2 }) });
      R.umb[0].position.set(pCan[0] + 0.05, 1.45, pCan[2] + 0.1); R.umb[0].rotation.z = 0.1 * Math.sin(f / 6);
      R.umb[1].position.set(pGenc[0] + 0.05, 2.05, pGenc[2] + 0.1); R.umb[1].rotation.z = -0.1 * Math.sin(f / 7);
      cam = E.camAt(f, [{ f: 231, ...shot("orta", [0.1, 0, 0.9], { side: 0.1, lookDy: 0.4, scale: 1.1 }) }, { f: 312, ...shot("orta", [0.1, 0, 0.9], { side: 0.16, lookDy: 0.45, scale: 1.1, push: 0.3 }) }]);
      if (t % 20 < 6) FX.push({ kind: "stars", pos: [-0.6, 2.4, 1.0], size: 0.35, t: (t % 20) / 6 });
      if (f < 304) overlay = tag("Can", "ters şemsiyeyle 40 simit topladı", "#2f8ac8");
      dof = dof_("orta", [0.1, 1.2, 0.9]);
      break;
    }
    case "balkon": {
      A.push({ id: "nazli", pos: [AX - 0.2, 3.12, -4.9], st: st(12, { face: f < 345 ? "determined" : "happy", arms: f < 345 ? "reach" : "cheer", look: 0.4 }) });
      A.push({ id: "amca", pos: [AX + 1.9, 0, -2.6], st: st(7, { face: "wow", arms: "point", look: -0.5, headTilt: -10 }) });
      cam = E.camAt(f, [{ f: 313, ...shot("orta", [AX + 0.4, 0, -3.6], { side: 0.12, dy: 2.2, lookDy: 2.1, scale: 1.25 }) }, { f: 377, ...shot("orta", [AX + 0.4, 0, -3.6], { side: 0.18, dy: 2.2, lookDy: 2.2, scale: 1.25, push: 0.25 }) }]);
      if (f < 370) overlay = tag("Nazlı Teyze", "3. kat, sepet uzmanı", "#3f8a6a");
      dof = dof_("orta", [AX + 0.4, 2.2, -3.6]);
      break;
    }
    case "marti": {
      R.gulls.forEach(({ g }, k) => {
        const u = (t + k * 10) / 110;
        g.position.set(-4 + 8 * u + (k % 2) * 1.0, 3.6 + 0.6 * Math.sin(u * 6 + k) + (k % 3) * 0.5, -0.4 - k * 0.6); g.scale.setScalar(1.4);
        g.rotation.y = 0; flap(k);
      });
      A.push({ id: "teyze", pos: [-1.2, 0, 1.0], st: st(9, { face: "shock", arms: "point", look: 0.4, headTilt: -10 }) });
      A.push({ id: "can", pos: [0.8, 0, 1.6], st: st(10, { face: "laugh", arms: "wave", look: 0.2, headTilt: -8 }) });
      cam = E.camAt(f, [{ f: 378, ...shot("genis", [0, 0, 0.8], { side: 0.05, dy: -1.4, lookDy: 2.4, scale: 0.85 }) }, { f: 432, ...shot("genis", [0, 0, 0.8], { side: 0.1, dy: -1.4, lookDy: 2.6, scale: 0.85, push: 0.2 }) }]);
      dof = dof_("genis", [0, 3.5, -1.5]);
      break;
    }
    case "firin": {
      light = "interior";
      A.push({ id: "halil", pos: [FX0 - 0.5, 0, -1.3], st: st(14, { face: "smug", arms: "present", look: 0.3 }) });
      cam = E.camAt(f, [{ f: 433, ...shot("genis", [FX0 + 0.2, 0, -1.4], { side: 0.08, dy: 0.2, lookDy: 0.3 }) }, { f: 505, ...shot("genis", [FX0 + 0.3, 0, -1.4], { side: 0.12, dy: 0.2, lookDy: 0.3, push: 0.3 }) }]);
      if (f < 498) overlay = tag("Fırıncı Halil Usta", "30 yıldır her sabah simit", "#8a3a2a");
      dof = dof_("genis", [FX0 + 0.8, 1.2, -1.8]);
      break;
    }
    case "firin2": {
      light = "interior";
      A.push({ id: "halil", pos: [FX0 - 0.5, 0, -1.3], st: st(14, { face: "sad", arms: "chin", sweat: true, look: 0.6 }) });
      cam = E.camAt(f, [{ f: 506, ...shot("orta", [FX0 + 0.1, 0, -1.3], { side: -0.25, lookDy: 0.4 }) }, { f: 542, ...shot("orta", [FX0 + 0.1, 0, -1.3], { side: -0.3, lookDy: 0.4, push: 0.3 }) }]);
      overlay = banner("SATIŞ: 0", X.span(f, 508, 516), "#8a3a2a");
      FX.push({ kind: "question", pos: [FX0 - 0.2, 2.6, -1.3], size: 0.35, t: (t % 30) / 30 });
      dof = dof_("orta", [FX0 + 1.6, 1.3, -2.0]);
      break;
    }
    case "susam": {
      const slip = (k) => 0.35 * Math.sin(f / 5 + k);
      A.push({ id: "amca", pos: [-2.4 + 0.02 * t, 0, 0.8], roll: slip(1), st: st(7, { face: "scared", arms: "up", legs: "walk", phase: (f / 8) % 1, sweat: true }) });
      A.push({ id: "genc", pos: [0.6 - 0.015 * t, 0, 2.0], roll: -slip(2), st: st(8, { face: "shock", arms: "up", legs: "walk", phase: (f / 8 + 0.5) % 1 }) });
      cam = E.camAt(f, [{ f: 543, ...shot("genis", [0, 0, 0.6], { side: -0.1, dy: 1.2, lookDy: 0.2 }) }, { f: 614, ...shot("genis", [0, 0, 0.6], { side: -0.16, dy: 1.2, lookDy: 0.2, push: 0.25 }) }]);
      if (t % 16 < 5) FX.push({ kind: "lines", pos: [-2.0, 1.0, 0.8], size: 0.3, t: (t % 16) / 5 });
      overlay = banner("HER YER SUSAM!", X.span(f, 548, 558) * (1 - X.span(f, 600, 610)), "#c4802e");
      dof = dof_("genis", [0, 1.0, 0.6]);
      break;
    }
    case "otobus": {
      const sk = E.shake(f, 625, 0.12, 14);
      R.bus.position.set(BX + sk[0], 0, 0.6); R.bus.rotation.z = 0.06 * Math.sin(f * 1.4) * (t > 10 ? 1 : 0);
      A.push({ id: "teyze", pos: [BX - 3.4, 0, 3.0], st: st(9, { face: "angry", arms: "hip", look: 0.6 }) });
      A.push({ id: "tahsin", pos: [BX - 4.6, 0, 2.6], st: st(4, { face: "nervous", arms: "shrug", sweat: true, look: 0.6 }) });
      cam = E.camAt(f, [{ f: 615, ...shot("genis", [BX - 1.6, 0, 1.6], { side: 0.1, dy: 0.4, lookDy: 0.5, scale: 0.9 }) }, { f: 676, ...shot("genis", [BX - 1.6, 0, 1.6], { side: 0.16, dy: 0.4, lookDy: 0.5, scale: 0.9, push: 0.3 }) }]);
      if (t > 10 && t % 10 < 5) FX.push({ kind: "puff", pos: [BX + 1.0, 0.6, 2.2], size: 0.5, t: (t % 10) / 5 });
      overlay = banner("TRAFİK: SİMİT", X.span(f, 620, 630) * (1 - X.span(f, 664, 674)), "#2f5fb0");
      dof = dof_("genis", [BX - 1.6, 1.2, 1.6]);
      break;
    }
    case "bikti": {
      light = ["day", "golden", X.span(f, 677, 720)];
      const pp = [["can", [-1.8, 0, 1.3], 10], ["teyze", [-0.4, 0, 0.9], 9], ["amca", [1.0, 0, 1.2], 7], ["genc", [2.4, 0, 0.8], 8]];
      pp.forEach(([id, p, s], i) => A.push({ id, pos: p, st: st(s, { face: "sad", arms: i % 2 ? "hang" : "facepalm", lean: 0.2, sweat: i === 2 }) }));
      cam = E.camAt(f, [{ f: 677, ...shot("genis", [0.3, 0, 1.0], { side: 0.06, dy: 0.4, lookDy: 0.4 }) }, { f: 739, ...shot("genis", [0.3, 0, 1.0], { side: 0.1, dy: 0.4, lookDy: 0.4, push: 0.35 }) }]);
      overlay = banner("YETER ARTIK!", X.span(f, 690, 700) * (1 - X.span(f, 728, 736)), "#8a3a3a");
      dof = dof_("genis", [0.3, 1.1, 1.0]);
      break;
    }
    case "kapat": {
      light = "golden";
      const press = f >= 748 && f < 760;
      A.push({ id: "tahsin", pos: [MX - 1.2, 0, MZ + 0.9], st: st(5, { face: f < 760 ? "determined" : "happy", arms: press ? "reach" : f < 760 ? "point" : "cheer", lean: press ? 0.2 : 0, look: 0.7 }) });
      cam = E.camAt(f, [{ f: 740, ...shot("orta", [MX - 0.6, 0, MZ + 0.8], { side: 0.15, lookDy: 0.4 }) }, { f: 784, ...shot("orta", [MX - 0.6, 0, MZ + 0.8], { side: 0.2, lookDy: 0.5, push: 0.3 }) }]);
      if (f >= 750 && f < 764) FX.push({ kind: "burst", pos: [MX + 0.4, 1.3, MZ + 0.6], size: 0.35, t: (f - 750) / 14, opt: { text: "KLİK!", size: 44 } });
      dof = dof_("orta", [MX - 0.6, 1.2, MZ + 0.8]);
      break;
    }
    case "pogaca": {
      light = "interior";
      const got = f >= 800;
      A.push({ id: "halil", pos: [FX0 - 0.3, 0, -1.4], st: st(14, { face: "laugh", arms: got ? "cheer" : "present", look: 0.2 }) });
      A.push({ id: "tahsin", pos: [FX0 - 1.8, 0, -0.6], st: st(6, { face: got ? "happy" : "smug", arms: got ? "holdR" : "point", look: -0.6, prop: got ? { kind: "bag", hand: "r" } : undefined }) });
      cam = E.camAt(f, [{ f: 785, ...shot("orta", [FX0 - 1.0, 0, -1.0], { side: 0.12, lookDy: 0.4, scale: 1.15 }) }, { f: 836, ...shot("orta", [FX0 - 1.0, 0, -1.0], { side: 0.18, lookDy: 0.4, scale: 1.15, push: 0.3 }) }]);
      if (f >= 800 && f < 822) FX.push({ kind: "burst", pos: [FX0 - 1.7, 2.3, -0.6], size: 0.45, t: (f - 800) / 22, opt: { text: "POĞAÇA!", size: 44 } });
      if (f >= 812) FX.push({ kind: "hearts", pos: [FX0 - 0.3, 2.5, -1.4], size: 0.35, t: ((f - 812) % 24) / 24 });
      dof = dof_("orta", [FX0 - 1.0, 1.2, -1.0]);
      break;
    }
    case "fact": case "fact2": {
      light = "interior";
      const two = sh.name === "fact2";
      A.push({ id: "tahsin", pos: [RX - 0.6, 0, -1.4], st: st(20, { face: "happy", arms: two ? "point" : "present", prop: two ? undefined : { kind: "magnifier", hand: "l" }, look: 0.6 }) });
      cam = two ? E.camAt(f, [{ f: 888, ...shot("orta", [RX + 0.5, 0, -1.8], { side: -0.18, lookDy: 0.7 }) }, { f: 940, ...shot("orta", [RX + 0.5, 0, -1.8], { side: -0.12, lookDy: 0.7, push: 0.3 }) }])
        : E.camAt(f, [{ f: 837, ...shot("genis", [RX + 0.5, 0, -1.6], { side: 0.12, lookDy: 0.75, scale: 0.8 }) }, { f: 887, ...shot("genis", [RX + 0.5, 0, -1.6], { side: 0.18, lookDy: 0.75, scale: 0.75 }) }]);
      const show = X.span(f, 839, 850);
      if (show > 0) overlay = (g, w, h) => { g.save(); g.globalAlpha = show; card([["GERÇEKTE", 54, ACC, 80], ["simit İstanbul'da", 70, "#fbf5ea", 180], ["en az 500 yıldır", 80, ACC, 280], ["yapılıyor", 70, "#fbf5ea", 380], ["(1525 tarihli kayıtlar)", 36, "#c8b8a8", 460]], 260, 520)(g, w, h); g.restore(); };
      dof = dof_(two ? "orta" : "genis", [RX + 0.3, 1.2, -1.6]);
      break;
    }
    case "end": {
      light = "golden";
      A.push({ id: "tahsin", pos: [-0.4, 0, 1.6], st: st(21, { face: "nervous", arms: "shrug", sweat: true, look: 0.3 }) });
      cam = E.camAt(f, [{ f: 941, ...shot("orta", [-0.3, 0, 1.6], { lookDy: 0.45, side: 0.15, scale: 1.1 }) }, { f: 988, ...shot("orta", [-0.3, 0, 1.6], { lookDy: 0.5, side: 0.15, scale: 1.1, push: 0.9 }) }]);
      FX.push({ kind: "question", pos: [-0.8, 2.7, 1.6], size: 0.5, t: t / 30 });
      const a = X.span(f, 943, 952);
      overlay = (g, w, h) => { g.save(); g.globalAlpha = a; card([["Peki sen olsan", 80, "#fbf5ea", 95], ["ne yapardın?", 92, ACC, 200]], 210, 290)(g, w, h); g.restore(); };
      dof = dof_("orta", [-0.3, 1.3, 1.6]);
      break;
    }
    case "yarin": case "yarin2": {
      light = "interior";
      const jump = 0.12 * Math.abs(Math.sin(f / 6));
      A.push({ id: "tahsin", pos: [RX - 0.3, jump, -1.3], st: st(22, { face: f < 1010 ? "wow" : "laugh", arms: f < 1080 ? "wave" : "cheer", look: 0.3 }) });
      cam = sh.name === "yarin" ? E.camAt(f, [{ f: 989, ...shot("orta", [RX + 0.3, 0, -1.4], { lookDy: 1.0 }) }, { f: 1049, ...shot("orta", [RX + 0.3, 0, -1.4], { lookDy: 1.0, push: 0.3 }) }])
        : E.camAt(f, [{ f: 1050, ...shot("orta", [RX + 0.2, 0, -1.4], { lookDy: 1.0, side: -0.12, push: 0.3 }) }, { f: END, ...shot("orta", [RX + 0.2, 0, -1.4], { lookDy: 1.0, side: -0.16, push: 0.5 }) }]);
      FX.push({ kind: "stars", pos: [RX + 0.3, 2.6, -1.3], size: 0.45, t: (t % 24) / 24 });
      const a = X.span(f, 989, 997), b = X.span(f, 1004, 1014), c = X.span(f, 1052, 1062);
      overlay = (g, w, h) => {
        const k = w / 1080; g.save(); g.globalAlpha = a;
        card([], 180, 560, "#e8742c")(g, w, h);
        g.textAlign = "center"; g.textBaseline = "middle";
        g.font = font(150 * k); g.fillStyle = "#ffc46a"; g.fillText("YARIN", w / 2, (180 + 130) * k);
        g.globalAlpha = a * b; g.font = font(78 * k); g.fillStyle = "#fbf5ea"; g.fillText("Ya alarm hiç", w / 2, (180 + 270) * k);
        g.fillText("çalmasaydı?", w / 2, (180 + 360) * k);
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
