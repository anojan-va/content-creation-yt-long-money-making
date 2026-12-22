#!/bin/bash
# Approved voice (sample C): VoiceStudio OmniVoice, calm tutorial reference (ref_tut), class_temperature 0.7, speed 0.93.
cd "$(dirname "$0")"; T=/home/user/content-creation-yt-long-money-making/tutorial-studio/tools/tts_voicestudio.py
export VS_EXTRA="class_temperature=0.7,speed=0.93"
for s in ${SECTIONS:-hook made trap need install script voice shots build render result missing recap}; do
  [ -f C/$s.mp3 ] && continue
  echo "##### $s"; python3 $T $s.txt ref_tut.wav ref_tut.txt C/$s.mp3 0.5 || echo "FAILED $s"
done
echo ALLDONE
