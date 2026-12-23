#!/usr/bin/env python3
"""Style card: measure a reference video's rhythm, not its content.
Usage: python3 style_card.py reference.mp4 --out card/   (needs ffmpeg, faster-whisper)
Writes card/cuts.txt, card/words.json, card/transcript.txt, card/sheet.jpg and card/STYLE_CARD.md:
cut count, shot lengths, words per minute, which words the cuts land on, music level under the voice.
"""
import argparse, json, os, re, statistics as st, subprocess as sp

def sh(*a): return sp.run(a, capture_output=True, text=True)

def cuts(video, thr):
    r = sh("ffmpeg", "-hide_banner", "-i", video, "-vf", f"select='gt(scene\\,{thr})',showinfo", "-f", "null", "-")
    out = []
    for t in (float(m) for m in re.findall(r"pts_time:([0-9.]+)", r.stderr)):
        if not out or t - out[-1] > 0.3: out.append(t)  # one cut per flash/transition
    return out

def duration(video):
    return float(sh("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", video).stdout.strip())

def transcribe(video, model):
    from faster_whisper import WhisperModel
    m = WhisperModel(model, device="cpu", compute_type="int8")
    segs, _ = m.transcribe(video, word_timestamps=True, vad_filter=True)
    return [{"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2)} for s in segs for w in (s.words or [])]

def loud(video, a, b):
    r = sh("ffmpeg", "-hide_banner", "-ss", str(a), "-t", str(b - a), "-i", video, "-af", "volumedetect", "-f", "null", "-")
    m = re.search(r"mean_volume: (-?[0-9.]+)", r.stderr); return float(m.group(1)) if m else None

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("video"); ap.add_argument("--out", default="card"); ap.add_argument("--thr", type=float, default=0.1)
    ap.add_argument("--model", default="small.en"); a = ap.parse_args(); os.makedirs(a.out, exist_ok=True)
    dur = duration(a.video); C = [c for c in cuts(a.video, a.thr) if c > 0.2]; edges = [0] + C + [dur]
    shots = [round(edges[i + 1] - edges[i], 2) for i in range(len(edges) - 1)]
    W = transcribe(a.video, a.model)
    open(f"{a.out}/cuts.txt", "w").write("\n".join(f"{c:.2f}" for c in C))
    json.dump(W, open(f"{a.out}/words.json", "w"), indent=0)
    open(f"{a.out}/transcript.txt", "w").write(" ".join(w["w"] for w in W))
    talk = (W[-1]["e"] - W[0]["s"]) / 60 if W else 1
    near = []  # the spoken word at (or just after) each cut: shows whether cuts follow turn words
    for c in C:
        nxt = [w for w in W if w["s"] >= c - 0.25]
        if nxt and nxt[0]["s"] - c < 0.6: near.append(nxt[0]["w"].lower().strip(".,!?"))
    common = sorted({x: near.count(x) for x in near}.items(), key=lambda kv: -kv[1])[:12]
    gaps = [(W[i]["e"], W[i + 1]["s"]) for i in range(len(W) - 1) if W[i + 1]["s"] - W[i]["e"] > 0.5]
    voice = loud(a.video, W[0]["s"], W[-1]["e"]) if W else None
    under = [loud(a.video, x, y) for x, y in gaps[:8]]; under = [u for u in under if u is not None]
    n = max(1, int(dur // 2)); sh("ffmpeg", "-y", "-v", "error", "-i", a.video, "-vf", f"fps=1/2,scale=180:-1,tile=8x{(n + 7) // 8}", "-frames:v", "1", f"{a.out}/sheet.jpg")
    md = f"""# Style card

Measured from the reference: rhythm, not content. Do not copy its sentences, characters, art or topic.

| Measure | Value |
|---|---|
| Length | {dur:.1f} s |
| Cuts | {len(C)} |
| Shot length | median {st.median(shots):.2f} s, mean {st.mean(shots):.2f} s, range {min(shots):.2f}–{max(shots):.2f} s |
| Words | {len(W)} at {len(W) / talk:.0f} words per minute |
| Music under the voice | {f"about {voice - st.mean(under):.0f} dB quieter (measured in pauses)" if under and voice is not None else "no pauses long enough to measure"} |

**Words that cuts land on:** {", ".join(f"{k} ×{v}" for k, v in common) or "none"}

## Fill in by watching it (sheet.jpg helps)
- Structure (e.g. problem → fix, repeated):
- Labels / captions (shape, colour, when they appear):
- Camera (static, push-in, orbit):
- Ending (joke, twist, loop):

## Your version: change all of these
- Topic, characters, setting, colours, fonts, label shape, voice, music, title.
- Keep only the grammar: shot length, cut-on-turn-words, the structure.
- Then run copy_check.py on your script. Aim for 0 copied phrases.
"""
    open(f"{a.out}/STYLE_CARD.md", "w").write(md); print(md)

if __name__ == "__main__": main()
