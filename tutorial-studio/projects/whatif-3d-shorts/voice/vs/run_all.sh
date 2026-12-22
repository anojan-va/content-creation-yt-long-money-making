#!/bin/bash
# Voices every section with VoiceStudio (OmniVoice) from the user's own enhanced-voice reference (style B).
cd "$(dirname "$0")"; T=/home/user/content-creation-yt-long-money-making/tutorial-studio/tools/tts_voicestudio.py
SPEED=${SPEED:-}; [ -n "$SPEED" ] && export VS_EXTRA="speed=$SPEED"
for s in ${SECTIONS:-hook made trap need install script voice shots build render result missing recap}; do
  [ -f out/$s.mp3 ] && continue; mkdir -p out
  echo "##### $s"; python3 $T $s.txt ref.wav ref.txt out/$s.mp3 0.45 || echo "FAILED $s"
done
