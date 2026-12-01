// ===== core drawing library: "risograph paper-cut" style =====
const W = 1080, H = 1920;
const P = {
  paper: '#F4EBDD', paper2: '#E8D8BE', paper3: '#DCC7A6', ink: '#1F2433', tomato: '#E8553E',
  mustard: '#F4B63F', teal: '#2B9C8E', sky: '#86BBD8', pink: '#F2A7A0', night: '#1B2140',
  night2: '#2A3160', green: '#6DA34D', white: '#FFFDF7', grey: '#A7A3A0', brown: '#A0673D',
  brown2: '#7A4B2A', cream: '#FFF6E6', plum: '#7D4E7A', skin1: '#C68B59', skin2: '#8D5A3B', skin3: '#E2AE84',
};
const FONT = "'AnekBn','AnekLat',sans-serif";
let X; // ctx
let BOIL = 0;
const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const prog = (t, a, b) => clamp((t - a) / (b - a));
const E = {
  out: t => 1 - Math.pow(1 - t, 3),
  in: t => t * t * t,
  inout: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  back: t => { const c1 = 2.2, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
  elastic: t => t <= 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -9 * t) * Math.sin((t * 10 - .75) * TAU / 3) + 1,
  sine: t => .5 - .5 * Math.cos(Math.PI * t),
};
function rnd(s) { s = Math.sin(s * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
function j(seed, amt = 2) { return (rnd(seed * 13.37 + BOIL * 7.13) - .5) * 2 * amt; }
// hand-made "boil": tiny shift per object per drawing-frame (12 fps)
function wob(seed, a = 1.6) { X.translate(j(seed, a), j(seed + 1.7, a)); X.rotate(j(seed + 3.1, .004)); }

function rr(x, y, w, h, r) { X.beginPath(); X.roundRect(x, y, w, h, r); }
function circ(x, y, r) { X.beginPath(); X.arc(x, y, Math.max(0.1, r), 0, TAU); }
function ell(x, y, rx, ry, rot = 0) { X.beginPath(); X.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, TAU); }
function fs(fill, lw = 6, stroke = P.ink) {
  if (fill) { X.fillStyle = fill; X.fill(); }
  if (lw) { X.lineWidth = lw; X.strokeStyle = stroke; X.lineJoin = 'round'; X.lineCap = 'round'; X.stroke(); }
}
function line(x1, y1, x2, y2, lw = 6, c = P.ink) { X.beginPath(); X.moveTo(x1, y1); X.lineTo(x2, y2); X.lineWidth = lw; X.strokeStyle = c; X.lineCap = 'round'; X.stroke(); }
function poly(pts) { X.beginPath(); X.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) X.lineTo(pts[i][0], pts[i][1]); X.closePath(); }
function font(size, w = 800) { X.font = `${w} ${size}px ${FONT}`; }
function txt(s, x, y, size, color, o = {}) {
  font(size, o.w || 800); X.textAlign = o.a || 'center'; X.textBaseline = 'middle';
  if (o.stroke) { X.lineWidth = o.stroke; X.strokeStyle = o.sc || P.ink; X.lineJoin = 'round'; X.strokeText(s, x, y); }
  X.fillStyle = color; X.fillText(s, x, y);
}
function pop(t, t0, d = .35) { return E.back(prog(t, t0, t0 + d)); }
function popIn(t, t0, d = .35) { return prog(t, t0, t0 + d); }
function withT(x, y, s, rot, fn) { X.save(); X.translate(x, y); if (rot) X.rotate(rot); if (s !== 1) X.scale(s, s); fn(); X.restore(); }
function shadow(x, y, rx, a = .18) { X.save(); X.globalAlpha = a; ell(x, y, rx, rx * .18); X.fillStyle = P.ink; X.fill(); X.restore(); }

// halftone dots texture inside current path region (call after building a path)
function halftone(color, step = 18, r = 3.2, alpha = .25) {
  X.save(); X.clip(); X.globalAlpha = alpha; X.fillStyle = color;
  for (let y = -H; y < H * 2; y += step) for (let x = -W; x < W * 2; x += step) { X.beginPath(); X.arc(x + ((y / step) % 2) * step / 2, y, r, 0, TAU); X.fill(); }
  X.restore();
}

