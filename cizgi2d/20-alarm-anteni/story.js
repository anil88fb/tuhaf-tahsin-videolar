// Tuhaf Tahsin #20 · Ya alarm hiç çalmasaydı? (38 sn) · 2D çöp adam stili (cizgi-short)
import { TAHSIN } from "./tahsin.js";
import { shot, dof as dof_ } from "./kadraj.js";
export const meta = { fps: 30 };

const SHOTS = [[0, "hook"], [46, "anten"], [120, "dalga"], [201, "sabah"], [269, "servis"], [356, "durak"], [429, "ogretmen"],
  [492, "horoz"], [550, "uyandi"], [613, "telas"], [656, "kapat"], [705, "alarm"], [782, "fact"], [870, "fact2"],
  [981, "end"], [1030, "yarin"], [1090, "yarin2"]];
const END = 1159;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const BX0 = 60, RX = -200;      // yatak odası ve bilgi odası; sokak x = 0
const AX = -2.4, AZ = -3.4;     // sessiz anten
const VX = 4.6, VZ = 0.6;       // okul servisi
const DX = 1.4, DZ = -2.4;      // servis durağı
const KX = -6.2, KZ = -1.6;     // kümes
let R = {};

const BULENT = { skin: "#ffffff", shirt: "#2f5fb0", pants: "#3a3a44", shoes: "#1d1622", hat: "cap", hatCol: "#f6c64a", moustache: "#2a1a10", build: "stout", seed: 101 };
const SEVGI = { skin: "#ffffff", shirt: "#8a5ac8", dress: "#8a5ac8", shoes: "#f38ab8", hair: "bun", hairCol: "#6b3a1a", glasses: true, seed: 102 };
const MERT = { skin: "#ffffff", shirt: "#7ab8e8", pants: "#7ab8e8", shoes: "#ffffff", buttons: true, hair: "spiky", hairCol: "#2a1a10", build: "kid", seed: 103 };
const KIZ = { skin: "#ffffff", shirt: "#f3b8c8", pants: "#f3b8c8", shoes: "#ffffff", hair: "long", hairCol: "#8a4a1a", build: "kid", seed: 104 };
const COCUK = { skin: "#ffffff", shirt: "#a8d88a", pants: "#a8d88a", shoes: "#ffffff", hair: "short", hairCol: "#1d1622", build: "kid", seed: 105 };
const AMCA = { skin: "#ffffff", shirt: "#ffffff", jacket: "#6b4a3a", pants: "#3a3a44", shoes: "#1d1622", hat: "fedora", hatCol: "#4a4a52", moustache: "#9a9a9a", seed: 106 };
const TEYZE = { skin: "#ffffff", shirt: "#3f8a6a", dress: "#3f8a6a", shoes: "#2b2633", hair: "bun", hairCol: "#9a9a9a", seed: 107 };

