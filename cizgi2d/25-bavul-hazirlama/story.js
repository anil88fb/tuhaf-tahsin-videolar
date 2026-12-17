// Tuhaf Tahsin #25 · Bavul nasıl hazırlanır? · "Doğrusu / Tahsin'cesi" formatı
// Kare 0..END-1: o an aktif sahne (tam kare). END..END+4: alt panelin bekleme kareleri.
// Bölünmüş ekran, yazılar ve kartlar compose.py'de birleştirilir.
import { TAHSIN } from "./tahsin.js";
export const END = 1140;
export const meta = { fps: 30, frames: END + 5, captions: false };

export const SEG = { hook: [0, 43], g1: [43, 100], b1: [100, 194], g2: [194, 260], b2: [260, 353], g3: [353, 431], b3: [431, 520],
  g4: [520, 595], b4: [595, 688], g5: [688, 752], b5: [752, 844], stuck: [844, 933], ask: [933, 1014], next: [1014, END] };
const XS = { hook: -30, stuck: -60, ask: -90, next: -120, g1: 0, g2: 30, g3: 60, g4: 90, g5: 120, b1: 200, b2: 230, b3: 260, b4: 290, b5: 320 };

const NERMIN = { skin: "#ffffff", shirt: "#e8a23a", dress: "#2f8a9a", shoes: "#2b2633", hair: "bun", hairCol: "#8a8a92", glasses: true, seed: 5 };
const KOMSU = { skin: "#ffffff", shirt: "#c4302e", pants: "#3a3a44", shoes: "#1d1622", hair: "short", hairCol: "#1d1622", moustache: "#1d1622", build: "stout", seed: 6 };
const COCUK = { skin: "#ffffff", shirt: "#3f8ad0", pants: "#f6c64a", shoes: "#ffffff", hair: "short", hairCol: "#6b3a1a", build: "kid", seed: 7 };
let R = {};
const BLUE = "#3f6fb5";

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
  const open = (x, col = BLUE) => { const g = grp(x); E.box(1.5, 0.3, 0.85, M(col), [0, 0, 0], { parent: g }); E.box(1.5, 0.9, 0.08, M(col), [0, 0.3, -0.45], { parent: g }); E.box(1.34, 0.02, 0.7, M("#274a80"), [0, 0.3, 0], { parent: g }); return g; };
  const wheels = (g) => { for (const dx of [-0.66, -0.46]) E.cyl(0.09, 0.09, 0.08, M("#1d1622"), [dx, 0.02, 0.45], { parent: g, seg: 12, rot: [Math.PI / 2, 0, 0] }); };
  const roll = (g, c, x, y, z) => E.cyl(0.13, 0.13, 0.66, M(c), [x, y, z], { parent: g, seg: 14, rot: [Math.PI / 2, 0, 0] });

  // kanca: ağzına kadar dolu, taşan bavul
  let g = open(XS.hook + 0.45);
  const cols = ["#e8562e", "#f6c64a", "#3f8a6a", "#8a5ac8", "#e86a8a", "#ffffff"];
  R.pile = [];
  for (let i = 0; i < 16; i++) R.pile.push(E.box(0.45, 0.14, 0.4, M(cols[i % 6]), [((i * 37) % 11 - 5) * 0.11, 0.3 + Math.floor(i / 4) * 0.13, ((i * 13) % 5 - 2) * 0.09], { parent: g, rot: [0, i * 0.8, (i % 3 - 1) * 0.15] }));

  // g1: liste
  g = open(XS.g1 + 0.35);
  R.ticks = [0, 1, 2].map((i) => E.label(T.sign("✓", { bg: "#2f8a4a", fg: "#ffffff", size: 190 }), 0.3, 0.3, [XS.g1 + 0.0 + i * 0.4, 1.85, -1.4]));
  E.label(T.sign("LİSTE", { bg: "#ffffff", fg: "#2f4a6a", size: 150 }), 0.8, 0.3, [XS.g1 + 0.4, 2.3, -1.4]);
  // b1: liste bavulda
  g = open(XS.b1 + 0.35);
  R.list = grp(XS.b1 + 0.45, 2, -0.6);
  E.box(0.75, 0.04, 0.5, M("#ffffff"), [0, 0, 0], { parent: R.list });
  E.label(T.sign("LİSTE", { bg: "#ffffff", fg: "#c4302e", size: 150 }), 0.62, 0.26, [0, 0.16, 0.2], { parent: R.list });
  // g2: rulolar
  g = open(XS.g2 + 0.35);
  R.rolls = ["#e8562e", "#f6c64a", "#3f8a6a", "#8a5ac8", "#e86a8a"].map((c, i) => roll(g, c, -0.56 + i * 0.28, 0.43, 0));
  // b2: dolap
  g = grp(XS.b2 + 0.5); E.box(1.5, 0.3, 0.85, M(BLUE), [0, 0, 0], { parent: g });
  R.ward = E.group(g, [0, 0.3, 0]);
  E.box(1.2, 2.0, 0.55, M("#8a5a36"), [0, 0, 0], { parent: R.ward });
  for (const dx of [-0.29, 0.29]) { E.box(0.52, 1.8, 0.04, M("#a8743f"), [dx, 0.1, 0.29], { parent: R.ward }); E.sphere(0.05, M("#f6c64a"), [dx * 0.3, 1.0, 0.33], { parent: R.ward }); }
  E.box(0.35, 0.45, 0.05, M("#e8562e"), [0.68, 1.0, 0.2], { parent: R.ward });
  E.box(0.3, 0.4, 0.05, M("#f6c64a"), [-0.68, 0.6, 0.2], { parent: R.ward });
  // g3: ağır eşyalar tekerlek tarafına
  g = open(XS.g3 + 0.35); wheels(g);
  R.shoes = [[-0.5, -0.12], [-0.5, 0.18], [-0.2, 0.03]].map(([x, z]) => { const s = E.group(g, [x, 0.34, z]); E.box(0.26, 0.14, 0.2, M("#3a2a20"), [0, 0, 0], { parent: s }); E.box(0.14, 0.12, 0.2, M("#3a2a20"), [-0.06, 0.12, 0], { parent: s }); return s; });
  R.tek = E.label(T.sign("◄ TEKERLEK", { bg: "#2f8a4a", fg: "#ffffff", size: 110 }), 0.95, 0.26, [XS.g3 - 0.05, 1.55, -1.2]);
  // b3: buzdolabı + karpuz
  g = grp(XS.b3 + 0.55); E.box(1.5, 0.3, 0.85, M(BLUE), [0, 0, 0], { parent: g });
  R.fridge = E.group(g, [0, 0.3, 0]);
  E.box(0.9, 1.55, 0.6, M("#eef2f6"), [0, 0, 0], { parent: R.fridge });
  E.box(0.86, 0.03, 0.02, M("#8a8a92"), [0, 1.0, 0.31], { parent: R.fridge });
  for (const y of [1.1, 0.55]) E.box(0.06, 0.32, 0.06, M("#5a5a66"), [-0.32, y, 0.33], { parent: R.fridge });
  R.melon = E.group(g, [0, 2.2, 0]);
  E.sphere(0.34, M("#2f7a3a"), [0, 0, 0], { parent: R.melon, seg: 22, scale: [1.3, 1, 1] });
  for (const dx of [-0.24, 0, 0.24]) E.sphere(0.34, M("#1f4a24"), [dx, 0, 0], { parent: R.melon, seg: 22, scale: [0.16, 1.02, 1.02] });
  // g4: sıvılar torbada
  g = open(XS.g4 + 0.35);
  R.bottles = [["#3f8ad0", -0.3], ["#e86a8a", 0], ["#3fa86a", 0.3]].map(([c, x]) => { const b = E.group(g, [x, 0.34, 0.05]); E.cyl(0.1, 0.1, 0.42, M(c), [0, 0, 0], { parent: b, seg: 14 }); E.cyl(0.045, 0.045, 0.1, M("#ffffff"), [0, 0.42, 0], { parent: b, seg: 10 }); return b; });
  R.bag = E.box(1.1, 0.66, 0.4, M("#cfefff", { transparent: true, opacity: 0.35 }), [0, 0.32, 0.05], { parent: g }); R.bag.castShadow = false;
  R.zip = E.box(1.12, 0.05, 0.42, M("#e8562e"), [0, 0.98, 0.05], { parent: g });
  // b4: turşu kavanozu + beyaz gömlek
  g = open(XS.b4 + 0.35);
  R.jar = E.group(g, [0, 0.32, 0.1]);
  for (let i = 0; i < 9; i++) E.sphere(0.075, M("#6a9a2a"), [((i % 3) - 1) * 0.13, 0.1 + Math.floor(i / 3) * 0.17, 0.02 * (i % 2)], { parent: R.jar, seg: 8, scale: [0.8, 1.5, 0.8] });
  E.cyl(0.26, 0.26, 0.6, M("#d8f0b0", { transparent: true, opacity: 0.4 }), [0, 0, 0], { parent: R.jar, seg: 18 }).castShadow = false;
  E.cyl(0.22, 0.22, 0.09, M("#c4302e"), [0, 0.6, 0], { parent: R.jar, seg: 18 });
  R.shirt = E.group(g, [0, 0.32, 0.1]);
  E.box(0.82, 0.34, 0.62, M("#ffffff"), [0, 0, 0], { parent: R.shirt });
  for (const s of [-1, 1]) E.box(0.5, 0.1, 0.24, M("#ffffff"), [s * 0.56, 0.2, 0.15], { parent: R.shirt, rot: [0, 0, s * -0.35] });
  R.stain = [[-0.22, 0.2, 0.09], [0.12, 0.12, 0.13], [0.28, 0.27, 0.06], [0.0, 0.3, 0.07]].map(([x, y, r]) => E.sphere(r, M("#7aa82a"), [x, y, 0.32], { parent: R.shirt, seg: 10, scale: [1.3, 1, 0.3] }));
  // g5: yavaşça kapat
  g = grp(XS.g5 + 0.35); E.box(1.5, 0.3, 0.85, M(BLUE), [0, 0, 0], { parent: g });
  R.lid = E.group(g, [0, 0.33, -0.42]);
  E.box(1.5, 0.12, 0.85, M("#4f7fc5"), [0, -0.02, 0.42], { parent: R.lid });
  R.zipper = E.box(1.52, 0.035, 0.87, M("#f6c64a"), [0, 0.3, 0], { parent: g });
  // b5: hep beraber zıpla
  g = grp(XS.b5);
  E.box(2.6, 0.32, 0.9, M(BLUE), [0, 0, 0], { parent: g });
  R.lid5 = E.box(2.7, 0.2, 0.95, M("#4f7fc5"), [0, 0.55, 0], { parent: g });
  for (const [dx, c] of [[-1.25, "#e8562e"], [-0.45, "#ffffff"], [0.4, "#8a5ac8"], [1.2, "#f6c64a"]]) E.box(0.42, 0.14, 0.5, M(c), [dx, 0.34, 0.3], { parent: g });
  // son: kapalı bavul (Tahsin içinde)
  const closed = (x, w) => { const s = grp(x, 0, -0.6); E.box(w, 0.72, 0.8, M(BLUE), [0, 0, 0], { parent: s }); E.box(w + 0.02, 0.06, 0.82, M("#f6c64a"), [0, 0.5, 0], { parent: s }); return s; };
  R.sbox = closed(XS.stuck, 1.5);
  E.box(0.34, 0.12, 0.04, M("#e8562e"), [XS.stuck - 0.55, 0.6, -0.16]); E.box(0.3, 0.2, 0.04, M("#ffffff"), [XS.stuck + 0.55, 0.55, -0.16]);
  closed(XS.ask + 0.6, 1.1);
  // yarın: demlik + ince belli
  const tb = grp(XS.next + 0.75, 0, -0.9);
  E.box(0.9, 0.06, 0.6, M("#c8a06a"), [0, 0.7, 0], { parent: tb }); for (const dx of [-0.38, 0.38]) E.box(0.07, 0.7, 0.45, M("#8a5a36"), [dx, 0, 0], { parent: tb });
  E.sphere(0.2, M("#c4302e"), [-0.18, 0.93, 0], { parent: tb, seg: 18, scale: [1.1, 0.9, 1] }); E.sphere(0.13, M("#c4302e"), [-0.18, 1.16, 0], { parent: tb, seg: 14, scale: [1.1, 0.8, 1] });
  E.cyl(0.02, 0.04, 0.24, M("#c4302e"), [0.03, 0.9, 0], { parent: tb, rot: [0, 0, -0.9], seg: 8 });
  E.cyl(0.08, 0.055, 0.11, M("#b8321e"), [0.22, 0.76, 0.05], { parent: tb, seg: 14 }); E.cyl(0.075, 0.08, 0.09, M("#ffffff", { transparent: true, opacity: 0.5 }), [0.22, 0.87, 0.05], { parent: tb, seg: 14 });

  E.actor("tahsin", TAHSIN); E.actor("nermin", NERMIN); E.actor("komsu", KOMSU); E.actor("cocuk", COCUK);
}

