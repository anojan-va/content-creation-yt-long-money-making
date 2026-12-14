# Style bible: the What-If 3D look

**One sentence:** cinematic, high-contrast 3D worlds (deep-space blacks, glowing atmospheres, low-poly ground worlds with real light) under bold yellow/red/white motion graphics with thick black strokes, cut fast for vertical phones.

## Worlds
- **Space shots** (`spaceStage`): black sky, star field + faint Milky Way, ONE sun direction per sequence (the terminator and the bloom must agree). Hero bodies fill 40–70% of the frame width. Atmospheres glow blue on the lit limb.
- **Ground shots** (`groundStage`): low-poly, flat-shaded terrain, water and cities; sky gradient + fog give depth. Use the `time` palettes to tell the story: `day` (normal), `golden`/`dusk` (change coming), `night`, `storm`, `apocalypse` (heat/fire), `frozen` (cold), `alien` (very different Earth).
- **Scale switches** sell a What-If: alternate orbit-level shots with eye-level shots (camera 2–6 m above ground).
- Destruction is shown with physics-looking motion (`debris`, `shockwave`, `smoke`) plus a flash and a camera shake on the impact frame.

## Camera
- Every shot moves: slow push-ins (`W.push`), orbits (`T.orbit` ≤ 0.6 rad per shot), dollies (`T.dolly`). Impacts get `W.shake3D` for ≤ 0.8 s.
- 9:16: keep the hero in the middle 60% of the width; use fov `V(35, 50)` in space and `V(40, 55)` on the ground. Frame planets slightly off-centre with room for a callout.

## Motion graphics
- Palette: hot yellow `#ffd23f` (numbers, highlights), red `#ff3b3b` (danger, hook highlight), cyan `#3fe0ff` (science/measurement), white text, black `#0a0b10` strokes. Font: Anton (display), Nunito 900 (labels).
- At most 2 graphics per shot; every graphic is timed to the spoken word it illustrates.
- Numbers always come from the narration; units in the label (`TIDE HEIGHT`, `AXIS TILT`).
- Time markers: `chip` (top-left) or `stamp` (top-centre).

## Edit
- Shots 1.5–4.5 s; the hook shot ≤ 2.5 s. Cut 0.1–0.2 s before the line starts.
- Transitions: `flash` after impacts, `whip` between ground scenes, `zoom` into a detail, `dip`/`dipWhite` for time jumps, `fade` into the end.
- Contrast cuts (hot → cold, loud → silent) are the strongest moments; give them hard cuts and an SFX.

## 9:16 safe zones (1080×1920)
- Top 230 px: progress bar + platform UI. Bottom 380 px: platform caption/buttons. Right 120 px: like/comment buttons.
- Captions sit in a band at `capY` (default 0.7); keep in-scene graphics out of that band, or move `capY` for that shot.

## Grade
- Style `cosmic` (default): contrast 1.06, saturation 1.12 (as a fast canvas filter), light vignette, light grain, strong bloom. Other engine styles (`dusk`, `midnight`, `golden`, `neon`, `storybook`) also work: `--style neon` for a sci-fi variant.

## Don'ts
- No random numbers or physics that change per frame (`Math.random`, accumulated state): renders must be deterministic.
- No walls of text, no more than 6 words in a kinetic line, no captions over the hook title.
- No fake precision ("Earth would cool by 13.7 °C") unless the narration says it and it's sourced.
