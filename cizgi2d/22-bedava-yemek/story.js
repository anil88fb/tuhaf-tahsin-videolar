// Tuhaf Tahsin #22 · Ya yemekler hep bedava olsaydı? (36 sn) · 2D çöp adam stili (cizgi-short)
import { TAHSIN } from "./tahsin.js";
import { shot, dof as dof_ } from "./kadraj.js";
export const meta = { fps: 30 };

const SHOTS = [[0, "hook"], [63, "sil"], [153, "bedava"], [212, "sira"], [268, "siparis"], [383, "kerem"], [453, "yine"],
  [529, "dag"], [598, "uyku"], [699, "yaz"], [764, "fact"], [838, "fact2"], [899, "end"], [949, "yarin"], [1025, "yarin2"]];
const END = 1093;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const IX = 80, RX = -200;   // lokanta içi, bilgi odası; lokanta önü x = 0
let R = {};

const SABRI = { skin: "#ffffff", shirt: "#ffffff", apron: "#c4302e", pants: "#3a3a44", shoes: "#1d1622", hat: "chef", hatCol: "#ffffff", moustache: "#2a1a10", build: "stout", seed: 121 };
const KEREM = { skin: "#ffffff", shirt: "#3f8ad0", pants: "#3a3a44", shoes: "#ffffff", hair: "spiky", hairCol: "#3a2010", seed: 122 };
const HATICE = { skin: "#ffffff", shirt: "#8a5ac8", dress: "#8a5ac8", shoes: "#2b2633", hair: "bun", hairCol: "#8a8a8a", glasses: true, seed: 123 };
const AMCA = { skin: "#ffffff", shirt: "#ffffff", jacket: "#4a6a4a", pants: "#3a3a44", shoes: "#1d1622", hat: "cap", hatCol: "#6b4a3a", moustache: "#9a9a9a", build: "stout", seed: 124 };
const COCUK = { skin: "#ffffff", shirt: "#f6c64a", pants: "#3f6fb5", shoes: "#ffffff", hair: "short", hairCol: "#1d1622", build: "kid", seed: 125 };
const KIZ = { skin: "#ffffff", shirt: "#e86a8a", dress: "#e86a8a", shoes: "#ffffff", hair: "long", hairCol: "#6b3a1a", build: "kid", seed: 126 };