export function frame(f, E) {
  const X = E.X, A = [], FX = [];
  let key = null, f0 = 0, f1 = END, wait = false;
  if (f >= END) { wait = true; key = "b" + (f - END + 1); f0 = SEG[key][0]; f1 = SEG[key][1]; }
  else for (const [k, [a, b]] of Object.entries(SEG)) if (f >= a && f < b) { key = k; f0 = a; f1 = b; }
  const t = wait ? 0 : f - f0, dur = f1 - f0, p = t / dur, x = XS[key];
  const st = (seed, o = {}) => ({ blink: wait ? 0 : E.blink(f, seed), ...(wait ? {} : E.idle(f, seed)), ...o });
  const drop = (obj, at, y, from = 2.4) => { const q = X.span(t, at, at + 9); obj.visible = t >= at && !wait; obj.position.y = y + from * (1 - q * q); };
  const nerm = (o) => A.push({ id: "nermin", pos: [x - 0.8, 0, -0.6], st: st(5, { look: 0.8, ...o }) });
  const tah = (o, dx = -0.8) => A.push({ id: "tahsin", pos: [x + dx, 0, -0.6], st: st(1, { look: 0.8, ...o }) });
  const hand = (a, b, n = 16) => (Math.floor(f / (n / 2)) % 2 ? a : b);
  let shake = 0;
  // animasyonlu eşyalar her karede sıfırlanır (bekleme panelinde sonraki şaka görünmesin)
  [R.list, R.ward, R.fridge, R.melon, R.bag, R.zip, R.jar, R.shirt, R.zipper, R.tek, ...R.rolls, ...R.shoes, ...R.bottles, ...R.stain].forEach((m) => { m.visible = false; });

  if (wait) tah({ face: "think", arms: "chin" });
  else switch (key) {
    case "hook":
      R.pile.forEach((m, i) => { m.visible = t >= i * 1.5; });
      A.push({ id: "tahsin", pos: [x - 0.75, 0, -0.6], st: st(1, { face: "wow", arms: hand("up", "present", 14), look: 0.7, sweat: true }) });
      FX.push({ kind: "question", pos: [x - 0.15, 2.55, -0.7], size: 0.4, t: t / 30 });
      break;
    case "g1":
      R.ticks.forEach((m, i) => { m.visible = t >= 24 + i * 9; });
      nerm({ face: "happy", arms: hand("hold", "point", 20), prop: { kind: "paper", hand: "l" } });
      break;
    case "b1": {
      const q = X.smooth(X.span(t, 14, 38));
      R.list.visible = true; R.list.position.set(x + 0.45, 1.9 - 1.54 * q, -0.75); R.list.rotation.set(0, 0.4 * q, 0.5 * Math.sin(t / 3) * (1 - q));
      tah({ face: t < 62 ? "grin" : "smug", arms: t < 38 ? "reach" : t < 62 ? "present" : "cross" });
      if (t >= 38 && t < 52) FX.push({ kind: "puff", pos: [x + 0.45, 0.6, -0.5], size: 0.35, t: (t - 38) / 14 });
      if (t >= 66) FX.push({ kind: "stars", pos: [x + 0.4, 1.6, -0.6], size: 0.4, t: (t % 20) / 20 });
      break;
    }
    case "g2":
      R.rolls.forEach((m, i) => { const q = X.span(t, 14 + i * 7, 22 + i * 7); m.visible = t >= 14 + i * 7; m.position.y = 0.43 + 0.9 * (1 - q); });
      nerm({ face: "smug", arms: hand("reach", "present", 14) });
      break;
    case "b2": {
      drop(R.ward, 24, 0.3, 3.6); R.ward.rotation.z = -0.1 - 0.06 * Math.sin(t / 5) * X.span(t, 40, 50);
      tah({ face: t < 24 ? "determined" : t < 58 ? "shock" : "grin", arms: t < 24 ? "up" : t < 58 ? "up" : "present", sweat: t >= 24 });
      shake = 33;
      if (t >= 33 && t < 50) FX.push({ kind: "burst", pos: [x - 0.05, 0.55, -0.3], size: 0.35, t: (t - 33) / 17, opt: { text: "GÜM!", size: 60 } });
      break;
    }
    case "g3":
      R.shoes.forEach((m, i) => drop(m, 18 + i * 10, 0.34, 1.0));
      R.tek.visible = t >= 36;
      nerm({ face: "happy", arms: t < 40 ? "reach" : "point" });
      break;
    case "b3": {
      drop(R.fridge, 14, 0.3, 3.6); drop(R.melon, 62, 2.2, 2.0);
      R.melon.rotation.z = 0.12 * Math.sin(t / 4) * X.span(t, 71, 78);
      tah({ face: t < 62 ? "determined" : "laugh", arms: t < 62 ? "up" : "cheer", sweat: t < 62 }, -0.75);
      shake = t < 60 ? 23 : 71;
      if (t >= 71 && t < 88) FX.push({ kind: "exclaim", pos: [x + 1.05, 2.5, -0.6], size: 0.35, t: (t - 71) / 17 });
      break;
    }
    case "g4": {
      R.bottles.forEach((m, i) => drop(m, 12 + i * 8, 0.34, 1.0));
      R.bag.visible = t >= 42; R.zip.visible = t >= 52;
      nerm({ face: t < 52 ? "happy" : "smug", arms: t < 40 ? "reach" : "present" });
      break;
    }
    case "b4": {
      const q = X.smooth(X.span(t, 30, 46));
      R.jar.visible = t < 46; R.jar.position.y = 0.32 + 0.7 * (1 - X.span(t, 4, 16));
      R.shirt.visible = t >= 30; R.shirt.scale.set(0.2 + 0.8 * q, 0.2 + 0.8 * q, 0.2 + 0.8 * q); R.shirt.rotation.y = (1 - q) * 3;
      R.stain.forEach((m, i) => { m.visible = t >= 58 + i * 6; });
      tah({ face: t < 30 ? "sly" : t < 62 ? "grin" : "nervous", arms: t < 46 ? hand("reach", "point", 10) : t < 62 ? "present" : "shrug", sweat: t >= 62 });
      if (t >= 58 && t < 76) FX.push({ kind: "burst", pos: [x + 1.0, 1.2, -0.5], size: 0.3, t: (t - 58) / 18, opt: { text: "FOŞ!", size: 60 } });
      break;
    }
    case "g5": {
      const q = X.smooth(X.span(t, 14, 50));
      R.lid.rotation.x = -1.75 * (1 - q); R.zipper.visible = t >= 50; R.zipper.scale.x = 0.05 + 0.95 * X.span(t, 50, 60);
      nerm({ face: "happy", arms: t < 50 ? "reach" : "present" });
      break;
    }
    case "b5": {
      const go = t >= 27, hop = (ph) => (go ? Math.abs(Math.sin((t - 27) / 6 + ph)) : 0);
      R.lid5.position.y = 0.65 - (go ? 0.14 * (1 - hop(0)) : 0); R.lid5.rotation.z = go ? 0.07 * Math.sin((t - 27) / 6) : 0.08;
      A.push({ id: "tahsin", pos: [x + 0.0, 0.72 + 0.55 * hop(0), -0.8], st: st(1, { face: go ? "laugh" : "determined", arms: go ? "cheer" : "point" }) });
      const q = X.smooth(X.span(t, 4, 24));
      A.push({ id: "komsu", pos: [x - 0.95 - 2.2 * (1 - q), go ? 0.6 + 0.4 * hop(1.2) : 0, -0.55], st: st(6, { face: go ? "shock" : "happy", arms: go ? "up" : "hang", legs: q < 1 ? "walk" : "stand", phase: (f / 14) % 1 }) });
      A.push({ id: "cocuk", pos: [x + 0.95 + 2.2 * (1 - q), go ? 0.6 + 0.6 * hop(2.4) : 0, -0.5], st: st(7, { face: "wow", arms: go ? "cheer" : "wave", legs: q < 1 ? "walk" : "stand", phase: (f / 12) % 1 }) });
      if (go && (t - 27) % 19 < 10) FX.push({ kind: "burst", pos: [x + (Math.floor((t - 27) / 19) % 2 ? 1.0 : -0.3), 0.35, 0.1], size: 0.3, t: ((t - 27) % 19) / 10, opt: { text: "GÜM!", size: 60 } });
      shake = 27 + Math.floor(Math.max(0, t - 27) / 19) * 19;
      break;
    }
    case "stuck": {
      const pop = X.smooth(X.span(t, 40, 52));
      A.push({ id: "tahsin", pos: [x + 0.1, -1.1 + 0.95 * pop, -0.75], st: st(1, { face: t < 62 ? "shock" : "nervous", arms: "hang", sweat: pop > 0.9, look: -0.6 }) });
      A.push({ id: "nermin", pos: [x - 0.95, 0, -0.4], st: st(5, { face: t < 52 ? "happy" : "shock", arms: t < 52 ? "present" : "facepalm", look: 0.8 }) });
      R.sbox.position.y = 0;
      if (t >= 40 && t < 56) FX.push({ kind: "burst", pos: [x + 0.15, 1.6, -0.6], size: 0.35, t: (t - 40) / 16, opt: { text: "PAT!", size: 60 } });
      break;
    }
    case "ask": {
      A.push({ id: "nermin", pos: [x - 0.7, 0, -0.6], st: st(5, { face: "smug", arms: "present", look: 0.3 }) });
      A.push({ id: "tahsin", pos: [x + 0.6, -0.15, -0.75], st: st(1, { face: t < 45 ? "nervous" : "grin", arms: "hang", sweat: t < 45, look: -0.3 }) });
      break;
    }
    case "next":
      A.push({ id: "tahsin", pos: [x - 0.35, 0.12 * Math.abs(Math.sin(f / 6)), -0.6], st: st(1, { face: t < 45 ? "wow" : "laugh", arms: t < 88 ? "wave" : "cheer" }) });
      FX.push({ kind: "stars", pos: [x + 0.45, 2.2, -0.6], size: 0.4, t: (t % 24) / 24 });
      break;
  }

  const full = key === "hook" || key === "stuck" || key === "ask" || key === "next";
  const push = wait ? 0 : X.smooth(p);
  const jolt = !wait && shake && t >= shake && t < shake + 8 ? 0.07 * Math.sin(t * 2.5) * (1 - (t - shake) / 8) : 0;
  const b5 = key === "b5" && !wait;
  const cam = full
    ? { pos: [x, 2.2, 5.8 - 0.6 * push], look: [x, key === "next" ? 1.9 : key === "hook" ? 1.4 : 1.35, -1], fov: 46 }
    : { pos: [x + 0.25 - 0.5 * push * (key[0] === "b" ? -1 : 1), 2.0 + jolt, b5 ? 7.6 : 6.1 - 0.6 * push], look: [x, (b5 ? 1.75 : 1.25) + jolt, -1], fov: 46 };
  return { cam, light: "day", dof: { focus: [x, 1.2, -0.8], amount: 2 }, actors: A, fx: FX };
}
