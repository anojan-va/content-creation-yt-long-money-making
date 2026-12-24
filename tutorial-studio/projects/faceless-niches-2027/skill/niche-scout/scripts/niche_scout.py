"""niche-scout: what's working THIS WEEK in a YouTube niche, scored against each channel's own normal.

  python3 niche_scout.py "greek mythology explained" "mythology retold"
  python3 niche_scout.py "business case study" --min-len 240 --limit 25 --out mythology.md

For each query it reads YouTube's public search results filtered to "uploaded this week" (a flat listing: titles, views,
lengths; no login, no video download) and each channel's public upload feed. score = this video's views / the median
views of the channel's other recent uploads, so a 5x on a small channel shows up as clearly as a big channel's normal day.
Needs: pip install yt-dlp
"""
import argparse, datetime, json, statistics, subprocess, sys, urllib.parse, urllib.request
import xml.etree.ElementTree as ET

WEEK = "EgIIAw%253D%253D"  # YouTube search filter: uploaded this week
NS = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015", "m": "http://search.yahoo.com/mrss/"}
_feeds = {}


def search_week(q, limit):
    url = f"https://www.youtube.com/results?search_query={urllib.parse.quote_plus(q)}&sp={WEEK}"
    r = subprocess.run([sys.executable, "-m", "yt_dlp", "--flat-playlist", "--playlist-end", str(limit), "-J", url],
                       capture_output=True, text=True, timeout=300)
    if r.returncode != 0:
        print(f"  ! search failed for {q!r}: {r.stderr.strip().splitlines()[-1:] or ''}", file=sys.stderr)
        return []
    return json.loads(r.stdout).get("entries") or []


def feed(channel_id):
    if channel_id not in _feeds:
        out = []
        try:
            with urllib.request.urlopen(f"https://www.youtube.com/feeds/videos.xml?channel_id={channel_id}", timeout=30) as r:
                root = ET.fromstring(r.read())
            for e in root.findall("a:entry", NS):
                st = e.find("m:group/m:community/m:statistics", NS)
                out.append({"id": e.find("yt:videoId", NS).text, "published": e.find("a:published", NS).text,
                            "views": int(st.get("views")) if st is not None else None})
        except Exception as ex:  # noqa: BLE001
            print(f"  ! feed {channel_id}: {ex}", file=sys.stderr)
        _feeds[channel_id] = out
    return _feeds[channel_id]


def scout(queries, limit, min_len):
    now = datetime.datetime.now(datetime.timezone.utc)
    seen, rows = set(), []
    for q in queries:
        print(f"searching this week: {q}", file=sys.stderr)
        for e in search_week(q, limit):
            if not e or e.get("id") in seen or not e.get("view_count") or (e.get("duration") or 0) < min_len:
                continue
            seen.add(e["id"])
            v = {"id": e["id"], "title": e.get("title"), "views": e["view_count"], "duration": e.get("duration"),
                 "channel": e.get("channel"), "query": q, "url": f"https://www.youtube.com/watch?v={e['id']}"}
            items = feed(e["channel_id"]) if e.get("channel_id") else []
            others = [f["views"] for f in items if f["views"] is not None and f["id"] != v["id"]]
            v["normal"] = int(statistics.median(others)) if others else None
            v["score"] = round(v["views"] / v["normal"], 1) if v["normal"] else None
            hit = next((f for f in items if f["id"] == v["id"]), None)
            v["days"] = round(max(0.25, (now - datetime.datetime.fromisoformat(hit["published"])).total_seconds() / 86400), 1) if hit else None
            v["per_day"] = int(v["views"] / v["days"]) if v["days"] else None
            rows.append(v)
    rows.sort(key=lambda v: -(v["per_day"] or v["views"] / 7))
    return rows


def mmss(d):
    d = int(d or 0)
    return f"{d // 3600}:{d % 3600 // 60:02d}:{d % 60:02d}" if d >= 3600 else f"{d // 60}:{d % 60:02d}"


def verdict(rows):
    scored = [r for r in rows if r["score"]]
    hot = [r for r in scored if r["score"] >= 3]
    steady = [r for r in scored if r["normal"] and r["normal"] >= 10000]
    lines = [f"- uploads found this week: {len(rows)} (scored: {len(scored)})",
             f"- above 3x their channel's normal: {len(hot)}",
             f"- channels whose *normal* video gets 10,000+ views: {len(steady)}"]
    if not rows:
        lines.append("- **nothing found this week**: the niche is quiet, or the search words don't match how people title it. Try other words.")
    elif not hot and not steady:
        lines.append("- **weak right now**: nobody is beating their own normal and no channel has a big steady audience.")
    else:
        lines.append("- **there is an audience this week**. Now ask: what can *you* add that a template can't (a verdict, a test, a new story)?")
    return "\n".join(lines)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("queries", nargs="+", help="search words for the niche (2-4 different phrasings work best)")
    ap.add_argument("--limit", type=int, default=25, help="results per query")
    ap.add_argument("--min-len", type=int, default=240, help="ignore videos shorter than this many seconds (0 keeps Shorts)")
    ap.add_argument("--out", default="niche_report.md")
    a = ap.parse_args()
    rows = scout(a.queries, a.limit, a.min_len)
    md = [f"# Niche scout: {', '.join(a.queries)}", f"Checked {datetime.date.today()}. Views change daily; re-run before you decide.", "",
          "## Verdict", verdict(rows), "",
          "## This week's uploads (best first)", "",
          "| views/day | views | age (days) | score | channel normal | length | channel | title |", "|---|---|---|---|---|---|---|---|"]
    for v in rows:
        md.append(f"| {v['per_day'] or '?':,} | {v['views']:,} | {v['days'] or '?'} | {str(v['score']) + 'x' if v['score'] else '?'} | "
                  f"{v['normal'] or '?':,} | {mmss(v['duration'])} | {v['channel']} | [{v['title']}]({v['url']}) |"
                  if v["per_day"] and v["normal"] else
                  f"| ? | {v['views']:,} | ? | ? | ? | {mmss(v['duration'])} | {v['channel']} | [{v['title']}]({v['url']}) |")
    open(a.out, "w").write("\n".join(md) + "\n")
    json.dump(rows, open(a.out.rsplit(".", 1)[0] + ".json", "w"), indent=1)
    print("\n".join(md[:8]))
    print(f"\nwrote {a.out}")


if __name__ == "__main__":
    main()
