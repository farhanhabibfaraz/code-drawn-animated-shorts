#!/usr/bin/env bash
# One-command pipeline.  Usage:
#   ./make.sh episodes/<ep> transcribe   # STEP 1  vo_raw.wav -> build/chunks.json   (slow on CPU: ~3x audio length)
#   ./make.sh episodes/<ep> cut          # STEP 2  captions.py -> build/vo_edit.wav + timeline
#   ./make.sh episodes/<ep> audio        # STEP 3  sfx_cues.py -> build/mix.wav (music + sfx + voice)
#   ./make.sh episodes/<ep> preview [t…] # STEP 4  stills + contact sheet in build/preview/
#   ./make.sh episodes/<ep> render       # STEP 5  full 1080x1920 30fps render + mux -> <ep>/out/
#   ./make.sh episodes/<ep> all          # 2→3→4→5 (run transcribe once first)
set -euo pipefail
KIT="$(cd "$(dirname "$0")" && pwd)"
EP="$(cd "$1" && pwd)"; STEP="${2:-all}"; shift 2 || true
BD="$EP/build"; OUT="$EP/out"; NAME="$(basename "$EP")"
mkdir -p "$BD" "$OUT"
sync_engine() { cp "$KIT/engine/index.html" "$KIT/engine/lib.js" "$BD/"; cp "$EP/scenes.js" "$BD/"; rm -rf "$BD/fonts"; cp -r "$KIT/engine/fonts" "$BD/fonts"; }
step_transcribe() { python3 "$KIT/pipeline/transcribe.py" "$EP" "$@"; }
step_cut()        { python3 "$KIT/pipeline/build_cut.py" "$EP"; }
step_audio()      { python3 "$KIT/pipeline/build_audio.py" "$EP"; }
step_preview()    { sync_engine; (cd "$KIT" && node pipeline/preview.js "$BD" "$@"); }
step_render() {
  sync_engine
  W="${WORKERS:-$(nproc)}"; echo "rendering with $W workers…"
  rm -f "$BD"/seg_*.mp4 "$BD"/segs.txt
  pids=(); for ((k=0;k<W;k++)); do (cd "$KIT" && node pipeline/render.js "$BD" $k $W) & pids+=($!); done
  for p in "${pids[@]}"; do wait $p; done
  for ((k=0;k<W;k++)); do echo "file seg_$k.mp4" >> "$BD/segs.txt"; done
  ffmpeg -y -v error -f concat -safe 0 -i "$BD/segs.txt" -i "$BD/mix.wav" -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart "$OUT/${NAME}_master_9x16.mp4"
  ffmpeg -y -v error -i "$OUT/${NAME}_master_9x16.mp4" -c:v libx264 -preset medium -crf 21 -pix_fmt yuv420p -c:a copy -movflags +faststart "$OUT/${NAME}_share_9x16.mp4"
  cp "$BD/vo_edit.wav" "$OUT/${NAME}_voice_clean.wav"; cp "$BD/mix.wav" "$OUT/${NAME}_voice_music_sfx.wav"
  echo "done → $OUT"; ls -la "$OUT"
}
case "$STEP" in
  transcribe) step_transcribe "$@";; cut) step_cut;; audio) step_audio;; preview) step_preview "$@";; render) step_render;;
  all) step_cut; step_audio; step_preview; step_render;;
  *) echo "unknown step: $STEP"; exit 1;;
esac
