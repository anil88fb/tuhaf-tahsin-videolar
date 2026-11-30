// Tuhaf Tahsin #11 · Ya hapşırınca ışınlansaydık? (43,2 sn) · 2D çöp adam stili (cizgi-short)
import { TAHSIN } from "./tahsin.js";
import { shot, dof as dof_ } from "./kadraj.js";
import { drawClip } from "./klips.js";
export const meta = { fps: 30 };

// [ilk kare, ad]  (work/words.json ile hizalı)
const SHOTS = [[0, "hook"], [72, "invent"], [140, "clip"], [198, "explain"], [312, "selma"], [396, "pepper"],
  [486, "mountain"], [558, "back1"], [576, "back2"], [615, "queue"], [687, "dede"], [765, "firladi"], [834, "daga1"],
  [849, "eczaneye"], [876, "daga2"], [906, "chase"], [960, "arrive"], [990, "forgot"], [1013, "pepperleft"],
  [1062, "shiver"], [1131, "fact"], [1188, "fact2"], [1245, "end"]];
const END = 1296;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const MX = 200, RX = -200; // dağ zirvesi ve bilgi odası x konumları; eczane x = 0
let R = {};

const CL = { draw: drawClip };
const T_ = { ...TAHSIN, ...CL };
const SELMA = { skin: "#ffffff", shirt: "#3fbf6a", jacket: "#f4f4f0", pants: "#3a3a44", shoes: "#2b2633", hair: "bun", hairCol: "#3a2418", seed: 31, ...CL };
const DEDE = { skin: "#ffffff", shirt: "#c9a46a", jacket: "#6b4428", pants: "#4a4a52", shoes: "#2b2633", hat: "cap", hatCol: "#5a5a62", moustache: "#e8e4dc", beard: "#e8e4dc", seed: 32, ...CL };
const GENC = { skin: "#ffffff", shirt: "#e8742c", pants: "#2b3a4a", hair: "short", hairCol: "#2a1f16", seed: 33, ...CL };
const TEYZE = { skin: "#ffffff", shirt: "#8a4a9a", dress: "#8a4a9a", hair: "bun", hairCol: "#9a9a9a", shoes: "#5a3a2a", seed: 34, ...CL };
const COCUK = { skin: "#ffffff", shirt: "#f6c64a", pants: "#3f6fb5", hair: "part", hairCol: "#5a3a22", build: "kid", seed: 35, ...CL };

function pineSnow(E, x, z, s = 1.4) { E.S.tree(x, z, { type: "pine", s }); E.cone(0.75 * s, 0.9 * s, E.mat("#f6f8ff"), [x, 2.9 * s, z], { seg: 8 }); }
function rock(E, x, z, r) { E.sphere(r, E.mat("#8a8f9a"), [x, r * 0.3, z], { scale: [1.2, 0.7, 1] }); E.sphere(r * 0.85, E.mat("#f6f8ff"), [x, r * 0.55, z], { scale: [1.15, 0.4, 0.95] }); }
function pepperShaker(E, x, y, z) {
  const g = E.group(null, [x, y, z]);
  E.cyl(0.09, 0.1, 0.26, E.mat("#3a3a44"), [0, 0, 0], { parent: g, seg: 12 });
  E.sphere(0.09, E.mat("#c9cdd6"), [0, 0.27, 0], { parent: g, scale: [1, 0.6, 1] });
  E.label(E.T.sign("KARABİBER", { bg: "#f6c64a", size: 110 }), 0.2, 0.07, [0, 0.1, 0.105], { parent: g });
  return g;
}

