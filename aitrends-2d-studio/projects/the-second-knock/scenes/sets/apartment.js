// sets/apartment.js — "The Second Knock": an old 4th-floor flat at 4:40 a.m. (midnight style, mood 'night').
// One key light per set: the window (cold moonlight) in the bedroom, the strip under the front door in the entry.
import { E, V, mood, layer, backdrop, rr, seg, circle, ring, poly, linGrad, radGrad, glow, alpha, shade, mix, rng, text, clamp, lerp } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';

export const GYF = () => E.H * 0.8;
const NIGHT_SKY = ['#070a1c', '#141a3c', '#26285a'], DAWN_SKY = ['#3a4a78', '#7f8fb8', '#c9c4d6'];
const skyAt = (d) => NIGHT_SKY.map((c, i) => mix(c, DAWN_SKY[i], d));

// ---------- props ----------
export function closetDoor(g, x, GY, o = {}) {            // x = left edge of the closet frame
  const { w = 300, h = 640, gap = 0.04, open = 0, M = mood('night'), inside = false } = o;
  const top = GY - h, frame = shade(M.wall, -0.55);
  g.fillStyle = frame; g.fillRect(x - 18, top - 18, w + 36, h + 18);
  // the dark inside, seen through the gap / opening
  g.fillStyle = '#030308'; g.fillRect(x, top, w, h);
  const ow = w * clamp(gap + open, 0, 1);
  // the door leaf, hinged on the left, swings toward camera (drawn narrower as it opens)
  const leafW = w - ow, dc = shade(M.wall, -0.18);
  g.fillStyle = linGrad(g, x + ow, 0, x + w, 0, [shade(dc, -0.25), dc, shade(dc, 0.04)]); g.fillRect(x + ow, top, leafW, h);
  if (leafW > 40) {
    g.strokeStyle = shade(dc, -0.35); g.lineWidth = 4;
    g.strokeRect(x + ow + leafW * 0.12, top + h * 0.07, leafW * 0.76, h * 0.38); g.strokeRect(x + ow + leafW * 0.12, top + h * 0.52, leafW * 0.76, h * 0.4);
    circle(g, x + ow + 22, top + h * 0.5, 9, '#8a8aa8'); circle(g, x + ow + 20, top + h * 0.5 - 2, 3, '#d8dcf0');
  }
  // knife-edge of black where it never quite shuts
  g.fillStyle = 'rgba(0,0,0,.85)'; g.fillRect(x + ow - 3, top, 6, h);
  return { top, w, h };
}
export function handprint(g, x, y, s = 1, rot = 0, a = 0.5, col = '#c8c6d0') {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.globalAlpha *= a; g.fillStyle = col;
  g.beginPath(); g.ellipse(0, 0, 15, 18, 0, 0, Math.PI * 2); g.fill();
  const F = [[-13, -14, -0.5, 11], [-6, -22, -0.15, 15], [2, -24, 0.05, 16], [9, -21, 0.25, 14], [17, -2, 1.1, 10]];
  for (const [fx, fy, fr, L] of F) { g.save(); g.translate(fx, fy); g.rotate(fr); rr(g, -3.6, -L, 7.2, L + 4, 3.6); g.fill(); g.restore(); }
  g.restore();
}
export function radiator(g, x, GY, t = 0, shake = 0) {
  const c = '#3a3c58', h = 150, n = 9, dx = Math.sin(t * 90) * shake * 3;
  for (let i = 0; i < n; i++) { rr(g, x + i * 22 + dx, GY - h - 30, 18, h, 8); g.fillStyle = i % 2 ? c : shade(c, 0.08); g.fill(); }
  g.fillStyle = shade(c, -0.3); g.fillRect(x - 6 + dx, GY - 46, n * 22 + 8, 10); g.fillRect(x + 4, GY - 36, 8, 36); g.fillRect(x + n * 22 - 14, GY - 36, 8, 36);
  g.fillStyle = 'rgba(200,210,255,.35)'; for (let i = 0; i < n; i++) g.fillRect(x + i * 22 + 3 + dx, GY - h - 24, 3, h - 14);
}
export function digitalClock(g, x, y, str = '4:40', s = 1) {
  rr(g, x - 70 * s, y - 32 * s, 140 * s, 64 * s, 10 * s); g.fillStyle = '#0c0d18'; g.fill();
  text(g, str, x, y + 2 * s, { size: 40 * s, font: 'Nunito', weight: 900, color: '#ff6a4a', glow: 18, glowColor: 'rgba(255,80,50,.9)', spacing: 2 });
  glow(g, x, y, 120 * s, '#ff5a3a', 0.12);
}
export function phone(g, cx, cy, w, h, state, t) {
  // state: { label, sub, accent }
  rr(g, cx - w / 2 - 10, cy - h / 2 - 10, w + 20, h + 20, 34); g.fillStyle = '#05050a'; g.fill();
  rr(g, cx - w / 2, cy - h / 2, w, h, 26); g.fillStyle = linGrad(g, 0, cy - h / 2, 0, cy + h / 2, ['#16203e', '#0b1022']); g.fill();
  glow(g, cx, cy, Math.max(w, h) * 0.9, '#7fa8ff', 0.16);
  circle(g, cx, cy - h * 0.2, w * 0.2, '#2a3560'); text(g, 'O', cx, cy - h * 0.2 + 2, { size: w * 0.18, font: 'Nunito', weight: 900, color: '#cfd8ff' });
  text(g, state.label || 'Mrs. Ortiz', cx, cy + h * 0.04, { size: w * 0.1, font: 'Nunito', weight: 900, color: '#eef2ff' });
  text(g, state.sub || 'calling…', cx, cy + h * 0.13, { size: w * 0.065, font: 'Nunito', weight: 800, color: state.accent || '#9fb0e0' });
  for (const [k, c] of [[-1, '#e0463a'], [1, '#3fb950']]) { if (state.only && state.only !== k) continue; circle(g, cx + k * w * 0.22, cy + h * 0.34, w * 0.09, c); }
}

