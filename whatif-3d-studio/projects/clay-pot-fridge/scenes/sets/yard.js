// The yard for "The Fridge Made of Clay": dry ground, a mud-brick wall, an acacia for shade, a girl in a red cap,
// a goat, and the pot-in-pot fridge. Everything is built here from primitives (no external models).
import * as W from '/engine/world3d.js';
const THREE = W.THREE;
export const COL = { clay: '#c0663b', clay2: '#d98d5e', sandDry: '#e6c88c', sandWet: '#8d6a44', skin: '#9a5c38', shirt: '#f2b134',
  pants: '#2a7f7a', cap: '#d8342c', goat: '#f3eee4', ground: '#d6a467', wall: '#c98d5a', leaf: '#6f8f3a', tomato: '#e0402e', water: '#7cc4ea' };
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, metalness: 0, ...o });
const mesh = (geo, m, cast = true) => { const x = new THREE.Mesh(geo, m); x.castShadow = cast; x.receiveShadow = true; return x; };
const cap = (r, len, m) => mesh(new THREE.CapsuleGeometry(r, len, 6, 12), m);
const sph = (r, m) => mesh(new THREE.SphereGeometry(r, 20, 14), m);
const V2 = (a) => a.map(([x, y]) => new THREE.Vector2(x, y));

// clay pot from a lathe profile (thick wall, open top). phi < 2π gives a cutaway.
export function pot(r = 0.36, h = 0.56, color = COL.clay, o = {}) {
  const w = o.wall ?? 0.04, phi = o.phi ?? Math.PI * 2;
  const out = [[0.001, 0], [r * 0.6, 0], [r * 0.92, h * 0.28], [r, h * 0.62], [r * 0.9, h * 0.9], [r * 0.96, h * 0.97], [r * 0.96, h]];
  const inn = [[r * 0.96 - w, h], [r * 0.9 - w, h * 0.9], [r - w, h * 0.62], [r * 0.92 - w, h * 0.28], [r * 0.6 - w, w], [0.001, w]];
  const geo = new THREE.LatheGeometry(V2([...out, ...inn]), 40, o.phiStart ?? 0, phi);
  const m = M(o.map ? '#ffffff' : color, { side: THREE.DoubleSide, map: o.map || null, roughness: 0.95, transparent: !!o.ghost, opacity: o.ghost ? 0.2 : 1, depthWrite: !o.ghost });
  const p = mesh(geo, m); p.userData = { r, h }; return p;
}
// the two-pot fridge: outer pot, inner pot, sand ring, water level, tomatoes, cloth
export function fridge(T, o = {}) {
  const g = new THREE.Group();
  const outer = pot(0.4, 0.6, COL.clay, { map: o.map, ghost: o.ghost });
  const inner = pot(0.27, 0.5, COL.clay2);
  inner.position.y = 0.06;
  const sandM = M(COL.sandDry, { roughness: 1 });
  const sand = mesh(new THREE.RingGeometry(0.255, 0.37, 40, 1), sandM, false); sand.rotation.x = -Math.PI / 2;
  const toms = new THREE.Group(); for (const [x, z, y] of [[0.07, 0.05, 0.16], [-0.08, 0.03, 0.15], [0.0, -0.08, 0.15], [0.02, 0.02, 0.27]]) toms.add(tomato(0.075, x, y, z));
  const cloth = mesh(clothGeo(0.95), M('#ece4d2', { side: THREE.DoubleSide, roughness: 1 })); cloth.visible = false;
  g.add(outer, inner, sand, toms, cloth);
  g.set = ({ inner: ik = 1, sand: sk = 1, wet = 0, cloth: ck = 0, toms: tk = 1 } = {}) => {
    inner.position.y = 0.06 + (1 - ik) * 0.9; inner.visible = ik > 0;
    sand.visible = sk > 0.01; sand.position.y = 0.1 + 0.46 * sk;
    sandM.color.set(COL.sandDry).lerp(new THREE.Color(COL.sandWet), wet);
    toms.visible = tk > 0; toms.position.y = inner.position.y;
    cloth.visible = ck > 0; cloth.position.y = 0.6 + (1 - ck) * 0.35; cloth.rotation.y = (1 - ck) * 0.6;
  };
  g.set(o); Object.assign(g, { outer, inner, sand, toms, cloth, sandM }); return g;
}
function clothGeo(s) { const geo = new THREE.PlaneGeometry(s, s, 12, 12); geo.rotateX(-Math.PI / 2); const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), d = Math.hypot(x, z); p.setY(i, d > 0.38 ? -(d - 0.38) * 1.1 : 0.02 * Math.cos(x * 9) * Math.cos(z * 9)); } geo.computeVertexNormals(); return geo; }
export function tomato(r = 0.08, x = 0, y = 0, z = 0) { const g = new THREE.Group(); const b = sph(r, M(COL.tomato, { roughness: 0.45 })); b.scale.y = 0.85; g.add(b);
  const st = mesh(new THREE.ConeGeometry(r * 0.35, r * 0.4, 5), M('#3f7a2a')); st.position.y = r * 0.85; st.rotation.x = Math.PI; g.add(st);
  g.position.set(x, y + r * 0.85, z); g.body = b; g.wilt = (k) => { b.scale.set(1 + 0.15 * k, 0.85 - 0.35 * k, 1 + 0.15 * k); b.material.color.set(COL.tomato).lerp(new THREE.Color('#6a3a22'), k * 0.75); }; return g; }
