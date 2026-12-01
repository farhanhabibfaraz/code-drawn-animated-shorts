---
name: code-drawn-animated-shorts
description: Turn a voiceover (Bangla or any language) plus a script into a fully code-drawn 2D animated 9:16 short (1080x1920, 30fps) with tightened voiceover, karaoke captions, synthesized lo-fi music and SFX. Use when the user gives a voiceover file (wav/mp3) and asks for an animated short, reel, or episode in this series, or asks to revise an existing episode. No AI image or video generator is used, every frame is drawn in code.
---

# Code-Drawn Animated Shorts, workflow

Kit root contains `make.sh`, `engine/`, `pipeline/`, `episodes/`, `docs/`. Read `docs/WORKFLOW.md` and `docs/ENGINE_API.md` before writing scenes. `episodes/ep02-sob-kothar-uttor/` is the most complete reference episode. The main README explains the whole kit for a human reader, this file is the instruction set for an AI agent.

## Install

```bash
mkdir -p ~/.claude/skills/code-drawn-animated-shorts
cp -r SKILL.md engine pipeline episodes docs make.sh requirements.txt package.json ~/.claude/skills/code-drawn-animated-shorts/
```

Or run Claude Code inside a clone of this repo. If `SKILL.md` is in the project, Claude will find it.

## Input contract

Ask for these before you start, and do not guess them:

- Voiceover file, WAV or MP3. Copy it to the episode folder as `vo_raw.wav`.
- The full script, exactly as spoken. Captions must use the script spelling. Whisper Bangla spelling is unreliable, so the transcript is for timing only.
- Episode slug, for example `ep03-my-story`, and the language of the voiceover.
- Target length. 1 to 2.5 minutes works best.

If the user did not give a script, ask for it and keep working on timing meanwhile. Do not invent dialogue.

## Steps

1. **Set up.** `cp -r episodes/_template episodes/epNN-<slug>`; copy the voiceover to `vo_raw.wav` there. Check `ffmpeg`, `faster-whisper`, and `playwright` are installed. Run the setup check in the README if anything is missing.
2. **Transcribe.** `./make.sh episodes/epNN-<slug> transcribe` (background it; about 3x audio length on CPU). Phrase-level transcription is mandatory: whole-file Whisper silently skips Bangla sentences, in EP01 it missed 7s to 35s entirely.
3. **Get the script.** If the user did not give one, ask for it (captions must use their exact spelling; Whisper Bangla spelling is unreliable). Keep working on timing meanwhile.
4. **Edit decisions, `captions.py`.** One `CAP` entry per phrase: `(phrase_start, "caption with *highlight* | page break", "scene")`. Cut false starts and repeats with `None`; trim off-script tails with `END_OVERRIDE` (find the energy dip first). Run `./make.sh episodes/epNN-<slug> cut`; report old to new duration and every cut.
5. **Storyboard.** One visual metaphor per idea, a new world or camera move every 3 to 8 seconds, hook in the first 5 seconds, end card with the key line plus "Kheyal korechen?" (Have you noticed?). Religious references: light and sky only, never depicted. Show the storyboard to the user before you write scene code if the episode is new.
6. **`scenes.js`.** One `sName(t)` world per storyboard block, timed with `B(i)`, `BE(i)`, `Wd(i,k)`; keep the cast (`A` mustard shirt), palette, and caption zone (y 1380 to 1820) from `docs/STYLE_GUIDE.md`. Never use `Math.random()` inside scenes (use `rnd(seed)`), or parallel render workers will draw different frames.
7. **Preview and fix.** `./make.sh episodes/epNN-<slug> preview`, then view `build/preview/sheet.jpg`. Check: full bodies (legs, seated means `seated: true`), no overlaps, nothing in the caption zone, Bangla conjuncts shape correctly, no console errors. Iterate until clean. Never render a full episode before the preview is clean.
8. **Audio.** Write `sfx_cues.py` (whoosh on world changes, slam on stamps, pops on item drops, shimmer on the end card; `DRUMS_OFF` for quiet beats), then `./make.sh episodes/epNN-<slug> audio`.
9. **Render.** `./make.sh episodes/epNN-<slug> render` (background; one Chromium worker per core). Verify duration and resolution with ffprobe and a frame contact sheet, then deliver `out/<ep>_share_9x16.mp4` and mention the master plus the WAVs.

## Example invocations

Full episode, copy and paste:

```
Make a new episode with code-drawn-animated-shorts (ep03-<slug>).
Voiceover file: @voiceover.wav
Script:
"""
<Paste your full script here>
"""
- Tighten the voiceover: cut false starts, repeats, and lines that are not in the script.
- Keep the series style and cast (A = mustard shirt).
- One visual metaphor per idea, change the scene every 3 to 8 seconds.
- Check the preview contact sheet and fix everything before you render.
```

Storyboard first:

```
For this script, give me only the storyboard first: for each caption line,
the scene name plus a one-line visual idea. Do not write any code yet.
```

Revision:

```
In ep03:
- At 0:24 the character is too small, set s to 1.1
- The "tarpor?" stamp should be yellow, not red
- Lower the music a little (MUSIC_GAIN 0.24)
Then show me only the preview. Render only after I say OK.
```

## Report to the user

Old to new voiceover duration, what was cut and why, the scene list, anything from the script that is not in the audio, and that the audio was not listened to (ask them to check by ear). Deliver the share MP4 first, then mention the master and the WAVs.
