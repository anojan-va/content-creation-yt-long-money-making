#!/usr/bin/env python3
"""Copy checker: which phrases of YOUR script also appear in the reference transcript?
Usage: python3 copy_check.py reference.txt my_script.txt [--n 4] [--json out.json]
Reports % of your words that sit inside a shared run of n+ words, and every shared run (longest first).
"""
import argparse, json, re, sys

def words(text):
    text = text.lower().replace("’", "'")
    return re.findall(r"[a-z0-9']+", text)

def runs(ref, mine, n):
    grams = {tuple(ref[i:i + n]) for i in range(len(ref) - n + 1)}
    hit = [False] * len(mine); out = []; i = 0
    while i <= len(mine) - n:
        if tuple(mine[i:i + n]) in grams:
            j = i + n  # grow the run greedily while every n-gram inside it is shared
            while j < len(mine) and tuple(mine[j - n + 1:j + 1]) in grams: j += 1
            for k in range(i, j): hit[k] = True
            out.append(" ".join(mine[i:j])); i = j
        else: i += 1
    return out, hit

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("ref"); ap.add_argument("mine"); ap.add_argument("--n", type=int, default=4); ap.add_argument("--json")
    a = ap.parse_args()
    ref, mine = words(open(a.ref).read()), words(open(a.mine).read())
    found, hit = runs(ref, mine, a.n)
    pct = 100 * sum(hit) / max(1, len(mine))
    uniq = sorted(set(found), key=lambda s: -len(s.split()))
    print(f"{len(mine)} words, {pct:.0f}% inside phrases of {a.n}+ words copied from the reference, {len(uniq)} copied phrases")
    for s in uniq: print(f"  [{len(s.split()):2d}] {s}")
    if not uniq: print("  clean: nothing copied")
    if a.json: json.dump({"words": len(mine), "copied_pct": round(pct, 1), "phrases": uniq}, open(a.json, "w"), indent=1)
    sys.exit(1 if pct >= 5 else 0)

if __name__ == "__main__": main()
