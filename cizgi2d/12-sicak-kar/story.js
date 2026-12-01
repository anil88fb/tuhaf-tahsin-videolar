// Tuhaf Tahsin #12 · Ya kar sıcak yağsaydı? (39,4 sn) · 2D çöp adam stili (cizgi-short)
import { TAHSIN } from "./tahsin.js";
import { shot, dof as dof_ } from "./kadraj.js";
export const meta = { fps: 30 };

// [ilk kare, ad]  (work/words.json ile hizalı)
const SHOTS = [[0, "hook"], [53, "roof"], [143, "snow1"], [178, "warm"], [237, "crowd"], [290, "elif"], [345, "tea"],
  [406, "sweat"], [477, "carrot"], [528, "heads"], [560, "lake"], [635, "boat"], [704, "muhtar1"], [760, "muhtar2"],
  [817, "plug"], [871, "late"], [915, "fact"], [975, "fact2"], [1034, "end"], [1084, "yarin"]];
const END = 1202;
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };

const MX = 200, RX = -200; // çatı ve bilgi odası x konumları; mahalle sokağı x = 0
let R = {};

const ELIF = { skin: "#ffffff", shirt: "#f48fb1", pants: "#3f6fb5", shoes: "#e8322e", hair: "long", hairCol: "#5a3a22", build: "kid", seed: 41 };
const MUHTAR = { skin: "#ffffff", shirt: "#e8e4dc", jacket: "#3a3a4a", tie: "#b8262e", pants: "#3a3a4a", shoes: "#2f8a3a", hat: "cap", hatCol: "#4a4a52", moustache: "#9a9a9a", seed: 42, build: "stout" };
const TEYZE1 = { skin: "#ffffff", shirt: "#c0503a", dress: "#c0503a", hair: "bun", hairCol: "#9a9a9a", shoes: "#5a3a2a", seed: 43 };
const TEYZE2 = { skin: "#ffffff", shirt: "#3f8a6a", dress: "#3f8a6a", hair: "bun", hairCol: "#3a2418", shoes: "#5a3a2a", seed: 44 };
const GENC = { skin: "#ffffff", shirt: "#f6c64a", pants: "#2b3a4a", hair: "short", hairCol: "#2a1f16", seed: 45 };
const COCUK = { skin: "#ffffff", shirt: "#5fc8f0", pants: "#3a3a44", hair: "spiky", hairCol: "#3a2418", build: "kid", seed: 46 };

function pineSnow(E, x, z, s = 1.3) { E.S.tree(x, z, { type: "pine", s }); E.cone(0.75 * s, 0.9 * s, E.mat("#f6f8ff"), [x, 2.9 * s, z], { seg: 8 }); }
function mound(E, x, z, r) { const m = E.sphere(r, E.mat("#f6f8ff"), [x, -r * 0.45, z], { scale: [1.4, 0.8, 1] }); m.castShadow = false; return m; }
function snowman(E, x, z, scarf = "#b8262e") {
  const g = E.group(null, [x, 0, z]);
  const body = E.group(g, [0, 0, 0]);
  E.sphere(0.45, E.mat("#ffffff"), [0, 0.4, 0], { parent: body });
  E.sphere(0.33, E.mat("#ffffff"), [0, 1.05, 0], { parent: body });
  E.box(0.7, 0.08, 0.08, E.mat(scarf), [0, 1.3, 0.12], { parent: body });
  for (const y of [0.95, 1.12]) E.sphere(0.04, E.mat("#1d1622"), [0, y, 0.33], { parent: body });
  const head = E.group(g, [0, 1.52, 0]);
  E.sphere(0.23, E.mat("#ffffff"), [0, 0, 0], { parent: head });
  for (const s of [-0.08, 0.08]) E.sphere(0.03, E.mat("#1d1622"), [s, 0.07, 0.2], { parent: head });
  E.cyl(0.18, 0.18, 0.06, E.mat("#2b2633"), [0, 0.18, 0], { parent: head, seg: 12 });
  E.cyl(0.12, 0.12, 0.25, E.mat("#2b2633"), [0, 0.2, 0], { parent: head, seg: 12 });
  const nose = E.cone(0.05, 0.28, E.mat("#e8742c"), [0, 0, 0.2], { parent: head, rot: [Math.PI / 2, 0, 0], seg: 8 });
  return { g, body, head, nose, x, z };
}

