// Tuhaf Tahsin #16 · Ya yağmur her gün aynı saatte yağsaydı? (38,5 sn) · 2D çöp adam stili (cizgi-short)
import { TAHSIN } from "./tahsin.js";
import { shot, dof as dof_ } from "./kadraj.js";
export const meta = { fps: 30 };

// [ilk kare, ad]  (work/phrases.json ile hizalı)
const SHOTS = [[0, "hook"], [79, "invent"], [181, "three"], [288, "esnaf"], [336, "manav"], [408, "firin"], [470, "kids"],
  [561, "broken"], [608, "night"], [650, "pajama"], [712, "balcony"], [775, "shrug"], [830, "fact"], [905, "fact2"],
  [978, "end"], [1029, "yarin"], [1105, "yarin2"]];
const END = 1175;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const SX = 60, RX = -200;   // gece mahallesi ve bilgi odası; çarşı x = 0
const CZ = -2.8;            // saat kulesi z
const FACE_Y = 3.6;         // saat kadranı yüksekliği
let R = {};

const MANAV = { skin: "#ffffff", shirt: "#e8e0c8", apron: "#3f8a3a", pants: "#3a3a44", shoes: "#2b2633", hat: "cap", hatCol: "#3f8a3a", moustache: "#3a2a20", build: "stout", seed: 71 };
const FIRINCI = { skin: "#ffffff", shirt: "#ffffff", apron: "#f4efe4", pants: "#5a5a62", shoes: "#2b2633", hat: "chef", hair: "short", hairCol: "#2a1a10", seed: 72 };
const ELA = { skin: "#ffffff", shirt: "#f6c64a", dress: "#f6c64a", shoes: "#e8322e", hair: "long", hairCol: "#7a3a1a", build: "kid", seed: 73 };
const KID2 = { skin: "#ffffff", shirt: "#e8322e", pants: "#2f5fb0", shoes: "#2b2633", hair: "spiky", hairCol: "#2a1a10", build: "kid", seed: 74 };
const KID3 = { skin: "#ffffff", shirt: "#2f8ac8", pants: "#3a3a44", shoes: "#f6c64a", hair: "short", hairCol: "#5a3a1a", build: "kid", seed: 75 };
// pijamalı hâller
const MANAV_P = { skin: "#ffffff", shirt: "#9ac8f0", pants: "#9ac8f0", buttons: true, shoes: "#8a5a36", hair: "short", hairCol: "#3a2a20", moustache: "#3a2a20", build: "stout", seed: 76 };
const FIRINCI_P = { skin: "#ffffff", shirt: "#f3b6c8", pants: "#f3b6c8", buttons: true, shoes: "#8a5a36", hair: "short", hairCol: "#2a1a10", seed: 77 };
const ELA_P = { skin: "#ffffff", shirt: "#c8b0f0", dress: "#c8b0f0", shoes: "#f3b6c8", hair: "long", hairCol: "#7a3a1a", build: "kid", seed: 78 };

