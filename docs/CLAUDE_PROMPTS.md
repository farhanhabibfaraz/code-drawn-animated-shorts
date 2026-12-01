# Making a new episode with Claude Code

This kit was built to be driven by Claude Code. Install the skill once, then paste a prompt and let Claude follow the whole workflow, including the preview check before rendering. The same prompts work in other coding agents that can read files and run shell commands. If you are working by hand, use [WORKFLOW.md](WORKFLOW.md) instead.

## Install the skill

```bash
mkdir -p ~/.claude/skills/code-drawn-animated-shorts
cp -r SKILL.md engine pipeline episodes docs make.sh requirements.txt package.json ~/.claude/skills/code-drawn-animated-shorts/
```

Or clone this repo and run Claude Code inside it. If `SKILL.md` is in the project, Claude will find it.

## Prompt 1, a whole episode (copy and paste)

Use this when you have a voiceover and a script and want a finished short. Replace the slug, the file, and the script, and leave everything else as it is.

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

What Claude will do with that prompt, in order: copy the template, transcribe the voiceover phrase by phrase, match the script to the phrase timings in `captions.py`, cut the voice, storyboard the scenes, write `scenes.js` and `sfx_cues.py`, build the audio, preview the contact sheet, fix what is wrong, and only then render.

## Prompt 2, storyboard first

Use this when you want to approve the visual ideas before any code is written.

```
For this script, give me only the storyboard first: for each caption line,
the scene name plus a one-line visual idea. Do not write any code yet.
```

A good answer looks like this, one line per scene:

```
[0] hook, 0:00, a tiny hourglass next to a huge hourglass
[1] shop, 0:10, a grocery counter, rice, lentils, and oil drop in as they are named
[2] ego, 0:25, the hero blocks the queue, a red chain appears
```

## Prompt 3, revise an episode

Use this when an episode exists and you want specific changes. Always give a timecode plus exactly what to change, and ask for a preview before a render.

```
In ep03:
- At 0:24 the character is too small, set s to 1.1
- The "tarpor?" stamp should be yellow, not red
- Lower the music a little (MUSIC_GAIN 0.24)
Then show me only the preview. Render only after I say OK.
```

## Prompt 4, a new visual style

Use this when you want a different look for one episode, without changing the series style for everyone else.

```
Make a new style for ep03 only, inspired by this reference:
<attach a still or describe it in one sentence>
Keep the caption zone (y 1380 to 1820) and the cast, change only the palette
and the background drawing. Show me three test frames before you build the episode.
```

## Prompt 5, debug a broken render

Use this when a preview or a render looks wrong and you do not know why.

```
The preview sheet for ep03 is at build/preview/sheet.jpg.
At 0:42 the character floats above the floor, and at 1:05 the caption overlaps a speech bubble.
Find the cause in scenes.js, fix it, and show me the new preview at those two times only.
```

## Tips for good results

- **Always give the script.** Whisper Bangla spelling must never go into captions.
- **One episode per message.** 1 to 2.5 minutes works best.
- **In revisions, give a timecode plus what to change.** "Make it better" is not a usable instruction.
- **For a big change, preview first, then render.** Rendering is the slow step.
- **If the voiceover is long, transcribe once and reuse it.** `build/chunks.json` is already in EP01 and EP02 for exactly this reason.

## Bangla prompts

The same prompts work in Bangla. Here is Prompt 1 in Bangla, for a Bangla episode:

```
@voiceover.wav এই ভয়েসওভার থেকে code-drawn-animated-shorts দিয়ে নতুন এপিসোড বানাও (ep03-<slug>)।
স্ক্রিপ্ট:
"""
<পুরো স্ক্রিপ্ট এখানে>
"""
- ভয়েসওভার টাইট করো: false start, রিপিট, স্ক্রিপ্টের বাইরের লাইন কাটো
- সিরিজের স্টাইল ও ক্যারেক্টার (A = mustard শার্ট) রাখো
- প্রতিটা আইডিয়ার জন্য আলাদা ভিজ্যুয়াল মেটাফর, ৩-৮ সেকেন্ডে সিন বদল
- রেন্ডারের আগে প্রিভিউ কন্টাক্ট শিট দেখে সব ঠিক করো
```

And Prompt 2 in Bangla:

```
এই স্ক্রিপ্টের জন্য আগে শুধু স্টোরিবোর্ড দাও: প্রতিটা ক্যাপশন লাইনের পাশে
সিন নাম + এক লাইনের ভিজ্যুয়াল আইডিয়া। কোড লিখো না।
```
