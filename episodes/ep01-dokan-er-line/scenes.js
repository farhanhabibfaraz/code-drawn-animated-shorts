// ===== scenes =====
const CAPS = TL.captions;
const B = i => CAPS[i].s0, BE = i => CAPS[i].s1, C0 = i => CAPS[i].t0;
const Wd = (i, k) => { const w = CAPS[i].w; if (!w.length) return CAPS[i].s0; return w[Math.max(0, Math.min(w.length - 1, k < 0 ? w.length + k : k))][0]; };
const FLOORY = 1330;

// characters' identities
const A = { shirt: P.mustard, skin: P.skin1, hair: P.ink, pants: '#34406A', seed: 11, hairStyle: 'short' };
const Bp = { shirt: P.teal, skin: P.skin2, hair: '#2B1B12', pants: '#5A3D2B', seed: 23, hairStyle: 'puff' };
const Cp = { shirt: P.pink, skin: P.skin3, hair: P.ink, pants: '#34406A', seed: 37, hairStyle: 'long', hijab: P.plum };
const Dp = { shirt: P.sky, skin: P.skin1, hair: '#3A2A20', pants: P.ink, seed: 41, hairStyle: 'cap' };
const KEEPER = { shirt: P.green, skin: P.skin2, hair: P.ink, seed: 53, hairStyle: 'bald', beard: 'mustache', stripe: true };
const blink = (t, seed) => ((t + seed * .37) % 3.7) < .12;
const P2 = (base, extra) => Object.assign({}, base, extra);

// ---------------- HOOK ----------------
function sHook(t) {
  bgFill(P.night);
  // rotating clock ticks ring
  X.save(); X.translate(540, 900); X.rotate(t * .15); X.globalAlpha = .18;
  for (let i = 0; i < 60; i++) { const a = i / 60 * TAU; const r = i % 5 ? 560 : 540; line(Math.cos(a) * r, Math.sin(a) * r, Math.cos(a) * 590, Math.sin(a) * 590, i % 5 ? 4 : 10, P.cream); }
  X.restore();
  stars(t, 40, 3, [0, 0, W, 1400], .6);
  const t0 = B(0);
  // title
  const tp = pop(t, t0 - .1, .4);
  withT(540, 300, tp * (1 + Math.sin(t * 3) * .015), Math.sin(t * 2) * .02, () => { txt('খেয়াল করেছেন?', 0, 0, 108, P.mustard, { stroke: 22 }); });
  // small hourglass
  const k1 = Wd(0, 2), k2 = Wd(0, 7);
  const s1 = pop(t, k1 - .3, .4), fr1 = E.inout(prog(t, k1, k1 + 1.4));
  const flip1 = (1 - E.out(prog(t, k1 - .3, k1 + .1))) * Math.PI;
  if (s1 > 0) {
    withT(280, 860, s1 * .72, flip1, () => hourglass(0, 0, 1, fr1, P.mustard, t));
    withT(280, 1110, s1, -.05, () => label('১০ মিনিট', 0, 0, 52, P.mustard));
  }
  // flying sand particles from small to big (cause → effect)
  const fp = prog(t, k1 + .6, k2 + .4);
  if (fp > 0 && fp < 1) for (let i = 0; i < 14; i++) {
    const q = clamp(fp * 1.6 - i * .045); if (q <= 0 || q >= 1) continue;
    const x = lerp(330, 700, q), y = lerp(900, 820, q) - Math.sin(q * Math.PI) * 260;
    circ(x, y, 9); fs(P.mustard, 3);
  }
  const s2 = pop(t, k2 - .4, .5), fr2 = prog(t, k2, k2 + 9);
  if (s2 > 0) {
    X.save(); X.globalAlpha = .25 * s2; circ(720, 880, 330 + Math.sin(t * 4) * 10); X.fillStyle = P.tomato; X.fill(); X.restore();
    withT(720, 880, s2 * 1.35, Math.sin(t * 1.5) * .03, () => hourglass(0, 0, 1, fr2 * .5 + .02, P.tomato, t));
    withT(720, 1180, s2, .04, () => label('২ ঘণ্টা', 0, 0, 64, P.tomato));
  }
  if (s2 > 0) { X.save(); X.globalAlpha = s2; arrow(400, 1230, 560, 1230, P.cream, 10, s2); X.restore(); }
  // lower stage
  X.fillStyle = P.night2; X.fillRect(0, FLOORY, W, H);
}

// ---------------- EYE ----------------
function sEye(t) {
  const t0 = B(1);
  sunburst(540, 820, P.mustard, '#F7C65E', 28, t * .2);
  const open = E.out(prog(t, C0(1) - .2, C0(1) + .25)) * (1 - .9 * (((t - t0) % 2.4) > 2.25 ? 1 : 0));
  const sc = .9 + .1 * pop(t, C0(1) - .2, .5);
  withT(540, 800, sc, 0, () => {
    // eye white
    X.beginPath(); X.moveTo(-330, 0); X.quadraticCurveTo(0, -300 * open, 330, 0); X.quadraticCurveTo(0, 300 * open, -330, 0); X.closePath();
    X.save(); fs(P.white, 12); X.clip();
    const lx = Math.sin(t * 2.3) * 90 + Math.sin(t * 5.1) * 20, ly = Math.cos(t * 1.7) * 30;
    circ(lx, ly, 120); fs(P.teal, 10); circ(lx, ly, 58); fs(P.ink, 0); circ(lx + 30, ly - 34, 22); fs(P.white, 0);
    X.restore();
    X.beginPath(); X.moveTo(-330, 0); X.quadraticCurveTo(0, -300 * open, 330, 0); X.quadraticCurveTo(0, 300 * open, -330, 0); X.closePath(); fs(null, 12);
    // lashes
    for (let i = 0; i < 7; i++) { const u = (i + 1) / 8, x = lerp(-300, 300, u), y = -Math.sin(u * Math.PI) * 150 * open; line(x, y, x * 1.15, y - 70 * open - 10, 10); }
  });
  for (let i = 0; i < 6; i++) {
    const p = pop(t, t0 + .2 + i * .22, .4); if (p <= 0) continue;
    const a = i / 6 * TAU + .4, x = 540 + Math.cos(a) * 420, y = 800 + Math.sin(a) * 380;
    withT(x, y, p, Math.sin(t * 3 + i) * .2, () => i % 2 ? txt('?', 0, 0, 120, P.tomato, { stroke: 16 }) : sparkle(0, 0, 44, P.white, t));
  }
  floor(FLOORY, P.tomato, false);
}

