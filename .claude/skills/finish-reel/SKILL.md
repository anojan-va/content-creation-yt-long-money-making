---
name: finish-reel
description: "This skill should be used when the user runs /finish-reel or asks to \"finish the reel\", \"add captions and the hook title\", \"use HyperFrames\", \"use Remotion\", \"add music and sound effects\", \"remix the audio\", \"change the end card / captions / colours\", \"open it in HyperFrames Studio\", or \"export the final MP4\" for a What If 3D Studio project. It mixes music + SFX, composes the hook title, word-by-word captions, progress bar and end card over the 3D render with HyperFrames (default) or Remotion, and delivers the final 9:16 MP4."
metadata:
  version: "1.0.0"
  author: aiTrends
---

# /finish-reel: sound + HyperFrames/Remotion finishing

Stages 7–8 of `../make-whatif-reel/SKILL.md`. Read `../make-whatif-reel/references/compositors.md` (and `sound-design.md` for audio changes).

1. **Sound:** `python audio/mix.py --project projects/<slug>` → `build/mix.wav`. Adjust `story/shots.json` → `music`, per-shot `sfx`/`amb`, `config.music.gainDb`, or `config.music.file` (the user's own track) and re-run.
2. **Overlays:** set `config.compositor` (`hyperframes` default, or `remotion`) and `config.compose` (hook, highlight words, cta, theme, wordsPerPage); per-shot `capY`/`captions` in shots.json.
3. **QC stills:** `node tools/compose.mjs --project projects/<slug> --snapshot 1.2,<mid>,<end>` (add `--with remotion` for Remotion). Open them: hook readable, one caption page at a time, nothing under the platform UI, end card on the CTA.
4. **Final:** `node tools/compose.mjs --project projects/<slug>` → `out/<title>.mp4`. Hand-editing: `--build-only`, then HyperFrames Studio (`cd build/hyperframes && npx hyperframes preview`) or Remotion Studio (command printed by `--build-only --with remotion`).
5. **Verify and deliver:** `ffprobe` duration and audio stream, a contact sheet of the final file; send the MP4 and say where it is. Mention Remotion's licence (free up to 3-person companies) if the user is a business using Remotion.
