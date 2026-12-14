---
name: make-whatif-reel
description: "This skill should be used when the user wants a 3D animated \"What if…?\" Reel/Short/TikTok, e.g. \"make a what if video\", \"what if the Moon disappeared\", \"what if there was no oxygen\", \"what if Earth stopped spinning\", \"make a 3D what-if reel\", \"turn this what-if script into a video\", or \"do the whole what-if video\". It runs the full pipeline: topic → script → voice (Kokoro/ElevenLabs/OpenAI/own voiceover) → word timings → 3D shot plan → Three.js worlds with canvas motion graphics → frame-by-frame render → music + SFX → finishing with HyperFrames (default) or Remotion → final 9:16 MP4."
metadata:
  version: "1.0.0"
  author: aiTrends
---

# What If 3D Studio: full reel pipeline

Turn a "What if…?" idea into a finished vertical Reel. Every frame is drawn by code: **Three.js 3D worlds** (planets, atmospheres, oceans, terrain, cities, debris, shockwaves, weather) plus **canvas motion graphics** (counters, callouts, kinetic words, banners) are captured frame by frame in headless Chromium, then a **finisher** (HyperFrames or Remotion) adds the hook title, word-by-word captions, progress bar and end card and muxes the sound. No image or video AI is used, so the planet looks the same in every shot and text stays sharp.

This plugin is built on the aiTrends 2D Studio engine (same renderer, shot API, styles, sound tools and stick-figure rig), so 2D stick-figure shots can be mixed into a reel when a human reaction helps.