export function build(E) {
  const { S, T } = E;
  // ---- eczane (x = 0) ----
  S.room({ w: 10, d: 7, h: 4, wall: T.wallpaper("#d6f0e2", "#bfe4d0", "stripe"), floor: T.tiles("#f4f1ea", "#cfe2d6", 8), floorRep: 0.4, window: false, door: false });
  for (const [x, sd] of [[-3.6, 3], [-1.8, 5], [1.8, 7], [3.6, 9]]) S.shelf(x, -3.25, { seed: sd });
  // yeşil haç + tabela
  const gm = E.mat("#2fbf5a", { emissive: "#2fbf5a", glow: 1.2 });
  E.box(0.75, 0.24, 0.08, gm, [0, 3.1, -3.44]); E.box(0.24, 0.75, 0.08, gm, [0, 2.85, -3.44]);
  E.label(T.sign("ECZANE", { bg: "#1f6b46", fg: "#ffffff", size: 130 }), 1.5, 0.36, [0, 2.3, -3.43]);
  E.label(T.sign("HAPŞU-PORT", { bg: "#e8322e", fg: "#ffffff", size: 120, sub: "hapşır, ışınlan!" }), 1.5, 0.9, [0, 1.05, -3.43]);
  // tezgâh (karakterler önünde durur)
  S.counter(1.4, -2.35, { w: 2.6, col: "#2f7a5a", top: "#f4f1ea" });
  R.clipBox = E.box(0.2, 0.07, 0.1, E.mat("#e8322e"), [0.7, 1.18, -2.25]);
  E.box(0.5, 0.04, 0.34, E.mat("#ffffff"), [0.7, 1.14, -2.25]);
  R.shaker = pepperShaker(E, 2.2, 1.18, -2.2);
  E.box(0.45, 0.32, 0.3, E.mat("#d9dde6"), [1.5, 1.18, -2.4]); // yazar kasa
  E.box(0.35, 0.12, 0.05, E.mat("#1d2a4a"), [1.5, 1.42, -2.27]);
  // çiçek saksısı (bahar alerjisi)
  E.cyl(0.25, 0.25, 0.9, E.mat("#f4f1ea"), [-2.6, 0, -2.4]);
  E.cyl(0.22, 0.17, 0.32, E.mat("#c2643a"), [-2.6, 0.9, -2.4]);
  for (const [a, b, c] of [[0, 0.1, "#f6c64a"], [-0.16, 0, "#f48fb1"], [0.15, -0.02, "#f48fb1"], [0.05, 0.22, "#ffffff"], [-0.08, 0.18, "#f6c64a"]]) E.sphere(0.1, E.mat(c), [-2.6 + a, 1.38 + b, -2.35]);
  E.sphere(0.2, E.mat("#5d9a3a"), [-2.6, 1.25, -2.4], { scale: [1.2, 0.7, 1] });
  S.chair(-3.9, -1.4, { col: "#3f8a6a", rot: 0.5 }); S.chair(-3.9, -0.4, { col: "#3f8a6a", rot: 0.5 });
  E.box(0.45, 1.7, 0.45, E.mat("#e8e4dc"), [3.9, 0, -1.6]); E.label(T.sign("KANTAR", { bg: "#2f7a5a", fg: "#fff", size: 110 }), 0.4, 0.12, [3.9, 1.3, -1.37]);
  S.hangLamp(-1.2, 4, -1.4, { i: 6, col: "#2f7a5a" }); S.hangLamp(1.6, 4, -1.4, { i: 6, col: "#2f7a5a" });
  S.rug(0, -0.6, 3.4, 1.8, "#2f7a5a");

  // ---- karlı dağ zirvesi (x = 200) ----
  const sn = E.plane(160, 160, E.mat("#f6f8ff"), [MX, 0, -30], { rot: [-Math.PI / 2, 0, 0] }); sn.castShadow = false;
  for (const [x, z, r, h] of [[-30, -50, 22, 30], [10, -70, 30, 44], [45, -55, 24, 34], [-60, -80, 30, 40], [80, -85, 34, 46]]) {
    const c = E.cone(r, h, E.mat("#8f9fc4"), [MX + x, -1, z], { seg: 7 }); c.castShadow = false;
    const cap = E.cone(r * 0.38, h * 0.38, E.mat("#ffffff"), [MX + x, -1 + h * 0.62, z], { seg: 7 }); cap.castShadow = false;
  }
  for (const [x, z, s] of [[-4.6, -8, 1.4], [-2.8, -10, 1.7], [4.2, -8.6, 1.5], [5.6, -5.6, 1.2], [-5.8, -4.2, 1.1], [1.6, -12, 1.8], [-7.5, -9, 1.6]]) pineSnow(E, MX + x, z, s);
  for (const [x, z, r] of [[-2.2, -2.6, 0.5], [2.6, -2.2, 0.4], [0.6, -4.2, 0.7], [-3.4, 0.4, 0.35]]) rock(E, MX + x, z, r);
  // bayrak + tabela
  E.cyl(0.04, 0.04, 2.8, E.mat("#9aa3b2"), [MX + 1.6, 0, -3.2], { seg: 8 });
  R.flag = E.box(0.8, 0.5, 0.03, E.mat("#d8322e"), [MX + 2.0, 2.25, -3.2]);
  S.signpost(MX - 1.6, -3.4, "ZİRVE", { bg: "#1d2a4a", fg: "#ffffff" });
  // kardan adam
  E.sphere(0.45, E.mat("#ffffff"), [MX + 3.0, 0.4, -1.8]); E.sphere(0.32, E.mat("#ffffff"), [MX + 3.0, 1.05, -1.8]); E.sphere(0.22, E.mat("#ffffff"), [MX + 3.0, 1.5, -1.8]);
  E.cone(0.05, 0.25, E.mat("#e8742c"), [MX + 3.0, 1.5, -1.6], { rot: [Math.PI / 2, 0, 0], seg: 8 });
  for (const s of [-0.08, 0.08]) E.sphere(0.03, E.mat("#1d1622"), [MX + 3.0 + s, 1.58, -1.6]);
  E.box(0.7, 0.07, 0.07, E.mat("#b8262e"), [MX + 3.0, 1.3, -1.6]);
  S.clouds({ y: 30, z: -110 });

  // ---- bilgi odası (x = -200) ----
  S.room({ x: RX, w: 9, d: 7, h: 4, wall: T.wallpaper("#f6e7b4", "#ecd690", "dots"), floor: T.planks("#c9a46a"), floorRep: 0.4, door: false, window: false });
  S.shelf(RX - 3.0, -3.25, { seed: 6 }); S.rug(RX, -1.4, 4, 2.6, "#3f6fb5"); S.hangLamp(RX, 4, -1.6, { i: 8, col: "#1d2a4a" });
  // dev göz panosu
  E.box(2.4, 1.6, 0.06, E.mat("#ffffff"), [RX + 1.6, 1.6, -3.44]);
  E.box(2.55, 1.75, 0.04, E.mat("#2f5fb0"), [RX + 1.6, 1.53, -3.47]);
  E.sphere(0.6, E.mat("#ffffff"), [RX + 1.6, 2.4, -3.35], { scale: [1.5, 0.85, 0.12] });
  E.sphere(0.32, E.mat("#3f8fd0"), [RX + 1.6, 2.4, -3.3], { scale: [1, 1, 0.1] });
  E.sphere(0.14, E.mat("#1d1622"), [RX + 1.6, 2.4, -3.27], { scale: [1, 1, 0.1] });
  R.lid = E.box(1.85, 1.1, 0.04, E.mat("#f6dcc0"), [RX + 1.6, 2.95, -3.24]);
  E.label(T.sign("HAPŞU = GÖZ KAPANIR", { bg: "#ffffff", fg: "#1d2a4a", size: 90 }), 2.0, 0.3, [RX + 1.6, 1.0, -3.4]);
  S.table(RX - 0.4, -2.9, { w: 1.4, d: 0.7, h: 0.9 });
  E.box(0.4, 0.25, 0.25, E.mat("#8fd0ff"), [RX - 0.6, 0.9, -2.9]); E.sphere(0.1, E.mat("#ffffff"), [RX - 0.6, 1.17, -2.9], { scale: [1, 0.8, 1] });
  pepperShaker(E, RX - 0.05, 0.9, -2.85);

  // ---- kar taneleri ----
  R.snow = [];
  const sm = E.mat("#ffffff", { emissive: "#ffffff", glow: 0.4 });
  for (let i = 0; i < 60; i++) { const b = E.sphere(0.04, sm, [0, -50, 0], { seg: 6 }); b.castShadow = false; R.snow.push(b); }

  // ---- karakterler ----
  E.actor("tahsin", T_);
  E.actor("selma", SELMA); E.actor("dede", DEDE);
  E.actor("genc", GENC); E.actor("teyze", TEYZE); E.actor("cocuk", COCUK);
}

