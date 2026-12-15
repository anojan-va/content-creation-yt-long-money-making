# Agent Guide: Faceless YouTube Channel — Online Money Making & AI Video Studio

This repository powers an automated, multi-agent (Antigravity `/swarm` & subagents, Claude Code, Codex, Cursor) video production pipeline for a faceless YouTube channel focused on **online money making, YouTube growth/monetization (RPM/CPM), AI workflows, and step-by-step tool walkthroughs**.

Target style & format reference: `tutorial-studio/references/format-playbook.md` (modeled on `@aiTrends-channel`, `@aiGoretksa`, `@MIRFANStudios`, `@preparemytech`). `CLAUDE.md` holds matching project notes.

---

## Antigravity Workspace Skills & Studio Skills

### Antigravity Channel Pipeline Skills (`.agents/skills/`)
- **`yt-channel-producer`** (`.agents/skills/yt-channel-producer/SKILL.md`) — End-to-end 5-wave `/swarm` coordinator, `capture_list.json` schema, and episode workflow
- **`web-capture`** (`.agents/skills/web-capture/SKILL.md`) — `browser-screenshotter` (`screenshot_browser.mjs`), `screen-recorder` (`record_browser.mjs`), and `uploads/` hybrid private-dashboard handling
- **`yt-video-editor`** (`.agents/skills/yt-video-editor/SKILL.md`) — Sequential narration + Whisper sync, HyperFrames/GSAP/Remotion motion graphics, privacy blurs, part rendering, and 9:16 Shorts repurposing
- **`yt-qa-packaging`** (`.agents/skills/yt-qa-packaging/SKILL.md`) — Independent QA audit, YouTube monetization compliance, 3 high-CTR thumbnails, titles, chapters, and SEO metadata
- **Agent role blueprints:** `.agents/agents/<name>.md`

### Studio & Showcase Skills (`.claude/skills/`)

| Task | Skill |
|---|---|
| Long-form 16:9 tutorial end to end (research → script → voice → edit → thumbnail → SEO) | `.claude/skills/make-tutorial/SKILL.md` |
| "N GitHub repos that make Claude insane at X" listicle + showcase clips | `make-tutorial` + `tutorial-studio/showcase/README.md` |
| Cinematic shots / product promo animations (Remotion shot cards) | `.claude/skills/video-shotcraft/SKILL.md` (catalog: `tutorial-studio/references/shotcraft-catalog.md`) |
| 2D stickman explainer from a voiceover (aiTrends style) | `.claude/skills/make-2d-video/SKILL.md` (sub-steps: `new-video`, `render-video`, `video-sound`, `video-styles`) |
| Cartoon skit / talking-character Reel | `.claude/skills/new-reel/SKILL.md` |
| Short plot-twist stickman Reel | `.claude/skills/twist-skit/SKILL.md` |
| 3D "What if…?" Reel (Three.js worlds) | `.claude/skills/make-whatif-reel/SKILL.md` (sub-steps: `whatif-script`, `render-reel`, `finish-reel`) |

The 2D/3D studio skills come from the `aitrends-2d-studio` and `whatif-3d-studio` plugins; their code kits live at the repo root (`aitrends-2d-studio/`, `whatif-3d-studio/`). When those skills say `kit/`, use the root folder (see each `KIT.md` and `.claude/skills/README.*.md`).

---

## Agent Roster (1 Coordinator + 9 Specialized Agents + 1 Optional)

When running a full episode via `/swarm`, the **Coordinator (Channel Producer / Showrunner)** owns the episode brief, spawns workers in waves (using `.agents/agents/<name>.md`), enforces quality/compliance rules, and manages human review gates.