// ---------------- SHOP world (shop, shop2, ego, kind, kind2) ----------------
function shopBackdrop(t, tint) {
  bgFill('#F0D9B5');
  // wall pattern
  X.save(); X.globalAlpha = .12; for (let y = 0; y < FLOORY; y += 80) for (let x = (y / 80 % 2) * 40; x < W; x += 80) { circ(x, y, 6); X.fillStyle = P.brown; X.fill(); } X.restore();
  // shop frame
  rr(40, 230, 1000, 1120, 0); fs('#FBE9CC', 8);
  // shelves
  for (let r = 0; r < 3; r++) {
    const y = 560 + r * 170;
    rr(90, y, 900, 22, 6); fs(P.brown, 6);
    for (let k = 0; k < 9; k++) {
      const x = 130 + k * 98, h = 70 + rnd(r * 9 + k) * 50, c = [P.tomato, P.teal, P.mustard, P.sky, P.pink, P.green][Math.floor(rnd(r * 13 + k) * 6)];
      withT(x, y, 1, 0, () => { wob(r * 9 + k, 1); if ((r + k) % 3 === 0) { rr(-30, -h, 60, h, 14); fs(P.white, 5); rr(-30, -h, 60, 26, 10); fs(c, 5); } else { rr(-32, -h, 64, h, 6); fs(c, 5); rr(-22, -h * .6, 44, h * .3, 4); fs(P.white, 3); } });
    }
  }
  // awning
  for (let i = 0; i < 10; i++) {
    X.beginPath(); X.moveTo(40 + i * 100, 330); X.lineTo(140 + i * 100, 330); X.lineTo(140 + i * 100, 430); X.arc(90 + i * 100, 430, 50, 0, Math.PI); X.closePath(); fs(i % 2 ? P.white : P.tomato, 6);
  }
  rr(20, 300, 1040, 40, 8); fs(P.tomato, 7);
  // sign
  withT(540, 200, 1, Math.sin(t * 1.3) * .015, () => { line(-220, -100, -200, -40, 6); line(220, -100, 200, -40, 6); rr(-300, -60, 600, 120, 22); fs(P.mustard, 8); txt('মুদির দোকান', 0, 4, 76, P.ink); });
  if (tint) { X.save(); X.globalAlpha = tint; X.fillStyle = P.tomato; X.globalCompositeOperation = 'multiply'; X.fillRect(0, 0, W, H); X.restore(); }
}
function counter(y = 1080) {
  rr(60, y, 960, 46, 10); fs(P.brown, 7);
  rr(90, y + 46, 900, FLOORY - y - 46, 0); fs(P.brown2, 7);
  X.save(); X.globalAlpha = .25; for (let i = 0; i < 6; i++) line(130 + i * 150, y + 70, 130 + i * 150, FLOORY - 20, 5, P.ink); X.restore();
}
function sShop(t) {
  const tEgo = C0(7), tKind = B(9), tKind2 = C0(12);
  // camera
  let zoom = 1, cx = 540, cy = 1000;
  const ez = E.inout(prog(t, tEgo - .1, tEgo + .6)) * (1 - E.inout(prog(t, tKind, tKind + .7)));
  zoom = 1 + .32 * ez; cx = lerp(540, 470, ez); cy = lerp(1000, 980, ez);
  X.save(); X.translate(540, 1000); X.scale(zoom, zoom); X.translate(-cx, -cy);
  const angryTint = ez * .18;
  shopBackdrop(t, angryTint);
  // shopkeeper (behind counter)
  const busy = prog(t, B(4), BE(6) + .5) > 0 && t < tEgo ? 1 : 0;
  const ka = busy ? Math.sin(t * 11) * 40 : 0;
  person(P2(KEEPER, { x: 540, y: 1330, s: .95, mood: t > tKind2 ? 'happy' : (busy ? 'shock' : 'happy'), armL: 40 + ka, elbowL: -60, armR: 40 - ka, elbowR: -60, blink: blink(t, 2) }));
  counter();
  // counter items
  const items = [[300, 1040, (x, y, s) => sack(x, y, s, P.white, 'চাল')], [440, 1050, (x, y, s) => bowl(x, y, s, P.mustard, 'ডাল')], [570, 1030, (x, y, s) => bottle(x, y, s, '#F7D774', 'তেল')], [700, 1040, (x, y, s) => sack(x, y, s * .8, P.sky, 'লবণ')]];
  items.forEach((it, i) => { const tt = Wd(3, i); const p = pop(t, tt - .05, .35); if (p > 0) { const yy = it[1] - (1 - E.out(prog(t, tt - .05, tt + .25))) * 300; it[2](it[0], yy, p * 1.05); } });
  // checkmarks in kind2
  if (t > tKind2) items.forEach((it, i) => { const p = pop(t, tKind2 + .4 + i * .3, .3); if (p > 0) check(it[0] + 40, it[1] - 60, p * .7); });

  // ---- customer A ----
  const aIn = E.out(prog(t, B(2) - .4, B(2) + 1.4));
  const ax = lerp(-160, 330, aIn);
  let aMood = 'neutral', aArmR = 10, aElR = 0, aArmL = 10, aElL = 0;
  if (t > B(3)) { aArmR = 70; aElR = 50; }
  if (t > tEgo) { aMood = 'angry'; aArmL = 35; aElL = 110; aArmR = 35; aElR = 110; }
  if (t > tKind + .5) { aMood = 'happy'; aArmL = 10; aElL = 0; aArmR = 10; aElR = 0; }
  if (t > B(10) - .2 && t < B(11) + 1.0) { aArmR = 95; aElR = -10; aMood = 'talk'; }
  if (t > B(11) + 1.0) aMood = 'happy';
  if (t > tKind2) { aMood = 'calm'; }
  const aWalking = aIn > 0 && aIn < 1;
  person(P2(A, { x: ax, y: 1400, s: 1, mood: aMood, armR: aArmR, elbowR: aElR, armL: aArmL, elbowL: aElL, walk: aWalking ? t * 9 : undefined, blink: blink(t, 1), look: t > B(5) ? .8 : 0 }));
  // the long list
  if (t > B(3) - .1 && t < tKind2 + 3) {
    const lp = E.out(prog(t, B(3) - .1, B(3) + 1.3));
    const lx = ax + 115, ly = 1220, len = 30 + lp * 560;
    withT(lx, ly, 1, .06, () => {
      rr(-50, -10, 100, len, 6); fs(P.white, 6);
      for (let i = 0; i < Math.floor(len / 34) - 1; i++) { const yy = 24 + i * 34; line(-34, yy, -34 + 50 + rnd(i) * 22, yy, 5, P.ink); if (t > tKind2 && i < (t - tKind2) * 6) line(-40, yy, 36, yy, 4, P.tomato); }
      rr(-60, -24, 120, 26, 12); fs(P.paper3, 6);
    });
  }
  // ---- customer B ----
  const bIn = E.out(prog(t, B(5) - .3, B(5) + 1.3));
  let bx = lerp(1260, 790, bIn);
  let bMood = 'neutral', bArmR = 8, bElR = 0;
  // B gets milk and leaves
  const tGet = B(11) + .1, tLeave = B(11) + 1.6;
  if (t > tGet) bx = lerp(790, 640, E.inout(prog(t, tGet - .4, tGet + .3)));
  if (t > tLeave) bx = lerp(640, 1300, E.in(prog(t, tLeave, tLeave + 1.6)));
  if (t > B(10)) bMood = 'shock';
  if (t > B(10) + 1.2) bMood = 'happy';
  const bWalking = (bIn > 0 && bIn < 1) || (t > tGet - .4 && t < tGet + .3) || t > tLeave;
  const hasMilk = t > tGet + .2;
  if (bx < 1250) person(P2(Bp, { x: bx, y: 1400, s: .97, flip: !(t > tLeave), mood: bMood, armR: hasMilk ? 50 : bArmR, elbowR: hasMilk ? 70 : bElR, walk: bWalking ? t * 9 + 1 : undefined, blink: blink(t, 4), hold: hasMilk ? () => milk(0, -30, .8, -.2) : null, sweat: t > B(5) + 1 && t < B(10) }));
  // milk thought
  if (t > B(6) - .2 && t < tKind) {
    const p = pop(t, B(6) - .2, .4);
    withT(bx + 30, 760, p, 0, () => { bubble(0, 0, 300, 260, -10, 200, P.white, true); milk(-40, 10, 1, -.1); txt('½', 70, 0, 70, P.ink); });
  }
  // stopwatch 15-20 min
  if (t > B(4) - .2 && t < tEgo) {
    const p = pop(t, B(4) - .2, .4), fr = (t - B(4)) * .45;
    withT(860, 620, p, 0, () => stopwatch(0, 0, 100, fr % 1, P.white, '১৫-২০ মিনিট'));
  }
  // ego: numbers + stamp + steam
  if (t > tEgo && t < tKind + .4) {
    const p1 = pop(t, B(8) - .1, .35), p2 = pop(t, B(8) + .5, .35);
    if (p1 > 0) withT(ax, 840, p1, -.1, () => { circ(0, 0, 60); fs(P.mustard, 8); txt('১', 0, 6, 80, P.ink); });
    if (p2 > 0) withT(bx, 860, p2, .1, () => { circ(0, 0, 50); fs(P.grey, 8); txt('২', 0, 6, 64, P.ink); });
    stamp(470, 640, 'আমি আগে!', t, B(8) + .05, P.tomato, 96);
    for (let i = 0; i < 3; i++) { const q = ((t * 1.3 + i / 3) % 1); X.save(); X.globalAlpha = (1 - q) * .8; circ(ax - 40 + i * 40, 930 - q * 160, 18 + q * 22); fs(P.white, 5); X.restore(); }
  }
  // kind: rewind FX + bubble
  if (t > B(10) - .1 && t < B(11) + .8) {
    const p = pop(t, B(10) - .1, .4);
    withT(ax + 120, 740, p, 0, () => { bubble(0, 0, 340, 200, -60, 140, P.white); milk(-70, 0, .8, -.2); arrow(-5, 0, 110, 0, P.teal, 12, 1); heart(130, -50, .5); });
  }
  if (t > tGet && t < tLeave + 1.8) {
    const p = pop(t, tGet, .35), fr = prog(t, tGet, tGet + 1.2);
    withT(860, 560, p, 0, () => { stopwatch(0, 0, 90, fr, P.white, fr >= 1 ? '১ মিনিট!' : '০:' + String(Math.floor(fr * 59)).padStart(2, '0')); if (fr >= 1) check(80, -80, pop(t, tGet + 1.2, .3) * .9); });
    for (let i = 0; i < 4; i++) { const q = (t - tLeave - i * .25); if (q > 0 && q < 1.5) { X.save(); X.globalAlpha = clamp(1.5 - q); heart(bx - 40 + i * 30, 900 - q * 220, .5 + i * .05, P.pink); X.restore(); } }
  }
  // kind2: zero-loss badge + sparkles
  if (t > tKind2) {
    const p = pop(t, tKind2 + .2, .5);
    withT(780, 700, p, .08, () => label('ক্ষতি = ০', 0, 0, 64, P.green));
    for (let i = 0; i < 5; i++) sparkle(200 + i * 170, 520 + Math.sin(t * 2 + i) * 30, 22 * pop(t, tKind2 + .5 + i * .15, .3), P.mustard, t + i);
    // tea cup steam (relax)
  }
  floor(FLOORY, P.paper3);
  X.restore();
  // rewind overlay
  const rw = prog(t, tKind - .05, tKind + .8);
  if (rw > 0 && rw < 1) {
    X.save(); X.globalAlpha = Math.sin(rw * Math.PI) * .9;
    for (let y = 0; y < H; y += 12) { X.fillStyle = (y / 12) % 2 ? 'rgba(31,36,51,.25)' : 'rgba(134,187,216,.15)'; X.fillRect(0, y + (BOIL * 5 % 12), W, 6); }
    txt('◀◀', 540, 600, 200, P.white, { stroke: 20 });
    X.restore();
  }
}

