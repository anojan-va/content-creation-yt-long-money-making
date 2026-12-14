---
name: twist-skit
description: "This skill should be used when the user runs /twist-skit or asks for a short \"plot twist\" cartoon Reel like their samples: \"make a twist skit\", \"make a reel like my samples\", \"make a husband wife joke video\", \"make a funny dark-humour cartoon reel\", \"turn this joke into a stickman reel\", \"make a doctor/burglar/phone-call skit\", or gives just a joke idea, a topic or a dialogue for a 10–30 s stickman/cartoon skit for Facebook Reels, Instagram or TikTok. It writes or tightens the script into a setup→twist→reaction skit, then makes it with the new-reel pipeline in the house style learned from the user's reference videos.\n"
metadata:
  version: "0.9.0"
  author: aiTrends
---

# /twist-skit: short plot-twist cartoon Reels in the house style

The house style comes from 11 reference Reels the user supplied (`references/sample-analysis.md`). The production pipeline is `../new-reel/SKILL.md`; read it and `../make-2d-video/references/cartoon-skit.md` before building. This skill adds the house rules on top: what to write, how to shoot it, and how it should look and sound.

## Inputs (ask once; everything except the idea has a default)
| Input | Default |
|---|---|
| **The joke:** a full dialogue, a rough idea ("wife asks doctor how to stop arguments"), or just a topic ("husbands", "burglar") | required |
| **Voice:** the user's recorded audio / ElevenLabs or OpenAI key / draft voices (espeak, free, robotic, for previews only) | a key if available, else draft voices plus a reminder |
| **Caption preset** | `word` (one big word). Others: `phrase`, `boxed`, `subtitle`, none |
| **Hook banner** (top text with an emoji, e.g. "Husbands be like 😂") | write one from the joke; the user can turn it off |
| **Watermark** (channel name) | ask once and reuse; none if not given |
| **Ending:** reaction close-up, or the user's own reaction clip | reaction close-up |
| **Look:** `cartoon` (colour) or `sketch` (pencil, greyscale) | cartoon |
| **Language** | the script's language |

## 1. Write or tighten the script (the most important step)
The formula that every sample follows:
1. **Setup (1–2 lines, ≤ 5 s):** a recognisable situation plus a clear expectation. Put the most dramatic or intriguing line first, as the hook.
2. **Build (0–3 lines):** the "outsider" (doctor, burglar, receptionist, reporter, caller) pushes the situation, or the couple escalates.
3. **Twist (1 line):** the last spoken line flips the meaning. It's said **flat** (deadpan) by the character with the upper hand.
4. **Reaction (no words, or 1 word):** the victim's shocked or indignant face, or a scream. Optional 2–5 s reaction clip after it.

Rules:
- 10–20 s total (2–7 lines). Use up to 35 s only for a two-scene story with a time jump.
- Each line ≤ 12 words, in everyday language.
- Topics that work: marriage and dating, doctor and patient, burglars, phone calls, interviews, hotels and restaurants. Dark twists (death, poison, money over family) are fine as **comic exaggeration**; keep them non-graphic, and never punch down at real groups, real people or brands.
- **Original jokes only.** Never re-tell a sample's joke. Use the samples' structure with new situations and new punchlines. If the user hands in a well-known joke, adapting it is fine; say so.
- Output the script in dialogue format with emotions: `WIFE (worried): Doctor, my husband gets angry over everything.`
- If you wrote or changed the script, show it before making the video (one checkpoint), unless the user said "no checkpoints".

`references/story-formulas.md` has 8 reusable twist structures with fresh example premises.

## 2. Cast and locations (house look)
- **Heads:** `skin: 'white'` (pure white round head) for most skits. Use `toon`, `light` or `tan` when the story needs realism (doctors, a family). Simple faces with big dot or ring eyes and strong expressions.
- **Bodies:** clothes on stick limbs (`top` set, `legs: null`), or a pure stickman (`top: 'none'`) for a minimalist skit.
- **One clothing colour per character** (wife red or pink, husband blue or white, doctor in a lab coat, receptionist in a uniform with a cap). The **burglar or villain** always wears a black hoodie with `accessory: ['mask', 'hood']` and carries a `gun` or `flashlight`. **Injuries:** `bandage`, `plaster`, `cast`. **Brand/text on clothes:** `shirtText`.
- **Cast and locations come from the library** (`library/catalog/people.png`, `roles.png`, `locations_NN.png`): `person('man', 'doctor')`, `loc('hospital_room')`. The user may cast by number. The 61 location presets cover hospitals (room, ward, corridor), clinic, morgue, homes (bedrooms, living rooms, kitchens), restaurant, offices, classroom, hotel, streets (day, night, sunset), highways, village road and house, park, car at night, garage, shop, police station, car front seats, interrogation room, lawyer's office, meeting room, gym, art gallery, dark room (power cut), call centre, beach (day, sunset), house fire, airport security, fortune-teller tent, wedding hall, hotel pool, dental clinic, heaven's gate, gym floor, government bank, library, pet shop, safari, Mars, barber shop, interview room, small clinic, taxi at night and a classroom with kids; plus cartoon animals (lion, parrots). **Vary the backgrounds:** don't reuse the same preset across a batch of videos unless the story needs it.
- **Library first, save what's new** (details: `aitrends-2d-studio/library/README.md`). Cast every character with `person('<base>', '<role>', {tweaks})` from `library/cast/` and every place with `loc('<preset>')` from `library/sets/catalog.js`, choosing from `library/catalog/*.png` (open them). Honour the user's numbers ("man #3 as the doctor, location #20"). **When no preset fits, create it and save it to the library**: a new look goes in `library/cast/my_people.js`, a new job or costume in `my_roles.js`, a new place in `library/sets/my/<name>.js` plus an entry in `library/sets/my_locations.js` (a new variant of an existing place is just a new entry with options). Numbers start at 101 and are never reused. Then run `python tools/catalog.py` and tell the user the new numbers. Only one-off tweaks (a shirt colour for this story) stay in the project's `cast.js`.
- Up to 3 speaking characters. Extras (kids, a crowd, a spouse in the background) react silently with expressions.

