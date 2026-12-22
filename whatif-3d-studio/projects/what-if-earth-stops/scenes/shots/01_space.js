// space shots: hook (Earth freezes), equator speed, no-spin orbit, day/night halves, moving-faster-than-a-jet, outro
import { registerShot, E, V, clamp, ease, prog, lerp, wordTime } from '/engine/core.js';
import * as W from '/engine/world3d.js';
import * as MG from '/engine/mograph.js';
const local = (info, word) => { const g = wordTime(word, info.shot.start - 0.2); return g == null ? null : g - info.shot.start; };
const SUN = [-1, 0.22, 0.6];

const STOP = 2.55; // s01: the spin dies on "second"
// accumulated rotation angle: fast spin that brakes hard to zero at STOP
const spinAngle = (t) => { const w0 = 2.4; if (t < STOP - 0.35) return w0 * t; const a = STOP - 0.35, k = clamp((t - a) / 0.35); return w0 * a + w0 * 0.35 * (k - k * k / 2); };
registerShot('s01', { kind: '3d',
  init(T) {
    const st = W.spaceStage({ sunDir: SUN });
    const earth = st.add(W.earth({ r: 2, sunDir: st.sunDir, phase: 0.6 }));
    const sun = st.add(W.sun({ r: 7 })); sun.position.copy(st.sunDir.clone().multiplyScalar(320));
    const wave = st.add(W.shockwave({ r0: 2.05, r1: 4.2, dur: 0.9, color: '#9fe8ff' })); wave.rotation.x = Math.PI / 2;
    return { stage: st, earth, sun, wave };
  },
  draw(s, t, info, T) {
    s.earth.update(spinAngle(t), 1); s.sun.update(t); s.wave.update(t - STOP);
    W.push(s.stage.camera, t, { from: [1.6, 1.2, 11.5], to: [0.6, 0.6, 8.2], target: [0, 0.1, 0], dur: info.dur });
    const b = t - STOP; if (b > 0) W.shake3D(s.stage.camera, t, 0.1 * clamp(1 - b / 0.7), 16);
  },
  overlay(g, t) { MG.flash(g, t, STOP, 0.35, '#dff6ff'); MG.chip(g, t, 'SPIN: 0', { at: STOP + 0.1, bg: MG.MG.red, y: E.H * 0.6, x: E.W / 2, align: 'center' }); } });

registerShot('s02', { kind: '3d',
  init(T) {
    const st = W.spaceStage({ sunDir: SUN });
    const rig = new W.THREE.Group(); st.add(rig);
    const earth = W.earth({ r: 2.2, sunDir: st.sunDir, tilt: 0, phase: 1.2 }); rig.add(earth);
    const ring = new W.THREE.Mesh(new W.THREE.TorusGeometry(2.24, 0.018, 8, 160), T.basic('#ffd23f', { transparent: true, opacity: 0 })); ring.rotation.x = Math.PI / 2; ring.castShadow = false; rig.add(ring);
    const dot = W.glow('#ffd23f', 0.5, 0); rig.add(dot);
    return { stage: st, earth, ring, dot };
  },
  draw(s, t, info, T) {
    s.earth.update(t, 0.35); const k = ease.out(prog(t, 0.4, 1.2)); s.ring.material.opacity = 0.9 * k;
    const a = 1.2 + t * 0.35; s.dot.position.set(Math.sin(a) * 2.25, 0, Math.cos(a) * 2.25); s.dot.material.opacity = k;
    T.orbit(s.stage.camera, t, { target: [0, -0.1, 0], radius: [V(8.5, 10.5), V(7.4, 9.4)], height: [1.6, 0.9], from: 0.15, to: -0.2, dur: info.dur });
  },
  overlay(g, t, info, s) {
    MG.callout(g, t, W.toScreen(s.dot, s.stage.camera), 'THE EQUATOR', { at: 0.5, out: 2.3, dx: V(200, -220), dy: V(-160, -220) });
    MG.counter(g, t, { from: 0, to: 1670, suffix: ' KM/H', label: 'ground speed', at: local(info, 'sixteen') ?? 2.5, dur: 1.8, y: E.H * V(0.3, 0.27) });
  } });

