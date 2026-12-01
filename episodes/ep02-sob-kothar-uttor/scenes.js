// ===== Episode 2: "সব কথার উত্তর দেওয়াটা জরুরি না" =====
const CAPS = TL.captions;
const B = i => CAPS[i].s0, BE = i => CAPS[i].s1, C0 = i => CAPS[i].t0;
const Wd = (i, k) => { const w = CAPS[i].w; if (!w.length) return CAPS[i].s0; return w[Math.max(0, Math.min(w.length - 1, k < 0 ? w.length + k : k))][0]; };
const FLOORY = 1330;
CAPS[29].noCap = true;

const A = { shirt: P.mustard, skin: P.skin1, hair: P.ink, pants: '#34406A', seed: 11, hairStyle: 'short' };
const K = { shirt: P.sky, skin: P.skin3, hair: '#3A2A20', pants: P.ink, seed: 61, hairStyle: 'short', glasses: P.white, tie: P.tomato };
const RUDE = { shirt: '#8C8794', skin: P.skin2, hair: P.ink, pants: P.ink, seed: 71, hairStyle: 'cap' };
const blink = (t, seed) => ((t + seed * .37) % 3.7) < .12;
const P2 = (base, extra) => Object.assign({}, base, extra);

function angryBubble(x, y, s, t, txtS = '!?#@') {
  withT(x, y, s, Math.sin(t * 20) * .04, () => {
    X.beginPath(); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU, r = i % 2 ? 120 : 150; X.lineTo(Math.cos(a) * r * 1.3, Math.sin(a) * r * .8); } X.closePath(); fs(P.tomato, 8);
    txt(txtS, 0, 6, 70, P.white, { stroke: 12 });
  });
}
function steam(x, y, t, a = 1) { for (let i = 0; i < 3; i++) { const q = ((t * 1.4 + i / 3) % 1); X.save(); X.globalAlpha = (1 - q) * .8 * a; circ(x - 40 + i * 40, y - q * 160, 18 + q * 24); fs(P.white, 5); X.restore(); } }
function car(x, y, s, c) { withT(x, y, s, 0, () => { rr(-70, -40, 140, 50, 16); fs(c, 6); rr(-40, -72, 80, 40, 12); fs(c, 6); rr(-30, -64, 60, 24, 6); fs(P.sky, 4); circ(-40, 12, 18); fs(P.ink, 0); circ(40, 12, 18); fs(P.ink, 0); }); }
function balloon(x, y, s, c, draw, sx, sy) {
  X.beginPath(); X.moveTo(x, y + 90 * s); X.quadraticCurveTo(x + 20, (y + sy) / 2 + 40, sx, sy); X.lineWidth = 4; X.strokeStyle = P.ink; X.stroke();
  withT(x, y, s, Math.sin(x * .01 + BOIL * .2) * .05, () => { ell(0, 0, 80, 92); fs(c, 7); poly([[0, 88], [-14, 108], [14, 108]]); fs(c, 5); X.save(); X.globalAlpha = .5; ell(-30, -36, 14, 24, .4); X.fillStyle = P.white; X.fill(); X.restore(); draw(); });
}

// ---------------- HOOK ----------------
function sHook(t) {
  bgFill(P.night); stars(t, 40, 3, [0, 0, W, 1300], .5);
  const t0 = B(0);
  // swarm of chat bubbles around A
  for (let i = 0; i < 10; i++) {
    const p = pop(t, t0 - .2 + i * .08, .35); if (p <= 0) continue;
    const a = i / 10 * TAU + t * .4, r = 330 + Math.sin(t * 2 + i) * 20, x = 540 + Math.cos(a) * r, y = 860 + Math.sin(a) * r * .8;
    withT(x, y, p * .8, Math.sin(t + i) * .1, () => { bubble(0, 0, 170, 100, 0, 80, [P.white, P.pink, P.sky, P.mustard][i % 4]); for (let k = 0; k < 3; k++) { circ(-40 + k * 40, 0, 10); fs(P.ink, 0); } });
  }
  person(P2(A, { x: 540, y: 1180, s: .8, mood: t > Wd(0, -2) ? 'calm' : 'shock', blink: blink(t, 1), look: Math.sin(t * 3) }));
  // reply button
  const rp = pop(t, Wd(0, 1) - .1, .4);
  if (rp > 0) withT(540, 330, rp, -.04, () => {
    rr(-230 + 10, -80 + 12, 460, 160, 80); X.fillStyle = P.ink; X.fill(); rr(-230, -80, 460, 160, 80); fs(P.teal, 8);
    X.beginPath(); X.moveTo(-130, -10); X.lineTo(-170, 20); X.lineTo(-130, 50); X.moveTo(-170, 20); X.quadraticCurveTo(-60, 10, -80, -40); X.lineWidth = 14; X.strokeStyle = P.white; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke();
    txt('উত্তর', 60, 8, 76, P.white, { stroke: 10 });
  });
  if (t > Wd(0, -2) - .1) cross(540, 330, 1.6, prog(t, Wd(0, -2) - .1, Wd(0, -2) + .3));
  X.fillStyle = P.night2; X.fillRect(0, FLOORY, W, H);
}

