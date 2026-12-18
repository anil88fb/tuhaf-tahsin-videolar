// Tuhaf Tahsin #26 · Çay nasıl demlenir? · "Doğrusu / Tahsin'cesi" formatı
// Kare 0..END-1: aktif sahne (tam kare). END..END+3: alt panelin bekleme kareleri. Bölünmüş ekran compose.py'de.
import { TAHSIN } from "./tahsin.js";
export const END = 1008;
export const meta = { fps: 30, frames: END + 4, captions: false };

export const SEG = { hook: [0, 38], g1: [38, 120], b1: [120, 224], g2: [224, 296], b2: [296, 390], g3: [390, 478], b3: [478, 580],
  g4: [580, 662], b4: [662, 752], stuck: [752, 824], ask: [824, 905], next: [905, END] };
const XS = { hook: -30, stuck: -60, ask: -90, next: -120, g1: 0, g2: 30, g3: 60, g4: 90, b1: 200, b2: 230, b3: 260, b4: 290 };

const NERMIN = { skin: "#ffffff", shirt: "#e8a23a", dress: "#2f8a9a", shoes: "#2b2633", hair: "bun", hairCol: "#8a8a92", glasses: true, seed: 5 };
const KOMSU = { skin: "#ffffff", shirt: "#c4302e", pants: "#3a3a44", shoes: "#1d1622", hair: "short", hairCol: "#1d1622", moustache: "#1d1622", build: "stout", seed: 6 };
const COCUK = { skin: "#ffffff", shirt: "#3f8ad0", pants: "#f6c64a", shoes: "#ffffff", hair: "short", hairCol: "#6b3a1a", build: "kid", seed: 7 };
let R = {};
const TEA = "#a8380f";

