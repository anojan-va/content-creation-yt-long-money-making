---
name: yt-channel-producer
description: >-
  Use this skill when producing a long-form (10–15 min) faceless YouTube video
  for the online money making / YouTube growth / AI tutorial channel, or when
  coordinating the 5-wave Antigravity /swarm production pipeline from topic
  research through final master render and SEO packaging.
---

# YouTube Channel Producer & Swarm Orchestrator

Coordinates the end-to-end production of high-retention 16:9 (`1920x1080`) long-form YouTube videos (10–15 min) in `tutorial-studio/projects/<slug>/`.

Read [format-playbook.md](../../../tutorial-studio/references/format-playbook.md) before starting a new episode.

## Project Directory Structure

Scaffold each episode with:
```bash
cd tutorial-studio && python3 tools/new_project.py --name <slug> --title "<title>" --voice am_michael
```

Expected episode layout inside `tutorial-studio/projects/<slug>/`:
- `research.md` — Outlier research, verified stats/RPM ranges, competitor angles
- `script.md` — Full narration script (`## id | Chapter title` sections, 1,700–2,400 words)
- `parts/p1.txt`..`pN.txt` — Script split cleanly into 5–8 reviewable parts at section boundaries
- `capture_list.json` — Machine-readable manifest of all required screenshots and screen recordings
- `uploads/` — Owner-supplied private/logged-in dashboard screenshots or raw clips (YouTube Studio, AdSense, Stripe)
- `assets/screenshots/` — Clean 1080p/2x PNGs + `manifest.json`
- `assets/recordings/` (or `rec/`) — Smooth 1080p MP4 screen walkthroughs + `.events.json`
- `assets/motion/` & `assets/shots/` — HyperFrames/GSAP motion scenes, Lottie/SVG anims, Remotion shots, blurred uploads
- `voice/` — Sequential Kokoro WAVs (`<id>.wav`) + Whisper word timestamps (`sections.json`)
- `edit.json` — Timeline specification for `tools/compose.py`
- `build/stills_sheet.png` — Pre-render stills contact sheet for QA
- `qa_report.md` — Independent QA pass/fail log with exact fix instructions
- `out/parts/part1.mp4`..`partN.mp4` — 5–8 reviewable rendered parts
- `out/<slug>.mp4` & `out/chapters.txt` — Final 1080p −14 LUFS master + chapter timestamps
- `thumb/option1..3.png` & `metadata.md` — 3 high-CTR thumbnails, 3 titles, SEO description, disclaimers, ~20 tags
- `shorts/short1..3.mp4` — Optional 9:16 YouTube Shorts

## `capture_list.json` Schema

Every visual capture planned by `scriptwriter` must follow this JSON structure:
```json
{
  "project": "<slug>",
  "captures": [
    {
      "id": "shot_01_pricing",
      "part": "p2",
      "type": "screenshot",
      "url": "https://example.com/pricing",
      "viewport": [1920, 1080],
      "scale": 2,
      "fullPage": false,
      "cropSelector": "#pricing-table",
      "dismissPopups": true,
      "highlightTarget": "Free tier column",
      "notes": "Ensure no cookie banner covers the pricing cards"
    },
    {
      "id": "rec_01_workflow",
      "part": "p3",
      "type": "recording",
      "url": "https://example.com/app",
      "viewport": [1920, 1080],
      "fps": 30,
      "expectedDurationSec": 18,
      "steps": [
        {"goto": "https://example.com/app", "dismissPopups": true},
        {"wait": 1200},
        {"click": "text=Try Free"},
        {"type": ["textarea", "Generate a 3D script about..."], "delay": 45},
        {"highlight": ".output-card", "ms": 1800}
      ],
      "highlightTarget": ".output-card"
    },
    {
      "id": "priv_01_studio_rpm",
      "part": "p1",
      "type": "private_upload_or_mockup",
      "source": "uploads/yt_studio_rpm.png",
      "blurTargets": ["channel email", "channel ID", "account avatar"],
      "fallback": "animated_rpm_chart_mockup",
      "notes": "Use real upload if present in uploads/, otherwise clearly labeled educational mockup"
    }
  ]
}
```

