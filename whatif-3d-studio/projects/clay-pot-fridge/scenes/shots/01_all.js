// "The Fridge Made of Clay": 34 shots on one yard set. Cuts land on the voice's turn words (story/shots.json).
import { registerShot, E, clamp, ease, prog, lerp, wordTime } from '/engine/core.js';
import * as W from '/engine/world3d.js';
import { yard, fridge, girl, goat, bowl, tomato, pot, jug, stream, plant, COL } from '../sets/yard.js';
import { pill, arrow, heat, breeze, bigWords, chip, droplets } from '../sets/ov.js';
const THREE = W.THREE;
const L = (info, w, after = -0.25) => { const g = wordTime(w, info.shot.start + after); return g == null ? null : g - info.shot.start; };
const scr = (s, p) => W.toScreen(p, s.stage.camera);
const TREE = [-3.0, 0, -1.8];
const wisps = (o = {}) => W.plume({ count: o.count || 46, origin: o.origin || [0, 0.18, 0], area: o.area || 0.42, rise: o.rise ?? 0.22, drift: o.drift || [0, 0, 0],
  color: '#ffffff', additive: true, size: o.size || 0.16, life: o.life || 2.2, opacity: o.opacity ?? 0.42, grow: 1.4, seed: o.seed || 3 });
