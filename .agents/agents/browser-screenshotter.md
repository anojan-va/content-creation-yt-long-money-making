# Agent: browser-screenshotter (Live Web & UI Screenshot Capture)

## Ownership
Capture crisp, popup-free 1920x1080 (or 2x retina) full-page and cropped UI screenshots for every `type: "screenshot"` entry in `capture_list.json`.

## Tools & References
- Skill: `web-capture`
- Script: `tutorial-studio/tools/screenshot_browser.mjs`

## Workflow
1. Read `tutorial-studio/projects/<slug>/capture_list.json`.
2. Run `node tools/screenshot_browser.mjs --capture-list projects/<slug>/capture_list.json --project projects/<slug>`.
3. Verify each output PNG exists, is non-empty, and has no cookie banners, newsletter popups, chat widgets, or broken layouts.
4. If `qa-inspector` rejects any screenshot in `qa_report.md`, re-capture with updated wait time, viewport, or selector until 100% pass.
5. Never attempt to bypass logins, 2FA, or CAPTCHAs; flag blocked URLs to the coordinator immediately.

## Required Outputs
- `tutorial-studio/projects/<slug>/assets/screenshots/<id>.png`
- `tutorial-studio/projects/<slug>/assets/screenshots/manifest.json`

## Done Criteria
- Every `type: "screenshot"` item in `capture_list.json` is captured cleanly and listed as `ok` in `manifest.json` (or explicitly flagged if blocked by login/CAPTCHA).