## 3. Shots and camera (house grammar)
- **3–6 shots for 10–20 s.** The shot length follows the lines: 1.5–4 s each, with a hold of up to 6 s on a static wide shot while two people talk.
- **Shot order:** (1) a two-shot wide that establishes who's who, (2) a medium or close-up on whoever says the key line, (3) the **twist line** on the twist-teller in a medium shot, deadpan (`expr: 'deadpan'` or `'smirk'`, eyes half-lidded), (4) the **reaction**: a big `toonFace` close-up of the victim (shocked, furious, sob), with a punch-in and shake, held 1.5–2.5 s.
- **Camera:** mostly static, with a very slow drift (z +0.03–0.06 per shot). Only the reaction gets a punch-in (0.92 → 1.06 in 0.2 s) plus `shake`.
- **Cuts:** hard cuts on speaker changes. Use a `dip` (to black) for a time jump ("next time he gets angry…"). Use `whip` only for an energetic place change.
- **Phone calls:** cross-cut between the two locations on every speaker change, both holding phones (`TPROPS.phone` or `oldPhone`, pose `phone`). Use `split()` (side by side) when both reactions matter at once.
- **Silent background acting:** characters who aren't speaking still blink, breathe and change expression on the other person's words (worried → shocked).
- **Comic FX, sparingly:** `thought` (a thought bubble with an emoji or a tiny drawing), `notes` (whistling or happy walking), `ringing`, `flame` (matches, stove), tears, sweat.

## 4. Text on screen
- Captions with `config.captionStyle = { preset: 'word' | 'phrase' | 'boxed' | 'subtitle' }`, or `captions: false`.
- **Hook banner:** `config.hook = "Husbands be like 😂"` (max ~28 characters plus one emoji, generic and relatable; it's shown for the whole video). Set a shot's `"hook": false` to hide it on the reaction close-up if it covers the face.
- **Watermark:** `config.watermark = "@channel"` (small, lower-middle, semi-transparent).
- No other text, except an in-world sign when the joke needs it.

## 5. Sound
- **No background music.** Sound only where the moment needs it, from the sound library (`../make-2d-video/references/sound-design.md`, "Sound library"): e.g. `thinking` under a pondering line, `cash` on a price, `record_scratch` on "wait, what?", `dun_dun` or `impact` on the twist reaction, a 2–4 s `music_funny` sting on a silly beat, and `hospital` ambience in a ward. Add a sound that's missing to the library with `tools/sounds.py --add`.
- **SFX:** `pop` on a thought bubble, `whoosh` on a whip, `impact`, `dun_dun` or `stinger` on the reaction, `phonering` for calls, `footstep` for walk-ins. About 1 sound every 3–4 s, never more than 2 at once.
- **Draft voices (espeak) are for previews only.** Before publishing, re-voice with `tools/tts.py --provider elevenlabs|openai` or the user's recording, then re-run `beats.py --force`, review the timing and re-render.

## 6. Reaction-clip ending (optional)
Five of the samples end on a live-action laughing clip. Only use a clip **the user owns or has a licence for**; famous meme clips are copyrighted and can get a Reel muted or removed. If they have one:
`python tools/outro.py --project projects/<slug> --clip input/<clip>.mp4 --dur 3.5` gives `out/<title>_outro.mp4`.
Otherwise end on the reaction close-up; that matches the other six samples.

## 7. Make it
Use the FAST PATH in `../new-reel/SKILL.md` §5 (`tools/plan_shots.py` + `library/templates/skit.js`): one plan entry per line, a reaction shot `{"after": last}` with `faceA`/`faceB`, and a word cut `{"word": [i, n]}` for a visual reveal (e.g. "I'm in the hospital" → cut to the hospital).

Follow `../new-reel/SKILL.md` stages 2–6 with the choices above: `new_project.py --preset reels`, then voices (`transcribe.py` / `tts.py`), `beats.py --target 2.5`, the plan, shots, sheet QC, preview and final render, `mix.py`, and the optional `outro.py`. Extra QC for this style:
- [ ] The twist line is readable: caption on, face visible, deadpan expression.
- [ ] The reaction close-up fills the frame and isn't covered by the hook banner or caption.
- [ ] Total length is 10–20 s (≤ 35 s for two scenes), and music runs from the first frame to the last.
- [ ] Nothing copied from the samples: a new joke, new names and no sample footage.
