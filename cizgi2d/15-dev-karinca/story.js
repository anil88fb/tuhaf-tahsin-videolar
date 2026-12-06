// Tuhaf Tahsin #15 · Ya karıncalar insan boyunda olsaydı? (37,2 sn) · 2D çöp adam stili (cizgi-short)
import { TAHSIN } from "./tahsin.js";
import { shot, dof as dof_ } from "./kadraj.js";
import { drawAnt } from "./karinca.js";
export const meta = { fps: 30 };

// [ilk kare, ad]  (work/phrases.json ile hizalı)
const SHOTS = [[0, "hook"], [66, "invent"], [136, "zap"], [206, "grow"], [271, "nest"], [325, "basket"], [411, "melon"],
  [471, "car"], [540, "ayse"], [621, "dig"], [691, "reverse"], [738, "cube"], [820, "fact"], [885, "fact2"], [940, "end"],
  [986, "yarin"], [1072, "yarin2"]];
const END = 1140;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const SX = 60, RX = -200; // taşınma sokağı ve bilgi odası x konumları; piknik alanı x = 0
const TY = 0.78;          // piknik masası yüksekliği
const HANDY = 1.52;       // dev karıncanın kalkık "elleri"
let R = {};

const MAHMUT = { skin: "#ffffff", shirt: "#e8e0c8", jacket: "#5a6a3a", pants: "#3a3a44", shoes: "#2b2633", hat: "cap", hatCol: "#3a4a6a", moustache: "#9a9a9a", build: "stout", seed: 61 };
const AYSE = { skin: "#ffffff", shirt: "#f6c64a", dress: "#3f8a6a", apron: "#f4efe4", shoes: "#5a3a2a", hair: "bun", hairCol: "#7a7a7a", glasses: true, seed: 62 };
const ANT = (col, seed) => ({ draw: drawAnt, col, seed });

