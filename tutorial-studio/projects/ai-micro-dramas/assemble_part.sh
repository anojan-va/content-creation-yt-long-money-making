#!/bin/bash
# assemble_part.sh <part> : build/<part>/MD<P>.mp4 + <part>_audio.wav -> out/<part>.mp4 (p1: drama-clip slot spliced in after the hook)
set -e; P=$1; D=build/$P; V=$D/MD${P^^}.mp4; A=$D/${P}_audio.wav; O=out/ai-micro-dramas_${P}.mp4
CLIP=${CLIP:-assets/clip/drama_hook.mp4}; [ -f "$CLIP" ] || CLIP=$D/slot.mp4
ffmpeg -v error -y -i $V -i $A -map 0:v -map 1:a -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -c:a aac -b:a 256k -ar 48000 -shortest $D/full.mp4
if [ "$P" = "p1" ]; then
  ffmpeg -v error -y -i $D/full.mp4 -t 5.68 -c:v libx264 -crf 17 -c:a aac -b:a 256k -ar 48000 $D/a.mp4
  ffmpeg -v error -y -ss 5.68 -i $D/full.mp4 -c:v libx264 -crf 17 -c:a aac -b:a 256k -ar 48000 $D/b.mp4
  D_=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $CLIP)   # vertical clip: centred on a blurred copy of itself, loudness matched to the video
  ffmpeg -v error -y -i $CLIP -filter_complex "[0:v]fps=30,split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=30:2,eq=brightness=-0.2:saturation=0.85[bg];[b]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2,format=yuv420p[v];[0:a]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,afade=t=in:d=0.08,afade=t=out:st=$(python3 -c "print($D_-0.12)"):d=0.12[a]" -map "[v]" -map "[a]" -c:v libx264 -crf 17 -c:a aac -b:a 256k -ar 48000 -ac 2 $D/clip.mp4
  printf "file 'a.mp4'\nfile 'clip.mp4'\nfile 'b.mp4'\n" > $D/parts.txt
  ffmpeg -v error -y -f concat -safe 0 -i $D/parts.txt -c copy $O
elif [ "$P" = "p3" ]; then   # the finished episode plays after "Here it is." (voice 306.5 s = 74.12 s into p3)
  ffmpeg -v error -y -i $D/full.mp4 -t 74.12 -c:v libx264 -crf 17 -c:a aac -b:a 256k -ar 48000 $D/a.mp4
  ffmpeg -v error -y -ss 74.12 -i $D/full.mp4 -c:v libx264 -crf 17 -c:a aac -b:a 256k -ar 48000 $D/b.mp4
  printf "file 'a.mp4'\nfile 'episode.mp4'\nfile 'b.mp4'\n" > $D/parts.txt
  ffmpeg -v error -y -f concat -safe 0 -i $D/parts.txt -c copy $O
else cp $D/full.mp4 $O; fi
ffprobe -v error -show_entries format=duration -of csv=p=0 $O; echo $O
