"""STEP 3, Music + SFX synthesized in code, ducked under the voice.
Usage: python3 pipeline/build_audio.py episodes/<ep>
Reads <ep>/sfx_cues.py, which runs with these names available:
  add(buf, time, sound, gain)   sfx  (the SFX buffer)   TL  (timeline)
  B(i)=caption i speech start   BE(i)=speech end   C0(i)=clip start   Wd(i,k)=k-th word time (-1 = last)
  sounds: whoosh(dur, up=True) thud() pop(freq) ding(freq) slam() shimmer()
  optional settings: DRUMS_START (sec), DRUMS_OFF=[(t0,t1),...], MUSIC_GAIN, SFX_GAIN
Writes build/mix.wav (-14 LUFS, stereo 48k)"""
import json, sys, os, runpy, subprocess, numpy as np
ep = sys.argv[1]; bd = os.path.join(ep, 'build')
SR = 48000; TL = json.load(open(os.path.join(bd, 'timeline.json'))); D = TL['duration']; N = int(D * SR) + SR
C = TL['captions']
B = lambda i: C[i]['s0']; BE = lambda i: C[i]['s1']; C0 = lambda i: C[i]['t0']
def Wd(i, k):
    w = C[i]['w']; return w[max(0, min(len(w) - 1, k if k >= 0 else len(w) + k))][0] if w else C[i]['s0']
rng = np.random.default_rng(7)
mus = np.zeros(N); sfx = np.zeros(N)
def add(buf, t, x, g=1.0):
    i = int(t * SR)
    if i >= N or i < 0: return
    x = x[:N - i]; buf[i:i + len(x)] += x * g
def env(n, a=0.005, d=1.0):
    t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)
def note(f, dur, d=0.9, harm=(1, .35, .12)):
    n = int(dur * SR); t = np.arange(n) / SR
    x = sum(h * np.sin(2 * np.pi * f * (k + 1) * t + k * .3) for k, h in enumerate(harm))
    return x * env(n, .008, d) * (1 + .15 * np.sin(2 * np.pi * 5 * t))
midi = lambda m: 440 * 2 ** ((m - 69) / 12)
# ---- SFX palette ----
def whoosh(dur=.5, up=True):
    n = int(dur * SR); x = rng.standard_normal(n); out = np.zeros(n); a = 0
    for i in range(n):
        f = (i / n if up else 1 - i / n); c = .02 + .25 * f; a += c * (x[i] - a); out[i] = a
    return out * np.sin(np.linspace(0, np.pi, n)) ** 2 * 2.5
def thud(): n = int(.3 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * (60 + 60 * np.exp(-t * 25)) * t) * np.exp(-t * 12)
def pop(f=900): n = int(.12 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * f * (1 + 2 * np.exp(-t * 40)) * t) * np.exp(-t * 30)
def ding(f=1320): n = int(1.2 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2.76 * t)) * np.exp(-t * 4)
def slam():
    n = int(.5 * SR); t = np.arange(n) / SR; x = rng.standard_normal(n) * np.exp(-t * 20)
    return np.convolve(x, np.ones(30) / 30, 'same') * 3 + np.pad(thud(), (0, n - int(.3 * SR)))
def shimmer(): n = int(2.5 * SR); t = np.arange(n) / SR; return sum(np.sin(2 * np.pi * midi(m) * t) * np.exp(-t * 1.5) * np.minimum(1, t * 8) for m in (84, 88, 91, 96)) * .3
# ---- episode cues ----
ns = dict(add=add, sfx=sfx, TL=TL, C=C, B=B, BE=BE, C0=C0, Wd=Wd, whoosh=whoosh, thud=thud, pop=pop, ding=ding, slam=slam, shimmer=shimmer, np=np)
cfg = runpy.run_path(os.path.join(ep, 'sfx_cues.py'), init_globals=ns)
DRUMS_START = cfg.get('DRUMS_START', 7.0); DRUMS_OFF = cfg.get('DRUMS_OFF', [])
MUSIC_GAIN = cfg.get('MUSIC_GAIN', .32); SFX_GAIN = cfg.get('SFX_GAIN', .6)
# ---- music: lo-fi Rhodes  Fmaj7-Em7-Dm7-Cmaj7 @84bpm ----
bpm = 84; beat = 60 / bpm; bar = 4 * beat
prog = [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]]; roots = [41, 40, 38, 36]; scale = [60, 62, 64, 67, 69, 72, 74, 76]
for b in range(int(D / bar) + 2):
    t0 = b * bar; ch = prog[b % 4]
    for st in (0, 2.5 * beat):
        for m in ch: add(mus, t0 + st + rng.uniform(0, .02), note(midi(m), 2.2, 1.1), .055)
    add(mus, t0, note(midi(roots[b % 4]), bar, 1.6, (1, .2, 0)), .16)
    add(mus, t0 + 2 * beat, note(midi(roots[b % 4] + 7), bar / 2, 1.0, (1, .2, 0)), .10)
    for k in range(8):
        if rng.random() < .45: add(mus, t0 + k * beat / 2, note(midi(rng.choice(scale) + 12), .6, .25, (1, .1, 0)), .025)
    if t0 > DRUMS_START and not any(a <= t0 <= z for a, z in DRUMS_OFF):
        for k in (0, 2):
            n = int(.35 * SR); tt = np.arange(n) / SR; add(mus, t0 + k * beat, np.sin(2 * np.pi * (50 + 90 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 9), .35)
        for k in range(8):
            n = int(.06 * SR); h = rng.standard_normal(n); h = np.diff(h, prepend=0) * np.exp(-np.arange(n) / SR * 60); add(mus, t0 + k * beat / 2, h, .04 if k % 2 else .02)
        n = int(.25 * SR); sn = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 18); sn = np.convolve(sn, np.ones(6) / 6, 'same')
        add(mus, t0 + 3 * beat, sn, .08); add(mus, t0 + beat, sn, .08)
cr = np.zeros(N); idx = rng.integers(0, N, int(D * 25)); cr[idx] = rng.uniform(-.5, .5, len(idx)); mus += np.convolve(cr, [.6, .3, .1], 'same') * .12
fade = np.ones(N); fi = int(1.5 * SR); fade[:fi] = np.linspace(0, 1, fi); fo = int(3 * SR); end = int(D * SR); fade[end - fo:end] = np.linspace(1, 0, fo); fade[end:] = 0; mus *= fade
# ---- mix with sidechain ducking ----
vo = np.frombuffer(subprocess.run(["ffmpeg", "-v", "quiet", "-i", os.path.join(bd, 'vo_edit.wav'), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32).astype(float)
vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
w = int(.08 * SR); e = np.sqrt(np.convolve(vo ** 2, np.ones(w) / w, 'same')); e = e / (e.max() + 1e-9)
duck = 1 - .55 * np.clip(e * 4, 0, 1); duck = np.convolve(duck, np.ones(int(.15 * SR)) / int(.15 * SR), 'same')
mus = mus / np.abs(mus).max() * .5
mix = (vo + mus * duck * MUSIC_GAIN + sfx * SFX_GAIN)[:int(D * SR)]
mix.astype(np.float32).tofile(os.path.join(bd, 'mix.f32'))
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", os.path.join(bd, 'mix.f32'), "-af", "loudnorm=I=-14:TP=-1.2:LRA=9", "-ar", "48000", "-ac", "2", os.path.join(bd, 'mix.wav')], check=True)
os.remove(os.path.join(bd, 'mix.f32')); print("mix.wav ok", D)