export function build(E) {
  const { S, T } = E;
  // ---- piknik alanı (x = 0) ----
  E.ground(T.grass(), 300, 0.22);
  S.hills(); S.clouds({ y: 28, z: -100 });
  for (const [x, z, s, ty] of [[-5.5, -6, 1.3, "round"], [-9, -4.5, 1.1, "round"], [7.5, -10, 1.2, "pine"], [-3, -11, 1.4, "round"], [3, -13, 1.2, "pine"], [-13, -9, 1.2, "pine"]]) S.tree(x, z, { type: ty, s });
  S.bush(-2.4, -4.6, 0.7); S.bush(2.2, -6.4, 0.6); S.bush(-7.2, -2.2, 0.6);
  S.bench(-4.6, -3.2, 0.3); S.lamp(-3.4, -4.4, {});
  S.signpost(-2.6, -3.6, "PİKNİK ALANI", { bg: "#3f8a3a", fg: "#ffffff" });
  S.rug(-6.2, -3.0, 2.4, 1.8, "#2f5fb0");
  E.sphere(5.6, E.mat("#7cc35a", { map: T.grass() }), [12, -3.2, -9]); // tepe
  // piknik masası
  S.table(0.6, -1.6, { w: 2.1, d: 1.0, h: TY, cloth: "#e8322e" });
  E.plane(2.0, 0.9, E.mat("#ffffff", { map: T.tiles("#e8322e", "#fbf5ea", 6) }), [0.6, TY + 0.005, -1.6], { rot: [-Math.PI / 2, 0, 0] });
  for (const [x, z] of [[0.0, -1.35], [1.0, -1.85]]) E.cyl(0.16, 0.14, 0.02, E.mat("#ffffff"), [x, TY + 0.01, z], { seg: 14 });
  R.apple = E.sphere(0.075, E.mat("#e8322e"), [0.85, TY + 0.075, -1.3]);
  // sepet
  R.basket = E.group(null, [1.3, TY, -1.75]);
  E.box(0.55, 0.32, 0.38, E.mat("#c9944a", { map: T.planks("#c9944a", 6) }), [0, 0, 0], { parent: R.basket });
  E.box(0.57, 0.04, 0.4, E.mat("#e8322e"), [0, 0.32, 0], { parent: R.basket });
  for (const s of [-1, 1]) E.box(0.04, 0.28, 0.04, E.mat("#8a5a36"), [s * 0.22, 0.34, 0], { parent: R.basket });
  E.box(0.48, 0.04, 0.04, E.mat("#8a5a36"), [0, 0.6, 0], { parent: R.basket });
  // karpuz
  R.melon = E.group(null, [0.05, TY, -1.8]);
  E.sphere(0.24, E.mat("#3f8a3a"), [0, 0.2, 0], { parent: R.melon, scale: [1.3, 0.85, 1] });
  for (let i = 0; i < 5; i++) E.sphere(0.243, E.mat("#2a5a2a"), [0, 0.2, 0], { parent: R.melon, scale: [1.3 * (0.2 + i * 0.2), 0.86, 1.005 * (1 - i * 0.0)] }).visible = i === 2;
  // büyütme ışını makinesi (tripod + dönen kafa)
  const mx = -0.9, mz = -2.2;
  for (const [dx, dz] of [[-0.18, 0.12], [0.18, 0.12], [0, -0.2]]) E.cyl(0.025, 0.025, 1.0, E.mat("#5a5a62"), [mx + dx, 0, mz + dz], { seg: 6 });
  E.label(T.sign("BÜYÜTME IŞINI", { bg: "#8a5ac8", fg: "#ffffff" }), 0.8, 0.22, [mx, 0.62, mz + 0.16]);
  R.head = E.group(null, [mx, 1.0, mz]);
  R.barrel = E.group(R.head, [0, 0, 0]);
  E.sphere(0.16, E.mat("#8a5ac8"), [0, 0, 0], { parent: R.barrel });
  E.cyl(0.1, 0.13, 0.42, E.mat("#b8b8c8", { map: T.metal("#b8b8c8") }), [0.05, 0, 0], { parent: R.barrel, rot: [0, 0, -Math.PI / 2], seg: 14 });
  E.cyl(0.16, 0.08, 0.1, E.mat("#e8742c"), [0.45, 0, 0], { parent: R.barrel, rot: [0, 0, -Math.PI / 2], seg: 14 });
  R.tipG = E.sphere(0.06, E.mat("#9dff7a", { emissive: "#7aff4a", glow: 1.6 }), [0.57, 0, 0], { parent: R.barrel });
  R.tipR = E.sphere(0.06, E.mat("#ff8a8a", { emissive: "#ff4a4a", glow: 1.6 }), [0.57, 0, 0], { parent: R.barrel });
  E.box(0.06, 0.2, 0.06, E.mat("#2b2633"), [-0.1, 0.12, 0], { parent: R.barrel });
  // ışın küreleri
  R.beam = [];
  const bm = E.mat("#c9ff9a", { emissive: "#9dff4a", glow: 1.8 });
  for (let i = 0; i < 26; i++) { const b = E.sphere(0.035, bm, [0, -50, 0], { seg: 8 }); b.castShadow = false; R.beam.push(b); }
  // karınca yuvası
  R.mound = E.group(null, [4.6, 0, -4.4]);
  E.cone(0.7, 0.45, E.mat("#b98a5a", { map: T.dirt() }), [0, 0, 0], { parent: R.mound, seg: 18 });
  E.cyl(0.13, 0.13, 0.02, E.mat("#2b1f16"), [0, 0.43, 0], { parent: R.mound, seg: 12 });
  R.dirt = [];
  for (let i = 0; i < 16; i++) { const d = E.sphere(0.08, E.mat("#9a6e44"), [0, -50, 0], { seg: 8 }); d.castShadow = false; R.dirt.push(d); }

  // ---- taşınma sokağı (x = SX) ----
  E.plane(70, 5.5, E.mat("#5c5a62"), [SX, 0.01, -0.4], { rot: [-Math.PI / 2, 0, 0] });
  for (let i = -8; i <= 8; i++) E.plane(1.4, 0.14, E.mat("#f4efe4"), [SX + i * 4, 0.02, -0.4], { rot: [-Math.PI / 2, 0, 0] });
  E.plane(70, 3.4, E.mat("#d9d2c4", { map: T.cobble() }), [SX, 0.015, -4.8], { rot: [-Math.PI / 2, 0, 0] });
  S.row(SX - 30, SX + 0.4, -9.6, { seed: 41 });
  S.building(SX + 3.2, -9.6, { w: 5.2, floors: 2, wall: "#f4c4a2", roof: "#8a3a3a", shutter: "#3f8a6a" });
  S.row(SX + 6.1, SX + 30, -9.6, { seed: 43 });
  S.lamp(SX - 6.5, -3.6, {}); S.lamp(SX + 8.5, -3.6, {});
  S.tree(SX + 10.5, -4.6, { type: "round", s: 1.0 }); S.tree(SX - 9.5, -4.6, { type: "round", s: 1.1 });
  S.signpost(SX + 5.6, -4.4, "TAŞINMA GÜNÜ", { bg: "#e8742c", fg: "#ffffff" });
  R.car = S.car(SX - 3.0, -0.9, { col: "#2f8ac8" });
  // koliler
  const box = (parent, pos, s = 1) => { E.box(0.5 * s, 0.4 * s, 0.4 * s, E.mat("#c9a06a", { map: T.planks("#c9a06a", 2) }), pos, { parent }); E.box(0.5 * s + 0.005, 0.03, 0.08, E.mat("#e8d8a8"), [pos[0], pos[1] + 0.4 * s, pos[2]], { parent }); };
  R.boxes = E.group(null, [SX + 3.6, 0, -4.9]);
  for (const p of [[0, 0, 0], [0.52, 0, 0.05], [0.26, 0.4, 0.02]]) box(R.boxes, p);
  R.carry = E.group(null, [0, -50, 0]);
  for (const p of [[-0.27, 0, 0], [0.27, 0, 0], [0, 0.4, 0]]) box(R.carry, p);
  for (const p of [[SX + 2.0, 0, -5.2], [SX + 1.5, 0, -4.9]]) box(null, p, 0.9);
  E.box(0.9, 0.5, 0.5, E.mat("#8a5a36", { map: T.wood("#8a5a36") }), [SX + 4.7, 0, -5.3]);

  // ---- bilgi odası (x = RX), nane yeşili ----
  S.room({ x: RX, w: 9, d: 7, h: 4, wall: T.wallpaper("#c8f0e0", "#a8e0cc", "dots"), floor: T.planks("#b98a5a"), floorRep: 0.4, door: false, window: false });
  S.shelf(RX - 3.0, -3.25, { seed: 13 }); S.rug(RX, -1.4, 4, 2.6, "#3f8a6a"); S.hangLamp(RX, 4, -1.6, { i: 8, col: "#3f8a6a" });
  E.box(2.6, 1.8, 0.06, E.mat("#ffffff"), [RX + 1.8, 1.3, -3.44]);
  E.box(2.75, 1.95, 0.04, E.mat("#3f8a6a"), [RX + 1.8, 1.22, -3.47]);
  E.label(T.sign("KARINCA GÜCÜ", { bg: "#ffffff", fg: "#3f8a6a", size: 110 }), 2.2, 0.4, [RX + 1.8, 2.6, -3.4]);
  E.label(T.sign("10-50 KAT", { bg: "#ffffff", fg: "#e8322e", size: 150 }), 2.2, 0.55, [RX + 1.8, 1.9, -3.4]);
  for (let i = 0; i < 5; i++) E.box(0.28, 0.2 + i * 0.12, 0.05, E.mat(i < 4 ? "#f6c64a" : "#e8322e"), [RX + 0.95 + i * 0.42, 1.45, -3.38]);
  R.dumb = E.group(null, [0, -50, 0]);
  E.cyl(0.035, 0.035, 1.4, E.mat("#5a5a62", { map: T.metal("#5a5a62") }), [-0.7, 0, 0], { parent: R.dumb, rot: [0, 0, -Math.PI / 2], seg: 8 });
  for (const s of [-1, 1]) E.cyl(0.24, 0.24, 0.14, E.mat("#2b2633"), [s * 0.6 - 0.07, 0, 0], { parent: R.dumb, rot: [0, 0, -Math.PI / 2], seg: 18 });

  // ---- karakterler ----
  E.actor("tahsin", TAHSIN);
  E.actor("mahmut", MAHMUT); E.actor("ayse", AYSE);
  const o = { h: 2.2, wide: 1.6 };
  E.actor("k1", ANT("#c4492e", 1), o); E.actor("k2", ANT("#5a3a34", 2), o); E.actor("k3", ANT("#d9772e", 3), o); E.actor("k4", ANT("#8a3a2a", 4), o);
}

