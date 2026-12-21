// Tuhaf Tahsin #29 · Market alışverişi nasıl yapılır? · "Doğrusu / Tahsin'cesi"
// Kare 0..END-1: aktif sahne. END..END+3: alt panelin bekleme kareleri (b1..b4 son hâli). Bölünmüş ekran compose.py'de.
import { TAHSIN } from "./tahsin.js";
export const END = 1052;
export const meta = { fps: 30, frames: END + 4, captions: false };

export const SEG = { hook: [0, 57], g1: [57, 148], b1: [148, 236], g2: [236, 304], b2: [304, 400], g3: [400, 473], b3: [473, 582],
  g4: [582, 652], b4: [652, 742], stuck: [742, 848], ask: [848, 928], next: [928, END] };
const XS = { hook: -30, stuck: -60, ask: -90, next: -120, g1: 0, g2: 30, g3: 60, g4: 90, b1: 200, b2: 230, b3: 260, b4: 290 };

const NERMIN = { skin: "#ffffff", shirt: "#e8a23a", dress: "#2f8a9a", shoes: "#2b2633", hair: "bun", hairCol: "#8a8a92", glasses: true, seed: 5 };
const KOMSU = { skin: "#ffffff", shirt: "#c4302e", pants: "#3a3a44", shoes: "#1d1622", hair: "short", hairCol: "#1d1622", moustache: "#1d1622", build: "stout", seed: 6 };
const COCUK = { skin: "#ffffff", shirt: "#3f8ad0", pants: "#f6c64a", shoes: "#ffffff", hair: "short", hairCol: "#6b3a1a", build: "kid", seed: 7 };
let R = {};
const STEEL = "#8f98a6";
const COLS = ["#e8562e", "#f6c64a", "#3f8ad0", "#57a860", "#a05ab8", "#e87a9a"];

