---
name: web-capture
description: >-
  Use this skill when capturing clean 1080p/2x web screenshots
  (browser-screenshotter) or recording smooth scripted 1080p30/60 MP4 screen
  walkthrough videos (screen-recorder) via Playwright and ffmpeg, or when
  handling private/logged-in dashboards via the hybrid uploads/ workflow.
---

# Web Screenshot & Screen Video Capture

Produces clean, popup-free 1920x1080 screenshots and scripted 1080p MP4 screen walkthroughs inside `tutorial-studio/`.

## Environment Setup

Before running capture scripts, ensure Chrome/Chromium and ffmpeg are available:
```bash
export CHROME_PATH="${CHROME_PATH:-$(command -v google-chrome || echo /opt/pw-browsers/chromium)}"
```

## 1. Automated Web Screenshots (`browser-screenshotter`)

Tool: `tutorial-studio/tools/screenshot_browser.mjs`

### Batch mode (from `capture_list.json`)
```bash
cd tutorial-studio
node tools/screenshot_browser.mjs \
  --capture-list projects/<slug>/capture_list.json \
  --project projects/<slug>
```
Reads all entries with `"type": "screenshot"`, auto-dismisses cookie/consent banners, newsletter modals, and chat widgets, captures `1920x1080` PNGs (at `scale: 2` retina by default), optionally crops to `cropSelector` or `clip`, and writes `projects/<slug>/assets/screenshots/manifest.json`.

### Single-shot mode (for targeted re-captures)
```bash
cd tutorial-studio
node tools/screenshot_browser.mjs \
  --url "https://example.com" \
  --out projects/<slug>/assets/screenshots/shot_01.png \
  --scale 2 \
  [--full-page] \
  [--selector "#pricing-table"] \
  [--wait 2000]
```

### Quality Standards
- Zero cookie banners, GDPR modals, newsletter popups, or floating chat bubbles.
- Wait for web fonts, images, and main UI content to finish rendering before capture.
- Never capture broken layouts, 403/404 pages, or CAPTCHA walls; flag blocked URLs immediately in the manifest and to the coordinator.

## 2. Automated Screen Video Recording (`screen-recorder`)

Tool: `tutorial-studio/tools/record_browser.mjs`

### Running a scripted recording
```bash
cd tutorial-studio
node tools/record_browser.mjs \
  --steps projects/<slug>/rec/<id>.steps.json \
  --out projects/<slug>/assets/recordings/<id>.mp4
```

### Supported `steps.json` actions
```json
{
  "viewport": [1920, 1080],
  "fps": 30,
  "dismissPopups": true,
  "steps": [
    {"goto": "https://example.com", "ms": 1200},
    {"wait": 800},
    {"hover": "#pricing", "ms": 600, "after": 400},
    {"click": "text=Get started", "ms": 700, "after": 800},
    {"type": ["input[name=q]", "viral faceless niches"], "delay": 50, "after": 500},
    {"press": "Enter", "after": 1000},
    {"scroll": 600, "after": 500},
    {"move": [960, 540], "ms": 500},
    {"highlight": "h1", "ms": 1500}
  ]
}
```
Outputs:
- `<id>.mp4` — Clean H.264 `yuv420p` 1080p MP4 with visible cursor glide, yellow click ripples, and spotlight highlights.
- `<id>.mp4.events.json` — Exact timestamps and bounding boxes for every click/type/highlight, consumed by `compose.py` when `"auto_zoom": true`.

## 3. Private / Logged-In Dashboards (Hybrid Workflow)

Never attempt to bypass logins, 2FA, paywalls, or CAPTCHAs (e.g., YouTube Studio, AdSense, Stripe, paid accounts).
1. Check `projects/<slug>/uploads/` for owner-supplied raw clips or screenshots.
2. If present, hand off to `motion-designer` to apply privacy blurs over emails, channel/account IDs, API keys, and personal info, plus zooms and callouts.
3. If absent, notify the coordinator to use a clearly-labeled animated UI/chart mockup (e.g., RPM math or revenue breakdown) built in `tools/motion.py`.

## Validation
- Verify every generated PNG exists, is non-empty, and matches `1920x1080` (or `3840x2160` at 2x, or expected crop dimensions).
- Verify every MP4 plays cleanly with `ffprobe` (valid `h264`, `1920x1080`, expected duration, non-empty `.events.json`).
- Hand off `manifest.json` and timing notes to `qa-inspector` for full-resolution audit.
