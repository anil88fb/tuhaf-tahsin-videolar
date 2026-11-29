// Tuhaf Tahsin #9 · Ya köpekler okula gitseydi? (38,7 sn) · 2D çöp adam stili (cizgi-short)
import { TAHSIN } from "./tahsin.js";
import { shot, dof as dof_ } from "./kadraj.js";
import { drawDog } from "./kopek.js";
export const meta = { fps: 30 };

// [ilk kare, ad]  (work/phrases.json ile hizalı)
const SHOTS = [[0, "hook"], [64, "invent"], [112, "invent2"], [169, "strap"], [216, "learn"], [299, "park"], [362, "queue"],
  [434, "math"], [480, "math2"], [523, "pamuk"], [602, "happy"], [645, "twist"], [696, "refuse"], [759, "give"], [800, "give2"],
  [837, "write"], [901, "board"], [924, "ball"], [953, "fact"], [1035, "fact2"], [1118, "end"]];
const END = 1182;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const PX = 200, RX = -200; // park okulu ve bilgi odası x konumları; bahçe x = 0
const BAG = "#e8742c";
let R = {};

// köpekler (kart): Karabaş, Pamuk, Benek + iki figüran
const DOGS = {
  karabas: { draw: drawDog, col: "#3a3236", ear: "#1d1622", muzzle: "#d9a066", tail: "#3a3236", seed: 1 },
  pamuk: { draw: drawDog, col: "#fbf8f2", ear: "#e9d9c4", muzzle: "#ffffff", seed: 2 },
  benek: { draw: drawDog, col: "#f2e2c4", ear: "#8a5a36", spots: "#8a5a36", seed: 3 },
  sari: { draw: drawDog, col: "#e3b25a", ear: "#a8743f", seed: 4 },
  kahve: { draw: drawDog, col: "#9a6a3a", ear: "#5a3a22", patch: "#f2e2c4", seed: 5 },
};

function kennel(E, x, z, rot = 0) {
  const g = E.group(null, [x, 0, z], rot);
  E.box(1.3, 0.9, 1.2, E.mat("#b5401f", { map: E.T.planks("#b5401f", 4) }), [0, 0, 0], { parent: g });
  const roof = E.cone(1.05, 0.6, E.mat("#5a3a2a"), [0, 0.9, 0], { parent: g, seg: 4 }); roof.rotation.y = Math.PI / 4;
  E.box(0.55, 0.6, 0.05, E.mat("#1d1622"), [0, 0, 0.61], { parent: g });
  E.label(E.T.sign("KARABAŞ", { bg: "#f6d36b", size: 170 }), 0.7, 0.26, [0, 0.72, 0.63], { parent: g });
  return g;
}
function board(E, x, z, texts) {
  const g = E.group(null, [x, 0, z]);
  for (const s of [-1.05, 1.05]) E.box(0.1, 2.6, 0.1, E.mat("#8a5a36"), [s, 0, 0], { parent: g });
  E.box(2.4, 1.5, 0.08, E.mat("#7a4a2a"), [0, 0.95, 0], { parent: g });
  E.box(2.25, 1.35, 0.1, E.mat("#2f5a3f"), [0, 1.02, 0.01], { parent: g });
  const labels = {};
  for (const [k, txt, o] of texts) { const m = E.label(E.T.sign(txt, { bg: "#2f5a3f", fg: "#f4f1ea", border: null, w: 1024, h: 600, size: 150, ...o }), 2.2, 1.29, [0, 1.67, 0.07], { parent: g }); m.visible = false; labels[k] = m; }
  return { g, labels };
}
function dogDesk(E, x, z) { // köpek sırası
  const g = E.group(null, [x, 0, z]);
  E.box(0.9, 0.06, 0.5, E.mat("#c79a5b", { map: E.T.wood("#c79a5b") }), [0, 0.55, 0], { parent: g });
  for (const [a, b] of [[-0.4, -0.2], [0.4, -0.2], [-0.4, 0.2], [0.4, 0.2]]) E.box(0.06, 0.55, 0.06, E.mat("#6b4428"), [a, 0, b], { parent: g });
  E.box(0.34, 0.03, 0.24, E.mat("#f4f1ea"), [0.1, 0.61, 0], { parent: g });
  return g;
}

