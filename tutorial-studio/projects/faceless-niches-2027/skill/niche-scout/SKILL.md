---
name: niche-scout
description: Use when the user asks which YouTube niche to start, whether a niche is still working, "is X niche saturated", "what's working this week in <topic>", or wants real numbers before picking a faceless channel topic. Searches this week's uploads in the niche, scores each against its own channel's normal, and checks the niche against YouTube's monetization policy.
---

# Niche scout

Pick a niche from this week's numbers, not from a list someone made last year.

## 1. Search the niche
Ask the user for the niche, then think of 2-4 ways people actually title videos in it.
```bash
pip install yt-dlp   # once
python3 scripts/niche_scout.py "greek mythology explained" "mythology stories" --out mythology.md
```
It reads YouTube's public "uploaded this week" search results and each channel's public feed (no login, no downloads).
Use `--min-len 0` to include Shorts. It writes `mythology.md` (table + verdict) and `mythology.json`.

How to read it:
- **score** = this video's views ÷ the median of the channel's other recent uploads. 3x or more means this topic beat that
  channel's normal: the topic, not the channel, is pulling.
- **channel normal** of 10,000+ means a steady audience, not a lucky day.
- One giant number from a TV network or a celebrity channel says little. Look for small channels beating their normal.

## 2. Check it against the policy
Read YouTube's channel monetization policies (support.google.com/youtube/answer/1311392) with the user. For the niche, answer:
1. **What do I add?** A verdict, a test, a new story, a real map, checked facts. If the honest answer is "nothing, the AI
   writes it", the niche fails ("generic or unoriginal templates … without adding the creator's original, authentic insights").
2. **Is the source material someone else's videos?** Compilations, clips, reaction without commentary = reused content.
3. **Will every video be different?** Same situation and same outcome every time = templated. Write 10 video ideas as one
   question each. If they read like the same video, it fails.
4. **Is it advertiser-friendly?** Graphic violence, gore and shock content can get limited ads (answer/6162278).

## 3. Report
Tell the user, with the numbers from the table:
- whether there's an audience this week (and the 2-3 best examples, credited),
- what they'd have to add, and the trap in this niche,
- 5 first video ideas, each written as a question.
Never say a channel is monetized or what it earns: we can't see that. Say "views", and when they were checked.

## The 7 niches from the video (checked 24 Dec 2026)
See `NICHES.md`.