// ---------------- EYE ----------------
function sEye(t) {
  const t0 = B(1);
  sunburst(540, 820, P.mustard, '#F7C65E', 28, t * .2);
  const open = E.out(prog(t, C0(1) - .2, C0(1) + .25)) * (1 - .9 * (((t - t0) % 2.4) > 2.25 ? 1 : 0));
  withT(540, 800, .9 + .1 * pop(t, C0(1) - .2, .5), 0, () => {
    X.beginPath(); X.moveTo(-330, 0); X.quadraticCurveTo(0, -300 * open, 330, 0); X.quadraticCurveTo(0, 300 * open, -330, 0); X.closePath();
    X.save(); fs(P.white, 12); X.clip();
    const lx = Math.sin(t * 2.3) * 90 + Math.sin(t * 5.1) * 20, ly = Math.cos(t * 1.7) * 30;
    circ(lx, ly, 120); fs(P.teal, 10); circ(lx, ly, 58); fs(P.ink, 0); circ(lx + 30, ly - 34, 22); fs(P.white, 0); X.restore();
    X.beginPath(); X.moveTo(-330, 0); X.quadraticCurveTo(0, -300 * open, 330, 0); X.quadraticCurveTo(0, 300 * open, -330, 0); X.closePath(); fs(null, 12);
    for (let i = 0; i < 7; i++) { const u = (i + 1) / 8, x = lerp(-300, 300, u), y = -Math.sin(u * Math.PI) * 150 * open; line(x, y, x * 1.15, y - 70 * open - 10, 10); }
  });
  for (let i = 0; i < 6; i++) { const p = pop(t, t0 + .2 + i * .22, .4); if (p <= 0) continue; const a = i / 6 * TAU + .4; withT(540 + Math.cos(a) * 420, 800 + Math.sin(a) * 380, p, Math.sin(t * 3 + i) * .2, () => i % 2 ? txt('?', 0, 0, 120, P.tomato, { stroke: 16 }) : sparkle(0, 0, 44, P.white, t)); }
  floor(FLOORY, P.tomato, false);
}

// ---------------- SNOWBALL ----------------
function sSpark(t) {
  const t0 = B(2), t1 = Wd(2, 6), tEnd = BE(2);
  bgFill('#CFE6F0');
  // mountain slope
  X.beginPath(); X.moveTo(-50, 420); X.lineTo(1130, 1300); X.lineTo(1130, H); X.lineTo(-50, H); X.closePath(); fs(P.white, 8);
  X.save(); X.globalAlpha = .3; for (let i = 0; i < 12; i++) line(rnd(i) * 900, 700 + rnd(i * 3) * 900, rnd(i) * 900 + 60, 700 + rnd(i * 3) * 900, 5, P.sky); X.restore();
  const p = E.in(prog(t, t0 + .3, tEnd - .1));
  const u = p; const x = lerp(60, 900, u), y = 380 + 0 + (u * u) * 600 + u * 260 + 0; const r = lerp(48, 220, Math.pow(u, 1.4));
  const pathY = (xx) => 420 + (xx + 50) * .7458;
  const by = pathY(x) - r * 1.25 + 6;
  withT(x, by, 1, u * 30, () => { circ(0, 0, r); fs(u > .55 ? '#B9C4D6' : P.white, 8); for (let i = 0; i < 6; i++) { circ(Math.cos(i) * r * .6, Math.sin(i * 2) * r * .5, r * .12); fs(P.paper2, 4); } });
  // label on ball
  const lab = u < .5 ? 'ছোট্ট কথা' : 'বড় ঝামেলা';
  withT(x, by - r - 70, lerp(.9, 1.2, u), 0, () => label(lab, 0, 0, 50, u < .5 ? P.mustard : P.tomato));
  // A watching, shocked, at bottom left
  person(P2(A, { x: 210, y: 1400, s: .8, mood: u > .5 ? 'shock' : 'neutral', blink: blink(t, 1), look: 1, sweat: u > .6 }));
  // crash
  if (t > tEnd - .1) {
    const c = prog(t, tEnd - .1, tEnd + .6);
    X.save(); X.globalAlpha = 1 - c; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; circ(900 + Math.cos(a) * c * 300, 1100 + Math.sin(a) * c * 200, 40 * (1 - c) + 10); fs(P.white, 5); } X.restore();
  }
  // storm cloud forming
  if (u > .45) { const sp = E.out(prog(t, lerp(t0, tEnd, .55), tEnd)); withT(760, 350, sp, 0, () => { for (const [dx, dy, rr2] of [[-120, 10, 90], [0, -40, 120], [130, 0, 95], [0, 40, 90]]) { circ(dx, dy, rr2); fs('#6E7391', 7); } if (BOIL % 6 < 2) { poly([[0, 80], [-40, 200], [0, 190], [-30, 320], [60, 160], [10, 170], [40, 80]]); fs(P.mustard, 6); } }); }
  floor(FLOORY + 200, '#E9F2F5', false);
}

