# mograph.js — motion graphics drawn inside shots

```js
import * as MG from '/engine/mograph.js';     // MG.MG = palette { hot, red, cyan, white, ink, panel }
overlay(g, t, info, s) {                        // 3D shots: overlay(); 2D shots: call inside draw()
  MG.counter(g, t, { from: 0, to: -66, suffix: '%', label: 'tide height', at: local(info, 'shrink'), y: E.H * 0.3 });
}
```
All functions draw in logical units (1080×1920 for 9:16), take `t` = seconds into the shot, appear at `at`, optionally leave at `out`, and use the **Anton** display font (`FONTS.impact`) with thick ink strokes so they read on any background. Sync to speech with `wordTime(word, after)` from core.js (global seconds; subtract `info.shot.start`). A helper used in the example:
```js
const local = (info, word) => { const g = wordTime(word, info.shot.start - 0.2); return g == null ? null : g - info.shot.start; };
```

| Call | Use |
|---|---|
| `whatIf(g, t, { top:'WHAT IF', line:'THE MOON', hi:'VANISHED?', at, out, y, size })` | Hook title slam (only when not using a finisher; finishers draw their own hook) |
| `kinetic(g, t, words, { x, y, size, at, stagger, wordTimes:[…], hi:[index or WORD], hiColor, maxW, out })` | Big words popping in one by one, wraps lines; pass `wordTimes` to sync to the voice |
| `counter(g, t, { from, to, at, dur, prefix, suffix, decimals, label, x, y, size, color })` | Rolling number with a label |
| `chip(g, t, 'DAY 1', { x, y, at, bg, color, icon:true, align })` | Time marker / tag pill (top-left by default) |
| `callout(g, t, [px,py], 'THE MOON', { at, out, dx, dy, sub, color })` | Leader line from a point (use `W.toScreen`) to a label; `dx < 0` puts the label on the left |
| `steps(g, t, [{label:'1 HOUR', text:'Tides stop'}, …], { at, every, x, y, gap })` | Consequence timeline rail |
| `meterBar(g, t, { label, value:0..1, at, x, y, w, color, valueText })` | How-much bar |
| `reticle(g, t, [px,py], { r, at, color, label })` | Target lock on an object |
| `stamp(g, t, 'MILLIONS OF YEARS LATER', { at, out, y, size })` | Type-on time stamp (auto-shrinks to fit) |
| `banner(g, t, 'COASTS COLLAPSING  •  ', { at, y, color })` | Scrolling warning tape |
| `flash(g, t, at, dur, color)` / `glitch(g, t, at, dur, amount)` | Punctuation on impacts / cuts |
| `cta(g, t, { at, line, sub })` | End card (when no finisher is used) |
| `scrim(g, { top, bottom })` | Darken top/bottom so text reads over bright 3D |

Layout rules for 9:16 (1080×1920): keep text between y ≈ 230 and 1500 and x 60–1020; the Reels UI covers the top ~12% and the bottom ~20%. Leave the caption band free (each shot's `capY` in shots.json, default 0.7 × height). One or two graphics per shot, max.