export function build(E) {
  const { S, T } = E;
  // ---- çarşı (x = 0) ----
  E.ground(T.grass(), 300, 0.22);
  S.hills(); S.clouds({ y: 30, z: -110 });
  E.plane(60, 9, E.mat("#d9d2c4", { map: T.cobble() }), [0, 0.012, -1.0], { rot: [-Math.PI / 2, 0, 0] });
  S.row(-34, -8.4, -8.0, { seed: 21 });
  S.building(-5.5, -8.0, { w: 5, floors: 2, wall: "#f6c8a2", roof: "#8a3a3a", shop: { text: "MANAV", bg: "#3f8a3a" }, awning: "#3f8a3a" });
  S.building(0, -8.0, { w: 5.6, floors: 3, wall: "#d9e3f0", roof: "#5a6b8a", shop: { text: "KIRTASİYE", bg: "#2f5fb0" }, awning: "#2f5fb0" });
  S.building(5.6, -8.0, { w: 5.2, floors: 2, wall: "#f5e6a8", roof: "#c4553f", shop: { text: "FIRIN", bg: "#c4553f" }, awning: "#c4553f" });
  S.row(8.4, 34, -8.0, { seed: 23 });
  S.lamp(-3.0, -3.6, {}); S.lamp(3.0, -3.6, {});
  S.tree(-9.5, -4.6, { type: "round", s: 1.0 }); S.tree(9.8, -4.4, { type: "round", s: 1.1 });
  S.bench(2.6, -4.2, 0); S.signpost(-2.4, -4.0, "ÇARŞI", { bg: "#8a5ac8", fg: "#ffffff" });
  // saat kulesi
  E.box(1.2, 0.4, 1.2, E.mat("#b8b0a4", { map: T.stone() }), [0, 0, CZ]);
  E.box(0.55, FACE_Y - 0.9, 0.55, E.mat("#8a5ac8"), [0, 0.4, CZ]);
  E.cyl(0.95, 0.95, 0.22, E.mat("#8a5ac8"), [0, FACE_Y, CZ], { rot: [Math.PI / 2, 0, 0], seg: 28, center: true });
  E.cyl(0.82, 0.82, 0.05, E.mat("#fbf5ea"), [0, FACE_Y, CZ + 0.12], { rot: [Math.PI / 2, 0, 0], seg: 28, center: true });
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, big = i % 3 === 0; E.box(big ? 0.08 : 0.05, big ? 0.16 : 0.1, 0.03, E.mat("#2b2633"), [0.68 * Math.sin(a), FACE_Y + 0.68 * Math.cos(a) - (big ? 0.08 : 0.05), CZ + 0.15], { rot: [0, 0, -a] }); }
  R.hour = E.group(null, [0, FACE_Y, CZ + 0.17]); E.box(0.08, 0.42, 0.03, E.mat("#2b2633"), [0, 0, 0], { parent: R.hour });
  R.min = E.group(null, [0, FACE_Y, CZ + 0.19]); E.box(0.05, 0.62, 0.03, E.mat("#e8322e"), [0, 0, 0], { parent: R.min });
  E.sphere(0.06, E.mat("#2b2633"), [0, FACE_Y, CZ + 0.2]);
  // tepedeki bulut simgesi
  for (const [dx, dy, r] of [[-0.25, 0.0, 0.26], [0.05, 0.1, 0.32], [0.33, 0.0, 0.24]]) E.sphere(r, E.mat("#9aa8c0"), [dx, FACE_Y + 1.05 + dy, CZ]);
  for (const dx of [-0.2, 0.05, 0.3]) E.box(0.04, 0.22, 0.04, E.mat("#4a8ad8"), [dx, FACE_Y + 0.62, CZ]);
  E.label(T.sign("YAĞMUR SAATİ", { bg: "#2f5fb0", fg: "#ffffff" }), 1.4, 0.34, [0, 1.6, CZ + 0.29]);
  R.l15 = E.label(T.sign("15:00", { bg: "#1d1622", fg: "#7aff9a", size: 120 }), 0.9, 0.34, [0, 2.15, CZ + 0.29]);
  R.lerr = E.label(T.sign("??:??", { bg: "#1d1622", fg: "#ff5a5a", size: 120 }), 0.9, 0.34, [0, 2.15, CZ + 0.295]);
  // yağmur bulutları (gri küme)
  R.clouds = [];
  for (let i = 0; i < 4; i++) {
    const g = E.group(null, [0, -50, 0]);
    for (let j = 0; j < 5; j++) E.sphere(0.9 + ((i + j) % 3) * 0.25, E.mat(j % 2 ? "#7a849a" : "#8f98ac"), [(j - 2) * 1.0, ((j * 7) % 3) * 0.22, ((j * 5) % 3) * 0.3], { parent: g, scale: [1.2, 0.8, 1] });
    R.clouds.push(g);
  }
  // manav tezgâhı
  S.table(-5.5, -3.4, { w: 2.2, d: 1.0, h: 0.85, col: "#8a5a36" });
  const crate = (parent, pos, col) => { E.box(0.6, 0.28, 0.42, E.mat("#c79a5b", { map: T.planks("#c79a5b", 3) }), pos, { parent }); for (let k = 0; k < 4; k++) E.sphere(0.1, E.mat(col), [pos[0] - 0.18 + (k % 2) * 0.36, pos[1] + 0.3, pos[2] - 0.08 + Math.floor(k / 2) * 0.16], { parent }); };
  R.crates = [];
  for (const [i, col] of [[0, "#e8742c"], [1, "#e8322e"], [2, "#7cc35a"]]) { const g = E.group(null, [0, 0, 0]); crate(g, [0, 0, 0], col); R.crates.push(g); }
  R.tarp = E.box(2.3, 0.55, 1.1, E.mat("#3f6a8a"), [-5.5, 0.84, -3.4]);
  // fırın tezgâhı + büyük şemsiye
  S.table(5.5, -3.4, { w: 2.2, d: 1.0, h: 0.85, col: "#8a5a36", cloth: "#f4efe4" });
  for (let i = 0; i < 6; i++) E.sphere(0.13, E.mat("#d9963a"), [4.8 + (i % 3) * 0.6, 0.98, -3.6 + Math.floor(i / 3) * 0.4], { scale: [1.9, 0.8, 1] });
  R.bigUmb = E.group(null, [5.5, 0, -3.95]);
  E.cyl(0.04, 0.04, 2.9, E.mat("#5a5a62"), [0, 0, 0], { parent: R.bigUmb, seg: 8 });
  E.cone(1.7, 0.6, E.mat("#e8322e"), [0, 2.75, 0], { parent: R.bigUmb, seg: 16 });
  // su birikintileri
  R.puddles = [];
  for (const [x, z, s] of [[-1.05, 0.2, 0.8], [0.2, 0.9, 0.9], [1.35, 0.1, 0.8]]) { const p = E.cyl(0.75 * s, 0.75 * s, 0.02, E.mat("#5a9ad8", { emissive: "#2a5a9a", glow: 0.3 }), [x, 0.015, z], { seg: 22 }); p.scale.z = 0.55; R.puddles.push(p); }
  // el şemsiyeleri
  R.umb = [];
  for (const col of ["#f6c64a", "#2f8ac8", "#e8322e", "#8a5ac8"]) {
    const g = E.group(null, [0, -50, 0]);
    E.cyl(0.02, 0.02, 0.9, E.mat("#2b2633"), [0, -0.9, 0], { parent: g, seg: 6 });
    E.cone(0.75, 0.32, E.mat(col), [0, 0, 0], { parent: g, seg: 12 });
    R.umb.push(g);
  }
  // yağmur damlaları
  R.drops = [];
  const dm = E.mat("#bfe0ff", { emissive: "#8ac0f0", glow: 0.6 });
  for (let i = 0; i < 260; i++) { const d = E.box(0.018, 0.32, 0.018, dm, [0, -50, 0]); d.castShadow = false; d.userData.noink = true; R.drops.push(d); }

  // ---- gece mahallesi (x = SX) ----
  E.plane(60, 6, E.mat("#5c5a62"), [SX, 0.012, 0.6], { rot: [-Math.PI / 2, 0, 0] });
  E.plane(60, 3, E.mat("#d9d2c4", { map: T.cobble() }), [SX, 0.015, -1.8], { rot: [-Math.PI / 2, 0, 0] });
  S.row(SX - 30, SX - 5.2, -6.5, { seed: 31 });
  S.building(SX, -6.5, { w: 9.6, d: 7, floors: 2, wall: "#d9e3f0", roof: "#5a6b8a", door: true });
  S.row(SX + 5.2, SX + 30, -6.5, { seed: 33 });
  S.lamp(SX - 4.4, -2.4, { on: true }); S.lamp(SX + 4.4, -2.4, { on: true });
  // balkonlar (ön yüz z = -3.0)
  R.balc = [];
  for (const bx of [-2.4, 0, 2.4]) {
    E.plane(1.3, 1.5, E.flat("#ffe08a"), [SX + bx, 4.0, -2.98]);
    E.box(2.0, 0.15, 1.0, E.mat("#b8b0a4"), [SX + bx, 3.15, -2.5]);
    E.box(2.0, 0.6, 0.06, E.mat("#2b2f3a"), [SX + bx, 3.3, -2.03]);
    R.balc.push([SX + bx, 3.3, -2.45]);
  }
  E.label(T.sign("PAPATYA SOKAK", { bg: "#2f5fb0", fg: "#ffffff" }), 1.6, 0.36, [SX + 4.9, 2.3, -2.95]);

  // ---- bilgi odası (x = RX), gök mavisi ----
  S.room({ x: RX, w: 9, d: 7, h: 4, wall: T.wallpaper("#cfe6ff", "#b4d6fa", "stripe"), floor: T.planks("#b98a5a"), floorRep: 0.4, door: false, window: false });
  S.shelf(RX - 3.0, -3.25, { seed: 17 }); S.rug(RX, -1.4, 4, 2.6, "#2f5fb0"); S.hangLamp(RX, 4, -1.6, { i: 8, col: "#2f5fb0" });
  E.box(2.6, 1.8, 0.06, E.mat("#ffffff"), [RX + 1.8, 1.3, -3.44]);
  E.box(2.75, 1.95, 0.04, E.mat("#2f5fb0"), [RX + 1.8, 1.22, -3.47]);
  E.label(T.sign("YAĞMUR ORMANI", { bg: "#ffffff", fg: "#3f8a3a", size: 100 }), 2.2, 0.4, [RX + 1.8, 2.6, -3.4]);
  E.label(T.sign("ÖĞLEDEN SONRA", { bg: "#ffffff", fg: "#2f5fb0", size: 110 }), 2.2, 0.45, [RX + 1.8, 2.05, -3.4]);
  for (let i = 0; i < 4; i++) { E.cyl(0.05, 0.07, 0.7 + (i % 2) * 0.25, E.mat("#8a5a36"), [RX + 1.05 + i * 0.5, 1.0, -3.38], { seg: 6 }); E.sphere(0.24, E.mat("#3f8a3a"), [RX + 1.05 + i * 0.5, 1.7 + (i % 2) * 0.25, -3.38], { scale: [1, 0.8, 0.4] }); }
  E.box(0.5, 0.2, 0.05, E.mat("#9aa8c0"), [RX + 2.7, 1.75, -3.38]);
  for (let i = 0; i < 3; i++) E.box(0.03, 0.18, 0.03, E.mat("#4a8ad8"), [RX + 2.55 + i * 0.15, 1.5, -3.37]);
  R.gl = E.label(T.sign("15:00", { bg: "#1d1622", fg: "#7aff9a", size: 120 }), 0.8, 0.3, [RX - 3.0, 2.95, -3.0]);

  // ---- karakterler ----
  E.actor("tahsin", TAHSIN);
  E.actor("manav", MANAV); E.actor("firinci", FIRINCI); E.actor("ela", ELA); E.actor("kid2", KID2); E.actor("kid3", KID3);
  E.actor("manavp", MANAV_P); E.actor("firincip", FIRINCI_P); E.actor("elap", ELA_P);
}

