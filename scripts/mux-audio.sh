#!/usr/bin/env bash
# Put the narration back on a silent render (CI renders with --muted and `public/audio/*` is git-ignored, so the stitched CI video has NO sound — audit v5).
#   bash scripts/mux-audio.sh video_muted.mp4 narration.mp3 final.mp4 [start_seconds]
# start_seconds = storyboard.beats[0].start (Episode seeks the audio to it; default 0).
set -e
[ $# -ge 3 ] || { echo "usage: mux-audio.sh video.mp4 audio.(mp3|wav|m4a) out.mp4 [start_seconds]" >&2; exit 2; }
FF="$(bash "$(dirname "$0")/ffmpeg-path.sh")"
"$FF" -y -i "$1" -ss "${4:-0}" -i "$2" -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -af "loudnorm=I=-14:LRA=3:TP=-1.5" -shortest "$3"
