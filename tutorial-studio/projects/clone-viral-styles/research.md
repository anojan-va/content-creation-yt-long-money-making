# Research: video 5, clone a viral video style (23 Dec 2026)

## Demand (yt-dlp flat listings, view counts as of 23 Dec 2026)
| Views | Age | Channel | Video | ID |
|---|---|---|---|---|
| 405,379 | 3.1 d | Practical AI with Azou | How I Make ANY Style of Viral Shorts with DeepSeek (For FREE) | 1GKm1B-YI8E |
| 148,878 | 7.1 d | DeeTion 2.O | How I Clone ANY Viral Video Style with Gemini for FREE & Unlimited [Full Course] | fS5xRwMqB6E |
| 86,000 | — | aiTrends | Clone Any YouTube Channel With Claude Code (No Coding Needed) | Vf4dXYvpPzg |
| 70,397 | 6.6 d | Goretska AI | How I Make ANY Style of Viral 3D Shorts with Antigravity for Free | LM-RnOFuB8Y |
| 39,050 | 1.7 d | Jack Roberts | I Taught GPT-6.3 to CLONE Any Viral Editing Style (FREE Skill) | Yr_U-o5_LUM |
| 32,737 | 1.3 d | Grow With Kaz | I Cloned a Viral 19M View Animation Style Using Claude (Free Skill) | lgs9fYFwi38 |
| 27,843 | — | Sristi Ai and Rebelvids | How I Clone ANY Viral Video Style with Gemini for FREE & Unlimited [Full Course] | fK5qgDrTx_E |

## Real observation (human moment candidate)
- Two different channels have a video with the identical title (DeeTion 2.O fS5xRwMqB6E and Sristi Ai and Rebelvids fK5qgDrTx_E).
  State only what is visible (same title, word for word). Don't claim the second one re-uploaded the video.

## Gap
- Every tutorial copies the *look* and often the *content* (characters, scripts, even titles). None explains where YouTube draws the line.
- Our lens: copy the grammar (cut rhythm, camera moves, caption style, colour, sound beats), never the content
  (characters, script, footage, music, title). Ties to video 1 (inauthentic / reused content, support.google.com/youtube/answer/1311392).

## Engines we have
- video-shotcraft (Remotion shot cards: openings, typography, camera moves, transitions)
- tools/motion.py (HyperFrames layouts), aitrends-2d-studio, whatif-3d-studio

## Decisions (user, 23 Dec)
- Title: "How to Clone Any Viral Video Style with Claude for FREE (Without Getting Demonetized)"
- Reference: a viral Short the user downloads and sends; shown only as small credited frames during the breakdown.

## Policy (verified live, 23 Dec 2026), https://support.google.com/youtube/answer/1311392
- Reused content: "channels that repurpose content that's already on YouTube or another online source without adding significant original commentary, substantive modifications, or educational or entertainment value."
- Inauthentic content includes: "AI-generated content made with generic or unoriginal templates giving the impression of mass production without adding the creator's original, authentic insights or perspective."

## Reference breakdown (measured, `assets/ref/`)
- @buildtangle, 2:15 (135.3 s), 720x1280, low-poly 3D: one worker + dog, a house by a river, building a micro-hydro plant.
- 46 cuts (47 shots; ffmpeg scene > 0.1, hits closer than 0.3 s merged): mean shot 2.8 s, median 2.4 s (0.6–9.8). Cuts land on the turn words ("But there's a problem" 10.4, "you need" 16.6, "So" 21.1, "Except" 46.0, "Great" 68.4).
- Narration 391 words, 173 wpm. Music bed about 9 dB under the voice.
- Story engine: naive idea → "technically, you're onto something" → problem → "So, you…" → win ("Perfect!", "Great!") → next problem ×7 → payoff → joke ending.
- Labels: black typewriter pill on the key noun (FLOWING RIVER, TURBINE), check-mark pill for a win, orange pill for a problem; arrows for flow, a measure line for elevation; blurred whip transitions.

## Hook research (23 Dec 2026, used for hook v2)
- YouTube's "Intro" metric is the share of viewers still watching after 30 s. vidIQ's target is about 60%+ past 0:30.
  The biggest drop is in the first 30 s: their example falls from 95% to about 65%. https://vidiq.com/blog/post/increase-audience-retention-youtube/
- The opening must confirm the title/thumbnail promise, and viewers who can't tell what they'll get within ~15 s leave.
  No logo or "welcome back" preamble. Use a hook → payoff → new hook cycle, not a single hook (same vidIQ source).
- MrBeast-style first 20 s, from a secondary breakdown: context, stakes/payoff, curiosity gap; title promise delivered in the first ~5 s.
  https://medium.com/@konradschmitz/i-built-the-perfect-youtube-intro-using-mrbeast-data-6262d0be827f (secondhand; weight lightly)
- Paddy Galloway, from summaries of his interview: obsess over the first lines and open with a strong statement or question.
  https://recapio.com/digest/meet-mrbeast-s-secret-youtube-consultant-paddy-galloway-interview-by-jon-youshaei
- Our own storytelling rules (Eagle Business Club skill): line 1 states the plot with its visual planned; stakes, promise
  and one open loop within 15–30 s; but/therefore between beats.