// ---------------- OFFICE world (office, chain, deadline) ----------------
function sOffice(t) {
  const t0 = C0(13), tChain = C0(16), tDead = C0(19), tMiss = B(20);
  // camera: zoom out & pan during chain
  const cz = E.inout(prog(t, tChain - .1, tChain + 1.2));
  const back = E.inout(prog(t, tMiss - .5, tMiss + .2));
  const zoom = lerp(1, .72, cz), cx = lerp(540, 800, cz);
  let shake = 0; if (t > tMiss + .2 && t < tMiss + .8) shake = (1 - prog(t, tMiss + .2, tMiss + .8)) * 22;
  X.save(); X.translate(j(5, shake), j(6, shake));
  bgFill('#DDE8EA');
  X.save(); X.translate(540, FLOORY); X.scale(zoom, zoom); X.translate(-cx, -FLOORY);
  // world: wall
  X.fillStyle = '#DDE8EA'; X.fillRect(-1200, -600, 4000, FLOORY + 600);
  X.save(); X.globalAlpha = .18; for (let x = -1200; x < 2800; x += 120) line(x, -600, x, FLOORY, 4, P.teal); X.restore();
  // window w/ skyline
  rr(70, 230, 420, 420, 12); fs('#BFE0EE', 8);
  X.save(); rr(70, 230, 420, 420, 12); X.clip();
  for (let i = 0; i < 8; i++) { const h = 120 + rnd(i * 3) * 220, x = 70 + i * 56; rr(x, 650 - h, 50, h, 4); fs(i % 2 ? P.teal : '#5DA9A0', 4); for (let k = 0; k < h / 40 - 1; k++) { X.fillStyle = P.mustard; X.fillRect(x + 12, 650 - h + 16 + k * 40, 10, 14); X.fillRect(x + 30, 650 - h + 16 + k * 40, 10, 14); } }
  X.restore(); line(280, 230, 280, 650, 8); line(70, 440, 490, 440, 8);
  wallClock(800, 330, 90, t, t > tChain ? 2.4 : .25);
  // plant
  withT(1000, FLOORY, 1, 0, () => { rr(-50, -110, 100, 110, 12); fs(P.tomato, 7); for (let i = 0; i < 5; i++) withT(0, -110, 1, -1 + i * .5 + Math.sin(t * 2 + i) * .05, () => { ell(0, -70, 22, 70); fs(P.green, 6); }); });
  // A at desk
  const aDone = t > tDead + .8;
  const typing = !aDone ? Math.sin(t * 20) * 14 : 0;
  person(P2(A, { x: 240, y: 1330, s: 1, seated: true, mood: t > tMiss + .2 ? 'sad' : (aDone ? 'happy' : 'neutral'), armL: 60 + typing, elbowL: -70, armR: 60 - typing, elbowR: -70, blink: blink(t, 1), look: .5, glasses: P.sky }));
  // desk
  rr(80, 1080, 560, 40, 10); fs(P.brown, 7); rr(110, 1120, 30, 210, 4); fs(P.brown2, 6); rr(580, 1120, 30, 210, 4); fs(P.brown2, 6);
  // monitor (facing viewer back)
  rr(380, 880, 230, 170, 14); fs(P.ink, 0); rr(392, 892, 206, 146, 8); fs('#3F4E7A', 0);
  for (let i = 0; i < 5; i++) { X.fillStyle = [P.mustard, P.teal, P.pink][i % 3]; X.fillRect(406, 906 + i * 26, 40 + rnd(i + Math.floor(t * 4)) * 140, 12); }
  rr(475, 1050, 40, 32, 4); fs(P.grey, 5);
  // coffee
  withT(200, 1080, 1, 0, () => { rr(-26, -60, 52, 60, 8); fs(P.white, 6); X.save(); X.globalAlpha = .6; for (let i = 0; i < 2; i++) { const q = (t * .8 + i * .5) % 1; circ(-8 + i * 16, -80 - q * 60, 8 + q * 6); fs(null, 4); } X.restore(); });
  // A's big task bar
  const fA = clamp(prog(t, B(13), tDead + .8) * .95 + (aDone ? .05 : 0));
  progressBar(90, 712, 480, 54, fA, P.mustard, 'বড় কাজ · ২ ঘণ্টা');
  if (aDone) { check(600, 739, pop(t, tDead + .8, .4) * .9); confetti(t, tDead + .8, 330, 730, 34, 9, 500); }
  // B waiting with approval file
  const tap = Math.max(0, Math.sin(t * 9)) * 10;
  const bMood = t > tMiss + .2 ? 'sad' : (t > B(15) ? 'sad' : 'neutral');
  person(P2(Bp, { x: 820, y: 1400, s: .97, flip: true, mood: bMood, armR: 60, elbowR: 60, armL: 6, blink: blink(t, 3), sweat: t > B(14) + 2, hold: () => { withT(10, -40, 1, -.15, () => { rr(-70, -90, 140, 110, 10); fs(P.mustard, 6); txt('অ্যাপ্রুভাল', 0, -50, 26, P.ink); rr(-50, -20, 100, 30, 15); fs(P.white, 4); txt('১০ মিনিট', 0, -5, 22, P.tomato); }); } }));
  // B's own bar locked
  const lockP = pop(t, B(16) + .6, .4);
  if (t > tChain) {
    const bf = .08;
    progressBar(680, 650, 300, 50, bf, P.teal, 'উনার কাজ · ২ ঘণ্টা');
    if (lockP > 0) padlock(830, 640, lockP * .9);
  }
  // C & D chain
  const others = [[1150, Cp, B(18) - .1, '#B9DDB0'], [1420, Dp, B(18) + .5, '#F6CDBD']];
  others.forEach(([x, o, tt, c], i) => {
    const p = E.out(prog(t, tt, tt + .8)); if (p <= 0) return;
    const y = 1400 + (1 - p) * 500;
    person(P2(o, { x, y, s: .95, flip: true, mood: t > tMiss + .2 ? 'sad' : 'neutral', armL: 6, armR: 6, blink: blink(t, 6 + i) }));
    progressBar(x - 120, 650 + (1 - p) * 300, 240, 50, .05, c, i ? 'অপেক্ষা…' : 'অপেক্ষা…');
    padlock(x, 640 + (1 - p) * 300, p * .8);
    // zzz
    for (let k = 0; k < 3; k++) { const q = (t * .7 + k / 3) % 1; X.save(); X.globalAlpha = (1 - q) * p; txt('z', x + 70 + q * 60, 900 - q * 160, 40 + q * 30, P.ink, { w: 800 }); X.restore(); }
  });
  // chain links between padlocks
  if (t > tChain + .6) {
    const pts = [[600, 740], [830, 660]]; if (t > B(18) - .1) pts.push([1150, 660]); if (t > B(18) + .5) pts.push([1420, 660]);
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], n = Math.floor(Math.hypot(x2 - x1, y2 - y1) / 46);
      for (let k = 1; k < n; k++) { const u = k / n, x = lerp(x1, x2, u), y = lerp(y1, y2, u) + Math.sin(u * Math.PI) * 40; ell(x, y, 22, 12, k % 2 ? 0 : Math.PI / 2); fs(null, 8, P.grey); ell(x, y, 22, 12, k % 2 ? 0 : Math.PI / 2); fs(null, 3, P.ink); }
    }
  }
  floor(FLOORY, '#9FB8BE', true, -1200, 2800);
  X.restore();
  // deadline calendar
  if (t > tMiss - .5) {
    const p = E.back(prog(t, tMiss - .5, tMiss));
    withT(540, lerp(-400, 620, p), 1, -.05, () => {
      rr(-280, -260, 560, 520, 30); fs(P.white, 9); rr(-280, -260, 560, 140, 30); fs(P.tomato, 9);
      txt('ডেডলাইন', 0, -190, 72, P.white, { stroke: 12 }); for (const dx of [-160, 160]) { rr(dx - 12, -300, 24, 80, 10); fs(P.grey, 6); }
      txt('আজ', 0, 20, 160, P.ink);
    });
    stamp(560, 700, 'মিস!', t, tMiss + .2, P.tomato, 150, -.22);
  }
  X.restore();
}

