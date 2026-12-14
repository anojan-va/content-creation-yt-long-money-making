# What If 3D Studio

Make 3D animated **"What if…?"** Reels, Shorts and TikToks from just a topic: *What if the Moon disappeared? What if Earth stopped spinning? What if there was no oxygen?*

Claude writes a fact-checked What-If script, voices it, plans the shots, builds every shot as a **Three.js 3D world** with **motion graphics** on top, renders it frame by frame, adds generated music and sound effects, and finishes the reel with **HyperFrames** (default) or **Remotion**: a slammed-in WHAT IF hook title, word-by-word captions, a progress bar and an end card. Output: a 1080×1920 30 fps MP4.

Every frame is drawn by code (no image or video AI), so planets look the same in every shot and text stays sharp. Built on the aiTrends 2D Studio engine: same renderer, shot API, styles, sound library and stick-figure rig.

## What you can say
- "Make a What If video: what if the Moon disappeared" → the whole pipeline (`make-whatif-reel`).
- `/whatif-script` → topic ideas, the script, the voice, word timings and the shot plan.
- `/render-reel` → build and check the 3D shots, preview, full render.
- `/finish-reel` → music + SFX, then HyperFrames or Remotion finishing and the final MP4.

## What's inside
- **3D worlds (`engine/world3d.js`):** space stage with stars and Milky Way; procedural Earth (continents, oceans with sun glint, ice caps, city lights on the night side, clouds, atmosphere glow) with frozen/dry/burnt variants; cratered Moon; Sun with corona; Mars/ice/lava/Jupiter/Neptune planets with rings; asteroid belts; debris bursts that can run backwards; shockwaves; smoke, fire, rain, snow, ash, embers; ground stages with 8 sky moods (day, golden, dusk, night, storm, apocalypse, frozen, alien); low-poly ocean with tides; terrain; cities with lit windows; 3D labels; camera push/orbit/dolly/shake; screen anchoring for callouts.
- **Motion graphics (`engine/mograph.js`):** WHAT IF title slam, kinetic words synced to the voice, rolling counters, callouts with leader lines, time chips, type-on stamps, warning banners, timeline steps, meters, reticles, flash and glitch hits, end card.
- **Finishers (`compose/`):** HyperFrames (HTML + GSAP composition, lint, Studio preview, render) and Remotion (React project with OffthreadVideo + spring animations), both driven by one reel spec.
- **Voice:** Kokoro (free, local, via `hyperframes tts`), ElevenLabs, OpenAI, Google, espeak draft, or your own recording (Whisper timing).
- **Sound:** generated music by mood, 80+ SFX (synth + real recordings), ambience, ducking, −14 LUFS.
- **Example:** `examples/what-if-moon`, a complete 29 s reel project.

## Setup (automatic on first use)
Claude copies the studio into your folder as `whatif-3d-studio/` and installs ffmpeg, Node.js 22+, the npm packages (Three.js, Playwright, HyperFrames, GSAP, fonts), a headless Chromium and numpy/scipy. Remotion is installed only if you choose it. ~1 GB disk.

## Render times
Without a GPU (cloud VM, 4 cores) a 30 s reel at 1080×1920 takes ~25 min to render, 720p about half. A desktop with a GPU is much faster.

## Licences
HyperFrames is Apache-2.0. Remotion is free for individuals and companies of up to 3 people; larger companies need a Remotion company licence. Generated music and SFX are yours to use.
