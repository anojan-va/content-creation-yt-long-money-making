# Agent guide: YouTube "make money with AI" video studio

This file is for any coding agent (Antigravity, Claude Code, Codex, Cursor...). `CLAUDE.md` has the same project rules;
read it too. Everything an agent needs is in this repo: the skills are plain Markdown in `.claude/skills/<name>/SKILL.md`.
Before a task, open the matching SKILL.md below and follow it step by step (they link to their own `references/`).

## Skills (read the SKILL.md before starting that kind of task)

| Task | Skill |
|---|---|
| Long-form 16:9 tutorial end to end (research → script → voice → edit → thumbnail → SEO) | `.claude/skills/make-tutorial/SKILL.md` |
| "N GitHub repos that make Claude insane at X" listicle + showcase clips | `make-tutorial` + `tutorial-studio/showcase/README.md` |
| Cinematic shots / product promo animations (Remotion shot cards) | `.claude/skills/video-shotcraft/SKILL.md` (catalog: `tutorial-studio/references/shotcraft-catalog.md`) |
| 2D stickman explainer from a voiceover (aiTrends style) | `.claude/skills/make-2d-video/SKILL.md` (sub-steps: `new-video`, `render-video`, `video-sound`, `video-styles`) |
| Cartoon skit / talking-character Reel | `.claude/skills/new-reel/SKILL.md` |
| Short plot-twist stickman Reel | `.claude/skills/twist-skit/SKILL.md` |
| 3D "What if…?" Reel (Three.js worlds) | `.claude/skills/make-whatif-reel/SKILL.md` (sub-steps: `whatif-script`, `render-reel`, `finish-reel`) |

The 2D/3D studio skills come from the aitrends-2d-studio and whatif-3d-studio plugins; their code kits are installed at the repo
root (`aitrends-2d-studio/`, `whatif-3d-studio/`). When those skills say `kit/`, use the root folder (see each `KIT.md`).
Plugin READMEs: `.claude/skills/README.aitrends-2d-studio.md`, `.claude/skills/README.whatif-3d-studio.md`.

## Toolbox (where each engine lives and how to run it)

| Engine | Used for | Where / how |
|---|---|---|
| HyperFrames + GSAP | motion-graphics scenes (kinetic text, stats, lists, repo cards, terminals, media frames) | `tutorial-studio/tools/motion.py`, called by `tools/compose.py` from `edit.json` (`"type": "motion"`) |
| Remotion 4.0.484 | video-shotcraft shot cards | `tutorial-studio/shotlab` + `node tools/shot_render.mjs --demo ... --out x.mp4` (concurrency 1 without a GPU) |
| Lottie / SVG | animated callouts with alpha | `tutorial-studio/tools/anim_render.mjs`; callouts take `"anim": "file"` |
| three.js + Rapier physics | real-physics 3D clips (React Three Rapier engine) | `tutorial-studio/showcase/physics` (`npm install && npm run render`) |
| Three.js worlds | 3D What-if reels | `whatif-3d-studio/` kit (`world3d.js`, `mograph.js`) |
| Manim | math / explainer animations | `tutorial-studio/showcase/manim/epicycles.py` (Manim in a venv; use `Text`, not `MathTex`, without LaTeX) |
| Blender (bpy) | 3D product / icon scenes, what Blender MCP drives | `tutorial-studio/showcase/blender/icons_pedestal.py` (`blender -b -P ... -- --out ...`) |
| pixelfx | pixel-art effects and acted moves | cloned by `showcase/install_engines.sh`; montage via `showcase/pixelfx_montage.sh` |
| Lemo-Opuscar | 99 code-made film styles (tilt-shift city...) | cloned by `showcase/install_engines.sh` (not vendored: docs are CC BY-NC) |
| librosa | beat detection, beat-synced cuts | `showcase/beat_cut.py` (cuts on beats) + `showcase/beat_view.py` (waveform/beat overlay) |
| Kokoro TTS / faster-whisper | free voice + word timings | `tutorial-studio/tools/voice.py` (TTS words are re-aligned to the script spelling) |
| Pollinations | AI images for thumbnails | `tutorial-studio/tools/thumbnail.py` |

## Setup on a new machine

```bash
./setup.sh                                   # pip, npm (all studios, shotlab), espeak-ng
tutorial-studio/showcase/install_engines.sh  # optional: Lemo-Opuscar, pixelfx, Rapier, Blender MCP, Manim venv, librosa
```
Needs Node 20+, Python 3.11+, ffmpeg, Chromium (Playwright). In a container without a system Chrome set
`CHROME_PATH` / `PLAYWRIGHT_CHROME` to the Chromium binary. Media (mp4/wav) is git-ignored: commit scripts, `edit.json`,
`thumb.json`, `script.md` and descriptions only.

## Worked examples (copy their structure)
- `tutorial-studio/projects/claude-motion-repos-3min/`: 3-min "7 GitHub repos" video (repo cards, terminals, showcase clips).
- `tutorial-studio/projects/animation-demonetized-3min/`: 3-min explainer built only from motion scenes.
- `tutorial-studio/projects/whatif-3d-sample/`, `ai-demonetized-sample/`: 1-minute samples.

## Hard-won rules
- GSAP: a `fromTo` that starts after 0 on an element already visible needs `immediateRender:false`; GSAP overrides CSS
  `translate`, so centre with `xPercent/yPercent`.
- Check a contact sheet (`ffmpeg ... tile=`) of every render before using it; software-GL renders can come out tiled.
- Never burn a clip's own subtitles under ours: crop or re-render without its HUD.
- Original scripts only; facts from each tool's own README; no other channel's footage.
