// shots/02_closet.js — act 2 and 3: the second knock, the call, dawn, the handprints (s10–s26).
import { E, V, registerShot, mood, layer, blurLayer, veil, ease, prog, key, clamp, lerp, shake, wordTime, circle, rr, seg, glow, alpha, shade, mix, text, backdrop, linGrad } from '/engine/core.js';
import { drawFigure, POSES, breathe, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { bedroom, entry, exterior, section, closetDoor, handprint, phone } from '../sets/apartment.js';
import { inBed, rimMoon } from './01_night.js';
import { ME } from '../cast.js';

const local = (word, info) => { const w = wordTime(word, info.shot.start); return w == null ? 1e9 : w - info.shot.start; };
const knockK = (t, ks) => Math.max(...ks.map(a => Math.max(0, 1 - Math.abs(t - a) * 7)));

// s10 — the knocks again, but the front door does NOT move; the light under it dims
registerShot('s10', { draw(g, t, info) {
  const p = ease.inOut(t / info.dur), cam = { z: 1.1 + 0.06 * p, x: 30 * p, y: -40, r: 0.012 * p };
  entry(g, t, cam, { light: lerp(1, 0.55, p) });
  veil(g, '#02030a', 0.2 + 0.15 * p);
}});

// s11 — slow push on the closet door
registerShot('s11', { draw(g, t, info) {
  const p = ease.inOut(t / info.dur), tk = local('inside', info), k = knockK(t, [tk, tk + 0.32, tk + 0.64]) * 0.6;
  const sh = shake(t, 3 * k), cam = { z: 1.35 + 0.25 * p, x: 600 + 20 * p + sh[0], y: -170 + sh[1] };
  bedroom(g, t, cam, { gap: 0.035 + 0.004 * k });
  veil(g, '#02030a', 0.12);
  FX.dust(g, t, { count: 30, color: '#c8d2ff', a: 0.2 });
}});

// s12 — macro on the gap that never quite shuts; it drifts a few millimetres
registerShot('s12', { draw(g, t, info) {
  const p = ease.inOut(t / info.dur), M = mood('night'), gap = 0.04 + 0.012 * ease.inOut(prog(t, 0.8, 2.4));
  layer(g, { z: 3.0 + 0.25 * p, x: 440 + 10 * p, y: -20 }, 1, g => { backdrop(g, ['#141832', '#1c2040']); closetDoor(g, E.W / 2 + 430, E.H * 0.8, { gap, M }); g.save(); g.globalCompositeOperation='lighter'; g.fillStyle = alpha(M.key, 0.12); g.fillRect(E.W / 2 + 380, E.H * 0.45, 400, 70); g.restore(); });
  glow(g, E.W * 0.15, E.H * 0.4, 600, M.key, 0.1);
  FX.dust(g, t, { count: 20, color: '#c8d2ff', a: 0.25 });
}});

// s13 — frozen. big face, scared, not breathing (no blink, slow creep in)
registerShot('s13', { draw(g, t, info) {
  blurLayer(g, 14, g => bedroom(g, t, { z: 1.5, x: 500, y: -120 }), null);
  veil(g, '#03040c', 0.55);
  layer(g, { z: 1 + 0.06 * ease.inOut(t / info.dur) }, 1, g => bigFace(g, E.W / 2 - 160, E.H * 0.56, 330, { outfit: ME, expr: 'scared', look: [0.7, 0], rimColor: mood('night').rim, rimSide: 1 }));
}});

// s14 / s16 — the phone
function phoneShot(g, t, info, st) {
  const M = mood('night'), p = ease.inOut(t / info.dur);
  blurLayer(g, 12, g => bedroom(g, t, { z: 1.3, x: -120, y: 30 }), null);
  veil(g, '#02030a', 0.55);
  layer(g, { z: 1.0 + 0.06 * p, y: 10 - 20 * p }, 1, g => {
    phone(g, E.W / 2, E.H * 0.5, 300, 560, st(t), t);
  });
}
const S_INK = () => '#06070e';
registerShot('s14', { draw(g, t, info) { phoneShot(g, t, info, () => ({ label: 'Mrs. Ortiz', sub: '3rd floor · calling…' })); } });
registerShot('s16', { draw(g, t, info) {
  const tr = local('ring', info) - 0.3;
  phoneShot(g, t, info, (t) => t < tr ? { label: 'Mrs. Ortiz', sub: 'calling…' } : { label: 'Mrs. Ortiz', sub: '00:0' + Math.min(9, Math.floor(t - tr) + 1), accent: '#7ee08a', only: -1 });
}});

// s15 — cross-section: our room above, her TV flickering below, light through the floorboards
registerShot('s15', { draw(g, t, info) {
  const p = ease.inOut(t / info.dur), cam = { z: 1.06 - 0.06 * p, x: -40 + 80 * p };
  const { GY, M } = section(g, t, cam);
  layer(g, cam, 1, g => {
    FX.bed(g, { x: E.W / 2 - 560, y: GY, w: 430, color: '#2c3360', frame: '#141628', pillow: '#a8b0d8' });
    drawFigure(g, { x: E.W / 2 - 90, y: GY, s: 1.15, facing: 1, pose: breathe({ ...POSES.sit, hF: [28, -166], eF: [20, -138] }, t), outfit: ME, expr: 'nervous', rim: { color: '#9fb8ff', dir: [0.4, 1], w: 4 }, shadow: false });
  });
}});

// s17 — big face with the phone at the ear; whisper rings; music drops before "Don't open it"
registerShot('s17', { draw(g, t, info) {
  const tw = local('whispered', info), td = local("don't", info);
  backdrop(g, ['#03040a', '#080a18']);
  glow(g, E.W * 0.68, E.H * 0.5, 520, '#7fa8ff', 0.2);
  const z = 1 + 0.05 * ease.inOut(t / info.dur) + 0.06 * ease.inOut(prog(t, td - 0.3, td + 1.4));
  layer(g, { z }, 1, g => {
    bigFace(g, E.W / 2 - 60, E.H * 0.56, 320, { outfit: ME, expr: t > td ? 'shocked' : 'scared', look: [0.5, 0.1], rimColor: '#9fb8ff', rimSide: 1 });
    rr(g, E.W / 2 + 230, E.H * 0.34, 90, 200, 20); g.fillStyle = '#05060a'; g.fill();
    rr(g, E.W / 2 + 238, E.H * 0.35, 74, 180, 16); g.fillStyle = '#18264a'; g.fill();
    if (t > tw) FX.rings(g, E.W / 2 + 275, E.H * 0.42, t, { count: 3, r0: 30, r1: 130, color: '#cfdcff', a: 0.35, speed: 0.9 });
  });
}});

// s18 — outside again: her 3rd-floor window, the TV flicker, push in
registerShot('s18', { draw(g, t, info) {
  const p = ease.inOut(t / info.dur), cam = { z: 1.6 + 0.35 * p, x: -110, y: 60 + 30 * p };
  exterior(g, t, cam, { ours: 1, tv: 1 });
  veil(g, '#000', 0.18);
}});

// s19 — sitting against the wall, facing the closet, until the sun comes up (dawn 0 -> 1)
registerShot('s19', { draw(g, t, info) {
  const d = ease.inOut(prog(t, 0.6, info.dur - 0.2)), cam = { z: 1.05, x: 200 + 40 * ease.inOut(t / info.dur), y: 0 };
  bedroom(g, t, cam, { dawn: d, bed: false, extra: (g, GY, s) => {
    const pose = { head: [-4, -104], sh: [-2, -72], hip: [0, 0], eF: [18, -40], hF: [44, -56], eB: [10, -42], hB: [38, -58], kF: [40, -62], fF: [72, -2], kB: [36, -60], fB: [66, 0] };   // on the floor, back to the wall, hugging the knees
    drawFigure(g, { x: E.W / 2 - 160, y: GY, s: 1.25, facing: 1, pose: breathe(pose, t, 0.6), outfit: ME, expr: 'scared', look: [1, 0], rim: { color: mix(s.M.rim, '#ffe0c0', d), dir: [-1, -0.3], w: 4 } });
  }});
}});

// s20 — the closet door opens
registerShot('s20', { draw(g, t, info) {
  const o = ease.inOut(prog(t, 0.15, 1.05)), cam = { z: 1.45, x: 560, y: -160 };
  bedroom(g, t, cam, { dawn: 1, open: o * 0.75, clock: '7:12' });
}});

// s21 — inside the closet: empty. a rail, hangers swaying, dawn light from behind us
function closetInside(g, t, o = {}) {
  backdrop(g, ['#0c0e1a', '#191c2e']);
  g.fillStyle = linGrad(g, 0, 0, E.W, 0, ['#121424', '#1e2236', '#121424']); g.fillRect(E.W * 0.12, 0, E.W * 0.76, E.H);
  seg(g, [[E.W * 0.12, E.H * 0.2], [E.W * 0.88, E.H * 0.2]], 10, '#5a5e7a');
  for (let i = 0; i < 6; i++) { const x = E.W * 0.22 + i * 210, sw = Math.sin(t * 1.3 + i) * 0.06 * (o.sway ?? 1);
    g.save(); g.translate(x, E.H * 0.2); g.rotate(sw); seg(g, [[0, 0], [0, 26], [-70, 70], [70, 70], [0, 26]], 5, '#8a8ea8'); g.restore(); }
  glow(g, E.W / 2, E.H * 1.1, 900, '#cfd6f0', 0.22);
  FX.dust(g, t, { count: 50, color: '#e6e2f0', a: 0.35 });
}
registerShot('s21', { draw(g, t, info) { layer(g, { z: 1.02 + 0.06 * ease.inOut(t / info.dur) }, 1, g => closetInside(g, t)); } });

// s22 / s23 — the inside of the door, face-on (the camera tilts down to the prints)
function doorFace(g, t, o = {}) {
  backdrop(g, ['#0e1020', '#1a1d30']);
  const dc = '#3a3e58'; g.fillStyle = linGrad(g, E.W * 0.2, 0, E.W * 0.8, 0, [shade(dc, -0.3), dc, shade(dc, -0.15)]); g.fillRect(E.W * 0.2, -E.H, E.W * 0.6, E.H * 3);
  g.strokeStyle = shade(dc, -0.35); g.lineWidth = 6; g.strokeRect(E.W * 0.26, -E.H * 0.6, E.W * 0.48, E.H * 1.1); g.strokeRect(E.W * 0.26, E.H * 0.62, E.W * 0.48, E.H * 1.2);
  const a = o.prints ?? 0.6;
  handprint(g, E.W * 0.43, E.H * 1.05, 1.6, -0.25, a); handprint(g, E.W * 0.52, E.H * 0.98, 1.6, 0.1, a); handprint(g, E.W * 0.6, E.H * 1.07, 1.55, 0.3, a);
  glow(g, E.W * 0.3, E.H * 0.2, 800, '#e6e8ff', 0.12);
}
registerShot('s22', { draw(g, t, info) { const p = ease.inOut(t / info.dur); layer(g, { z: 1.08, y: lerp(-420, -60, p) }, 1, g => doorFace(g, t, { prints: 0.55 })); veil(g, '#000', 0.1); } });
registerShot('s23', { draw(g, t, info) {
  const p = ease.inOut(t / info.dur);
  layer(g, { z: 1.25 + 0.3 * p, y: 330 + 40 * p, x: 30 }, 1, g => doorFace(g, t, { prints: 0.45 + 0.25 * ease.out(prog(t, 0, 0.8)) }));
  FX.dust(g, t, { count: 30, color: '#e6e2f0', a: 0.3 });
}});

// s24 — scale: me beside the open closet, the prints at knee height
registerShot('s24', { draw(g, t, info) {
  const p = ease.inOut(t / info.dur), cam = { z: 1.45 - 0.08 * p, x: 600, y: -60 };
  const { GY, M, closetX } = bedroom(g, t, cam, { dawn: 1, open: 0.75, clock: '7:12', extra: (g, GY, s) => {
    for (const [dx, dy, r] of [[-12, 175, -0.2], [2, 205, 0.1], [14, 168, 0.3]]) handprint(g, s.closetX + 268 + dx, GY - dy, 0.42, r, 0.8);
    drawFigure(g, { x: s.closetX - 120, y: GY, s: 1.6, facing: 1, pose: breathe(POSES.stand, t, 0.4), outfit: ME, expr: 'shocked', look: [0.4, 0.6], rim: { color: '#ffe0c0', dir: [-1, -0.3], w: 4 } });
  }});
}});

// s25 — big face at dawn, eyes wide; cut to black at the end
registerShot('s25', { draw(g, t, info) {
  blurLayer(g, 12, g => bedroom(g, t, { z: 1.4, x: 520, y: -100 }, { dawn: 1, open: 0.75 }), null);
  veil(g, '#05060e', 0.4);
  layer(g, { z: 1 + 0.09 * ease.inOut(t / info.dur) }, 1, g => bigFace(g, E.W / 2 - 120, E.H * 0.56, 330, { outfit: ME, expr: 'shocked', look: [0.6, 0.3], rimColor: '#ffe6cc', rimSide: -1 }));
}});

// s26 — title
registerShot('s26', { draw(g, t, info) {
  backdrop(g, ['#000', '#000']);
  const a = clamp(t / 0.8, 0, 1) * clamp((info.dur - t) / 0.6, 0, 1);
  g.save(); g.globalAlpha = a;
  g.fillStyle = 'rgba(255,190,120,.9)'; g.fillRect(E.W / 2 - 2, E.H * 0.2, 4, E.H * 0.6 * ease.out(clamp(t / 1.4, 0, 1)));   // a sliver of light: a door that never quite shuts
  glow(g, E.W / 2, E.H / 2, 300, '#ffb860', 0.25);
  text(g, 'THE SECOND KNOCK', E.W / 2, E.H / 2, { size: 92, color: '#eef0ff', spacing: 14, glow: 24, glowColor: 'rgba(120,140,255,.7)' });
  g.restore();
}});
