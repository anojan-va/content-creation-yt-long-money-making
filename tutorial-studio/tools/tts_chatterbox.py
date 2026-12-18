# Chatterbox TTS (Modal) voiceover: one take per "id|text" line, re-generated until Whisper matches the script.
# Usage: python tools/tts_chatterbox.py <script.txt> <outdir> [id1,id2]   (key injected by the proxy for the Chatterbox host)
# generate each chunk until its transcript matches the script (no repeats/misreads); keeps best attempt
import json, sys, subprocess, pathlib, re, difflib
from faster_whisper import WhisperModel
src, outdir = sys.argv[1], pathlib.Path(sys.argv[2]); only = set(sys.argv[3].split(",")) if len(sys.argv) > 3 and sys.argv[3] else None
URL = "https://v-anojan1991--chatterbox-tts-chatterbox-web.us-east.modal.run/tts"
m = WhisperModel("small.en", device="cpu", compute_type="int8")
NUM = {"16th":"sixteenth","18000":"eighteen thousand","2027":"twenty twenty seven","2026":"twenty twenty six","16":"sixteen","35":"thirty five",
       "47":"four point seven","500":"five hundred","21":"twenty one","65":"sixty five","neil":"neal"}
def norm(t):
    t = re.sub(r"\[[^\]]*\]", " ", t).lower().replace("$", "").replace("%", " percent").replace("4.7", "47").replace(",", "").replace("-", " ")
    w = re.sub(r"[^a-z0-9' ]", " ", t).split()
    return " ".join(NUM.get(x, x) for x in w).split()
for line in open(src):
    if "|" not in line: continue
    sid, text = line.rstrip("\n").split("|", 1)
    text = re.sub(r"\s*\[(sigh|groan|crying|sniff)\]", "", text)  # house rule: never sigh-type tags
    if only and sid not in only: continue
    want = norm(text); best = (-1, None)
    for k in range(4):
        req = outdir / f"{sid}.json"; req.write_text(json.dumps({"text": text, "voice": "mev", "model": "turbo", "temperature": 0.7, "pause": 0.3}))
        tmp = outdir / f"{sid}.try{k}.wav"
        r = subprocess.run(["curl", "-sS", "-f", "-X", "POST", URL, "-H", "Content-Type: application/json", "-H", "x-api-key: proxy-injected",
                            "--max-time", "900", "-o", str(tmp), "--data-binary", f"@{req}"], capture_output=True, text=True)
        if r.returncode: print(sid, "FAIL", r.stderr.strip(), flush=True); continue
        got = " ".join(s.text for s in m.transcribe(str(tmp))[0])
        sc = difflib.SequenceMatcher(None, want, norm(got)).ratio() - 0.05 * max(0, len(norm(got)) - len(want))
        print(f"{sid} try{k} {sc:.3f} | {got.strip()}", flush=True)
        if sc > best[0]: best = (sc, tmp)
        if sc >= 0.95: break
    best[1].rename(outdir / f"{sid}.wav")
    for f in outdir.glob(f"{sid}.try*.wav"): f.unlink()