// ---------- bedroom (side view): window + radiator left, bed centre, closet right ----------
export function bedroom(g, t, cam, o = {}) {
  const M = mood('night'), GY = GYF(), CX = E.W / 2, d = o.dawn || 0;
  const win = { x: CX - 760, y: GY - 640, w: 360, h: 420 }, bedX = CX - 260, closetX = CX + 430;
  layer(g, cam, 0.15, g => backdrop(g, skyAt(d)));
  layer(g, cam, 0.6, g => {                                   // back wall
    const wall = mix(shade(M.wall, -0.2), '#4a5070', d * 0.6);
    g.fillStyle = linGrad(g, 0, GY - 900, 0, GY, [shade(wall, -0.3), wall]); g.fillRect(-E.W, -E.H, E.W * 3, GY + E.H);
    g.fillStyle = shade(wall, -0.4); g.fillRect(-E.W, GY - 24, E.W * 3, 24);                // skirting
    // window with the night (or dawn) outside, snow, a far building with one lit window
    FX.windowFrame(g, { x: win.x, y: win.y, w: win.w, h: win.h, cols: 2, rows: 2, frame: shade(wall, -0.5), bar: 12 }, (g, x, y, w, h) => {
      g.fillStyle = linGrad(g, 0, y, 0, y + h, skyAt(d)); g.fillRect(x, y, w, h);
      FX.moon(g, x + w * 0.72, y + h * 0.22, 22, mix('#e8ecff', '#fff4e0', d));
      g.fillStyle = mix('#0c0f22', '#3a4468', d); g.fillRect(x, y + h * 0.55, w * 0.62, h * 0.45);
      const r = rng(3); for (let i = 0; i < 10; i++) { const lit = r() < 0.12; g.fillStyle = lit ? alpha(M.practical, 0.8) : 'rgba(0,0,0,.35)'; g.fillRect(x + 14 + (i % 5) * 40, y + h * 0.6 + Math.floor(i / 5) * 54, 22, 30); }
      FX.snow(g, t, { count: 40, speed: 40, seed: 2, color: '#dfe6ff' });
    });
    glow(g, win.x + win.w / 2, win.y + win.h / 2, 520, mix(M.key, '#fff0dc', d), 0.18 + d * 0.15);
    radiator(g, win.x + 70, GY, t, o.clank || 0);
    o.wallExtra?.(g, GY);
  });
  layer(g, cam, 0.9, g => {                                   // floor
    g.fillStyle = linGrad(g, 0, GY, 0, E.H + 300, [shade(M.floor, -0.2), shade(M.dark, -0.4)]); g.fillRect(-E.W, GY, E.W * 3, E.H * 2);
    FX.floorLines(g, GY, GY + 500, 'rgba(0,0,0,.3)', 0.08);
    FX.pool(g, win.x + win.w / 2 + 160, GY + 70, 420, 60, mix(M.key, '#fff0dc', d), 0.14 + d * 0.1);
  });
  layer(g, cam, 1, g => {                                     // bed + bedside clock + closet
    if (o.bed !== false) {
      FX.bed(g, { x: bedX, y: GY, w: 470, color: '#2c3360', frame: '#141628', pillow: '#a8b0d8' });
      rr(g, bedX + 500, GY - 120, 90, 120, 6); g.fillStyle = '#141628'; g.fill();
      digitalClock(g, bedX + 545, GY - 150, o.clock || '4:40', 0.7);
    }
    closetDoor(g, closetX, GY, { gap: o.gap ?? 0.035, open: o.open || 0, M });
    if (o.moonline !== false && !globalThis.__NOMOON) {                                // QC fix: the door vanished into the wall -> a slanted shaft of moonlight across it + a lit frame edge
      g.save(); g.globalCompositeOperation = 'lighter';
      g.fillStyle = alpha(mix(M.key, '#fff0dc', d), 0.10 + 0.06 * d); g.beginPath(); g.moveTo(closetX - 30, GY - 520); g.lineTo(closetX + 330, GY - 600); g.lineTo(closetX + 330, GY - 470); g.lineTo(closetX - 30, GY - 390); g.closePath(); g.fill();
      g.fillStyle = alpha(M.rim, 0.55); g.fillRect(closetX - 20, GY - 658, 4, 658); g.fillRect(closetX - 20, GY - 660, 340, 3);
      g.restore();
    }
    o.extra?.(g, GY, { bedX, closetX, win, M });
  });
  return { GY, CX, M, bedX, closetX, win };
}

