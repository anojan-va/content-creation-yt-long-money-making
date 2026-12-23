"""Audio for video 4 (horror story animations tutorial): approved VoiceStudio voice + noir/mystery bed + restrained SFX.
The story plays with its own final mix in the story slot.  python3 mix_hs.py -> build/mix.wav
Tracks: Kevin MacLeod (incompetech.com), CC BY 4.0 (assets/music/CREDITS.md). Cues are in voice time."""
import json, pathlib, sys
import numpy as np, soundfile as sf, librosa, pyloudnorm as pyln
P = pathlib.Path(__file__).parent
R = P.parents[2]
PV = R / "aitrends-2d-studio/library/sounds/preview"
SR = 48000
D = json.load(open(R / "tutorial-studio/shotlab/src/custom/hs_words.json"))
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

tStops = cue("stops", S("silence")); tWord = cue("word", tStops); tSkill = cue("skill", tWord)
tMass = cue("youtube's", S("ads"))
MUSIC = [  # track, in, out, source offset, gain dB, fade in, fade out
    ("the_chamber.mp3", 0.0, S("story") - 1.4, 5.0, 2, 0.4, 1.6),          # cold: sparse dread; gone before the story
    ("myst.mp3", S("turn") + 0.2, S("setup") - 0.3, 8.0, -2, 1.2, 0.8),      # debrief after the story
    ("sidewalk_shade.mp3", S("setup") - 0.3, S("prompt") - 0.3, 6.0, -3, 0.4, 0.8),
    ("night_on_the_docks.mp3", S("prompt") - 0.3, S("read") - 0.3, 16.0, -1, 0.5, 0.9),
    ("lightless_dawn.mp3", S("read") - 0.3, S("hide") - 0.3, 20.0, 1, 0.8, 0.8),  # quiet, a secret at night
    ("invariance.mp3", S("hide") - 0.3, S("dark") - 0.3, 10.0, -1, 0.5, 0.8),
    ("lost_frontier.mp3", S("dark") - 0.3, S("silence") - 0.3, 12.0, -1, 0.5, 0.8),
    ("lightless_dawn.mp3", S("silence") - 0.3, tStops + 0.35, 120.0, 2, 0.6, 0.06),  # cut dead on "stops"
    ("lightless_dawn.mp3", tSkill - 0.2, S("ads") - 0.3, 150.0, 0, 1.0, 0.8),      # back after the one sound
    ("spider_eyes.mp3", S("ads") - 0.3, tMass - 0.4, 6.0, -1, 0.5, 0.6),
    ("dark_times.mp3", tMass - 0.5, S("end") - 0.3, 25.0, -1, 0.4, 0.8),
    ("the_chamber.mp3", S("end") - 0.3, D["duration"], 60.0, 1, 1.0, 2.2),   # the chamber returns for the last line
]
SFXS = [  # name, time, gain dB (restrained: paper, stamps, one knock)
    ("swish", cue("again") + 0.0, -16), ("swish", cue("again", cue("again") + 0.2), -16), ("swish", cue("four"), -16),
    ("tick", cue("differently") + 0.4, -14),
    ("knock", cue("this", cue("differently")) - 0.05, -10),                      # one soft knock before the story
    ("punch", cue("hand", S("turn")), -18),                                      # GENERIC stamp
    ("punch", cue("everyone", S("turn")), -18),                                  # SO DOES EVERYONE ELSE
    ("tick", cue("20", S("prompt")), -12),                                        # 2:13 -> 4:40
    ("punch", cue("small", cue("hear", S("prompt"))), -20), ("punch", cue("boring", S("prompt")), -20), ("punch", cue("real", cue("boring", S("prompt"))), -20),
    ("punch", cue("perform", S("read")), -20),
    ("punch", cue("window", S("hide")) + 0.6, -20),                             # NEVER HER FACE
    ("punch", cue("no", cue("gore", S("ads"))), -16),                             # NO ADS
    ("punch", cue("scary", S("ads")) - 0.3, -18),                                 # SAME RULE
    ("punch", cue("exactly", cue("prompt", S("ads"))), -18),                      # EXACTLY THAT
    ("punch", cue("theirs", S("ads")) - 0.3, -18),
    ("knock", tWord - 0.02, -6),                                                  # one sound on one word
    ("impact", cue("monetized", S("end")) + 0.4, -14),                            # the door shuts
]
for k in ["setup", "prompt", "read", "hide", "dark", "silence", "ads", "end"]: SFXS.append(("whoosh", S(k) - 0.3, -18))
SFXF = {n: PV / f"{n}.mp3" for n in ["swish", "tick", "knock", "impact", "whoosh"]}
SFXF["punch"] = PV / "punch.mp3"   # synthesised (the pack/ recordings are of unknown source)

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
    # the story: its own final mix, level-matched to the narration (-14.5 LUFS), in the story slot
    st, _ = sf.read(R / "aitrends-2d-studio/projects/the-second-knock/build/mix_knock.wav", dtype="float32")
    if st.ndim == 1: st = np.stack([st, st], 1)
    st = st * db(-14.5 - meter.integrated_loudness(st))
    i = int(S("story") * SR); L = min(len(st), n - i)
    rg = np.ones(L, np.float32); k = int(0.15 * SR); rg[:k] = np.linspace(0, 1, k); rg[-int(0.4 * SR):] *= np.linspace(1, 0, int(0.4 * SR))
    ys = y.copy(); ys[i: i + L] = 0
    y = ys * db(-14 - meter.integrated_loudness(ys))   # tutorial part to -14, then the story at its own -14
    y[i: i + L] += st[:L] * rg[:, None]
    for _ in range(3):
        y = limiter(y); lu = meter.integrated_loudness(y)
        if abs(lu + 14) < 0.2: break
        y = y * db(-14 - lu)
    y = limiter(y)
    sf.write(out, y, SR)
    print(f"{n / SR:.2f}s  final {meter.integrated_loudness(y):.1f} LUFS  peak {20 * np.log10(np.max(np.abs(y))):.2f} dBFS  sfx {len(SFXS)}")
if __name__ == "__main__": main(sys.argv[1] if len(sys.argv) > 1 else str(P / "build/mix.wav"))
