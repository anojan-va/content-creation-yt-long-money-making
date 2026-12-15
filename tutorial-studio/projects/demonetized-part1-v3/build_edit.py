"""Builds edit.json for the part1 v3 re-edit. Each visual is (start-in-section, spec); durations come from the next start."""
import json
PG = "assets/pages/"
PL = "assets/plates/"
Q1 = "Starting February 1, 2027, we are introducing updates to the YouTube Partner Program (YPP)"
Q2 = "8,000 qualified watch hours in the last 365 days, or 20M qualified Shorts views in the last 90 days"
Q3 = "We are also renaming this policy from “repetitious content” to “inauthentic content.”"
Q4 = "Our automated systems and human reviewers will review your channel as a whole"
Q5 = "Managing AI slop"
Q6 = "To reduce the spread of low quality AI content"
M = lambda **k: dict(type="motion", **k)
S = {
 "hook": [
  (0.0, M(layout="kinetic", text="One *enforcement* wave", sub="January 2026", palette="red", sync=True, embers=True)),
  (4.0, M(layout="media", src=PL + "datacenter.jpg", move="dolly", sweep=True, tr="cut", captions=False,
          stamp={"text": "WIPED", "t": "w:platform"}, callouts=[{"text": "*16* major AI channels", "t": "w:16", "pos": "top-left", "dur": 2.2, "style": "tag"}])),
  (8.3, M(layout="stat", value=35, suffix="M", unit="SUBSCRIBERS", ring=0.7, palette="blue", tr="hblur")),
  (12.5, M(layout="stat", value=4.7, decimals=1, suffix="B", unit="LIFETIME VIEWS", ring=0.9, palette="red", tr="cut", fx={"punch": [1.9]})),
  (16.2, M(layout="kinetic", text="*$10 million* a year\nin ad revenue", palette="dark", sync=True, tr="cut")),
  (19.9, M(layout="list", title="*Gone.* Not for:", palette="dark", tr="pixelize", fx={"shake": [0.15]},
           items=[{"text": "Copyright strikes", "t": "w:copyright", "icon": "x"}, {"text": "Community guideline breaks", "t": "w:community", "icon": "x"}])),
  (25.2, M(layout="media", src=PL + "factory.jpg", move="push", sweep=True, captions=False, tr="cut",
           callouts=[{"text": "For *how* they were made", "t": 0.25, "pos": "center", "dur": 2.0, "style": "big"}])),
  (27.5, M(layout="media", src=PL + "timebomb.jpg", move="push", embers=True, tr="hblur",
           callouts=[{"text": "Bomb #2: *Feb 1, 2027*", "t": "w:bomb", "pos": "top-left", "dur": 3.4, "style": "tag"}], fx={"glitch": [5.2]})),
 ],
 "bar": [
  (0.0, M(layout="browser", src=PG + "ypp_changes.png", palette="blue", t_zoom=1.3,
          steps=[{"find": Q1}, {"find": Q2, "t": 5.6}],
          callouts=[{"text": "Official *Google Help* page", "t": 0.4, "pos": "bottom-left", "dur": 3.0, "style": "tag"}])),
  (8.6, M(layout="bars", title="Watch hours to join YPP", palette="dark", tr="cut",
          bars=[{"label": "Today", "value": 4000, "tone": "blue", "t": "w:4"}, {"label": "Feb 1, 2027", "value": 8000, "tone": "red", "t": "w:8"}],
          stamp={"text": "2X", "t": 3.5})),
  (12.9, M(layout="bars", title="Shorts views (last 90 days)", palette="dark", tr="smoothleft",
           bars=[{"label": "Today", "value": 10, "suffix": "M", "tone": "blue", "t": "w:10"}, {"label": "Feb 1, 2027", "value": 20, "suffix": "M", "tone": "red", "t": "w:20"}],
           stamp={"text": "2X", "t": 3.4})),
  (17.2, M(layout="media", src=PL + "creator_night.jpg", move="dolly", sweep=True, tr="cut",
           callouts=[{"text": "Faceless *AI* channel?", "t": "w:faceless", "pos": "top-left", "dur": 3.0, "style": "tag"},
                     {"icon": "warn", "t": "w:problem", "pos": [1500, 400], "w": 260, "dur": 1.2}])),
 ],
 "risk": [
  (0.0, M(layout="stat", value=8000, format="n", unit="WATCH HOURS", sub="…in the wrong format", ring=1.0, palette="blue",
          fx={"glitch": ["w:wrong"]}, callouts=[{"icon": "x", "t": "w:format", "pos": [1480, 300], "w": 240, "dur": 1.0}])),
  (5.6, M(layout="media", src=PL + "reviewer.jpg", move="push", tr="pixelize",
          stamp={"text": "REJECTED", "t": "w:reject"}, callouts=[{"text": "Human *reviewer*", "t": "w:human", "pos": "top-left", "dur": 1.6, "style": "tag"},
                                                                 {"text": "*60* seconds", "t": "w:60", "pos": "top-right", "dur": 1.2, "style": "tag"}])),
 ],
 "goodnews": [
  (0.0, M(layout="media", src=PL + "sunrise.jpg", move="rise", sweep=True, tr="fadewhite", captions=False,
          callouts=[{"text": "The *good* news", "t": 0.2, "pos": "center", "dur": 1.7, "style": "big"}])),
  (2.0, M(layout="kinetic", text="YouTube did *not* ban AI.\nOr *faceless* channels.", palette="green", sync=True, tr="cut",
          callouts=[{"icon": "check", "t": "w:channels", "pos": [1640, 250], "w": 220, "dur": 1.0}])),
 ],
 "promise": [
  (0.0, M(layout="fan", title="The *official* policy pages", palette="blue", aspect="9:10", stagger=0.35,
          items=[{"src": PG + "ypp_changes_card.jpg", "label": "YPP changes"}, {"src": PG + "monetization_policies_card.jpg", "label": "Monetization"},
                 {"src": PG + "ypp_overview_card.jpg", "label": "YPP review"}, {"src": PG + "ceo_letter_card.jpg", "label": "CEO letter"}], captions=False)),
  (6.0, M(layout="kinetic", text="*Five* faceless styles\ngetting hit hardest", palette="red", sync=True, tr="cut", embers=True)),
  (9.9, M(layout="kinetic", text="*Four* AI assisted formats\nstill getting *paid*", palette="green", sync=True, tr="hblur",
          callouts=[{"icon": "check", "t": "w:paid", "pos": [1700, 230], "w": 200, "dur": 1.6}])),
 ],
 "panic": [
  (0.0, M(layout="compare", palette="dark", left={"title": "Real data", "tone": "green", "icon": "check", "items": [{"text": "Official pages"}, {"text": "Dated changes"}]},
          right={"title": "Panic", "tone": "red", "icon": "x", "items": [{"text": "Clickbait thumbs"}, {"text": "No sources"}]})),
  (3.6, M(layout="wall", src=PL + "panic3.jpg", odd={"src": PL + "panic2.jpg", "t": "w:dramatic"}, cols=6, rows=4, t_clone=0.6, palette="dark", tr="cut",
          title="\"AI channels are *DEAD*\"", callouts=[{"text": "CLICKBAIT", "t": "w:dead", "pos": "center", "dur": 1.0, "style": "big"}], captions=False)),
  (10.9, M(layout="kinetic", text="Most never *read*\nthe policy", palette="dark", sync=True, tr="cut", fx={"punch": ["w:read"]})),
  (14.9, M(layout="kinetic", text="What *actually* happened", palette="blue", sync=True, tr="hblur")),
 ],
 "timeline": [
  (0.0, M(layout="timeline", title="How the crackdown *escalated*", palette="dark", events=[
      {"date": "JUL 2025", "text": "Repetitious → inauthentic content", "t": "w:july", "tone": "amber"},
      {"date": "NOV 2025", "text": "Kapwing: 21% of new-user Shorts = slop", "t": 1.2, "tone": "amber"},
      {"date": "DEC 2025", "text": "AI trailer channels terminated", "t": 1.8, "tone": "red"},
      {"date": "JAN 2026", "text": "CEO letter, 16 channels wiped", "t": 2.4, "tone": "red"}])),
  (3.2, M(layout="browser", src=PG + "monetization_policies.png", palette="blue", tr="cut", t_zoom=0.9,
          steps=[{"find": Q3, "t_hl": "w:inauthentic"}],
          callouts=[{"text": "July 15, *2025*", "t": 0.3, "pos": "bottom-left", "dur": 2.6, "style": "tag"}])),
  (9.2, M(layout="media", src=PL + "phonefeed.jpg", move="push", sweep=True, tr="hblur", captions=False,
          callouts=[{"text": "NOV *2025*", "t": 0.2, "pos": "top-left", "dur": 3.0, "style": "tag"},
                    {"text": "*Kapwing* study", "t": "w:kapwing", "pos": "center", "dur": 1.4, "style": "big"},
                    {"text": "*15,000* trending channels", "t": 5.0, "pos": "bottom", "dur": 2.2, "style": "pill"}])),
  (16.6, M(layout="stat", value=21, suffix="%", unit="OF NEW-USER SHORTS", ring=0.21, palette="red", tr="cut",
           chips=[{"text": "LOW-EFFORT", "sub": "AI SLOP", "t": "w:slop"}])),
  (23.4, M(layout="media", src=PL + "clones.jpg", move="dolly", tr="pixelize", captions=False,
           callouts=[{"text": "*278* slop channels", "t": "w:278", "pos": "center", "dur": 2.7, "style": "big"},
                     {"text": "*63 billion* views", "t": "w:63", "pos": "center", "dur": 2.0, "style": "big"}])),
  (29.2, M(layout="media", src=PL + "cinema.jpg", move="dolly", embers=True, tr="cut",
           stamp={"text": "TERMINATED", "t": "w:terminated"},
           callouts=[{"text": "DEC *2025*", "t": 0.2, "pos": "top-left", "dur": 2.0, "style": "tag"},
                     {"text": "Fake AI *movie trailers*", "t": "w:movie", "pos": "top-left", "dur": 2.4, "style": "tag"}])),
  (36.8, M(layout="kinetic", text="*Two million* subscribers.\n*A billion* views.", palette="red", sync=True, tr="cut")),
  (41.6, M(layout="browser", src=PG + "ceo_letter.png", palette="dark", tr="hblur", t_zoom=1.4, s0=1.5,
           steps=[{"find": Q5}, {"find": Q6, "t": "w:reducing"}],
           callouts=[{"text": "JAN 2026 · *CEO letter*", "t": 0.3, "pos": "bottom-left", "dur": 3.0, "style": "tag"}])),
  (52.9, M(layout="kinetic", text="16 channels.\n*4.7B* views.\n*Vanished.*", palette="red", sync=True, tr="cut", embers=True,
           fx={"glitch": ["w:vanished"], "flash": ["w:vanished"]})),
 ],
 "why": [
  (0.0, M(layout="kinetic", text="Why that *matters*", palette="blue", sync=True)),
  (2.9, M(layout="kinetic", text="*Not* tiny spam accounts", palette="dark", sync=True, tr="cut")),
  (5.9, M(layout="media", src=PL + "giant.jpg", move="rise", sweep=True, tr="hblur", captions=False,
          callouts=[{"text": "Millions of subs", "t": 0.2, "pos": "top-left", "dur": 3.2, "style": "tag"},
                    {"text": "*Billions* of views", "t": "w:billions", "pos": "bottom-right", "dur": 1.6, "style": "tag"}])),
  (9.4, M(layout="list", title="Did *not* protect them", palette="red", tr="cut",
          items=[{"text": "Scale", "t": "w:scale", "icon": "x"}, {"text": "High views", "t": "w:high", "icon": "x"}])),
  (13.1, M(layout="kinetic", text="No longer judged by\n*one* video going *viral*", palette="purple", sync=True, tr="cut")),
  (18.0, M(layout="browser", src=PG + "ypp_overview.png", palette="blue", tr="hblur", t_zoom=0.9,
           steps=[{"find": Q4, "t_hl": "w:evaluate"}],
           callouts=[{"text": "Your channel *as a whole*", "t": "w:whole", "pos": "bottom-left", "dur": 1.0, "style": "tag"}])),
 ],
}
secs = {s["id"]: s for s in json.load(open("voice/sections.json"))}
tl = []
for sid, vis in S.items():
    out = []
    for k, (t0, v) in enumerate(vis):
        if k + 1 < len(vis):
            v["dur"] = round(vis[k + 1][0] - t0, 3)
        out.append(v)
    tl.append({"section": sid, "pad": 0, "visuals": out})
cfg = {"title": "AI channels demonetized: part 1 (v3 visual re-edit)", "voice": {"provider": "recorded"},
       "captions": {"enabled": True, "size": 62}, "music": None, "sfx": True,
       "brand": {"accent": "#FFD400", "accent2": "#22C55E", "channel": ""}, "grade": {"grain": 3, "vignette": True}, "timeline": tl}
json.dump(cfg, open("edit.json", "w"), indent=1, ensure_ascii=False)
print(sum(len(v) for v in S.values()), "visuals")
