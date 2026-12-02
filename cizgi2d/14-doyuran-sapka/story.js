// Tuhaf Tahsin #14 · Ya hiç acıkmasaydık? (39,3 sn) · 2D çöp adam stili (cizgi-short)
import { TAHSIN } from "./tahsin.js";
import { shot, dof as dof_ } from "./kadraj.js";
export const meta = { fps: 30 };

// [ilk kare, ad]  (work/words.json ile hizalı)
const SHOTS = [[0, "hook"], [42, "invent"], [120, "full"], [195, "crowd"], [244, "pots"], [335, "empty"], [373, "simit"],
  [422, "cay"], [460, "sofra"], [507, "komsu"], [566, "zeynep"], [657, "hatoff"], [704, "smell"], [782, "growl"],
  [816, "run"], [868, "fact"], [941, "fact2"], [1009, "end"], [1056, "yarin"]];
const END = 1200;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const LX = 200, RX = -200; // lokanta içi ve bilgi odası x konumları; mahalle meydanı x = 0
let R = {};

const HAT = { hat: "bowler", hatCol: "#f6a63a", hatBand: "#e8322e" }; // doyuran şapka
const H = (s) => ({ ...s, ...HAT });
const HAYRI = { skin: "#ffffff", shirt: "#ffffff", apron: "#f4efe4", pants: "#3a3a44", shoes: "#2b2633", hat: "chef", moustache: "#3a2a20", build: "stout", seed: 51 };
const RUSTEM = { skin: "#ffffff", shirt: "#e8e4dc", jacket: "#b8262e", pants: "#2b3a4a", shoes: "#3a2a20", hat: "cap", hatCol: "#2f5fb0", moustache: "#2a1f16", seed: 52 };
const ZEYNEP = { skin: "#ffffff", shirt: "#f6c64a", dress: "#8a5ac8", shoes: "#e8322e", hair: "long", hairCol: "#3a2418", build: "kid", seed: 53 };
const TEYZE1 = { skin: "#ffffff", shirt: "#3f8a6a", dress: "#3f8a6a", hair: "bun", hairCol: "#9a9a9a", shoes: "#5a3a2a", seed: 54 };
const TEYZE2 = { skin: "#ffffff", shirt: "#c0503a", dress: "#c0503a", hair: "bun", hairCol: "#3a2418", shoes: "#5a3a2a", seed: 55 };
const GENC = { skin: "#ffffff", shirt: "#5fc8f0", pants: "#2b3a4a", hair: "short", hairCol: "#2a1f16", seed: 56 };
const AMCA = { skin: "#ffffff", shirt: "#e8e0c8", jacket: "#6a5a3a", pants: "#3a3a44", hair: "short", hairCol: "#9a9a9a", moustache: "#9a9a9a", seed: 57 };

// 3D doyuran şapka (masada duran)
function hat3d(E, parent, pos) {
  const g = E.group(parent, pos);
  E.cyl(0.26, 0.26, 0.03, E.mat("#f6a63a"), [0, 0, 0], { parent: g, seg: 18 });
  E.sphere(0.17, E.mat("#f6a63a"), [0, 0.03, 0], { parent: g, scale: [1, 1.05, 1] });
  E.cyl(0.175, 0.175, 0.05, E.mat("#e8322e"), [0, 0.04, 0], { parent: g, seg: 18 });
  return g;
}
function pot(E, x, y, z, r = 0.28, col = "#b9c0cc") {
  E.cyl(r, r * 0.95, r * 1.2, E.mat(col, { map: E.T.metal(col) }), [x, y, z], { seg: 16 });
  E.cyl(r * 0.92, r * 0.92, 0.02, E.mat("#e8a33c"), [x, y + r * 1.15, z], { seg: 16 });
}