// no spin: one side always faces the Sun along the orbit
registerShot('s06', { kind: '3d',
  init(T) {
    const st = W.spaceStage({ sunDir: [0, 0.15, 1] });
    const sun = st.add(new W.THREE.Mesh(new W.THREE.SphereGeometry(0.9, 32, 16), new W.THREE.MeshBasicMaterial({ color: '#fff3d0' }))); sun.update = () => {}; st.add(W.glow('#ffcf7a', 3.2, 0.55));
    const orbit = st.add(W.orbitLine(4.6, { dashed: true, color: '#ffd23f', opacity: 0.45 }));
    const earth = st.add(W.earth({ r: 0.9, sunDir: new W.THREE.Vector3(0, 0, 1), tilt: 0 }));
    return { stage: st, sun, earth, orbit };
  },
  draw(s, t, info, T) {
    s.sun.update(t); const a = -0.7 + t * 0.38; s.earth.position.set(Math.sin(a) * 4.6, 0, Math.cos(a) * 4.6);
    s.earth.update(-a, 1); // spin cancels the orbit: no rotation relative to the stars => one day per orbit
    const d = s.earth.position.clone().normalize().negate(); s.earth.traverse(o => { if (o.material?.uniforms?.sunDir) o.material.uniforms.sunDir.value.copy(d); });
    W.push(s.stage.camera, t, { from: [0, 12, V(22, 26)], to: [0, 15, V(19, 22)], target: [0, -1.2, 0], dur: info.dur });
  },
  overlay(g, t, info) { MG.chip(g, t, '1 DAY = 1 YEAR', { at: local(info, 'year') ?? 2.3, bg: MG.MG.hot, x: E.W / 2, y: E.H * V(0.27, 0.25), align: 'center' }); } });

registerShot('s07', { kind: '3d',
  init(T) {
    const st = W.spaceStage({ sunDir: [-1, 0.1, 0.05] });
    const earth = st.add(W.earth({ r: 2.3, sunDir: st.sunDir, tilt: 0, phase: 2 }));
    return { stage: st, earth };
  },
  draw(s, t, info, T) {
    s.earth.update(0);
    T.orbit(s.stage.camera, t, { target: [0, 0, 0], radius: [V(8.5, 10.5), V(8.5, 10.5)], height: [0.6, 0.6], from: -1.35, to: 1.1, dur: info.dur });
  },
  overlay(g, t, info) {
    MG.kinetic(g, t, ['6 MONTHS', 'DAYLIGHT'], { y: E.H * V(0.28, 0.25), at: local(info, 'daylight') ?? 0.6, size: V(110, 130), hi: [1], hiColor: MG.MG.hot, out: 1.75 });
    MG.kinetic(g, t, ['6 MONTHS', 'NIGHT'], { y: E.H * V(0.28, 0.25), at: local(info, 'night') ?? 2.3, size: V(110, 130), hi: [1], hiColor: MG.MG.cyan });
  } });

registerShot('s08', { kind: '3d',
  init(T) {
    const st = W.spaceStage({ sunDir: SUN });
    const earth = st.add(W.earth({ r: 2.1, sunDir: st.sunDir, phase: 0.6 }));
    return { stage: st, earth };
  },
  draw(s, t, info, T) { s.earth.update(t, 0.12); W.push(s.stage.camera, t, { from: [-1, 0.8, 9.5], to: [-0.2, 0.3, 7.6], target: [0, -0.6, 0], dur: info.dur }); },
  overlay(g, t, info) {
    MG.scrim(g, { top: 0, bottom: 0.45 });
    const at = local(info, 'faster') ?? 2.6;
    MG.meterBar(g, t, { label: 'YOU, AT THE EQUATOR', value: 1, at, y: E.H * V(0.22, 0.2), color: MG.MG.hot, valueText: '~1,670 KM/H' });
    MG.meterBar(g, t, { label: 'PASSENGER JET', value: 0.54, at: at + 0.5, y: E.H * V(0.31, 0.29), color: MG.MG.cyan, valueText: '~900 KM/H' });
  } });

registerShot('s09', { kind: '3d',
  init(T) {
    const st = W.spaceStage({ sunDir: SUN });
    const earth = st.add(W.earth({ r: 2, sunDir: st.sunDir, phase: 1.4 }));
    const sun = st.add(W.sun({ r: 7 })); sun.position.copy(st.sunDir.clone().multiplyScalar(320));
    return { stage: st, earth, sun };
  },
  draw(s, t, info, T) { s.earth.update(t + 3); s.sun.update(t); W.push(s.stage.camera, t, { from: [1.5, 1.5, V(10, 12)], to: [4, 5, V(22, 27)], target: [0, 0, 0], dur: info.dur, e: ease.out }); },
  overlay(g, t) { if ((E.cfg.compositor || 'none') === 'none') MG.cta(g, t, { at: 0.3, line: 'FOLLOW FOR MORE', sub: 'What if… you hit follow?' }); } });
