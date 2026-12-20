// Tuhaf Tahsin #28 · Sofra nasıl kurulur? · "Doğrusu / Tahsin'cesi" formatı
// Kare 0..END-1: aktif sahne (tam kare). END..END+3: alt panelin bekleme kareleri (b1..b4 son hâli). Bölünmüş ekran compose.py'de.
import { TAHSIN } from "./tahsin.js";
export const END = 1141;
export const meta = { fps: 30, frames: END + 4, captions: false };

export const SEG = { hook: [0, 40], g1: [40, 140], b1: [140, 247], g2: [247, 328], b2: [328, 430], g3: [430, 505], b3: [505, 607],
  g4: [607, 703], b4: [703, 808], stuck: [808, 922], ask: [922, 1004], next: [1004, END] };
const XS = { hook: -30, stuck: -60, ask: -90, next: -120, g1: 0, g2: 30, g3: 60, g4: 90, b1: 200, b2: 230, b3: 260, b4: 290 };

const NERMIN = { skin: "#ffffff", shirt: "#e8a23a", dress: "#2f8a9a", shoes: "#2b2633", hair: "bun", hairCol: "#8a8a92", glasses: true, seed: 5 };
const KOMSU = { skin: "#ffffff", shirt: "#c4302e", pants: "#3a3a44", shoes: "#1d1622", hair: "short", hairCol: "#1d1622", moustache: "#1d1622", build: "stout", seed: 6 };
const COCUK = { skin: "#ffffff", shirt: "#3f8ad0", pants: "#f6c64a", shoes: "#ffffff", hair: "short", hairCol: "#6b3a1a", build: "kid", seed: 7 };
let R = {};
const STEEL = "#c9ced6";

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
  const table = (x, w = 2.2, z = -0.8) => { const g = grp(x, 0, z); E.box(w, 0.08, 0.9, M("#8a5a36"), [0, 0.78, 0], { parent: g }); for (const dx of [-w / 2 + 0.1, w / 2 - 0.1]) E.box(0.08, 0.76, 0.7, M("#6e4528"), [dx, 0.38, 0], { parent: g }); return g; };
  // masa üstü kuş bakışı katlama panosu; c = yerleşim merkezi
  const board = (x, bx = 0.35) => { const t = table(x, 2.4); const b = E.group(t, [bx, 0.95, -0.05]); b.rotation.x = -0.18;
    E.box(1.7, 1.3, 0.05, M("#f6e7c1"), [0, 0, 0], { parent: b }); E.box(1.7, 0.05, 0.07, M("#8a5a36"), [0, 0, 0.0], { parent: b });
    b.c = E.group(b, [0, 0.65, 0.03]); return b; };
  const fork = (parent, x, y, z = 0.05, sc = 1) => { const g = E.group(parent, [x, y, z]); g.scale.set(sc, sc, sc);
    E.box(0.05, 0.45, 0.02, M(STEEL), [0, -0.38, 0], { parent: g }); E.box(0.17, 0.06, 0.02, M(STEEL), [0, 0.07, 0], { parent: g });
    for (const dx of [-0.06, 0, 0.06]) E.box(0.025, 0.17, 0.02, M(STEEL), [dx, 0.13, 0], { parent: g }); return g; };
  const spoon = (parent, x, y, z = 0.05, sc = 1) => { const g = E.group(parent, [x, y, z]); g.scale.set(sc, sc, sc);
    E.box(0.05, 0.45, 0.02, M(STEEL), [0, -0.4, 0], { parent: g }); E.sphere(0.1, M(STEEL), [0, 0.15, 0], { parent: g, seg: 12, scale: [1, 1.5, 0.2] }); return g; };
  const plateTop = (parent, x, y, z = 0.05) => { const g = E.group(parent, [x, y, z]);
    E.cyl(0.3, 0.3, 0.03, M("#ffffff"), [0, 0, 0], { parent: g, rot: [Math.PI / 2, 0, 0], seg: 24 }); E.cyl(0.2, 0.2, 0.032, M("#dfe8f0"), [0, 0, 0.004], { parent: g, rot: [Math.PI / 2, 0, 0], seg: 24 }); return g; };
  const glassTop = (parent, x, y, z = 0.05) => { const g = E.group(parent, [x, y, z]);
    E.cyl(0.11, 0.11, 0.05, M("#8fc7ee"), [0, 0, 0], { parent: g, rot: [Math.PI / 2, 0, 0], seg: 18 }); E.cyl(0.08, 0.08, 0.052, M("#d9f0ff"), [0, 0, 0.003], { parent: g, rot: [Math.PI / 2, 0, 0], seg: 18 }); return g; };
  const napkin = (parent, x, y, z = 0.05) => { const g = E.group(parent, [x, y, z]);
    E.box(0.2, 0.32, 0.02, M("#c4302e"), [0, -0.16, 0], { parent: g }); E.box(0.2, 0.03, 0.025, M("#e8756f"), [0, 0.0, 0], { parent: g }); return g; };
  const glass3 = (parent, x, y, z = 0) => { const g = E.group(parent, [x, y, z]); E.cyl(0.16, 0.12, 0.3, M("#9fd0f0"), [0, 0, 0], { parent: g, seg: 14 }); return g; };
  const flat = (parent, x, y, z = 0) => { const g = E.group(parent, [x, y, z]); E.cyl(0.32, 0.26, 0.05, M("#ffffff"), [0, 0, 0], { parent: g, seg: 20 }); return g; };

  // hook: masa üstünde gerçek tabak, çatal, kaşık
  let g = table(XS.hook + 0.5);
  E.cyl(0.3, 0.3, 0.04, M("#ffffff"), [0, 0.86, 0], { parent: g, seg: 20 }); E.box(0.05, 0.02, 0.45, M(STEEL), [-0.5, 0.86, 0], { parent: g }); E.box(0.05, 0.02, 0.45, M(STEEL), [0.5, 0.86, 0], { parent: g });

  // g1: çatal sol, kaşık sağ
  R.g1b = board(XS.g1); plateTop(R.g1b.c, 0, 0); R.g1f = fork(R.g1b.c, -0.5, 0); R.g1s = spoon(R.g1b.c, 0.52, 0);

  // b1: kirişe saplı çatallar + iplerde kaşıklar
  g = grp(XS.b1, 0, -0.9); E.box(3.4, 0.14, 0.2, M("#6e4528"), [0.3, 2.5, 0], { parent: g });
  R.b1f = [-0.5, 0.35, 1.2].map((dx) => fork(null, XS.b1 + dx, 0.9, -0.9, 1.1));
  R.b1s = [0.1, 0.95, 1.8].map((dx) => { const st = E.box(0.02, 0.5, 0.02, M("#e8d9b0"), [dx, 2.0, 0], { parent: g }); const sp = spoon(null, XS.b1 + dx, 1.6, -0.9, 1.0); sp.rotation.z = Math.PI; return { st, sp }; });

  // g2: bardak sağ üst
  R.g2b = board(XS.g2); plateTop(R.g2b.c, 0, 0); fork(R.g2b.c, -0.5, 0); spoon(R.g2b.c, 0.52, 0); R.g2g = glassTop(R.g2b.c, 0.55, 0.5);

  // b2: bardak kulesi + tabak
  g = table(XS.b2 + 0.4, 1.8); R.b2g = grp(XS.b2 + 0.4, 0.82, -0.8);
  R.b2gl = [0, 1, 2, 3, 4, 5].map((i) => glass3(R.b2g, 0, 0.3 * i)); R.b2p = flat(null, XS.b2 + 0.4, 2.7, -0.8);

  // g3: peçete çatalın yanına
  R.g3b = board(XS.g3); plateTop(R.g3b.c, 0, 0); fork(R.g3b.c, -0.5, 0); spoon(R.g3b.c, 0.52, 0); glassTop(R.g3b.c, 0.55, 0.5); R.g3n = napkin(R.g3b.c, -0.72, -0.1);

  // b3: peçete bayrakları
  R.b3 = [-0.55, 0.5, 1.35].map((dx) => { const p = grp(XS.b3 + dx, 0, -0.5); E.cyl(0.03, 0.03, 2.1, M("#6e4528"), [0, 0, 0], { parent: p, seg: 6 });
    const f = E.group(p, [0, 1.7, 0]); E.box(0.62, 0.4, 0.02, M("#c4302e"), [0.31, 0, 0], { parent: f }); E.box(0.62, 0.05, 0.025, M("#e8756f"), [0.31, 0.15, 0], { parent: f }); return { p, f }; });

  // g4: tabak masa kenarından biraz içeride
  R.g4b = board(XS.g4); R.g4set = E.group(R.g4b.c, [0, 0, 0]); plateTop(R.g4set, 0, 0); fork(R.g4set, -0.5, 0); spoon(R.g4set, 0.52, 0); glassTop(R.g4set, 0.55, 0.5); napkin(R.g4set, -0.72, -0.1);

  // b4: uzayan masa + tabaklar
  R.b4t = table(XS.b4, 2.4); R.b4p = [-2.0, -1.0, 0, 1.0, 2.0].map((dx) => { const pl = E.cyl(0.22, 0.22, 0.03, M("#ffffff"), [XS.b4 + dx, 0.86, -0.8], { seg: 14 }); return { dx, pl }; });

  // stuck: uzun masa, komşunun salonu
  R.st = table(XS.stuck, 2.4); R.st.scale.x = 1.8; E.box(30, 0.05, 30, E.mat("#b98a5a", { map: T.planks("#b98a5a") }), [XS.stuck, -0.06, 0]);
  R.stp = [-1.8, -0.9, 0, 0.9, 1.8].map((dx) => E.cyl(0.22, 0.22, 0.03, M("#ffffff"), [XS.stuck + dx, 0.86, -0.8], { seg: 14 }));
  E.box(2.4, 3.8, 0.12, M("#d8c4f0"), [XS.stuck + 3.0, 0, -3.0]); E.box(0.9, 1.1, 0.06, M("#f4e2a0"), [XS.stuck + 2.8, 1.4, -2.9]);

  // ask / next
  g = table(XS.ask + 0.05, 1.1); E.cyl(0.3, 0.3, 0.04, M("#ffffff"), [0, 0.86, 0], { parent: g, seg: 20 });
  g = table(XS.next + 0.5, 1.6); E.cyl(0.3, 0.3, 0.04, M("#ffffff"), [0, 0.86, 0], { parent: g, seg: 20 }); E.box(0.05, 0.02, 0.45, M(STEEL), [-0.5, 0.86, 0], { parent: g }); E.box(0.05, 0.02, 0.45, M(STEEL), [0.5, 0.86, 0], { parent: g });
  E.actor("tahsin", TAHSIN); E.actor("nermin", NERMIN); E.actor("komsu", KOMSU); E.actor("cocuk", COCUK);
}

