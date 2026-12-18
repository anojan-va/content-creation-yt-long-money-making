"""Check every "w:<word>[#n]" cue in edit.json against the narration's word timings.
Flags cues whose word is NOT FOUND, matches an occurrence BEFORE the visual starts (the move then fires at 0 and
jumps), or lands AFTER the visual ends. Run before rendering:  python3 tools/check_cues.py --project projects/<slug>"""
import argparse, json, os, re

ap = argparse.ArgumentParser(); ap.add_argument("--project", required=True); ap.add_argument("--only")
a = ap.parse_args()
E = json.load(open(os.path.join(a.project, "edit.json")))
S = {s["id"]: s for s in json.load(open(os.path.join(a.project, "voice", "sections.json")))}
only = set(a.only.split(",")) if a.only else None


def cues(o, path=""):
    if isinstance(o, dict):
        for k, v in o.items():
            yield from cues(v, path + "." + k)
    elif isinstance(o, list):
        for i, v in enumerate(o):
            yield from cues(v, path + f"[{i}]")
    elif isinstance(o, str) and o.startswith("w:"):
        yield path, o


bad = 0
for ent in E["timeline"]:
    sid = ent.get("section")
    if sid not in S or (only and sid not in only):
        continue
    words = S[sid]["words"]; dur = S[sid]["dur"] + float(ent.get("pad", 0.2)); vis = ent["visuals"]
    fixed = sum(float(v["dur"]) for v in vis if "dur" in v); free = [v for v in vis if "dur" not in v]
    each = max(0, dur - fixed) / len(free) if free else 0; vt = 0
    for v in vis:
        d = float(v["dur"]) if "dur" in v else each
        for path, c in cues(v):
            m = re.match(r"w:([^#]+)(?:#(\d+))?", c); t = re.sub(r"[^a-z0-9]", "", m.group(1).lower()); n = int(m.group(2) or 1)
            hits = [w["s"] for w in words if re.sub(r"[^a-z0-9]", "", w["w"].lower()) == t]
            ts = hits[n - 1] if len(hits) >= n else None
            msg = ("NOT FOUND" if ts is None else f"BEFORE visual ({ts:.2f}); occurrences at {[round(h, 1) for h in hits]}" if ts < vt - 0.05
                   else f"AFTER visual end ({ts:.2f} > {vt + d:.2f})" if ts > vt + d + 0.05 else None)
            if msg:
                bad += 1; print(f"{sid:9s} visual@{vt:6.2f} {v.get('layout', v.get('type'))} {c:16s} {msg}  {path}")
        vt += d
print("cues OK" if not bad else f"{bad} cue problem(s)")
