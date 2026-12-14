---
name: yt-qa-packaging
description: >-
  Use this skill for independent visual, audio, privacy, and YouTube
  monetization policy QA (qa-inspector), or for generating high-CTR thumbnails,
  title variants, chapters, disclaimers, and SEO metadata (packaging).
---

# Independent QA Inspector & YouTube Packaging

Separates quality/compliance verification (`qa-inspector`) from production, and builds high-CTR publishing assets (`packaging`).

## 1. Independent QA Audit (`qa-inspector`)

`qa-inspector` MUST be a separate agent from `browser-screenshotter`, `screen-recorder`, `motion-designer`, and `editor`. Write all findings to `projects/<slug>/qa_report.md`.

### Gate A — Raw Capture Audit (Wave 3)
Inspect EVERY screenshot (`assets/screenshots/*.png`) and screen recording (`assets/recordings/*.mp4`) at full resolution (extract keyframes with ffmpeg for MP4s):
- [ ] Matches exact `capture_list.json` step and URL (no 404s, redirects, or login walls).
- [ ] Zero cookie banners, GDPR modals, newsletter popups, or chat widgets.
- [ ] Crisp, readable UI text (no blurry scaling, clipped menus, or broken CSS).
- [ ] Screen recordings have smooth cursor motion, no dead-air stalls, and valid `.events.json`.
- **Action on fail:** Mark `FAIL` in `qa_report.md` with exact fix instructions and route back to `browser-screenshotter` or `screen-recorder`.

### Gate B — Privacy & Stills Sheet Audit (Wave 3 & Wave 4)
Inspect blurred `uploads/` assets and `build/stills_sheet.png`:
- [ ] Every email, channel/account ID, API key, personal name, or private balance is completely unreadable.
- [ ] No static visual persists longer than 4 seconds in `edit.json`.
- [ ] All callouts, captions, and charts are legible (high contrast, safe margins, no overlapping text).
- [ ] No Remotion mosaic/corrupted frames or blank transitions.

### Gate C — Final Master & Policy Compliance Audit (Wave 5)
Run loudness check on `out/<slug>.mp4`:
```bash
ffmpeg -i projects/<slug>/out/<slug>.mp4 -af ebur128=framelog=quiet -f null - 2>&1 | tail -n 15
```
Verify:
- [ ] Integrated loudness is between **−14.0 and −15.0 LUFS**; no dead silence gaps > 1.5 s.
- [ ] Audio/video sync holds through the end of the timeline.
- [ ] **YouTube Monetization Policy Compliance:**
  - No deceptive income guarantees, fabricated earnings screenshots, or invented view/RPM numbers.
  - Educational examples/projections are clearly labeled as examples.
  - Original walkthrough/commentary adds genuine educational value (not repetitive/inauthentic).
  - No copied characters, logos, or full re-uploaded footage from reference channels.
  - Affiliate and educational/earnings disclaimers present in `metadata.md`.

## 2. Thumbnails, Titles & SEO Packaging (`packaging`)

Follow [format-playbook.md](../../../tutorial-studio/references/format-playbook.md) for proven formulas.

### 3 High-CTR Thumbnail Options
Use `tutorial-studio/tools/thumbnail.py` (`cards`, `face`, `versus` layouts):
```bash
cd tutorial-studio
python3 tools/thumbnail.py --spec projects/<slug>/thumb_option1.json
```
Save 3 distinct options to `projects/<slug>/thumb/option1.png`, `option2.png`, `option3.png`:
- Clean focal visual (UI result, revenue/RPM chart, or tilted showcase cards with real view counts).
- Bold **2–4 word** curiosity hook, 1 strong accent color, tool logo/name prominent.
- Always inspect the generated `_small` (25% scale) preview for mobile legibility.

### 3 Title Options & `metadata.md`
Write `projects/<slug>/metadata.md` (and sync `out/description.md`) containing:
1. **3 Title Options** (< 70 chars where possible, brand/tool + "FREE" or high-curiosity outcome early).
2. **SEO Description:** 1–2 sentence keyword hook, free resource/skill link, tool links, exact chapter timestamps copied from `out/chapters.txt`, CTA, hashtags, and mandatory **earnings/educational + affiliate disclosure**.
3. **Tags:** ~20 high-intent SEO tags.

## Validation
- `qa_report.md` shows 100% PASS across Gates A, B, and C.
- All 3 thumbnails pass 25% mobile legibility check.
- Chapter timestamps in `metadata.md` start at `0:00`, each chapter ≥ 10 s, and match `out/chapters.txt`.