## 5-Wave Swarm Execution Plan

Agent role blueprints live in `.agents/agents/`. Spawn workers in waves using their blueprint instructions:

### Wave 1 — Strategy & Script (Sequential)
1. Spawn `niche-researcher` (`.agents/agents/niche-researcher.md`): run `tools/research.py`, verify current facts/RPMs/pricing, write `research.md`.
2. Spawn `scriptwriter` (`.agents/agents/scriptwriter.md`): write `script.md` (hook 30–60s → proof → tools → steps → result → mistakes → monetize → looped CTA), split into `parts/p1..pN.txt`, and generate `capture_list.json`.
3. **Human Gate 1 (optional):** Present script angle, key claims, and `capture_list.json` (especially any `private_upload_or_mockup` items) so the owner can approve and drop private clips into `uploads/`.

### Wave 2 — Parallel Production (4 Agents Concurrently)
Launch simultaneously:
- `voice` (`.agents/agents/voice.md`): run `tools/voice.py` sequentially (1 TTS call at a time) + Whisper timestamps.
- `browser-screenshotter` (`.agents/agents/browser-screenshotter.md`): run `tools/screenshot_browser.mjs` on all `type: "screenshot"` entries.
- `screen-recorder` (`.agents/agents/screen-recorder.md`): run `tools/record_browser.mjs` on all `type: "recording"` entries.
- `packaging` (`.agents/agents/packaging.md`): draft 3 title options, description skeleton, and 3 thumbnail concepts.

*(If the episode teaches a 2D/3D viral showcase, also render the showcase clip using `aitrends-2d-studio/` or `whatif-3d-studio/` and place it in `projects/<slug>/assets/`.)*

### Wave 3 — Enhancement & Independent QA Gate (Parallel + Feedback Loop)
- `motion-designer` (`.agents/agents/motion-designer.md`): build animated zooms, callouts, RPM/workflow charts (`tools/motion.py`, `tools/anim_render.mjs`, `tools/shot_render.mjs`), and apply privacy blurs to `uploads/`.
- `qa-inspector` (`.agents/agents/qa-inspector.md`): inspect every screenshot and recording at full resolution; write `qa_report.md`. Any rejected asset goes directly back to `browser-screenshotter` or `screen-recorder` until 100% pass.

### Wave 4 — Edit, Stills QA & Part Rendering
1. `editor` (`.agents/agents/editor.md`): assemble `edit.json` synced to Whisper word timestamps, run `python3 tools/compose.py --project projects/<slug> --stills`.
2. `qa-inspector`: inspect `build/stills_sheet.png` (framing, legibility, no >4s static screens, privacy blurs).
3. `editor`: render 5–8 reviewable parts (`out/parts/part1.mp4`..`partN.mp4`) using `--only`.
4. **Human Gate 2:** Present parts to the owner for review and collect targeted fix notes.

### Wave 5 — Final Merge, Final QA & Packaging (Parallel)
- `editor`: re-render ONLY flagged parts, merge into `out/<slug>.mp4` (1080p, −14 LUFS).
- `qa-inspector`: verify final loudness (−14 to −15 LUFS), audio/visual sync, and YouTube monetization compliance.
- `packaging`: sync final chapter timestamps from `out/chapters.txt` into `metadata.md` / `out/description.md` and render 3 thumbnail options (`thumb/option1..3.png`).
- *(Optional)* `shorts-clipper` (`.agents/agents/shorts-clipper.md`): cut 2–3 vertical 9:16 Shorts (`shorts/short1..3.mp4`).
- **Human Gate 3:** Present final master, 3 thumbnails, and 3 title options for owner selection.

## Validation Checklist
- All `capture_list.json` entries passed `qa_report.md`.
- `out/<slug>.mp4` is 1920x1080, −14 to −15 LUFS, with no static screen > 4 s.
- `metadata.md` matches `out/chapters.txt` and includes affiliate + educational/earnings disclaimers.