export function build(E) {
  const { S, T } = E;
  E.ground(T.tiles("#e9e2d2", "#d8cfbb", 8), 40, 1);
  const M = (c, o) => E.mat(c, o);
  const good = T.wallpaper("#d8f0d0", "#c4e6ba", "stripe"), bad = T.wallpaper("#ffd9c2", "#ffc4a4", "stripe"), mid = T.wallpaper("#cfe0ff", "#bdd2fa", "dots");
  const sign = (parent, txt, w, h, pos, bg = "#2b2633", fg = "#ffffff", size = 90) => { const m = E.label(T.sign(txt, { bg, fg, w: 1024, h: Math.round(1024 * h / w), size: Math.round(680 * h / w) }), w, h, pos); if (parent) parent.add(m); return m; };
  const grp = (x, y = 0, z = -0.8) => E.group(null, [x, y, z]);
  // market rafı: üç kat, renkli kutular
  const shelf = (x, z, seed = 0) => { const g = grp(x, 0, z); E.box(1.7, 2.3, 0.1, M("#6e7687"), [0, 0, -0.18], { parent: g });
    for (let r = 0; r < 3; r++) { const y = 0.35 + r * 0.7; E.box(1.7, 0.07, 0.42, M("#c9ced6"), [0, y, 0], { parent: g });
      for (let i = 0; i < 6; i++) { const k = (i + r * 2 + seed) % 6; const h = 0.3 + ((i * 7 + r + seed) % 3) * 0.08;
        if ((i + r + seed) % 3 === 0) E.cyl(0.1, 0.1, h, M(COLS[k]), [-0.7 + i * 0.28, y + 0.07, 0.02], { parent: g, seg: 12 });
        else E.box(0.22, h, 0.22, M(COLS[k]), [-0.7 + i * 0.28, y + 0.07, 0.02], { parent: g }); } } return g; };
  for (const [k, x] of Object.entries(XS)) {
    const panel = k.length === 2;
    S.room({ x, w: 10, d: 7, h: panel ? 4.6 : 8, wall: k[0] === "g" && panel ? good : k[0] === "b" && panel ? bad : mid, floor: T.tiles("#e9e2d2", "#d8cfbb", 8), floorRep: 0.5, door: false, window: false });
    if (k !== "next" && k !== "b3") { shelf(x - 1.9, -3.0, 1); shelf(x + 0.0, -3.0, 3); shelf(x + 1.9, -3.0, 5); }
  }
  const table = (x, w = 2.0, z = -0.8, cloth) => { const g = grp(x, 0, z); E.box(w, 0.08, 0.9, M(cloth || "#8a5a36"), [0, 0.78, 0], { parent: g }); for (const dx of [-w / 2 + 0.1, w / 2 - 0.1]) E.box(0.08, 0.76, 0.7, M("#6e4528"), [dx, 0.38, 0], { parent: g }); if (cloth) E.box(w, 0.22, 0.04, M(cloth), [0, 0.6, 0.45], { parent: g }); return g; };
  // alışveriş arabası; döner: group
  const cart = (x, z = -0.6, col = STEEL) => { const g = grp(x, 0, z);
    E.box(0.95, 0.05, 0.55, M(col), [0, 0.45, 0], { parent: g });
    for (const zz of [-0.28, 0.28]) { E.box(1.0, 0.05, 0.04, M(col), [0, 0.92, zz], { parent: g }); for (let i = 0; i < 6; i++) E.box(0.03, 0.48, 0.03, M(col), [-0.47 + i * 0.188, 0.47, zz], { parent: g }); }
    for (const dx of [-0.49, 0.49]) { E.box(0.04, 0.48, 0.56, M(col), [dx, 0.47, 0], { parent: g }); }
    E.box(0.1, 0.08, 0.62, M("#e8562e"), [-0.55, 0.96, 0], { parent: g });
    for (const dx of [-0.36, 0.36]) for (const zz of [-0.2, 0.2]) { E.box(0.04, 0.3, 0.04, M(col), [dx, 0.14, zz], { parent: g }); E.sphere(0.09, M("#2b2633"), [dx, 0.09, zz], { parent: g, seg: 10 }); }
    return g; };
  const milk = (parent, x, y, z = 0) => { const g = E.group(parent, [x, y, z]); E.box(0.22, 0.4, 0.2, M("#ffffff"), [0, 0, 0], { parent: g }); E.box(0.225, 0.13, 0.205, M("#3f8ad0"), [0, 0.12, 0], { parent: g }); E.box(0.1, 0.08, 0.1, M("#3f8ad0"), [0, 0.4, 0], { parent: g }); return g; };
  const yogurt = (parent, x, y, z = 0) => { const g = E.group(parent, [x, y, z]); E.cyl(0.16, 0.13, 0.24, M("#ffffff"), [0, 0, 0], { parent: g, seg: 14 }); E.cyl(0.175, 0.175, 0.05, M("#3f8ad0"), [0, 0.24, 0], { parent: g, seg: 14 }); return g; };
  const bread = (parent, x, y, z = 0) => E.sphere(0.2, M("#d99a4e"), [x, y, z], { parent, seg: 12, scale: [1.5, 0.75, 0.9] });
  // dolu araba yükü
  const load = (g, seed, tall = 1) => { const items = []; for (let r = 0; r < tall; r++) for (let i = 0; i < 4; i++) { const k = (i + r + seed) % 6; items.push(E.box(0.21, 0.26 + ((i + r + seed) % 3) * 0.06, 0.3, M(COLS[k]), [-0.34 + i * 0.227, 0.5 + r * 0.3, 0], { parent: g })); } return items; };

  E.box(30, 0.05, 30, M("#e0d8c6", { map: T.tiles("#e9e2d2", "#d8cfbb", 8) }), [XS.stuck, -0.06, 0]);
  // hook
  R.hk = cart(XS.hook + 0.55); load(R.hk, 1, 2);

  // g1: liste panosu
  let g = grp(XS.g1 + 0.6, 0, -0.9); E.box(0.08, 0.9, 0.08, M("#6e4528"), [0, 0, 0], { parent: g }); E.box(1.3, 1.6, 0.06, M("#fbf5ea"), [0, 0.7, 0], { parent: g });
  sign(g, "LİSTE", 1.0, 0.3, [0, 2.07, 0.06], "#2f8a4a", "#ffffff", 90);
  R.g1 = ["SÜT", "YOĞURT", "EKMEK", "ELMA"].map((t, i) => sign(g, t, 0.95, 0.24, [0, 1.7 - i * 0.27, 0.06], "#fbf5ea", "#1d1622", 90));

  // b1: dev liste rulosu
  const paper = (x, z, w, d) => { const gg = grp(x, 0, z); E.box(w, 0.03, d, M("#ffffff"), [0, 0.02, 0], { parent: gg }); return gg; };
  R.b1w = grp(XS.b1 + 0.8, 0, -1.6); E.box(0.9, 3.0, 0.04, M("#ffffff"), [0, 0, 0], { parent: R.b1w });
  for (let i = 0; i < 15; i++) E.box(0.45 + (i % 3) * 0.1, 0.05, 0.02, M("#5a5466"), [-0.05, 0.2 + i * 0.185, 0.035], { parent: R.b1w });
  E.cyl(0.14, 0.14, 1.05, M("#e8d9b0"), [XS.b1 + 0.8, 3.05, -1.55], { rot: [0, 0, Math.PI / 2], seg: 16 });
  R.b1f = grp(XS.b1 + 0.8, 0.02, -1.55); const fl = E.group(R.b1f, [0, 0, 0]); R.b1fl = fl;
  E.box(0.9, 0.03, 2.6, M("#ffffff"), [0, 0, 1.3], { parent: fl });
  for (let i = 0; i < 12; i++) E.box(0.55, 0.035, 0.06, M("#5a5466"), [-0.05, 0.005, 0.2 + i * 0.2], { parent: fl });
  R.b1r = E.cyl(0.14, 0.14, 1.05, M("#e8d9b0"), [XS.b1 + 0.8, 0.16, -1.5], { rot: [0, 0, Math.PI / 2], seg: 16 });

  // g2: tok git: küçük masa + simit
  g = table(XS.g2 + 0.55, 1.0); E.cyl(0.26, 0.26, 0.03, M("#ffffff"), [0, 0.86, 0], { parent: g, seg: 20 }); R.g2b = bread(g, 0, 0.98); sign(null, "TOK KARNINA", 1.4, 0.34, [XS.g2 + 0.75, 2.02, -1.0], "#2f8a4a", "#ffffff", 80);
  R.g2c = cart(XS.g2 + 1.0, -1.7);

  // b2: reyonda sofra
  R.b2 = table(XS.b2 + 0.1, 2.4, -0.5, "#c4302e");
  R.b2i = [];
  R.b2i.push(E.cyl(0.3, 0.26, 0.32, M("#8f98a6"), [0, 0.82, 0], { parent: R.b2, seg: 16 }));
  for (const dx of [-0.85, -0.45, 0.5, 0.9]) R.b2i.push(E.cyl(0.19, 0.19, 0.03, M("#ffffff"), [dx, 0.83, 0.1], { parent: R.b2, seg: 16 }));
  R.b2i.push(bread(R.b2, -0.65, 0.92, -0.15)); R.b2i.push(bread(R.b2, 0.7, 0.92, -0.15));
  cart(XS.b2 - 1.5, -2.0); cart(XS.b2 + 1.5, -2.0);

  // g3: son tüketim tarihi
  g = table(XS.g3 + 0.55, 1.1); const mk = milk(g, 0, 0.82, 0); mk.scale.set(2.2, 2.2, 2.2);
  R.g3 = sign(null, "S.T.T.: 30.12", 1.4, 0.38, [XS.g3 + 0.7, 2.1, -0.7], "#fbf5ea", "#c4302e", 90);

  // b3: yoğurt sırası + dürbün + saat
  shelf(XS.b3 - 2.6, -3.0, 2);
  g = table(XS.b3 + 0.35, 2.2, -0.6);
  R.b3y = [-0.9, -0.54, -0.18, 0.18, 0.54, 0.9].map((dx) => yogurt(g, dx, 0.82, 0));
  R.bin = E.group(null, [XS.b3 - 0.75, 1.55, -0.2]);
  for (const dy of [-0.14, 0.14]) { E.cyl(0.11, 0.08, 0.42, M("#2b2633"), [dy, -0.2, 0], { parent: R.bin, rot: [Math.PI / 2, 0, 0], seg: 14 }); }
  E.box(0.16, 0.07, 0.1, M("#2b2633"), [0, -0.03, 0], { parent: R.bin }); R.bin.rotation.y = 0.9;
  const ck = grp(XS.b3 + 0.8, 2.55, -2.6); E.cyl(0.55, 0.55, 0.08, M("#2b2633"), [0, 0, 0], { parent: ck, rot: [Math.PI / 2, 0, 0], seg: 28 }); E.cyl(0.47, 0.47, 0.09, M("#fbf5ea"), [0, 0, 0.01], { parent: ck, rot: [Math.PI / 2, 0, 0], seg: 28 });
  R.h1 = E.group(ck, [0, 0, 0.09]); E.box(0.05, 0.4, 0.02, M("#c4302e"), [0, 0, 0], { parent: R.h1 });
  R.h2 = E.group(ck, [0, 0, 0.1]); E.box(0.08, 0.27, 0.02, M("#1d1622"), [0, 0, 0], { parent: R.h2 });

  // g4: soğuklar en son
  R.g4c = cart(XS.g4 + 0.5, -0.6); load(R.g4c, 2, 1);
  R.g4m = [milk(R.g4c, -0.2, 0.8, 0.05), yogurt(R.g4c, 0.12, 0.8, 0.05), milk(R.g4c, 0.38, 0.8, 0.0)];
  R.g4s = sign(null, "SOĞUKLAR EN SON", 1.5, 0.3, [XS.g4 + 0.65, 2.05, -0.9], "#3f8ad0", "#ffffff", 80);

  // b4: sırtta buzdolabı
  R.fr = E.group(null, [0, 0, 0]);
  E.box(0.95, 2.0, 0.6, M("#f2f5f8"), [0, 0, 0], { parent: R.fr }); E.box(0.97, 0.04, 0.62, M("#9aa4b2"), [0, 1.35, 0], { parent: R.fr });
  for (const y of [0.75, 1.55]) E.box(0.07, 0.35, 0.07, M("#6e7687"), [0.34, y, 0.33], { parent: R.fr });
  for (const [dx, dy, c] of [[-0.2, 1.65, "#e8562e"], [0.05, 1.5, "#f6c64a"], [-0.22, 0.9, "#57a860"]]) E.box(0.14, 0.14, 0.02, M(c), [dx, dy, 0.31], { parent: R.fr });

  // stuck: dört dolu araba + boş ekmek rafı
  R.stc = [-1.35, -0.45, 0.45, 1.35].map((dx, i) => { const c = cart(XS.stuck + dx, -1.0 - (i % 2) * 0.35); c.scale.set(0.82, 0.82, 0.82); load(c, i, 3); return c; });
  R.br = grp(XS.stuck + 0.4, 0, -2.3); E.box(1.6, 0.08, 0.4, M("#8a5a36"), [0, 2.0, 0], { parent: R.br }); E.box(1.6, 0.9, 0.06, M("#6e4528"), [0, 2.0, -0.2], { parent: R.br }); sign(R.br, "EKMEK", 1.8, 0.6, [0, 2.75, -0.12], "#d99a4e", "#1d1622", 90);

  // ask / next
  cart(XS.ask + 0.05, -1.4);
  g = grp(XS.next + 0.45, 0, -1.0); E.box(1.9, 0.45, 1.1, M("#8a5a36"), [0, 0, 0], { parent: g }); E.box(1.85, 0.25, 1.05, M("#f2f5f8"), [0, 0.45, 0], { parent: g }); E.box(1.2, 0.08, 1.08, M("#3f8ad0"), [0.3, 0.7, 0], { parent: g }); E.sphere(0.25, M("#ffffff"), [-0.6, 0.82, 0], { parent: g, scale: [1.3, 0.6, 1.3], seg: 14 }); E.box(0.12, 1.2, 1.1, M("#6e4528"), [-1.0, 0, 0], { parent: g });

  E.actor("tahsin", TAHSIN); E.actor("nermin", NERMIN); E.actor("komsu", KOMSU); E.actor("cocuk", COCUK);
}

