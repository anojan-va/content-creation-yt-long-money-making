#!/bin/bash
# assemble_part.sh <part> : build/<part>/MD<P>.mp4 + <part>_audio.wav -> out/<part>.mp4 (p1: drama-clip slot spliced in after the hook)
set -e; P=$1; D=build/$P; V=$D/MD${P^^}.mp4; A=$D/${P}_audio.wav; O=out/ai-micro-dramas_${P}.mp4
CLIP=${CLIP:-$D/slot.mp4}
ffmpeg -v error -y -i $V -i $A -map 0:v -map 1:a -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -c:a aac -b:a 256k -ar 48000 -shortest $D/full.mp4
if [ "$P" = "p1" ]; then
  ffmpeg -v error -y -i $D/full.mp4 -t 5.68 -c:v libx264 -crf 17 -c:a aac -b:a 256k -ar 48000 $D/a.mp4
  ffmpeg -v error -y -ss 5.68 -i $D/full.mp4 -c:v libx264 -crf 17 -c:a aac -b:a 256k -ar 48000 $D/b.mp4
  ffmpeg -v error -y -i $CLIP -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,fps=30,format=yuv420p" -c:v libx264 -crf 17 -c:a aac -b:a 256k -ar 48000 -ac 2 $D/clip.mp4
  printf "file 'a.mp4'\nfile 'clip.mp4'\nfile 'b.mp4'\n" > $D/parts.txt
  ffmpeg -v error -y -f concat -safe 0 -i $D/parts.txt -c copy $O
elif [ "$P" = "p3" ]; then   # the finished episode plays after "Here it is." (voice 306.5 s = 74.12 s into p3)
  ffmpeg -v error -y -i $D/full.mp4 -t 74.12 -c:v libx264 -crf 17 -c:a aac -b:a 256k -ar 48000 $D/a.mp4
  ffmpeg -v error -y -ss 74.12 -i $D/full.mp4 -c:v libx264 -crf 17 -c:a aac -b:a 256k -ar 48000 $D/b.mp4
  printf "file 'a.mp4'\nfile 'episode.mp4'\nfile 'b.mp4'\n" > $D/parts.txt
  ffmpeg -v error -y -f concat -safe 0 -i $D/parts.txt -c copy $O
else cp $D/full.mp4 $O; fi
ffprobe -v error -show_entries format=duration -of csv=p=0 $O; echo $O
