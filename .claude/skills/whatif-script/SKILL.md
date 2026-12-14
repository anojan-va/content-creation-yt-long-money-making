---
name: whatif-script
description: "This skill should be used when the user runs /whatif-script or asks to \"write a what if script\", \"give me what if ideas\", \"plan a what if reel\", \"script: what if there was no oxygen\", \"generate the voice for my what if script\", \"time my what if voiceover\", or \"make a shot plan for this what if\" in What If 3D Studio. It covers topic ideas, fact-checked script writing with the What-If formula, voice (Kokoro, ElevenLabs, OpenAI, espeak draft or the user's recording), word timings and the 3D shot plan."
metadata:
  version: "1.0.0"
  author: aiTrends
---

# /whatif-script: idea → script → voice → shot plan

Stages 1–4 of the full pipeline in `../make-whatif-reel/SKILL.md`. Kit: `../make-whatif-reel/kit/` (install per `../make-whatif-reel/references/install.md` if `whatif-3d-studio/` doesn't exist yet).

1. **Topic.** If the user gave none, offer 5 from the topic bank in `../make-whatif-reel/references/whatif-formula.md` that the built-in worlds can show well, and let them pick (or "make all 5" for a series).
2. **Research and fact-check.** List the 5–7 strongest consequences, mark each as established / likely / speculative, drop what you can't support, hedge the rest.
3. **Script** with the formula (hook → first effect → escalations with numbers → big turn → time jump → payoff → CTA), 6–12 words per line, 25–45 s. Show it to the user (one line per beat) and wait for OK unless told "no checkpoints".
4. **Project:** `python tools/new_project.py --preset whatif --name <slug> --title "What If …" [--resolution 720p]`; write `projects/<slug>/input/script.txt` (`NARRATOR: …` lines).
5. **Voice:**
   - `python tools/tts.py --project projects/<slug> --provider kokoro` (free, natural; voice in `input/voices_kokoro.json`, e.g. `am_michael`, `bm_george`, `af_heart`),
   - or `--provider elevenlabs|openai|google` with the key in the environment,
   - or the user's recording: `--voice file` at project creation + `python tools/transcribe.py --project projects/<slug> --script projects/<slug>/input/script.txt --lang en`,
   - `--provider espeak` only for a robotic timing draft.
6. **Shot plan:** print word timings, then write `story/shots.json` (shots, sfx, amb, capY, music) and `config.compose` (hook, highlight) per `../make-whatif-reel/references/style-bible.md`. Summarise the plan in one line per shot. Next step: `/render-reel`.
