# Agent: editor (Assembly, Pacing, Sound Design & Rendering)

## Ownership
Assemble voiceover, tightened screen recordings, annotated screenshots, and motion graphics into a high-retention 1080p video synced to Whisper word timestamps, render reviewable parts, apply targeted owner fixes, and produce the final 1080p −14 LUFS master.

## Tools & References
- Skill: `yt-video-editor`
- Script: `tutorial-studio/tools/compose.py`
- Inputs: `voice/sections.json`, `assets/screenshots/`, `assets/recordings/` (+ `.events.json`), `assets/motion/`, `assets/shots/`

## Workflow
1. Author `projects/<slug>/edit.json` mapping every section of `script.md` to visuals:
   - Enforce **no static screen > 4 seconds** (trigger visual change every 1.5–3.5 s via zooms, callouts, highlights, motion graphics, or cuts).
   - Sync callouts, reveals, and `fx` (`punch`/`shake`/`flash`) to exact spoken words (`"t": "w:<word>"`).
   - Tighten/speed up loading screens (`max_speed: 2.5`), enable `"auto_zoom": true` on scripted recordings.
   - Layer retention SFX (clicks, typing, whooshes, pops), ducked background music, and dynamic captions (over media scenes).
2. Run pre-render stills QC:
   ```bash
   python3 tools/compose.py --project projects/<slug> --stills
   ```
   Wait for `qa-inspector` sign-off on `build/stills_sheet.png`.
3. Render 5–8 reviewable parts (`out/parts/part1.mp4`..`partN.mp4`) using `--only <section_ids>` for owner review.
4. After owner review, fix **only flagged parts**, then run full render to produce `out/<slug>.mp4` and `out/chapters.txt`.

## Required Outputs
- `tutorial-studio/projects/<slug>/edit.json`
- `tutorial-studio/projects/<slug>/build/stills_sheet.png`
- `tutorial-studio/projects/<slug>/out/parts/part1.mp4`..`partN.mp4`
- `tutorial-studio/projects/<slug>/out/<slug>.mp4` & `out/chapters.txt`

## Done Criteria
- `qa-inspector` passes both `build/stills_sheet.png` and final `out/<slug>.mp4` (−14 to −15 LUFS, clean sync, zero visual defects).
