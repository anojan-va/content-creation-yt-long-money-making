---
name: make-tutorial
description: "Use when the user wants a long-form YouTube tutorial in the 'make money / make viral videos with AI' style (like aiTrends, Goretska AI, MIRFAN Studios, preparemytech): 'make a tutorial video', 'make a how-to video about <tool>', 'research what's working', 'write the script', 'edit my screen recording', 'make the thumbnail', 'write the description/chapters'. Runs research -> title -> script -> showcase example -> screen recordings -> voice -> edit -> render -> thumbnail -> SEO pack."
---

# Tutorial Studio: AI money-making tutorial videos

Everything lives in `tutorial-studio/` (tools) and `tutorial-studio/projects/<slug>/` (one video each).
Read `tutorial-studio/references/format-playbook.md` first: it holds the researched formula, titles,
anatomy, thumbnail styles and guardrails. Run commands from `tutorial-studio/`. Export
`CHROME_PATH=/opt/pw-browsers/chromium` before any Playwright or renderer command in cloud sessions.

## Pipeline
1. **Research** (`python tools/research.py`, or `--search "<query>"`). Pick a topic whose outlier score
   is ≥ 3x, then propose 3 titles from the playbook formulas and let the user choose.
2. **Project:** `python tools/new_project.py --name <slug> --title "<title>" [--voice am_michael]`.
3. **Script:** write `projects/<slug>/script.md` as `## id | Chapter title` sections following the anatomy
   (hook → proof → what you need → steps → result → monetise → CTA). Aim for about 140 words per minute of video.
   Each step section must be 10 s or longer, so YouTube chapters work. Show the user the script before voicing it.
4. **Showcase example:** make the viral example the video teaches, using the existing studios:
   - 2D stickman or cartoon story video → the `aitrends-2d-studio` skills (`make-2d-video`, `new-reel`, `twist-skit`)
   - 3D "What if" reels → the `whatif-3d-studio` skills (`make-whatif-reel`)
   Copy the MP4 into `projects/<slug>/assets/`.
5. **Screen recordings:**
   - Logged-in apps (Claude desktop, claude.ai, Antigravity, ChatGPT): the user records them with OBS on their own computer
     (1920x1080, 30 fps), one file per step, and puts them in `rec/`. Dropbox is connected if the files are big.
   - Public websites: `node tools/record_browser.mjs --steps rec/<name>.steps.json --out rec/<name>.mp4`
     (visible cursor, click ripples and highlights, plus `.events.json` for auto-zoom).
6. **Voice:** `python tools/voice.py --project projects/<slug>` (free Kokoro voice from edit.json). Use `--recorded file.wav`
   for the user's own recording (it is split into sections automatically), or `rec_<id>.wav` per section. Use `--only id` to redo one.
   Kokoro voices: am_michael, am_adam, af_heart, af_nova, af_sky, bm_george, bf_emma, bf_isabella.
7. **Edit:** fill `edit.json` → `timeline` (one entry per section; visual types are documented at the top of `tools/compose.py`):
   card (title/chapter/stat/cta), clip (zooms, highlights, callouts, auto_zoom), image (Ken Burns), grid (showcase cards with views).
   Sync callouts to speech with `"t": "w:<word>"`. A callout can also be an **animation**: `{"anim": "assets/anim/x.svg"}`
   (an animated SVG with CSS/SMIL, or a Lottie .json). It is rendered with transparency by `tools/anim_render.mjs` and cached.
   Ready-made: `assets/anim/free_skill_badge.svg`, `assets/anim/success_check.json`. Write new ones as code (SVG + CSS keyframes,
   or Lottie JSON generated in Python) and check them with `node tools/anim_render.mjs --in <file>` → `_preview.mp4`. Change the visual at least every 4–6 s during the hook and proof.
8. **QC:** `python tools/compose.py --project projects/<slug> --stills`. Open `build/stills_sheet.png` and fix
   cropping, legibility and empty frames. Preview single sections with `--only hook,step1`.
9. **Render:** `python tools/compose.py --project projects/<slug>` → `out/<slug>.mp4` (1080p30, −14 LUFS,
   music ducked under the voice, SFX, optional captions) and `out/chapters.txt`. Extract a few frames and look at them before delivering.
10. **Thumbnail:** write `thumb.json` (layouts: cards, face, versus; see `tools/thumbnail.py`) and run
    `python tools/thumbnail.py --spec projects/<slug>/thumb.json`. Make 2 variants for A/B testing and check the `_small` preview.
    `subject_prompt` generates a face or subject through Pollinations (connected).
11. **SEO pack:** write `out/description.md` (template in the playbook: chapters, free skill link, tools,
    affiliate disclosure), 3 alternative titles, and 10–15 tags. Send the MP4, thumbnails and description to the user.

## Rules
- Write the narration word for word. The edit follows the voice: section length = narration length.
- Never fake income or view claims. Use real numbers from research, or label them as examples.
- Render media is git-ignored. Deliver files with SendUserFile and suggest Dropbox for big MP4s.