// ---------- entry: the front door from inside; warm hallway light under it, the peephole a bright dot ----------
export function entry(g, t, cam, o = {}) {
  const M = mood('night'), GY = GYF(), CX = E.W / 2, dx = CX - 170, dw = 340, dh = 720;
  const k = o.knock || 0, jit = Math.sin(t * 120) * 4 * k;
  layer(g, cam, 0.6, g => {
    const wall = shade(M.wall, -0.3);
    g.fillStyle = linGrad(g, 0, 0, 0, GY, [shade(wall, -0.4), wall]); g.fillRect(-E.W, -E.H, E.W * 3, GY + E.H);
    g.fillStyle = shade(wall, -0.4); g.fillRect(-E.W, GY - 24, E.W * 3, 24);
    // coat hooks + a coat on the left, a switch on the right
    for (const hx of [dx - 300, dx - 220]) { circle(g, hx, GY - 620, 8, '#555a78'); }
    poly(g, [[dx - 320, GY - 612], [dx - 280, GY - 612], [dx - 250, GY - 330], [dx - 350, GY - 330]], '#1c1f38');
    rr(g, dx + dw + 90, GY - 470, 34, 56, 6); g.fillStyle = '#3a3e5c'; g.fill();
  });
  layer(g, cam, 0.95, g => {
    g.fillStyle = linGrad(g, 0, GY, 0, E.H + 300, [shade(M.floor, -0.25), '#05060c']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2);
    FX.floorLines(g, GY, GY + 500, 'rgba(0,0,0,.3)', 0.08);
    // the strip of hallway light under the door spills onto the floor
    FX.pool(g, CX, GY + 26, 300, 40, M.practical, 0.35 * (o.light ?? 1));
  });
  layer(g, cam, 1, g => {
    g.save(); g.translate(jit, 0);
    g.fillStyle = shade(M.wall, -0.7); g.fillRect(dx - 22, GY - dh - 22, dw + 44, dh + 22);
    const dc = '#2a2440'; g.fillStyle = linGrad(g, dx, 0, dx + dw, 0, [shade(dc, -0.2), dc, shade(dc, -0.1)]); g.fillRect(dx, GY - dh, dw, dh - 6);
    g.strokeStyle = shade(dc, -0.4); g.lineWidth = 5; for (const [yy, hh] of [[0.08, 0.36], [0.5, 0.42]]) g.strokeRect(dx + dw * 0.14, GY - dh + dh * yy, dw * 0.72, dh * hh);
    // peephole + chain + handle
    const py = GY - dh * 0.72; circle(g, CX, py, 13, '#0b0b12'); circle(g, CX, py, 6, alpha('#ffd9a0', 0.9 * (o.light ?? 1))); glow(g, CX, py, 46, M.practical, 0.5 * (o.light ?? 1));
    seg(g, [[dx + dw - 40, GY - dh * 0.52], [dx + dw - 70, GY - dh * 0.5 + 30], [dx + dw - 110, GY - dh * 0.53]], 4, '#8a8aa8');
    rr(g, dx + dw - 58, GY - dh * 0.46, 16, 52, 6); g.fillStyle = '#9a98b8'; g.fill();
    g.restore();
    g.fillStyle = alpha(M.practical, 0.95 * (o.light ?? 1)); g.fillRect(dx + 6, GY - 8, dw - 12, 8);   // light under the door
    glow(g, CX, GY - 4, 240, M.practical, 0.35 * (o.light ?? 1));
    o.extra?.(g, GY, { dx, dw, dh, py, M });
  });
  return { GY, CX, M, dx, dw, dh };
}

