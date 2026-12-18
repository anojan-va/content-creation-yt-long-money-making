"""edit.json for "YouTube Is Demonetizing Faceless AI Channels in 2027" from director.md.
Each visual starts on a spoken word ("cue" = word[#n], counted from the section start), so re-recording the voice keeps
the cuts in sync. Real sources first; no AI images. SFX only on stamps / deletions / the calendar flip.
Parts for approval: P1 hook,proof · P2 rules,review · P3 fail · P4 pass,test · P5 deadline,next,cta"""
import json
import re

PG, RL, CL = "assets/pages/", "assets/real/", "assets/clips/"
M = lambda **k: dict(type="motion", **k)
CUT = {"tr": "cut"}
SLOP = [RL + f"slop_{i}.jpg" for i in ("3DGRgFBl1qs", "ci1WpXXaKZk", "Tnh5p1rIwBk", "t6A9i9PEs_w", "HT49iue0_4w",
                                        "WYKzUb8sSj0", "cHEnZV7p0OQ", "3Rs7K6U8m40", "ooOakLk0BHI", "25wOWF_vyjU")]
# same thumbnail, tiny per-upload changes (shirt colour, crop, mirror, PART n badge): made by tools_make_template_thumbs.py
TMPL = [RL + f"tmpl/tmpl_{k:02d}.jpg" for k in range(32)]
FR = lambda k, p=3: RL + f"f_{k}_{p}.jpg"
TAG_FMT = {"text": "Real YouTube search · *format examples*", "t": 0.2, "pos": "bottom-left", "dur": 99, "style": "tag", "sfx": ""}

# exact quotes (must match the --find strings used for the captures)
Q = dict(
    slop_lede="Creators reported channels cut off between November 16 and November 23 for repetitive content, some losing four- and five-figure AdSense balances. YouTube has not commented.",
    slop_nexus="The channel @NexusShortFilms said on X it was demonetized on November 16 and that $18,277.04 of October earnings was removed from its AdSense account.",
    ibt="Is YouTube Finally Cracking Down on AI? 16 Channels With 35 Million Subs Just Got Wiped Out",
    kap21="104 (21%) of the first 500 videos were AI-generated",
    tube_lede="YouTube is renaming one of its content policies and clarifying three kinds of videos will get creators’ channels demonetized.",
    template="Generic or repetitive content includes content that looks like it's made with a template, or that may feel repetitive to viewers after watching several videos in a row from the same channel.",
    clips="stitch together unrelated or inconsistent AI clips",
    doctor="An AI \"doctor\" providing medical diagnoses, health advice, or wellness remedies",
    podcast="AI-generated podcast hosts offering financial guidance, investment tips, or wealth management advice",
    varied="the substance of each video should be materially varied and deliver creative, educational, or other value",
    allowed="generate a unique background visual",
    halprin="“AI can actually allow people to make a lot of videos,” said Halprin. “Sometimes those videos are great",
    slideshow="Image slideshows, templated storylines, or scrolling text with minimal or no narrative, commentary, or educational value",
    whole="applies to your channel as a whole",
    disclose="We require creators to disclose AI-generated or altered content that seems realistic.",
    label="a disclosure label alone does not change how a video is recommended or whether it’s eligible to earn money",
    sej_new="New creators will need at least 1,000 subscribers and either 8,000 qualified watch hours in the past year or 20 million qualified Shorts views in the last 90 days.",
    sej_jan="Current partners have until January 31, 2027 to accept three sets of terms in YouTube Studio.",
)

