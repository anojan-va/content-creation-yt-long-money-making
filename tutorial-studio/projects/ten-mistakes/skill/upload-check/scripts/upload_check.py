#!/usr/bin/env python3
"""upload-check: run 10 YouTube monetization checks on a script, title and thumbnail text before you upload.

  python upload_check.py --script script.txt --title "My title" --thumb "THUMB TEXT" [--past old1.txt old2.txt ...] [--out report.md]

Text checks run automatically. Checks that need eyes (slideshow visuals, realistic AI footage) are asked as questions
in the report. Every result quotes the YouTube policy line it is based on (wording captured 25 Dec 2026; re-check
https://support.google.com/youtube/answer/1311392 and /answer/6162278 and /answer/14328491 if YouTube updates them).
This is a pre-flight helper, not a guarantee: YouTube's reviewers decide.
"""
import argparse, re, sys, pathlib

POL = {
    1: ("answer/6162278", "Content that contains profanity or vulgarity at the start or throughout the majority of the video may not be suitable for advertising. (Moderate profanity in the title or thumbnail: limited ads. Stronger profanity in titles or thumbnails: no ads.)"),
    2: ("answer/6162278", "Content where the focal point is on blood, violence, or injury, when presented without other context, is not suitable for advertising. Our policies apply to all portions of your content (… thumbnail, title, description, and tags)."),
    3: ("answer/1311392", "Not allowed to monetize: Content that exclusively features readings of other materials you did not originally create, like text from websites or news feeds."),
    4: ("answer/1311392", "This policy applies even if you have permission from the original creator. / Songs modified to change the pitch or speed, but are otherwise identical to the original song."),
    5: ("answer/1311392", "Image slideshows, templated storylines, or scrolling text with minimal or no narrative, commentary, or educational value."),
    6: ("answer/1311392", "Content that lacks a clear narrative arc or logical progression, such as videos that stitch together unrelated or inconsistent AI clips to surprise or shock viewers. / Realistic visuals tricking viewers into believing a fake celebrity death or natural disaster has occurred."),
    7: ("answer/1311392", "Channels that use AI-generated personas to deliver information on sensitive topics … presents itself as a human expert providing advice … health, legal issues, finances, or politics … will not be allowed to monetize."),
    8: ("answer/14328491", "We require creators to disclose AI-generated or altered content that seems realistic. … Disclosing AI content alone won't limit a video's audience or impact its eligibility to earn money. Creators who consistently choose not to disclose … may be subject to … suspension from the YouTube Partner Program."),
    9: ("answer/1311392", "Generic or repetitive content includes content that looks like it's made with a template, or that may feel repetitive to viewers after watching several videos in a row from the same channel."),
    10: ("answer/1311392", "Our reused content policy applies to your channel as a whole. … monetization may be removed from your entire channel."),
}
NAMES = {1: "Swearing up front / in title or thumbnail", 2: "Gore as the hook", 3: "Reading someone else's words", 4: "Other people's clips or songs",
         5: "Slideshow / scrolling text", 6: "Random AI clips, fake real events", 7: "AI persona giving expert advice", 8: "AI disclosure",
         9: "Same template as your past videos", 10: "Channel-wide risk"}

STRONG = r"\bf+u+c+k\w*|\bmotherf\w*|\bc+u+n+t\w*"
MODERATE = r"\bsh[i1]t\w*|\bbitch\w*|\basshole\w*|\bdouche\w*|\bbastard\w*|\bdick\b|\bpiss\w*"
MILD = r"\bwtf\b|\bomfg\b|\bdamn\b|\bhell\b|f\*+k|sh\*+t|\$h[i1]t"
GORE = r"\bblood\w*|\bgore\b|\bgory\b|\bguts\b|\bdecapitat\w*|\bbehead\w*|\bdismember\w*|\bstab\w*|\bslash\w*|\bmutilat\w*|\bcorpse\w*|\bentrails\b|\bsevered\b|\bbloody\b|\bkill(?:ed|ing|s)?\b|\bmurder\w*"
READING = r"\br/\w+|\bu/\w+|\breddit\b|\bthis (?:post|thread|article|story) (?:was )?(?:posted|written|shared)\b|\boriginal poster\b|\bOP\b|\baccording to the (?:article|post)\b|\bupdate ?\d*:|\bedit:|\btl;?dr\b"
CLIPS = r"\bcompilation\b|\bwith (?:their|his|her) permission\b|\bcredit(?:s)? to\b|\bsped up\b|\bslowed\b|\bnightcore\b|\breverb\b|\bpitch(?:ed)?\b|\bfull (?:episode|movie|match)\b|\bclips? from\b"
FAKE_EVENT = r"\b(?:has )?died\b|\bdead at\b|\bpasse?d away\b|\btsunami\b|\bearthquake\b|\bhurricane\b|\btornado\b|\bbreaking\b|\barrested\b|\bjailed\b"
PERSONA = r"\bas (?:a|your) (?:doctor|physician|lawyer|attorney|financial (?:advisor|adviser|expert)|investment (?:advisor|adviser)|therapist|nurse)\b|\bi'?m (?:a|your) (?:doctor|lawyer|financial advisor|financial adviser)\b|\bdr\.? \w+ here\b|\bmedical advice\b|\blegal advice\b|\binvest(?:ment)? tips?\b|\bguaranteed (?:returns?|profits?)\b|\bbuy (?:this|these) (?:stocks?|coins?|crypto)\b|\bdiagnos\w*\b|\bcure\w*\b|\bvote for\b"
SENSITIVE = r"\bstocks?\b|\bcrypto\w*\b|\binvest\w*\b|\btax(?:es)?\b|\bloan\w*\b|\bdiet\b|\bsymptoms?\b|\bmedicine\b|\bsupplements?\b|\blaw\b|\blawsuit\b|\belection\b|\bpolitic\w*"

