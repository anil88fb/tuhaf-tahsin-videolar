// Tuhaf Tahsin #17 · Ya internet bir günlüğüne kesilseydi? (38,8 sn) · 2D çöp adam stili (cizgi-short)
import { TAHSIN } from "./tahsin.js";
import { shot, dof as dof_ } from "./kadraj.js";
export const meta = { fps: 30 };

// [ilk kare, ad]  (work/phrases.json ile hizalı)
const SHOTS = [[0, "hook"], [64, "kafe"], [140, "cek"], [187, "donma"], [249, "panik"], [294, "garson"], [370, "salla"],
  [416, "konus"], [481, "tavla"], [538, "top"], [611, "harita"], [672, "sora"], [706, "sabah"], [778, "kimse"],
  [832, "rovans"], [890, "fact"], [945, "fact2"], [998, "end"], [1047, "yarin"], [1115, "yarin2"]];
const END = 1185;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const SX = 60, RX = -200;   // çay bahçesi ve bilgi odası; kafe x = 0
const WZ = -4.5;            // kafe arka duvarı
const PX = 4.4;             // fişin x'i
const PULL = 173, PLUG = 764;
let R = {};

const GARSON = { skin: "#ffffff", shirt: "#ffffff", jacket: "#2b2633", apron: "#2b2633", pants: "#2b2633", shoes: "#1d1622", hair: "part", hairCol: "#2a1a10", moustache: "#2a1a10", seed: 81 };
const SELIN = { skin: "#ffffff", shirt: "#8a5ac8", pants: "#3f5f9a", shoes: "#ffffff", hair: "long", hairCol: "#1d1622", seed: 82 };
const EMRE = { skin: "#ffffff", shirt: "#3f8a3a", pants: "#3a3a44", shoes: "#e8322e", hair: "spiky", hairCol: "#5a3a1a", seed: 83 };
const DEDE = { skin: "#ffffff", shirt: "#c8b89a", jacket: "#6b5a4a", pants: "#4a4a52", shoes: "#2b2633", hat: "cap", hatCol: "#5a5a62", moustache: "#f4f4f4", build: "stout", seed: 84 };
const AMCA = { skin: "#ffffff", shirt: "#f6c64a", pants: "#5a4a3a", shoes: "#2b2633", hair: "short", hairCol: "#9a9a9a", moustache: "#9a9a9a", build: "stout", seed: 85 };
const TEYZE = { skin: "#ffffff", shirt: "#e8742c", dress: "#e8742c", shoes: "#8a3a3a", hair: "bun", hairCol: "#8a8a8a", seed: 86 };
const KID1 = { skin: "#ffffff", shirt: "#e8322e", pants: "#2f5fb0", shoes: "#2b2633", hair: "spiky", hairCol: "#2a1a10", build: "kid", seed: 87 };
const KID2 = { skin: "#ffffff", shirt: "#f6c64a", dress: "#f6c64a", shoes: "#2f8ac8", hair: "long", hairCol: "#7a3a1a", build: "kid", seed: 88 };

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass(), 300, 0.22);
  S.hills(); S.clouds({ y: 30, z: -110 });

  // ---- KAFE (x = 0) ----
  S.room({ w: 12, d: 9, h: 4.2, wall: T.wallpaper("#f3e2c4", "#e8cfa6", "stripe"), floor: T.tiles("#e9e1d2", "#b98a5a", 8), floorRep: 0.3, window: true, door: true });
  E.plane(12, 9, E.mat("#ffffff", { map: (() => { const t = T.tiles("#e9e1d2", "#b98a5a", 8).clone(); t.needsUpdate = true; t.repeat.set(3.6, 2.7); return t; })() }), [0, 0.006, 0], { rot: [-Math.PI / 2, 0, 0] });
  E.label(T.sign("KAFE KÖŞE", { bg: "#8a3a3a", fg: "#fbf5ea" }), 2.4, 0.55, [-2.8, 3.3, WZ + 0.04]);
  S.counter(-3.6, -3.2, { w: 3.6, col: "#7a4a2a", top: "#d9cbb3" });
  E.box(0.7, 0.6, 0.5, E.mat("#b8bcc4"), [-4.6, 1.18, -3.3]);           // kahve makinesi
  E.box(0.18, 0.12, 0.18, E.mat("#2b2633"), [-4.6, 1.5, -3.0]);
  for (let i = 0; i < 4; i++) E.cyl(0.07, 0.06, 0.14, E.mat("#fbf5ea"), [-3.0 + i * 0.35, 1.18, -3.1], { seg: 10 });
  S.shelf(-5.0, -4.2, { seed: 7 });
  // router rafı
  E.box(1.6, 0.08, 0.4, E.mat("#8a5a36"), [0.6, 2.2, WZ + 0.22]);
  E.box(0.6, 0.15, 0.32, E.mat("#2b2f3a"), [0.6, 2.28, WZ + 0.24]);
  for (const dx of [-0.2, 0.2]) E.cyl(0.02, 0.02, 0.35, E.mat("#2b2f3a"), [0.6 + dx, 2.43, WZ + 0.18], { seg: 6 });
  R.ledG = []; R.ledR = [];
  for (let i = 0; i < 4; i++) { R.ledG.push(E.sphere(0.03, E.mat("#5aff7a", { emissive: "#5aff7a", glow: 1 }), [0.42 + i * 0.12, 2.36, WZ + 0.41])); R.ledR.push(E.sphere(0.03, E.mat("#ff4a4a", { emissive: "#ff4a4a", glow: 1 }), [0.42 + i * 0.12, 2.36, WZ + 0.41])); }
  R.wOn = E.label(T.sign("WİFİ VAR", { bg: "#3f8a3a", fg: "#ffffff" }), 1.3, 0.38, [0.6, 2.85, WZ + 0.05]);
  R.wOff = E.label(T.sign("WİFİ YOK", { bg: "#c4302e", fg: "#ffffff" }), 1.3, 0.38, [0.6, 2.85, WZ + 0.06]);
  // dev priz + fiş
  E.box(0.9, 1.0, 0.08, E.mat("#fbf5ea"), [PX, 0.45, WZ + 0.04]);
  E.box(0.7, 0.8, 0.04, E.mat("#d9d2c4"), [PX, 0.55, WZ + 0.08]);
  E.label(T.sign("İNTERNET", { bg: "#f6c64a", fg: "#1d1622", sub: "DOKUNMA!" }), 1.4, 0.6, [PX, 1.65, WZ + 0.05]);
  R.plug = E.group(null, [PX, 0.95, WZ + 0.1]);
  E.box(0.55, 0.55, 0.45, E.mat("#2b2f3a"), [0, -0.27, 0], { parent: R.plug });
  E.box(0.3, 0.3, 0.35, E.mat("#3a3f4a"), [0, -0.15, 0.4], { parent: R.plug });
  // kablo: fişten rafa
  E.box(0.07, 1.3, 0.07, E.mat("#1d1622"), [PX - 0.25, 1.0, WZ + 0.08]);
  E.box(PX - 0.25 - 0.9, 0.07, 0.07, E.mat("#1d1622"), [(PX - 0.25 + 0.9) / 2, 2.25, WZ + 0.08]);
  // masalar
  const tableSet = (x, z, cloth, ch = true) => { S.table(x, z, { w: 1.3, d: 0.9, h: 0.8, cloth }); if (ch) S.chair(x - 0.95, z, { col: "#8a3a3a", rot: Math.PI / 2 }); if (ch) S.chair(x + 0.95, z, { col: "#8a3a3a", rot: -Math.PI / 2 }); E.cyl(0.07, 0.06, 0.12, E.mat("#fbf5ea"), [x - 0.3, 0.8, z], { seg: 10 }); E.cyl(0.07, 0.06, 0.12, E.mat("#fbf5ea"), [x + 0.3, 0.8, z + 0.1], { seg: 10 }); };
  tableSet(-1.4, -1.6, "#f4efe4"); tableSet(2.4, -1.4, "#d9e8f0", false); tableSet(-3.6, 0.6, "#f3d6d9");
  R.phonesDown = E.group(null, [2.4, 0.81, -1.4]);
  E.box(0.16, 0.025, 0.3, E.mat("#1d1622"), [-0.22, 0, 0.12], { parent: R.phonesDown, rot: [0, 0.3, 0] });
  E.box(0.16, 0.025, 0.3, E.mat("#2f5fb0"), [0.25, 0, -0.05], { parent: R.phonesDown, rot: [0, -0.4, 0] });
  S.hangLamp(-1.4, 4.2, -1.6, { col: "#8a3a3a" }); S.hangLamp(2.4, 4.2, -1.4, { col: "#8a3a3a" });
  S.bush(5.5, -1.0, 0.5); S.bush(-5.4, 2.2, 0.5);
  S.frame(-0.4, 2.4, WZ + 0.05, { w: 1.0, h: 0.75, kind: "landscape" });

  // ---- ÇAY BAHÇESİ / SOKAK (x = SX) ----
  E.plane(60, 7, E.mat("#d9d2c4", { map: T.cobble() }), [SX, 0.012, 1.5], { rot: [-Math.PI / 2, 0, 0] });
  S.row(SX - 30, SX - 4.5, -8.0, { seed: 41 });
  S.building(SX, -8.0, { w: 8, floors: 2, wall: "#cfe0c8", roof: "#8a4a3a", shop: { text: "ÇAY BAHÇESİ", bg: "#3f6f6a" }, awning: "#3f6f6a" });
  S.row(SX + 4.5, SX + 30, -8.0, { seed: 43 });
  S.tree(SX - 4.8, -4.2, { type: "round", s: 1.2 }); S.tree(SX + 5.0, -4.6, { type: "round", s: 1.1 }); S.tree(SX + 0.2, -6.0, { type: "round", s: 0.9 });
  S.lamp(SX - 3.2, -0.6, { on: true }); S.lamp(SX + 3.4, -0.6, { on: true });
  S.fence(SX - 6, SX - 3.6, -0.3); S.fence(SX + 3.8, SX + 6, -0.3);
  R.boards = [];
  const tavla = (x, z) => {
    S.table(x, z, { w: 1.2, d: 0.8, h: 0.78, col: "#8a5a36" });
    const g = E.group(null, [x, 0.78, z]);
    E.box(0.9, 0.06, 0.6, E.mat("#6b3a1a"), [0, 0, 0], { parent: g });
    E.box(0.4, 0.02, 0.52, E.mat("#e8c890"), [-0.22, 0.06, 0], { parent: g }); E.box(0.4, 0.02, 0.52, E.mat("#e8c890"), [0.22, 0.06, 0], { parent: g });
    for (let i = 0; i < 10; i++) E.cyl(0.035, 0.035, 0.03, E.mat(i % 2 ? "#fbf5ea" : "#c4302e"), [-0.36 + (i % 5) * 0.08 + (i > 4 ? 0.42 : 0), 0.08, (i % 2 ? 0.18 : -0.18)], { parent: g, seg: 10 });
    for (let i = 0; i < 2; i++) E.box(0.05, 0.05, 0.05, E.mat("#ffffff"), [-0.05 + i * 0.1, 0.08, 0.02], { parent: g });
    E.cyl(0.04, 0.03, 0.1, E.mat("#c44a2a", { emissive: "#c44a2a", glow: 0.1 }), [0.5, 0.0, 0.25], { parent: g, seg: 8 });
    R.boards.push(g);
  };
  tavla(SX - 1.6, -2.4); tavla(SX + 1.7, -2.6); tavla(SX + 0.1, -4.0);
  S.chair(SX - 2.5, -2.4, { col: "#3f6f6a", rot: Math.PI / 2 }); S.chair(SX + 2.6, -2.6, { col: "#3f6f6a", rot: -Math.PI / 2 });
  S.signpost(SX + 4.6, 2.6, "ÇARŞI →", { bg: "#2f5fb0", fg: "#ffffff" });
  S.bench(SX - 5.0, -1.4, 0);
  R.ball = E.sphere(0.2, E.mat("#ffffff", { map: T.tiles("#ffffff", "#1d1622", 3) }), [SX, -50, 0]);
  // kâğıt harita
  R.map = E.group(null, [0, -50, 0]);
  E.box(1.2, 0.85, 0.02, E.mat("#f3e3b8"), [0, 0, 0], { parent: R.map });
  E.box(1.1, 0.06, 0.03, E.mat("#4a8ad8"), [0, 0.35, 0.01], { parent: R.map, rot: [0, 0, 0.15] });
  E.box(0.05, 0.6, 0.03, E.mat("#c4302e"), [-0.2, 0.08, 0.01], { parent: R.map, rot: [0, 0, 0.5] });
  E.box(0.6, 0.05, 0.03, E.mat("#c4302e"), [0.18, -0.12, 0.01], { parent: R.map });
  for (const [x, y] of [[-0.4, -0.25], [0.35, 0.15], [0.1, 0.2]]) E.box(0.14, 0.14, 0.03, E.mat("#7cc35a"), [x, y, 0.01], { parent: R.map });
  E.sphere(0.05, E.mat("#e8322e"), [0.45, -0.12, 0.03], { parent: R.map });

  // ---- BİLGİ ODASI (x = RX), pembe ----
  S.room({ x: RX, w: 9, d: 7, h: 4, wall: T.wallpaper("#ffd6e6", "#f8c2d6", "dots"), floor: T.planks("#b98a5a"), floorRep: 0.4, door: false, window: false });
  S.shelf(RX - 3.0, -3.25, { seed: 19 }); S.rug(RX, -1.4, 4, 2.6, "#c8467a"); S.hangLamp(RX, 4, -1.6, { col: "#c8467a" });
  E.box(2.6, 1.8, 0.06, E.mat("#ffffff"), [RX + 1.8, 1.3, -3.44]);
  E.box(2.75, 1.95, 0.04, E.mat("#c8467a"), [RX + 1.8, 1.22, -3.47]);
  E.label(T.sign("6 MİLYAR", { bg: "#ffffff", fg: "#c8467a", size: 120 }), 2.2, 0.5, [RX + 1.8, 2.5, -3.4]);
  E.label(T.sign("İNTERNETTE", { bg: "#ffffff", fg: "#2f5fb0", size: 110 }), 2.2, 0.42, [RX + 1.8, 1.95, -3.4]);
  E.sphere(0.45, E.mat("#4a8ad8"), [RX + 1.8, 1.65, -3.2], { scale: [1, 1, 0.5] });
  for (const [dx, dy] of [[-0.15, 0.15], [0.18, -0.08], [0.05, 0.22]]) E.sphere(0.16, E.mat("#7cc35a"), [RX + 1.8 + dx, 1.65 + dy, -3.0], { scale: [1.2, 0.8, 0.4] });

  // ---- karakterler ----
  E.actor("tahsin", TAHSIN);
  E.actor("garson", GARSON); E.actor("selin", SELIN); E.actor("emre", EMRE); E.actor("dede", DEDE);
  E.actor("amca", AMCA); E.actor("teyze", TEYZE); E.actor("kid1", KID1); E.actor("kid2", KID2);
}

