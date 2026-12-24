#!/bin/bash
cd "$(dirname "$0")/.."
for s in cold how n1 n2 n3 n4 n5 n6 n7 thread end; do
  [ -f voice/C/$s.mp3 ] && continue
  python3 ../../tools/tts_voicestudio.py voice/C/$s.txt ../whatif-3d-shorts/voice/vs2/ref_tut.wav ../whatif-3d-shorts/voice/vs2/ref_tut.txt voice/C/$s.mp3 0.5 > voice/C/$s.log 2>&1 && echo "$s ok" || echo "$s FAIL"
done
echo ALLDONE
