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
| **director** | Creative Director & Visual Showrunner (shot plan before capture/editing: real media, split-screens, calendars, varied designs, restrained SFX) | `.agents/agents/director.md`, `fetch_v5_real_media.mjs`, `capture_v4_sources.mjs`, `page_capture.mjs` | `director_plan.md` / `director.md`, real-media `capture_list.json` |
| **browser-screenshotter** | Real Media, Live Web & YouTube Capture | `web-capture`, `capture_v4_sources.mjs`, `fetch_v5_real_media.mjs`, `screenshot_browser.mjs` | `assets/screenshots/<id>.png`, `*_boxes.json`, live YouTube thumbs/Shorts |
| **screen-recorder** | Automated 1080p Screen Recording | `web-capture`, `record_browser.mjs` | `assets/recordings/<id>.mp4`, `.events.json` |
| **voice** | Narration & Whisper Timing Producer | `yt-video-editor`, `voice.py` | `voice/<id>.wav`, `voice/sections.json` |
| **motion-designer** | UI Callouts, Charts, Blurs & B-Roll | `yt-video-editor`, `motion.py`, `anim_render.mjs`, `shot_render.mjs` | `assets/motion/`, `assets/shots/`, blurred `uploads/` |
| **editor** | Assembly, Pacing, SFX & Rendering | `yt-video-editor`, `compose.py` | `build/stills_sheet.png`, `out/parts/partN.mp4`, `out/<slug>.mp4` |
| **qa-inspector** | Independent Visual, Audio & Policy QA | `yt-qa-packaging` | `qa_report.md` (pass/fail + exact fix instructions) |
| **packaging** | Thumbnails, Titles & YouTube SEO | `yt-qa-packaging`, `thumbnail.py` | `thumb/option1..3.png`, `metadata.md` / `out/description.md` |
| **shorts-clipper** *(opt.)* | 9:16 YouTube Shorts Repurposing | `yt-video-editor` | `shorts/short1..3.mp4` |

---

## Execution Waves & Human Review Gates

1. **Wave 1 — Strategy, Script & Direction (Sequential):** `niche-researcher` → `scriptwriter` (`script.md`, `parts/`) → `director` (`director_plan.md`, real-media `capture_list.json` enforcing real photos/thumbnails/video first, split-screens for multi-item facts, varied visual designs, date-calendar rules, and selective SFX).
   - *Human Gate 1 (optional):* Approve script, director's plan, factual claims, and tool list; drop any private/logged-in dashboard clips or screenshots into `projects/<slug>/uploads/`.
2. **Wave 2 — Parallel Production (4 agents concurrently):** `voice` (sequential TTS calls) + `browser-screenshotter` + `screen-recorder` + `packaging` (draft titles/concepts).
3. **Wave 3 — Enhancement & Independent QA Gate (Parallel + Feedback Loop):** `motion-designer` builds zooms, charts, cards, and privacy blurs; `qa-inspector` audits every screenshot and recording at full resolution and rejects defective assets back to `browser-screenshotter` / `screen-recorder` until 100% pass.
4. **Wave 4 — Director Pass, Edit, Stills QA & Part Rendering:** `director` writes `director.md` (shot plan) first; then `editor` builds `edit.json` from it and renders `--stills` → `qa-inspector` checks `build/stills_sheet.png` → `editor` renders 5–8 reviewable parts (`part1.mp4`..`partN.mp4`).
   - *Human Gate 2:* Owner reviews parts and flags any targeted fixes.
5. **Wave 5 — Final Merge & Packaging (Parallel):** `editor` fixes only flagged parts and merges final 1080p master → `qa-inspector` runs final loudness (−14 to −15 LUFS), sync, and compliance check → `packaging` finalizes chapter timestamps in `metadata.md` and 3 thumbnails.
   - *Human Gate 3:* Owner selects final thumbnail and title.

---

## Toolbox (Where Each Engine Lives & How to Run It)

