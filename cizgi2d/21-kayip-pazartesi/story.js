// Tuhaf Tahsin #21 · Ya pazartesi hiç gelmeseydi? (36,6 sn) · 2D çöp adam stili (cizgi-short)
import { TAHSIN } from "./tahsin.js";
import { shot, dof as dof_ } from "./kadraj.js";
export const meta = { fps: 30 };

const SHOTS = [[0, "hook"], [56, "kopar"], [165, "sali"], [241, "bayram"], [299, "halay"], [371, "nefret"], [474, "kopar2"],
  [559, "pazar"], [633, "firin"], [662, "otobus"], [690, "ekmek"], [721, "yapistir"], [795, "fact"], [844, "fact2"],
  [901, "end"], [952, "yarin"], [1032, "yarin2"]];
const END = 1097;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const WX = 60, OX = 130, RX = -200;   // atölye, ofis, bilgi odası; sokak x = 0
const DAYS = ["PZT", "SAL", "ÇAR", "PER", "CUM", "CMT", "PAZ"];
let R = {};

const NIHAT = { skin: "#ffffff", shirt: "#ffffff", jacket: "#2f3f6a", tie: "#c4302e", pants: "#2f3f6a", shoes: "#1d1622", glasses: true, moustache: "#5a3a2a", build: "stout", seed: 111 };
const AYSEL = { skin: "#ffffff", shirt: "#e86a8a", dress: "#e86a8a", shoes: "#2b2633", hair: "bun", hairCol: "#2a1a10", seed: 112 };
const EMRE = { skin: "#ffffff", shirt: "#4aa36a", pants: "#3a3a44", shoes: "#1d1622", hair: "spiky", hairCol: "#8a4a1a", seed: 113 };
const ELA = { skin: "#ffffff", shirt: "#f6c64a", pants: "#3f6fb5", shoes: "#ffffff", hair: "long", hairCol: "#6b3a1a", build: "kid", seed: 114 };
const CAN = { skin: "#ffffff", shirt: "#7ab8e8", pants: "#3a3a44", shoes: "#ffffff", hair: "short", hairCol: "#1d1622", build: "kid", seed: 115 };
const TEYZE = { skin: "#ffffff", shirt: "#3f8a6a", dress: "#3f8a6a", shoes: "#2b2633", hair: "bun", hairCol: "#9a9a9a", seed: 116 };
const AMCA = { skin: "#ffffff", shirt: "#ffffff", jacket: "#6b4a3a", pants: "#3a3a44", shoes: "#1d1622", hat: "fedora", hatCol: "#4a4a52", moustache: "#9a9a9a", seed: 117 };

