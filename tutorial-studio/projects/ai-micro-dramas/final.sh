#!/bin/bash
# final.sh : out/ai-micro-dramas_p{1..4}.mp4 -> out/ai-micro-dramas.mp4 (+ a smaller preview) and prints chapter times.
# Put your own drama clip in with:  CLIP=/path/to/clip.mp4 ./assemble_part.sh p1 && ./final.sh
set -e; cd "$(dirname "$0")"
for p in p1 p2 p3 p4; do [ -f out/ai-micro-dramas_$p.mp4 ] || ./assemble_part.sh $p; done
printf "file 'ai-micro-dramas_p1.mp4'\nfile 'ai-micro-dramas_p2.mp4'\nfile 'ai-micro-dramas_p3.mp4'\nfile 'ai-micro-dramas_p4.mp4'\n" > out/parts.txt
ffmpeg -v error -y -f concat -safe 0 -i out/parts.txt -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -c:a aac -b:a 256k -ar 48000 -movflags +faststart out/ai-micro-dramas.mp4
ffmpeg -v error -y -i out/ai-micro-dramas.mp4 -c:v libx264 -crf 27 -preset veryfast -tune grain -c:a aac -b:a 160k out/ai-micro-dramas_preview.mp4
ffmpeg -hide_banner -i out/ai-micro-dramas.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
python3 - <<'P'
import subprocess
d = lambda f: float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f]))
clip = d("build/p1/clip.mp4"); ep = d("build/p3/episode.mp4")
v2f = lambda t: t + (clip if t >= 5.68 else 0) + (ep if t >= 306.5 else 0)   # voice time -> final video time
ch = [(0,"Short dramas are pulling billions of views"),(5.68,"Make this with Claude for $0"),(31.30,"Where the money is moving"),
      (107.97,"The trap that gets AI dramas demonetized"),(177.96,"Step 1: Write a story that can't be templated"),
      (232.42,"Step 2: Characters that never change face"),(262.09,"Step 3: Voices and sound"),(284.89,"Step 4: Render episode one"),
      (305.29,"Episode one: Wrong Number"),(312.71,"How this actually gets paid"),(375.61,"The part AI can't do"),(409.18,"Recap")]
ch[1] = (5.68 + 0.001, ch[1][1])
out = []
for t, name in ch:
    s = round(v2f(t)) if t else 0
    out.append(f"{s//60}:{s%60:02d} {name}")
open("out/chapters.txt","w").write("\n".join(out)+"\n"); print("\n".join(out)); print("total", d("out/ai-micro-dramas.mp4"))
P
