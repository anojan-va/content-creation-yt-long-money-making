#!/bin/bash
# usage: render_md.sh <CompId> <outdir> [chunk=600]  -> renders in chunks, concatenates to <outdir>/<CompId>.mp4
set -e
ID=$1; OUT=$2; CH=${3:-600}; mkdir -p $OUT
export CHROME_PATH=${CHROME_PATH:-/opt/pw-browsers/chromium}
N=$(npx remotion compositions ${ENTRY:-src/entry_md.tsx} --browser-executable=$CHROME_PATH 2>/dev/null | awk -v id=$ID '$1==id{print $4}')
echo "frames $N"
rm -f $OUT/list.txt; i=0
for ((a=0; a<N; a+=CH)); do b=$((a+CH-1)); if [ $b -ge $N ]; then b=$((N-1)); fi
  f=$OUT/${ID}_$(printf %03d $i).mp4
  if [ ! -f $f ]; then npx remotion render ${ENTRY:-src/entry_md.tsx} $ID $f --frames=$a-$b --concurrency=1 --gl=angle --image-format=jpeg --jpeg-quality=92 --browser-executable=$CHROME_PATH --log=error; fi
  echo "file '$(realpath $f)'" >> $OUT/list.txt; echo "chunk $i done $(date +%T)"; i=$((i+1)); done
ffmpeg -v error -y -f concat -safe 0 -i $OUT/list.txt -c copy $OUT/$ID.mp4; echo DONE
