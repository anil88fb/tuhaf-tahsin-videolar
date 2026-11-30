// Tuhaf Tahsin #11 · burun klipsi (HAPŞU-PORT) çizimi: drawChar'ın üstüne burna kırmızı klips çizer.
// spec'e draw: drawClip ver; st.clip = 1 iken klips görünür. st.glow (0..1) klipsin ışığını yakar.
import { drawChar, INK } from "./engine/cast.js";

export function drawClip(g, spec, st = {}) {
  drawChar(g, spec, st);
  if (!st.clip) return;
  const build = spec.build || "adult", kid = build === "kid", stout = build === "stout";
  const sole = 975, legLen = kid ? 230 : 330, torsoH = kid ? 170 : stout ? 230 : 215;
  const headA = kid ? 142 : 156, headB = kid ? 134 : 144;
  const legs = st.legs || "stand", ph = (st.phase || 0) * Math.PI * 2;
  const bob = legs === "walk" ? 10 * Math.abs(Math.sin(ph)) : legs === "run" ? 22 * Math.abs(Math.sin(ph)) : 0;
  const hipY = (legs === "sit" ? sole - 150 : sole - legLen) - bob + (st.bob || 0);
  const cx = 300, top = hipY - torsoH, hc = top - headB + 26, uu = headA / 50;
  const tilt = ((st.tilt || 0) * Math.PI) / 180, hTilt = ((st.headTilt || 0) * Math.PI) / 180 + tilt * 0.3;
  const look = st.look ?? 0;
  g.save();
  g.translate(cx, sole); g.rotate(tilt * 0.35); g.translate(-cx, -sole);
  g.translate(cx, top + 10); g.rotate(hTilt); g.translate(-cx, -(top + 10));
  const nx = cx + look * 4 * uu, ny = hc + 19 * uu, w = 15 * uu, h = 7 * uu;
  g.lineJoin = "round"; g.lineWidth = 2.2 * uu; g.strokeStyle = INK;
  g.fillStyle = "#e8322e"; g.beginPath(); g.roundRect(nx - w / 2, ny - h / 2, w, h, h / 2); g.fill(); g.stroke();
  g.fillStyle = "#b8b8c4"; g.beginPath(); g.roundRect(nx - w / 2 - 2 * uu, ny - h / 2 - 1 * uu, 4 * uu, h + 2 * uu, uu); g.fill(); g.stroke();
  g.beginPath(); g.roundRect(nx + w / 2 - 2 * uu, ny - h / 2 - 1 * uu, 4 * uu, h + 2 * uu, uu); g.fill(); g.stroke();
  const gl = st.glow || 0;
  g.fillStyle = gl > 0 ? `rgba(120,240,255,${0.5 + 0.5 * gl})` : "#5ad0e8";
  g.beginPath(); g.arc(nx, ny, 2.2 * uu, 0, Math.PI * 2); g.fill(); g.lineWidth = 1.4 * uu; g.stroke();
  if (gl > 0) { g.fillStyle = `rgba(160,250,255,${0.35 * gl})`; g.beginPath(); g.arc(nx, ny, 7 * uu * (0.6 + gl), 0, Math.PI * 2); g.fill(); }
  g.restore();
}