// ---------------- OFFICE (office, anger, tempt) ----------------
function officeRoom(t) {
  bgFill('#E6E0EE');
  X.save(); X.globalAlpha = .15; for (let x = 0; x < W; x += 110) line(x, 0, x, FLOORY, 4, P.plum); X.restore();
  // door
  rr(40, 520, 250, 810, 8); fs('#B88457', 8); circ(250, 930, 14); fs(P.mustard, 5); rr(70, 560, 190, 300, 6); fs(null, 5);
  wallClock(560, 330, 95, 9.3 + t * .02, 1);
  // desk of K
  rr(580, 1040, 470, 40, 10); fs(P.brown, 7); rr(610, 1080, 26, 250, 4); fs(P.brown2, 6); rr(990, 1080, 26, 250, 4); fs(P.brown2, 6);
  rr(840, 870, 190, 150, 12); fs(P.ink, 0); rr(852, 882, 166, 120, 8); fs('#4D5D8A', 0); rr(910, 1020, 50, 22, 4); fs(P.grey, 5);
  withT(700, 1040, 1, 0, () => { rr(-26, -60, 52, 60, 8); fs(P.white, 6); X.save(); X.globalAlpha = .6; for (let i = 0; i < 2; i++) { const q = (t * .8 + i * .5) % 1; circ(-8 + i * 16, -80 - q * 60, 8 + q * 6); fs(null, 4); } X.restore(); });
}
function sOffice(t) {
  const tIn = B(3), tK = B(4), tLate = B(5), tHead = B(6), tTempt = B(9), tThen = B(10);
  // camera: zoom on A's head during anger
  const z = E.inout(prog(t, tHead - .2, tHead + .5)) * (1 - E.inout(prog(t, tTempt + .2, tTempt + .8)));
  const freeze = t > tThen - .05;
  X.save(); X.translate(540, 900); X.scale(1 + .3 * z, 1 + .3 * z); X.translate(-lerp(540, 420, z), -900);
  officeRoom(t);
  const late = t > tLate - .2;
  // K seated, turning to speak
  person(P2(K, { x: 820, y: 1300, s: .95, seated: true, flip: true, mood: late && t < tHead ? 'talk' : (t > tHead ? 'neutral' : 'calm'), armL: 40, elbowL: -80, armR: late && t < tHead + .5 ? 140 : 40, elbowR: late ? 20 : -80, blink: blink(t, 4), look: -.6 }));
  rr(580, 1040, 470, 40, 10); fs(P.brown, 7);
  // A rushing in
  const ain = E.out(prog(t, tIn - .2, tIn + 1.4));
  const ax = lerp(170, 430, ain);
  let mood = 'shock';
  if (t > tLate + .4) mood = 'sad'; if (t > tHead) mood = 'angry'; if (t > tTempt) mood = 'talk';
  if (freeze) mood = 'shock';
  person(P2(A, { x: ax, y: 1400, s: 1, mood, walk: ain < 1 ? t * 14 : undefined, armR: 30, elbowR: 70, armL: 12, blink: blink(t, 1), look: .7, sweat: t < tLate + 1, hold: () => { rr(-30, -10, 80, 70, 10); fs(P.brown2, 6); } }));
  // hurry lines + mini clock
  if (ain < 1 && ain > 0) speedLines(ax - 200, 1100, 6, 40, P.ink, .25);
  if (t > tIn + .4 && t < tHead) withT(ax - 20, 820, pop(t, tIn + .4, .3), 0, () => { stopwatch(0, 0, 60, (t * .7) % 1); });
  // K's speech bubble
  if (late && t < tHead + .3) withT(780, 700, pop(t, tLate - .2, .4), 0, () => { bubble(0, 0, 360, 180, 60, 150, P.white); txt('আজকেও লেট?', 0, 4, 54, P.ink); });
  X.restore();
  // anger: head heats up, red tint, thought retort
  if (t > tHead - .1) {
    const h = prog(t, tHead, BE(8));
    X.save(); X.globalCompositeOperation = 'multiply'; X.globalAlpha = .35 * h * (freeze ? .3 : 1); X.fillStyle = P.tomato; X.fillRect(0, 0, W, H); X.restore();
    if (!freeze) steam(420, 720, t, h);
    // thermometer
    withT(940, 640, pop(t, tHead, .4), 0, () => { rr(-30, -260, 60, 380, 30); fs(P.white, 7); circ(0, 150, 56); fs(P.tomato, 7); X.save(); rr(-16, -240 + 340 * (1 - h), 32, 340 * h + 20, 16); X.fillStyle = P.tomato; X.fill(); X.restore(); });
    if (t > B(7) - .2 && t < tTempt + .2) angryBubble(470, 380, pop(t, B(7) - .2, .3), t);
  }
  // tempt: mouth fire about to blurt
  if (t > tTempt && !freeze) {
    const p = pop(t, tTempt + .3, .3);
    withT(560, 700, p, 0, () => { for (let i = 0; i < 5; i++) { const q = (t * 3 + i / 5) % 1; X.save(); X.globalAlpha = 1 - q; circ(q * 220, Math.sin(q * 9 + i) * 40, 30 * (1 - q) + 10); fs(i % 2 ? P.mustard : P.tomato, 4); X.restore(); } });
  }
  // freeze-frame: "তারপর?"
  if (freeze) {
    const f = prog(t, tThen - .05, tThen + .2);
    X.save(); X.globalAlpha = .55 * f; X.fillStyle = '#20263A'; X.fillRect(0, 0, W, H); X.restore();
    for (let i = 0; i < 4; i++) { X.save(); X.globalAlpha = f * .6; rr(40 + i * 0, 60 + i * 0, W - 80, FLOORY - 80, 30); fs(null, 6, P.cream); X.restore(); break; }
    withT(540, 560, pop(t, tThen, .35), -.05, () => txt('তারপর?', 0, 0, 170, P.mustard, { stroke: 24 }));
  }
  floor(FLOORY, '#B9AFC8');
}