export function build(E) {
  const { S, T } = E;
  // ---- mahalle meydanı (x = 0) ----
  E.ground(T.cobble(), 300, 0.25);
  S.row(-46, -3.6, -10, { seed: 31 });
  S.building(0, -10, { w: 7, floors: 2, wall: "#f6dca8", roof: "#b8483a", shop: { text: "LOKANTA" }, shutter: "#8a3a3a" });
  S.row(3.6, 46, -10, { seed: 37 });
  S.hills(); S.clouds({ y: 28, z: -100 });
  for (const [x, z] of [[-15.5, -5.4], [9.5, -5.6], [-19, -5.2]]) S.tree(x, z, { type: "round", s: 1.1 });
  S.lamp(-3.0, -5.8, {}); S.lamp(6.4, -5.8, {});
  S.signpost(1.8, -6.3, "HAYRİ USTA", { bg: "#b8262e", fg: "#ffffff" });
  // Tahsin'in tezgâhı (sol)
  S.table(-3.2, -2.6, { w: 1.6, d: 0.8, h: 0.9, col: "#8a5a36" });
  R.hats = [];
  for (const [dx, dz] of [[-0.45, 0.1], [0.05, -0.15], [0.5, 0.12]]) R.hats.push(hat3d(E, null, [-3.2 + dx, 0.9, -2.6 + dz]));
  E.box(0.3, 0.2, 0.2, E.mat("#5a5a62"), [-2.5, 0.9, -2.85]);
  S.signpost(-4.4, -3.4, "DOYURAN ŞAPKA", { bg: "#f6a63a", fg: "#1d1622" });
  S.crate(-4.6, -1.9, 0.7);
  // simit tezgâhı (sağ)
  const sx = 4.2, sz = -3.2;
  E.box(1.4, 0.9, 0.7, E.mat("#b8262e"), [sx, 0.25, sz]);
  E.box(1.5, 0.05, 0.8, E.mat("#e8c45a"), [sx, 1.15, sz]);
  for (const s of [-1, 1]) for (const dz of [-0.3, 0.3]) E.box(0.05, 0.8, 0.05, E.mat("#5a5a62"), [sx + s * 0.7, 1.15, sz + dz]);
  E.box(1.6, 0.06, 0.9, E.mat("#f4efe4"), [sx, 1.95, sz]);
  for (const s of [-0.28, 0.28]) { const w = E.cyl(0.25, 0.25, 0.06, E.mat("#2b2633"), [sx + s * 2, 0.25, sz + 0.37], { rot: [Math.PI / 2, 0, 0], seg: 14 }); }
  R.simit = [];
  for (let i = 0; i < 6; i++) { const m = E.cyl(0.13, 0.13, 0.05, E.mat("#c9822c"), [sx - 0.5 + i * 0.2, 1.2, sz + (i % 2 ? 0.12 : -0.12)], { seg: 12 }); R.simit.push(m); }
  R.cover = E.box(1.5, 0.75, 0.82, E.mat("#2f5fb0"), [sx, 1.2, sz]);
  E.label(T.sign("SİMİT", { bg: "#f6c64a", fg: "#b8262e", size: 120 }), 0.9, 0.3, [sx, 0.55, sz + 0.37]);
  // çay ocağı (sol arka)
  const cx = -6.8, cz = -5.0;
  E.box(2.2, 2.4, 1.4, E.mat("#3f8a6a", { map: T.planks("#3f8a6a", 5) }), [cx, 0, cz]);
  E.label(T.sign("ÇAY OCAĞI", { bg: "#f4efe4", fg: "#b8262e", size: 100 }), 1.8, 0.4, [cx, 2.0, cz + 0.72]);
  E.box(2.3, 0.08, 1.6, E.mat("#d9cbb3"), [cx, 1.05, cz + 0.1]);
  E.cyl(0.18, 0.22, 0.5, E.mat("#d9b45a", { map: T.metal("#d9b45a") }), [cx + 0.5, 1.12, cz + 0.55], { seg: 14 });
  E.sphere(0.08, E.mat("#d9b45a"), [cx + 0.5, 1.68, cz + 0.55]);
  for (const dx of [-0.5, -0.25, 0.0]) E.cyl(0.05, 0.04, 0.13, E.mat("#b8262e", { transparent: true, opacity: 0.85 }), [cx + dx, 1.12, cz + 0.6], { seg: 10 });
  S.chair(cx + 1.4, cz + 1.4, { col: "#8a5a36", rot: -0.6 });
  // akşam sofrası (meydanın sağı, öne)
  S.table(7.4, -1.6, { w: 3.2, d: 1.0, h: 0.78, cloth: "#f4efe4" });
  for (let i = 0; i < 5; i++) E.cyl(0.17, 0.15, 0.03, E.mat("#ffffff"), [6.1 + i * 0.65, 0.79, -1.6], { seg: 14 });
  for (let i = 0; i < 4; i++) { S.chair(6.3 + i * 0.75, -0.85, { col: "#c9822c", rot: Math.PI }); S.chair(6.3 + i * 0.75, -2.35, { col: "#c9822c" }); }
  for (let i = 0; i < 7; i++) E.sphere(0.07, E.mat("#fff3c4", { emissive: "#ffd27a", glow: 1.4 }), [5.6 + i * 0.6, 2.6 - 0.15 * Math.sin((i / 6) * Math.PI), -1.6]);
  E.cyl(0.03, 0.03, 2.7, E.mat("#5a5a62"), [5.4, 0, -1.6], { seg: 6 }); E.cyl(0.03, 0.03, 2.7, E.mat("#5a5a62"), [9.4, 0, -1.6], { seg: 6 });
  // komşu kapıları (sol, binaların önünde)
  S.door(-11.5, -6.4, { col: "#2f5fb0" }); S.door(-9.5, -6.4, { col: "#8a3a3a" });
  E.box(1.5, 0.12, 0.6, E.mat("#c9c3b8"), [-11.5, 0, -6.1]); E.box(1.5, 0.12, 0.6, E.mat("#c9c3b8"), [-9.5, 0, -6.1]);
  S.bush(-13.2, -6.2, 0.7); S.bush(-7.9, -6.6, 0.6);
  // Zeynep'in börek masası
  S.table(-1.0, 1.2, { w: 1.0, d: 0.7, h: 0.72, cloth: "#8a5ac8" });
  E.cyl(0.4, 0.4, 0.04, E.mat("#c9cdd6", { map: T.metal("#c9cdd6") }), [-1.0, 0.73, 1.2], { seg: 20 });
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; E.box(0.16, 0.06, 0.12, E.mat("#e8b45a"), [-1.0 + 0.22 * Math.cos(a), 0.77, 1.2 + 0.22 * Math.sin(a)], { rot: [0, -a, 0] }); }
  E.box(0.18, 0.07, 0.14, E.mat("#e8b45a"), [-1.0, 0.77, 1.2]);

  // ---- lokanta içi (x = 200) ----
  S.room({ x: LX, w: 10, d: 8, h: 3.8, wall: T.wallpaper("#f3e2c0", "#e9cf9e", "stripe"), floor: T.tiles("#e8e0d0", "#b8483a", 8), floorRep: 0.5, window: false, door: false });
  S.door(LX - 4.0, -3.98, { col: "#8a5a36" });
  S.counter(LX - 0.4, -2.7, { w: 3.6, col: "#8a3a3a" });
  const potCols = ["#b9c0cc", "#c9cdd6", "#d9b45a", "#b9c0cc"];
  R.steamSrc = [];
  for (let i = 0; i < 4; i++) { const x = LX - 1.8 + i * 0.95; pot(E, x, 1.18, -2.7, 0.26, potCols[i]); R.steamSrc.push([x, 1.55, -2.7]); }
  S.shelf(LX + 3.4, -3.75, { seed: 6 });
  E.box(2.6, 1.2, 0.06, E.mat("#2b3a2a"), [LX - 0.4, 2.0, -3.95]);
  E.label(T.sign("GÜNÜN MENÜSÜ", { bg: "#2b3a2a", fg: "#f6c64a", size: 90 }), 2.4, 0.4, [LX - 0.4, 2.75, -3.9]);
  E.label(T.sign("MERCİMEK ÇORBASI", { bg: "#2b3a2a", fg: "#ffffff", size: 80 }), 2.4, 0.35, [LX - 0.4, 2.3, -3.9]);
  S.frame(LX + 2.8, 2.3, -3.95, { kind: "landscape", w: 1.0, h: 0.75 });
  S.frame(LX - 3.2, 2.3, -3.95, { kind: "portrait", w: 0.7, h: 0.95 });
  R.tables = [];
  for (const [x, z] of [[LX - 2.4, -0.4], [LX + 0.3, 0.2], [LX + 2.9, -0.5]]) {
    S.table(x, z, { w: 1.2, d: 0.8, h: 0.78, cloth: "#c0303a" });
    S.chair(x - 0.85, z, { col: "#8a5a36", rot: Math.PI / 2 }); S.chair(x + 0.85, z, { col: "#8a5a36", rot: -Math.PI / 2 });
    E.cyl(0.05, 0.05, 0.12, E.mat("#e8e4dc"), [x + 0.3, 0.79, z - 0.2], { seg: 8 });
  }
  R.bowl = E.group(null, [0, -5, 0]);
  E.cyl(0.18, 0.11, 0.12, E.mat("#ffffff"), [0, 0, 0], { parent: R.bowl, seg: 16 });
  E.cyl(0.16, 0.16, 0.02, E.mat("#e8822c"), [0, 0.1, 0], { parent: R.bowl, seg: 16 });
  S.hangLamp(LX - 1.5, 3.8, -0.5, { i: 6, col: "#b8483a" }); S.hangLamp(LX + 1.8, 3.8, -0.5, { i: 6, col: "#b8483a" });

  // ---- bilgi odası (x = -200), şeftali ----
  S.room({ x: RX, w: 9, d: 7, h: 4, wall: T.wallpaper("#fbd9c0", "#f4c4a2", "dots"), floor: T.planks("#b98a5a"), floorRep: 0.4, door: false, window: false });
  S.shelf(RX - 3.0, -3.25, { seed: 11 }); S.rug(RX, -1.4, 4, 2.6, "#c0603a"); S.hangLamp(RX, 4, -1.6, { i: 8, col: "#c0603a" });
  E.box(2.6, 2.0, 0.06, E.mat("#ffffff"), [RX + 1.6, 1.2, -3.44]);
  E.box(2.75, 2.15, 0.04, E.mat("#c0603a"), [RX + 1.6, 1.13, -3.47]);
  E.sphere(0.32, E.mat("#f48fb1"), [RX + 1.0, 2.6, -3.35], { scale: [1.2, 0.9, 0.3] }); // beyin
  E.sphere(0.3, E.mat("#e8822c"), [RX + 2.3, 1.55, -3.35], { scale: [1.3, 0.9, 0.3] }); // mide
  for (let k = 0; k < 5; k++) E.sphere(0.05, E.mat("#2f5fb0"), [RX + 2.1 - k * 0.24, 1.85 + k * 0.17, -3.33]);
  E.label(T.sign("GRELİN", { bg: "#ffffff", fg: "#2f5fb0", size: 120 }), 1.0, 0.3, [RX + 1.2, 1.55, -3.4]);
  E.label(T.sign("ACIKTIM!", { bg: "#ffffff", fg: "#e8322e", size: 110 }), 1.0, 0.28, [RX + 2.1, 2.55, -3.4]);
  S.table(RX - 0.4, -2.9, { w: 1.4, d: 0.7, h: 0.9 });
  E.cyl(0.2, 0.12, 0.14, E.mat("#ffffff"), [RX - 0.4, 0.9, -2.9], { seg: 14 });

  // ---- buhar ----
  R.steam = [];
  const smt = E.mat("#ffffff", { transparent: true, opacity: 0.55 });
  for (let i = 0; i < 40; i++) { const b = E.sphere(0.07, smt, [0, -50, 0], { seg: 8 }); b.castShadow = false; R.steam.push(b); }

  // ---- karakterler ----
  E.actor("tahsin", TAHSIN); E.actor("tahsinH", H(TAHSIN));
  E.actor("hayri", HAYRI); E.actor("rustem", H(RUSTEM)); E.actor("zeynep", H(ZEYNEP));
  E.actor("teyze1", H(TEYZE1)); E.actor("teyze2", H(TEYZE2)); E.actor("genc", H(GENC)); E.actor("amca", H(AMCA));
  E.actor("gencN", GENC);
}

