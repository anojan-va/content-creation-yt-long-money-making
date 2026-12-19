// skit.js — Wrong Number ep 1: night-shift hospital corridor, texts from her own number, a knock at the door.
import { E } from '/engine/core.js';
import { skit } from '/library/templates/skit.js';
import { hospitalCorridor } from '/library/sets/hospitalCorridor.js';
import { MAYA, HALE } from '../cast.js';

// phone notification card (screen space), a = 0..1 appear
function message(g, text, a, y = 300) {
  if (a <= 0) return;
  const W = E.W * 0.82, X = (E.W - W) / 2, Y = y - (1 - a) * 60, H = 190;
  g.save(); g.globalAlpha = Math.min(1, a * 1.4);
  g.fillStyle = 'rgba(16,18,26,0.94)'; g.strokeStyle = '#000'; g.lineWidth = 8;
  g.beginPath(); g.roundRect(X, Y, W, H, 34); g.fill(); g.stroke();
  g.fillStyle = '#5ac8c8'; g.beginPath(); g.roundRect(X + 30, Y + 34, 64, 64, 16); g.fill();
  g.fillStyle = '#10121a'; g.font = '900 40px Nunito'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('M', X + 62, Y + 67);
  g.textAlign = 'left'; g.fillStyle = '#9aa3b5'; g.font = '800 30px Nunito'; g.fillText('MAYA (this phone) · now', X + 120, Y + 50);
  g.fillStyle = '#ffffff'; g.font = '900 46px Nunito'; g.fillText(text, X + 120, Y + 112);
  g.restore();
}
function knock(g, x, y, t0, t) {
  for (const [k, dt] of [[0, 0], [1, 0.32]]) {
    const u = t - t0 - dt; if (u < 0 || u > 0.9) continue;
    g.save(); g.globalAlpha = 1 - u / 0.9; g.translate(x + k * 60, y - k * 70 - u * 40); g.rotate(-0.12 + k * 0.2);
    g.font = '900 78px Nunito'; g.textAlign = 'center'; g.lineWidth = 12; g.strokeStyle = '#000'; g.strokeText('KNOCK', 0, 0); g.fillStyle = '#ffd23f'; g.fillText('KNOCK', 0, 0); g.restore();
  }
}
const ramp = (t, a, d = 0.25) => Math.max(0, Math.min(1, (t - a) / d));

skit({
  cast: { A: MAYA, B: HALE },
  acting: { B: { hide: true } },
  stage: { A: () => ({ x: E.W / 2 - 240, y: E.H * 0.78, s: 1.45, facing: 1 }), B: () => ({ x: E.W / 2, y: E.H * 0.78, s: 1.4 }) },
  wide: { z: 1.0, x: 0, y: 0 },
  scene(g, t, cam, P, info) {
    const r = hospitalCorridor(g, t, cam, { signs: ['ICU', 'ROOM 13', 'LAB'] });
    // light under the middle door (someone behind it)
    if (info.doorLight) { g.save(); g.globalAlpha = 0.85; const grd = g.createRadialGradient(E.W / 2, r.GY, 10, E.W / 2, r.GY, 260); grd.addColorStop(0, '#ffcf6b'); grd.addColorStop(1, 'rgba(255,207,107,0)'); g.fillStyle = grd; g.fillRect(E.W / 2 - 300, r.GY - 40, 600, 160); g.restore(); }
    P.draw(g, 'A');
    // night shift: cool, dark grade over the bright set
    g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#4a5a8c'; g.fillRect(0, 0, E.W, E.H); g.restore();
    g.save(); const v = g.createRadialGradient(E.W / 2, E.H * 0.45, E.H * 0.2, E.W / 2, E.H * 0.45, E.H * 0.75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.6)'); g.fillStyle = v; g.fillRect(0, 0, E.W, E.H); g.restore();
    if (info.knockAt !== undefined) knock(g, E.W / 2 + 150, E.H * 0.5, info.knockAt, t);
    if (info.msg) message(g, info.msg, ramp(t, info.msgAt ?? 0));
    if (info.tbc !== undefined && t > info.tbc) { const a = ramp(t, info.tbc, 0.4); g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillRect(0, E.H * 0.36, E.W, 230); g.fillStyle = '#ffd23f'; g.font = '900 84px Nunito'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TO BE CONTINUED…', E.W / 2, E.H * 0.36 + 80); g.fillStyle = '#fff'; g.font = '800 42px Nunito'; g.fillText('WRONG NUMBER · EPISODE 2', E.W / 2, E.H * 0.36 + 165); g.restore(); }
    return r;
  },
});