// ---------------- VOLLEY ----------------
function sVolley(t) {
  const t0 = B(11), tRuin = Wd(11, -6);
  const ruin = E.inout(prog(t, tRuin - .2, tRuin + .8));
  const sky = X.createLinearGradient(0, 0, 0, FLOORY);
  sky.addColorStop(0, `rgb(${lerp(255, 80, ruin)},${lerp(200, 85, ruin)},${lerp(120, 110, ruin)})`); sky.addColorStop(1, `rgb(${lerp(255, 120, ruin)},${lerp(230, 120, ruin)},${lerp(190, 140, ruin)})`);
  X.fillStyle = sky; X.fillRect(-50, -50, W + 100, H + 100);
  // sun gets covered
  withT(540, 330, 1, t * .2, () => { circ(0, 0, 130); fs(P.mustard, 8); if (ruin > 0) { X.save(); X.globalAlpha = ruin; line(-80, -60, 10, 0, 10); line(10, 0, -20, 60, 10); line(10, 0, 90, 20, 10); X.restore(); } });
  if (ruin > 0) for (const [dx, dy, r] of [[-260, -10, 120], [-100, -50, 150], [80, -20, 140], [250, -40, 130], [0, 40, 130]]) { withT(540 + dx * ruin, 330 + dy - 200 * (1 - ruin), 1, 0, () => { circ(0, 0, r); fs('#5E6382', 7); }); }
  if (ruin > .6 && BOIL % 7 < 2) { poly([[520, 420], [470, 560], [520, 550], [480, 700], [600, 520], [540, 530], [580, 420]]); fs(P.mustard, 6); }
  // two people facing, getting angrier
  const heat = prog(t, t0, tRuin);
  person(P2(A, { x: 200, y: 1400, s: .95, mood: 'angry', armR: 90 + Math.sin(t * 9) * 25, elbowR: -30, blink: blink(t, 1), look: .8 }));
  person(P2(K, { x: 880, y: 1400, s: .95, flip: true, mood: 'angry', seated: false, armR: 90 + Math.cos(t * 9) * 25, elbowR: -30, blink: blink(t, 4), look: .8 }));
  steam(200, 900, t, heat); steam(880, 900, t, heat);
  // volleying word-balls, speed increases
  const speed = lerp(1.2, 3.2, heat), ph = (t - t0) * speed;
  const n = Math.floor(ph), f = ph - n;
  if (t > t0 - .2) {
    const fromA = n % 2 === 0, x1 = fromA ? 300 : 780, x2 = fromA ? 780 : 300;
    const x = lerp(x1, x2, f), y = 900 - Math.sin(f * Math.PI) * 330;
    const sz = .6 + Math.min(n, 8) * .07;
    angryBubble(x, y, sz * .7, t, ['লেট?', 'তো?', '!!', 'আপনি?', '#@!', '!?!'][n % 6]);
  }
  // score board
  withT(540, 1200, pop(t, t0 + .3, .4), 0, () => { rr(-170, -55, 340, 110, 20); fs(P.ink, 0); txt(toBn(Math.min(n, 9)) + ' : ' + toBn(Math.max(0, Math.min(n - 1, 9))), 0, 6, 64, P.mustard); });
  if (t > tRuin) stamp(540, 640, 'দিন নষ্ট!', t, tRuin + .3, P.tomato, 110);
  floor(FLOORY, '#9F98A8', false);
}
function toBn(n) { return String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]); }

// ---------------- SMILE ----------------
function sSmile(t) {
  const t0 = B(12), tAre = B(13), tJam = B(14), tEnd = B(15);
  officeRoom(t);
  // warm light
  X.save(); X.globalAlpha = .25; const g = X.createRadialGradient(400, 600, 50, 400, 600, 900); g.addColorStop(0, P.mustard); g.addColorStop(1, 'rgba(244,182,63,0)'); X.fillStyle = g; X.fillRect(0, 0, W, H); X.restore();
  const kLaugh = t > tJam + .6;
  person(P2(K, { x: 820, y: 1300, s: .95, seated: true, flip: true, mood: kLaugh ? 'happy' : 'neutral', armL: 40, elbowL: -80, armR: kLaugh ? 150 + Math.sin(t * 14) * 10 : 40, elbowR: kLaugh ? 30 : -80, blink: blink(t, 4), look: -.6 }));
  rr(580, 1040, 470, 40, 10); fs(P.brown, 7);
  person(P2(A, { x: 400, y: 1400, s: 1, mood: t > tAre - .1 && t < tEnd ? 'talk' : 'happy', armR: 160, elbowR: 60, armL: 12, blink: blink(t, 1), look: .7 }));
  // rewind sparkle at start
  for (let i = 0; i < 6; i++) sparkle(300 + i * 90, 650 + Math.sin(t * 2 + i) * 40, 20 * pop(t, t0 + i * .1, .3) * (t < tAre ? 1 : 0), P.mustard, t);
  // bubble with traffic jam
  if (t > tAre - .1 && t < tEnd + .05) withT(560, 560, pop(t, tAre - .1, .4), 0, () => {
    bubble(0, 0, 640, 360, -160, 260, P.white);
    if (t > tJam - .1) { const jp = prog(t, tJam - .1, tJam + .6); X.save(); rr(-300, -160, 600, 320, 40); X.clip(); X.fillStyle = '#C9C9D1'; X.fillRect(-300, 20, 600, 120); for (let i = 0; i < 5; i++) car(-250 + i * 125 + Math.sin(t * 8 + i) * 3, 90 - (i % 2) * 70, .7 * clamp(jp * 5 - i), [P.tomato, P.teal, P.mustard, P.sky, P.pink][i]); X.restore(); txt('জ্যাম!', 0, -110, 60, P.tomato, { stroke: 10 }); }
    else txt('আরে ভাই…', 0, 0, 72, P.ink);
  });
  if (kLaugh && t < tEnd + 2) for (let i = 0; i < 3; i++) { const q = (t * 1.2 + i / 3) % 1; X.save(); X.globalAlpha = 1 - q; txt('হা', 900 + i * 40, 800 - q * 140, 44 + q * 20, P.tomato, { stroke: 8 }); X.restore(); }
  if (t > tEnd) { stamp(560, 600, 'শেষ ✓', t, tEnd + .1, P.green, 130, -.1); for (let i = 0; i < 5; i++) heart(200 + i * 170, 1150 - ((t - tEnd) * 120 + i * 40) % 300, .4, P.pink); }
  floor(FLOORY, '#D8C9A6');
}