def hits(rx, text):
    return sorted(set(m.group(0).lower() for m in re.finditer(rx, text, re.I)))

def first_words(text, n):
    return " ".join(text.split()[:n])

def ngrams(text, n=5):
    w = re.findall(r"[a-z0-9']+", text.lower())
    return set(tuple(w[i:i + n]) for i in range(len(w) - n + 1))

def structure(text):
    # the "shape" of a script: sentence-opening words, which repeat when one template is reused
    return [s.split()[0].lower() for s in re.split(r"(?<=[.!?])\s+", text) if s.split()][:40]

def check(script, title, thumb, past):
    R = []  # (num, level, finding, fix)
    head = first_words(script, 25)  # roughly the first ~8-10 seconds of narration
    meta = f"{title}\n{thumb}"
    # 1 profanity
    s_meta, m_meta, mild_meta = hits(STRONG, meta), hits(MODERATE, meta), hits(MILD, meta)
    s_head, m_head = hits(STRONG + "|" + MODERATE, head), None
    total = len(re.findall(STRONG + "|" + MODERATE, script, re.I)); sentences = max(1, len(re.findall(r"[.!?]", script)))
    if s_meta: R.append((1, "red", f"Strong profanity in the title/thumbnail: {', '.join(s_meta)}", "Remove it from the title and thumbnail. YouTube lists this as no ad earnings."))
    elif m_meta: R.append((1, "amber", f"Moderate profanity in the title/thumbnail: {', '.join(m_meta)}", "Swap the word. In a title or thumbnail this gets limited ads."))
    elif s_head: R.append((1, "amber", f"Swearing in the opening lines: {', '.join(s_head)}", "Keep the first seconds clean; move the word later, once."))
    elif total / sentences > 0.3: R.append((1, "amber", f"Profanity in about {total} of {sentences} sentences", "Cut most of it: swearing through most of the video can limit ads."))
    else: R.append((1, "green", "No profanity at the start, in the title or in the thumbnail" + (f" (mild/abbreviated only: {', '.join(mild_meta)}, which YouTube says can still earn)" if mild_meta else ""), ""))
    # 2 gore
    g_meta, g_head, g_all = hits(GORE, meta), hits(GORE, head), hits(GORE, script)
    if g_meta: R.append((2, "amber", f"Violent/gory words in the title/thumbnail: {', '.join(g_meta)}", "Lead with the question or the mystery, not the injury. The thumbnail and title count too."))
    elif g_head: R.append((2, "amber", f"The hook opens on violence: {', '.join(g_head)}", "Open on the question (who, why, what happened next) and keep injuries off-screen."))
    elif len(g_all) >= 6: R.append((2, "amber", f"Lots of violent words ({len(g_all)} different): {', '.join(g_all[:8])}", "Make sure blood or injury is never the focal point; give it story context."))
    else: R.append((2, "green", "No gore in the hook, title or thumbnail", ""))
    # 3 readings
    rd = hits(READING, script); quoted = sum(len(q.split()) for q in re.findall(r"[\"“]([^\"“”\n]{40,600})[\"”]", script))
    share = quoted / max(1, len(script.split()))
    if rd or share > 0.4: R.append((3, "amber", f"Looks like a read-out of someone else's text ({', '.join(rd[:6]) or f'{share:.0%} of the script is in long quotes'})", "Use the post or article as a source, then add what it's missing: what happened next, your view, what the viewer should know."))
    else: R.append((3, "green", "No sign of a read-out of someone else's post or article", ""))
    # 4 clips / songs
    cl = hits(CLIPS, script + "\n" + meta)
    if cl: R.append((4, "amber", f"Mentions of reused clips or modified songs: {', '.join(cl)}", "Permission isn't enough. Other people's clips must sit inside something you built (review, breakdown, story); never upload sped-up or pitched songs."))
    else: R.append((4, "green", "No mentions of compiled clips or modified songs", ""))
    # 5 slideshow (needs eyes)
    R.append((5, "ask", "Does every visual show what the voice is saying at that moment, or is it a slideshow / scrolling text?", "If a frame doesn't match the line, cut it or replace it."))
    # 6 stitched AI / fake events
    fe = hits(FAKE_EVENT, meta)
    if fe: R.append((6, "amber", f"The title/thumbnail sounds like a real event: {', '.join(fe)}", "If it's fiction, make that obvious; never show a realistic fake death, disaster or arrest of a real person."))
    else: R.append((6, "ask", "Is there a beginning, middle and end, or is it unrelated AI clips stitched together to shock?", "Give it a story arc, even in 30 seconds."))
    # 7 persona
    pe, se = hits(PERSONA, script + "\n" + meta), hits(SENSITIVE, script + "\n" + meta)
    if pe: R.append((7, "red", f"Expert-advice language on a sensitive topic: {', '.join(pe)}", "Don't present an AI voice or avatar as a doctor, lawyer, financial adviser or political expert. Speak as yourself and show your sources."))
    elif se: R.append((7, "ask", f"Sensitive topic words found ({', '.join(se[:6])}). Is an AI persona presenting itself as an expert giving advice?", "If yes, change the format: your own voice, who you are, and sources on screen."))
    else: R.append((7, "green", "No expert-advice persona on health, legal, money or politics", ""))
    # 8 disclosure (needs eyes)
    R.append((8, "ask", "Does anything look real but isn't? (a real person saying/doing something they didn't, altered footage of a real place or event, a realistic scene that never happened, AI music as the main focus)", "If yes, set \"AI use\" to Yes in YouTube Studio. It doesn't limit reach or earnings."))
    # 9 repetitive
    if past:
        me, ms = ngrams(script), structure(script)
        worst = (0, None, 0)
        for pth in past:
            t = pathlib.Path(pth).read_text(errors="ignore"); o = len(me & ngrams(t)) / max(1, len(me))
            st = structure(t); same = sum(1 for a, b in zip(ms, st) if a == b) / max(1, min(len(ms), len(st)))
            if o + same / 2 > worst[0] + worst[2] / 2: worst = (o, pth, same)
        o, pth, same = worst
        lvl = "red" if o > 0.25 else "amber" if (o > 0.10 or same > 0.6) else "green"
        R.append((9, lvl, f"Closest past script: {pathlib.Path(pth).name if pth else '-'} · {o:.0%} shared 5-word phrases · {same:.0%} same sentence openings", "" if lvl == "green" else "Change the story, the structure and the ending; keep your style, not your script."))
    else:
        R.append((9, "ask", "Play three of your videos back to back. Could you swap their titles without anyone noticing?", "Pass --past with older scripts to measure it."))
    # 10 channel-wide
    bad = sum(1 for r in R if r[1] == "red"); amb = sum(1 for r in R if r[1] == "amber")
    if bad: R.append((10, "red", f"{bad} red flag(s) above. Reused-content problems are judged on the whole channel", "Fix the red items before uploading; one series can put every video's monetization at risk."))
    elif amb >= 3: R.append((10, "amber", f"{amb} amber flags. Fine once, risky as a pattern", "Fix the ambers, or at least don't repeat them across a series."))
    else: R.append((10, "green", "Nothing here that looks like a channel-wide pattern", ""))
    return R