// ---------- exterior: the old building in the snow, our 4th-floor window lit, Mrs. Ortiz's 3rd floor TV flicker ----------
export function exterior(g, t, cam, o = {}) {
  const M = mood('night'), GY = E.H * 0.9, CX = E.W / 2;
  layer(g, cam, 0.12, g => { backdrop(g, NIGHT_SKY); FX.stars(g, t, { count: 90, area: [-E.W * 0.2, 0, E.W * 1.4, E.H * 0.45], color: '#cfd8ff' }); FX.moon(g, CX + 640, 170, 34); });
  layer(g, cam, 0.3, g => FX.skyline(g, { x: -E.W, y: GY - 360, w: E.W * 3, minH: 80, maxH: 300, color: '#0a0d20', windowColor: alpha(M.practical, 0.45), lit: 0.06, seed: 12 }));
  const bx = CX - 330, bw = 660, fh = 160, floors = 5, top = GY - floors * fh - 40;
  layer(g, cam, 0.7, g => {
    g.fillStyle = linGrad(g, bx, 0, bx + bw, 0, ['#1a1c34', '#242744', '#15172c']); g.fillRect(bx, top, bw, GY - top);
    g.fillStyle = '#0f1124'; g.fillRect(bx - 16, top - 22, bw + 32, 26);
    for (let f = 0; f < floors; f++) for (let c = 0; c < 4; c++) {
      const wx = bx + 60 + c * 150, wy = GY - (f + 1) * fh + 20, ww = 86, wh = 108, floorNo = f + 1;
      let col = '#0b0c18', lit = 0;
      if (floorNo === 4 && c === 1) { col = mix('#1c2450', M.practical, 0.25 + 0.1 * (o.ours ?? 1)); lit = 0.5 * (o.ours ?? 1); }
      if (floorNo === 3 && c === 1) { const fl = 0.55 + 0.45 * Math.abs(Math.sin(t * 7.3) * Math.sin(t * 3.1 + 1)); col = mix('#0b0c18', '#7fa8ff', 0.55 * fl * (o.tv ?? 1)); lit = 0.4 * fl * (o.tv ?? 1); }
      g.fillStyle = '#0a0b16'; g.fillRect(wx - 6, wy - 6, ww + 12, wh + 12); g.fillStyle = col; g.fillRect(wx, wy, ww, wh);
      g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(wx + ww / 2 - 3, wy, 6, wh); g.fillRect(wx, wy + wh * 0.45, ww, 6);
      if (lit) glow(g, wx + ww / 2, wy + wh / 2, 160, floorNo === 3 ? '#7fa8ff' : M.practical, lit * 0.6);
      g.fillStyle = 'rgba(230,236,255,.55)'; g.fillRect(wx - 8, wy + wh + 6, ww + 16, 5);   // snow on the sills
    }
    g.fillStyle = '#08090f'; g.fillRect(CX - 50, GY - 150, 100, 150); glow(g, CX, GY - 170, 90, M.practical, 0.35);
  });
  layer(g, cam, 0.95, g => { g.fillStyle = linGrad(g, 0, GY, 0, E.H + 200, ['#c8d0ec', '#6a7098']); g.fillRect(-E.W, GY, E.W * 3, E.H); FX.lampPost(g, CX + 520, GY, 360, { light: M.practical, a: 0.2 }); FX.tree(g, CX - 620, GY, 1.6, '#0b0d1c'); });
  FX.snow(g, t, { count: 160, speed: 55, seed: 7, color: '#e8eeff' });
  return { GY, CX, M, bx, bw, fh, top };
}

