# Finishing: HyperFrames or Remotion

The 3D renderer (`render.mjs`) outputs `build/video_silent.mp4` (3D worlds + in-scene motion graphics). `audio/mix.py` outputs `build/mix.wav`. A **finisher** lays the reel-level graphics over that video, adds the sound and encodes `out/<title>.mp4`:
- **Hook title** (WHAT IF / subject / highlighted word) slammed in over the first shot.
- **Word-by-word captions**, 3 words per page, the spoken word lit up, page height per shot (`capY`).
- **Progress bar** at the top, **end card** (FOLLOW + sub line + bouncing arrow) on the CTA line.

Both finishers read the same **reel spec** (`compose/reel-spec.mjs` → `build/hyperframes/reel.json` or `build/reel-props.json`), so they produce the same reel; pick by preference.

```bash
node tools/compose.mjs --project projects/<slug>                      # finisher from config.compositor (default hyperframes)
node tools/compose.mjs --project projects/<slug> --with remotion      # Remotion
node tools/compose.mjs --project projects/<slug> --snapshot 1.2,9,26  # QC stills of the finished frames (fast)
node tools/compose.mjs --project projects/<slug> --build-only         # write the composition only (to edit/preview by hand)
node tools/compose.mjs --project projects/<slug> --video build/preview.mp4 --out out/preview_reel.mp4   # finish a preview range
```
Options: `--quality draft|looks|delivery` (HyperFrames, default delivery), `--workers N`, `--out FILE`, `--browser PATH` (Chrome for Remotion; by default it reuses HyperFrames' headless Chrome).

## Options in config.json → `compose`
```json
"compositor": "hyperframes",
"compose": {
  "hook": { "top": "WHAT IF", "line": "THE MOON", "hi": "DISAPPEARED?" },   // false = no hook; omitted = derived from the first line
  "highlight": ["tides", "collapse", "stable"],     // caption words always in the accent colour (numbers are automatic)
  "wordsPerPage": 3, "captionY": 0.7,               // defaults; per shot: "capY" in shots.json, "captions": false to hide
  "cta": { "line": "PART 2?", "sub": "Follow so you don't miss it" },   // default when the last line says follow/subscribe
  "progress": true,
  "theme": { "hot": "#ffd23f", "red": "#ff3b3b", "ink": "#0a0b10" }
}
```
Captions are skipped while the hook is on screen and once the end card appears.

## HyperFrames (default)
HeyGen's open-source HTML-to-video framework. `compose.mjs` writes `build/hyperframes/index.html` + `assets/` (video, mix, GSAP, fonts): the 3D render is a `<video class="clip">`, the mix an `<audio>`, and every overlay is HTML/CSS animated by one paused GSAP timeline registered as `window.__timelines.root`. Then it runs `npx hyperframes lint` and `npx hyperframes render <dir> -o out/<title>.mp4 -f <fps> -q delivery`.
- **Edit by hand / preview:** `cd build/hyperframes && npx hyperframes preview` opens HyperFrames Studio (timeline editor) at `http://localhost:3002/#project/hyperframes`; edits there are kept until the next `compose.mjs` run, so render from Studio or with `npx hyperframes render` afterwards.
- **Extras:** `npx hyperframes catalog --query "<effect>"` / `npx hyperframes add <name>` install registry blocks (transitions, lower thirds) into the composition; `npx hyperframes tts` (Kokoro voices) is what `tools/tts.py --provider kokoro` uses; `npx hyperframes transcribe` can make word timings for a recorded voiceover if faster-whisper isn't installed (convert its output to `timeline/words.json`).
- Needs Node ≥ 22 and FFmpeg. It downloads its own headless Chrome on first use (`npx hyperframes browser ensure`).
- Telemetry: compose.mjs runs it with `HYPERFRAMES_NO_TELEMETRY=1`.

## Remotion
React video framework. `compose/remotion/` is a small Remotion project (`src/WhatIfReel.jsx`: `OffthreadVideo` + `Audio` + spring-animated React overlays; size, fps and length come from the spec through `calculateMetadata`). `compose.mjs --with remotion` installs it on first use, copies the video, mix and fonts to `build/remotion-public/`, writes `build/reel-props.json`, and runs `npx remotion render src/index.jsx WhatIfReel out.mp4 --public-dir … --props …`.
- **Studio:** `cd <studio>/compose/remotion && npx remotion studio src/index.jsx --public-dir <project>/build/remotion-public --props <project>/build/reel-props.json` (after one `--build-only` run).
- **Customise:** edit `WhatIfReel.jsx` (components `Hook`, `Caption`, `Cta`); it's plain React with `spring`/`interpolate`.
- **Licence:** Remotion is free for individuals and companies up to 3 people; bigger companies need a Remotion company licence. Mention this if the user is a business.

## Without a finisher
Set `"compositor": "none"` and `"captions": true` in config.json: the engine burns its own captions (`ui2d.captions`) and shots can call `MG.whatIf`/`MG.cta`; then `python audio/mix.py` muxes `out/<title>.mp4` directly.
