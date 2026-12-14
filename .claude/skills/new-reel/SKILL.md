---
name: new-reel
description: "This skill should be used when the user runs /new-reel or asks for a cartoon skit / story Reel, e.g. \"make a reel from this dialogue\", \"make a Facebook reel skit\", \"make a cartoon story video like this sample\", \"make a 2D stick man skit for Reels/TikTok/Shorts\", \"animate this conversation\", or \"make a funny cartoon with talking characters\". It runs the whole Reels pipeline in the bright outlined CARTOON style: dialogue script with speakers, the user's voiceover or generated voices (ElevenLabs/OpenAI), characters and locations invented per video, lip-synced talking, one-word captions in the Reels safe zone, 1080x1920 30 fps MP4.\n"
metadata:
  version: "0.9.0"
  author: aiTrends
---

# /new-reel: cartoon skit Reels, start to finish

Each video is new: different characters, a different number of characters, different locations. Only the cartoon style is fixed. For the user's **house style of short plot-twist skits** (learned from their sample Reels), use `../twist-skit/SKILL.md`, which builds on this pipeline. Shared files are in `../make-2d-video/` relative to this skill's base directory: the `references/` folder and the studio `kit/`. **Read `../make-2d-video/references/cartoon-skit.md` fully before planning**, plus `engine-api.md` (scene API) and `render-qc.md`.

## Golden rules
1. Keep the dialogue word for word. Every shot shows the line being spoken.
2. Only the speaker's mouth moves (`speakerTalk`). Faces act every line.
3. Hook in the first 2 seconds, a twist, then a reaction close-up.
4. Draft, look, fix, render: open the contact sheets yourself before any full render.
5. **Checkpoints:** (1) the setup answers, (2) the plan, (3) the preview. If the user says "no checkpoints" or is away, use the defaults, say what you assumed, and deliver the final video.

## 1. Intake (one AskUserQuestion form; skip anything already given)
| Input | Default |
|---|---|
| **Dialogue script** (`NAME (emotion): line`) | required. If the user gives plain text, convert it to the dialogue format and show it to them |
| **Voice:** their audio file, generated (ElevenLabs / OpenAI / Google Cloud TTS key), or free draft voices (espeak) | their file if attached, else generated, else draft voices with a reminder |
| **Title** | from the script |
| **Language** | English |
| **Characters:** how many and their looks | invent them from the script |
| **Locations** | from the script, reusing `library/sets` |
| **Tone:** funny / emotional / dramatic / scary / motivational | read from the script |
| **Captions:** word / phrase / boxed / subtitle / none, plus an optional hook banner and watermark | word |
| **Sound:** moment sounds from the sound library (default) / plus background music / none | sounds only where needed, no background music |
| **SFX** | on |
| **Quality:** 720p draft / 1080p final | 1080p |
| **Ending:** Follow card / loop-friendly reaction / nothing | reaction close-up |

**Generated voices:** the key must be in the environment (`ELEVENLABS_API_KEY`, `OPENAI_API_KEY` or `GOOGLE_TTS_API_KEY`). Match each character's voice to their gender and age (Google, premium Chirp 3 HD: `en-US-Chirp3-HD-Charon/Puck/Fenrir/Orus` male, `Kore/Aoede/Leda/Zephyr` female; ElevenLabs/OpenAI: pick from their lists) in `input/voices*.json` before generating. If the user pastes a key in chat, export it for the command only (`ELEVENLABS_API_KEY=… python tools/tts.py …`). Never write it to a file, a config or the logs, and suggest they keep it in their environment settings instead.

## 2. Studio
If `aitrends-2d-studio/render.mjs` isn't in the workspace, follow `../make-2d-video/references/install.md`. Otherwise run `python tools/doctor.py` there. Self-test: `node render.mjs --project examples/hospital-confession --sheet --scale 0.3`.

## 3. Project, voice and timeline (inside `aitrends-2d-studio/`)
```bash
python tools/new_project.py --preset reels --name <slug> --script "<dialogue.txt>" [--voice "<audio>"] --title "<title>"
python tools/transcribe.py --project projects/<slug> --lang <code> --model small     # user's audio
#   or
python tools/tts.py --project projects/<slug> [--provider elevenlabs|openai]          # generated voices
python tools/beats.py --project projects/<slug> --target 2.0 --force
```
Check `timeline/lines.json`: every line has the right speaker and sensible times. Mark spoken-but-uncaptioned words (screams, "AAAH", "hmm") with `"cap": false` in `timeline/words.json`. For generated voices, say which voice each character got (from `input/voices.json`) and offer to change them.

## 4. Plan (checkpoint)
**Library first, save what's new** (details: `aitrends-2d-studio/library/README.md`). Cast every character with `person('<base>', '<role>', {tweaks})` from `library/cast/` and every place with `loc('<preset>')` from `library/sets/catalog.js`, choosing from `library/catalog/*.png` (open them). Honour the user's numbers ("man #3 as the doctor, location #20"). **When no preset fits, create it and save it to the library**: a new look goes in `library/cast/my_people.js`, a new job or costume in `my_roles.js`, a new place in `library/sets/my/<name>.js` plus an entry in `library/sets/my_locations.js` (a new variant of an existing place is just a new entry with options). Numbers start at 101 and are never reused. Then run `python tools/catalog.py` and tell the user the new numbers. Only one-off tweaks (a shirt colour for this story) stay in the project's `cast.js`.

