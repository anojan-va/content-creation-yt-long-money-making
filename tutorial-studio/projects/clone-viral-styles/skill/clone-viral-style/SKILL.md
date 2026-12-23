---
name: clone-viral-style
description: Use when the user wants to make a video "in the style of" a viral Short or video without copying it: measure the reference's rhythm (cuts, shot length, pace, cut words, music level) into a style card, write an original script on a new topic with that grammar, then check the script for copied phrases.
---

# Clone a viral style (without copying it)

YouTube's monetization rules penalise *reused* content (repurposed without significant original changes) and
*inauthentic* content (mass-produced from generic templates). A style is fine to learn from. Sentences, characters,
art and titles are not yours to take. This skill keeps the line clear.

## 1. Measure the reference
```bash
python3 scripts/style_card.py reference.mp4 --out card/
```
Needs `ffmpeg` and `pip install faster-whisper`. It writes `card/STYLE_CARD.md` with cuts, shot lengths, words per
minute, the words the cuts land on and the music level, plus `card/transcript.txt` and a contact sheet.
Watch the video once and fill in the four "fill in" lines (structure, labels, camera, ending).
Only use a reference you are allowed to download (your own, or one the creator shares). Never commit or re-upload it.

## 2. Pick your own topic
Something you actually know or lived. Write down one personal detail that only you could say.

## 3. Write the script
Give Claude the style card, **not** the transcript, and ask for:
- the same structure (e.g. problem → fix, repeated) on your topic,
- the same pace (words per minute × target length = word count),
- short lines where the cuts go, with a turn word at the start of each line,
- your own characters, setting and ending.

## 4. Check for copying
```bash
python3 scripts/copy_check.py card/transcript.txt my_script.txt
```
It lists every phrase of 4+ words shared with the reference. Rewrite each one in your own words until it reports
`clean: nothing copied` (exit code 0 below 5%). Common grammar words like "but here's the catch" count too: change them.

## 5. Build with your own look
Different colours, fonts, label shape, voice, music and characters. Match only the rhythm: put cuts on your turn
words and keep your median shot length close to the card's.

## 6. Measure your version
Run `style_card.py` on your finished video and compare the two cards side by side.
