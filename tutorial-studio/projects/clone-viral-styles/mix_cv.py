"""Audio for video 5 (clone a viral style): approved VoiceStudio voice + a new music bed per chapter + restrained SFX.
Our Short plays with its own final mix in the showcase slot.  python3 mix_cv.py -> build/mix.wav
Tracks: Kevin MacLeod (incompetech.com), CC BY 4.0 (assets/music/CREDITS.md). Cues are in voice time."""
import json, pathlib, sys
import numpy as np, soundfile as sf, librosa, pyloudnorm as pyln
P = pathlib.Path(__file__).parent
R = P.parents[2]
PV = R / "aitrends-2d-studio/library/sounds/preview"
SR = 48000
D = json.load(open(R / "tutorial-studio/shotlab/src/custom/cv_words.json"))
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

MUSIC = [  # track, in, out, source offset, gain dB, fade in, fade out  (Kevin MacLeod, CC BY 4.0; none used in videos 1-4)
    ("electrodoodle.mp3", 0.0, S("lazy") - 0.3, 0.0, 0, 0.05, 0.8),          # the hook: bright, curious
    ("one_sly_move.mp3", S("lazy") - 0.3, S("card") - 0.3, 4.0, -1, 0.5, 0.8),  # the lazy way (a sly copy)
    ("pinball_spring.mp3", S("card") - 0.3, S("fingerprint") - 0.3, 8.0, -1, 0.5, 0.8),
    ("spy_glass.mp3", S("fingerprint") - 0.3, S("topic") - 0.3, 6.0, -2, 0.5, 0.8),
    ("wallpaper.mp3", S("topic") - 0.3, S("build") - 0.3, 10.0, -1, 0.8, 0.8),   # slow down, the power cut
    ("pamgaea.mp3", S("build") - 0.3, S("rhythm") - 0.3, 6.0, -1, 0.5, 0.8),
    ("local_forecast.mp3", S("rhythm") - 0.3, S("check") - 0.3, 12.0, -1, 0.4, 0.8),
    ("chill_wave.mp3", S("check") - 0.3, S("showcase") - 0.25, 20.0, -2, 0.4, 0.3),
    ("lobby_time.mp3", S("rules") - 0.3, S("end") - 0.3, 8.0, -2, 0.8, 0.8),
    ("electrodoodle.mp3", S("end") - 0.3, D["duration"], 60.0, 0, 0.8, 2.0),    # the hook's track returns for the reveal
]
def w(word, sec): return cue(word, S(sec) - 0.3)
SFXS = [  # name, time, gain dB: paper feeds, stamps, counters
    ("punch", cue("paying") + 0.35, -18), ("punch", cue("word", cue("cloning")), -18), ("tick", cue("47") - 0.6, -14), ("punch", cue("free"), -20),
    ("punch", w("11", "lazy"), -18), ("punch", w("twice", "topic"), -18), ("punch", w("perfect", "topic"), -18),
    ("tick", w("47", "card") - 0.7, -14), ("punch", w("exception", "fingerprint"), -20),
    ("punch", w("off", "rhythm"), -18), ("punch", w("clean", "check"), -20), ("punch", w("zero", "check"), -18),
    ("punch", w("line", "rules") + 0.0, -18), ("tick", w("eight", "end") - 0.5, -14), ("punch", w("title", "end"), -16),
    ("impact", w("rip", "lazy") + 0.4, -22),
]
for k in ["lazy", "card", "fingerprint", "topic", "build", "rhythm", "check", "rules", "end"]: SFXS.append(("swish", S(k) - 0.3, -16))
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
        i0, i1 = int(a * SR), min(n, int(b * SR)); s0 = int(off * SR); L = min(i1 - i0, len(y) - s0)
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
    # our Short: its own final mix, level-matched to the narration (-14.5 LUFS), in the story slot
    st, _ = sf.read(P / "build/short_audio.wav", dtype="float32")
    if st.ndim == 1: st = np.stack([st, st], 1)
    st = st * db(-14.5 - meter.integrated_loudness(st))
    i = int(S("showcase") * SR); L = min(len(st), n - i)
    rg = np.ones(L, np.float32); k = int(0.15 * SR); rg[:k] = np.linspace(0, 1, k); rg[-int(0.4 * SR):] *= np.linspace(1, 0, int(0.4 * SR))
    ys = y.copy(); ys[i: i + L] = 0
    y = ys * db(-14 - meter.integrated_loudness(ys))   # tutorial part to -14, then the Short at its own -14
    y[i: i + L] += st[:L] * rg[:, None]
    for _ in range(3):
        y = limiter(y); lu = meter.integrated_loudness(y)
        if abs(lu + 14) < 0.2: break
        y = y * db(-14 - lu)
    y = limiter(y)
    sf.write(out, y, SR)
    print(f"{n / SR:.2f}s  final {meter.integrated_loudness(y):.1f} LUFS  peak {20 * np.log10(np.max(np.abs(y))):.2f} dBFS  sfx {len(SFXS)}")
if __name__ == "__main__": main(sys.argv[1] if len(sys.argv) > 1 else str(P / "build/mix.wav"))
