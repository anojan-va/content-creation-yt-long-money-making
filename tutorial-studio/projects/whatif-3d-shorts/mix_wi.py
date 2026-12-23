"""Audio for video 3 (What If 3D shorts tutorial): approved VoiceStudio voice + tone-matched music + restrained SFX.
The showcase reel plays with its own soundtrack (no bed) in the reel slot.  python3 mix_wi.py -> build/mix.wav
Tracks: Kevin MacLeod (incompetech.com), CC BY 4.0. Cues are in voice time (build/voice_master.wav)."""
import json, pathlib, sys
import numpy as np, soundfile as sf, librosa, pyloudnorm as pyln
P = pathlib.Path(__file__).parent
R = P.parents[2]
sys.path.insert(0, str(R / "tutorial-studio/projects/ai-micro-dramas"))
from audio_plan import SFX                                    # shared SFX library (aitrends sounds)
SR = 48000
D = json.load(open(R / "tutorial-studio/shotlab/src/custom/wi_words.json"))
W, SEC = D["words"], {s["id"]: s for s in D["sections"]}
def nrm(s): return s.lower().replace("colour", "color").strip(".,?!'\" ")
def cue(word, after=0.0):
    return next(w["s"] for w in W if w["s"] >= after - 0.05 and nrm(w["w"]) == nrm(word))
S = lambda k: SEC[k]["start"]; E_ = lambda k: SEC[k]["end"]
_c = {}
def load(p):
    if str(p) not in _c:
        y, _ = librosa.load(str(p), sr=SR, mono=False); y = np.atleast_2d(y)
        if y.shape[0] == 1: y = np.vstack([y, y])
        _c[str(p)] = y.T.astype(np.float32)
    return _c[str(p)]
def db(x): return 10 ** (x / 20)
def beats(path):
    j = P / "build" / (pathlib.Path(path).stem + ".beats.json")
    if j.exists(): return json.load(open(j))
    y, sr = librosa.load(str(path), sr=22050, mono=True); _, b = librosa.beat.beat_track(y=y, sr=sr, units="time")
    out = [float(x) for x in b]; json.dump(out, open(j, "w")); return out

tDiff = cue("differently", S("trap")); tThree = cue("three", cue("pay", S("missing")))
MUSIC = [  # track, in, out, source offset, gain dB, fade in, fade out
    ("earth_prelude.mp3", 0.0, S("reel") - 0.05, 12.0, 3, 0.3, 0.5),
    ("orion_300xb.mp3", E_("reel") + 0.1, S("trap") - 0.1, 30.0, 0, 0.6, 0.6),
    ("dark_fog.mp3", S("trap") - 0.2, tDiff - 0.2, 8.0, 1, 0.5, 0.6),
    ("new_direction.mp3", tDiff - 0.3, S("need") - 0.2, 40.0, 0, 0.2, 0.8),
    ("thinking_out_loud.mp3", S("need") - 0.3, S("script") - 0.3, 20.0, -2, 0.4, 0.8),
    ("intuit.mp3", S("script") - 0.3, S("shots") - 0.3, 6.0, -1, 0.4, 0.8),
    ("finding_the_balance.mp3", S("shots") - 0.3, S("render") - 0.3, 14.0, -3, 0.4, 0.8),
    ("modern_vibes.mp3", S("render") - 0.3, S("missing") - 0.3, 16.0, -1, 0.4, 0.9),
    ("frozen_star.mp3", S("missing") - 0.3, tThree - 0.3, 4.0, 0, 0.6, 0.6),
    ("lasting_hope.mp3", tThree - 0.4, D["duration"], 18.0, -1, 0.8, 2.5),
]
SFXS = [("whoosh", cue("viral") - 0.12, -6), ("punch", cue("free") + 0.05, -8),
        ("riser", S("reel") - 1.6, -6), ("impact", S("reel"), -8),
        ("swish", cue("blender", S("made")) + 0.25, -2), ("swish", cue("generator", S("made")) + 0.25, -2),
        ("impact", cue("problem", S("made")), -8),
        ("glitch", cue("wrong", S("trap")), -4), ("whoosh", tDiff - 0.1, -6),
        ("swish", cue("blender", S("need")) + 0.2, -4), ("swish", cue("graphics", S("need")) + 0.2, -4), ("swish", cue("code", S("need")) + 0.2, -4)]
