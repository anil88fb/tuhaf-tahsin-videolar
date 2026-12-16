// Tuhaf Tahsin #24 · Ya köpekler konuşabilseydi? · 2D çöp adam stili (cizgi-short)
import { TAHSIN } from "./tahsin.js";
import { drawDog } from "./kopek.js";
import { shot, dof as dof_ } from "./kadraj.js";
export const meta = { fps: 30 };

const SHOTS = [[0, "hook"], [56, "tak"], [170, "soz"], [250, "kuyruk"], [343, "postaci"], [434, "sucuk"], [475, "pamuk"], [598, "benek"],
  [696, "pazarlik"], [798, "kemik"], [842, "fact"], [920, "fact2"], [976, "end"], [1022, "yarin"], [1098, "yarin2"]];
const END = 1185;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const PX = 120, RX = -200; // sokak, bilgi odası; park x = 0
let R = {};

const DOGS = {
  karabas: { draw: drawDog, col: "#b0784a", ear: "#3a2416", muzzle: "#f2e2c4", tail: "#b0784a", seed: 1 },
  pamuk: { draw: drawDog, col: "#fbf8f2", ear: "#e3cdb0", muzzle: "#ffffff", seed: 2 },
  benek: { draw: drawDog, col: "#f2e2c4", ear: "#3a3236", spots: "#3a3236", seed: 3 },
  sari: { draw: drawDog, col: "#e3b25a", ear: "#a8743f", seed: 4 },
  gri: { draw: drawDog, col: "#9a9aa6", ear: "#5a5a66", patch: "#e6e6ee", seed: 5 },
};
const YUSUF = { skin: "#ffffff", shirt: "#e8b43a", jacket: "#e8b43a", pants: "#2f3a5a", shoes: "#1d1622", hat: "cap", hatCol: "#c4302e", moustache: "#3a2010", seed: 141 };
const NURI = { skin: "#ffffff", shirt: "#8ac0a0", pants: "#4a3a2a", shoes: "#1d1622", hair: "short", hairCol: "#8a8a92", glasses: true, moustache: "#8a8a92", build: "stout", seed: 142 };
const TEYZE = { skin: "#ffffff", shirt: "#8a5ac8", dress: "#8a5ac8", shoes: "#2b2633", hair: "bun", hairCol: "#8a8a92", seed: 143 };
const COCUK = { skin: "#ffffff", shirt: "#3f8ad0", pants: "#e8562e", shoes: "#ffffff", hair: "short", hairCol: "#1d1622", build: "kid", seed: 144 };

