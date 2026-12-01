<p align="center"><img src="assets/banner.png" alt="Bangla Animated Shorts Kit" width="100%"></p>

# Bangla Animated Shorts Kit

**ভয়েসওভার + স্ক্রিপ্ট দিন → বের হবে ক্যাপশনসহ, মিউজিকসহ, পুরোপুরি কোডে আঁকা ২ডি অ্যানিমেটেড 9:16 শর্ট (1080×1920, 30fps)।**

কোনো স্টক ইমেজ নেই, কোনো AI ইমেজ/ভিডিও জেনারেটর নেই, কোনো After Effects নেই। প্রতিটা ক্যারেক্টার, ব্যাকগ্রাউন্ড, ট্রানজিশন, ক্যাপশন, মিউজিক আর সাউন্ড ইফেক্ট, সব কোডে তৈরি।

| | |
|---|---|
| ![EP01](assets/ep01_sheet.jpg) | ![EP02](assets/ep02_sheet.jpg) |
| **EP01**, খেয়াল করেছেন? আপনার ১০ মিনিট, অন্যের ২ ঘণ্টা (2:20) | **EP02**, সব কথার উত্তর দেওয়াটা জরুরি না (1:32) |

---

## পাইপলাইন এক নজরে

```
vo_raw.wav ──▶ ① transcribe ──▶ chunks.json (প্রতিটা ফ্রেজের টাইমিং)
                                     │
your script ──▶ captions.py ─────────┤
                                     ▼
                ② cut ──▶ vo_edit.wav (টাইট করা ভয়েস) + timeline.json
                                     │
sfx_cues.py ──▶ ③ audio ──▶ mix.wav (ভয়েস + লো-ফাই মিউজিক + SFX, -14 LUFS)
                                     │
scenes.js  ──▶ ④ preview ──▶ কন্টাক্ট শিট (রেন্ডারের আগে চেক)
                                     │
                ⑤ render ──▶ out/<ep>_master_9x16.mp4  +  _share_9x16.mp4
```

| ধাপ | টুল | কী করে |
|---|---|---|
| ① transcribe | faster-whisper `large-v3` | পজ ধরে অডিও কেটে **প্রতিটা ফ্রেজ আলাদা** ট্রান্সক্রাইব, লম্বা বাংলা ফাইলে Whisper পুরো লাইন বাদ দেয়, এভাবে দেয় না |
| ② cut | numpy + ffmpeg | ভুল শুরু/রিপিট/বাড়তি লাইন কাটা, সব পজ ০.২s করা, হাই-পাস + কম্প্রেশন + লাউডনেস |
| ③ audio | numpy সিন্থেসিস | Rhodes কর্ড + বেস + ড্রাম + ভিনাইল ক্র্যাকল, ভয়েস এলে অটো-ডাক; whoosh/pop/slam/ding/shimmer SFX |
| ④ preview | Playwright | যেকোনো সময়ের স্টিল + কন্টাক্ট শিট |
| ⑤ render | Chromium + Canvas 2D + ffmpeg | ফ্রেম-বাই-ফ্রেম রেন্ডার, CPU কোর অনুযায়ী প্যারালেল ওয়ার্কার |

---

## Quick start

```bash
# 1) dependencies (একবার)
sudo apt install ffmpeg            # macOS: brew install ffmpeg
pip install -r requirements.txt
npm install && npx playwright install chromium

# 2) নতুন এপিসোড
cp -r episodes/_template episodes/ep03-my-story
cp /path/to/voiceover.wav episodes/ep03-my-story/vo_raw.wav

# 3) ট্রান্সক্রাইব (একবারই লাগে)
./make.sh episodes/ep03-my-story transcribe

# 4) captions.py লিখুন  →  কাট দেখুন
./make.sh episodes/ep03-my-story cut

# 5) scenes.js + sfx_cues.py লিখুন  →  অডিও + প্রিভিউ
./make.sh episodes/ep03-my-story audio
./make.sh episodes/ep03-my-story preview          # অথবা: preview 3 10.5 22

# 6) ফাইনাল রেন্ডার
./make.sh episodes/ep03-my-story render
```

