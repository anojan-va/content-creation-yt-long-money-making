# Upload pack: video 5

## Title (main)
How to Clone Any Viral Video Style with Claude for FREE (Without Getting Demonetized)

## Alternative titles (A/B)
1. I Told Claude to "Clone" a Viral Short. 1 in 6 Words Was Copied. (Here's the Fix)
2. Clone Any Viral Style, Copy Nothing: Claude Style Card + Copy Checker (Free Skill)
3. Same Style, Zero Copied Lines: Remake Any Viral Short with Claude for FREE

## Thumbnails
Bold set (recommended; all frames are from our own Short, rendered at 2x):
- `thumb_C.png`: "STEAL THE STYLE / not the video" with the goat about to steal the plant (start with this one)
- `thumb_D.png`: "COPY ✗ vs CLONE ✓": the lazy clone's transcript full of copied (pink) lines vs our Short's "cooler" pot
- `thumb_E.png`: "ANY VIRAL STYLE / 0% COPIED" on yellow, with the big red tomatoes
Earlier, quieter set: `thumb_A.png` (CLONE ANY VIRAL STYLE, 0 COPIED stamp), `thumb_B.png` (1 IN 6 WORDS COPIED).
A/B test: C vs D first (YouTube "Test & compare" takes up to 3).

## Description

I pasted a viral Short's transcript into Claude and said "clone it". It changed the topic, but about one word in six still came straight from the original, including a stretch of eleven words in a row. That's exactly the kind of reused content YouTube stops paying for. So I asked a different question: not "write me this", but "how is this made?"

In this video: the style card (47 shots, median 2.4 s, cuts on the turn words, 174 words a minute), how to split what you can keep (the grammar) from what's theirs (the fingerprint), picking your own topic, building the Short in 3D with Claude, cutting on the words, and a free checker that flags any 4-word phrase you borrowed. Then the finished Short, and what YouTube's monetization rules actually say.

The style was learned from a Short by @buildtangle. Go watch their channel; it's really good.

🔗 Free skill (style card + copy checker): <LINK_SKILL>
🔗 Free 3D studio for Claude (with this Short as an example): <LINK_3D>
🛠 Tools (all free): Claude Code · FFmpeg · faster-whisper · What If 3D Studio skill

⏱ Chapters
0:00 Same style. Nothing copied
0:49 Just paste it in and say "clone it"
1:46 Ask how it's made, not what it says
2:35 What's theirs, and what's yours
3:12 Pick the topic yourself
3:44 Building it in 3D
4:14 Cut on the words, not the clock
4:42 The copy checker
5:05 The finished Short: The Fridge Made of Clay
6:33 Where YouTube draws the line
7:23 This whole video was a clone

📚 Sources
- Reference Short: a 2:15 Short by @buildtangle (river turbine), shown small and credited; measured with the free skill: 46 cuts (47 shots), median shot 2.4 s, about 174 words per minute, music about 8 dB under the voice.
- The lazy-clone test: `claude -p "Here is the transcript of a viral YouTube Short. Clone it: write me a script for my channel in the exact same style, same length. [transcript]"`, run 3 times in fresh sessions. Copied (words inside 4+ word phrases shared with the original): 16.5%, 15%, 16%; longest copied runs 11, 9 and 13 words; runs 1 and 2 picked the same topic and the same opening line.
- Identical titles at 0:24: "How I Clone ANY Viral Video Style with Gemini for FREE & Unlimited [Full Course]" on two channels (DeeTion 2.O and Sristi Ai), titles as shown on YouTube on 23 Dec 2026. Only the titles are compared.
- YouTube channel monetization policies ("reused content" and "inauthentic content"), quoted on screen: https://support.google.com/youtube/answer/1311392
- Our Short's script: 0 copied phrases with the same checker.

🎵 Music: "Electrodoodle", "One Sly Move", "Pinball Spring", "Wallpaper", "Pamgaea" (Light Electronic), "Spy Glass", "Local Forecast", "Chill Wave", "Lobby Time" (Groovy) by Kevin MacLeod (incompetech.com). Licensed under Creative Commons: By Attribution 4.0 License. http://creativecommons.org/licenses/by/4.0/

## Tags
claude, claude code, clone viral video, viral video style, ai video tutorial, youtube shorts, faceless youtube, reused content, youtube monetization, make money with ai, free ai tools, claude skill, 3d animation, ai shorts, youtube automation

## Before upload: open items
- **<LINK_SKILL>**: upload `clone-viral-style-skill.zip` (this folder: SKILL.md, style_card.py, copy_check.py, README) with public access and paste the link.
- **<LINK_3D>**: upload `whatif-3d-studio-skill.zip` (this folder). It is video 3's studio zip with this Short added as `examples/clay-pot-fridge` (code, shot plan, timings, script; no voice or music) and `tools/plan_cues.py`. You can replace video 3's file with it and use the same link in both descriptions.
- **@buildtangle**: the video credits them on screen every time their Short appears and says "if somebody inspired you, just say so". Consider telling them; creators notice. Their channel name is kept out of the title and thumbnails on purpose.
- **Altered or synthetic content**: the narration is an AI voice (VoiceStudio) and the Short is animated by code. A stylised animation usually doesn't need the disclosure, but tick it if you're unsure.