function bone(E, x, y, z) {
  const g = E.group(null, [x, y, z]), m = E.mat("#fdf6e3", { emissive: "#fdf6e3", glow: 0.25 });
  E.box(0.34, 0.08, 0.08, m, [0, -0.04, 0], { parent: g });
  for (const dx of [-0.18, 0.18]) for (const dy of [-0.05, 0.05]) E.sphere(0.065, m, [dx, dy, 0], { parent: g, seg: 8 });
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass(), 300, 0.22);
  S.hills(); S.clouds({ y: 30, z: -110 });

  // ---- MAHALLE PARKI (x = 0) ----
  E.plane(30, 2.6, E.mat("#d8cdb6", { map: T.cobble() }), [0, 0.012, -4.6], { rot: [-Math.PI / 2, 0, 0] });
  S.row(-28, 28, -12.5, { seed: 91 });
  S.fence(-12, 12, -6.6);
  for (const [x, z, s, t] of [[-6.4, -5.6, 1.15, "round"], [-3.6, -7.6, 1.0, "pine"], [3.4, -7.8, 1.1, "round"], [6.6, -5.4, 1.1, "round"], [9.4, -4.0, 0.9, "pine"], [-9.4, -3.6, 1.0, "round"]]) S.tree(x, z, { type: t, s });
  S.bench(-2.9, -3.5, 0.25); S.lamp(3.0, -3.6, { on: false }); S.bush(-4.6, -3.2, 0.6); S.bush(4.8, -3.0, 0.7); S.bush(1.2, -5.8, 0.6);
  // park tabelası
  E.cyl(0.05, 0.05, 1.7, E.mat("#6b4428"), [-1.5, 0, -5.2], { seg: 8 }); E.cyl(0.05, 0.05, 1.7, E.mat("#6b4428"), [0.3, 0, -5.2], { seg: 8 });
  E.label(T.sign("MAHALLE PARKI", { bg: "#2f7a4a", fg: "#ffffff", size: 90 }), 2.2, 0.55, [-0.6, 1.9, -5.15]);
  // köpek kulübesi
  const k = E.group(null, [3.6, 0, -2.8], -0.35);
  E.box(1.1, 0.8, 0.9, E.mat("#c4553f"), [0, 0, 0], { parent: k });
  E.cone(0.95, 0.5, E.mat("#5a3a2a"), [0, 0.8, 0], { parent: k, seg: 4, rot: [0, Math.PI / 4, 0] });
  E.box(0.4, 0.5, 0.02, E.mat("#2b1a14"), [0, 0, 0.46], { parent: k });
  E.label(T.sign("KARABAŞ", { bg: "#f6d36b", size: 170 }), 0.75, 0.22, [0, 0.66, 0.48], { parent: k });
  // süs havuzu
  E.cyl(1.0, 1.1, 0.35, E.mat("#c9cdd6"), [-5.0, 0, -1.6], { seg: 20 }); E.cyl(0.85, 0.85, 0.04, E.mat("#4f9fe0"), [-5.0, 0.34, -1.6], { seg: 20 });
  // pazarlık masası + kemikler
  R.table = E.group(null, [0, 0, -1.55]);
  E.box(1.0, 0.07, 0.6, E.mat("#c8a06a"), [0, 0.55, 0], { parent: R.table });
  for (const dx of [-0.42, 0.42]) E.box(0.07, 0.55, 0.45, E.mat("#8a5a36"), [dx, 0, 0], { parent: R.table });
  R.bones = [];
  for (let i = 0; i < 10; i++) R.bones.push(bone(E, -0.3 + (i % 3) * 0.3 + (i === 9 ? 0.3 : 0), 0.68 + Math.floor(i / 3) * 0.14, -1.45));
  R.box = E.box(0.5, 0.3, 0.35, E.mat("#8a5ac8"), [-1.5, 0, -1.6]);
  R.boxl = E.label(T.sign("TASMA", { bg: "#f6c64a", fg: "#2b2633", size: 150 }), 0.42, 0.18, [-1.5, 0.16, -1.415]);

  // ---- SOKAK (x = PX) ----
  E.plane(40, 7, E.mat("#d8cdb6", { map: T.cobble() }), [PX, 0.012, -1], { rot: [-Math.PI / 2, 0, 0] });
  S.row(PX - 28, PX - 9, -6.5, { seed: 93 });
  S.building(PX - 6, -6.5, { w: 5, floors: 3, wall: "#f3dcc0", roof: "#2f5f8a", shutter: "#3f8a6a" });
  S.building(PX - 0.6, -6.5, { w: 5.4, floors: 2, wall: "#cfe3f0", roof: "#a03a2a", shop: { text: "POSTANE", bg: "#e8b43a" }, awning: "#e8b43a" });
  S.building(PX + 5, -6.5, { w: 5.4, floors: 3, wall: "#f6c8c0", roof: "#5a3a6a", shutter: "#c4553f" });
  S.row(PX + 8.5, PX + 28, -6.5, { seed: 95 });
  S.lamp(PX - 3.4, -3.8, { on: false }); S.lamp(PX + 6.6, -3.6, { on: false });
  S.tree(PX + 3.0, -4.4, { type: "round", s: 0.8 }); S.bush(PX - 4.6, -4.6, 0.6);
  // posta kutusu
  E.box(0.45, 0.6, 0.35, E.mat("#e8b43a"), [PX - 2.2, 0.55, -2.6]); E.cyl(0.05, 0.05, 0.55, E.mat("#5a4a3a"), [PX - 2.2, 0, -2.6], { seg: 8 });
  E.label(T.sign("PTT", { bg: "#e8b43a", fg: "#1d1622", size: 180 }), 0.36, 0.2, [PX - 2.2, 0.9, -2.41]);
  // köfte sofrası (Nuri Bey'in kapı önü)
  R.kofte = E.group(null, [PX + 3.9, 0, -0.9]);
  E.box(0.8, 0.06, 0.55, E.mat("#d8322e"), [0, 0.7, 0], { parent: R.kofte });
  for (const dx of [-0.32, 0.32]) E.box(0.06, 0.7, 0.4, E.mat("#8a5a36"), [dx, 0, 0], { parent: R.kofte });
  E.cyl(0.3, 0.26, 0.05, E.mat("#ffffff"), [0, 0.76, 0], { parent: R.kofte, seg: 18 });
  for (const [dx, dz] of [[-0.14, 0], [0.02, 0.08], [0.15, -0.02], [-0.02, -0.1]]) E.sphere(0.09, E.mat("#8a4a26"), [dx, 0.86, dz], { parent: R.kofte, seg: 10, scale: [1.2, 0.7, 1] });

  // ---- BİLGİ ODASI (x = RX) ----
  S.room({ x: RX, w: 9, d: 7, h: 4, wall: T.wallpaper("#c9d2ff", "#b4bff5", "dots"), floor: T.planks("#a8764a"), floorRep: 0.4, door: false, window: false });
  S.shelf(RX - 3.0, -3.25, { seed: 62 }); S.rug(RX, -1.4, 4, 2.6, "#5a6ac8"); S.hangLamp(RX, 4, -1.6, { col: "#5a6ac8" });
  E.label(T.sign("KÖPEKÇE SÖZLÜK", { bg: "#2f3a7a", fg: "#f6c64a", size: 90 }), 2.1, 0.45, [RX - 0.6, 3.0, -3.3]);
  E.label(T.sign("OTUR · MAMA · GEZ", { bg: "#ffffff", fg: "#2f3a7a", size: 80 }), 1.9, 0.45, [RX + 1.6, 2.1, -3.3]);

  // ---- karakterler ----
  E.actor("tahsin", TAHSIN);
  for (const [id, s] of Object.entries(DOGS)) E.actor(id, s, { h: 1.8, wide: 1.4 });
  for (const [id, s] of Object.entries({ yusuf: YUSUF, nuri: NURI, teyze: TEYZE, cocuk: COCUK })) E.actor(id, s);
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
  const k = w / 1080; g.save(); g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.roundRect(100 * k, 250 * k, 880 * k, 140 * k, 28 * k); g.fill();
  let z = 66; g.font = font(z * k); while (g.measureText(txt).width > 820 * k) { z -= 2; g.font = font(z * k); } g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 540 * k, 322 * k); g.restore();
};

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const dog = (id, x, z, o = {}, more = {}) => A.push({ id, pos: [x, 0, z], st: { blink: E.blink(f, DOGS[id].seed + 7), phase: (f / 20 + DOGS[id].seed * 0.3) % 1, wag: 0.8, face: "happy", tasma: true, led: Math.floor(f / 8) % 2 === 0, headTilt: 3 * Math.sin(f / 14 + DOGS[id].seed), ...o }, ...more });
  const talk = () => 0.15 + 0.75 * Math.abs(Math.sin(f * 0.55));
  const cm = (a, b, k0, k1) => E.camAt(f, [{ f: sh.f0, ...shot(k0[0], a, k0[1]) }, { f: sh.f1 - 1, ...shot(k1[0], b, k1[1]) }]);
  let cam, light = "day", dof = { focus: 4, amount: 6 }, flash = 0, overlay = null;

  R.table.visible = f >= 696 && f < 842;
  R.bones.forEach((m, i) => { m.visible = f >= 798 + i * 3 && f < 842; });
  R.box.visible = R.boxl.visible = f < 250 || (f >= 696 && f < 842);
  R.kofte.visible = f >= 475 && f < 598;
  const banr = (txt, a0, a1, col) => banner(txt, X.span(f, a0, a0 + 7) * (1 - X.span(f, a1 - 7, a1)), col);

  switch (sh.name) {
    case "hook": {
      A.push({ id: "tahsin", pos: [-0.45, 0, -1.3], st: st(1, { face: "wow", arms: "hold", prop: { kind: "magnifier", hand: "r" }, lean: 0.08, look: 0.8 }) });
      dog("karabas", 0.55, -0.9, { pose: "sit", face: "talk", talk: talk() }, { flip: true });
      cam = cm([0, 0, -1.1], [0, 0, -1.1], ["orta", { lookDy: 0.1, scale: 0.82 }], ["orta", { lookDy: 0.05, scale: 0.72 }]);
      dof = dof_("orta", [0, 1.0, -1.1]);
      overlay = (g, w, h) => { g.save(); g.globalAlpha = 1 - X.span(f, 48, 56); card([["YA KÖPEKLER", 100, "#fbf5ea", 105], ["KONUŞABİLSEYDİ?", 92, ACC, 230]], 190, 320)(g, w, h); g.restore(); };
      break;
    }
    case "tak": {
      const on = f >= 140;
      A.push({ id: "tahsin", pos: [-0.55, 0, -1.5], st: st(2, { face: on ? "grin" : "sly", arms: on ? "cheer" : "reach", lean: on ? 0 : 0.14, look: 0.9 }) });
      dog("karabas", 0.6, -1.3, { pose: "sit", tasma: on, face: on ? "shock" : "happy" }, { flip: true });
      if (on && f < 158) FX.push({ kind: "stars", pos: [0.4, 1.1, -1.2], size: 0.4, t: (f - 140) / 18 });
      cam = cm([0, 0, -1.6], [0, 0, -1.5], ["genis", { lookDy: 0.2, side: -0.12, scale: 0.85 }], ["orta", { side: 0.1, scale: 0.92 }]);
      if (f >= 62 && f < 135) overlay = tag("Tuhaf Tahsin", "meraklı mucit, tercüme tasması", "#8a5ac8");
      else if (f >= 140) overlay = banr("TAK!", 140, 170, "#2f8a4a");
      dof = dof_("orta", [0, 1.0, -1.5]);
      break;
    }
    case "soz": {
      A.push({ id: "tahsin", pos: [-0.5, 0, -1.6], st: st(3, { face: f < 223 ? "wow" : "shock", arms: f < 223 ? "chin" : "up", look: 0.9 }) });
      dog("karabas", 0.45, -0.9, { pose: f < 223 ? "sit" : "up", face: f < 223 ? "happy" : "talk", talk: f >= 223 ? talk() : 0, paw: 0.6 + 0.3 * Math.sin(f / 4) }, { flip: true });
      cam = cm([0, 0, -1.2], [0.2, 0, -1.1], ["orta", { side: 0.1, scale: 0.95 }], ["orta", { side: 0.02, scale: 0.88, lookDy: -0.05 }]);
      if (f >= 221) overlay = banr("“MAMA NEREDE?”", 221, 250, "#e8562e");
      dof = dof_("orta", [0.2, 0.9, -1.1]);
      break;
    }
    case "kuyruk": {
      const w = X.smooth(X.span(f, 250, 320));
      A.push({ id: "tahsin", pos: [-0.8, 0, -1.4], st: st(4, { face: "nervous", arms: "shrug", sweat: f > 290, look: 0.9 }) });
      [["karabas", 0.15, -2.3], ["pamuk", 0.7, -0.7], ["benek", 1.5, -2.0], ["sari", 1.8, -0.9], ["gri", 2.4, -3.0]].forEach(([id, x, z], i) =>
        dog(id, x + (1 - w) * (2.5 + i * 0.4), z, { pose: w < 0.97 ? "walk" : "sit", tasma: f >= 300 + i * 6, face: f >= 310 ? "talk" : "happy", talk: f >= 310 ? talk() : 0 }, { flip: true }));
      for (let i = 0; i < 5; i++) if (f >= 300 + i * 6 && f < 312 + i * 6) FX.push({ kind: "puff", pos: [-0.3 + i * 0.8, 1.0, -1.4], size: 0.3, t: (f - 300 - i * 6) / 12 });
      cam = cm([0.45, 0, -1.8], [0.4, 0, -1.8], ["genis", { side: 0.12, lookDy: 0.2, scale: 0.92 }], ["genis", { side: -0.06, lookDy: 0.2, scale: 0.86 }]);
      overlay = banr("HERKES TASMA İSTİYOR!", 258, 342, "#8a5ac8");
      dof = dof_("genis", [0.5, 1.0, -1.6]);
      break;
    }
    case "postaci": {
      A.push({ id: "yusuf", pos: [PX - 0.9, 0, -1.4], st: st(11, { face: f < 390 ? "happy" : "nervous", arms: "hold", prop: { kind: "bag", hand: "r", text: "PTT", col: "#c79a5b" }, look: 0.8, sweat: f >= 390 }) });
      dog("karabas", PX + 0.3, -0.8, { pose: "up", face: "talk", talk: talk(), paw: 0.6 }, { flip: true });
      dog("benek", PX + 1.3, -1.6, { pose: "sit", face: "smug" }, { flip: true });
      dog("sari", PX + 2.1, -0.9, { pose: "stand", face: "talk", talk: talk() }, { flip: true });
      cam = cm([PX + 0.3, 0, -1.4], [PX + 0.1, 0, -1.3], ["genis", { side: 0.1, lookDy: 0.4, scale: 0.85 }], ["orta", { side: -0.08, lookDy: 0.1, scale: 1.0 }]);
      if (f < 425) overlay = tag("Postacı Yusuf", "yıllardır havlanan adam", "#e8b43a");
      dof = dof_("orta", [PX, 1.1, -1.2]);
      break;
    }
    case "sucuk": {
      A.push({ id: "yusuf", pos: [PX - 0.65, 0, -1.3], st: st(11, { face: "shock", arms: "up", sweat: true, look: 0.9 }) });
      dog("karabas", PX + 0.55, -0.9, { pose: "up", face: "talk", talk: talk(), paw: 0.5 + 0.4 * Math.sin(f / 3) }, { flip: true });
      cam = cm([PX, 0, -1.1], [PX, 0, -1.1], ["orta", { side: 0.05, scale: 0.85 }], ["orta", { side: -0.02, scale: 0.75 }]);
      FX.push({ kind: "exclaim", pos: [PX - 0.2, 2.35, -1.3], size: 0.35, t: t / 30 });
      overlay = banr("“ÇANTANDA SUCUK VAR MI?”", 436, 476, "#e8562e");
      dof = dof_("orta", [PX, 1.1, -1.1]);
      break;
    }
    case "pamuk": {
      const spill = f >= 520;
      A.push({ id: "nuri", pos: [PX + 4.7, 0, -1.4], st: st(12, { face: spill ? "shock" : "happy", arms: spill ? "facepalm" : "hip", sweat: spill, look: -0.8 }) });
      A.push({ id: "teyze", pos: [PX + 2.0, 0, -2.2], st: st(13, { face: spill ? "shock" : "happy", arms: spill ? "up" : "hang", look: 0.9 }) });
      dog("pamuk", PX + 2.9, -0.4, { pose: "sit", face: "talk", talk: talk() });
      cam = cm([PX + 3.6, 0, -1.1], [PX + 3.8, 0, -1.0], ["genis", { side: -0.1, lookDy: 0.25, scale: 0.75 }], ["orta", { side: 0.06, lookDy: 0.05, scale: 1.05 }]);
      if (f < 535) overlay = tag("Pamuk ve Nuri Bey", "evin sır küpü artık konuşuyor", "#8ac0a0");
      else overlay = banr("GECE KÖFTE OPERASYONU!", 535, 598, "#2f3a5a");
      dof = dof_("orta", [PX + 3.6, 1.0, -1.0]);
      break;
    }
    case "benek": {
      light = "golden";
      const yell = f >= 645;
      A.push({ id: "tahsin", pos: [-0.6, 0, -1.6], st: st(5, { face: yell ? "shock" : "sleep", arms: yell ? "up" : "hang", headTilt: yell ? 0 : 14, look: 0.8 }) });
      dog("benek", 0.6, -1.0, { pose: yell ? "up" : "sit", face: yell ? "sing" : "happy", bob: yell ? 25 * Math.abs(Math.sin(f / 3)) : 0, paw: 0.8 }, { flip: true });
      cam = cm([0, 0, -1.3], [0, 0, -1.3], ["genis", { side: -0.12, lookDy: 0.2, scale: 0.75 }], ["orta", { side: 0.08, scale: 0.9 }]);
      if (yell) { FX.push({ kind: "exclaim", pos: [0.9, 1.7, -1.0], size: 0.4, t: (f - 645) / 20 }); overlay = banr("06:00 · “YÜRÜYÜŞ!”", 645, 697, "#e8862e"); }
      else { FX.push({ kind: "zzz", pos: [-0.3, 2.4, -1.6], size: 0.4, t: (t % 30) / 30 }); overlay = banr("SABAH 06:00", 602, 645, "#2f3a5a"); }
      dof = dof_("orta", [0, 1.1, -1.3]);
      break;
    }
    case "pazarlik": {
      A.push({ id: "tahsin", pos: [-1.0, 0, -1.6], st: st(6, { face: f < 740 ? "nervous" : "think", arms: f < 740 ? "reach" : "chin", look: 0.9, sweat: f >= 740 }) });
      dog("karabas", 0.95, -1.4, { pose: "sit", face: "smug", talk: f >= 752 ? talk() : 0 }, { flip: true });
      cam = cm([0, 0, -1.5], [0, 0, -1.5], ["genis", { side: 0.12, lookDy: 0.15, scale: 0.72 }], ["orta", { side: -0.08, scale: 0.9 }]);
      overlay = banr("PAZARLIK MASASI", 702, 797, "#4a5a7a");
      dof = dof_("orta", [0, 1.0, -1.5]);
      break;
    }
    case "kemik": {
      A.push({ id: "tahsin", pos: [-0.75, 0, -1.9], st: st(6, { face: "shock", arms: "up", look: 0.8, sweat: true }) });
      dog("karabas", 0.72, -1.3, { pose: "sit", face: "smug", talk: talk() }, { flip: true });
      cam = cm([0, 0, -1.5], [0, 0, -1.5], ["orta", { side: -0.02, scale: 0.98 }], ["orta", { side: 0.04, scale: 0.9 }]);
      overlay = banr("HER TASMAYA 10 KEMİK!", 799, 842, "#c4302e");
      dof = dof_("orta", [0, 1.0, -1.5]);
      break;
    }
    case "fact": case "fact2": {
      light = "interior";
      const two = sh.name === "fact2";
      A.push({ id: "tahsin", pos: [RX - 0.8, 0, -1.4], st: st(20, { face: two ? "grin" : "wow", arms: two ? "point" : "present", look: 0.6 }) });
      dog("karabas", RX + 0.5, -0.9, { pose: "sit", tasma: true, face: "happy" }, { flip: true });
      cam = two ? cm([RX, 0, -1.3], [RX, 0, -1.3], ["orta", { side: 0.1, lookDy: 0.75, scale: 1.05 }], ["orta", { side: 0.14, lookDy: 0.75, scale: 1.0 }])
        : cm([RX, 0, -1.4], [RX, 0, -1.4], ["genis", { side: 0.08, lookDy: 0.8, scale: 0.8 }], ["genis", { side: 0.14, lookDy: 0.8, scale: 0.76 }]);
      const show = X.span(f, 844, 853);
      overlay = (g, w, h) => { g.save(); g.globalAlpha = show; card([["GERÇEKTE", 54, ACC, 75], ["ortalama bir köpek", 68, "#fbf5ea", 170], ["≈ 165", 130, ACC, 290], ["kelime ve işaret öğrenebiliyor", 50, "#fbf5ea", 390], ["Stanley Coren, APA 2009", 34, "#c9c2d4", 455]], 190, 500)(g, w, h); g.restore(); };
      dof = dof_(two ? "orta" : "genis", [RX, 1.2, -1.3]);
      break;
    }
    case "end": {
      light = "golden";
      A.push({ id: "tahsin", pos: [0.0, 0, -1.7], st: st(21, { face: "nervous", arms: "shrug", sweat: true, look: 0.3 }) });
      dog("karabas", 0.85, -1.0, { pose: "sit", face: "smug" }, { flip: true });
      dog("pamuk", -0.9, -1.1, { pose: "sit" });
      cam = cm([0, 0, -1.5], [0, 0, -1.5], ["orta", { lookDy: 0.4, scale: 1.0 }], ["orta", { lookDy: 0.35, scale: 0.85 }]);
      const a = X.span(f, 977, 985);
      overlay = (g, w, h) => { g.save(); g.globalAlpha = a; card([["Peki sen olsan", 80, "#fbf5ea", 95], ["ne yapardın?", 92, ACC, 200]], 210, 290)(g, w, h); g.restore(); };
      dof = dof_("orta", [0, 1.2, -1.5]);
      break;
    }
    case "yarin": case "yarin2": {
      light = "interior";
      A.push({ id: "tahsin", pos: [RX - 0.3, 0.12 * Math.abs(Math.sin(f / 6)), -1.3], st: st(22, { face: f < 1045 ? "wow" : "laugh", arms: f < 1100 ? "wave" : "cheer", look: 0.3 }) });
      cam = sh.name === "yarin" ? cm([RX - 0.2, 0, -1.3], [RX - 0.2, 0, -1.3], ["orta", { lookDy: 1.0 }], ["orta", { lookDy: 1.0, push: 0.3 }])
        : cm([RX - 0.25, 0, -1.3], [RX - 0.25, 0, -1.3], ["orta", { lookDy: 1.0, side: -0.12, push: 0.3 }], ["orta", { lookDy: 1.0, side: -0.16, push: 0.5 }]);
      FX.push({ kind: "stars", pos: [RX + 0.4, 2.5, -1.3], size: 0.45, t: (t % 24) / 24 });
      const a = X.span(f, 1022, 1030), b = X.span(f, 1036, 1046), c = X.span(f, 1100, 1110);
      overlay = (g, w, h) => {
        const k = w / 1080; g.save(); g.globalAlpha = a;
        card([], 180, 560, "#e8562e")(g, w, h);
        g.textAlign = "center"; g.textBaseline = "middle";
        g.font = font(150 * k); g.fillStyle = "#ffc46a"; g.fillText("YARIN", w / 2, (180 + 130) * k);
        g.globalAlpha = a * b; g.font = font(76 * k); g.fillStyle = "#fbf5ea"; g.fillText("Ya mevsimler her gün", w / 2, (180 + 270) * k);
        g.fillText("değişseydi?", w / 2, (180 + 360) * k);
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