// duvar takvimi: 7 sütun x 4 hafta, her gün ayrı yaprak
function calendar(E, x, z) {
  const { T } = E, cells = [];
  E.box(2.86, 2.75, 0.05, E.mat("#8a5a36"), [x, 0.95, z - 0.06]);
  E.box(2.72, 2.55, 0.05, E.mat("#f6f0e0"), [x, 1.05, z - 0.03]);
  E.label(T.sign("ARALIK", { bg: "#c4302e", fg: "#ffffff", size: 90 }), 1.4, 0.34, [x, 3.38, z + 0.02]);
  for (let c = 0; c < 7; c++) {
    const cx = x + (c - 3) * 0.375;
    const col = [], fg = c === 0 ? "#e8322e" : c === 6 ? "#2f8a4a" : "#2b2633";
    const bg = c === 0 ? "#ffd9d4" : c === 6 ? "#d8f2d0" : "#ffffff";
    for (let r = 0; r < 4; r++) {
      const y = 2.85 - r * 0.49;
      const m = E.label(T.sign(DAYS[c], { bg, fg, size: 110, sub: String(r * 7 + c + 7) }), 0.35, 0.44, [cx, y, z + 0.03 + 0.001 * r]);
      col.push({ m, x: cx, y, z: z + 0.03 + 0.001 * r });
    }
    cells.push(col);
  }
  return cells;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass(), 300, 0.22);
  S.hills(); S.clouds({ y: 30, z: -110 });

  // ---- PAZAR SOKAĞI (x = 0) ----
  E.plane(40, 14, E.mat("#d9d2c4", { map: T.cobble() }), [0, 0.012, -1.5], { rot: [-Math.PI / 2, 0, 0] });
  S.row(-26, -8, -8.5, { seed: 61 });
  S.building(-4.6, -8.5, { w: 6, d: 6, floors: 2, wall: "#f3d6a0", roof: "#a03a2a", shop: { text: "FIRIN", bg: "#c4602e" }, awning: "#c4602e" });
  S.building(1.6, -8.5, { w: 5, floors: 3, wall: "#cfe3f0", roof: "#5a3a6a", shutter: "#8a5ac8" });
  S.building(7.4, -8.5, { w: 6, floors: 2, wall: "#f3dcc0", roof: "#2f5f8a", shop: { text: "BAKKAL", bg: "#3f8a6a" }, awning: "#3f8a6a" });
  S.row(11, 26, -8.5, { seed: 63 });
  S.tree(-9.4, -4.4, { type: "round", s: 1.1 }); S.tree(11, -4.4, { type: "round", s: 1.0 }); S.lamp(-1.2, -4.6, { on: false }); S.lamp(6.2, -4.6, { on: false });
  R.closed = [];
  for (const [x, y, z] of [[-4.6, 1.55, -5.35], [7.4, 1.55, -5.35]]) R.closed.push(E.label(T.sign("KAPALI", { bg: "#e8322e", fg: "#ffffff", size: 110 }), 1.8, 0.62, [x, y, z]));
  S.signpost(1.4, -3.0, "DURAK", { bg: "#2f5fb0", fg: "#ffffff" });
  S.bench(2.9, -3.4);
  R.tarife = E.label(T.sign("PAZAR: SEFER YOK", { bg: "#1d1622", fg: "#f6c64a", size: 70 }), 1.9, 0.4, [1.4, 1.7, -2.9]);
  // tezgâh (boş ekmek sepeti)
  S.counter(-2.6, -3.2, { w: 2.0 });
  R.bread = E.label(T.sign("EKMEK YOK", { bg: "#ffffff", fg: "#e8322e", size: 110 }), 1.5, 0.45, [-2.6, 1.45, -2.9]);

  // ---- TAHSİN'İN ATÖLYESİ (x = WX) ----
  S.room({ x: WX, w: 9, d: 7, h: 3.9, wall: T.wallpaper("#dff0e6", "#c6e2d2", "stripe"), floor: T.planks("#b98a5a"), floorRep: 0.4, window: false, door: false });
  E.plane(9, 7, E.mat("#ffffff", { map: T.planks("#b98a5a") }), [WX, 0.03, 0], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  R.cal = calendar(E, WX + 0.3, -3.36);
  S.shelf(WX - 3.3, -3.25, { seed: 33 }); S.shelf(WX + 3.6, -3.25, { seed: 34 });
  S.rug(WX, -0.9, 3.6, 2.2, "#e8a03a"); S.table(WX - 2.6, -1.8, {}); S.hangLamp(WX + 0.3, 3.9, -1.8, { col: "#e8a03a" });

  // ---- OFİS (x = OX) ----
  S.room({ x: OX, w: 10, d: 7, h: 3.9, wall: T.wallpaper("#e8e0f4", "#d6caea", "dots"), floor: T.tiles("#c9b28a", "#b89e76", 8), floorRep: 0.5, door: true, window: false });
  E.plane(10, 7, E.mat("#ffffff", { map: T.tiles("#c9b28a", "#b89e76", 8) }), [OX, 0.03, 0], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  S.desk(OX - 2.6, -2.4, {}); S.desk(OX + 2.6, -2.4, {});
  S.shelf(OX - 4.0, -3.25, { seed: 41 });
  E.label(T.sign("NİHAT BEY LTD.", { bg: "#2f3f6a", fg: "#ffffff", size: 80 }), 2.6, 0.55, [OX, 3.15, -3.4]);
  R.ofisHappy = E.label(T.sign("BUGÜN: SALI!", { bg: "#f6c64a", fg: "#2b2633", size: 90 }), 2.4, 0.8, [OX, 2.2, -3.4]);
  R.ofisSad = E.label(T.sign("YİNE Mİ SALI?", { bg: "#4a4a5a", fg: "#ffffff", size: 90 }), 2.4, 0.8, [OX, 2.2, -3.39]);

  // ---- BİLGİ ODASI (x = RX), turkuaz ----
  S.room({ x: RX, w: 9, d: 7, h: 4, wall: T.wallpaper("#d4f0ee", "#b6e2de", "stripe"), floor: T.planks("#b98a5a"), floorRep: 0.4, door: false, window: false });
  S.shelf(RX - 3.0, -3.25, { seed: 28 }); S.rug(RX, -1.4, 4, 2.6, "#2f9a9a"); S.hangLamp(RX, 4, -1.6, { col: "#2f9a9a" });
  E.box(2.0, 1.9, 0.06, E.mat("#ffffff"), [RX + 0.55, 1.3, -3.44]);
  E.box(2.15, 2.05, 0.04, E.mat("#2f9a9a"), [RX + 0.55, 1.22, -3.47]);
  E.label(T.sign("PAZAR + ERTESİ", { bg: "#ffffff", fg: "#e8562e", size: 90 }), 1.85, 0.5, [RX + 0.55, 2.6, -3.4]);
  R.eq = E.label(T.sign("= PAZARTESİ", { bg: "#ffffff", fg: "#2f5fb0", size: 90 }), 1.85, 0.5, [RX + 0.55, 1.85, -3.4]);

  // ---- karakterler ----
  E.actor("tahsin", TAHSIN);
  for (const [id, s] of Object.entries({ nihat: NIHAT, aysel: AYSEL, emre: EMRE, ela: ELA, can: CAN, teyze: TEYZE, amca: AMCA })) E.actor(id, s);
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

  // --- takvim yaprakları (saf) ---
  R.cal.forEach((col, c) => col.forEach((q, r) => {
    let off = null; // yaprağın koptuğu kare
    if (c === 0) off = 84 + r * 16;
    else if (c === 1) off = 484 + r * 6;
    else if (c === 2) off = 522 + r * 5;
    else if (c < 6) off = 562 + (c - 3) * 9 + r * 4;
    const back = 728 + c * 6 + r * 3;
    let u = 0;
    if (off !== null) {
      if (f >= off) u = Math.min(1, (f - off) / 22);
      if (f >= back) u = Math.max(0, 1 - (f - back) / 14);
    }
    const dir = (c + r) % 2 ? 1 : -1;
    q.m.visible = u < 0.98;
    q.m.position.set(q.x + dir * u * 0.5, q.y - u * u * 2.2, q.z + u * 1.0);
    q.m.rotation.set(u * 1.6, 0, dir * u * 2.4);
    if (u === 0) q.m.position.y = q.y;
  }));
  R.closed.forEach((m) => { m.visible = f >= 633 && f < 721; });
  R.tarife.visible = f >= 633 && f < 721; R.bread.visible = f >= 633 && f < 721;
  R.ofisHappy.visible = f < 371; R.ofisSad.visible = f >= 371;
  R.eq.visible = f >= 866;

  const calShot = (f0, f1, o0 = {}, o1 = {}, dist = 6.0) => E.camAt(f, [
    { f: f0, pos: [WX + 0.3 + (o0.x || 0), 2.2, -3.3 + dist], look: [WX + 0.3, 1.75, -3.3], fov: 48 },
    { f: f1, pos: [WX + 0.3 + (o1.x || 0), 2.15, -3.3 + dist * (o1.k || 0.92)], look: [WX + 0.3, 1.75, -3.3], fov: 48 }]);
  const leaf = { kind: "paper", hand: "r" };
  const tear = (a, b) => f >= a && f < b;

  switch (sh.name) {
    case "hook": {
      light = "interior";
      A.push({ id: "tahsin", pos: [WX - 0.3, 0, -1.6], st: st(1, { face: "wow", arms: "hold", prop: leaf, lean: 0.08 }) });
      cam = E.camAt(f, [{ f: 0, ...shot("yakin", [WX - 0.3, 0, -1.6], { lookDy: -0.15, scale: 1.45 }) }, { f: 55, ...shot("yakin", [WX - 0.3, 0, -1.6], { lookDy: -0.1, scale: 1.45, push: 0.5, side: -0.08 }) }]);
      dof = dof_("yakin", [WX - 0.3, 1.4, -1.6]);
      FX.push({ kind: "question", pos: [WX + 0.4, 2.35, -1.6], size: 0.32, t: t / 30 });
      overlay = (g, w, h) => { g.save(); g.globalAlpha = 1 - X.span(f, 46, 55); card([["YA PAZARTESİ", 90, "#fbf5ea", 95], ["HİÇ", 112, ACC, 205], ["GELMESEYDİ?", 98, ACC, 305]], 190, 390)(g, w, h); g.restore(); };
      break;
    }
    case "kopar": {
      light = "interior";
      const k = Math.floor((f - 84) / 16);
      A.push({ id: "tahsin", pos: [WX - 0.55, 0, -2.0], st: st(2, { face: f < 84 ? "sly" : "grin", arms: f < 80 ? "point" : (f % 16 < 8 ? "reach" : "cheer"), look: 0.8, lean: f % 16 < 8 ? 0.2 : 0 }) });
      cam = calShot(56, 164, { x: -0.3 }, { x: -0.15, k: 0.94 }, 6.4);
      if (f >= 84 && f < 150 && (f - 84) % 16 < 10) FX.push({ kind: "burst", pos: [WX - 0.8, 2.85 - 0.49 * k, -3.0], size: 0.22, t: ((f - 84) % 16) / 10, opt: { text: "CART!", size: 44 } });
      if (f < 130) overlay = tag("Tuhaf Tahsin", "meraklı mucit, takvimle kavgalı", "#8a5ac8");
      dof = dof_("genis", [WX - 0.8, 1.4, -2.8]);
      break;
    }
    case "sali": {
      light = "interior";
      A.push({ id: "tahsin", pos: [WX + 1.15, 0, -2.0], st: st(3, { face: "smug", arms: "present", look: -0.8 }) });
      cam = calShot(165, 240, { x: 0.2 }, { x: 0.05, k: 0.94 }, 6.4);
      overlay = banner("PAZAR → SALI", X.span(f, 176, 186) * (1 - X.span(f, 232, 240)), "#2f5fb0");
      FX.push({ kind: "sparkle", pos: [WX - 0.7, 2.7, -3.0], size: 0.35, t: (t % 24) / 24 });
      dof = dof_("genis", [WX + 0.6, 1.4, -2.8]);
      break;
    }
    case "bayram": {
      light = "day";
      const pp = [["emre", [-1.8, 0, 0.8], 13], ["teyze", [-0.5, 0, 0.2], 16], ["ela", [0.7, 0, 1.4], 14], ["amca", [1.9, 0, 0.4], 17]];
      pp.forEach(([id, p, s], i) => A.push({ id, pos: [p[0], 0.3 * Math.abs(Math.sin(f / 5 + i)), p[2]], st: st(s, { face: i % 2 ? "laugh" : "happy", arms: "cheer" }) }));
      cam = E.camAt(f, [{ f: 241, ...shot("genis", [0, 0, 0.7], { side: 0.08, dy: 0.2, lookDy: 0.4, scale: 0.85 }) }, { f: 298, ...shot("genis", [0, 0, 0.7], { side: 0.14, dy: 0.2, lookDy: 0.4, scale: 0.85, push: 0.4 }) }]);
      pp.forEach(([, p], i) => FX.push({ kind: i % 2 ? "stars" : "sparkle", pos: [p[0], 2.5, p[2]], size: 0.35, t: ((t + i * 6) % 20) / 20 }));
      overlay = banner("PAZARTESİ YOK!", X.span(f, 246, 255) * (1 - X.span(f, 290, 298)), "#e8562e");
      dof = dof_("genis", [0, 1.1, 0.7]);
      break;
    }
    case "halay": {
      light = "interior";
      const pp = [["nihat", -0.66, 11], ["aysel", 0, 16], ["emre", 0.75, 13]];
      const sw = 0.22 * Math.sin(f / 8);
      pp.forEach(([id, x, s], i) => A.push({ id, pos: [OX + x + sw, 0.1 * Math.abs(Math.sin(f / 5 + i * 0.6)), -0.9], yaw: 0, st: st(s, { face: "laugh", arms: i === 0 ? "wave" : "up", legs: "walk", phase: (f / 16 + i * 0.1) % 1 }) }));
      cam = E.camAt(f, [{ f: 299, ...shot("orta", [OX, 0, -0.9], { side: 0.1, lookDy: 0.35, scale: 1.05 }) }, { f: 370, ...shot("orta", [OX, 0, -0.9], { side: -0.14, lookDy: 0.35, scale: 1.05, push: 0.25 }) }]);
      FX.push({ kind: "stars", pos: [OX - 1.5, 2.5, -0.9], size: 0.3, t: (t % 20) / 20 });
      FX.push({ kind: "hearts", pos: [OX + 1.5, 2.4, -0.9], size: 0.3, t: (t % 30) / 30 });
      if (f < 364) overlay = tag("Patron Nihat Bey", "ofisin yeni halay başı", "#f6c64a");
      dof = dof_("orta", [OX, 1.2, -0.9]);
      break;
    }
    case "nefret": {
      light = "interior";
      A.push({ id: "nihat", pos: [OX - 0.7, 0, -0.9], st: st(11, { face: "angry", arms: "cross" }) });
      A.push({ id: "aysel", pos: [OX, 0, -0.5], st: st(16, { face: "sad", arms: "facepalm" }) });
      A.push({ id: "emre", pos: [OX + 0.8, 0, -0.9], st: st(13, { face: "sleep", arms: "hang", headTilt: 14 }) });
      cam = E.camAt(f, [{ f: 371, ...shot("orta", [OX, 0, -0.8], { side: -0.12, lookDy: 0.35, scale: 1.05 }) }, { f: 473, ...shot("orta", [OX, 0, -0.8], { side: 0.1, lookDy: 0.35, scale: 1.05, push: 0.4 }) }]);
      FX.push({ kind: "anger", pos: [OX - 0.8, 2.35, -0.9], size: 0.3, t: (t % 24) / 24 });
      FX.push({ kind: "zzz", pos: [OX + 0.9, 2.2, -0.9], size: 0.3, t: (t % 30) / 30 });
      overlay = banner("SALI SENDROMU", X.span(f, 396, 406) * (1 - X.span(f, 462, 472)), "#4a4a6a");
      dof = dof_("orta", [OX, 1.2, -0.8]);
      break;
    }
    case "kopar2": {
      light = "interior";
      A.push({ id: "tahsin", pos: [WX - 0.55, 0, -2.0], st: st(2, { face: "determined", arms: f % 10 < 5 ? "reach" : "cheer", look: 0.8, lean: 0.15, sweat: true }) });
      cam = calShot(474, 558, { x: -0.25 }, { x: -0.1, k: 0.94 }, 6.4);
      const two = f >= 520;
      if ((f >= 484 && f < 508) || (f >= 522 && f < 546)) FX.push({ kind: "burst", pos: [WX - 0.45 + (two ? 0.35 : 0), 2.7, -2.9], size: 0.28, t: ((f - (two ? 522 : 484)) % 12) / 12, opt: { text: "CART!", size: 44 } });
      overlay = banner(two ? "ÇARŞAMBA DA!" : "SALI DA GİTTİ!", X.span(f, two ? 522 : 486, two ? 530 : 494), "#c4302e");
      dof = dof_("genis", [WX - 0.4, 1.4, -2.8]);
      break;
    }
    case "pazar": {
      light = "interior";
      A.push({ id: "tahsin", pos: [WX - 0.55, 0, -2.0], st: st(4, { face: f < 590 ? "grin" : "shock", arms: f < 590 ? "cheer" : "up", look: 0.6, sweat: f >= 590 }) });
      cam = calShot(559, 632, { x: -0.15 }, { x: 0.15, k: 0.95 }, 6.4);
      overlay = banner("SADECE PAZAR!", X.span(f, 596, 604) * (1 - X.span(f, 626, 632)), "#2f8a4a");
      dof = dof_("genis", [WX + 0.3, 1.4, -2.8]);
      break;
    }
    case "firin": case "otobus": case "ekmek": {
      light = sh.name === "ekmek" ? "golden" : "day";
      if (sh.name === "firin") {
        A.push({ id: "amca", pos: [-4.0, 0, -3.4], st: st(17, { face: "shock", arms: "up" }) });
        A.push({ id: "teyze", pos: [-5.5, 0, -3.2], st: st(16, { face: "sad", arms: "hold", prop: { kind: "bag", hand: "r", opt: { text: "" } } }) });
        cam = E.camAt(f, [{ f: 633, ...shot("genis", [-4.6, 0, -3.6], { lookDy: 0.3, scale: 0.8 }) }, { f: 661, ...shot("genis", [-4.6, 0, -3.6], { lookDy: 0.3, scale: 0.8, push: 0.5 }) }]);
        overlay = banner("FIRIN KAPALI!", 1, "#e8322e");
        dof = dof_("genis", [-4.6, 1.2, -3.6]);
      } else if (sh.name === "otobus") {
        A.push({ id: "aysel", pos: [2.0, 0, -2.0], st: st(16, { face: "sad", arms: "cross" }) });
        A.push({ id: "nihat", pos: [0.8, 0, -1.9], st: st(11, { face: "angry", arms: "point", look: 0.7 }) });
        cam = E.camAt(f, [{ f: 662, ...shot("orta", [1.4, 0, -2.3], { side: 0.12, lookDy: 0.3, scale: 1.05 }) }, { f: 689, ...shot("orta", [1.4, 0, -2.3], { side: 0.18, lookDy: 0.3, scale: 1.05, push: 0.4 }) }]);
        overlay = banner("OTOBÜS YOK!", 1, "#2f5fb0");
        dof = dof_("orta", [1.4, 1.2, -2.4]);
      } else {
        A.push({ id: "can", pos: [-1.85, 0, -2.3], st: st(15, { face: "scared", arms: "up" }) });
        A.push({ id: "ela", pos: [-3.4, 0, -2.3], st: st(14, { face: "sad", arms: "facepalm" }) });
        cam = E.camAt(f, [{ f: 690, ...shot("orta", [-2.6, 0, -2.6], { side: -0.1, lookDy: 0.3 }) }, { f: 720, ...shot("orta", [-2.6, 0, -2.6], { side: -0.16, lookDy: 0.3, push: 0.4 }) }]);
        overlay = banner("EKMEK DE YOK!", 1, "#c4602e");
        dof = dof_("orta", [-2.6, 1.2, -2.6]);
      }
      break;
    }
    case "yapistir": {
      light = "interior";
      A.push({ id: "tahsin", pos: [WX - 0.55, 0, -2.0], st: st(5, { face: f < 776 ? "nervous" : "happy", arms: f < 776 ? (f % 12 < 6 ? "reach" : "hold") : "cheer", prop: f < 776 ? leaf : undefined, sweat: f < 776, look: 0.8, lean: f < 776 ? 0.15 : 0 }) });
      cam = calShot(721, 794, { x: -0.25 }, { x: -0.1, k: 0.94 }, 6.4);
      FX.push({ kind: "sparkle", pos: [WX - 0.9 + ((t * 0.04) % 2.6), 2.6, -2.9], size: 0.35, t: (t % 14) / 14 });
      overlay = banner("GERİ YAPIŞTIR!", X.span(f, 726, 735) * (1 - X.span(f, 785, 794)), "#8a5ac8");
      dof = dof_("genis", [WX - 0.4, 1.4, -2.8]);
      break;
    }
    case "fact": case "fact2": {
      light = "interior";
      const two = sh.name === "fact2";
      A.push({ id: "tahsin", pos: [RX - 0.6, 0, -1.4], st: st(20, { face: two ? "wow" : "happy", arms: two ? "point" : "present", prop: two ? undefined : { kind: "magnifier", hand: "l" }, look: 0.6 }) });
      cam = two ? E.camAt(f, [{ f: 844, ...shot("orta", [RX + 0.1, 0, -1.7], { side: 0.1, lookDy: 0.75, scale: 1.05 }) }, { f: 900, ...shot("orta", [RX + 0.1, 0, -1.7], { side: 0.14, lookDy: 0.75, scale: 1.05, push: 0.25 }) }])
        : E.camAt(f, [{ f: 795, ...shot("genis", [RX + 0.3, 0, -1.6], { side: 0.12, lookDy: 0.75, scale: 0.8 }) }, { f: 843, ...shot("genis", [RX + 0.3, 0, -1.6], { side: 0.18, lookDy: 0.75, scale: 0.75 }) }]);
      const show = X.span(f, 797, 806);
      overlay = (g, w, h) => { g.save(); g.globalAlpha = show; card([["GERÇEKTE", 54, ACC, 75], ["\"Pazartesi\" adı", 70, "#fbf5ea", 170], ["\"pazar ertesi\"", 84, ACC, 270], ["sözünden gelir", 70, "#fbf5ea", 360]], 210, 440)(g, w, h); g.restore(); };
      dof = dof_(two ? "orta" : "genis", [RX + 0.3, 1.2, -1.6]);
      break;
    }
    case "end": {
      light = "interior";
      A.push({ id: "tahsin", pos: [WX - 0.3, 0, -1.6], st: st(21, { face: "nervous", arms: "shrug", sweat: true, look: 0.3 }) });
      cam = E.camAt(f, [{ f: 901, ...shot("orta", [WX - 0.3, 0, -1.6], { lookDy: 0.45, scale: 1.1 }) }, { f: 951, ...shot("orta", [WX - 0.3, 0, -1.6], { lookDy: 0.45, scale: 1.1, push: 0.9 }) }]);
      FX.push({ kind: "question", pos: [WX - 0.9, 2.5, -1.6], size: 0.45, t: t / 30 });
      const a = X.span(f, 903, 912);
      overlay = (g, w, h) => { g.save(); g.globalAlpha = a; card([["Peki sen olsan", 80, "#fbf5ea", 95], ["ne yapardın?", 92, ACC, 200]], 210, 290)(g, w, h); g.restore(); };
      dof = dof_("orta", [WX - 0.3, 1.3, -1.6]);
      break;
    }
    case "yarin": case "yarin2": {
      light = "interior";
      const jump = 0.12 * Math.abs(Math.sin(f / 6));
      A.push({ id: "tahsin", pos: [RX - 0.3, jump, -1.3], st: st(22, { face: f < 972 ? "wow" : "laugh", arms: f < 1050 ? "wave" : "cheer", look: 0.3 }) });
      cam = sh.name === "yarin" ? E.camAt(f, [{ f: 952, ...shot("orta", [RX + 0.3, 0, -1.4], { lookDy: 1.0 }) }, { f: 1031, ...shot("orta", [RX + 0.3, 0, -1.4], { lookDy: 1.0, push: 0.3 }) }])
        : E.camAt(f, [{ f: 1032, ...shot("orta", [RX + 0.2, 0, -1.4], { lookDy: 1.0, side: -0.12, push: 0.3 }) }, { f: END, ...shot("orta", [RX + 0.2, 0, -1.4], { lookDy: 1.0, side: -0.16, push: 0.5 }) }]);
      FX.push({ kind: "stars", pos: [RX + 0.3, 2.6, -1.3], size: 0.45, t: (t % 24) / 24 });
      const a = X.span(f, 952, 960), b = X.span(f, 968, 978), c = X.span(f, 1032, 1042);
      overlay = (g, w, h) => {
        const k = w / 1080; g.save(); g.globalAlpha = a;
        card([], 180, 560, "#e8562e")(g, w, h);
        g.textAlign = "center"; g.textBaseline = "middle";
        g.font = font(150 * k); g.fillStyle = "#ffc46a"; g.fillText("YARIN", w / 2, (180 + 130) * k);
        g.globalAlpha = a * b; g.font = font(78 * k); g.fillStyle = "#fbf5ea"; g.fillText("Ya yemekler hep", w / 2, (180 + 270) * k);
        g.fillText("bedava olsaydı?", w / 2, (180 + 360) * k);
        g.globalAlpha = a * c; g.font = font(50 * k, 800); g.fillStyle = "#f6c64a"; g.fillText("Kaçırmamak için takip et!", w / 2, (180 + 480) * k);
        g.restore();
      };
      dof = dof_("orta", [RX + 0.3, 1.3, -1.4]);
      break;
    }
  }
  const o = { cam, light, dof, actors: A, fx: FX, flash, overlay };
  if (sh.name === "yarin" || sh.name === "yarin2") o.caption = false;
  return o;
}
