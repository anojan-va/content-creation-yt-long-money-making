"""Competitor research: find outlier videos (views far above a channel's median).

  python tools/research.py                                   # scan channels in research/channels.txt
  python tools/research.py --channels @aiTrends-channel @MIRFANStudios --limit 30
  python tools/research.py --search "claude skill viral faceless" --limit 25

Writes research/<date>_report.md and .json. Uses yt-dlp flat listings (no login, no video download).
Outlier score = views / channel median views. >= 3x is a proven topic worth remaking with your own angle.
"""
import argparse
import datetime
import json
import os
import statistics
import subprocess
import sys

sys.path.insert(0, os.path.dirname(__file__))
from common import ROOT, save_json  # noqa: E402

RESEARCH = os.path.join(ROOT, "research")


def flat(url, limit):
    cmd = [sys.executable, "-m", "yt_dlp", "--flat-playlist", "--playlist-end", str(limit), "-J", url]
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=300)
    if r.returncode != 0:
        print(f"  ! {url}: {r.stderr.strip().splitlines()[-1] if r.stderr.strip() else 'failed'}")
        return []
    data = json.loads(r.stdout)
    out = []
    for e in data.get("entries") or []:
        out.append({
            "id": e.get("id"), "title": e.get("title"), "views": e.get("view_count"),
            "duration": e.get("duration"), "channel": e.get("channel") or data.get("channel") or data.get("title"),
            "url": f"https://www.youtube.com/watch?v={e.get('id')}",
        })
    return out


def fmt_dur(d):
    if not d:
        return "?"
    d = int(d)
    return f"{d // 60}:{d % 60:02d}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--channels", nargs="*", help="@handles or channel URLs")
    ap.add_argument("--search", help="YouTube search query (ytsearch)")
    ap.add_argument("--limit", type=int, default=30)
    ap.add_argument("--min-score", type=float, default=0)
    a = ap.parse_args()

    rows, lines = [], []
    if a.search:
        vids = flat(f"ytsearch{a.limit}:{a.search}", a.limit)
        vids = [v for v in vids if v["views"]]
        vids.sort(key=lambda v: -v["views"])
        lines.append(f"## Search: {a.search}\n\n| views | len | channel | title |\n|---|---|---|---|")
        for v in vids:
            lines.append(f"| {v['views']:,} | {fmt_dur(v['duration'])} | {v['channel']} | [{v['title']}]({v['url']}) |")
            rows.append(v)
    else:
        chans = a.channels
        if not chans:
            p = os.path.join(RESEARCH, "channels.txt")
            chans = [l.strip() for l in open(p) if l.strip() and not l.startswith("#")]
        allv = []
        for c in chans:
            url = c if c.startswith("http") else f"https://www.youtube.com/{c if c.startswith('@') else '@' + c}/videos"
            print(f"scanning {url}")
            vids = [v for v in flat(url, a.limit) if v["views"]]
            if not vids:
                continue
            med = statistics.median(v["views"] for v in vids) or 1
            for v in vids:
                v["score"] = round(v["views"] / med, 2)
                v["handle"] = c
            allv += vids
        allv = [v for v in allv if v["score"] >= a.min_score]
        allv.sort(key=lambda v: -v["score"])
        lines.append("## Outliers across channels (score = views / channel median)\n\n| score | views | len | channel | title |\n|---|---|---|---|---|")
        for v in allv:
            lines.append(f"| {v['score']}x | {v['views']:,} | {fmt_dur(v['duration'])} | {v['handle']} | [{v['title']}]({v['url']}) |")
        rows = allv

    day = datetime.date.today().isoformat()
    os.makedirs(RESEARCH, exist_ok=True)
    md = os.path.join(RESEARCH, f"{day}_report.md")
    with open(md, "w", encoding="utf-8") as f:
        f.write(f"# Research {day}\n\n" + "\n".join(lines) + "\n")
    save_json(os.path.join(RESEARCH, f"{day}_report.json"), rows)
    print("\n".join(lines[:45]))
    print(f"\nSaved {md}")


if __name__ == "__main__":
    main()