export function frame(f, E) {
  const X = E.X, A = [], FX = [];
  let key = null, f0 = 0, f1 = END, wait = false;
  if (f >= END) { wait = true; key = "b" + (f - END + 1); f0 = SEG[key][0]; f1 = SEG[key][1]; }
  else for (const [k, [a, b]] of Object.entries(SEG)) if (f >= a && f < b) { key = k; f0 = a; f1 = b; }
  const dur = f1 - f0, t = wait ? dur - 1 : f - f0, p = wait ? 0 : t / dur, x = XS[key];
  const st = (seed, o = {}) => ({ blink: wait ? 0 : E.blink(f, seed), ...(wait ? {} : E.idle(f, seed)), ...o });
  const nerm = (o, dx = -0.9) => A.push({ id: "nermin", pos: [x + dx, 0, -0.6], st: st(5, { look: 0.8, ...o }) });
  const tah = (o, dx = -0.9) => A.push({ id: "tahsin", pos: [x + dx, 0, -0.6], st: st(1, { look: 0.8, ...o }) });
  const hand = (a, b, n = 16) => (Math.floor(f / (n / 2)) % 2 ? a : b);
  const ck = (t0, dx = 1.3) => { if (t >= t0) FX.push({ kind: "check", pos: [x + dx, 1.9, -0.7], size: 0.4, t: Math.min(1, (t - t0) / 14) }); };
  let shake = 0, camZ = 6.1, lookY = 1.25, camY = 2.0;
  const sp = X.smooth, span = X.span;

  // g1
  { const a = sp(span(t, 22, 52)), b = sp(span(t, 66, 90)); const inG = key === "g1";
    R.g1f.position.set(-0.5, inG ? 1.2 * (1 - a) : 0, 0.05); R.g1f.rotation.z = inG ? 0.8 * (1 - a) : 0;
    R.g1s.position.set(0.52, inG ? 1.2 * (1 - b) : 0, 0.05); R.g1s.rotation.z = inG ? -0.8 * (1 - b) : 0;
    R.g1f.visible = !inG || t >= 18; R.g1s.visible = !inG || t >= 60; }
  // g2 glass
  { const a = sp(span(t, 36, 70)); const inG = key === "g2"; R.g2g.position.set(0.55 + (inG ? 0.5 * (1 - a) : 0), 0.5 + (inG ? 1.0 * (1 - a) : 0), 0.05); R.g2g.visible = !inG || t >= 30; }
  // g3 napkin
  { const a = sp(span(t, 40, 66)); const inG = key === "g3"; R.g3n.position.set(-0.72 - (inG ? 0.5 * (1 - a) : 0), -0.1 + (inG ? 1.0 * (1 - a) : 0), 0.05); R.g3n.visible = !inG || t >= 34; }
  // g4 set
  { const a = sp(span(t, 38, 76)); R.g4set.position.y = key === "g4" ? -0.4 * (1 - a) : 0; }
  // b1
  { const inB = key === "b1";
    R.b1f.forEach((m, i) => { const a = sp(span(t, 28 + i * 9, 56 + i * 9)); m.visible = !inB || t >= 26 + i * 9; m.position.y = 0.9 + 1.33 * a; m.rotation.z = (inB ? 6.28 * a : 0); });
    R.b1s.forEach((o, i) => { const v = !inB || t >= 70 + i * 9; const k = sp(span(t, 70 + i * 9, 84 + i * 9)); o.st.visible = v; o.sp.visible = v; o.sp.position.y = 1.6 + 0.5 * (1 - k); o.sp.rotation.z = Math.PI + 0.12 * Math.sin((wait ? 20 : f) / 6 + i) * k; }); }
  // b2
  { const inB = key === "b2";
    R.b2gl.forEach((m, i) => { m.visible = !inB || t >= 24 + i * 6; const k = sp(span(t, 24 + i * 6, 32 + i * 6)); m.scale.set(k || 0.01, k || 0.01, k || 0.01); });
    const a = sp(span(t, 66, 92)); R.b2p.visible = !inB || t >= 64; R.b2p.position.set(XS.b2 + 0.4 + 1.6 * (1 - a), 2.62 + 0.8 * (1 - a), -0.8);
    const w = t > 92 ? 0.05 * Math.sin((wait ? 30 : f) / 3) * Math.min(1, (t - 92) / 8) : 0; R.b2g.rotation.z = w; R.b2p.rotation.z = w * 0.5; R.b2p.position.x += w * 2.2; }
  // b3
  R.b3.forEach((o, i) => { const k = sp(span(t, i === 0 ? 24 : 70 + i * 4, i === 0 ? 50 : 86 + i * 4)); o.p.visible = key !== "b3" || t >= (i === 0 ? 22 : 68 + i * 4); o.p.scale.set(1, k || 0.01, 1);
    o.f.rotation.y = 0.55 * Math.sin((wait ? 40 : f) / 4 + i * 1.7); o.f.rotation.z = 0.1 * Math.sin((wait ? 40 : f) / 5 + i); });
  // b4
  { const inB = key === "b4"; const a = sp(span(t, 26, 62)); R.b4t.scale.x = 0.4 + 1.6 * (inB ? a : 1);
    R.b4p.forEach((o) => { o.pl.visible = !inB || t >= 62 + Math.abs(o.dx) * 3; }); }

  if (key === "hook") {
    A.push({ id: "tahsin", pos: [x - 0.9, 0, -0.6], st: st(1, { face: "wow", arms: hand("up", "present", 14), look: 0.7 }) });
    FX.push({ kind: "sparkle", pos: [x + 0.7, 1.9, -0.7], size: 0.3, t: (t % 24) / 24 });
  } else if (key === "g1") {
    nerm({ face: "happy", arms: t < 90 ? hand("reach", "present", 22) : "present" }); ck(92);
  } else if (key === "b1") {
    camZ = 7.0; lookY = 1.4;
    tah({ face: t < 28 ? "grin" : t < 100 ? "shock" : "nervous", arms: t < 100 ? "up" : "shrug", sweat: t >= 100 }, -0.95);
    if (t >= 30 && t < 70) FX.push({ kind: "burst", pos: [x + 0.2, 2.3, -0.3], size: 0.35, t: (t - 30) / 40, opt: { text: "TAK!", size: 60 } });
    if (t >= 84) FX.push({ kind: "stars", pos: [x + 1.7, 2.2, -0.3], size: 0.3, t: (t % 20) / 20 });
  } else if (key === "g2") {
    nerm({ face: "smug", arms: hand("point", "present", 20) }); ck(72);
  } else if (key === "b2") {
    camZ = 7.2; lookY = 1.45;
    tah({ face: t < 60 ? "grin" : t < 96 ? "wow" : "nervous", arms: t < 96 ? "up" : "shrug", sweat: t >= 96 }, -1.1);
    if (t >= 96) FX.push({ kind: "lines", pos: [x + 0.6, 2.4, -0.5], size: 0.45, t: (t % 18) / 18 });
  } else if (key === "g3") {
    nerm({ face: "happy", arms: t < 66 ? "reach" : "present" }); ck(68);
  } else if (key === "b3") {
    camZ = 7.2; lookY = 1.4;
    A.push({ id: "tahsin", pos: [x - 1.0, 0, -0.6], st: st(1, { face: t < 60 ? "grin" : "laugh", arms: t < 60 ? "up" : "cheer", look: 0.5 }) });
    const w = sp(span(t, 66, 80));
    A.push({ id: "komsu", pos: [x + 0.0 + 2.2 * (1 - w), 0, -0.55], st: st(6, { face: "happy", arms: w >= 1 ? "cheer" : "wave", legs: w < 1 ? "walk" : "stand", phase: (f / 14) % 1, look: -0.4 }) });
    A.push({ id: "cocuk", pos: [x + 0.95 + 2.4 * (1 - sp(span(t, 70, 86))), 0, -0.3], st: st(7, { face: "wow", arms: "cheer", legs: t < 86 ? "run" : "stand", phase: (f / 10) % 1, look: -0.5 }) });
    if (t >= 86) FX.push({ kind: "stars", pos: [x + 0.5, 2.5, -0.6], size: 0.35, t: (t % 22) / 22 });
  } else if (key === "g4") {
    nerm({ face: "happy", arms: t < 76 ? hand("reach", "present", 22) : "present" }); ck(84);
  } else if (key === "b4") {
    camZ = 12.5; camY = 2.2; lookY = 1.2;
    const a = sp(span(t, 26, 62)), q = sp(span(t, 58, 84)), q2 = sp(span(t, 62, 90));
    A.push({ id: "tahsin", pos: [x - 2.3 * (0.35 + 0.65 * a) - 0.1, 0, -0.2], st: st(1, { face: t < 62 ? "grin" : t < 96 ? "laugh" : "nervous", arms: t < 96 ? "up" : "shrug", sweat: t >= 96, look: 0.6 }) });
    A.push({ id: "komsu", pos: [x + 5 - 2.7 * q, 0, -0.2], st: st(6, { face: "happy", arms: q >= 1 ? "present" : "wave", legs: q < 1 ? "walk" : "stand", phase: (f / 14) % 1, look: -0.5 }) });
    A.push({ id: "cocuk", pos: [x + 5 - 5.0 * q2, 0, -0.2], st: st(7, { face: "wow", arms: "cheer", legs: q2 < 1 ? "run" : "stand", phase: (f / 10) % 1, look: -0.5 }) });
  } else if (key === "stuck") {
    camZ = 11; camY = 2.4; lookY = 1.2;
    const k = sp(span(t, 34, 52));
    A.push({ id: "tahsin", pos: [x - 2.0, 0, -0.2], st: st(1, { face: t < 34 ? "happy" : "nervous", arms: t < 34 ? "present" : "shrug", sweat: t >= 34, look: 0.8 }) });
    A.push({ id: "komsu", pos: [x + 2.0 + 3 * (1 - k), 0, -0.2], st: st(6, { face: t < 52 ? "happy" : "shock", arms: t < 52 ? "wave" : "present", legs: k < 1 ? "walk" : "stand", phase: (f / 14) % 1, look: -0.8 }) });
    if (t >= 56 && t < 74) FX.push({ kind: "exclaim", pos: [x + 2.0, 2.6, -0.2], size: 0.5, t: (t - 56) / 18 });
  } else if (key === "ask") {
    nerm({ face: "smug", arms: "present", look: 0.3 }, -0.95);
    A.push({ id: "tahsin", pos: [x + 1.0, 0, -0.6], st: st(1, { face: t < 45 ? "nervous" : "grin", arms: "hang", sweat: t < 45, look: -0.3 }) });
  } else if (key === "next") {
    A.push({ id: "tahsin", pos: [x - 0.35, 0.12 * Math.abs(Math.sin(f / 6)), -0.6], st: st(1, { face: t < 45 ? "wow" : "laugh", arms: t < 88 ? "wave" : "cheer" }) });
    FX.push({ kind: "stars", pos: [x + 0.45, 2.2, -0.6], size: 0.4, t: (t % 24) / 24 });
  }

  const full = key === "hook" || key === "stuck" || key === "ask" || key === "next";
  const push = wait ? 0 : sp(p);
  const cx = key === "stuck" ? x : key === "b4" ? x : key === "b1" ? x + 0.3 : key === "b2" ? x : key === "b3" ? x + 0.2 : x;
  const cam = full
    ? { pos: [cx, key === "stuck" ? camY : 2.2, key === "stuck" ? camZ - 0.4 * push : 5.8 - 0.6 * push], look: [cx, key === "next" ? 1.9 : key === "hook" ? 1.4 : lookY, -1], fov: 46 }
    : { pos: [cx + 0.25 - 0.5 * push * (key[0] === "b" ? -1 : 1), camY, camZ - 0.6 * push], look: [cx, lookY, -1], fov: 46 };
  return { cam, light: "day", dof: { focus: [cx, 1.2, -0.8], amount: key === "b4" || key === "stuck" ? 1 : 2 }, actors: A, fx: FX };
}