// ---------- the peephole POV: a fisheye corridor, light on, nobody there ----------
export function peephole(g, t, o = {}) {
  const M = mood('night'), cx = E.W / 2, cy = E.H / 2, R = E.H * 0.5, fl = o.flicker ? (Math.sin(t * 37) > 0.93 ? 0.55 : 1) : 1;
  backdrop(g, ['#000', '#000']);
  g.save(); g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.clip();
  const warm = mix('#5a4030', M.practical, 0.5 * fl);
  g.fillStyle = warm; g.fillRect(0, 0, E.W, E.H);
  // corridor in one-point perspective (vanishing point at centre)
  const vx = cx + 10, vy = cy + 10, far = { l: vx - 90, r: vx + 90, t: vy - 120, b: vy + 110 };
  poly(g, [[0, E.H], [far.l, far.b], [far.r, far.b], [E.W, E.H]], mix('#20160f', '#6a4a30', 0.4 * fl));          // floor
  poly(g, [[0, 0], [far.l, far.t], [far.r, far.t], [E.W, 0]], mix('#2a1e16', '#8a6a48', 0.4 * fl));                // ceiling
  poly(g, [[0, 0], [far.l, far.t], [far.l, far.b], [0, E.H]], mix('#2a1c14', '#7a5a3c', 0.45 * fl));               // left wall
  poly(g, [[E.W, 0], [far.r, far.t], [far.r, far.b], [E.W, E.H]], mix('#24180f', '#6a4c32', 0.45 * fl));           // right wall
  g.fillStyle = '#120c08'; g.fillRect(far.l, far.t, far.r - far.l, far.b - far.t);                                  // far end, dark stairwell
  for (const [k, side] of [[0.35, -1], [0.62, -1], [0.45, 1]]) {                                                    // doors along the walls
    const x = side < 0 ? lerp(0, far.l, k) : lerp(E.W, far.r, k), y0 = lerp(0, far.t, k) + 60 * (1 - k), y1 = lerp(E.H, far.b, k);
    const w = 120 * (1 - k) + 20; poly(g, [[x, y0 + (y1 - y0) * 0.2], [x + side * -w, y0 + (y1 - y0) * 0.22], [x + side * -w, y1 - 6], [x, y1]], '#1a110b');
  }
  circle(g, vx, far.t + 30, 10, '#fff2d0'); glow(g, vx, far.t + 30, 260 * fl, M.practical, 0.5 * fl);         // ceiling light
  g.restore();
  // fisheye lens: dark rim, a highlight, heavy vignette
  g.save(); g.fillStyle = radGrad(g, cx, cy, R * 0.45, R, ['rgba(0,0,0,0)', 'rgba(0,0,0,.25)', 'rgba(0,0,0,.95)']); g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fill(); g.restore();
  ring(g, cx, cy, R, 10, '#020203');
  g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = 'rgba(255,240,220,.12)'; g.lineWidth = 8; g.beginPath(); g.arc(cx, cy, R * 0.9, Math.PI * 1.1, Math.PI * 1.4); g.stroke(); g.restore();
}