// ---------- background helpers ----------
function bgFill(c) { X.fillStyle = c; X.fillRect(-50, -50, W + 100, H + 100); }
function sunburst(cx, cy, c1, c2, n = 24, rot = 0) {
  bgFill(c1); X.save(); X.translate(cx, cy); X.rotate(rot); X.fillStyle = c2;
  for (let i = 0; i < n; i++) { const a = i / n * TAU; X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, 2600, a, a + TAU / n / 2); X.closePath(); X.fill(); }
  X.restore();
}
function floor(y, c = P.paper3, line2 = true, x0 = -50, x1 = W + 50) {
  X.fillStyle = c; X.fillRect(x0, y, x1 - x0, H - y + 1200);
  line(x0, y, x1, y, 7);
  if (line2) { X.save(); X.globalAlpha = .25; for (let i = 0; i < 12; i++) line(x0, y + 60 + i * 95, x1, y + 60 + i * 95, 3); X.restore(); }
}
function stars(t, n, seed, area = [0, 0, W, 1300], a = 1) {
  X.save();
  for (let i = 0; i < n; i++) {
    const x = area[0] + rnd(seed + i) * area[2], y = area[1] + rnd(seed + i * 3.3) * area[3];
    const tw = .5 + .5 * Math.sin(t * (1.5 + rnd(i) * 3) + i);
    X.globalAlpha = a * (.35 + .65 * tw); const r = 2 + rnd(i * 7) * 4;
    X.fillStyle = P.cream; X.beginPath();
    X.moveTo(x, y - r * 2); X.lineTo(x + r * .5, y - r * .5); X.lineTo(x + r * 2, y); X.lineTo(x + r * .5, y + r * .5);
    X.lineTo(x, y + r * 2); X.lineTo(x - r * .5, y + r * .5); X.lineTo(x - r * 2, y); X.lineTo(x - r * .5, y - r * .5); X.fill();
  }
  X.restore();
}
function sparkle(x, y, r, c = P.mustard, rot = 0) {
  withT(x, y, 1, rot, () => {
    X.beginPath();
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, rr2 = i % 2 ? r * .32 : r; X.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); }
    X.closePath(); fs(c, 4);
  });
}
function heart(x, y, s, c = P.tomato, lw = 5) {
  withT(x, y, s, 0, () => {
    X.beginPath(); X.moveTo(0, 30);
    X.bezierCurveTo(-60, -10, -40, -60, 0, -30); X.bezierCurveTo(40, -60, 60, -10, 0, 30); X.closePath(); fs(c, lw / s);
  });
}
function check(x, y, s, c = P.green) {
  withT(x, y, s, 0, () => { circ(0, 0, 40); fs(c, 6); X.beginPath(); X.moveTo(-18, 2); X.lineTo(-5, 16); X.lineTo(20, -14); X.lineWidth = 9; X.strokeStyle = P.white; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke(); });
}
function cross(x, y, s, p = 1, c = P.tomato) {
  withT(x, y, s, 0, () => {
    const a = clamp(p * 2), b = clamp(p * 2 - 1);
    X.lineCap = 'round';
    for (const [k, q] of [[1, a], [-1, b]]) if (q > 0) {
      X.beginPath(); X.moveTo(-60 * k, -60); X.lineTo(-60 * k + 120 * k * q, -60 + 120 * q);
      X.lineWidth = 34; X.strokeStyle = P.ink; X.stroke(); X.lineWidth = 20; X.strokeStyle = c; X.stroke();
    }
  });
}