Write `story/bible.md` (logline, tone, the twist, the cast table with each character's library base and role, the locations with their preset ids) and `scenes/cast.js`, with each character distinct per cartoon-skit.md §5. Rewrite `story/shots.json`: contiguous shots, cuts on line changes, the hook first, the twist on its own shot, and the reaction close-up last. Fix `duration` to the voice length (the reels preset doesn't need the 1.5 s tail). Send a 5–8 line plan: the cast with their looks, the locations, the shots with timings, the hook and the ending. Wait for an OK unless the user said "no checkpoints".

## 5. Build the shots — FAST PATH (use this for two- or three-person dialogue skits)
1. Write `story/plan.json`, one entry per shot: `{"line": i, "view": "wide" | "A" | "B" | "faceA" | "faceB", "A": {expr, pose, prop, look, ch, stage, walk}, "B": {...}, "fx": [...], "sfx": [...], "in": {"type": "dip"}, "place": "..."}`. Use `{"after": i}` for a reaction after a line, and `{"word": [i, n]}` to cut on a word (twist reveals). Sound `"at"` can be `"word:n"`. Then run `python tools/plan_shots.py --project projects/<slug> --plan projects/<slug>/story/plan.json` to write `shots.json`, timed to the voices.
2. Write `scenes/cast.js` with `person(...)`, and `scenes/shots/skit.js` with `skit({ cast: {A, B}, stage: {A: () => ({x, y, s, facing, seated}), B: ...}, wide: {z, x, y}, scene(g, t, cam, P, info) {...} })` from `/library/templates/skit.js`. The `scene` draws the set and calls `P.draw(g, 'A')` at the right depth (e.g. `office(g, t, cam, { behind: g => P.draw(g, 'A') })`). Use `info.place` to switch location mid-video.
3. The template handles the camera (wide, speaker medium shots, close-ups with punch-in and shake), expressions from each line's `(emotion)`, talking, blinks, breathing, sitting (`seated: true`, `seatPose: 'sitBed'`), walking (`walk: {to, from, speed}`) and FX (`thought`, `notes`, `ringing`, `sweat`, `zzz`).
   **New in 0.8:** any number of characters (cast keys `A`–`D`…; views `"C"`, `"faceC"`), and **keyframes** (`[[t, value], …]`, t in seconds from the shot start) for `expr`, `pose`, `prop`, `look`, `facing`, `hide`, `alpha`, `x` (slides), `dy` (jumps), and the camera's `zoom`, `dx`, `dy` (pans and push-ins). Per-character `float` (bobbing genie/swimmer), `shake` (trembling), `rot`, `s`; set `acting: {C: {hide: true}}` in skit.js to keep someone off screen until a shot reveals them. FX `poof` (magic smoke: `{type: 'poof', who, at, size, dy, dur}`), `anger` (red vein), `fireEyes`. Extra plan keys reach the scene as `info.<key>` (e.g. `"door": [[0, 0], [1, 1]]`, `"crackAt": 0.4`). New poses `raiseHand` (visible raised hand) and `flail` (drowning/panic).
4. In scripts, a `---` line marks a scene break: `tts.py` leaves a longer pause there, and you put `"in": {"type": "dip"}` on that shot.
Examples: `examples/forgetful-patient` (hand-written shots), plus the 5 projects in the user's workspace built with this template.

## 5-alt. Build the shots by hand (unusual staging)
- Use library locations (`loc(...)`) first. A new place becomes `library/sets/my/<name>.js`, built from `engine/toonkit.js` pieces and registered in `library/sets/my_locations.js` (see the library rule above).
- Write `scenes/shots/NN_<name>.js` (see `examples/hospital-confession/scenes/` for the pattern: a shared `scene()` helper per location, a camera per shot, `speakerTalk`, `sitBed`/`withArms`, `toonFace` with a blurred set behind it).
- `node render.mjs --project projects/<slug> --sheet --scale 0.4`, then open every sheet and check it against the QC lists in cartoon-skit.md §8 and render-qc.md. Check talking with `--stills` at several moments of a line.

## 5b. Sound
Place sounds from the sound library on the moments that need them, with no background music (rules in `../make-2d-video/references/sound-design.md`, "Sound library"). Save any new sound the user provides to the library with `tools/sounds.py --add`.

## 6. Preview (checkpoint) and final render
- Preview: `node render.mjs --project projects/<slug> --scale 0.5` (short Reels render fast), then `python audio/mix.py --project projects/<slug>` and send it, or the contact sheet.
- Final: `node render.mjs --project projects/<slug>` (≈2–3 frames/s at 1080×1920 on a 4-core CPU, so a 30 s Reel takes about 5–8 min), then `python audio/mix.py --project projects/<slug>` gives `out/<title>.mp4`.
- QC: `ffprobe` shows 1080×1920 at 30 fps with an audio stream and the right duration, and a contact sheet of the final file looks right. Send the MP4 and say where it was saved.

## 7. Next videos
Every video gets a new project. Reuse and extend `library/sets/` so each new location is built only once. If the user wants a recurring character, copy its object into the new `cast.js` unchanged.
