// ground shots: the jolt (debris flies east), hurricane-beating winds, ocean surge
import { registerShot, E, V, clamp, ease, prog, lerp, wordTime } from '/engine/core.js';
import * as W from '/engine/world3d.js';
import * as MG from '/engine/mograph.js';
import { beach } from '../sets/beach.js';
const local = (info, word) => { const g = wordTime(word, info.shot.start - 0.2); return g == null ? null : g - info.shot.start; };

const JOLT = 0.2;
registerShot('s03', { kind: '3d',
  init(T) {
    const st = W.groundStage({ time: 'day', sun: [-60, 40, -120], fog: [80, 520] });
    st.add(W.terrain({ size: 900, segs: 90, height: 30, seed: 5, palette: 'green', flatCenter: 140 })).position.y = -1;
    const city = st.add(W.city({ blocks: 12, spacing: 8, height: 34, center: [0, 0, -60] }));
    const rocks = st.add(W.debris({ count: 700, radius: 6, speed: 26, spread: 0.25, size: 0.5, color: '#6e655a', hot: '#6e655a', gravity: 6, dir: [1, 0.15, 0] })); rocks.position.set(-30, 2, -40);
    const dust = st.add(W.smoke({ origin: [-10, 1, -50], area: 40, size: 14, rise: 1.5, count: 30, opacity: 0.45 }));
    return { stage: st, city, rocks, dust };
  },
  draw(s, t, info, T) {
    s.rocks.update(t - JOLT); s.dust.update(t + 2); s.dust.position.x = Math.max(0, t - JOLT) * 18;
    T.dolly(s.stage.camera, t, [[0, { pos: [-24, 7, 30], look: [0, 6, -70] }], [info.dur, { pos: [-8, 6, 26], look: [14, 6, -70] }]]);
    if (t > JOLT) W.shake3D(s.stage.camera, t, 0.5 * clamp(1 - (t - JOLT) / 1.4), 18);
  },
  overlay(g, t, info) {
    MG.flash(g, t, JOLT, 0.25, '#ffffff');
    MG.kinetic(g, t, ['KEEPS', 'GOING'], { y: E.H * V(0.3, 0.27), wordTimes: [local(info, 'keeps'), local(info, 'going')], size: V(140, 170), hi: [1] });
  } });

registerShot('s04', { kind: '3d',
  init(T) {
    const st = W.groundStage({ time: 'dusk', sun: [-80, 30, 160], fog: [40, 420], sunSize: 0 });
    st.add(W.terrain({ size: 800, segs: 90, height: 40, seed: 8, palette: 'green', flatCenter: 140 })).position.y = -1;
    st.add(W.city({ blocks: 8, spacing: 9, height: 22, center: [-10, 0, -110] }));
    const rain = st.add(W.precip({ type: 'rain', count: 5500, area: 70, height: 34, wind: 25, center: [0, 0, 10] }));
    const smoke = st.add(W.smoke({ origin: [-60, 4, -90], area: 40, size: 24, rise: 1, count: 36, opacity: 0.55 }));
    return { stage: st, rain, smoke };
  },
  draw(s, t, info, T) {
    s.rain.update(t); s.smoke.update(t + 3); s.smoke.position.x = (t * 40) % 120;
    T.dolly(s.stage.camera, t, [[0, { pos: [0, 9, 40], look: [-20, 4, -200] }], [info.dur, { pos: [4, 8, 26], look: [-8, 4, -200] }]]);
    W.shake3D(s.stage.camera, t, 0.12, 9);
  },
  overlay(g, t, info) {
    MG.banner(g, t, 'WIND WARNING  •  FASTER THAN ANY HURRICANE  •  ', { at: local(info, 'winds') ?? 1.6, color: MG.MG.red });
    MG.kinetic(g, t, ['THE AIR', 'KEEPS GOING'], { y: E.H * V(0.32, 0.3), at: 0.2, size: V(110, 130), hi: [0], out: 1.6 });
  } });

registerShot('s05', { kind: '3d',
  init(T) { const b = beach(T, { time: 'dusk', sun: [-60, 24, -100], water: '#2a6f9a', amp: 0.9 }); return { stage: b.st, ...b }; },
  draw(s, t, info, T) {
    const up = ease.inOut(prog(t, 0.3, info.dur - 0.2)); s.sea.update(t * 1.6, { tide: lerp(0.4, 4.2, up), amp: 1.4 });
    T.dolly(s.stage.camera, t, [[0, { pos: [-10, 9, 82], look: [0, 0, 10] }], [info.dur, { pos: [-6, 10, 90], look: [2, 0, 10] }]]);
    W.shake3D(s.stage.camera, t, 0.08, 6);
  },
  overlay(g, t, info) { MG.kinetic(g, t, ['OCEANS', 'SURGE'], { y: E.H * V(0.3, 0.27), wordTimes: [local(info, 'oceans'), local(info, 'surge')], size: V(140, 170), hi: [1], hiColor: MG.MG.cyan }); } });