for k in ["install", "script", "voice", "shots", "build", "render"]: SFXS.append(("whoosh", S(k) - 0.15, -6))
SFXS += [("ding", cue("ready", S("install")), -2), ("tick", cue("real", cue("example", S("script"))), -2),
         ("ding", cue("10", S("missing")), 0), ("impact", cue("believe", S("recap")) , -10)]

def env_follow(x, att, rel):
    xs = x[::64]; o = np.zeros_like(xs); a = np.exp(-1 / (att * SR / 64)); r = np.exp(-1 / (rel * SR / 64)); v = 0.0
    for i, s in enumerate(xs): c = a if s > v else r; v = c * v + (1 - c) * s; o[i] = v
    return np.interp(np.arange(len(x)), np.arange(len(xs)) * 64, o)

def main(out):
    v1, _ = sf.read(P / "build/voice_master.wav", dtype="float32")
    if v1.ndim == 1: v1 = np.stack([v1, v1], 1)
    n = len(v1)
    speech = np.clip((20 * np.log10(env_follow(np.abs(v1[:, 0]), 0.03, 0.35) + 1e-6) + 48) / 18, 0, 1)
    music = np.zeros_like(v1)
    for (trk, a, b, off, g, fi, fo) in MUSIC:
        y = load(P / "assets/music" / trk); y = y * (db(-20) / (np.sqrt(np.mean(y[: SR * 60] ** 2)) + 1e-6))
        bt = beats(P / "assets/music" / trk); off = min(bt, key=lambda x: abs(x - off)) if bt else off
        i0, i1 = int(a * SR), min(n, int(b * SR)); s0 = int(off * SR); L = min(i1 - i0, len(y) - s0)
        gg = np.ones(L, np.float32) * db(g)
        fi, fo = int(fi * SR), int(fo * SR)
        gg[: min(fi, L)] *= np.linspace(0, 1, min(fi, L)) ** 2; gg[-min(fo, L):] *= np.linspace(1, 0, min(fo, L)) ** 1.5
        music[i0: i0 + L] += y[s0: s0 + L] * gg[:, None]
    bed = music * (db(-12) ** speech)[:, None] * db(-5)
    fx = np.zeros_like(v1)
    for (name, t, gd) in SFXS:
        path, base = SFX[name]; s = load(path); i = int(t * SR); L = min(len(s), n - i)
        if L > 0 and i >= 0: fx[i: i + L] += s[:L] * db(base + gd)
    meter = pyln.Meter(SR)
    y = v1 + bed + fx
    y = y * db(-14 - meter.integrated_loudness(y))
    # the showcase reel: its own final mix (already -14.9 LUFS), level-matched, in the reel slot
    ra, _ = sf.read(P / "build/reel_audio.wav", dtype="float32"); i = int(S("reel") * SR); L = min(len(ra), n - i)
    rg = np.ones(L, np.float32); k = int(0.25 * SR); rg[:k] = np.linspace(0, 1, k); rg[-int(0.6 * SR):] *= np.linspace(1, 0, int(0.6 * SR))
    y[i: i + L] += ra[:L] * rg[:, None] * db(0.5)
    pk = np.max(np.abs(y))
    if pk > db(-1): y = np.tanh(y / db(-1)) * db(-1)
    sf.write(out, y, SR)
    print(f"{n / SR:.2f}s  final {meter.integrated_loudness(y):.1f} LUFS  peak {20 * np.log10(np.max(np.abs(y))):.1f} dBFS  sfx {len(SFXS)}")
if __name__ == "__main__": main(sys.argv[1] if len(sys.argv) > 1 else str(P / "build/mix.wav"))
