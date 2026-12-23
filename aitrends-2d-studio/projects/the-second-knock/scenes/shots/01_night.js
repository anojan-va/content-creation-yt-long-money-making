// shots/01_night.js — "The Second Knock", act 1: the first knock (s01–s09).
import { E, V, registerShot, mood, layer, blurLayer, veil, ease, prog, key, clamp, lerp, shake, wordTime, circle, rr, glow, alpha, shade, mix, text, backdrop } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { bedroom, entry, exterior, peephole, radiator, digitalClock } from '../sets/apartment.js';
import { ME } from '../cast.js';

export const rimMoon = (M) => ({ color: M.rim, dir: [-1, -0.25], w: 4 });
const T0 = (info) => info.globalT - info.t;                       // shot start (global)
const local = (word, info, after) => { const w = wordTime(word, after ?? info.shot.start); return w == null ? 1e9 : w - info.shot.start; };
// a figure lying in bed (head on the pillow, left)
export function inBed(g, bedX, GY, M, t, o = {}) {
  const s = 1.25;
  drawFigure(g, { x: bedX + 250, y: GY - 96 + 100 * s - 24, s, facing: 1, rot: -Math.PI / 2, pose: POSES.lie, outfit: ME, expr: o.expr || 'sleepy', rim: rimMoon(M), shadow: false });
  // the duvet over the body
  rr(g, bedX + 90, GY - 118, 380, 50, 22); g.fillStyle = '#323a6c'; g.fill(); g.fillStyle = 'rgba(190,200,255,.18)'; g.fillRect(bedX + 100, GY - 116, 360, 4);
}

// s01 — exterior, push toward our 4th-floor window
registerShot('s01', { draw(g, t, info) {
  const p = ease.inOut(t / info.dur), cam = { z: 1 + 0.22 * p, x: -40 * p, y: -150 * p };
  exterior(g, t, cam, { tv: 0.6 });
  veil(g, '#000', 0.12);
}});

// s02 — the radiator, it clanks on "clanks"
registerShot('s02', { draw(g, t, info) {
  const tc = local('clanks', info), k = Math.max(0, 1 - Math.abs(t - tc - 0.05) * 3.5) + Math.max(0, 1 - Math.abs(t - tc - 0.45) * 4) * 0.6;
  const sh = shake(t, 6 * k), cam = { z: 1.85 + 0.08 * ease.inOut(t / info.dur), x: -560 + sh[0], y: 120 + sh[1] };
  bedroom(g, t, cam, { clank: k, bed: true });
  // steam ghosting off the pipe after the clank
  if (t > tc) for (let i = 0; i < 5; i++) { const a = clamp(1 - (t - tc) / 1.6, 0, 1) * 0.18; glow(g, E.W * 0.36 + i * 40, E.H * 0.52 - (t - tc) * 80 - i * 20, 70, '#c8d2ff', a); }
  FX.dust(g, t, { count: 30, color: '#c8d2ff', a: 0.25 });
}});

// s03 — bedroom wide: asleep, clock 4:40, push to the clock, the first knock is heard
registerShot('s03', { draw(g, t, info) {
  const p = ease.inOut(t / info.dur), cam = { z: 1 + 0.18 * p, x: 120 * p, y: 40 * p };
  const { GY, M, bedX } = bedroom(g, t, cam, { extra: (g, GY, s) => inBed(g, s.bedX, GY, s.M, t, { expr: t > local('knocked', info) + 0.2 ? 'worried' : 'sleepy' }) });
  FX.dust(g, t, { count: 40, color: '#c8d2ff', a: 0.22 });
}});

