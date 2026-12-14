---
name: render-reel
description: "This skill should be used when the user runs /render-reel or asks to \"build the 3D shots\", \"check the shots\", \"show me a contact sheet\", \"preview the what if reel\", \"render the 3D video\", \"re-render after a fix\", or \"change the planet/camera/look of shot N\" for a What If 3D Studio project. It writes or repairs Three.js shot code with world3d.js and mograph.js, runs contact-sheet QC, previews, and the full frame-by-frame render."
metadata:
  version: "1.0.0"
  author: aiTrends
---

# /render-reel: build, check and render the 3D shots

Stages 5–6 of `../make-whatif-reel/SKILL.md`. Read `../make-whatif-reel/references/world3d-api.md`, `mograph-api.md`, `engine-api.md` and `style-bible.md`, and look at `examples/what-if-moon/scenes/` in the installed studio once.

1. Write sets (`scenes/sets/*.js`) and shots (`scenes/shots/NN_*.js`, `registerShot(id, { kind: '3d', init, draw, overlay })`) for every id in `story/shots.json`, in batches of 4–6.
2. `node render.mjs --project projects/<slug> --sheet --scale 0.4` → read every `build/sheets/sheet_XX.png`; fix against the QC list in `../make-whatif-reel/references/render-qc.md`. Repeat until clean. Check key words with `--stills t1,t2,…` (global seconds).
3. Optional motion check: `--from A --to B --scale 0.5` → `build/preview.mp4`.
4. Show the user the contact sheet (and preview) before the long render, unless told "no checkpoints".
5. Full render in the background: `nohup node render.mjs --project projects/<slug> > projects/<slug>/build/render.log 2>&1 &`, poll the log (fps + ETA), report the estimate. Output: `build/video_silent.mp4`. Next: `/finish-reel`.
