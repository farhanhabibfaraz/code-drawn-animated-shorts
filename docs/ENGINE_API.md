# Engine API, `lib.js` + `scenes.js`

ক্যানভাস: **1080 × 1920**। সব সময় সেকেন্ডে, গ্লোবাল টাইমলাইন অনুযায়ী (`t`)। কো-অর্ডিনেট উপর-বাম থেকে।

## টাইমলাইন হেল্পার (`scenes.js`-এর শুরুতে)

```js
const CAPS = TL.captions;                 // build_cut.py থেকে আসে
const B  = i => CAPS[i].s0;               // ক্যাপশন i-এর কথা শুরু
const BE = i => CAPS[i].s1;               // কথা শেষ
const C0 = i => CAPS[i].t0;               // ক্লিপ শুরু (কথার একটু আগে)
const Wd = (i, k) => …;                   // ক্যাপশন i-এর k-তম শব্দের সময় (k=-1 → শেষ শব্দ)
const FLOORY = 1330;                      // মেঝের লাইন, এর নিচে ক্যাপশন জোন
```

> শব্দ সংখ্যা Whisper অনুযায়ী, স্ক্রিপ্ট অনুযায়ী নয়, `Wd(i, 2)` "প্রায় তৃতীয় শব্দ"। লম্বা ক্যাপশনে পেজ শুরুর সময় চাইলে EP02-এর `CAPLAYOUT_P(ci, page)` দেখুন।

## এনিমেশন হেল্পার

| ফাংশন | রিটার্ন | ব্যবহার |
|---|---|---|
| `prog(t, a, b)` | 0→1 (ক্ল্যাম্পড) | `a` থেকে `b` সময়ের মধ্যে প্রগ্রেস |
| `pop(t, t0, d=.35)` | 0→~1.1→1 | ব্যাক-ইজ দিয়ে "পপ" স্কেল, এলিমেন্ট আসার জন্য |
| `lerp(a, b, u)` | সংখ্যা | ইন্টারপোলেশন |
| `E.out / E.in / E.inout / E.back / E.elastic / E.sine` | ইজিং | `E.out(prog(t,a,b))` |
| `clamp(v, a=0, b=1)` | | |
| `rnd(seed)` | 0–1 | ডিটারমিনিস্টিক র‍্যান্ডম (প্রতি ফ্রেমে একই) |
| `BOIL` | ইন্টিজার | `floor(t*12)`, হাতে-আঁকা "বয়েল" জিটারের জন্য |

> ⚠️ `Math.random()` কখনো সিনে ব্যবহার করবেন না, রেন্ডার ওয়ার্কাররা আলাদা ফ্রেম আলাদা প্রসেসে আঁকে; `rnd(seed)` ব্যবহার করুন।

## ড্রয়িং প্রিমিটিভ

```js
rr(x, y, w, h, r);  fs(fill, lineWidth=6, stroke=P.ink)   // রাউন্ড রেক্ট + ফিল/ইঙ্ক আউটলাইন
circ(x, y, r); ell(x, y, rx, ry, rot); poly([[x,y],…]); line(x1,y1,x2,y2, lw, color)
txt(str, x, y, size, color, { stroke: 14, w: 800, a: 'center' })   // বাংলা টেক্সট, ইঙ্ক আউটলাইনসহ
withT(x, y, scale, rot, () => { … })    // save/translate/scale/rotate/restore
```

প্যাটার্ন: আগে path বানান, তারপর `fs()`:
```js
rr(-50, -20, 100, 40, 12); fs(P.mustard, 6);
```

## ব্যাকগ্রাউন্ড

| ফাংশন | |
|---|---|
| `bgFill(color)` | পুরো ফ্রেম |
| `sunburst(cx, cy, c1, c2, n, rot)` | ঘোরানো রশ্মি, হুক/ইনসাইট সিনে |
| `floor(y, color, lines=true, x0, x1)` | মেঝে ব্যান্ড (ক্যামেরা জুম-আউট করলে `x0,x1` চওড়া দিন) |
| `stars(t, n, seed, area, alpha)` | টুইঙ্কলিং তারা |

## ক্যারেক্টার, `person(o)`

`(x, y)` = **পায়ের নিচ** (মাটি)। স্কেল 1-এ উচ্চতা ~৫৩০px।