// s04 — the front door shakes on each knock
const knocksIn = (info, after) => { const t0 = wordTime('three', after ?? info.shot.start) ?? info.shot.start; return [0, 0.42, 0.84].map(d => t0 - info.shot.start + d); };
registerShot('s04', { draw(g, t, info) {
  const ks = knocksIn(info), k = Math.max(...ks.map(a => Math.max(0, 1 - Math.abs(t - a) * 7)));
  const sh = shake(t, 5 * k), cam = { z: 1.12 + 0.05 * ease.inOut(t / info.dur) + 0.02 * k, x: sh[0], y: -60 + sh[1] };
  entry(g, t, cam, { knock: k });
  FX.dust(g, t, { count: 24, color: '#ffd9a0', a: 0.25 });
}});

// s05 — me at the door, leaning into the peephole (side view, backlit by the door light)
registerShot('s05', { draw(g, t, info) {
  const p = ease.inOut(t / info.dur), cam = { z: 1.25 + 0.08 * p, x: -260, y: -60 };
  entry(g, t, cam, { extra: (g, GY, d) => {
    const lean = ease.inOut(prog(t, 0.4, 1.4));
    const pose = { ...POSES.stand, head: [lerp(5, 30, lean), lerp(-208, -200, lean)], sh: [lerp(1, 14, lean), -172] };
    drawFigure(g, { x: E.W / 2 - 115, y: GY, s: 2.3, facing: 1, pose: breathe(pose, t, 0.5), outfit: ME, expr: 'nervous', rim: { color: d.M.practical, dir: [1, -0.1], w: 5 } });
  }});
}});

// s06 — the peephole: an empty corridor, the light flickers once, nobody there
registerShot('s06', { draw(g, t, info) {
  const sc = 1 + 0.04 * ease.inOut(t / info.dur);
  g.save(); g.translate(E.W / 2, E.H / 2); g.scale(sc, sc); g.translate(-E.W / 2, -E.H / 2);
  peephole(g, t, { flicker: t > 1.4 && t < 2.2 });
  g.restore();
}});

// s07 — big face, thinking it away
registerShot('s07', { draw(g, t, info) {
  const cam = { z: 1.05 + 0.04 * ease.inOut(t / info.dur), x: 0 };
  blurLayer(g, 12, g => entry(g, t, { z: 1.4, x: 200, y: -100 }), null);
  veil(g, '#05060e', 0.45);
  layer(g, cam, 1, g => bigFace(g, E.W / 2 + 180, E.H * 0.56, 300, { outfit: ME, expr: posesAt ? (t < 0.9 ? 'thinking' : 'nervous') : 'thinking', look: [-0.4, -0.2], rimColor: mood('night').practical, rimSide: -1, blink: (t % 2.7) > 2.58 }));
}});

// s08 — back to bed, pull-out
registerShot('s08', { draw(g, t, info) {
  const p = ease.inOut(t / info.dur), cam = { z: 1.25 - 0.15 * p, x: -80 + 60 * p, y: 30 };
  bedroom(g, t, cam, { extra: (g, GY, s) => inBed(g, s.bedX, GY, s.M, t, { expr: 'worried' }) });
  veil(g, '#02030a', 0.15);
}});

// s09 — big face on the pillow, eyes snap open on "again"
registerShot('s09', { draw(g, t, info) {
  const ta = local('again', info), open = t > ta;
  backdrop(g, ['#05060f', '#0b0e22']);
  glow(g, E.W * 0.2, E.H * 0.3, 700, mood('night').key, 0.12);
  rr(g, -100, E.H * 0.5, E.W + 200, E.H, 0); g.fillStyle = '#1a1e3c'; g.fill();               // pillow edge
  layer(g, { z: 1 + 0.05 * ease.inOut(t / info.dur) + (open ? 0.04 * ease.out(prog(t, ta, ta + 0.3)) : 0) }, 1, g =>
    bigFace(g, E.W / 2, E.H * 0.52, 320, { outfit: ME, expr: open ? 'scared' : 'sleepy', look: open ? [0.6, -0.1] : [0, 0], rimColor: mood('night').rim, rimSide: -1, tilt: -0.35 }));
  rr(g, -100, E.H * 0.8, E.W + 200, E.H, 40); g.fillStyle = '#2a3266'; g.fill();               // duvet
}});
