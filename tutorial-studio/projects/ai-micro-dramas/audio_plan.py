"""Music + SFX plan per part (times are voice-time seconds, from build/words.json). Tracks: Kevin MacLeod, CC BY 4.0."""
import json, pathlib
R = pathlib.Path(__file__).resolve().parents[3]
PV, PK = R / "aitrends-2d-studio/library/sounds/preview", R / "aitrends-2d-studio/library/sounds/pack"
SFX = {  # name: (file, base gain dB)
    "impact": (PV / "impact.mp3", -8), "riser": (PV / "riser.mp3", -12), "cash": (PV / "cash.mp3", -12),
    "swish": (PV / "swish.mp3", -14), "whoosh": (PV / "whoosh.mp3", -12), "glitch": (PV / "glitch.mp3", -14),
    "knock": (PV / "knock.mp3", -4), "ding": (PV / "ding.mp3", -16), "freeze": (PV / "freeze.mp3", -12),
    "crack": (PV / "crack.mp3", -10), "punch": (PK / "punch_real.wav", -8), "boom": (PK / "boom_real.wav", -10),
    "tick": (PV / "tick.mp3", -16), "phonebuzz": (PV / "phonebuzz.mp3", -12), "dun": (PV / "dun_dun.mp3", -10),
}
W = json.load(open(R / "tutorial-studio/shotlab/src/custom/md_words.json"))["words"]
def cue(word, after=0.0):
    k = word.lower().strip(".,?!")
    return next(w["s"] for w in W if w["s"] >= after - 0.05 and w["w"].lower().strip(".,?!") == k)

PARTS = {
  # hook + intro + shift. The creator's drama clip is spliced in at 5.68 s (after "Watch this.").
  "p1": dict(range=(0.0, 107.97), bed=-4.5, duck=12, music=[
      # hook: door-mystery tension, swells into "Watch this." and is gone before the clip starts
      dict(track="other_side_door.mp3", **{"in": 0.0, "out": 5.45}, off=60.0, gain=2, fi=0.15, fo=0.9),
      # intro: noir intrigue under the promise; dips for the door knock at "...who gets paid"
      dict(track="covert_affair.mp3", **{"in": 5.68, "out": 30.6}, off=21.0, gain=0, fi=0.8, fo=1.6),
      # shift / the numbers: investigative pulse; lifts on "That's a treadmill."
      dict(track="smoking_gun.mp3", **{"in": 31.3, "out": 77.6}, off=10.0, gain=0, fi=0.3, fo=0.5,
           auto=[(cue("treadmill", 75), 77.6, 3)]),
      # "Now look at YouTube": the opportunity, a walking-bass lift; cut dead on "It's not."
      dict(track="bass_walker.mp3", **{"in": 77.72, "out": cue("not", 104.5) + 0.05}, off=12.0, gain=0, fi=0.05, fo=0.12),
      # "There's a trap": low dread under the snap, carries into Part 2
      dict(track="some_amount_of_evil.mp3", **{"in": cue("there's", 106), "out": 107.97}, off=10.0, gain=3, fi=0.3, fo=0.1),
  ], sfx=[
      ("impact", cue("billions"), -6), ("riser", cue("watch") - 1.7, -4), ("cash", cue("$0") + 0.05, -2),
      ("swish", cue("no", 11) + 0.25, 0), ("swish", cue("no", 12.5) + 0.25, 0), ("swish", cue("no", 13.9) + 0.25, 0),
      ("glitch", cue("demonetized") + 0.05, -2), ("knock", cue("paid", 29) + 0.25, 0),
      ("boom", 31.3, -6), ("ding", cue("paywall", 68) - 0.1, 0), ("whoosh", cue("leave", 70) + 0.05, -4),
      ("whoosh", cue("now", 77) - 0.1, 0), ("freeze", cue("not", 104.5), 0),
      ("punch", cue("trap", 106) + 0.2, 0), ("crack", cue("trap", 106) + 0.22, -4),
  ]),
}