export function bowl(n = 6) { const g = new THREE.Group(); const b = pot(0.3, 0.16, '#e8dcc0', { wall: 0.02 }); g.add(b); g.toms = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, t = tomato(0.085, Math.cos(a) * 0.15, 0.04, Math.sin(a) * 0.15); g.add(t); g.toms.push(t); }
  const top = tomato(0.085, 0, 0.13, 0); g.add(top); g.toms.push(top); g.wilt = (k) => g.toms.forEach(t => t.wilt(k)); return g; }

export function girl() {
  const g = new THREE.Group(), skin = M(COL.skin), shirt = M(COL.shirt), pants = M(COL.pants), capM = M(COL.cap, { roughness: 0.6 }), dark = M('#1c1410');
  const legs = [-1, 1].map(s => { const p = new THREE.Group(); p.position.set(0.09 * s, 0.62, 0); const l = cap(0.065, 0.42, pants); l.position.y = -0.28; const shoe = mesh(new THREE.BoxGeometry(0.12, 0.08, 0.2), dark); shoe.position.set(0, -0.58, 0.04); p.add(l, shoe); g.add(p); return p; });
  const torso = cap(0.17, 0.3, shirt); torso.position.y = 0.9; g.add(torso);
  const arms = [-1, 1].map(s => { const p = new THREE.Group(); p.position.set(0.22 * s, 1.06, 0); const a = cap(0.05, 0.34, shirt); a.position.y = -0.2; const h = sph(0.055, skin); h.position.y = -0.42; p.add(a, h); g.add(p); return p; });
  const head = new THREE.Group(); head.position.y = 1.36; g.add(head);
  head.add(sph(0.19, skin)); for (const x of [-0.065, 0.065]) { const e = sph(0.024, dark); e.position.set(x, 0.02, 0.17); head.add(e); }
  const smile = mesh(new THREE.TorusGeometry(0.05, 0.01, 6, 12, Math.PI), dark); smile.position.set(0, -0.06, 0.175); smile.rotation.z = Math.PI; head.add(smile);
  const dome = mesh(new THREE.SphereGeometry(0.2, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), capM); dome.position.y = 0.04; head.add(dome);
  const brim = mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.02, 20, 1, false, -Math.PI / 2, Math.PI), capM); brim.position.set(0, 0.05, 0.1); head.add(brim);
  const pony = sph(0.08, dark); pony.position.set(0, 0.0, -0.19); head.add(pony);
  g.pose = ({ armL = 0, armR = 0, armLz = 0, armRz = 0, walk = 0, bob = 0, head: hx = 0, turn = 0 } = {}) => {
    arms[0].rotation.set(-armL, 0, -0.12 - armLz); arms[1].rotation.set(-armR, 0, 0.12 + armRz);
    legs[0].rotation.x = Math.sin(walk) * 0.5; legs[1].rotation.x = -Math.sin(walk) * 0.5;
    g.position.y = bob; head.rotation.set(hx, turn, 0);
  };
  g.pose(); Object.assign(g, { head, arms, legs }); return g;
}
export function goat() {
  const g = new THREE.Group(), w = M(COL.goat), grey = M('#8a8378'), dark = M('#2a2420');
  const body = cap(0.2, 0.42, w); body.rotation.z = Math.PI / 2; body.position.y = 0.6; g.add(body);
  for (const [x, z] of [[0.24, 0.11], [0.24, -0.11], [-0.24, 0.11], [-0.24, -0.11]]) { const l = mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.44, 8), w); l.position.set(x, 0.22, z); const h = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 8), dark); h.position.set(x, 0.02, z); g.add(l, h); }
  const neck = new THREE.Group(); neck.position.set(0.36, 0.72, 0); g.add(neck);
  const hd = mesh(new THREE.BoxGeometry(0.26, 0.16, 0.15), w); hd.position.set(0.14, 0.06, 0); neck.add(hd);
  for (const z of [-0.05, 0.05]) { const e = sph(0.018, dark); e.position.set(0.17, 0.1, z * 1.45); neck.add(e); const horn = mesh(new THREE.ConeGeometry(0.022, 0.14, 6), grey); horn.position.set(0.05, 0.19, z); horn.rotation.z = 0.5; neck.add(horn);
    const ear = mesh(new THREE.BoxGeometry(0.1, 0.03, 0.05), w); ear.position.set(0.02, 0.1, z * 2.6); ear.rotation.x = z > 0 ? 0.6 : -0.6; neck.add(ear); }
  const beard = mesh(new THREE.ConeGeometry(0.025, 0.09, 6), grey); beard.position.set(0.24, -0.05, 0); beard.rotation.z = Math.PI; neck.add(beard);
  const tail = mesh(new THREE.ConeGeometry(0.03, 0.1, 6), w); tail.position.set(-0.42, 0.72, 0); tail.rotation.z = 0.9; g.add(tail);
  g.pose = ({ head: a = 0, chew = 0 } = {}) => { neck.rotation.z = -a; hd.position.y = 0.06 - chew * 0.015; }; g.pose(); g.neck = neck; return g;
}
export function acacia() { const g = new THREE.Group(), bark = M('#6a4a32'), leaf = M(COL.leaf, { flatShading: true });
  const tr = mesh(new THREE.CylinderGeometry(0.12, 0.2, 2.6, 8), bark); tr.position.y = 1.3; g.add(tr);
  for (const [a, l] of [[0.5, 1.4], [-0.6, 1.2]]) { const b = mesh(new THREE.CylinderGeometry(0.06, 0.1, l, 6), bark); b.position.set(Math.sin(a) * l / 2, 2.6 + Math.cos(a) * l / 2 - 0.2, 0); b.rotation.z = -a; g.add(b); }
  for (const [x, y, z, r] of [[0, 3.3, 0, 2.2], [1.1, 3.2, 0.6, 1.4], [-1.2, 3.15, -0.4, 1.5], [0.2, 3.25, -1.1, 1.3]]) { const c = mesh(new THREE.DodecahedronGeometry(r, 1), leaf); c.scale.y = 0.22; c.position.set(x, y, z); g.add(c); }
  return g; }