export function build(E) {
  const { S, T } = E;
  // ---- karlı mahalle sokağı (x = 0) ----
  const sn = E.plane(220, 120, E.mat("#f6f8ff"), [0, 0.005, -20], { rot: [-Math.PI / 2, 0, 0] }); sn.castShadow = false;
  S.row(-46, 0.5, -10, { seed: 12 });
  S.building(4.6, -10, { w: 7.5, floors: 2, wall: "#f6c8a2", roof: "#5a6b8a", shop: { text: "TAHSİN ATÖLYE" }, shutter: "#2f5f8a" });
  S.row(8.6, 50, -10, { seed: 17 });
  S.mountains({ z: -150 }); S.clouds({ y: 30, z: -110 });
  for (const [x, z, s] of [[-6.5, -5.2, 1.1], [9.5, -5.4, 1.2], [-11, -5.0, 1.0], [14, -5.2, 1.3]]) pineSnow(E, x, z, s);
  S.lamp(-3.6, -5.6, {}); S.lamp(8.0, -5.6, {});
  S.bench(-4.8, -4.9);
  E.box(1.8, 0.12, 0.5, E.mat("#ffffff"), [-4.8, 0.55, -4.9]);
  for (const [x, z, r] of [[-7.5, -3.6, 0.9], [6.8, -3.2, 0.8], [-2.4, -5.0, 0.7], [11.5, -3.8, 1.0], [-9.5, -1.5, 0.8]]) mound(E, x, z, r);
  S.signpost(-1.0, -5.3, "KAR SOKAĞI", { bg: "#2f5fb0", fg: "#ffffff" });
  R.sm = [snowman(E, -2.0, -2.6, "#b8262e"), snowman(E, 2.4, -3.0, "#2f5fb0"), snowman(E, -0.2, -4.2, "#3f8a4a")];
  // çay masası
  S.table(1.4, -1.9, { w: 1.1, d: 0.7, h: 0.75, cloth: "#c0303a" });
  for (const dx of [-0.3, -0.1, 0.25]) { E.cyl(0.05, 0.04, 0.13, E.mat("#b8262e", { transparent: true, opacity: 0.85 }), [1.4 + dx, 0.75, -1.85], { seg: 10 }); }
  E.cyl(0.14, 0.16, 0.22, E.mat("#d9dde6"), [1.7, 0.75, -2.0], { seg: 12 }); E.cyl(0.1, 0.13, 0.16, E.mat("#c9cdd6"), [1.7, 0.97, -2.0], { seg: 12 });
  // kartopu
  R.ball = E.sphere(0.11, E.mat("#ffffff"), [0, -5, 0]);
  // göl (akşam) + şişme bot
  R.water = S.water({ size: 70, y: -0.4, col: "#4f9ad8", z: -4 });
  R.boat = E.group(null, [0, -5, 0]);
  E.cyl(0.85, 0.85, 0.32, E.mat("#f6c64a"), [0, 0, 0], { parent: R.boat, seg: 20 });
  E.cyl(0.62, 0.62, 0.34, E.mat("#e8742c"), [0, 0.0, 0], { parent: R.boat, seg: 20 });
  E.cyl(0.6, 0.6, 0.2, E.mat("#2f5fb0"), [0, 0.15, 0], { parent: R.boat, seg: 20 });

  // ---- çatı (x = 200) ----
  E.box(16, 0.3, 11, E.mat("#ffffff", { map: T.tiles("#c9c3b8", "#b5ad9f", 10) }), [MX, -0.3, -3]);
  const rs = E.plane(15, 10, E.mat("#f6f8ff"), [MX, 0.01, -3.2], { rot: [-Math.PI / 2, 0, 0] }); rs.castShadow = false;
  E.box(16, 0.7, 0.25, E.mat("#d9c3a0", { map: T.brick("#d9c3a0") }), [MX, 0, -8.4]);
  E.box(0.25, 0.7, 11, E.mat("#d9c3a0", { map: T.brick("#d9c3a0") }), [MX - 7.9, 0, -3]);
  E.box(0.25, 0.7, 11, E.mat("#d9c3a0", { map: T.brick("#d9c3a0") }), [MX + 7.9, 0, -3]);
  E.box(0.8, 2.0, 0.8, E.mat("#a8604a", { map: T.brick("#a8604a") }), [MX - 3.4, 0, -5.5]);
  E.cyl(0.6, 0.6, 1.4, E.mat("#9aa3b2"), [MX + 3.8, 0.4, -5.6], { seg: 14 });
  for (const x of [3.3, 4.3]) E.box(0.08, 0.4, 0.08, E.mat("#5a5a62"), [MX + x, 0, -5.6]);
  E.cyl(0.03, 0.03, 2.6, E.mat("#5a5a62"), [MX - 5.2, 0, -6.4], { seg: 6 });
  for (const [y, w] of [[2.2, 1.2], [2.5, 0.9], [2.0, 1.5]]) E.box(w, 0.04, 0.04, E.mat("#5a5a62"), [MX - 5.2, y, -6.4]);
  const low = E.group(null, [0, -7, 0]); S.row(MX - 50, MX + 50, -26, { seed: 21, parent: low });
  S.mountains({ z: -150 }); S.clouds({ y: 26, z: -100, seed: 4 });
  for (const [x, y, z, s, sd] of [[-6, 15, -30, 2.2, 3], [7, 17, -34, 2.6, 5], [0.5, 19, -40, 3.0, 7]]) E.cloud(MX + x, y, z, s, sd);
  // bulut ısıtıcısı
  const mx = MX + 1.3, mz = -2.4;
  E.box(1.0, 1.1, 0.8, E.mat("#8f9fb2", { map: T.metal("#8f9fb2") }), [mx, 0, mz]);
  E.box(0.86, 0.3, 0.05, E.mat("#1d2a4a"), [mx, 0.62, mz + 0.41]);
  E.label(T.sign("BULUT ISITICI", { bg: "#e8322e", fg: "#ffffff", size: 110 }), 0.84, 0.2, [mx, 0.25, mz + 0.42]);
  E.cyl(0.08, 0.08, 0.9, E.mat("#5a5a62"), [mx, 1.1, mz], { seg: 8 });
  R.coil = E.cyl(0.45, 0.25, 0.35, E.mat("#e8742c"), [mx, 2.0, mz], { seg: 16 });
  R.coilOn = E.cyl(0.45, 0.25, 0.36, E.mat("#ff7a2a", { emissive: "#ff6a1a", glow: 1.6 }), [mx, 2.0, mz], { seg: 16 });
  R.beam = E.cyl(0.4, 0.15, 9, E.mat("#ffb36a", { emissive: "#ff8a3a", glow: 1.2, transparent: true, opacity: 0.35 }), [mx, 2.35, mz], { seg: 14 });
  R.beam.castShadow = false;
  // kablo + priz
  E.box(1.9, 0.03, 0.03, E.mat("#1d1622"), [mx - 1.0, 0.03, mz - 0.1]);
  E.box(0.3, 0.3, 0.1, E.mat("#f4f1ea"), [MX - 0.4, 0.4, -8.2]);
  R.plug = E.box(0.14, 0.12, 0.2, E.mat("#1d1622"), [MX - 0.4, 0.45, -8.05]);

  // ---- bilgi odası (x = -200), lila ----
  S.room({ x: RX, w: 9, d: 7, h: 4, wall: T.wallpaper("#e3d4f4", "#d2bfee", "diamond"), floor: T.planks("#b98a5a"), floorRep: 0.4, door: false, window: false });
  S.shelf(RX - 3.0, -3.25, { seed: 9 }); S.rug(RX, -1.4, 4, 2.6, "#6a4a8a"); S.hangLamp(RX, 4, -1.6, { i: 8, col: "#6a4a8a" });
  // termometre panosu
  E.box(2.4, 1.9, 0.06, E.mat("#ffffff"), [RX + 1.6, 1.3, -3.44]);
  E.box(2.55, 2.05, 0.04, E.mat("#6a4a8a"), [RX + 1.6, 1.23, -3.47]);
  E.cyl(0.08, 0.08, 1.4, E.mat("#e4e8f0"), [RX + 0.85, 1.5, -3.36], { seg: 10 });
  E.cyl(0.05, 0.05, 0.85, E.mat("#e8322e"), [RX + 0.85, 1.5, -3.32], { seg: 10 });
  E.sphere(0.15, E.mat("#e8322e"), [RX + 0.85, 1.48, -3.32]);
  E.label(T.sign("+3°C", { bg: "#ffffff", fg: "#e8322e", size: 160 }), 0.9, 0.4, [RX + 1.9, 2.55, -3.4]);
  E.label(T.sign("KAR YAĞAR!", { bg: "#ffffff", fg: "#2f5fb0", size: 110 }), 1.4, 0.3, [RX + 1.9, 1.55, -3.4]);
  for (let k = 0; k < 3; k++) E.box(0.5, 0.05, 0.03, E.mat("#5fc8f0"), [RX + 1.9, 2.05, -3.39], { rot: [0, 0, (k * Math.PI) / 3] });
  S.table(RX - 0.4, -2.9, { w: 1.4, d: 0.7, h: 0.9 });
  E.sphere(0.3, E.mat("#5fc8f0"), [RX - 0.4, 1.15, -2.9], { scale: [1, 1, 1] });
  E.box(0.25, 0.25, 0.25, E.mat("#e8c45a"), [RX - 0.4, 0.9, -2.9]);

  // ---- kar taneleri ----
  R.snow = [];
  const sm = E.mat("#fff6e6", { emissive: "#ffffff", glow: 0.4 });
  for (let i = 0; i < 80; i++) { const b = E.sphere(0.045, sm, [0, -50, 0], { seg: 6 }); b.castShadow = false; R.snow.push(b); }

  // ---- karakterler ----
  E.actor("tahsin", TAHSIN);
  E.actor("elif", ELIF); E.actor("muhtar", MUHTAR);
  E.actor("teyze1", TEYZE1); E.actor("teyze2", TEYZE2); E.actor("genc", GENC); E.actor("cocuk", COCUK);
}

