# Installing the studio (once per machine or workspace)

The studio ships inside this plugin as `kit/` in the `make-whatif-reel` skill. Copy it to a writable workspace folder: the plugin folder may be read-only, and the studio needs `node_modules`, projects and renders next to it.

## 1. Locate the kit
- `kit/` inside the `make-whatif-reel` skill's base directory. Stage commands (`whatif-script`, `render-reel`, `finish-reel`) reach it at `../make-whatif-reel/kit/`.
- If unclear: `find / -path "*make-whatif-reel/kit/render.mjs" 2>/dev/null | head -1` (Linux/macOS) or `Get-ChildItem -Recurse -Filter render.mjs -Path $HOME\.claude | Select-Object -First 1` (PowerShell).

## 2. Copy
- Use the user's project folder if there is one, else the current working directory. Create `whatif-3d-studio/` there.
- If `whatif-3d-studio/render.mjs` already exists, it's installed: skip to step 4 and never overwrite `projects/`.
- `cp -r "<kit>/." whatif-3d-studio/` (bash) or `Copy-Item -Recurse "<kit>\*" whatif-3d-studio\` (PowerShell).
- `python tools/verify_kit.py` inside `whatif-3d-studio/` must report every file verified.

## 3. Dependencies
Tell the user in one short list what is installed and why: ffmpeg (encoding), Node.js 22+ (renderer, HyperFrames), npm packages (Three.js, Playwright, HyperFrames, GSAP, fonts), a headless Chromium, numpy + scipy (music/SFX synthesis). Optional: Remotion (only for `--with remotion`), faster-whisper (timestamps for a recorded voiceover), espeak-ng (free draft voice).

| Need | Windows | macOS | Linux |
|---|---|---|---|
| ffmpeg + ffprobe | `winget install --id Gyan.FFmpeg -e` (new terminal after) | `brew install ffmpeg` | `sudo apt-get install -y ffmpeg` |
| Node.js ≥ 22 | `winget install OpenJS.NodeJS.LTS` | `brew install node` | nodesource or distro package |
| Python ≥ 3.9 | python.org installer | `brew install python` | distro package |
| JS packages | `npm install` (inside whatif-3d-studio) | same | same |
| Chromium for the 3D renderer | `npx playwright install chromium` | same | same (`npx playwright install-deps chromium` if libs are missing) |
| Chrome for HyperFrames | `npx hyperframes browser ensure` (also automatic on first render) | same | same |
| Python packages | `python -m pip install numpy scipy` (+ `faster-whisper` for recorded voiceovers) | same | add `--break-system-packages` on managed Pythons |
| Remotion (optional) | `cd compose/remotion && npm install` (compose.mjs does it on first use) | same | same |

## 4. Check and self-test
1. `python tools/doctor.py` until every required line is OK (`--install` runs the safe fixes).
2. Self-test: `node render.mjs --project examples/what-if-moon --sheet --scale 0.3` → `examples/what-if-moon/build/sheets/sheet_01.png` shows 9 frames (Earth and Moon, a night beach, tides, coral coast, the tilting Earth, desert, snow, the Moon restored, the outro). Open it to confirm. Then test the finisher on a 3-second preview: `node render.mjs --project examples/what-if-moon --from 0 --to 3 --scale 0.3` and `node tools/compose.mjs --project examples/what-if-moon --video examples/what-if-moon/build/preview.mp4 --snapshot 1.2` (prints `0 errors, 0 warnings` and a snapshot path showing the WHAT IF hook over the Earth). Delete `examples/what-if-moon/build/` afterwards.
3. Kokoro voices (`tools/tts.py --provider kokoro`) download a ~80–300 MB model from huggingface.co on first use; Whisper (`tools/transcribe.py`) also downloads from huggingface.co. ElevenLabs/OpenAI need their API host and key.

## Notes
- No GPU (Linux servers, VMs): Chromium uses SwiftShader automatically. It works, just slower (~0.6 fps at 1080×1920 on 4 cores). A desktop GPU makes 3D shots several times faster (`--gl gpu`).
- Disk: ~900 MB for node_modules + browsers, plus renders (~30–60 MB per reel).
- Updating: copy the new `kit/` over the install; `projects/` and your own sounds (`library/sounds/my*`) are never touched. Re-add any custom styles in `engine/styles.js`.