| অপশন | মান |
|---|---|
| `s` | স্কেল (0.3 ক্রাউড … 1.15 ক্লোজ) |
| `shirt, pants, skin, hair, shoe` | রং |
| `hairStyle` | `'short' \| 'puff' \| 'long' \| 'cap' \| 'bald'` |
| `mood` | `'neutral' \| 'happy' \| 'calm' \| 'sad' \| 'angry' \| 'shock' \| 'talk'` |
| `armL, armR` | কাঁধ থেকে কোণ (ডিগ্রি, 0 = নিচে, 90 = সামনে, 170 = উপরে) |
| `elbowL, elbowR` | কনুই বাঁকানো (ডিগ্রি) |
| `walk` | ফেজ (যেমন `t * 9`), দিলে হাঁটার সাইকেল; `undefined` = দাঁড়িয়ে |
| `seated` | `true` → চেয়ারে বসা, পা সামনে; `noChair: true` বেঞ্চের জন্য |
| `flip` | বাম দিকে মুখ |
| `look` | চোখ −1…1 |
| `blink` | `blink(t, seed)` হেল্পার দিয়ে |
| `glasses, tie, beard ('mustache'\|'full'), hijab, stripe, sweat` | এক্সট্রা |
| `hold: () => {…}` | ডান হাতে কিছু ধরানো (লোকাল কো-অর্ডিনেটে আঁকুন) |
| `seed` | বয়েল জিটারের জন্য আলাদা নম্বর |

সিরিজের কাস্ট (scenes.js-এ):
```js
const A = { shirt: P.mustard, skin: P.skin1, hair: P.ink, pants: '#34406A', seed: 11, hairStyle: 'short' };  // মূল চরিত্র "আপনি"
const P2 = (base, extra) => Object.assign({}, base, extra);
person(P2(A, { x: 400, y: 1400, s: 1, mood: 'happy', walk: t * 9 }));
```

## প্রপস

| ফাংশন | |
|---|---|
| `hourglass(x, y, s, frac, sandColor)` | বালিঘড়ি, `frac` 0→1 নিচে পড়া বালি |
| `stopwatch(x, y, r, frac, face, label)` | স্টপওয়াচ |
| `wallClock(x, y, r, t, speed)` | দেয়াল ঘড়ি |
| `bubble(x, y, w, h, tailX, tailY, fill, think)` | স্পিচ বাবল / `think=true` মেঘ বাবল |
| `card(x, y, w, h, color, label, size, rot)` | ছায়াসহ কার্ড |
| `label(text, x, y, size, bg, rot, scale)` | পিল-শেপ লেবেল |
| `stamp(x, y, text, t, t0, color, size, rot)` | স্ল্যাম-ইন রাবার স্ট্যাম্প |
| `progressBar(x, y, w, h, f, color, label)` | অ্যানিমেটেড স্ট্রাইপ বার |
| `padlock(x, y, s, open)` | তালা |
| `check(x, y, s)` / `cross(x, y, s, progress)` | ✓ / আঁকা হতে থাকা ✗ |
| `heart, sparkle, arrow(x1,y1,x2,y2,c,lw,progress)` | |
| `confetti(t, t0, x, y, n, seed, spread)` | কনফেটি বার্স্ট |
| `speedLines(cx, cy, n, r0)` | গতির রেখা |
| `milk, sack, bottle, bowl` | মুদি দোকানের আইটেম (EP01) |

EP02-এর `scenes.js`-এ আরো আছে: `angryBubble()`, `steam()`, `car()`, `balloon()`।

## World সিস্টেম (`engine/index.html`)

```js
const WORLDS = [ { names: ['shop', 'shop2', 'ego'], fn: sShop }, … ];
```
- প্রতিটা ক্যাপশনের `scene` নাম যে world-এ আছে সেটা আঁকা হয়
- world বদলালে 0.5s **আইরিস ওয়াইপ** (মাঝখান থেকে বৃত্ত, ইঙ্ক + হলুদ রিং)
- তারপর ক্যাপশন, পেপার গ্রেইন, ভিনিয়েট, সব অটো

## ক্যাপশন রেন্ডার
- ফন্ট Anek Bangla 800, 70px, ক্রিম + ১৬px ইঙ্ক স্ট্রোক, হাইলাইট হলুদ + লাল ঢেউ
- প্রতিটা শব্দ বলার সময় পপ করে আসে (কারাওকে)
- সেন্টার y = 1600; `CAPS[i].noCap = true` দিলে লুকানো
