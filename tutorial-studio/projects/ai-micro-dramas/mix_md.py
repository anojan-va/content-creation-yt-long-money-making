"""Audio for the AI micro-dramas video: enhanced voice + tone-matched music cues + restrained SFX.

  python3 mix_md.py <part> <out.wav>      parts are defined in audio_plan.py (voice-time range, music cues, sfx)

Music cues are placed in voice time. Each cue's source offset is snapped to the track's nearest beat, so the first
downbeat lands on the cue (cuts and music changes land on the narration's turning points). Music is ducked under
the voice with a smooth envelope (sidechain), swells in pauses, and the mix is normalised to -14 LUFS.
"""
import json, pathlib, subprocess, sys
import numpy as np, soundfile as sf, librosa, pyloudnorm as pyln
from audio_plan import PARTS, SFX

P = pathlib.Path(__file__).parent
SR = 48000
_cache = {}

def load(path, mono=False):
    key = (str(path), mono)
    if key not in _cache:
        y, _ = librosa.load(str(path), sr=SR, mono=mono)
        y = np.atleast_2d(y)
        if y.shape[0] == 1: y = np.vstack([y, y])
        _cache[key] = y.T.astype(np.float32)
    return _cache[key]

def beats(path):
    j = P / "build" / (pathlib.Path(path).stem + ".beats.json")
    if j.exists(): return json.load(open(j))
    y, sr = librosa.load(str(path), sr=22050, mono=True)
    _, b = librosa.beat.beat_track(y=y, sr=sr, units="time")
    out = [float(x) for x in b]; json.dump(out, open(j, "w")); return out

def db(x): return 10 ** (x / 20)

def env_follow(x, att, rel):
    out = np.zeros_like(x); a = np.exp(-1 / (att * SR / 64)); r = np.exp(-1 / (rel * SR / 64)); v = 0.0
    xs = x[::64]; o = np.zeros_like(xs)
    for i, s in enumerate(xs):
        c = a if s > v else r; v = c * v + (1 - c) * s; o[i] = v
    return np.interp(np.arange(len(x)), np.arange(len(xs)) * 64, o)

def mix(part, out):
    spec = PARTS[part]
    a, b = spec["range"]
    voice = load(P / "voice/final/enhanced.mp3", mono=True)
    n = int((b - a) * SR)
    v = np.zeros((n, 2), np.float32); seg = voice[int(a * SR): int(a * SR) + n]; v[: len(seg)] = seg
    # voice activity envelope -> ducking gain
    lvl = env_follow(np.abs(v[:, 0]), 0.03, 0.35)
    speech = np.clip((20 * np.log10(lvl + 1e-6) + 48) / 18, 0, 1)        # 0 = silence, 1 = speaking
    music = np.zeros_like(v)
    for c in spec["music"]:
        trk = load(P / "assets/music" / c["track"])
        rms = np.sqrt(np.mean(trk[: SR * 60] ** 2)) + 1e-6
        trk = trk * (db(-20) / rms)                                         # tracks to a common -20 dBFS RMS
        off = c.get("off", 0.0)
        if c.get("snap", True):
            bt = beats(P / "assets/music" / c["track"]); off = min(bt, key=lambda x: abs(x - off)) if bt else off
        t_in, t_out = c["in"] - a, c["out"] - a
        i0, i1 = max(0, int(t_in * SR)), min(n, int(t_out * SR))
        s0 = int(off * SR) + (i0 - int(t_in * SR))
        L = min(i1 - i0, len(trk) - s0)
        if L <= 0: continue
        clip = trk[s0: s0 + L].copy()
        g = np.ones(L, np.float32) * db(c.get("gain", 0))
        fi, fo = int(c.get("fi", 0.4) * SR), int(c.get("fo", 0.8) * SR)
        if fi: g[: min(fi, L)] *= np.linspace(0, 1, min(fi, L)) ** 2
        if fo: g[-min(fo, L):] *= np.linspace(1, 0, min(fo, L)) ** 1.5
        for (ta, tb, gd) in c.get("auto", []):                             # automation: [abs_t_a, abs_t_b, dB]
            ia, ib = int((ta - c["in"]) * SR), int((tb - c["in"]) * SR)
            ia, ib = max(0, ia), min(L, ib)
            if ib > ia: g[ia:ib] *= db(gd)
        music[i0: i0 + L] += clip * g[:, None]
    duck = db(-spec.get("duck", 11)) ** speech                             # -11 dB under speech, full level in pauses
    bed = music * duck[:, None] * db(spec.get("bed", -9))
    fx = np.zeros_like(v)
    for (name, t, gd) in spec["sfx"]:
        path, base = SFX[name]
        s = load(path); i = int((t - a) * SR)
        if i >= n or i + len(s) <= 0: continue
        j0 = max(0, -i); L = min(len(s) - j0, n - max(i, 0))
        fx[max(i, 0): max(i, 0) + L] += s[j0: j0 + L] * db(base + gd)
    y = v * db(spec.get("voice", 0)) + bed + fx
    meter = pyln.Meter(SR); lufs = meter.integrated_loudness(y)
    y = y * db(-14 - lufs); pk = np.max(np.abs(y))
    if pk > db(-1): y = np.tanh(y / db(-1)) * db(-1)
    sf.write(out, y, SR)
    print(f"{part}: {b - a:.2f}s  in {lufs:.1f} LUFS -> -14  peak {20*np.log10(np.max(np.abs(y))):.1f} dBFS  sfx {len(spec['sfx'])}")

if __name__ == "__main__":
    mix(sys.argv[1], sys.argv[2])
