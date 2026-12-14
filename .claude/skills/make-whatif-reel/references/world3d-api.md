# world3d.js — 3D worlds

```js
import * as W from '/engine/world3d.js';      // also re-exports THREE: new W.THREE.Group()
registerShot('s05', { kind: '3d',
  init(T, info) { const st = W.spaceStage({ sunDir: [-1, 0.2, 0.6] }); const earth = st.add(W.earth({ r: 2, sunDir: st.sunDir })); return { stage: st, earth }; },
  draw(s, t, info, T) { s.earth.update(t); T.orbit(s.stage.camera, t, { target: [0, 0, 0], radius: [9, 8], height: [1, 2], from: 0.2, to: -0.2, dur: info.dur }); },
  overlay(g, t, info, s) { MG.callout(g, t, W.toScreen(s.earth, s.stage.camera), 'EARTH', { at: 0.5 }); } });
```
`init` runs once per shot (return `{ stage, …anything }`); `draw` runs every frame and must set everything from `t` (positions, visibility, opacity), never accumulate. `T` is three-kit (`T.box cyl cone sphere plane ground mat basic canvasTex orbit dolly figure3D building tree3D …`, see engine-api.md). Every builder that animates has `.update(t, …)`.

## Stages
- `W.spaceStage({ sunDir:[x,y,z], stars:7000|false, milkyWay:0.55|false, bloom:0.9, fov, sunColor, sunIntensity, ambient })` → three-kit stage plus `.sunDir` (normalized `THREE.Vector3`, pass it to `earth`/`atmosphere` so the shader's terminator matches the light), `.stars`, `.milky`. Camera far plane 3000. fov defaults to `V(35, 50)` (wider in 9:16).
- `W.groundStage({ time, sun:[x,y,z], fog:[near,far], fov, sunSize, palette, envIntensity, stars })` → stage with a gradient sky dome, sun disc, sky-reflection environment map (water and metal pick it up), stars at night. `time`: `day golden dusk night storm apocalypse frozen alien`. Stage fields: `scene camera sun (DirectionalLight) hemi composer add()`; tweak lights per frame for "it gets darker" (`s.stage.sun.intensity`, `s.stage.hemi.intensity`, `s.stage.scene.environmentIntensity`).

## Space bodies
- `W.earth({ r:2, sunDir, clouds:0.9|false, night:1, day:1, seed:7, phase, spin:0.05, tilt:0.41, atmosphere:true, atmoColor, atmoStrength, frozen, dry, burnt, dark, tint })` → Group with procedural continents, oceans with sun glint, ice caps, city lights on the night side, cloud layer and atmosphere halo. `.update(t, speed)` spins it. Live looks: `earth.uniforms.nightK.value = 0` (lights out), `.dayK.value` (sun dims), `.tint.value.set('#ff8060')` (burning). Variant textures: `frozen` (snowball), `dry` (no oceans), `burnt`, `dark` (no city lights).
- `W.moon({ r:0.55, seed, phase, spin })` → cratered Mesh lit by the stage sun; `.material.emissive` + `.emissiveIntensity` for "red hot".
- `W.sun({ r:3, color })` → hot core + layered halos (blooms); `.update(t)` pulses. Place far along `st.sunDir` (e.g. ×300).
- `W.planet({ r, type:'mars'|'ice'|'lava'|'jupiter'|'neptune'|'gas', rings, ringColor, atmosphere:true|'#hex', sunDir, seed })`; `.update(t)`.
- `W.rings({ inner, outer, color })`, `W.orbitLine(radius, { dashed, color, opacity })`, `W.atmosphere(r, color, sunDir, { scale:1.15, power:3, strength:1.4 })`.
- `W.asteroidBelt({ inner, outer, count, thickness, size, color })`; `.update(t)` orbits (Keplerian-ish speed).
- `W.starfield({ count, radius, seed })`, `W.milkyWay({ opacity })`, `W.glow(color, size, opacity)` (additive sprite: halos, flares, explosions, city glows).

## Destruction and particles
- `W.debris({ count:400, radius, speed, spread, size, color, hot:'#ff7a2a', gravity, dir:[x,y,z] })` → instanced rocks. `.update(tSinceBreak)`; negative t hides them. Run it **backwards** (`update(T0 - t)`) to reassemble something.
- `W.shockwave({ r0, r1, dur, color, flash })` → expanding ring + flash; `.update(tSinceBlast)`. Rotate the group to tilt the ring.
- `W.plume({ count, origin, area, rise, drift, color|[colors], additive, size, life, opacity, grow })`, presets `W.smoke({…})`, `W.fire({…})`; `.update(t)` (loops seamlessly).
- `W.precip({ type:'rain'|'snow'|'ash'|'embers', count, area, height, wind, center })`; `.update(t)`.

## Ground worlds
- `W.ocean({ size:400, segs:120, color, amp:0.6, flat:true, glow, glowK })` → low-poly animated sea. `.update(t, { tide, amp })`, tide in metres (negative = water drops). Pair it with a sloped shore (see `examples/what-if-moon/scenes/sets/beach.js`) so a tide change is visible.
- `W.terrain({ size, segs, height, seed, palette:'green'|'desert'|'snow'|'burnt'|'alien', flatCenter })` → low-poly hills with vertex colours; flat area of radius `flatCenter` around the origin for the action.
- `W.city({ blocks, spacing, height, lit, glow, color, center })` → instanced skyline with glowing windows.
- `W.skyDome(colors, { sunDir, sunColor, sunSize })` (groundStage adds one).
- `W.label3D('384,400 km', { size, color, bg })` → camera-facing text sprite in 3D space.
- People: `T.figure3D(outfit, { rim, pose, s })` (the stick figure from the 2D rig, `.setPose('cheer')`); for crowds use `T.crowd3D`.

## Camera and helpers
- `T.orbit(camera, t, { target, radius:[a,b], height:[a,b], from, to, dur })`, `T.dolly(camera, t, [[0,{pos,look,fov}], [dur,{…}]])`.
- `W.push(camera, t, { from:[x,y,z], to:[x,y,z], target, dur, fov:[a,b], e: ease.out })`.
- `W.shake3D(camera, t, amp, freq)` after orbit/dolly/push for impacts and rumble.
- `W.toScreen(object|[x,y,z], camera)` → `[x, y, inFront]` in logical 2D units, to anchor `MG.callout` / `MG.reticle` in the overlay.
- `W.fade(object, k)` → set opacity on a whole group. `W.noise3 / W.fbm3` deterministic noise for your own procedural meshes.

## Performance notes
- Procedural textures (Earth, Moon, planets, Milky Way) are built once and cached for the whole render; the first 3D shot takes ~1–2 s to boot.
- Keep instanced counts sensible on CPU rendering: debris ≤ 800, precip ≤ 6000, asteroid belts ≤ 2500, ocean segs ≤ 140.
- Only two 3D shot states are kept alive; `init` must be cheap enough to rebuild (a few hundred ms).