// ---------------- INSIGHT ----------------
function sInsight(t) {
  sunburst(540, 380, '#F7E3B8', '#F3D79F', 22, t * .1);
  const pb = pop(t, B(21) - .2, .5);
  withT(540, 330, pb, Math.sin(t * 2) * .05, () => {
    X.save(); X.globalAlpha = .4 + .2 * Math.sin(t * 6); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(Math.cos(a) * 150, Math.sin(a) * 150, Math.cos(a) * 210, Math.sin(a) * 210, 10, P.mustard); } X.restore();
    circ(0, -20, 110); fs('#FFE27A', 9); rr(-50, 80, 100, 70, 14); fs(P.grey, 7); line(-50, 105, 50, 105, 5); line(-50, 128, 50, 128, 5);
    X.beginPath(); X.moveTo(-30, 70); X.lineTo(-20, 0); X.lineTo(0, 30); X.lineTo(20, 0); X.lineTo(30, 70); X.lineWidth = 6; X.strokeStyle = P.ink; X.stroke();
  });
  // seesaw
  const t1 = B(22), t2 = B(23);
  let tilt = 0;
  tilt = lerp(0, -.18, E.elastic(prog(t, t1, t1 + 1))) + lerp(0, .36, E.elastic(prog(t, t2, t2 + 1)));
  const lev = E.inout(prog(t, BE(23) - .3, BE(23) + .6)); tilt *= 1 - lev;
  withT(540, 1150, 1, 0, () => {
    poly([[0, -10], [-90, 170], [90, 170]]); fs(P.teal, 8);
    withT(0, -20, 1, tilt, () => {
      rr(-440, -22, 880, 44, 14); fs(P.brown, 8);
      const ps = pop(t, t1 - .3, .4), pB = pop(t, t1 - .1, .4);
      if (ps > 0) withT(-330, -100, ps, 0, () => card(0, 0, 200, 150, P.sky, 'ছোট কাজ', 40));
      if (pB > 0) withT(270, -190, pB, 0, () => card(0, 0, 340, 330, P.tomato, 'বড় কাজ', 60));
      // medal on small then crossed
      const m1 = pop(t, t1 + .2, .3); if (m1 > 0) withT(-330, -230, m1, 0, () => { circ(0, 0, 40); fs(P.mustard, 6); txt('১ম', 0, 4, 36, P.ink); });
      if (t > t1 + .9) cross(-330, -110, .9, prog(t, t1 + .9, t1 + 1.3));
      const cr = pop(t, t2 + .1, .3); if (cr > 0) withT(270, -420, cr, 0, () => { poly([[-70, 40], [-80, -40], [-36, 0], [0, -60], [36, 0], [80, -40], [70, 40]]); fs(P.mustard, 7); });
      if (t > t2 + 1.1) cross(270, -190, 1.3, prog(t, t2 + 1.1, t2 + 1.5));
    });
  });
  floor(FLOORY + 40, '#E4C98F', false);
}