S = {
 # ---------------- P1
 "hook": [
  (0, M(layout="calendar", style="wall", year=2026, month=11, mark=[16], palette="red",
        stamp={"text": "DEMONETIZED", "t": "w:demonetized"}, sfx=["impact"], fx={"punch": ["w:demonetized"]})),
  ("creator", M(layout="browser", src=PG + "slop.png", palette="dark", t_zoom=0.5, cursor=False, sfx=False, tr="slideleft",
        steps=[{"find": "November 25, 2026", "zoom": 2.4}, {"find": Q["slop_nexus"], "t": "w:18", "t_hl": "w:october", "zoom": 1.7}], fx={"punch": ["w:disappeared"]},
        callouts=[{"text": "*$18,277* · gone", "t": "w:disappeared", "pos": "top-right", "dur": 2.4, "style": "pill", "sfx": ""}])),
  ("whole", M(layout="wall", srcs=SLOP + SLOP[:6], tile_aspect=9 / 16, cols=8, rows=2, intro="grid", copy=False, palette="red",
        title="One week · *Nov 16–23*", vanish={"t": "w:another", "dur": 0.7}, captions=False, sfx=["glitch"], tr="pixelize")),
  ("here's", M(layout="kinetic", text="The part *nobody's*\ntalking about", icon="pause", palette="paper", sync=True, style="type", sfx=False, tr="fadeblack", tr_sfx="")),
  ("same", M(layout="split", style="cols", palette="dark", sfx=["impact"], tr="zoomin", panels=[
      {"src": SLOP[4], "dim": .45, "label": "Faceless · AI", "sub": "same week", "t": 0.1, "tone": "white",
       "stamp": {"text": "DEMONETIZED", "t": "w:same", "tone": "red"}},
      {"src": FR("stick2", 6), "dim": .3, "label": "Faceless · AI", "sub": "same week", "t": 0.3, "tone": "white",
       "stamp": {"text": "APPROVED", "t": "w:approved", "tone": "green"}}], fx={"punch": ["w:approved"]})),
  ("so", M(layout="kinetic", text="It's not *AI.*", sub="It's something else.", palette="red", sync=True, style="strike", sfx=False, tr="hblur", fx={"punch": ["w:else"]})),
  ("by", M(layout="list", title="By the end of this video", palette="blue", sfx=False, tr="smoothup", items=[
      {"text": "What actually gets channels hit", "t": "w:exactly", "icon": "q"},
      {"text": "5 faceless styles getting hit", "t": "w:which", "icon": "x"},
      {"text": "4 styles still paid in 2027", "t": "w:four", "icon": "check"}],
      callouts=[{"text": "Got hit? Comment *below*", "t": "w:paid", "pos": "top-right", "dur": 3.0, "style": "pill", "sfx": "pop"}])),
 ],
 "proof": [
  (0, M(layout="fan", tr="circleopen", title="Receipts, *not rumours*", palette="blue", aspect="9:10", stagger=0.3, sfx=False, captions=False,
        items=[{"src": PG + "ceo_letter_card.jpg", "label": "CEO letter"}, {"src": PG + "pol_varied.png", "label": "YouTube policy"},
               {"src": PG + "slop.png", "label": "Nov 2026 wave"}, {"src": PG + "sej.png", "label": "YPP 2027"}])),
  ("january", M(layout="photo", src=RL + "neal_mohan.png", name="Neal Mohan", role="CEO, YouTube", t_name="w:mohan", sfx=False, tr="smoothleft",
        card={"src": RL + "letter_video.jpg", "label": "Official: YouTube's 2026 priorities", "t": "w:letter"}, fx={"punch": ["w:slop"]},
        callouts=[{"text": "Fighting *AI slop* · top priority", "t": "w:slop", "pos": "top-left", "dur": 2.6, "style": "tag", "sfx": ""}])),
  ("same", M(layout="browser", src=PG + "ibtimes.png", palette="dark", t_zoom=0.4, cursor=False, sfx=False, tr="slideup",
        steps=[{"find": Q["ibt"], "t_hl": "w:16", "zoom": 1.6}])),
  ("together", M(layout="split", style="rows", palette="dark", sfx=False, tr="zoomin", panels=[
      {"src": SLOP[0], "pos": "50% 35%", "dim": .55, "value": 35, "suffix": "M", "label": "Subscribers", "t": "w:35", "tone": "white"},
      {"src": SLOP[2], "pos": "50% 35%", "dim": .55, "value": 4.7, "decimals": 1, "suffix": "B", "label": "Lifetime views", "t": "w:billion", "tone": "amber"}])),
  ("then", M(layout="browser", src=PG + "kapwing_21.png", palette="blue", t_zoom=0.4, cursor=False, sfx=False, tr="wipeleft",
        steps=[{"find": Q["kap21"], "t_hl": "w:21", "zoom": 2.0}], fx={"punch": ["w:21"]})),
  ("so", M(layout="browser", src=PG + "tubefilter.png", palette="dark", t_zoom=0.3, cursor=False, sfx=False, tr="smoothright",
        steps=[{"find": "07/13/2026", "t": "w:july", "zoom": 2.6}, {"find": Q["tube_lede"], "t": "w:rewrote", "zoom": 1.5}])),
  ("and#5", M(layout="calendar", style="desk", year=2026, month=11, t_flip="w:november", palette="dark", label="The enforcement wave", sfx=["swish"], tr="fadewhite")),
  ("one", M(layout="stat", value=65, unit="REPLIES", sub="from Team YouTube to creators who got hit · tallied by Cliptude", palette="blue", sfx=False, tr="circleopen",
        callouts=[{"text": "Nov 20–24, 2026", "t": 0.3, "pos": "top-left", "dur": 3.0, "style": "tag", "sfx": ""}])),
  ("guess", M(layout="bars", title="*65* Team YouTube replies · the reason given", palette="dark", sfx=False, tr="hblur", max=33,
        bars=[{"label": "Generic or repetitive", "value": 33, "tone": "red", "t": "w:generic"},
              {"label": "Unsatisfying", "value": 25, "tone": "amber", "t": "w:unsatisfying"},
              {"label": "Reused content", "value": 2, "tone": "blue", "t": "w:unsatisfying"},
              {"label": "“You used AI”", "value": 0, "tone": "white", "t": "w:none"}], fx={"punch": ["w:none"], "flash": ["w:none"]},
        callouts=[{"text": "Your *guess?*", "t": "w:guess", "pos": "center", "dur": 2.0, "style": "big", "sfx": ""}])),
  ("hold", M(layout="kinetic", text="It changes\n*everything.*", palette="purple", sync=True, style="pop", sfx=False, tr="zoomin", fx={"punch": ["w:everything"]})),
 ],
 # ---------------- P2
 "rules": [
  (0, M(layout="media", tr="circleopen", fx={"punch": ["w:read"]}, src=PG + "ys_clips.png", cam={"from": [0.5, 0.2, 1.0], "to": [0.5, 0.25, 1.3], "t": 0}, captions=False, sfx=False,
        callouts=[{"text": "Fear sells", "t": 0.3, "pos": "top-left", "dur": 2.4, "style": "tag", "sfx": ""},
                  {"text": "Let's *read* it", "t": "w:read", "pos": "center", "dur": 1.6, "style": "big", "sfx": ""}])),
  ("the#2", M(layout="browser", src=PG + "pol_rename.png", palette="blue", t_zoom=0.4, cursor=False, sfx=False, tr="smoothleft",
        steps=[{"find": "inauthentic content", "t": "w:inauthentic", "zoom": 1.8}, {"find": "July 15, 2025", "t": "w:renamed", "zoom": 2.6}])),
  ("in", M(layout="split", style="cols", palette="blue", sfx=False, tr="zoomin", header={"text": "Inauthentic content · *3 parts*", "t": 0.1}, panels=[
      {"big": "01", "big_size": 200, "label": "Repetitive", "sub": "generic / templated", "t": 0.25, "tone": "white"},
      {"big": "02", "big_size": 200, "label": "Unsatisfying", "sub": "off-putting", "t": 0.6, "tone": "amber"},
      {"big": "03", "big_size": 200, "label": "AI personas", "sub": "sensitive topics", "t": 0.95, "tone": "red"}])),
  ("part", M(layout="browser", src=PG + "pol_template.png", palette="dark", t_zoom=0.4, cursor=False, sfx=False, tr="wipeleft",
        steps=[{"find": Q["template"], "t_hl": "w:template", "zoom": 1.5}],
        callouts=[{"text": "Part *1* · Repetitive", "t": 0.2, "pos": "top-left", "dur": 3.0, "style": "tag", "sfx": ""}])),
  ("part#2", M(layout="browser", src=PG + "pol_clips.png", palette="purple", t_zoom=0.3, cursor=False, sfx=False, tr="slideup",
        steps=[{"find": Q["clips"], "t_hl": "w:stitch", "zoom": 2.2}],
        callouts=[{"text": "Part *2* · Unsatisfying", "t": 0.2, "pos": "top-left", "dur": 3.0, "style": "tag", "sfx": ""}])),
  ("part#3", M(layout="browser", src=PG + "pol_personas.png", palette="red", t_zoom=0.3, cursor=False, sfx=False, tr="pixelize",
        steps=[{"find": Q["doctor"], "t": "w:doctor", "zoom": 1.9}, {"find": Q["podcast"], "t": "w:podcast", "zoom": 1.9}],
        fx={"punch": ["w:full"], "flash": ["w:full"]},
        callouts=[{"text": "Part *3* · AI personas", "t": 0.2, "pos": "top-left", "dur": 3.0, "style": "tag", "sfx": ""},
                  {"text": "*Full stop.*", "t": "w:full", "pos": "center", "dur": 1.6, "style": "big", "sfx": ""}])),
  ("and#2", M(layout="kinetic", text="The *one* sentence\nto remember", palette="paper", sync=True, style="type", sfx=False, tr="fadeblack", tr_sfx="")),
  ("substance", M(layout="browser", src=PG + "pol_varied.png", palette="gold", t_zoom=0.3, cursor=False, sfx=False, tr="zoomin",
        steps=[{"find": Q["varied"], "t_hl": "w:materially", "zoom": 2.0}], fx={"punch": ["w:materially"]})),
  ("that's", M(layout="compare", palette="dark", sfx=False, tr="hblur",
        left={"title": "Wrong question", "tone": "red", "icon": "x", "items": [{"text": "Did you use AI?", "t": "w:not"}]},
        right={"title": "The real test", "tone": "green", "icon": "check", "items": [{"text": "Did every video bring something new?", "t": "w:every"}]},
        fx={"punch": ["w:new"]}, callouts=[{"text": "Would *yours* pass?", "t": "w:new", "pos": "bottom", "dur": 1.6, "style": "pill", "sfx": ""}])),
  ("in#3", M(layout="browser", src=PG + "pol_allowed.png", palette="green", t_zoom=0.3, cursor=False, sfx=False, tr="smoothright",
        steps=[{"find": Q["allowed"], "t_hl": "w:background", "zoom": 2.2}],
        callouts=[{"text": "AI use · *allowed*", "t": "w:allowed", "pos": "top-right", "dur": 1.4, "style": "tag", "sfx": ""}])),
  ("and#4", M(layout="browser", src=PG + "techcrunch2.png", palette="dark", t_zoom=0.3, cursor=False, sfx=False, tr="slideleft",
        # fresh capture (quote mid-page). Cues use the right occurrence: "july"/"ai" also appear earlier in the section
        steps=[{"find": "July 20, 2026", "t": 0.2, "zoom": 2.2},
               {"find": "As YouTube’s trust and safety chief Matt Halprin explained", "t": "w:chief", "t_hl": "w:matt", "zoom": 1.8},
               {"find": Q["halprin"], "t": "w:ai#7", "t_hl": "w:sometimes", "zoom": 1.6}], fx={"punch": ["w:great"]})),
 ],
 "review": [
  (0, M(layout="kinetic", text="How they *check* you", palette="dark", sync=True, style="up", sfx=False, tr="fadeblack")),
  ("a", M(layout="browser", src=PG + "pol_reviewer.png", palette="blue", t_zoom=0.4, cursor=False, sfx=False, tr="wipeup",
        steps=[{"find": "Main theme", "t": "w:theme", "zoom": 2.2}, {"find": "Most viewed videos", "t": "w:viewed", "zoom": 2.2},
               {"find": "Newest videos", "t": "w:newest", "zoom": 2.2}, {"find": "Biggest proportion of watch time", "t": "w:watch", "zoom": 2.0}],
        callouts=[{"text": "Not *one* video", "t": 0.2, "pos": "top-right", "dur": 2.6, "style": "tag", "sfx": ""}])),
  ("and#4", M(layout="browser", src=PG + "pol_whole.png", palette="dark", t_zoom=0.3, cursor=False, sfx=False, tr="smoothup",
        steps=[{"find": Q["whole"], "t_hl": "w:whole", "zoom": 2.4}])),
  ("so", M(layout="wall", src=TMPL[0], srcs=TMPL[:30], cols=10, rows=3, tile_aspect=9 / 16, copy=False, t_clone=0.6, intro="clone", palette="red", title="30 uploads · *one template*",
        sfx=False, captions=False, tr="radial",
        callouts=[{"text": "*One* great video?", "t": "w:great", "pos": "top-left", "dur": 1.0, "style": "tag", "sfx": ""},
                  {"text": "The *pattern* gets judged", "t": "w:pattern", "pos": "center", "dur": 1.2, "style": "big", "sfx": ""}], fx={"punch": ["w:pattern"]})),
 ],
 # ---------------- P3
 "fail": [
  (0, M(layout="kinetic", text="*5* faceless styles\ngetting hit", palette="red", sync=True, style="pop", sfx=False, tr="circleopen",
        fx={"punch": ["w:five"]}, callouts=[{"text": "Is *yours* on this list?", "t": "w:five", "pos": "bottom", "dur": 1.6, "style": "pill", "sfx": "pop"}])),
  ("number", M(layout="media", src="assets/real/clips/ai_story.mp4", move="push", label="#1 · Template story channels", captions=False, sfx=False, tr="zoomin",
        callouts=[{"text": "Real upload · *AI story channel*", "t": 0.3, "pos": "top-right", "dur": 99, "style": "tag", "sfx": ""}, {"text": "Same plot · same voice · *new names*", "t": "w:same", "pos": "top", "dur": 3.6, "style": "pill", "sfx": ""}], fx={"punch": ["w:names"]})),
  ("rule", M(layout="browser", src=PG + "pol_slideshow.png", palette="paper", t_zoom=0.3, cursor=False, sfx=False, tr="slideleft",
        steps=[{"find": Q["slideshow"], "t_hl": "w:storylines", "zoom": 2.0}], fx={"punch": ["w:storylines"]})),
  ("number#2", M(layout="split", style="cols", palette="dark", sfx=False, tr="wipeup", header={"text": "#2 · *Slideshows & scrolling text*", "t": 0.1}, panels=[
      {"src": "assets/real/clips/reddit_story.mp4", "fit": "contain", "pos": "50% 12%", "dim": .02, "cpos": "bottom", "label": "Reddit-story channels", "sub": "real upload", "t": 0.3, "tone": "white"},
      {"src": PG + "pol_slideshow.png", "fit": "cover", "pos": "30% 92%", "dim": .1, "label": "“*minimal or no* narrative”", "t": "w:literally", "tone": "red"}])),
  ("number#3", M(layout="split", style="angle", palette="dark", sfx=False, tr="pixelize", panels=[
      {"src": PG + "ys_clips_crop.jpg", "pos": "50% 35%", "dim": .2, "label": "#3 · AI clip mashups", "sub": "real search results", "t": 0.2, "tone": "white"},
      {"src": PG + "pol_clips.png", "pos": "50% 55%", "dim": .15, "label": "“*inconsistent* AI clips”", "t": "w:unrelated", "tone": "red"}], fx={"glitch": ["w:cool"]})),
  ("number#4", M(layout="split", style="cols", palette="red", sfx=["impact"], tr="radial",
        header={"text": "#4 · *AI faces* giving advice", "t": 0.1},
        badge={"text": "NOT MONETIZED", "sub": "YouTube: AI personas on sensitive topics", "t": "w:out"}, fx={"punch": ["w:out"]}, panels=[
      {"src": "assets/gen/ai_doctor.jpg", "pos": "50% 20%", "dim": .05, "big": "AI DOCTOR", "big_size": 110, "t": "w:doctor", "tone": "white"},
      {"src": "assets/gen/ai_finance.jpg", "pos": "50% 20%", "dim": .05, "big": "AI FINANCE GURU", "big_size": 90, "t": "w:finance", "tone": "amber"},
      {"src": "assets/gen/ai_lawyer.jpg", "pos": "50% 20%", "dim": .05, "big": "AI LAWYER", "big_size": 110, "t": "w:lawyer", "tone": "white"}])),
  ("number#5", M(layout="doc", title="REUSED CONTENT · NOT ALLOWED", note="YouTube Help · channel monetization policies", palette="blue", sfx=False, tr="smoothleft",
        lines=[{"text": "#5 · Reupload & compilation channels", "t": 0.3, "hl": False},
               {"text": "“Clips of moments from your favorite show", "t": "w:clips#3", "hl": False},
               {"text": "edited together with little or no narrative”", "t": "w:commentary", "hl": True},
               {"text": "“Promotion of other people's content", "t": "w:promoting", "hl": False},
               {"text": "(even if you have permission)”", "t": "w:permission", "hl": True}], fx={"punch": ["w:permission"]})),
  ("notice", M(layout="fan", title="Swap any two · *nobody notices*", palette="dark", aspect="16:9", stagger=0.25, sfx=False, captions=False,
        items=[{"src": "assets/real/clips/ai_story.mp4", "in": 13, "label": "AI stories"}, {"src": "assets/real/clips/reddit_story.mp4", "in": 9, "label": "Reddit stories"},
               {"src": PG + "ys_clips_crop.jpg", "label": "AI clip rankings"}], tr="hblur", fx={"punch": ["w:nobody"]})),
 ],
 # ---------------- P4
 "pass": [
  (0, M(layout="kinetic", text="Here's the *good* part", sub="4 AI styles that fit the policy", palette="paper", sync=True, style="up", sfx=False, tr="fadewhite",
        fx={"punch": ["w:good"]})),
  ("style", M(layout="media", src=CL + "stickman.mp4", move="push", label="Style 1 · Code-rendered 2D explainers", captions=False, sfx=False, tr="smoothup", fx={"punch": ["w:built"]},
        callouts=[{"text": "Built for *this* story", "t": "w:built", "pos": "top-right", "dur": 2.6, "style": "tag", "sfx": ""}])),
  ("change", M(layout="split", style="cols", palette="dark", sfx=["impact"], tr="wipeleft", fx={"punch": ["w:changes"]}, panels=[
      {"src": PG + "ys_reddit_crop.jpg", "dim": .35, "label": "Preset template", "sub": "any topic, same video", "t": 0.1, "tone": "white",
       "stamp": {"text": "FAILS", "t": "w:preset", "tone": "red"}},
      {"src": FR("stickman", 3), "dim": .1, "label": "Visuals from the script", "sub": "our 2D render", "t": 0.3, "tone": "white",
       "stamp": {"text": "PASSES", "t": "w:script#2", "tone": "green"}}])),
  ("style#2", {"type": "clip", "src": CL + "whatif.mp4", "in": 2, "fit": "blur", "tr": "zoomin",
        "callouts": [{"t": 0.2, "dur": 3.5, "text": "Style 2 · *3D what-if* stories", "pos": "top-left", "style": "dark"},
                     {"t": "w:moon", "dur": 2.6, "text": "Our 3D render: *What if the Moon disappeared?*", "pos": "bottom", "style": "dark"}]}),
  ("style#3", M(layout="media", src=CL + "code.mp4", move="pull", label="Style 3 · Walkthroughs & tutorials", captions=False, sfx=False, tr="slideleft", fx={"punch": ["w:mistakes"]},
        callouts=[{"text": "Your screen · your *process*", "t": "w:screen", "pos": "top-right", "dur": 3.0, "style": "tag", "sfx": ""}])),
  ("helps", M(layout="media", src=CL + "plan.mp4", move="push", captions=False, sfx=False, tr="hblur", fx={"punch": ["w:nobody"]},
        callouts=[{"text": "AI helps · *you* decide", "t": 0.2, "pos": "top-left", "dur": 2.6, "style": "tag", "sfx": ""},
                  {"text": "Can't be *templated*", "t": "w:nobody", "pos": "center", "dur": 1.6, "style": "big", "sfx": ""}])),
  ("style#4", M(layout="fan", title="Style 4 · *Research-led* commentary", palette="gold", aspect="9:10", stagger=0.3, sfx=False, captions=False, tr="circleopen", fx={"punch": ["w:take"]},
        items=[{"src": PG + "pol_varied.png", "label": "Policy"}, {"src": PG + "ibtimes.png", "label": "News"},
               {"src": PG + "techcrunch.png", "label": "Interview"}, {"src": PG + "sej.png", "label": "Dates"}])),
  ("different#2", M(layout="split", style="cols", palette="dark", sfx=["impact"], tr="radial", fx={"punch": ["w:secret", "w:human"], "flash": ["w:human"]},
        callouts=[{"text": "Which one is *yours?* Comment *1–4*", "t": "w:every#2", "pos": "top", "dur": 2.6, "style": "pill", "sfx": "pop"}],
        badge={"text": "PAID", "sub": "a human decision in every video", "t": "w:human"}, panels=[
      {"src": FR("stick2", 3), "dim": .25, "label": "2D explainers", "t": 0.05, "tone": "white"},
      {"src": FR("whatif", 6), "dim": .2, "label": "3D what-if", "t": 0.2, "tone": "white"},
      {"src": FR("code", 3), "dim": .3, "label": "Walkthroughs", "t": 0.35, "tone": "white"},
      {"src": PG + "pol_varied.png", "pos": "50% 50%", "dim": .3, "label": "Commentary", "t": 0.5, "tone": "white"}])),
 ],
 "test": [
  (0, M(layout="kinetic", text="The *5-video* test", sub="tonight · five minutes", palette="blue", sync=True, style="type", sfx=False, tr="fadeblack", tr_sfx="",
        fx={"punch": ["w:tonight"]})),
  ("open", M(layout="wall", srcs=[FR("stickman", 3), FR("whatif", 3), FR("code", 6), FR("manim", 6), FR("physics", 6)], tile_aspect=16 / 9,
        cols=5, rows=1, intro="grid", copy=False, palette="dark", title="Last 5 uploads · *back to back*", captions=False, sfx=False, tr="smoothright",
        callouts=[{"text": "Watch like a *reviewer*", "t": "w:reviewer", "pos": "bottom", "dur": 1.8, "style": "pill", "sfx": ""}])),
  ("then", M(layout="list", title="Ask four questions", palette="gold", sfx=False, tr="wipeup", fx={"punch": ["w:go"], "flash": ["w:go"]}, items=[
      {"text": "Swap the titles. Would anyone notice?", "t": "w:1", "icon": "num"},
      {"text": "Own story: start, middle, payoff?", "t": "w:2", "icon": "num"},
      {"text": "A choice I made in every video?", "t": "w:3", "icon": "num"},
      {"text": "AI person giving health / money / legal advice?", "t": "w:4#2", "icon": "num"}],
      callouts=[{"text": "Pause · *score* yours", "t": 0.9, "pos": "top-right", "dur": 2.2, "style": "tag", "sfx": ""},
                {"text": "Nobody? That's a *template*", "t": "w:anyone", "pos": "bottom", "dur": 2.0, "style": "pill", "sfx": ""},
                {"text": "Script · research · *commentary*", "t": "w:research", "pos": "bottom", "dur": 1.5, "style": "pill", "sfx": ""},
                {"text": "It has to *go*", "t": "w:yes", "pos": "top-right", "dur": 1.6, "style": "big", "sfx": ""}])),
  ("and#3", M(layout="kinetic", text="One more thing:\n*the AI label*", palette="purple", style="up", sfx=False, tr="zoomin", fx={"punch": ["w:scared"]})),
  ("label", M(layout="browser", src=PG + "disclosure.png", palette="dark", t_zoom=0.3, cursor=False, sfx=False, tr="slideup", fx={"punch": ["w:altered"]},
        steps=[{"find": Q["disclose"], "t_hl": "w:realistic", "zoom": 2.0}])),
  ("youtube", M(layout="browser", src=PG + "ailabels.png", palette="blue", t_zoom=0.3, cursor=False, sfx=False, tr="smoothleft", fx={"punch": ["w:money#2"]},
        steps=[{"find": Q["label"], "t_hl": "w:alone", "zoom": 2.0}])),
  ("hiding", M(layout="kinetic", text="Hiding it is *the risk.*", palette="red", sync=True, style="strike", sfx=False, tr="pixelize", fx={"punch": ["w:risky"]})),
 ],
 # ---------------- P5
 "deadline": [
  (0, M(layout="calendar", style="tearoff", **{"from": "2026-12-15", "to": "2027-02-01"}, pages=15, t=0.5, t_end="w:coming", palette="red", tr="fadeblack", fx={"punch": ["w:deadline"]})),
  ("from", M(layout="browser", src=PG + "sej.png", palette="dark", t_zoom=0.3, cursor=False, sfx=False, tr="zoomin", fx={"punch": ["w:double"]},
        steps=[{"find": Q["sej_new"], "t_hl": "w:double", "zoom": 1.6}])),
  ("8", M(layout="split", style="rows", palette="blue", header={"text": "New channels · *from Feb 1, 2027*", "t": 0.05}, sfx=["impact"], tr="wipeleft", fx={"punch": ["w:hours", "w:views"]}, panels=[
      {"value": 4000, "from": 4000, "label": "Watch hours", "sub": "last 365 days", "t": 0.05, "tone": "blue", "to": {"value": 8000, "t": "w:hours", "badge": "2X", "old_text": "4,000"}},
      {"value": 10, "from": 10, "suffix": "M", "label": "Shorts views", "sub": "last 90 days", "t": 0.2, "tone": "blue", "to": {"value": 20, "t": "w:20", "badge": "2X", "old_text": "10"}}])),
  ("and", M(layout="browser", src=PG + "sej.png", palette="blue", t_zoom=0.2, cursor=False, sfx=False, tr="slideleft", fx={"punch": ["w:terms"]},
        steps=[{"find": Q["sej_jan"], "t_hl": "w:january", "zoom": 1.9}])),
  ("so", M(layout="kinetic", text="Harder to *get in.*\nHarder to *stay in.*", palette="dark", sync=True, style="up", sfx=False, tr="pixelize", fx={"punch": ["w:harder", "w:review"]})),
  ("if#2", M(layout="kinetic", text="Fix it *before*\nyou apply.", palette="paper", sync=True, style="type", sfx=False, tr="fadewhite", fx={"punch": ["w:before"], "flash": ["w:before"]},
        callouts=[{"text": "Fixing yours? Tell me *below*", "t": "w:email", "pos": "bottom", "dur": 1.4, "style": "pill", "sfx": "pop"}])),
 ],
 "next": [
  (0, M(layout="media", src=CL + "plan.mp4", move="push", label="How I build mine", captions=False, sfx=False, tr="hblur", fx={"punch": ["w:code"]},
        callouts=[{"text": "Built from *code*", "t": "w:built", "pos": "top-right", "dur": 1.8, "style": "tag", "sfx": ""}])),
  ("a", M(layout="split", style="cols", palette="dark", sfx=False, tr="slideup", fx={"punch": ["w:story"]}, panels=[
      {"src": FR("plan", 3), "dim": .2, "label": "Script", "t": "w:script", "tone": "white"},
      {"src": FR("code", 3), "dim": .2, "label": "Shot plan", "t": "w:shot", "tone": "amber"},
      {"src": FR("stickman", 6), "dim": .1, "label": "Scenes rendered", "t": "w:scenes", "tone": "green"}])),
  ("no", M(layout="wall", srcs=[FR(k, p) for k in ("stickman", "whatif", "manim", "physics", "pixelfx", "stick2") for p in (3, 6)],
        tile_aspect=16 / 9, cols=4, rows=3, intro="zoomout", zoom_index=5, t_zoom=1.6, copy=False, palette="dark",
        title="No two *look the same*", captions=False, sfx=False, tr="zoomin", fx={"punch": ["w:scripts"]},
        callouts=[{"text": "Start *here* in 2027", "t": "w:start", "pos": "bottom", "dur": 2.2, "style": "pill", "sfx": ""}])),
 ],
 "cta": [
  (0, M(layout="cta", text="Free skill file *in the description*", sub="Next: build a 2D explainer with Claude", t_click="w:subscribe",
        items=[{"src": FR("stickman", 3)}, {"src": FR("whatif", 6)}, {"src": FR("manim", 6)}], sfx=False, tr="circleopen", fx={"punch": ["w:free"]})),
 ],
}


