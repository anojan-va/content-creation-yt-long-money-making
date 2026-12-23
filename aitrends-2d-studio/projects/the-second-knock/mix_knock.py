"""Sound for "The Second Knock": voice + synth drone + Dark Fog (Kevin MacLeod, CC BY 4.0) + SFX.
Music drops out completely right before Mrs. Ortiz picks up (one ring, on the word "ring"), silence through "Don't open it", back softly at dawn; one low hit on "children".
Writes build/mix_knock.wav (-14 LUFS) and out/The_Second_Knock.mp4 (muxed with build/video_silent.mp4)."""
import numpy as np, soundfile as sf, librosa, subprocess, pyloudnorm as pyln
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 69.5; N = int(DUR * SR)
P = '/home/user/content-creation-yt-long-money-making'
SND = P + '/aitrends-2d-studio/library/sounds/preview/'
load = lambda f: librosa.load(f, sr=SR, mono=True)[0]
db = lambda d: 10 ** (d / 20)
def lp(a, f): return sosfilt(butter(4, f, 'low', fs=SR, output='sos'), a)
def hp(a, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), a)
def put(bus, a, t, g=0):
    i = int(t * SR); a = a[: max(0, N - i)] * db(g); bus[i:i + len(a)] += a
def room(a, wet=0.25, d=0.045):
    out = a.copy()
    for k, gg in [(1, 0.5), (2, 0.3), (3, 0.18), (5, 0.1)]:
        s = int(d * k * SR); out[s:] += a[:-s] * gg * wet * 2
    return out
def env(points):                                  # piecewise-linear gain curve in dB
    t = np.arange(N) / SR; xs, ys = zip(*points); return db(np.interp(t, xs, ys))

voice = np.zeros(N); v = load(P + '/tutorial-studio/projects/horror-story-animations/voice/C/story.mp3'); voice[:len(v)] = v[:N]

# drone: detuned low sines + filtered noise, slow breathing
t = np.arange(N) / SR; rng = np.random.default_rng(3)
drone = sum(np.sin(2 * np.pi * f * t + ph) for f, ph in [(55, 0), (55.4, 1), (82.4, 2), (110.3, .5)]) * 0.12
drone += lp(rng.standard_normal(N), 300) * 0.05
drone *= 0.75 + 0.25 * np.sin(2 * np.pi * 0.07 * t)
fog = np.zeros(N); f = load(P + '/tutorial-studio/projects/whatif-3d-shorts/assets/music/dark_fog.mp3'); fog[:min(N, len(f))] = f[:N]
music = drone + fog * 0.6
# music curve: in from black, swell into the knocks, DROP before "Don't open it" (45.3), back softly at dawn, out on "children"
music *= env([(0, -40), (1.5, -24), (10.0, -24), (11.4, -20), (23.6, -19), (31.0, -17), (39.6, -18), (40.25, -70), (51.5, -70), (53.5, -28), (64.8, -28), (65.15, -70), (69.5, -70)])

sfx = np.zeros(N)
kn = load(SND + 'knock.mp3'); one = kn[int(.17 * SR):int(.50 * SR)]
one = lp(one, 2200) * 1.6 + lp(one, 300) * 1.2                    # heavier, wooden
for k in range(3): put(sfx, room(one, 0.3), 11.50 + 0.42 * k, -2)            # front door
for k in range(3): put(sfx, room(lp(one, 900), 0.45, 0.03), 23.80 + 0.42 * k, 0)  # muffled: inside the closet
hit = load(SND + 'hit.mp3'); clank = hp(hit, 900) * 1.4
put(sfx, room(clank, 0.4, 0.06), 5.06, -8); put(sfx, room(clank, 0.4, 0.06), 5.50, -13)
hb = load(SND + 'heartbeat.mp3')
for k in range(2): put(sfx, lp(hb, 200), 31.0 + k * 0.95, -10)
ring = load(SND + 'phonering.mp3'); put(sfx, ring[: int(0.55 * SR)] * np.linspace(1, 0, int(0.55 * SR)) ** 0.3, 41.55, -12)   # one ring, on the word 'ring', cut
tv = lp(hp(rng.standard_normal(N), 1500), 6000) * 0.02 * env([(0, -90), (35.2, -90), (35.8, -18), (40.0, -18), (40.25, -90), (69.5, -90)])
wind = load(SND + 'wind.mp3'); amb = np.zeros(N)
for st, en in [(0, 3.9), (47.3, 52.1)]:
    seg = np.tile(wind, 3)[: int((en - st) * SR)]; seg *= np.minimum(1, np.minimum(np.arange(len(seg)), len(seg) - np.arange(len(seg))) / (0.4 * SR)); put(amb, seg, st, -20)
rt = load(SND + 'roomtone.mp3'); amb += np.tile(rt, 13)[:N] * db(-34)
imp = load(SND + 'impact.mp3'); put(sfx, lp(imp, 400), 65.2, -6)
st = load(SND + 'stinger.mp3'); put(sfx, lp(st, 1800) * 0.7, 66.7, -16)

# duck music under the voice a little (voice-driven)
ve = np.convolve(np.abs(voice), np.ones(int(0.2 * SR)) / (0.2 * SR), 'same'); duck = 1 - 0.35 * np.clip(ve / (ve.max() * 0.25), 0, 1)
mix = voice * db(0) + music * duck + sfx + tv + amb
fade = np.ones(N); fade[: int(0.3 * SR)] = np.linspace(0, 1, int(0.3 * SR)); fade[-int(1.0 * SR):] = np.linspace(1, 0, int(1.0 * SR)); mix *= fade
meter = pyln.Meter(SR); mix = pyln.normalize.loudness(mix, meter.integrated_loudness(mix), -14.0)
from scipy.ndimage import maximum_filter1d, uniform_filter1d
for _ in range(3):                                   # simple look-ahead peak limiter, then re-normalise
    ce = db(-1.5); g = np.minimum(1, ce / np.maximum(maximum_filter1d(np.abs(mix), int(0.01 * SR)), 1e-9)); g = uniform_filter1d(np.minimum.accumulate(g[::-1])[::-1] if False else g, int(0.005 * SR)); mix = mix * np.minimum(g, 1)
    mix = pyln.normalize.loudness(mix, meter.integrated_loudness(mix), -14.0)
mix = np.clip(mix, -db(-1.0), db(-1.0))
sf.write('build/mix_knock.wav', mix.astype(np.float32), SR)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'build/video_silent.mp4', '-i', 'build/mix_knock.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-af', 'apad', '-t', str(DUR), 'out/The_Second_Knock.mp4'], check=True)
print('LUFS', round(meter.integrated_loudness(mix), 2), 'peak dB', round(20 * np.log10(np.abs(mix).max()), 2))