// ---------------- WAITING ----------------
function sWaiting(t) {
  const t0 = C0(24);
  bgFill('#204B57');
  // radar rings
  for (let i = 0; i < 5; i++) { const q = ((t - t0) * .5 + i / 5) % 1; X.save(); X.globalAlpha = (1 - q) * .5; circ(540, 900, 80 + q * 700); fs(null, 6, P.mustard); X.restore(); }
  const ppl = [[150, 380, Cp], [930, 380, Dp], [130, 1180, Bp], [950, 1180, P2(A, { shirt: P.pink, hairStyle: 'puff', seed: 77 })], [540, 260, P2(Dp, { shirt: P.green, seed: 91 })]];
  ppl.forEach(([x, y, o], i) => {
    const p = pop(t, B(24) + .3 + i * .35, .4); if (p <= 0) return;
    X.save(); X.setLineDash([16, 18]); X.lineDashOffset = -t * 60; line(540, 900, x, y + 60, 6, P.cream); X.restore();
    withT(x, y, p * .42, 0, () => { person(P2(o, { x: 0, y: 380, s: 1, mood: 'sad', blink: blink(t, i) })); });
    withT(x + 80, y - 140, p, 0, () => { bubble(0, 0, 130, 80, -40, 50, P.white); for (let k = 0; k < 3; k++) { circ(-30 + k * 30, 0, 9 + 3 * Math.max(0, Math.sin(t * 6 - k))); fs(P.ink, 0); } });
  });
  // center: A with orbiting task cards
  person(P2(A, { x: 540, y: 1130, s: .8, mood: t > B(24) + 2 ? 'shock' : 'neutral', armL: 10, armR: 150, elbowR: 40, blink: blink(t, 1), look: Math.sin(t * 2) }));
  for (let i = 0; i < 3; i++) {
    const a = t * 1.1 + i / 3 * TAU, x = 540 + Math.cos(a) * 250, y = 860 + Math.sin(a) * 70;
    card(x, y, 120, 80, [P.mustard, P.sky, P.pink][i], ['কাজ ১', 'কাজ ২', 'কাজ ৩'][i], 28);
  }
  const qp = pop(t, Wd(24, -3), .4);
  if (qp > 0) withT(540, 600, qp, Math.sin(t * 3) * .05, () => txt('?', 0, 0, 200, P.mustard, { stroke: 20 }));
  floor(FLOORY, '#173842', false);
}

// ---------------- BOOKS ----------------
function sBooks(t) {
  const t0 = B(25), tAware = B(26), tEasy = B(27);
  bgFill('#F2E2C4');
  X.save(); X.globalAlpha = .2; for (let i = 0; i < 30; i++) line(0, i * 70, W, i * 70 - 300, 3, P.brown); X.restore();
  // books stack
  const cols = [P.tomato, P.teal, P.mustard, P.plum, P.sky, P.green];
  const tumble = prog(t, Wd(25, -2), Wd(25, -2) + 1.0);
  for (let i = 0; i < 6; i++) {
    const tt = t0 + .15 + i * .2; const p = prog(t, tt, tt + .3); if (p <= 0) continue;
    let y = FLOORY - 60 - i * 110 - (1 - E.in(p)) * 1200; const sq = p >= 1 ? 1 + .12 * Math.exp(-(t - tt - .3) * 10) * Math.sin((t - tt) * 40) : 1;
    let x = 540 + (rnd(i) - .5) * 60, rot = (rnd(i * 4) - .5) * .12;
    if (tumble > 0) { x += tumble * tumble * (i % 2 ? 1 : -1) * (600 + i * 120); y += tumble * tumble * 400 - Math.sin(tumble * Math.PI) * 200; rot += tumble * (i % 2 ? 3 : -3); }
    if (t > tAware + .3) continue;
    withT(x, y, 1, rot, () => { X.scale(1, 1 / sq); rr(-230, -50, 460, 100, 12); fs(cols[i], 7); rr(-210, -36, 40, 72, 6); fs(P.white, 4); rr(200, -42, 20, 84, 4); fs(P.cream, 4); line(-150, -12, 120, -12, 5); line(-150, 14, 60, 14, 5); });
  }
  if (t > t0 + .4 && t < tAware) withT(540, 380, pop(t, t0 + .4, .4), -.06, () => label('মোটা মোটা বই', 0, 0, 72, P.mustard));
  if (tumble > 0 && t < tAware) cross(540, 700, 2.2, prog(t, Wd(25, -2), Wd(25, -2) + .4));
  // awareness glasses
  if (t > tAware - .1) {
    const p = pop(t, tAware - .1, .5);
    X.save(); X.globalAlpha = clamp(p);
    const g = E.back(prog(t, tAware + .2, tAware + .8));
    withT(540, 1360, p, 0, () => person(P2(A, { x: 0, y: 0, s: 1.15, mood: t > tEasy ? 'happy' : 'calm', armR: 150, elbowR: 30, armL: 10, blink: blink(t, 1) })));
    // glasses descending
    withT(540, lerp(300, 1360 - 1.15 * 404 * p, g), p, 0, () => {
      for (const dx of [-34, 34]) { circ(dx, 0, 34); X.save(); X.globalAlpha = .35; X.fillStyle = P.sky; X.fill(); X.restore(); fs(null, 9, P.tomato); }
      line(-4, 0, 4, 0, 8, P.tomato);
    });
    // lens view: other person's heart
    const lv = pop(t, tAware + .9, .5);
    if (lv > 0 && t < tEasy) withT(800, 520, lv, 0, () => { bubble(0, 0, 360, 300, -200, 300, P.white, true); withT(-10, 110, .45, 0, () => person(P2(Bp, { x: 0, y: 0, s: 1, mood: 'happy' }))); heart(90, -70, .6); });
    if (lv > 0 && t < tEasy) withT(270, 520, lv, -.08, () => label('সচেতনতা', 0, 0, 56, P.teal));
    X.restore();
  }
  // tangled → straight line
  if (t > tEasy - .3) {
    const p = E.inout(prog(t, tEasy, tEasy + 1.3)), a = pop(t, tEasy - .3, .3);
    X.save(); X.globalAlpha = clamp(a);
    X.beginPath();
    for (let i = 0; i <= 200; i++) {
      const u = i / 200; const x = 120 + u * 840; const amp = (1 - p);
      const yy = 360 + amp * (Math.sin(u * 37) * 90 + Math.sin(u * 13 + 1) * 60) ;
      const xx = x + amp * Math.cos(u * 41) * 70;
      i ? X.lineTo(xx, yy) : X.moveTo(xx, yy);
    }
    X.lineWidth = 22; X.strokeStyle = P.ink; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke(); X.lineWidth = 11; X.strokeStyle = P.tomato; X.stroke();
    if (p >= 1) { check(990, 360, pop(t, tEasy + 1.3, .3)); label('সহজ!', 540, 250, 60, P.green, 0, pop(t, tEasy + 1.3, .3)); }
    X.restore();
  }
  floor(FLOORY, P.paper3, false);
}