export function build(E) {
  const { S, T } = E, TH = E.THREE;
  E.ground(T.grass(), 300, 0.22);
  S.hills(); S.clouds({ y: 30, z: -110 });

  // ---- MAHALLE SOKAĞI (x = 0) ----
  E.plane(40, 14, E.mat("#d9d2c4", { map: T.cobble() }), [0, 0.012, -1.5], { rot: [-Math.PI / 2, 0, 0] });
  S.row(-26, -6.6, -8.5, { seed: 51 });
  S.building(-3.4, -8.5, { w: 5.2, d: 6, floors: 2, wall: "#cfe3f0", roof: "#5a3a6a", shutter: "#8a5ac8" });
  S.building(1.6, -8.5, { w: 4.2, floors: 3, wall: "#f3dcc0", roof: "#8a4a3a", shutter: "#2f5f8a" });
  S.building(7.2, -8.5, { w: 7, floors: 2, wall: "#f3d6a0", roof: "#a03a2a", shop: { text: "İLKOKUL", bg: "#2f5fb0" }, awning: "#2f5fb0" });
  S.row(11, 26, -8.5, { seed: 53 });
  S.tree(-8.6, -4.6, { type: "round", s: 1.1 }); S.tree(10.6, -4.4, { type: "round", s: 1.0 }); S.bush(4.2, -4.8, 0.6);
  S.lamp(-0.6, -4.4, { on: false }); S.lamp(6.0, -4.4, { on: false });
  // sessiz anten (Tahsin'in evinin önü)
  E.box(1.0, 0.7, 0.8, E.mat("#8a5ac8"), [AX, 0, AZ]);
  E.label(T.sign("SESSİZ ANTEN", { bg: "#f6c64a", fg: "#2b2633", size: 64 }), 0.95, 0.24, [AX, 0.35, AZ + 0.42]);
  E.cyl(0.07, 0.09, 3.0, E.mat("#9aa0aa"), [AX, 0.7, AZ], { seg: 8 });
  E.sphere(0.55, E.mat("#d8dce4"), [AX, 3.75, AZ], { scale: [1, 0.35, 1] });
  E.cyl(0.03, 0.03, 0.6, E.mat("#2b2633"), [AX, 3.75, AZ], { seg: 6 });
  R.tip = E.sphere(0.11, E.mat("#e8322e", { emissive: "#ff4a4a", glow: 0.9 }), [AX, 4.38, AZ]);
  R.btn = E.sphere(0.08, E.mat("#3f8a3a", { emissive: "#7cff6a", glow: 0.8 }), [AX + 0.3, 0.62, AZ + 0.42]);
  const ring = new TH.TorusGeometry(1, 0.035, 6, 40), rmat = E.mat("#c89af6", { emissive: "#b87af0", glow: 0.9 });
  R.rings = [0, 1, 2].map(() => { const m = new TH.Mesh(ring, rmat); m.rotation.x = Math.PI / 2; m.position.set(AX, 4.2, AZ); m.userData.noink = true; return E.add(m); });
  // servis durağı
  S.signpost(DX, DZ, "SERVİS", { bg: "#f6c64a", fg: "#2b2633" });
  S.bench(DX + 1.4, DZ - 0.6);
  // okul servisi (üstü açık kabin, ön yüz -x)
  R.van = E.group(null, [VX, 0, VZ], -Math.PI / 2);
  E.box(1.9, 0.9, 4.4, E.mat("#f6c64a"), [0, 0.35, 0], { parent: R.van });
  E.box(1.95, 0.12, 4.45, E.mat("#2b2633"), [0, 1.25, 0], { parent: R.van });
  for (const zz of [-2.1, 2.1]) for (const xx of [-0.9, 0.9]) E.box(0.08, 0.9, 0.08, E.mat("#2b2633"), [xx, 1.3, zz], { parent: R.van });
  E.box(1.95, 0.1, 4.45, E.mat("#f6c64a"), [0, 2.2, 0], { parent: R.van });
  for (const zz of [-1.4, 1.4]) for (const xx of [-0.95, 0.95]) E.cyl(0.36, 0.36, 0.3, E.mat("#1d1622"), [xx, 0.36, zz], { parent: R.van, rot: [0, 0, Math.PI / 2], seg: 14, center: true });
  E.label(T.sign("OKUL SERVİSİ", { bg: "#1d1622", fg: "#f6c64a", size: 64 }), 1.6, 0.3, [0, 2.5, 0], { parent: R.van, rot: [0, Math.PI / 2, 0] });
  E.cyl(0.26, 0.26, 0.05, E.mat("#2b2633"), [0.4, 1.5, 1.5], { parent: R.van, rot: [Math.PI / 2.6, 0, 0], seg: 16, center: true });
  // kümes + horozlar
  E.box(1.8, 1.2, 1.4, E.mat("#b8864a", { map: T.planks("#b8864a", 4) }), [KX - 0.6, 0, KZ - 1.2]);
  E.cone(1.4, 0.7, E.mat("#8a3a2a"), [KX - 0.6, 1.2, KZ - 1.2], { seg: 4 });
  E.box(3.4, 0.1, 0.1, E.mat("#8a5a36"), [KX + 0.4, 1.0, KZ]);
  for (let i = 0; i < 4; i++) E.box(0.1, 1.05, 0.1, E.mat("#8a5a36"), [KX - 1.2 + i * 1.07, 0, KZ]);
  R.roosters = [];
  for (let i = 0; i < 3; i++) {
    const g = E.group(null, [KX - 0.6 + i * 1.0, 1.05, KZ]);
    E.sphere(0.24, E.mat(i === 1 ? "#ffffff" : "#c4602e"), [0, 0.22, 0], { parent: g, scale: [1.25, 1, 0.8] });
    E.sphere(0.13, E.mat(i === 1 ? "#ffffff" : "#c4602e"), [0.24, 0.5, 0], { parent: g });
    E.box(0.06, 0.12, 0.16, E.mat("#e8322e"), [0.24, 0.66, 0], { parent: g });
    E.cone(0.04, 0.12, E.mat("#f6a82c"), [0.39, 0.48, 0], { parent: g, rot: [0, 0, -Math.PI / 2], seg: 6 });
    E.sphere(0.04, E.mat("#e8322e"), [0.3, 0.38, 0], { parent: g });
    E.cone(0.14, 0.4, E.mat("#2b5a3a"), [-0.3, 0.3, 0], { parent: g, rot: [0, 0, 0.9], seg: 6 });
    E.cone(0.1, 0.32, E.mat("#1d3a5a"), [-0.28, 0.36, 0.05], { parent: g, rot: [0, 0, 0.5], seg: 6 });
    R.roosters.push(g);
  }

  // ---- TAHSİN'İN YATAK ODASI (x = BX0) ----
  S.room({ x: BX0, w: 9, d: 7, h: 3.8, wall: T.wallpaper("#dfe6f6", "#c8d4ee", "dots"), floor: T.planks("#b98a5a"), floorRep: 0.4, window: false, door: true });
  E.plane(9, 7, E.mat("#ffffff", { map: T.planks("#b98a5a") }), [BX0, 0.03, 0], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  // pencere (gece / gündüz)
  E.box(2.0, 1.7, 0.12, E.mat("#ffffff"), [BX0 + 1.4, 1.2, -3.46]);
  R.skyN = E.plane(1.8, 1.5, E.flat("#1b2a5a"), [BX0 + 1.4, 2.05, -3.38]);
  R.moon = E.sphere(0.2, E.mat("#fff4c0", { emissive: "#fff4c0", glow: 0.8 }), [BX0 + 1.85, 2.4, -3.36], { scale: [1, 1, 0.2] });
  R.skyD = E.plane(1.8, 1.5, E.flat("#9fd2f2"), [BX0 + 1.4, 2.05, -3.38]);
  R.sun = E.sphere(0.24, E.mat("#ffd23a", { emissive: "#ffd23a", glow: 0.8 }), [BX0 + 0.95, 2.45, -3.36], { scale: [1, 1, 0.2] });
  E.box(0.06, 1.5, 0.06, E.mat("#ffffff"), [BX0 + 1.4, 1.3, -3.34]); E.box(1.8, 0.06, 0.06, E.mat("#ffffff"), [BX0 + 1.4, 2.03, -3.34]);
  // yatak
  E.box(2.4, 0.45, 1.4, E.mat("#8a5a36", { map: T.planks("#8a5a36", 3) }), [BX0 - 1.6, 0, -2.3]);
  E.box(0.12, 1.1, 1.45, E.mat("#6b4226"), [BX0 - 2.85, 0, -2.3]);
  E.box(2.3, 0.2, 1.3, E.mat("#ffffff"), [BX0 - 1.6, 0.45, -2.3]);
  E.box(0.5, 0.16, 0.8, E.mat("#f6f0e0"), [BX0 - 2.5, 0.65, -2.3]);
  R.blanket = E.box(1.5, 0.22, 1.36, E.mat("#2f8ac8", { map: T.tiles("#2f8ac8", "#5aa8e0", 6) }), [BX0 - 1.05, 0.6, -2.3]);
  // komodin + çalar saat
  E.box(0.7, 0.7, 0.6, E.mat("#b8864a", { map: T.planks("#b8864a", 2) }), [BX0 + 0.1, 0, -2.7]);
  R.clock = E.group(null, [BX0 + 0.1, 0.7, -2.55]);
  E.cyl(0.26, 0.26, 0.14, E.mat("#e8322e"), [0, 0.34, 0], { parent: R.clock, rot: [Math.PI / 2, 0, 0], seg: 20, center: true });
  E.label(T.sign("07:00", { bg: "#ffffff", fg: "#2b2633", size: 90 }), 0.34, 0.2, [0, 0.34, 0.08], { parent: R.clock });
  for (const s of [-1, 1]) { E.sphere(0.1, E.mat("#f6c64a"), [s * 0.17, 0.62, 0], { parent: R.clock }); E.box(0.04, 0.1, 0.04, E.mat("#2b2633"), [s * 0.15, 0, 0], { parent: R.clock }); }
  S.rug(BX0 - 0.6, -0.8, 3.2, 2.0, "#8a5ac8");
  S.shelf(BX0 + 3.4, -3.3, { seed: 12 });
  S.frame(BX0 - 1.6, 2.4, -3.45, { w: 1.2, h: 0.8, kind: "landscape" });

  // ---- BİLGİ ODASI (x = RX), mercan ----
  S.room({ x: RX, w: 9, d: 7, h: 4, wall: T.wallpaper("#fbdcd0", "#f3c0ae", "stripe"), floor: T.planks("#b98a5a"), floorRep: 0.4, door: false, window: false });
  S.shelf(RX - 3.0, -3.25, { seed: 28 }); S.rug(RX, -1.4, 4, 2.6, "#e86a4a"); S.hangLamp(RX, 4, -1.6, { col: "#e86a4a" });
  E.box(2.8, 1.9, 0.06, E.mat("#ffffff"), [RX + 1.8, 1.3, -3.44]);
  E.box(2.95, 2.05, 0.04, E.mat("#e86a4a"), [RX + 1.8, 1.22, -3.47]);
  E.label(T.sign("1787", { bg: "#ffffff", fg: "#e8562e", size: 140 }), 2.3, 0.6, [RX + 1.8, 2.15, -3.4]);
  E.label(T.sign("ÇALAR SAAT: 04:00", { bg: "#ffffff", fg: "#2f5fb0", size: 80 }), 2.4, 0.36, [RX + 1.8, 1.55, -3.4]);
  // eski ahşap saat
  E.box(0.7, 2.2, 0.45, E.mat("#8a5a36", { map: T.planks("#8a5a36", 3) }), [RX - 1.6, 0, -3.0]);
  E.cyl(0.26, 0.26, 0.05, E.mat("#f6f0e0"), [RX - 1.6, 1.75, -2.76], { rot: [Math.PI / 2, 0, 0], seg: 20, center: true });
  E.label(T.sign("4", { bg: "#f6f0e0", fg: "#2b2633", size: 120 }), 0.16, 0.16, [RX - 1.6, 1.75, -2.73]);

  // ---- karakterler ----
  E.actor("tahsin", TAHSIN);
  E.actor("bulent", BULENT); E.actor("sevgi", SEVGI); E.actor("mert", MERT); E.actor("kiz", KIZ); E.actor("cocuk", COCUK);
  E.actor("amca", AMCA); E.actor("teyze", TEYZE);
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
const titleCard = (a) => (g, w, h) => { g.save(); g.globalAlpha = a; card([["YA ALARM", 104, "#fbf5ea", 95], ["HİÇ", 112, ACC, 205], ["ÇALMASAYDI?", 98, ACC, 305]], 190, 390)(g, w, h); g.restore(); };
const tag = (title, sub, col = ACC) => (g, w, h) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = 760 * k;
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
  const night = f < 201;
  R.skyN.visible = night; R.moon.visible = night; R.skyD.visible = !night; R.sun.visible = !night;
  const on = f >= 150 && f < 690;
  R.btn.visible = on; R.tip.visible = on || f < 150;
  R.rings.forEach((m, i) => {
    const u = ((f / 40) + i / 3) % 1;
    m.visible = on; m.scale.setScalar(0.25 + 1.6 * u); m.position.y = 4.2 + 0.5 * u;
  });
  // horozlar uyuklar
  R.roosters.forEach((g, i) => { const nod = sh.name === "horoz" ? 0.25 + 0.12 * Math.sin(f / 9 + i) : 0; g.rotation.z = -nod; });
  // saat titremesi
  const ring2 = sh.name === "sabah" ? 0.08 * Math.sin(f * 2.2) * (t > 8 ? 1 : 0) : 0;
  R.clock.rotation.z = ring2;
  R.van.position.set(VX, 0, VZ);

  switch (sh.name) {
    case "hook": {
      light = "interior";
      A.push({ id: "tahsin", pos: [BX0 + 0.9, 0, -1.9], st: st(1, { face: "wow", arms: "hold", prop: { kind: "magnifier", hand: "r" }, lean: 0.1, look: -0.6 }) });
      cam = E.camAt(f, [{ f: 0, ...shot("yakin", [BX0 + 0.6, 0, -2.0], { lookDy: -0.25, side: -0.1, scale: 1.5 }) }, { f: 45, ...shot("yakin", [BX0 + 0.6, 0, -2.0], { lookDy: -0.2, side: -0.14, scale: 1.5, push: 0.4 }) }]);
      dof = dof_("yakin", [BX0 + 0.4, 1.1, -2.3]);
      FX.push({ kind: "question", pos: [BX0 + 1.0, 2.4, -1.9], size: 0.35, t: t / 30 });
      overlay = titleCard(1 - X.span(f, 38, 46));
      break;
    }
    case "anten": {
      light = "night";
      const press = f >= 140;
      A.push({ id: "tahsin", pos: [AX + 1.1, 0, AZ + 0.9], st: st(2, { face: press ? "grin" : "determined", arms: f < 100 ? "up" : "reach", lean: f < 100 ? 0 : 0.2, look: -0.7, headTilt: f < 100 ? -12 : 0 }) });
      cam = E.camAt(f, [{ f: 46, ...shot("orta", [AX + 0.6, 0, AZ + 0.7], { side: 0.15, lookDy: 0.9, scale: 1.1 }) }, { f: 119, ...shot("orta", [AX + 0.6, 0, AZ + 0.7], { side: 0.2, lookDy: 1.1, scale: 1.1, push: 0.25 }) }]);
      if (f < 112) overlay = tag("Tuhaf Tahsin", "meraklı mucit, gece gece anten kuruyor", "#8a5ac8");
      if (f % 20 < 6) FX.push({ kind: "sparkle", pos: [AX, 3.9, AZ], size: 0.35, t: (f % 20) / 6 });
      dof = dof_("orta", [AX + 0.6, 1.4, AZ + 0.7]);
      break;
    }
    case "dalga": {
      light = "night";
      const press = f < 160;
      A.push({ id: "tahsin", pos: [AX + 1.1, 0, AZ + 0.9], st: st(2, { face: press ? "determined" : "laugh", arms: press ? "reach" : "cheer", lean: press ? 0.2 : 0, look: -0.6 }) });
      cam = E.camAt(f, [{ f: 120, ...shot("genis", [0.6, 0, -1.2], { side: -0.05, dy: 0.8, lookDy: 1.6 }) }, { f: 200, ...shot("genis", [0.6, 0, -1.2], { side: -0.1, dy: 0.8, lookDy: 1.9, push: 0.3 }) }]);
      if (f >= 148 && f < 168) FX.push({ kind: "burst", pos: [AX + 0.4, 1.0, AZ + 0.6], size: 0.35, t: (f - 148) / 20, opt: { text: "KLİK!", size: 44 } });
      overlay = banner("ALARMLAR: SESSİZ", X.span(f, 156, 166) * (1 - X.span(f, 190, 199)), "#8a5ac8");
      dof = dof_("genis", [0.6, 1.4, -1.2]);
      break;
    }
    case "sabah": {
      light = "interior";
      A.push({ id: "tahsin", pos: [BX0 - 0.55, 0.72, -1.5], roll: -Math.PI / 2, yaw: 0, st: st(3, { face: "sleep", arms: "hang", blink: 1 }) });
      cam = E.camAt(f, [{ f: 201, ...shot("orta", [BX0 - 1.6, 0, -1.8], { side: 0.04, lookDy: -0.2, scale: 1.15 }) }, { f: 268, ...shot("orta", [BX0 - 1.6, 0, -1.8], { side: 0.08, lookDy: -0.2, scale: 1.15, push: 0.3 }) }]);
      FX.push({ kind: "zzz", pos: [BX0 - 2.3, 1.6, -1.5], size: 0.4, t: (t % 30) / 30 });
      if (t > 8) FX.push({ kind: "cross", pos: [BX0 + 0.1, 1.75, -2.5], size: 0.28, t: 1 });
      overlay = banner("07:00 · ZİL YOK", X.span(f, 204, 214) * (1 - X.span(f, 258, 266)), "#2f5fb0");
      dof = dof_("orta", [BX0 - 0.6, 0.9, -2.2]);
      break;
    }
    case "servis": {
      light = "day";
      A.push({ id: "bulent", pos: [VX - 1.5, 0.45, VZ + 0.45], st: st(11, { face: "sleep", arms: "hang", legs: "sit", blink: 1, headTilt: 14 + 4 * Math.sin(f / 8) }) });
      cam = E.camAt(f, [{ f: 269, ...shot("orta", [VX - 1.2, 0, VZ + 0.4], { side: -0.15, dy: 0.5, lookDy: 0.7, scale: 1.15 }) }, { f: 355, ...shot("orta", [VX - 1.2, 0, VZ + 0.4], { side: -0.2, dy: 0.5, lookDy: 0.75, scale: 1.15, push: 0.3 }) }]);
      FX.push({ kind: "zzz", pos: [VX - 1.2, 2.3, VZ + 0.5], size: 0.45, t: (t % 30) / 30 });
      if (f < 348) overlay = tag("Servis Şoförü Bülent Abi", "22 yıldır hiç geç kalmadı", "#f6a82c");
      dof = dof_("orta", [VX - 1.4, 1.3, VZ + 0.4]);
      break;
    }
    case "durak": {
      light = "day";
      const yawn = (k) => (Math.sin(f / 14 + k) > 0.4 ? "sleep" : "sad");
      A.push({ id: "mert", pos: [DX - 0.4, 0, DZ + 1.5], st: st(13, { face: yawn(0), arms: "hold", prop: { kind: "bag", hand: "r" }, lean: 0.1 }) });
      A.push({ id: "kiz", pos: [DX + 0.5, 0, DZ + 1.2], st: st(14, { face: yawn(2), arms: "facepalm" }) });
      A.push({ id: "cocuk", pos: [DX - 1.4, 0, DZ + 1.1], st: st(15, { face: yawn(4), arms: "hang", headTilt: 12 }) });
      cam = E.camAt(f, [{ f: 356, ...shot("orta", [DX - 0.5, 0, DZ + 1.2], { side: -0.25, lookDy: 0.1, scale: 1.0 }) }, { f: 428, ...shot("orta", [DX - 0.5, 0, DZ + 1.2], { side: -0.3, lookDy: 0.15, scale: 1.0, push: 0.3 }) }]);
      if (f < 420) overlay = tag("Mert", "pijamalı ama çantası hazır", "#7ab8e8");
      FX.push({ kind: "zzz", pos: [DX - 1.4, 1.9, DZ + 1.1], size: 0.3, t: (t % 30) / 30 });
      dof = dof_("orta", [DX - 0.5, 1.0, DZ + 1.2]);
      break;
    }
    case "ogretmen": {
      light = "day";
      const x = 1.0 + 0.07 * t;
      A.push({ id: "sevgi", pos: [x, 0, 2.5], yaw: 0, st: st(16, { face: "scared", arms: "up", legs: "run", phase: (f / 6) % 1, sweat: true, lean: 0.2 }) });
      cam = E.camAt(f, [{ f: 429, ...shot("orta", [2.6, 0, 2.5], { side: -0.05, dy: 0.4, lookDy: 0.6, scale: 1.3 }) }, { f: 491, ...shot("orta", [4.6, 0, 2.5], { side: 0.05, dy: 0.4, lookDy: 0.6, scale: 1.3, push: 0.1 }) }]);
      if (t % 10 < 5) FX.push({ kind: "dust", pos: [x - 0.6, 0.2, 2.5], size: 0.35, t: (t % 10) / 5 });
      FX.push({ kind: "lines", pos: [x - 0.8, 1.1, 2.5], size: 0.35, t: (t % 12) / 12 });
      if (f < 485) overlay = tag("Sevgi Öğretmen", "terlikle 100 metre rekoru", "#c84a8a");
      dof = dof_("orta", [x, 1.0, 2.5]);
      break;
    }
    case "horoz": {
      light = "day";
      cam = E.camAt(f, [{ f: 492, ...shot("orta", [KX + 0.4, 0, KZ], { side: 0.1, lookDy: 0.2, scale: 0.9 }) }, { f: 549, ...shot("orta", [KX + 0.4, 0, KZ], { side: 0.16, lookDy: 0.2, scale: 0.9, push: 0.3 }) }]);
      for (let i = 0; i < 3; i++) FX.push({ kind: "zzz", pos: [KX - 0.4 + i * 1.0, 2.0, KZ], size: 0.3, t: ((t + i * 10) % 30) / 30 });
      overlay = banner("HOROZLAR BİLE!", X.span(f, 496, 506) * (1 - X.span(f, 538, 547)), "#c4602e");
      dof = dof_("orta", [KX + 0.4, 1.3, KZ]);
      break;
    }
    case "uyandi": {
      light = "day";
      const jump = (k) => Math.max(0, 0.35 * Math.sin(X.span(f, 556 + k * 2, 572 + k * 2) * Math.PI));
      const pp = [["bulent", [-2.4, 0, 1.0], 11], ["sevgi", [-1.0, 0, 0.5], 16], ["mert", [0.3, 0, 1.6], 13], ["amca", [1.5, 0, 0.6], 17], ["teyze", [2.7, 0, 1.0], 18]];
      pp.forEach(([id, p, s], i) => A.push({ id, pos: [p[0], jump(i), p[2]], st: st(s, { face: f < 556 ? "sleep" : "shock", arms: f < 556 ? "hang" : "up", blink: f < 556 ? 1 : E.blink(f, s), sweat: f >= 560 }) }));
      cam = E.camAt(f, [{ f: 550, ...shot("genis", [0.2, 0, 0.9], { side: 0.06, dy: 0.4, lookDy: 0.5 }) }, { f: 612, ...shot("genis", [0.2, 0, 0.9], { side: 0.1, dy: 0.4, lookDy: 0.5, push: 0.35 }) }]);
      if (f >= 556) pp.forEach(([, p], i) => FX.push({ kind: "exclaim", pos: [p[0], 2.3, p[2]], size: 0.3, t: Math.min(1, (f - 556) / 10) }));
      overlay = banner("SAAT 12:00!", X.span(f, 558, 568) * (1 - X.span(f, 602, 611)), "#e8322e");
      dof = dof_("genis", [0.2, 1.1, 0.9]);
      break;
    }
    case "telas": {
      light = "day";
      const run = [["bulent", -3 + 0.12 * t, 1.4, 0, 11], ["sevgi", 3 - 0.13 * t, 0.6, Math.PI, 16], ["mert", -2 + 0.15 * t, 2.2, 0, 13], ["teyze", 2.4 - 0.1 * t, 1.8, Math.PI, 18], ["amca", -0.5 + 0.09 * t, 0.2, 0, 17]];
      run.forEach(([id, x, z, , s], i) => A.push({ id, pos: [x, 0, z], flip: i % 2 === 1, st: st(s, { face: i % 2 ? "scared" : "shock", arms: i === 2 ? "hold" : "up", legs: "run", phase: (f / 6 + i * 0.3) % 1, sweat: true, lean: 0.2, prop: i === 2 ? { kind: "bag", hand: "r" } : undefined }) }));
      cam = E.camAt(f, [{ f: 613, ...shot("genis", [0.2, 0, 1.2], { side: -0.08, dy: 0.5, lookDy: 0.4 }) }, { f: 655, ...shot("genis", [0.2, 0, 1.2], { side: -0.12, dy: 0.5, lookDy: 0.4, push: 0.3 }) }]);
      if (t % 8 < 4) FX.push({ kind: "dust", pos: [0.2, 0.2, 1.3], size: 0.5, t: (t % 8) / 4 });
      dof = dof_("genis", [0.2, 1.0, 1.2]);
      break;
    }
    case "kapat": {
      light = "day";
      const press = f >= 676 && f < 690;
      A.push({ id: "tahsin", pos: [AX + 1.1, 0, AZ + 0.9], st: st(5, { face: f < 690 ? "nervous" : "happy", arms: press ? "reach" : f < 690 ? "point" : "cheer", sweat: f < 690, lean: press ? 0.2 : 0, look: -0.7 }) });
      cam = E.camAt(f, [{ f: 656, ...shot("orta", [AX + 0.7, 0, AZ + 0.8], { side: 0.2, lookDy: 0.4 }) }, { f: 704, ...shot("orta", [AX + 0.7, 0, AZ + 0.8], { side: 0.25, lookDy: 0.5, push: 0.3 }) }]);
      if (f >= 684 && f < 700) FX.push({ kind: "burst", pos: [AX + 0.4, 1.0, AZ + 0.6], size: 0.35, t: (f - 684) / 16, opt: { text: "KLİK!", size: 44 } });
      dof = dof_("orta", [AX + 0.7, 1.2, AZ + 0.8]);
      break;
    }
    case "alarm": {
      light = "day";
      const sk = E.shake(f, 712, 0.1, 50);
      const pp = [["bulent", [-2.2, 0, 1.2], 11], ["sevgi", [-0.8, 0, 0.6], 16], ["tahsin", [0.4, 0, 1.6], 6], ["mert", [1.6, 0, 1.0], 13], ["teyze", [2.8, 0, 0.6], 18]];
      pp.forEach(([id, p, s], i) => A.push({ id, pos: p, st: st(s, { face: i === 2 ? "nervous" : "scared", arms: i === 2 ? "shrug" : "facepalm", sweat: true, bob: 0.03 * Math.sin(f * 1.5 + i) }) }));
      const c = shot("genis", [0.3, 0, 0.8], { side: 0.04, dy: 0.6, lookDy: 1.2 });
      cam = E.camAt(f, [{ f: 705, ...c }, { f: 781, ...shot("genis", [0.3, 0, 0.8], { side: 0.08, dy: 0.6, lookDy: 1.2, push: 0.25 }) }]);
      cam.pos = [cam.pos[0] + sk[0], cam.pos[1] + sk[1], cam.pos[2]];
      const spots = [[-3.4, 4.4, -5.4], [1.6, 5.6, -5.4], [7.2, 4.0, -5.4], [-6.0, 2.6, -3.0], [4.6, 2.8, 0.2]];
      if (f >= 712) spots.forEach((p, i) => FX.push({ kind: "burst", pos: p, size: 0.75, t: ((f - 712 + i * 5) % 20) / 20, opt: { text: "DIRRN!", size: 48 } }));
      overlay = banner("HEPSİ AYNI ANDA!", X.span(f, 714, 724) * (1 - X.span(f, 770, 779)), "#e8322e");
      dof = dof_("genis", [0.3, 1.2, 0.8]);
      break;
    }
    case "fact": case "fact2": {
      light = "interior";
      const two = sh.name === "fact2";
      A.push({ id: "tahsin", pos: [RX - 0.6, 0, -1.4], st: st(20, { face: two ? "wow" : "happy", arms: two ? "point" : "present", prop: two ? undefined : { kind: "magnifier", hand: "l" }, look: 0.6 }) });
      cam = two ? E.camAt(f, [{ f: 870, ...shot("orta", [RX - 0.3, 0, -1.8], { side: 0.15, lookDy: 0.7 }) }, { f: 980, ...shot("orta", [RX - 0.3, 0, -1.8], { side: 0.2, lookDy: 0.7, push: 0.4 }) }])
        : E.camAt(f, [{ f: 782, ...shot("genis", [RX + 0.3, 0, -1.6], { side: 0.12, lookDy: 0.75, scale: 0.8 }) }, { f: 869, ...shot("genis", [RX + 0.3, 0, -1.6], { side: 0.18, lookDy: 0.75, scale: 0.75 }) }]);
      const show = X.span(f, 784, 795);
      if (show > 0) overlay = (g, w, h) => { g.save(); g.globalAlpha = show; card([["GERÇEKTE", 54, ACC, 80], ["1787'de yapılan", 70, "#fbf5ea", 180], ["bir çalar saat", 70, "#fbf5ea", 270], ["yalnızca sabah 4'te", 76, ACC, 370], ["çalıyordu", 70, "#fbf5ea", 460]], 240, 540)(g, w, h); g.restore(); };
      dof = dof_(two ? "orta" : "genis", [RX + 0.3, 1.2, -1.6]);
      break;
    }
    case "end": {
      light = "golden";
      A.push({ id: "tahsin", pos: [AX + 1.2, 0, AZ + 1.2], st: st(21, { face: "nervous", arms: "shrug", sweat: true, look: 0.3 }) });
      cam = E.camAt(f, [{ f: 981, ...shot("orta", [AX + 1.2, 0, AZ + 1.2], { lookDy: 0.45, side: 0.12, scale: 1.1 }) }, { f: 1029, ...shot("orta", [AX + 1.2, 0, AZ + 1.2], { lookDy: 0.5, side: 0.12, scale: 1.1, push: 0.9 }) }]);
      FX.push({ kind: "question", pos: [AX + 0.8, 2.7, AZ + 1.2], size: 0.5, t: t / 30 });
      const a = X.span(f, 983, 992);
      overlay = (g, w, h) => { g.save(); g.globalAlpha = a; card([["Peki sen olsan", 80, "#fbf5ea", 95], ["ne yapardın?", 92, ACC, 200]], 210, 290)(g, w, h); g.restore(); };
      dof = dof_("orta", [AX + 1.2, 1.3, AZ + 1.2]);
      break;
    }
    case "yarin": case "yarin2": {
      light = "interior";
      const jump = 0.12 * Math.abs(Math.sin(f / 6));
      A.push({ id: "tahsin", pos: [RX - 0.3, jump, -1.3], st: st(22, { face: f < 1050 ? "wow" : "laugh", arms: f < 1120 ? "wave" : "cheer", look: 0.3 }) });
      cam = sh.name === "yarin" ? E.camAt(f, [{ f: 1030, ...shot("orta", [RX + 0.3, 0, -1.4], { lookDy: 1.0 }) }, { f: 1089, ...shot("orta", [RX + 0.3, 0, -1.4], { lookDy: 1.0, push: 0.3 }) }])
        : E.camAt(f, [{ f: 1090, ...shot("orta", [RX + 0.2, 0, -1.4], { lookDy: 1.0, side: -0.12, push: 0.3 }) }, { f: END, ...shot("orta", [RX + 0.2, 0, -1.4], { lookDy: 1.0, side: -0.16, push: 0.5 }) }]);
      FX.push({ kind: "stars", pos: [RX + 0.3, 2.6, -1.3], size: 0.45, t: (t % 24) / 24 });
      const a = X.span(f, 1030, 1038), b = X.span(f, 1040, 1050), c = X.span(f, 1094, 1104);
      overlay = (g, w, h) => {
        const k = w / 1080; g.save(); g.globalAlpha = a;
        card([], 180, 560, "#e8562e")(g, w, h);
        g.textAlign = "center"; g.textBaseline = "middle";
        g.font = font(150 * k); g.fillStyle = "#ffc46a"; g.fillText("YARIN", w / 2, (180 + 130) * k);
        g.globalAlpha = a * b; g.font = font(78 * k); g.fillStyle = "#fbf5ea"; g.fillText("Ya pazartesi hiç", w / 2, (180 + 270) * k);
        g.fillText("gelmeseydi?", w / 2, (180 + 360) * k);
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