const poresTex = (T) => T.canvasTex(512, 512, (g, w, h) => { g.fillStyle = COL.clay; g.fillRect(0, 0, w, h); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(60,25,10,${0.25 + r() * 0.4})`; g.beginPath(); g.arc(r() * w, r() * h, 0.8 + r() * 2.4, 0, 7); g.fill(); }
  for (let i = 0; i < 500; i++) { g.fillStyle = 'rgba(255,220,190,.18)'; g.fillRect(r() * w, r() * h, 2, 2); } }, [3, 2]);

function S(id, o) {
  registerShot(id, { kind: '3d',
    init(T, info) { const y = yard(T, { time: o.time, sun: o.sun, fov: o.fov }); const s = { stage: y.st, ...y, T }; o.build?.(s, T, info); return s; },
    draw(s, t, info, T) { if (o.cam) T.dolly(s.stage.camera, t, o.cam(info.dur, s)); o.draw?.(s, t, info, T); },
    overlay(g, t, info, s) { o.ov?.(g, t, info, s); } });
}
const addGirl = (s, x, z, ry = 0) => { s.girl = s.stage.add(girl()); s.girl.position.set(x, 0, z); s.girl.rotation.y = ry; return s.girl; };
const addGoat = (s, x, z, ry = 0) => { s.goat = s.stage.add(goat()); s.goat.position.set(x, 0, z); s.goat.rotation.y = ry; return s.goat; };
const addFridge = (s, T, at = [0, 0, 0], o = {}) => { s.f = s.stage.add(fridge(T, o)); s.f.position.set(...at); return s.f; };
const addBowl = (s) => { s.bowl = s.stage.add(bowl()); s.bowl.position.set(1.9, 0.5, -0.6); return s.bowl; };
const dig = (s, at = [0.2, 0, 0.6]) => { const hole = new THREE.Mesh(new THREE.CircleGeometry(0.34, 24), new THREE.MeshStandardMaterial({ color: '#3a281a', roughness: 1 }));
  hole.rotation.x = -Math.PI / 2; hole.position.set(at[0], 0.012, at[2]); s.stage.add(hole);
  const mound = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 8), new THREE.MeshStandardMaterial({ color: '#b07e4a', roughness: 1, flatShading: true })); mound.scale.y = 0.35; mound.position.set(at[0] + 0.55, 0, at[2] - 0.15); mound.castShadow = true; s.stage.add(mound); s.hole = hole; };

// 1 — hot noon
S('s01', { sun: [10, 30, 8], build(s) { addBowl(s); addGirl(s, 1.0, 0.2, -0.35); addGoat(s, -1.3, 0.1, 0.25); },
  cam: (d) => [[0, { pos: [0.6, 1.9, 7.6], look: [0.7, 0.9, -0.5] }], [d, { pos: [0.8, 1.6, 6.0], look: [0.9, 0.9, -0.5] }]],
  draw(s, t) { s.girl.pose({ armR: 2.3 + Math.sin(t * 14) * 0.35, armRz: 0.3, head: 0.08 }); s.goat.pose({ head: 0.2 + Math.sin(t * 2) * 0.1 }); },
  ov(g, t, info) { heat(g, t, E.W / 2, E.H * 0.62, 760); pill(g, t, '35°C', { at: L(info, 'thirty-five') ?? 1.2, kind: 'bad', y: E.H * 0.24, size: 84 }); } });
// 2 — tomatoes going soft
S('s02', { sun: [10, 30, 8], build(s) { addBowl(s); },
  cam: (d) => [[0, { pos: [2.5, 1.25, 0.7], look: [1.9, 0.6, -0.6] }], [d, { pos: [2.3, 1.05, 0.3], look: [1.9, 0.58, -0.6] }]],
  draw(s, t, info) { s.bowl.wilt(ease.inOut(prog(t, 0.2, info.dur))); },
  ov(g, t, info) { heat(g, t, E.W / 2, E.H * 0.6, 600, { a: 0.4 }); pill(g, t, 'GOING SOFT', { at: L(info, 'soft') ?? 0.8, kind: 'bad', y: E.H * 0.26 }); } });
// 3 — dig a hole
S('s03', { build(s) { dig(s); addBowl(s); addGirl(s, 0.85, 0.75, -0.55); addGoat(s, -0.55, 1.15, 0.2); s.trowel = s.stage.add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.24), new THREE.MeshStandardMaterial({ color: '#6c6c70', metalness: 0.5 }))); },
  cam: (d) => [[0, { pos: [0.1, 1.9, 5.6], look: [0.2, 0.5, 0.6] }], [d, { pos: [0.15, 1.75, 4.9], look: [0.2, 0.5, 0.6] }]],
  draw(s, t) { const k = Math.sin(t * 7); s.girl.pose({ armR: 1.0 + k * 0.4, armL: 0.6, bob: -0.18, head: 0.35 }); const h = s.girl.arms[1]; h.updateWorldMatrix(true, true);
    const p = new THREE.Vector3(0, -0.45, 0).applyMatrix4(h.matrixWorld); s.trowel.position.copy(p); s.trowel.rotation.y = -0.55; s.goat.pose({ head: -0.15 + Math.sin(t * 3) * 0.08 }); },
  ov(g, t, info) { pill(g, t, 'A HOLE?', { at: L(info, 'hole') ?? 2.2, y: E.H * 0.25 }); } });
// 4 — ground is cooler
S('s04', { build(s) { dig(s); },
  cam: (d) => [[0, { pos: [0.9, 0.55, 2.0], look: [0.2, 0.0, 0.6] }], [d, { pos: [0.7, 0.45, 1.7], look: [0.2, 0.0, 0.6] }]],
  ov(g, t, info, s) { const [x, y] = scr(s, [0.2, 0, 0.6]); const a = clamp((t - (L(info, 'cooler') ?? 2)) / 0.5);
    g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(x, y, 0, x, y, 340); gr.addColorStop(0, `rgba(90,160,255,${0.45 * a})`); gr.addColorStop(1, 'rgba(90,160,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, E.W, E.H); g.restore();
    arrow(g, t, [x, y - 420], [x, y - 120], { at: L(info, 'ground') ?? 1.6, col: '#bfe0ff' });
    pill(g, t, 'COOLER DOWN HERE', { at: L(info, 'cooler') ?? 2.2, y: E.H * 0.24 }); } });
// 5 — only a little cooler
S('s05', { build(s) { dig(s); s.toms = [[0.08, 0.5], [0.28, 0.66], [0.15, 0.78]].map(([x, z]) => s.stage.add(tomato(0.085, x, -0.02, z))); },
  cam: (d) => [[0, { pos: [0.4, 1.6, 1.6], look: [0.2, 0, 0.6] }], [d, { pos: [0.35, 1.3, 1.35], look: [0.2, 0, 0.62] }]],
  ov(g, t, info) { pill(g, t, 'ONLY A LITTLE COOLER', { at: L(info, 'little') ?? 1.2, kind: 'bad', y: E.H * 0.24, size: 58 }); } });
// 6 — damp, rot
S('s06', { build(s) { dig(s); s.toms = [[0.08, 0.5], [0.28, 0.66], [0.15, 0.78]].map(([x, z]) => s.stage.add(tomato(0.085, x, -0.02, z))); },
  cam: (d) => [[0, { pos: [0.5, 0.7, 1.25], look: [0.18, 0.02, 0.65] }], [d, { pos: [0.4, 0.55, 1.05], look: [0.18, 0.02, 0.65] }]],
  draw(s, t, info) { s.toms.forEach(m => m.wilt(ease.inOut(prog(t, 0.3, info.dur)))); },
  ov(g, t, info) { pill(g, t, 'DAMP = ROT', { at: (L(info, 'damp') ?? 0.1) + 0.2, kind: 'bad', y: E.H * 0.25 }); } });
// 7 — pull heat out
S('s07', { sun: [6, 30, -10], build(s) { addGirl(s, 1.0, 0.0, -0.2); },
  cam: (d) => [[0, { pos: [1.5, 0.7, 3.0], look: [1.0, 1.5, 0] }], [d, { pos: [1.4, 0.75, 2.5], look: [1.0, 1.5, 0] }]],
  draw(s, t) { s.girl.pose({ head: -0.45, armR: 0.4, armRz: 0.5 + Math.sin(t * 3) * 0.05 }); },
  ov(g, t, info) { heat(g, t, E.W / 2, E.H * 0.55, 900, { a: 0.6 }); pill(g, t, 'PULL THE HEAT OUT', { at: L(info, 'pulls') ?? 2, y: E.H * 0.24 }); } });
// 8 — two clay pots
S('s08', { build(s, T) { s.a = s.stage.add(pot(0.4, 0.6)); s.a.position.set(-0.35, 0, 0); s.b = s.stage.add(pot(0.27, 0.5, COL.clay2)); s.b.position.set(0.45, 0, 0.1); },
  cam: (d) => [[0, { pos: [0.2, 1.35, 2.9], look: [0.05, 0.3, 0] }], [d, { pos: [0.15, 1.2, 2.5], look: [0.05, 0.3, 0] }]],
  ov(g, t, info) { pill(g, t, '2 CLAY POTS', { at: L(info, 'two') ?? 0.5, y: E.H * 0.24 }); } });
// 9 — one inside the other
S('s09', { build(s, T) { addFridge(s, T, [0, 0, 0], { sand: 0, toms: 0 }); },
  cam: (d) => [[0, { pos: [0.3, 1.7, 2.2], look: [0, 0.35, 0] }], [d, { pos: [0.25, 1.6, 1.9], look: [0, 0.35, 0] }]],
  draw(s, t, info) { s.f.set({ inner: ease.inOut(prog(t, 0.1, Math.min(1.6, info.dur - 0.2))), sand: 0, toms: 0 }); } });
// 10 — sand in the gap
S('s10', { build(s, T) { addFridge(s, T, [0, 0, 0], { sand: 0, toms: 0 }); s.pour = s.stage.add(stream(0.9)); s.pour.material.color.set(COL.sandDry); s.pour.material.opacity = 0.95; s.pour.position.set(0.31, 1.5, 0.05); },
  cam: (d) => [[0, { pos: [0.1, 1.75, 1.35], look: [0, 0.4, 0] }], [d, { pos: [0.1, 1.6, 1.15], look: [0, 0.4, 0] }]],
  draw(s, t, info) { const k = ease.out(prog(t, 0, info.dur)); s.f.set({ sand: 0.2 + 0.8 * k, toms: 0 }); s.pour.visible = k < 0.97; },
  ov(g, t, info) { pill(g, t, 'SAND', { at: 0.1, y: E.H * 0.24, size: 80 }); } });
// 11 — soak with water
S('s11', { build(s, T) { addFridge(s, T, [0, 0, 0], { toms: 0 }); s.j = s.stage.add(jug()); s.j.position.set(0.55, 0.85, 0.05); s.j.rotation.z = 1.1; s.w = s.stage.add(stream(0.42)); s.w.position.set(0.36, 0.98, 0.05); },
  cam: (d) => [[0, { pos: [0.8, 1.45, 1.6], look: [0.1, 0.5, 0] }], [d, { pos: [0.7, 1.35, 1.4], look: [0.1, 0.5, 0] }]],
  draw(s, t, info) { const at = L(info, 'soak') ?? 0.3; s.f.set({ wet: ease.inOut(prog(t, at, info.dur - 0.2)), toms: 0 }); s.w.visible = t > at; },
  ov(g, t, info) { pill(g, t, 'WATER', { at: L(info, 'water') ?? 1.5, y: E.H * 0.24, size: 80 }); } });
// 12 — tiny pores (macro)
S('s12', { build(s, T) { addFridge(s, T, [0, 0, 0], { wet: 1, toms: 0, map: poresTex(T) }); },
  cam: (d) => [[0, { pos: [0.05, 0.32, 1.05], look: [0, 0.32, 0], fov: 22 }], [d, { pos: [0.03, 0.32, 0.85], look: [0, 0.32, 0], fov: 22 }]],
  ov(g, t, info) { pill(g, t, 'TINY PORES', { at: L(info, 'pores') ?? 1, y: E.H * 0.24 }); } });
// 13 — cutaway, water creeps outward
S('s13', { build(s, T) { addFridge(s, T, [0, 0, 0], { wet: 1, toms: 0, ghost: true }); },
  cam: (d) => [[0, { pos: [0, 0.8, 2.5], look: [0, 0.33, 0] }], [d, { pos: [0, 0.78, 2.25], look: [0, 0.33, 0] }]],
  ov(g, t, info, s) { for (const sd of [-1, 1]) for (const [i, y] of [0.18, 0.32, 0.46].entries()) { const a = scr(s, [sd * 0.3, y, 0]), b = scr(s, [sd * 0.62, y, 0]);
      const ph = ((t * 0.8 + i * 0.3 + (sd > 0 ? 0.15 : 0)) % 1); arrow(g, ph * 0.9, a, b, { at: 0, dur: 0.6, col: '#5fb8ff', w: 12, alpha: Math.sin(ph * Math.PI) }); }
    pill(g, t, 'WATER CREEPS OUT', { at: 0.15, y: E.H * 0.24 }); } });
// 14 — dries off the outside
S('s14', { build(s, T) { addFridge(s, T, [0, 0, 0], { wet: 1, toms: 0 }); s.wi = s.stage.add(wisps()); },
  cam: (d) => [[0, { pos: [1.0, 0.8, 1.4], look: [0, 0.5, 0] }], [d, { pos: [0.85, 0.85, 1.2], look: [0, 0.5, 0] }]],
  draw(s, t) { s.wi.update(t + 2); },
  ov(g, t, info) { pill(g, t, 'IT DRIES OFF', { at: L(info, 'dries') ?? 0.2, y: E.H * 0.24 }); } });
// 15 — heat goes with it
S('s15', { build(s, T) { addFridge(s, T, [0, 0, 0], { wet: 1, toms: 0 }); s.wi = s.stage.add(wisps()); },
  cam: (d) => [[0, { pos: [0.2, 1.1, 2.6], look: [0, 0.45, 0] }], [d, { pos: [0.15, 1.05, 2.3], look: [0, 0.45, 0] }]],
  draw(s, t) { s.wi.update(t + 2); },
  ov(g, t, info, s) { const c = scr(s, [0, 0.35, 0]); const at = L(info, 'heat') ?? 0.8;
    for (const [dx, dy] of [[-1, -0.6], [1, -0.6], [-1, 0.2], [1, 0.2]]) arrow(g, t, [c[0] + dx * 170, c[1] + dy * 120], [c[0] + dx * 380, c[1] + dy * 190], { at, col: '#ff7a5c' });
    pill(g, t, 'HEAT GOES WITH IT', { at, y: E.H * 0.24 }); } });
// 16 — tomatoes inside, cooler
S('s16', { build(s, T) { addFridge(s, T, [0, 0, 0], { wet: 1 }); },
  cam: (d) => [[0, { pos: [0.05, 1.45, 0.55], look: [0, 0.3, 0] }], [d, { pos: [0.04, 1.25, 0.42], look: [0, 0.3, 0] }]],
  ov(g, t, info) { g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(E.W / 2, E.H * 0.55, 0, E.W / 2, E.H * 0.55, 520); gr.addColorStop(0, 'rgba(90,170,255,.32)'); gr.addColorStop(1, 'rgba(90,170,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, E.W, E.H); g.restore();
    pill(g, t, 'COOLER', { at: 0.15, kind: 'good', y: E.H * 0.24, size: 80 }); } });
// 17 — nice
S('s17', { build(s, T) { addFridge(s, T, [0, 0, 0], { wet: 1 }); addGirl(s, 0.7, 0.35, -0.5); addGoat(s, -0.85, 0.15, 0); s.wi = s.stage.add(wisps()); },
  cam: (d) => [[0, { pos: [0, 1.5, 4.8], look: [0, 0.7, 0] }], [d, { pos: [0, 1.45, 4.5], look: [0, 0.7, 0] }]],
  draw(s, t) { s.wi.update(t + 2); s.girl.pose({ armR: 2.6, armRz: 0.1 }); s.goat.pose({ head: 0.35 }); },
  ov(g, t) { pill(g, t, 'NICE', { at: 0.05, kind: 'good', y: E.H * 0.24, size: 80 }); } });
// 18 — too much sun
S('s18', { sun: [2, 30, -6], build(s, T) { addFridge(s, T, [0, 0, 0], { wet: 1 }); s.wi = s.stage.add(wisps({ opacity: 0.25 })); s.stage.sun.intensity *= 1.5; },
  cam: (d) => [[0, { pos: [0.5, 0.85, 2.2], look: [0, 0.75, 0] }], [d, { pos: [0.4, 0.8, 1.9], look: [0, 0.75, 0] }]],
  draw(s, t) { s.wi.update(t + 2); },
  ov(g, t, info) { const a = clamp(t / 0.5); g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(E.W * 0.75, E.H * 0.18, 0, E.W * 0.75, E.H * 0.18, 700); gr.addColorStop(0, `rgba(255,236,170,${0.75 * a})`); gr.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = gr; g.fillRect(0, 0, E.W, E.H); g.restore();
    heat(g, t, E.W / 2, E.H * 0.58, 700, { a: 0.7 }); pill(g, t, 'TOO MUCH SUN', { at: L(info, 'faster') ?? 1.2, kind: 'bad', y: E.H * 0.3 }); } });
// 19 — carry it into the shade
S('s19', { build(s, T) { addGirl(s, 0.4, 0.3, Math.PI * 1.25); addFridge(s, T, [0, 0, 0], { wet: 1 }); s.f.scale.setScalar(0.8); },
  cam: (d) => [[0, { pos: [1.8, 1.9, 4.0], look: [-0.6, 0.7, -0.4] }], [d, { pos: [0.2, 1.8, 3.2], look: [-2.4, 0.7, -1.4] }]],
  draw(s, t, info) { const k = ease.inOut(prog(t, 0.1, info.dur)); const x = lerp(0.4, -2.45, k), z = lerp(0.3, -1.35, k); s.girl.position.set(x, 0, z);
    s.girl.pose({ walk: t * 9, armL: 1.1, armR: 1.1, bob: Math.abs(Math.sin(t * 9)) * 0.03 }); s.f.position.set(x - 0.3, 0.42, z - 0.25); } });
// 20 — breeze under the tree
S('s20', { build(s, T) { addFridge(s, T, TREE, { wet: 1 }); s.wi = s.stage.add(wisps({ origin: [TREE[0], 0.18, TREE[2]], drift: [0.25, 0, 0] })); },
  cam: (d) => [[0, { pos: [-2.0, 1.3, 0.6], look: [-3.0, 0.6, -1.8] }], [d, { pos: [-2.2, 1.2, 0.2], look: [-3.0, 0.6, -1.8] }]],
  draw(s, t) { s.wi.update(t + 2); s.tree.rotation.z = Math.sin(t * 2) * 0.012; },
  ov(g, t, info) { breeze(g, t, E.H * 0.42); pill(g, t, 'SHADE + BREEZE', { at: L(info, 'breeze') ?? 0.2, y: E.H * 0.24 }); } });
// 21 — moving air dries it faster
S('s21', { build(s, T) { addFridge(s, T, TREE, { wet: 1 }); s.wi = s.stage.add(wisps({ origin: [TREE[0], 0.18, TREE[2]], drift: [0.9, 0.1, 0], count: 70, opacity: 0.55, life: 1.6 })); },
  cam: (d) => [[0, { pos: [-2.4, 0.9, -0.6], look: [-2.9, 0.5, -1.8] }], [d, { pos: [-2.5, 0.85, -0.85], look: [-2.9, 0.5, -1.8] }]],
  draw(s, t) { s.wi.update(t * 1.4 + 2); },
  ov(g, t, info) { breeze(g, t, E.H * 0.45, { speed: 1.1, n: 7 }); pill(g, t, 'MOVING AIR = FASTER', { at: L(info, 'moving') ?? 0.4, kind: 'good', y: E.H * 0.24, size: 58 }); } });
// 22 — now it works
S('s22', { build(s, T) { addFridge(s, T, TREE, { wet: 1 }); s.wi = s.stage.add(wisps({ origin: [TREE[0], 0.18, TREE[2]], drift: [0.3, 0, 0] })); addGoat(s, -4.0, -1.3, 0.2); },
  cam: (d) => [[0, { pos: [-2.2, 1.6, 1.4], look: [-3.2, 0.8, -1.8] }], [d, { pos: [-2.3, 1.55, 1.1], look: [-3.2, 0.8, -1.8] }]],
  draw(s, t) { s.wi.update(t + 2); s.goat.pose({ head: 0.25 + Math.sin(t * 2.5) * 0.1 }); },
  ov(g, t) { pill(g, t, 'IT WORKS', { at: 0.1, kind: 'good', y: E.H * 0.24, size: 80 }); } });
// 23 — sand dry by afternoon
S('s23', { time: 'golden', sun: [30, 10, 10], build(s, T) { addFridge(s, T, TREE, { wet: 1 }); },
  cam: (d) => [[0, { pos: [-2.3, 1.05, -0.9], look: [-3.0, 0.55, -1.8] }], [d, { pos: [-2.4, 1.0, -1.05], look: [-3.0, 0.55, -1.8] }]],
  draw(s, t, info) { s.f.set({ wet: 1 - 0.92 * ease.inOut(prog(t, 0.4, info.dur - 0.3)) }); },
  ov(g, t, info) { chip(g, t, '4 PM', { at: 0.1 }); pill(g, t, 'SAND DRY', { at: L(info, 'dry') ?? 1.8, kind: 'bad', y: E.H * 0.26 }); } });
// 24 — top it up morning and evening
S('s24', { build(s, T) { addFridge(s, T, TREE, { wet: 0.1 }); addGirl(s, -2.3, -1.4, -1.6); s.j = s.stage.add(jug()); s.w = s.stage.add(stream(0.35)); },
  cam: (d) => [[0, { pos: [-1.9, 1.7, 1.7], look: [-2.75, 0.7, -1.6] }], [d, { pos: [-2.0, 1.65, 1.4], look: [-2.75, 0.7, -1.6] }]],
  draw(s, t, info) { s.girl.pose({ armR: 1.2, armL: 0.9, head: 0.3, bob: -0.05 }); s.j.position.set(-2.62, 0.9, -1.62); s.j.rotation.set(0, Math.PI, 1.05); s.w.position.set(-2.76, 0.98, -1.68);
    s.f.set({ wet: lerp(0.1, 1, ease.inOut(prog(t, 0.3, info.dur))) }); },
  ov(g, t, info) { chip(g, t, 'MORNING', { at: L(info, 'morning') ?? 0.6 }); chip(g, t, 'EVENING', { at: L(info, 'evening') ?? 1.4, y: 430 }); } });
// 25 — wet cloth on top
S('s25', { build(s, T) { addFridge(s, T, TREE, { wet: 1 }); },
  cam: (d) => [[0, { pos: [-2.2, 1.6, 0.2], look: [-3.0, 0.5, -1.8] }], [d, { pos: [-2.3, 1.5, -0.1], look: [-3.0, 0.5, -1.8] }]],
  draw(s, t, info) { s.f.set({ wet: 1, cloth: ease.out(prog(t, (L(info, 'wet') ?? 0.4), (L(info, 'wet') ?? 0.4) + 1.0)) }); },
  ov(g, t, info) { pill(g, t, 'WET CLOTH', { at: (L(info, 'cloth') ?? 0.9), y: E.H * 0.24 }); } });
// 26 — a humid week
S('s26', { time: 'humid', build(s, T) { addFridge(s, T, TREE, { wet: 1, cloth: 1 }); addGoat(s, -4.1, -1.0, 0.3);},
  cam: (d) => [[0, { pos: [-1.0, 1.9, 2.6], look: [-3.0, 0.9, -1.8] }], [d, { pos: [-1.3, 1.8, 2.1], look: [-3.0, 0.9, -1.8] }]],
  ov(g, t, info) { g.fillStyle = 'rgba(200,205,210,.18)'; g.fillRect(0, 0, E.W, E.H); droplets(g, t, { n: 70, a: 0.3 }); pill(g, t, 'HUMID WEEK', { at: L(info, 'humid') ?? 0.5, kind: 'bad', y: E.H * 0.24 }); } });
// 27 — barely works
S('s27', { time: 'humid', build(s, T) { addFridge(s, T, TREE, { wet: 1, cloth: 1 }); s.wi = s.stage.add(wisps({ origin: [TREE[0], 0.18, TREE[2]] })); },
  cam: (d) => [[0, { pos: [-2.0, 1.35, 0.3], look: [-3.0, 0.5, -1.8] }], [d, { pos: [-2.1, 1.3, 0.05], look: [-3.0, 0.5, -1.8] }]],
  draw(s, t, info) { s.wi.update(t + 2); W.fade(s.wi, 1 - prog(t, 0.1, info.dur * 0.7)); },
  ov(g, t, info) { g.fillStyle = 'rgba(200,205,210,.18)'; g.fillRect(0, 0, E.W, E.H); pill(g, t, 'BARELY WORKS', { at: L(info, 'barely') ?? 0.2, kind: 'bad', y: E.H * 0.24 }); } });
// 28 — wet air can't take more water
S('s28', { time: 'humid', build(s, T) { addFridge(s, T, TREE, { wet: 1, cloth: 1 }); },
  cam: (d) => [[0, { pos: [-2.3, 1.2, -0.2], look: [-3.0, 0.55, -1.8] }], [d, { pos: [-2.35, 1.15, -0.45], look: [-3.0, 0.55, -1.8] }]],
  ov(g, t, info) { g.fillStyle = 'rgba(200,205,210,.2)'; g.fillRect(0, 0, E.W, E.H); droplets(g, t, { n: 160, a: 0.55 }); pill(g, t, 'THE AIR IS ALREADY WET', { at: L(info, 'air') ?? 0.3, kind: 'bad', y: E.H * 0.24, size: 54 });
    pill(g, t, 'CLAY STOPS DRYING', { at: L(info, 'stops') ?? 2.6, y: E.H * 0.33, size: 54, rot: 2 }); } });
// 29 — the real rule: hot + dry
S('s29', { sun: [12, 30, 6], build(s, T) { addFridge(s, T, TREE, { wet: 1, cloth: 1 }); s.wi = s.stage.add(wisps({ origin: [TREE[0], 0.4, TREE[2]], drift: [0.3, 0, 0] })); },
  cam: (d) => [[0, { pos: [-1.6, 1.2, 1.6], look: [-3.0, 1.0, -1.8] }], [d, { pos: [-0.6, 3.2, 3.6], look: [-3.0, 0.8, -1.8] }]],
  draw(s, t) { s.wi.update(t + 2); },
  ov(g, t, info) { bigWords(g, t, ['HOT', '+ DRY'], [L(info, 'hot') ?? 2.2, L(info, 'dry') ?? 2.6], { y: E.H * 0.26, hi: [1] }); pill(g, t, 'THE REAL RULE', { at: L(info, 'real') ?? 0.3, out: (L(info, 'hot') ?? 2.2) - 0.3, y: E.H * 0.24 }); } });
// 30 — food stays cooler
S('s30', { build(s, T) { addFridge(s, T, TREE, { wet: 1, cloth: 1 }); },
  cam: (d) => [[0, { pos: [-2.85, 1.55, -1.25], look: [-3.0, 0.35, -1.8] }], [d, { pos: [-2.9, 1.35, -1.4], look: [-3.0, 0.35, -1.8] }]],
  draw(s, t, info) { s.f.set({ wet: 1, cloth: 1 - ease.inOut(prog(t, 0.2, 1.2)) }); },
  ov(g, t, info) { pill(g, t, 'COOLER THAN THE AIR', { at: L(info, 'cooler') ?? 2, kind: 'good', y: E.H * 0.24, size: 58 }); } });
// 31 — lasts days longer
S('s31', { build(s, T) { addFridge(s, T, TREE, { wet: 1 }); s.b = s.stage.add(bowl()); s.b.position.set(-2.1, 0, -1.4); s.b.wilt(0.9); },
  cam: (d) => [[0, { pos: [-2.2, 1.45, 0.2], look: [-2.55, 0.3, -1.6] }], [d, { pos: [-2.25, 1.3, 0.0], look: [-2.55, 0.3, -1.6] }]],
  ov(g, t, info, s) { const a = scr(s, [-3.0, 0.75, -1.8]), b = scr(s, [-2.1, 0.4, -1.4]); pill(g, t, 'DAYS LONGER', { at: L(info, 'days') ?? 0.5, kind: 'good', x: a[0], y: a[1] - 120, size: 54 });
    pill(g, t, 'ON THE TABLE', { at: L(info, 'table') ?? 2, kind: 'bad', x: Math.min(E.W - 260, b[0] + 60), y: b[1] + 150, size: 48, rot: 2 }); } });
// 32 — no plug, no bill, no motor
S('s32', { build(s, T) { addFridge(s, T, TREE, { wet: 1, cloth: 1 }); addGirl(s, -2.2, -1.2, -0.6); addGoat(s, -3.9, -1.2, 0.3); s.wi = s.stage.add(wisps({ origin: [TREE[0], 0.4, TREE[2]], drift: [0.3, 0, 0] })); },
  cam: (d) => [[0, { pos: [-1.6, 1.7, 2.2], look: [-3.0, 1.0, -1.8] }], [d, { pos: [-1.8, 1.6, 1.8], look: [-3.0, 1.0, -1.8] }]],
  draw(s, t) { s.wi.update(t + 2); s.girl.pose({ armLz: 0.3, armRz: 0.3 }); },
  ov(g, t, info) { bigWords(g, t, ['NO PLUG', 'NO BILL', 'NO MOTOR'], [L(info, 'plug') ?? 0.3, L(info, 'bill') ?? 1, L(info, 'motor') ?? 1.7], { y: E.H * 0.22, size: 120 }); } });
// 33 — one catch
S('s33', { build(s, T) { addFridge(s, T, TREE, { wet: 0.6 }); addGirl(s, -2.35, -1.35, -1.7); s.j = s.stage.add(jug()); s.w = s.stage.add(stream(0.35)); s.p = s.stage.add(plant()); s.p.position.set(-3.75, 0, -1.5); },
  cam: (d) => [[0, { pos: [-1.9, 1.7, 1.9], look: [-3.1, 0.6, -1.6] }], [d, { pos: [-2.0, 1.65, 1.6], look: [-3.1, 0.6, -1.6] }]],
  draw(s, t, info) { s.girl.pose({ armR: 1.2, armL: 0.9, head: 0.3, bob: -0.05 }); s.j.position.set(-2.66, 0.9, -1.62); s.j.rotation.set(0, Math.PI, 1.05); s.w.position.set(-2.8, 0.98, -1.68); s.p.wilt(0.8); },
  ov(g, t, info) { pill(g, t, 'ONE CATCH', { at: L(info, 'catch') ?? 0.5, kind: 'bad', y: E.H * 0.24 }); } });
// 34 — the goat eats the plant
S('s34', { build(s, T) { addFridge(s, T, TREE, { wet: 1 }); s.p = s.stage.add(plant()); s.p.position.set(-3.75, 0, -1.5); addGoat(s, -4.55, -1.45, 0.05); },
  cam: (d) => [[0, { pos: [-3.1, 1.1, 0.9], look: [-3.9, 0.4, -1.5] }], [d, { pos: [-3.2, 1.05, 0.65], look: [-3.9, 0.4, -1.5] }]],
  draw(s, t, info) { const k = ease.inOut(prog(t, 0.3, 1.0)); s.goat.position.x = lerp(-4.55, -4.35, k); s.goat.pose({ head: 0.55 * k, chew: Math.max(0, Math.sin(t * 16)) * (t > 1 ? 1 : 0) });
    s.p.wilt(0.8); s.p.stems.forEach((st, i) => { st.visible = !(t > 1.0 + i * 0.12 && i % 2 === 0); }); } });