export function build(E) {
  const { S, T } = E;
  E.ground(T.planks("#a8764a"), 40, 1);
  const good = T.wallpaper("#d8f0d0", "#c4e6ba", "stripe"), bad = T.wallpaper("#ffd9c2", "#ffc4a4", "stripe"), mid = T.wallpaper("#cfe0ff", "#bdd2fa", "dots");
  for (const [k, x] of Object.entries(XS)) {
    S.room({ x, w: 10, d: 7, h: k.length === 2 ? 4.6 : 8, wall: k[0] === "g" && k.length === 2 ? good : k[0] === "b" && k.length === 2 ? bad : mid, floor: T.planks("#b98a5a"), floorRep: 0.4, door: false, window: false });
    S.rug(x, -1.0, 4.2, 2.6, "#c4553f");
    S.frame(x - 2.0, 2.6, -3.4, { w: 0.9, h: 0.7, kind: "landscape" });
  }
  const M = (c, o) => E.mat(c, o);
  const grp = (x, y = 0, z = -0.8) => E.group(null, [x, y, z]);
  const table = (x, w = 2.2) => { const g = grp(x); E.box(w, 0.08, 0.9, M("#8a5a36"), [0, 0.78, 0], { parent: g }); for (const dx of [-w / 2 + 0.1, w / 2 - 0.1]) E.box(0.08, 0.76, 0.7, M("#6e4528"), [dx, 0.38, 0], { parent: g }); return g; };
  const pot = (parent, x, y, z = 0, sc = 1) => { const g = E.group(parent, [x, y, z]); g.scale.set(sc, sc, sc);
    E.sphere(0.26, M("#c4302e"), [0, 0.26, 0], { parent: g, seg: 20, scale: [1.1, 0.9, 1] }); E.sphere(0.17, M("#c4302e"), [0, 0.52, 0], { parent: g, seg: 16, scale: [1.1, 0.8, 1] });
    E.sphere(0.04, M("#f6c64a"), [0, 0.68, 0], { parent: g, seg: 8 }); E.cyl(0.02, 0.045, 0.26, M("#c4302e"), [0.3, 0.33, 0], { parent: g, rot: [0, 0, -0.9], seg: 8 });
    E.box(0.05, 0.3, 0.1, M("#8a2018"), [-0.3, 0.34, 0], { parent: g }); return g; };
  const glass = (parent, x, y, z = 0, sc = 1, fill = TEA, h = 0.17) => { const g = E.group(parent, [x, y, z]); g.scale.set(sc, sc, sc);
    E.cyl(0.075, 0.05, 0.19, M("#e8f4ff", { transparent: true, opacity: 0.4 }), [0, 0.1, 0], { parent: g, seg: 14 }).castShadow = false;
    const t = E.cyl(0.068, 0.05, h, M(fill), [0, 0.02 + h / 2, 0], { parent: g, seg: 14 }); E.cyl(0.1, 0.1, 0.01, M("#c4302e"), [0, 0.005, 0], { parent: g, seg: 14 }); g.tea = t; return g; };
  const fish = (parent, x, y, z, c = "#f08a2a") => { const g = E.group(parent, [x, y, z]);
    E.sphere(0.2, M(c), [0, 0, 0], { parent: g, seg: 14, scale: [1.5, 0.85, 0.55] }); E.box(0.16, 0.2, 0.04, M(c), [-0.34, 0, 0], { parent: g, rot: [0, 0, 0.5] });
    E.sphere(0.035, M("#1d1622"), [0.2, 0.05, 0.1], { parent: g, seg: 6 }); return g; };
  R.fish = [];

  // hook: masa, demlik, buharlı bardak
  let g = table(XS.hook + 0.5); pot(g, -0.4, 0.82, 0, 1.3); glass(g, 0.5, 0.82, 0.1, 1.6);

  // g1: sıcak su ile çalkala
  g = table(XS.g1 + 0.5); R.g1pot = pot(g, 0.1, 0.82, 0, 1.4);
  R.kettle = E.group(null, [XS.g1 + 0.1, 1.95, -0.6]); E.cyl(0.2, 0.24, 0.34, M("#9aa4b0"), [0, 0, 0], { parent: R.kettle, seg: 16 }); E.cyl(0.04, 0.07, 0.3, M("#9aa4b0"), [-0.26, 0.05, 0], { parent: R.kettle, rot: [0, 0, 0.9], seg: 8 }); E.box(0.05, 0.36, 0.08, M("#2b2633"), [0.26, 0.05, 0], { parent: R.kettle });
  R.stream = E.cyl(0.03, 0.03, 0.8, M("#7fc8ff", { transparent: true, opacity: 0.8 }), [XS.g1 - 0.55, 1.45, -0.6]); R.stream.castShadow = false;
  R.g1sign = E.label(T.sign("SICAK SU", { bg: "#2f8a4a", fg: "#ffffff", size: 130 }), 1.0, 0.3, [XS.g1 + 0.9, 2.9, -1.4]);

  // b1: havuzda demlik, balıklar
  g = grp(XS.b1 + 0.3, 0, -0.9); E.box(2.8, 0.25, 1.4, M("#2a7fb8"), [0, 0.12, 0], { parent: g }); E.box(2.5, 0.02, 1.15, M("#6cc4f0", { transparent: true, opacity: 0.8 }), [0, 0.26, 0], { parent: g });
  R.b1pot = pot(g, -0.4, 0.28, 0, 1.2);
  R.b1fish = [0, 1, 2].map((i) => fish(g, 0.3 + i * 0.4, 0.5, 0.1 * i, ["#f08a2a", "#f6c64a", "#e8562e"][i])); R.b1fish.forEach((m) => R.fish.push(m));

  // g2: 15 dakika
  g = table(XS.g2 + 0.5); pot(g, 0.1, 0.82, 0, 1.4);
  R.clock = E.group(null, [XS.g2 + 0.5, 3.0, -1.4]); E.cyl(0.55, 0.55, 0.08, M("#ffffff"), [0, 0, 0], { parent: R.clock, seg: 28, rot: [Math.PI / 2, 0, 0] });
  R.hand = E.box(0.05, 0.4, 0.04, M("#c4302e"), [0, 0.18, 0.06], { parent: R.clock }); R.hand.geometry.translate(0, 0.2, 0); R.hand.position.set(0, 0, 0.06);
  E.label(T.sign("15 DK", { bg: "#2f8a4a", fg: "#ffffff", size: 150 }), 0.9, 0.3, [XS.g2 + 0.5, 2.25, -1.4]);

  // b2: battaniye, ninni
  g = table(XS.b2 + 0.5); pot(g, 0.0, 0.82, 0, 1.4);
  R.blanket = E.box(0.9, 0.7, 0.8, M("#5a8ad8"), [0, 1.2, 0], { parent: g }); R.blanket.visible = false;
  R.cal = E.label(T.sign("7 GÜN", { bg: "#c4302e", fg: "#ffffff", size: 150 }), 0.95, 0.32, [XS.b2 + 1.0, 2.7, -1.4]);
  R.zzz = E.label(T.sign("Z z z", { bg: "#ffffff", fg: "#3f6fb5", size: 150 }), 0.7, 0.3, [XS.b2 + 0.7, 2.2, -0.2]);

  // g3: bardak 2/3 dem
  g = table(XS.g3 + 0.5); R.g3g = E.group(g, [0.1, 0.82, 0]); R.g3g.scale.set(3.2, 3.2, 3.2);
  E.cyl(0.075, 0.05, 0.19, M("#e8f4ff", { transparent: true, opacity: 0.4 }), [0, 0.1, 0], { parent: R.g3g, seg: 14 }).castShadow = false;
  R.g3dem = E.cyl(0.068, 0.052, 0.12, M(TEA), [0, 0.07, 0], { parent: R.g3g, seg: 14 });
  R.g3su = E.cyl(0.07, 0.066, 0.055, M("#f2d6a0"), [0, 0.19, 0], { parent: R.g3g, seg: 14 }); R.g3su.position.y = 0.155;
  R.g3sign = E.label(T.sign("⅔ DEM  ⅓ SU", { bg: "#2f8a4a", fg: "#ffffff", size: 120 }), 1.3, 0.3, [XS.g3 + 0.8, 2.9, -1.4]);

  // b3: kova çay
  g = grp(XS.b3 + 0.1, 0, -0.9); R.bucket = E.group(g, [0, 0, 0]);
  E.cyl(0.55, 0.42, 0.85, M("#8a96a6"), [0, 0.42, 0], { parent: R.bucket, seg: 22 }); E.cyl(0.5, 0.5, 0.04, M(TEA), [0, 0.82, 0], { parent: R.bucket, seg: 22 });
  E.box(0.05, 0.05, 0.9, M("#5a5a66"), [0, 1.0, 0], { parent: R.bucket, rot: [0, 0, 0] });
  R.b3gl = [0, 1, 2].map((i) => glass(g, -0.25 + i * 0.3, 0.0, 0.85, 1.4));

  // g4: yudum yudum
  g = table(XS.g4 + 0.5); glass(g, 0.15, 0.82, 0.1, 2.6);
  R.g4sign = E.label(T.sign("YUDUM YUDUM", { bg: "#2f8a4a", fg: "#ffffff", size: 120 }), 1.3, 0.3, [XS.g4 + 0.9, 2.9, -1.4]);

  // b4: buz dağı
  g = grp(XS.b4 + 0.55, 0, -0.9); R.b4g = E.group(g, [0, 0, 0]); R.b4g.scale.set(2.6, 2.6, 2.6);
  E.cyl(0.19, 0.15, 0.55, M("#e8f4ff", { transparent: true, opacity: 0.4 }), [0, 0.28, 0], { parent: R.b4g, seg: 16 }).castShadow = false;
  R.b4tea = E.cyl(0.18, 0.15, 0.4, M(TEA), [0, 0.22, 0], { parent: R.b4g, seg: 16 });
  R.berg = E.group(g, [0, 3.2, 0]); E.cyl(0.02, 0.5, 1.1, M("#d8f0ff"), [0, 0.55, 0], { parent: R.berg, seg: 7 }); E.cyl(0.02, 0.3, 0.7, M("#b8e0ff"), [0.45, 0.35, 0.1], { parent: R.berg, seg: 6 });
  R.frost = E.cyl(0.19, 0.16, 0.42, M("#cfeaff"), [0, 0.23, 0], { parent: R.b4g, seg: 16 });

  // stuck: boş demlik, içen balıklar
  g = table(XS.stuck + 0.5, 1.6); R.spot = pot(g, -0.4, 0.82, 0, 0.9); R.spot.rotation.z = 0.5;
  R.sfish = [0, 1, 2].map((i) => { const f = fish(g, -0.05 + i * 0.42, 1.05, 0.1, ["#f08a2a", "#f6c64a", "#e8562e"][i]); glass(f, 0.28, -0.1, 0.12, 0.6, "#f2d6a0", 0.02); f.scale.set(0.75, 0.75, 0.75); R.fish.push(f); return f; });

  // ask / next
  g = table(XS.ask + 0.05, 1.1); pot(g, 0.0, 0.82, 0, 1.3);
  g = grp(XS.next + 0.8, 0, -0.9); E.box(0.95, 0.5, 0.7, M("#c8a06a"), [0, 0.25, 0], { parent: g });
  [["#e8562e", -0.2], ["#ffffff", 0.0], ["#3f8a6a", 0.2]].forEach(([c, dx], i) => E.box(0.4, 0.14, 0.5, M(c), [dx, 0.55 + i * 0.1, 0], { parent: g, rot: [0, i * 0.4, 0.1] }));

  E.actor("tahsin", TAHSIN); E.actor("nermin", NERMIN); E.actor("komsu", KOMSU); E.actor("cocuk", COCUK);
}