export function build(E) {
  const { S, T } = E;
  // ---- Tahsin'in bahçesi (x = 0) ----
  E.ground(T.grass("#86b860"), 300, 0.2);
  S.building(-1, -9, { w: 9, floors: 2, wall: "#f3d6a8", roof: "#b5543a" });
  S.building(9, -10, { w: 7, floors: 3, wall: "#cfe0e8", roof: "#6a5a8a" });
  S.building(-10, -10, { w: 7, floors: 2, wall: "#e9c2b0", roof: "#8a4a3a" });
  S.fence(-7, 7, -4.6, { col: "#f4efe4" });
  S.tree(-4.5, -3.2, { s: 1.0 }); S.tree(5, -3.6, { type: "pine", s: 0.9 }); S.bush(3.2, -3.9, 0.8); S.bush(-2.4, -4.0, 0.7, "#6fae55");
  R.kennel = kennel(E, 2.6, -2.6, -0.3);
  S.table(-1.6, -2.4, { w: 1.8, d: 0.9, h: 0.9 }); S.crate(-3.2, -2.2, 0.7);
  E.cyl(0.18, 0.18, 0.06, E.mat("#2fa39a"), [-1.9, 0.9, -2.4]); E.box(0.5, 0.18, 0.3, E.mat("#9aa3b2"), [-1.2, 0.9, -2.5]);
  S.hills(); S.clouds();

  // ---- park okulu (x = 200) ----
  E.ground(T.grass("#7fb85a"), 300, 0.2, [PX, -0.03, 0]);
  E.plane(6, 4, E.mat("#d9c08a", { map: T.dirt ? T.dirt("#d9c08a") : null }), [PX, 0.01, -3.4], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  R.board = board(E, PX, -5.6, [
    ["blank", " ", {}],
    ["math", "7 × 8 = 56", { sub: "ÇARPIM TABLOSU", subSize: 70, size: 170 }],
    ["eng", "HELLO! ♪", { sub: "İNGİLİZCE", subSize: 70, size: 170 }],
    ["odev", "ÖDEV YOK!", { size: 170, fg: "#ffcf4a" }],
    ["tahsin1", "TAHSİN,", { size: 160 }],
    ["tahsin2", "TAHSİN,\nTOPU GETİR!", { size: 150, fg: "#ffcf4a" }],
  ]);
  S.signpost(PX - 3.2, -4.8, "PARK OKULU", { bg: "#2fa39a", fg: "#ffffff" });
  for (const [x, z] of [[-2.6, -4.4], [2.6, -4.4], [-3.4, -2.6]]) dogDesk(E, PX + x, z);
  for (const [x, z, o] of [[-6, -7, {}], [-3.5, -9, { type: "pine" }], [4.5, -7.5, {}], [7, -9.5, { type: "pine" }], [1, -11, {}], [-8, -4, {}], [8, -4.5, {}]]) S.tree(PX + x, z, { s: 1.1, ...o });
  S.bench(PX + 4.4, -4.0, -0.5); S.bench(PX - 5.2, -2.6, 0.6); S.lamp(PX + 3.4, -6.2); S.lamp(PX - 5.6, -6.5);
  S.bush(PX - 2.4, -6.6, 0.8); S.bush(PX + 2.6, -6.8, 0.8, "#6fae55");
  S.fence(PX - 9, PX + 9, -12, { col: "#f4efe4" });
  R.ball = E.sphere(0.13, E.mat("#d8322e"), [0, -50, 0], { seg: 16 });
  R.papers = []; for (let i = 0; i < 4; i++) { const m = S.paper(PX, 0.02, 0, T.sign("ÖDEV", { bg: "#ffffff", size: 190, w: 512, h: 640 }), { w: 0.4, h: 0.5, spin: i * 0.7 }); m.visible = false; R.papers.push(m); }

  // ---- bilgi odası (x = -200) ----
  S.room({ x: RX, w: 9, d: 7, h: 4, wall: T.wallpaper("#cfe6d8", "#b8d8c4", "stripe"), floor: T.planks("#a8743f"), floorRep: 0.4, door: false });
  S.shelf(RX + 3.0, -3.25, {}); S.rug(RX, -1.4, 4, 2.6, "#3f6fb5"); S.hangLamp(RX, 4, -1.6, { i: 8 });
  S.frame(RX - 2.4, 2.4, -3.45, { w: 1.3, h: 1, kind: "landscape" }); S.frame(RX - 0.4, 2.5, -3.45, { w: 0.9, h: 1.1, kind: "portrait" });
  E.cyl(0.55, 0.6, 0.18, E.mat("#b8566a"), [RX + 1.4, 0, -1.9]); // köpek yatağı
  for (let i = 0; i < 6; i++) E.sphere(0.12, E.mat(["#d8322e", "#f6c64a", "#3f6fb5", "#5d9a3a", "#e8742c", "#9a5ab5"][i]), [RX - 3.4 + (i % 3) * 0.3, 0.12, -2.4 + Math.floor(i / 3) * 0.3]);

  // ---- karakterler ----
  E.actor("tahsin", TAHSIN);
  for (const [id, spec] of Object.entries(DOGS)) E.actor(id, spec, { h: 1.8, wide: 1.4 });
}

const font = (s, w = 900) => `${w} ${s}px CizgiFont, Nunito, sans-serif`;
const card = (lines, y0 = 300, chh = 520) => (g, w, h) => {
  const k = w / 1080, x = 90 * k, y = y0 * k, cw = 900 * k, ch = chh * k;
  g.save(); g.fillStyle = "rgba(29,22,34,.9)"; g.beginPath(); g.roundRect(x, y, cw, ch, 36 * k); g.fill();
  g.fillStyle = "#e8742c"; g.fillRect(x, y, cw, 14 * k);
  g.textAlign = "center"; g.textBaseline = "middle";
  for (const [t, size, col, dy] of lines) { g.font = font(size * k); g.fillStyle = col; g.fillText(t, x + cw / 2, y + dy * k); }
  g.restore();
};
const titleCard = (a) => (g, w, h) => { g.save(); g.globalAlpha = a; card([["YA KÖPEKLER", 92, "#fbf5ea", 95], ["OKULA GİTSEYDİ?", 92, "#ffcf4a", 200]], 210, 290)(g, w, h); g.restore(); };
const nameCard = (g, w, h) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = 470 * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = "#e8742c"; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = font(46 * k); g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText("Tuhaf Tahsin", x + 34 * k, y + 40 * k);
  g.font = font(30 * k, 700); g.fillStyle = "#e8742c"; g.fillText("mahallenin mucidi", x + 34 * k, y + 82 * k); g.restore();
};

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const dg = (seed, o = {}) => ({ blink: E.blink(f, seed + 7), phase: (f / 30) * 1.6 + seed * 0.3, wag: 0.7, ...o });
  let cam, light = "day", dof = { focus: 4, amount: 6 }, flash = 0, overlay = null, focusPt = null;
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  R.ball.position.set(0, -50, 0); R.papers.forEach((m) => (m.visible = false));
  const B = R.board.labels; for (const k in B) B[k].visible = false;
  const boardShow = (k) => { B[k].visible = true; };
  const bag = (o = {}) => ({ kind: "briefcase", hand: "r", col: BAG, ...o });

  switch (sh.name) {
    case "hook": {
      A.push({ id: "tahsin", pos: [-0.3, 0, -1.2], st: st(1, { face: "wow", arms: "holdR", prop: bag(), look: 0.5 }) });
      A.push({ id: "karabas", pos: [0.45, 0, -0.9], st: dg(1, { pose: "sit", face: "happy", look: -0.6 }), flip: true });
      cam = E.camAt(f, [{ f: 0, ...shot("yakin", [0.1, 0, -1.1], { lookDy: -0.35, scale: 1.45 }) }, { f: 63, ...shot("yakin", [0.1, 0, -1.1], { lookDy: -0.35, scale: 1.45, push: 0.4 }) }]);
      dof = dof_("yakin", [0.1, 1.2, -1.1]);
      FX.push({ kind: "question", pos: [0.85, 1.6, -1.0], size: 0.45, t: t / 30 });
      overlay = titleCard(1 - X.span(f, 52, 62));
      break;
    }
    case "invent": case "invent2": {
      const second = sh.name === "invent2";
      A.push({ id: "tahsin", pos: [-1.0, 0, -1.6], st: st(2, { face: second ? "grin" : "think", arms: second ? "present" : "chin", prop: second ? bag({ hand: "l" }) : null, look: 0.6 }) });
      A.push({ id: "karabas", pos: [0.6, 0, -1.4], st: dg(2, { pose: "stand", face: "happy", look: -0.8 }), flip: true });
      cam = second ? E.camAt(f, [{ f: 112, ...shot("orta", [-0.3, 0, -1.5], { side: 0.25 }) }, { f: 168, ...shot("orta", [-0.3, 0, -1.5], { side: 0.15, push: 0.4 }) }])
        : E.camAt(f, [{ f: 64, ...shot("genis", [-0.2, 0, -1.8], { side: -0.2 }) }, { f: 111, ...shot("genis", [-0.2, 0, -1.8], { side: -0.1, push: 0.4 }) }]);
      dof = dof_(second ? "orta" : "genis", [-0.3, 1.1, -1.5]);
      if (!second) { overlay = nameCard; FX.push({ kind: "idea", pos: [-0.8, 2.7, -1.6], size: 0.6, t: t / 30 }); }
      else { FX.push({ kind: "sparkle", pos: [-0.45, 1.3, -1.4], size: 0.5, t: t / 30 }); flash = flashIn(114, 5) * 0.4; }
      break;
    }
    case "strap": {
      const on = f >= 186;
      A.push({ id: "tahsin", pos: [-0.9, 0, -1.6], st: st(3, { face: on ? "grin" : "determined", arms: on ? "present" : "reach", look: 0.7 }) });
      A.push({ id: "karabas", pos: [0.4, 0, -1.4], st: dg(3, { pose: "stand", face: on ? "shock" : "happy", bag: on ? BAG : false, bagGlow: on ? 0.5 * (1 - X.span(f, 186, 214)) : 0 }), flip: true });
      cam = E.camAt(f, [{ f: 169, ...shot("orta", [-0.2, 0, -1.5], { side: -0.25 }) }, { f: 215, ...shot("orta", [-0.2, 0, -1.5], { side: -0.3, push: 0.5 }) }]);
      if (on) FX.push({ kind: "sparkle", pos: [0.4, 1.0, -1.3], size: 0.7, t: (f - 186) / 28 });
      flash = flashIn(186, 5) * 0.55;
      dof = dof_("orta", [0, 0.9, -1.4]);
      break;
    }
    case "learn": {
      const lt = f >= 255;
      A.push({ id: "tahsin", pos: [-0.8, 0, -1.7], st: st(4, { face: "wow", arms: lt ? "cheer" : "chin", look: 0.8 }) });
      A.push({ id: "karabas", pos: [0.5, 0, -1.4], st: dg(4, { pose: "sit", face: lt ? "smug" : "talk", talk: lt ? 0 : 0.3 + 0.3 * Math.sin(f / 3), bag: BAG, glasses: true, look: 0.3 }), flip: true });
      cam = E.camAt(f, [{ f: 216, ...shot("orta", [0.1, 0, -1.5], { side: 0.35, dy: -0.3 }) }, { f: 298, ...shot("orta", [0.1, 0, -1.5], { side: 0.25, dy: -0.3, push: 0.6 }) }]);
      FX.push({ kind: lt ? "stars" : "idea", pos: [0.65, 1.75, -1.4], size: 0.55, t: (t % 40) / 40 });
      dof = dof_("orta", [0.3, 0.8, -1.4]);
      break;
    }
    case "park": {
      // köpekler sırayla tahtaya doğru yürür
      const order = ["karabas", "pamuk", "benek", "sari", "kahve"];
      order.forEach((id, i) => {
        const x = X.keyed(f, [[299, -1.6 - i * 1.1], [400, 1.4 - i * 1.0]]);
        A.push({ id, pos: [PX + x, 0, -1.6], st: dg(10 + i, { pose: f < 400 ? "walk" : "stand", phase: (f - 299) / 16 + i * 0.25, face: "happy", bag: [BAG, "#3f6fb5", "#5d9a3a", "#b8566a", "#f6c64a"][i] }), flip: false });
      });
      A.push({ id: "tahsin", pos: [PX + 1.4, 0, -2.4], st: st(5, { face: "happy", arms: "wave", look: -0.6 }) });
      boardShow("blank");
      cam = E.camAt(f, [{ f: 299, ...shot("genis", [PX - 1.2, 0, -2.6], { side: -0.15, dy: 0.6 }) }, { f: 361, ...shot("genis", [PX - 1.0, 0, -2.6], { side: -0.05, dy: 0.5, push: 0.3 }) }]);
      dof = dof_("genis", [PX - 1, 1.2, -2.6]);
      break;
    }
    case "queue": {
      const order = ["karabas", "pamuk", "benek", "sari", "kahve"];
      order.forEach((id, i) => A.push({ id, pos: [PX - 0.8 - i * 0.95, 0, -1.6 - (i % 2) * 0.25], st: dg(10 + i, { pose: "sit", face: i % 2 ? "happy" : "smug", bag: [BAG, "#3f6fb5", "#5d9a3a", "#b8566a", "#f6c64a"][i] }) }));
      A.push({ id: "tahsin", pos: [PX + 0.9, 0, -2.2], st: st(5, { face: "grin", arms: "present", prop: { kind: "magnifier", hand: "l" }, look: -0.7 }) });
      boardShow("blank");
      cam = E.camAt(f, [{ f: 362, ...shot("orta", [PX - 1.2, 0, -1.8], { side: 0.45 }) }, { f: 433, ...shot("orta", [PX - 1.4, 0, -1.8], { side: 0.35, push: 0.3 }) }]);
      dof = dof_("orta", [PX - 1, 0.8, -1.8]);
      break;
    }
    case "math": case "math2": {
      const two = sh.name === "math2", wr = f >= 446;
      if (wr) boardShow("math"); else boardShow("blank");
      A.push({ id: "karabas", pos: [PX + 0.9, 0, -4.7], st: dg(1, { pose: two ? "sit" : "up", paw: 0.7 + 0.15 * Math.sin(f / 4), chalk: !two, face: two ? "smug" : "happy", bag: BAG, glasses: true, cap: two, look: 0.2 }), flip: !two });
      A.push({ id: "pamuk", pos: [PX - 1.0, 0, -3.9], st: dg(2, { pose: "sit", face: "shock", bag: "#3f6fb5" }), flip: true });
      A.push({ id: "benek", pos: [PX - 0.1, 0, -3.6], st: dg(3, { pose: "sit", face: "happy", bag: "#5d9a3a" }), flip: true });
      if (two) A.push({ id: "tahsin", pos: [PX - 1.5, 0, -4.4], st: st(6, { face: "wow", arms: "up", look: 0.7 }) });
      cam = two ? E.camAt(f, [{ f: 480, ...shot("orta", [PX - 0.3, 0, -4.6], { side: -0.35, lookDy: 0.3 }) }, { f: 522, ...shot("orta", [PX - 0.3, 0, -4.6], { side: -0.3, lookDy: 0.3, push: 0.4 }) }])
        : E.camAt(f, [{ f: 434, ...shot("orta", [PX + 0.2, 0, -4.8], { side: 0.15, lookDy: 0.3, scale: 1.15 }) }, { f: 479, ...shot("orta", [PX + 0.2, 0, -4.8], { side: 0.1, lookDy: 0.3, scale: 1.15, push: 0.4 }) }]);
      if (wr) FX.push({ kind: two ? "stars" : "check", pos: [PX + (two ? 1.0 : 1.3), two ? 1.6 : 2.6, -5.0], size: 0.5, t: (f - 446) / 30 });
      dof = dof_("orta", [PX, 1.3, -5.0]);
      break;
    }
    case "pamuk": {
      boardShow("eng");
      A.push({ id: "pamuk", pos: [PX + 0.2, 0, -3.2], st: dg(2, { pose: "up", paw: 0.4 + 0.4 * Math.abs(Math.sin(f / 7)), face: "sing", bag: "#3f6fb5", headTilt: 8 * Math.sin(f / 9), look: 0 }), flip: true });
      A.push({ id: "karabas", pos: [PX - 1.0, 0, -3.6], st: dg(1, { pose: "sit", face: "shock", bag: BAG, glasses: true, cap: true }) });
      A.push({ id: "benek", pos: [PX + 1.3, 0, -3.5], st: dg(3, { pose: "sit", face: "happy", bag: "#5d9a3a" }), flip: true });
      cam = E.camAt(f, [{ f: 523, ...shot("orta", [PX + 0.1, 0, -3.5], { side: 0.2, lookDy: 0.35 }) }, { f: 601, ...shot("orta", [PX + 0.1, 0, -3.5], { side: 0.1, lookDy: 0.35, push: 0.5 }) }]);
      FX.push({ kind: "sparkle", pos: [PX + 0.6, 1.5, -3.1], size: 0.5, t: (t % 30) / 30 }, { kind: "lines", pos: [PX + 0.7, 1.2, -3.1], size: 0.35, t: (t % 20) / 20 });
      dof = dof_("orta", [PX, 1.0, -3.4]);
      break;
    }
    case "happy": {
      boardShow("eng");
      const order = ["karabas", "pamuk", "benek", "sari", "kahve"];
      order.forEach((id, i) => A.push({ id, pos: [PX - 2.2 + i * 1.05, 0, -3.0 - (i % 2) * 0.4], st: dg(10 + i, { pose: i % 2 ? "up" : "sit", paw: 0.8, face: "happy", bag: [BAG, "#3f6fb5", "#5d9a3a", "#b8566a", "#f6c64a"][i], cap: i === 0, glasses: i === 0 }), flip: i > 2 }));
      A.push({ id: "tahsin", pos: [PX + 0.2, 0, -4.3], st: st(7, { face: "laugh", arms: "cheer" }) });
      cam = E.camAt(f, [{ f: 602, ...shot("genis", [PX, 0, -3.4], { dy: 0.3 }) }, { f: 644, ...shot("genis", [PX, 0, -3.4], { dy: 0.3, push: 0.4 }) }]);
      for (let i = 0; i < 3; i++) FX.push({ kind: "hearts", pos: [PX - 1.6 + i * 1.6, 2.0, -3.2], size: 0.5, t: ((t + i * 13) % 40) / 40 });
      dof = dof_("genis", [PX, 1.2, -3.4]);
      break;
    }
    case "twist": {
      light = ["day", "dramatic", X.span(f, 645, 670)];
      boardShow("blank");
      A.push({ id: "tahsin", pos: [PX + 0.2, 0, -3.4], st: st(8, { face: "nervous", arms: "hip", sweat: true, look: -0.5 }) });
      A.push({ id: "karabas", pos: [PX - 0.9, 0, -3.1], st: dg(1, { pose: "sit", face: "angry", bag: BAG, glasses: true, cap: true, wag: 0 }), flip: false });
      cam = E.camAt(f, [{ f: 645, ...shot("orta", [PX - 0.3, 0, -3.3], { side: 0.1 }) }, { f: 695, ...shot("orta", [PX - 0.3, 0, -3.3], { side: 0.05, push: 0.9 }) }]);
      const [sx, sy] = E.shake(f, E.at("karıştı"), 0.08, 10); cam.pos[0] += sx; cam.pos[1] += sy;
      FX.push({ kind: "anger", pos: [PX - 0.6, 1.7, -3.1], size: 0.4, t: t / 30 });
      dof = dof_("orta", [PX - 0.3, 1.0, -3.3]);
      break;
    }
    case "refuse": {
      light = "dramatic";
      boardShow("odev");
      [[-1.2, -2.5], [-0.2, -2.3], [0.8, -2.5], [-0.7, -1.9]].forEach(([x, z], i) => { R.papers[i].visible = true; R.papers[i].position.set(PX + x, 0.02, z); });
      const ids = ["karabas", "pamuk", "benek"];
      ids.forEach((id, i) => A.push({ id, pos: [PX - 1.3 + i * 1.3, 0, -3.2], st: dg(1 + i, { pose: "sit", face: i === 1 ? "smug" : "angry", bag: [BAG, "#3f6fb5", "#5d9a3a"][i], headTilt: 14 * Math.sin(f / 4 + i), wag: 0, cap: i === 0, glasses: i === 0 }), flip: i === 2 }));
      cam = E.camAt(f, [{ f: 696, ...shot("orta", [PX - 0.2, 0, -3.6], { side: -0.2, lookDy: 0.3 }) }, { f: 758, ...shot("orta", [PX - 0.2, 0, -3.6], { side: -0.1, lookDy: 0.3, push: 0.4 }) }]);
      for (let i = 0; i < 3; i++) FX.push({ kind: "cross", pos: [PX - 1.0 + i * 1.3, 2.0, -3.2], size: 0.32, t: X.span(f, 700 + i * 6, 715 + i * 6) });
      dof = dof_("orta", [PX - 0.2, 1.0, -3.6]);
      break;
    }
    case "give": case "give2": {
      light = "dramatic";
      const two = sh.name === "give2";
      boardShow("odev");
      A.push({ id: "tahsin", pos: [PX + 0.5, 0, -3.0], st: st(9, { face: two ? "shock" : "nervous", arms: "hold", prop: { kind: "paper", hand: "l", text: "ÖDEV" }, sweat: true, look: -0.7 }) });
      A.push({ id: "karabas", pos: [PX - 0.6, 0, -2.9], st: dg(1, { pose: "up", paw: 0.9, face: "smug", bag: BAG, glasses: true, cap: true }), flip: false });
      A.push({ id: "pamuk", pos: [PX - 1.5, 0, -3.4], st: dg(2, { pose: "sit", face: "smug", bag: "#3f6fb5" }) });
      if (!two) A.push({ id: "benek", pos: [PX + 1.6, 0, -3.5], st: dg(3, { pose: "sit", face: "smug", bag: "#5d9a3a" }), flip: true });
      cam = two ? E.camAt(f, [{ f: 800, ...shot("orta", [PX + 0.4, 0, -3.0], { side: 0.35, push: 0.4 }) }, { f: 836, ...shot("orta", [PX + 0.4, 0, -3.0], { side: 0.3, push: 0.8 }) }])
        : E.camAt(f, [{ f: 759, ...shot("orta", [PX - 0.1, 0, -3.1], { side: -0.1 }) }, { f: 799, ...shot("orta", [PX - 0.1, 0, -3.1], { side: -0.05, push: 0.3 }) }]);
      if (two) FX.push({ kind: "exclaim", pos: [PX + 0.95, 2.65, -3.0], size: 0.5, t: (f - 800) / 20 });
      for (let i = 0; i < 3; i++) if (!two) { R.papers[i].visible = true; R.papers[i].position.set(PX + 0.3 + i * 0.15, 1.1 + i * 0.02 + 0.6 * Math.max(0, 1 - X.span(f, 760 + i * 8, 772 + i * 8)), -2.7); R.papers[i].rotation.set(-1.2, 0, i * 0.4); }
      dof = dof_("orta", [PX + 0.2, 1.1, -3.0]);
      break;
    }
    case "write": {
      light = "golden";
      boardShow(f >= 870 ? "tahsin1" : "blank");
      A.push({ id: "karabas", pos: [PX + 0.55, 0, -4.7], st: dg(1, { pose: "up", paw: 0.6 + 0.25 * Math.sin(f / 3), chalk: true, face: "smug", bag: BAG, glasses: true, cap: true }), flip: true });
      A.push({ id: "tahsin", pos: [PX - 1.55, 0, -3.9], st: st(10, { face: "nervous", arms: "hang", sweat: true, look: 0.8 }) });
      cam = E.camAt(f, [{ f: 837, ...shot("orta", [PX - 0.15, 0, -4.4], { side: -0.2, lookDy: 0.4, scale: 1.2 }) }, { f: 900, ...shot("orta", [PX - 0.15, 0, -4.4], { side: -0.1, lookDy: 0.4, scale: 1.2, push: 0.4 }) }]);
      dof = dof_("orta", [PX, 1.5, -5.0]);
      break;
    }
    case "board": {
      light = "golden";
      boardShow(f >= 920 ? "tahsin2" : "tahsin1");
      A.push({ id: "karabas", pos: [PX + 1.4, 0, -5.0], st: dg(1, { pose: "sit", face: "smug", bag: BAG, glasses: true, cap: true }), flip: true });
      A.push({ id: "tahsin", pos: [PX - 0.6, 0, -3.8], st: st(10, { face: "shock", arms: "up", sweat: true, look: 0.5 }) });
      cam = shot("genis", [PX, 0, -4.4], { lookDy: 0.4, scale: 0.8 });
      FX.push({ kind: "exclaim", pos: [PX - 0.3, 2.6, -3.8], size: 0.5, t: (f - 901) / 20 });
      dof = dof_("genis", [PX, 1.5, -5.0]);
      break;
    }
    case "ball": {
      light = "golden";
      boardShow("tahsin2");
      const bx = X.keyed(f, [[924, -0.5], [952, 3.6]]), by = 0.13 + 0.7 * Math.abs(Math.sin((f - 924) / 5));
      R.ball.position.set(PX + bx, by, -3.0);
      const tx = X.keyed(f, [[924, -2.2], [952, 2.0]]);
      A.push({ id: "tahsin", pos: [PX + tx, 0, -3.2], st: st(11, { face: "determined", legs: "run", phase: (f - 924) / 12, arms: "reach", sweat: true }), yaw: undefined });
      A.push({ id: "karabas", pos: [PX + 1.4, 0, -5.0], st: dg(1, { pose: "sit", face: "happy", bag: BAG, glasses: true, cap: true, wag: 1 }), flip: true });
      cam = shot("genis", [PX + 0.6, 0, -3.6], { side: 0.15, dy: 0.2 });
      FX.push({ kind: "dust", pos: [PX + tx - 0.5, 0.2, -3.2], size: 0.5, t: ((f - 924) % 15) / 15 });
      dof = dof_("genis", [PX + 0.6, 1.0, -3.6]);
      break;
    }
    case "fact": case "fact2": {
      light = "interior";
      const two = sh.name === "fact2";
      A.push({ id: "tahsin", pos: [RX - 0.5, 0, -1.2], st: st(12, { face: "happy", arms: "present", prop: { kind: "magnifier", hand: "l" }, look: 0.5 }) });
      A.push({ id: "karabas", pos: [RX + 0.7, 0, -1.0], st: dg(1, { pose: "sit", face: "happy", bag: BAG, glasses: true }), flip: true });
      cam = two ? E.camAt(f, [{ f: 1035, ...shot("orta", [RX, 0, -1.1], { side: -0.25, lookDy: 0.6 }) }, { f: 1117, ...shot("orta", [RX, 0, -1.1], { side: -0.2, lookDy: 0.6, push: 0.3 }) }])
        : E.camAt(f, [{ f: 953, ...shot("genis", [RX, 0, -1.2], { side: 0.15, lookDy: 0.7, scale: 0.8 }) }, { f: 1034, ...shot("orta", [RX, 0, -1.1], { side: 0.2, lookDy: 0.6 }) }]);
      const show = X.span(f, 960, 975);
      if (show > 0) overlay = (g, w, h) => { g.save(); g.globalAlpha = show; card([["GERÇEKTE", 54, "#e8742c", 80], ["Chaser adlı köpek", 72, "#fbf5ea", 180], ["1.022", 150, "#ffcf4a", 300], ["oyuncağın adını öğrendi", 50, "#fbf5ea", 410], ["(Pilley ve Reid, 2011)", 34, "#2fa39a", 475]])(g, w, h); g.restore(); };
      dof = dof_(two ? "orta" : "genis", [RX, 1.2, -1.1]);
      break;
    }
    case "end": {
      light = "interior";
      A.push({ id: "tahsin", pos: [RX - 0.3, 0, -1.2], st: st(13, { face: "nervous", arms: "shrug", sweat: true, look: 0 }) });
      A.push({ id: "karabas", pos: [RX + 0.7, 0, -1.0], st: dg(1, { pose: "sit", face: "smug", bag: BAG, glasses: true, cap: true }), flip: true });
      cam = E.camAt(f, [{ f: 1118, ...shot("orta", [RX, 0, -1.2], { lookDy: 0.35 }) }, { f: END, ...shot("orta", [RX - 0.1, 0, -1.2], { lookDy: 0.4, push: 0.9 }) }]);
      FX.push({ kind: "question", pos: [RX + 0.2, 2.7, -1.2], size: 0.55, t: t / 30 });
      const a = X.span(f, 1120, 1132);
      overlay = (g, w, h) => { g.save(); g.globalAlpha = a; card([["Peki sen olsan", 80, "#fbf5ea", 95], ["ne yapardın?", 92, "#ffcf4a", 200]], 210, 290)(g, w, h); g.restore(); };
      dof = dof_("orta", [RX - 0.1, 1.5, -1.2]);
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
}