export function plant() { const g = new THREE.Group(); const p = pot(0.14, 0.2, COL.clay2); g.add(p); const stems = [];
  for (let i = 0; i < 5; i++) { const s = new THREE.Group(); s.position.y = 0.18; s.rotation.y = i / 5 * Math.PI * 2; const st = mesh(new THREE.CylinderGeometry(0.012, 0.015, 0.36, 5), M('#4f8a2e')); st.position.y = 0.18; const lf = mesh(new THREE.SphereGeometry(0.06, 8, 6), M('#5fa03a', { flatShading: true })); lf.scale.set(1, 0.3, 0.6); lf.position.y = 0.36; s.add(st, lf); g.add(s); stems.push(s); }
  g.wilt = (k) => stems.forEach((s, i) => { s.rotation.x = 0.15 + k * 1.1; s.scale.setScalar(1 - k * 0.15); s.children[1].material.color.set('#5fa03a').lerp(new THREE.Color('#9a8a3a'), k); }); g.stems = stems; g.wilt(0); return g; }
export function jug() { const g = new THREE.Group(); const b = pot(0.13, 0.3, '#d8b48a', { wall: 0.02 }); g.add(b); const sp = mesh(new THREE.CylinderGeometry(0.02, 0.035, 0.12, 8), M('#d8b48a')); sp.position.set(0.12, 0.27, 0); sp.rotation.z = -1.0; g.add(sp); return g; }
export function stream(len = 0.6) { const m = mesh(new THREE.CylinderGeometry(0.018, 0.026, len, 8, 1, true), M(COL.water, { transparent: true, opacity: 0.75, roughness: 0.1 }), false); m.geometry.translate(0, -len / 2, 0); return m; }