// ---------------- BOUNDARY ----------------
function sBoundary(t) {
  const t0 = B(16), t1 = B(17);
  bgFill('#EFE3CE');
  if (t < t1 - .2) {
    // doormat A: taped mouth, crossed
    person(P2(A, { x: 540, y: 1400, s: 1.1, mood: 'sad', blink: blink(t, 1) }));
    withT(540, 1400 - 1.1 * 423, 1, -.1, () => { rr(-60, -16, 120, 32, 6); fs('#D8D2C4', 5); rr(-60, -16, 120, 32, 6); X.save(); X.globalAlpha = .3; line(-40, -10, 40, 10, 4); X.restore(); });
    // rude bubbles
    for (let i = 0; i < 4; i++) { const p = pop(t, t0 + .4 + i * .5, .3); if (p > 0) angryBubble(200 + (i % 2) * 680, 420 + i * 120, p * .55, t, ['যা খুশি!', '!!', '#@!', 'হুহ!'][i]); }
    withT(540, 250, pop(t, t0 + .2, .4), -.04, () => label('সবসময় চুপ?', 0, 0, 64, P.white));
    if (t > Wd(16, -3)) cross(540, 250, 1.4, prog(t, Wd(16, -3), Wd(16, -3) + .4));
  } else {
    const p = pop(t, t1 - .2, .5);
    // rude person approaching repeatedly, A sets boundary
    const push = Math.max(0, Math.sin((t - t1) * 4)) * 30;
    person(P2(RUDE, { x: 820 - push, y: 1400, s: 1, flip: true, mood: 'angry', armR: 100, elbowR: -10, blink: blink(t, 5) }));
    for (let i = 0; i < 3; i++) { const q = ((t - t1) * 1.5 + i / 3) % 1; X.save(); X.globalAlpha = (1 - q); txt('!!', 760 - q * 200, 820 - i * 50, 60, P.tomato, { stroke: 10 }); X.restore(); }
    const stop = t > Wd(17, 4);
    person(P2(A, { x: 300, y: 1400, s: 1, mood: stop ? 'calm' : 'neutral', armR: stop ? 120 : 10, elbowR: stop ? -40 : 0, blink: blink(t, 1) }));
    if (stop) {
      const sp = E.out(prog(t, Wd(17, 4), Wd(17, 4) + .6));
      // glowing boundary line & shield
      X.save(); X.globalAlpha = .8 * sp; line(560, 1380, 560, 1380 - 900 * sp, 14, P.teal); X.setLineDash([20, 20]); line(560, 1400, 560, 400, 4, P.teal); X.restore();
      withT(470, 820, sp, 0, () => { X.beginPath(); X.moveTo(0, -110); X.quadraticCurveTo(90, -100, 100, -70); X.quadraticCurveTo(100, 60, 0, 120); X.quadraticCurveTo(-100, 60, -100, -70); X.quadraticCurveTo(-90, -100, 0, -110); fs(P.teal, 8); check(0, 0, .9, P.green); });
      withT(540, 300, sp, .04, () => label('নিজের জায়গা', 0, 0, 66, P.teal));
    }
  }
  floor(FLOORY, P.paper3);
}

// ---------------- RING ----------------
function sRing(t) {
  const t0 = B(18), tNo = Wd(18, -3);
  bgFill('#2A2440');
  // spotlights
  for (const sx of [250, 830]) { X.save(); X.globalAlpha = .14; X.beginPath(); X.moveTo(sx - 40, -50); X.lineTo(sx + 40, -50); X.lineTo(sx + 300 * (sx < 500 ? 1 : -1) + 200, 1350); X.lineTo(sx + 300 * (sx < 500 ? 1 : -1) - 200, 1350); X.fillStyle = P.cream; X.fill(); X.restore(); }
  // ring
  rr(40, 1200, 1000, 140, 10); fs(P.tomato, 8);
  for (let i = 0; i < 3; i++) line(60, 820 + i * 120, 1020, 820 + i * 120, 12, P.white);
  for (const px of [60, 1020]) { rr(px - 18, 760, 36, 460, 8); fs(P.grey, 6); }
  withT(540, 250, pop(t, t0, .4), -.04, () => label('সম্মানের লড়াই', 0, 0, 72, P.mustard));
  // A in boxing gloves
  const drop = t > tNo + .3;
  const jab = drop ? 0 : Math.max(0, Math.sin(t * 7)) * 30;
  const gloves = (o) => () => { circ(0, 0, 40); fs(P.tomato, 7); };
  person(P2(A, { x: 330, y: 1290, s: 1, mood: drop ? 'happy' : 'angry', armR: drop ? 10 : 130 + jab, elbowR: drop ? 0 : -110, armL: drop ? 10 : 120, elbowL: drop ? 0 : -100, blink: blink(t, 1), hold: drop ? null : gloves(), holdSide: 1, look: .6 }));
  if (drop) { circ(220, 1260, 40); fs(P.tomato, 7); circ(300, 1275, 40); fs(P.tomato, 7); }
  // opponent: tiny word bubble with face
  const op = pop(t, Wd(18, 2) - .1, .4);
  withT(760, 1180 + Math.sin(t * 6) * 10, op * .6, 0, () => { bubble(0, 0, 170, 110, -30, 90, P.white); txt('লেট?', 0, 4, 50, P.ink); });
  if (op > 0) { txt('vs', 560, 1050, 70, P.cream, { stroke: 12 }); }
  if (t > tNo) cross(540, 250, 1.6, prog(t, tNo, tNo + .4));
  floor(FLOORY, '#1C1830', false);
}

