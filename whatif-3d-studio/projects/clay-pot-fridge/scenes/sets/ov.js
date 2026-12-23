// overlay graphics for this Short (our own look: rounded Fredoka pills, coral = problem, teal = it works, cream = note)
import { E, ease, clamp, prog, rr, FONTS, alpha } from '/engine/core.js';
const K = { note: ['#fff6e6', '#23413a', '#c0663b'], bad: ['#ff6a55', '#ffffff', '#ffffff'], good: ['#1fa57a', '#ffffff', '#ffffff'] };
export function pill(g, t, str, o = {}) {
  const at = o.at ?? 0.15; if (at == null || t < at) return; const out = o.out ?? 1e9; if (t > out + 0.25) return;
  const k = ease.outBack(clamp((t - at) / 0.28)), ko = 1 - ease.in(clamp((t - out) / 0.25)); const [bg, fg, ic] = K[o.kind || 'note'];
  const size = o.size || 64; g.save(); g.font = `700 ${size}px "${FONTS.title}"`; const tw = g.measureText(str).width;
  const icon = o.kind === 'bad' || o.kind === 'good' || o.dot !== false; const pw = tw + size * (icon ? 1.55 : 0.9), ph = size * 1.5;
  const x = clamp(o.x ?? E.W / 2, pw / 2 + 40, E.W - pw / 2 - 40), y = o.y ?? E.H * 0.24; g.translate(x, y); g.rotate((o.rot ?? -2.5) * Math.PI / 180); g.scale(k * ko, k * ko); g.globalAlpha = clamp(ko);
  g.shadowColor = 'rgba(40,20,10,.35)'; g.shadowBlur = 24; g.shadowOffsetY = 8; g.fillStyle = bg; rr(g, -pw / 2, -ph / 2, pw, ph, ph / 2); g.fill(); g.shadowColor = 'transparent';
  let tx = -pw / 2 + size * 0.45;
  if (icon) { const cx = -pw / 2 + size * 0.62; g.lineWidth = size * 0.11; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = ic; g.fillStyle = ic;
    if (o.kind === 'good') { g.beginPath(); g.moveTo(cx - size * 0.2, 0); g.lineTo(cx - size * 0.05, size * 0.16); g.lineTo(cx + size * 0.22, -size * 0.18); g.stroke(); }
    else if (o.kind === 'bad') { g.fillRect(cx - size * 0.05, -size * 0.26, size * 0.1, size * 0.32); g.beginPath(); g.arc(cx, size * 0.2, size * 0.065, 0, 7); g.fill(); }
    else { g.beginPath(); g.arc(cx, 0, size * 0.13, 0, 7); g.fill(); }
    tx = -pw / 2 + size * 1.05; }
  g.fillStyle = fg; g.textBaseline = 'middle'; g.fillText(str, tx, size * 0.04); g.restore();
}
export function arrow(g, t, a, b, o = {}) {
  const at = o.at ?? 0, k = ease.out(clamp((t - at) / (o.dur ?? 0.5))); if (k <= 0) return; const col = o.col || '#ffffff', w = o.w || 14;
  const x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k; g.save(); g.globalAlpha = o.alpha ?? 1; g.strokeStyle = col; g.fillStyle = col; g.lineWidth = w; g.lineCap = 'round';
  g.shadowColor = 'rgba(0,0,0,.25)'; g.shadowBlur = 10; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(x, y); g.stroke();
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), hs = w * 2.6; g.beginPath(); g.moveTo(x + Math.cos(ang) * hs * 0.6, y + Math.sin(ang) * hs * 0.6);
  g.lineTo(x + Math.cos(ang + 2.5) * hs, y + Math.sin(ang + 2.5) * hs); g.lineTo(x + Math.cos(ang - 2.5) * hs, y + Math.sin(ang - 2.5) * hs); g.fill(); g.restore();
}
export function heat(g, t, x, y, w, o = {}) { g.save(); g.strokeStyle = alpha(o.col || '#fff3c8', o.a ?? 0.55); g.lineWidth = 6; g.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const yy = y - ((t * 120 + i * 70) % 280); g.globalAlpha = Math.sin(((t * 120 + i * 70) % 280) / 280 * Math.PI); g.beginPath();
    for (let s = 0; s <= 20; s++) { const xx = x - w / 2 + w * s / 20; const v = yy + Math.sin(s * 0.9 + t * 6 + i) * 9; s ? g.lineTo(xx, v) : g.moveTo(xx, v); } g.stroke(); } g.restore(); }
export function breeze(g, t, y0, o = {}) { g.save(); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 7; g.lineCap = 'round';
  for (let i = 0; i < (o.n || 5); i++) { const ph = ((t * (o.speed || 0.6) + i * 0.23) % 1), x = -200 + ph * (E.W + 400), y = y0 + i * 70 + Math.sin(i * 3.1) * 40, L = 220;
    g.globalAlpha = Math.sin(ph * Math.PI) * 0.9; g.beginPath(); for (let s = 0; s <= 12; s++) { const xx = x + L * s / 12, yy = y + Math.sin(s * 0.6 + t * 5 + i) * 10; s ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } g.restore(); }
export function bigWords(g, t, words, times, o = {}) { g.save(); const size = o.size || 150; g.font = `700 ${size}px "${FONTS.title}"`; g.textAlign = 'center'; g.textBaseline = 'middle';
  words.forEach((w, i) => { const at = times[i] ?? (0.2 + i * 0.3); if (t < at) return; const k = ease.outBack(clamp((t - at) / 0.3)); g.save(); g.translate(E.W / 2, (o.y || E.H * 0.3) + i * size * 1.1); g.scale(k, k);
    g.lineWidth = size * 0.14; g.strokeStyle = o.stroke || '#23413a'; g.lineJoin = 'round'; g.strokeText(w, 0, 0); g.fillStyle = (o.hi || []).includes(i) ? (o.hiCol || '#ffd25a') : '#ffffff'; g.fillText(w, 0, 0); g.restore(); }); g.restore(); }
export function chip(g, t, str, o = {}) { if (t < (o.at ?? 0)) return; const k = ease.out(clamp((t - (o.at ?? 0)) / 0.25)); g.save(); g.globalAlpha = k; g.font = `700 ${o.size || 46}px "${FONTS.title}"`;
  const tw = g.measureText(str).width, x = o.x ?? 90, y = o.y ?? 330; g.fillStyle = 'rgba(35,65,58,.88)'; rr(g, x, y - 38, tw + 60, 76, 20); g.fill(); g.fillStyle = '#ffe9b8'; g.textBaseline = 'middle'; g.fillText(str, x + 30, y + 2); g.restore(); }
export function droplets(g, t, o = {}) { g.save(); let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < (o.n || 140); i++) { const x = (r() * E.W + t * 18 * (r() - 0.5)) % E.W, y = (r() * E.H - t * 10 * r() + E.H) % E.H, rad = 2 + r() * 5;
    g.fillStyle = `rgba(235,242,248,${(o.a ?? 0.5) * (0.4 + r() * 0.6)})`; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill(); } g.restore(); }
