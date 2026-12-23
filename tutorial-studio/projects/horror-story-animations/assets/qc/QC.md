# Video 4 QC report

**Output:** `out/horror-story-animations.mp4`, 7:36.67 (456.67 s), 1920x1080 at 30 fps, AAC 192k.

## Edit: the "Night File" design (new for this video)
Video 3 used Orbit Lab (a blueprint grid, cyan and amber, a step rail). Video 2 used Night Shift (letterbox,
Bebas/Playfair, crimson). This video uses a different look: a case board in the dark.
- **Board:** dark cork with grain, a drifting flashlight pool and a vignette.
- **Paper evidence:** bone paper with tape or pins, polaroids, manila FILE folders for chapters, and rust string between pins.
- **Type:** Special Elite typewriter, DM Serif and Caveat handwriting.
- **Motion:** rubber-stamp slams, highlighter sweeps and an amber CRT terminal. A small chapter label sits top right (the REC dot and timecode were removed after review).
- **Transition:** the "door crack" (a slit of warm light), taken from the story itself.

There are 68 shots (`shotlab/src/custom/hs/`). Each one starts on its first spoken word, through `cue()` over `hs_words.json`.

## Checks
- **Pre-render QC:** the HSQ composition renders 2 frames per shot, through `shotlab/_hsq.mjs`.
  - It logged no CUEWARN.
  - It caught a cue bug, which is now fixed: a repeated word ("then", "when") could match the same word twice, which collapsed P3/P4 and H3 into zero-length shots.
  - Layout fixes from the sheets:
    - closet-push polaroid and labels
    - beat polaroids
    - word-timing ruler
    - phone mock-up
    - contact-sheet magnifier
    - empty first seconds in T6, A6, H4, SU5, D5, R4
    - the view counter no longer shows "0 views"
    - faster door-crack opening into the story
- **Render:** `render_md.sh` at concurrency 1, `--gl=angle`, 600-frame chunks; 23 chunks, about 35 min.
- **A/V drift (fixed):**
  - The cause: each chunk carries a silent audio track 0.053 s longer than its video, so a plain concat added a gap at every join, about 1.2 s over the video.
  - `render_md.sh` now concatenates video streams only.
  - Video 3's delivered file had the same drift (video 487.85 s against 486.57 s of audio). It was re-muxed from its chunks and now matches.
- **Post-render:** `final_sheet.jpg` (24 frames across the MP4) shows every chapter as planned.
- **Audio** (`mix_hs.py`):
  - Overall −14.1 LUFS; peak −1.36 dBFS before encoding.
  - The story slot is level-matched to −14.5 LUFS.
  - 27 SFX: paper swishes, stamps, chapter whooshes, two knocks, one door impact.
  - The music stops dead on "stops", and one knock lands on "word", the same trick the story uses.
- **Music:** nine Kevin MacLeod tracks (CC BY 4.0), none of them used in videos 1–3 (`assets/music/CREDITS.md`).
- **Sound sources:** only synthesised SFX. The `pack/` recordings, whose source is unknown, are not used.
- **Encode:** light denoise (`hqdn3d=4:3:12:12`) and x264 CRF 21. The animated board grain made the master 1.7 GB.
- **Voice:** Whisper medium.en flagged three possible stray words ("Once,", "call.", "them."); re-transcribing those spots and checking the signal energy showed none were real (they were silence).