// ---------------- INSIGHT (phone) ----------------
function sInsight(t) {
  const t0 = B(19), t1 = B(20), tNeed = CAPLAYOUT_P(20, 1);
  sunburst(540, 400, '#F7E3B8', '#F3D79F', 22, t * .1);
  const pb = pop(t, t0 - .2, .5);
  if (t < t1 + .2) withT(540, 600, pb, Math.sin(t * 2) * .05, () => {
    X.save(); X.globalAlpha = .4 + .2 * Math.sin(t * 6); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(Math.cos(a) * 150, Math.sin(a) * 150, Math.cos(a) * 210, Math.sin(a) * 210, 10, P.mustard); } X.restore();
    circ(0, -20, 110); fs('#FFE27A', 9); rr(-50, 80, 100, 70, 14); fs(P.grey, 7);
  });
  if (t > t1 - .3) {
    const p = E.back(prog(t, t1 - .3, t1 + .3));
    withT(540, lerp(1700, 760, p), 1, -.03, () => {
      rr(-260 + 14, -440 + 16, 520, 880, 60); X.fillStyle = P.ink; X.fill(); rr(-260, -440, 520, 880, 60); fs(P.ink, 0); rr(-236, -400, 472, 800, 36); fs('#F5F2EA', 0);
      // chat
      rr(-210, -360, 330, 90, 30); fs(P.white, 5); txt('কী ভাই, আজকেও লেট?', -45, -314, 30, P.ink, { w: 600 });
      const typed = prog(t, t1 + .2, tNeed - .2);
      rr(-100, -230, 310, 90, 30); fs('#CFEFD9', 5);
      const reply = 'নিজের কাজ করেন!'; txt(reply.slice(0, Math.floor(typed * reply.length)), 55, -184, 30, P.ink, { w: 600 });
      // keyboard
      rr(-236, 120, 472, 280, 0); fs('#DCD8CC', 0);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) { rr(-220 + c * 55, 140 + r * 60, 46, 48, 8); fs(P.white, 3); }
      if (t < tNeed) { const pk = Math.floor(t * 10) % 24; rr(-220 + (pk % 8) * 55, 140 + Math.floor(pk / 8) * 60, 46, 48, 8); fs(P.mustard, 3); }
      // send button
      circ(170, 60, 48); fs(t > tNeed ? P.grey : P.teal, 6); poly([[150, 35], [200, 60], [150, 85], [158, 60]]); fs(P.white, 3);
      if (t > tNeed) { cross(170, 60, .6, prog(t, tNeed, tNeed + .3)); const sp = pop(t, tNeed + .5, .4); if (sp > 0) withT(0, -20, sp, 0, () => { circ(0, 0, 80); fs(P.mustard, 7); X.beginPath(); X.arc(-26, -10, 12, Math.PI, 0); X.moveTo(38, -10); X.arc(26, -10, 12, Math.PI, 0); X.lineWidth = 7; X.strokeStyle = P.ink; X.stroke(); X.beginPath(); X.arc(0, 10, 34, .3, Math.PI - .3); X.stroke(); }); }
    });
    withT(800, 280, pop(t, t1, .3), .06, () => label('দেওয়া যায় ✓', 0, 0, 50, P.green));
    if (t > tNeed) withT(280, 400, pop(t, tNeed, .3), -.06, () => label('দরকার? ✗', 0, 0, 50, P.tomato));
  }
  floor(FLOORY + 40, '#E4C98F', false);
}
function CAPLAYOUT_P(ci, pi) { const c = CAPS[ci]; const pages = c.text.split('|').map(s => s.replace(/\*/g, '').trim()); const tot = pages.reduce((a, p) => a + p.length, 0); let acc = 0; for (let i = 0; i < pi; i++) acc += pages[i].length; return c.s0 + acc / tot * (c.s1 - c.s0); }

// ---------------- COST (balloons) ----------------
function sCost(t) {
  const t0 = B(21), tLose = CAPLAYOUT_P(21, 1);
  bgFill('#CFE6F0');
  for (let i = 0; i < 4; i++) { const x = (i * 300 + t * 20) % 1400 - 200; for (const [dx, dy, r] of [[0, 0, 60], [60, -20, 70], [120, 0, 55]]) { circ(x + dx, 200 + i * 90 + dy, r); fs(P.white, 0); } }
  // podium
  rr(380, 1150, 320, 180, 10); fs(P.mustard, 8); txt('১', 540, 1240, 90, P.ink);
  const items = [['মুড', P.pink, () => { X.beginPath(); X.arc(-22, -12, 10, Math.PI, 0); X.moveTo(32, -12); X.arc(22, -12, 10, Math.PI, 0); X.lineWidth = 6; X.strokeStyle = P.ink; X.stroke(); X.beginPath(); X.arc(0, 8, 28, .3, Math.PI - .3); X.stroke(); }],
  ['সময়', P.sky, () => { circ(0, 0, 44); fs(P.white, 5); line(0, 0, 0, -30, 6); line(0, 0, 22, 8, 6); }],
  ['শান্তি', P.green, () => { heart(0, 0, .8, P.white, 5); }]];
  const lost = (i) => Wd(21, -6 + i * 2);
  items.forEach(([lab, c, draw], i) => {
    const tl = Math.max(tLose, lost(i)); const fly = E.in(prog(t, tl, tl + 2.5));
    const hx = 600, hy = 760;
    const bx = 330 + i * 210 + fly * (i - 1) * 300, by = 420 + (i % 2) * 40 - fly * 900 + Math.sin(t * 2 + i) * 15;
    const sx = fly > 0 ? bx + 10 : hx, sy = fly > 0 ? by + 260 : hy;
    balloon(bx, by, pop(t, t0 + i * .25, .4), c, draw, sx, sy);
    withT(bx, by + 140, pop(t, t0 + i * .25, .4), 0, () => label(lab, 0, 0, 40, P.white));
  });
  person(P2(A, { x: 540, y: 1150, s: .95, mood: t > tLose + .6 ? 'sad' : 'happy', armR: 160, elbowR: 10, armL: 160, elbowL: 10, blink: blink(t, 1), hold: () => { withT(0, -40, .6, 0, () => { rr(-40, 60, 80, 30, 6); fs(P.brown, 5); rr(-12, 20, 24, 44, 4); fs(P.mustard, 5); X.beginPath(); X.moveTo(-60, -60); X.lineTo(60, -60); X.quadraticCurveTo(60, 30, 0, 30); X.quadraticCurveTo(-60, 30, -60, -60); fs(P.mustard, 7); }); } }));
  withT(240, 1240, pop(t, t0 + .3, .4), -.05, () => label('জয়!', 0, 0, 56, P.mustard));
  floor(FLOORY, '#A9C9A4', false);
}