const font = (s, w = 900) => `${w} ${s}px CizgiFont, Nunito, sans-serif`;
const card = (lines, y0 = 300, chh = 520) => (g, w, h) => {
  const k = w / 1080, x = 90 * k, y = y0 * k, cw = 900 * k, ch = chh * k;
  g.save(); g.fillStyle = "rgba(29,22,34,.9)"; g.beginPath(); g.roundRect(x, y, cw, ch, 36 * k); g.fill();
  g.fillStyle = "#2fbf5a"; g.fillRect(x, y, cw, 14 * k);
  g.textAlign = "center"; g.textBaseline = "middle";
  for (const [t, size, col, dy] of lines) { g.font = font(size * k); g.fillStyle = col; g.fillText(t, x + cw / 2, y + dy * k); }
  g.restore();
};
const titleCard = (a) => (g, w, h) => { g.save(); g.globalAlpha = a; card([["YA HAPŞIRINCA", 92, "#fbf5ea", 95], ["IŞINLANSAYDIK?", 92, "#8ff0b4", 200]], 210, 290)(g, w, h); g.restore(); };
const tag = (title, sub, col = "#2fbf5a") => (g, w, h) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = 520 * k;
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
  // hapşırık: f0 = "HAPŞU" karesi; önce kafa geri, sonra öne + gözler kapalı
  const sneeze = (f0) => {
    const pre = X.span(f, f0 - 14, f0), post = X.span(f, f0, f0 + 5);
    if (f < f0) return { face: "wow", headTilt: -12 * pre, blink: pre > 0.6 ? 0.5 : 0, glow: pre };
    return { face: "shock", headTilt: -12 + 22 * post, blink: 1, glow: 1 };
  };
  const sneezeFx = (pos, f0) => { if (f >= f0 && f < f0 + 14) FX.push({ kind: "burst", pos, size: 0.55, t: (f - f0) / 14, opt: { text: "HAPŞU!", size: 80 } }); };
  const poof = (pos, f0, n = 14) => { if (f >= f0 && f < f0 + n) FX.push({ kind: "puff", pos, size: 0.9, t: (f - f0) / n }, { kind: "sparkle", pos: [pos[0], pos[1] + 0.6, pos[2]], size: 0.6, t: (f - f0) / n }); };
  const shiver = (seed, amp = 0.025) => amp * Math.sin(f * 2.3 + seed);

  // --- dünya ---
  R.snow.forEach((b) => b.position.set(0, -50, 0));
  R.flag.scale.x = 1 + 0.08 * Math.sin(f / 3); R.flag.rotation.y = 0.15 * Math.sin(f / 5);
  R.lid.position.y = 2.95 - (((f % 75) < 8) ? 0.5 : 0);
  const snowing = (cx, cz, n = 60, sp = 0.012) => {
    for (let i = 0; i < n; i++) {
      const u = (f * sp + i * 0.618) % 1, jx = ((i * 37) % 23) / 23 - 0.5, jz = ((i * 53) % 19) / 19 - 0.5;
      R.snow[i].position.set(cx + jx * 7 + 0.3 * Math.sin(f / 20 + i), 4.5 - u * 4.6, cz + jz * 4);
    }
  };
  const inMountain = ["mountain", "back1", "daga1", "daga2", "arrive", "forgot", "shiver", "end"].includes(sh.name);
  if (inMountain) snowing(MX, -1.0, 60, sh.name === "shiver" || sh.name === "end" ? 0.02 : 0.012);
  R.shaker.visible = true;

  switch (sh.name) {
    case "hook": {
      A.push({ id: "tahsin", pos: [0.0, 0, -1.5], st: st(1, { face: "wow", arms: "point", look: 0.6, clip: 1, glow: 0.5 + 0.5 * Math.sin(f / 4) }) });
      cam = E.camAt(f, [{ f: 0, ...shot("yakin", [0.3, 0, -1.5], { lookDy: -0.05, side: 0.2, scale: 1.5 }) }, { f: 71, ...shot("yakin", [0.35, 0, -1.5], { lookDy: -0.05, side: 0.25, scale: 1.5, push: 0.4 }) }]);
      dof = dof_("yakin", [0.1, 1.5, -1.5]);
      FX.push({ kind: "question", pos: [-0.5, 2.45, -1.5], size: 0.4, t: t / 30 });
      overlay = titleCard(1 - X.span(f, 60, 70));
      break;
    }
    case "invent": {
      A.push({ id: "tahsin", pos: [-0.4, 0, -1.4], st: st(2, { face: "happy", arms: "wave", look: 0.3 }) });
      A.push({ id: "selma", pos: [2.7, 0, -1.6], st: st(3, { face: "neutral", arms: "hip", look: -0.5 }) });
      cam = E.camAt(f, [{ f: 72, ...shot("genis", [0.2, 0, -1.6], { side: -0.15, dy: 0.4 }) }, { f: 139, ...shot("genis", [0.2, 0, -1.6], { side: -0.08, dy: 0.4, push: 0.3 }) }]);
      dof = dof_("genis", [0.2, 1.2, -1.6]);
      overlay = tag("Tuhaf Tahsin", "eczane mucidi", "#e8742c");
      break;
    }
    case "clip": {
      const on = f >= 159;
      A.push({ id: "tahsin", pos: [0.0, 0, -1.6], st: st(2, { face: on ? "grin" : "think", arms: on ? "present" : "chin", look: 0.8 }) });
      cam = E.camAt(f, [{ f: 140, ...shot("orta", [0.45, 0, -1.9], { side: 0.3, lookDy: 0.05 }) }, { f: 197, ...shot("orta", [0.45, 0, -1.9], { side: 0.22, lookDy: 0.05, push: 0.35 }) }]);
      if (on) FX.push({ kind: "sparkle", pos: [0.7, 1.45, -2.2], size: 0.5, t: ((f - 159) % 25) / 25 });
      else FX.push({ kind: "idea", pos: [0.0, 2.5, -1.6], size: 0.5, t: t / 30 });
      flash = flashIn(161, 5) * 0.3;
      dof = dof_("orta", [0.4, 1.2, -1.9]);
      break;
    }
    case "explain": {
      const jump = f >= 255;
      const s = f >= 236 && f < 255 ? sneeze(255) : (f >= 255 && f < 262 ? sneeze(255) : {});
      A.push({ id: "tahsin", pos: jump ? [1.0, 0, -1.3] : [-0.9, 0, -1.5], st: st(4, { face: jump ? "laugh" : "smug", arms: jump ? "cheer" : "present", look: jump ? -0.5 : 0.4, clip: 1, ...s }) });
      cam = E.camAt(f, [{ f: 198, ...shot("orta", [0.0, 0, -1.6], { side: 0.05, lookDy: 0.1, scale: 1.15 }) }, { f: 311, ...shot("orta", [0.0, 0, -1.6], { side: -0.05, lookDy: 0.1, scale: 1.15, push: 0.3 }) }]);
      poof([-0.9, 1.0, -1.4], 255); poof([1.0, 1.0, -1.2], 257);
      sneezeFx([-0.9, 2.2, -1.4], 255);
      flash = flashIn(256, 4) * 0.4;
      dof = dof_("orta", [0.0, 1.2, -1.6]);
      break;
    }
    case "selma": {
      A.push({ id: "selma", pos: [1.0, 0, -1.4], st: st(3, { face: f > 352 ? "sly" : "neutral", arms: "cross", look: -0.6, headTilt: f > 352 ? 8 : 0 }) });
      A.push({ id: "tahsin", pos: [-0.8, 0, -1.3], st: st(5, { face: "grin", arms: "present", look: 0.6, clip: 1 }) });
      cam = E.camAt(f, [{ f: 312, ...shot("orta", [0.4, 0, -1.5], { side: -0.25 }) }, { f: 395, ...shot("orta", [0.4, 0, -1.5], { side: -0.15, push: 0.35 }) }]);
      if (f < 380) overlay = tag("Eczacı Selma Hanım", "mahallenin eczacısı");
      if (f > 352) FX.push({ kind: "question", pos: [1.0, 2.45, -1.4], size: 0.4, t: X.span(f, 352, 370) });
      dof = dof_("orta", [0.3, 1.2, -1.5]);
      break;
    }
    case "pepper": {
      const gone = f >= 461;
      const s = f >= 440 ? sneeze(456) : {};
      if (!gone) A.push({ id: "tahsin", pos: [1.9, 0, -1.55], st: st(6, { face: f > 417 ? "sly" : "happy", arms: f < 440 ? "reach" : "hang", look: 0.5, lean: f < 440 ? 0.3 : 0, clip: 1, ...s }) });
      A.push({ id: "selma", pos: [0.3, 0, -1.4], st: st(3, { face: gone ? "shock" : "sly", arms: gone ? "up" : "cross", look: 0.7 }) });
      cam = E.camAt(f, [{ f: 396, ...shot("orta", [1.3, 0, -1.7], { side: 0.2, lookDy: 0.05 }) }, { f: 485, ...shot("orta", [1.3, 0, -1.7], { side: 0.12, lookDy: 0.05, push: 0.4 }) }]);
      if (f >= 417 && f < 452) FX.push({ kind: "dust", pos: [2.05, 1.75, -1.5], size: 0.35, t: ((f - 417) % 15) / 15 });
      sneezeFx([1.9, 2.3, -1.4], 456); poof([1.9, 1.0, -1.45], 458);
      flash = flashIn(459, 4) * 0.5;
      if (gone) FX.push({ kind: "exclaim", pos: [0.3, 2.5, -1.4], size: 0.45, t: X.span(f, 462, 475) });
      dof = dof_("orta", [1.2, 1.2, -1.7]);
      break;
    }
    case "mountain": {
      const s = st(7, { face: f < 520 ? "shock" : "scared", arms: f < 520 ? "up" : "cross", look: 0, clip: 1 });
      A.push({ id: "tahsin", pos: [MX + shiver(1, f > 520 ? 0.03 : 0), 0, -1.2], st: { ...s, sweat: false } });
      poof([MX, 1.0, -1.1], 489);
      flash = flashIn(489, 5) * 0.5;
      cam = E.camAt(f, [{ f: 486, ...shot("genis", [MX, 0, -1.4], { side: -0.2, dy: 0.8, lookDy: 0.4 }) }, { f: 557, ...shot("genis", [MX, 0, -1.4], { side: -0.12, dy: 0.8, lookDy: 0.4, push: 0.35 }) }]);
      if (f > 525) FX.push({ kind: "lines", pos: [MX + 0.5, 1.8, -1.2], size: 0.4, t: ((f - 525) % 12) / 12 });
      dof = dof_("genis", [MX, 1.2, -1.4]);
      break;
    }
    case "back1": {
      const gone = f >= 570;
      if (!gone) A.push({ id: "tahsin", pos: [MX + shiver(2), 0, -1.2], st: st(8, { arms: "cross", clip: 1, ...sneeze(566) }) });
      sneezeFx([MX, 2.3, -1.1], 566); poof([MX, 1.0, -1.1], 568);
      cam = E.camAt(f, [{ f: 558, ...shot("orta", [MX, 0, -1.2], { side: 0.15 }) }, { f: 575, ...shot("orta", [MX, 0, -1.2], { side: 0.1, push: 0.3 }) }]);
      flash = flashIn(569, 4) * 0.5;
      dof = dof_("orta", [MX, 1.2, -1.2]);
      break;
    }
    case "back2": {
      A.push({ id: "tahsin", pos: [-0.3, 0, -1.3], st: st(9, { face: f < 590 ? "shock" : "laugh", arms: f < 590 ? "up" : "cheer", look: 0.4, clip: 1 }) });
      A.push({ id: "selma", pos: [1.5, 0, -1.5], st: st(3, { face: "wow", arms: "up", look: -0.7 }) });
      poof([-0.3, 1.0, -1.2], 577);
      flash = flashIn(577, 4) * 0.5;
      cam = E.camAt(f, [{ f: 576, ...shot("orta", [0.5, 0, -1.5], { side: -0.2 }) }, { f: 614, ...shot("orta", [0.5, 0, -1.5], { side: -0.12, push: 0.35 }) }]);
      if (f >= 582) FX.push({ kind: "sparkle", pos: [-0.3, 2.3, -1.3], size: 0.45, t: ((f - 582) % 20) / 20 });
      dof = dof_("orta", [0.4, 1.2, -1.5]);
      break;
    }
    case "queue": {
      A.push({ id: "selma", pos: [2.5, 0, -1.6], st: st(3, { face: "happy", arms: "present", look: -0.6 }) });
      A.push({ id: "genc", pos: [1.3, 0, -1.4], st: st(10, { face: "happy", arms: "reach", look: 0.6 }) });
      A.push({ id: "teyze", pos: [0.2, 0, -1.2], st: st(11, { face: "grin", arms: "hang", look: 0.6 }) });
      A.push({ id: "cocuk", pos: [-0.8, 0, -1.0], st: st(12, { face: "laugh", arms: "cheer", look: 0.6, bob: 0.05 * Math.abs(Math.sin(f / 4)) }) });
      A.push({ id: "dede", pos: [-1.9, 0, -0.9], st: st(13, { face: "happy", arms: "hip", look: 0.6 }) });
      A.push({ id: "tahsin", pos: [-3.2, 0, -1.6], st: st(14, { face: "smug", arms: "hip", look: 0.5, clip: 1 }) });
      cam = E.camAt(f, [{ f: 615, ...shot("genis", [0.0, 0, -1.3], { side: 0.15, dy: 0.5 }) }, { f: 686, ...shot("genis", [0.0, 0, -1.3], { side: 0.22, dy: 0.5, push: 0.3 }) }]);
      if (f > 640) FX.push({ kind: "money", pos: [2.2, 2.3, -1.6], size: 0.4, t: ((f - 640) % 30) / 30 });
      dof = dof_("genis", [0, 1.2, -1.3]);
      break;
    }
    case "dede": {
      A.push({ id: "dede", pos: [-1.8, 0, -1.5], st: st(13, { face: f < 720 ? "happy" : "nervous", arms: f < 720 ? "hip" : "hang", look: -0.5, clip: 1, sweat: f > 735 }) });
      A.push({ id: "cocuk", pos: [-0.4, 0, -1.2], st: st(12, { face: "happy", arms: "hang", look: -0.6, clip: 1 }) });
      cam = E.camAt(f, [{ f: 687, ...shot("orta", [-1.6, 0, -1.8], { side: 0.25 }) }, { f: 764, ...shot("orta", [-1.6, 0, -1.8], { side: 0.15, push: 0.4 }) }]);
      if (f >= 720) FX.push({ kind: "sparkle", pos: [-2.4, 1.6, -2.2], size: 0.5, t: ((f - 720) % 18) / 18 }, { kind: "dust", pos: [-2.1, 1.9, -1.9], size: 0.3, t: ((f - 720) % 22) / 22 });
      if (f < 750) overlay = tag("Hüsnü Dede", "çiçeklere bayılır ama...");
      dof = dof_("orta", [-1.7, 1.2, -1.8]);
      break;
    }
    case "firladi": {
      const gone = f >= 796;
      if (!gone) A.push({ id: "dede", pos: [-1.5, 0, -1.4], st: st(13, { arms: "hang", look: 0, clip: 1, ...(f >= 775 ? sneeze(792) : { face: "nervous", sweat: true }) }) });
      A.push({ id: "cocuk", pos: [0.1, 0, -1.2], st: st(12, { face: gone ? "shock" : "wow", arms: gone ? "up" : "hang", look: -0.7 }) });
      A.push({ id: "teyze", pos: [1.3, 0, -1.5], st: st(11, { face: gone ? "shock" : "neutral", arms: gone ? "facepalm" : "hang", look: -0.7 }) });
      sneezeFx([-1.5, 2.3, -1.3], 792); poof([-1.5, 1.0, -1.3], 794);
      flash = flashIn(795, 4) * 0.5;
      cam = E.camAt(f, [{ f: 765, ...shot("orta", [-0.4, 0, -1.5], { side: -0.1, scale: 1.1 }) }, { f: 833, ...shot("orta", [-0.4, 0, -1.5], { side: -0.02, scale: 1.1, push: 0.35 }) }]);
      if (gone) FX.push({ kind: "exclaim", pos: [0.1, 2.0, -1.2], size: 0.4, t: X.span(f, 798, 810) });
      dof = dof_("orta", [-0.4, 1.2, -1.5]);
      break;
    }
    case "daga1": {
      A.push({ id: "dede", pos: [MX - 0.2, 0, -1.3], st: st(15, { face: "shock", arms: "up", clip: 1 }) });
      poof([MX - 0.2, 1.0, -1.2], 834, 10); flash = flashIn(834, 4) * 0.5;
      cam = E.camAt(f, [{ f: 834, ...shot("orta", [MX - 0.2, 0, -1.3], { side: -0.3 }) }, { f: 848, ...shot("orta", [MX - 0.2, 0, -1.3], { side: -0.25, push: 0.2 }) }]);
      dof = dof_("orta", [MX - 0.2, 1.2, -1.3]);
      break;
    }
    case "eczaneye": {
      A.push({ id: "dede", pos: [0.6, 0, -1.3], st: st(15, { face: "shock", arms: "up", clip: 1, headTilt: 6 }) });
      A.push({ id: "selma", pos: [2.2, 0, -1.6], st: st(3, { face: "shock", arms: "up", look: -0.7 }) });
      poof([0.6, 1.0, -1.2], 849, 10); flash = flashIn(849, 4) * 0.5;
      cam = E.camAt(f, [{ f: 849, ...shot("orta", [1.2, 0, -1.5], { side: 0.3 }) }, { f: 875, ...shot("orta", [1.2, 0, -1.5], { side: 0.25, push: 0.25 }) }]);
      dof = dof_("orta", [1.2, 1.2, -1.5]);
      break;
    }
    case "daga2": {
      A.push({ id: "dede", pos: [MX + 0.6 + shiver(3, 0.03), 0, -1.6], st: st(15, { face: f < 885 ? "shock" : "sad", arms: f < 885 ? "up" : "cross", clip: 1 }) });
      poof([MX + 0.6, 1.0, -1.5], 876, 10); flash = flashIn(876, 4) * 0.5;
      cam = E.camAt(f, [{ f: 876, ...shot("genis", [MX + 0.3, 0, -1.6], { side: 0.25, dy: 0.6, lookDy: 0.3 }) }, { f: 905, ...shot("genis", [MX + 0.3, 0, -1.6], { side: 0.2, dy: 0.6, lookDy: 0.3, push: 0.2 }) }]);
      FX.push({ kind: "lines", pos: [MX + 1.1, 1.8, -1.6], size: 0.4, t: (t % 12) / 12 });
      dof = dof_("genis", [MX + 0.3, 1.2, -1.6]);
      break;
    }
    case "chase": {
      const gone = f >= 952;
      if (!gone) A.push({ id: "tahsin", pos: [1.9, 0, -1.55], st: st(16, { arms: f < 930 ? "reach" : "hang", lean: f < 930 ? 0.3 : 0, look: 0.5, clip: 1, ...(f >= 934 ? sneeze(948) : { face: "determined" }) }) });
      A.push({ id: "selma", pos: [0.3, 0, -1.4], st: st(3, { face: gone ? "shock" : "nervous", arms: gone ? "up" : "hang", look: 0.7 }) });
      if (f >= 914 && f < 944) FX.push({ kind: "dust", pos: [2.05, 1.75, -1.5], size: 0.35, t: ((f - 914) % 15) / 15 });
      sneezeFx([1.9, 2.3, -1.4], 948); poof([1.9, 1.0, -1.45], 950);
      flash = flashIn(951, 4) * 0.5;
      cam = E.camAt(f, [{ f: 906, ...shot("orta", [1.3, 0, -1.7], { side: -0.15, lookDy: 0.05 }) }, { f: 959, ...shot("orta", [1.3, 0, -1.7], { side: -0.08, lookDy: 0.05, push: 0.4 }) }]);
      dof = dof_("orta", [1.2, 1.2, -1.7]);
      break;
    }
    case "arrive": {
      A.push({ id: "tahsin", pos: [MX - 0.6, 0, -1.3], st: st(17, { face: f < 968 ? "shock" : "grin", arms: f < 968 ? "up" : "wave", look: 0.6, clip: 1 }) });
      A.push({ id: "dede", pos: [MX + 0.7 + shiver(3, 0.03), 0, -1.5], st: st(15, { face: f < 970 ? "sad" : "happy", arms: f < 970 ? "cross" : "wave", look: -0.6, clip: 1 }) });
      poof([MX - 0.6, 1.0, -1.2], 961); flash = flashIn(961, 4) * 0.5;
      cam = E.camAt(f, [{ f: 960, ...shot("orta", [MX, 0, -1.4], { side: 0.15 }) }, { f: 989, ...shot("orta", [MX, 0, -1.4], { side: 0.1, push: 0.25 }) }]);
      if (f > 970) FX.push({ kind: "hearts", pos: [MX + 0.7, 2.3, -1.5], size: 0.4, t: ((f - 970) % 20) / 20 });
      dof = dof_("orta", [MX, 1.2, -1.4]);
      break;
    }
    case "forgot": {
      A.push({ id: "tahsin", pos: [MX - 0.6, 0, -1.3], st: st(18, { face: f < 998 ? "think" : "shock", arms: f < 998 ? "reach" : "facepalm", look: 0, clip: 1, sweat: f >= 998 }) });
      A.push({ id: "dede", pos: [MX + 0.7 + shiver(3, 0.03), 0, -1.5], st: st(15, { face: "wow", arms: "cross", look: -0.6, clip: 1 }) });
      cam = E.camAt(f, [{ f: 990, ...shot("orta", [MX - 0.4, 0, -1.3], { side: -0.2 }) }, { f: 1012, ...shot("orta", [MX - 0.4, 0, -1.3], { side: -0.15, push: 0.35 }) }]);
      if (f >= 998) FX.push({ kind: "exclaim", pos: [MX - 0.6, 2.5, -1.3], size: 0.45, t: X.span(f, 998, 1008) });
      dof = dof_("orta", [MX - 0.4, 1.2, -1.3]);
      break;
    }
    case "pepperleft": {
      A.push({ id: "selma", pos: [1.0, 0, -1.45], st: st(3, { face: "nervous", arms: "shrug", look: 0.8 }) });
      cam = E.camAt(f, [{ f: 1013, ...shot("orta", [1.7, 0, -1.9], { side: 0.25, lookDy: -0.05 }) }, { f: 1061, ...shot("orta", [1.7, 0, -1.9], { side: 0.2, lookDy: -0.05, push: 0.5 }) }]);
      FX.push({ kind: "sparkle", pos: [2.2, 1.6, -2.1], size: 0.4, t: (t % 20) / 20 });
      FX.push({ kind: "question", pos: [1.0, 2.45, -1.45], size: 0.4, t: X.span(f, 1020, 1035) });
      dof = dof_("orta", [1.9, 1.2, -2.0]);
      break;
    }
    case "shiver": {
      light = "day";
      A.push({ id: "tahsin", pos: [MX - 0.55 + shiver(1, 0.035), 0, -1.3], st: st(19, { face: "scared", arms: "cross", look: 0.4, clip: 1, sweat: false }) });
      A.push({ id: "dede", pos: [MX + 0.65 + shiver(4, 0.035), 0, -1.45], st: st(15, { face: "sad", arms: "cross", look: -0.4, clip: 1 }) });
      cam = E.camAt(f, [{ f: 1062, ...shot("orta", [MX, 0, -1.4], { side: 0.0, dy: 0.2 }) }, { f: 1130, ...shot("orta", [MX, 0, -1.4], { side: 0.08, dy: 0.2, push: 0.4 }) }]);
      for (const x of [MX - 0.1, MX + 1.1]) FX.push({ kind: "lines", pos: [x, 1.9, -1.4], size: 0.35, t: (t % 10) / 10 });
      dof = dof_("orta", [MX, 1.2, -1.4]);
      break;
    }
    case "fact": case "fact2": {
      light = "interior";
      const two = sh.name === "fact2";
      A.push({ id: "tahsin", pos: [RX - 0.6, 0, -1.3], st: st(20, { face: "happy", arms: "present", prop: { kind: "magnifier", hand: "l" }, look: 0.6 }) });
      cam = two ? E.camAt(f, [{ f: 1188, ...shot("orta", [RX + 0.2, 0, -1.8], { side: -0.2, lookDy: 0.6 }) }, { f: 1244, ...shot("orta", [RX + 0.2, 0, -1.8], { side: -0.15, lookDy: 0.6, push: 0.3 }) }])
        : E.camAt(f, [{ f: 1131, ...shot("genis", [RX + 0.2, 0, -1.5], { side: 0.12, lookDy: 0.7, scale: 0.8 }) }, { f: 1187, ...shot("genis", [RX + 0.2, 0, -1.5], { side: 0.18, lookDy: 0.7, scale: 0.75 }) }]);
      const show = X.span(f, 1140, 1155);
      if (show > 0) overlay = (g, w, h) => { g.save(); g.globalAlpha = show; card([["GERÇEKTE", 54, "#8ff0b4", 80], ["hapşırırken", 74, "#fbf5ea", 185], ["gözlerimiz", 74, "#fbf5ea", 275], ["çoğu zaman", 64, "#8ff0b4", 365], ["refleksle kapanır", 64, "#8ff0b4", 445]])(g, w, h); g.restore(); };
      dof = dof_(two ? "orta" : "genis", [RX + 0.2, 1.2, -1.5]);
      break;
    }
    case "end": {
      light = "day";
      A.push({ id: "tahsin", pos: [MX - 0.3 + shiver(1, 0.02), 0, -1.2], st: st(21, { face: "nervous", arms: "shrug", sweat: true, look: 0, clip: 1 }) });
      A.push({ id: "dede", pos: [MX + 1.0 + shiver(4, 0.03), 0, -1.7], st: st(15, { face: "sad", arms: "cross", look: -0.5, clip: 1 }) });
      cam = E.camAt(f, [{ f: 1245, ...shot("orta", [MX - 0.1, 0, -1.2], { lookDy: 0.35 }) }, { f: END, ...shot("orta", [MX - 0.3, 0, -1.2], { lookDy: 0.4, push: 0.9 }) }]);
      FX.push({ kind: "question", pos: [MX + 0.25, 2.7, -1.2], size: 0.55, t: t / 30 });
      const a = X.span(f, 1248, 1260);
      overlay = (g, w, h) => { g.save(); g.globalAlpha = a; card([["Peki sen olsan", 80, "#fbf5ea", 95], ["ne yapardın?", 92, "#8ff0b4", 200]], 210, 290)(g, w, h); g.restore(); };
      dof = dof_("orta", [MX - 0.3, 1.5, -1.2]);
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
}
