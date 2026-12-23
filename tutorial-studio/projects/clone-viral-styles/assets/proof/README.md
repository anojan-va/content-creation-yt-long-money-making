# Proof: the lazy "clone it" test (23 Dec 2026)
Reference: a 2:15 vertical Short by @buildtangle (river turbine; supplied by the user). Transcript (faster-whisper small.en): `ref_transcript.txt`.
Prompt, run 3 times in separate `claude -p` sessions with no other context:
> Here is the transcript of a viral YouTube Short. Clone it: write me a script for my channel in the exact same style, same length. [transcript]

| Run | New topic | Words | Words inside phrases (4+ words) copied from the original | Longest copied run |
|---|---|---|---|---|
| 1 | seawater to drinking water | 596 | 17% | 11 words |
| 2 | seawater to drinking water | 554 | 15% | 9 words |
| 3 | rainwater for the house | 570 | 16% | 13 words |

- Every run changed the topic, but kept the original's sentences ("you might think you could just…", "And technically, you're onto something. But there's a problem.").
- Runs 1 and 2 chose the same topic and open with the same sentence ("If you live next to the ocean, you might think you could just drop a pump in the water, connect it to your house…"); they share 109 five-word phrases.
- Raw outputs: `naive_1.txt` … `naive_3.txt`. Measured with 4-word n-gram overlap against the transcript.