// the stage: ground, wall, tree, crate. o.time = day | golden | humid
export function yard(T, o = {}) {
  const humid = o.time === 'humid';
  const st = W.groundStage({ time: humid ? 'storm' : (o.time || 'day'), sun: o.sun || [18, 26, 14], fog: o.fog || (humid ? [6, 60] : [30, 260]), fov: o.fov || 40,
    palette: humid ? { sky: ['#8a929c', '#b6bcc2', '#d2d4d2'], fog: '#c2c6c6', key: '#eef0ee', ki: 1.2, ai: 1.25 } : (o.palette || {}) });
  const ground = mesh(new THREE.PlaneGeometry(200, 200), M(COL.ground, { roughness: 1 }), false); ground.rotation.x = -Math.PI / 2; st.add(ground);
  const far = st.add(W.terrain({ size: 600, segs: 70, height: 14, seed: 4, palette: 'desert', flatCenter: 60 })); far.position.y = -3.0;
  const wall = new THREE.Group(); const wl = mesh(new THREE.BoxGeometry(7, 2.6, 0.4), M(COL.wall)); wl.position.y = 1.3; wall.add(wl);
  const door = mesh(new THREE.BoxGeometry(0.9, 1.9, 0.06), M('#3f6f86')); door.position.set(1.4, 0.95, 0.21); wall.add(door);
  const win = mesh(new THREE.BoxGeometry(0.7, 0.6, 0.06), M('#2a2018')); win.position.set(-1.2, 1.6, 0.21); wall.add(win);
  wall.position.set(0.5, 0, -5); st.add(wall);
  const tree = st.add(acacia()); tree.position.set(-3.2, 0, -2.2);
  const crate = mesh(new THREE.BoxGeometry(0.7, 0.5, 0.5), M('#9a7048')); crate.position.set(1.9, 0.25, -0.6); st.add(crate);
  st.sun.shadow.camera.left = st.sun.shadow.camera.bottom = -8; st.sun.shadow.camera.right = st.sun.shadow.camera.top = 8; st.sun.shadow.camera.updateProjectionMatrix();
  return { st, ground, wall, tree, crate };
}