// ---------------- CONTAGION A ----------------
function sContagion(t) {
  const t0 = B(28), t1 = B(29);
  bgFill(P.night);
  // split
  X.save(); X.fillStyle = '#2E2A2A'; X.beginPath(); X.moveTo(540, 0); X.lineTo(W, 0); X.lineTo(W, H); X.lineTo(540, H); X.fill(); X.restore();
  line(540, 0, 540, FLOORY, 6, P.cream);
  const grid = (side) => {
    const ox = side ? 600 : 60, col = side ? '#7F7A7A' : P.mustard;
    for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) {
      const x = ox + 70 + c * 150, y = 420 + r * 175, d = Math.hypot(c - 1, r - 0) ;
      const on = prog(t, t1 + d * .35, t1 + d * .35 + .3);
      withT(x, y, .9 + .1 * pop(t, t1 + d * .35, .3), 0, () => {
        circ(0, 0, 50); fs(on > 0 ? (side ? '#9C9494' : P.mustard) : P.grey, 6);
        const mood = on > 0 ? (side ? 'angry' : 'happy') : 'neutral';
        // simple faces
        if (mood === 'happy') { X.beginPath(); X.arc(-16, -4, 8, Math.PI, 0); X.moveTo(24, -4); X.arc(16, -4, 8, Math.PI, 0); X.lineWidth = 5; X.strokeStyle = P.ink; X.stroke(); X.beginPath(); X.arc(0, 8, 18, .2, Math.PI - .2); X.stroke(); }
        else if (mood === 'angry') { line(-26, -16, -8, -8, 5); line(26, -16, 8, -8, 5); circ(-14, 2, 5); fs(P.ink, 0); circ(14, 2, 5); fs(P.ink, 0); X.beginPath(); X.arc(0, 30, 16, Math.PI + .3, -.3); X.lineWidth = 5; X.strokeStyle = P.ink; X.stroke(); }
        else { circ(-14, -2, 5); fs(P.ink, 0); circ(14, -2, 5); fs(P.ink, 0); line(-12, 18, 12, 18, 5); }
      });
      if (on > 0 && on < 1) { X.save(); X.globalAlpha = 1 - on; circ(x, y, 50 + on * 70); fs(null, 6, col); X.restore(); }
    }
  };
  grid(0); grid(1);
  const p0 = pop(t, t0 - .1, .4);
  withT(540, 230, p0, 0, () => txt('ভালো  vs  খারাপ', 0, 0, 84, P.cream, { stroke: 16 }));
  // virus icons
  for (const [x, c, s] of [[300, P.mustard, 1], [780, '#9C9494', -1]]) {
    const p = pop(t, Wd(29, 3), .4); if (p <= 0) continue;
    withT(x, 1270, p, t * s, () => { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; line(0, 0, Math.cos(a) * 60, Math.sin(a) * 60, 8); circ(Math.cos(a) * 64, Math.sin(a) * 64, 12); fs(c, 5); } circ(0, 0, 44); fs(c, 7); });
  }
  if (t > Wd(29, -1) - .2) withT(540, 1270, pop(t, Wd(29, -1) - .2, .4), -.05, () => label('সংক্রামক!', 0, 0, 62, P.tomato));
  floor(FLOORY + 80, '#14182F', false);
}

// ---------------- CONTAGION B (relay) ----------------
function sRelay(t) {
  const t0 = B(30), tSpread = B(32);
  bgFill('#F6E7CF');
  // ripple world dots (houses lighting up) behind
  const sp = prog(t, tSpread - .2, BE(32) + 1);
  for (let r = 0; r < 14; r++) for (let c = 0; c < 9; c++) {
    const x = 70 + c * 118 + (r % 2) * 59, y = 100 + r * 66; const d = Math.hypot(x - 540, y - 700) / 900;
    const on = sp > d ? 1 : 0;
    X.save(); X.globalAlpha = .25 + on * .75; withT(x, y, .45 + on * .1, 0, () => { poly([[-40, 0], [0, -36], [40, 0], [40, 40], [-40, 40]]); fs(on ? P.mustard : '#E0CDAE', 5); if (on) { rr(-10, 8, 20, 22, 3); fs(P.tomato, 3); } }); X.restore();
  }
  // row of 5 people on a diagonal walkway
  const ppl = [A, Bp, Cp, Dp, P2(Bp, { shirt: P.plum, hairStyle: 'short', seed: 88, skin: P.skin3 })];
  const pos = [[150, 1330], [360, 1300], [560, 1330], [760, 1300], [960, 1330]];
  // heart traveling
  const hopDur = .62, tStart = t0 + .4;
  const k = (t - tStart) / hopDur;
  ppl.forEach((o, i) => {
    const lit = k > i;
    person(P2(o, { x: pos[i][0], y: pos[i][1], s: .62, mood: lit ? 'happy' : 'neutral', armR: lit && k < i + 1.3 ? 120 : 10, elbowR: 20, blink: blink(t, i), flip: i % 2 === 1 }));
    if (lit) { X.save(); X.globalAlpha = .35 * clamp(k - i); circ(pos[i][0], pos[i][1] - 200, 160); X.fillStyle = P.mustard; X.globalCompositeOperation = 'multiply'; X.fill(); X.restore(); }
  });
  if (k > 0 && k < ppl.length) {
    const i = Math.floor(k), f = k - i, a = pos[i], b = pos[Math.min(i + 1, ppl.length - 1)];
    const x = lerp(a[0], b[0], E.inout(f)), y = lerp(a[1], b[1], f) - 330 - Math.sin(f * Math.PI) * 140;
    heart(x, y, 1.1 + .1 * Math.sin(t * 12));
  }
  if (t > t0) withT(540, 460, pop(t, t0, .4), -.04, () => label('একটু ছাড় ➜ আরেকটু ছাড়', 0, 0, 52, P.white));
  if (t > tSpread) withT(540, 600, pop(t, tSpread, .4), .03, () => label('ছড়িয়ে পড়ে!', 0, 0, 74, P.mustard));
  floor(FLOORY, P.paper3, false);
}