// ---------- characters ----------
// o: {x,y,s,shirt,skin,hair,pants,mood:'happy'|'sad'|'angry'|'neutral'|'shock'|'calm', armL,armR (deg from straight down, + = outward), elbowL,elbowR, walk (phase), look (-1..1), blink, flip, seed, hairStyle, beard, glasses, seated}
function person(o) {
  const s = o.s || 1, seed = o.seed || 1;
  X.save(); X.translate(o.x, o.y); X.scale(s * (o.flip ? -1 : 1), s); wob(seed, 1.4 / s);
  const walk = o.walk || 0, moving = o.walk !== undefined && o.walk !== null && o.walking !== false;
  const bob = moving ? -Math.abs(Math.sin(walk)) * 10 : (o.bob || 0);
  // ---------- lower body ----------
  const HIP = 205, LIFT = HIP - 150, pc = o.pants || '#34406A';
  const legPath = (pts) => {
    X.beginPath(); X.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) X.lineTo(pts[i][0], pts[i][1]);
    X.lineCap = 'round'; X.lineJoin = 'round'; X.lineWidth = 46; X.strokeStyle = P.ink; X.stroke(); X.lineWidth = 32; X.strokeStyle = pc; X.stroke();
  };
  const shoe = (x, y, rot = 0) => withT(x, y, 1.18, rot, () => {
    X.beginPath(); X.moveTo(-20, -20); X.lineTo(12, -20); X.quadraticCurveTo(46, -18, 48, 4); X.lineTo(48, 10); X.lineTo(-24, 10); X.quadraticCurveTo(-28, -10, -20, -20); X.closePath();
    fs(o.shoe || '#6B4429', 6); line(-22, 4, 46, 4, 4, '#E8DCC8');
  });
  const pelvis = () => { rr(-58, -HIP - 30, 116, 62, 24); fs(pc, 7); line(-56, -HIP - 14, 56, -HIP - 14, 5); };
  shadow(o.seated ? 30 : 0, 0, o.seated ? 110 : 80);
  if (o.seated) {
    if (!o.noChair) {
      const cc = o.chair || '#4F5D7E';
      rr(-104, -HIP - 250, 36, 270, 14); fs(cc, 7);
      line(-80, -HIP + 30, -86, -4, 12); line(50, -HIP + 30, 56, -4, 12);
      rr(-100, -HIP + 4, 170, 30, 12); fs(cc, 7);
    }
    for (const dy of [-6, 6]) legPath([[-14, -HIP + dy], [100, -HIP + 4 + dy], [104 + dy, -16]]);
    shoe(108, -8); 
    pelvis();
  } else {
    const ankle = [];
    for (const k of [1, 0]) {
      const side = k ? 1 : -1, hx = side * 22;
      if (moving) {
        const ph = walk + k * Math.PI, th = Math.sin(ph) * .42, knee = Math.max(0, Math.cos(ph)) * .75;
        const kx = hx + Math.sin(th) * 100, ky = -HIP + bob + Math.cos(th) * 100;
        const ax = kx + Math.sin(th - knee) * 94, ay = Math.min(-14, ky + Math.cos(th - knee) * 94);
        legPath([[hx, -HIP + bob], [kx, ky], [ax, ay]]); shoe(ax, ay + 6, (th - knee) * .25);
      } else {
        legPath([[hx, -HIP], [hx + side * 3, -110], [hx + side * 6, -16]]); shoe(hx + side * 6, -8);
      }
    }
    X.save(); X.translate(0, bob); pelvis(); X.restore();
  }
  X.translate(0, -LIFT + (o.seated ? 0 : bob));
  // back arm (left)
  arm(-54, -300, o.armL ?? 8, o.elbowL ?? 0, o, -1);
  // torso
  X.beginPath(); X.moveTo(-60, -150); X.lineTo(-66, -290); X.quadraticCurveTo(-64, -336, -20, -338); X.lineTo(20, -338); X.quadraticCurveTo(64, -336, 66, -290); X.lineTo(60, -150); X.quadraticCurveTo(0, -136, -60, -150); X.closePath();
  fs(o.shirt || P.mustard, 7);
  if (o.stripe) { X.save(); X.clip(); X.globalAlpha = .22; for (let i = -6; i < 6; i++) line(i * 30, -340, i * 30 + 60, -140, 8, P.ink); X.restore(); }
  // collar
  X.beginPath(); X.moveTo(-22, -336); X.lineTo(0, -300); X.lineTo(22, -336); X.lineWidth = 5; X.strokeStyle = P.ink; X.stroke();
  if (o.tie) { poly([[-9, -306], [9, -306], [12, -230], [0, -212], [-12, -230]]); fs(o.tie, 4); }
  arm(54, -300, o.armR ?? 8, o.elbowR ?? 0, o, 1);
  // head
  head(o);
  X.restore();
}
function arm(sx, sy, deg, elbow, o, side) {
  const a = (deg * side) * Math.PI / 180;
  const ex = sx + Math.sin(a) * 78, ey = sy + Math.cos(a) * 78;
  const b = a + (elbow * side) * Math.PI / 180;
  const hx = ex + Math.sin(b) * 72, hy = ey + Math.cos(b) * 72;
  X.beginPath(); X.moveTo(sx, sy); X.lineTo(ex, ey); X.lineTo(hx, hy);
  X.lineWidth = 36; X.strokeStyle = P.ink; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke();
  X.lineWidth = 23; X.strokeStyle = o.shirt || P.mustard; X.stroke();
  circ(hx, hy, 17); fs(o.skin || P.skin1, 5);
  if (side === 1) { o._hx = hx; o._hy = hy; } else { o._lx = hx; o._ly = hy; }
  if (o.hold && side === (o.holdSide || 1)) { withT(hx, hy, 1, 0, o.hold); }
}
function head(o) {
  const hx = 0, hy = -408, r = 72, look = (o.look || 0) * 10, mood = o.mood || 'neutral';
  // neck
  rr(-16, -350, 32, 24, 6); fs(o.skin || P.skin1, 5);
  // hair back
  if (o.hairStyle === 'long') { X.beginPath(); X.ellipse(hx, hy + 10, r + 14, r + 30, 0, Math.PI * 1.0, Math.PI * 2.0); X.lineTo(hx + r + 14, hy + 70); X.lineTo(hx - r - 14, hy + 70); X.closePath(); fs(o.hair || P.ink, 6); }
  // ears
  circ(-r + 2, hy + 6, 15); fs(o.skin || P.skin1, 5); circ(r - 2, hy + 6, 15); fs(o.skin || P.skin1, 5);
  circ(hx, hy, r); fs(o.skin || P.skin1, 7);
  // hair
  const hs = o.hairStyle || 'short';
  if (hs !== 'bald') {
    X.beginPath();
    if (hs === 'short' || hs === 'long') { X.arc(hx, hy, r + 3, Math.PI * 1.02, Math.PI * 1.98); X.quadraticCurveTo(hx + 30, hy - 40, hx - 10, hy - 44); X.quadraticCurveTo(hx - 50, hy - 40, hx - r - 2, hy - 4); }
    else if (hs === 'puff') { X.arc(hx - 30, hy - 58, 34, 0, TAU); X.arc(hx + 10, hy - 72, 38, 0, TAU); X.arc(hx + 48, hy - 50, 30, 0, TAU); }
    else if (hs === 'cap') { X.arc(hx, hy - 6, r + 4, Math.PI, 0); X.lineTo(hx + r + 46, hy - 6); X.lineTo(hx - r, hy - 6); }
    X.closePath(); fs(o.hair || P.ink, 6);
  } else { X.save(); X.globalAlpha = .25; ell(hx - 20, hy - 40, 20, 10, -.4); X.fillStyle = P.white; X.fill(); X.restore(); }
  if (o.hijab) { X.beginPath(); X.arc(hx, hy, r + 16, Math.PI * .85, Math.PI * 2.15); X.lineTo(hx + r + 26, hy + 90); X.quadraticCurveTo(hx, hy + 110, hx - r - 26, hy + 90); X.closePath(); X.save(); fs(o.hijab, 6); X.restore(); circ(hx, hy + 8, r - 8); fs(o.skin || P.skin1, 5); }
  // eyes
  const bl = o.blink ? 0.12 : 1;
  const ey = hy + 4;
  for (const dx of [-26, 26]) {
    if (mood === 'happy' || mood === 'calm') {
      X.beginPath(); X.arc(dx + look, ey + 6, 12, Math.PI * 1.1, Math.PI * 1.9); X.lineWidth = 7; X.strokeStyle = P.ink; X.lineCap = 'round'; X.stroke();
    } else {
      ell(dx + look, ey, mood === 'shock' ? 11 : 8.5, (mood === 'shock' ? 13 : 10.5) * bl); fs(P.ink, 0);
      if (bl > .5) { circ(dx + look + 3, ey - 4, 3); fs(P.white, 0); }
    }
  }
  // brows
  X.lineWidth = 7; X.strokeStyle = P.ink;
  if (mood === 'angry') { line(-44 + look, ey - 30, -12 + look, ey - 18, 8); line(44 + look, ey - 30, 12 + look, ey - 18, 8); }
  else if (mood === 'sad') { line(-42 + look, ey - 18, -12 + look, ey - 28, 7); line(42 + look, ey - 18, 12 + look, ey - 28, 7); }
  else if (mood === 'shock') { line(-40 + look, ey - 36, -14 + look, ey - 40, 7); line(40 + look, ey - 36, 14 + look, ey - 40, 7); }
  // cheeks
  if (mood === 'happy' || mood === 'calm') { X.save(); X.globalAlpha = .55; circ(-44, ey + 30, 13); X.fillStyle = P.tomato; X.fill(); circ(44, ey + 30, 13); X.fill(); X.restore(); }
  // mouth
  const my = hy + 40;
  X.beginPath();
  if (mood === 'happy') { X.moveTo(-24 + look, my - 4); X.quadraticCurveTo(look, my + 30, 24 + look, my - 4); X.closePath(); fs(P.ink, 5); X.beginPath(); X.ellipse(look, my + 10, 9, 5, 0, 0, TAU); X.fillStyle = P.tomato; X.fill(); }
  else if (mood === 'calm') { X.moveTo(-16 + look, my); X.quadraticCurveTo(look, my + 14, 16 + look, my); X.lineWidth = 7; X.stroke(); }
  else if (mood === 'sad') { X.moveTo(-18 + look, my + 10); X.quadraticCurveTo(look, my - 6, 18 + look, my + 10); X.lineWidth = 7; X.stroke(); }
  else if (mood === 'angry') { X.moveTo(-18 + look, my + 6); X.lineTo(18 + look, my + 2); X.lineWidth = 8; X.stroke(); }
  else if (mood === 'shock') { ell(look, my + 6, 12, 16); fs(P.ink, 0); }
  else if (mood === 'talk') { const op = 4 + Math.abs(Math.sin(BOIL * 1.7)) * 12; ell(look, my + 4, 14, op); fs(P.ink, 0); }
  else { X.moveTo(-14 + look, my + 2); X.quadraticCurveTo(look, my + 8, 14 + look, my + 2); X.lineWidth = 7; X.stroke(); }
  if (o.beard === 'mustache') { X.beginPath(); X.moveTo(look, my - 10); X.quadraticCurveTo(-30 + look, my - 22, -38 + look, my); X.quadraticCurveTo(-20 + look, my - 6, look, my - 6); X.quadraticCurveTo(20 + look, my - 6, 38 + look, my); X.quadraticCurveTo(30 + look, my - 22, look, my - 10); fs(o.hair || P.ink, 3); }
  if (o.beard === 'full') { X.beginPath(); X.arc(hx, hy + 6, r - 2, Math.PI * .05, Math.PI * .95); X.quadraticCurveTo(hx, hy + r + 50, hx + (r - 2) * Math.cos(Math.PI * .05), hy + 6 + (r - 2) * Math.sin(Math.PI * .05)); fs(o.hair || P.ink, 5); X.beginPath(); X.ellipse(look, my + 4, 14, 6, 0, 0, TAU); X.fillStyle = P.skin2; X.fill(); }
  if (o.glasses) { for (const dx of [-26, 26]) { circ(dx + look, ey, 22); X.save(); X.globalAlpha = .25; X.fillStyle = o.glasses; X.fill(); X.restore(); fs(null, 6); } line(-4 + look, ey, 4 + look, ey, 6); }
  if (o.sweat) { X.beginPath(); X.moveTo(60, hy - 40); X.quadraticCurveTo(76, hy - 14, 60, hy - 6); X.quadraticCurveTo(46, hy - 14, 60, hy - 40); fs(P.sky, 4); }
}