**Bundled resources (this skill's base directory):**
- `kit/`: the studio (renderer, engine incl. `world3d.js` + `mograph.js`, compose finishers, tools, audio, the `examples/what-if-moon` reference reel). Install it as `whatif-3d-studio/` (see `references/install.md`).
- `references/install.md`: install, dependency table, doctor, self-test.
- `references/whatif-formula.md`: **how a What-If reel is written** (hook, escalation timeline, numbers, payoff, CTA) and the topic bank.
- `references/style-bible.md`: **the look** (worlds, camera, light, motion graphics, 9:16 safe zones, pacing). Read it before designing shots.
- `references/world3d-api.md`: the 3D world builders. `references/mograph-api.md`: the motion-graphics calls.
- `references/engine-api.md`: shot modules, config and shots.json schemas, core helpers, three-kit.
- `references/compositors.md`: HyperFrames and Remotion finishing, the reel spec, captions/hook/end-card options.
- `references/sound-design.md`: music moods, SFX library, ambience, levels.
- `references/render-qc.md`: preview, final render, speed guide, QC checklist, troubleshooting.

Stage commands from this plugin re-run one stage: `/whatif-script` (stages 1–4), `/render-reel` (5–6), `/finish-reel` (7–8).

## Golden rules
1. **One question, answered with escalating consequences.** Hook in the first second, a new consequence every 3–5 s, a payoff line, a CTA. See `whatif-formula.md`.
2. **Science first.** Numbers and claims must be defensible (say "about", "could", "over millions of years" where science is uncertain). Never invent precise figures. If unsure, keep the claim qualitative.
3. **Show it in 3D, label it in 2D.** Every line gets a literal 3D picture (the planet, the coast, the sky) and at most one or two motion-graphic labels synced to the spoken word with `wordTime()`.
4. **Draft, look, fix, then render.** Read the contact sheets and stills yourself before any long render. Rendering is slow; looking is fast.
5. **Checkpoints:** approve the script, approve the shot sheet, approve the preview. If the user is away or says "no checkpoints", take the defaults, state the assumptions, and continue.
6. **Files are the truth.** Each reel lives in `whatif-3d-studio/projects/<slug>/`; `story/shots.json` owns all timing.

## Stage 1: Intake
Ask once (AskUserQuestion when available), defaults in brackets:
- **Topic** (required): "What if the Moon disappeared?" or several topics for a series.
- **Script:** the user's own, or written by you (default) with `whatif-formula.md`. Length 25–45 s [~30 s].
- **Voice:** the user's recorded voiceover, `kokoro` (free, natural, local) [default], ElevenLabs/OpenAI (API key in env), or `espeak` (robotic draft only).
- **Finisher:** HyperFrames [default] or Remotion. **Resolution:** 1080×1920 [default] or 720p for speed. **Music + SFX:** on.

## Stage 2: Install or check the studio
Follow `references/install.md`: copy `kit/` to `whatif-3d-studio/` (skip if present), `npm install`, `python tools/verify_kit.py`, `python tools/doctor.py`, then the self-test on `examples/what-if-moon`. Report what was installed in one short list.

## Stage 3: Script, voice, timeline
Inside `whatif-3d-studio/` (use `python3` where `python` isn't Python 3):
```bash
python tools/new_project.py --preset whatif --name <slug> --title "<What If …>" [--voice <file>] [--resolution 720p]
```
- Write `projects/<slug>/input/script.txt` with one `NARRATOR: …` line per beat (from `whatif-formula.md`). Show it to the user before generating audio.
- Generated voice: `python tools/tts.py --project projects/<slug> --provider kokoro` (voices in `input/voices_kokoro.json`, e.g. `{"NARRATOR": {"voice": "am_michael", "speed": 1.05}}`). It writes `input/voiceover.wav`, `timeline/words.json` and `lines.json`.
- The user's own voiceover: copy it with `--voice`, put the script in `input/script.txt`, then `python tools/transcribe.py --project projects/<slug> --script projects/<slug>/input/script.txt --lang en --model small` (match must be ≥ 90%).
- Print the word timings; plan cuts on them.

## Stage 4: Shot plan
Read `style-bible.md`. Write `story/shots.json`: one shot per line or per consequence, 1.5–4.5 s each, contiguous, cut 0.1–0.2 s before the line. Each shot has `scene` (what we see in 3D), `in` transition, `sfx`, optional `amb`, and `capY` (caption height, 0–1, placed away from that shot's own graphics). Add the `music` plan. Set `config.compose.hook` (`{top:"WHAT IF", line:"THE MOON", hi:"DISAPPEARED?"}`) and `compose.highlight` words. Send the user a short plan (one line per shot) and continue unless they object.

## Stage 5: Build the shots
Read `world3d-api.md`, `mograph-api.md`, `engine-api.md` and the example scenes in `examples/what-if-moon/scenes/` once. Then:
1. Write reusable sets in `scenes/sets/*.js` (e.g. the beach) and shot files in `scenes/shots/NN_<group>.js` with `registerShot('<id>', { kind: '3d', init, draw, overlay })`.
2. `node render.mjs --project projects/<slug> --sheet --scale 0.4` → open every `build/sheets/sheet_XX.png`, check against `render-qc.md`, fix, repeat.
3. Check motion and timing with `--stills t1,t2,…` at key words, or `--from A --to B --scale 0.5` (writes `build/preview.mp4`).

Non-negotiables: a camera move in every shot; the key action on the key word; planets lit from one consistent sun direction within a sequence; one hero subject per frame, centred for 9:16; graphics inside the safe zone; no `Math.random`/`Date.now` (use `rng(seed)` and `t`).

## Stage 6: Render
`node render.mjs --project projects/<slug>` (background it with `nohup … &` and poll the log; it prints fps and ETA). At 1080×1920 on a 4-core CPU without GPU expect ~0.6 frames/s (30 s ≈ 25 min); 720p is ~2× faster; a desktop GPU is much faster.

## Stage 7: Sound
Read `sound-design.md` if the plan needs changes, then `python audio/mix.py --project projects/<slug>` → `build/mix.wav` (generated music by mood, SFX cues, ambience, ducking under the voice, −14 LUFS).

## Stage 8: Finish and deliver
Read `compositors.md`.
1. QC the overlays fast: `node tools/compose.mjs --project projects/<slug> --snapshot 1.2,9,26` (HyperFrames) or `--with remotion --snapshot …`. Open the PNGs.
2. Final: `node tools/compose.mjs --project projects/<slug>` (or `--with remotion`) → `out/<title>.mp4`.
3. QC the file: `ffprobe` duration ≈ shots.json duration, audio stream present, a contact sheet (`ffmpeg -i out.mp4 -vf fps=1/3,scale=270:-1,tile=6x2 sheet.png`) looks right. Send the MP4, give its location in plain words, and suggest one next tweak or the next What-If in the series.

## Defaults and judgement calls
- 25–45 s, 8–12 shots, ~60% space/planet shots and ~40% ground-level shots for scale and empathy.
- Use one big destructive moment at most (the hook), then consequences. Keep the end hopeful or awe-struck.
- Prefer real proportions where they read (Earth–Moon distance, tilt angle) and say so with a callout; exaggerate only the camera, never the facts.
- If something can't be shown literally (e.g. "evolution changes"), show its consequence in a world shot plus a kinetic word.
