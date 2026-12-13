#!/usr/bin/env bash
# One-time (per container) install for all three studios. Safe to re-run.
set -e
cd "$(dirname "$0")"
command -v espeak-ng >/dev/null || (apt-get update -qq && apt-get install -y -qq espeak-ng ffmpeg >/dev/null)
python3 -m pip install -q --break-system-packages numpy scipy faster-whisper "av<16" soundfile pillow kokoro-onnx yt-dlp 2>/dev/null \
  || python3 -m pip install -q numpy scipy faster-whisper "av<16" soundfile pillow kokoro-onnx yt-dlp
(cd aitrends-2d-studio && npm install --no-audit --no-fund --silent)
(cd whatif-3d-studio && npm install --no-audit --no-fund --silent)
(cd tutorial-studio && npm install --no-audit --no-fund --silent)
(cd tutorial-studio/shotlab && npm install --no-audit --no-fund --silent)   # Remotion for video-shotcraft demo shots
# optional, for "GitHub repos" showcase clips: tutorial-studio/showcase/install_engines.sh
echo "setup done. In cloud sessions: export CHROME_PATH=/opt/pw-browsers/chromium"