def norm(w):
    return re.sub(r"[^a-z0-9]", "", w.lower())


secs = {s["id"]: s for s in json.load(open("voice/sections.json"))}


def at(sid, cue):
    if isinstance(cue, (int, float)):
        return float(cue)
    word, _, n = cue.partition("#")
    n, k = int(n or 1), 0
    for w in secs[sid]["words"]:
        if norm(w["w"]) == norm(word):
            k += 1
            if k == n:
                return max(0.0, w["s"] - 0.15)
    raise SystemExit(f"[{sid}] cue '{cue}' not found")


DROP = {"cta"}  # user: the video ends after "next" (no next-video talk); the outro holds on the last visual
LAST = [k for k in S if k not in DROP][-1]
tl = []
for sid, vis in S.items():
    if sid in DROP:
        continue
    starts = [at(sid, c) for c, _ in vis]
    ws = secs[sid]["words"]
    for (c, v), s0 in zip(vis, starts):
        i = min(range(len(ws)), key=lambda j: abs(ws[j]["s"] - 0.15 - s0)) if c else 0
        print(f"  {sid:9} {s0:6.2f} {str(c):12} {v.get('layout', v['type']):9} | " + " ".join(w["w"] for w in ws[i:i + 7]))
    assert starts == sorted(starts), (sid, starts)
    out = []
    for k, (_, v) in enumerate(vis):
        if k + 1 < len(vis):
            v["dur"] = round(starts[k + 1] - starts[k], 3)
            assert v["dur"] >= 1.2, (sid, k, v["dur"])
        out.append(v)
    tl.append({"section": sid, "pad": 1.8 if sid == LAST else 0.35, "visuals": out})
