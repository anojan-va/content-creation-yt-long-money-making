# Video 6: joins the approved VoiceStudio sections (voice/C/<section>.mp3) into one voice track and writes word timings
# for the Remotion edit.   python build_voice.py -> build/voice_master.wav, build/sections.json, shotlab/src/custom/fn_words.json
import json, subprocess, pathlib, numpy as np, soundfile as sf, librosa
from faster_whisper import WhisperModel

HERE = pathlib.Path(__file__).parent
ORDER = ["cold", "how", "n1", "n2", "n3", "n4", "n5", "n6", "n7", "thread", "end"]
SR = 48000
LEAD, TAIL, GAP, NICHE_GAP = 0.4, 1.6, 0.8, 1.1   # a little more air before each niche (the card flip needs it)

def load(p):
    out = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(out, np.float32)

build = HERE / "build"; build.mkdir(exist_ok=True)
parts, secs, t = [np.zeros(int(LEAD * SR), np.float32)], [], LEAD
for i, s in enumerate(ORDER):
    a = load(HERE / f"voice/C/{s}.mp3")
    secs.append({"id": s, "start": round(t, 3), "end": round(t + len(a) / SR, 3)})
    parts.append(a); t += len(a) / SR
    if i < len(ORDER) - 1:
        g = NICHE_GAP if ORDER[i + 1].startswith("n") or ORDER[i + 1] == "thread" else GAP
        parts.append(np.zeros(int(g * SR), np.float32)); t += g
parts.append(np.zeros(int(TAIL * SR), np.float32)); t += TAIL
master = np.concatenate(parts)
sf.write(build / "voice_master.wav", master, SR)
json.dump({"sections": secs, "duration": round(len(master) / SR, 3)}, open(build / "sections.json", "w"), indent=1)
print("master", round(len(master) / SR, 2), "s")

m = WhisperModel("small.en", compute_type="int8")
words = []
for sc in secs:
    a0 = max(0.0, sc["start"] - 0.15); a1 = min(len(master) / SR, sc["end"] + 0.15)
    clip = librosa.resample(master[int(a0 * SR): int(a1 * SR)].astype(np.float32), orig_sr=SR, target_sr=16000)
    segs, _ = m.transcribe(clip, word_timestamps=True, beam_size=5, condition_on_previous_text=False)
    words += [{"w": w.word.strip(), "s": round(w.start + a0, 3), "e": round(w.end + a0, 3)} for sg in segs for w in sg.words]
out = HERE.parents[1] / "shotlab/src/custom/fn_words.json"
json.dump({"words": words, "sections": secs, "duration": round(len(master) / SR, 3)}, open(out, "w"))
print(len(words), "words ->", out)
for s in secs: print(f"{s['id']:8s} {s['start']:7.2f} {s['end']:7.2f}")
