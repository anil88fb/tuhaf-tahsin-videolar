// Tuhaf Tahsin #23 · Ya okullar yazın da açık olsaydı? (40 sn) · 2D çöp adam stili (cizgi-short)
import { TAHSIN } from "./tahsin.js";
import { shot, dof as dof_ } from "./kadraj.js";
export const meta = { fps: 30 };

const SHOTS = [[0, "hook"], [62, "sil"], [161, "karne"], [229, "hasret"], [288, "mudur"], [363, "plaj"], [416, "nilay"], [504, "defne"],
  [603, "dalga"], [711, "dondurma"], [773, "bos"], [828, "hasret2"], [879, "geri"], [939, "fact"], [991, "fact2"], [1038, "end"], [1084, "yarin"], [1150, "yarin2"]];
const END = 1212;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const PX = 120, RX = -200;   // plaj, bilgi odası; okul bahçesi x = 0
let R = {};

const MUDUR = { skin: "#ffffff", shirt: "#ffffff", jacket: "#4a5a7a", tie: "#c4302e", pants: "#2f2f3a", shoes: "#1d1622", hat: "bowler", hatCol: "#3a3a44", moustache: "#2a1a10", build: "stout", seed: 131 };
const NILAY = { skin: "#ffffff", shirt: "#e8a23a", dress: "#e8a23a", shoes: "#2b2633", hair: "bun", hairCol: "#3a2010", glasses: true, seed: 132 };
const DEFNE = { skin: "#ffffff", shirt: "#e86a8a", pants: "#3f6fb5", shoes: "#ffffff", hair: "long", hairCol: "#6b3a1a", build: "kid", seed: 133 };
const COCUK = { skin: "#ffffff", shirt: "#3f8ad0", pants: "#f6c64a", shoes: "#ffffff", hair: "short", hairCol: "#1d1622", build: "kid", seed: 134 };
const KIZ = { skin: "#ffffff", shirt: "#8a5ac8", dress: "#8a5ac8", shoes: "#ffffff", hair: "bun", hairCol: "#8a4a1a", build: "kid", seed: 135 };
const DONDURMACI = { skin: "#ffffff", shirt: "#ffffff", apron: "#f08aa8", pants: "#3a3a44", shoes: "#1d1622", hat: "cap", hatCol: "#f08aa8", moustache: "#6b3a1a", build: "stout", seed: 136 };