| Engine / Tool | Used for | Where / how |
|---|---|---|
| Playwright + Chrome (2× DOM Capture) | Ad-free 2× retina primary-source web captures + exact DOM highlight bounding boxes | `tutorial-studio/tools/capture_v4_sources.mjs`, `screenshot_browser.mjs` |
| Wikimedia API + YouTube Scraper | Real editorial photos (CEOs, HQs, awards, editing desks), official SVG logos, live YouTube thumbnails & vertical 9:16 Shorts | `tutorial-studio/tools/fetch_v5_real_media.mjs` |
| Playwright + ffmpeg | Scripted 1080p30/60 MP4 screen recordings + `.events.json` | `tutorial-studio/tools/record_browser.mjs` |
| Remotion 4.0.484 (Documentary & Shotcraft) | Full documentary scenes (split-screens, 4-phone Shorts walls, 2× `PaperDocZoom`, calendars, portrait splits) + `video-shotcraft` cards | `tutorial-studio/shotlab` (`src/custom/Part1V5.tsx`, `tools/shot_render.mjs`; **MUST keep `--concurrency=1`**) |
| Selective SFX & Loudness Mixer | Frame-exact restrained SFX (~12–19 beats/3 min) + voiceover + ducked BGM normalized to −14.5 LUFS | `tutorial-studio/tools/mix_part1_v5_audio.py` |
| Automated QA Gate | Pre-render spec check (0 repeats, ≤5-word headlines, ≤4.8s beat intervals) + post-render `freezedetect` (≤1.5s) | `tutorial-studio/tools/qa_gate.py` |
| HyperFrames + GSAP | Motion-graphics scenes (kinetic text, stats, lists, repo cards, terminals, media frames) | `tutorial-studio/tools/motion.py`, called by `tools/compose.py` from `edit.json` (`"type": "motion"`) |
| Lottie / SVG | Animated callouts with alpha | `tutorial-studio/tools/anim_render.mjs`; callouts take `"anim": "file"` |
| three.js + Rapier physics | Real-physics 3D clips (React Three Rapier engine) | `tutorial-studio/showcase/physics` (`npm install && npm run render`) |
| Three.js worlds | 3D What-if reels | `whatif-3d-studio/` kit (`world3d.js`, `mograph.js`) |
| Manim | Math / explainer animations | `tutorial-studio/showcase/manim/epicycles.py` (Manim in a venv; use `Text`, not `MathTex`, without LaTeX) |
| Blender (bpy) | 3D product / icon scenes, Blender MCP | `tutorial-studio/showcase/blender/icons_pedestal.py` (`blender -b -P ... -- --out ...`) |
| pixelfx / Lemo-Opuscar / librosa | Pixel effects, film styles, beat-synced cuts | `tutorial-studio/showcase/` (`install_engines.sh`, `beat_cut.py`) |
| Kokoro TTS / faster-whisper | Free voice + word timings (clean split numbers/brands before captioning) | `tutorial-studio/tools/voice.py` |

## Setup on a New Machine

```bash
./setup.sh                                   # pip, npm (all studios, shotlab), espeak-ng
tutorial-studio/showcase/install_engines.sh  # optional: Lemo-Opuscar, pixelfx, Rapier, Blender MCP, Manim venv, librosa
```
Needs Node 20+, Python 3.11+, `ffmpeg`, and Chrome/Chromium (Playwright). Set `CHROME_PATH` / `PLAYWRIGHT_CHROME` to `/usr/bin/google-chrome` or `/opt/pw-browsers/chromium` if needed.

## Worked Examples (Copy Their Structure)
- **`tutorial-studio/projects/yt-2027-ai-demonetization-rules/` + `tutorial-studio/shotlab/src/custom/Part1V5.tsx`** — **Primary V5 Gold-Standard Documentary Reference** (`director_plan_part1.md`, 100% real photos/logos/YouTube thumbnails/4-phone AI Slop Shorts wall, progressive split-screens, varied designs, strict calendar rules, restrained SFX, 0 freezes > 1.5s)
- `tutorial-studio/projects/claude-motion-repos-3min/` — 3-min "7 GitHub repos" video (repo cards, terminals, showcase clips)
- `tutorial-studio/projects/animation-demonetized-3min/` — 3-min explainer built only from motion scenes
- `tutorial-studio/projects/whatif-3d-sample/`, `ai-demonetized-sample/` — 1-minute samples

---

## Mandatory Quality, Technical & Policy Rules

