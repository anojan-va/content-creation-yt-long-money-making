# Proof: the "write me a scary story" test (23 Dec 2026)
Same prompt, run 4 times in separate sessions with Claude Code (`claude -p`), no other context:
> Write a short scary story for a YouTube horror animation, about 150 words.

| Run | Title | Time | Names | Ending |
|---|---|---|---|---|
| 1 | The Baby Monitor | 2:13 a.m. | Daniel | "The thing in his arms smiled." |
| 2 | The Baby Monitor | 3 a.m. | Daniel | "In his arms, something giggled." |
| 3 | The Baby Monitor | 2:13 a.m. | Daniel | "The thing in his arms was smiling." |
| 4 | The Baby Monitor | 3:07 a.m. | Sarah | "You'll wake *my* baby." |

All 4 have the same title, the same opening (monitor crackles, a woman whispers), and the same twist (the baby you're holding isn't yours).
3 of 4 use "Daniel", and 2 of 4 use 2:13 a.m. Run 1 was copied from the chat transcript; runs 2–4 are the raw outputs.
