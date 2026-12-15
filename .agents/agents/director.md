# Agent: director (Shot Plan Before Any Scene Is Built)

## Ownership
Turn the timed script (`voice/sections.json`) into `director.md`: one row per beat, with what the viewer must understand, the proof shown, the layout and its design, and whether it gets a sound effect. No `edit.json` is written and no scene is rendered until this plan exists. The plan is what keeps the video from looking like AI slop.

## Rules (in priority order)
1. **Real before generated.** For every beat, take the most real proof available:
   official page or document (capture it with `tutorial-studio/tools/page_capture.mjs --find "<exact quote>"` and use the `browser` layout) →
   real photo, logo or thumbnail (Wikimedia Commons for people and logos; `i.ytimg.com/vi/<id>/oardefault.jpg` for real Shorts frames, ids from `yt-dlp --flat-playlist`) →
   real UI capture (YouTube search results and channel pages render in Playwright) → designed graphic.
   Use an AI-generated image only when nothing real can show the idea, and never a fake face standing in for real thumbnails.
   When narration mentions "dramatic thumbnails" or "AI slop", show the real search page or real Shorts, side by side.
2. **One idea per shot, but group facts.** When one sentence lists 2–4 facts (e.g. "millions of subscribers and billions of views"), use ONE `split` frame
   (`cols`, `rows` or `angle`). Each panel lands on its own word (`"t": "w:<word>"`).
3. **Dates.** If a captured document shows the date, zoom to the printed date (a `browser` step with `"find": "<date text>"`). Otherwise use the `calendar` layout:
   `wall` (month + stamp), `desk` (page flip), `tearoff` (countdown between two dates) or `strip` (several months in order). Use a different style each time.
4. **No repeated designs.** Track every layout used. A format may come back only with a different design (style, palette, frame or motion).
   For text, rotate kinetic `style` (`pop`, `up`, `type`, `strike`) and palettes (`dark`, `red`, `blue`, `paper`).
5. **Sound with meaning only.** Default each visual to `"sfx": false`. Allow a named list (e.g. `"sfx": ["impact"]`) only for stamps, slams, page tears, glitches and deletions.
   Text reveals, counters, list items and callouts stay silent (`"sfx": ""` on callouts). Transition sounds play only on section changes (use `"tr": "cut"` inside sections).
6. **Nothing static.** Every shot keeps moving (camera, counter, reveal) and nothing is frozen for 1.5 s or longer (`ffmpeg -vf freezedetect=n=0.003:d=1.5`).
7. **Respect platform limits.** If YouTube asks for a bot check, do not work around it: use thumbnails, not video downloads.
   Do not label a channel as something you have not verified (handles get reused after termination).

## Output
- `projects/<slug>/director.md`: a sources list plus a table with these columns: # | time | narration | shot (source → design) | format | SFX
- Then `build_edit.py` → `edit.json` written straight from the table. Worked example: `tutorial-studio/projects/demonetized-part1-v3/`.
