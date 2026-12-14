# Rendering, QC and troubleshooting

## Render

**Preview first.** `node render.mjs --project projects/my-reel --from 0 --to 8 --scale 0.5` writes `build/preview.mp4`. Sample stills from it, then send the user a contact sheet (and optionally a finished preview: `node tools/compose.mjs --project projects/my-reel --video build/preview.mp4 --out out/preview.mp4`) before the long render.

**Final render:**
```bash
node render.mjs --project projects/my-reel [--workers N] [--format jpeg]      # -> build/video_silent.mp4
python audio/mix.py --project projects/my-reel                                # -> build/mix.wav
node tools/compose.mjs --project projects/my-reel [--with remotion]           # -> out/<title>.mp4
```
- Workers default to half the CPU threads (max 8). Each worker is a separate Chromium. Lower the count if RAM is short (about 0.6–1.5 GB per worker at 1080p, more at 4K).
- On machines without a GPU (most Linux servers), Chromium uses SwiftShader (`--gl swiftshader`, the default on Linux). On Windows and macOS desktops the GPU is used (`--gl auto`).
- **Speed guide** (frames = seconds × 30): measured 3D reels at 1080×1920 on a 4-core cloud CPU without GPU: ~0.6 frames/s, so a 29 s reel took ~25 min; 720p is ~2× faster. The finisher adds ~1–3 min. A modern 8-core desktop is ~3–5× faster, and a GPU helps the 3D shots most. Budget accordingly, and for 10-minute videos at 4K plan for a long or overnight render. Long renders should run in the background (`nohup … &` or a separate terminal) while you poll the log.
- `--format jpeg` speeds up capture (~1.5×) with negligible quality loss.
- **Partial re-render after a fix:** re-run the whole video (simple and safe), or render only the changed range with `--from/--to --out build/fix.mp4` and splice it in with ffmpeg if you're comfortable.
- **Final QC:** `ffprobe` duration ≈ the shots.json duration, audio present, then make a contact sheet of the final file with ffmpeg (`-vf fps=1/10,scale=320:-1,tile=6x5`) and look at it.


## QC checklist (run on every contact sheet)
- [ ] No `MISSING SHOT` or red `ERROR` frames, and the console printed no shot errors.
- [ ] Each picture shows its `line` literally, and the key action (break, flash, counter) lands on the key word.
- [ ] Space: one consistent sun direction; terminator, atmosphere glow and bloom agree; hero body 40–70% of frame width, not clipped (unless intended).
- [ ] Ground: horizon readable, the changing thing (tide, sky, ice) is clearly visible; no black, backlit-only frames.
- [ ] Graphics: ≤ 2 per shot, inside the 9:16 safe zone, not in the caption band (`capY`), numbers match the narration.
- [ ] Every shot has camera motion; impacts have shake + flash; contrast cuts are hard cuts.
- [ ] Finisher snapshots: hook title readable over shot 1, captions one page at a time and on their band, end card on the CTA.
- [ ] Audio: voice clear, music ducked, SFX on the right frames, about −14 LUFS; final duration = shots.json duration.

## Troubleshooting
- **Fonts look like serif defaults** → the `@fontsource` packages are missing. Run `npm install` in whatif-3d-studio.
- **`Player failed to boot`** → read the message. Usually it's a JSON syntax error in shots.json/config.json or an import path in a scene. Scene import errors are listed at the end of a render.
- **WebGL or 3D shot black** → add `--gl swiftshader`, and check the console for Three.js errors (a misspelt builder or a missing `return {stage}` in init).
- **Out of memory or crashes at 4K** → use `--workers 1` or `2`, and avoid huge blur amounts on 4K (blur cost scales with resolution).
- **3D shot looks flat/black** → check the sun direction vs. the camera (you may be looking at the night side), raise `envIntensity` / hemi intensity on ground stages, keep the ocean `amp` ≥ 0.3 so waves catch light.
- **HyperFrames render fails** → `npx hyperframes doctor`, `npx hyperframes browser ensure`, Node ≥ 22. Lint warnings print the fix. **Remotion can't download Chrome** → pass `--browser <path>` (compose.mjs reuses `npx hyperframes browser path` automatically).
- **Captions out of sync** → regenerate `timeline/words.json` (tts.py or transcribe.py) and re-run compose.mjs; captions come from word timings, not from shots.
- **Whisper slow** → use `--model base`. **Script match < 90%** → the wrong script or audio. Ask the user.
- **The video is longer or shorter than the audio** → `story.duration` must equal the last shot's `end`. Re-run `beats.py --force` or fix by hand.
- **PyAV/`av` errors from faster-whisper** → the tools decode audio with ffmpeg themselves, so just ensure ffmpeg is on PATH.
- **Windows paths** → quote paths with spaces. Use `python` (or `py -3`) instead of `python3`.
