// Tuhaf Tahsin #27 · Çamaşır nasıl katlanır? · "Doğrusu / Tahsin'cesi" formatı
// Kare 0..END-1: aktif sahne (tam kare). END..END+3: alt panelin bekleme kareleri. Bölünmüş ekran compose.py'de.
import { TAHSIN } from "./tahsin.js";
export const END = 1198;
export const meta = { fps: 30, frames: END + 4, captions: false };

export const SEG = { hook: [0, 48], g1: [48, 158], b1: [158, 275], g2: [275, 374], b2: [374, 495], g3: [495, 601], b3: [601, 717],
  g4: [717, 818], b4: [818, 904], stuck: [904, 1004], ask: [1004, 1097], next: [1097, END] };
const XS = { hook: -30, stuck: -60, ask: -90, next: -120, g1: 0, g2: 30, g3: 60, g4: 90, b1: 200, b2: 230, b3: 260, b4: 290 };

const NERMIN = { skin: "#ffffff", shirt: "#e8a23a", dress: "#2f8a9a", shoes: "#2b2633", hair: "bun", hairCol: "#8a8a92", glasses: true, seed: 5 };
const KOMSU = { skin: "#ffffff", shirt: "#c4302e", pants: "#3a3a44", shoes: "#1d1622", hair: "short", hairCol: "#1d1622", moustache: "#1d1622", build: "stout", seed: 6 };
const COCUK = { skin: "#ffffff", shirt: "#3f8ad0", pants: "#f6c64a", shoes: "#ffffff", hair: "short", hairCol: "#6b3a1a", build: "kid", seed: 7 };
let R = {};
const COLS = ["#e8562e", "#3f8ad0", "#f6c64a", "#3f8a6a", "#9a5ac8", "#ffffff", "#e87aa0"];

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
  // masa üstünde hafif geriye yaslı katlama panosu
  const board = (x, bx = 0.35) => { const t = table(x, 2.4); const b = E.group(t, [bx, 1.42, -0.05]); b.rotation.x = -0.18; E.box(1.5, 1.3, 0.05, M("#f3e6c8"), [0, 0, 0], { parent: b }); return b; };
  const basket = (parent, x, y, z, sc = 1) => { const g = E.group(parent, [x, y, z]); g.scale.set(sc, sc, sc);
    E.box(0.8, 0.45, 0.55, M("#c8a06a"), [0, 0.22, 0], { parent: g });
    COLS.slice(0, 5).forEach((c, i) => E.sphere(0.24, M(c), [-0.3 + i * 0.15, 0.62 + 0.06 * (i % 2), 0.05 * (i % 3 - 1)], { parent: g, seg: 10, scale: [1.25, 1.0, 1.1] })); return g; };
  const shirt = (parent, x, y, col = "#3f8ad0", sc = 1) => { const r = E.group(parent, [x, y, 0.04]); r.scale.set(sc, sc, sc);
    E.box(0.7, 0.8, 0.03, M(col), [0, 0, 0], { parent: r }); E.box(0.22, 0.06, 0.035, M("#1d1622"), [0, 0.4, 0], { parent: r });
    const lf = E.group(r, [-0.17, 0, 0.03]); E.box(0.18, 0.8, 0.03, M(col), [-0.09, 0, 0], { parent: lf }); E.box(0.3, 0.2, 0.03, M(col), [-0.3, 0.3, 0], { parent: lf, rot: [0, 0, 0.55] });
    const rf = E.group(r, [0.17, 0, 0.03]); E.box(0.18, 0.8, 0.03, M(col), [0.09, 0, 0], { parent: rf }); E.box(0.3, 0.2, 0.03, M(col), [0.3, 0.3, 0], { parent: rf, rot: [0, 0, -0.55] });
    r.lf = lf; r.rf = rf; return r; };
  const towel = (parent, x, y, sc = 1) => { const r = E.group(parent, [x, y, 0.04]); r.scale.set(sc, sc, sc);
    E.box(0.9, 1.2, 0.03, M("#3f8ad0"), [0, 0, 0], { parent: r });
    const tf = E.group(r, [0, 0.2, 0.035]); E.box(0.9, 0.4, 0.03, M("#3f8ad0"), [0, 0.2, 0], { parent: tf }); E.box(0.9, 0.05, 0.035, M("#ffffff"), [0, 0.34, 0], { parent: tf });
    const bf = E.group(r, [0, -0.2, 0.07]); E.box(0.9, 0.4, 0.03, M("#3f8ad0"), [0, -0.2, 0], { parent: bf }); E.box(0.9, 0.05, 0.035, M("#ffffff"), [0, -0.34, 0], { parent: bf });
    r.tf = tf; r.bf = bf; return r; };
  const sock = (parent, x, y, col) => { const g = E.group(parent, [x, y, 0.04]);
    E.box(0.16, 0.42, 0.03, M(col), [0, 0.12, 0], { parent: g }); E.box(0.34, 0.17, 0.03, M(col), [0.1, -0.1, 0], { parent: g }); E.box(0.16, 0.05, 0.035, M("#ffffff"), [0, 0.32, 0], { parent: g }); return g; };
  const cat = (parent, x, col, sock = "#e8562e") => { const g = E.group(parent, [x, 0, 0]);
    E.sphere(0.2, M(col), [0, 0.33, 0], { parent: g, seg: 14, scale: [1.5, 0.9, 0.8] }); E.sphere(0.13, M(col), [0.3, 0.5, 0], { parent: g, seg: 12 });
    E.cone(0.05, 0.1, M(col), [0.26, 0.64, 0.06], { parent: g, seg: 6 }); E.cone(0.05, 0.1, M(col), [0.34, 0.64, -0.06], { parent: g, seg: 6 });
    E.sphere(0.02, M("#1d1622"), [0.41, 0.53, 0.05], { parent: g, seg: 6 }); E.sphere(0.02, M("#1d1622"), [0.41, 0.53, -0.05], { parent: g, seg: 6 });
    E.cyl(0.03, 0.02, 0.4, M(col), [-0.36, 0.45, 0], { parent: g, rot: [0, 0, 0.7], seg: 6 });
    g.legs = []; for (const [dx, dz] of [[-0.15, 0.1], [-0.15, -0.1], [0.15, 0.1], [0.15, -0.1]]) { const l = E.group(g, [dx, 0, dz]); E.cyl(0.04, 0.04, 0.24, M(col), [0, 0.12, 0], { parent: l, seg: 6 }); E.cyl(0.05, 0.05, 0.12, M(sock), [0, 0.06, 0], { parent: l, seg: 6 }); g.legs.push(l); }
    return g; };
  R.fish = [];

  // hook: masa + sepet
  let g = table(XS.hook + 0.5); basket(g, 0.2, 0.82, 0, 1.6);

  // g1: tişört
  R.g1b = board(XS.g1); R.g1s = shirt(R.g1b, 0, 0.0, "#3f8ad0", 1.15);
  R.g1sign = E.label(T.sign("YANLARI ORTAYA", { bg: "#2f8a4a", fg: "#ffffff", size: 110 }), 1.3, 0.3, [XS.g1 + 0.9, 3.1, -1.4]);

  // b1: balkon + rüzgâr
  g = grp(XS.b1 + 0.1, 0, -0.9); E.box(2.8, 0.06, 0.08, M("#6e4528"), [0, 1.0, 0.5], { parent: g }); for (const dx of [-1.3, -0.65, 0, 0.65, 1.3]) E.box(0.06, 1.0, 0.06, M("#6e4528"), [dx, 0.5, 0.5], { parent: g });
  E.box(3.0, 0.1, 1.2, M("#8a5a36"), [0, 0.02, 0.2], { parent: g });
  R.b1s = shirt(null, 0, 0, "#3f8ad0", 0.55); R.b1s.position.set(XS.b1, 1.4, -0.4);
  R.b1sign = E.label(T.sign("RÜZGÂR!", { bg: "#c4302e", fg: "#ffffff", size: 130 }), 0.9, 0.3, [XS.b1 + 0.9, 3.0, -1.4]);

  // g2: havlu
  R.g2b = board(XS.g2); R.g2t = towel(R.g2b, 0, 0, 1.0);
  R.g2sign = E.label(T.sign("ÜÇE KATLA", { bg: "#2f8a4a", fg: "#ffffff", size: 130 }), 1.0, 0.3, [XS.g2 + 0.9, 3.1, -1.4]);

  // b2: dev havlu
  R.b2t = E.group(null, [XS.b2, 1.55, -0.7]); E.box(2.6, 0.7, 0.04, M("#3f8ad0"), [0, 0, 0], { parent: R.b2t }); E.box(2.6, 0.07, 0.05, M("#ffffff"), [0, 0.22, 0], { parent: R.b2t }); E.box(2.6, 0.07, 0.05, M("#ffffff"), [0, -0.22, 0], { parent: R.b2t });
  R.b2sign = E.label(T.sign("MAHALLE HAVLUSU", { bg: "#c4302e", fg: "#ffffff", size: 100 }), 1.4, 0.3, [XS.b2, 3.3, -1.4]);

  // g3: çorap
  R.g3b = board(XS.g3); R.g3a = sock(R.g3b, -0.3, 0.1, "#e8562e"); R.g3c = sock(R.g3b, 0.4, 0.1, "#3f8a6a");
  R.g3sign = E.label(T.sign("ÇİFTLE, DÜZ KOY", { bg: "#2f8a4a", fg: "#ffffff", size: 100 }), 1.4, 0.3, [XS.g3 + 0.9, 3.1, -1.4]);

  // b3: kediler
  g = grp(XS.b3, 0, -0.5); R.cats = [0, 1, 2, 3].map((i) => cat(g, -0.45 + i * 0.62, ["#e8a23a", "#7a7a86", "#2b2633", "#f2e6d0"][i], ["#e8562e", "#3f8ad0", "#f6c64a", "#9a5ac8"][i])); R.cats.forEach((c) => c.scale.set(1.1, 1.1, 1.1));

  // g4: ayakta dizilmiş katlar
  g = table(XS.g4 + 0.4, 2.4); E.box(1.9, 0.3, 0.8, M("#c8a06a"), [0, 0.95, 0], { parent: g }); R.g4row = [];
  for (let i = 0; i < 6; i++) R.g4row.push(E.box(0.2, 0.62, 0.55, M(COLS[i % COLS.length]), [-0.75 + i * 0.3, 1.38, 0], { parent: g }));
  R.g4sign = E.label(T.sign("AYAKTA DİZ", { bg: "#2f8a4a", fg: "#ffffff", size: 130 }), 1.0, 0.3, [XS.g4 + 0.9, 3.1, -1.4]);

  // b4: tek yığın
  g = grp(XS.b4 + 0.3, 0, -0.8); R.pile = E.group(g, [0, 0, 0]);
  for (let i = 0; i < 12; i++) E.sphere(0.34, M(COLS[i % COLS.length]), [Math.cos(i * 2.1) * 0.55, 0.3 + (i % 3) * 0.28, Math.sin(i * 1.7) * 0.3], { parent: R.pile, seg: 10, scale: [1.2, 0.8, 1] });

  // stuck: düzgün yığın + uyuyan kediler
  g = table(XS.stuck + 0.5, 2.2); R.sstack = []; for (let i = 0; i < 4; i++) R.sstack.push(E.box(0.9, 0.12, 0.6, M(COLS[i]), [0, 0.88 + i * 0.13, 0], { parent: g }));
  R.scats = [0, 1, 2].map((i) => { const c = cat(g, -0.45 + i * 0.5, ["#e8a23a", "#7a7a86", "#f2e6d0"][i]); c.position.y = 1.4 + 0.03 * i; c.scale.set(0.8, 0.55, 0.8); c.legs.forEach((l) => { l.visible = false; }); return c; });

  // ask / next
  g = table(XS.ask + 0.05, 1.1); basket(g, 0, 0.82, 0, 1.0);
  g = grp(XS.next + 0.8, 0, -0.9); E.cyl(0.4, 0.4, 0.04, M("#ffffff"), [0, 0.5, 0], { parent: g, seg: 20 }); E.box(0.9, 0.5, 0.7, M("#c8a06a"), [0, 0.25, 0], { parent: g });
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
  let shake = 0, camZ = 6.1;
  [R.g1sign, R.b1sign, R.g2sign, R.b2sign, R.g3sign, R.g4sign, ...R.g4row, ...R.sstack].forEach((m) => { m.visible = false; });
  R.g1s.lf.rotation.y = 0; R.g1s.rf.rotation.y = 0; R.g1s.scale.y = 1.15; R.g1s.position.y = 0;
  R.g2t.tf.rotation.x = 0; R.g2t.bf.rotation.x = 0;
  R.b1s.visible = false; R.b2t.visible = true; R.b2t.scale.set(1, 1, 1);
  R.g3c.position.set(0.4, 0.1, 0.04); R.g3a.position.set(-0.3, 0.1, 0.04);
  R.cats.forEach((c) => { c.visible = false; c.rotation.set(0, 0, 0); }); R.scats.forEach((c) => { c.visible = false; });
  R.pile.scale.set(1, 1, 1); R.pile.visible = true;
  if (wait) { R.cats.forEach((c) => { c.visible = true; }); R.b1s.visible = true; R.b1s.position.set(XS.b1 + 0.9, 2.0, -0.4); }

  if (wait) tah({ face: "think", arms: "chin" }, key === "b4" ? -1.0 : key === "b2" ? -1.3 : -0.9);
  else switch (key) {
    case "hook":
      A.push({ id: "tahsin", pos: [x - 0.9, 0, -0.6], st: st(1, { face: "wow", arms: hand("up", "present", 14), look: 0.7 }) });
      FX.push({ kind: "sparkle", pos: [x + 0.7, 1.9, -0.7], size: 0.3, t: (t % 24) / 24 });
      break;
    case "g1": {
      const a = X.smooth(X.span(t, 20, 46)), b = X.smooth(X.span(t, 52, 74));
      R.g1s.lf.rotation.y = Math.PI * a; R.g1s.rf.rotation.y = -Math.PI * a; R.g1s.scale.y = 1.15 * (1 - 0.5 * b); R.g1s.position.y = -0.2 * b;
      R.g1sign.visible = t >= 30;
      nerm({ face: "happy", arms: t < 74 ? hand("reach", "present", 22) : "present" });
      if (t >= 80) FX.push({ kind: "check", pos: [x + 1.3, 1.9, -0.7], size: 0.4, t: Math.min(1, (t - 80) / 14) });
      break;
    }
    case "b1": {
      const q = X.span(t, 22, 46), fl = Math.max(0, t - 46);
      R.b1s.visible = t >= 14;
      if (t < 22) R.b1s.position.set(XS.b1 - 0.55, 1.35, -0.4);
      else if (t < 46) R.b1s.position.set(XS.b1 - 0.55 + 1.5 * q, 1.35 + 1.1 * Math.sin(q * 2.2), -0.4);
      else R.b1s.position.set(XS.b1 + 0.95 + 0.06 * Math.sin(fl / 4), 2.0 + 0.1 * Math.sin(fl / 5), -0.4);
      R.b1s.rotation.z = t < 46 ? 6.28 * q : 0.3 * Math.sin(fl / 4); R.b1s.rotation.y = t >= 46 ? 0.6 * Math.sin(fl / 6) : 0;
      R.b1sign.visible = t >= 40;
      tah({ face: t < 22 ? "grin" : t < 70 ? "shock" : "nervous", arms: t < 22 ? "up" : t < 70 ? "up" : "shrug", sweat: t >= 70 }, -1.0);
      if (t >= 24 && t < 44) FX.push({ kind: "burst", pos: [XS.b1 - 0.3, 1.7, -0.3], size: 0.35, t: (t - 24) / 20, opt: { text: "ŞIP!", size: 60 } });
      if (t >= 46) FX.push({ kind: "lines", pos: [XS.b1 + 0.3, 1.9, -0.5], size: 0.5, t: (t % 18) / 18 });
      shake = 70;
      break;
    }
    case "g2": {
      const a = X.smooth(X.span(t, 16, 38)), b = X.smooth(X.span(t, 40, 62));
      R.g2t.tf.rotation.x = Math.PI * a; R.g2t.bf.rotation.x = -Math.PI * b;
      R.g2sign.visible = t >= 30;
      nerm({ face: "smug", arms: hand("point", "present", 20) });
      if (t >= 68) FX.push({ kind: "check", pos: [x + 1.3, 1.9, -0.7], size: 0.4, t: Math.min(1, (t - 68) / 14) });
      break;
    }
    case "b2": {
      const q = X.smooth(X.span(t, 10, 40)), w = X.smooth(X.span(t, 24, 50)), w2 = X.smooth(X.span(t, 44, 70));
      camZ = 7.4;
      R.b2t.scale.set(0.35 + 0.65 * q, 1, 1); R.b2t.position.y = 1.55 + 0.04 * Math.sin(t / 5);
      R.b2sign.visible = t >= 60;
      A.push({ id: "tahsin", pos: [XS.b2 - 0.35 - 0.95 * q, 0, -0.6], st: st(1, { face: t < 24 ? "grin" : "laugh", arms: "up", look: 0.8 }) });
      A.push({ id: "komsu", pos: [XS.b2 + 0.35 + 0.95 * q + 1.8 * (1 - w), 0, -0.55], st: st(6, { face: "happy", arms: w >= 1 ? "up" : "wave", legs: w < 1 ? "walk" : "stand", phase: (f / 14) % 1, look: -0.5 }) });
      A.push({ id: "cocuk", pos: [XS.b2 + 0.0 + 2.4 * (1 - w2), 0, -0.2], st: st(7, { face: "wow", arms: "cheer", legs: w2 < 1 ? "run" : "stand", phase: (f / 10) % 1, look: -0.5 }) });
      shake = 70;
      break;
    }
    case "g3": {
      const a = X.smooth(X.span(t, 14, 40));
      R.g3c.position.set(0.4 - 0.7 * a, 0.1, 0.08); R.g3sign.visible = t >= 36;
      nerm({ face: "happy", arms: t < 40 ? "reach" : "present" });
      if (t >= 60) FX.push({ kind: "check", pos: [x + 1.3, 1.9, -0.7], size: 0.4, t: Math.min(1, (t - 60) / 14) });
      break;
    }
    case "b3": {
      camZ = 7.2;
      R.cats.forEach((c, i) => { const s = X.back ? 1 : 1; const v = t >= 14 + i * 12; c.visible = v; const k = X.smooth(X.span(t, 14 + i * 12, 26 + i * 12)); c.scale.set(1.1 * k, 1.1 * k, 1.1 * k); c.position.y = 0.05 * Math.abs(Math.sin((t + i * 5) / 4)) * (t > 70 ? 1 : 0); });
      tah({ face: t < 14 ? "grin" : "laugh", arms: t < 14 ? "reach" : "cheer" }, -1.2);
      if (t >= 60 && t < 80) FX.push({ kind: "burst", pos: [XS.b3 + 0.2, 1.5, -0.3], size: 0.35, t: (t - 60) / 20, opt: { text: "MİYAV!", size: 56 } });
      if (t >= 30) FX.push({ kind: "hearts", pos: [XS.b3 + 0.9, 1.6, -0.3], size: 0.4, t: (t % 28) / 28 });
      break;
    }
    case "g4": {
      R.g4row.forEach((m, i) => { m.visible = t >= 14 + i * 9; });
      R.g4sign.visible = t >= 30;
      nerm({ face: "happy", arms: t < 70 ? hand("reach", "present", 22) : "present" });
      if (t >= 72) FX.push({ kind: "check", pos: [x + 1.6, 1.9, -0.7], size: 0.4, t: Math.min(1, (t - 72) / 14) });
      break;
    }
    case "b4": {
      const q = X.smooth(X.span(t, 4, 26)), sit = X.smooth(X.span(t, 26, 42));
      R.pile.scale.set(0.2 + 0.8 * q, (0.2 + 0.8 * q) * (1 - 0.25 * sit), 0.2 + 0.8 * q);
      A.push({ id: "tahsin", pos: [XS.b4 - 0.9 + 0.9 * sit, 1.05 * sit * (1 - 0.25 * sit), -0.6], st: st(1, { face: t < 26 ? "determined" : t < 66 ? "shock" : "nervous", arms: t < 26 ? "up" : t < 66 ? "up" : "shrug", legs: sit > 0.5 ? "sit" : "stand", sweat: t >= 66, look: 0.5 }) });
      if (t >= 36 && t < 54) FX.push({ kind: "burst", pos: [XS.b4 + 0.3, 1.0, -0.3], size: 0.35, t: (t - 36) / 18, opt: { text: "PÜF!", size: 60 } });
      if (t >= 56) FX.push({ kind: "stars", pos: [XS.b4 + 1.1, 1.9, -0.6], size: 0.4, t: (t % 20) / 20 });
      break;
    }
    case "stuck": {
      R.sstack.forEach((m) => { m.visible = true; }); R.scats.forEach((c, i) => { c.visible = t >= 52 + i * 8; });
      A.push({ id: "tahsin", pos: [x - 0.75, 0, -0.6], st: st(1, { face: t < 52 ? "happy" : "nervous", arms: t < 52 ? "present" : "shrug", sweat: t >= 52, look: 0.8 }) });
      A.push({ id: "nermin", pos: [x + 1.45, 0, -0.9], st: st(5, { face: t < 52 ? "happy" : "shock", arms: t < 52 ? "present" : "facepalm", look: -0.8 }) });
      if (t >= 60) FX.push({ kind: "zzz", pos: [x + 0.5, 2.1, -0.6], size: 0.4, t: (t % 30) / 30 });
      if (t >= 50 && t < 66) FX.push({ kind: "exclaim", pos: [x - 1.1, 2.6, -0.6], size: 0.35, t: (t - 50) / 16 });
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
    : { pos: [cx + 0.25 - 0.5 * push * (key[0] === "b" ? -1 : 1), 2.0 + jolt, camZ - 0.6 * push], look: [cx, 1.25 + jolt, -1], fov: 46 };
  return { cam, light: "day", dof: { focus: [cx, 1.2, -0.8], amount: 2 }, actors: A, fx: FX };
}