// ---------- props ----------
function hourglass(x, y, s, frac, sandC = P.mustard, t = 0, frame = P.brown) {
  withT(x, y, s, 0, () => {
    const w = 100, h = 150;
    // glass
    X.beginPath(); X.moveTo(-w, -h); X.quadraticCurveTo(-w, -20, -10, 0); X.quadraticCurveTo(-w, 20, -w, h); X.lineTo(w, h); X.quadraticCurveTo(w, 20, 10, 0); X.quadraticCurveTo(w, -20, w, -h); X.closePath();
    X.save(); X.fillStyle = 'rgba(255,253,247,.55)'; X.fill(); X.clip();
    // top sand
    const top = 1 - frac;
    if (top > 0.001) { const ty = -10 - (h - 10) * Math.sqrt(top); X.fillStyle = sandC; X.fillRect(-w, ty, w * 2, -10 - ty + 2); }
    // bottom pile
    if (frac > 0.001) { const py = h - (h - 8) * Math.sqrt(frac); X.beginPath(); X.moveTo(-w, h); X.lineTo(-w, py + 30); X.quadraticCurveTo(0, py - 30, w, py + 30); X.lineTo(w, h); X.closePath(); X.fillStyle = sandC; X.fill(); }
    if (frac > 0 && frac < 1) { X.fillStyle = sandC; X.fillRect(-3, -4, 6, h); }
    X.restore();
    fs(null, 7);
    rr(-w - 22, -h - 26, w * 2 + 44, 30, 10); fs(frame, 6); rr(-w - 22, h - 4, w * 2 + 44, 30, 10); fs(frame, 6);
    // shine
    X.save(); X.globalAlpha = .6; line(-w + 22, -h + 20, -w + 34, -60, 7, P.white); X.restore();
  });
}
function stopwatch(x, y, r, frac, c = P.white, label) {
  withT(x, y, 1, 0, () => {
    rr(-16, -r - 34, 32, 26, 6); fs(P.grey, 5); circ(0, 0, r + 10); fs(P.tomato, 7); circ(0, 0, r - 6); fs(c, 5);
    if (frac > 0) { X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, r - 14, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(frac, .9999)); X.closePath(); X.save(); X.globalAlpha = .35; X.fillStyle = P.mustard; X.fill(); X.restore(); }
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(Math.cos(a) * (r - 22), Math.sin(a) * (r - 22), Math.cos(a) * (r - 14), Math.sin(a) * (r - 14), 4); }
    const a = -Math.PI / 2 + TAU * frac; line(0, 0, Math.cos(a) * (r - 26), Math.sin(a) * (r - 26), 8, P.tomato); circ(0, 0, 9); fs(P.ink, 0);
    if (label) txt(label, 0, r + 50, 46, P.cream, { stroke: 12 });
  });
}
function wallClock(x, y, r, t, speed = 1) {
  withT(x, y, 1, 0, () => {
    circ(0, 0, r); fs(P.white, 7);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(Math.cos(a) * r * .78, Math.sin(a) * r * .78, Math.cos(a) * r * .88, Math.sin(a) * r * .88, 5); }
    const m = t * speed; const am = -Math.PI / 2 + m * TAU, ah = -Math.PI / 2 + m * TAU / 12 + 1;
    line(0, 0, Math.cos(ah) * r * .45, Math.sin(ah) * r * .45, 9); line(0, 0, Math.cos(am) * r * .7, Math.sin(am) * r * .7, 6, P.tomato); circ(0, 0, 7); fs(P.ink, 0);
  });
}
function bubble(x, y, w, h, tailX, tailY, fill = P.white, think = false) {
  if (think) {
    const n = 12, cr = Math.min(w, h) * .22, pts = [];
    for (let i = 0; i < n; i++) { const a = i / n * TAU; pts.push([x + Math.cos(a) * w / 2 * .8, y + Math.sin(a) * h / 2 * .78]); }
    const dx = tailX - x, dy = tailY - y;
    for (let i = 0; i < 3; i++) { const k = .66 + i * .13; circ(x + dx * k, y + dy * k, 18 - i * 5); fs(fill, 5); }
    X.fillStyle = P.ink; for (const p of pts) { circ(p[0], p[1], cr + 7); X.fill(); } ell(x, y, w / 2 * .8 + 7, h / 2 * .78 + 7); X.fill();
    X.fillStyle = fill; for (const p of pts) { circ(p[0], p[1], cr); X.fill(); } ell(x, y, w / 2 * .8, h / 2 * .78); X.fill();
  } else {
    X.beginPath(); X.roundRect(x - w / 2, y - h / 2, w, h, 40);
    fs(fill, 7);
    const bx = clamp(tailX, x - w / 2 + 50, x + w / 2 - 50);
    X.beginPath(); X.moveTo(bx - 26, y + h / 2 - 4); X.lineTo(tailX, tailY); X.lineTo(bx + 26, y + h / 2 - 4); X.fillStyle = fill; X.fill();
    X.beginPath(); X.moveTo(bx - 26, y + h / 2); X.lineTo(tailX, tailY); X.lineTo(bx + 26, y + h / 2); X.lineWidth = 7; X.strokeStyle = P.ink; X.lineJoin = 'round'; X.stroke();
  }
}
function milk(x, y, s, rot = 0) {
  withT(x, y, s, rot, () => {
    poly([[-34, -40], [34, -40], [34, 60], [-34, 60]]); fs(P.white, 6);
    poly([[-34, -40], [0, -78], [34, -40]]); fs(P.sky, 6);
    rr(-10, -92, 20, 18, 4); fs(P.sky, 5);
    rr(-34, -6, 68, 34, 0); fs(P.sky, 4);
    txt('দুধ', 0, 11, 26, P.ink, { w: 800 });
  });
}
function sack(x, y, s, c, label) {
  withT(x, y, s, 0, () => {
    X.beginPath(); X.moveTo(-50, 50); X.quadraticCurveTo(-62, -10, -36, -52); X.lineTo(36, -52); X.quadraticCurveTo(62, -10, 50, 50); X.closePath(); fs(c, 6);
    X.beginPath(); X.moveTo(-36, -52); X.quadraticCurveTo(0, -78, 36, -52); fs(c, 6);
    if (label) txt(label, 0, 6, 34, P.ink, { w: 800 });
  });
}
function bottle(x, y, s, c, label) {
  withT(x, y, s, 0, () => {
    X.beginPath(); X.moveTo(-30, 60); X.lineTo(-30, -20); X.quadraticCurveTo(-30, -44, -12, -54); X.lineTo(-12, -80); X.lineTo(12, -80); X.lineTo(12, -54); X.quadraticCurveTo(30, -44, 30, -20); X.lineTo(30, 60); X.closePath(); fs(c, 6);
    rr(-14, -96, 28, 18, 4); fs(P.tomato, 5); rr(-30, -6, 60, 40, 0); fs(P.white, 4); if (label) txt(label, 0, 14, 28, P.ink);
  });
}
function bowl(x, y, s, c, label) {
  withT(x, y, s, 0, () => {
    X.beginPath(); X.ellipse(0, -10, 56, 26, 0, Math.PI, TAU); fs(c, 5);
    X.beginPath(); X.moveTo(-60, -10); X.quadraticCurveTo(-56, 50, 0, 52); X.quadraticCurveTo(56, 50, 60, -10); X.closePath(); fs(P.sky, 6);
    if (label) txt(label, 0, 18, 30, P.ink);
  });
}
function card(x, y, w, h, c, label, size = 50, rot = 0) {
  withT(x, y, 1, rot, () => { rr(-w / 2 + 10, -h / 2 + 12, w, h, 22); X.fillStyle = P.ink; X.fill(); rr(-w / 2, -h / 2, w, h, 22); fs(c, 7); if (label) txt(label, 0, 4, size, P.ink); });
}
function padlock(x, y, s, open = 0) {
  withT(x, y, s, 0, () => {
    X.beginPath(); X.arc(0, -30 - open * 30, 30, Math.PI, 0); X.lineTo(30, -20 - open * 30); X.moveTo(-30, -30 - open * 30); X.lineTo(-30, -20 - open * 30); X.lineWidth = 22; X.strokeStyle = P.ink; X.stroke(); X.lineWidth = 11; X.strokeStyle = P.grey; X.stroke();
    rr(-46, -26, 92, 76, 14); fs(P.mustard, 7); circ(0, 6, 9); fs(P.ink, 0); rr(-4, 6, 8, 22, 3); fs(P.ink, 0);
  });
}
function progressBar(x, y, w, h, f, c, label) {
  rr(x, y, w, h, h / 2); fs(P.white, 7);
  if (f > 0.01) { X.save(); rr(x, y, w, h, h / 2); X.clip(); X.fillStyle = c; X.fillRect(x, y, w * f, h); X.globalAlpha = .25; for (let i = -2; i < w / 30 + 2; i++) line(x + i * 30 + (BOIL * 3 % 30), y + h + 4, x + i * 30 + 24 + (BOIL * 3 % 30), y - 4, 8, P.white); X.restore(); rr(x, y, w, h, h / 2); fs(null, 7); }
  if (label) txt(label, x + w / 2, y - 36, 40, P.ink, { w: 800 });
}
function confetti(t, t0, x, y, n = 40, seed = 1, spread = 600) {
  const p = t - t0; if (p < 0 || p > 2.4) return;
  const cols = [P.tomato, P.mustard, P.teal, P.pink, P.sky];
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (rnd(seed + i) - .5) * 2.4, v = spread * (.5 + rnd(seed + i * 2));
    const px = x + Math.cos(a) * v * p, py = y + Math.sin(a) * v * p + 700 * p * p;
    withT(px, py, 1, p * 8 * (rnd(i) - .5) * 3, () => { X.globalAlpha = clamp(2.4 - p); X.fillStyle = cols[i % 5]; X.fillRect(-9, -5, 18, 10); X.globalAlpha = 1; });
  }
}
function arrow(x1, y1, x2, y2, c = P.tomato, lw = 14, p = 1) {
  const ex = lerp(x1, x2, p), ey = lerp(y1, y2, p);
  X.beginPath(); X.moveTo(x1, y1); X.lineTo(ex, ey); X.lineCap = 'round'; X.lineWidth = lw + 12; X.strokeStyle = P.ink; X.stroke(); X.lineWidth = lw; X.strokeStyle = c; X.stroke();
  if (p > .2) { const a = Math.atan2(y2 - y1, x2 - x1); withT(ex, ey, 1, a, () => { poly([[10, 0], [-34, -28], [-34, 28]]); fs(c, 7); }); }
}
function stamp(x, y, text, t, t0, c = P.tomato, size = 120, rot = -.18) {
  const p = prog(t, t0, t0 + .22); if (p <= 0) return;
  const s = lerp(2.6, 1, E.out(p));
  withT(x, y, s, rot, () => {
    X.globalAlpha = clamp(p * 1.6);
    font(size, 800); const w = X.measureText(text).width + 80;
    rr(-w / 2, -size * .75, w, size * 1.5, 26); X.lineWidth = 14; X.strokeStyle = c; X.stroke();
    rr(-w / 2 + 16, -size * .75 + 16, w - 32, size * 1.5 - 32, 16); X.lineWidth = 5; X.stroke();
    txt(text, 0, 8, size, c); X.globalAlpha = 1;
  });
}
function label(s, x, y, size = 54, bg = P.mustard, rot = 0, sc = 1) {
  withT(x, y, sc, rot, () => {
    font(size, 800); const w = X.measureText(s).width + 56, h = size * 1.45;
    rr(-w / 2 + 8, -h / 2 + 10, w, h, h / 2); X.fillStyle = P.ink; X.fill();
    rr(-w / 2, -h / 2, w, h, h / 2); fs(bg, 6); txt(s, 0, 4, size, P.ink);
  });
}
function speedLines(cx, cy, n, r0, c = P.ink, a = .3) {
  X.save(); X.globalAlpha = a;
  for (let i = 0; i < n; i++) { const ang = rnd(i + BOIL * 3) * TAU, r1 = r0 + rnd(i * 3 + BOIL) * 200; line(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1, cx + Math.cos(ang) * (r1 + 300), cy + Math.sin(ang) * (r1 + 300), 6, c); }
  X.restore();
}