cfg = json.load(open("edit.json"))
cfg.update({"captions": {"enabled": True, "size": 60}, "sfx_gain_db": -7, "music": {"mood": "mystery", "intensity": 0.35, "volume_db": -21,
    # a mood per section, following the story; the music cuts out right before the two reveals
    "sections": {"hook": {"file": "assets/music/interloper.mp3", "from": 5, "after_drop_from": 55},   # Kevin MacLeod, CC BY 4.0
                 "proof": {"file": "assets/music/cipher.mp3", "from": 5, "after_drop_from": 60},       # Kevin MacLeod, CC BY 4.0
                 "rules": {"file": "assets/music/deliberate_thought.mp3", "from": 0, "after_drop_from": 35, "after_drop_gain_db": -7},  # Kevin MacLeod, CC BY 4.0
                 "review": {"file": "assets/music/nerves.mp3", "from": 60},                                  # Kevin MacLeod, CC BY 4.0
                 "fail": {"file": "assets/music/hit_the_streets.mp3", "from": 5, "after_drop_from": 50},     # Kevin MacLeod, CC BY 4.0
                 "pass": {"file": "assets/music/inspired.mp3", "from": 30, "after_drop_from": 100},          # Kevin MacLeod, CC BY 4.0
                 "test": {"file": "assets/music/klockworx.mp3", "from": 15, "after_drop_from": 60},          # Kevin MacLeod, CC BY 4.0
                 "deadline": {"file": "assets/music/impending_boom.mp3", "from": 10, "gain_db": 5, "after_drop_from": 60, "after_drop_gain_db": 6.5},  # Kevin MacLeod, CC BY 4.0
                 "next": {"file": "assets/music/presenterator.mp3", "from": 5, "gain_db": -4},                  # Kevin MacLeod, CC BY 4.0
                 "cta": {"file": "assets/music/presenterator.mp3", "from": 22, "gain_db": -4}},                  # Kevin MacLeod, CC BY 4.0
    "drops": [{"section": "hook", "at": "w:but", "lead": 0.35, "dur": 1.5},
              {"section": "proof", "at": "w:none", "lead": 0.9, "dur": 1.3},
              {"section": "rules", "at": "w:substance", "lead": 0.5, "dur": 7.0},
              {"section": "fail", "at": "w:none", "lead": 0.6, "dur": 1.3},
              {"section": "pass", "at": "w:secret", "lead": 0.6, "dur": 1.1},
              {"section": "test", "at": "w:go", "lead": 0.5, "dur": 1.2},
              {"section": "deadline", "at": "w:time#2", "lead": 0.4, "dur": 0.9}]}, "sfx": True,
            "brand": {"accent": "#FFD400", "accent2": "#22C55E", "channel": ""}, "grade": {"grain": 3, "vignette": True}, "timeline": tl})
cfg["voice"]["provider"] = "recorded"
json.dump(cfg, open("edit.json", "w"), indent=1, ensure_ascii=False)
print(sum(len(v) for v in S.values()), "visuals")