আউটপুট `episodes/<ep>/out/`-এ:

| ফাইল | কী |
|---|---|
| `<ep>_master_9x16.mp4` | ফুল কোয়ালিটি (CRF 16) |
| `<ep>_share_9x16.mp4` | আপলোড/শেয়ারের জন্য হালকা (CRF 21) |
| `<ep>_voice_clean.wav` | শুধু এডিট করা ভয়েস |
| `<ep>_voice_music_sfx.wav` | ফাইনাল মিক্স |

> দ্রুত টেস্ট রেন্ডার: `MAX_SECONDS=5 WORKERS=2 ./make.sh episodes/<ep> render`

---

## ফোল্ডার স্ট্রাকচার

```
bangla-shorts-kit/
├── make.sh                  ← এক কমান্ডে সব ধাপ
├── SKILL.md                 ← Claude-এর জন্য স্কিল (পুরো ওয়ার্কফ্লো)
├── engine/
│   ├── index.html           ← টাইমলাইন, আইরিস ট্রানজিশন, কারাওকে ক্যাপশন, গ্রেইন
│   ├── lib.js               ← ড্রয়িং লাইব্রেরি: person(), props, bubbles, stamps…
│   └── fonts/               ← Anek Bangla (SIL OFL)
├── pipeline/
│   ├── transcribe.py  build_cut.py  build_audio.py
│   └── preview.js  render.js
├── episodes/
│   ├── _template/           ← নতুন এপিসোড এখান থেকে কপি করুন
│   ├── ep01-dokan-er-line/  ← সম্পূর্ণ উদাহরণ (captions + scenes + sfx)
│   └── ep02-sob-kothar-uttor/
├── docs/
│   ├── WORKFLOW.md          ← ধাপে ধাপে পুরো প্রসেস + এডিটিং নিয়ম
│   ├── ENGINE_API.md        ← lib.js / scenes.js রেফারেন্স
│   ├── STYLE_GUIDE.md       ← ভিজ্যুয়াল স্টাইল, প্যালেট, ক্যারেক্টার
│   └── CLAUDE_PROMPTS.md    ← Claude দিয়ে নতুন এপিসোড বানানোর প্রম্পট
└── assets/banner.png        ← এই রিপোর ব্যানার (1280×640)
```

---

## ডকুমেন্টেশন

- **[docs/WORKFLOW.md](docs/WORKFLOW.md)**, ট্রান্সক্রিপশন থেকে আপলোড পর্যন্ত, কোথায় কী কাটতে হয়, স্টোরিবোর্ড কীভাবে বানাবেন
- **[docs/ENGINE_API.md](docs/ENGINE_API.md)**, `person()`, `B(i)`, `Wd(i,k)`, `pop()`, `stamp()`… সব ফাংশন
- **[docs/STYLE_GUIDE.md](docs/STYLE_GUIDE.md)**, "Risograph paper-cut" লুক, রং, ক্যারেক্টার শিট, লেআউট সেফ-জোন
- **[docs/CLAUDE_PROMPTS.md](docs/CLAUDE_PROMPTS.md)**, Claude Code-কে দিয়ে পুরো এপিসোড বানানোর প্রম্পট
- **[SKILL.md](SKILL.md)**, Claude স্কিল হিসেবে ইনস্টল করুন (`~/.claude/skills/bangla-animated-shorts/`)

## সিস্টেম রিকোয়ারমেন্ট

- Python 3.10+, Node 18+, ffmpeg
- CPU-তেই চলে (GPU লাগে না)। ৪ কোরে ~১.৫ মিনিটের শর্ট: ট্রান্সক্রাইব ~৪ মিনিট, রেন্ডার ~৭ মিনিট
- ডিস্ক: প্রতি এপিসোডে ~৫০০ MB (বিল্ড ফাইলসহ)

## লাইসেন্স

কোড: MIT। ফন্ট: Anek Bangla, SIL Open Font License 1.1 (Ek Type)। ভয়েসওভার ও স্ক্রিপ্ট তাদের নিজ নিজ নির্মাতার।