ICON = {"green": "🟢", "amber": "🟠", "red": "🔴", "ask": "❓"}
def report(R, title):
    out = [f"# Upload check: {title or '(untitled)'}", "", "| # | Check | Result | Finding | Fix |", "|---|---|---|---|---|"]
    for n, lvl, f, fix in R:
        out.append(f"| {n} | {NAMES[n]} | {ICON[lvl]} {lvl} | {f} | {fix} |")
    out += ["", "## Policy lines", ""]
    for n, _, _, _ in R:
        src, line = POL[n]; out.append(f"{n}. {line} (support.google.com/youtube/{src})")
    out += ["", "_A pre-flight helper, not a guarantee. Wording captured 25 Dec 2026._"]
    return "\n".join(out)

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--script", required=True, help="narration script (.txt or .md)")
    ap.add_argument("--title", default=""); ap.add_argument("--thumb", default="", help="thumbnail text")
    ap.add_argument("--past", nargs="*", default=[], help="scripts of your earlier videos, for the repetition check")
    ap.add_argument("--out", default="upload_check.md")
    a = ap.parse_args()
    s = pathlib.Path(a.script).read_text(errors="ignore")
    s = re.sub(r"<!--.*?-->", "", s, flags=re.S); s = "\n".join(l for l in s.splitlines() if not l.lstrip().startswith("#"))
    R = check(s, a.title, a.thumb, a.past)
    md = report(R, a.title); pathlib.Path(a.out).write_text(md)
    print(md.split("## Policy lines")[0]); print(f"report -> {a.out}")
    sys.exit(1 if any(r[1] == "red" for r in R) else 0)

if __name__ == "__main__":
    main()
