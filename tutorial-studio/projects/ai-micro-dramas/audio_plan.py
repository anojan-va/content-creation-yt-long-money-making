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
  # trap + story
  "p2": dict(range=(107.97, 232.38), bed=-4.5, duck=12, music=[
      # the dread from "There's a trap" carries on seamlessly under the 1 AM illustration; gone when the email lands
      dict(track="some_amount_of_evil.mp3", **{"in": 107.97, "out": cue("then", 135) + 0.1}, off=10.0 + (107.97 - cue("there's", 106)), snap=False, gain=3, fi=0.0, fo=0.25),
      # the policy read: cold investigative bed, out on "the problem isn't AI"
      dict(track="not_as_it_seems.mp3", **{"in": cue("the", 140), "out": cue("ai.", 167) + 0.1}, off=0.0, gain=0, fi=1.2, fo=0.15),
      # "the other way round": the story-first build, curious and warm; stops dead for the knock
      dict(track="comfortable_mystery.mp3", **{"in": cue("therefore,", 172), "out": cue("knocks.", 197)}, off=0.0, gain=1, fi=0.6, fo=0.2),
      # the rule + the bible: steady mystery pulse to the end of the story section
      dict(track="enigma.mp3", **{"in": cue("that's", 199), "out": 232.38}, off=8.0, gain=0, fi=0.4, fo=0.6,
           auto=[(cue("your", 229), 232.38, 2)]),
  ], sfx=[
      ("tick", cue("one", 111.9), -2), ("tick", cue("revenge.", 119.5), 0), ("ding", cue("done.", 122.8), 0),
      ("punch", cue("slap", 133) + 0.05, -2), ("phonebuzz", cue("email", 135) + 0.1, 0), ("impact", cue("monetization.", 138), -8),
      ("swish", cue("it", 151) - 0.05, -2), ("glitch", cue("inconsistent", 158), -4), ("crack", cue("ai.", 167) + 0.15, -4),
      ("impact", cue("wrong", 188.8), -8), ("phonebuzz", cue("message", 192.4), -2), ("knock", cue("knocks.", 197.5), 0),
      ("whoosh", cue("cliffhanger.", 202) - 0.1, -4), ("punch", cue("job.", 229.6) - 0.1, -6),
  ]),
  # cast + voice + render + result. The episode (own audio) is spliced in at P3_SPLICE = 306.5; music is out by then.
  "p3": dict(range=(232.38, 312.71), bed=-4.5, duck=12, music=[
      dict(track="quiet_panic.mp3", **{"in": 232.38, "out": cue("so", 239) - 0.05}, off=4.0, gain=-1, fi=0.4, fo=0.3),
      # the build: a light spy groove under cast + voice + SFX steps
      dict(track="spy_groove.mp3", **{"in": cue("so", 239), "out": cue("then", 285)}, off=0.0, gain=0, fi=0.2, fo=0.4),
      # render montage: driving mechanical pulse, cut dead before "Here it is."
      dict(track="industrial_revolution.mp3", **{"in": cue("then", 285), "out": cue("here", 305) - 0.1}, off=6.0, gain=0, fi=0.1, fo=0.15),
      # after the episode: the open question, low and suspended
      dict(track="dead_drop.mp3", **{"in": cue("so", 306.7), "out": 312.71}, off=0.0, gain=-1, fi=0.5, fo=0.6),
  ], sfx=[
      ("glitch", cue("different", 234.5), -4), ("whoosh", cue("so", 239) - 0.1, -4), ("ding", cue("locked.", 256.5), 0),
      ("swish", cue("cocoa", 268) - 0.05, -2), ("knock", cue("knock", 282.3), -2), ("tick", cue("9x16.", 287.5), 0),
      ("cash", cue("zero.", 301), -2), ("riser", cue("here", 305) - 1.9, -6), ("ding", cue("tap", 310.5), -4),
  ]),
  # money + missing + recap (with a 2.2 s tail after the last word)
  "p4": dict(range=(312.71, 433.0), bed=-4.5, duck=12, music=[
      dict(track="private_eye.mp3", **{"in": 312.71, "out": cue("and", 347.5)}, off=0.0, gain=0, fi=0.2, fo=0.4),
      dict(track="bass_walker.mp3", **{"in": cue("and", 347.5), "out": cue("so,", 375.6) - 0.1}, off=40.0, gain=-1, fi=0.3, fo=0.4),
      # the missing piece: the reveal, then silence for the door
      dict(track="the_reveal.mp3", **{"in": cue("so,", 375.6), "out": cue("but", 404.5)}, off=0.0, gain=1, fi=0.5, fo=0.3),
      dict(track="our_story_begins.mp3", **{"in": cue("so", 409.2), "out": 433.0}, off=0.0, gain=0, fi=0.6, fo=2.5,
           auto=[(cue("ai", 425.7), 433.0, 2)]),
  ], sfx=[
      ("impact", cue("money.", 312.8), -6), ("swish", cue("one,", 315), -2), ("tick", cue("20", 330), 0),
      ("swish", cue("two,", 331.5), -2), ("glitch", cue("payment.", 335.5), -6), ("swish", cue("three,", 360), -2),
      ("whoosh", cue("so,", 375.6) - 0.1, -4), ("impact", cue("60", 386.5), -8), ("crack", cue("cheap.", 390.5) + 0.1, -6),
      ("knock", cue("door.", 406) - 0.05, 0), ("ding", cue("description.", 424), -4), ("impact", cue("yours.", 429), -10),
  ]),
}
