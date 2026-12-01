// ===== New episode scenes, copy patterns from episodes/ep02-*/scenes.js =====
const CAPS = TL.captions;
const B = i => CAPS[i].s0, BE = i => CAPS[i].s1, C0 = i => CAPS[i].t0;
const Wd = (i, k) => { const w = CAPS[i].w; if (!w.length) return CAPS[i].s0; return w[Math.max(0, Math.min(w.length - 1, k < 0 ? w.length + k : k))][0]; };
const FLOORY = 1330;
const LAST = CAPS.length - 1;
CAPS[LAST].noCap = true;              // the end card shows the last line instead

// series cast
const A = { shirt: P.mustard, skin: P.skin1, hair: P.ink, pants: '#34406A', seed: 11, hairStyle: 'short' };
const K = { shirt: P.sky, skin: P.skin3, hair: '#3A2A20', pants: P.ink, seed: 61, hairStyle: 'short', glasses: P.white, tie: P.tomato };
const blink = (t, seed) => ((t + seed * .37) % 3.7) < .12;
const P2 = (base, extra) => Object.assign({}, base, extra);

function sHook(t) {
  bgFill(P.night); stars(t, 40, 3, [0, 0, W, 1300], .5);
  withT(540, 330, pop(t, B(0) - .1, .4), Math.sin(t * 2) * .02, () => txt('খেয়াল করেছেন?', 0, 0, 108, P.mustard, { stroke: 22 }));
  person(P2(A, { x: 540, y: 1300, s: .9, mood: 'shock', blink: blink(t, 1) }));
  X.fillStyle = P.night2; X.fillRect(0, FLOORY, W, H);
}

function sStory(t) {
  bgFill(P.paper);
  const walkIn = E.out(prog(t, B(1) - .4, B(1) + 1.2));
  person(P2(A, { x: lerp(-150, 360, walkIn), y: 1400, mood: 'happy', walk: walkIn < 1 ? t * 9 : undefined, blink: blink(t, 1) }));
  person(P2(K, { x: 820, y: 1330, s: .95, seated: true, flip: true, mood: 'talk', blink: blink(t, 4) }));
  if (t > B(1)) withT(780, 600, pop(t, B(1), .4), 0, () => { bubble(0, 0, 360, 180, 60, 150, P.white); txt('আইডিয়া!', 0, 4, 60, P.ink); });
  floor(FLOORY, P.paper3);
}

function sEnd(t) {
  bgFill(P.night);
  const tp = prog(t, BE(LAST - 1) + .1, BE(LAST - 1) + .7);
  withT(540, 760, E.back(tp), 0, () => txt('মূল কথা', 0, 0, 112, P.mustard, { stroke: 20 }));
  heart(540, 1000, pop(t, BE(LAST - 1) + .5, .5), P.tomato);
}

const WORLDS = [
  { names: ['hook'], fn: sHook },
  { names: ['story'], fn: sStory },
  { names: ['end'], fn: sEnd },
];
