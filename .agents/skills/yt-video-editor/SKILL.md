---
name: yt-video-editor
description: >-
  Use this skill when generating narration and Whisper word timestamps (voice),
  creating motion graphics, privacy blurs, UI callouts, or Remotion shots
  (motion-designer), assembling and rendering 1080p retention-edited video parts
  and final masters (editor), or repurposing 9:16 YouTube Shorts (shorts-clipper).
---

# Video Production, Motion Design, Voice Sync & Editing

Covers `voice`, `motion-designer`, `editor`, and `shorts-clipper` workflows inside `tutorial-studio/`.

## 1. Narration & Word-Level Sync (`voice`)

Run TTS **sequentially** (1 call at a time to avoid rate limits or memory spikes):
```bash
cd tutorial-studio
python3 tools/voice.py --project projects/<slug>
```
- Uses Kokoro voices configured in `edit.json` (`am_michael`, `am_adam`, `af_heart`, `af_nova`, `af_sky`, `bm_george`, `bf_emma`, `bf_isabella`).
- Re-record a single off-tone section: `python3 tools/voice.py --project projects/<slug> --only <section_id>`
- Use owner-recorded audio: `--recorded my_vo.wav` (auto-split via Whisper) or per-section `voice/rec_<id>.wav`.
- Output: `voice/<id>.wav` + `voice/sections.json` with exact word-level timestamps (`w`, `s`, `e`).

## 2. Motion Graphics, Privacy Blurs & Callouts (`motion-designer`)

Default to **animated motion scenes**, never static text slides.

- **HyperFrames / GSAP scenes (`tools/motion.py`):**
  Available `edit.json` `"type": "motion"` layouts: `kinetic`, `stat`, `list`, `compare`, `media`, `wall`, `fan`, `doc`, `question`, `cta`.
  - Cue list items and emphasis pulses to spoken words (`"t": "w:<word>"`).
  - Keep text-heavy motion scenes ≤ ~5 s and alternate layouts/palettes so adjacent scenes never look identical.
  - GSAP rule: any `fromTo` starting after `t=0` on an already-visible element MUST set `immediateRender: false`.
- **Animated SVG / Lottie overlays (`tools/anim_render.mjs`):**
  Render alpha overlays with `node tools/anim_render.mjs --in <file>` and attach via callout `{"anim": "assets/anim/<file>", "t": "w:<word>", "sfx": "pop"}`.
- **Remotion high-impact shots (`video-shotcraft` + `tools/shot_render.mjs`):**
  1. Choose a card from `tutorial-studio/references/shotcraft-catalog.md`.
  2. Copy its demo from `.claude/skills/video-shotcraft/` into `tutorial-studio/shotlab/src/custom/<Name>.tsx`, swap brand/copy/colors for the episode.
  3. Render at concurrency `1`:
     ```bash
     node tools/shot_render.mjs --demo custom/<Name>.tsx --out projects/<slug>/assets/shots/<name>.webm
     ```
- **Privacy Blurs for `uploads/`:**
  Blur all sensitive regions (emails, account/channel IDs, API keys, personal names/avatars) before passing assets to `editor`:
  - Images: apply strong Gaussian blur over sensitive bounding boxes via Python/Pillow (`ImageFilter.GaussianBlur(radius=18)`) and save to `assets/motion/<name>_blurred.png`.
  - Videos: apply `ffmpeg` `boxblur=20:5` overlay on masked regions (`crop` + `boxblur` + `overlay`) and save to `assets/motion/<name>_blurred.mp4`.

## 3. High-Retention Assembly & Rendering (`editor`)

Build `projects/<slug>/edit.json` following the visual types in `tools/compose.py`:
- **Pacing rule:** No static screen longer than **4 seconds**. Trigger a visual change every **1.5–3.5 seconds** (zoom-in, highlight box, callout, cut, scroll, or motion graphic).
- **Screen recordings:** Trim loading screens/dead air (`in`/`out`, `speed` up to `max_speed: 2.5`), enable `"auto_zoom": true` for `.events.json` clicks.
- **Sound design:** Sync click/typing/whoosh/pop SFX to transitions and callouts; keep background music ducked under narration.
- **Captions:** Enable dynamic captions over media/screen scenes; keep off over kinetic text scenes to avoid clutter.

### Pre-Render Stills QC
```bash
cd tutorial-studio
python3 tools/compose.py --project projects/<slug> --stills
```
Hand `build/stills_sheet.png` to `qa-inspector` before rendering full video.

### Part-by-Part Rendering (5–8 Reviewable Parts)
Render logical groups of sections so the owner can review and request targeted fixes without re-rendering the whole video:
```bash
python3 tools/compose.py --project projects/<slug> --only hook,proof
```
Copy or move each rendered part to `projects/<slug>/out/parts/part1.mp4`..`partN.mp4`.

### Final 1080p Master Merge
After fixing only owner-flagged sections, run the full master render:
```bash
python3 tools/compose.py --project projects/<slug>
```
Produces `projects/<slug>/out/<slug>.mp4` (1920x1080, 30 fps, −14 LUFS) and `projects/<slug>/out/chapters.txt`.

## 4. Optional 9:16 Shorts Repurposing (`shorts-clipper`)

Extract 2–3 high-retention 30–55 s vertical clips (`1080x1920`) from the strongest hooks/results using ffmpeg crop/pad (blurred background + sharp centered UI/motion + bold top/bottom captions) and save to `projects/<slug>/shorts/short1..3.mp4`.

## Validation
- Check `build/stills_sheet.png` and sample frames from rendered parts for legibility, framing, and zero mosaic/blank frames.
- Verify final audio loudness with ffmpeg `loudnorm` / `ebur128` (`-14` to `-15 LUFS`, no dead silence > 1.5 s).
