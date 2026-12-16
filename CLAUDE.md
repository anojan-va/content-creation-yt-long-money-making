# YouTube "make money with AI" tutorial channel: production repo

Goal: long-form (5–20 min) 16:9 tutorials in the style of @aiTrends-channel, @aiGoretksa, @MIRFANStudios and @preparemytech.
Example: "How I Make Viral 3D Shorts with Claude for FREE (Free Skill File)".

## Layout
- `AGENTS.md`: index of every skill, engine and setup step for any agent (Antigravity reads it via `.agent/rules/`).
- `.claude/skills/`: all skills as plain Markdown: make-tutorial, video-shotcraft, and copies of the aitrends-2d-studio
  (make-2d-video, new-video, render-video, video-sound, video-styles, new-reel, twist-skit) and whatif-3d-studio
  (make-whatif-reel, whatif-script, render-reel, finish-reel) plugin skills. Their `kit/` is the root folder of the same name (`KIT.md`).
- `tutorial-studio/`: the tutorial pipeline (research, script, voice, screen recording, editor, thumbnails).
  Workflow: `.claude/skills/make-tutorial/SKILL.md`. Format research: `tutorial-studio/references/format-playbook.md`.
- `aitrends-2d-studio/`: the installed kit of the aitrends-2d-studio plugin (2D stickman explainers, cartoon skits).
- `whatif-3d-studio/`: the installed kit of the whatif-3d-studio plugin (3D "What if" reels, HyperFrames finisher, Kokoro TTS).
  The two studios make the *showcase* videos that each tutorial teaches.
- `.claude/skills/video-shotcraft/`: vendored video-shotcraft skill (Apache-2.0, upstream commit in UPSTREAM_COMMIT; BGM mp3s,
  readme images and translated READMEs left out). Use its shot cards for animations; render demos with `tutorial-studio/tools/shot_render.mjs`
  (Remotion 4.0.484 in `tutorial-studio/shotlab`). Catalog: `tutorial-studio/references/shotcraft-catalog.md`.

## Environment notes
- Run `./setup.sh` in a fresh container (pip, npm, espeak-ng). Then `export CHROME_PATH=/opt/pw-browsers/chromium`.
  Both kits' `render.mjs` were patched to honour CHROME_PATH (the kits pin Playwright 1.56, but the container ships Chromium for 1.63),
  so `verify_kit.py` reports render.mjs as modified, and doctor's "Chromium for Playwright" line shows MISSING. Both are expected.
  Re-apply the one-line patch after a plugin kit update.
- `faster-whisper` needs `av<16`. Kokoro runs via `npx hyperframes tts` (inside whatif-3d-studio) + the pip package `kokoro-onnx`.
- yt-dlp flat listings work for research. Full video pages hit YouTube's bot check, so use oEmbed for single-video titles.
- Pollinations (gen.pollinations.ai) is a connected image generator: `tools/thumbnail.py` → `gen_image()`.
- SVG / Lottie animations: `tutorial-studio/tools/anim_render.mjs` (lottie-web in tutorial-studio/node_modules; `npm install` there) renders them
  to ProRes 4444 / VP9 with alpha; compose.py callouts take `"anim": "<file>"`.
- Motion graphics: `tutorial-studio/tools/motion.py` builds HyperFrames (npm `hyperframes` + `gsap` in tutorial-studio) scenes; about 20 s render per scene.
  In GSAP, any `fromTo` that starts later than 0 on an element visible earlier needs `immediateRender:false`.
- Showcase engines for "GitHub repos" listicles: `tutorial-studio/showcase/` (`install_engines.sh` clones Lemo-Opuscar, pixelfx,
  react-three-rapier, mcp-for-blender into `showcase/ext/`, plus a Manim venv and librosa). Lemo-Opuscar is cloned, not vendored
  (docs CC BY-NC). Its tilt-shift film takes about an hour on SwiftShader. Remotion renders must stay at concurrency 1.
- **V5 Documentary Pipeline (`.agents/skills/` + `.agents/agents/director.md`):** Before capturing or editing, run the `director` role to write `director_plan.md` enforcing real-media-first sourcing (`tools/fetch_v5_real_media.mjs`, `tools/capture_v4_sources.mjs`), progressive divided split-screens for multi-item facts, varied visual design systems, tactile calendars ONLY for non-document dates, restrained SFX (`tools/mix_part1_v5_audio.py`, ~12–19 hits per 3 min, −14.5 LUFS), and automated pre/post-render QA (`tools/qa_gate.py --max-still 1.5` + 16-frame pre-render & 24-frame MP4 contact sheets). In Remotion under software GL (`--gl=angle`), avoid `backdropFilter`, SVG `feTurbulence`, blurred particles, and full-frame `mixBlendMode`, and render in ~600-frame chunks with `--concurrency=1 --image-format=jpeg --jpeg-quality=92`. Reference: `tutorial-studio/shotlab/src/custom/Part1V5.tsx`.
- Media (mp4/wav/png) is git-ignored. Commit skills, agent blueprints, director plans, scripts, specs (`part*_spec.json`, `edit.json`, `thumb*.json`), research, QA reports, and metadata only.