// ---------------- CROWD ----------------
function sCrowd(t) {
  const t0 = B(33), tUs = B(34);
  bgFill('#EBD9BC');
  const spot = E.inout(prog(t, tUs - .2, tUs + .9));
  const rows = 6;
  let aPos = null;
  for (let r = 0; r < rows; r++) {
    const s = .35 + r * .085, y = 620 + r * 140, n = Math.ceil(W / (180 * s)) + 1;
    for (let i = 0; i < n; i++) {
      const x = (i + (r % 2) * .5) * 180 * s * 1.05 - 40, seed = r * 31 + i;
      const isA = r === rows - 2 && i === Math.floor(n / 2);
      const pal = [P.teal, P.tomato, P.sky, P.pink, P.green, P.plum, P.brown];
      const o = isA ? A : { shirt: pal[Math.floor(rnd(seed) * 7)], skin: [P.skin1, P.skin2, P.skin3][Math.floor(rnd(seed * 3) * 3)], hair: P.ink, hairStyle: ['short', 'puff', 'long', 'cap', 'bald'][Math.floor(rnd(seed * 5) * 5)], seed };
      const bob = Math.sin(t * 5 + seed) * 6;
      const sign = !isA && rnd(seed * 9) > .78 && r < rows - 1;
      if (isA) aPos = [x, y + 300 * s];
      person(P2(o, { x, y: y + 300 * s + bob, s, mood: isA && spot > .8 ? 'shock' : (rnd(seed) > .5 ? 'angry' : 'neutral'), armR: sign ? 170 : 8, elbowR: 0, blink: blink(t, seed), look: Math.sin(t + seed) }));
      if (sign) withT(x + 60 * s, y + 300 * s - 650 * s + bob, s, Math.sin(t * 3 + seed) * .1, () => { line(0, 0, 0, 200, 14, P.brown); rr(-150, -90, 300, 130, 12); fs(P.white, 9); txt('বদলাও!', 0, -25, 64, P.tomato); });
    }
  }
  if (t < tUs + .3) withT(540, 300, pop(t, t0, .4), -.04, () => label('মানুষজন একটু বদলালে…', 0, 0, 58, P.mustard));
  // spotlight
  if (spot > 0 && aPos) {
    const [ax, ay] = aPos; const sx = lerp(100, ax, spot), sy = ay - 170;
    X.save(); X.fillStyle = `rgba(20,22,35,${.72 * clamp(spot * 1.5)})`; X.beginPath(); X.rect(-50, -50, W + 100, H + 100); X.ellipse(sx, sy, 140, 230, 0, 0, TAU, true); X.fill('evenodd'); X.restore();
    X.save(); X.globalAlpha = .18 * spot; X.beginPath(); X.moveTo(sx - 60, -50); X.lineTo(sx + 60, -50); X.lineTo(sx + 140, sy); X.lineTo(sx - 140, sy); X.fillStyle = P.cream; X.fill(); X.restore();
    const lp = pop(t, tUs + .9, .4);
    if (lp > 0) { arrow(ax + 260, ay - 600, ax + 70, ay - 420, P.mustard, 14, lp); withT(ax + 230, ay - 680, lp, .06, () => label('আমরাও!', 0, 0, 64, P.mustard)); }
  }
  floor(FLOORY + 120, '#C9B28C', false);
}

// ---------------- SKY ----------------
function sSky(t) {
  const t0 = C0(35), t1 = B(36), t2 = B(37);
  const dawn = E.inout(prog(t, t1, t2 + 1.4));
  const g = X.createLinearGradient(0, 0, 0, FLOORY);
  g.addColorStop(0, `rgb(${lerp(27, 120, dawn)},${lerp(33, 160, dawn)},${lerp(64, 210, dawn)})`);
  g.addColorStop(1, `rgb(${lerp(60, 247, dawn)},${lerp(60, 190, dawn)},${lerp(110, 120, dawn)})`);
  X.fillStyle = g; X.fillRect(-50, -50, W + 100, H + 100);
  stars(t, 70, 11, [0, 0, W, 1100], 1 - dawn);
  // crescent moon
  X.save(); X.globalAlpha = 1 - dawn * .7; withT(800, 330, 1, -.3, () => { circ(0, 0, 90); X.fillStyle = P.cream; X.fill(); X.globalCompositeOperation = 'destination-out'; circ(40, -20, 82); X.fill(); }); X.restore();
  // sun rising
  const sun = E.out(prog(t, t2 - .3, t2 + 1.5));
  if (sun > 0) { X.save(); X.globalAlpha = .4 * sun; for (let i = 0; i < 16; i++) { const a = Math.PI + i / 15 * Math.PI; line(540 + Math.cos(a) * 260, 1100 - sun * 220 + Math.sin(a) * 260, 540 + Math.cos(a) * 520, 1100 - sun * 220 + Math.sin(a) * 520, 18, P.mustard); } X.restore(); circ(540, 1100 - sun * 220, 200); fs(P.mustard, 0); }
  // houses silhouettes
  for (let i = 0; i < 9; i++) {
    const x = i * 130 - 20, h = 160 + rnd(i * 5) * 160;
    withT(x, FLOORY, 1, 0, () => {
      poly([[0, 0], [0, -h], [60, -h - 60], [120, -h], [120, 0]]); fs(lerp(0, 1, dawn) > .5 ? '#5A4A6A' : '#252A4E', 6);
      for (let k = 0; k < 2; k++) {
        const wt = t1 + rnd(i * 7 + k) * (t2 - t1 + 1.5), on = t > wt;
        rr(22 + k * 46, -h + 50, 30, 40, 4); fs(on ? '#FFD86B' : '#3A3F6B', 4);
        if (on) { X.save(); X.globalAlpha = .3 * pop(t, wt, .4); circ(37 + k * 46, -h + 70, 50); X.fillStyle = P.mustard; X.fill(); X.restore(); }
      }
    });
  }
  // a heart rising
  const hp = prog(t, t2, t2 + 2);
  if (hp > 0) heart(540, lerp(1050, 520, E.out(hp)), lerp(.5, 1.6, E.out(hp)), P.tomato);
  if (t > t1) for (let i = 0; i < 5; i++) sparkle(150 + i * 200, 600 + Math.sin(t + i) * 60, 18 * pop(t, t1 + i * .3, .3), P.cream, t + i);
  floor(FLOORY, '#2A2440', false);
}