// ---------------- FORGET ----------------
function sForget(t) {
  const t0 = B(22), t1 = B(23);
  // title card first 1s
  bgFill('#F6E7CF');
  // K happily with tea, A steaming small in background
  person(P2(A, { x: 230, y: 1250, s: .6, mood: 'angry', blink: blink(t, 1) })); steam(230, 950, t, 1);
  withT(230, 860, 1, 0, () => angryBubble(0, -60, .35, t));
  person(P2(K, { x: 720, y: 1400, s: 1.05, mood: 'happy', armR: 150, elbowR: 40, blink: blink(t, 4), look: Math.sin(t), hold: () => { rr(-28, -30, 56, 56, 8); fs(P.white, 6); } }));
  // butterflies
  for (let i = 0; i < 3; i++) { const x = 720 + Math.cos(t * 1.3 + i * 2) * 200, y = 640 + Math.sin(t * 2 + i) * 80; withT(x, y, .6, 0, () => { const f = Math.abs(Math.sin(t * 14 + i)); ell(-24 * f, 0, 24 * f + 2, 30, -.3); fs([P.pink, P.mustard, P.sky][i], 4); ell(24 * f, 0, 24 * f + 2, 30, .3); fs([P.pink, P.mustard, P.sky][i], 4); }); }
  if (t > t1 - .2) withT(820, 700, pop(t, t1 - .2, .4), 0, () => { bubble(0, 0, 300, 230, -60, 180, P.white, true); txt('কী বলেছিলাম?', 0, 0, 36, P.ink); });
  // 5 min later card
  const cp = prog(t, C0(22) - .1, C0(22) + .5) * (1 - prog(t, Wd(22, 3), Wd(22, 3) + .4));
  withT(540, 330, 1, -.05, () => { X.globalAlpha = 1; label('৫ মিনিট পর…', 0, 0, 80, P.mustard, 0, E.back(clamp(prog(t, t0 - .1, t0 + .4)))); });
  floor(FLOORY, P.paper3);
}

// ---------------- PAUSE ----------------
function sPause(t) {
  const t0 = B(24), tThink = CAPLAYOUT_P(24, 1), tQ = B(25);
  const paused = t > tThink;
  bgFill(paused ? '#D5DCE8' : '#F2C6B8');
  const heat = prog(t, t0, tThink) * (1 - E.inout(prog(t, tQ, BE(25) + .3)));
  person(P2(A, { x: 380, y: 1400, s: 1.1, mood: paused ? (t > tQ + 1.2 ? 'calm' : 'neutral') : 'angry', armR: paused ? 150 : 40, elbowR: paused ? 100 : 100, blink: blink(t, 1), look: .3 }));
  if (!paused) steam(380, 830, t, heat);
  // thermometer
  withT(860, 760, 1, 0, () => { rr(-34, -300, 68, 430, 34); fs(P.white, 7); circ(0, 170, 60); fs(heat > .4 ? P.tomato : P.sky, 7); rr(-18, -280 + 400 * (1 - heat), 36, 400 * heat + 20, 18); X.fillStyle = heat > .4 ? P.tomato : P.sky; X.fill(); });
  if (paused) {
    const p = prog(t, tThink, tThink + .25);
    X.save(); X.globalAlpha = .9 * clamp(p); withT(540, 420, lerp(2.4, 1, E.out(p)), 0, () => { circ(0, 0, 150); fs(P.white, 10); rr(-60, -70, 40, 140, 8); fs(P.ink, 0); rr(20, -70, 40, 140, 8); fs(P.ink, 0); }); X.restore();
    if (t > tQ) withT(540, 700, pop(t, tQ, .4), -.03, () => label('এত জরুরি?', 0, 0, 76, P.mustard));
  }
  floor(FLOORY, paused ? '#A9B4C8' : '#D99A86');
}

