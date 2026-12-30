# The 7 Claude Prompts I Use for Every Faceless Video

Copy them word for word, then change them until they sound like you.
Anything in [BRACKETS] is yours to fill in. Run them in this order: topic → story → hook → template check → receipts → shot list → upload check.

---

## 1. The Outlier Finder (find the topic)

```
You are my YouTube research assistant. My niche: [NICHE].

Take every upload in my niche from the last 7 days that you can find.
For each one give me: title, channel, views, days since upload, and the channel's
normal views (the median of its last 10 uploads).

Compare each video to its own channel's normal: score = views ÷ channel normal.
Show me only the ones doing more than 3x their normal, sorted by score.
For each, one line on why it might have worked (topic, title angle, format).

Don't guess numbers. If you can't see a view count, say so.
```

Why: trending lists give everyone the same topics. A small channel at 50x its normal proves the topic, not the channel.

---

## 2. The Detail Only You Know (the story)

```
Write a [LENGTH] story about [TOPIC] in six beats:
1. An ordinary place, described exactly.
2. Something small goes wrong.
3. The character explains it away.
4. It comes back, closer.
5. Someone else confirms it.
6. One final image. No explanation.

Build it around this real detail from my life: [YOUR DETAIL: a habit, a sound, a place].
The detail must matter to the ending, not just appear in it.

Before you write, tell me in one line what the most common version of this story is.
Then don't write that one.
```

Why: Claude can write the beats. It can't invent your detail. That's the part that makes it yours.

---

## 3. First Line Is the Plot (the hook)

```
Write 5 different openings for this script:
[SCRIPT]

Rules for every opening:
- Line 1 states what the whole video is about, and says what's on screen while it's said.
- By 15 seconds: why it matters to the viewer.
- By 30 seconds: one question the video doesn't answer yet.
- No greeting, no channel intro, no "in today's video".
- Join ideas with "but" or "so", never "and then".

Mark the one you'd pick and say why in one line. I'll choose.
```

Why: the first version is almost never the one.

---

## 4. The Template Detector (are you copying yourself?)

```
Here is my new script, then my last three scripts.

NEW: [NEW SCRIPT]
OLD 1: [SCRIPT]
OLD 2: [SCRIPT]
OLD 3: [SCRIPT]

List every structure, phrase, opening line and chapter pattern the new one shares
with the old ones. Be harsh.
Then score from 0 to 10 how similar the four would feel to a viewer who watched
them in a row, and suggest a different structure for the new one that still fits its topic.
```

Why: YouTube's monetization policy names content "that may feel repetitive to viewers after watching several videos in a row from the same channel" (support.google.com/youtube/answer/1311392).

---

## 5. Receipts (every claim gets a source)

```
For every number, name, date, quote and claim in this script, give me:
the claim, the source (link or document), and the date it was checked.
If there is no source, mark it CUT.
If the source is older than 12 months, mark it CHECK.
Don't fix anything yourself.

[SCRIPT]
```

Why: AI is very good at sounding sure. Wrong numbers don't just look bad. People remember them.

---

## 6. Shot List on the Words (the edit)

```
Here are the word timings of my voiceover (word, start, end):
[WORD TIMINGS, e.g. from Whisper]

Plan one visual per idea.
Start each shot just before the word that introduces it (about 0.15 s early).
Change the picture every 4 to 6 seconds.
Never put two similar layouts next to each other.
Every number appears on the word that says it.

Give me a table: start time | cue word | what's on screen | motion | sound effect (or none).
```

Why: it's the difference between a slideshow and a video.

---

## 7. The Upload Check (before you hit publish)

```
Check this script, title and thumbnail text against YouTube's advertiser-friendly
content guidelines and channel monetization policies.

For every problem: quote the exact policy line, say whether it means limited ads,
no ads, or a risk to the whole channel, and suggest the smallest fix.

Then ask me about anything you can't see in the text: reused clips or music,
and whether anything realistic in the video was made with AI (the altered or
synthetic content setting).

SCRIPT: [SCRIPT]
TITLE: [TITLE]
THUMBNAIL TEXT: [TEXT]
```

Why: it saves the most money for the least effort. The full version is the free `upload-check` skill from the previous video.

---

**The one to keep:** if you only keep one, keep prompt 2. Every other prompt makes a video better. That one makes it yours.