| Agent | Role | Primary Skill / Tooling | Key Outputs |
|---|---|---|---|
| **coordinator** | Channel Producer / Showrunner | `yt-channel-producer` | Episode brief, wave orchestration, human gates |
| **niche-researcher** | Trend, Competitor & Fact Research | `tutorial-studio/tools/research.py` | `research.md` (≥3x outliers, verified facts) |
| **scriptwriter** | Retention Script & Capture Planner | `yt-channel-producer` | `script.md`, `parts/p1..pN.txt`, `capture_list.json` |
| **browser-screenshotter** | Live Web & UI Screenshot Capture | `web-capture`, `screenshot_browser.mjs` | `assets/screenshots/<id>.png`, `manifest.json` |
| **screen-recorder** | Automated 1080p Screen Recording | `web-capture`, `record_browser.mjs` | `assets/recordings/<id>.mp4`, `.events.json` |
| **director** | Shot Plan Before Any Scene (real sources, split screens, calendars, no repeats, SFX only with meaning) | `.agents/agents/director.md`, `page_capture.mjs`, `motion.py` | `director.md` → `build_edit.py` → `edit.json` |
| **voice** | Narration & Whisper Timing Producer | `yt-video-editor`, `voice.py` | `voice/<id>.wav`, `voice/sections.json` |
| **motion-designer** | UI Callouts, Charts, Blurs & B-Roll | `yt-video-editor`, `motion.py`, `anim_render.mjs`, `shot_render.mjs` | `assets/motion/`, `assets/shots/`, blurred `uploads/` |
| **editor** | Assembly, Pacing, SFX & Rendering | `yt-video-editor`, `compose.py` | `build/stills_sheet.png`, `out/parts/partN.mp4`, `out/<slug>.mp4` |
| **qa-inspector** | Independent Visual, Audio & Policy QA | `yt-qa-packaging` | `qa_report.md` (pass/fail + exact fix instructions) |
| **packaging** | Thumbnails, Titles & YouTube SEO | `yt-qa-packaging`, `thumbnail.py` | `thumb/option1..3.png`, `metadata.md` / `out/description.md` |
| **shorts-clipper** *(opt.)* | 9:16 YouTube Shorts Repurposing | `yt-video-editor` | `shorts/short1..3.mp4` |

---

## Execution Waves & Human Review Gates

1. **Wave 1 — Strategy & Script (Sequential):** `niche-researcher` → `scriptwriter` (`script.md`, `parts/`, `capture_list.json`).
   - *Human Gate 1 (optional):* Approve script, factual claims, and tool list; drop any private/logged-in dashboard clips or screenshots into `projects/<slug>/uploads/`.
2. **Wave 2 — Parallel Production (4 agents concurrently):** `voice` (sequential TTS calls) + `browser-screenshotter` + `screen-recorder` + `packaging` (draft titles/concepts).
3. **Wave 3 — Enhancement & Independent QA Gate (Parallel + Feedback Loop):** `motion-designer` builds zooms, charts, cards, and privacy blurs; `qa-inspector` audits every screenshot and recording at full resolution and rejects defective assets back to `browser-screenshotter` / `screen-recorder` until 100% pass.
4. **Wave 4 — Director Pass, Edit, Stills QA & Part Rendering:** `director` writes `director.md` (shot plan) first; then `editor` builds `edit.json` from it and renders `--stills` → `qa-inspector` checks `build/stills_sheet.png` → `editor` renders 5–8 reviewable parts (`part1.mp4`..`partN.mp4`).
   - *Human Gate 2:* Owner reviews parts and flags any targeted fixes.
5. **Wave 5 — Final Merge & Packaging (Parallel):** `editor` fixes only flagged parts and merges final 1080p master → `qa-inspector` runs final loudness (−14 to −15 LUFS), sync, and compliance check → `packaging` finalizes chapter timestamps in `metadata.md` and 3 thumbnails.
   - *Human Gate 3:* Owner selects final thumbnail and title.

---

## Toolbox (Where Each Engine Lives & How to Run It)

| Engine | Used for | Where / how |
|---|---|---|
| Playwright + Chrome | 1080p/2x popup-free web screenshots | `tutorial-studio/tools/screenshot_browser.mjs` |
| Playwright + ffmpeg | Scripted 1080p30/60 MP4 screen recordings + `.events.json` | `tutorial-studio/tools/record_browser.mjs` |
| HyperFrames + GSAP | Motion-graphics scenes (kinetic text, stats, lists, repo cards, terminals, media frames) | `tutorial-studio/tools/motion.py`, called by `tools/compose.py` from `edit.json` (`"type": "motion"`) |
| Remotion 4.0.484 | `video-shotcraft` shot cards | `tutorial-studio/shotlab` + `node tools/shot_render.mjs --demo ... --out x.mp4` (concurrency 1 without a GPU) |
| Lottie / SVG | Animated callouts with alpha | `tutorial-studio/tools/anim_render.mjs`; callouts take `"anim": "file"` |
| three.js + Rapier physics | Real-physics 3D clips (React Three Rapier engine) | `tutorial-studio/showcase/physics` (`npm install && npm run render`) |
| Three.js worlds | 3D What-if reels | `whatif-3d-studio/` kit (`world3d.js`, `mograph.js`) |
| Manim | Math / explainer animations | `tutorial-studio/showcase/manim/epicycles.py` (Manim in a venv; use `Text`, not `MathTex`, without LaTeX) |
| Blender (bpy) | 3D product / icon scenes, Blender MCP | `tutorial-studio/showcase/blender/icons_pedestal.py` (`blender -b -P ... -- --out ...`) |
| pixelfx | Pixel-art effects and acted moves | Cloned by `showcase/install_engines.sh`; montage via `showcase/pixelfx_montage.sh` |
| Lemo-Opuscar | 99 code-made film styles (tilt-shift city...) | Cloned by `showcase/install_engines.sh` (not vendored: docs are CC BY-NC) |
| librosa | Beat detection, beat-synced cuts | `showcase/beat_cut.py` + `showcase/beat_view.py` |
| Kokoro TTS / faster-whisper | Free voice + word timings | `tutorial-studio/tools/voice.py` (TTS words re-aligned to script spelling) |
| Pollinations | AI images for thumbnails | `tutorial-studio/tools/thumbnail.py` |

