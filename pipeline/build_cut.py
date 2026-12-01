"""STEP 2, Tighten the voiceover + build the timeline.
Usage: python3 pipeline/build_cut.py episodes/<ep>
Reads <ep>/captions.py:
  CAP = [(phrase_start_time, "caption text with *highlight* and | page breaks", "scene_name"), ...]
        text None  -> phrase is CUT (false starts, repeats, ad-libs)
  END_OVERRIDE = {phrase_start: new_end_time}   # trim the tail of one phrase
  GAP_SAME, GAP_SCENE, LEAD_IN, TAIL = optional pause lengths (seconds)
Writes build/vo_edit.wav, build/timeline.json, build/timeline.js"""
import json, sys, os, runpy, subprocess, numpy as np
ep = sys.argv[1]; bd = os.path.join(ep, 'build')
cfg = runpy.run_path(os.path.join(ep, 'captions.py'))
CAP = cfg['CAP']; END_OVERRIDE = cfg.get('END_OVERRIDE', {})
GAP_SAME = cfg.get('GAP_SAME', 0.20); GAP_SCENE = cfg.get('GAP_SCENE', 0.42); LEAD_IN = cfg.get('LEAD_IN', 0.45); TAIL = cfg.get('TAIL', 2.2)
C = json.load(open(os.path.join(bd, 'chunks.json'))); SR = 48000
raw = np.frombuffer(subprocess.run(["ffmpeg", "-v", "quiet", "-i", os.path.join(ep, 'vo_raw.wav'), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
def find(t): return min(C, key=lambda c: abs(c['start'] - t))
caps = []; T = LEAD_IN; pieces = [np.zeros(int(T * SR), np.float32)]; prev_scene = None
for st, txt, scene in CAP:
    c = find(st)
    if abs(c['start'] - st) > 0.6: print(f"WARNING: no phrase near {st}s (closest {c['start']:.2f}s)")
    if txt is None: print(f"CUT  {c['start']:7.2f}-{c['end']:7.2f} | {c['text']}"); continue
    a = c['start']; b = END_OVERRIDE.get(st, c['end'])
    if prev_scene is not None:
        gap = GAP_SCENE if scene != prev_scene else GAP_SAME
        pieces.append(np.zeros(int(gap * SR), np.float32)); T += gap
    seg = raw[int(a * SR):int(b * SR)].copy(); f = int(0.012 * SR)
    seg[:f] *= np.linspace(0, 1, f); seg[-f * 2:] *= np.linspace(1, 0, f * 2)
    pieces.append(seg)
    ws = [w for w in c['words'] if w['s'] < b]; off = T - a
    s0 = (ws[0]['s'] if ws else a) + off; s1 = min(ws[-1]['e'] if ws else b, b) + off
    caps.append({"t0": round(T, 3), "t1": round(T + len(seg) / SR, 3), "s0": round(max(s0, T), 3), "s1": round(s1, 3), "text": txt, "scene": scene,
                 "w": [[round(w["s"] + off, 3), round(min(w["e"], b) + off, 3)] for w in ws]})
    T += len(seg) / SR; prev_scene = scene
pieces.append(np.zeros(int(TAIL * SR), np.float32)); T += TAIL
np.concatenate(pieces).astype(np.float32).tofile(os.path.join(bd, 'vo_edit.f32'))
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", os.path.join(bd, 'vo_edit.f32'),
                "-af", "highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,loudnorm=I=-15:TP=-1.5:LRA=7", "-ar", "48000", os.path.join(bd, 'vo_edit.wav')], check=True)
os.remove(os.path.join(bd, 'vo_edit.f32'))
scenes = []
for c in caps:
    if scenes and scenes[-1]['name'] == c['scene']: scenes[-1]['t1'] = c['t1']
    else: scenes.append({"name": c['scene'], "t0": c['t0'], "t1": c['t1']})
for i in range(len(scenes) - 1): scenes[i]['t1'] = scenes[i + 1]['t0']
scenes[0]['t0'] = 0; scenes[-1]['t1'] = T
tl = {"duration": round(T, 3), "captions": caps, "scenes": scenes}
open(os.path.join(bd, 'timeline.js'), 'w').write('window.TL=' + json.dumps(tl, ensure_ascii=False) + ';')
json.dump(tl, open(os.path.join(bd, 'timeline.json'), 'w'), ensure_ascii=False, indent=1)
print(f"\nduration {T:.2f}s   (caption index -> use these numbers as B(i) in scenes.js)")
for i, c in enumerate(caps): print(f"  [{i:2d}] {c['s0']:6.2f}  {c['scene']:12s} {c['text'][:60]}")
