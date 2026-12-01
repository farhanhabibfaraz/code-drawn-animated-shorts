---
name: bangla-animated-shorts
description: Turn a Bangla (or any-language) voiceover + script into a fully code-drawn 2D animated 9:16 short (1080x1920, 30fps) with tightened VO, karaoke captions, synthesized lo-fi music and SFX. Use when the user gives a voiceover file (wav/mp3) and asks for an animated short, reel, or episode in this series, or asks to revise an existing episode.
---

# Bangla Animated Shorts, workflow

Kit root contains `make.sh`, `engine/`, `pipeline/`, `episodes/`, `docs/`. Read `docs/WORKFLOW.md` and `docs/ENGINE_API.md` before writing scenes; `episodes/ep02-sob-kothar-uttor/` is the most complete reference episode.

## Steps

1. **Set up**, `cp -r episodes/_template episodes/epNN-<slug>`; copy the voiceover to `vo_raw.wav` there. Check `ffmpeg`, `faster-whisper`, `playwright` are installed.
2. **Transcribe**, `./make.sh episodes/epNN-<slug> transcribe` (background it; ~3x audio length on CPU). Phrase-level transcription is mandatory: whole-file Whisper silently skips Bangla sentences.
3. **Get the script**, if the user did not give one, ask for it (captions must use their exact spelling; Whisper Bangla spelling is unreliable). Keep working on timing meanwhile.
4. **Edit decisions → `captions.py`**, one `CAP` entry per phrase: `(phrase_start, "caption with *highlight* | page break", "scene")`. Cut false starts/repeats with `None`; trim off-script tails with `END_OVERRIDE` (find the energy dip first). Run `./make.sh … cut`; report old → new duration and every cut.
5. **Storyboard**, one visual metaphor per idea, a new world or camera move every 3–8 s, hook in the first 5 s, end card with the key line + "খেয়াল করেছেন?". Religious references: light/sky only, never depicted.
6. **`scenes.js`**, one `sName(t)` world per storyboard block, timed with `B(i)`, `BE(i)`, `Wd(i,k)`; keep the cast (`A` mustard shirt), palette and caption zone (y 1380–1820) from `docs/STYLE_GUIDE.md`. Never use `Math.random()` inside scenes (use `rnd(seed)`).
7. **Preview & fix**, `./make.sh … preview` then view `build/preview/sheet.jpg`. Check: full bodies (legs, seated → `seated: true`), no overlaps, nothing in the caption zone, no console errors. Iterate until clean.
8. **Audio**, write `sfx_cues.py` (whoosh on world changes, slam on stamps, pops on item drops, shimmer on the end card; `DRUMS_OFF` for quiet beats), then `./make.sh … audio`.
9. **Render**, `./make.sh … render` (background; one Chromium worker per core). Verify duration/resolution with ffprobe and a frame contact sheet, then deliver `out/<ep>_share_9x16.mp4` and mention the master + WAVs.

## Report to the user
Old → new VO duration, what was cut and why, the scene list, anything from the script not in the audio, and that audio was not listened to (ask them to check by ear).