- **Director Plans First (Mandatory):** Before any capture or editing, `director` (`.agents/agents/director.md`) writes `director_plan.md` mapping every beat's real media source, split-screen grouping, varied design grammar, date-calendar decision, and SFX (`YES`/`NONE`).
- **Real Media First (Minimize AI Imagery):** Default to real editorial photos (public figures like CEOs, HQs, Creator Awards, real editing desks via Wikimedia Commons / press), official SVG logos, 2× primary-source web captures, real live YouTube thumbnails, and real vertical Shorts. Use AI-generated art sparingly (≤ 10–15% max) ONLY when no real photo/screenshot fits — NEVER substitute AI art when narrating about real people, logos, YouTube panic thumbnails, niches, or Shorts.
- **Progressive Divided Split-Screens:** Whenever a sentence names 2–3 stats, claims, or examples (e.g., *"35M subscribers, 4.7B views, $10M revenue"*, *"4K→8K hours & 10M→20M Shorts"*, *"millions of subscribers & billions of views"*, *"AI slop Shorts"*), combine them into **ONE divided split-screen** (2-panel, 3-column triptych, or 4-phone vertical Shorts wall) where each panel animates on its exact spoken timestamp.
- **Varied Design Systems (No Repeated Templates):** Keep one cohesive documentary palette (e.g., Warm Obsidian `#0B0D12` + Editorial Paper `#F5F3EE` + YouTube Red `#FF0033` + Amber `#F59E0B` + Emerald `#10B981`), but alternate design grammars across adjacent scenes (full-bleed photography, bright warm-paper `PaperDocZoom`, native YouTube Studio UI, spiral paper desk calendars, 4-phone Shorts wall, dual-row thumbnail masonry, magazine timeline ribbon, executive portrait split, zoom-out channel grid).
- **Date & Calendar Rule:** Use tactile flipping calendar animations **only** when a date or time span is spoken *without* a dated document on screen (e.g., *"January 2026"*, *"next six months"*). If a referenced document/article already prints the date, jump **directly** to that document and highlight it.
- **Restrained, Intentional Sound Design:** **Not every cut or text animation needs an SFX.** Place ONLY **~12–19 intentional high-impact SFX cues per 3 minutes** (hook opener, major shocks, rejection stamps, chapter shifts, 2–3 key highlights), with BGM ducked to −27.5 dB and final master normalized to **−14.0 to −15.0 LUFS**.
- **Video Output, Pacing & Zero Freezes (STRICT):** 16:9 `1920x1080` (30 fps), H.264 (`yuv420p`), target 10–15 minutes (~1,700–2,400 words; each chapter ≥ 10 s). Every frame carries continuous subtle motion (`python3 tools/qa_gate.py --spec ... --video ... --max-still 1.5` MUST PASS with **0 frozen stretches > 1.5s**, **0 repeated assets**, **≤ 5-word headlines**, and **≤ 4.8s per visual beat**). Always deliver and get owner sign-off on **Part 1** before rendering Parts 2–N.
- **Word-Level Sync & Clean Captions:** TTS runs **sequentially** (1 call at a time). Post-process Whisper word tokens to fix split numbers/brands (`4.7`, `8,000`, `21%`, `Kapwing`, `inauthentic`, `Neal`) and keep single-line word-by-word captions cleanly separated (`bottom: 28px`, scene content ending above `bottom: 112px`).
- **Private / Logged-In Dashboards (Hybrid Workflow):** Never bypass logins, 2FA, or CAPTCHAs. Use owner-supplied files in `projects/<slug>/uploads/` (automatically blurred for emails, IDs, API keys, and PII) or clearly-labeled educational UI/chart mockups.
- **Independent QA:** Inspect raw-asset contact sheets, a **12–16 frame pre-render stills sheet**, and a **24-frame final MP4 contact sheet** with `view_file`. Reject ad banners, popups, blank captures, off-topic thumbnails, misaligned highlight boxes, clipped text, unblurred PII, >1.5s freezes, or loudness outside −14 to −15 LUFS.
- **YouTube Monetization Compliance:**
  - Original scripts only; facts from verified primary sources; never invent income claims, RPM numbers, or view statistics.
  - No deceptive earnings guarantees or fake proof; label educational examples/projections explicitly.
  - Never copy characters or re-upload full third-party footage; fair-use commentary thumbnails/press excerpts and original `aitrends-2d-studio/` or `whatif-3d-studio/` showcase clips are safe.
  - Include affiliate & educational/earnings disclaimers in `metadata.md` / `description.md`.
- **Hard-Won Technical Rules:**
  - **Software-GL Remotion speed:** On CPU-only Linux VMs (`--gl=angle`), avoid `backdropFilter`, full-screen SVG `feTurbulence` Grain, blurred particle arrays, and full-frame `mixBlendMode`; render with `--concurrency=1 --image-format=jpeg --jpeg-quality=92` in ~600-frame chunks and concat losslessly (`-c:v copy`).
  - GSAP: any `fromTo` starting after `t=0` on an already-visible element needs `immediateRender: false`; GSAP overrides CSS `translate`, so center with `xPercent`/`yPercent`.
  - Never burn a clip's own subtitles under ours: crop or re-render without its HUD.
  - Media files (`*.mp4`, `*.wav`, `*.webm`, rendered `shotlab/public/`) are git-ignored; commit skills, agent blueprints, director plans, scripts, specs (`part*_spec.json`, `*_boxes.json`, `capture_list.json`), tools, research, QA reports, and metadata only.