// ---------------- RECAP ----------------
function sRecap(t) {
  const t0 = B(38), t1 = B(39), t2 = B(40);
  bgFill('#DCEBE6');
  const shrink = E.inout(prog(t, t1 - .1, t1 + .6));
  // two panels
  const panels = [[540, 470, 'অফিস', P.sky, () => { wallClock(-200, -60, 70, t, 1); rr(-80, 40, 260, 26, 8); fs(P.brown, 6); withT(260, 220, .5, 0, () => person(P2(Bp, { x: 0, y: 0, mood: 'sad', flip: true, s: 1 }))); withT(20, 150, .45, 0, () => person(P2(A, { x: 0, y: 0, s: 1, seated: true, mood: 'neutral' }))); }],
  [540, 1010, 'মুদির দোকান', P.pink, () => { for (let i = 0; i < 6; i++) { X.beginPath(); X.moveTo(-330 + i * 110, -170); X.lineTo(-220 + i * 110, -170); X.lineTo(-220 + i * 110, -110); X.arc(-275 + i * 110, -110, 55, 0, Math.PI); X.closePath(); fs(i % 2 ? P.white : P.tomato, 5); } rr(-300, 40, 600, 30, 8); fs(P.brown, 6); milk(160, 0, .9); withT(-120, 230, .45, 0, () => person(P2(A, { x: 0, y: 0, s: 1, mood: 'happy' }))); withT(80, 230, .45, 0, () => person(P2(Bp, { x: 0, y: 0, s: 1, mood: 'happy', flip: true }))); }]];
  panels.forEach(([x, y, lab, c, draw], i) => {
    const p = pop(t, t0 + i * .5 - .1, .45); if (p <= 0) return;
    const sc = p * lerp(1, .5, shrink), px = lerp(x, i ? 800 : 280, shrink), py = lerp(y, i ? 400 : 330, shrink);
    withT(px, py, sc, (i ? .02 : -.02), () => {
      rr(-440 + 12, -230 + 14, 880, 460, 34); X.fillStyle = P.ink; X.fill();
      rr(-440, -230, 880, 460, 34); fs(c, 8);
      X.save(); rr(-440, -230, 880, 460, 34); X.clip(); draw(); X.restore();
      label(lab, -250, -230, 48, P.white);
    });
  });
  if (shrink > 0) {
    // thought cloud with hourglass
    const p = pop(t, t1, .5);
    withT(540, 950, p, 0, () => { bubble(0, 0, 760, 600, -10, 520, P.white, true); });
    const drain = E.inout(prog(t, t2 + .3, t2 + 2.2));
    withT(540, 930, p * lerp(1, .8, drain), 0, () => hourglass(0, 0, 1, lerp(.12, 1, drain), P.tomato, t));
    const mins = Math.round(lerp(120, 0, drain));
    const lab = mins >= 60 ? (mins === 120 ? '২ ঘণ্টা' : '১ ঘণ্টা+') : (mins > 0 ? toBn(mins) + ' মিনিট' : '০ অপেক্ষা ✓');
    if (t > t2) withT(540, 1200, pop(t, t2, .3), 0, () => label(lab, 0, 0, 56, mins > 0 ? P.mustard : P.green));
    // helping hand
    if (t > t2) { const hp = E.out(prog(t, t2, t2 + .6)); withT(lerp(1200, 790, hp), 900, 1, -.5, () => { rr(-200, -36, 220, 72, 30); fs(P.mustard, 7); circ(40, 0, 42); fs(P.skin1, 7); }); }
  }
  floor(FLOORY + 120, '#B7D3CA', false);
}
function toBn(n) { return String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]); }

// ---------------- FINALE ----------------
function sFinale(t) {
  const t0 = C0(41), t1 = B(42), tEnd = B(43), tEndE = BE(43);
  bgFill(P.night);
  stars(t, 50, 21, [0, 0, W, 700], .8);
  // city grid of windows
  const ripple = prog(t, tEnd - .2, tEnd + 2.4);
  const bx = [[0, 520, 180], [170, 360, 160], [320, 600, 200], [510, 420, 150], [650, 300, 210], [850, 520, 240]];
  bx.forEach(([x, top, w], bi) => {
    rr(x, top, w, FLOORY - top, 6); fs('#262C55', 6);
    for (let yy = top + 30; yy < FLOORY - 40; yy += 70) for (let xx = x + 22; xx < x + w - 30; xx += 52) {
      const d = Math.hypot(xx - 540, yy - 1200) / 1300;
      const flick = t < t1 ? (rnd(Math.floor(xx * 3 + yy + Math.floor(t * 3))) > .7) : false;
      const on = ripple > d || flick;
      X.fillStyle = on ? (ripple > d ? ['#FFD86B', '#FFB65C', '#FFE9A8'][Math.floor(rnd(xx + yy) * 3)] : '#77724F') : '#363D72';
      X.fillRect(xx, yy, 28, 38);
    }
  });
  // glow ripple rings
  if (ripple > 0 && ripple < 1) for (let i = 0; i < 3; i++) { const q = clamp(ripple * 1.2 - i * .12); X.save(); X.globalAlpha = (1 - q) * .6; circ(540, 1200, q * 1500); fs(null, 14, P.mustard); X.restore(); }
  // A holding a glowing heart
  const lift = E.back(prog(t, t1, t1 + .7));
  const glow = .3 + .7 * lift + .3 * ripple;
  X.save(); X.globalAlpha = .35 * glow; const rg = X.createRadialGradient(540, 980, 10, 540, 980, 420); rg.addColorStop(0, P.mustard); rg.addColorStop(1, 'rgba(244,182,63,0)'); X.fillStyle = rg; X.fillRect(0, 500, W, 1000); X.restore();
  person(P2(A, { x: 540, y: 1460, s: .9, mood: t > t1 ? 'happy' : 'calm', armL: lerp(30, 150, lift), elbowL: lerp(80, 20, lift), armR: lerp(30, 150, lift), elbowR: lerp(80, 20, lift), blink: blink(t, 1) }));
  heart(540, lerp(1120, 900, lift), lerp(.7, 1.1, lift) + .05 * Math.sin(t * 8), P.tomato);
  floor(FLOORY + 130, '#14182F', false);
  // end title
  const tt = tEndE + .15;
  const tp = prog(t, tt, tt + .6);
  if (tp > 0) {
    X.save(); X.globalAlpha = .82 * tp; X.fillStyle = P.night; X.fillRect(0, 0, W, H); X.restore();
    withT(540, 760, E.back(tp), 0, () => {
      txt('পরিবর্তনটা না হয়', 0, -140, 92, P.cream, { stroke: 18 });
      txt('আপনার মাধ্যমেই', 0, 0, 112, P.mustard, { stroke: 20 });
      txt('শুরু হোক।', 0, 140, 92, P.cream, { stroke: 18 });
    });
    heart(540, 1080, .9 * pop(t, tt + .4, .5), P.tomato);
    withT(540, 1250, pop(t, tt + .8, .5), 0, () => txt('খেয়াল করেছেন?', 0, 0, 56, P.sky, { stroke: 12 }));
  }
}

const WORLDS = [
  { names: ['hook'], fn: sHook }, { names: ['hook2'], fn: sEye },
  { names: ['shop', 'shop2', 'ego', 'kind', 'kind2'], fn: sShop },
  { names: ['office', 'chain', 'deadline'], fn: sOffice },
  { names: ['insight'], fn: sInsight }, { names: ['waiting'], fn: sWaiting }, { names: ['books'], fn: sBooks },
  { names: ['contagion'], fn: sContagion }, { names: ['contagion2'], fn: sRelay }, { names: ['crowd'], fn: sCrowd },
  { names: ['sky'], fn: sSky }, { names: ['recap'], fn: sRecap }, { names: ['finale', 'end'], fn: sFinale },
];