## Setup on a New Machine

```bash
./setup.sh                                   # pip, npm (all studios, shotlab), espeak-ng
tutorial-studio/showcase/install_engines.sh  # optional: Lemo-Opuscar, pixelfx, Rapier, Blender MCP, Manim venv, librosa
```
Needs Node 20+, Python 3.11+, `ffmpeg`, and Chrome/Chromium (Playwright). Set `CHROME_PATH` / `PLAYWRIGHT_CHROME` to `/usr/bin/google-chrome` or `/opt/pw-browsers/chromium` if needed.

## Worked Examples (Copy Their Structure)
- `tutorial-studio/projects/claude-motion-repos-3min/` — 3-min "7 GitHub repos" video (repo cards, terminals, showcase clips)
- `tutorial-studio/projects/animation-demonetized-3min/` — 3-min explainer built only from motion scenes
- `tutorial-studio/projects/whatif-3d-sample/`, `ai-demonetized-sample/` — 1-minute samples

---

## Mandatory Quality, Technical & Policy Rules

- **Video output format:** 16:9 `1920x1080` (30 or 60 fps), H.264 (`yuv420p`), target 10–15 minutes (~1,700–2,400 words at ~140–160 WPM; each YouTube chapter section ≥ 10 s).
- **Retention editing:** Never leave a static screen for > 4 seconds (visual change every 1.5–3.5 s via zooms, callouts, cuts, or motion). Default to HyperFrames/GSAP `motion` scenes rather than static text cards.
- **Word-level sync:** Narration is written word-for-word; TTS runs **sequentially** (1 call at a time). Sync callouts, zooms, list reveals, and SFX to Whisper word timestamps (`"t": "w:<word>"`).
- **Private / logged-in dashboards (Hybrid Workflow):** Never attempt to bypass logins, 2FA, or CAPTCHAs. Use owner-supplied files in `projects/<slug>/uploads/` (automatically blurred for emails, IDs, API keys, and personal data) or clearly-labeled educational UI/chart mockups.
- **Independent QA:** `qa-inspector` MUST be a separate agent from capture and editing agents. Reject cookie banners, popups, wrong URLs, clipped UI, blurry text, unblurred PII, >4s static frames, or loudness outside −14 to −15 LUFS.
- **YouTube Monetization Compliance:**
  - Original scripts only; facts from verified research or each tool's own README; never invent income claims, RPM numbers, or view statistics.
  - No deceptive earnings guarantees or fake proof; label educational examples/projections explicitly.
  - Never copy characters, logos, or full footage from reference channels; showcase clips built in `aitrends-2d-studio/` or `whatif-3d-studio/` are safe.
  - Include affiliate & educational/earnings disclaimers in `metadata.md` / `description.md`.
- **Hard-won technical rules:**
  - GSAP: any `fromTo` starting after `t=0` on an already-visible element needs `immediateRender: false`; GSAP overrides CSS `translate`, so center with `xPercent`/`yPercent`.
  - Check a contact sheet (`ffmpeg ... tile=`) of every render before using it; software-GL renders can come out tiled. Remotion renders MUST stay at concurrency `1`.
  - Never burn a clip's own subtitles under ours: crop or re-render without its HUD.
  - Media files (`*.mp4`, `*.wav`, `*.webm`) are git-ignored; commit scripts, specs (`edit.json`, `capture_list.json`, `thumb.json`), research, QA reports, and metadata only.
