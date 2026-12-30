---
name: seven-prompts
description: Use when the user is making a faceless YouTube video and wants to go from niche to upload-ready script and shot list: "find me a topic", "write the story", "write the hook", "is this script too similar to my last ones", "check my facts", "plan the shots on my voiceover", "check this before I upload", or "run the seven prompts". Runs seven steps in order (outlier topic, story built on the creator's own detail, hook, template check against past scripts, receipts for every claim, shot list on word timings, upload policy check) and stops for the creator's input at each one.
---

# The Seven Prompts: one faceless video, start to upload

Run the steps in order. Each step has the full prompt in `references/prompts.md`; follow it word for word,
fill the [BRACKETS] from what the creator gives you, and **stop after each step** for their choice before moving on.
Keep every output in one folder: `video/<slug>/` (topic.md, story.md, hooks.md, template-check.md, receipts.md, shots.md, upload-check.md).

If the creator asks for one step only ("check my facts"), run just that step.

## Ground rules
- **Never invent numbers.** Views, dates, quotes and policy lines come from a source you can name, or they are marked CUT.
  If you can't browse, ask the creator to paste the data (e.g. a channel's video list) instead of guessing.
- **The creator's detail is theirs.** In step 2 you must ask for it; never make one up and present it as theirs.
- **No personal claims for them.** Don't write "I made $X" or "my channel did Y" unless they told you so.
- Quote YouTube policy text exactly and give the page (support.google.com/youtube/answer/...). Say when you last checked it.

## Step 1: The Outlier Finder
Ask for the niche. Find this week's uploads, score each against its own channel's normal (median of its last 10), keep 3x and up.
Show a table (title, channel, views, days, normal, score) and one line on why each might have worked. The creator picks one.

## Step 2: The Detail Only You Know
Ask: "What's one real detail from your life that fits this topic? A habit, a sound, a place." Wait for it.
State the most common version of this story in one line, then write the six beats around their detail, not around that version.

## Step 3: First Line Is the Plot
Write 5 openings with the rules in the prompt (line 1 = the plot + what's on screen, why it matters by 15 s, one open question by 30 s,
no greeting / channel intro / "in today's video"). Mark your pick; the creator chooses.

## Step 4: The Template Detector
Ask for their last three scripts (or chapter lists). List every shared structure, phrase, opening and chapter pattern. Be harsh.
Score 0-10 how alike they'd feel watched in a row. If 6 or more, propose a different structure and rewrite the outline.

## Step 5: Receipts
Table every number, name, date, quote and claim: claim | source | date checked | OK / CHECK (older than 12 months) / CUT.
Don't fix the script yourself; the creator decides.

## Step 6: Shot List on the Words
Get word timings (Whisper `word_timestamps`, or the voice tool's own). One visual per idea, each shot starting ~0.15 s before its cue word,
a new picture every 4-6 s, no two similar layouts in a row, every number on the word that says it.
Output: start | cue word | on screen | motion | sound effect (or none).

## Step 7: The Upload Check
Check script, title and thumbnail text against YouTube's advertiser-friendly guidelines and channel monetization policies.
For each problem: exact policy line, limited ads / no ads / channel risk, smallest fix. Then ask what the text can't show:
reused clips or music, and whether anything realistic is AI-made (the altered or synthetic content setting).
For a deeper automated pass, the separate free `upload-check` skill does this with a script.

## At the end
List the seven files, the open questions, and anything marked CUT or CHECK. Remind the creator: the prompt doesn't make the video
theirs; the detail they put into it does.