function umbrella(E, x, z, col, s = 1) {
  const g = E.group(null, [x, 0, z]);
  E.cyl(0.03, 0.03, 2.3 * s, E.mat("#8a6a46"), [0, 0, 0], { parent: g, seg: 6 });
  E.cone(1.25 * s, 0.5 * s, E.mat(col), [0, 2.1 * s, 0], { parent: g, seg: 14 });
  E.cone(0.95 * s, 0.4 * s, E.mat("#ffffff"), [0, 2.16 * s, 0], { parent: g, seg: 14 }).scale.set(0.7, 0.55, 0.7);
  return g;
}
function castle(E, x, z) {
  const g = E.group(null, [x, 0, z]);
  E.cyl(0.4, 0.5, 0.5, E.mat("#e3c585"), [0, 0, 0], { parent: g, seg: 10 });
  for (const dx of [-0.3, 0, 0.3]) E.cyl(0.08, 0.1, 0.18, E.mat("#e3c585"), [dx, 0.5, 0], { parent: g, seg: 8 });
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass(), 300, 0.22);
  S.hills(); S.clouds({ y: 30, z: -110 });

  // ---- OKUL BAHÇESİ (x = 0) ----
  E.plane(40, 16, E.mat("#d8cdb6", { map: T.cobble() }), [0, 0.012, -1], { rot: [-Math.PI / 2, 0, 0] });
  S.row(-26, -9.5, -8.5, { seed: 81 });
  S.building(-5.4, -8.5, { w: 5, floors: 3, wall: "#cfe3f0", roof: "#5a3a6a", shutter: "#3f8a6a" });
  S.building(0.6, -8.5, { w: 8, d: 6, floors: 2, wall: "#f6d9a8", roof: "#a03a2a", shop: { text: "OKUL", bg: "#2f5fb0" }, awning: "#2f5fb0" });
  S.building(7.4, -8.5, { w: 5, floors: 3, wall: "#f3dcc0", roof: "#2f5f8a", shutter: "#c4553f" });
  S.row(10.5, 26, -8.5, { seed: 83 });
  S.tree(-4.8, -4.2, { type: "round", s: 1.0 }); S.tree(5.8, -4.0, { type: "round", s: 1.1 }); S.bush(-3.2, -4.4, 0.6); S.bush(4.2, -4.6, 0.6);
  S.lamp(2.6, -4.6, { on: false });
  // yıl takvimi tahtası
  const bx = -1.15, bz = -2.5;
  E.cyl(0.06, 0.06, 0.9, E.mat("#6b4428"), [bx - 0.55, 0, bz], { seg: 8 }); E.cyl(0.06, 0.06, 0.9, E.mat("#6b4428"), [bx + 0.55, 0, bz], { seg: 8 });
  E.box(1.55, 1.8, 0.08, E.mat("#8a5a36"), [bx, 0.75, bz]);
  E.box(1.42, 1.67, 0.04, E.mat("#2f4a6a"), [bx, 0.815, bz + 0.05]);
  E.label(T.sign("OKUL TAKVİMİ", { bg: "#2f4a6a", fg: "#f6c64a", size: 100 }), 1.2, 0.3, [bx, 2.28, bz + 0.09]);
  const row = (txt, y, bg, fg) => E.label(T.sign(txt, { bg, fg, size: 90 }), 1.25, 0.34, [bx, y, bz + 0.09]);
  R.tatil = [["HAZİRAN: TATİL", 1.9], ["TEMMUZ: TATİL", 1.5], ["AĞUSTOS: TATİL", 1.1]].map(([t, y]) => row(t, y, "#e8562e", "#ffffff"));
  R.okul = [["HAZİRAN: OKUL", 1.9], ["TEMMUZ: OKUL", 1.5], ["AĞUSTOS: OKUL", 1.1]].map(([t, y]) => row(t, y, "#f6c64a", "#2f4a6a"));
  // zil
  E.cyl(0.05, 0.06, 2.9, E.mat("#5a4a3a"), [0.8, 0, -2.6], { seg: 8 });
  const bellG = E.group(null, [0.8, 2.9, -2.5]); R.bellG = bellG;
  E.box(0.9, 0.06, 0.06, E.mat("#5a4a3a"), [0.25, 0, 0], { parent: bellG });
  E.sphere(0.24, E.mat("#e8b43a"), [0.3, -0.25, 0], { parent: bellG, seg: 14, scale: [1, 1.1, 1] });
  E.sphere(0.06, E.mat("#5a4a3a"), [0.3, -0.5, 0], { parent: bellG, seg: 8 });
  // bayrak direği
  E.cyl(0.04, 0.05, 4.8, E.mat("#c9cdd6"), [3.6, 0, -3.2], { seg: 8 });
  R.flag = E.box(0.95, 0.62, 0.03, E.mat("#d8322e"), [4.1, 1.3, -3.2]);
  R.flagm = E.sphere(0.12, E.mat("#ffffff"), [3.95, 1.3, -3.17], { seg: 8 });

  // ---- PLAJ (x = PX) ----
  E.plane(50, 18, E.mat("#ffffff", { map: T.sand("#ecd49a") }), [PX, 0.012, -1], { rot: [-Math.PI / 2, 0, 0] });
  const wt = T.water("#3f8fd0").clone(); wt.needsUpdate = true; wt.repeat.set(10, 3.5);
  R.sea = E.plane(80, 26, E.mat("#ffffff", { map: wt }), [PX, 0.022, -21], { rot: [-Math.PI / 2, 0, 0] }); R.sea.castShadow = false;
  for (const [x, z, c] of [[-14, -26, "#2f5fb0"], [12, -30, "#d8322e"]]) { const b = S.boat(PX + x, z, { col: c, s: 0.8, rot: 0.3 }); b.position.y = 0.05; }
  S.tree(PX - 9, -5.4, { type: "palm", s: 1.1 }); S.tree(PX + 9, -5.0, { type: "palm", s: 1.0 }); S.tree(PX - 4.2, -6.4, { type: "palm", s: 0.9 });
  // plaj kabinleri
  E.box(1.6, 2.2, 1.4, E.mat("#f6c64a"), [PX + 6.2, 0, -6.6]); E.box(1.6, 0.12, 1.4, E.mat("#e8562e"), [PX + 6.2, 2.2, -6.6]);
  E.box(1.6, 2.2, 1.4, E.mat("#3f8ad0"), [PX + 8.0, 0, -6.6]); E.box(1.6, 0.12, 1.4, E.mat("#ffffff"), [PX + 8.0, 2.2, -6.6]);
  E.label(T.sign("PLAJ", { bg: "#2f8a9a", fg: "#ffffff", size: 100 }), 1.3, 0.4, [PX + 6.2, 1.8, -5.88]);
  // cankurtaran kulesi
  E.cyl(0.06, 0.06, 1.6, E.mat("#6b4428"), [PX - 6.8, 0, -6.4], { seg: 8 }); E.cyl(0.06, 0.06, 1.6, E.mat("#6b4428"), [PX - 5.8, 0, -6.4], { seg: 8 });
  E.box(1.4, 0.1, 1.0, E.mat("#d8322e"), [PX - 6.3, 1.6, -6.4]); E.cone(1.0, 0.5, E.mat("#ffffff"), [PX - 6.3, 2.5, -6.4], { seg: 4 });
  umbrella(E, PX - 4.6, -4.0, "#e8562e", 1.0); umbrella(E, PX + 4.2, -4.2, "#2f8ad0", 1.0); umbrella(E, PX + 2.0, -5.6, "#f6c64a", 0.9);
  R.umbMain = umbrella(E, PX + 2.0, -1.6, "#d8322e", 1.15);
  castle(E, PX - 3.2, 0.8); castle(E, PX + 4.2, 1.2);
  E.sphere(0.22, E.mat("#e8562e"), [PX - 2.2, 0.22, 2.2], { seg: 12 });
  for (const [dx, dz, c] of [[-1.6, 1.8, "#e86a8a"], [3.4, 2.0, "#3f8ad0"], [-4.4, 1.6, "#f6c64a"]]) E.box(1.2, 0.02, 0.6, E.mat(c), [PX + dx, 0.03, dz]);
  R.ring = [[-8, -16], [6, -13]].map(([dx, dz]) => E.cyl(0.4, 0.4, 0.12, E.mat("#e8562e"), [PX + dx, 0.12, dz], { seg: 16 }));
  // kumdan tahta (Nilay Öğretmen)
  E.cyl(0.05, 0.05, 1.0, E.mat("#6b4428"), [PX - 2.5, 0, -3.3], { seg: 8 }); E.cyl(0.05, 0.05, 1.0, E.mat("#6b4428"), [PX - 0.9, 0, -3.3], { seg: 8 });
  E.box(2.0, 1.4, 0.07, E.mat("#2f5a44"), [PX - 1.7, 0.95, -3.3]);
  E.label(T.sign("1/2 + 1/4 = ?", { bg: "#2f5a44", fg: "#ffffff", size: 100 }), 1.8, 0.4, [PX - 1.7, 1.9, -3.25]);
  R.sum = E.label(T.sign("= 3/4", { bg: "#2f5a44", fg: "#f6c64a", size: 100 }), 1.2, 0.35, [PX - 1.7, 1.35, -3.25]);
  // sıralar (kumda)
  R.desks = [[0.9, -2.3], [2.5, -2.3], [-3.7, -2.2]].map(([dx, dz]) => S.desk(PX + dx, dz, { col: "#c8a06a" }));
  // dondurma arabası
  R.cart = E.group(null, [PX + 5.0, 0, -1.2]);
  E.box(1.7, 0.95, 0.85, E.mat("#ffffff"), [0, 0.2, 0], { parent: R.cart }); E.box(1.8, 0.1, 0.95, E.mat("#f08aa8"), [0, 1.15, 0], { parent: R.cart });
  E.cone(1.2, 0.5, E.mat("#f08aa8"), [0, 2.4, 0], { parent: R.cart, seg: 12 }); E.cyl(0.03, 0.03, 1.3, E.mat("#8a6a46"), [0, 1.15, 0], { parent: R.cart, seg: 6 });
  E.sphere(0.2, E.mat("#f6c64a"), [-0.35, 1.35, 0], { parent: R.cart, seg: 10 }); E.sphere(0.2, E.mat("#e86a8a"), [0.0, 1.35, 0], { parent: R.cart, seg: 10 }); E.sphere(0.2, E.mat("#6b3a1a"), [0.35, 1.35, 0], { parent: R.cart, seg: 10 });
  E.label(T.sign("DONDURMA", { bg: "#f08aa8", fg: "#ffffff", size: 90 }), 1.5, 0.3, [PX + 5.0, 0.75, -0.77]);
  R.odev = E.label(T.sign("BUGÜN ÖDEV VAR!", { bg: "#2f4a6a", fg: "#f6c64a", size: 80 }), 1.5, 0.34, [PX + 5.0, 1.9, -0.74]);
  // dalga
  R.wave = E.box(30, 0.3, 1.8, E.mat("#9fd8f0", { transparent: true, opacity: 0.85 }), [PX, 0.15, -8]);
  R.foam = E.box(30, 0.34, 0.5, E.mat("#ffffff"), [PX, 0.2, -7.2]);

  // ---- BİLGİ ODASI (x = RX) ----
  S.room({ x: RX, w: 9, d: 7, h: 4, wall: T.wallpaper("#ffe0b8", "#ffd09a", "stripe"), floor: T.planks("#b98a5a"), floorRep: 0.4, door: false, window: false });
  S.shelf(RX - 3.0, -3.25, { seed: 61 }); S.rug(RX, -1.4, 4, 2.6, "#e8862e"); S.hangLamp(RX, 4, -1.6, { col: "#e8862e" });
  E.cyl(0.6, 0.6, 0.06, E.mat("#f6c64a", { emissive: "#f6c64a", glow: 0.7 }), [RX + 1.9, 2.4, -3.3], { seg: 24, rot: [Math.PI / 2, 0, 0] });
  E.label(T.sign("MEB TAKVİMİ", { bg: "#2f4a6a", fg: "#f6c64a", size: 90 }), 1.7, 0.4, [RX - 1.2, 3.0, -3.3]);

  // ---- karakterler ----
  E.actor("tahsin", TAHSIN);
  for (const [id, s] of Object.entries({ mudur: MUDUR, nilay: NILAY, defne: DEFNE, cocuk: COCUK, kiz: KIZ, dond: DONDURMACI })) E.actor(id, s);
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
  let cam, light = "day", dof = { focus: 4, amount: 6 }, flash = 0, overlay = null;

  // --- nesne durumları (saf) ---
  R.tatil.forEach((m, i) => { m.visible = f < 92 + i * 16 || f >= 905 + i * 12; });
  R.okul.forEach((m, i) => { m.visible = f >= 100 + i * 16 && f < 905 + i * 12; });
  const ring = f >= 175 && f < 232 ? 0.55 * Math.sin(f * 0.9) * (1 - X.span(f, 175, 232)) : 0;
  R.bellG.rotation.z = ring;
  const up = X.smooth(X.span(f, 296, 352));
  R.flag.position.set(4.1, 1.3 + 2.9 * up, -3.2); R.flag.scale.x = 1 + 0.06 * Math.sin(f / 3);
  R.flagm.position.set(3.95, 1.3 + 2.9 * up, -3.17);
  R.desks.forEach((m, i) => { m.visible = f >= 363 + i * 6; });
  R.sum.visible = f >= 470 && f < 520;
  const wv = f < 603 ? 0 : f < 665 ? X.smooth(X.span(f, 603, 650)) : 1 - X.smooth(X.span(f, 668, 705));
  R.wave.position.set(PX, 0.15, -8 + 6.6 * wv); R.foam.position.set(PX, 0.2, -7.4 + 6.6 * wv + 0.8 * 0);
  R.wave.visible = R.foam.visible = wv > 0.02;
  R.odev.visible = f >= 720 && f < 1100;
  R.ring.forEach((m, i) => { m.position.y = 0.12 + 0.05 * Math.sin(f / 15 + i); });

  const banr = (txt, a0, a1, col) => banner(txt, X.span(f, a0, a0 + 7) * (1 - X.span(f, a1 - 7, a1)), col);
  const kids = (ids, z0, f0, mood) => ids.forEach(([id, s, x], i) => A.push({ id, pos: [PX + x, 0, z0], st: st(s, mood(i)) }));

  switch (sh.name) {
    case "hook": {
      A.push({ id: "tahsin", pos: [0.35, 0, -1.7], st: st(1, { face: "wow", arms: "hold", prop: { kind: "magnifier", hand: "r" }, lean: 0.08 }) });
      cam = E.camAt(f, [{ f: 0, ...shot("yakin", [0.35, 0, -1.7], { lookDy: -0.05, scale: 1.55, side: 0.06 }) }, { f: 61, ...shot("yakin", [0.35, 0, -1.7], { lookDy: -0.05, scale: 1.55, side: -0.06, push: 0.5 }) }]);
      dof = dof_("yakin", [0.35, 1.4, -1.7]);
      FX.push({ kind: "question", pos: [0.95, 2.3, -1.7], size: 0.32, t: t / 30 });
      overlay = (g, w, h) => { g.save(); g.globalAlpha = 1 - X.span(f, 53, 61); card([["YA OKULLAR", 90, "#fbf5ea", 95], ["YAZIN DA AÇIK", 100, ACC, 205], ["OLSAYDI?", 98, ACC, 305]], 190, 390)(g, w, h); g.restore(); };
      break;
    }
    case "sil": {
      const done = f >= 148;
      A.push({ id: "tahsin", pos: [0.15, 0, -2.3], st: st(2, { face: done ? "grin" : "sly", arms: done ? "cheer" : (f % 14 < 7 ? "reach" : "point"), look: -0.9, lean: done ? 0 : 0.1 }) });
      cam = E.camAt(f, [{ f: 62, ...shot("orta", [-0.55, 0, -2.4], { lookDy: 0.35, side: 0.1, scale: 1.05 }) }, { f: 160, ...shot("orta", [-0.55, 0, -2.4], { lookDy: 0.35, side: -0.06, scale: 1.0 }) }]);
      for (let i = 0; i < 3; i++) if (f >= 92 + i * 16 && f < 106 + i * 16) FX.push({ kind: "puff", pos: [-0.8, 1.9 - i * 0.4, -2.2], size: 0.3, t: (f - 92 - i * 16) / 14 });
      if (f < 148) overlay = tag("Tuhaf Tahsin", "meraklı mucit, tatil silgisi", "#8a5ac8");
      dof = dof_("orta", [-0.5, 1.4, -2.4]);
      break;
    }
    case "karne": {
      const bad = f >= 178;
      A.push({ id: "defne", pos: [-0.4, 0, -1.2], st: st(3, { face: bad ? "shock" : "happy", arms: bad ? "up" : "cheer", prop: { kind: "paper", hand: "r" } }) });
      A.push({ id: "cocuk", pos: [0.6, 0, -1.7], st: st(4, { face: bad ? "scared" : "grin", arms: bad ? "facepalm" : "cheer" }) });
      A.push({ id: "kiz", pos: [1.5, 0, -1.2], st: st(5, { face: bad ? "shock" : "happy", arms: bad ? "up" : "cheer" }) });
      cam = E.camAt(f, [{ f: 161, ...shot("genis", [0.6, 0, -2.0], { side: 0.06, lookDy: 0.6, scale: 0.8 }) }, { f: 228, ...shot("genis", [0.6, 0, -2.0], { side: -0.06, lookDy: 0.6, scale: 0.8, push: 0.4 }) }]);
      if (bad) FX.push({ kind: "exclaim", pos: [2.2, 2.7, -1.5], size: 0.4, t: (f - 178) / 30 });
      overlay = banr("ZİL SUSMADI!", 168, 228, "#e8562e");
      dof = dof_("genis", [0.6, 1.3, -1.8]);
      break;
    }
    case "hasret": {
      A.push({ id: "defne", pos: [-0.5, 0, -1.2], st: st(3, { face: "sad", arms: "hang", lean: 0.05, look: 0.6 }) });
      A.push({ id: "cocuk", pos: [0.55, 0, -1.6], st: st(4, { face: "sad", arms: "cross", look: -0.6 }) });
      A.push({ id: "kiz", pos: [1.5, 0, -1.2], st: st(5, { face: "sad", arms: "hang", headTilt: 8 }) });
      cam = E.camAt(f, [{ f: 229, ...shot("orta", [0.55, 0, -1.4], { lookDy: 0.4, side: -0.08, scale: 1.25 }) }, { f: 287, ...shot("orta", [0.55, 0, -1.4], { lookDy: 0.4, side: 0.08, scale: 1.2, push: 0.3 }) }]);
      FX.push({ kind: "sweat", pos: [-0.3, 2.2, -1.2], size: 0.3, t: (t % 30) / 30 });
      overlay = banr("TATİL SEVİNCİ YOK!", 232, 288, "#4a4a6a");
      dof = dof_("orta", [0.55, 1.2, -1.4]);
      break;
    }
    case "mudur": {
      A.push({ id: "mudur", pos: [2.5, 0, -1.9], st: st(11, { face: "determined", arms: f < 350 ? "up" : "hip", look: 0.8, lean: 0.03 }) });
      cam = E.camAt(f, [{ f: 288, ...shot("genis", [3.0, 0, -2.0], { side: -0.08, lookDy: 1.2, scale: 0.85 }) }, { f: 362, ...shot("genis", [3.0, 0, -2.0], { side: 0.06, lookDy: 1.4, scale: 0.9, push: 0.4 }) }]);
      if (f < 340) overlay = tag("Müdür Selçuk Bey", "bayrak nöbetinde", "#4a5a7a");
      dof = dof_("genis", [3.0, 1.6, -2.0]);
      break;
    }
    case "plaj": {
      light = "day";
      kids(([["defne", 3, -0.6], ["cocuk", 4, 1.0], ["kiz", 5, 2.5]]), -0.4, 363, (i) => ({ face: "wow", arms: "cheer", legs: "walk", phase: (f / 18 + i * 0.3) % 1 }));
      A.push({ id: "tahsin", pos: [PX - 3.4, 0, 0.2], st: st(6, { face: "smug", arms: "present", look: 0.5 }) });
      cam = E.camAt(f, [{ f: 363, ...shot("genis", [PX + 0.2, 0, -1.5], { side: 0.08, lookDy: 0.5, scale: 1.0 }) }, { f: 415, ...shot("genis", [PX + 0.2, 0, -1.5], { side: -0.06, lookDy: 0.5, scale: 1.0, push: 0.5 }) }]);
      overlay = banr("SINIF PLAJDA!", 366, 416, "#2f8a9a");
      dof = dof_("genis", [PX, 1.3, -1.5]);
      break;
    }
    case "nilay": {
      const draw = f < 470;
      A.push({ id: "nilay", pos: [PX - 0.3, 0, -2.4], st: st(12, { face: draw ? "determined" : "happy", arms: draw ? (f % 12 < 6 ? "reach" : "point") : "cheer", look: -0.8, prop: draw ? { kind: "pen", hand: "r" } : undefined }) });
      A.push({ id: "defne", pos: [PX + 1.2, 0, -0.4], st: st(3, { face: "nervous", arms: "hang", sweat: true }) });
      A.push({ id: "cocuk", pos: [PX + 2.3, 0, -0.6], st: st(4, { face: "think", arms: "chin" }) });
      cam = E.camAt(f, [{ f: 416, ...shot("orta", [PX - 0.1, 0, -1.8], { lookDy: 0.4, side: 0.1, scale: 1.2 }) }, { f: 503, ...shot("orta", [PX - 0.1, 0, -1.8], { lookDy: 0.4, side: -0.08, scale: 1.15, push: 0.3 }) }]);
      if (f < 470) overlay = tag("Nilay Öğretmen", "kumdan tahtada kesirler", "#e8a23a");
      dof = dof_("orta", [PX, 1.3, -1.8]);
      break;
    }
    case "defne": {
      light = "golden";
      A.push({ id: "defne", pos: [PX + 1.7, 0, -1.2], st: st(3, { face: "nervous", arms: "hold", prop: { kind: "paper", hand: "r" }, sweat: true, look: 0.6, lean: 0.05 }) });
      A.push({ id: "kiz", pos: [PX + 0.6, 0, -0.7], st: st(5, { face: "sleep", arms: "hang", headTilt: 14 }) });
      cam = E.camAt(f, [{ f: 504, ...shot("orta", [PX + 1.4, 0, -1.0], { lookDy: 0.4, side: -0.08, scale: 1.1 }) }, { f: 602, ...shot("orta", [PX + 1.4, 0, -1.0], { lookDy: 0.4, side: 0.08, scale: 1.05, push: 0.4 }) }]);
      FX.push({ kind: "sweat", pos: [PX + 1.9, 2.0, -1.2], size: 0.3, t: (t % 30) / 30 });
      if (f < 560) overlay = tag("Defne", "defterle şemsiye altında", "#e86a8a");
      dof = dof_("orta", [PX + 1.2, 1.2, -1.0]);
      break;
    }
    case "dalga": {
      kids(([["defne", 3, -0.2], ["cocuk", 4, 1.2], ["kiz", 5, 2.6]]), -0.2, 603, (i) => ({ face: f < 650 ? "scared" : "sad", arms: f < 650 ? "up" : "hold", prop: { kind: "paper", hand: "r" }, sweat: f >= 650, tilt: f >= 650 ? 6 : 0 }));
      cam = E.camAt(f, [{ f: 603, ...shot("genis", [PX + 1.2, 0, -2.0], { side: 0.05, lookDy: 0.5, scale: 0.95 }) }, { f: 710, ...shot("genis", [PX + 1.2, 0, -2.0], { side: -0.08, lookDy: 0.5, scale: 0.95, push: 0.4 }) }]);
      if (f >= 640 && f < 700) FX.push({ kind: "puff", pos: [PX + 0.6, 0.6, -2.4], size: 0.4, t: (f - 640) / 60 });
      overlay = banr("DALGA GELDİ!", 608, 706, "#2f5fb0");
      dof = dof_("genis", [PX + 1.2, 1.3, -2.0]);
      break;
    }
    case "dondurma": {
      A.push({ id: "dond", pos: [PX + 3.9, 0, -0.2], st: st(16, { face: "grin", arms: "present", prop: { kind: "paper", hand: "l" }, look: -0.4 }) });
      A.push({ id: "cocuk", pos: [PX + 2.3, 0, 0.0], st: st(4, { face: "shock", arms: "up", sweat: true }) });
      A.push({ id: "defne", pos: [PX + 1.2, 0, 0.1], st: st(3, { face: "scared", arms: "facepalm" }) });
      cam = E.camAt(f, [{ f: 711, ...shot("orta", [PX + 2.9, 0, -0.5], { lookDy: 0.45, side: 0.1, scale: 1.25 }) }, { f: 772, ...shot("orta", [PX + 2.9, 0, -0.5], { lookDy: 0.45, side: -0.06, scale: 1.15, push: 0.4 }) }]);
      if (f < 755) overlay = tag("Dondurmacı Amca", "dondurmanın yanında ödev", "#f08aa8");
      dof = dof_("orta", [PX + 2.9, 1.2, -0.5]);
      break;
    }
    case "bos": {
      light = "golden";
      A.push({ id: "defne", pos: [PX - 0.8, 0, -0.2], st: st(3, { face: "sad", arms: "hang", look: -0.9 }) });
      A.push({ id: "cocuk", pos: [PX + 0.6, 0, -0.5], st: st(4, { face: "sad", arms: "cross", look: -0.9 }) });
      A.push({ id: "kiz", pos: [PX + 2.0, 0, -0.2], st: st(5, { face: "sad", arms: "hang", look: -0.9 }) });
      cam = E.camAt(f, [{ f: 773, ...shot("genis", [PX + 0.6, 0, -2.0], { side: 0.0, lookDy: 0.7, scale: 1.0, dy: 0.5 }) }, { f: 827, ...shot("genis", [PX + 0.6, 0, -2.0], { side: -0.1, lookDy: 0.7, scale: 1.0, dy: 0.5, push: 0.5 }) }]);
      overlay = banr("DENİZ BOMBOŞ KALDI", 776, 828, "#2f8a9a");
      dof = dof_("genis", [PX + 0.6, 1.3, -2.0]);
      break;
    }
    case "hasret2": {
      light = "golden";
      A.push({ id: "defne", pos: [PX - 0.3, 0, -0.3], st: st(3, { face: "sad", arms: "chin", look: -0.9, lean: 0.04 }) });
      A.push({ id: "cocuk", pos: [PX + 1.2, 0, -0.5], st: st(4, { face: "nervous", arms: "hang", look: -0.9, sweat: true }) });
      cam = E.camAt(f, [{ f: 828, ...shot("orta", [PX + 0.5, 0, -0.5], { lookDy: 0.45, side: 0.1, scale: 1.2 }) }, { f: 878, ...shot("orta", [PX + 0.5, 0, -0.5], { lookDy: 0.45, side: -0.06, scale: 1.15, push: 0.3 }) }]);
      overlay = banr("KİMSE YÜZEMEDİ", 830, 878, "#4a4a6a");
      dof = dof_("orta", [PX + 0.5, 1.2, -0.5]);
      break;
    }
    case "geri": {
      const wr = f >= 905 && f < 940;
      A.push({ id: "tahsin", pos: [0.15, 0, -2.3], st: st(5, { face: f < 925 ? "nervous" : "happy", arms: f < 925 ? (f % 10 < 5 ? "reach" : "point") : "cheer", sweat: f < 925, look: -0.9, lean: f < 925 ? 0.12 : 0 }) });
      cam = E.camAt(f, [{ f: 879, ...shot("orta", [-0.55, 0, -2.4], { lookDy: 0.35, side: -0.08, scale: 1.05 }) }, { f: 938, ...shot("orta", [-0.55, 0, -2.4], { lookDy: 0.35, side: 0.06, scale: 0.98 }) }]);
      for (let i = 0; i < 3; i++) if (f >= 905 + i * 12 && f < 917 + i * 12) FX.push({ kind: "burst", pos: [-0.35, 1.9 - i * 0.4, -2.2], size: 0.2, t: (f - 905 - i * 12) / 12, opt: { text: "TAK!", size: 60 } });
      overlay = banr("TATİL GERİ GELDİ!", 884, 938, "#2f8a4a");
      dof = dof_("orta", [-0.5, 1.4, -2.4]);
      break;
    }
    case "fact": case "fact2": {
      light = "interior";
      const two = sh.name === "fact2";
      A.push({ id: "tahsin", pos: [RX - 0.5, 0, -1.4], st: st(20, { face: two ? "sad" : "wow", arms: two ? "point" : "present", look: 0.6 }) });
      cam = two ? E.camAt(f, [{ f: 991, ...shot("orta", [RX + 0.1, 0, -1.7], { side: 0.1, lookDy: 0.8, scale: 1.1 }) }, { f: 1037, ...shot("orta", [RX + 0.1, 0, -1.7], { side: 0.14, lookDy: 0.8, scale: 1.1, push: 0.25 }) }])
        : E.camAt(f, [{ f: 939, ...shot("genis", [RX + 0.2, 0, -1.7], { side: 0.08, lookDy: 0.8, scale: 0.8 }) }, { f: 990, ...shot("genis", [RX + 0.2, 0, -1.7], { side: 0.16, lookDy: 0.8, scale: 0.76 }) }]);
      const show = X.span(f, 941, 950);
      overlay = (g, w, h) => { g.save(); g.globalAlpha = show; card([["GERÇEKTE", 54, ACC, 75], ["Türkiye'de yaz tatili", 66, "#fbf5ea", 170], ["≈ 11 HAFTA", 100, ACC, 275], ["sürüyor", 74, "#fbf5ea", 370], ["MEB eğitim takvimi, 2026", 34, "#c9c2d4", 440]], 190, 480)(g, w, h); g.restore(); };
      dof = dof_(two ? "orta" : "genis", [RX + 0.2, 1.2, -1.7]);
      break;
    }
    case "end": {
      light = "golden";
      A.push({ id: "tahsin", pos: [0.35, 0, -1.7], st: st(21, { face: "nervous", arms: "shrug", sweat: true, look: 0.3 }) });
      cam = E.camAt(f, [{ f: 1038, ...shot("orta", [0.3, 0, -1.7], { lookDy: 0.45, scale: 1.1 }) }, { f: 1083, ...shot("orta", [0.3, 0, -1.7], { lookDy: 0.45, scale: 1.1, push: 0.9 }) }]);
      FX.push({ kind: "question", pos: [-0.3, 2.5, -1.7], size: 0.45, t: t / 30 });
      const a = X.span(f, 1040, 1049);
      overlay = (g, w, h) => { g.save(); g.globalAlpha = a; card([["Peki sen olsan", 80, "#fbf5ea", 95], ["ne yapardın?", 92, ACC, 200]], 210, 290)(g, w, h); g.restore(); };
      dof = dof_("orta", [0.35, 1.3, -1.7]);
      break;
    }
    case "yarin": case "yarin2": {
      light = "interior";
      A.push({ id: "tahsin", pos: [RX - 0.3, 0.12 * Math.abs(Math.sin(f / 6)), -1.3], st: st(22, { face: f < 1103 ? "wow" : "laugh", arms: f < 1152 ? "wave" : "cheer", look: 0.3 }) });
      cam = sh.name === "yarin" ? E.camAt(f, [{ f: 1084, ...shot("orta", [RX - 0.2, 0, -1.3], { lookDy: 1.0 }) }, { f: 1149, ...shot("orta", [RX - 0.2, 0, -1.3], { lookDy: 1.0, push: 0.3 }) }])
        : E.camAt(f, [{ f: 1150, ...shot("orta", [RX - 0.25, 0, -1.3], { lookDy: 1.0, side: -0.12, push: 0.3 }) }, { f: END, ...shot("orta", [RX - 0.25, 0, -1.3], { lookDy: 1.0, side: -0.16, push: 0.5 }) }]);
      FX.push({ kind: "stars", pos: [RX + 0.4, 2.5, -1.3], size: 0.45, t: (t % 24) / 24 });
      const a = X.span(f, 1084, 1092), b = X.span(f, 1099, 1109), c = X.span(f, 1152, 1162);
      overlay = (g, w, h) => {
        const k = w / 1080; g.save(); g.globalAlpha = a;
        card([], 180, 560, "#e8562e")(g, w, h);
        g.textAlign = "center"; g.textBaseline = "middle";
        g.font = font(150 * k); g.fillStyle = "#ffc46a"; g.fillText("YARIN", w / 2, (180 + 130) * k);
        g.globalAlpha = a * b; g.font = font(84 * k); g.fillStyle = "#fbf5ea"; g.fillText("Ya köpekler", w / 2, (180 + 270) * k);
        g.fillText("konuşabilseydi?", w / 2, (180 + 360) * k);
        g.globalAlpha = a * c; g.font = font(50 * k, 800); g.fillStyle = "#f6c64a"; g.fillText("Kaçırmamak için takip et!", w / 2, (180 + 480) * k);
        g.restore();
      };
      dof = dof_("orta", [RX - 0.3, 1.3, -1.3]);
      break;
    }
  }
  const o = { cam, light, dof, actors: A, fx: FX, flash, overlay };
  if (sh.name === "yarin" || sh.name === "yarin2") o.caption = false;
  return o;
}