const font = (s, w = 900) => `${w} ${s}px CizgiFont, Nunito, sans-serif`;
const ACC = "#4aa8f0";
const card = (lines, y0 = 300, chh = 520, acc = ACC) => (g, w, h) => {
  const k = w / 1080, x = 90 * k, y = y0 * k, cw = 900 * k, ch = chh * k;
  g.save(); g.fillStyle = "rgba(29,22,34,.9)"; g.beginPath(); g.roundRect(x, y, cw, ch, 36 * k); g.fill();
  g.fillStyle = acc; g.fillRect(x, y, cw, 14 * k);
  g.textAlign = "center"; g.textBaseline = "middle";
  for (const [t, size, col, dy] of lines) { g.font = font(size * k); g.fillStyle = col; g.fillText(t, x + cw / 2, y + dy * k); }
  g.restore();
};
const titleCard = (a) => (g, w, h) => { g.save(); g.globalAlpha = a; card([["YA YAĞMUR", 96, "#fbf5ea", 95], ["HER GÜN AYNI", 86, ACC, 200], ["SAATTE YAĞSAYDI?", 80, ACC, 300]], 190, 390)(g, w, h); g.restore(); };
const tag = (title, sub, col = ACC) => (g, w, h) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = 640 * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = col; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = font(46 * k); g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = font(30 * k, 700); g.fillStyle = col; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  let cam, light = "day", dof = { focus: 4, amount: 6 }, flash = 0, overlay = null, focusPt = null;
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const GREY = (k = 1) => ["day", "night", 0.32 * k];

  // --- dünya (saf) ---
  R.drops.forEach((d) => d.position.set(0, -50, 0));
  R.umb.forEach((u) => u.position.set(0, -50, 0));
  R.clouds.forEach((c) => c.position.set(0, -50, 0));
  // saat: akrep 3'te; yelkovan 11'den 12'ye (181-200), bozulunca döner
  const broken = f >= 575;
  const minA = f < 200 ? -(-Math.PI / 6) * (1 - X.smooth(X.span(f, 181, 200))) : 0;
  R.hour.rotation.z = broken ? -Math.PI / 2 - f * 0.31 : -Math.PI / 2;
  R.min.rotation.z = broken ? f * 0.57 : (f < 181 ? Math.PI / 6 : minA);
  if (f >= 978) { R.hour.rotation.z = -2.6; R.min.rotation.z = 2.9; }
  R.l15.visible = !broken; R.lerr.visible = broken;
  // manav kasaları: 0-350 masada, 350-395 yere istif, sonra branda
  const cu = X.smooth(X.span(f, 352, 392));
  R.crates.forEach((c, i) => {
    const a = [-6.2 + i * 0.7, 0.85, -3.4], b = [-4.05, i * 0.3, -3.0];
    const ui = X.smooth(X.span(f, 352 + i * 12, 372 + i * 12));
    c.position.set(a[0] + (b[0] - a[0]) * ui, a[1] + (b[1] - a[1]) * ui + 0.25 * Math.sin(Math.PI * ui), a[2] + (b[2] - a[2]) * ui);
  });
  R.tarp.visible = (f >= 288 && f < 336) || f >= 395;
  R.tarp.scale.x = f >= 395 && f < 408 ? X.smooth(X.span(f, 395, 405)) : 1;
  R.bigUmb.visible = (f >= 288 && f < 336) || f >= 408;

  const rain = (cx, cz, o = {}) => {
    const { w = 9, d = 6, h = 7, n = 260, speed = 0.42 } = o;
    for (let i = 0; i < Math.min(n, R.drops.length); i++) {
      const rx = ((i * 0.6180339) % 1), rz = ((i * 0.7548776) % 1), ph = ((i * 0.5698403) % 1);
      const y = h - (((f * speed / h) + ph) % 1) * h;
      R.drops[i].position.set(cx + (rx - 0.5) * w, y, cz + (rz - 0.5) * d);
    }
  };
  const umb = (k, p, dx = 0.42) => R.umb[k].position.set(p[0] + dx, (p[1] || 0) + 2.55, p[2] + 0.05);
  const cloudsOver = (cx, cz, u) => R.clouds.forEach((c, i) => c.position.set(cx + (i - 1.5) * 2.6 + (1 - u) * (i % 2 ? 14 : -14), 6.3 + (i % 2) * 0.5, cz - 0.6 - (i % 3) * 0.6));

  switch (sh.name) {
    case "hook": {
      A.push({ id: "tahsin", pos: [0.55, 0, -1.6], st: st(1, { face: "wow", arms: "hold", prop: { kind: "magnifier", hand: "r" }, lean: 0.15, look: -0.6 }) });
      cam = E.camAt(f, [{ f: 0, ...shot("yakin", [0.3, 0, -1.6], { lookDy: 0.2, side: -0.15, scale: 1.35 }) }, { f: 78, ...shot("yakin", [0.3, 0, -1.6], { lookDy: 0.25, side: -0.2, scale: 1.35, push: 0.4 }) }]);
      dof = dof_("yakin", [0.3, 1.8, -1.8]);
      FX.push({ kind: "question", pos: [0.9, 2.6, -1.6], size: 0.35, t: t / 30 });
      overlay = titleCard(1 - X.span(f, 66, 76));
      break;
    }
    case "invent": {
      A.push({ id: "tahsin", pos: [1.3, 0, -1.6], st: st(2, { face: "smug", arms: "present", look: -0.6 }) });
      A.push({ id: "manav", pos: [-5.0, 0, -2.5], st: st(3, { face: "think", arms: "cross", look: 0.6 }) });
      A.push({ id: "firinci", pos: [4.6, 0, -2.5], st: st(4, { face: "wow", arms: "hip", look: -0.6 }) });
      cam = E.camAt(f, [{ f: 79, ...shot("genis", [0.2, 0, -2.0], { side: 0.12, dy: 0.5, lookDy: 0.6 }) }, { f: 180, ...shot("genis", [0.2, 0, -2.0], { side: 0.2, dy: 0.5, lookDy: 0.6, push: 0.3 }) }]);
      dof = dof_("genis", [0.4, 1.4, -2.2]);
      FX.push({ kind: "sparkle", pos: [0, FACE_Y + 0.4, CZ + 0.3], size: 0.5, t: (t % 15) / 15 });
      if (f < 170) overlay = tag("Tuhaf Tahsin", "yağmur saatinin mucidi", "#8a5ac8");
      break;
    }
    case "three": {
      const u = X.smooth(X.span(f, 210, 250));
      cloudsOver(0, CZ, u);
      light = GREY(u);
      if (f >= 262) rain(0, -1.5, { n: Math.round(260 * X.span(f, 262, 280)) });
      A.push({ id: "tahsin", pos: [1.2, 0, -1.4], st: st(2, { face: f < 205 ? "wow" : f < 262 ? "happy" : "laugh", arms: f < 205 ? "point" : "cheer", look: -0.5 }) });
      cam = E.camAt(f, [{ f: 181, ...shot("genis", [0.3, 0, -1.8], { side: -0.1, dy: 0.4, lookDy: 1.9 }) }, { f: 287, ...shot("genis", [0.3, 0, -1.8], { side: -0.16, dy: 0.4, lookDy: 1.7, push: 0.25 }) }]);
      if (f >= 200 && f < 222) FX.push({ kind: "burst", pos: [0.9, FACE_Y + 0.5, CZ + 0.3], size: 0.5, t: (f - 200) / 22, opt: { text: "DING!", size: 60 } });
      flash = flashIn(201, 4) * 0.3;
      dof = dof_("genis", [0.3, 2.2, -2.2]);
      break;
    }
    case "esnaf": {
      light = GREY(); cloudsOver(0, CZ, 1); rain(0, -2.2, { w: 14 });
      const pm = [-1.3, 0, -1.3], pf = [1.5, 0, -1.7];
      A.push({ id: "manav", pos: pm, st: st(3, { face: "smug", arms: "holdR", look: 0.4 }) }); umb(1, pm);
      A.push({ id: "firinci", pos: pf, st: st(4, { face: "happy", arms: "holdR", look: -0.4 }) }); umb(2, pf);
      cam = E.camAt(f, [{ f: 288, ...shot("genis", [0, 0, -1.6], { side: 0.05, dy: 0.3, lookDy: 0.6, scale: 0.9 }) }, { f: 335, ...shot("genis", [0, 0, -1.6], { side: 0.1, dy: 0.3, lookDy: 0.6, scale: 0.9, push: 0.3 }) }]);
      FX.push({ kind: "check", pos: [-1.3, 3.3, -1.3], size: 0.4, t: X.span(f, 296, 306) });
      FX.push({ kind: "check", pos: [1.5, 3.3, -1.7], size: 0.4, t: X.span(f, 306, 316) });
      dof = dof_("genis", [0, 1.3, -2.4]);
      break;
    }
    case "manav": {
      const busy = f >= 350 && f < 400;
      A.push({ id: "manav", pos: [-5.15, 0, -2.6], st: st(3, { face: busy ? "determined" : "smug", arms: busy ? "reach" : "present", look: 0.6, lean: busy ? 0.15 : 0 }) });
      cam = E.camAt(f, [{ f: 336, ...shot("orta", [-5.0, 0, -2.9], { side: 0.15, lookDy: 0.1 }) }, { f: 407, ...shot("orta", [-5.0, 0, -2.9], { side: 0.22, lookDy: 0.1, push: 0.35 }) }]);
      if (f < 398) overlay = tag("Manav Kemal", "saat 14:55: tezgâh toplanıyor", "#3f8a3a");
      if (f >= 395 && f < 408) FX.push({ kind: "check", pos: [-4.4, 2.6, -2.6], size: 0.4, t: X.span(f, 395, 404) });
      dof = dof_("orta", [-5.0, 1.1, -3.0]);
      break;
    }
    case "firin": {
      light = GREY(); cloudsOver(5.5, CZ, 1); rain(5.5, -1.8, { w: 7 });
      A.push({ id: "firinci", pos: [5.55, 0, -2.7], st: st(4, { face: "happy", arms: "present", look: 0.5 }) });
      A.push({ id: "kid3", pos: [4.5, 0, -1.6], st: st(9, { face: "happy", arms: "holdR", prop: { kind: "bag", hand: "l" }, look: 0.6 }) }); umb(3, [4.5, 0, -1.6], 0.32);
      cam = E.camAt(f, [{ f: 408, ...shot("orta", [5.0, 0, -2.4], { side: -0.15, lookDy: 0.45, scale: 1.1 }) }, { f: 469, ...shot("orta", [5.0, 0, -2.4], { side: -0.22, lookDy: 0.45, scale: 1.1, push: 0.3 }) }]);
      if (f < 460) overlay = tag("Fırıncı Nuri", "şemsiyeli ekmek satışı", "#c4553f");
      dof = dof_("orta", [5.2, 1.2, -2.6]);
      break;
    }
    case "kids": {
      light = GREY(); cloudsOver(0, CZ, 1); rain(0.3, 0.2, { w: 9 });
      const J = (ph) => Math.max(0, Math.sin((f / 30) * Math.PI * 1.6 + ph));
      const K = [["ela", [-1.05, 0, 0.2], 0], ["kid2", [0.2, 0, 0.9], 1.6], ["kid3", [1.35, 0, 0.1], 3.1]];
      for (const [id, p, ph] of K) {
        const j = J(ph);
        A.push({ id, pos: [p[0], 0.55 * j, p[2]], st: st(10 + ph, { face: j > 0.1 ? "laugh" : "grin", arms: j > 0.1 ? "up" : "cheer", legs: j > 0.1 ? "run" : "stand", phase: 0.25 }) });
        const land = Math.sin((f / 30) * Math.PI * 1.6 + ph);
        if (land < 0 && land > -0.5) FX.push({ kind: "puff", pos: [p[0], 0.25, p[2] + 0.1], size: 0.55, t: (-land) * 2 });
      }
      cam = E.camAt(f, [{ f: 470, ...shot("genis", [0.15, 0, 0.4], { side: 0.08, dy: -0.6, lookDy: 0.8, scale: 0.72 }) }, { f: 560, ...shot("genis", [0.15, 0, 0.4], { side: -0.06, dy: -0.6, lookDy: 0.8, scale: 0.72, push: 0.3 }) }]);
      if (f >= 500 && f < 524) FX.push({ kind: "burst", pos: [0.4, 1.6, 0.9], size: 0.5, t: (f - 500) / 24, opt: { text: "ŞAP!", size: 64 } });
      dof = dof_("genis", [0.3, 1.0, 0.3]);
      break;
    }
    case "broken": {
      A.push({ id: "tahsin", pos: [1.1, 0, -1.4], st: st(6, { face: f < 575 ? "wow" : "shock", arms: f < 575 ? "point" : "up", look: -0.6, sweat: f >= 575 }) });
      cam = E.camAt(f, [{ f: 561, ...shot("orta", [0.5, 0, -2.0], { side: -0.12, lookDy: 1.6, dy: 0.6 }) }, { f: 607, ...shot("orta", [0.5, 0, -2.0], { side: -0.18, lookDy: 1.6, dy: 0.6, push: 0.3 }) }]);
      { const [sx, sy] = E.shake(f, 575, 0.07, 18); cam.pos[0] += sx; cam.pos[1] += sy; }
      if (f >= 575) { FX.push({ kind: "puff", pos: [0.3, FACE_Y + 0.6, CZ + 0.4], size: 0.6, t: ((f - 575) % 14) / 14 }); FX.push({ kind: "sparkle", pos: [-0.5, FACE_Y, CZ + 0.4], size: 0.4, t: ((f - 575) % 9) / 9 }); }
      if (f >= 575 && f < 597) FX.push({ kind: "burst", pos: [-0.9, FACE_Y + 0.9, CZ + 0.4], size: 0.5, t: (f - 575) / 22, opt: { text: "ZIRT!", size: 60 } });
      flash = flashIn(576, 4) * 0.35;
      dof = dof_("orta", [0.5, 2.3, -2.4]);
      break;
    }
    case "night": {
      light = "night"; rain(SX, -0.6, { w: 14, h: 8 });
      cam = E.camAt(f, [{ f: 608, ...shot("genis", [SX, 0, -1.0], { side: 0.08, dy: 1.0, lookDy: 2.0, scale: 1.15 }) }, { f: 649, ...shot("genis", [SX, 0, -1.0], { side: 0.12, dy: 1.0, lookDy: 2.0, scale: 1.15, push: 0.25 }) }]);
      FX.push({ kind: "zzz", pos: [SX + 3.0, 4.6, -2.6], size: 0.45, t: (t % 30) / 30 });
      FX.push({ kind: "zzz", pos: [SX - 3.0, 4.4, -2.6], size: 0.4, t: ((t + 12) % 30) / 30 });
      overlay = (g, w, h) => { const k = w / 1080; g.save(); g.fillStyle = "rgba(20,14,24,.85)"; g.beginPath(); g.roundRect(330 * k, 240 * k, 420 * k, 130 * k, 26 * k); g.fill(); g.font = font(84 * k); g.fillStyle = "#ff5a5a"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("00:00", 540 * k, 307 * k); g.restore(); };
      dof = dof_("genis", [SX, 2.0, -1.5]);
      break;
    }
    case "pajama": {
      light = "night"; rain(SX, -1.0, { w: 8 });
      const wet = f >= 676;
      A.push({ id: "manavp", pos: [SX - 1.0, 0, -2.2], st: st(11, { face: wet ? "shock" : "sleep", arms: wet ? "up" : "hang", sweat: wet, look: 0.3 }) });
      A.push({ id: "firincip", pos: [SX + 1.0, 0, -2.3], st: st(12, { face: wet ? "angry" : "sleep", arms: wet ? "cross" : "hang", look: -0.3 }) });
      cam = E.camAt(f, [{ f: 650, ...shot("orta", [SX, 0, -2.2], { side: 0.1, lookDy: 0.3, scale: 1.4 }) }, { f: 711, ...shot("orta", [SX, 0, -2.2], { side: 0.15, lookDy: 0.3, scale: 1.4, push: 0.35 }) }]);
      if (!wet) FX.push({ kind: "zzz", pos: [SX - 0.6, 2.6, -2.2], size: 0.35, t: (t % 24) / 24 });
      else FX.push({ kind: "exclaim", pos: [SX - 0.7, 2.6, -2.2], size: 0.4, t: X.span(f, 676, 686) });
      dof = dof_("orta", [SX, 1.2, -2.2]);
      break;
    }
    case "balcony": {
      light = "night"; rain(SX, -0.5, { w: 12, h: 8 });
      const ids = ["manavp", "elap", "firincip"], faces = ["angry", "sad", "angry"], arms = ["cross", "hang", "hip"];
      R.balc.forEach((b, i) => A.push({ id: ids[i], pos: [b[0], 3.22 + (i === 1 ? 0.45 : 0), b[2]], st: st(13 + i, { face: faces[i], arms: arms[i], look: 0, lean: 0.05 }) }));
      A.push({ id: "tahsin", pos: [SX + 0.6, 0, 0.6], st: st(7, { face: "nervous", arms: "holdR", look: 0, sweat: true }) }); umb(0, [SX + 0.6, 0, 0.6]);
      cam = E.camAt(f, [{ f: 712, ...shot("genis", [SX, 0, -1.0], { side: -0.05, dy: 0.8, lookDy: 2.3, scale: 1.25 }) }, { f: 774, ...shot("genis", [SX, 0, -1.0], { side: 0.02, dy: 0.8, lookDy: 2.4, scale: 1.25, push: 0.3 }) }]);
      for (let i = 0; i < 3; i++) if (f >= 722 + i * 8) FX.push({ kind: "anger", pos: [R.balc[i][0] + 0.5, 5.6, -2.3], size: 0.45, t: ((f - 722 - i * 8) % 20) / 20 });
      dof = dof_("genis", [SX, 2.6, -1.5]);
      break;
    }
    case "shrug": {
      light = "night"; rain(SX, 0.4, { w: 7 });
      A.push({ id: "tahsin", pos: [SX + 0.4, 0, 0.6], st: st(8, { face: "nervous", arms: "shrug", sweat: true, look: 0.2 }) });
      R.umb[0].position.set(SX + 1.5, 0.35, 0.9); R.umb[0].rotation.z = 1.3;
      cam = E.camAt(f, [{ f: 775, ...shot("orta", [SX + 0.5, 0, 0.6], { side: 0.12, lookDy: 0.2 }) }, { f: 829, ...shot("orta", [SX + 0.5, 0, 0.6], { side: 0.18, lookDy: 0.25, push: 0.4 }) }]);
      FX.push({ kind: "sweat", pos: [SX + 0.9, 2.5, 0.6], size: 0.3, t: (t % 16) / 16 });
      dof = dof_("orta", [SX + 0.4, 1.2, 0.6]);
      break;
    }
    case "fact": case "fact2": {
      light = "interior";
      const two = sh.name === "fact2";
      A.push({ id: "tahsin", pos: [RX - 0.6, 0, -1.4], st: st(20, { face: "happy", arms: two ? "point" : "present", prop: two ? undefined : { kind: "magnifier", hand: "l" }, look: 0.6 }) });
      cam = two ? E.camAt(f, [{ f: 905, ...shot("orta", [RX + 0.5, 0, -1.8], { side: -0.18, lookDy: 0.7 }) }, { f: 977, ...shot("orta", [RX + 0.5, 0, -1.8], { side: -0.12, lookDy: 0.7, push: 0.3 }) }])
        : E.camAt(f, [{ f: 830, ...shot("genis", [RX + 0.5, 0, -1.6], { side: 0.12, lookDy: 0.75, scale: 0.8 }) }, { f: 904, ...shot("genis", [RX + 0.5, 0, -1.6], { side: 0.18, lookDy: 0.75, scale: 0.75 }) }]);
      const show = X.span(f, 834, 846);
      if (show > 0) overlay = (g, w, h) => { g.save(); g.globalAlpha = show; card([["GERÇEKTE", 54, ACC, 80], ["Ekvator'a yakın", 70, "#fbf5ea", 180], ["yağmur ormanlarında", 64, "#fbf5ea", 265], ["yağış çoğu gün", 72, ACC, 355], ["öğleden sonra gelir", 64, ACC, 445]], 260, 530)(g, w, h); g.restore(); };
      dof = dof_(two ? "orta" : "genis", [RX + 0.3, 1.2, -1.6]);
      break;
    }
    case "end": {
      light = GREY(); cloudsOver(0, CZ, 1); rain(0.4, -1.4, { w: 8 });
      A.push({ id: "tahsin", pos: [0.7, 0, -1.3], st: st(21, { face: "nervous", arms: "shrug", sweat: true, look: -0.3 }) });
      cam = E.camAt(f, [{ f: 978, ...shot("orta", [0.4, 0, -1.6], { lookDy: 0.45, scale: 1.15 }) }, { f: 1028, ...shot("orta", [0.6, 0, -1.4], { lookDy: 0.5, scale: 1.15, push: 0.9 }) }]);
      FX.push({ kind: "question", pos: [0.3, 2.7, -1.3], size: 0.5, t: t / 30 });
      const a = X.span(f, 980, 990);
      overlay = (g, w, h) => { g.save(); g.globalAlpha = a; card([["Peki sen olsan", 80, "#fbf5ea", 95], ["ne yapardın?", 92, ACC, 200]], 210, 290)(g, w, h); g.restore(); };
      dof = dof_("orta", [0.6, 1.3, -1.4]);
      break;
    }
    case "yarin": case "yarin2": {
      light = "interior";
      const jump = 0.12 * Math.abs(Math.sin(f / 6));
      A.push({ id: "tahsin", pos: [RX - 0.3, jump, -1.3], st: st(22, { face: f < 1048 ? "wow" : "laugh", arms: f < 1140 ? "wave" : "cheer", look: 0.3 }) });
      cam = sh.name === "yarin" ? E.camAt(f, [{ f: 1029, ...shot("orta", [RX + 0.3, 0, -1.4], { lookDy: 1.0 }) }, { f: 1104, ...shot("orta", [RX + 0.3, 0, -1.4], { lookDy: 1.0, push: 0.3 }) }])
        : E.camAt(f, [{ f: 1105, ...shot("orta", [RX + 0.2, 0, -1.4], { lookDy: 1.0, side: -0.12, push: 0.3 }) }, { f: END, ...shot("orta", [RX + 0.2, 0, -1.4], { lookDy: 1.0, side: -0.16, push: 0.5 }) }]);
      FX.push({ kind: "stars", pos: [RX + 0.3, 2.6, -1.3], size: 0.45, t: (t % 24) / 24 });
      const a = X.span(f, 1029, 1037), b = X.span(f, 1044, 1054), c = X.span(f, 1106, 1116);
      overlay = (g, w, h) => {
        const k = w / 1080; g.save(); g.globalAlpha = a;
        card([], 180, 560, "#8a5ac8")(g, w, h);
        g.textAlign = "center"; g.textBaseline = "middle";
        g.font = font(150 * k); g.fillStyle = "#c8a8ff"; g.fillText("YARIN", w / 2, (180 + 130) * k);
        g.globalAlpha = a * b; g.font = font(76 * k); g.fillStyle = "#fbf5ea"; g.fillText("Ya internet bir", w / 2, (180 + 270) * k);
        g.fillText("günlüğüne kesilseydi?", w / 2, (180 + 360) * k);
        g.globalAlpha = a * c; g.font = font(50 * k, 800); g.fillStyle = "#f6c64a"; g.fillText("Kaçırmamak için takip et!", w / 2, (180 + 480) * k);
        g.restore();
      };
      dof = dof_("orta", [RX + 0.3, 1.3, -1.4]);
      break;
    }
  }
  if (sh.name !== "shrug") R.umb[0].rotation.z = 0;
  const out = { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
  if (sh.name === "yarin" || sh.name === "yarin2") out.caption = false;
  return out;
}