const font = (s, w = 900) => `${w} ${s}px CizgiFont, Nunito, sans-serif`;
const ACC = "#e8742c";
const card = (lines, y0 = 300, chh = 520, acc = ACC) => (g, w, h) => {
  const k = w / 1080, x = 90 * k, y = y0 * k, cw = 900 * k, ch = chh * k;
  g.save(); g.fillStyle = "rgba(29,22,34,.9)"; g.beginPath(); g.roundRect(x, y, cw, ch, 36 * k); g.fill();
  g.fillStyle = acc; g.fillRect(x, y, cw, 14 * k);
  g.textAlign = "center"; g.textBaseline = "middle";
  for (const [t, size, col, dy] of lines) { g.font = font(size * k); g.fillStyle = col; g.fillText(t, x + cw / 2, y + dy * k); }
  g.restore();
};
const titleCard = (a) => (g, w, h) => { g.save(); g.globalAlpha = a; card([["YA KARINCALAR", 92, "#fbf5ea", 95], ["İNSAN BOYUNDA", 88, ACC, 200], ["OLSAYDI?", 92, ACC, 300]], 190, 390)(g, w, h); g.restore(); };
const tag = (title, sub, col = ACC) => (g, w, h) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = 600 * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = col; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = font(46 * k); g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = font(30 * k, 700); g.fillStyle = col; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const ant = (seed, o = {}) => ({ blink: E.blink(f, seed + 10), phase: (f / 30 + seed * 0.13) % 1, ...o });
  let cam, light = "day", dof = { focus: 4, amount: 6 }, flash = 0, overlay = null, focusPt = null;
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);

  // --- dünya (saf) ---
  R.beam.forEach((b) => b.position.set(0, -50, 0));
  R.dirt.forEach((b) => b.position.set(0, -50, 0));
  R.carry.position.set(0, -50, 0); R.dumb.position.set(0, -50, 0);
  // makine kafası: elmaya nişan; "ters çevirdi" (700-725) ile bir tur döner, uç kırmızıya geçer
  const aim = -Math.atan2(-1.3 - -2.2, 0.85 - -0.9);
  R.head.rotation.y = aim + 2 * Math.PI * X.smooth(X.span(f, 700, 726));
  R.tipG.visible = f < 712; R.tipR.visible = f >= 712;
  const nozzle = () => { const a = R.head.rotation.y; return [-0.9 + 0.57 * Math.cos(a), 1.0, -2.2 - 0.57 * Math.sin(a)]; };
  const beamTo = (p, amt = 1) => {
    const n = nozzle();
    R.beam.forEach((b, i) => { const u = (i + ((f * 0.6) % 1)) / R.beam.length; if (u > amt) return; b.position.set(n[0] + (p[0] - n[0]) * u, n[1] + (p[1] - n[1]) * u + 0.02 * Math.sin(f / 2 + i), n[2] + (p[2] - n[2]) * u); });
  };
  // küçük karınca: masada yürür (0-206), 170'te ışına girer
  const smallX = -0.15 + 0.75 * X.span(f, 0, 170);
  // sepet: masada; 330-345 kalkar, 345-405 götürülür; sonra yuva yanında
  if (f < 330) R.basket.position.set(1.3, TY, -1.75);
  else if (f < 408) { const u = X.smooth(X.span(f, 345, 405)); R.basket.position.set(1.3 + 3.4 * u, TY + (HANDY - TY) * X.smooth(X.span(f, 330, 342)), -1.75 - 0.55 * X.span(f, 330, 342)); }
  else R.basket.position.set(3.6, 0, -3.6);
  // karpuz: 411'e kadar masada, sonra taşınıyor, sonra yuvada
  if (f < 411) R.melon.position.set(0.05, TY, -1.8);
  else if (f < 471) R.melon.position.set(3.4 + 3.6 * X.smooth(X.span(f, 414, 468)), HANDY + 0.15, -2.75);
  else R.melon.position.set(5.6, 0, -3.5);
  R.melon.scale.setScalar(f >= 411 && f < 471 ? 1.7 : f >= 471 ? 1.7 : 1);
  // araba: 482-505 havaya
  const lift = X.smooth(X.span(f, 482, 506));
  R.car.position.y = 1.15 * lift + (f >= 506 ? 0.03 * Math.sin(f / 5) : 0);
  // koliler: 575'te karıncaya geçer
  R.boxes.visible = f < 575;
  // yuva: 621-690 büyür
  const ms = 1 + 3.2 * X.smooth(X.span(f, 625, 688));
  R.mound.scale.set(ms, ms * 1.25, ms);
  R.mound.visible = f >= 271;

  switch (sh.name) {
    case "hook": {
      A.push({ id: "tahsin", pos: [-0.75, 0, -1.05], st: st(1, { face: "wow", arms: "hold", prop: { kind: "magnifier", hand: "r" }, lean: 0.2, look: 0.7 }) });
      A.push({ id: "k1", pos: [smallX, TY, -1.33], scale: 0.15, st: ant(1, { pose: "walk", face: "happy" }) });
      cam = E.camAt(f, [{ f: 0, ...shot("yakin", [-0.35, 0, -1.2], { lookDy: -0.5, side: 0.15, scale: 1.25 }) }, { f: 65, ...shot("yakin", [-0.3, 0, -1.2], { lookDy: -0.5, side: 0.2, scale: 1.25, push: 0.4 }) }]);
      dof = dof_("yakin", [-0.2, 0.9, -1.3]);
      FX.push({ kind: "question", pos: [-0.4, 2.3, -1.05], size: 0.35, t: t / 30 });
      overlay = titleCard(1 - X.span(f, 56, 65));
      break;
    }
    case "invent": {
      A.push({ id: "tahsin", pos: [-1.7, 0, -1.6], st: st(2, { face: "smug", arms: "present", look: 0.6 }) });
      A.push({ id: "k1", pos: [smallX, TY, -1.33], scale: 0.15, st: ant(1, { pose: "walk", face: "happy" }) });
      cam = E.camAt(f, [{ f: 66, ...shot("genis", [-0.3, 0, -1.7], { side: 0.15, dy: 0.3, lookDy: 0.2 }) }, { f: 135, ...shot("genis", [-0.3, 0, -1.7], { side: 0.22, dy: 0.3, lookDy: 0.2, push: 0.3 }) }]);
      dof = dof_("genis", [-0.6, 1.0, -1.8]);
      FX.push({ kind: "sparkle", pos: [-0.5, 1.3, -2.2], size: 0.35, t: (t % 15) / 15 });
      if (f < 126) overlay = tag("Tuhaf Tahsin", "büyütme ışınının mucidi", "#8a5ac8");
      break;
    }
    case "zap": {
      const hit = f >= 170;
      beamTo(hit ? [smallX, TY + 0.15, -1.33] : [0.85, TY + 0.075, -1.3], X.span(f, 140, 150));
      A.push({ id: "tahsin", pos: [-1.6, 0, -1.5], st: st(2, { face: hit ? "shock" : "determined", arms: hit ? "up" : "point", look: 0.7, sweat: hit }) });
      A.push({ id: "k1", pos: [smallX, TY, -1.33], scale: 0.15, st: ant(1, { pose: hit ? "stand" : "walk", face: hit ? "wow" : "happy" }) });
      cam = E.camAt(f, [{ f: 136, ...shot("orta", [-0.55, 0, -1.4], { side: 0.2, lookDy: -0.05, scale: 1.1 }) }, { f: 205, ...shot("orta", [-0.45, 0, -1.4], { side: 0.26, lookDy: -0.05, scale: 1.1, push: 0.35 }) }]);
      if (hit) FX.push({ kind: "sparkle", pos: [smallX, TY + 0.25, -1.3], size: 0.45, t: ((f - 170) % 10) / 10 });
      flash = flashIn(171, 5) * 0.45;
      dof = dof_("orta", [-0.3, 1.0, -1.4]);
      break;
    }
    case "grow": {
      const g = X.spring(X.span(f, 210, 240));
      const p = [0.6 + (0.25 - 0.6) * g, TY * (1 - X.smooth(X.span(f, 210, 222))), -1.33 + (-0.75 + 1.33) * X.smooth(X.span(f, 210, 222))];
      A.push({ id: "tahsin", pos: [-1.5, 0, -1.0], st: st(3, { face: "shock", arms: "up", sweat: true, lean: -0.2, look: 0.7 }) });
      A.push({ id: "k1", pos: p, scale: 0.15 + 0.85 * g, st: ant(1, { face: f < 240 ? "wow" : "happy", arms: f < 240 ? "hang" : "wave" }), flip: true });
      cam = E.camAt(f, [{ f: 206, ...shot("orta", [-0.6, 0, -0.9], { side: 0.12, scale: 1.3 }) }, { f: 270, ...shot("orta", [-0.6, 0, -0.9], { side: 0.06, scale: 1.3, push: 0.3 }) }]);
      if (f >= 212 && f < 236) FX.push({ kind: "burst", pos: [0.5, 1.2, -0.5], size: 0.6, t: (f - 212) / 24, opt: { text: "BÜYÜ!", size: 70 } });
      flash = flashIn(212, 5) * 0.35;
      dof = dof_("orta", [-0.4, 1.1, -0.9]);
      break;
    }
    case "nest": {
      const pop = (f0) => X.spring(X.span(f, f0, f0 + 20));
      A.push({ id: "k1", pos: [2.0, 0, -2.2], st: ant(1, { face: "happy", arms: "wave" }) });
      const P = [["k2", [3.7, 0, -3.8], 276], ["k3", [5.6, 0, -4.0], 288], ["k4", [4.5, 0, -5.4], 300]];
      for (const [id, pos, f0] of P) { const s = pop(f0); if (s > 0.01) A.push({ id, pos: [pos[0], 0, pos[2]], scale: 0.15 + 0.85 * s, st: ant(+id[1], { face: "happy", arms: f > f0 + 14 ? "up" : "hang" }), flip: pos[0] < 4.6 }); if (f >= f0 && f < f0 + 14) FX.push({ kind: "puff", pos: [pos[0], 0.6, pos[2]], size: 0.6, t: (f - f0) / 14 }); }
      cam = E.camAt(f, [{ f: 271, ...shot("genis", [3.6, 0, -3.6], { side: 0.1, dy: 0.6, lookDy: 0.2 }) }, { f: 324, ...shot("genis", [3.6, 0, -3.6], { side: 0.16, dy: 0.6, lookDy: 0.2, push: 0.3 }) }]);
      dof = dof_("genis", [3.8, 1.0, -3.8]);
      break;
    }
    case "basket": {
      const u = X.smooth(X.span(f, 345, 405)), walking = f >= 345 && f < 405;
      A.push({ id: "tahsin", pos: [-1.7, 0, -1.0], st: st(4, { face: f < 345 ? "wow" : "shock", arms: f < 345 ? "hang" : "up", look: 0.7, sweat: f >= 345 }) });
      for (const [id, dx] of [["k2", -0.45], ["k3", 0.45]]) A.push({ id, pos: [1.3 + dx + 3.4 * u, 0, -2.35], st: ant(+id[1], { pose: walking ? "walk" : "stand", phase: (f / 14 + dx) % 1, face: "happy", arms: f >= 328 ? "up" : "hang" }) });
      cam = E.camAt(f, [{ f: 325, ...shot("genis", [0.8, 0, -1.8], { side: 0.08, dy: 0.2, lookDy: 0.1 }) }, { f: 345, ...shot("genis", [1.0, 0, -1.8], { side: 0.1, dy: 0.2, lookDy: 0.1 }) }, { f: 410, ...shot("genis", [4.0, 0, -2.0], { side: 0.14, dy: 0.2, lookDy: 0.1, push: 0.2 }) }]);
      if (walking) FX.push({ kind: "lines", pos: [1.3 + 3.4 * u - 0.9, 1.0, -2.3], size: 0.4, t: (t % 8) / 8 });
      if (f >= 330 && f < 345) FX.push({ kind: "exclaim", pos: [-1.4, 2.4, -1.0], size: 0.45, t: X.span(f, 330, 340) });
      dof = dof_("genis", [1.4, 1.0, -2.0]);
      break;
    }
    case "melon": {
      const u = X.smooth(X.span(f, 414, 468));
      for (const [id, dx] of [["k1", -0.5], ["k4", 0.5]]) A.push({ id, pos: [3.4 + dx + 3.6 * u, 0, -3.0], st: ant(+id[1], { pose: "walk", phase: (f / 15 + dx) % 1, face: "determined", arms: "up" }) });
      cam = E.camAt(f, [{ f: 411, ...shot("genis", [5.4, 0, -3.0], { side: -0.25, dy: 0.4, lookDy: 0.6 }) }, { f: 470, ...shot("genis", [6.2, 0, -3.0], { side: -0.3, dy: 0.4, lookDy: 0.6, push: 0.2 }) }]);
      FX.push({ kind: "sweat", pos: [4.0 + 3.6 * u, 2.3, -3.0], size: 0.3, t: (t % 16) / 16 });
      dof = dof_("genis", [5.4, 1.2, -3.0]);
      break;
    }
    case "car": {
      for (const [id, x] of [["k2", SX - 4.2], ["k3", SX - 1.9]]) A.push({ id, pos: [x, 0, -0.9], st: ant(+id[1], { face: f < 506 ? "determined" : "happy", arms: f >= 478 ? "up" : "hang" }) });
      A.push({ id: "mahmut", pos: [SX + 0.4, 0, -2.4], st: st(7, { face: f < 495 ? "wow" : "shock", arms: f < 495 ? "hang" : "up", look: -0.7, sweat: f >= 495 }) });
      cam = E.camAt(f, [{ f: 471, ...shot("genis", [SX - 2.2, 0, -1.4], { side: 0.25, dy: 0.6, lookDy: 0.5, scale: 1.3 }) }, { f: 539, ...shot("genis", [SX - 2.2, 0, -1.4], { side: 0.3, dy: 0.6, lookDy: 0.6, scale: 1.3, push: 0.3 }) }]);
      if (f >= 495) FX.push({ kind: "exclaim", pos: [SX + 0.6, 2.5, -2.4], size: 0.45, t: X.span(f, 495, 505) });
      if (f >= 506) FX.push({ kind: "lines", pos: [SX - 3.0, 2.6, -0.9], size: 0.5, t: ((f - 506) % 10) / 10 });
      if (f < 530) overlay = tag("Mahmut Amca", "arabası havada", "#2f8ac8");
      dof = dof_("genis", [SX - 2.0, 1.2, -1.4]);
      break;
    }
    case "ayse": {
      const hold = f >= 575;
      if (hold) R.carry.position.set(SX + 4.3, HANDY + 0.02, -4.1);
      A.push({ id: "ayse", pos: [SX + 2.5, 0, -4.1], st: st(8, { face: "happy", arms: f < 575 ? "present" : "cheer", look: 0.6 }) });
      A.push({ id: "k4", pos: [SX + 4.3, 0, -4.1], st: ant(4, { face: hold ? "happy" : "wow", arms: hold ? "up" : "hang" }), flip: true });
      cam = E.camAt(f, [{ f: 540, ...shot("orta", [SX + 3.5, 0, -4.1], { side: -0.12, lookDy: 0.35, scale: 1.1 }) }, { f: 620, ...shot("orta", [SX + 3.5, 0, -4.1], { side: -0.06, lookDy: 0.4, scale: 1.1, push: 0.3 }) }]);
      if (hold) FX.push({ kind: "hearts", pos: [SX + 2.7, 2.4, -4.1], size: 0.35, t: ((f - 575) % 20) / 20 });
      if (f < 610) overlay = tag("Ayşe Teyze", "bugün taşınıyor", "#3f8a6a");
      dof = dof_("orta", [SX + 3.3, 1.2, -4.1]);
      break;
    }
    case "dig": {
      light = ["day", "golden", X.span(f, 621, 690)];
      for (let i = 0; i < R.dirt.length; i++) {
        const u = ((f * 0.03) + i / R.dirt.length) % 1, a = i * 2.4, r = 0.6 * ms;
        R.dirt[i].position.set(4.6 + Math.cos(a) * (r + u * 1.2), 0.5 * ms + 1.6 * u - 2.2 * u * u, -4.4 + Math.sin(a) * (r * 0.6 + u * 0.8));
      }
      for (const [id, x, z, fl] of [["k2", 2.6, -3.4, false], ["k3", 6.6, -3.6, true], ["k1", 3.4, -2.6, false]]) A.push({ id, pos: [x, 0, z], st: ant(+id[1], { face: "determined", arms: "dig", phase: (f / 20 + +id[1] * 0.3) % 1 }), flip: fl });
      cam = E.camAt(f, [{ f: 621, ...shot("genis", [4.6, 0, -3.4], { side: 0.05, dy: 1.2, lookDy: 0.4, scale: 1.1 }) }, { f: 690, ...shot("genis", [4.6, 0, -3.4], { side: 0.12, dy: 1.4, lookDy: 0.6, scale: 1.25 }) }]);
      FX.push({ kind: "dust", pos: [4.6, 0.8, -3.0], size: 0.8, t: (t % 18) / 18 });
      dof = dof_("genis", [4.6, 1.2, -3.6]);
      break;
    }
    case "reverse": {
      light = "golden";
      A.push({ id: "tahsin", pos: [-1.55, 0, -1.7], st: st(5, { face: "determined", arms: "reach", look: 0.6, lean: 0.15 }) });
      cam = E.camAt(f, [{ f: 691, ...shot("orta", [-1.2, 0, -1.9], { side: 0.18 }) }, { f: 737, ...shot("orta", [-1.2, 0, -1.9], { side: 0.24, push: 0.35 }) }]);
      if (f >= 712) FX.push({ kind: "burst", pos: [-0.5, 1.4, -2.0], size: 0.4, t: (f - 712) / 16, opt: { text: "KÜÇÜLT!", size: 60 } });
      dof = dof_("orta", [-1.2, 1.1, -1.9]);
      break;
    }
    case "cube": {
      light = "golden";
      const u = X.smooth(X.span(f, 740, 772)), happy = f >= 788;
      A.push({ id: "tahsin", pos: [-1.55, 0, -1.6], st: st(5, { face: happy ? "happy" : "wow", arms: happy ? "cheer" : "hang", look: 0.6 }) });
      A.push({ id: "k1", pos: [1.6 - 1.3 * u, 0, -1.3], st: ant(1, { pose: f < 772 ? "walk" : "stand", phase: (f / 14) % 1, face: "happy", arms: "hold", cube: true, blush: happy }), flip: true });
      cam = E.camAt(f, [{ f: 738, ...shot("orta", [-0.6, 0, -1.4], { side: 0.12, scale: 1.2 }) }, { f: 819, ...shot("orta", [-0.6, 0, -1.4], { side: 0.06, scale: 1.2, push: 0.3 }) }]);
      if (happy) FX.push({ kind: "hearts", pos: [-1.3, 2.4, -1.6], size: 0.4, t: ((f - 788) % 20) / 20 });
      dof = dof_("orta", [-0.9, 1.1, -1.4]);
      break;
    }
    case "fact": case "fact2": {
      light = "interior";
      const two = sh.name === "fact2";
      const up = 0.08 * Math.sin(f / 7);
      R.dumb.position.set(RX + 1.2, HANDY + up, -1.55);
      A.push({ id: "k1", pos: [RX + 0.9, 0, -1.6], st: ant(1, { face: "smug", arms: "up", bob: -up * 450 }) });
      A.push({ id: "tahsin", pos: [RX - 0.9, 0, -1.3], st: st(20, { face: "happy", arms: "present", prop: { kind: "magnifier", hand: "l" }, look: 0.6 }) });
      cam = two ? E.camAt(f, [{ f: 885, ...shot("orta", [RX + 0.1, 0, -1.6], { side: -0.18, lookDy: 0.65 }) }, { f: 939, ...shot("orta", [RX + 0.1, 0, -1.6], { side: -0.13, lookDy: 0.65, push: 0.3 }) }])
        : E.camAt(f, [{ f: 820, ...shot("genis", [RX + 0.5, 0, -1.6], { side: 0.12, lookDy: 0.75, scale: 0.8 }) }, { f: 884, ...shot("genis", [RX + 0.5, 0, -1.6], { side: 0.18, lookDy: 0.75, scale: 0.75 }) }]);
      const show = X.span(f, 823, 836);
      if (show > 0) overlay = (g, w, h) => { g.save(); g.globalAlpha = show; card([["GERÇEKTE", 54, ACC, 80], ["karıncalar", 74, "#fbf5ea", 180], ["kendi ağırlıklarının", 62, "#fbf5ea", 265], ["10 ila 50 katını", 76, ACC, 355], ["taşıyabilir", 66, ACC, 445]], 260, 530)(g, w, h); g.restore(); };
      dof = dof_(two ? "orta" : "genis", [RX + 0.3, 1.2, -1.6]);
      break;
    }
    case "end": {
      light = "golden";
      A.push({ id: "tahsin", pos: [-1.2, 0, -1.3], st: st(21, { face: "nervous", arms: "shrug", sweat: true, look: 0.5 }) });
      A.push({ id: "k1", pos: [0.55, 0, -1.6], st: ant(1, { face: "happy", arms: "hold", cube: true }), flip: true });
      cam = E.camAt(f, [{ f: 940, ...shot("orta", [-0.4, 0, -1.3], { lookDy: 0.35, scale: 1.15 }) }, { f: 985, ...shot("orta", [-0.7, 0, -1.3], { lookDy: 0.4, scale: 1.15, push: 0.9 }) }]);
      FX.push({ kind: "question", pos: [-0.8, 2.6, -1.3], size: 0.5, t: t / 30 });
      const a = X.span(f, 942, 952);
      overlay = (g, w, h) => { g.save(); g.globalAlpha = a; card([["Peki sen olsan", 80, "#fbf5ea", 95], ["ne yapardın?", 92, ACC, 200]], 210, 290)(g, w, h); g.restore(); };
      dof = dof_("orta", [-0.6, 1.3, -1.3]);
      break;
    }
    case "yarin": case "yarin2": {
      light = "interior";
      const jump = 0.12 * Math.abs(Math.sin(f / 6));
      A.push({ id: "tahsin", pos: [RX - 0.3, jump, -1.3], st: st(22, { face: f < 1005 ? "wow" : "laugh", arms: f < 1105 ? "wave" : "cheer", look: 0.3 }) });
      A.push({ id: "k1", pos: [RX + 1.45, 0, -1.8], st: ant(1, { face: "happy", arms: "wave", phase: (f / 40) % 1 }), flip: true });
      cam = sh.name === "yarin" ? E.camAt(f, [{ f: 986, ...shot("orta", [RX + 0.3, 0, -1.4], { lookDy: 1.0 }) }, { f: 1071, ...shot("orta", [RX + 0.3, 0, -1.4], { lookDy: 1.0, push: 0.3 }) }])
        : E.camAt(f, [{ f: 1072, ...shot("orta", [RX + 0.2, 0, -1.4], { lookDy: 1.0, side: -0.12, push: 0.3 }) }, { f: END, ...shot("orta", [RX + 0.2, 0, -1.4], { lookDy: 1.0, side: -0.16, push: 0.5 }) }]);
      FX.push({ kind: "stars", pos: [RX + 0.3, 2.6, -1.3], size: 0.45, t: (t % 24) / 24 });
      const a = X.span(f, 986, 994), b = X.span(f, 1002, 1012), c = X.span(f, 1073, 1083);
      overlay = (g, w, h) => {
        const k = w / 1080; g.save(); g.globalAlpha = a;
        card([], 180, 560, "#2f8ac8")(g, w, h);
        g.textAlign = "center"; g.textBaseline = "middle";
        g.font = font(150 * k); g.fillStyle = "#7ac8ff"; g.fillText("YARIN", w / 2, (180 + 130) * k);
        g.globalAlpha = a * b; g.font = font(76 * k); g.fillStyle = "#fbf5ea"; g.fillText("Ya yağmur her gün", w / 2, (180 + 270) * k);
        g.fillText("aynı saatte yağsaydı?", w / 2, (180 + 360) * k);
        g.globalAlpha = a * c; g.font = font(50 * k, 800); g.fillStyle = "#f6c64a"; g.fillText("Kaçırmamak için takip et!", w / 2, (180 + 480) * k);
        g.restore();
      };
      dof = dof_("orta", [RX + 0.3, 1.3, -1.4]);
      break;
    }
  }
  const out = { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
  if (sh.name === "yarin" || sh.name === "yarin2") out.caption = false;
  return out;
}