const font = (s, w = 900) => `${w} ${s}px CizgiFont, Nunito, sans-serif`;
const ACC = "#5fc8f0";
const card = (lines, y0 = 300, chh = 520, acc = ACC) => (g, w, h) => {
  const k = w / 1080, x = 90 * k, y = y0 * k, cw = 900 * k, ch = chh * k;
  g.save(); g.fillStyle = "rgba(29,22,34,.9)"; g.beginPath(); g.roundRect(x, y, cw, ch, 36 * k); g.fill();
  g.fillStyle = acc; g.fillRect(x, y, cw, 14 * k);
  g.textAlign = "center"; g.textBaseline = "middle";
  for (const [t, size, col, dy] of lines) { g.font = font(size * k); g.fillStyle = col; g.fillText(t, x + cw / 2, y + dy * k); }
  g.restore();
};
const titleCard = (a) => (g, w, h) => { g.save(); g.globalAlpha = a; card([["YA KAR", 96, "#fbf5ea", 95], ["SICAK YAĞSAYDI?", 92, "#ffb36a", 200]], 210, 290)(g, w, h); g.restore(); };
const tag = (title, sub, col = ACC) => (g, w, h) => {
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

  // --- dünya (saf: her karede baştan kur) ---
  R.snow.forEach((b) => b.position.set(0, -50, 0));
  const snowing = (cx, cz, n = 80, sp = 0.01, wdt = 9) => {
    for (let i = 0; i < n; i++) {
      const u = (f * sp + i * 0.618) % 1, jx = ((i * 37) % 23) / 23 - 0.5, jz = ((i * 53) % 19) / 19 - 0.5;
      R.snow[i].position.set(cx + jx * wdt + 0.3 * Math.sin(f / 20 + i), 5 - u * 5.1, cz + jz * 5);
    }
  };
  // ısıtıcı: "kurdu" (128) ile açılır, "fişi çekti" (855) ile kapanır
  const heaterOn = f >= 128 && f < 855;
  R.coilOn.visible = heaterOn; R.coil.visible = !heaterOn;
  R.beam.visible = heaterOn; R.beam.scale.set(1, X.easeOut(X.span(f, 128, 140)) || 0.001, 1);
  R.plug.position.set(MX - 0.4 + (f >= 855 ? 0.5 : 0), f >= 855 ? 0.1 : 0.45, -8.05 + (f >= 855 ? 0.4 : 0));
  // kardan adamlar: 406'dan sonra erir, burun 505'te, kafa 536'da düşer, gölde kafalar yüzer
  const melt = X.span(f, 420, 640);
  R.sm.forEach((s, i) => {
    s.body.scale.set(1 + 0.06 * melt, 1 - 0.35 * melt, 1 + 0.06 * melt);
    const nf = 505 + i * 4, hf = 536 + i * 3;
    const nd = X.span(f, nf, nf + 8);
    s.nose.position.set(0, -1.52 * nd * nd + (nd > 0 ? 0.0 : 0), 0.2 + 0.15 * nd);
    s.nose.rotation.x = Math.PI / 2 + 1.2 * nd;
    const hd = X.span(f, hf, hf + 10);
    const headY = 1.52 * (1 - 0.35 * melt) - (1.52 * (1 - 0.35 * melt) - 0.2) * hd * hd;
    s.head.position.set(0.5 * hd * (i % 2 ? 1 : -1), Math.max(headY, f > 600 ? R.water.position.y + 0.05 : 0.2), 0.3 * hd);
    s.head.rotation.z = 1.4 * hd * (i % 2 ? -1 : 1);
  });
  // göl seviyesi
  R.water.position.y = -0.4 + 0.62 * X.smooth(X.span(f, 565, 625));
  const wy = R.water.position.y;
  // bot
  R.boat.position.set(0, -5, 0);
  // kartopu
  R.ball.position.set(0, -5, 0);
  const sweatFx = (i, f0) => { const s = R.sm[i]; FX.push({ kind: "sweat", pos: [s.x + 0.3, 1.6, s.z + 0.2], size: 0.3, t: ((f - f0 + i * 7) % 20) / 20 }); };

  switch (sh.name) {
    case "hook": {
      snowing(MX, -1.5, 60, 0.009);
      A.push({ id: "tahsin", pos: [MX + 0.1, 0, -2.0], st: st(1, { face: "wow", arms: "point", look: 0.7 }) });
      cam = E.camAt(f, [{ f: 0, ...shot("yakin", [MX + 0.6, 0, -2.1], { lookDy: 0.05, side: 0.2, scale: 1.5 }) }, { f: 52, ...shot("yakin", [MX + 0.65, 0, -2.1], { lookDy: 0.05, side: 0.25, scale: 1.5, push: 0.4 }) }]);
      dof = dof_("yakin", [MX + 0.4, 1.5, -2.1]);
      FX.push({ kind: "question", pos: [MX - 0.3, 2.45, -2.0], size: 0.4, t: t / 30 });
      overlay = titleCard(1 - X.span(f, 44, 52));
      break;
    }
    case "roof": {
      snowing(MX, -1.5, 80, 0.009, 12);
      const on = f >= 128;
      A.push({ id: "tahsin", pos: [MX - 0.4, 0, -2.0], st: st(2, { face: on ? "laugh" : "determined", arms: on ? "cheer" : "present", look: 0.6 }) });
      cam = E.camAt(f, [{ f: 53, ...shot("genis", [MX + 0.4, 0, -2.2], { side: -0.15, dy: 0.6, lookDy: 0.6 }) }, { f: 142, ...shot("genis", [MX + 0.4, 0, -2.2], { side: -0.08, dy: 0.6, lookDy: 0.9, push: 0.3 }) }]);
      dof = dof_("genis", [MX + 0.4, 1.2, -2.2]);
      if (on) FX.push({ kind: "sparkle", pos: [MX + 1.3, 2.4, -2.4], size: 0.6, t: ((f - 128) % 15) / 15 });
      flash = flashIn(129, 5) * 0.3;
      if (f < 120) overlay = tag("Tuhaf Tahsin", "çatıdaki mucit", "#e8742c");
      break;
    }
    case "snow1": {
      snowing(0, -1.5, 80, 0.008, 12);
      cam = E.camAt(f, [{ f: 143, ...shot("genis", [0.4, 0, -2.4], { dy: 1.0, lookDy: 0.8 }) }, { f: 177, ...shot("genis", [0.4, 0, -2.4], { dy: 1.0, lookDy: 0.8, push: 0.25 }) }]);
      dof = dof_("genis", [0.4, 1.2, -2.4]);
      break;
    }
    case "warm": {
      snowing(-1.0, -0.8, 80, 0.007, 5);
      A.push({ id: "tahsin", pos: [-1.0, 0, -0.9], st: st(3, { face: f < 200 ? "think" : "wow", arms: "reach", look: 0.4 }) });
      cam = E.camAt(f, [{ f: 178, ...shot("orta", [-0.8, 0, -1.0], { side: 0.2, lookDy: 0.15 }) }, { f: 236, ...shot("orta", [-0.8, 0, -1.0], { side: 0.12, lookDy: 0.15, push: 0.35 }) }]);
      if (f >= 205) FX.push({ kind: "hearts", pos: [-0.6, 2.3, -0.9], size: 0.35, t: ((f - 205) % 20) / 20 });
      FX.push({ kind: "lines", pos: [-0.5, 1.4, -0.7], size: 0.3, t: (t % 12) / 12 });
      dof = dof_("orta", [-0.8, 1.2, -1.0]);
      break;
    }
    case "crowd": {
      snowing(0, -1.0, 80, 0.008, 12);
      const walk = (x0, x1, seed) => ({ x: x0 + (x1 - x0) * X.smooth(X.span(f, 237, 289)), st: { legs: "walk", phase: (f / 18 + seed) % 1 } });
      const e = walk(-2.0, -1.3, 0.1), g_ = walk(2.0, 1.3, 0.4), t1 = walk(-2.9, -2.2, 0.7), t2 = walk(2.8, 2.1, 0.2);
      A.push({ id: "elif", pos: [e.x, 0, -0.4], st: st(4, { face: "laugh", arms: "cheer", ...e.st }) });
      A.push({ id: "genc", pos: [g_.x, 0, -0.2], st: st(5, { face: "happy", arms: "wave", ...g_.st }) });
      A.push({ id: "teyze1", pos: [t1.x, 0, -2.4], st: st(6, { face: "happy", arms: "hold", prop: { kind: "cup", hand: "r" }, ...t1.st }) });
      A.push({ id: "teyze2", pos: [t2.x, 0, -0.9], st: st(7, { face: "grin", arms: "hang", ...t2.st }) });
      A.push({ id: "tahsin", pos: [0.5, 0, -1.2], st: st(3, { face: "smug", arms: "hip", look: 0 }) });
      A.push({ id: "cocuk", pos: [-0.4, 0, 0.0], st: st(8, { face: "laugh", arms: "up", bob: 0.06 * Math.abs(Math.sin(f / 4)) }) });
      cam = E.camAt(f, [{ f: 237, ...shot("genis", [0.0, 0, -1.0], { side: 0.05, dy: 0.5 }) }, { f: 289, ...shot("genis", [0.0, 0, -1.0], { side: 0.1, dy: 0.5, push: 0.3 }) }]);
      dof = dof_("genis", [0.3, 1.2, -1.6]);
      break;
    }
    case "elif": {
      snowing(0.2, -1.0, 80, 0.008, 7);
      const p = X.span(f, 300, 322);
      if (p > 0 && p < 1) R.ball.position.set(-0.7 + 1.7 * p, 1.4 + 1.2 * Math.sin(Math.PI * p), -1.0);
      const hit = f >= 322;
      A.push({ id: "elif", pos: [-0.9, 0, -1.0], st: st(4, { face: "laugh", arms: f < 300 ? "up" : "point", look: 0.6 }) });
      A.push({ id: "genc", pos: [1.1, 0, -1.4], st: st(5, { face: hit ? "laugh" : "happy", arms: hit ? "up" : "hang", look: -0.6, tilt: hit ? 6 : 0 }) });
      if (hit && f < 336) FX.push({ kind: "puff", pos: [1.0, 1.6, -1.3], size: 0.5, t: (f - 322) / 14 });
      cam = E.camAt(f, [{ f: 290, ...shot("orta", [0.1, 0, -1.2], { side: -0.08 }) }, { f: 344, ...shot("orta", [0.1, 0, -1.2], { side: -0.02, push: 0.3 }) }]);
      if (f < 336) overlay = tag("Elif", "montsuz kartopu ustası", "#f48fb1");
      dof = dof_("orta", [0.1, 1.2, -1.2]);
      break;
    }
    case "tea": {
      snowing(1.4, -1.2, 80, 0.008, 7);
      A.push({ id: "teyze1", pos: [0.5, 0, -1.6], st: st(6, { face: "happy", arms: "hold", prop: { kind: "cup", hand: "r" }, look: 0.6 }) });
      A.push({ id: "teyze2", pos: [2.4, 0, -1.7], st: st(7, { face: f > 370 ? "laugh" : "happy", arms: "hold", prop: { kind: "cup", hand: "l" }, look: -0.6 }) });
      FX.push({ kind: "lines", pos: [1.4, 1.2, -1.7], size: 0.3, t: (t % 14) / 14 });
      cam = E.camAt(f, [{ f: 345, ...shot("orta", [1.4, 0, -1.8], { side: 0.18 }) }, { f: 405, ...shot("orta", [1.4, 0, -1.8], { side: 0.1, push: 0.35 }) }]);
      dof = dof_("orta", [1.4, 1.2, -1.8]);
      break;
    }
    case "sweat": {
      snowing(0, -2.0, 80, 0.008, 9);
      for (let i = 0; i < 3; i++) if (f >= 425) sweatFx(i, 425);
      A.push({ id: "elif", pos: [0.9, 0, -1.2], st: st(4, { face: f < 440 ? "happy" : "wow", arms: f < 440 ? "hang" : "up", look: -0.6 }) });
      cam = E.camAt(f, [{ f: 406, ...shot("orta", [0.2, 0, -2.4], { side: 0.1, scale: 1.25 }) }, { f: 476, ...shot("orta", [0.2, 0, -2.4], { side: 0.18, scale: 1.25, push: 0.3 }) }]);
      dof = dof_("orta", [0.2, 1.2, -2.6]);
      break;
    }
    case "carrot": {
      sweatFx(0, 477);
      A.push({ id: "elif", pos: [-0.6, 0, -1.6], st: st(4, { face: f < 505 ? "wow" : "shock", arms: f < 505 ? "hang" : "up", look: -0.5 }) });
      cam = E.camAt(f, [{ f: 477, ...shot("orta", [-1.6, 0, -2.4], { side: -0.2, lookDy: 0.1 }) }, { f: 527, ...shot("orta", [-1.6, 0, -2.4], { side: -0.15, lookDy: 0.1, push: 0.45 }) }]);
      if (f >= 512) FX.push({ kind: "exclaim", pos: [-0.6, 2.2, -1.6], size: 0.4, t: X.span(f, 512, 522) });
      dof = dof_("orta", [-1.8, 1.2, -2.6]);
      break;
    }
    case "heads": {
      A.push({ id: "elif", pos: [0.3, 0, -1.5], st: st(4, { face: "shock", arms: "facepalm", look: -0.4 }) });
      A.push({ id: "tahsin", pos: [1.6, 0, -1.4], st: st(9, { face: "nervous", arms: "shrug", sweat: true, look: -0.6 }) });
      const sk = E.shake(f, 538, 0.06, 10);
      const c = shot("orta", [0.0, 0, -2.3], { side: 0.05, scale: 1.2 });
      cam = { ...c, pos: [c.pos[0] + sk[0], c.pos[1] + sk[1], c.pos[2]] };
      if (f >= 540) FX.push({ kind: "dust", pos: [-2.0, 0.3, -2.4], size: 0.5, t: X.span(f, 540, 556) }, { kind: "dust", pos: [2.4, 0.3, -2.8], size: 0.5, t: X.span(f, 542, 558) });
      dof = dof_("orta", [0.0, 1.2, -2.3]);
      break;
    }
    case "lake": {
      light = ["day", "golden", X.span(f, 560, 600)];
      A.push({ id: "teyze1", pos: [-1.5, 0, -1.8], st: st(6, { face: "shock", arms: "up", look: 0.5 }) });
      A.push({ id: "genc", pos: [1.7, 0, -1.4], st: st(5, { face: "wow", arms: "hip", look: -0.5 }) });
      A.push({ id: "tahsin", pos: [0.4, 0, -0.8], st: st(9, { face: "nervous", arms: "hang", sweat: true, look: 0 }) });
      cam = E.camAt(f, [{ f: 560, ...shot("genis", [0.3, 0, -1.6], { side: -0.1, dy: 1.6, lookDy: 0.1 }) }, { f: 634, ...shot("genis", [0.3, 0, -1.6], { side: -0.18, dy: 1.6, lookDy: 0.1, push: 0.25 }) }]);
      if (f > 600) FX.push({ kind: "sweat", pos: [0.7, 2.1, -0.8], size: 0.3, t: ((f - 600) % 18) / 18 });
      dof = dof_("genis", [0.3, 1.2, -1.6]);
      break;
    }
    case "boat": {
      light = "golden";
      const bob = 0.05 * Math.sin(f / 7), bx = -1.4 + 1.8 * X.smooth(X.span(f, 635, 703));
      R.boat.position.set(bx, wy + 0.1 + bob, -1.4); R.boat.rotation.z = 0.06 * Math.sin(f / 9);
      A.push({ id: "elif", pos: [bx - 0.3, wy + 0.18 + bob, -1.3], st: st(4, { face: "laugh", arms: "cheer", legs: "sit", look: 0.4 }) });
      A.push({ id: "cocuk", pos: [bx + 0.35, wy + 0.18 + bob, -1.45], st: st(8, { face: "laugh", arms: "wave", legs: "sit", look: -0.3 }) });
      cam = E.camAt(f, [{ f: 635, ...shot("orta", [-0.6, 0, -1.4], { side: 0.15 }) }, { f: 703, ...shot("orta", [0.3, 0, -1.4], { side: 0.08, push: 0.3 }) }]);
      if (f >= 680) FX.push({ kind: "stars", pos: [bx, 2.0, -1.4], size: 0.4, t: ((f - 680) % 20) / 20 });
      dof = dof_("orta", [0, 1.0, -1.4]);
      break;
    }
    case "muhtar1": {
      light = "golden";
      const mxp = -1.2 + 2.6 * X.smooth(X.span(f, 704, 760));
      A.push({ id: "muhtar", pos: [mxp, 0, -0.6], st: st(10, { face: "angry", arms: "hang", legs: "walk", phase: (f / 16) % 1, look: 0.6 }) });
      cam = E.camAt(f, [{ f: 704, ...shot("genis", [-0.2, 0, -1.4], { side: -0.1, dy: 0.4 }) }, { f: 759, ...shot("genis", [0.8, 0, -1.4], { side: -0.05, dy: 0.4, push: 0.25 }) }]);
      FX.push({ kind: "anger", pos: [mxp + 0.3, 2.3, -0.6], size: 0.35, t: (t % 20) / 20 });
      if (f < 755) overlay = tag("Muhtar Cemil Bey", "lastik çizmeli", "#3f8a4a");
      dof = dof_("genis", [0.5, 1.2, -1.4]);
      break;
    }
    case "muhtar2": {
      light = "golden";
      A.push({ id: "muhtar", pos: [4.4, 0, -4.6], st: st(10, { face: "angry", arms: f < 798 ? "hip" : "cross", look: 0, tilt: f >= 798 ? -4 : 0 }) });
      cam = E.camAt(f, [{ f: 760, ...shot("orta", [4.6, 0, -4.9], { side: -0.25, lookDy: 0.4 }) }, { f: 816, ...shot("orta", [4.6, 0, -4.9], { side: -0.2, lookDy: 0.4, push: 0.35 }) }]);
      if (f >= 798) FX.push({ kind: "anger", pos: [4.7, 2.4, -4.6], size: 0.45, t: ((f - 798) % 16) / 16 });
      dof = dof_("orta", [4.6, 1.3, -4.9]);
      break;
    }
    case "plug": {
      light = "golden";
      const pulled = f >= 855;
      A.push({ id: "tahsin", pos: [MX - 0.4, 0, -6.6], st: st(11, { face: pulled ? "nervous" : "scared", arms: pulled ? "up" : "reach", lean: pulled ? -0.2 : 0.3, sweat: true, look: -0.3 }) });
      cam = E.camAt(f, [{ f: 817, ...shot("orta", [MX - 0.2, 0, -6.8], { side: -0.3, lookDy: 0.1 }) }, { f: 870, ...shot("orta", [MX - 0.2, 0, -6.8], { side: -0.24, lookDy: 0.1, push: 0.35 }) }]);
      if (pulled && f < 870) FX.push({ kind: "burst", pos: [MX - 0.2, 0.8, -7.6], size: 0.4, t: (f - 855) / 15, opt: { text: "ÇAT!", size: 80 } });
      flash = flashIn(856, 4) * 0.25;
      dof = dof_("orta", [MX, 1.2, -6.8]);
      break;
    }
    case "late": {
      light = "golden";
      R.boat.position.set(-1.2, wy + 0.1 + 0.05 * Math.sin(f / 7), -0.2);
      A.push({ id: "elif", pos: [-1.5, wy + 0.18, -0.1], st: st(4, { face: "happy", arms: "wave", legs: "sit" }) });
      A.push({ id: "cocuk", pos: [-0.85, wy + 0.18, -0.25], st: st(8, { face: "laugh", arms: "cheer", legs: "sit" }) });
      A.push({ id: "muhtar", pos: [1.6, 0, -3.4], st: st(10, { face: "angry", arms: "cross" }) });
      A.push({ id: "teyze2", pos: [0.5, 0, -2.6], st: st(7, { face: "sad", arms: "hang" }) });
      cam = E.camAt(f, [{ f: 871, ...shot("genis", [0.2, 0, -1.6], { side: 0.08, dy: 1.4, lookDy: 0.2 }) }, { f: 914, ...shot("genis", [0.2, 0, -1.6], { side: 0.12, dy: 1.4, lookDy: 0.2, push: 0.2 }) }]);
      dof = dof_("genis", [0.6, 1.2, -2.0]);
      break;
    }
    case "fact": case "fact2": {
      light = "interior";
      const two = sh.name === "fact2";
      A.push({ id: "tahsin", pos: [RX - 0.6, 0, -1.3], st: st(20, { face: "happy", arms: "present", prop: { kind: "magnifier", hand: "l" }, look: 0.6 }) });
      cam = two ? E.camAt(f, [{ f: 975, ...shot("orta", [RX - 0.1, 0, -1.8], { side: -0.2, lookDy: 0.6 }) }, { f: 1033, ...shot("orta", [RX - 0.1, 0, -1.8], { side: -0.15, lookDy: 0.6, push: 0.3 }) }])
        : E.camAt(f, [{ f: 915, ...shot("genis", [RX + 0.4, 0, -1.5], { side: 0.12, lookDy: 0.7, scale: 0.8 }) }, { f: 974, ...shot("genis", [RX + 0.4, 0, -1.5], { side: 0.18, lookDy: 0.7, scale: 0.75 }) }]);
      const show = X.span(f, 918, 932);
      if (show > 0) overlay = (g, w, h) => { g.save(); g.globalAlpha = show; card([["GERÇEKTE", 54, ACC, 80], ["kar, hava", 74, "#fbf5ea", 185], ["sıfırın birkaç", 74, "#fbf5ea", 275], ["derece üstündeyken", 62, ACC, 365], ["bile yağabilir", 62, ACC, 445]])(g, w, h); g.restore(); };
      dof = dof_(two ? "orta" : "genis", [RX + 0.4, 1.2, -1.5]);
      break;
    }
    case "end": {
      light = "golden";
      A.push({ id: "tahsin", pos: [0.3, 0, -1.2], st: st(21, { face: "nervous", arms: "shrug", sweat: true, look: 0 }) });
      A.push({ id: "muhtar", pos: [1.4, 0, -2.6], st: st(10, { face: "angry", arms: "cross", look: -0.6 }) });
      cam = E.camAt(f, [{ f: 1034, ...shot("orta", [0.5, 0, -1.2], { lookDy: 0.35 }) }, { f: 1083, ...shot("orta", [0.4, 0, -1.2], { lookDy: 0.4, push: 0.9 }) }]);
      FX.push({ kind: "question", pos: [0.8, 2.7, -1.2], size: 0.55, t: t / 30 });
      const a = X.span(f, 1036, 1046);
      overlay = (g, w, h) => { g.save(); g.globalAlpha = a; card([["Peki sen olsan", 80, "#fbf5ea", 95], ["ne yapardın?", 92, ACC, 200]], 210, 290)(g, w, h); g.restore(); };
      dof = dof_("orta", [0.4, 1.5, -1.2]);
      break;
    }
    case "yarin": {
      light = "interior";
      const jump = 0.12 * Math.abs(Math.sin(f / 6));
      A.push({ id: "tahsin", pos: [RX + 0.2, jump, -1.4], st: st(22, { face: f < 1100 ? "wow" : "laugh", arms: f < 1130 ? "wave" : "cheer", look: 0 }) });
      cam = E.camAt(f, [{ f: 1084, ...shot("orta", [RX + 0.2, 0, -1.4], { lookDy: 1.0 }) }, { f: END, ...shot("orta", [RX + 0.2, 0, -1.4], { lookDy: 1.0, push: 0.35 }) }]);
      FX.push({ kind: "stars", pos: [RX + 0.7, 2.6, -1.4], size: 0.45, t: (t % 24) / 24 });
      const a = X.span(f, 1084, 1092), b = X.span(f, 1100, 1110), c = X.span(f, 1136, 1146);
      overlay = (g, w, h) => {
        const k = w / 1080; g.save(); g.globalAlpha = a;
        card([], 180, 560, "#e8742c")(g, w, h);
        g.textAlign = "center"; g.textBaseline = "middle";
        g.font = font(150 * k); g.fillStyle = "#ffb36a"; g.fillText("YARIN", w / 2, (180 + 130) * k);
        g.globalAlpha = a * b; g.font = font(80 * k); g.fillStyle = "#fbf5ea"; g.fillText("Ya hiç", w / 2, (180 + 270) * k);
        g.fillText("acıkmasaydık?", w / 2, (180 + 360) * k);
        g.globalAlpha = a * c; g.font = font(50 * k, 800); g.fillStyle = ACC; g.fillText("Kaçırmamak için takip et!", w / 2, (180 + 480) * k);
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