export function frame(f, E) {
  const X = E.X, A = [], FX = [];
  let key = null, f0 = 0, f1 = END, wait = false;
  if (f >= END) { wait = true; key = "b" + (f - END + 1); f0 = SEG[key][0]; f1 = SEG[key][1]; }
  else for (const [k, [a, b]] of Object.entries(SEG)) if (f >= a && f < b) { key = k; f0 = a; f1 = b; }
  const t = wait ? 0 : f - f0, dur = f1 - f0, p = t / dur, x = XS[key];
  const st = (seed, o = {}) => ({ blink: wait ? 0 : E.blink(f, seed), ...(wait ? {} : E.idle(f, seed)), ...o });
  const nerm = (o, dx = -0.9) => A.push({ id: "nermin", pos: [x + dx, 0, -0.6], st: st(5, { look: 0.8, ...o }) });
  const tah = (o, dx = -0.9) => A.push({ id: "tahsin", pos: [x + dx, 0, -0.6], st: st(1, { look: 0.8, ...o }) });
  const hand = (a, b, n = 16) => (Math.floor(f / (n / 2)) % 2 ? a : b);
  let shake = 0;
  [R.kettle, R.stream, R.g1sign, R.blanket, R.cal, R.zzz, R.g3sign, R.g4sign, R.berg, R.frost, R.b4tea, ...R.b1fish, ...R.sfish, ...R.b3gl].forEach((m) => { m.visible = false; });
  R.hand.rotation.z = 0; R.bucket.visible = false; R.g3dem.visible = true; R.g3su.visible = false; R.b4tea.visible = true; R.b4g.visible = true; R.spot.visible = true;

  if (wait) tah({ face: "think", arms: "chin" }, key === "b4" ? -1.0 : -0.9);
  else switch (key) {
    case "hook":
      A.push({ id: "tahsin", pos: [x - 0.9, 0, -0.6], st: st(1, { face: "wow", arms: hand("up", "present", 14), look: 0.7 }) });
      FX.push({ kind: "puff", pos: [x + 0.95, 1.9, -0.7], size: 0.3, t: (t % 24) / 24 });
      break;
    case "g1": {
      const q = X.smooth(X.span(t, 8, 22)), pour = t >= 26 && t < 62;
      R.kettle.visible = t >= 6 && t < 70; R.kettle.position.set(XS.g1 - 0.15 + 0.2 * (1 - q), 1.95 + 0.5 * (1 - q), -0.6); R.kettle.rotation.z = pour ? 0.55 : 0.1 * (1 - q);
      R.stream.visible = pour; R.g1sign.visible = t >= 40;
      if (t >= 30 && t < 70) FX.push({ kind: "puff", pos: [XS.g1 + 0.6, 1.9, -0.7], size: 0.3, t: (t % 22) / 22 });
      nerm({ face: "happy", arms: t < 26 ? "reach" : "present" });
      break;
    }
    case "b1": {
      const q = X.span(t, 14, 30);
      R.b1pot.position.y = 0.28 + 1.4 * (1 - q * q); R.b1pot.rotation.z = 0.2 * Math.sin(t / 3) * (1 - q);
      R.b1fish.forEach((m, i) => { const s = t - 34 - i * 8; m.visible = s >= 0; m.position.y = 0.45 + 0.35 * Math.abs(Math.sin(s / 6 + i)); m.rotation.z = 0.4 * Math.sin(s / 6 + i); });
      tah({ face: t < 34 ? "grin" : t < 70 ? "shock" : "nervous", arms: t < 30 ? "reach" : t < 70 ? "up" : "shrug", sweat: t >= 70 }, -1.0);
      if (t >= 28 && t < 46) FX.push({ kind: "burst", pos: [XS.b1 - 0.1, 0.7, -0.3], size: 0.35, t: (t - 28) / 18, opt: { text: "ŞIP!", size: 60 } });
      if (t >= 70) FX.push({ kind: "stars", pos: [XS.b1 + 0.9, 1.7, -0.6], size: 0.4, t: (t % 20) / 20 });
      shake = 28;
      break;
    }
    case "g2":
      R.hand.rotation.z = -6.28 * X.span(t, 6, 64);
      FX.push({ kind: "puff", pos: [x + 0.6, 1.9, -0.7], size: 0.3, t: (t % 24) / 24 });
      nerm({ face: "smug", arms: hand("point", "present", 20) });
      break;
    case "b2": {
      const q = X.smooth(X.span(t, 14, 28));
      R.blanket.visible = t >= 14; R.blanket.scale.set(0.3 + 0.7 * q, 0.3 + 0.7 * q, 0.3 + 0.7 * q);
      R.cal.visible = t >= 36; R.zzz.visible = t >= 52; R.zzz.position.y = 2.2 + 0.1 * Math.sin(t / 5);
      tah({ face: t < 14 ? "grin" : t < 52 ? "smug" : "happy", arms: t < 14 ? "reach" : t < 52 ? "present" : hand("hold", "present", 24) });
      if (t >= 52) FX.push({ kind: "stars", pos: [x + 0.3, 2.3, -0.6], size: 0.4, t: (t % 24) / 24 });
      break;
    }
    case "g3": {
      const a = X.span(t, 10, 34), b = X.span(t, 40, 56);
      R.g3dem.scale.y = 0.2 + 0.8 * a; R.g3dem.position.y = 0.01 + 0.06 * (0.2 + 0.8 * a) * 1.0 + 0.0;
      R.g3su.visible = t >= 40; R.g3su.scale.y = b || 0.01; R.g3su.position.y = 0.13 + 0.03 * b;
      R.g3sign.visible = t >= 52;
      nerm({ face: "happy", arms: t < 56 ? "reach" : "present" });
      break;
    }
    case "b3": {
      const q = X.span(t, 8, 22);
      R.bucket.visible = true; R.bucket.position.y = 2.4 * (1 - q * q);
      R.b3gl.forEach((m, i) => { m.visible = t >= 36 + i * 8; });
      const w = X.smooth(X.span(t, 26, 46));
      A.push({ id: "tahsin", pos: [XS.b3 - 1.05, 0, -0.6], st: st(1, { face: t < 36 ? "determined" : "laugh", arms: t < 36 ? "up" : "cheer", look: 0.8, sweat: t < 36 }) });
      A.push({ id: "komsu", pos: [XS.b3 + 1.4 + 1.6 * (1 - w), 0, -0.55], st: st(6, { face: "happy", arms: "wave", legs: w < 1 ? "walk" : "stand", phase: (f / 14) % 1, look: -0.5 }) });
      A.push({ id: "cocuk", pos: [XS.b3 + 0.95 + 2.6 * (1 - w), 0, -0.2], st: st(7, { face: "wow", arms: "wave", legs: w < 1 ? "walk" : "stand", phase: (f / 12) % 1, look: -0.5 }) });
      shake = 14;
      if (t >= 14 && t < 30) FX.push({ kind: "burst", pos: [XS.b3 + 0.1, 0.5, -0.3], size: 0.35, t: (t - 14) / 16, opt: { text: "GÜM!", size: 60 } });
      break;
    }
    case "g4":
      R.g4sign.visible = t >= 30;
      if (t >= 6) FX.push({ kind: "puff", pos: [x + 0.65, 1.7, -0.7], size: 0.3, t: (t % 26) / 26 });
      nerm({ face: t < 30 ? "happy" : "smug", arms: t < 30 ? "hold" : hand("hold", "present", 28) });
      break;
    case "b4": {
      const q = X.span(t, 8, 26);
      R.berg.visible = t < 30; R.berg.position.y = 3.2 - 2.3 * q * q;
      R.frost.visible = t >= 30; R.b4tea.visible = t < 30;
      R.b4g.rotation.z = 0.04 * Math.sin(t * 1.6) * X.span(t, 30, 60);
      tah({ face: t < 30 ? "sly" : t < 62 ? "shock" : "nervous", arms: t < 26 ? "reach" : t < 62 ? "up" : "shrug", sweat: t >= 62 }, -1.0);
      if (t >= 28 && t < 46) FX.push({ kind: "burst", pos: [XS.b4 - 0.1, 1.2, -0.3], size: 0.35, t: (t - 28) / 18, opt: { text: "BRR!", size: 60 } });
      if (t >= 40) FX.push({ kind: "stars", pos: [XS.b4 + 0.9, 1.9, -0.6], size: 0.4, t: (t % 20) / 20 });
      shake = 28;
      break;
    }
    case "stuck": {
      R.sfish.forEach((m, i) => { m.visible = true; m.position.y = 1.05 + 0.08 * Math.sin(t / 5 + i * 2); m.rotation.z = 0.25 * Math.sin(t / 7 + i); });
      A.push({ id: "tahsin", pos: [x - 0.75, 0, -0.6], st: st(1, { face: t < 30 ? "shock" : "nervous", arms: t < 30 ? "up" : "shrug", sweat: t >= 30, look: 0.8 }) });
      A.push({ id: "nermin", pos: [x + 1.45, 0, -0.9], st: st(5, { face: t < 30 ? "happy" : "shock", arms: t < 30 ? "present" : "facepalm", look: -0.8 }) });
      if (t >= 20 && t < 36) FX.push({ kind: "exclaim", pos: [x - 1.1, 2.6, -0.6], size: 0.35, t: (t - 20) / 16 });
      break;
    }
    case "ask":
      nerm({ face: "smug", arms: "present", look: 0.3 }, -0.95);
      A.push({ id: "tahsin", pos: [x + 1.0, 0, -0.6], st: st(1, { face: t < 45 ? "nervous" : "grin", arms: "hang", sweat: t < 45, look: -0.3 }) });
      break;
    case "next":
      A.push({ id: "tahsin", pos: [x - 0.35, 0.12 * Math.abs(Math.sin(f / 6)), -0.6], st: st(1, { face: t < 45 ? "wow" : "laugh", arms: t < 88 ? "wave" : "cheer" }) });
      FX.push({ kind: "stars", pos: [x + 0.45, 2.2, -0.6], size: 0.4, t: (t % 24) / 24 });
      break;
  }

  const full = key === "hook" || key === "stuck" || key === "ask" || key === "next";
  const push = wait ? 0 : X.smooth(p);
  const jolt = !wait && shake && t >= shake && t < shake + 8 ? 0.07 * Math.sin(t * 2.5) * (1 - (t - shake) / 8) : 0;
  const cx = key === "stuck" ? x + 0.3 : x;
  const cam = full
    ? { pos: [cx, 2.2, 5.8 - 0.6 * push], look: [cx, key === "next" ? 1.9 : key === "hook" ? 1.4 : 1.35, -1], fov: 46 }
    : { pos: [cx + 0.25 - 0.5 * push * (key[0] === "b" ? -1 : 1), 2.0 + jolt, 6.1 - 0.6 * push], look: [cx, 1.25 + jolt, -1], fov: 46 };
  return { cam, light: "day", dof: { focus: [cx, 1.2, -0.8], amount: 2 }, actors: A, fx: FX };
}