const font = (s, w = 900) => `${w} ${s}px CizgiFont, Nunito, sans-serif`;
const ACC = "#ff8ab8";
const card = (lines, y0 = 300, chh = 520, acc = ACC) => (g, w, h) => {
  const k = w / 1080, x = 90 * k, y = y0 * k, cw = 900 * k, ch = chh * k;
  g.save(); g.fillStyle = "rgba(29,22,34,.9)"; g.beginPath(); g.roundRect(x, y, cw, ch, 36 * k); g.fill();
  g.fillStyle = acc; g.fillRect(x, y, cw, 14 * k);
  g.textAlign = "center"; g.textBaseline = "middle";
  for (const [t, size, col, dy] of lines) { g.font = font(size * k); g.fillStyle = col; g.fillText(t, x + cw / 2, y + dy * k); }
  g.restore();
};
const titleCard = (a) => (g, w, h) => { g.save(); g.globalAlpha = a; card([["YA İNTERNET", 96, "#fbf5ea", 95], ["BİR GÜNLÜĞÜNE", 86, ACC, 200], ["KESİLSEYDİ?", 92, ACC, 300]], 190, 390)(g, w, h); g.restore(); };
const tag = (title, sub, col = ACC) => (g, w, h) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = 680 * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = col; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = font(46 * k); g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = font(30 * k, 700); g.fillStyle = col; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};
const banner = (txt, a, col = "#c4302e") => (g, w, h) => {
  const k = w / 1080; g.save(); g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.roundRect(170 * k, 250 * k, 740 * k, 140 * k, 28 * k); g.fill();
  g.font = font(78 * k); g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 540 * k, 322 * k); g.restore();
};

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  let cam, light = "day", dof = { focus: 4, amount: 6 }, flash = 0, overlay = null, focusPt = null;
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);

  // --- dünya (saf) ---
  const offline = f >= PULL && f < PLUG;
  R.ledG.forEach((m) => (m.visible = !offline)); R.ledR.forEach((m) => (m.visible = offline));
  R.wOn.visible = !offline; R.wOff.visible = offline;
  // fiş: PULL'da duvardan çıkar, PLUG'da geri girer
  const out = f < PULL ? X.smooth(X.span(f, PULL - 8, PULL)) * 0.15 : f < PLUG - 10 ? 1 : 1 - X.smooth(X.span(f, PLUG - 10, PLUG));
  R.plug.position.set(PX + 0.25 * out, 0.95 - 0.55 * out, WZ + 0.1 + 1.0 * out);
  R.plug.rotation.x = -0.9 * out;
  R.phonesDown.visible = f >= 778;
  R.ball.position.set(SX, -50, 0); R.map.position.set(0, -50, 0);

  switch (sh.name) {
    case "hook": {
      A.push({ id: "tahsin", pos: [PX - 0.7, 0, WZ + 1.4], st: st(1, { face: "wow", arms: "hold", prop: { kind: "magnifier", hand: "r" }, lean: 0.15, look: 0.6 }) });
      cam = E.camAt(f, [{ f: 0, ...shot("yakin", [PX - 0.3, 0, WZ + 1.3], { lookDy: -0.1, side: 0.12, scale: 1.4 }) }, { f: 63, ...shot("yakin", [PX - 0.3, 0, WZ + 1.3], { lookDy: -0.05, side: 0.16, scale: 1.4, push: 0.4 }) }]);
      dof = dof_("yakin", [PX - 0.3, 1.2, WZ + 1.0]);
      FX.push({ kind: "question", pos: [PX - 0.2, 2.5, WZ + 1.4], size: 0.35, t: t / 30 });
      overlay = titleCard(1 - X.span(f, 54, 63));
      break;
    }
    case "kafe": {
      A.push({ id: "tahsin", pos: [PX - 0.6, 0, WZ + 1.5], st: st(2, { face: f < 130 ? "think" : "wow", arms: f < 130 ? "chin" : "point", look: 0.5 }) });
      A.push({ id: "garson", pos: [-3.0, 0, -2.2], st: st(3, { face: "neutral", arms: "hold", prop: { kind: "cup", hand: "r" }, look: 0.4 }) });
      A.push({ id: "selin", pos: [1.45, 0, -1.4], st: st(4, { face: "happy", arms: "holdR", prop: { kind: "phone", hand: "r" }, look: 0 }) });
      A.push({ id: "emre", pos: [3.35, 0, -1.3], st: st(5, { face: "grin", arms: "holdR", prop: { kind: "phone", hand: "r" }, look: 0 }) });
      A.push({ id: "teyze", pos: [-2.4, 0, -1.6], st: st(6, { face: "happy", arms: "holdR", prop: { kind: "phone", hand: "r" }, look: 0 }) });
      cam = E.camAt(f, [{ f: 64, ...shot("genis", [1.4, 0, -2.0], { side: 0.05, dy: 0.4, lookDy: 0.4 }) }, { f: 139, ...shot("genis", [1.6, 0, -2.0], { side: 0.1, dy: 0.4, lookDy: 0.4, push: 0.3 }) }]);
      dof = dof_("genis", [0.6, 1.2, -2.2]);
      if (f < 132) overlay = tag("Tuhaf Tahsin", "meraklı mucit, her fişi kurcalar", "#8a5ac8");
      break;
    }
    case "cek": {
      const pulled = f >= PULL;
      A.push({ id: "tahsin", pos: [PX - 0.75 + (pulled ? -0.35 * X.smooth(X.span(f, PULL, PULL + 6)) : 0), 0, WZ + 1.6], st: st(2, { face: pulled ? "shock" : "determined", arms: pulled ? "up" : "reach", lean: pulled ? -0.25 : 0.2, look: 0.7 }) });
      cam = E.camAt(f, [{ f: 140, ...shot("orta", [PX - 0.3, 0, WZ + 1.4], { side: 0.2, lookDy: -0.1 }) }, { f: 186, ...shot("orta", [PX - 0.3, 0, WZ + 1.4], { side: 0.26, lookDy: -0.1, push: 0.35 }) }]);
      { const [sx, sy] = E.shake(f, PULL, 0.06, 14); cam.pos[0] += sx; cam.pos[1] += sy; }
      if (f >= PULL && f < PULL + 20) FX.push({ kind: "burst", pos: [PX + 0.5, 1.4, WZ + 1.2], size: 0.5, t: (f - PULL) / 20, opt: { text: "ÇIT!", size: 64 } });
      if (f < PULL) FX.push({ kind: "lines", pos: [PX, 0.8, WZ + 0.6], size: 0.4, t: (t % 10) / 10 });
      flash = flashIn(PULL + 1, 4) * 0.3;
      dof = dof_("orta", [PX - 0.3, 1.0, WZ + 1.3]);
      break;
    }
    case "donma": {
      const ids = [["selin", [1.6, 0, -1.4], 4, "shock"], ["emre", [3.2, 0, -1.3], 5, "wow"]];
      for (const [id, p, s, face] of ids) A.push({ id, pos: p, st: { blink: 0, face, arms: "holdR", prop: { kind: "phone", hand: "r" }, look: 0 } });
      A.push({ id: "teyze", pos: [0.0, 0, -2.2], st: { blink: 0, face: "shock", arms: "holdR", prop: { kind: "phone", hand: "r" }, look: 0.3 } });
      cam = E.camAt(f, [{ f: 187, ...shot("orta", [1.9, 0, -1.6], { side: 0.12, lookDy: 0.25, scale: 1.15 }) }, { f: 248, ...shot("orta", [1.9, 0, -1.6], { side: 0.16, lookDy: 0.25, scale: 1.15, push: 0.35 }) }]);
      for (const [x, z, d] of [[1.9, -1.4, 0], [3.5, -1.3, 4], [0.3, -2.2, 8]]) if (f >= 197 + d) FX.push({ kind: "cross", pos: [x, 2.45, z], size: 0.3, t: X.span(f, 197 + d, 205 + d) });
      overlay = banner("İNTERNET YOK!", X.span(f, 232, 240));
      dof = dof_("orta", [1.9, 1.2, -1.6]);
      break;
    }
    case "panik": {
      const P = [["garson", [-3.0, 0, -2.2], 3], ["teyze", [-1.6, 0, -0.8], 6], ["selin", [1.5, 0, -1.0], 4], ["emre", [3.3, 0, -1.1], 5]];
      P.forEach(([id, p, s], i) => {
        const run = id === "teyze";
        A.push({ id, pos: [p[0] + (run ? 0.03 * t : 0), 0.08 * Math.abs(Math.sin(f / 4 + i)), p[2]], st: st(s, { face: i % 2 ? "scared" : "shock", arms: "up", sweat: true, legs: run ? "run" : "stand", phase: (f / 14) % 1, look: 0 }) });
        FX.push({ kind: "exclaim", pos: [p[0], 2.6, p[2]], size: 0.35, t: ((t + i * 5) % 18) / 18 });
      });
      A.push({ id: "tahsin", pos: [PX + 0.6, 0, WZ + 1.8], st: st(2, { face: "nervous", arms: "shrug", sweat: true, look: -0.5 }) });
      cam = E.camAt(f, [{ f: 249, ...shot("genis", [0.2, 0, -1.8], { side: 0.06, dy: 0.5, lookDy: 0.4 }) }, { f: 293, ...shot("genis", [0.2, 0, -1.8], { side: 0.1, dy: 0.5, lookDy: 0.4, push: 0.3 }) }]);
      { const [sx, sy] = E.shake(f, 270, 0.04, 16); cam.pos[0] += sx; cam.pos[1] += sy; }
      dof = dof_("genis", [0.2, 1.2, -1.8]);
      break;
    }
    case "garson": {
      const wr = f >= 341;
      A.push({ id: "garson", pos: [-3.3, 0, -2.3], st: st(3, { face: wr ? "determined" : "think", arms: wr ? "hold" : "chin", prop: { kind: "paper", hand: "l" }, look: 0.4, lean: wr ? 0.1 : 0 }) });
      A.push({ id: "teyze", pos: [-1.8, 0, -1.7], st: st(6, { face: "happy", arms: "count", look: -0.5 }) });
      cam = E.camAt(f, [{ f: 294, ...shot("orta", [-2.6, 0, -2.2], { side: 0.1, lookDy: 0.15 }) }, { f: 369, ...shot("orta", [-2.6, 0, -2.2], { side: 0.18, lookDy: 0.15, push: 0.35 }) }]);
      if (wr) FX.push({ kind: "lines", pos: [-3.0, 1.5, -2.0], size: 0.3, t: (t % 8) / 8 });
      if (f < 362) overlay = tag("Garson Barış", "siparişler yeniden deftere", "#8a3a3a");
      dof = dof_("orta", [-2.6, 1.2, -2.2]);
      break;
    }
    case "salla": {
      const sk = f >= 395 ? Math.sin(f * 1.6) * 0.12 : 0;
      A.push({ id: "selin", pos: [1.5 + sk, 0, -1.3], roll: sk * 0.8, st: st(4, { face: f >= 395 ? "angry" : "sad", arms: "up", prop: { kind: "phone", hand: "r" }, look: 0.2 }) });
      A.push({ id: "emre", pos: [3.3 - sk, 0, -1.2], roll: -sk * 0.8, st: st(5, { face: f >= 395 ? "angry" : "sad", arms: "up", prop: { kind: "phone", hand: "r" }, look: -0.2 }) });
      cam = E.camAt(f, [{ f: 370, ...shot("orta", [2.4, 0, -1.4], { side: -0.1, lookDy: 0.35, scale: 1.1 }) }, { f: 415, ...shot("orta", [2.4, 0, -1.4], { side: -0.15, lookDy: 0.35, scale: 1.1, push: 0.3 }) }]);
      if (f >= 395) { FX.push({ kind: "anger", pos: [1.3, 2.5, -1.3], size: 0.35, t: (t % 14) / 14 }); FX.push({ kind: "lines", pos: [3.6, 2.2, -1.2], size: 0.35, t: (t % 8) / 8 }); }
      if (f < 408) overlay = tag("Selin", "şarj dolu, internet yok", "#8a5ac8");
      dof = dof_("orta", [2.4, 1.2, -1.4]);
      break;
    }
    case "konus": {
      const fun = f >= 455;
      A.push({ id: "selin", pos: [1.6, 0, -1.4], st: st(4, { face: fun ? "laugh" : "nervous", arms: fun ? "present" : "hang", look: 0.6 }), yaw: 0.6 });
      A.push({ id: "emre", pos: [3.2, 0, -1.3], st: st(5, { face: fun ? "laugh" : "grin", arms: fun ? "count" : "hip", look: -0.6 }), yaw: -0.6 });
      cam = E.camAt(f, [{ f: 416, ...shot("orta", [2.4, 0, -1.4], { side: 0.15, lookDy: 0.3, scale: 1.1 }) }, { f: 480, ...shot("orta", [2.4, 0, -1.4], { side: 0.2, lookDy: 0.3, scale: 1.1, push: 0.35 }) }]);
      if (fun) FX.push({ kind: "hearts", pos: [2.4, 2.5, -1.4], size: 0.4, t: ((f - 455) % 24) / 24 });
      else FX.push({ kind: "sweat", pos: [1.9, 2.3, -1.4], size: 0.3, t: (t % 16) / 16 });
      dof = dof_("orta", [2.4, 1.2, -1.4]);
      break;
    }
    case "tavla": {
      A.push({ id: "dede", pos: [SX - 2.4, 0, -2.0], st: st(7, { face: f >= 520 ? "laugh" : "smug", arms: f >= 520 ? "cheer" : "present", look: 0.6 }) });
      A.push({ id: "amca", pos: [SX - 0.8, 0, -2.0], st: st(8, { face: "think", arms: "chin", look: -0.6 }) });
      A.push({ id: "garson", pos: [SX + 2.6, 0, -2.2], st: st(3, { face: "happy", arms: "hold", prop: { kind: "cup", hand: "r" }, look: -0.5 }) });
      A.push({ id: "teyze", pos: [SX + 0.9, 0, -2.1], st: st(6, { face: "grin", arms: "point", look: 0.5 }) });
      cam = E.camAt(f, [{ f: 481, ...shot("genis", [SX, 0, -2.4], { side: -0.08, dy: 0.6, lookDy: 0.6 }) }, { f: 537, ...shot("genis", [SX, 0, -2.4], { side: -0.13, dy: 0.6, lookDy: 0.6, push: 0.3 }) }]);
      if (f >= 508 && f < 528) FX.push({ kind: "burst", pos: [SX - 1.6, 1.8, -2.2], size: 0.45, t: (f - 508) / 20, opt: { text: "ŞAK!", size: 60 } });
      if (f < 530) overlay = tag("Hayati Dede", "mahallenin tavla ustası", "#3f6f6a");
      dof = dof_("genis", [SX, 1.2, -2.4]);
      break;
    }
    case "top": {
      light = ["day", "golden", X.span(f, 538, 600)];
      const u = (t % 36) / 36, bx = SX - 0.65 + 1.3 * (Math.floor(t / 36) % 2 ? 1 - u : u);
      R.ball.position.set(bx, 0.2 + 1.3 * Math.sin(Math.PI * u), 1.2);
      const near = (x) => Math.abs(bx - x) < 0.35;
      A.push({ id: "kid1", pos: [SX - 0.85, 0, 1.2], st: st(9, { face: "laugh", arms: near(SX - 0.85) ? "reach" : "cheer", legs: "run", phase: (f / 12) % 1 }) });
      A.push({ id: "kid2", pos: [SX + 0.85, 0, 1.3], st: st(10, { face: "laugh", arms: near(SX + 0.85) ? "reach" : "up", legs: "run", phase: (f / 12 + 0.5) % 1 }) });
      A.push({ id: "selin", pos: [SX - 1.5, 0, -0.9], st: st(4, { face: "happy", arms: "cheer", look: 0.5 }) });
      A.push({ id: "dede", pos: [SX + 1.4, 0, -1.0], st: st(7, { face: "laugh", arms: "wave", look: -0.5 }) });
      cam = E.camAt(f, [{ f: 538, ...shot("genis", [SX, 0, 1.2], { side: 0.08, lookDy: 0.4, scale: 0.75 }) }, { f: 610, ...shot("genis", [SX, 0, 1.2], { side: -0.04, lookDy: 0.4, scale: 0.75, push: 0.3 }) }]);
      dof = dof_("genis", [SX, 1.0, 1.0]);
      break;
    }
    case "harita": {
      light = ["golden", "night", X.span(f, 611, 640)];
      R.map.position.set(SX + 0.1, 0.95, 2.05); R.map.rotation.set(-0.5, 0, 0.04 * Math.sin(f / 10));
      A.push({ id: "tahsin", pos: [SX - 0.55, 0, 1.6], st: st(11, { face: "think", arms: "hold", look: 0.3 }) });
      A.push({ id: "selin", pos: [SX + 0.75, 0, 1.6], st: st(4, { face: "nervous", arms: "hold", look: -0.3 }) });
      cam = E.camAt(f, [{ f: 611, ...shot("orta", [SX + 0.1, 0, 1.6], { side: 0.12, lookDy: 0.25 }) }, { f: 671, ...shot("orta", [SX + 0.1, 0, 1.6], { side: 0.18, lookDy: 0.25, push: 0.35 }) }]);
      FX.push({ kind: "question", pos: [SX + 0.9, 2.6, 1.6], size: 0.4, t: (t % 30) / 30 });
      dof = dof_("orta", [SX, 1.3, 1.6]);
      break;
    }
    case "sora": {
      light = "night";
      A.push({ id: "amca", pos: [SX + 3.6, 0, 2.2], st: st(8, { face: "happy", arms: "point", look: 0.8 }), flip: false });
      A.push({ id: "tahsin", pos: [SX + 1.6, 0, 2.0], st: st(11, { face: f >= 690 ? "happy" : "think", arms: f >= 690 ? "wave" : "chin", look: 0.6 }) });
      A.push({ id: "selin", pos: [SX + 0.6, 0, 1.8], st: st(4, { face: f >= 690 ? "happy" : "neutral", arms: "hold", look: 0.6 }) });
      cam = E.camAt(f, [{ f: 672, ...shot("genis", [SX + 2.2, 0, 2.0], { side: -0.1, dy: 0.2, lookDy: 0.8, scale: 0.8 }) }, { f: 705, ...shot("genis", [SX + 2.2, 0, 2.0], { side: -0.14, dy: 0.2, lookDy: 0.8, scale: 0.8, push: 0.3 }) }]);
      if (f >= 690) FX.push({ kind: "check", pos: [SX + 1.6, 2.6, 2.0], size: 0.35, t: X.span(f, 690, 700) });
      dof = dof_("genis", [SX + 2.2, 1.2, 2.0]);
      break;
    }
    case "sabah": {
      const done = f >= PLUG;
      A.push({ id: "tahsin", pos: [PX - 0.75, 0, WZ + 1.6], st: st(12, { face: done ? "happy" : "determined", arms: done ? "cheer" : "reach", lean: done ? 0 : 0.2, look: 0.7 }) });
      cam = E.camAt(f, [{ f: 706, ...shot("orta", [PX - 0.4, 0, WZ + 1.5], { side: 0.2, lookDy: 0.35 }) }, { f: 777, ...shot("orta", [PX - 0.4, 0, WZ + 1.5], { side: 0.24, lookDy: 0.35, push: 0.35 }) }]);
      if (done && f < PLUG + 18) FX.push({ kind: "sparkle", pos: [PX, 1.2, WZ + 0.7], size: 0.45, t: (f - PLUG) / 18 });
      if (done) FX.push({ kind: "check", pos: [0.6, 3.4, WZ + 0.3], size: 0.4, t: X.span(f, PLUG + 4, PLUG + 14) });
      flash = flashIn(PLUG + 1, 4) * 0.25;
      if (f < 740) overlay = banner("ERTESİ SABAH", X.span(f, 706, 714) * (1 - X.span(f, 732, 740)), "#2f5fb0");
      dof = dof_("orta", [PX - 0.4, 1.2, WZ + 1.5]);
      break;
    }
    case "kimse": {
      A.push({ id: "selin", pos: [1.5, 0, -1.4], st: st(4, { face: "smug", arms: "cross", look: 0.5 }) });
      A.push({ id: "emre", pos: [3.3, 0, -1.3], st: st(5, { face: "grin", arms: "hip", look: -0.5 }) });
      A.push({ id: "tahsin", pos: [5.0, 0, WZ + 1.2], st: st(12, { face: "wow", arms: "point", look: -0.5 }) });
      cam = E.camAt(f, [{ f: 778, ...shot("orta", [2.4, 0, -1.5], { side: -0.12, lookDy: 0.25, scale: 1.2 }) }, { f: 831, ...shot("orta", [2.4, 0, -1.5], { side: -0.18, lookDy: 0.25, scale: 1.2, push: 0.35 }) }]);
      if (f >= 790 && f < 815) FX.push({ kind: "burst", pos: [2.4, 1.3, -1.2], size: 0.35, t: (f - 790) / 25, opt: { text: "DIRT!", size: 50 } });
      FX.push({ kind: "question", pos: [5.0, 2.6, WZ + 1.2], size: 0.35, t: (t % 30) / 30 });
      dof = dof_("orta", [2.4, 1.1, -1.5]);
      break;
    }
    case "rovans": {
      A.push({ id: "dede", pos: [SX - 2.4, 0, -2.0], st: st(7, { face: "smug", arms: "cross", look: 0.6 }) });
      A.push({ id: "selin", pos: [SX - 0.8, 0, -2.0], st: st(4, { face: "determined", arms: "point", look: -0.6, lean: 0.1 }) });
      A.push({ id: "emre", pos: [SX + 0.9, 0, -2.2], st: st(5, { face: "determined", arms: "cheer", look: 0.5 }) });
      A.push({ id: "garson", pos: [SX + 2.6, 0, -2.4], st: st(3, { face: "laugh", arms: "hold", prop: { kind: "cup", hand: "r" }, look: -0.5 }) });
      A.push({ id: "tahsin", pos: [SX + 3.6, 0, -0.9], st: st(13, { face: "nervous", arms: "shrug", sweat: true, look: -0.6 }) });
      cam = E.camAt(f, [{ f: 832, ...shot("genis", [SX + 0.4, 0, -2.0], { side: 0.08, dy: 0.5, lookDy: 0.5 }) }, { f: 889, ...shot("genis", [SX + 0.4, 0, -2.0], { side: 0.12, dy: 0.5, lookDy: 0.5, push: 0.35 }) }]);
      if (f >= 856 && f < 880) FX.push({ kind: "burst", pos: [SX - 0.6, 2.7, -2.0], size: 0.55, t: (f - 856) / 24, opt: { text: "RÖVANŞ!", size: 56 } });
      dof = dof_("genis", [SX + 0.4, 1.2, -2.0]);
      break;
    }
    case "fact": case "fact2": {
      light = "interior";
      const two = sh.name === "fact2";
      A.push({ id: "tahsin", pos: [RX - 0.6, 0, -1.4], st: st(20, { face: "happy", arms: two ? "point" : "present", prop: two ? undefined : { kind: "magnifier", hand: "l" }, look: 0.6 }) });
      cam = two ? E.camAt(f, [{ f: 945, ...shot("orta", [RX + 0.5, 0, -1.8], { side: -0.18, lookDy: 0.7 }) }, { f: 997, ...shot("orta", [RX + 0.5, 0, -1.8], { side: -0.12, lookDy: 0.7, push: 0.3 }) }])
        : E.camAt(f, [{ f: 890, ...shot("genis", [RX + 0.5, 0, -1.6], { side: 0.12, lookDy: 0.75, scale: 0.8 }) }, { f: 944, ...shot("genis", [RX + 0.5, 0, -1.6], { side: 0.18, lookDy: 0.75, scale: 0.75 }) }]);
      const show = X.span(f, 893, 905);
      if (show > 0) overlay = (g, w, h) => { g.save(); g.globalAlpha = show; card([["GERÇEKTE", 54, ACC, 80], ["dünyada yaklaşık", 70, "#fbf5ea", 180], ["6 milyar insan", 84, ACC, 280], ["internet kullanıyor", 66, "#fbf5ea", 380], ["(ITU, 2025)", 36, "#b8a8c8", 460]], 260, 520)(g, w, h); g.restore(); };
      dof = dof_(two ? "orta" : "genis", [RX + 0.3, 1.2, -1.6]);
      break;
    }
    case "end": {
      A.push({ id: "tahsin", pos: [PX - 0.7, 0, WZ + 1.6], st: st(21, { face: "nervous", arms: "shrug", sweat: true, look: 0.3 }) });
      cam = E.camAt(f, [{ f: 998, ...shot("orta", [PX - 0.6, 0, WZ + 1.6], { lookDy: 0.45, side: 0.15, scale: 1.15 }) }, { f: 1046, ...shot("orta", [PX - 0.6, 0, WZ + 1.6], { lookDy: 0.5, side: 0.15, scale: 1.15, push: 0.9 }) }]);
      FX.push({ kind: "question", pos: [PX - 1.1, 2.7, WZ + 1.6], size: 0.5, t: t / 30 });
      const a = X.span(f, 1000, 1010);
      overlay = (g, w, h) => { g.save(); g.globalAlpha = a; card([["Peki sen olsan", 80, "#fbf5ea", 95], ["ne yapardın?", 92, ACC, 200]], 210, 290)(g, w, h); g.restore(); };
      dof = dof_("orta", [PX - 0.6, 1.3, WZ + 1.6]);
      break;
    }
    case "yarin": case "yarin2": {
      light = "interior";
      const jump = 0.12 * Math.abs(Math.sin(f / 6));
      A.push({ id: "tahsin", pos: [RX - 0.3, jump, -1.3], st: st(22, { face: f < 1066 ? "wow" : "laugh", arms: f < 1140 ? "wave" : "cheer", look: 0.3 }) });
      cam = sh.name === "yarin" ? E.camAt(f, [{ f: 1047, ...shot("orta", [RX + 0.3, 0, -1.4], { lookDy: 1.0 }) }, { f: 1114, ...shot("orta", [RX + 0.3, 0, -1.4], { lookDy: 1.0, push: 0.3 }) }])
        : E.camAt(f, [{ f: 1115, ...shot("orta", [RX + 0.2, 0, -1.4], { lookDy: 1.0, side: -0.12, push: 0.3 }) }, { f: END, ...shot("orta", [RX + 0.2, 0, -1.4], { lookDy: 1.0, side: -0.16, push: 0.5 }) }]);
      FX.push({ kind: "stars", pos: [RX + 0.3, 2.6, -1.3], size: 0.45, t: (t % 24) / 24 });
      const a = X.span(f, 1047, 1055), b = X.span(f, 1064, 1074), c = X.span(f, 1116, 1126);
      overlay = (g, w, h) => {
        const k = w / 1080; g.save(); g.globalAlpha = a;
        card([], 180, 560, "#e8742c")(g, w, h);
        g.textAlign = "center"; g.textBaseline = "middle";
        g.font = font(150 * k); g.fillStyle = "#ffb27a"; g.fillText("YARIN", w / 2, (180 + 130) * k);
        g.globalAlpha = a * b; g.font = font(78 * k); g.fillStyle = "#fbf5ea"; g.fillText("Ya bayram her", w / 2, (180 + 270) * k);
        g.fillText("hafta olsaydı?", w / 2, (180 + 360) * k);
        g.globalAlpha = a * c; g.font = font(50 * k, 800); g.fillStyle = "#f6c64a"; g.fillText("Kaçırmamak için takip et!", w / 2, (180 + 480) * k);
        g.restore();
      };
      dof = dof_("orta", [RX + 0.3, 1.3, -1.4]);
      break;
    }
  }
  const o = { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
  if (sh.name === "yarin" || sh.name === "yarin2") o.caption = false;
  return o;
}
