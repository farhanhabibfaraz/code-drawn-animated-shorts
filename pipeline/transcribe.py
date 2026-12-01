"""STEP 1, Phrase-level transcription with word timings.
Usage: python3 pipeline/transcribe.py episodes/<ep> [--model large-v3] [--lang bn]
Splits vo_raw.wav at pauses and transcribes every phrase separately with
faster-whisper. (Whisper on a long Bangla file skips whole sentences; per-phrase
transcription never does.) Output: <ep>/build/chunks.json
The TEXT is only used to identify phrases, captions come from your own script."""
import json, re, sys, os, argparse, subprocess, numpy as np
ap = argparse.ArgumentParser(); ap.add_argument('ep'); ap.add_argument('--model', default='large-v3'); ap.add_argument('--lang', default='bn')
ap.add_argument('--noise', default='-40dB'); ap.add_argument('--min_pause', type=float, default=0.28)
a = ap.parse_args()
wav = os.path.join(a.ep, 'vo_raw.wav'); os.makedirs(os.path.join(a.ep, 'build'), exist_ok=True)
log = subprocess.run(["ffmpeg", "-hide_banner", "-i", wav, "-af", f"silencedetect=noise={a.noise}:d={a.min_pause}", "-f", "null", "-"], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", log)]; en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wav], capture_output=True, text=True).stdout)
if len(en) < len(st): en.append(dur)
chunks, prev = [], 0.0
for s, e in zip(st, en):
    if s - prev > 0.15: chunks.append((max(0, prev - 0.08), s + 0.08))
    prev = e
if dur - prev > 0.15: chunks.append((max(0, prev - 0.08), dur))
from faster_whisper import WhisperModel
m = WhisperModel(a.model, device="cpu", compute_type="int8", cpu_threads=os.cpu_count())
SR = 16000
aud = np.frombuffer(subprocess.run(["ffmpeg", "-v", "quiet", "-i", wav, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
out = []
for s, e in chunks:
    segs, _ = m.transcribe(aud[int(s * SR):int(e * SR)], word_timestamps=True, beam_size=5, language=a.lang, condition_on_previous_text=False)
    words, txt = [], ""
    for sg in segs:
        txt += sg.text; words += [{"s": round(w.start + s, 3), "e": round(w.end + s, 3), "w": w.word} for w in sg.words]
    print(f"{s:7.2f}-{e:7.2f} |{txt}", flush=True)
    out.append({"start": s, "end": e, "text": txt.strip(), "words": words})
json.dump(out, open(os.path.join(a.ep, 'build', 'chunks.json'), 'w'), ensure_ascii=False, indent=1)
print(f"\n{len(out)} phrases -> {a.ep}/build/chunks.json\nNext: write {a.ep}/captions.py (map each phrase start time to your script line).")