// ---------------- WISE (sidestep) ----------------
function sWise(t) {
  const t0 = B(26), t1 = B(27);
  bgFill('#E3F0E2');
  const walkX = lerp(150, 720, prog(t, t0 - .4, BE(27) + .5));
  for (let i = 0; i < 4; i++) {
    const ts = t0 + i * .9, q = prog(t, ts, ts + 1.1); if (q <= 0 || q >= 1) continue;
    const x = lerp(1150, -150, q), y = 900 - i % 2 * 120;
    angryBubble(x, y, .45, t, ['লেট?', '!!', 'হুহ!', '#@!'][i]);
  }
  // A leans away from incoming bubbles
  const lean = Math.sin(t * 3.5) * .12;
  withT(walkX, 1400, 1, -lean, () => person(P2(A, { x: 0, y: 0, s: 1, mood: 'happy', walk: t * 7, armR: 20, armL: 20, blink: blink(t, 1) })));
  if (t > t1) {
    const p = pop(t, Wd(27, -2) - .1, .5);
    withT(540, 380, p, 0, () => { // brain with grad cap
      for (const [dx, dy, r] of [[-60, 0, 80], [10, -30, 90], [80, 10, 75], [0, 50, 80]]) { circ(dx, dy, r); fs(P.pink, 7); }
      line(0, -100, 0, 110, 6); poly([[-130, -120], [0, -180], [130, -120], [0, -60]]); fs(P.ink, 0); line(110, -120, 120, -40, 6, P.mustard);
    });
    withT(540, 620, p, .04, () => label('বুদ্ধিমানের কাজ', 0, 0, 62, P.mustard));
  }
  floor(FLOORY, '#B9D4B4');
}

// ---------------- END (peace) ----------------
function sEnd(t) {
  const t0 = B(28), tCard = BE(28) + .1;
  const g = X.createLinearGradient(0, 0, 0, FLOORY); g.addColorStop(0, '#F6B78C'); g.addColorStop(.6, '#F7D9A5'); g.addColorStop(1, '#FBE9C6'); X.fillStyle = g; X.fillRect(-50, -50, W + 100, H + 100);
  circ(540, 800, 170); fs('#FFD86B', 0);
  // lake
  X.fillStyle = '#8CC2CF'; X.fillRect(-50, 960, W + 100, 400);
  X.save(); X.globalAlpha = .5; for (let i = 0; i < 6; i++) line(200 + rnd(i) * 600 + Math.sin(t + i) * 20, 1000 + i * 50, 300 + rnd(i) * 600 + Math.sin(t + i) * 20, 1000 + i * 50, 6, P.white); X.restore();
  // hills
  X.beginPath(); X.moveTo(-50, 960); X.quadraticCurveTo(250, 760, 540, 960); X.quadraticCurveTo(800, 820, 1130, 960); X.closePath(); fs('#7DA66A', 7);
  // tree + bench
  rr(110, 820, 40, 520, 8); fs(P.brown2, 7); for (const [dx, dy, r] of [[-60, -40, 110], [60, -60, 120], [0, -150, 120], [120, 30, 90], [-110, 40, 90]]) { circ(130 + dx, 820 + dy, r); fs(P.green, 7); }
  // birds
  for (let i = 0; i < 4; i++) { const x = (300 + i * 150 + t * 40) % 1200 - 60, y = 400 + Math.sin(t * 2 + i) * 30; X.beginPath(); X.moveTo(x - 24, y); X.quadraticCurveTo(x - 12, y - 14 * Math.abs(Math.sin(t * 6 + i)), x, y); X.quadraticCurveTo(x + 12, y - 14 * Math.abs(Math.sin(t * 6 + i)), x + 24, y); X.lineWidth = 5; X.strokeStyle = P.ink; X.stroke(); }
  rr(330, 1130, 380, 30, 8); fs(P.brown, 7); rr(350, 1160, 20, 170, 4); fs(P.brown2, 5); rr(670, 1160, 20, 170, 4); fs(P.brown2, 5);
  person(P2(A, { x: 520, y: 1330, s: .95, seated: true, noChair: true, mood: 'calm', armL: 30, elbowL: 40, armR: 30, elbowR: 40, blink: blink(t, 1) }));
  // trophy small vs peace big
  const p1 = pop(t, Wd(28, 2), .4), p2 = pop(t, Wd(28, -2), .5);
  if (p1 > 0 && t < tCard) withT(250, 380, p1 * .8, -.1, () => { X.globalAlpha = .7; label('জেতা', 0, 0, 48, P.grey); X.globalAlpha = 1; });
  if (p2 > 0 && t < tCard) withT(760, 330, p2 * 1.2, .06, () => label('শান্তি ☮', 0, 0, 60, P.green));
  floor(FLOORY, '#6E9459', false);
  // end card
  const tp = prog(t, tCard, tCard + .6);
  if (tp > 0) {
    X.save(); X.globalAlpha = .85 * tp; X.fillStyle = P.night; X.fillRect(0, 0, W, H); X.restore();
    withT(540, 780, E.back(tp), 0, () => {
      txt('সব তর্কে জেতার চেয়ে', 0, -160, 78, P.cream, { stroke: 16 });
      txt('কিছু তর্কে না জড়ানো', 0, -30, 92, P.mustard, { stroke: 18 });
      txt('অনেক বেশি শান্তির।', 0, 100, 86, P.cream, { stroke: 16 });
    });
    heart(540, 1060, .9 * pop(t, tCard + .4, .5), P.tomato);
    withT(540, 1230, pop(t, B(29) - .05, .5), 0, () => txt('খেয়াল করেছেন?', 0, 0, 64, P.sky, { stroke: 12 }));
  }
}

const WORLDS = [
  { names: ['hook'], fn: sHook }, { names: ['hook2'], fn: sEye }, { names: ['spark'], fn: sSpark },
  { names: ['office', 'anger', 'tempt'], fn: sOffice }, { names: ['volley'], fn: sVolley }, { names: ['smile'], fn: sSmile },
  { names: ['boundary'], fn: sBoundary }, { names: ['ring'], fn: sRing }, { names: ['insight'], fn: sInsight },
  { names: ['cost'], fn: sCost }, { names: ['forget'], fn: sForget }, { names: ['pause'], fn: sPause },
  { names: ['wise'], fn: sWise }, { names: ['end'], fn: sEnd },
];
