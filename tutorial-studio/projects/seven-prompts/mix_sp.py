"""Audio for video 8 (7 Claude prompts): approved VoiceStudio voice + a new music bed per section + restrained SFX.
python3 mix_sp.py -> build/mix.wav
Tracks: Kevin MacLeod (incompetech.com), CC BY 4.0 (assets/music/CREDITS.md). Cues are in voice time."""
import json, pathlib, sys
import numpy as np, soundfile as sf, librosa, pyloudnorm as pyln
P = pathlib.Path(__file__).parent
R = P.parents[2]
PV = R / "aitrends-2d-studio/library/sounds/preview"
SR = 48000
D = json.load(open(R / "tutorial-studio/shotlab/src/custom/sp_words.json"))
W, SEC = D["words"], {s["id"]: s for s in D["sections"]}
def nrm(s): return s.lower().strip(".,?!'\"… ")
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

MUSIC = [  # track, in, out, source offset, gain dB, fade in, fade out  (Kevin MacLeod, CC BY 4.0; none used in videos 1-7)
    ("how_it_begins.mp3", 0.0, S("p1") - 0.3, 2.0, -1, 0.05, 0.8),
    ("backbay_lounge.mp3", S("p1") - 0.3, S("p3") - 0.3, 2.0, -1, 0.4, 0.8),
    ("bossa_antigua.mp3", S("p3") - 0.3, S("p5") - 0.3, 2.0, -1, 0.4, 0.8),
    ("apero_hour.mp3", S("p5") - 0.3, S("p7") - 0.3, 2.0, -2, 0.4, 0.8),
    ("jazz_brunch.mp3", S("p7") - 0.3, S("end") - 0.3, 2.0, -2, 0.4, 0.8),
    ("clear_air.mp3", S("end") - 0.3, D["duration"], 0.0, -2, 0.6, 2.0),
]
def w(word, sec): return cue(word, S(sec) - 0.3)
SFXS = [  # restrained: section deals (swish), stamps (punch), reveals (impact), chips/ticks (tick), strikes (whoosh)
    ("tick", 3.3, -17), ("whoosh", w("same", "cold") - 0.2, -21), ("punch", w("seven", "cold") - 0.05, -19),
    ("tick", w("free", "cold") - 0.05, -17),
    ("impact", w("252", "p1") - 0.05, -21),
    ("punch", w("small,", "p2") - 0.1, -20), ("punch", w("real.", "p2") - 0.1, -19),
    ("punch", w("sent", "p3") - 0.05, -19), ("whoosh", w("greeting.", "p3") - 0.1, -21), ("tick", w("pick", "p3"), -16),
    ("whoosh", w("hook,", "p4") - 0.1, -21), ("punch", w("same", "p4") - 0.1, -19),
    ("punch", w("sure.", "p5") - 0.05, -19), ("tick", w("date", "p5"), -16), ("impact", w("remember", "p5") - 0.1, -22),
    ("tick", w("that's", "p6") + 1.25, -16), ("whoosh", w("never", "p6") - 0.1, -21),
    ("tick", w("swearing", "p7") - 0.1, -17), ("tick", w("gore", "p7") - 0.1, -17), ("tick", w("persona", "p7") - 0.1, -17), ("tick", w("realistic", "p7") - 0.1, -17),
    ("whoosh", w("not", "end") - 0.05, -21), ("impact", w("yours.", "end") - 0.15, -22), ("tick", w("free", "end") - 0.1, -16),
]
for k in [f"p{i}" for i in range(1, 8)] + ["end"]: SFXS.append(("swish", S(k) - 0.3, -17))
SFXF = {n: PV / f"{n}.mp3" for n in ["swish", "tick", "impact", "whoosh", "punch"]}

def env_follow(x, att, rel):
    xs = x[::64]; o = np.zeros_like(xs); a = np.exp(-1 / (att * SR / 64)); r = np.exp(-1 / (rel * SR / 64)); v = 0.0
    for i, s in enumerate(xs): c = a if s > v else r; v = c * v + (1 - c) * s; o[i] = v
    return np.interp(np.arange(len(x)), np.arange(len(xs)) * 64, o)

def limiter(y, ceil=-1.2, look=0.004, rel=0.08):
    c = db(ceil); g = np.minimum(1.0, c / (np.max(np.abs(y), 1) + 1e-9))
    k = int(look * SR); gmin = np.copy(g)
    for s in range(1, k + 1): gmin[:-s] = np.minimum(gmin[:-s], g[s:])
    a = np.exp(-1 / (rel * SR)); out = np.empty_like(gmin); v = 1.0
    for i in range(0, len(gmin), 32):
        t = gmin[i:i + 32].min(); v = t if t < v else a ** 32 * v + (1 - a ** 32) * t; out[i:i + 32] = v
    return y * out[:, None]

def main(out):
    v1, _ = sf.read(P / "build/voice_master.wav", dtype="float32")
    if v1.ndim == 1: v1 = np.stack([v1, v1], 1)
    n = len(v1)
    speech = np.clip((20 * np.log10(env_follow(np.abs(v1[:, 0]), 0.03, 0.35) + 1e-6) + 48) / 18, 0, 1)
    music = np.zeros_like(v1)
    for (trk, a, b, off, g, fi, fo) in MUSIC:
        y = load(P / "assets/music" / trk); y = y * (db(-20) / (np.sqrt(np.mean(y[SR * 2: SR * 62] ** 2)) + 1e-6))
        i0, i1 = int(a * SR), min(n, int(b * SR)); s0 = int(off * SR)
        need = i1 - i0
        while len(y) - s0 < need: y = np.concatenate([y, y])   # loop a short track under a long section
        L = need
        gg = np.ones(L, np.float32) * db(g)
        fi, fo = int(fi * SR), int(fo * SR)
        gg[: min(fi, L)] *= np.linspace(0, 1, min(fi, L)) ** 2; gg[-min(fo, L):] *= np.linspace(1, 0, min(fo, L)) ** 1.5
        music[i0: i0 + L] += y[s0: s0 + L] * gg[:, None]
    bed = music * (db(-13) ** speech)[:, None] * db(-6)
    fx = np.zeros_like(v1)
    for (name, t, gd) in SFXS:
        s = load(SFXF[name]); i = int(t * SR); L = min(len(s), n - i)
        if L > 0 and i >= 0: fx[i: i + L] += s[:L] * db(gd)
    meter = pyln.Meter(SR)
    y = v1 + bed + fx
    y = y * db(-14 - meter.integrated_loudness(y))
    for _ in range(3):
        y = limiter(y); lu = meter.integrated_loudness(y)
        if abs(lu + 14) < 0.2: break
        y = y * db(-14 - lu)
    y = limiter(y)
    sf.write(out, y, SR)
    print(f"{n / SR:.2f}s  final {meter.integrated_loudness(y):.1f} LUFS  peak {20 * np.log10(np.max(np.abs(y))):.2f} dBFS  sfx {len(SFXS)}")
if __name__ == "__main__": main(sys.argv[1] if len(sys.argv) > 1 else str(P / "build/mix.wav"))