export function frame(f, E) {
  const X = E.X, A = [], FX = [];
  let key = null, f0 = 0, f1 = END, wait = false;
  if (f >= END) { wait = true; key = "b" + (f - END + 1); f0 = SEG[key][0]; f1 = SEG[key][1]; }
  else for (const [k, [a, b]] of Object.entries(SEG)) if (f >= a && f < b) { key = k; f0 = a; f1 = b; }
  const dur = f1 - f0, t = wait ? dur - 1 : f - f0, p = wait ? 0 : t / dur, x = XS[key];
  const fw = wait ? 40 : f;
  const st = (seed, o = {}) => ({ blink: wait ? 0 : E.blink(f, seed), ...(wait ? {} : E.idle(f, seed)), ...o });
  const nerm = (o, dx = -0.8) => A.push({ id: "nermin", pos: [x + dx, 0, -0.6], st: st(5, { look: 0.8, ...o }) });
  const hand = (a, b, n = 16) => (Math.floor(f / (n / 2)) % 2 ? a : b);
  const ck = (t0, dx = 1.25, y = 1.6) => { if (t >= t0) FX.push({ kind: "check", pos: [x + dx, y, -0.4], size: 0.38, t: Math.min(1, (t - t0) / 14) }); };
  let camZ = 6.1, lookY = 1.3, camY = 2.0, light = "day";
  const sp = X.smooth, span = X.span;
  const pop = (m, t0, on) => { const k = on ? sp(span(t, t0, t0 + 10)) : 1; m.visible = k > 0.02; m.scale.set(k || 0.01, k || 0.01, k || 0.01); };

  R.g1.forEach((m, i) => pop(m, 28 + i * 13, key === "g1"));
  { const inB = key === "b1"; const a = inB ? sp(span(t, 14, 46)) : 1, b = inB ? sp(span(t, 46, 78)) : 1;
    R.b1w.scale.y = Math.max(0.02, a); R.b1w.position.y = 3.0 * (1 - a); R.b1fl.scale.z = Math.max(0.02, b); R.b1r.position.z = -1.5 + 2.6 * b; R.b1r.visible = !inB || t >= 44; }
  { const inB = key === "b2"; R.b2i.forEach((m, i) => { m.visible = !inB || t >= 30 + i * 5; }); R.b2.position.y = inB ? 2.5 * (1 - sp(span(t, 18, 34))) : 0; }
  pop(R.g3, 22, key === "g3");
  { const inB = key === "b3"; const turns = inB ? sp(span(t, 30, 100)) : 1; R.h1.rotation.z = -turns * Math.PI * 12; R.h2.rotation.z = -Math.PI * 0.1 - turns * Math.PI * 1.1;
    const i = inB && t < 100 ? Math.floor(t / 14) % 6 : 5; R.b3y.forEach((m, j) => { m.position.y = 0.82 + (j === i ? 0.22 : 0); }); }
  { const inG = key === "g4"; R.g4m.forEach((m, i) => { const a = inG ? sp(span(t, 24 + i * 9, 40 + i * 9)) : 1; m.visible = !inG || t >= 24 + i * 9; m.position.y = 0.8 + 1.0 * (1 - a); }); pop(R.g4s, 20, inG); }
  R.bin.visible = key === "b3" && (wait || t >= 26);
  R.fr.visible = key === "b4";

  if (key === "hook") {
    camZ = 6.0;
    A.push({ id: "tahsin", pos: [x - 0.65, 0, -0.5], st: st(1, { face: "wow", arms: hand("up", "present", 14), look: 0.7 }) });
    FX.push({ kind: "sparkle", pos: [x + 0.9, 2.0, -0.6], size: 0.3, t: (t % 24) / 24 });
  } else if (key === "g1") {
    nerm({ face: "happy", arms: t < 78 ? hand("point", "present", 26) : "present" }); ck(78, 1.05, 0.75);
  } else if (key === "b1") {
    camZ = 7.6; camY = 2.6; lookY = 1.3;
    A.push({ id: "tahsin", pos: [x - 0.75, 0, -0.5], st: st(1, { face: t < 30 ? "grin" : t < 62 ? "laugh" : "nervous", arms: t < 62 ? "up" : "shrug", sweat: t >= 62, look: 0.8 }) });
    if (t >= 50 && t < 80) FX.push({ kind: "burst", pos: [x - 0.1, 2.6, -0.3], size: 0.4, t: (t - 50) / 30, opt: { text: "10 M!", size: 64 } });
  } else if (key === "g2") {
    nerm({ face: t < 40 ? "happy" : "laugh", arms: t < 40 ? hand("reach", "present", 14) : "present" }, -0.6); ck(40, 1.05, 1.7);
  } else if (key === "b2") {
    camZ = 7.0; lookY = 1.35;
    A.push({ id: "tahsin", pos: [x - 0.95, 0, -1.1], st: st(1, { face: t < 30 ? "grin" : t < 72 ? "happy" : "laugh", arms: t < 30 ? "up" : hand("reach", "present", 12), look: 0.6 }) });
    const q = sp(span(t, 52, 70)), q2 = sp(span(t, 60, 80));
    A.push({ id: "komsu", pos: [x + 0.9 + 2.6 * (1 - q), 0, -1.1], st: st(6, { face: "happy", arms: q >= 1 ? hand("reach", "present", 14) : "wave", legs: q < 1 ? "walk" : "stand", phase: (f / 14) % 1, look: -0.5 }) });
    A.push({ id: "cocuk", pos: [x + 0.05 + 3 * (1 - q2), 0, -1.15], st: st(7, { face: "wow", arms: "cheer", legs: q2 < 1 ? "run" : "stand", phase: (f / 10) % 1, look: -0.3 }) });
    if (t >= 76) FX.push({ kind: "hearts", pos: [x + 0.1, 2.5, -0.8], size: 0.4, t: (t % 24) / 24 });
  } else if (key === "g3") {
    nerm({ face: t < 30 ? "think" : "happy", arms: t < 45 ? "chin" : "present" }, -0.7); ck(46, 1.1, 1.75);
  } else if (key === "b3") {
    camZ = 7.0; lookY = 1.45;
    light = t < 55 ? "day" : t < 85 ? ["day", "golden", sp(span(t, 55, 85))] : "golden";
    A.push({ id: "tahsin", pos: [x - 1.2, 0, -0.3], st: st(1, { face: t < 26 ? "grin" : t < 90 ? "think" : "nervous", arms: "hold", sweat: t >= 90, look: 0.9 }) });
    if (t >= 86) FX.push({ kind: "zzz", pos: [x - 0.2, 2.45, -0.3], size: 0.35, t: (t % 24) / 24 });
  } else if (key === "g4") {
    nerm({ face: "happy", arms: t < 52 ? hand("reach", "present", 20) : "present" }, -0.75); ck(56, 1.1, 1.75);
  } else if (key === "b4") {
    camZ = 7.2; lookY = 1.35;
    const w = sp(span(t, 4, 62)), tx = x - 2.4 + 2.4 * w;
    const bob = !wait && w < 1 ? 0.07 * Math.abs(Math.sin(f / 5)) : 0;
    R.fr.position.set(tx - 0.28, 0.25 + bob, -1.05); R.fr.rotation.z = -0.14 + (w < 1 ? 0.05 * Math.sin(f / 5) : 0);
    A.push({ id: "tahsin", pos: [tx + 0.05, 0, -0.45], st: st(1, { face: t < 30 ? "determined" : "nervous", arms: "hold", sweat: true, lean: 0.2, legs: w < 1 ? "walk" : "stand", phase: (f / 18) % 1, look: 0.6 }) });
    const q = sp(span(t, 44, 62));
    A.push({ id: "komsu", pos: [x + 1.3 + 2.5 * (1 - q), 0, -0.4], st: st(6, { face: "shock", arms: "up", legs: q < 1 ? "walk" : "stand", phase: (f / 14) % 1, look: -0.8 }) });
    if (t >= 62) FX.push({ kind: "exclaim", pos: [x + 1.3, 2.55, -0.4], size: 0.45, t: Math.min(1, (t - 62) / 12) });
  } else if (key === "stuck") {
    camZ = 8.6; camY = 2.5; lookY = 1.35;
    R.stc.forEach((c, i) => { const a = sp(span(t, i * 7, 18 + i * 7)); c.position.x = XS.stuck + [-1.35, -0.45, 0.45, 1.35][i] + 5 * (1 - a); c.visible = t >= i * 7; });
    A.push({ id: "tahsin", pos: [x - 1.0, 0, 0.3], st: st(1, { face: t < 62 ? "laugh" : "shock", arms: t < 62 ? "cheer" : "up", sweat: t >= 62, look: 0.7 }) });
    if (t >= 66) FX.push({ kind: "question", pos: [x + 0.4, 3.35, -1.5], size: 0.95, t: Math.min(1, (t - 66) / 14) });
  } else if (key === "ask") {
    nerm({ face: "smug", arms: "present", look: 0.3 }, -0.95);
    A.push({ id: "tahsin", pos: [x + 1.0, 0, -0.6], st: st(1, { face: t < 40 ? "nervous" : "grin", arms: "hang", sweat: t < 40, look: -0.3 }) });
  } else if (key === "next") {
    A.push({ id: "tahsin", pos: [x - 0.75, 0.1 * Math.abs(Math.sin(f / 6)), -0.2], st: st(1, { face: t < 45 ? "wow" : "laugh", arms: t < 56 ? "wave" : "cheer" }) });
    FX.push({ kind: "stars", pos: [x + 0.6, 2.0, -0.6], size: 0.4, t: (t % 24) / 24 });
  }

  const full = key === "hook" || key === "stuck" || key === "ask" || key === "next";
  const push = wait ? 0 : sp(p);
  const cx = key === "b3" ? x - 0.1 : x;
  const cam = full
    ? { pos: [cx, key === "stuck" ? camY : 2.2, key === "stuck" ? camZ - 0.4 * push : 5.8 - 0.6 * push], look: [cx, key === "next" ? 1.9 : key === "hook" ? 1.4 : lookY, -1], fov: 46 }
    : { pos: [cx + 0.25 - 0.5 * push * (key[0] === "b" ? -1 : 1), camY, camZ - 0.6 * push], look: [cx, lookY, -1], fov: 46 };
  return { cam, light, dof: { focus: [cx, 1.2, -0.8], amount: key === "stuck" ? 1 : 2 }, actors: A, fx: FX };
}