// ---- yemekler ----
function soup(E, p, x, y, z) {
  const g = E.group(p, [x, y, z]);
  E.cyl(0.19, 0.11, 0.13, E.mat("#ffffff"), [0, 0, 0], { parent: g, seg: 16 });
  E.cyl(0.165, 0.165, 0.015, E.mat("#e8862e"), [0, 0.13, 0], { parent: g, seg: 16 });
  return g;
}
function kofte(E, p, x, y, z) {
  const g = E.group(p, [x, y, z]);
  E.cyl(0.25, 0.2, 0.035, E.mat("#f4f4ff"), [0, 0, 0], { parent: g, seg: 18 });
  for (const [a, b, c] of [[-0.1, 0, 0], [0.02, 0.07, 0], [0.04, -0.07, 0], [0.13, 0.02, 0], [-0.01, 0, 0.08]]) E.sphere(0.065, E.mat("#8a4a26"), [a, 0.07 + c, b], { parent: g, seg: 10, scale: [1.2, 0.8, 1] });
  E.sphere(0.04, E.mat("#e8322e"), [-0.15, 0.07, 0.09], { parent: g, seg: 8 });
  E.sphere(0.035, E.mat("#4a9a3a"), [-0.11, 0.06, -0.1], { parent: g, seg: 8 });
  return g;
}
function baklava(E, p, x, y, z) {
  const g = E.group(p, [x, y, z]);
  E.box(0.72, 0.05, 0.46, E.mat("#d8a23a"), [0, 0, 0], { parent: g });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
    E.box(0.14, 0.08, 0.11, E.mat("#e8b85a"), [-0.255 + i * 0.17, 0.05, -0.14 + j * 0.14], { parent: g });
    E.sphere(0.028, E.mat("#6aa83a"), [-0.255 + i * 0.17, 0.14, -0.14 + j * 0.14], { parent: g, seg: 8 });
  }
  return g;
}
// artık yemek dağı
function pile(E, x, y, z, n, seed) {
  const g = E.group(null, [x, y, z]);
  let s = seed; const r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const layers = [6, 5, 4, 3, 2, 1];
  layers.slice(0, n).forEach((c, l) => { for (let i = 0; i < c; i++) {
    const fn = [soup, kofte, baklava, kofte][Math.floor(r() * 4)];
    const m = fn(E, g, (i - (c - 1) / 2) * 0.34 + (r() - 0.5) * 0.1, l * 0.14, (r() - 0.5) * 0.2);
    m.rotation.set((r() - 0.5) * 0.35, r() * 3, (r() - 0.5) * 0.35);
  } });
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass(), 300, 0.22);
  S.hills(); S.clouds({ y: 30, z: -110 });

  // ---- LOKANTA ÖNÜ (x = 0) ----
  E.plane(40, 16, E.mat("#e4d9c4", { map: T.cobble() }), [0, 0.012, -1], { rot: [-Math.PI / 2, 0, 0] });
  S.row(-26, -9, -8.5, { seed: 71 });
  S.building(-6.0, -8.5, { w: 5, floors: 3, wall: "#cfe3f0", roof: "#5a3a6a", shutter: "#3f8a6a" });
  S.building(0, -8.5, { w: 7, d: 6, floors: 2, wall: "#f6d9a8", roof: "#a03a2a", shop: { text: "LOKANTA", bg: "#c4302e" }, awning: "#c4302e" });
  S.building(6.2, -8.5, { w: 5, floors: 3, wall: "#f3dcc0", roof: "#2f5f8a", shop: { text: "MANAV", bg: "#3f8a6a" }, awning: "#3f8a6a" });
  S.row(9, 26, -8.5, { seed: 73 });
  E.label(T.sign("SABRİ USTA", { bg: "#2b2633", fg: "#f6c64a", size: 100 }), 3.2, 0.7, [0, 3.55, -5.3]);
  S.tree(-4.2, -3.6, { type: "round", s: 0.9 }); S.tree(5.0, -3.8, { type: "round", s: 1.0 }); S.lamp(3.2, -4.6, { on: false }); S.lamp(-3.0, -4.8, { on: false });
  // fiyat tahtası
  const bx = -1.15, bz = -2.5;
  E.cyl(0.06, 0.06, 0.9, E.mat("#6b4428"), [bx - 0.55, 0, bz], { seg: 8 }); E.cyl(0.06, 0.06, 0.9, E.mat("#6b4428"), [bx + 0.55, 0, bz], { seg: 8 });
  E.box(1.55, 1.8, 0.08, E.mat("#8a5a36"), [bx, 0.75, bz]);
  E.box(1.42, 1.67, 0.04, E.mat("#2f5a44"), [bx, 0.815, bz + 0.05]);
  E.label(T.sign("FİYATLAR", { bg: "#2f5a44", fg: "#f6c64a", size: 100 }), 1.2, 0.3, [bx, 2.28, bz + 0.09]);
  const row = (txt, y, bg, fg) => E.label(T.sign(txt, { bg, fg, size: 90 }), 1.25, 0.34, [bx, y, bz + 0.09]);
  R.price = [["ÇORBA 60₺", 1.9], ["KÖFTE 150₺", 1.5], ["BAKLAVA 90₺", 1.1]].map(([t, y]) => row(t, y, "#2f5a44", "#ffffff"));
  R.free = [["ÇORBA 0₺", 1.9], ["KÖFTE 0₺", 1.5], ["BAKLAVA 0₺", 1.1]].map(([t, y]) => row(t, y, "#f6c64a", "#c4302e"));
  R.bedava = E.label(T.sign("HER ŞEY BEDAVA!", { bg: "#e8322e", fg: "#ffffff", size: 90 }), 3.0, 0.6, [0, 2.95, -5.25]);
  // dışarıdaki masalar (akşam dağı)
  R.dag = [];
  for (const [x, z, n, sd] of [[-1.3, -0.4, 6, 5], [1.25, -1.3, 6, 9], [-0.2, -3.0, 5, 13]]) {
    const tb = S.table(x, z, { w: 2.1, d: 0.9, cloth: "#e8e0d0" });
    R.dag.push(tb, pile(E, x, 0.95, z, n, sd));
  }

  // ---- LOKANTA İÇİ (x = IX) ----
  S.room({ x: IX, w: 10, d: 7, h: 3.9, wall: T.wallpaper("#ffe6c2", "#f8d6a4", "stripe"), floor: T.tiles("#d9b48a", "#b8805a", 8), floorRep: 0.5, door: false, window: false });
  E.plane(10, 7, E.mat("#ffffff", { map: T.tiles("#d9b48a", "#b8805a", 8) }), [IX, 0.03, 0], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  S.counter(IX - 0.2, -2.85, { w: 4.2 });
  for (const [dx, c] of [[-1.5, "#9aa3b2"], [-0.55, "#c8743a"], [0.45, "#9aa3b2"]]) { E.cyl(0.34, 0.3, 0.45, E.mat(c), [IX + dx, 1.18, -2.85], { seg: 18 }); E.cyl(0.36, 0.36, 0.06, E.mat("#6a7280"), [IX + dx, 1.63, -2.85], { seg: 18 }); }
  baklava(E, null, IX + 1.45, 1.18, -2.75);
  E.label(T.sign("BUYURUN, AFİYET OLSUN", { bg: "#c4302e", fg: "#ffffff", size: 70 }), 3.0, 0.5, [IX, 3.1, -3.4]);
  S.shelf(IX - 3.6, -3.25, { seed: 51 }); S.shelf(IX + 3.6, -3.25, { seed: 52 });
  S.hangLamp(IX - 1.5, 3.9, -1.4, { col: "#c4302e" }); S.hangLamp(IX + 1.5, 3.9, -1.4, { col: "#c4302e" });
  R.table = S.table(IX, -0.55, { w: 3.0, d: 0.8, cloth: "#d8423a" });
  const Y = 0.96;
  R.corba = [-1.0, -0.62, 0.95].map((x, i) => soup(E, null, IX + x, Y, -0.4 - (i % 2) * 0.2));
  R.kofte = [-1.25, -0.2, 0.25, 0.65, 1.25].map((x, i) => kofte(E, null, IX + x, Y, -0.55 - (i % 2) * 0.2 + 0.1));
  R.bak = baklava(E, null, IX - 0.1, Y, -0.28);
  R.half = kofte(E, null, IX - 0.55, Y, -0.3);
  R.fresh = kofte(E, null, IX + 0.1, Y + 0.02, -0.25);
  R.stack = [pile(E, IX - 0.95, Y, -0.55, 3, 21), pile(E, IX + 0.95, Y, -0.55, 3, 27)];
  // kepçe
  R.ladle = E.group(null, [IX - 0.1, 1.0, -0.75]);
  E.cyl(0.035, 0.035, 0.85, E.mat("#8a94a4"), [0, 0, 0], { parent: R.ladle, seg: 8 });
  E.sphere(0.14, E.mat("#8a94a4"), [0, 0.9, 0], { parent: R.ladle, seg: 14 });
  R.ladle.rotation.z = -0.75;

  // ---- BİLGİ ODASI (x = RX), koyu yeşil ----
  S.room({ x: RX, w: 9, d: 7, h: 4, wall: T.wallpaper("#d9edc8", "#c4e0ae", "dots"), floor: T.planks("#b98a5a"), floorRep: 0.4, door: false, window: false });
  S.shelf(RX - 3.0, -3.25, { seed: 58 }); S.rug(RX, -1.4, 4, 2.6, "#4a8a3a"); S.hangLamp(RX, 4, -1.6, { col: "#4a8a3a" });
  E.cyl(0.42, 0.34, 0.85, E.mat("#4a8a3a"), [RX + 0.75, 0, -2.0], { seg: 18 });
  E.cyl(0.46, 0.46, 0.07, E.mat("#35662a"), [RX + 0.75, 0.85, -2.0], { seg: 18 });
  R.binfood = pile(E, RX + 0.75, 0.92, -2.0, 3, 33); R.binfood.scale.setScalar(0.75);

  // ---- karakterler ----
  E.actor("tahsin", TAHSIN);
  for (const [id, s] of Object.entries({ sabri: SABRI, kerem: KEREM, hatice: HATICE, amca: AMCA, cocuk: COCUK, kiz: KIZ })) E.actor(id, s);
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
  R.price.forEach((m, i) => { m.visible = f < 92 + i * 16 || f >= 712 + i * 13; });
  R.free.forEach((m, i) => { m.visible = f >= 100 + i * 16 && f < 712 + i * 13; });
  R.bedava.visible = f >= 153 && f < 750;
  const eve = f >= 529 && f < 598;
  R.dag.forEach((m) => { m.visible = eve; });
  const kitchen = f >= 598 && f < 699;
  R.table.visible = true;
  R.corba.forEach((m, i) => { m.visible = f >= 270 + i * 9 && f < 598; });
  R.kofte.forEach((m, i) => { m.visible = f >= 311 + i * 4 && f < 598 && !(f >= 383 && f < 453 && (i === 1 || i === 2)); });
  R.bak.visible = f >= 339 && f < 598 && !(f >= 383 && f < 453);
  R.half.visible = f >= 383 && f < 453;
  const push = X.smooth(X.span(f, 405, 425));
  R.half.position.set(IX - 0.55 - push * 0.6, 0.96, -0.3 - push * 0.35);
  R.fresh.visible = f >= 425 && f < 453;
  R.stack.forEach((m) => { m.visible = (f >= 453 && f < 598) || kitchen; });
  R.ladle.visible = kitchen;

  const banr = (txt, a0, a1, col) => banner(txt, X.span(f, a0, a0 + 7) * (1 - X.span(f, a1 - 7, a1)), col);
  const jump = (i, amp = 0.14) => amp * Math.abs(Math.sin(f / 5 + i));

  switch (sh.name) {
    case "hook": {
      A.push({ id: "tahsin", pos: [0.35, 0, -1.7], st: st(1, { face: "wow", arms: "hold", prop: { kind: "paper", hand: "r" }, lean: 0.08 }) });
      cam = E.camAt(f, [{ f: 0, ...shot("yakin", [0.35, 0, -1.7], { lookDy: -0.05, scale: 1.55, side: 0.06 }) }, { f: 62, ...shot("yakin", [0.35, 0, -1.7], { lookDy: -0.05, scale: 1.55, side: -0.06, push: 0.5 }) }]);
      dof = dof_("yakin", [0.35, 1.4, -1.7]);
      FX.push({ kind: "question", pos: [0.95, 2.3, -1.7], size: 0.32, t: t / 30 });
      overlay = (g, w, h) => { g.save(); g.globalAlpha = 1 - X.span(f, 54, 62); card([["YA YEMEKLER", 90, "#fbf5ea", 95], ["HEP BEDAVA", 112, ACC, 205], ["OLSAYDI?", 98, ACC, 305]], 190, 390)(g, w, h); g.restore(); };
      break;
    }
    case "sil": {
      const done = f >= 140;
      A.push({ id: "tahsin", pos: [0.15, 0, -2.3], st: st(2, { face: done ? "grin" : "sly", arms: done ? "cheer" : (f % 14 < 7 ? "reach" : "point"), look: -0.9, lean: done ? 0 : 0.1 }) });
      cam = E.camAt(f, [{ f: 63, ...shot("orta", [-0.55, 0, -2.4], { lookDy: 0.35, side: 0.1, scale: 1.05 }) }, { f: 152, ...shot("orta", [-0.55, 0, -2.4], { lookDy: 0.35, side: -0.06, scale: 1.0 }) }]);
      for (let i = 0; i < 3; i++) if (f >= 92 + i * 16 && f < 106 + i * 16) FX.push({ kind: "puff", pos: [-0.8, 1.9 - i * 0.4, -2.2], size: 0.3, t: (f - 92 - i * 16) / 14 });
      if (f < 140) overlay = tag("Tuhaf Tahsin", "meraklı mucit, fiyat silgisi", "#8a5ac8");
      dof = dof_("orta", [-0.5, 1.4, -2.4]);
      break;
    }
    case "bedava": {
      A.push({ id: "sabri", pos: [0.75, 0, -2.3], st: st(11, { face: f < 182 ? "shock" : "nervous", arms: f < 182 ? "up" : "shrug", sweat: f >= 182 }) });
      A.push({ id: "tahsin", pos: [0.0, 0, -1.3], st: st(3, { face: "smug", arms: "present", look: -0.6 }) });
      cam = E.camAt(f, [{ f: 153, ...shot("genis", [-0.1, 0, -2.2], { side: 0.06, lookDy: 0.55, scale: 0.8 }) }, { f: 211, ...shot("genis", [-0.1, 0, -2.2], { side: -0.06, lookDy: 0.55, scale: 0.8, push: 0.4 }) }]);
      FX.push({ kind: "sparkle", pos: [-1.6, 2.6, -2.2], size: 0.35, t: (t % 20) / 20 });
      overlay = f < 208 ? tag("Aşçı Sabri Usta", "bugün işi biraz yoğun", "#f6c64a") : null;
      dof = dof_("genis", [0, 1.4, -2.2]);
      break;
    }
    case "sira": {
      const q = [["kerem", 14], ["hatice", 16], ["cocuk", 15], ["amca", 17], ["kiz", 18]];
      const adv = X.span(f, 212, 268) * 0.7;
      q.forEach(([id, s], i) => A.push({ id, pos: [-0.9 + i * 0.55, 0, 1.6 - i * 1.25 + adv], st: st(s, { face: i % 2 ? "grin" : "happy", arms: i === 0 ? "cheer" : "hang", legs: "walk", phase: (f / 20 + i * 0.2) % 1 }) }));
      cam = E.camAt(f, [{ f: 212, pos: [2.6, 3.7, 7.6], look: [-0.45, 1.0, -1.0], fov: 50 }, { f: 267, pos: [2.1, 3.4, 7.2], look: [-0.45, 1.0, -1.0], fov: 50 }]);
      overlay = banr("SIRA BİTMİYOR!", 216, 275, "#2f5fb0");
      dof = dof_("genis", [-0.3, 1.2, 0]);
      break;
    }
    case "siparis": {
      light = "interior";
      const full = f >= 339;
      A.push({ id: "kerem", pos: [IX - 0.85, 0, -1.35], st: st(14, { face: full ? "laugh" : "grin", arms: "cheer" }) });
      A.push({ id: "hatice", pos: [IX + 0.05, 0, -1.45], st: st(16, { face: f >= 311 ? "laugh" : "wow", arms: "point", look: -0.5 }) });
      A.push({ id: "amca", pos: [IX + 0.95, 0, -1.35], st: st(17, { face: "grin", arms: full ? "cheer" : "present" }) });
      cam = E.camAt(f, [{ f: 268, ...shot("orta", [IX, 0, -0.9], { lookDy: 0.35, dy: 0.55, scale: 1.2, side: 0.08 }) }, { f: 382, ...shot("orta", [IX, 0, -0.9], { lookDy: 0.35, dy: 0.55, scale: 1.2, side: -0.08, push: 0.2 }) }]);
      overlay = f < 311 ? banr("3 ÇORBA!", 269, 311, "#e8862e") : f < 339 ? banner("5 KÖFTE!", 1, "#8a4a26") : banr("1 TEPSİ BAKLAVA!", 339, 390, "#3f8a3a");
      dof = dof_("orta", [IX, 1.2, -0.7]);
      break;
    }
    case "kerem": {
      light = "interior";
      A.push({ id: "kerem", pos: [IX - 0.15, 0, -1.3], st: st(14, { face: f < 405 ? "nervous" : f < 425 ? "sly" : "grin", arms: f < 425 ? "reach" : "present", sweat: f < 425, look: f < 425 ? -0.8 : 0.4 }) });
      cam = E.camAt(f, [{ f: 383, ...shot("orta", [IX - 0.25, 0, -0.9], { lookDy: 0.3, dy: 0.45, scale: 0.95, side: -0.1 }) }, { f: 452, ...shot("orta", [IX - 0.25, 0, -0.9], { lookDy: 0.3, dy: 0.45, scale: 0.95, side: 0.06, push: 0.3 }) }]);
      if (f >= 425) FX.push({ kind: "sparkle", pos: [IX + 0.45, 1.35, -0.3], size: 0.28, t: ((f - 425) % 18) / 18 });
      overlay = f < 440 ? tag("Kerem", "yarım tabak uzmanı", "#3f8ad0") : null;
      dof = dof_("orta", [IX - 0.2, 1.2, -0.8]);
      break;
    }
    case "yine": {
      light = "interior";
      const more = f >= 492;
      A.push({ id: "hatice", pos: [IX - 0.65, 0, -1.4], st: st(16, { face: more ? "grin" : "sad", arms: more ? "reach" : "hip", sweat: true }) });
      A.push({ id: "amca", pos: [IX + 0.4, 0, -1.4], st: st(17, { face: more ? "happy" : "scared", arms: more ? "up" : "facepalm", sweat: true, headTilt: more ? 0 : 10 }) });
      cam = E.camAt(f, [{ f: 453, ...shot("orta", [IX, 0, -0.9], { lookDy: 0.4, dy: 0.55, scale: 1.15, side: -0.06 }) }, { f: 528, ...shot("orta", [IX, 0, -0.9], { lookDy: 0.4, dy: 0.55, scale: 1.15, side: 0.1, push: 0.3 }) }]);
      overlay = more ? banr("BİR TANE DAHA!", 492, 540, "#c4302e") : banr("DOYDUK AMA...", 456, 492, "#4a4a6a");
      dof = dof_("orta", [IX, 1.2, -0.8]);
      break;
    }
    case "dag": {
      light = "golden";
      A.push({ id: "tahsin", pos: [-0.15, 0, -1.6], st: st(6, { face: "shock", arms: "up", sweat: true, look: t % 40 < 20 ? -0.8 : 0.8 }) });
      cam = E.camAt(f, [{ f: 529, ...shot("genis", [0, 0, -1.2], { lookDy: 0.35, dy: 0.6, scale: 0.85, side: 0.1 }) }, { f: 597, ...shot("genis", [0, 0, -1.2], { lookDy: 0.35, dy: 0.4, scale: 0.85, side: -0.08, push: 0.5 }) }]);
      FX.push({ kind: "exclaim", pos: [0.55, 2.5, -1.6], size: 0.4, t: t / 30 });
      overlay = banr("ARTIK YEMEK DAĞI!", 534, 605, "#a0522d");
      dof = dof_("genis", [0, 1.2, -1.2]);
      break;
    }
    case "uyku": {
      light = "interior";
      A.push({ id: "sabri", pos: [IX - 0.1, 0, -1.3], st: st(11, { face: "sleep", arms: "hold", headTilt: 16 + 3 * Math.sin(f / 14), lean: 0.06, bob: 0.02 * Math.sin(f / 14) }) });
      cam = E.camAt(f, [{ f: 598, ...shot("orta", [IX, 0, -1.0], { lookDy: 0.4, dy: 0.35, scale: 1.1, side: 0.1 }) }, { f: 698, ...shot("orta", [IX, 0, -1.0], { lookDy: 0.4, dy: 0.35, scale: 1.1, side: -0.1, push: 0.6 }) }]);
      FX.push({ kind: "zzz", pos: [IX + 0.65, 2.3, -1.2], size: 0.42, t: (t % 40) / 40 });
      overlay = banr("MOLA VERİLDİ", 640, 700, "#4a4a6a");
      dof = dof_("orta", [IX, 1.2, -1.1]);
      break;
    }
    case "yaz": {
      A.push({ id: "tahsin", pos: [0.15, 0, -2.3], st: st(5, { face: f < 750 ? "nervous" : "happy", arms: f < 750 ? (f % 10 < 5 ? "reach" : "point") : "cheer", prop: f < 750 ? { kind: "pen", hand: "r" } : undefined, sweat: f < 750, look: -0.9, lean: f < 750 ? 0.12 : 0 }) });
      cam = E.camAt(f, [{ f: 699, ...shot("orta", [-0.55, 0, -2.4], { lookDy: 0.35, side: -0.08, scale: 1.05 }) }, { f: 763, ...shot("orta", [-0.55, 0, -2.4], { lookDy: 0.35, side: 0.06, scale: 0.98 }) }]);
      for (let i = 0; i < 3; i++) if (f >= 712 + i * 13 && f < 724 + i * 13) FX.push({ kind: "burst", pos: [-0.35, 1.9 - i * 0.4, -2.2], size: 0.2, t: (f - 712 - i * 13) / 12, opt: { text: "TAK!", size: 60 } });
      overlay = banr("FİYATLAR GERİ!", 704, 764, "#2f8a4a");
      dof = dof_("orta", [-0.5, 1.4, -2.4]);
      break;
    }
    case "fact": case "fact2": {
      light = "interior";
      const two = sh.name === "fact2";
      A.push({ id: "tahsin", pos: [RX - 0.5, 0, -1.4], st: st(20, { face: two ? "sad" : "wow", arms: two ? "point" : "present", look: 0.6 }) });
      cam = two ? E.camAt(f, [{ f: 838, ...shot("orta", [RX + 0.1, 0, -1.7], { side: 0.1, lookDy: 0.8, scale: 1.1 }) }, { f: 898, ...shot("orta", [RX + 0.1, 0, -1.7], { side: 0.14, lookDy: 0.8, scale: 1.1, push: 0.25 }) }])
        : E.camAt(f, [{ f: 764, ...shot("genis", [RX + 0.2, 0, -1.7], { side: 0.08, lookDy: 0.8, scale: 0.8 }) }, { f: 837, ...shot("genis", [RX + 0.2, 0, -1.7], { side: 0.16, lookDy: 0.8, scale: 0.76 }) }]);
      const show = X.span(f, 766, 775);
      overlay = (g, w, h) => { g.save(); g.globalAlpha = show; card([["GERÇEKTE", 54, ACC, 75], ["Evlerde her gün", 74, "#fbf5ea", 170], ["1 MİLYAR+ öğün", 90, ACC, 275], ["çöpe gidiyor", 74, "#fbf5ea", 370], ["BM Gıda İsrafı Raporu, 2024", 34, "#c9c2d4", 440]], 190, 480)(g, w, h); g.restore(); };
      dof = dof_(two ? "orta" : "genis", [RX + 0.2, 1.2, -1.7]);
      break;
    }
    case "end": {
      light = "golden";
      A.push({ id: "tahsin", pos: [0.35, 0, -1.7], st: st(21, { face: "nervous", arms: "shrug", sweat: true, look: 0.3 }) });
      cam = E.camAt(f, [{ f: 899, ...shot("orta", [0.3, 0, -1.7], { lookDy: 0.45, scale: 1.1 }) }, { f: 948, ...shot("orta", [0.3, 0, -1.7], { lookDy: 0.45, scale: 1.1, push: 0.9 }) }]);
      FX.push({ kind: "question", pos: [-0.3, 2.5, -1.7], size: 0.45, t: t / 30 });
      const a = X.span(f, 901, 910);
      overlay = (g, w, h) => { g.save(); g.globalAlpha = a; card([["Peki sen olsan", 80, "#fbf5ea", 95], ["ne yapardın?", 92, ACC, 200]], 210, 290)(g, w, h); g.restore(); };
      dof = dof_("orta", [0.35, 1.3, -1.7]);
      break;
    }
    case "yarin": case "yarin2": {
      light = "interior";
      A.push({ id: "tahsin", pos: [RX - 0.3, 0.12 * Math.abs(Math.sin(f / 6)), -1.3], st: st(22, { face: f < 968 ? "wow" : "laugh", arms: f < 1027 ? "wave" : "cheer", look: 0.3 }) });
      cam = sh.name === "yarin" ? E.camAt(f, [{ f: 949, ...shot("orta", [RX - 0.2, 0, -1.3], { lookDy: 1.0 }) }, { f: 1024, ...shot("orta", [RX - 0.2, 0, -1.3], { lookDy: 1.0, push: 0.3 }) }])
        : E.camAt(f, [{ f: 1025, ...shot("orta", [RX - 0.25, 0, -1.3], { lookDy: 1.0, side: -0.12, push: 0.3 }) }, { f: END, ...shot("orta", [RX - 0.25, 0, -1.3], { lookDy: 1.0, side: -0.16, push: 0.5 }) }]);
      FX.push({ kind: "stars", pos: [RX + 0.4, 2.5, -1.3], size: 0.45, t: (t % 24) / 24 });
      const a = X.span(f, 949, 957), b = X.span(f, 965, 975), c = X.span(f, 1027, 1037);
      overlay = (g, w, h) => {
        const k = w / 1080; g.save(); g.globalAlpha = a;
        card([], 180, 560, "#e8562e")(g, w, h);
        g.textAlign = "center"; g.textBaseline = "middle";
        g.font = font(150 * k); g.fillStyle = "#ffc46a"; g.fillText("YARIN", w / 2, (180 + 130) * k);
        g.globalAlpha = a * b; g.font = font(78 * k); g.fillStyle = "#fbf5ea"; g.fillText("Ya okullar yazın", w / 2, (180 + 270) * k);
        g.fillText("da açık olsaydı?", w / 2, (180 + 360) * k);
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
