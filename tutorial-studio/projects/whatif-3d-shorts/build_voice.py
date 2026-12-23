# Joins the approved VoiceStudio takes (voice/vs2/C/<section>.mp3) into one master voice track with the showcase reel's
# slot after the hook, then writes word timings for the Remotion edit.
#   python build_voice.py            -> build/voice_master.wav, build/sections.json, shotlab/src/custom/wi_words.json
import json, subprocess, pathlib, numpy as np, soundfile as sf, librosa
from faster_whisper import WhisperModel

HERE = pathlib.Path(__file__).parent
ORDER = ["hook", "made", "trap", "need", "install", "script", "voice", "shots", "build", "render", "result", "missing", "recap"]
REEL = pathlib.Path("/home/user/content-creation-yt-long-money-making/whatif-3d-studio/projects/what-if-earth-stops/out/What_If_The_Earth_Stopped_Spinning.mp4")
SR = 48000
GAP = {"hook": 0.35}            # after the hook: a short beat, then the reel
LEAD, TAIL, SECTION_GAP, REEL_PAD = 0.4, 1.2, 0.75, 0.5
STEP_GAP = 1.0                 # a little more air before each new step section

def load(p):
    out = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(out, np.float32)

def dur(p):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True).stdout)

build = HERE / "build"; build.mkdir(exist_ok=True)
reel_d = dur(REEL)
parts, secs, t = [np.zeros(int(LEAD * SR), np.float32)], [], LEAD
for s in ORDER:
    a = load(HERE / f"voice/vs2/C/{s}.mp3")
    secs.append({"id": s, "start": round(t, 3), "end": round(t + len(a) / SR, 3)})
    parts.append(a); t += len(a) / SR
    if s == "hook":
        g = GAP["hook"]; parts.append(np.zeros(int(g * SR), np.float32)); t += g
        secs.append({"id": "reel", "start": round(t, 3), "end": round(t + reel_d, 3)})
        parts.append(np.zeros(int((reel_d + REEL_PAD) * SR), np.float32)); t += reel_d + REEL_PAD
    elif s != ORDER[-1]:
        nxt = ORDER[ORDER.index(s) + 1]
        g = STEP_GAP if nxt in ("install", "script", "voice", "shots", "build", "render", "missing") else SECTION_GAP
        parts.append(np.zeros(int(g * SR), np.float32)); t += g
parts.append(np.zeros(int(TAIL * SR), np.float32)); t += TAIL
master = np.concatenate(parts)
sf.write(build / "voice_master.wav", master, SR)
json.dump({"sections": secs, "duration": round(len(master) / SR, 3), "reel": str(REEL)}, open(build / "sections.json", "w"), indent=1)
print("master", round(len(master) / SR, 2), "s")

m = WhisperModel("small.en", compute_type="int8")
# transcribe section by section (one long pass sometimes drops the words at a segment's end)
words = []
for sc in secs:
    if sc["id"] == "reel": continue
    a0 = max(0.0, sc["start"] - 0.15); a1 = min(len(master) / SR, sc["end"] + 0.15)
    clip = master[int(a0 * SR): int(a1 * SR)]
    clip = librosa.resample((clip if clip.ndim == 1 else clip.mean(1)).astype(np.float32), orig_sr=SR, target_sr=16000)
    segs, _ = m.transcribe(clip, word_timestamps=True, beam_size=5, condition_on_previous_text=False)
    words += [{"w": w.word.strip(), "s": round(w.start + a0, 3), "e": round(w.end + a0, 3)} for sg in segs for w in sg.words]
out = HERE.parents[1] / "shotlab/src/custom/wi_words.json"
json.dump({"words": words, "sections": secs, "duration": round(len(master) / SR, 3)}, open(out, "w"))
print(len(words), "words ->", out)
for s in secs: print(f"{s['id']:8s} {s['start']:7.2f} {s['end']:7.2f}")