// ---------- cross-section: our room above, Mrs. Ortiz's dark room below with a TV flicker ----------
export function section(g, t, cam, o = {}) {
  const M = mood('night'), CX = E.W / 2, slab = E.H * 0.54, GY = slab - 20;
  layer(g, cam, 0.5, g => {
    backdrop(g, ['#05060e', '#0a0c1a']);
    // upper room (ours)
    g.fillStyle = linGrad(g, 0, -200, 0, GY, ['#0c0e20', '#1e2240']); g.fillRect(-E.W, -E.H, E.W * 3, GY + E.H);
    // lower room (hers): darker, TV glow bottom right
    const fl = 0.5 + 0.5 * Math.abs(Math.sin(t * 6.1) * Math.sin(t * 2.3 + 0.7));
    g.fillStyle = linGrad(g, 0, slab, 0, E.H, ['#07080f', '#0d0f1c']); g.fillRect(-E.W, slab + 30, E.W * 3, E.H);
    const tvx = CX + 380, tvy = E.H - 190; rr(g, tvx - 110, tvy - 70, 220, 140, 10); g.fillStyle = '#05060a'; g.fill();
    g.fillStyle = mix('#1a2a50', '#a8c8ff', fl); g.fillRect(tvx - 96, tvy - 58, 192, 116); glow(g, tvx, tvy, 520, '#8fb4ff', 0.25 * fl);
    // an armchair turned toward the TV, empty (we never see her)
    rr(g, tvx - 470, tvy - 40, 150, 150, 26); g.fillStyle = '#0b0c16'; g.fill(); rr(g, tvx - 490, tvy - 110, 60, 220, 22); g.fill();
    // the floor slab between the flats, with gaps the light leaks through
    g.fillStyle = '#1a1622'; g.fillRect(-E.W, slab, E.W * 3, 30);
    g.save(); g.globalCompositeOperation = 'lighter';
    for (let i = -8; i < 9; i++) { const x = CX + i * 92 + 30; const a = clamp(0.5 - Math.abs(x - tvx) / 1400, 0, 0.5) * fl; g.fillStyle = `rgba(150,185,255,${a})`; g.fillRect(x, slab, 4, 30); FX.lightCone(g, x + 2, slab, { angle: -Math.PI / 2, spread: 0.12, len: 240, color: '#8fb4ff', a: a * 0.25 }); }
    g.restore();
    text(g, '4TH FLOOR', 120, 80, { size: 26, font: 'Nunito', weight: 900, color: 'rgba(220,228,255,.55)', align: 'left', spacing: 4 });
    text(g, '3RD FLOOR · MRS. ORTIZ', 120, slab + 80, { size: 26, font: 'Nunito', weight: 900, color: 'rgba(220,228,255,.55)', align: 'left', spacing: 4 });
  });
  return { GY, CX, M, slab };
}
