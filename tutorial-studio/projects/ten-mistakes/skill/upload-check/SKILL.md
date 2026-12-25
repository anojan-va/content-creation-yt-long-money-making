---
name: upload-check
description: Use before uploading a YouTube video (especially a faceless or AI-made one) when the user asks to "check my video before upload", "will this get demonetized", "check my script/title/thumbnail against YouTube's rules", or "run the upload check". Runs 10 monetization checks on the script, title and thumbnail text and quotes the YouTube policy line behind each result.
---

# Upload check: 10 monetization mistakes, caught before YouTube does

## What you need from the user
1. The narration script (paste or file). 2. The title. 3. The thumbnail text. 4. Optional: scripts of 2-5 earlier videos (for the repetition check).

## Steps
1. Save the script to `script.txt` (plain text is fine; Markdown comments and headings are ignored).
2. Run:
   ```bash
   python scripts/upload_check.py --script script.txt --title "<title>" --thumb "<thumbnail text>" --past old1.txt old2.txt --out upload_check.md
   ```
   Exit code 1 means at least one red flag.
3. The script can't see the video. For every ❓ row, ask the user the question in the report (slideshow visuals, story arc, realistic AI footage). If they answer yes to the AI question, tell them to set **AI use = Yes** in YouTube Studio: YouTube says disclosure alone doesn't limit reach or earnings.
4. Then read the script yourself for what regexes miss: an AI voice or avatar acting as a doctor, lawyer, financial adviser or political expert; a story that is a read-out of someone else's post; gore as the hook; the same storyline as the user's earlier videos.
5. Report back as a short table: 🔴 must fix, 🟠 should fix, ❓ answered, 🟢 fine. Quote the policy line for each 🔴/🟠 and give a concrete rewrite (a new hook, a cleaner title, what to add to a read-out).

## The 10 checks (see NOTES.md for the exact policy wording and links)
1. Profanity at the start, or in the title/thumbnail · 2. Gore as the hook · 3. Reading someone else's words · 4. Other people's clips or sped-up songs (permission isn't enough) · 5. Slideshows / scrolling text · 6. Stitched AI clips, fake real events · 7. AI persona giving expert advice on health, legal, money, politics · 8. Missing AI disclosure · 9. Same template as past videos · 10. Channel-wide risk.

## Rules
- Never promise a video "will be monetized". YouTube's reviewers decide; this is a pre-flight check.
- Quote YouTube's wording, don't paraphrase it into something stricter or looser. If the user says YouTube changed a policy, re-read the live page (links in NOTES.md) before advising.
