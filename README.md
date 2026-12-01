<p align="center"><img src="assets/banner.png" alt="Code-Drawn Animated Shorts" width="100%"></p>

# Code-Drawn Animated Shorts

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Python 3.10+](https://img.shields.io/badge/Python-3.10%2B-blue.svg)](requirements.txt)
[![Node 18+](https://img.shields.io/badge/Node-18%2B-green.svg)](package.json)
[![ffmpeg](https://img.shields.io/badge/ffmpeg-required-orange.svg)](https://ffmpeg.org)
[![Format: 1080x1920](https://img.shields.io/badge/Format-1080%C3%971920%20%E2%80%A2%2030fps-red.svg)](#what-you-get)
[![Made with Claude Code](https://img.shields.io/badge/Made%20with-Claude%20Code-purple.svg)](docs/CLAUDE_PROMPTS.md)

**Give it a voiceover and a script. Get back a captioned, scored, fully code-drawn 2D animated vertical short, 1080x1920, 30fps, ready to upload to YouTube Shorts, TikTok, or Reels.**

No stock footage. No AI image or video generator. No After Effects. Every character, background, transition, caption, music track, and sound effect is drawn and synthesized in code, frame by frame, on your own computer.

> Built in Bangla first, works in any language. The two finished episodes below are in Bangla. The same kit makes English, Hindi, or any other language short from the same steps, just record the voiceover in that language.

---

## Contents

- [What you get](#what-you-get)
- [Watch the finished episodes](#watch-the-finished-episodes)
- [How it works](#how-it-works)
- [Quick start](#quick-start)
- [Make your first short in 6 steps](#make-your-first-short-in-6-steps)
- [Use it with Claude Code (recommended)](#use-it-with-claude-code-recommended)
- [Use it without Claude Code](#use-it-without-claude-code)
- [Customise the look, cast, and sound](#customise-the-look-cast-and-sound)
- [Folder structure](#folder-structure)
- [Requirements and performance](#requirements-and-performance)
- [Troubleshooting](#troubleshooting)
- [FAQ](#faq)
- [Contributing](#contributing)
- [License](#license)
- [Bangla summary](#bangla-summary)

---

## What you get

You give the kit two things:

| Input | What it must be | Why it matters |
|---|---|---|
| Voiceover | One WAV or MP3 file, `vo_raw.wav`, any sample rate, mono or stereo | The whole short is timed to this voice. Clean, noise-reduced audio works best. |
| Script | Plain text, exactly as spoken | Captions come from your script, not from Whisper. Whisper Bangla spelling is unreliable, so the transcript is used only for timing. |

You get back, in `episodes/<your-episode>/out/`:

| File | What it is |
|---|---|
| `<ep>_master_9x16.mp4` | Full quality master, CRF 16, 1080x1920, 30fps. Keep this as your archive. |
| `<ep>_share_9x16.mp4` | Lighter share version, CRF 21. Upload this one. |
| `<ep>_voice_clean.wav` | The edited voice only, false starts and repeats removed, pauses tightened. |
| `<ep>_voice_music_sfx.wav` | The final mix, voice plus synthesized lo-fi music and sound effects, at -14 LUFS. |

Every frame is deterministic. Run the same episode twice and you get the same frames. No random seed surprises, no model drifting between renders.

## Watch the finished episodes

These are real episodes made with this kit, not demos of the engine. Each one is a complete story with a hook in the first 5 seconds, one visual metaphor per idea, and an end card.

| | |
|---|---|
| ![EP01 contact sheet](assets/ep01_sheet.jpg) | ![EP02 contact sheet](assets/ep02_sheet.jpg) |
| **EP01, "Kheyal korechen?" (Have you noticed?)** , 2:20. Your 10 minutes can cost someone else 2 hours. A grocery shop queue becomes a lesson in kindness, then the same idea moves to the office. | **EP02, "Sob kothar uttor dewa joruri na" (Not every remark needs an answer)** , 1:32. A small remark snowballs into a big fight, and the short shows how to stop it. |

To reproduce either episode, copy your original voiceover into that episode folder as `vo_raw.wav`, then run:

```bash
./make.sh episodes/ep01-dokan-er-line all
./make.sh episodes/ep02-sob-kothar-uttor all
```

`build/chunks.json`, the phrase timings, is already included in both folders, so the slow transcribe step is skipped.

## How it works

Five steps, one command each, all driven by `make.sh`:

```
vo_raw.wav ──▶ 1 transcribe ──▶ chunks.json (timing for every phrase)
                                     │
your script ──▶ captions.py ─────────┤
                                     ▼
                2 cut ──▶ vo_edit.wav (tightened voice) + timeline.json
                                     │
sfx_cues.py ──▶ 3 audio ──▶ mix.wav (voice + lo-fi music + SFX, -14 LUFS)
                                     │
scenes.js  ──▶ 4 preview ──▶ contact sheet (check before you render)
                                     │
                5 render ──▶ out/<ep>_master_9x16.mp4 + _share_9x16.mp4
```

| Step | Command | Tool | What it actually does |
|---|---|---|---|
| 1. Transcribe | `./make.sh <ep> transcribe` | faster-whisper `large-v3` | Splits the audio at pauses, then transcribes each phrase separately. Whole-file Whisper silently drops 10 to 30 seconds of Bangla, phrase level does not. |
| 2. Cut | `./make.sh <ep> cut` | numpy + ffmpeg | Cuts false starts, repeats, and off-script lines. Sets every pause to 0.20s in a scene and 0.42s across a scene change. High-pass, compression, loudness. |
| 3. Audio | `./make.sh <ep> audio` | numpy synthesis | Synthesizes Rhodes chords, bass, drums, and vinyl crackle. Ducks the music about 55% under the voice. Adds whoosh, pop, slam, ding, and shimmer SFX from `sfx_cues.py`. |
| 4. Preview | `./make.sh <ep> preview` | Playwright + Chromium | Renders stills and a contact sheet at any time, so you can see every scene before the slow render. |
| 5. Render | `./make.sh <ep> render` | Chromium + Canvas 2D + ffmpeg | Renders frame by frame, one Chromium worker per CPU core, then concatenates and muxes the audio. |

## Quick start

### 1. Check your tools

```bash
python3 --version   # 3.10 or newer
node --version      # 18 or newer
ffmpeg -version     # any recent build
```

### 2. Install the dependencies, once

```bash
# Ubuntu / Debian
sudo apt install ffmpeg
# macOS
brew install ffmpeg

git clone https://github.com/farhanhabibfaraz/code-drawn-animated-shorts.git
cd code-drawn-animated-shorts
pip install -r requirements.txt
npm install && npx playwright install chromium
```

That installs `faster-whisper`, `numpy`, `playwright`, and Chromium. No GPU is needed. No paid API key is needed.

### 3. Test it in 5 seconds

Render only the first 5 seconds of EP01 to confirm everything works, before you commit to a full render:

```bash
MAX_SECONDS=5 WORKERS=2 ./make.sh episodes/ep01-dokan-er-line render
```

If that finishes, your setup is good.

## Make your first short in 6 steps

This is the shortest path from zero to a finished short. The full, decision-by-decision version is in [docs/WORKFLOW.md](docs/WORKFLOW.md).

### Step 1. Copy the template

```bash
cp -r episodes/_template episodes/ep03-my-story
cp /path/to/your-voiceover.wav episodes/ep03-my-story/vo_raw.wav
```

### Step 2. Transcribe, once

```bash
./make.sh episodes/ep03-my-story transcribe
```

This takes about 3 times the audio length on CPU. It writes `build/chunks.json` with the start time of every phrase. You only do this once per episode.

### Step 3. Write `captions.py`

Open `episodes/ep03-my-story/captions.py`. One entry per phrase, in this format:

```python
CAP = [
    (0.50, "First line, with a *hook*", "hook"),
    (4.20, "Second line | split across two pages", "story"),
    (9.80, None, None),  # false start, cut this phrase
    (12.00, "Last line, the *key point.*", "end"),
]
```

| Syntax | Meaning |
|---|---|
| `*word*` | Highlight that word, yellow text with a red squiggle underline |
| `\|` | Caption page break. Long lines split into 2 or 3 pages, timed by character count |
| `None` | Cut this phrase completely, false start, repeat, or a line not in the script |
| Third field | Scene name. Consecutive phrases with the same scene stay in the same visual world |

Then run the cut and read the report. It tells you the old and new duration and every cut it made:

```bash
./make.sh episodes/ep03-my-story cut
```

A typical episode loses 10 to 15% of its length here. EP01 went from 155s to 140s, EP02 from 103s to 92s.

### Step 4. Storyboard first, code second

Before you write any scene code, write one line per scene: the scene name and one visual idea. Rules that make the finished short watchable:

1. One visual metaphor per idea. Do not just show a character standing and talking.
2. Change the visual every 3 to 8 seconds, a new world or a camera zoom or pan.
3. Hook in the first 5 seconds, big title plus contrast.
4. End with an end card, the key line in large type plus the series signature, "Kheyal korechen?" (Have you noticed?).

Example storyboard lines, from EP02:

- "A small remark grows" becomes a snowball rolling and growing.
- "The argument keeps going" becomes a ping-pong match with a scoreboard.
- "Losing your mood, time, and peace" becomes balloons slipping out of a hand.

### Step 5. Write `scenes.js` and `sfx_cues.py`

Each visual world is one function, `sName(t)`, that draws the whole frame at global time `t`. See [docs/ENGINE_API.md](docs/ENGINE_API.md) for every function, and copy the pattern from `episodes/ep02-sob-kothar-uttor/scenes.js`, the most complete reference episode.

```js
function sSpark(t) {
  const t0 = B(2), tEnd = BE(2);  // caption 2 starts and ends
  bgFill('#CFE6F0');
  const u = E.in(prog(t, t0 + 0.3, tEnd - 0.1));  // progress 0 to 1
  circ(lerp(60, 900, u), 700, lerp(48, 220, u));
  person(P2(A, { x: 210, y: 1400, s: 0.8, mood: u > 0.5 ? 'shock' : 'neutral' }));
}
```

Keep the caption zone, y 1380 to 1820, clear. Never use `Math.random()` inside a scene, use `rnd(seed)`, or parallel render workers will draw different frames.

For sound, write `sfx_cues.py`: a whoosh on every world change, a slam on stamps, pops on item drops, shimmer on the end card, and `DRUMS_OFF` for quiet beats. Then:

```bash
./make.sh episodes/ep03-my-story audio
./make.sh episodes/ep03-my-story preview
```

Open `build/preview/sheet.jpg` and check: no cut-off bodies, seated characters use `seated: true`, nothing overlaps, nothing sits in the caption zone, Bangla conjuncts shape correctly, and the console shows no errors. Fix and preview again until it is clean.

### Step 6. Render and upload

```bash
./make.sh episodes/ep03-my-story render
```

Upload `_share_9x16.mp4`, not the master. The first frame carries the title, so it works as the cover. Listen once on headphones before you publish: check for clicks at cut points and for music that is too loud over the voice.

## Use it with Claude Code (recommended)

This kit was built to be driven by Claude Code. Install the skill once, then paste a prompt and let Claude follow the whole workflow, including the preview check before rendering.

### Install the skill

```bash
mkdir -p ~/.claude/skills/code-drawn-animated-shorts
cp -r SKILL.md engine pipeline episodes docs make.sh requirements.txt package.json ~/.claude/skills/code-drawn-animated-shorts/
```

Or clone this repo and run Claude Code inside it. If `SKILL.md` is in the project, Claude will find it.

### Prompt 1. Make a whole episode, copy and paste this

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

### Prompt 2. Storyboard first, code later

```
For this script, give me only the storyboard first: for each caption line,
the scene name plus a one-line visual idea. Do not write any code yet.
```

### Prompt 3. Revise an episode

```
In ep03:
- At 0:24 the character is too small, set s to 1.1
- The "tarpor?" stamp should be yellow, not red
- Lower the music a little (MUSIC_GAIN 0.24)
Then show me only the preview. Render only after I say OK.
```

### Tips that actually matter

- Always give the script. Whisper Bangla spelling must never go into captions.
- One episode per message. 1 to 2.5 minutes works best.
- In revisions, give a timecode plus exactly what to change.
- For a big change, preview first, render last. Rendering is the slow step.

The full prompt set, with more examples, is in [docs/CLAUDE_PROMPTS.md](docs/CLAUDE_PROMPTS.md). The skill itself is [SKILL.md](SKILL.md).

## Use it without Claude Code

You do not need Claude Code. Everything above works from the terminal, and the complete manual workflow, with every editing decision explained, is in [docs/WORKFLOW.md](docs/WORKFLOW.md). The engine reference is [docs/ENGINE_API.md](docs/ENGINE_API.md), and the visual rules are in [docs/STYLE_GUIDE.md](docs/STYLE_GUIDE.md).

## Customise the look, cast, and sound

The series look is called "Risograph Paper-Cut": thick ink outlines (6 to 8px, `#1F2433`), flat colours, a 12 times per second "boil" wobble so it feels hand-drawn, a 13% paper grain overlay, and iris-wipe transitions. Full rules are in [docs/STYLE_GUIDE.md](docs/STYLE_GUIDE.md).

| What | Where to change it |
|---|---|
| Palette | `P` in `engine/lib.js`. Paper `#F4EBDD`, ink `#1F2433`, tomato `#E8553E`, mustard `#F4B63F`, teal `#2B9C8E`, sky `#86BBD8`, pink `#F2A7A0`, night `#1B2140`, green `#6DA34D`. Colour means something: red for the problem, warm yellow for the solution, cold blue for thinking. |
| Cast | `scenes.js` in each episode. A is the hero in a mustard shirt, B is teal, K is the office colleague in sky with a red tie and glasses, C and D are supporting characters. Faces are dot eyes, smiling eyes plus red cheeks for happy, slanted brows for angry. |
| Layout | 1080x1920. Title and labels at y 150 to 450, main action at y 450 to 1330, floor line at y 1330, caption zone at y 1380 to 1820, and the bottom ~100px left empty for platform UI. |
| Typography | Anek Bangla 800 everywhere, labels 40 to 76px, titles 90 to 170px, always with an ink stroke (10 to 24px) so it reads on any background. Fonts are bundled in `engine/fonts/`. |
| Music | `pipeline/build_audio.py`. Fmaj7, Em7, Dm7, Cmaj7 at 84 BPM, Rhodes-type chords plus bass, soft drums, and vinyl crackle. Voice ducks the music to about 55%. Final loudness -14 LUFS, the Shorts, Reels, and TikTok standard. |

## Folder structure

```
code-drawn-animated-shorts/
├── make.sh                  ← one command for every step
├── SKILL.md                 ← the Claude Code skill, the whole workflow
├── engine/
│   ├── index.html           ← timeline, iris transitions, karaoke captions, grain
│   ├── lib.js               ← drawing library: person(), props, bubbles, stamps
│   └── fonts/               ← Anek Bangla (SIL OFL)
├── pipeline/
│   ├── transcribe.py  build_cut.py  build_audio.py
│   └── preview.js  render.js
├── episodes/
│   ├── _template/           ← copy this for a new episode
│   ├── ep01-dokan-er-line/  ← complete example (captions + scenes + sfx)
│   └── ep02-sob-kothar-uttor/
├── docs/
│   ├── WORKFLOW.md          ← step by step, transcription to upload
│   ├── ENGINE_API.md        ← lib.js and scenes.js reference
│   ├── STYLE_GUIDE.md       ← visual style, palette, characters
│   └── CLAUDE_PROMPTS.md    ← prompts for making episodes with Claude Code
└── assets/
    ├── banner.png           ← this repo banner (1280x640)
    ├── banner@2x.png        ← banner at 2560x1280
    ├── ep01_sheet.jpg       ← EP01 contact sheet
    └── ep02_sheet.jpg       ← EP02 contact sheet
```

## Requirements and performance

- Python 3.10+, Node 18+, ffmpeg
- Runs on CPU, no GPU needed
- About 1.5 minutes of short on 4 cores: transcribe about 4 minutes, render about 7 minutes
- Disk: about 500 MB per episode, including build files
- Works on Linux and macOS. Windows users should use WSL.

## Troubleshooting

| Problem | Cause and fix |
|---|---|
| Bangla in captions is broken or shows boxes | The font did not load. Check that `engine/fonts/` is present. |
| `WARNING: no phrase near 45.6s` | A time in `captions.py` does not match `chunks.json`. Re-check the phrase start times. |
| One line split across two phrases | Give them as two separate `CAP` entries, and split the text with `\|`. |
| A character floats above the floor | `y` is the bottom of the feet. The floor line, `FLOORY`, is 1330. |
| Render is very slow | Lower `WORKERS` if RAM is low, or fix everything in preview first. |
| Music covers the voice | In `sfx_cues.py`, set `MUSIC_GAIN = 0.22`. |
| A long Bangla file loses lines in Whisper | That is why transcription is phrase level. Do not run whole-file Whisper. |

More cases, with the reasoning behind each fix, are at the end of [docs/WORKFLOW.md](docs/WORKFLOW.md).

## FAQ

**Is this an AI video generator?**
No. No diffusion model, no generated images, no generated video. The animation is a program. You write the scenes, the engine draws them.

**Can I make a short in English?**
Yes. Record the voiceover in English, write the script in English, and use `language=en` in transcription. The engine draws text in any font you bundle, and the pipeline does not depend on Bangla.

**Can I use my own characters and style?**
Yes. The cast, palette, and props in `engine/lib.js` are a starting point. Change them, or add your own drawing functions, and the pipeline stays the same.

**How long should an episode be?**
1 to 2.5 minutes works best. Shorter than 30 seconds is hard to storyboard, longer than 3 minutes makes the render and the review loop slow.

**Can I use the finished shorts commercially?**
The code is MIT, see [License](#license). The voiceovers and scripts in the example episodes belong to their creators.

**Why is everything drawn in code instead of using video clips?**
Three reasons: it is deterministic, so a re-render looks identical; it costs nothing, no API, no GPU, no stock library; and it is editable, changing a line of dialogue or a colour is a one-line change, not a re-shoot.

## Contributing

This is an open kit, and contributions are welcome:

1. Fork the repo, make a branch, and keep one change per pull request.
2. If you add a scene or a prop, add it to an episode or a preview so it can be seen.
3. If you change the engine, check that EP01 and EP02 still render cleanly.
4. Write your captions from a real script, and keep the caption zone clear.

If you make a good episode with this kit, open a pull request and add it under `episodes/`. That is the best way to show what the kit can do.

## License

Code: MIT. See [LICENSE](LICENSE).
Fonts: Anek Bangla, SIL Open Font License 1.1 (Ek Type).
Voiceovers and scripts in the example episodes belong to their creators.

Created by **Farhan Habib Faraz**, Senior Prompt Engineer, Prompt Team Lead at Powerin AI, Generative AI Trainer, and creator of **Filebondi**, a documentary film project.

## Bangla summary

ভয়েসওভার আর স্ক্রিপ্ট দিন, ক্যাপশন, মিউজিক, সাউন্ড ইফেক্ট সহ পুরোপুরি কোডে আঁকা ২ডি অ্যানিমেটেড ৯:১৬ শর্ট পাবেন, ১০৮০x১৯২০, ৩০fps। কোনো স্টক ফুটেজ নেই, কোনো AI ভিডিও জেনারেটর নেই, কোনো After Effects নেই। উপরে ইংরেজিতে পুরো ব্যবহারবিধি, প্রম্পট, আর উদাহরণ দেওয়া আছে। বিস্তারিত বাংলায় আছে [docs/WORKFLOW.md](docs/WORKFLOW.md) ফাইলে।