const font = (s, w = 900) => `${w} ${s}px CizgiFont, Nunito, sans-serif`;
const ACC = "#f6a63a";
const card = (lines, y0 = 300, chh = 520, acc = ACC) => (g, w, h) => {
  const k = w / 1080, x = 90 * k, y = y0 * k, cw = 900 * k, ch = chh * k;
  g.save(); g.fillStyle = "rgba(29,22,34,.9)"; g.beginPath(); g.roundRect(x, y, cw, ch, 36 * k); g.fill();
  g.fillStyle = acc; g.fillRect(x, y, cw, 14 * k);
  g.textAlign = "center"; g.textBaseline = "middle";
  for (const [t, size, col, dy] of lines) { g.font = font(size * k); g.fillStyle = col; g.fillText(t, x + cw / 2, y + dy * k); }
  g.restore();
};
const titleCard = (a) => (g, w, h) => { g.save(); g.globalAlpha = a; card([["YA HİÇ", 96, "#fbf5ea", 95], ["ACIKMASAYDIK?", 92, ACC, 200]], 210, 290)(g, w, h); g.restore(); };
const tag = (title, sub, col = ACC) => (g, w, h) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = 560 * k;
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

  // --- dünya (saf) ---
  R.steam.forEach((b) => b.position.set(0, -50, 0));
  let si = 0;
  const steamAt = (x, y, z, n = 6, spread = 0.15, hgt = 0.9, drift = [0, 0]) => {
    for (let i = 0; i < n && si < R.steam.length; i++, si++) {
      const u = (f * 0.02 + i / n) % 1;
      R.steam[si].position.set(x + spread * Math.sin(f / 9 + i * 2) + drift[0] * u, y + u * hgt, z + drift[1] * u);
      R.steam[si].scale.setScalar(0.4 + 1.0 * u);
    }
  };
  // masadaki şapkalar: "kaptı" (230) sonrası yok; Tahsin'inki 97'de başına gider, 685'te masaya döner
  R.hats[0].visible = f < 225; R.hats[2].visible = f < 230;
  R.hats[1].visible = f < 97 || f >= 685;
  // simit tezgâhı örtüsü: "kapattı" (403) ile iner
  const cv = X.smooth(X.span(f, 385, 405));
  R.cover.position.y = 2.0 - 0.8 * cv; R.cover.visible = cv > 0; R.cover.scale.set(1, Math.max(0.01, cv), 1);
  R.bowl.position.set(0, -5, 0);

  switch (sh.name) {
    case "hook": {
      A.push({ id: "tahsin", pos: [-3.0, 0, -1.9], st: st(1, { face: "wow", arms: "point", look: -0.6 }) });
      cam = E.camAt(f, [{ f: 0, ...shot("yakin", [-3.15, 0, -2.1], { lookDy: -0.25, side: -0.25, scale: 1.4 }) }, { f: 41, ...shot("yakin", [-3.15, 0, -2.1], { lookDy: -0.25, side: -0.3, scale: 1.4, push: 0.4 }) }]);
      dof = dof_("yakin", [-3.1, 1.2, -2.3]);
      FX.push({ kind: "question", pos: [-2.6, 2.45, -1.9], size: 0.4, t: t / 30 });
      FX.push({ kind: "sparkle", pos: [-3.15, 1.15, -2.7], size: 0.35, t: (t % 15) / 15 });
      overlay = titleCard(1 - X.span(f, 34, 41));
      break;
    }
    case "invent": {
      const on = f >= 97;
      A.push({ id: on ? "tahsinH" : "tahsin", pos: [-3.0, 0, -1.8], st: st(2, { face: on ? "laugh" : "determined", arms: on ? "cheer" : "reach", look: 0.2 }) });
      cam = E.camAt(f, [{ f: 42, ...shot("genis", [-1.6, 0, -2.2], { side: -0.2, dy: 0.5, lookDy: 0.5 }) }, { f: 119, ...shot("genis", [-1.8, 0, -2.2], { side: -0.12, dy: 0.5, lookDy: 0.5, push: 0.3 }) }]);
      dof = dof_("genis", [-2.6, 1.2, -2.2]);
      if (on) FX.push({ kind: "sparkle", pos: [-3.0, 2.5, -1.8], size: 0.6, t: ((f - 97) % 15) / 15 });
      flash = flashIn(98, 5) * 0.3;
      if (f < 112) overlay = tag("Tuhaf Tahsin", "doyuran şapkanın mucidi", "#e8742c");
      break;
    }
    case "full": {
      const full = f >= 148;
      A.push({ id: "tahsinH", pos: [-3.3, 0, -1.5], st: st(3, { face: full ? "happy" : "smug", arms: full ? "hip" : "present", look: 0.6, lean: full ? -0.15 : 0 }) });
      A.push({ id: "genc", pos: [-1.9, 0, -1.3], st: st(5, { face: full ? "grin" : "wow", arms: full ? "hip" : "hang", look: -0.6, lean: full ? -0.2 : 0 }) });
      cam = E.camAt(f, [{ f: 120, ...shot("orta", [-2.6, 0, -1.5], { side: 0.12 }) }, { f: 194, ...shot("orta", [-2.6, 0, -1.5], { side: 0.05, push: 0.3 }) }]);
      if (full) { FX.push({ kind: "check", pos: [-1.6, 2.3, -1.3], size: 0.4, t: X.span(f, 148, 160) }); FX.push({ kind: "hearts", pos: [-3.0, 2.4, -1.5], size: 0.35, t: ((f - 148) % 20) / 20 }); }
      if (full && f < 165) FX.push({ kind: "puff", pos: [-2.6, 1.2, -1.4], size: 0.5, t: (f - 148) / 17 });
      dof = dof_("orta", [-2.6, 1.2, -1.5]);
      break;
    }
    case "crowd": {
      const wk = (x0, x1, seed) => ({ x: x0 + (x1 - x0) * X.smooth(X.span(f, 195, 235)), st: { legs: f < 235 ? "walk" : "stand", phase: (f / 16 + seed) % 1 } });
      const a = wk(0.5, -1.8, 0.2), b = wk(1.5, -0.9, 0.5), c = wk(-6.5, -4.4, 0.8);
      A.push({ id: "tahsinH", pos: [-3.2, 0, -1.6], st: st(3, { face: "grin", arms: "present", look: 0.5 }) });
      A.push({ id: "teyze1", pos: [a.x, 0, -1.9], st: st(6, { face: "happy", arms: f > 228 ? "cheer" : "hang", ...a.st }) });
      A.push({ id: "amca", pos: [b.x, 0, -0.9], st: st(7, { face: "grin", arms: "wave", ...b.st }) });
      A.push({ id: "teyze2", pos: [c.x, 0, -2.4], st: st(8, { face: "happy", arms: "up", ...c.st }) });
      cam = E.camAt(f, [{ f: 195, ...shot("genis", [-2.0, 0, -1.6], { side: 0.1, dy: 0.8 }) }, { f: 243, ...shot("genis", [-2.0, 0, -1.6], { side: 0.15, dy: 0.8, push: 0.3 }) }]);
      if (f >= 225) FX.push({ kind: "sparkle", pos: [-2.0, 2.4, -1.5], size: 0.6, t: ((f - 225) % 12) / 12 });
      dof = dof_("genis", [-2.2, 1.2, -1.6]);
      break;
    }
    case "pots": {
      light = "interior";
      R.steamSrc.forEach((p) => steamAt(p[0], p[1], p[2], 8, 0.08, 1.1));
      A.push({ id: "hayri", pos: [LX + 1.6, 0, -2.1], st: st(10, { face: f < 300 ? "happy" : "wow", arms: f < 300 ? "present" : "hip", look: -0.5 }) });
      cam = E.camAt(f, [{ f: 244, ...shot("genis", [LX + 0.2, 0, -1.6], { side: 0.08, dy: 0.2, lookDy: 0.3 }) }, { f: 334, ...shot("genis", [LX + 0.2, 0, -1.6], { side: 0.15, dy: 0.2, lookDy: 0.3, push: 0.35 }) }]);
      dof = dof_("genis", [LX + 0.4, 1.2, -1.8]);
      if (f < 325) overlay = tag("Hayri Usta", "lokantanın aşçısı", "#b8262e");
      break;
    }
    case "empty": {
      light = "interior";
      R.steamSrc.forEach((p) => steamAt(p[0], p[1], p[2], 6, 0.08, 1.1));
      A.push({ id: "hayri", pos: [LX + 1.3, 0, -1.6], st: st(10, { face: "sad", arms: "hang", look: -0.3, headTilt: -6 }) });
      cam = E.camAt(f, [{ f: 335, ...shot("orta", [LX + 0.9, 0, -0.8], { side: 0.15, lookDy: 0.1 }) }, { f: 372, ...shot("orta", [LX + 0.9, 0, -0.8], { side: 0.2, lookDy: 0.1, push: 0.3 }) }]);
      FX.push({ kind: "sweat", pos: [LX + 1.9, 2.3, -1.6], size: 0.3, t: (t % 18) / 18 });
      dof = dof_("orta", [LX + 1.0, 1.2, -1.0]);
      break;
    }
    case "simit": {
      const done = f >= 403;
      A.push({ id: "rustem", pos: [4.2, 0, -2.3], st: st(12, { face: done ? "sad" : "neutral", arms: done ? "hang" : "up", look: 0.3 }) });
      cam = E.camAt(f, [{ f: 373, ...shot("orta", [4.2, 0, -2.6], { side: -0.2, lookDy: 0.15 }) }, { f: 421, ...shot("orta", [4.2, 0, -2.6], { side: -0.14, lookDy: 0.15, push: 0.35 }) }]);
      if (done) FX.push({ kind: "dust", pos: [4.2, 1.3, -2.8], size: 0.4, t: X.span(f, 403, 418) });
      if (f < 416) overlay = tag("Simitçi Rüstem", "bugün satış yok", "#2f5fb0");
      dof = dof_("orta", [4.2, 1.2, -2.8]);
      break;
    }
    case "cay": {
      const cxp = -6.8, czp = -5.0;
      if (f < 444) steamAt(cxp + 0.5, 1.75, czp + 0.55, 6, 0.06, 0.8 * (1 - X.span(f, 432, 444)));
      A.push({ id: "genc", pos: [cxp + 1.4, 0, czp + 1.6], st: st(14, { face: f < 447 ? "neutral" : "sleep", arms: "cross", look: -0.4 }) });
      cam = E.camAt(f, [{ f: 422, ...shot("orta", [cxp + 0.6, 0, czp + 0.9], { side: 0.25, lookDy: 0.2 }) }, { f: 459, ...shot("orta", [cxp + 0.6, 0, czp + 0.9], { side: 0.2, lookDy: 0.2, push: 0.3 }) }]);
      if (f >= 447) FX.push({ kind: "zzz", pos: [cxp + 1.6, 2.2, czp + 1.6], size: 0.35, t: ((f - 447) % 20) / 20 });
      dof = dof_("orta", [cxp + 0.6, 1.2, czp + 0.9]);
      break;
    }
    case "sofra": {
      light = ["day", "golden", X.span(f, 460, 490)];
      cam = E.camAt(f, [{ f: 460, ...shot("genis", [7.4, 0, -1.6], { side: -0.25, dy: 1.8, lookDy: -0.3 }) }, { f: 506, ...shot("genis", [7.4, 0, -1.6], { side: -0.18, dy: 1.8, lookDy: -0.1, push: 0.3 }) }]);
      A.push({ id: "amca", pos: [9.8, 0, -3.2], st: st(7, { face: "neutral", arms: "hang", legs: "walk", phase: (f / 16) % 1, look: 0 }), yaw: -1.2 });
      dof = dof_("genis", [7.4, 1.0, -1.6]);
      break;
    }
    case "komsu": {
      light = "golden";
      A.push({ id: "teyze1", pos: [-11.1, 0, -5.4], st: st(6, { face: "neutral", arms: f < 530 ? "wave" : "cross", look: 0.6 }) });
      A.push({ id: "teyze2", pos: [-9.9, 0, -5.4], st: st(8, { face: "neutral", arms: "cross", look: 0.6, headTilt: 8 }) });
      cam = E.camAt(f, [{ f: 507, ...shot("orta", [-10.5, 0, -5.6], { side: 0.1, lookDy: 0.3, scale: 1.15 }) }, { f: 565, ...shot("orta", [-10.5, 0, -5.6], { side: 0.05, lookDy: 0.3, scale: 1.15, push: 0.3 }) }]);
      if (f >= 535) FX.push({ kind: "cross", pos: [-10.5, 2.5, -5.6], size: 0.4, t: X.span(f, 535, 548) });
      dof = dof_("orta", [-10.5, 1.2, -5.6]);
      break;
    }
    case "zeynep": {
      light = "golden";
      steamAt(-1.0, 0.85, 1.2, 4, 0.12, 0.5);
      const lk = Math.sin(f / 12);
      A.push({ id: "zeynep", pos: [-0.2, 0, 1.2], st: st(16, { face: f < 620 ? "happy" : "sad", arms: f < 620 ? "present" : "hang", look: lk }) });
      cam = E.camAt(f, [{ f: 566, ...shot("orta", [-0.6, 0, 1.2], { side: -0.15, scale: 0.9 }) }, { f: 656, ...shot("orta", [-0.6, 0, 1.2], { side: -0.08, scale: 0.9, push: 0.35 }) }]);
      if (f >= 620) FX.push({ kind: "question", pos: [0.1, 1.9, 1.2], size: 0.35, t: ((f - 620) % 30) / 30 });
      if (f < 648) overlay = tag("Zeynep", "babaannesinin böreğiyle", "#8a5ac8");
      dof = dof_("orta", [-0.6, 1.0, 1.2]);
      break;
    }
    case "hatoff": {
      light = "golden";
      const off = f >= 685;
      A.push({ id: off ? "tahsin" : "tahsinH", pos: [-3.0, 0, -1.8], st: st(18, { face: off ? "think" : "neutral", arms: off ? "chin" : "up", look: 0.3 }) });
      cam = E.camAt(f, [{ f: 657, ...shot("orta", [-3.0, 0, -2.0], { side: -0.15 }) }, { f: 703, ...shot("orta", [-3.0, 0, -2.0], { side: -0.1, push: 0.3 }) }]);
      if (off) FX.push({ kind: "puff", pos: [-3.0, 2.3, -1.8], size: 0.4, t: (f - 685) / 15 });
      dof = dof_("orta", [-3.0, 1.2, -2.0]);
      break;
    }
    case "smell": {
      light = "golden";
      steamAt(0, 1.6, -6.2, 14, 0.25, 0.6, [-2.2, 4.2]);
      const sniff = f >= 740;
      A.push({ id: "tahsin", pos: [-1.6, 0, -1.8], st: st(18, { face: sniff ? "wow" : "think", arms: sniff ? "hang" : "chin", lean: sniff ? 0.25 : 0, look: 0.4 }) });
      if (f >= 755) FX.push({ kind: "hearts", pos: [-1.3, 2.4, -1.8], size: 0.4, t: ((f - 755) % 20) / 20 });
      cam = E.camAt(f, [{ f: 704, ...shot("orta", [-0.9, 0, -2.8], { side: -0.3, lookDy: 0.4, scale: 1.25 }) }, { f: 781, ...shot("orta", [-0.9, 0, -2.8], { side: -0.25, lookDy: 0.4, scale: 1.25, push: 0.3 }) }]);
      dof = dof_("orta", [-1.2, 1.3, -2.8]);
      break;
    }
    case "growl": {
      light = "golden";
      A.push({ id: "tahsin", pos: [-1.6, 0, -1.8], st: st(18, { face: f < 794 ? "wow" : "shock", arms: "hold", sweat: f >= 794, look: 0 }) });
      const sk = E.shake(f, 794, 0.05, 12);
      const c = shot("orta", [-1.6, 0, -1.8], { side: 0.1, push: 0.3 });
      cam = { ...c, pos: [c.pos[0] + sk[0], c.pos[1] + sk[1], c.pos[2]] };
      if (f >= 794) FX.push({ kind: "burst", pos: [-1.1, 1.1, -1.5], size: 0.45, t: (f - 794) / 18, opt: { text: "GURUL!", size: 70 } });
      dof = dof_("orta", [-1.6, 1.2, -1.8]);
      break;
    }
    case "run": {
      light = "interior";
      R.steamSrc.forEach((p) => steamAt(p[0], p[1], p[2], 6, 0.08, 1.1));
      const rx = LX - 3.8 + 4.6 * X.smooth(X.span(f, 816, 858));
      A.push({ id: "tahsin", pos: [rx, 0, -1.6], st: st(19, { face: "laugh", arms: f < 858 ? "reach" : "cheer", legs: f < 858 ? "run" : "stand", phase: (f / 8) % 1, look: 0.5 }) });
      A.push({ id: "hayri", pos: [LX + 2.1, 0, -2.2], st: st(10, { face: f < 845 ? "wow" : "laugh", arms: f < 845 ? "hang" : "cheer", look: -0.6 }) });
      if (f < 858) FX.push({ kind: "lines", pos: [rx - 0.5, 1.2, -1.6], size: 0.4, t: (t % 8) / 8 });
      cam = E.camAt(f, [{ f: 816, ...shot("genis", [LX - 0.4, 0, -1.6], { side: 0.05, dy: 0.2, lookDy: 0.2 }) }, { f: 867, ...shot("genis", [LX - 0.1, 0, -1.6], { side: 0.12, dy: 0.2, lookDy: 0.2, push: 0.3 }) }]);
      dof = dof_("genis", [LX, 1.2, -1.8]);
      break;
    }
    case "fact": case "fact2": {
      light = "interior";
      const two = sh.name === "fact2";
      A.push({ id: "tahsin", pos: [RX - 0.6, 0, -1.3], st: st(20, { face: "happy", arms: "present", prop: { kind: "magnifier", hand: "l" }, look: 0.6 }) });
      cam = two ? E.camAt(f, [{ f: 941, ...shot("orta", [RX - 0.1, 0, -1.8], { side: -0.2, lookDy: 0.6 }) }, { f: 1008, ...shot("orta", [RX - 0.1, 0, -1.8], { side: -0.15, lookDy: 0.6, push: 0.3 }) }])
        : E.camAt(f, [{ f: 868, ...shot("genis", [RX + 0.4, 0, -1.5], { side: 0.12, lookDy: 0.7, scale: 0.8 }) }, { f: 940, ...shot("genis", [RX + 0.4, 0, -1.5], { side: 0.18, lookDy: 0.7, scale: 0.75 }) }]);
      const show = X.span(f, 871, 885);
      if (show > 0) overlay = (g, w, h) => { g.save(); g.globalAlpha = show; card([["GERÇEKTE", 54, ACC, 80], ["acıktığımızı", 74, "#fbf5ea", 180], ["beynimize çoğunlukla", 62, "#fbf5ea", 265], ["mideden gelen", 62, "#fbf5ea", 340], ["GRELİN hormonu", 70, ACC, 425], ["haber verir", 62, ACC, 495]], 280, 560)(g, w, h); g.restore(); };
      dof = dof_(two ? "orta" : "genis", [RX + 0.4, 1.2, -1.5]);
      break;
    }
    case "end": {
      light = "interior";
      R.steamSrc.forEach((p) => steamAt(p[0], p[1], p[2], 5, 0.08, 1.1));
      const tx = LX + 0.3, tz = 0.2;
      R.bowl.position.set(tx - 0.1, 0.79, tz + 0.1);
      steamAt(tx - 0.1, 0.95, tz + 0.1, 5, 0.06, 0.5);
      A.push({ id: "tahsin", pos: [tx - 0.1, 0, tz + 0.7], st: st(21, { face: "nervous", arms: "shrug", sweat: true, look: 0 }) });
      A.push({ id: "hayri", pos: [tx + 1.5, 0, tz - 0.7], st: st(10, { face: "laugh", arms: "hip", look: -0.6 }) });
      cam = E.camAt(f, [{ f: 1009, ...shot("orta", [tx + 0.3, 0, tz + 0.7], { lookDy: 0.35 }) }, { f: 1055, ...shot("orta", [tx + 0.2, 0, tz + 0.7], { lookDy: 0.4, push: 0.9 }) }]);
      FX.push({ kind: "question", pos: [tx + 0.3, 2.7, tz + 0.7], size: 0.55, t: t / 30 });
      const a = X.span(f, 1011, 1021);
      overlay = (g, w, h) => { g.save(); g.globalAlpha = a; card([["Peki sen olsan", 80, "#fbf5ea", 95], ["ne yapardın?", 92, ACC, 200]], 210, 290)(g, w, h); g.restore(); };
      dof = dof_("orta", [tx + 0.2, 1.4, tz + 0.7]);
      break;
    }
    case "yarin": {
      light = "interior";
      const jump = 0.12 * Math.abs(Math.sin(f / 6));
      A.push({ id: "tahsin", pos: [RX + 0.2, jump, -1.4], st: st(22, { face: f < 1075 ? "wow" : "laugh", arms: f < 1110 ? "wave" : "cheer", look: 0 }) });
      cam = E.camAt(f, [{ f: 1056, ...shot("orta", [RX + 0.2, 0, -1.4], { lookDy: 1.0 }) }, { f: END, ...shot("orta", [RX + 0.2, 0, -1.4], { lookDy: 1.0, push: 0.35 }) }]);
      FX.push({ kind: "stars", pos: [RX + 0.7, 2.6, -1.4], size: 0.45, t: (t % 24) / 24 });
      const a = X.span(f, 1056, 1064), b = X.span(f, 1072, 1082), c = X.span(f, 1134, 1144);
      overlay = (g, w, h) => {
        const k = w / 1080; g.save(); g.globalAlpha = a;
        card([], 180, 560, "#e8742c")(g, w, h);
        g.textAlign = "center"; g.textBaseline = "middle";
        g.font = font(150 * k); g.fillStyle = "#ffb36a"; g.fillText("YARIN", w / 2, (180 + 130) * k);
        g.globalAlpha = a * b; g.font = font(76 * k); g.fillStyle = "#fbf5ea"; g.fillText("Ya karıncalar insan", w / 2, (180 + 270) * k);
        g.fillText("boyunda olsaydı?", w / 2, (180 + 360) * k);
        g.globalAlpha = a * c; g.font = font(50 * k, 800); g.fillStyle = "#5fc8f0"; g.fillText("Kaçırmamak için takip et!", w / 2, (180 + 480) * k);
        g.restore();
      };
      dof = dof_("orta", [RX + 0.2, 1.3, -1.4]);
      break;
    }
  }
  const out = { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
  if (sh.name === "yarin") out.caption = false;
  return out;
}
