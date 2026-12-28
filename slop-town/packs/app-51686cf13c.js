// Aircraft that now and then fly straight across the map: a small propeller plane, a helicopter, or a big jet so high
// up that it throws no shadow but leaves two contrails that spread and fade. One at a time, every half minute or so.
// Each is a little 3D model (flat-shaded parts, lit like the buildings) drawn in the game's iso projection, once for
// each of the 8 headings it can fly (along the tile axes and the diagonals), at 2x like the rest of the art. It flies
// along the heading it is drawn at. Low flyers also get a shadow: the model flattened onto the ground.
import { MAP } from 'slop/config.js';
import { rng, toScreen, edge } from 'slop/iso.js';
import { tone } from 'slop/kit.js';
import { SUN } from 'slop/shade.js';

const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const add = (scene, key, c) => { if (!scene.textures.exists(key)) scene.textures.addCanvas(key, c); };
const S = 2, Z = 26; // drawn at 2x; Z: game px of height per tile, so models are in tiles all round
const V = [1, 1, 32 / Z]; // the way to the viewer: a face whose normal points along it can be seen
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mid = (P) => P.reduce((m, p) => [m[0] + p[0] / P.length, m[1] + p[1] / P.length, m[2] + p[2] / P.length], [0, 0, 0]);
const NAVY = '#2b2f63', GLASS = '#7fd6ff', WHITE = '#f4f1ff', GREY = '#d6dbf2', ORANGE = '#ff8a3d', CORAL = '#ff6b5e', YELLOW = '#ffc94a', AMBER = '#f0a93a';

// headings: 0 runs along the map's x axis (screen down-right), then every 45 degrees round to 7
export const DIRS = 8;
export const DIRNAME = ['SE', 'S', 'SW', 'W', 'NW', 'N', 'NE', 'E'];
const heading = (k) => [Math.cos(k * Math.PI / 4), Math.sin(k * Math.PI / 4)];

// --- model parts, in the aircraft's own frame: x forward, y to the right, z up, all in tiles --------------------
// A part is a convex list of faces { P, col, a (alpha), two (seen from both sides) } and its middle (for outward
// normals). Parts are drawn back to front; top: drawn after the rest (props and rotors).
export const part = (faces, o = {}) => ({ faces, c: mid(faces.flatMap((f) => f.P)), top: !!o.top, layer: o.layer || 0 });
export const shift = (p, dx, dy, dz = 0) => part(p.faces.map((f) => ({ ...f, P: f.P.map(([x, y, z]) => [x + dx, y + dy, z + dz]) })), p);
// a body swept through sections [x, half width, half height, z of its middle]; col: colour or (section, around) => colour
export function loft(secs, col, n = 12) {
  const ring = ([x, r, h, zc]) => Array.from({ length: n }, (_, j) => { const a = (j - 0.5) * 2 * Math.PI / n; return [x, r * Math.cos(a), zc + h * Math.sin(a)]; });
  const R = secs.map(ring), faces = [], cf = typeof col === 'function' ? col : () => col;
  for (let i = 0; i + 1 < R.length; i++) for (let j = 0; j < n; j++) faces.push({ P: [R[i][j], R[i][(j + 1) % n], R[i + 1][(j + 1) % n], R[i + 1][j]], col: cf(i, j) });
  for (const i of [0, R.length - 1]) if (secs[i][1] > 0.004) faces.push({ P: R[i], col: cf(i, -1) });
  return part(faces);
}
// a flat plate: outline pts in the plane named (x and y for a wing, x and z for a fin), at depth d, t thick
export function plate(pts, plane, d, t, col) {
  const at = (p, e) => (plane === 'xy' ? [p[0], p[1], d + e] : [p[0], d + e, p[1]]);
  const A = pts.map((p) => at(p, t / 2)), B = pts.map((p) => at(p, -t / 2)), faces = [{ P: A, col }, { P: B, col }];
  for (let i = 0; i < pts.length; i++) faces.push({ P: [A[i], A[(i + 1) % pts.length], B[(i + 1) % pts.length], B[i]], col });
  return part(faces);
}
export const mirror = (pts) => pts.map(([x, y]) => [x, -y]);
const along = (c, a, b, pts) => pts.map(([p, q]) => [c[0] + a[0] * p + b[0] * q, c[1] + a[1] * p + b[1] * q, c[2] + a[2] * p + b[2] * q]);
// a thin double-sided blade from centre c out along b, w wide across a; or a disc of radius r in the plane of a and b
const blade = (c, a, b, len, w, col, al) => part([{ P: along(c, a, b, [[-w, 0], [w, 0], [w * 0.7, len], [-w * 0.7, len]]), col, two: true, a: al }], { top: true });
const disc = (c, a, b, r, col, al) => part([{ P: along(c, a, b, Array.from({ length: 28 }, (_, i) => [Math.cos(i / 28 * Math.PI * 2) * r, Math.sin(i / 28 * Math.PI * 2) * r])), col, two: true, a: al }], { top: true });

function jet() {
  const body = loft([[-0.8, 0.012, 0.02, 0.05], [-0.6, 0.055, 0.06, 0.02], [-0.3, 0.075, 0.075, 0], [0.55, 0.075, 0.075, 0], [0.7, 0.06, 0.058, -0.005], [0.8, 0.012, 0.012, -0.015]],
    (i, j) => (i === 4 && j >= 2 && j <= 4 ? NAVY : (i === 2 || i === 3) && (j === 0 || j === 6) ? '#3fb6ff' : WHITE));
  const wing = [[0.2, 0.05], [-0.18, 0.72], [-0.3, 0.72], [-0.12, 0.05]], tip = [[-0.17, 0.7], [-0.19, 0.74], [-0.31, 0.74], [-0.29, 0.7]];
  const tail = [[-0.55, 0.04], [-0.73, 0.27], [-0.81, 0.27], [-0.76, 0.04]];
  const engine = loft([[-0.02, 0.026, 0.026, -0.075], [0.04, 0.036, 0.036, -0.075], [0.19, 0.036, 0.036, -0.075], [0.2, 0.028, 0.028, -0.075]], (i) => (i === 3 ? NAVY : '#a7aed6'), 10);
  const parts = [body, plate([[-0.56, 0.06], [-0.76, 0.32], [-0.86, 0.32], [-0.8, 0.06]], 'xz', 0, 0.014, ORANGE)];
  for (const sd of [1, -1]) {
    const m = (p) => (sd > 0 ? p : mirror(p));
    parts.push(plate(m(wing), 'xy', -0.03, 0.016, GREY), plate(m(tip), 'xy', -0.03, 0.017, ORANGE), plate(m(tail), 'xy', 0.04, 0.012, GREY), shift(engine, 0, sd * 0.28));
  }
  return parts;
}

function plane(f) {
  const body = loft([[-0.34, 0.012, 0.014, 0.03], [-0.12, 0.04, 0.045, 0.01], [0.08, 0.055, 0.06, 0], [0.24, 0.052, 0.055, 0], [0.31, 0.03, 0.03, 0]],
    (i, j) => (i === 2 && j >= 2 && j <= 4 ? GLASS : CORAL));
  const parts = [body, plate([[-0.22, 0.04], [-0.3, 0.15], [-0.35, 0.15], [-0.34, 0.03]], 'xz', 0, 0.012, CORAL)];
  for (const sd of [1, -1]) {
    const m = (p) => (sd > 0 ? p : mirror(p));
    parts.push(plate(m([[0.16, 0.04], [0.16, 0.36], [0.04, 0.36], [0.04, 0.04]]), 'xy', 0.068, 0.014, WHITE), plate(m([[0.16, 0.36], [0.15, 0.43], [0.05, 0.43], [0.04, 0.36]]), 'xy', 0.068, 0.015, CORAL));
    parts.push(plate(m([[-0.26, 0.01], [-0.28, 0.14], [-0.33, 0.14], [-0.34, 0.01]]), 'xy', 0.03, 0.01, WHITE));
  }
  parts.push(loft([[0.31, 0.022, 0.022, 0], [0.34, 0.001, 0.001, 0]], NAVY, 8)); // spinner, then the propeller: two blades, or a blur
  if (f) parts.push(disc([0.335, 0, 0], [0, 1, 0], [0, 0, 1], 0.12, '#c9cde8', 0.4));
  else for (const sd of [1, -1]) parts.push(blade([0.335, 0, 0], [0, 0.6, -0.8], [0, 0.8 * sd, 0.6 * sd], 0.12, 0.014, NAVY));
  return parts;
}

function heli(f) {
  const skid = plate([[-0.1, -0.012], [0.14, -0.012], [0.17, 0.012], [-0.1, 0.012]], 'xy', -0.12, 0.012, '#3c4378');
  const parts = [
    loft([[-0.15, 0.04, 0.05, 0.03], [-0.07, 0.085, 0.085, 0.01], [0.04, 0.09, 0.09, 0], [0.12, 0.07, 0.07, -0.01], [0.17, 0.02, 0.03, -0.02]],
      (i, j) => (i >= 2 && j >= 0 && j <= 4 ? (j === 3 ? '#bfefff' : GLASS) : YELLOW)),
    loft([[-0.12, 0.028, 0.03, 0.04], [-0.5, 0.012, 0.014, 0.06]], AMBER, 8),
    plate([[-0.44, 0.05], [-0.5, 0.15], [-0.54, 0.15], [-0.53, 0.04]], 'xz', 0, 0.012, AMBER),
    plate([[-0.4, 0.09], [-0.4, -0.09], [-0.44, -0.09], [-0.44, 0.09]], 'xy', 0.06, 0.01, AMBER),
    loft([[-0.005, 0.014, 0.014, 0.1], [0.005, 0.014, 0.014, 0.1]], NAVY, 6), // rotor mast
    shift(skid, 0, 0.085), shift(skid, 0, -0.085),
  ];
  const tr = f * Math.PI / 4, ta = [Math.cos(tr), 0, Math.sin(tr)], tb = [-Math.sin(tr), 0, Math.cos(tr)]; // tail rotor, right of the fin
  for (const sd of [1, -1]) parts.push(blade([-0.52, 0.02, 0.1], ta, tb.map((q) => q * sd), 0.07, 0.008, NAVY));
  parts.push(disc([0, 0, 0.13], [1, 0, 0], [0, 1, 0], 0.46, '#ffffff', 0.16)); // main rotor: a faint disc and four blades
  for (let k = 0; k < 4; k++) { const a = (k + f / 4) * Math.PI / 2 + 0.3; parts.push(blade([0, 0, 0.135], [-Math.sin(a), Math.cos(a), 0], [Math.cos(a), Math.sin(a), 0], 0.46, 0.016, NAVY, 0.9)); }
  return parts;
}

// size: tiles per model unit, h: height above the ground in game px, speed: tiles a second, depth: jets fly over the
// clouds (7) and birds (8), the others under them. trail: where the contrails start, in model units.
export const AIR = {
  plane: { name: 'small plane', model: plane, size: 1.7, h: 120, speed: 3, depth: 7.8, frames: 2, fps: 18 },
  heli: { name: 'helicopter', model: heli, size: 1.5, h: 80, speed: 2.4, depth: 7.6, frames: 4, fps: 26 },
  jet: { name: 'large plane', model: jet, size: 1.4, h: 330, speed: 5, depth: 9.2, frames: 1, trail: [[-0.04, 0.28, -0.075], [-0.04, -0.28, -0.075]] },
};
export const skyAlpha = (high, h) => 1 - 0.92 * high * Math.min(1, h / 140); // see Air.update
export const TRAIL = { life: 9, every: 0.07 }; // seconds a contrail lasts, and between its points
export const FEET = {}; // texture key -> the model's middle, as a fraction of the canvas: its origin in game

// a model point, turned to angle ang on the map and scaled, to tiles [u, v, z]
const turn = (ang, size) => { const c = Math.cos(ang), s = Math.sin(ang); return ([x, y, z]) => [(x * c - y * s) * size, (x * s + y * c) * size, z * size]; };
const place = (o, k) => turn(k * Math.PI / 4, o.size);
// where model point p ends up on screen, in game px from the model's middle
// the same for any model point at angle ang and size (ships use it too)
export const project = (size, ang, p) => { const [u, v, z] = turn(ang, size)(p); return [(u - v) * 32, (u + v) * 16 - z * Z]; };
export const offset = (kind, k, p) => { const [u, v, z] = place(AIR[kind], k)(p); return [(u - v) * 32, (u + v) * 16 - z * Z]; };

// Draw parts (already placed) to a canvas. shadow: every face flattened onto z = 0, in black.
function render(parts, shadow = false) {
  const pr = ([u, v, z]) => [(u - v) * 32 * S, ((u + v) * 16 - (shadow ? 0 : z) * Z) * S];
  const all = parts.flatMap((p) => p.faces.flatMap((f) => f.P.map(pr))).concat([[0, 0]]);
  const x0 = Math.min(...all.map((p) => p[0])) - 4, y0 = Math.min(...all.map((p) => p[1])) - 4;
  const c = mk(Math.ceil(Math.max(...all.map((p) => p[0])) - x0 + 4), Math.ceil(Math.max(...all.map((p) => p[1])) - y0 + 4)), x = c.getContext('2d');
  const depth = (P) => dot(mid(P), V), order = [...parts].sort((a, b) => (a.layer || 0) - (b.layer || 0) || a.top - b.top || dot(a.c, V) - dot(b.c, V));
  for (const p of order) {
    const faces = [];
    for (const f of p.faces) {
      if (shadow) { faces.push({ f, col: '#000', a: f.a !== undefined && f.a < 0.3 ? 0.45 : 1 }); continue; }
      let n = cross(sub(f.P[1], f.P[0]), sub(f.P[2], f.P[0]));
      if (f.two ? dot(n, V) < 0 : dot(n, sub(mid(f.P), p.c)) < 0) n = n.map((q) => -q);
      if (dot(n, V) <= 1e-9) continue; // turned away
      const m = Math.hypot(...n) || 1, [nu, nv, nz] = n.map((q) => q / m);
      const lit = nz * nz * 1.05 + nv * nv * (nv > 0 ? 0.9 : 1.08) + nu * nu * (nu > 0 ? 0.74 : 1.1); // as kit.js lights walls
      faces.push({ f, col: tone(f.col, lit), a: f.a ?? 1 });
    }
    faces.sort((a, b) => depth(a.f.P) - depth(b.f.P));
    for (const { f, col, a } of faces) {
      x.globalAlpha = a; x.fillStyle = col; x.beginPath();
      f.P.forEach((q, i) => { const [px, py] = pr(q); x[i ? 'lineTo' : 'moveTo'](px - x0, py - y0); }); x.closePath(); x.fill();
      if (a === 1) { x.strokeStyle = col; x.lineWidth = 0.6; x.stroke(); } // closes hairline gaps between faces
    }
  }
  x.globalAlpha = 1;
  return { canvas: c, foot: [-x0 / c.width, -y0 / c.height] };
}

// Cuts a face at the water (z = 0), keeping what is above it.
function above(P) {
  const out = [];
  P.forEach((a, i) => {
    const b = P[(i + 1) % P.length];
    if (a[2] >= 0) out.push(a);
    if ((a[2] >= 0) !== (b[2] >= 0)) { const t = a[2] / (a[2] - b[2]); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0]); }
  });
  return out;
}
// draws model parts turned to angle ang on the map, size tiles per model unit (or their shadow); for the birds and
// the sea too. o.pitch tips the nose up (radians, negative is down), o.lift raises it (model units) and o.wet cuts
// away all of it that is under the water, so a whale's back or a leaping dolphin rises out of it.
export function drawModel(parts, ang, size, shadow = false, o = {}) {
  const at = turn(ang, size), c = Math.cos(o.pitch || 0), s = Math.sin(o.pitch || 0), up = o.lift || 0;
  const tip = ([x, y, z]) => at([x * c - z * s, y, x * s + z * c + up]);
  return render(parts.map((p) => {
    const q = part(p.faces.map((f) => ({ ...f, P: f.P.map(tip) })), p);
    return o.wet ? { ...q, faces: q.faces.map((f) => ({ ...f, P: above(f.P) })).filter((f) => f.P.length > 2) } : q;
  }).filter((p) => p.faces.length), shadow);
}
// draws one aircraft at heading k, frame f (or its shadow)
export function drawAir(kind, k, f = 0, shadow = false) {
  const o = AIR[kind], at = place(o, k);
  return render(o.model(f).map((p) => part(p.faces.map((q) => ({ ...q, P: q.P.map(at) })), p)), shadow);
}
// textures: plane<k>f<f>, heli<k>f<f>, jet<k>f0 for each heading k, and shadows planeS<k>, heliS<k>
export function makeAirArt(scene) {
  for (const [kind, o] of Object.entries(AIR)) for (let k = 0; k < DIRS; k++) {
    for (let f = 0; f < o.frames; f++) { const b = drawAir(kind, k, f); FEET[`${kind}${k}f${f}`] = b.foot; add(scene, `${kind}${k}f${f}`, b.canvas); }
    if (kind !== 'jet') { const b = drawAir(kind, k, 0, true); FEET[`${kind}S${k}`] = b.foot; add(scene, `${kind}S${k}`, b.canvas); }
  }
}

// Contrails: each is a list of points {x, y, t}. A point is pale where it was just laid down (the trail forms a little
// way behind the engine), then the line widens and fades out over TRAIL.life seconds. g is a Phaser Graphics, or
// anything with lineStyle / beginPath / moveTo / lineTo / strokePath.
export function drawTrails(g, trails, now, fade = null) { // fade(x, y): 0..1, how much of the trail shows there
  for (const pts of trails) for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], age = now - (a.t + b.t) / 2, k = age / TRAIL.life;
    if (k >= 1) continue;
    const alpha = 0.62 * Math.min(1, age / 0.5) * (1 - k) ** 1.5 * (fade ? fade((a.x + b.x) / 2, (a.y + b.y) / 2) : 1);
    if (alpha < 0.004) continue;
    g.lineStyle(1.6 + k * 7, 0xffffff, alpha); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.strokePath();
  }
}

export class Air {
  constructor(scene, seed = 1) {
    this.scene = scene; this.r = rng(seed * 7 + 3); this.craft = null; this.trails = [];
    this.g = scene.add.graphics().setDepth(9.1);
    // ?fly=jet|plane|heli sends one straight away, through the middle of the map; ?fly=jet:4 also picks its heading
    const [want, dir] = (new URLSearchParams(location.search).get('fly') || '').split(':');
    this.first = AIR[want] ? { kind: want, k: dir === undefined ? null : Number(dir) % DIRS } : null; this.next = this.first ? 1 : 8 + this.r() * 10;
  }

  // A straight line across the map along one of the 8 headings, a bit off centre. It comes in just past the map's
  // edge and leaves just past the other (the jet, drawn far above its spot, from further out).
  launch(kind, now, pick = null) {
    const sc = this.scene, o = AIR[kind], r = this.r, n = MAP.n, k = pick?.k ?? Math.floor(r() * DIRS), [dx, dy] = heading(k), off = pick ? 0 : (r() - 0.5) * n * (k % 2 ? 0.9 : 0.6);
    const mx = n / 2 - dy * off, my = n / 2 + dx * off, m = kind === 'jet' ? 14 : 5;
    const slab = (p, d) => Math.abs(d) < 1e-6 ? [-1e9, 1e9] : [(-m - p) / d, (n + m - p) / d].sort((a, b) => a - b);
    const [a0, a1] = slab(mx, dx), [b0, b1] = slab(my, dy), s0 = Math.max(a0, b0), s1 = Math.min(a1, b1);
    const key = `${kind}${k}f0`, s = sc.add.image(0, 0, key).setOrigin(...FEET[key]).setScale(0.5).setDepth(o.depth);
    s.setLighting(false); // it is far above the street lamps, so it must not catch their light: main.js tints it with the sky instead
    const sh = kind === 'jet' ? null : sc.add.image(0, 0, `${kind}S${k}`).setOrigin(...FEET[`${kind}S${k}`]).setScale(0.5).setDepth(4.5).setAlpha(0.16);
    this.craft = { kind, o, k, s, sh, x0: mx + dx * s0, y0: my + dy * s0, dx, dy, len: s1 - s0, t0: now, ph: r() * 6, pts: o.trail ? o.trail.map(() => []) : null, last: 0 };
    if (this.craft.pts) this.trails.push(...this.craft.pts);
  }

  // high: how far zoomed in (0 out .. 1 in). Like the clouds, things high up fade out as you zoom in, the higher the
  // more, leaving their shadows on the ground.
  update(now, high = 0) {
    if (!this.craft && now > this.next) {
      const roll = this.r(), kind = this.first?.kind || (roll < 0.4 ? 'plane' : roll < 0.7 ? 'jet' : 'heli');
      this.launch(kind, now, this.first); this.first = null;
    }
    const c = this.craft;
    if (c) {
      const o = c.o, dist = (now - c.t0) * o.speed, wob = c.kind === 'heli' ? Math.sin(now * 0.7 + c.ph) * 0.6 : 0;
      const p = toScreen(c.x0 + c.dx * dist - c.dy * wob, c.y0 + c.dy * dist + c.dx * wob), h = o.h + (c.kind === 'jet' ? 0 : Math.sin(now * 1.3 + c.ph) * 4);
      const key = `${c.kind}${c.k}f${Math.floor(now * (o.fps || 1)) % o.frames}`;
      c.s.setTexture(key).setOrigin(...FEET[key]).setPosition(p.x, p.y - h).setAlpha(skyAlpha(high, h) * edge(p.x, p.y - h, 0.5));
      c.sh?.setPosition(p.x + h * SUN.x, p.y + h * SUN.y).setAlpha(0.16 * SUN.k * edge(p.x + h * SUN.x, p.y + h * SUN.y, 0.5)); // away from the sun
      if (c.pts && now - c.last >= TRAIL.every) { // a new point behind each engine, where it is now
        c.last = now;
        o.trail.forEach((q, i) => { const [ox, oy] = offset(c.kind, c.k, q); c.pts[i].push({ x: p.x + ox, y: p.y - h + oy, t: now }); });
      }
      if (dist > c.len) { c.s.destroy(); c.sh?.destroy(); this.craft = null; this.next = now + 20 + this.r() * 25; }
    }
    for (const pts of this.trails) { while (pts.length && now - pts[0].t > TRAIL.life) pts.shift(); } // drop faded points
    this.trails = this.trails.filter((pts) => pts.length || c?.pts?.includes(pts));
    this.g.clear().setAlpha(skyAlpha(high, AIR.jet.h)); drawTrails(this.g, this.trails, now, edge);
  }
}
//# sourceURL=slop-town/src/air.js
// All art is generated at runtime on canvases: terrain tiles, beaches and clouds. No image files to load.
import { TW, TH, MAP, LH, MAXL } from 'slop/config.js';
import { rng, toScreen, level } from 'slop/iso.js';

import { blank as mk } from 'slop/canvas.js';
const T = [32, 0], R = [64, 16], B = [32, 32], L = [0, 16], C = [32, 16];
const lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
const diamond = (ctx) => { ctx.beginPath(); ctx.moveTo(...T); ctx.lineTo(...R); ctx.lineTo(...B); ctx.lineTo(...L); ctx.closePath(); };
const inside = (x, y) => Math.abs(x - 32) / 32 + Math.abs(y - 16) / 16 < 0.88;

// Water: a plain rippled tile. Beaches are not per tile: the coast is traced as one smooth outline (see coast()).
function water(seed) {
  const c = mk(TW, TH), ctx = c.getContext('2d'), r = rng(900 + seed);
  ctx.fillStyle = '#2f86d4'; diamond(ctx); ctx.fill(); ctx.save(); diamond(ctx); ctx.clip();
  ctx.lineCap = 'round'; ctx.lineWidth = 1.6; ctx.strokeStyle = '#3f95de';
  for (let i = 0; i < 3; i++) { const x = 10 + r() * 40, y = 6 + r() * 18, l = 4 + r() * 5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + l, y + l / 2); ctx.stroke(); }
  ctx.restore();
  return c;
}

// Outline of all land as closed loops of tile corners (land on the right-hand side, water around the map edge),
// then every corner is rounded with a curve: convex land points and concave coves both come out soft.
function coast(terrain) {
  // Past the map's edge each tile repeats the nearest one, for a margin of P tiles: land and rivers that reach the edge
  // carry on under the frame instead of getting a beach along the border.
  const n = terrain.length, P = 2, cl = (v) => Math.max(0, Math.min(n - 1, v));
  const isLand = (x, y) => x >= -P && y >= -P && x < n + P && y < n + P && terrain[cl(y)][cl(x)] !== 'w';
  const out = new Map(), add = (a, b) => { const k = a.join(); (out.get(k) || out.set(k, []).get(k)).push(b); };
  for (let y = -P; y < n + P; y++) for (let x = -P; x < n + P; x++) {
    if (!isLand(x, y)) continue;
    if (!isLand(x, y - 1)) add([x, y], [x + 1, y]);
    if (!isLand(x + 1, y)) add([x + 1, y], [x + 1, y + 1]);
    if (!isLand(x, y + 1)) add([x + 1, y + 1], [x, y + 1]);
    if (!isLand(x - 1, y)) add([x, y + 1], [x, y]);
  }
  const path = new Path2D(), mid = (p, q) => [(p.x + q.x) / 2, (p.y + q.y) / 2];
  for (const [k, outs] of out) {
    while (outs.length) {
      const pts = []; let cur = k.split(',').map(Number), nxt = outs.pop();
      for (;;) {
        pts.push(toScreen(cur[0], cur[1]));
        const list = out.get(nxt.join()); cur = nxt;
        if (cur.join() === k) break;
        nxt = list.pop();
      }
      const m = pts.length, start = mid(pts[m - 1], pts[0]);
      path.moveTo(...start);
      for (let i = 0; i < m; i++) { const q = mid(pts[i], pts[(i + 1) % m]); path.quadraticCurveTo(pts[i].x, pts[i].y, q[0], q[1]); }
      path.closePath();
    }
  }
  return path;
}

let waters;
function init() { waters ??= [water(0), water(1), water(2)]; } // the same three every time: made once

// Land: each tile is two flat triangles between its four raised corners, every triangle shaded by which way it faces
// (light from the upper left and above), so hills read as simple faceted slopes. A few blades of grass are sprinkled
// on top, following the ground.
const LAND = { g0: [106, 196, 105], g1: [102, 192, 103], g2: [110, 200, 108], d: [199, 154, 100] };
const SPECK = { g: ['#8fe08a', '#4fa857', '#a6ea98'], d: ['#dbb27c', '#a97d4c', '#b88a55'] };
const SUN = (() => { const v = [-0.57, -0.19, 1], m = Math.hypot(...v); return v.map((a) => a / m); })();
const ZS = 0.4; // one height level, in tile widths, for the lighting
export function facet(a, b, c) { // brightness of a triangle given as [u, v, level] corners; 1 for flat ground
  const ux = b[0] - a[0], uy = b[1] - a[1], uz = (b[2] - a[2]) * ZS, vx = c[0] - a[0], vy = c[1] - a[1], vz = (c[2] - a[2]) * ZS;
  let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; if (nz < 0) { nx = -nx; ny = -ny; nz = -nz; }
  const m = Math.hypot(nx, ny, nz); return Math.max(0.8, Math.min(1.14, 1 + ((nx * SUN[0] + ny * SUN[1] + nz * SUN[2]) / m - SUN[2]) * 0.8));
}
const rgb = ([r, g, b], f) => `rgb(${Math.min(255, r * f) | 0},${Math.min(255, g * f) | 0},${Math.min(255, b * f) | 0})`;
const rgba = ([r, g, b], f, a) => `rgba(${Math.min(255, r * f) | 0},${Math.min(255, g * f) | 0},${Math.min(255, b * f) | 0},${a})`;

// Where two kinds of ground meet they run into one another instead of stopping at the tile's edge: grass into dirt and
// dirt into grass, and the beach's sand up into whatever land is behind it. Each tile takes a wash of its neighbour's
// colour, strongest at the edge (or corner) they share and gone BLEND of a tile in; the two washes meet half and half
// on the edge itself, so the join is a soft band a tile wide. The blades sprinkled on top change over the same way.
const BLEND = 0.62, SAND = [241, 220, 164];
const MIX = { g: 0.5, d: 0.5, w: 0.78 }; // how much of the neighbour shows at the shared edge (sand comes up strongest)
const groundOf = (terrain, x, y) => { const n = terrain.length, k = terrain[Math.max(0, Math.min(n - 1, y))][Math.max(0, Math.min(n - 1, x))]; return k[0]; }; // 'g', 'd' or 'w'; past the edge, the nearest tile
// What runs into tile (x, y) from its neighbours: [{ kind, edge: [u or v, at] } or { kind, corner: [u, v] }], empty for most tiles
export function seams(terrain, x, y) {
  const me = groundOf(terrain, x, y), out = [], at = (i, j) => { const k = groundOf(terrain, x + i, y + j); return k === me ? null : k; };
  const W = at(-1, 0), E = at(1, 0), N = at(0, -1), S = at(0, 1);
  if (W) out.push({ kind: W, edge: ['u', x, 1] }); if (E) out.push({ kind: E, edge: ['u', x + 1, -1] });
  if (N) out.push({ kind: N, edge: ['v', y, 1] }); if (S) out.push({ kind: S, edge: ['v', y + 1, -1] });
  for (const [i, j, a, b] of [[-1, -1, W, N], [1, -1, E, N], [1, 1, E, S], [-1, 1, W, S]]) { const k = at(i, j); if (k && a !== k && b !== k) out.push({ kind: k, corner: [x + (i > 0 ? 1 : 0), y + (j > 0 ? 1 : 0)] }); } // touching only at a corner
  return out;
}
// how much of each neighbour shows at (u, v), 0 to 1: the strongest of what reaches that far
export function seamAt(list, u, v) {
  let best = 0, kind = null;
  for (const s of list) { const d = s.edge ? Math.abs((s.edge[0] === 'u' ? u : v) - s.edge[1]) : Math.hypot(u - s.corner[0], v - s.corner[1]), w = MIX[s.kind] * Math.max(0, 1 - d / BLEND); if (w > best) { best = w; kind = s.kind; } }
  return { w: best, kind };
}

// Water everywhere, then the beach (foam, sand, shallows) stroked along the coast outline, then the land. Tiles next to
// water are always flat; those are clipped to the rounded coastline. Raised tiles come after, back to front, and the
// two front edges of the map get an earth wall under any raised ground.
function paintTerrain(ctx, terrain, path, ox, oy, cw, ch) {
  const n = terrain.length, tile = (x, y, img) => {
    const s = toScreen(x, y), px = s.x - TW / 2 - ox, py = s.y - oy;
    if (px < cw && py < ch && px + TW > 0 && py + TH > 0) ctx.drawImage(img, px, py);
  };
  const P = (u, v, l) => { const s = toScreen(u, v); return [s.x, s.y - l * LH]; };
  const fill = (pts, col) => { ctx.fillStyle = ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(...pts[0]); for (const p of pts.slice(1)) ctx.lineTo(...p); ctx.closePath(); ctx.fill(); ctx.lineWidth = 0.8; ctx.stroke(); };
  const flat = (x, y) => !level(terrain, x, y) && !level(terrain, x + 1, y) && !level(terrain, x + 1, y + 1) && !level(terrain, x, y + 1);
  // The neighbours' colours washed over a tile (see seams). Each piece of the tile (the whole of it, or its two
  // triangles where it is folded) is drawn in tile coordinates, so a wash is a plain gradient away from an edge or
  // out from a corner, whatever the slope; it is shaded like the ground under it.
  const wash = (c, pieces, join) => {
    for (const t of pieces) {
      const [[u0, v0, l0], [u1, v1, l1], [u2, v2, l2]] = t, [X0, Y0] = P(u0, v0, l0), [X1, Y1] = P(u1, v1, l1), [X2, Y2] = P(u2, v2, l2);
      const det = (u1 - u0) * (v2 - v0) - (u2 - u0) * (v1 - v0), a = ((X1 - X0) * (v2 - v0) - (X2 - X0) * (v1 - v0)) / det, cc = ((X2 - X0) * (u1 - u0) - (X1 - X0) * (u2 - u0)) / det;
      const b = ((Y1 - Y0) * (v2 - v0) - (Y2 - Y0) * (v1 - v0)) / det, d = ((Y2 - Y0) * (u1 - u0) - (Y1 - Y0) * (u2 - u0)) / det, f = facet(t[0], t[1], t[2]);
      ctx.save(); ctx.beginPath(); t.forEach((q, i) => ctx[i ? 'lineTo' : 'moveTo'](...P(...q))); ctx.closePath(); ctx.clip();
      ctx.transform(a, b, cc, d, X0 - a * u0 - cc * v0, Y0 - b * u0 - d * v0); // from here on: tile coordinates
      for (const s of join) {
        const col = s.kind === 'w' ? SAND : s.kind === 'd' ? LAND.d : LAND.g1, top = MIX[s.kind]; let g;
        if (s.edge) { const [ax, at, dir] = s.edge, to = at + dir * BLEND; g = ax === 'u' ? ctx.createLinearGradient(at, 0, to, 0) : ctx.createLinearGradient(0, at, 0, to); }
        else g = ctx.createRadialGradient(s.corner[0], s.corner[1], 0, s.corner[0], s.corner[1], BLEND);
        g.addColorStop(0, rgba(col, f, top)); g.addColorStop(0.45, rgba(col, f, top * 0.42)); g.addColorStop(1, rgba(col, f, 0));
        ctx.fillStyle = g; ctx.fillRect(c[0][0] - 0.05, c[0][1] - 0.05, 1.1, 1.1);
      }
      ctx.restore();
    }
  };
  const land = (x, y) => {
    const s = toScreen(x, y);
    if (s.x - TW / 2 > ox + cw || s.x + TW / 2 < ox || s.y - MAXL * LH > oy + ch || s.y + TH < oy) return;
    const k = terrain[y][x], base = LAND[k], c = [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]].map(([u, v]) => [u, v, level(terrain, u, v)]);
    const tris = c[3][2] === c[1][2] ? [[c[3], c[0], c[1]], [c[3], c[1], c[2]]] : [[c[0], c[1], c[2]], [c[0], c[2], c[3]]]; // fold along the level diagonal
    for (const t of tris) fill(t.map((q) => P(...q)), rgb(base, facet(...t)));
    const join = seams(terrain, x, y);
    if (join.length) wash(c, c[0][2] + c[2][2] === c[1][2] + c[3][2] ? [c] : tris, join); // (a tile that lies in one plane is washed in one piece)
    const r = rng(x * 7919 + y * 104729 + 17), cols = SPECK[k[0]]; ctx.lineWidth = 1.4;
    for (let i = 0; i < 10; i++) {
      const u = 0.1 + r() * 0.8, v = 0.1 + r() * 0.8, l = ((c[0][2] * (1 - u) + c[1][2] * u) * (1 - v) + (c[3][2] * (1 - u) + c[2][2] * u) * v);
      const [px, py] = P(x + u, y + v, l), near = join.length ? seamAt(join, x + u, y + v) : null, other = near && r() < near.w * 1.5 ? near.kind : null; // near a join, some of the neighbour's blades
      if (other === 'w') continue; // sand grows nothing
      ctx.strokeStyle = (other ? SPECK[other] : cols)[Math.floor(r() * cols.length)];
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + (r() - 0.5) * 2, py - 2.5); ctx.stroke();
    }
  };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) tile(x, y, waters[(x * 7 + y * 3) % 3]);
  ctx.save(); ctx.translate(-ox, -oy); ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(120,205,240,.6)'; ctx.lineWidth = 34; ctx.stroke(path);   // shallows
  ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 16; ctx.stroke(path);  // foam line
  ctx.strokeStyle = '#f1dca4'; ctx.lineWidth = 13; ctx.stroke(path);                // sand
  ctx.save(); ctx.clip(path);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (terrain[y][x] !== 'w' && flat(x, y)) land(x, y);
  ctx.restore();
  for (let d = 0; d < 2 * n - 1; d++) for (let x = Math.max(0, d - n + 1); x <= Math.min(d, n - 1); x++) { const y = d - x; if (terrain[y][x] !== 'w' && !flat(x, y)) land(x, y); }
  for (let i = 0; i < n; i++) { // earth walls along the two front edges
    for (const [a, b, f] of [[[n, i], [n, i + 1], 0.72], [[i, n], [i + 1, n], 0.88]]) {
      const la = level(terrain, ...a), lb = level(terrain, ...b);
      if (la || lb) fill([P(...a, la), P(...b, lb), P(...b, 0), P(...a, 0)], rgb([168, 116, 72], f));
    }
  }
  ctx.restore();
}

// Paints the whole map into 2x2 big canvas textures (one draw each, instead of thousands of sprites). Land and
// water are on the same plane. A generator (see pace.js): it yields after each texture, and returns their
// [key, x, y, scale]. The keys carry tag, so the next map can be painted while this one is still on screen; the
// caller removes a map's textures once it is done with them.
// The ground's squares: SIDE-pixel textures, each covering SIDE / res of the map, a power of two so none is padded
// out (see mipTextures); at res 0.5 (small screens, little memory) a quarter of the memory for a softer ground.
// [{ i, ox, oy, cw }]: the square's number, its top left on the map and its width there.
const SIDE = 1024;
export function groundSquares(res = 1) {
  const { n } = MAP, X0 = -n * (TW / 2), Y0 = -MAXL * LH, W = n * TW, H = n * TH + TH + MAXL * LH, cw = SIDE / res, out = [];
  for (let cy = 0, i = 0; cy * cw < H; cy++) for (let cx = 0; cx * cw < W; cx++, i++) out.push({ i, ox: X0 + cx * cw, oy: Y0 + cy * cw, cw });
  return out;
}
// Paints the ground's squares that pick(square) wants (all of them by default), under keys of their own
// (terrain<tag>:<i>). Each is added to keys as [key, x, y, scale] as soon as it is made, so a job stopped half way
// still says what it made. Yields [share, [made, of]]; returns keys. paint (see paint.js and painters.js) does the
// painting: here, a square at a time, or in painters (workers) beside the page, several at once, which hand back
// each picture to be turned into a texture here; while one is on its way this yields its promise (see pace.js).
export function* bakeTerrainSteps(scene, terrain, res = 1, tag = '', pick = () => true, keys = [], paint = paintHere) {
  const todo = groundSquares(res).filter(pick);
  yield* inTurn(paint, todo.map((q) => ['ground', terrain, res, q]), (pic, d) => {
    const { i, ox, oy } = todo[d];
    keys.push([texture(scene, `terrain${tag}:${i}`, pic), ox, oy, 1 / res]);
    return [(d + 1) / todo.length, [d + 1, todo.length]];
  });
  return keys;
}
// One square of the ground (see groundSquares): a SIDE-pixel canvas.
export function paintGround(terrain, res, { ox, oy, cw }) {
  init();
  const c = mk(SIDE, SIDE), ctx = c.getContext('2d');
  ctx.scale(res, res); paintTerrain(ctx, terrain, coastOf(terrain), ox, oy, cw, cw);
  return c;
}
// a picture made here or by a painter, as a texture under key (which it replaces): returns key
function texture(scene, key, pic) {
  if (scene.textures.exists(key)) scene.textures.remove(key);
  const tex = scene.textures.createCanvas(key, pic.width, pic.height); tex.getContext().drawImage(pic, 0, 0); pic.close?.(); tex.refresh(); // (a painter's picture is let go once copied)
  scene.textures.shed?.(tex.canvas); // (nothing reads the ground or the surf back: see mipTextures)
  return key;
}
// The jobs one after another, in order: each painted (or its promise yielded until it is) and handed to use(picture,
// index), whose answer is yielded. Painters are given them all at once, to work on side by side.
export function* inTurn(paint, jobs, use) {
  const asked = paint.ahead ? jobs.map((j) => j && paint(...j)) : [];
  for (const p of asked) p?.catch?.(() => {}); // one not waited for yet may fail (dropped: see painters.js); it is heard when its turn comes
  for (const [i, j] of jobs.entries()) {
    let pic = !j ? undefined : paint.ahead ? asked[i] : paint(...j); // (no job: nothing to paint for that one)
    if (pic && typeof pic.then === 'function') pic = yield pic;
    yield use(pic, i);
  }
}
// what can be painted (see paint.js, which has the rest), and painting it here, now
export const GROUND_JOBS = { ground: paintGround, lap: paintLap };
export const paintHere = (kind, ...args) => GROUND_JOBS[kind](...args);
// the coast's outline, worked out once per map
const coasts = new WeakMap();
const coastOf = (terrain) => { let p = coasts.get(terrain); if (!p) coasts.set(terrain, (p = coast(terrain))); return p; };

// Clouds as you see them from above in a city builder: a flat cluster of round puffs lying over the land, in the
// Kurzgesagt manner. Flat colours, no outline, no gradient: a white top, a pale shade on the side away from the sun
// and a blue-lilac underside peeking out below, which gives the cloud its thickness.
const CW = 380, CH = 220;
const puffs = (seed) => {
  const r = rng(seed), n = 6 + Math.floor(r() * 3), list = [[190, 98, 50 + r() * 10]];
  for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + r() * 0.5, d = 0.55 + r() * 0.45; list.push([190 + Math.cos(a) * 105 * d, 98 + Math.sin(a) * 36 * d, 28 + r() * 24]); }
  return list;
};
function sil(ctx, list, dx = 0, dy = 0) {
  ctx.beginPath();
  for (const [x, y, rad] of list) { ctx.moveTo(x + dx + rad, y + dy); ctx.arc(x + dx, y + dy, rad, 0, Math.PI * 2); }
  ctx.fill();
}
function cloud(scene, key, seed) {
  const tex = scene.textures.createCanvas(key, CW, CH), ctx = tex.getContext(), list = puffs(seed), top = mk(CW, CH), t = top.getContext('2d');
  t.fillStyle = '#dfe9f8'; sil(t, list); t.globalCompositeOperation = 'source-atop'; t.fillStyle = '#ffffff'; sil(t, list, -9, -12);
  ctx.fillStyle = '#a3b9e6'; sil(ctx, list, 0, 16); ctx.drawImage(top, 0, 0);
  tex.refresh();
}
// Soft cloud shadow: the same shape, heavily blurred so the edge is diffuse.
function shadow(scene, key, seed) {
  const pad = 60, tex = scene.textures.createCanvas(key, CW + pad * 2, CH + pad * 2), ctx = tex.getContext();
  ctx.filter = 'blur(22px)'; ctx.fillStyle = '#fff'; ctx.translate(pad, pad); sil(ctx, puffs(seed));
  tex.refresh();
}
export function makeClouds(scene) {
  for (let i = 0; i < 3; i++) if (!scene.textures.exists('cloud' + i)) { cloud(scene, 'cloud' + i, 100 + i * 17); shadow(scene, 'shadow' + i, 100 + i * 17); }
}

// Lapping water: three frames of one wave at growing reach up the beach, baked half size. Each is a thin sheet of
// water with a bright foam edge leading it. Life fades them in sequence so the wave runs up the sand and sinks away.
// A generator like bakeTerrainSteps: it yields after each frame of each quarter, and returns out, [{ key, c, f, x, y, k }] (k: the scale it is shown at),
// which has each frame added as soon as it is drawn.
// res: how sharp, as a share of the map's own size (the surf is soft: half is plenty, a quarter where memory is short).
export function* bakeLapSteps(scene, terrain, tag = '', out = [], paint = paintHere, res = 0.5) {
  const quarters = []; for (let c = 0; c < 4; c++) for (let f = 0; f < 3; f++) quarters.push([c, f]);
  yield* inTurn(paint, quarters.map(([c, f]) => ['lap', terrain, c, f, res]), (pic, i) => {
    const [c, f] = quarters[i], { x, y } = lapQuarter(c);
    out.push({ key: texture(scene, `lap${tag}:${c}_${f}`, pic), c, f, x, y, k: 1 / res });
    return [out.length / 12, [out.length, 12]];
  });
  return out;
}
// where quarter c of the map starts, and its size
function lapQuarter(c) {
  const { n } = MAP, X0 = -n * (TW / 2), W = n * TW, H = n * TH + TH, cw = W / 2, ch = H / 2;
  return { x: X0 + (c % 2) * cw, y: Math.floor(c / 2) * ch, cw, ch };
}
// frame f of the surf on quarter c of the map, at res of its size
export function paintLap(terrain, c, f, res = 0.5) {
  const { x, y, cw, ch } = lapQuarter(c), pic = mk(cw * res, ch * res), ctx = pic.getContext('2d');
  ctx.scale(res, res); ctx.translate(-x, -y); drawLap(ctx, coastOf(terrain), f);
  return pic;
}
function drawLap(ctx, path, f) {
  const w = [46, 32, 19][f]; ctx.lineJoin = 'round';
  ctx.strokeStyle = '#fff'; ctx.lineWidth = w; ctx.stroke(path);                                   // foam edge...
  ctx.globalCompositeOperation = 'destination-out'; ctx.lineWidth = w - 7; ctx.stroke(path);
  ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = 'rgba(190,235,255,.4)'; ctx.stroke(path); // ...with a sheet of water behind it
  ctx.globalCompositeOperation = 'destination-out'; ctx.strokeStyle = ctx.fillStyle = '#000'; ctx.lineWidth = [34, 13, 5][f]; ctx.stroke(path); ctx.fill(path);
  ctx.globalCompositeOperation = 'source-over';
}

// For the catalog page: a water tile, a small patch of terrain, and one surf frame along that patch's coast.
export const waterTile = (i) => water(i);
export function paintSample(ctx, terrain, ox, oy, cw, ch) { init(); paintTerrain(ctx, terrain, coast(terrain), ox, oy, cw, ch); }
export function lapSample(ctx, terrain, f, ox, oy) { ctx.save(); ctx.translate(-ox, -oy); drawLap(ctx, coast(terrain), f); ctx.restore(); }
//# sourceURL=slop-town/src/art.js
// The picture store: what the painters (see painters.js and paint.js) have painted, kept in the browser between
// visits (IndexedDB), so a town opened again is put up from its pictures instead of painted afresh. Only a picture
// that is not in the store is painted; it is stored as it goes back to the page.
//
// A picture is found by what it is a picture of: the job's name and its arguments (a building's spec, a square of
// the ground with a hash of the map's terrain in place of the terrain). So a town that has changed since the last
// visit only has its new buildings painted.
//
// The store is named by the drawing code: a built copy (tools/build.mjs) hashes src/paint.js and every module it
// imports into packs.json's `art`, and each value of it is a store of its own. Change how anything is drawn and the
// next visit starts an empty store; the old one is deleted (prune). To throw every store away without changing any
// drawing, bump EPOCH (it is in the hash). From the source tree there is no `art`, and nothing is stored.
export const EPOCH = 1;
const PICS = 'pics', KEEP_VISITS = 4; // a picture no visit has asked for in this many visits is let go
// At most this many bytes of pictures. Past it, the pictures asked for longest ago go first, and of those the biggest.
// A big town (15 years, some 700 buildings) takes about 22 MB, 12 of them its ground; with the saved town (a few
// hundred KB: see save.js) the game keeps at most about 25 MB in the browser.
export const BUDGET = 24 * 1024 * 1024;
const PREFIX = 'slop-town:art:';
export const storeName = (art) => PREFIX + art;

const done = (r) => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
function open(name) {
  const r = indexedDB.open(name, 1);
  r.onupgradeneeded = () => r.result.createObjectStore(PICS);
  return done(r);
}

// A short hash of a text (cyrb53), for a map's terrain in a picture's key.
export function hashText(s) {
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}
// a terrain's hash: its rows and what it carries beside them (its heights, its kind)
export const terrainHash = (t) => hashText(JSON.stringify(Object.entries(t)));

// In a painter: the store, or null where there is none (a private window, storage turned off, no `art`). Every
// call quietly does nothing once the store has failed: the pictures are then just painted.
export async function artStore(opts) {
  if (!opts?.name || typeof indexedDB === 'undefined') return null;
  let db; try { db = await open(opts.name); } catch { return null; }
  const visit = opts.visit ?? 0;
  const tx = (mode) => db.transaction(PICS, mode).objectStore(PICS);
  return {
    async get(key) {
      try {
        const rec = await done(tx('readonly').get(key)); if (!rec) return undefined;
        if (rec.seen !== visit) { rec.seen = visit; tx('readwrite').put(rec, key); } // asked for on this visit: kept on, if there is room
        return rec.pic;
      } catch { return undefined; }
    },
    async put(key, pic, bytes) { try { await done(tx('readwrite').put({ pic, seen: visit, bytes }, key)); } catch { /* full, or gone: painted again next time */ } },
  };
}

// On the page, once the game is going: every other drawing code's store goes, and so does any picture no recent
// visit has asked for (the splash's maps are never stored, but a player's old towns and buildings since knocked
// down would be kept for ever). Then, if what is left is over budget, the pictures asked for longest ago go, the
// biggest first, until it is not. Returns { pictures, bytes } as left, or undefined.
export async function prune(name, visit, budget = BUDGET) {
  if (!name || typeof indexedDB === 'undefined') return;
  try {
    for (const d of (await indexedDB.databases?.()) ?? []) if (d.name?.startsWith(PREFIX) && d.name !== name) indexedDB.deleteDatabase(d.name);
    const db = await open(name), left = [];
    await new Promise((ok) => {
      const r = db.transaction(PICS, 'readwrite').objectStore(PICS).openCursor();
      r.onsuccess = () => {
        const c = r.result; if (!c) return ok();
        if (c.value.seen < visit - KEEP_VISITS) c.delete(); else left.push({ key: c.key, seen: c.value.seen, bytes: c.value.bytes ?? 0 });
        c.continue();
      };
      r.onerror = () => ok();
    });
    const out = overBudget(left, budget);
    if (out.length) { const store = db.transaction(PICS, 'readwrite').objectStore(PICS); for (const k of out) store.delete(k); }
    const gone = new Set(out), kept = left.filter((p) => !gone.has(p.key));
    db.close();
    return { pictures: kept.length, bytes: kept.reduce((n, p) => n + p.bytes, 0) };
  } catch { /* nothing to tidy */ }
}
// which pictures ([{ key, seen, bytes }]) to let go to come within budget: the least recently asked for, the biggest first
export function overBudget(pics, budget = BUDGET) {
  let total = pics.reduce((n, p) => n + p.bytes, 0); const out = [];
  for (const p of [...pics].sort((a, b) => a.seen - b.seen || b.bytes - a.bytes)) { if (total <= budget) break; out.push(p.key); total -= p.bytes; }
  return out;
}
//# sourceURL=slop-town/src/artcache.js
// Buildings for every zone and lot size. Zoned tiles are grouped into lots (packLots): 1x1, 1x2, 2x2 and 3x3.
// Each zone has a building for each size; a 2x2 lot also has a land value (low, medium or high) that picks one of
// three buildings, and a 3x3 lot is always the zone's heavy (dense) building. Every building is drawn from a small
// spec: its kind, a variant seed for the details, the colour theme (homes only use it), turn and drop.
import { rng, level } from 'slop/iso.js';
import { LH } from 'slop/config.js';
import { kit, C, LEAVES, tone, mix } from 'slop/kit.js';
import { THEMES, homeSpec, drawHome, describe as describeHome } from 'slop/homes.js';
import { abandoned, drawRubble } from 'slop/ruin.js';

import { SIZES, nightspot } from 'slop/lots.js';
import { blank } from 'slop/canvas.js';
export { SIZES };
export const VALUES = ['low', 'medium', 'high'];
export const KINDS = {
  r: { '1x1': 'home', '1x2': 'duplex', low: 'flats', medium: 'family', high: 'villa', '3x3': 'tower' },
  c: { '1x1': 'shop', '1x2': 'shoprow', low: 'gas', medium: 'office', high: 'glass', '3x3': 'skyscraper' },
  i: { '1x1': 'workshop', '1x2': 'warehouse', low: 'oldworks', medium: 'factory', high: 'cleantech', '3x3': 'plant' },
};
export const NAMES = {
  home: 'house', duplex: 'duplex', flats: 'walk-up flats', family: 'row of townhouses', villa: 'villa', tower: 'apartment tower',
  shop: 'corner shop', shoprow: 'shop row', gas: 'gas station', office: 'office block', glass: 'glass offices', skyscraper: 'skyscraper',
  workshop: 'workshop', warehouse: 'warehouse', oldworks: 'old works', factory: 'factory', cleantech: 'clean-tech plant', plant: 'heavy plant',
};
const SHOP = { walls: ['#f4f1ff', '#ffe9d6', '#e3f0ff', '#fff6d8', '#e6f7ec'], accents: ['#ff5d73', '#3fb6ff', '#ffb238', '#7a5cff', '#2fbf8f'] };
const WORKS = { walls: ['#c9cbd9', '#b9c4d6', '#d8c8b4', '#aab3cb'], roofs: ['#7d86a8', '#8c6b5a', '#5f7d8c', '#6b6f99'], accents: ['#ff8a3d', '#ffd23f', '#3fb6ff', '#ff5d73'] };
const GLASS = ['#3f7fd8', '#2fa3b8', '#5b6fd8', '#3a9ad0'];
// a place that keeps late hours: dark wood and brick, warm lamplit windows, a lit sign
const NIGHT = { walls: ['#8a4a3c', '#6b4a6b', '#4f5d7a', '#9c5a2b', '#3f6b5a'], accents: ['#ff5fa2', '#ffd23f', '#3fd0c9', '#ff8a3d'], awnings: ['#7a2e3a', '#2e5a3f', '#2b3566', '#5b2a86'], glass: '#f2b45a', hi: '#ffe3a8', frame: '#2a2230' };

// A building spec for a lot. long: a 1x2 lot running along the map's y axis. face: the side its front should be on,
// 'x' or 'y' (the two the viewer sees: see City.facing), or nothing to leave that to the building's own look. Every
// building is drawn with its front (door, path, car park) on its +v side, which is the map's y side, or its x side
// when turned; a home's door may be on either wall. A 1x2's front is always on its long side.
// night: a shop or shop row that keeps late hours (a tavern, a bar: see nightspot); by default from the lot's place (x, y).
export function lotSpec({ zone, size, value = 'medium', seed, theme = 'mixed', drop = 0, long = false, face = null, x, y, night: night0 }) {
  const kind = KINDS[zone][size === '2x2' ? value : size];
  if (kind === 'home') { const h = homeSpec(seed, theme); return { kind, ...h, turn: face ? (h.door === 'v') === (face === 'x') : h.turn, drop }; }
  const r = rng(seed), keys = Object.keys(THEMES);
  const t = zone !== 'r' ? undefined : THEMES[theme] ? theme : keys[Math.floor(r() * keys.length)];
  const turn = size === '1x2' ? long : r() < 0.5, night = night0 ?? (x !== undefined && nightspot(kind, x, y, seed));
  return { kind, zone, size, value: size === '2x2' ? value : undefined, theme: t, seed, turn: size !== '1x2' && face ? face === 'x' : turn, drop, ...(night ? { night: true } : {}) };
}

// Draws a spec. Returns { canvas, foot, desc }.
export function drawBuilding(spec) {
  if (spec.kind === 'home') return { ...drawHome(spec), desc: describeHome(spec) };
  const r = rng(spec.seed * 7 + 1), pick = (a) => a[Math.floor(r() * a.length)];
  const [fu, fv] = SIZES[spec.size], p = THEMES[spec.theme] ?? THEMES.meadow;
  const out = GEN[spec.kind]({ r, pick, p, spec, fu, fv });
  return { ...out.K.done(), desc: out.desc + (spec.drop ? ` · on a ${spec.drop}px slope` : '') };
}

// The same building left empty (see ruin.js): no smoke from its chimneys, and no lit windows at night.
let still = false;
export function drawRuin(spec) {
  still = true; let b; try { b = drawBuilding(spec); } finally { still = false; }
  let h = 7; for (const ch of JSON.stringify(spec)) h = (Math.imul(h, 31) + ch.charCodeAt(0)) | 0; // a home's spec has no seed: its look is the seed
  return { ...abandoned(b, h & 0xfffff), desc: b.desc + ' · abandoned' };
}
const ruins = new Map();
// a picture's texture, with its normal map, and its height map as a second texture (key|h: see shade.js)
export const addTexture = (scene, key, b) => {
  for (const k of [key, key + '|h']) if (scene.textures.exists(k)) scene.textures.remove(k);
  const t = scene.textures.addCanvas(key, b.canvas); if (b.normal) t?.setDataSource?.(b.normal);
  if (b.height && !scene.textures.shed) scene.textures.addCanvas(key + '|h', b.height); // (only the finest shadows read it, and they are not drawn where memory is short)
};
// The textures below are made once per look, from pictures painted here or handed in already painted (art: what the
// matching *Art function returns, made by a painter beside the page: see painters.js).
// The texture of a lot's building once abandoned, made once per look like buildingTexture. Returns { key, foot }.
export const ruinKey = (spec) => 'ruin:' + JSON.stringify(spec);
export function ruinTexture(scene, spec, art) {
  const key = ruinKey(spec);
  if (!scene.textures.exists(key) || !ruins.has(key)) { const b = art ?? drawRuin(spec); addTexture(scene, key, b); ruins.set(key, { foot: b.foot, cast: b.cast ?? [] }); }
  return { key, ...ruins.get(key) };
}
// The texture of a fallen building on a lot of a by b tiles (a along the map's x axis). Returns { key, foot }.
export const rubbleKey = (a, b, seed = 1) => `rubble:${a}x${b}:${seed}`;
export function rubbleTexture(scene, a, b, seed = 1, art) {
  const key = rubbleKey(a, b, seed);
  if (!scene.textures.exists(key) || !ruins.has(key)) { const d = art ?? drawRubble(a, b, seed); addTexture(scene, key, d); ruins.set(key, { foot: d.foot, cast: [] }); }
  return { key, ...ruins.get(key) };
}

const feet = new Map();
// The pictures of a building: { canvas, normal, foot, lights }. lights are two pictures of the same size with a random
// share of the windows lit in each (half for a house, more for bigger buildings) (for the night; a building swaps
// between them now and then, so the windows come and go), or null for a building with no windows.
export function buildingArt(spec) {
  const b = drawBuilding(spec), r = rng((spec.seed | 0) * 31 + 9), lights = [], base = [], cols = [];
  const lit = spec.night ? 0.97 : Math.min(0.82, 0.45 + (b.glow?.length || 0) * 0.012); // a house has half its windows lit, a block or tower most of them; a place open late nearly all
  for (let v = 0; v < 2 && b.glow?.length; v++) {
    const c = blank(b.canvas.width, b.canvas.height), x = c.getContext('2d');
    x.shadowBlur = 5;
    b.glow.forEach((q, i) => {
      base[i] ??= r() < lit; if (v && r() < 0.14) base[i] = !base[i]; // the second picture differs by a few windows only
      if (!base[i]) return;
      const col = (cols[i] ??= r() < 0.15 ? '#bfe3ff' : r() < 0.3 ? '#ffe9a8' : '#ffc968'); // mostly warm lamps, a few cool screens
      x.fillStyle = x.shadowColor = col; x.beginPath(); q.forEach(([px, py], i) => x[i ? 'lineTo' : 'moveTo'](px, py)); x.closePath(); x.fill();
    });
    lights.push(c);
  }
  return { canvas: b.canvas, normal: b.normal, height: b.height, foot: b.foot, lights: lights.length ? lights : null, cast: b.cast ?? [], bays: b.bays ?? [] };
}
// The texture for a spec, made once and shared by every building that looks the same. Returns { key, foot, lights }:
// lights are the keys of its two night pictures (see buildingArt), or null.
export const buildingKey = (spec) => 'b:' + JSON.stringify(spec);
export function buildingTexture(scene, spec, art) {
  const key = buildingKey(spec);
  if (!scene.textures.exists(key) || !feet.has(key)) {
    const b = art ?? buildingArt(spec), lights = [];
    addTexture(scene, key, b);
    // (half size where memory is short: see mipTextures)
    for (const [v, c] of (b.lights ?? []).entries()) { const lk = `${key}:lit${v}`; if (scene.textures.exists(lk)) scene.textures.remove(lk); const T = scene.textures, w = c.width, h = c.height, t = T.addCanvas(lk, T.half?.(c) ?? c); if (T.half) t?.get().setSize(w / 2, h / 2, 0, 0); T.shed?.(t?.getSourceImage()); lights.push(lk); }
    feet.set(key, { foot: b.foot, lights: lights.length ? lights : null, cast: b.cast ?? [], bays: b.bays ?? [] });
  }
  return { key, ...feet.get(key) };
}

const storeys = (n) => `${n} storey${n > 1 ? 's' : ''}`;
const GEN = {
  // ---------------------------------------------------------------------------------------------- residential
  duplex({ r, pick, p, spec }) {
    const K = kit(2, 1, spec.turn, 70), st = r() < 0.5 ? 2 : 1, H = 1 + st * 13, wallA = pick(p.walls), wallB = r() < 0.5 ? wallA : pick(p.walls), roofCol = pick(p.roofs), hip = r() < 0.35;
    K.pad(spec.drop, C.lawn);
    const doors = [-0.27, 0.51]; // one door per home, each beside a window
    for (const u of doors) K.rect(u - 0.06, u + 0.06, 0.16, 0.465, 1.02, C.paving); // paths to the doors
    const halves = [[-0.78, 0, wallA], [0, 0.78, wallB]].map(([u0, u1, col], h) => {
      const b = K.box(u0, u1, -0.36, 0.16, 1, H, col), du = doors[h];
      K.panel(b, 'v', du - 0.095, du + 0.095, 1, 11.2, p.trim); K.panel(b, 'v', du - 0.075, du + 0.075, 1, 10.2, pick(p.doors));
      K.win(b, 'v', du - 0.25, 7.5, 0.07, 3.2, { trim: p.trim, glass: p.glass });
      for (let k = 1; k < st; k++) K.wins(b, 'v', 2, 1 + k * 13 + 6.5, 0.07, 3.2, { trim: p.trim, glass: p.glass });
      return b;
    });
    for (let k = 0; k < st; k++) K.win(halves[1], 'u', -0.1, 1 + k * 13 + 6.5, 0.07, 3.2, { trim: p.trim, glass: p.glass });
    const R = K.roof({ u0: -0.78, u1: 0.78, v0: -0.36, v1: 0.16, z1: H }, 8, hip, roofCol, wallB);
    for (const u of [-0.08, 0.04]) K.box(u - 0.035, u + 0.035, -0.13, -0.07, R.z(0.03), R.top + 4, p.chimney);
    for (const [a, b] of [[-0.94, -0.36], [-0.18, 0.42], [0.6, 0.94]]) K.box(a, b, 0.4, 0.45, 1, 5, C.hedge);
    return { K, desc: `two homes under one ${hip ? 'hip' : 'gable'} roof · ${storeys(st)} · front hedge` };
  },
  flats({ r, pick, p, spec }) {
    const K = kit(2, 2, spec.turn, 90), st = 3 + (r() < 0.4 ? 1 : 0), sh = 12, H = 1 + st * sh, wall = mix(pick(p.walls), '#b8b4c8', 0.35);
    K.pad(spec.drop, C.lawnDry);
    K.park(0.5, 0.88, -0.85, 0.55, { out: 'v', at: 0.69, w: 0.3, bays: 5 });
    K.rect(-0.3, -0.12, 0.3, 0.95, 1.02, C.concrete);
    const b = K.box(-0.85, 0.35, -0.85, 0.3, 1, H, wall);
    for (let k = 0; k < st; k++) {
      const z = 1 + k * sh + 6;
      K.wins(b, 'v', 5, z, 0.055, 2.8, { trim: '#e9e6f2', glass: p.glass, skip: k === 0 ? [2] : [] });
      K.wins(b, 'u', 4, z, 0.055, 2.8, { trim: '#e9e6f2', glass: p.glass });
    }
    K.panel(b, 'v', -0.31, -0.11, 1, 10.5, '#8b8fa8'); K.panel(b, 'v', -0.29, -0.13, 1, 9.5, pick(p.doors));
    K.box(-0.33, -0.09, 0.3, 0.4, 11, 12.5, '#d6d3e2'); // door canopy
    const z = K.flatRoof(b, '#d6d3e2', '#9a9db8');
    K.box(-0.6, -0.4, -0.65, -0.45, z, z + 5, '#c3c1d3'); // stair housing
    K.cyl(0.05, -0.3, 0.1, z, z + 7, '#9aa0bd', '#b9bed6');
    for (const [u, col] of [[0.1, '#4f8f5a'], [0.2, '#7a7f99']]) K.box(u - 0.04, u + 0.04, 0.36, 0.44, 1, 5, col); // bins
    K.tree(-0.65, 0.7, 1, 0.9, LEAVES[2]);
    return { K, desc: `walk-up flats · ${storeys(st)} · dry lawn, bins, a small car park` };
  },
  // a terrace: four narrow two-storey homes in a row, one household to each, with a front garden and a door apiece
  family({ r, pick, p, spec }) {
    const K = kit(2, 2, spec.turn, 80), roofCol = pick(p.roofs), o = { trim: p.trim, glass: p.glass }, H = 27, n = 4, w = 1.8 / n, base = pick(p.walls);
    K.pad(spec.drop, C.lawn);
    K.tree(-0.8, -0.82, 1, 0.95, pick(LEAVES)); if (r() < 0.6) K.tree(0.55, -0.85, 1, 0.8, pick(LEAVES)); // back gardens
    const homes = [];
    for (let k = 0; k < n; k++) {
      const u0 = -0.9 + k * w, u1 = u0 + w, wall = r() < 0.5 ? base : mix(base, pick(p.walls), 0.6), du = k % 2 ? u1 - 0.12 : u0 + 0.12;
      K.rect(du - 0.05, du + 0.05, 0.12, 0.965, 1.02, C.paving); // the path to the door
      const b = K.box(u0, u1, -0.55, 0.12, 1, H, wall);
      K.panel(b, 'v', du - 0.06, du + 0.06, 1, 11.2, p.trim); K.panel(b, 'v', du - 0.045, du + 0.045, 1, 10.2, pick(p.doors));
      K.win(b, 'v', k % 2 ? u0 + 0.16 : u1 - 0.16, 7.5, 0.07, 3.2, o); K.wins(b, 'v', 2, 20, 0.06, 3.2, o);
      if (k < n - 1) K.box(u1 - 0.008, u1 + 0.008, 0.12, 0.92, 1, 4.5, C.hedge); // the hedge between two front gardens
      homes.push(b);
    }
    K.wins(homes[n - 1], 'u', 2, 7.5, 0.07, 3.2, o); K.wins(homes[n - 1], 'u', 2, 20, 0.07, 3.2, o);
    const R = K.roof({ u0: -0.9, u1: 0.9, v0: -0.55, v1: 0.12, z1: H }, 9, r() < 0.3, roofCol, base);
    for (let k = 1; k < n; k++) { const u = -0.9 + k * w; K.box(u - 0.035, u + 0.035, -0.25, -0.18, R.z(0.03), R.top + 4, p.chimney); } // a chimney on each party wall
    K.box(-0.965, 0.965, 0.92, 0.965, 1, 4.5, C.hedge);
    return { K, desc: 'terrace · four two-storey homes in a row, a front garden and a door each, chimneys on the party walls' };
  },
  villa({ r, pick, p, spec }) {
    const K = kit(2, 2, spec.turn, 90), wall = mix(pick(p.walls), '#ffffff', 0.4), roofCol = pick(p.roofs), o = { trim: p.trim, glass: p.glass };
    K.pad(spec.drop, C.lawnRich);
    K.box(-0.965, 0.965, -0.965, -0.9, 1, 7, C.hedge); K.box(-0.965, -0.9, -0.9, 0.965, 1, 7, C.hedge);
    K.cypress(0.8, -0.8, 1, 1.1); K.cypress(-0.8, 0.8, 1, 1.1);
    K.rect(0.17, 0.92, 0.08, 0.85, 1.02, C.paving); K.rect(0.24, 0.85, 0.16, 0.77, 1.04, C.pool);
    for (let i = 0; i < 3; i++) K.rect(0.3 + i * 0.18, 0.38 + i * 0.18, 0.24, 0.29, 1.06, '#a8ecff');
    K.rect(0.0, 0.13, 0.05, 0.965, 1.02, C.paving);
    const main = K.box(-0.75, 0.4, -0.75, 0.0, 1, 31, wall);
    K.wins(main, 'v', 4, 23, 0.055, 4.4, { ...o, skip: [] }); K.wins(main, 'v', 4, 8.5, 0.055, 4.4, { ...o, skip: [2] });
    K.wins(main, 'u', 3, 23, 0.055, 4.4, o); K.wins(main, 'u', 3, 8.5, 0.055, 4.4, o);
    K.panel(main, 'v', 0.0, 0.13, 1, 14, pick(p.doors));
    K.roof(main, 11, true, roofCol, wall, false, 0.08);
    const wing = K.box(-0.75, -0.3, 0.0, 0.42, 1, 15, wall); K.wins(wing, 'v', 2, 8, 0.06, 4, o); K.wins(wing, 'u', 2, 8, 0.06, 4, o);
    K.flatRoof(wing, '#ffffff', '#c8d9b8'); K.box(-0.7, -0.35, 0.37, 0.4, 17.5, 20, '#dfefff');
    for (const u of [-0.02, 0.15]) K.box(u - 0.02, u + 0.02, 0.1, 0.14, 1, 16, '#ffffff'); // porch columns
    K.box(-0.05, 0.18, -0.0, 0.16, 16, 18.5, '#ffffff');
    for (const v of [0.25, 0.45]) K.box(-0.2, -0.08, v - 0.04, v + 0.04, 1, 2.5, '#ffffff'); // sun loungers
    K.cyl(-0.15, 0.62, 0.012, 1, 12, '#ffffff'); K.cyl(-0.15, 0.62, 0.12, 12, 12.2, pick(p.roofs), pick(p.roofs), 10, 3);
    K.box(-0.9, -0.05, 0.91, 0.965, 1, 4, C.hedge); K.box(0.18, 0.965, 0.91, 0.965, 1, 4, C.hedge); K.box(0.91, 0.965, -0.85, 0.91, 1, 4, C.hedge);
    K.tree(0.75, -0.25, 1, 0.9, pick(LEAVES));
    return { K, desc: 'villa · hip roof, tall windows, porch, pool with loungers, hedged garden' };
  },
  tower({ r, pick, p, spec }) {
    const K = kit(3, 3, spec.turn, 190), st = 8 + Math.floor(r() * 5), sh = 11, H = 1 + 14 + (st - 1) * sh, wall = pick(p.walls), acc = pick(p.roofs);
    K.pad(spec.drop, C.paving);
    K.rect(-1.42, -0.3, 0.3, 1.42, 1.02, C.lawn); K.park(0.45, 1.3, 0.2, 1.15, { out: 'v', at: 0.7, w: 0.3, bays: 4, row: 1 });
    const b = K.box(-1.25, 0.2, -1.25, 0.05, 1, H, wall);
    K.ribbon(b, 'v', 2.5, 12, p.glass, '#ffffff'); K.ribbon(b, 'u', 2.5, 12, p.glass, '#ffffff');
    for (let k = 1; k < st; k++) {
      const z0 = 15 + (k - 1) * sh;
      for (const side of ['u', 'v']) {
        K.wins(b, side, 5, z0 + 6, 0.06, 2.8, { trim: null, glass: p.glass, margin: 0.06 });
        K.panel(b, side, ...(side === 'u' ? [b.v0 + 0.08, b.v1 - 0.08] : [b.u0 + 0.08, b.u1 - 0.08]), z0, z0 + 2.4, acc, 1, 0.05); // balcony band
      }
    }
    const z = K.flatRoof(b, '#ffffff', '#a7abc6');
    K.box(-0.9, -0.5, -0.9, -0.55, z, z + 8, '#d9d6e6'); K.cyl(-0.2, -0.75, 0.12, z, z + 9, '#9aa0bd', '#b9bed6');
    const low = K.box(0.35, 1.3, -1.3, -0.3, 1, 1 + 3 * 12, mix(wall, '#ffffff', 0.2));
    for (let k = 0; k < 3; k++) { K.wins(low, 'v', 4, 1 + k * 12 + 6, 0.06, 3, { trim: '#ffffff', glass: p.glass }); K.wins(low, 'u', 4, 1 + k * 12 + 6, 0.06, 3, { trim: '#ffffff', glass: p.glass }); }
    K.flatRoof(low, '#ffffff', '#8fcf88');
    for (const [u, v] of [[-1.15, 0.6], [-0.75, 1.0], [-1.2, 1.2], [-0.45, 0.55]]) K.tree(u, v, 1, 0.95, pick(LEAVES));
    return { K, desc: `apartment tower · ${storeys(st)} with balconies, a three-storey block, lawn and car park` };
  },

  // ---------------------------------------------------------------------------------------------- commercial
  shop({ r, pick, spec }) {
    if (spec.night) return GEN.tavern({ r, pick, spec });
    const K = kit(1, 1, spec.turn, 70), wall = pick(SHOP.walls), acc = pick(SHOP.accents), up = r() < 0.5, H = 1 + 15 + (up ? 12 : 0);
    K.pad(spec.drop, C.paving);
    const b = K.box(-0.38, 0.3, -0.38, 0.3, 1, H, wall);
    for (const side of ['v', 'u']) K.ribbon(b, side, 2, 11, '#6fa8ff', '#ffffff', 0.05, 0.16);
    K.panel(b, 'v', 0.08, 0.22, 1.5, 11, '#3a5aa8');
    K.awning(b, 'v', -0.34, 0.26, 14, 0.12, acc, '#ffffff', 6); if (r() < 0.6) K.awning(b, 'u', -0.34, 0.26, 14, 0.12, acc, '#ffffff', 6);
    if (up) for (const side of ['u', 'v']) K.wins(b, side, 2, 22.5, 0.06, 3, { glass: C.glass });
    const z = K.flatRoof(b, wall, '#a9acc9');
    const sb = K.box(-0.3, 0.22, 0.24, 0.29, z, z + 8, acc);
    for (let i = 0; i < 4; i++) K.panel(sb, 'v', -0.24 + i * 0.12, -0.16 + i * 0.12, z + 2.5, z + 5.5, '#ffffff');
    K.box(-0.25, -0.1, -0.25, -0.1, z, z + 4, '#c9cde0');
    K.box(0.36, 0.44, 0.36, 0.44, 1, 4, '#c9a07a'); K.tree(0.4, 0.4, 4, 0.45, LEAVES[0]);
    return { K, desc: `corner shop · ${up ? 'flat above' : 'one storey'} · shop windows, striped awning, rooftop sign` };
  },
  // a corner shop that keeps late hours: a tavern, a bar, a diner. Lamplit windows, a lantern sign over the side
  // street, a lit sign on the roof, barrels and a table under a parasol out front.
  tavern({ r, pick, spec }) {
    const K = kit(1, 1, spec.turn, 70), wall = pick(NIGHT.walls), acc = pick(NIGHT.accents), aw = pick(NIGHT.awnings), up = r() < 0.5, H = 1 + 15 + (up ? 12 : 0);
    const warm = { trim: NIGHT.frame, glass: NIGHT.glass, hi: NIGHT.hi };
    K.pad(spec.drop, C.paving);
    K.cyl(0.39, -0.28, 0.05, 1, 7, '#8a5a44', '#6b4a33', 10); K.cyl(0.39, -0.15, 0.05, 1, 7, '#8a5a44', '#6b4a33', 10); // barrels
    const b = K.box(-0.38, 0.3, -0.38, 0.3, 1, H, wall);
    K.panel(b, 'v', 0.1, 0.24, 1, 11.5, NIGHT.frame); K.panel(b, 'v', 0.12, 0.22, 1, 10.5, '#7a4a2e'); // the door
    for (const u of [-0.26, -0.06]) K.win(b, 'v', u, 7, 0.075, 3.6, warm);
    for (const v of [-0.22, 0.1]) K.win(b, 'u', v, 7, 0.075, 3.6, warm);
    K.awning(b, 'v', -0.36, 0.04, 13, 0.1, aw, NIGHT.hi, 4);
    if (up) for (const side of ['u', 'v']) K.wins(b, side, 2, 22.5, 0.06, 3, { glass: C.glass });
    K.box(0.3, 0.38, 0.215, 0.235, 12.5, 13.3, NIGHT.frame); const lan = K.box(0.345, 0.365, 0.14, 0.27, 7.5, 12.3, acc); // a sign hung over the side street
    K.panel(lan, 'u', 0.16, 0.25, 8.5, 11.3, NIGHT.hi);
    const z = K.flatRoof(b, wall, '#7d7a92');
    const sb = K.box(-0.32, 0.24, 0.22, 0.28, z, z + 9, NIGHT.frame);
    K.ribbon(sb, 'v', z + 2, z + 7, acc, NIGHT.frame, 0.05, 0.09); // the lit sign
    K.cyl(0.38, 0.38, 0.012, 1, 11, '#ffffff'); K.cyl(0.38, 0.38, 0.1, 11, 11.2, aw, aw, 10, 3); K.box(0.33, 0.43, 0.33, 0.43, 1, 4.5, '#8a5a44'); // a table under a parasol
    return { K, desc: `tavern · a corner bar ${up ? 'with rooms above' : 'of one storey'} · lamplit windows, a hanging sign, a lit sign on the roof, barrels and a table outside; open late` };
  },
  shoprow({ r, pick, spec }) {
    const K = kit(2, 1, spec.turn, 60), n = 2 + (r() < 0.5 ? 1 : 0), H = 1 + 17;
    K.pad(spec.drop, C.paving);
    K.park(-0.8, 0.8, 0.18, 0.38, { out: 'v', at: [-0.6, 0.6], w: 0.2, bays: 7, depth: 0.15 });
    const b = K.box(-0.9, 0.9, -0.42, 0.12, 1, H, pick(SHOP.walls));
    const bar = spec.night ? n - 1 : -1; // a row that keeps late hours has a bar at the end
    for (let i = 0; i < n; i++) {
      const a0 = -0.9 + (1.8 * i) / n, a1 = -0.9 + (1.8 * (i + 1)) / n, acc = pick(SHOP.accents);
      if (i === bar) {
        const lit = pick(NIGHT.accents);
        K.panel(b, 'v', a0 + 0.02, a1 - 0.02, 1, H, pick(NIGHT.walls), 0.95);
        K.panel(b, 'v', a1 - 0.2, a1 - 0.08, 1.5, 11, NIGHT.frame);
        for (const s of [a0 + 0.12, a0 + 0.3]) K.win(b, 'v', s, 7, 0.07, 3.6, { trim: NIGHT.frame, glass: NIGHT.glass, hi: NIGHT.hi });
        K.awning(b, 'v', a0 + 0.04, a1 - 0.04, 13, 0.1, pick(NIGHT.awnings), NIGHT.hi, 6);
        K.ribbon({ ...b, u0: a0 + 0.1, u1: a1 - 0.1, v1: b.v1 + 0.004 }, 'v', 14.3, 17.6, lit, NIGHT.frame, 0, 0.08); // the lit sign, over this shop only
        continue;
      }
      K.panel(b, 'v', a0 + 0.05, a1 - 0.05, 2, 11, '#6fa8ff'); K.panel(b, 'v', a0 + 0.05, a0 + 0.05 + (a1 - a0) * 0.3, 6, 11, C.glassHi, 0.95);
      K.panel(b, 'v', a1 - 0.2, a1 - 0.08, 1.5, 11, '#3a5aa8');
      K.awning(b, 'v', a0 + 0.04, a1 - 0.04, 14, 0.1, acc, '#ffffff', 6);
      K.panel(b, 'v', a0 + 0.1, a1 - 0.1, 14.5, 17.5, acc); K.panel(b, 'v', a0 + 0.16, a1 - 0.16, 15.4, 16.6, '#ffffff');
      if (i < n - 1) K.panel(b, 'v', a1 - 0.006, a1 + 0.006, 1, H, '#ffffff', 0.9);
    }
    K.ribbon(b, 'u', 2, 11, '#6fa8ff', '#ffffff', 0.08, 0.15);
    const z = K.flatRoof(b, '#ffffff', '#a9acc9');
    for (const u of [-0.5, 0.3]) K.box(u - 0.08, u + 0.08, -0.25, -0.1, z, z + 4, '#c9cde0');
    for (const [a, b] of [[-0.96, -0.83], [-0.37, 0.37], [0.83, 0.96]]) K.box(a, b, 0.41, 0.46, 1, 4, C.hedge);
    return { K, desc: `shop row · ${n} shops with awnings and signs${bar >= 0 ? ', the end one a bar open late with a lit sign' : ''}, a car park out front with two ways in` };
  },
  gas({ r, pick, spec }) {
    const K = kit(2, 2, spec.turn, 90), acc = pick(SHOP.accents);
    K.pad(spec.drop, C.paving);
    K.rect(-0.95, -0.62, -0.2, 0.95, 1.02, C.lawn);
    K.park(-0.5, 0.85, -0.25, 0.75, { out: 'v', at: [-0.25, 0.6], w: 0.24 });
    for (const v of [0.15, 0.45]) K.rect(0.15, 0.45, v - 0.05, v + 0.05, 1.03, '#c9cbe0');
    const k = K.box(-0.85, -0.1, -0.85, -0.38, 1, 16, '#f6f7ff');
    K.ribbon(k, 'v', 2, 11, '#6fa8ff', '#ffffff', 0.06, 0.15); K.panel(k, 'v', -0.3, -0.18, 1.5, 11, '#3a5aa8');
    K.panel(k, 'v', -0.82, -0.13, 12, 15, acc); K.wins(k, 'u', 2, 7, 0.06, 3);
    K.flatRoof(k, '#f6f7ff', '#a9acc9');
    const posts = [[0.05, 0.05], [0.55, 0.05], [0.05, 0.55], [0.55, 0.55]];
    K.box(0.03, 0.07, 0.03, 0.07, 1, 22, '#e9ebf6');
    for (const v of [0.15, 0.45]) { const pb = K.box(0.27, 0.33, v - 0.03, v + 0.03, 1, 9, '#f6f7ff', acc); K.panel(pb, 'u', v - 0.02, v + 0.02, 4, 7, acc); }
    for (const [u, v] of posts.slice(1)) K.box(u - 0.02, u + 0.02, v - 0.02, v + 0.02, 1, 22, '#e9ebf6');
    const cb = K.box(-0.12, 0.72, -0.12, 0.72, 22, 26, acc, '#f6f7ff'); K.panel(cb, 'v', -0.05, 0.65, 22.8, 25.2, '#ffffff'); K.panel(cb, 'u', -0.05, 0.65, 22.8, 25.2, '#ffffff');
    K.box(0.86, 0.9, -0.88, -0.84, 1, 38, '#9aa0bd'); const s = K.box(0.8, 0.96, -0.9, -0.82, 32, 46, acc);
    for (let i = 0; i < 3; i++) K.panel(s, 'u', -0.89, -0.83, 34 + i * 3.8, 36 + i * 3.8, '#ffffff');
    K.tree(-0.75, 0.75, 1, 0.8, LEAVES[2]);
    return { K, desc: 'gas station · a forecourt with a way in and a way out, canopy over two pumps, kiosk shop, price sign · low value' };
  },
  office({ r, pick, spec }) {
    const K = kit(2, 2, spec.turn, 110), st = 4 + Math.floor(r() * 2), sh = 11, H = 1 + 13 + (st - 1) * sh, wall = pick(SHOP.walls), glass = pick(GLASS), acc = pick(SHOP.accents);
    K.pad(spec.drop, C.paving);
    K.park(0.55, 0.88, -0.85, 0.5, { out: 'v', at: 0.72, w: 0.28, bays: 5, row: 1 });
    const b = K.box(-0.85, 0.42, -0.85, 0.35, 1, H, wall);
    for (const side of ['u', 'v']) { K.ribbon(b, side, 2, 12, '#6fa8ff', '#ffffff', 0.05, 0.14); for (let k = 1; k < st; k++) K.ribbon(b, side, 14 + (k - 1) * sh + 2.5, 14 + (k - 1) * sh + 8.5, glass, wall, 0.05, 0.13); }
    K.panel(b, 'v', -0.3, -0.12, 1.5, 11, '#2f4f9a');
    const z = K.flatRoof(b, wall, '#a9acc9');
    for (const [u, v] of [[-0.6, -0.6], [-0.2, -0.55], [-0.55, -0.1]]) K.box(u - 0.08, u + 0.08, v - 0.08, v + 0.08, z, z + 4.5, '#c9cde0');
    const sb = K.box(-0.5, 0.1, 0.28, 0.33, z, z + 7, acc); K.panel(sb, 'v', -0.42, 0.02, z + 2, z + 5, '#ffffff');
    for (const u of [-0.7, -0.35, 0.0, 0.3]) { K.box(u - 0.06, u + 0.06, 0.62, 0.74, 1, 4, '#c9cbe0'); K.tree(u, 0.68, 4, 0.6, LEAVES[0]); }
    return { K, desc: `office block · ${storeys(st)}, strip windows, glass lobby, car park and planters · medium value` };
  },
  glass({ r, pick, spec }) {
    const K = kit(2, 2, spec.turn, 170), st = 8 + Math.floor(r() * 3), sh = 11, H = 1 + st * sh, glass = pick(GLASS), frame = '#e9ecf8';
    K.pad(spec.drop, C.paving);
    for (let i = -2; i < 3; i++) K.rect(-0.95, 0.95, i * 0.36 - 0.02, i * 0.36 + 0.02, 1.02, '#d1d0e2');
    K.cyl(-0.55, 0.6, 0.2, 1, 3, '#c9cbe0', C.pool); K.cyl(-0.55, 0.6, 0.03, 3, 7, '#ffffff');
    const b = K.box(-0.7, 0.4, -0.7, 0.4, 1, H, glass);
    for (const side of ['u', 'v']) {
      const [a0, a1] = side === 'u' ? [b.v0, b.v1] : [b.u0, b.u1];
      K.panel(b, side, a0, a0 + (a1 - a0) * 0.35, 1, H, C.glassHi, 0.75);
      for (let k = 1; k < st; k++) K.panel(b, side, a0, a1, 1 + k * sh - 1.2, 1 + k * sh + 1.2, frame);
      for (let i = 1; i < 8; i++) { const s = a0 + ((a1 - a0) * i) / 8; K.panel(b, side, s - 0.005, s + 0.005, 1, H, frame); }
      K.panel(b, side, a0, a0 + 0.04, 1, H, frame); K.panel(b, side, a1 - 0.04, a1, 1, H, frame);
    }
    K.panel(b, 'v', -0.25, -0.05, 1, 10, '#2a3f7a');
    const top = K.box(-0.55, 0.25, -0.55, 0.25, H, H + 8, frame); K.panel(top, 'v', -0.5, 0.2, H + 2, H + 6, glass); K.panel(top, 'u', -0.5, 0.2, H + 2, H + 6, glass);
    K.flatRoof(top, frame, '#a9acc9', 1.5);
    for (const [u, v] of [[0.7, -0.6], [0.7, 0.1], [0.15, 0.75], [0.7, 0.75]]) K.tree(u, v, 1, 0.85, pick(LEAVES));
    return { K, desc: `glass offices · ${storeys(st)} curtain-wall tower on a plaza with a fountain · high value` };
  },
  skyscraper({ r, pick, spec }) {
    const K = kit(3, 3, spec.turn, 290), st = 14 + Math.floor(r() * 5), sh = 11, glass = pick(GLASS), frame = '#e9ecf8', wall = pick(SHOP.walls);
    K.pad(spec.drop, C.paving);
    for (let i = -3; i < 4; i++) K.rect(-1.45, 1.45, i * 0.4 - 0.02, i * 0.4 + 0.02, 1.02, '#d1d0e2');
    const pod = K.box(-1.3, 0.95, -1.3, 0.95, 1, 1 + 3 * 12, wall);
    for (const side of ['u', 'v']) { K.ribbon(pod, side, 2, 12, '#6fa8ff', '#ffffff', 0.06, 0.15); for (let k = 1; k < 3; k++) K.ribbon(pod, side, 1 + k * 12 + 2.5, 1 + k * 12 + 9, glass, wall, 0.06, 0.15); }
    const pz = K.flatRoof(pod, wall, '#8fcf88');
    const H = pz + st * sh, b = K.box(-1.0, 0.5, -1.0, 0.5, pz, H, glass);
    for (const side of ['u', 'v']) {
      K.panel(b, side, -1.0, -0.45, pz, H, C.glassHi, 0.72);
      for (let k = 1; k < st; k++) K.panel(b, side, -1.0, 0.5, pz + k * sh - 1, pz + k * sh + 1, frame);
      for (let i = 1; i < 10; i++) { const s = -1.0 + 0.15 * i; K.panel(b, side, s - 0.005, s + 0.005, pz, H, frame); }
    }
    const c = K.box(-0.8, 0.3, -0.8, 0.3, H, H + 4 * sh, glass);
    for (const side of ['u', 'v']) { K.panel(c, side, -0.8, -0.4, H, H + 4 * sh, C.glassHi, 0.72); for (let k = 1; k < 4; k++) K.panel(c, side, -0.8, 0.3, H + k * sh - 1, H + k * sh + 1, frame); }
    const zt = K.flatRoof(c, frame, '#a9acc9');
    K.box(-0.3, -0.2, -0.3, -0.2, zt, zt + 30, '#c9cde0'); K.box(-0.27, -0.23, -0.27, -0.23, zt + 30, zt + 34, '#ff5d73');
    for (const [u, v] of [[1.25, -1.1], [1.25, -0.3], [1.25, 0.5], [1.25, 1.25], [-1.1, 1.25], [-0.3, 1.25], [0.5, 1.25]]) K.tree(u, v, 1, 0.9, pick(LEAVES));
    return { K, desc: `skyscraper · ${storeys(st + 7)}: a podium with a green roof, a glass tower, a setback crown and an antenna` };
  },

  // ---------------------------------------------------------------------------------------------- industrial
  workshop({ r, pick, spec }) {
    const K = kit(1, 1, spec.turn, 50), wall = pick(WORKS.walls), roofCol = pick(WORKS.roofs), acc = pick(WORKS.accents);
    K.pad(spec.drop, C.concrete);
    const b = K.box(-0.38, 0.28, -0.38, 0.22, 1, 17, wall);
    K.panel(b, 'v', -0.28, 0.02, 1, 12, '#8c91ad'); for (let i = 1; i < 5; i++) K.panel(b, 'v', -0.28, 0.02, 1 + i * 2.2, 1.5 + i * 2.2, '#a3a8c2');
    K.panel(b, 'v', -0.3, 0.04, 12, 13, acc); K.win(b, 'v', 0.15, 7, 0.05, 2.6, { trim: null, glass: '#5b6a9a' });
    K.wins(b, 'u', 2, 9, 0.06, 2.6, { trim: null, glass: '#5b6a9a' });
    K.roof(b, 5, false, roofCol, wall, r() < 0.5, 0.04);
    for (const [u, v] of [[0.38, -0.2], [0.38, -0.08], [0.33, 0.36]]) K.cyl(u, v, 0.045, 1, 7, pick(['#3f7fd8', '#ff8a3d', '#5aa05a']), '#d9dbe8', 10);
    K.box(-0.3, -0.1, 0.3, 0.42, 1, 3, '#c9a07a'); K.box(-0.28, -0.12, 0.32, 0.4, 3, 7, '#b88f63');
    return { K, desc: 'workshop · small shed with a roll-up door, barrels and a crate' };
  },
  warehouse({ r, pick, spec }) {
    const K = kit(2, 1, spec.turn, 60), wall = pick(WORKS.walls), roofCol = pick(WORKS.roofs), acc = pick(WORKS.accents);
    K.pad(spec.drop, C.concrete);
    K.park(-0.82, 0.82, 0.17, 0.39, { out: 'u', at: 0.28, w: 0.2, bays: 3, depth: 0.08, line: C.yellow });
    const b = K.box(-0.9, 0.9, -0.42, 0.14, 1, 21, wall);
    for (const u of [-0.6, -0.15, 0.3]) { K.panel(b, 'v', u - 0.14, u + 0.14, 1, 14, acc); K.panel(b, 'v', u - 0.12, u + 0.12, 1, 13, '#8c91ad'); for (let i = 1; i < 6; i++) K.panel(b, 'v', u - 0.12, u + 0.12, 1 + i * 2.1, 1.5 + i * 2.1, '#a3a8c2'); }
    K.panel(b, 'v', 0.62, 0.74, 1, 10, '#4b5070'); K.win(b, 'v', 0.68, 15.5, 0.08, 2.2, { trim: null, glass: '#5b6a9a' });
    K.ribbon(b, 'u', 15, 18.5, '#5b6a9a', wall, 0.05, 0.12);
    K.roof(b, 5, false, roofCol, wall, false, 0.04);
    K.box(-0.92, 0.92, 0.43, 0.445, 1, 5, C.metal); // a fence along the front: the yard opens to the side
    return { K, desc: 'warehouse · long shed with three loading doors and an empty yard, which opens to the side' };
  },
  oldworks({ r, pick, spec }) {
    const K = kit(2, 2, spec.turn, 150), roofCol = pick(['#8c5a4a', '#7a6a6a', '#6b5a7a']), sh = 70 + Math.floor(r() * 20);
    K.pad(spec.drop, C.dirt);
    K.cyl(-0.72, -0.82, 0.09, 1, sh, C.brick, '#6b4a44', 14); K.cyl(-0.72, -0.82, 0.1, sh - 5, sh, '#8a4a3a', '#3b2f3a', 14);
    if (!still) K.smoke(-0.72, -0.82, sh, 4, '#b9bccf', 1);
    const b = K.box(-0.85, 0.25, -0.65, 0.05, 1, 23, C.brick);
    for (const side of ['u', 'v']) { const [a0, a1] = side === 'u' ? [b.v0, b.v1] : [b.u0, b.u1], n = Math.round((a1 - a0) / 0.2); for (let i = 0; i < n; i++) { const s = a0 + (a1 - a0) * (i + 0.5) / n; K.panel(b, side, s - 0.05, s + 0.05, 7, 17, r() < 0.25 ? '#8a6a4a' : '#5b6a8a'); K.panel(b, side, s - 0.065, s + 0.065, 17, 18.5, '#e9d9c8'); } }
    K.panel(b, 'v', -0.2, 0.05, 1, 13, '#6b5a4a');
    K.roof(b, 9, false, roofCol, C.brick, false, 0.05);
    K.pile(0.65, -0.55, 0.22, 1, 9, '#9aa0b5'); K.pile(0.55, 0.45, 0.2, 1, 7, C.rust); K.pile(-0.2, 0.62, 0.17, 1, 6, '#8c91ad');
    for (const [u, v] of [[0.75, 0.05], [0.85, 0.15], [-0.65, 0.45]]) K.cyl(u, v, 0.045, 1, 7, pick(['#b8674a', '#5a7a5a', '#7a7f99']), '#d9dbe8', 10);
    K.box(0.15, 0.45, 0.8, 0.95, 1, 4, '#9aa0bd');
    return { K, desc: 'old works · brick shed with a smoking chimney, scrap and gravel heaps · low value' };
  },
  factory({ r, pick, spec }) {
    const K = kit(2, 2, spec.turn, 130), wall = pick(WORKS.walls), roofCol = pick(WORKS.roofs), acc = pick(WORKS.accents), sh = 72 + Math.floor(r() * 16);
    K.pad(spec.drop, C.concrete);
    K.park(-0.85, 0.85, 0.3, 0.72, { out: 'v', at: 0.55, w: 0.3, bays: 4, row: 0, depth: 0.1, line: C.yellow });
    K.cyl(-0.65, -0.9, 0.055, 1, sh, '#d9dbe8', '#7a7f99', 12); K.cyl(-0.65, -0.9, 0.06, sh - 10, sh - 5, acc, acc, 12);
    if (!still) K.smoke(-0.65, -0.9, sh, 4, C.smoke, 0.9);
    const H = 23, b = K.box(-0.85, 0.35, -0.8, 0.22, 1, H, wall);
    K.ribbon(b, 'v', 9, 16, '#5b6a9a', wall, 0.05, 0.12); K.ribbon(b, 'u', 9, 16, '#5b6a9a', wall, 0.05, 0.12);
    K.panel(b, 'v', -0.2, 0.15, 1, 15, acc); K.panel(b, 'v', -0.18, 0.13, 1, 14, '#8c91ad');
    const n = 4, w = (b.u1 - b.u0) / n; // sawtooth roof: a steep glazed face toward +u on each tooth
    for (let i = 0; i < n; i++) {
      const u0 = b.u0 + i * w, u1 = u0 + w, h = 9, cc = [u0 + w * 0.65, (b.v0 + b.v1) / 2, H + h / 3];
      const pts = (v) => [[u0, v, H], [u1, v, H], [u1, v, H + h]];
      const [A, B] = [pts(b.v0), pts(b.v1)];
      for (let j = 0; j < 3; j++) K.face([A[j], A[(j + 1) % 3], B[(j + 1) % 3], B[j]], j === 1 ? '#6f86c8' : roofCol, cc);
      K.face(B, wall, cc); K.face(A, wall, cc);
    }
    for (const [u, v] of [[0.62, -0.62], [0.62, -0.18]]) K.cyl(u, v, 0.17, 1, 34, '#d9dbe8', '#eef0fa', 18, 5);
    K.box(0.35, 0.47, -0.42, -0.38, 22, 24.5, '#9aa0bd');
    for (const u of [-0.6, -0.35]) K.box(u - 0.09, u + 0.09, 0.4, 0.55, 1, 6, '#c9a07a');
    K.box(-0.92, 0.36, 0.88, 0.93, 1, 4, C.hedge); K.box(0.74, 0.92, 0.88, 0.93, 1, 4, C.hedge);
    return { K, desc: 'factory · sawtooth roof, two tanks, a smokestack, a loading yard with a gate in the hedge · medium value' };
  },
  cleantech({ r, pick, spec }) {
    const K = kit(2, 2, spec.turn, 110), glass = pick(GLASS);
    K.pad(spec.drop, C.lawn);
    K.rect(-0.25, -0.1, 0.15, 0.965, 1.02, C.paving);
    K.park(0.48, 0.88, -0.22, 0.68, { out: 'v', at: 0.68, w: 0.26, bays: 4, col: '#b9bdd4', kerb: C.white });
    const b = K.box(-0.85, 0.35, -0.85, 0.15, 1, 25, '#f6f7ff');
    K.ribbon(b, 'v', 9, 18, glass, '#f6f7ff', 0.05, 0.14); K.ribbon(b, 'u', 9, 18, glass, '#f6f7ff', 0.05, 0.14);
    K.panel(b, 'v', -0.28, -0.07, 1, 8.5, glass); K.box(-0.32, -0.03, 0.15, 0.3, 9, 10.5, '#ffffff');
    const z = K.flatRoof(b, '#ffffff', '#c9cde0');
    for (let i = 0; i < 4; i++) { // rows of solar panels, tilted to the sky
      const v = -0.78 + i * 0.22;
      K.poly([[-0.78, v, z + 4], [0.28, v, z + 4], [0.28, v + 0.14, z + 1], [-0.78, v + 0.14, z + 1]], tone('#2b4f9e', 1.05));
      K.poly([[-0.78, v, z + 4], [0.28, v, z + 4], [0.28, v + 0.025, z + 3.5], [-0.78, v + 0.025, z + 3.5]], tone('#8fb8ff', 1));
    }
    K.cyl(0.65, -0.55, 0.15, 1, 46, '#f6f7ff', '#ffffff', 18, 4); K.cyl(0.65, -0.55, 0.152, 30, 35, '#3fb6ff', null, 18);
    K.turbine(-0.7, 0.7, 1, 62, r() * 2);
    for (const [u, v] of [[-0.55, 0.45], [0.2, 0.6]]) K.tree(u, v, 1, 0.8, pick(LEAVES));
    return { K, desc: 'clean-tech plant · white hall with glass bands, solar roof, a tank and a wind turbine · high value' };
  },
  plant({ r, pick, spec }) {
    const K = kit(3, 3, spec.turn, 200), wall = pick(WORKS.walls), roofCol = pick(WORKS.roofs), acc = pick(['#ff5d73', '#ff8a3d']), ns = 2 + (r() < 0.5 ? 1 : 0);
    K.pad(spec.drop, C.concrete);
    K.park(-1.3, 1.0, 0.28, 0.8, { out: 'v', at: 0, w: 0.26, bays: 8, depth: 0.12, line: C.yellow });
    for (let i = 0; i < ns; i++) {
      const u = -1.2 + i * 0.42, h = 105 + i * 8;
      K.cyl(u, -1.35, 0.09, 1, h, '#e9ebf6', '#5a5f7a', 16);
      for (const z of [h - 16, h - 32]) K.cyl(u, -1.35, 0.092, z, z + 6, acc, null, 16);
      if (!still) K.smoke(u, -1.35, h, 5, C.smoke, 1.15);
    }
    const H = 33, b = K.box(-1.4, 0.25, -1.2, 0.05, 1, H, wall);
    K.ribbon(b, 'v', 20, 28, '#5b6a9a', wall, 0.06, 0.13); K.ribbon(b, 'u', 20, 28, '#5b6a9a', wall, 0.06, 0.13);
    for (const u of [-1.0, -0.35]) { K.panel(b, 'v', u - 0.18, u + 0.18, 1, 17, acc); K.panel(b, 'v', u - 0.16, u + 0.16, 1, 16, '#8c91ad'); }
    K.roof(b, 7, false, roofCol, wall, false, 0.04);
    K.box(0.25, 0.6, -0.62, -0.56, 24, 27, '#9aa0bd'); K.box(0.25, 0.6, -0.12, -0.06, 18, 21, '#9aa0bd');
    for (const [u, v] of [[0.8, -1.1], [1.2, -1.1], [0.8, -0.58], [1.2, -0.58], [0.8, -0.08], [1.2, -0.08]]) K.cyl(u, v, 0.18, 1, 48, '#d9dbe8', '#eef0fa', 18, 7);
    K.pile(-1.0, 0.95, 0.3, 1, 12, '#4b4f6a'); K.pile(-0.45, 1.15, 0.22, 1, 9, '#5a5f7a');
    for (const [u, v, col] of [[0.5, 1.0, pick(WORKS.accents)], [0.9, 1.0, pick(WORKS.accents)], [0.7, 1.25, pick(WORKS.accents)]]) K.box(u - 0.16, u + 0.16, v - 0.07, v + 0.07, 1, 9, col);
    return { K, desc: `heavy plant · big hall, ${ns} striped smokestacks, six silos, coal heaps, containers and a yard` };
  },
};

// --- lots ------------------------------------------------------------------------------------------------------
// Grouping zoned tiles into lots lives in lots.js (no drawing there, so the town's rules can use it too).
export { packLots } from 'slop/lots.js';
//# sourceURL=slop-town/src/buildings.js
// How busy the town looks. Pure sums with no drawing, so the tests can hold them to account: how far along a building
// site is, and the beat of the hammer on it. (Who is out on the streets is the people's own business: see People.moving.)

// How much of a building site is done, 0 to 1: the share of its weeks that have gone. A site is never shown empty,
// so there is always something to see.
export const SITE_MIN = 0.1;
export function progress(L) { return Math.min(1, Math.max(SITE_MIN, 1 - L.t / L.total)); }

// The hammer: one swing takes SWING seconds. It rises slowly for most of that and comes down fast. `at` is how far
// through the swing (0 to 1); returns { angle, strike }, where strike is true on the downstroke's last stretch.
export const SWING = 1.1, STRIKE_AT = 0.82;
export function hammer(at) {
  const t = ((at % 1) + 1) % 1, up = -1.05, down = 0.35;
  if (t < STRIKE_AT) { const k = t / STRIKE_AT; return { angle: down + (up - down) * (k * k * (3 - 2 * k)), strike: false }; }
  const k = (t - STRIKE_AT) / (1 - STRIKE_AT);
  return { angle: up + (down - up) * k * k, strike: true };
}
// the moment of each blow: the swing that has just come down, counted from time `t` (seconds), offset by `phase`
export const blows = (t, phase = 0) => Math.floor((t + phase * SWING) / SWING);
//# sourceURL=slop-town/src/bustle.js
// A blank canvas to draw on: a page's own, or in a painter (a worker: see painters.js), where there is no page, an
// OffscreenCanvas, which draws the same.
export const blank = (w, h) => {
  const c = typeof document !== 'undefined' ? document.createElement('canvas') : new OffscreenCanvas(w, h);
  c.width = w; c.height = h; return c;
};
//# sourceURL=slop-town/src/canvas.js
// The catalog (catalog/index.html): every sprite the game makes, drawn by the game's own code, each on a labelled card
// with an ID to quote in feedback, grouped into chapters with a short explanation of each. No Phaser here: a stand-in
// for Phaser's texture manager collects the canvases.
import { COLORS, LH } from 'slop/config.js';
import { makeClouds, waterTile, paintSample, lapSample } from 'slop/art.js';
import { FOLK_ANIMS, CAR_ANIMS, CAR_TYPES, SKIN, HAIR, TIERS, FOLK_SIZE, CAR_SIZE, ENGINE, makeLook, wear, makeRide, drawFolk, drawCar } from 'slop/folk.js';
import { makeLifeArt, FOOT, BIRDS, BIRD_DIRS, drawBird } from 'slop/life.js';
import { THEMES, homeSpec, drawHome, describe } from 'slop/homes.js';
import { KINDS, NAMES, lotSpec, drawBuilding, drawRuin, packLots } from 'slop/buildings.js';
import { drawRubble } from 'slop/ruin.js';
import { CIVIC, civicSpec, drawCivic } from 'slop/civic.js';
import { AIR, TRAIL, DIRS, DIRNAME, makeAirArt, drawAir, drawTrails, offset } from 'slop/air.js';
import { toScreen, rng } from 'slop/iso.js';
import { loadJSON } from 'slop/data.js';
import { VIEWS, css as rampCss } from 'slop/overlay.js';
import { BULLDOZER } from 'slop/icons.js';
import { SEA, makeSeaArt, drawSea, drawFoam } from 'slop/sea.js';
import { NETS, netIcon, netProblem, GROUPS, toolIcon, toolName, isCivic } from 'slop/tools.js';
import { SLOPES, MASKS, shape, slopeCode, drawRoad, drawPipe, pipeFrames, drawPower } from 'slop/infra.js';
import { paintPortrait, drawFace } from 'slop/face.js';
import { pace, part } from 'slop/pace.js';

const $ = (id) => document.getElementById(id);
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = new Map();
const scene = { textures: {
  exists: (k) => tex.has(k), remove: (k) => tex.delete(k), addCanvas: (k, c) => tex.set(k, c),
  createCanvas: (k, w, h) => { const c = mk(w, h); tex.set(k, c); return { getContext: () => c.getContext('2d'), refresh() {} }; },
} };
makeLifeArt(scene); makeClouds(scene); makeAirArt(scene); makeSeaArt(scene);

// light art goes on a dark backdrop and dark art on a light one, by the average brightness of its opaque pixels
function autoBg(c) {
  const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let s = 0, n = 0;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 80) { s += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; n++; }
  return n && s / n / 255 > 0.62 ? 'dark' : 'light';
}
const copy = (c) => { const o = mk(c.width, c.height); o.getContext('2d').drawImage(c, 0, 0); return o; };
const tinted = (c, col, a) => { const o = copy(c), x = o.getContext('2d'); x.globalCompositeOperation = 'source-in'; x.globalAlpha = a; x.fillStyle = col; x.fillRect(0, 0, o.width, o.height); return o; };

// One card. o: { id, name, key, desc, c (canvas), scale (its size in game, per canvas pixel), sy, foot, bg, under: [a, b, zone] }
const cards = [];
function card(grid, o) {
  const el = document.createElement('div'); el.className = 'card';
  const stage = document.createElement('div'), meta = document.createElement('div');
  stage.className = 'stage'; meta.className = 'meta';
  meta.innerHTML = `<span class="id"></span><span class="name"></span><p class="desc"></p>`;
  meta.querySelector('.id').textContent = o.id; meta.querySelector('.name').textContent = o.name;
  meta.querySelector('.desc').textContent = o.desc;
  meta.querySelector('.id').addEventListener('click', () => { navigator.clipboard?.writeText(`${o.id} ${o.name}`); toast(`copied ${o.id}`); });
  o.auto = o.bg || autoBg(o.c); o.pick = null; o.el = el; o.stage = stage;
  stage.addEventListener('click', () => { const order = ['light', 'dark', 'grass']; o.pick = order[(order.indexOf(o.pick || bgOf(o)) + 1) % 3]; paint(o); });
  o.sec = grid.sec; o.base = o.name.replace(/\s*·\s*variant \d+$/, '').replace(/\s+\d+$/, '');
  const lead = o.sec.leads.get(o.base);   // cards of a section that share a name are variants of one item: the first leads, the rest hide until asked for
  if (lead) { o.lead = lead; lead.kids.push(o); o.el.classList.add('variant'); } else { o.kids = []; o.open = false; o.sec.leads.set(o.base, o); }
  o.text = ` ${o.id} ${o.name} ${o.desc} `.toLowerCase();
  el.append(stage, meta); grid.append(el); cards.push(o); grid.sec.cards.push(o); paint(o);
  if (o.frames) { el.card = o; onScreen.observe(el); }
  if (o.sec.toc) { filter(); tiles(); } // a card that arrives late (the logo, once its image loads)
}
const bgOf = (o) => o.pick || ($('bg').value === 'auto' ? o.auto : $('bg').value);
function paint(o) {
  const z = Number($('zoom').value), s = (o.scale ?? 1) * z, w = Math.round(o.c.width * s), h = Math.round(o.c.height * s * (o.sy ?? 1));
  let c = o.under ? lotUnder(o.c, o.foot, ...o.under) : o.c;
  if ($('feet').checked && o.foot) { c = copy(c); const x = c.getContext('2d'); x.fillStyle = '#ff2d55'; x.beginPath(); x.arc(o.foot[0] * c.width, o.foot[1] * c.height, 3 / (o.scale ?? 1) / z * 2, 0, 7); x.fill(); }
  const show = copy(c); show.style.width = w + 'px'; show.style.aspectRatio = `${w} / ${h}`;
  o.el.style.setProperty('--w', Math.max(200, w + 28) + 'px'); show.style.height = 'auto';
  o.stage.className = 'stage ' + bgOf(o); o.stage.replaceChildren(show);
  const tag = document.createElement('span'); tag.className = 'bgtag'; tag.textContent = bgOf(o) + (o.pick ? ' (picked)' : ''); o.stage.append(tag);
}
// Whether anyone can see this page: in the game it sits in a frame that is closed, or loading out of sight, most of
// the time, and then nothing on it need move.
function seen() {
  if (document.hidden) return false;
  const f = parent === window ? null : frameElement; if (!f) return true; // the page on its own (or in someone else's frame)
  return f.checkVisibility ? f.checkVisibility({ visibilityProperty: true }) : f.offsetParent !== null && getComputedStyle(f).visibility !== 'hidden';
}
// cards with frames (o.frames: drawn sprites) loop through them, while the sprites tab is seen and they are on screen
let tick = 0;
const onScreen = new IntersectionObserver((list) => { for (const e of list) e.target.card.near = e.isIntersecting; }, { rootMargin: '200px' });
setInterval(() => { if (!seen() || $('content').hidden) return; tick++; for (const o of cards) if (o.frames && o.near) { o.c = o.frames[tick % o.frames.length].canvas; paint(o); } }, 200);
// The catalog is a few chapters, each a banner and some sections of cards. chapter() starts the next one; the sections
// made after it belong to it. k is the chapter's colour (the zone colours, then the rest of the game's palette).
const CHAPTERS = {
  zoned: { name: 'Zoned buildings', k: '#46d39a', blurb: 'The houses, shops and factories that grow on the tiles you zone.',
    lede: 'Paint a zone and the tiles are grouped into lots of 1×1, 1×2, 2×2 or 3×3. Every lot grows a generated building for its zone: houses, duplexes, flats and towers for residential; shops, offices and skyscrapers for commercial; workshops, warehouses and factories for industrial. A 2×2 lot has a low, medium or high land value that picks its building, and a 3×3 lot is always the zone\'s heavy one. Every building also has an abandoned look, and a lot whose building has fallen shows a heap of rubble.',
    facts: ['Green residential, blue commercial, orange industrial', 'Lots never carry roads', 'Car parks stay empty', 'Every building can be abandoned'] },
  civic: { name: 'Amenities, power and water', k: '#ff7eb6', blurb: 'Schools, police, hospitals, parks, power stations, pumps and towers.',
    lede: 'Standalone buildings you place one at a time rather than grow on a zone: the services that let a town grow up, parks and fountains that lift land value, and the plants, pumps and towers that give it power and water.',
    facts: ['Placed one at a time', 'Press R to turn one before placing it', 'Three variants of each'] },
  net: { name: 'Roads, pipes and power', k: '#ffb238', blurb: 'The networks that tie a town together.',
    lede: 'Two-way streets with stop signs, one-way streets with traffic lights, underground water pipes (dry, or with water flowing) and modern power lines. Every piece is drawn on all 15 ground shapes a tile can take, so networks can follow hills.',
    facts: ['Every piece on 15 slopes', 'Compass directions are on screen', 'One-way streets are drawn but not laid in the game yet'] },
  land: { name: 'Land and nature', k: '#6ac469', blurb: 'The ground, the water it meets, and what grows on it.',
    lede: 'Water, shallows, foam, sand, grass and hills, each tile two flat-lit triangles. Trees, bushes and flowers stand on top of it in stands and clumps, and sway a little.',
    facts: ['An island, a lake, a river or a coast', 'Any land can be zoned; water can\'t', 'Shores are always flat'] },
  sky: { name: 'The sky', k: '#a99bff', blurb: 'Clouds, birds, planes and helicopters.',
    lede: 'Everything that passes over the town. Clouds drift across the map and fade as you zoom in. Birds circle in pairs and singly. Now and then a small plane, a helicopter or a large plane (with contrails) flies straight across. Aircraft are little 3D models drawn in the same iso view as the buildings.',
    facts: ['Clouds and aircraft fade as you zoom in', 'Birds stay solid', 'An aircraft every 20–45 s', 'For show: they carry nothing'] },
  sea: { name: 'The sea', k: '#3fb6ff', blurb: 'A cargo ship, dolphins and whales.',
    lede: 'Out on big water that runs off the map\'s edge (island and coast maps, not lakes, ponds or rivers) the odd cargo ship sails round the coast, a pod of dolphins leaps past or a whale surfaces to blow. They are cut off at the water line, so they rise out of the sea and sink back in.',
    facts: ['About as often as an aircraft', 'Dolphins and whales come up where you are looking', 'For show: the town does not trade by sea'] },
  folk: { name: 'People and cars', k: '#4fd1c5', blurb: 'Townsfolk and traffic, mixed from parts.',
    lede: 'People and cars are little 3D models in the same iso view as the birds and planes, drawn in 8 headings and animated. Nothing is a fixed picture: a person is a look (sex, income, skin, hair, clothes, shoes, what they carry) and a car is a ride (body type, paint, roof, glass, rims), each part picked on its own from a seed, so any mix can turn up. They walk and drive along the streets once people live in town.',
    facts: ['Low, medium and high income (or car value)', 'Male and female, seven skin tones', 'Idle, walk, run, coffee and eat; drive and idle'] },
  brand: { name: 'Brand', k: '#f4f1ff', blurb: 'The logo.', lede: 'The splash screen logo, the favicon and the share image.', facts: [] },
};
const sections = [], chapters = [];
let cur = null;
function chapter(id) {
  const o = CHAPTERS[id], el = document.createElement('article'), head = document.createElement('header');
  el.className = 'chapter'; el.id = 'c-' + id; el.style.setProperty('--k', o.k); head.className = 'chead pane';
  head.innerHTML = '<div class="kick"></div><h2></h2><p></p><div class="facts"></div>';
  head.querySelector('.kick').textContent = `Chapter ${chapters.length + 1}`; head.querySelector('h2').textContent = o.name; head.querySelector('p').textContent = o.lede;
  head.querySelector('.facts').append(...o.facts.map((t) => Object.assign(document.createElement('span'), { textContent: t })));
  el.append(head); $('out').append(el);
  cur = { id, ...o, el, sections: [], cards: 0, shown: 0 }; chapters.push(cur);
}
function section(title, text) {
  const s = document.createElement('section'), g = document.createElement('div');
  s.innerHTML = '<h2></h2><p></p>'; s.querySelector('h2').textContent = title; s.querySelector('p').textContent = text;
  s.id = 's-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  g.className = 'grid'; s.append(g); cur.el.append(s);
  g.sec = { title, el: s, ch: cur, cards: [], leads: new Map(), text: ` ${title} ${text} `.toLowerCase(), toc: null, shown: 0 }; sections.push(g.sec); cur.sections.push(g.sec); return g;
}

// --- table of contents and filter ---------------------------------------------------------------------------------
// Every word typed must be found in a card's ID, name, key or description, or in its section's title. A word that
// looks like an ID (letters then digits, e.g. RM3) matches that ID exactly, so RM3 doesn't also bring up RM30.
const terms = () => $('q').value.toLowerCase().split(/\s+/).filter(Boolean);
const isId = (w) => /^[a-z]+\d+$/.test(w);
const hit = (o, w) => isId(w) ? o.id.toLowerCase() === w || (o.text.replace(` ${o.id.toLowerCase()} `, ' ').includes(w)) : o.text.includes(w) || o.sec.title.toLowerCase().includes(w);
function apply(sec) {
  const ws = terms(); sec.shown = 0;
  for (const o of sec.cards) {
    const on = ws.every((w) => hit(o, w)) && (ws.length || !o.lead || o.lead.open); // searching shows every match, variants too
    o.el.classList.toggle('hidden', !on); sec.shown += on;
    if (o.kids?.length) moreButton(o);
  }
  sec.el.classList.toggle('hidden', !sec.shown);
}
function moreButton(o) {
  let b = o.el.querySelector('.more');
  if (!b) {
    b = document.createElement('button'); b.type = 'button'; b.className = 'more'; o.el.querySelector('.meta').append(b);
    b.addEventListener('click', () => { o.open = !o.open; filter(); });
  }
  b.textContent = o.open ? 'Hide variants' : `Show ${o.kids.length} more variant${o.kids.length === 1 ? '' : 's'}`; b.setAttribute('aria-expanded', String(o.open));
  b.hidden = terms().length > 0;
}
// (an abandoned look has its building's ID with an A after it, and is left out of the range)
const idRange = (sec) => { const ids = sec.cards.filter((o) => !o.ruin).map((o) => o.id); return ids.length > 1 ? `${ids[0]}–${ids.at(-1)}` : ids[0] || ''; };
function tocEntry(sec) {
  const ws = terms().length;
  sec.toc.querySelector('.t').textContent = sec.title; sec.toc.querySelector('.ids').textContent = idRange(sec);
  sec.toc.querySelector('.n').textContent = ws ? `${sec.shown}/${sec.cards.length}` : String(sec.cards.length);
  sec.toc.classList.toggle('none', !sec.shown);
}
function filter() {
  for (const sec of sections) { apply(sec); if (sec.toc) tocEntry(sec); }
  for (const ch of chapters) { ch.shown = ch.sections.reduce((a, s) => a + s.shown, 0); ch.el.classList.toggle('hidden', !ch.shown); ch.toc?.classList.toggle('none', !ch.shown); }
  const shown = sections.reduce((a, s) => a + s.shown, 0), ws = terms().length;
  $('count').textContent = ws ? `${shown} of ${cards.length} shown` : `${cards.length} sprites`;
  $('hero').hidden = ws > 0; $('empty').hidden = shown > 0;
  document.querySelectorAll('.chead').forEach((h) => h.hidden = ws > 0);
  const u = new URL(location.href); if ($('q').value) u.searchParams.set('q', $('q').value); else u.searchParams.delete('q'); history.replaceState(null, '', u);
}
function toc() {
  const nav = $('toc'); nav.innerHTML = '';
  const go = (a, el) => a.addEventListener('click', (e) => { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); history.replaceState(null, '', a.getAttribute('href')); });
  for (const ch of chapters) {
    const a = document.createElement('a'); a.className = 'ch'; a.href = '#' + ch.el.id; a.style.setProperty('--k', ch.k); a.innerHTML = '<i></i><span></span>'; a.lastChild.textContent = ch.name;
    go(a, ch.el); ch.toc = a; nav.append(a);
    for (const sec of ch.sections) {
      const b = document.createElement('a'); b.className = 's'; b.href = '#' + sec.el.id; b.innerHTML = '<span><span class="t"></span><span class="ids"></span></span><span class="n"></span>';
      go(b, sec.el); sec.toc = b; nav.append(b);
    }
  }
  tiles(); filter();
}
// the front page: a tile per chapter
function tiles() {
  $('tiles').replaceChildren(...chapters.map((ch) => {
    const a = document.createElement('a'), n = ch.sections.reduce((t, s) => t + s.cards.length, 0); a.className = 'tile'; a.href = '#' + ch.el.id; a.style.setProperty('--k', ch.k);
    a.innerHTML = '<h3></h3><p></p><small></small>'; a.querySelector('h3').textContent = ch.name; a.querySelector('p').textContent = ch.blurb;
    a.querySelector('small').textContent = `${n} sprite${n === 1 ? '' : 's'} · ${ch.sections.length} section${ch.sections.length === 1 ? '' : 's'}`;
    a.addEventListener('click', (e) => { e.preventDefault(); ch.el.scrollIntoView({ behavior: 'smooth', block: 'start' }); history.replaceState(null, '', a.href); });
    return a;
  }));
}
// the section at the top of the screen (and its chapter) is lit in the list
function spy() {
  const top = $('toc').getBoundingClientRect().top + 20; let sc = null, cc = null;
  for (const sec of sections) if (!sec.el.classList.contains('hidden') && sec.el.getBoundingClientRect().top <= top + 60) sc = sec;
  for (const ch of chapters) if (!ch.el.classList.contains('hidden') && ch.el.getBoundingClientRect().top <= top + 60) cc = ch;
  sc ||= sections.find((s) => !s.el.classList.contains('hidden')); cc ||= sc?.ch;
  for (const sec of sections) sec.toc?.classList.toggle('here', sec === sc);
  for (const ch of chapters) ch.toc?.classList.toggle('here', ch === cc);
  if (sc?.toc) { const n = $('toc'), r = sc.toc.getBoundingClientRect(), b = n.getBoundingClientRect(); if (r.top < b.top + 30) n.scrollTop += r.top - b.top - 30; else if (r.bottom > b.bottom - 10) n.scrollTop += r.bottom - b.bottom + 10; }
}
addEventListener('scroll', () => requestAnimationFrame(spy), { passive: true });
const headerH = () => document.documentElement.style.setProperty('--hh', $('top').offsetHeight + 'px');
addEventListener('resize', headerH); headerH();
let tn = 0; const toast = (t) => { const el = $('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(tn); tn = setTimeout(() => el.classList.remove('on'), 1100); };

// --- buildings ----------------------------------------------------------------------------------------------------
let seedBase = 1;
const ZNAME = { r: 'Residential', c: 'Commercial', i: 'Industrial' };
const hexCol = (n) => '#' + n.toString(16).padStart(6, '0');
// the lot under a building: grass with the zone's tint, a by b tiles, centred on the ground point (canvases are 2x)
function lotUnder(c, [fx, fy], a, b, zone) {
  const o = mk(c.width, c.height), x = o.getContext('2d'), cx = fx * c.width, cy = fy * c.height;
  const P = [[-a / 2, -b / 2], [a / 2, -b / 2], [a / 2, b / 2], [-a / 2, b / 2]].map(([u, v]) => [cx + (u - v) * 64, cy + (u + v) * 32]);
  const path = () => { x.beginPath(); P.forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](...p)); x.closePath(); };
  x.fillStyle = '#6ac469'; path(); x.fill();
  if (zone) { x.globalAlpha = 0.35; x.fillStyle = hexCol(COLORS[zone]); path(); x.fill(); x.globalAlpha = 1; }
  x.drawImage(c, 0, 0); return o;
}
const RUIN_TEXT = ' · abandoned: faded and stained, the windows dark, boarded or broken, weeds along the front, no lights at night';
const homeCard = (g, id, name, spec, extra = '', ruin = false) => { const b = ruin ? drawRuin({ kind: 'home', ...spec }) : drawHome(spec); card(g, { id, name, key: `home · ${spec.theme}${ruin ? ' · abandoned' : ''}`, desc: describe(spec) + (ruin ? RUIN_TEXT : '') + extra, c: b.canvas, scale: 0.5, foot: b.foot, under: [1, 1, 'r'], bg: 'light', ruin }); };
const SIZE_TEXT = { '1x1': '1×1', '1x2': '1×2', '2x2': '2×2', '3x3': '3×3' };
function lotCard(g, id, zone, size, value, seed, theme, long = false, pre = '', ruin = false, night = false) {
  const spec = lotSpec({ zone, size, value, seed, theme, long, night }), b = ruin ? drawRuin(spec) : drawBuilding(spec), [a, bb] = size === '1x2' ? (long ? [1, 2] : [2, 1]) : size === '3x3' ? [3, 3] : size === '2x2' ? [2, 2] : [1, 1];
  const label = `${pre}${SIZE_TEXT[size]}${size === '2x2' ? ` ${value} value` : size === '3x3' ? ' heavy' : ''} · ${spec.night ? (spec.kind === 'shop' ? 'tavern' : 'shop row with a bar') : NAMES[spec.kind]}${long ? ' (lot along y)' : ''}${ruin ? ' · abandoned' : ''}`;
  card(g, { id, name: label, key: `${zone} ${size}${size === '2x2' ? ' ' + value : ''} · ${spec.kind}${spec.night ? ' · open late' : ''} #${seed}${spec.theme ? ' · ' + spec.theme : ''}${ruin ? ' · abandoned' : ''}`, desc: ruin ? b.desc.replace(/ · abandoned$/, RUIN_TEXT) : b.desc, c: b.canvas, scale: 0.5, foot: b.foot, under: [a, bb, zone], bg: 'light', ruin });
}
function* buildings() {
  chapter('zoned');
  const theme = $('theme').value, base = homeSpec(seedBase * 97 + 3, theme === 'mixed' ? 'meadow' : theme), id = { r: 0, c: 0, i: 0 }, next = (z) => `${z.toUpperCase()}${++id[z]}`;
  yield; let g = section('Town sample', 'A 12×12 patch zoned residential (back left), commercial (back right) and industrial (front), grouped into lots the way the game does it and drawn in game order. Reroll for another layout.');
  townSample(g, theme);
  yield; g = section('Residential · 1×1 house shapes', 'One house in every shape, same colours, so you can compare shapes. "Turned" is the same house mirrored across the tile, so its ridge runs the other way.');
  const v = (o) => ({ ...base, chimney: false, storeys: 1, drop: 0, ...o });
  homeCard(g, next('r'), '1×1 house · gable', v({ shape: 'gable', pitch: 9, turn: false }));
  homeCard(g, next('r'), '1×1 house · gable, turned', v({ shape: 'gable', pitch: 9, turn: true }));
  homeCard(g, next('r'), '1×1 house · gable, chimney', v({ shape: 'gable', pitch: 9, chimney: true }));
  homeCard(g, next('r'), '1×1 house · hip', v({ shape: 'hip', pitch: 9 }));
  homeCard(g, next('r'), '1×1 house · hip, square (pyramid)', v({ shape: 'hip', pitch: 9, w: 0.58, d: 0.58 }));
  homeCard(g, next('r'), '1×1 house · flat', v({ shape: 'flat', pitch: 0 }));
  homeCard(g, next('r'), '1×1 house · two storeys', v({ shape: 'gable', pitch: 9, storeys: 2, chimney: true }));
  homeCard(g, next('r'), '1×1 house · on a slope', v({ shape: 'gable', pitch: 9, drop: LH }), ` · the plinth reaches down one height level (${LH}px) where the ground falls away`);
  yield; g = section(`Residential · random 1×1 houses (${theme})`, 'What single residential tiles roll with the theme picked above, and the first three of them abandoned.');
  const firstHome = id.r + 1;
  for (let i = 0; i < 8; i++) homeCard(g, next('r'), `1×1 house · random ${i + 1}`, homeSpec(seedBase * 1000 + i, theme));
  for (let i = 0; i < 3; i++) homeCard(g, `R${firstHome + i}A`, `1×1 house · abandoned ${i + 1}`, homeSpec(seedBase * 1000 + i, theme), '', true);
  for (const z of ['r', 'c', 'i']) {
    yield; g = section(`${ZNAME[z]} · lots`, `Each size in turn: 1×1, 1×2 (the last one on a lot running the other way), 2×2 at low, medium and high land value, and the 3×3 heavy building. Two or three variants each. Beside every building is the same one abandoned: what it turns into when the people or the business leave.${z === 'r' ? ` Residential uses the theme picked above (${theme}).` : ' The theme only changes residential colours.'}`);
    // each building's variants, then the same ones abandoned (their IDs end in A); n: how many, long: which one lies along y
    const both = (size, val, n, mul, long = -1) => {
      const ids = []; for (let i = 0; i < n; i++) { ids.push(next(z)); lotCard(g, ids[i], z, size, val, seedBase * mul + i, theme, i === long); }
      for (let i = 0; i < n; i++) if (i !== long) lotCard(g, ids[i] + 'A', z, size, val, seedBase * mul + i, theme, false, '', true);
    };
    if (z !== 'r') both('1x1', undefined, 3, 31);
    if (z === 'c') { // some shops and shop rows keep late hours: taverns, bars and diners, where people go of an evening
      for (let i = 0; i < 3; i++) lotCard(g, next(z), z, '1x1', undefined, seedBase * 59 + i, theme, false, 'Open late · ', false, true);
      for (let i = 0; i < 2; i++) lotCard(g, next(z), z, '1x2', undefined, seedBase * 61 + i, theme, false, 'Open late · ', false, true);
    }
    both('1x2', undefined, 3, 37, 2);
    for (const val of ['low', 'medium', 'high']) both('2x2', val, 2, 41);
    both('3x3', undefined, 2, 43);
  }
  yield; g = section('Residential · every theme', 'A theme only changes colours. One of each residential building per theme.');
  for (const t of Object.keys(THEMES)) {
    homeCard(g, next('r'), `${THEMES[t].label} · 1×1 house`, homeSpec(seedBase * 5000 + t.length, t));
    for (const [size, val] of [['1x2'], ['2x2', 'low'], ['2x2', 'medium'], ['2x2', 'high'], ['3x3']]) lotCard(g, next('r'), 'r', size, val, seedBase * 53 + t.length, t, false, `${THEMES[t].label} · `);
  }
  yield; g = section('Rubble', 'An abandoned building that nobody moves back into falls down in the end. This is what is left: a cracked floor slab, heaps of brick and concrete, stumps of wall, bent steel and weeds. One for each lot size, two variants each.');
  let rb = 0;
  for (const [a, b] of [[1, 1], [2, 1], [1, 2], [2, 2], [3, 3]]) for (let i = 0; i < 2; i++) {
    const d = drawRubble(a, b, seedBase * 47 + i);
    card(g, { id: `RB${++rb}`, name: `${Math.min(a, b)}×${Math.max(a, b)} · rubble${b > a ? ' (lot along y)' : ''} · variant ${i + 1}`, key: `rubble ${a}x${b} #${seedBase * 47 + i}`, desc: `rubble · the remains of a fallen building on a ${Math.min(a, b)}×${Math.max(a, b)} lot`, c: d.canvas, scale: 0.5, foot: d.foot, under: [a, b], bg: 'light' });
  }
  yield; g = section('Zone tints', 'The translucent wash on every zoned tile, under its building.');
  ['r', 'c', 'i'].forEach((z, k) => card(g, { id: `Z${k + 1}`, name: `${ZNAME[z].toLowerCase()} tint`, key: `(drawn) zone ${z}`, desc: `${ZNAME[z]} colour at 35% over the ground.`, c: zoneBlock(z), scale: 0.5, bg: 'dark' }));
}
// --- civic buildings and networks -----------------------------------------------------------------------------------
const SZ = (a, b) => `${a}×${b}`;
function civicCard(g, id, kind, seed, i) {
  const spec = civicSpec(kind, seed), b = drawCivic(spec), [a, bb] = CIVIC[kind].size, [x, y] = spec.turn ? [bb, a] : [a, bb];
  card(g, { id, name: `${SZ(x, y)} · ${CIVIC[kind].name} · variant ${i + 1}`, key: `civic ${kind} #${seed}${spec.turn ? ' · turned' : ''}`, desc: b.desc, c: b.canvas, scale: 0.5, foot: b.foot, under: [x, y], bg: 'light' });
}
function* civic() {
  chapter('civic');
  yield; let g = section('Amenities', 'Standalone buildings, placed one at a time rather than grown on zones: a school, a police station, a hospital, a fire station. Three variants each (layout details and colours).');
  let k = 0;
  for (const kind of Object.keys(CIVIC).filter((c) => CIVIC[c].group === 'amenity')) for (let i = 0; i < 3; i++) civicCard(g, `A${++k}`, kind, seedBase * 61 + i * 3 + 1, i);
  yield; g = section('Decorative', 'Parks at 1×1 and 2×2 and a fountain plaza. Three variants each.');
  k = 0;
  for (const kind of ['park', 'bigpark', 'fountain']) for (let i = 0; i < 3; i++) civicCard(g, `D${++k}`, kind, seedBase * 73 + i * 3 + 1, i);
  yield; g = section('Power stations', 'A power station and a solar farm. Three variants each.');
  k = 0;
  for (const kind of ['powerstation', 'solar']) for (let i = 0; i < 3; i++) civicCard(g, `E${++k}`, kind, seedBase * 71 + i * 3 + 1, i);
  yield; g = section('Water buildings', 'The water pump and a water tower. Three variants each.');
  k = 0;
  for (const kind of ['pump', 'watertower']) for (let i = 0; i < 3; i++) civicCard(g, `W${++k}`, kind, seedBase * 67 + i * 3 + 1, i);
}
const tile = (g, id, name, key, b, frames) => card(g, { id, name, key, desc: b.desc, c: b.canvas, scale: 0.5, foot: b.foot, frames, bg: 'light' });
const armsKey = (arms) => arms.join(' ') || 'none';
// Every piece on every ground shape: rows are pieces, columns the 15 shapes, drawn at game size.
function sheet(rows, draw) {
  const cw = 76, ch = 92, lw = 150, top = 22, fx = 38, fy = 58, c = mk(lw + cw * SLOPES.length, top + ch * rows.length), x = c.getContext('2d');
  x.font = '700 10px ui-monospace, monospace'; x.fillStyle = '#3b3f63'; x.textAlign = 'center';
  SLOPES.forEach((h, j) => x.fillText(slopeCode(h), lw + cw * j + cw / 2, 14));
  rows.forEach(([label, spec], i) => {
    x.textAlign = 'left'; x.fillStyle = '#3b3f63'; x.fillText(`${i + 1} · ${label}`, 6, top + ch * i + fy);
    SLOPES.forEach((h, j) => { const b = draw(spec, h); x.drawImage(b.canvas, lw + cw * j + fx - b.foot[0] * b.canvas.width / 2, top + ch * i + fy - b.foot[1] * b.canvas.height / 2, b.canvas.width / 2, b.canvas.height / 2); });
  });
  return c;
}
const SHEET = 'Rows are the pieces, columns the 15 shapes a tile\'s ground can take, by its raised corners (T top, R right, B bottom, L left). Refer to a cell by row number and column, e.g. row 3 / TR.';
const PIPES = [
  [], ['SE'], ['NW', 'SE'], ['NE', 'SW'], ['NW', 'NE'], ['NE', 'SE'], ['SE', 'SW'], ['NW', 'SW'],
  ['NW', 'NE', 'SE'], ['NE', 'SE', 'SW'], ['NW', 'SE', 'SW'], ['NW', 'NE', 'SW'], ['NW', 'NE', 'SE', 'SW'],
  ['S'], ['N', 'S'], ['E', 'W'], ['N', 'E'], ['S', 'W'], ['NW', 'S'], ['SE', 'N'], ['N', 'E', 'S', 'W'], ['NW', 'SE', 'N', 'S'], ['NW', 'NE', 'SE', 'SW', 'N', 'E', 'S', 'W'],
];
function* networks() {
  chapter('net');
  yield; let g = section('Roads · two-way (low)', 'Every piece of two-way street, on flat ground: a dashed yellow centre line, pavements, and where three or four meet, stop lines and a stop sign on each arm. Compass directions are on screen: NW is up-left. Shown on a small grass block; in game the road lies on the terrain.');
  MASKS.forEach((arms, i) => tile(g, `RL${i + 1}`, `two-way · ${shape(arms)}`, `road low · ${armsKey(arms)}`, drawRoad({ arms, tier: 'low', ground: true })));
  yield; g = section('Roads · one-way (medium)', 'Every piece of one-way street, on flat ground: white lane dashes and arrows the way it flows (straights and bends, both ways), and crossings with zebra stripes, stop lines and traffic lights. Not laid in the game yet.');
  let k = 0;
  for (const arms of MASKS) for (const flow of arms.length === 2 ? arms : [undefined]) tile(g, `RM${++k}`, `one-way · ${shape(arms)}${flow ? ` → ${flow}` : ''}`, `road medium · ${armsKey(arms)}${flow ? ' · flow ' + flow : ''}`, drawRoad({ arms, tier: 'medium', flow, ground: true }));
  yield; g = section('Roads on slopes', 'Every road piece on every ground shape: the markings are painted flat and laid over the tile\'s two ground triangles, folded and lit like the terrain; signs and lights stand where the ground is. ' + SHEET);
  card(g, { id: 'RS1', name: 'two-way roads × 15 slopes', key: 'drawRoad low · every mask × SLOPES', desc: `${MASKS.length} pieces × ${SLOPES.length} shapes.`, c: sheet(MASKS.map((a) => [shape(a), a]), (arms, h) => drawRoad({ arms, tier: 'low', h, ground: true })), scale: 1, bg: 'light' });
  yield; card(g, { id: 'RS2', name: 'one-way roads × 15 slopes', key: 'drawRoad medium · every mask × SLOPES', desc: `${MASKS.length} pieces × ${SLOPES.length} shapes (two-arm pieces flow toward their second arm).`, c: sheet(MASKS.map((a) => [shape(a), a]), (arms, h) => drawRoad({ arms, tier: 'medium', h, ground: true })), scale: 1, bg: 'light' });

  yield; g = section('Water pipes · dry', 'Pipes are underground: here each tile is its own block of earth seen cut away from above, with the pipe in a trench. Arms go to the tile sides (NW, NE, SE, SW) or, for diagonals, its corners (N, E, S, W). A valve marks where three or more meet, or a diagonal joins a straight.');
  PIPES.forEach((arms, i) => tile(g, `P${i + 1}`, `dry pipe · ${armsKey(arms)}`, `pipe · ${armsKey(arms)}`, drawPipe({ arms })));
  yield; g = section('Water pipes · flowing (animated)', 'The same pieces with water in them, blue, the stripes moving along each line of pipe (4 frames, looping). They carry on from tile to tile.');
  PIPES.forEach((arms, i) => { const fr = pipeFrames({ arms }); tile(g, `PW${i + 1}`, `flowing pipe · ${armsKey(arms)}`, `pipe wet · ${armsKey(arms)} · frames 0–3`, fr[0], fr); });
  yield; g = section('Water pipes on slopes', 'Every pipe piece on every ground shape, dry. ' + SHEET);
  card(g, { id: 'PS1', name: 'pipes × 15 slopes', key: 'drawPipe · pieces × SLOPES', desc: `${PIPES.length} pieces × ${SLOPES.length} shapes.`, c: sheet(PIPES.map((a) => [armsKey(a), a]), (arms, h) => drawPipe({ arms, h })), scale: 1, bg: 'light' });

  yield; g = section('Power lines', 'One modern kind: a slim steel pole in each tile, a crossarm with two insulated cables for each way the line runs, cables sagging to the tile edge where the next tile carries on. Junction poles get a second arm and a transformer.');
  MASKS.forEach((arms, i) => tile(g, `E${i + 1}`, `power · ${arms.length ? shape(arms) : 'lone pole'}`, `power · ${armsKey(arms)}`, drawPower({ arms, ground: true })));
  yield; g = section('Power lines on slopes', 'Every power piece on every ground shape. ' + SHEET);
  card(g, { id: 'ES1', name: 'power lines × 15 slopes', key: 'drawPower · every mask × SLOPES', desc: `${MASKS.length} pieces × ${SLOPES.length} shapes.`, c: sheet(MASKS.map((a) => [a.length ? shape(a) : 'lone pole', a]), (arms, h) => drawPower({ arms, h, ground: true })), scale: 1, bg: 'light' });
}

// The town sample: lots packed on a flat 12x12 patch, every building drawn at its ground point, back to front.
function townSample(g, theme) {
  const n = 12, rows = Array.from({ length: n }, () => Array(n).fill('g0')); rows.h = new Int8Array((n + 1) * (n + 1));
  const zones = new Map();
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) zones.set(`${x},${y}`, y >= 6 ? 'i' : x < 6 ? 'r' : 'c');
  const top = 640, c = mk(n * 128 + 40, n * 64 + top + 20), x = c.getContext('2d'), O = [c.width / 2, top];
  const at = (u, v) => [O[0] + (u - v) * 64, O[1] + (u + v) * 32];
  for (let ty = 0; ty < n; ty++) for (let tx = 0; tx < n; tx++) {
    const P = [at(tx, ty), at(tx + 1, ty), at(tx + 1, ty + 1), at(tx, ty + 1)], path = () => { x.beginPath(); P.forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](...p)); x.closePath(); };
    x.fillStyle = (tx + ty) % 2 ? '#6ac469' : '#66bf65'; path(); x.fill();
    x.globalAlpha = 0.35; x.fillStyle = hexCol(COLORS[zones.get(`${tx},${ty}`)]); path(); x.fill(); x.globalAlpha = 1;
  }
  const lots = packLots(zones, rows, seedBase * 7919).map((L) => ({ L, b: drawBuilding(lotSpec({ ...L, theme })), p: at(L.x + L.a / 2, L.y + L.b / 2) })).sort((a, b) => a.p[1] - b.p[1]);
  for (const { b, p } of lots) x.drawImage(b.canvas, p[0] - b.foot[0] * b.canvas.width, p[1] - b.foot[1] * b.canvas.height);
  const count = (s) => lots.filter((l) => l.L.size === s).length;
  card(g, { id: 'TS1', name: 'town sample', key: `packLots · seed ${seedBase * 7919}`, desc: `${lots.length} lots: ${count('3x3')} heavy 3×3, ${count('2x2')} 2×2, ${count('1x2')} 1×2, ${count('1x1')} 1×1. Drawn at half the size scale of the cards below.`, c, scale: 0.25, bg: 'dark' });
}

function zoneBlock(z) { // the zone tint main.js draws on a zoned tile, at 2x
  const c = mk(128, 96), x = c.getContext('2d'), cx = 64, cy = 64, s = 0.96;
  x.globalAlpha = 0.35; x.fillStyle = hexCol(COLORS[z]); x.beginPath(); [[cx, cy - 32 * s], [cx + 64 * s, cy], [cx, cy + 32 * s], [cx - 64 * s, cy]].forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](...p)); x.closePath(); x.fill();
  return c;
}

// --- a small patch of terrain: an island with a hill ----------------------------------------------------------------
function sampleTerrain() {
  const n = 12, rows = [];
  for (let y = 0; y < n; y++) { const r = []; for (let x = 0; x < n; x++) { const d = Math.hypot(x - 5.5, y - 5.5); r.push(d > 5.4 ? 'w' : Math.hypot(x - 3, y - 7) < 1.6 ? 'd' : 'g' + ((x * 7 + y * 3) % 3)); } rows.push(r); }
  const N = n + 1, h = new Int8Array(N * N), wet = (x, y) => rows[Math.max(0, Math.min(n - 1, y))][Math.max(0, Math.min(n - 1, x))] === 'w';
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let shore = false; for (let j = y - 2; j <= y + 1; j++) for (let i = x - 2; i <= x + 1; i++) if (wet(i, j)) shore = true;
    h[y * N + x] = shore ? 0 : Math.max(0, Math.round(4.6 - Math.hypot(x - 6, y - 5.5) * 1.1));
  }
  rows.h = h; return rows;
}
function* terrainCards() {
  chapter('land');
  yield; const g = section('Ground and water', 'A 12×12 sample of the ground, plus the pieces it is made of.');
  const t = sampleTerrain(), n = t.length, ox = -280, oy = n * 16 - 200, c = mk(560, 380), x = c.getContext('2d');
  x.fillStyle = '#2f86d4'; x.fillRect(0, 0, c.width, c.height); paintSample(x, t, ox, oy, c.width, c.height);
  card(g, { id: 'G1', name: 'terrain sample', key: 'terrain0..3 (baked)', desc: 'Water, shallows, foam, sand, grass, a dirt patch, and a hill four levels high, each tile two flat-lit triangles. Shores are always flat.', c, scale: 0.5, bg: 'dark' });
  for (let i = 0; i < 3; i++) card(g, { id: `G${2 + i}`, name: `water tile ${i + 1}`, key: '(inside terrain)', desc: 'Plain water diamond with three faint ripple marks; the three alternate across the sea.', c: waterTile(i), scale: 1 });
  for (let f = 0; f < 3; f++) {
    const l = mk(c.width, c.height); lapSample(l.getContext('2d'), t, f, ox, oy);
    card(g, { id: `G${5 + f}`, name: `surf frame ${f + 1}`, key: `lap*_${f}`, desc: ['Wave furthest out: wide foam line over the shallows.', 'Wave halfway up the beach.', 'Wave at its highest, thin, on the sand.'][f] + ' The three fade in turn every 5 s.', c: l, scale: 0.5, bg: 'dark' });
  }
  card(g, { id: 'G8', name: 'ripple', key: 'wave', desc: 'A light stripe on open water. In game it lies along the tile grid (rotated), swells, slides and fades.', c: tex.get('wave'), scale: 0.5 });
}

// --- everything else ----------------------------------------------------------------------------------------------
function* rest() {
  let g;
  yield; g = section('Trees and plants', 'Drawn at 2× and shown at half size. Trees grow in stands (round trees and pines keep apart), bushes at the woods\' edges, tufts and flowers in the open. All sway a little.');
  const plants = [
    ['tree0', 'round tree, green', 'Broadleaf: trunk and two three-tone balls of leaves, lit from the upper left. Its shadow is cast in the game, away from wherever the sun is.'],
    ['tree1', 'round tree, teal', 'Same tree in the teal palette.'], ['tree2', 'round tree, lime', 'Same tree in the lime palette.'],
    ['tree3', 'pine, deep', 'Three stacked cones, light left half and dark right half.'], ['tree4', 'pine, bright', 'Same pine in the brighter palette.'],
    ['bush', 'bush', 'Two small leaf balls.'], ['tuft', 'grass tuft', 'Three pale blades; also the only decor near shores.'],
    ['flower0', 'flowers, white', 'Three flowers on short stems.'], ['flower1', 'flowers, yellow', 'Yellow version.'], ['flower2', 'flowers, pink', 'Pink version.'],
  ];
  plants.forEach(([k, name, desc], i) => card(g, { id: `T${i + 1}`, name, key: k, desc, c: tex.get(k), scale: 0.5, foot: FOOT[k] }));

  chapter('sky');
  yield; g = section('Birds', `Little 3D models in the iso view, like the aircraft, drawn in ${BIRD_DIRS} headings so they turn smoothly as they circle. Frame 0 is wings out, frame 1 wings raised; they alternate when flapping and hold frame 0 to glide. Each has a shadow (the model flattened), shown in game at 16% opacity on the ground, thrown away from the sun. Unlike the aircraft they stay solid when you zoom in.`);
  const about = { swift: 'Slim dark swift with a forked tail; quick wingbeats. Pairs loop the map edge.', crow: 'Dark crow with a fanned tail. Pairs loop the map edge (instead of swifts).', gull: 'White gull with dark wingtips and a yellow beak; circles over the biggest water.', heron: 'Big grey heron, legs trailing; circles a pond.', hawk: 'Brown hawk with a pale head; soars slow circles over land.' };
  let i = 0;
  const lab = (k) => String(k);
  for (const [k, o] of Object.entries(BIRDS)) {
    const fr = [0, 1].map((f) => headRow(Array.from({ length: BIRD_DIRS }, (_, h) => drawBird(k, h, f)), lab));
    card(g, { id: `B${++i}`, name: `${k} · ${BIRD_DIRS} headings, flapping`, key: `${k}<heading>f0–f1`, desc: `${about[k]} ${o.size * 2} tiles wingtip to wingtip. Heading 0 runs along the map's x axis (down-right), then every ${360 / BIRD_DIRS}° clockwise.`, c: fr[0].canvas, frames: fr, scale: 0.5, bg: 'light' });
    card(g, { id: `B${++i}`, name: `${k} shadow`, key: `${k}S<heading>f0–f1`, desc: 'The model flattened onto the ground, in black, wings out.', c: headRow(Array.from({ length: BIRD_DIRS }, (_, h) => drawBird(k, h, 0, true)), lab).canvas, scale: 0.5, bg: 'light' });
  }

  yield; g = section('Clouds', 'Seen from above: white top, pale shaded side and a lilac underside. Twelve drift across the map, scaled 1.1–2.2× and squashed to 60% height; they fade out as you zoom in, leaving their shadows. Shown here at 1× size, squashed as in game.');
  for (let k = 0; k < 3; k++) card(g, { id: `CL${k + 1}`, name: `cloud ${k + 1}`, key: 'cloud' + k, desc: 'A cluster of round puffs.', c: tex.get('cloud' + k), scale: 0.5, sy: 0.6 });
  for (let k = 0; k < 3; k++) card(g, { id: `CL${k + 4}`, name: `cloud shadow ${k + 1}`, key: 'shadow' + k, desc: 'Blurred cloud outline, tinted navy at 26% opacity on the ground (shown darker here so you can see it).', c: tinted(tex.get('shadow' + k), '#0a0c24', 0.6), scale: 0.5, sy: 0.6, bg: 'light' });

  yield* aircraft();
  chapter('sea');
  yield* sea();

  chapter('folk');
  yield* folk();

  chapter('brand');
  yield; g = section('Logo', 'The splash screen logo.');
  const img = new Image(); img.onload = () => { const c = mk(240, 240); c.getContext('2d').drawImage(img, 0, 0, 240, 240); card(g, { id: 'L1', name: 'logo', key: 'assets/logo.svg', desc: 'A plain floating island with three of the game\'s own buildings and a few trees. Shown at 176px on the splash card.', c, scale: 0.5, bg: 'dark' }); };
  img.src = '../assets/logo.svg';
}

// One row of drawings, one per heading (n of them round the circle, 0 along the map's x axis), each labelled, with an
// arrow on a small tile under it showing the way it flies.
function headRow(bs, label) {
  const n = bs.length, cw = Math.max(80, ...bs.map((b) => b.canvas.width)) + 20, ts = Math.min(1, cw / 90);
  const up = Math.max(...bs.map((b) => b.foot[1] * b.canvas.height)), down = Math.max(...bs.map((b) => (1 - b.foot[1]) * b.canvas.height));
  const c = mk(cw * n, Math.ceil(up + Math.max(down, 30 * ts) + 30 * ts + 36)), x = c.getContext('2d'), gy = up + Math.max(down, 30 * ts) + 10;
  bs.forEach((b, k) => {
    const cx = cw * k + cw / 2, a = k * Math.PI * 2 / n, [dx, dy] = [Math.cos(a), Math.sin(a)], P = (u, v) => [cx + (u - v) * 32 * ts, gy + (u + v) * 16 * ts];
    x.fillStyle = 'rgba(59,63,99,.12)'; x.beginPath(); [P(-0.5, -0.5), P(0.5, -0.5), P(0.5, 0.5), P(-0.5, 0.5)].forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](...p)); x.fill();
    x.strokeStyle = '#ff8a3d'; x.lineWidth = 3; x.lineCap = 'round'; const [ax, ay] = P(-dx * 0.4, -dy * 0.4), [bx, by] = P(dx * 0.4, dy * 0.4), t = Math.atan2(by - ay, bx - ax);
    x.beginPath(); x.moveTo(ax, ay); x.lineTo(bx, by); x.lineTo(bx - 9 * Math.cos(t - 0.5), by - 9 * Math.sin(t - 0.5)); x.moveTo(bx, by); x.lineTo(bx - 9 * Math.cos(t + 0.5), by - 9 * Math.sin(t + 0.5)); x.stroke();
    x.drawImage(b.canvas, cx - b.foot[0] * b.canvas.width, up - b.foot[1] * b.canvas.height + 6);
    x.font = '700 16px ui-monospace, monospace'; x.fillStyle = '#3b3f63'; x.textAlign = 'center'; x.fillText(label(k), cx, c.height - 8);
  });
  return { canvas: c };
}

// A row of people or cars, one per cell with a label under it; dirs adds a small arrow on the ground for the heading.
function folkRow(bs, label, dirs) {
  const n = bs.length, tw = mk(1, 1).getContext('2d'); tw.font = '700 15px ui-monospace, monospace';
  const cw = Math.max(70, ...bs.map((b) => b.canvas.width + 20), ...bs.map((_, k) => Math.ceil(tw.measureText(label(k)).width) + 16)), up = Math.max(...bs.map((b) => b.foot[1] * b.canvas.height)), down = Math.max(...bs.map((b) => (1 - b.foot[1]) * b.canvas.height), 24);
  const c = mk(cw * n, Math.ceil(up + down + 40)), x = c.getContext('2d'), gy = up + 8;
  bs.forEach((b, k) => {
    const cx = cw * k + cw / 2;
    x.fillStyle = 'rgba(59,63,99,.12)'; x.beginPath(); x.ellipse(cx, gy, 40, 18, 0, 0, 7); x.fill();
    if (dirs) {
      const a = k * Math.PI / 4, P = (u, v) => [cx + (u - v) * 26, gy + (u + v) * 13], [ax, ay] = P(-Math.cos(a) * 0.9, -Math.sin(a) * 0.9), [bx, by] = P(Math.cos(a) * 0.9, Math.sin(a) * 0.9), t = Math.atan2(by - ay, bx - ax);
      x.strokeStyle = '#ff8a3d'; x.lineWidth = 3; x.lineCap = 'round'; x.beginPath(); x.moveTo(ax, ay); x.lineTo(bx, by); x.lineTo(bx - 9 * Math.cos(t - 0.5), by - 9 * Math.sin(t - 0.5)); x.moveTo(bx, by); x.lineTo(bx - 9 * Math.cos(t + 0.5), by - 9 * Math.sin(t + 0.5)); x.stroke();
    }
    x.drawImage(b.canvas, Math.round(cx - b.foot[0] * b.canvas.width), Math.round(gy - b.foot[1] * b.canvas.height));
    x.font = '700 15px ui-monospace, monospace'; x.fillStyle = '#3b3f63'; x.textAlign = 'center'; x.fillText(label(k), cx, c.height - 8);
  });
  return { canvas: c };
}

// People and cars
function* folk() {
  const names = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const fixed = (sex, tier, seed) => makeLook(rng(seed), tier, sex);
  const heads = (look, anim, f) => folkRow(Array.from({ length: 8 }, (_, k) => drawFolk(look, anim, f, k)), (k) => `${k}`, true);
  const rg = (seed) => rng(seed);
  yield; let g = section('Scale', `Everything is to scale with the birds. A person is ${FOLK_SIZE} of a tile tall, a car ${CAR_SIZE} of a tile long, and a gull ${0.28} of a tile from wingtip to wingtip. Drawn at 2× like the rest of the art and shown at half size in game.`);
  { const c = mk(760, 300), x = c.getContext('2d'), gy = 190;
    x.fillStyle = 'rgba(59,63,99,.12)'; x.beginPath(); [[-1.6, -0.5], [1.6, -0.5], [1.6, 1.4], [-1.6, 1.4]].map(([u, v]) => [380 + (u - v) * 32 * 2 / 1.6 * 0.6, gy + (u + v) * 16 * 2 / 1.6 * 0.6]).forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](...p)); x.fill();
    const put = (b, px, py) => x.drawImage(b.canvas, Math.round(px - b.foot[0] * b.canvas.width), Math.round(py - b.foot[1] * b.canvas.height));
    put(drawCar(makeRide(rg(11), 1), 'idle', 0, 0), 330, gy + 20); put(drawFolk(fixed('m', 1, 5), 'idle', 0, 3), 520, gy + 36); put(drawFolk(fixed('f', 2, 9), 'idle', 0, 3), 570, gy + 46); put(drawBird('gull', 3, 0), 190, gy - 20);
    x.font = '700 15px ui-monospace, monospace'; x.fillStyle = '#3b3f63'; x.textAlign = 'center'; x.fillText('gull · car · people', 380, 285);
    card(g, { id: 'F1', name: 'scale', key: '(drawn)', desc: 'A gull (flying, hence drawn above the ground), a car and two people side by side on the same ground. A person is a little taller than a car\'s roof.', c, scale: 1, bg: 'light' }); }

  yield; g = section('People by income and sex', 'Six outfits, each walking in 8 headings (the arrow is the way they walk; 0 runs along the map\'s x axis, then every 45° clockwise). Low income wears faded tees and hoodies, caps and trainers; medium bright shirts, jackets and a bag; high suits, ties, blazers, skirts and dresses, polished shoes and a briefcase.');
  let i = 0;
  for (const tier of [0, 1, 2]) for (const sex of ['m', 'f']) {
    const look = fixed(sex, tier, tier * 7 + (sex === 'm' ? 1 : 4)), fr = Array.from({ length: FOLK_ANIMS.walk }, (_, f) => heads(look, 'walk', f));
    yield; // (each person is drawn in every frame and heading: one at a time)
    card(g, { id: `H${++i}`, name: `${TIERS[tier]} income · ${sex === 'm' ? 'male' : 'female'} · walking`, key: 'person.walk<heading>f0–f7', desc: `${FOLK_ANIMS.walk} frames; the legs, arms and body lean are posed each frame from a single skeleton.`, c: fr[0].canvas, frames: fr, scale: 1, bg: 'light' });
  }

  yield; g = section('Animations', 'The same two people (medium income) in every animation, in 8 headings each. Idle breathes, walk and run swing the legs and arms (run leans in with bent elbows), coffee raises a cup to sip and tilts the head back, eat brings a burger to the mouth and chews.');
  const A = { m: fixed('m', 1, 31), f: fixed('f', 1, 40) }; i = 0;
  for (const anim of Object.keys(FOLK_ANIMS)) for (const sex of ['m', 'f']) {
    const fr = Array.from({ length: FOLK_ANIMS[anim] }, (_, f) => heads(A[sex], anim, f)); yield;
    card(g, { id: `AN${++i}`, name: `${anim} · ${sex === 'm' ? 'male' : 'female'} · ${FOLK_ANIMS[anim]} frames`, key: `person.${anim}<heading>f0–f${FOLK_ANIMS[anim] - 1}`, desc: ['Standing, breathing and shifting a little.', 'A steady walking stride.', 'A run: longer stride, leaning forward.', 'Holding a coffee, raising it to sip.', 'Eating a burger.'][Object.keys(FOLK_ANIMS).indexOf(anim)], c: fr[0].canvas, frames: fr, scale: 1, bg: 'light' });
  }

  yield; g = section('Strata: body, clothes, hair', 'A person is three layers, each picked on its own and each drawn as its own set of parts on one shared skeleton: the BODY (sex, skin tone, height), the CLOTHES (top, bottoms, shoes, a cap or what is carried) and the HAIR (style and colour). Clothes stand a hair off the skin, so they can be left off, or swapped, without touching the body underneath. Held items (a coffee, a burger) belong to the animation.');
  const base = fixed('f', 1, 12), base2 = fixed('m', 1, 13), ST = [['body'], ['clothes'], ['hair'], ['body', 'clothes'], ['body', 'hair'], ['body', 'clothes', 'hair']];
  const stack = (id, name, desc, look, anim, f, k) => card(g, { id, name, key: '(layers)', desc, c: folkRow(ST.map((l) => drawFolk(look, anim, f, k, false, l)), (i) => ST[i].join(' + '), false).canvas, scale: 1, bg: 'light' });
  stack('S1', 'the strata, woman', 'Body alone, clothes alone, hair alone, then stacked: body + clothes, body + hair, and all three.', base, 'idle', 0, 3);
  stack('S2', 'the strata, man', 'The same for a man, whose body is broader through the shoulders.', base2, 'idle', 0, 3);
  stack('S3', 'the strata in motion', 'Mid-stride, facing heading 0: every layer follows the same skeleton, so any mix walks the same way.', base2, 'walk', 1, 0);

  yield; g = section('Mix and match', 'Each layer is swapped on its own. Below, one layer varies and the other two stay put.');
  const strip = (id, name, desc, looks, labels, k = 3) => card(g, { id, name, key: '(layer)', desc, c: folkRow(looks.map((l) => drawFolk(l, 'idle', 0, k)), (i) => labels[i], false).canvas, scale: 1, bg: 'light' });
  strip('M1', 'bodies: skin tones', `${SKIN.length} tones, light to deep, wearing the same clothes and hair.`, SKIN.map((s) => wear(base, { body: { skin: s } })), SKIN.map((_, k) => `${k + 1}`));
  strip('M2', 'bodies: build', 'A man and a woman at three heights each (a body\'s height varies by about ±7%).', [0.93, 1, 1.07].flatMap((h) => [wear(base2, { body: { h } }), wear(base, { body: { h } })]), ['m short', 'f short', 'm mid', 'f mid', 'm tall', 'f tall']);
  strip('M3', 'hair: colours', 'Black, brown, chestnut, auburn, blond, grey and ginger.', Object.values(HAIR).map((c) => wear(base, { hair: { color: c } })), Object.keys(HAIR));
  const hs = ['short', 'curly', 'bald'], hf = ['long', 'bob', 'bun', 'pony', 'curly'];
  strip('M4', 'hair: styles', 'Men: short, curly or bald. Women: long, bob, bun, ponytail or curly.', [...hs.map((style) => wear(base2, { hair: { style } })), ...hf.map((style) => wear(base, { hair: { style } }))], [...hs, ...hf]);
  const sty = [['tee', 'long'], ['tee', 'shorts'], ['hoodie', 'long'], ['shirt', 'long'], ['jacket', 'long'], ['suit', 'long']];
  strip('M5', 'clothes: men\'s outfits', 'Tee with trousers or shorts, hoodie, shirt, jacket and a suit with tie.', sty.map(([style, legs]) => wear(base2, { clothes: { style, legs, bottom: style === 'suit' ? base2.clothes.top : '#3d4b7a', extra: 'none' } })), sty.map(([a, b]) => a + (b === 'shorts' ? ' + shorts' : '')));
  const sf = [['tee', 'shorts'], ['tee', 'long'], ['shirt', 'skirt'], ['jacket', 'long'], ['suit', 'skirt'], ['dress', 'skirt']];
  strip('M6', 'clothes: women\'s outfits', 'Tee with shorts or trousers, shirt with a skirt, jacket, a suit with a skirt and a dress.', sf.map(([style, legs]) => wear(base, { clothes: { style, legs, bottom: style === 'suit' ? base.clothes.top : '#7b5b88', extra: 'none' } })), sf.map(([a, b]) => a + (a === 'tee' || a === 'shirt' ? ' + ' + b : '')));
  strip('M7', 'clothes: swapped across bodies', 'The woman\'s outfit on the man\'s body and the other way round: the body sets the shape, the clothes only set the styling.', [wear(base, { clothes: base2.clothes }), wear(base2, { clothes: base.clothes }), wear(base, { clothes: { extra: 'case' } }), wear(base2, { clothes: { extra: 'bag' } }), wear(base2, { clothes: { extra: 'cap' } })], ['her in his', 'him in hers', 'briefcase', 'bag', 'cap']);
  { const r = rg(77); const looks = Array.from({ length: 14 }, () => makeLook(r)); strip('M8', 'a random crowd', 'Fourteen looks generated from one seed: body, clothes and hair each drawn separately.', looks, looks.map((l) => TIERS[l.clothes.tier][0] + l.body.sex)); }

  yield; g = section('Cars by value', 'Four body types driving in 8 headings: hatchback, sedan, SUV and sports coupe, picked by value. Low-value cars are faded, with steel wheels; medium ones are bright; high-value ones are deep and glossy with dark glass, big chrome rims, two-tone roofs and the odd racing stripe. Wheels turn as they roll. Lights are white at the front and red at the back.');
  i = 0; const R = rg(5);
  for (const [type, T] of Object.entries(CAR_TYPES)) for (const tier of T.tiers) {
    const ride = { ...makeRide(R, tier), type }; if (tier !== 2) ride.stripe = null;
    const fr = Array.from({ length: CAR_ANIMS.drive }, (_, f) => folkRow(Array.from({ length: 8 }, (_, k) => drawCar(ride, 'drive', f, k)), (k) => `${k}`, true));
    card(g, { id: `V${++i}`, name: `${T.name} · ${TIERS[tier]} value`, key: 'car.drive<heading>f0–f3', desc: `${CAR_ANIMS.drive} frames, the wheels turning.`, c: fr[0].canvas, frames: fr, scale: 1, bg: 'light' });
  }
  yield; g = section('Car idling and mix', 'Idling: the body shudders a little and the brake lights glow. Paint, roof, glass and rims are separate parts.');
  const r1 = makeRide(rg(2), 1), idleFr = Array.from({ length: CAR_ANIMS.idle }, (_, f) => folkRow(Array.from({ length: 8 }, (_, k) => drawCar(r1, 'idle', f, k)), (k) => `${k}`, true));
  card(g, { id: 'V9', name: 'idling · 2 frames', key: 'car.idle<heading>f0–f1', desc: 'Engine running, stopped: brake lights bright, body trembling.', c: idleFr[0].canvas, frames: idleFr, scale: 1, bg: 'light' });
  { const fr = Array.from({ length: CAR_ANIMS.drive }, (_, f) => folkRow(Array.from({ length: 8 }, (_, k) => drawCar(ENGINE, 'drive', f, k)), (k) => `${k}`, true));
    card(g, { id: 'V11', name: 'fire engine', key: 'fire-engine.drive<heading>f0–f3', desc: 'Not traffic: a fire station sends one to a fire. Longer than a car, red with a white band, a ladder on the pump body and a red and blue light bar on the cab, which flashes on the way out and at the fire.', c: fr[0].canvas, frames: fr, scale: 1, bg: 'light' }); }
  { const r = rg(31); const rides = Array.from({ length: 12 }, () => makeRide(r)); card(g, { id: 'V10', name: 'a random traffic jam', key: '(layer)', desc: 'Twelve rides generated from one seed: any value, body type, paint, roof and rims.', c: folkRow(rides.map((q) => drawCar(q, 'drive', 0, 3)), (k) => TIERS[rides[k].tier][0] + ' ' + rides[k].type, false).canvas, scale: 1, bg: 'light' }); }

  // The face profiles: a flat front view for the details window and the round badge over a person on the map.
  yield; g = section('Faces', 'Every person has a face of their own, generated from their look (skin, hair style and colour, clothes, cap) plus their sex, age and a seed, so the same person always looks the same. Age shapes the face: toddlers have big round heads, low wide-set eyes and a tuft of hair; children wear kids\' clothes and have rosy cheeks; hair greys from the mid-forties; older people get lines, heavier lids, bigger ears, glasses more often, and men a receding or horseshoe hairline. Women have softer noses and rounder jaws, men some facial hair. The details window shows the face at 100 × 100; the map badge is the same face in a round gold frame.');
  const faceCell = (l, age, seed, label) => { const c = mk(110, 132), x = c.getContext('2d'); paintPortrait(x, l, seed, age, 55, 56, 47); x.font = '700 12px ui-monospace, monospace'; x.fillStyle = '#3b3f63'; x.textAlign = 'center'; x.fillText(label, 55, 124); return c; };
  const faceGrid = (cells, cols, w, h) => { const c = mk(cols * w, Math.ceil(cells.length / cols) * h), x = c.getContext('2d'); cells.forEach((cell, k) => { const g2 = faceCell(...cell); x.drawImage(g2, (k % cols) * w, Math.floor(k / cols) * h); }); return c; };
  const wl = (style, o = {}) => wear(fixed('f', 1, 12), { hair: { style, ...(o.hair || {}) }, ...(o.clothes ? { clothes: { ...fixed('f', 1, 12).clothes, ...o.clothes } } : {}) });
  const ml = (style, o = {}) => wear(fixed('m', 1, 31), { hair: { style, ...(o.hair || {}) }, ...(o.clothes ? { clothes: { ...fixed('m', 1, 31).clothes, ...o.clothes } } : {}) });
  const women = ['long', 'bob', 'bun', 'pony', 'curly'].map((h) => [wl(h), 30, 12, `f · ${h}`]);
  const men = ['short', 'curly', 'bald'].map((h) => [ml(h), 30, 31, `m · ${h}`]);
  const ages = [[wl('long'), 3, 3, 'girl · 3'], [ml('short'), 3, 2, 'boy · 3'], [wl('pony'), 8, 4, 'girl · 8'], [ml('short'), 8, 5, 'boy · 8'], [wl('bob'), 52, 11, 'woman · 52'], [ml('short'), 52, 12, 'man · 52'], [wl('bun'), 30, 6, 'woman · 30'], [ml('short'), 30, 7, 'man · 30'], [wl('bob'), 70, 8, 'woman · 70'], [ml('short'), 70, 9, 'man · 70']];
  const coats = [[fixed('f', 2, 9), 30, 9, 'suit'], [fixed('m', 2, 8), 30, 8, 'suit'], [ml('short', { clothes: { extra: 'cap', tier: 0, style: 'tee' } }), 30, 10, 'cap'], [wear(fixed('f', 1, 12), { clothes: { extra: 'none', style: 'dress' } }), 30, 14, 'dress']];
  card(g, { id: 'FA1', name: 'face profiles · hairstyles, ages and outfits', key: 'portrait · by look', desc: 'Rows: women\'s hairstyles; men\'s; children and older people; and outfits (suits, cap, dress). The ears sit under the hair, so long, bob and pony styles cover them.', c: faceGrid([...women, ...men, ...ages, ...coats], 6, 110, 132), scale: 1, bg: 'light' });
  const badges = [...ages, ...coats].map(([l, age, seed], k) => { const key = drawFace(scene, `face-badge-${k}`, l, seed, age); return [key, l, age, seed]; });
  {
    const c = mk(6 * 82, Math.ceil(badges.length / 6) * 96), x = c.getContext('2d');
    badges.forEach(([key], k) => x.drawImage(tex.get(key), (k % 6) * 82 + 5, Math.floor(k / 6) * 96 + 5));
    card(g, { id: 'FA2', name: 'map badge · round frame', key: 'badge · by person', desc: 'The same faces drawn into 72 × 86 round badges, as they float over a person on the town map. Badge pictures are cached per town, person, sex, age and look.', c, scale: 1, bg: 'dark' });
  }
}

// Aircraft: little 3D models in the iso projection, one drawing per heading (and per frame), at 2x.
function* aircraft() {
  yield; const g = section('Aircraft', 'Now and then one aircraft flies straight across the map, along one of 8 headings (the tile axes and diagonals) and drawn facing it: a small plane, a helicopter or a large plane, about every 20–45 s, picked at random. Each is a small 3D model in the game\'s iso view, lit like the buildings. The small plane and helicopter fly low, under the clouds, with a shadow (16% opacity in game, like the birds\'). The large plane flies over the clouds, too high for a shadow, and leaves two contrails that widen and fade. Like the clouds, they fade out as you zoom in (the higher, the more: the helicopter least), leaving their shadows.');
  const about = {
    plane: 'Red single-engine plane with a straight white high wing (red tips), glazed cabin, tailplane and fin. Two frames: propeller blades, then blur.',
    heli: 'Yellow helicopter with a glass nose, skids, a tail boom with fin and spinning tail rotor, and a four-blade main rotor over a faint disc. Four frames, the rotors turning.',
    jet: 'White airliner with swept wings, orange winglets and tail fin, a blue cheat line, a dark windscreen and an engine under each wing. The contrails start behind the engines.',
  };
  const row = (kind, f, shadow) => headRow(Array.from({ length: DIRS }, (_, k) => drawAir(kind, k, f, shadow)), (k) => `${k} · ${DIRNAME[k]}`);
  let i = 0;
  for (const [k, o] of Object.entries(AIR)) {
    const fr = Array.from({ length: o.frames }, (_, f) => row(k, f, false));
    card(g, { id: `AC${++i}`, name: `${o.name} · 8 headings`, key: `${k}<heading>f0${o.frames > 1 ? `–f${o.frames - 1}` : ''}`, desc: `${about[k]} ${o.size} tiles per model unit, ${o.h} px up, ${o.speed} tiles a second. Columns are the headings 0–7 (on screen), the arrow the way it flies.`, c: fr[0].canvas, frames: o.frames > 1 ? fr : null, scale: 0.5, bg: 'light' });
    if (k !== 'jet') card(g, { id: `AC${++i}`, name: `${o.name} shadow · 8 headings`, key: `${k}S<heading>`, desc: 'The model flattened onto the ground, in black; the rotor disc fainter.', c: row(k, 0, true).canvas, scale: 0.5, bg: 'light' });
  }
  // the contrails, drawn by the game's own code: the jet heading NW (4), the points it laid down behind it
  const k = 4, J = AIR.jet, b = drawAir('jet', k), c = mk(900, 560), x = c.getContext('2d'), now = TRAIL.life, hx = 190, hy = 150, [dx, dy] = [Math.cos(k * Math.PI / 4), Math.sin(k * Math.PI / 4)], gx = {
    lineStyle(w, col, a) { x.lineWidth = w * 2; x.strokeStyle = '#' + col.toString(16).padStart(6, '0'); x.globalAlpha = a; },
    beginPath: () => x.beginPath(), moveTo: (a, b2) => x.moveTo(a, b2), lineTo: (a, b2) => x.lineTo(a, b2), strokePath: () => { x.stroke(); x.globalAlpha = 1; },
  };
  x.lineCap = 'butt'; // as Phaser strokes them: no caps, so the pieces don't overlap into beads
  const trails = J.trail.map((q) => { const [ox, oy] = offset('jet', k, q), pts = []; for (let t = 0; t <= now; t += TRAIL.every) { const back = toScreen(-dx * (now - t) * J.speed * 0.2, -dy * (now - t) * J.speed * 0.2); pts.push({ x: hx + (ox + back.x) * 2, y: hy + (oy + back.y) * 2, t }); } return pts; });
  drawTrails(gx, trails, now);
  x.drawImage(b.canvas, hx - b.foot[0] * b.canvas.width, hy - b.foot[1] * b.canvas.height);
  card(g, { id: `AC${++i}`, name: 'large plane with contrails', key: '(drawn) drawTrails', desc: `Heading 4 (NW). Two contrails, one per engine: thin and faint just behind it, then widening and fading out over ${TRAIL.life} s. Squeezed up here so the whole fade fits (in game the trail runs five times as far).`, c, scale: 0.5, bg: 'dark' });
}

// a row of sprites standing in a patch of sea each, with labels: frames of a leap or dive, or headings
function waterRow(bs, label) {
  const n = bs.length, cw = Math.max(90, ...bs.map((b) => b.canvas.width)) + 16;
  const up = Math.max(30, ...bs.map((b) => b.foot[1] * b.canvas.height)), down = Math.max(cw / 4, ...bs.map((b) => (1 - b.foot[1]) * b.canvas.height));
  const c = mk(cw * n, Math.ceil(up + down + 40)), x = c.getContext('2d'), gy = up + 8;
  bs.forEach((b, k) => {
    const cx = cw * k + cw / 2;
    x.fillStyle = '#2f86d4'; x.beginPath(); x.ellipse(cx, gy, cw / 2 - 6, cw / 4 - 3, 0, 0, 7); x.fill();
    x.drawImage(b.canvas, cx - b.foot[0] * b.canvas.width, gy - b.foot[1] * b.canvas.height);
    x.font = '700 16px ui-monospace, monospace'; x.fillStyle = '#e9ebff'; x.textAlign = 'center'; x.fillText(label(k), cx, c.height - 8);
  });
  return { canvas: c };
}

// Sea: the ship, dolphins and whale, the same kind of little 3D models as the aircraft, cut off at the water line.
function* sea() {
  yield; const g = section('Ship, dolphins and whale', 'Out on the sea (big water running off the map\'s edge: island and coast maps, not lakes, ponds or rivers), about as often as an aircraft goes over: a cargo ship sails in at one edge, round the coast through open water (two tiles or more off the land) and out at another, leaving a wake; a pod of two or three dolphins leaps past; or a whale surfaces, blows and dives, tail up. Dolphins and whales come up where you are looking. Each frame of a leap or dive is the model tipped and raised, with everything under the water cut away.');
  const S = SEA, strip = (kind, k, step = 1) => waterRow(Array.from({ length: Math.ceil(S[kind].frames / step) }, (_, i) => drawSea(kind, k, i * step)), (i) => `f${i * step}`);
  card(g, { id: 'SE1', name: 'cargo ship · 16 headings', key: 'ship<heading>f0', desc: `Navy hull over a red waterline, a grey deck stacked with coloured containers, a white bridge with its windows and an orange funnel at the stern. ${S.ship.size} tiles per model unit (about 2.7 tiles long), ${S.ship.speed} tile a second. Turns smoothly along its route, so it is drawn in 16 headings.`, c: headRow(Array.from({ length: 16 }, (_, k) => drawSea('ship', k)), (k) => `${k}`).canvas, scale: 0.5, bg: 'light' });
  // the wake, drawn by the game's own code: a ship that has sailed straight along heading 0 for 6 s
  const c = mk(760, 420), x = c.getContext('2d'), now = 6, gx = {
    lineStyle(w, col, a) { x.lineWidth = w * 2; x.strokeStyle = '#' + col.toString(16).padStart(6, '0'); x.globalAlpha = a; },
    beginPath: () => x.beginPath(), moveTo: (a, b) => x.moveTo(a, b), lineTo: (a, b) => x.lineTo(a, b), strokePath: () => { x.stroke(); x.globalAlpha = 1; },
    strokeEllipse: (cx, cy, w, h) => { x.beginPath(); x.ellipse(cx, cy, w / 2, h / 2, 0, 0, 7); x.stroke(); x.globalAlpha = 1; }, fillStyle() {}, fillCircle() {},
  };
  x.fillStyle = '#2f86d4'; x.fillRect(0, 0, c.width, c.height);
  const wake = []; for (let t = 0; t <= now; t += 0.15) wake.push({ u: (t - now) * S.ship.speed - 1.05 * S.ship.size, v: 0, du: 1, dv: 0, t });
  x.save(); x.translate(560, 150); x.scale(2, 2); x.lineCap = 'butt'; drawFoam(gx, { rings: [], wake, spray: [] }, now); x.restore();
  const b = drawSea('ship', 0); x.drawImage(b.canvas, 560 - b.foot[0] * b.canvas.width, 150 - b.foot[1] * b.canvas.height);
  card(g, { id: 'SE2', name: 'ship\'s wake', key: '(drawn) drawFoam', desc: 'Heading 0, on a sea-coloured backdrop. Two lines of foam from the stern that spread apart and fade over 6 s, so they open into a V behind it.', c, scale: 0.5, bg: 'dark' });
  const d = S.dolphin, w = S.whale;
  card(g, { id: 'SE3', name: 'dolphin leap · frames', key: `dolphin<heading>f0–f${d.frames - 1}`, desc: `Grey-blue with a pale belly, dorsal fin, flippers and flukes; ${d.size} tiles long. One leap is ${d.frames} frames over ${d.leap} s: nose up out of the water, over, and back in, with a splash ring at each end; ${d.leaps} leaps, ${d.gap} s under between. Heading 0, every other frame.`, c: strip('dolphin', 0, 2).canvas, scale: 0.5, bg: 'dark' });
  card(g, { id: 'SE4', name: 'dolphin · 8 headings', key: 'dolphin<heading>f5', desc: 'Mid-leap, for each of the 8 headings the pod can swim along.', c: waterRow(Array.from({ length: 8 }, (_, k) => drawSea('dolphin', k, 5)), (k) => `${k} · ${DIRNAME[k]}`).canvas, scale: 0.5, bg: 'dark' });
  card(g, { id: 'SE5', name: 'whale surfacing and diving · frames', key: `whale<heading>f0–f${w.frames - 1}`, desc: `Dark blue-grey with a pale belly, long flippers, a small fin and broad flukes; ${w.size} tiles long. ${w.frames} frames over ${w.time} s: the back rises and rolls along the surface while it blows (puffs of spray from the blowhole), then it arches and dives with its flukes up. A ring of foam where it comes up and where it goes down. Heading 3 (side on), every other frame.`, c: strip('whale', 3, 2).canvas, scale: 0.5, bg: 'dark' });
  card(g, { id: 'SE6', name: 'whale · 8 headings', key: 'whale<heading>f17', desc: 'Flukes up, as it dives, for each of the 8 headings.', c: waterRow(Array.from({ length: 8 }, (_, k) => drawSea('whale', k, 17)), (k) => `${k} · ${DIRNAME[k]}`).canvas, scale: 0.5, bg: 'dark' });
}

if (new URLSearchParams(location.search).has('embed')) document.body.classList.add('embed');
// Drawing every sprite takes seconds, so it is done a section at a time (see pace.js), between frames: the page (and,
// when it is the game's guide loading out of sight, the game) stays smooth meanwhile. A new build (another theme)
// stops the one before. Resolves true once this one is drawn.
let builds = 0;
async function build() {
  const run = ++builds;
  $('out').replaceChildren(); cards.length = 0; sections.length = 0; chapters.length = 0;
  function* all() { // each chapter's share of the time it all takes
    yield* part(buildings(), 0, 0.14); yield* part(civic(), 0.14, 0.16); yield* part(networks(), 0.16, 0.42); yield* part(terrainCards(), 0.42, 0.43); yield* part(rest(), 0.43, 1);
  }
  // not the next frame: a frame out of sight may not come for a while. Held while the game asks (see held)
  const later = () => new Promise((done) => { const go = () => (held ? setTimeout(go, 100) : done()); setTimeout(go, 0); });
  await pace(all(), { budget: 12, wait: later, alive: () => run === builds, onProgress: (share) => tell({ catalog: 'progress', share, cards: cards.length }) });
  if (run !== builds) return false;
  toc(); spy(); headerH(); return true;
}
// the game, when this page is its guide, hears how far the drawing has got; and it can hold the drawing up for a
// while ({ catalog: 'hold', on }), when it has drawing of its own to do that must not wait (going into the game)
const tell = (msg) => { if (parent !== window) parent.postMessage(msg, location.origin); };
let held = false;
addEventListener('message', (e) => { if (e.source === parent && e.origin === location.origin && e.data?.catalog === 'hold') held = !!e.data.on; });
$('theme').innerHTML = ['mixed', ...Object.keys(THEMES)].map((t) => `<option value="${t}">${t === 'mixed' ? 'Mixed (each home random)' : THEMES[t].label}</option>`).join('');
$('theme').value = 'meadow';
for (const id of ['zoom', 'bg', 'feet']) $(id).addEventListener('change', () => { if (id === 'bg') for (const o of cards) o.pick = null; cards.forEach(paint); });
$('theme').addEventListener('change', build);
$('q').value = new URLSearchParams(location.search).get('q') || '';
$('q').addEventListener('input', () => { filter(); spy(); });
addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement !== $('q')) { e.preventDefault(); $('q').focus(); $('q').select(); }
  else if (e.key === 'Escape' && document.activeElement === $('q') && $('q').value) { $('q').value = ''; filter(); spy(); }
  else if (e.key === 'Escape' && parent !== window) parent.postMessage('catalog-close', location.origin);
});
// the two tabs: Gameplay (the player guide) and Content (the sprites); kept in the URL as ?tab=
function tab(name, push = true) {
  for (const t of document.querySelectorAll('.tab')) t.setAttribute('aria-selected', String(t.dataset.tab === name));
  $('content').hidden = name !== 'content'; $('gameplay').hidden = name !== 'gameplay'; document.body.classList.toggle('on-gameplay', name === 'gameplay');
  if (push) { const u = new URL(location.href); if (name === 'content') u.searchParams.delete('tab'); else u.searchParams.set('tab', name); history.replaceState(null, '', u); }
  scrollTo(0, 0); headerH(); spy();
}
for (const t of document.querySelectorAll('.tab')) t.addEventListener('click', () => tab(t.dataset.tab));
tab(new URLSearchParams(location.search).get('tab') === 'content' ? 'content' : 'gameplay', false);
if (location.hash) document.querySelector(location.hash)?.scrollIntoView(); // the guide's sections are on the page already
build().then((done) => { if (!done) return; tell({ catalog: 'ready' }); if (location.hash && !$('gameplay').contains(document.querySelector(location.hash))) document.querySelector(location.hash)?.scrollIntoView(); }); // a sprite's section once it is drawn
// the game can ask for a section of the guide while it is already open
addEventListener('hashchange', () => { const el = location.hash && document.querySelector(location.hash); if (el?.closest('#gameplay')) { tab('gameplay', false); el.scrollIntoView(); } });

// gameplay tab: the HUD mock (speed pill, demand bars, money chips)
{
  const fmt = (n) => { const a = Math.abs(n); return a > 99999 ? (n / 1e6).toFixed(1) + 'M' : n.toLocaleString('en-US'); };
  const sp = $('gp-speed'); let speed = 1;
  // the compound pill: pause, play, FF, FFF (up to 3x)
  for (const [t, v, name] of [['⏸', 0, 'Pause'], ['▶', 1, 'Play'], ['▶▶', 2, 'FF'], ['▶▶▶', 3, 'FFF']]) {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.title = name; b.setAttribute('aria-label', name); b.dataset.v = v; sp.append(b);
  }
  const setSpeed = (v) => { speed = v; sp.classList.toggle('paused', v === 0); for (const b of sp.children) b.setAttribute('aria-pressed', String(+b.dataset.v === v)); };
  sp.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setSpeed(+b.dataset.v); });
  setSpeed(1);
  const NAMES = { r: 'Residential', c: 'Commercial', i: 'Industrial' }, want = { r: 60, c: -30, i: 20 };
  const dem = (z, v) => { const i = document.querySelector(`.gp-bar[data-z="${z}"] i`); const tr = i.parentNode; i.classList.toggle('neg', v < 0); i.style.height = (Math.abs(v) / 100 * tr.clientHeight / 2) + 'px'; tr.parentNode.title = `${NAMES[z]}: ${v > 15 ? 'wants more' : v < -15 ? 'has too much' : 'balanced'}`; };
  const setup = () => { for (const z in want) dem(z, want[z]); };
  let coins = 1250, shown = coins, net = 120, year = 1, month = 1, res = 240;
  const showNet = () => { $('gp-net').textContent = (net >= 0 ? '+' : '−') + fmt(Math.abs(net) / 10); $('gp-arrow').textContent = net >= 0 ? '▲' : '▼'; $('gp-netchip').classList.toggle('neg', net < 0); $('gp-year').textContent = `Year ${year} · Month ${month} · Wk 1`; $('gp-res').textContent = fmt(res); };
  showNet();
  // a tiny clock: a month is a second at Play, and its coins are banked then; the demo's demands wander so the bars visibly ease
  let t = 0, last = performance.now();
  setInterval(() => {
    const now = performance.now(), dt = (now - last) / 1000; last = now;
    if (!speed || $('gameplay').hidden || !seen()) return;
    t += dt * speed;
    while (t >= 1) { t -= 1; month++; if (month > 10) { month = 1; year++; } coins += net / 10; res = Math.max(40, res + Math.round(net / 3 + Math.random() * 60)); if (month === 1) net = Math.max(-300, Math.min(400, net + Math.round((Math.random() - 0.45) * 160))); showNet(); }
    if (Math.random() < dt * speed * 0.35) { const z = 'rci'[Math.floor(Math.random() * 3)]; want[z] = Math.round((Math.random() * 2 - 1) * 100); dem(z, want[z]); }
  }, 100);
  setInterval(() => { if (!seen()) return; shown += (coins - shown) * 0.25; if (Math.abs(coins - shown) < 1) shown = coins; const v = Math.round(shown); $('gp-coins').textContent = fmt(v); $('gp-coins').closest('.gp-chip').classList.toggle('neg', v < 0); }, 50);
  addEventListener('keydown', (e) => { if ($('gameplay').hidden || e.target.closest('input, textarea')) return; if (e.key === ' ') { e.preventDefault(); setSpeed(speed ? 0 : 1); } else if (e.key === '+' || e.key === '=') setSpeed(Math.min(4, Math.max(1, speed + 1))); else if (e.key === '-') setSpeed(Math.max(1, speed - 1)); });
  new MutationObserver(setup).observe($('gameplay'), { attributes: true, attributeFilter: ['hidden'] });
  setup();
}

// gameplay tab: the bottom toolbar (zones + networks) and a map to try the networks on
{
  const ZONE_TOOLS = [['r', 'Residential'], ['c', 'Commercial'], ['i', 'Industrial']];
  const W = 8, H = 6;
  const water = new Set(); // river col 4, lake cols 0-2 rows 2-4
  for (let y = 0; y < H; y++) water.add(y * W + 4);
  for (let y = 2; y <= 4; y++) for (let x = 0; x <= 2; x++) water.add(y * W + x);
  const placed = { road: new Set(), power: new Set(), pipe: new Set() };
  let tool = null, drawing = false;
  const bar = $('gp-tools'), map = $('gp-map'), hint = $('gp-hint');
  if (bar && map) {
    const isW = (x, y) => water.has(y * W + x), inb = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
    const line = (k, i) => {
      const x = i % W, y = (i / W) | 0, s = placed[k];
      const n = [[0, -1, 12, 0], [1, 0, 24, 12], [0, 1, 12, 24], [-1, 0, 0, 12]].filter(([dx, dy]) => inb(x + dx, y + dy) && s.has((y + dy) * W + x + dx));
      const d = (n.length ? n : [[0, 0, 12, 12]]).map(([, , ex, ey]) => `M12 12L${ex} ${ey}`).join('');
      if (k === 'road') return `<svg class="s" viewBox="0 0 24 24"><path d="${d}" stroke="#cfd3dc" stroke-width="12" stroke-linecap="square"/><path d="${d}" stroke="#555a66" stroke-width="2" stroke-dasharray="3 3"/></svg>`;
      if (k === 'power') return `<svg class="p" viewBox="0 0 24 24"><path d="${d}" stroke="#ffd84a" stroke-width="2"/><circle cx="12" cy="12" r="3.4" fill="#ffd84a" stroke="#6b5200"/></svg>`;
      return `<svg class="u" viewBox="0 0 24 24"><path d="${d}" stroke="#3fb6ff" stroke-width="6" stroke-linecap="round"/><path d="${d}" stroke="#d7f0ff" stroke-width="1.5" stroke-dasharray="2 3"/></svg>`;
    };
    const render = () => {
      map.classList.toggle('ug', tool === 'pipe');
      map.innerHTML = Array.from({ length: W * H }, (_, i) =>
        `<div class="t${water.has(i) ? ' w' : ''}" data-i="${i}">${['road', 'power', 'pipe'].filter((k) => placed[k].has(i)).map((k) => line(k, i)).join('')}</div>`).join('');
      bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.k === tool));
      hint.textContent = tool === 'pipe' ? 'Underground view' : tool === 'demolish' ? 'Demolish: drag over what you laid' : tool && !placed[tool] ? (isCivic(tool) ? `${toolName(tool)}: placed one at a time on the town map` : 'Zones are painted on the town map') : tool ? 'Surface view' : 'Pick a tool';
    };
    const paint = (i) => {
      if (tool === 'demolish') { for (const k in placed) placed[k].delete(i); render(); return; }
      if (!placed[tool]) return;
      const m = netProblem(tool, isW, inb, i % W, (i / W) | 0, placed.road.has(i)), el = map.children[i];
      if (m) { hint.textContent = m + '.'; el.classList.remove('bad'); void el.offsetWidth; el.classList.add('bad'); return; }
      const s = placed[tool];
      s.has(i) ? s.delete(i) : s.add(i);
      render();
    };
    const zbtn = ([k, n], j) => `<button data-k="${k}" aria-pressed="false" title="${n}" style="--k:var(--${k})"><i class="sw"></i><span>${n}</span><kbd>${j + 1}</kbd></button>`;
    const gbtn = (g, j) => `<button data-g="${g.g}" aria-pressed="false" title="${g.name}"><img class="ico" alt="" src=""><span>${g.name}</span><kbd>${j + 4}</kbd></button>`;
    const lastKind = Object.fromEntries(GROUPS.map((g) => [g.g, g.kinds[0]]));
    bar.innerHTML = ZONE_TOOLS.map(zbtn).join('') + '<i class="sep"></i><div class="nets">' + GROUPS.slice(0, 3).map(gbtn).join('') + '</div><i class="sep"></i><div class="nets">' + GROUPS.slice(3).map((g, j) => gbtn(g, j + 3)).join('') + '</div><i class="sep"></i><button data-k="demolish" aria-pressed="false" title="Demolish" style="--k:#ff5d6e"><i class="dz">' + BULLDOZER + '</i><span>Demolish</span><kbd>0</kbd></button><div class="gp-fly" hidden></div>';
    const fly = bar.querySelector('.gp-fly'), grpOf = (k) => GROUPS.find((g) => g.kinds.includes(k));
    const syncGroups = () => {
      const on = grpOf(tool);
      bar.querySelectorAll('[data-g]').forEach((b) => { b.querySelector('img').src = toolIcon(lastKind[b.dataset.g]); b.setAttribute('aria-pressed', b.dataset.g === on?.g); });
      fly.hidden = !(on && on.kinds.length > 1);
      if (!fly.hidden) { fly.innerHTML = on.kinds.map((k) => `<button data-k="${k}" aria-pressed="${k === tool}"><img class="ico" alt="" src="${toolIcon(k)}"><span>${toolName(k)}</span></button>`).join(''); fly.style.top = `${bar.querySelector(`[data-g="${on.g}"]`).offsetTop - 6}px`; }
    };
    const pick = (k) => { tool = tool === k ? null : k; if (grpOf(tool)) lastKind[grpOf(tool).g] = tool; render(); syncGroups(); };
    const pickGroup = (g, cycle) => { const gr = GROUPS.find((x) => x.g === g), at = gr.kinds.indexOf(tool); if (at < 0) pick(lastKind[g]); else if (cycle && gr.kinds.length > 1) { tool = null; pick(gr.kinds[(at + 1) % gr.kinds.length]); } else pick(tool); };
    bar.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.g) pickGroup(b.dataset.g); else pick(b.dataset.k); });
    let last = -1;
    map.addEventListener('pointerdown', (e) => { const t = e.target.closest('.t'); if (!t) return; drawing = true; last = +t.dataset.i; map.setPointerCapture(e.pointerId); paint(last); });
    map.addEventListener('pointermove', (e) => { if (!drawing) return; const t = document.elementFromPoint(e.clientX, e.clientY)?.closest('.t'); if (t && +t.dataset.i !== last) { last = +t.dataset.i; paint(last); } });
    addEventListener('pointerup', () => { drawing = false; });
    addEventListener('keydown', (e) => {
      if ($('gameplay').hidden || e.target.closest('input, textarea')) return;
      if (e.key === 'Escape' && tool) { tool = null; render(); syncGroups(); }
      else if (/^[1-3]$/.test(e.key)) pick(ZONE_TOOLS[+e.key - 1][0]);
      else if (e.key === '0' || e.key === 'b' || e.key === 'B') pick('demolish');
      else if (+e.key >= 4 && +e.key <= 3 + GROUPS.length) pickGroup(GROUPS[+e.key - 4].g, true);
    });
    render(); syncGroups();
  }
}

// gameplay tab: the guide's tables, read from the economy model, and its contents list lit for the section in view
{
  const nav = document.querySelector('nav.gp-toc'), secs = [...document.querySelectorAll('#gameplay .gp-sec')];
  nav.addEventListener('click', (e) => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); $(a.hash.slice(1)).scrollIntoView({ behavior: 'smooth', block: 'start' }); history.replaceState(null, '', a.hash + location.search); });
  const lit = () => { if ($('gameplay').hidden) return; const top = $('top').offsetHeight + 40; let cur = secs[0]; for (const s of secs) if (s.getBoundingClientRect().top <= top) cur = s; for (const a of nav.querySelectorAll('a')) a.classList.toggle('here', a.hash === '#' + cur.id); };
  addEventListener('scroll', () => requestAnimationFrame(lit), { passive: true }); lit();

  const cap = (t) => t[0].toUpperCase() + t.slice(1), num = (n) => n.toLocaleString('en-US');
  const ZN = { r: 'Residential', c: 'Commercial', i: 'Industrial' }, NEED = { power: 'power', water: 'water', school: 'school', police: 'police', fire: 'fire station', hospital: 'hospital' };
  const table = (id, head, rows) => {
    const t = $(id); if (!t) return;
    t.innerHTML = `<thead><tr>${head.map((h) => `<th${h.startsWith('#') ? ' class="n"' : ''}>${h.replace(/^#/, '')}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => typeof r === 'string' ? `<tr class="sub"><td colspan="${head.length}">${r}</td></tr>` : `<tr>${r.map((c, i) => `<td${head[i].startsWith('#') ? ' class="n"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody>`;
  };
  // the map views: the same colour scales and advice the game shows
  table('gp-t-views', ['View', 'Colours', 'What it tells you'], VIEWS.filter((v) => v.stops).map((v) => [`<b>${v.name}</b>`, `<span class="gp-ramp" style="background:${rampCss(v)}"></span><span class="gp-ends"><i>${v.lo}</i><i>${v.hi}</i></span>`, v.note]));
  loadJSON('economy.json').then((E) => {
    const B = Object.entries(E.buildings).filter(([k]) => !k.startsWith('$'));
    const rows = [];
    for (const z of ['r', 'c', 'i']) {
      rows.push(ZN[z]);
      for (const [k, b] of B.filter(([, b]) => b.zone === z)) rows.push([cap(NAMES[k]), b.size === '2x2' ? `2×2, ${b.value} value` : b.size.replace('x', '×'), b.homes > 1 ? `${num(b.pop)} in ${b.homes} homes` : num(b.pop), b.wealth, `road, ${b.needs.map((n) => NEED[n]).join(', ')}${b.min_land_value ? `; land value ${b.min_land_value}+` : ''}`, b.power, b.water, b.pollution || '–', b.build_weeks]);
    }
    table('gp-t-buildings', ['Building', 'Lot', '#People / jobs', 'Wealth', 'Needs', '#Power', '#Water', '#Pollution', '#Weeks to build'], rows);
    const S = E.services, D = E.decor, U = E.utilities, N = E.networks;
    const DOES = { school: 'Unlocks villas, glass offices and clean-tech plants; cuts crime a little', police: 'Cuts crime; unlocks skyscrapers', fire: `Puts fires out; further off, out to ${S.fire.contain_radius} tiles, stops them spreading; unlocks heavy plants`, hospital: 'Unlocks apartment towers' };
    const WHERE = { powerstation: 'pollutes widely; keep it away from homes', solar: 'clean', pump: 'must stand beside water; needs power', watertower: 'anywhere on land' };
    const foot = (k) => CIVIC[k].size.join('×');
    table('gp-t-services', ['Service', '#Size', '#Build', '#Upkeep / yr', '#Reach (tiles)', '#Land value', 'Does'], [
      ...['school', 'police', 'fire', 'hospital'].map((k) => [cap(CIVIC[k].name), foot(k), num(S[k].build), num(S[k].upkeep), S[k].radius, '+' + S[k].land_value, DOES[k]]),
      ...['park', 'bigpark', 'fountain'].map((k) => [cap(CIVIC[k].name), foot(k), num(D[k].build), num(D[k].upkeep), D[k].radius, '+' + D[k].land_value, 'Raises land value nearby; draws residents']),
    ]);
    table('gp-t-prices', ['Item', '#Build', '#Upkeep / yr', 'Notes'], [
      'Zone permits, per tile',
      ...['r', 'c', 'i'].map((z) => [ZN[z], E.zoning.permit_per_tile[z], '–', `+${E.zoning.slope_extra_per_level} per level of slope`]),
      'Networks, per tile',
      ['Road', N.road.build, N.road.upkeep, `+${N.road.slope_extra_per_level} per level of slope; land only; ${N.road.remove} to remove`],
      ['Power line', N.power.build, N.power.upkeep, `${N.power.over_water} over water (at most ${N.power.max_water_tiles} tiles wide); free across a standing building; refunded if a building goes up over it; ${N.power.remove} to remove`],
      ['Water pipe', N.pipe.build, N.pipe.upkeep, `waters everything up to ${N.pipe.reach_tiles} tiles away; ${N.pipe.remove} to remove`],
      'Power and water',
      ...['powerstation', 'solar', 'pump', 'watertower'].map((k) => [cap(CIVIC[k].name), num(U[k].build), num(U[k].upkeep), `makes ${U[k].units} ${U[k].makes}; ${WHERE[k]}`]),
      'Services and decor',
      ...['school', 'police', 'fire', 'hospital'].map((k) => [cap(CIVIC[k].name), num(S[k].build), num(S[k].upkeep), k === 'fire' ? `saves buildings within ${S[k].radius} tiles, holds fires within ${S[k].contain_radius}` : `covers ${S[k].radius} tiles`]),
      ...['park', 'bigpark', 'fountain'].map((k) => [cap(CIVIC[k].name), num(D[k].build), num(D[k].upkeep), `+${D[k].land_value} land value, fading out over ${D[k].radius} tiles`]),
      'Demolishing',
      ['A building, per tile', E.bulldoze.building_per_tile, '–', 'nothing is refunded'], ['An abandoned building, per tile', E.bulldoze.abandoned_per_tile, '–', ''], ['Rubble, per tile', E.bulldoze.rubble_per_tile, '–', ''], ['A plant, service or park', E.bulldoze.civic, '–', 'each'],
    ]);
    const T = E.tax;
    table('gp-t-tax', ['Tax', '#Yearly, per person or job at 100%', `#At ${T.rate.default}%`, 'Minds the tax'], ['r', 'c', 'i'].map((z) => [ZN[z], T.per_capita[z], (T.per_capita[z] * T.rate.default / 100).toFixed(2), `${T.zone_sensitivity[z]}×`]));
    $('gp-t-tax').insertAdjacentHTML('afterbegin', `<caption>Tax: wealth multiplies what a building pays (low ${E.wealth.low}×, medium ${E.wealth.medium}×, high ${E.wealth.high}×)</caption>`);
    const eco = {
      start: `${num(E.start.coins.normal)} Slop Coins on Normal (${num(E.start.coins.easy)} on Plenty, ${num(E.start.coins.hard)} on Tight)`,
      zoning: `${E.zoning.permit_per_tile.r} residential, ${E.zoning.permit_per_tile.c} commercial, ${E.zoning.permit_per_tile.i} industrial`,
      school: num(S.school.capacity_residents), hospital: num(S.hospital.capacity_residents), 'walk-tiles': E.traffic.walk_tiles, 'fire-radius': S.fire.radius, 'fire-contain': S.fire.contain_radius,
    };
    for (const el of document.querySelectorAll('[data-eco]')) el.textContent = eco[el.dataset.eco] ?? '';
  }).catch(() => { for (const id of ['gp-t-buildings', 'gp-t-services', 'gp-t-prices', 'gp-t-tax']) if ($(id)) $(id).outerHTML = '<p class="small">The price list could not be loaded. Try reloading the page.</p>'; });
}
//# sourceURL=slop-town/src/catalog.js
// Civic buildings: placed one at a time rather than grown on zones. Amenities (a school, a police station, a hospital,
// a fire station and two sizes of park) water buildings (a pump and a water tower) and power buildings (a power station and a solar farm). Same kit, same light and the
// same rule as the zone buildings: whatever yard or car park a building has opens to the lot's front, and lots are empty.
import { rng } from 'slop/iso.js';
import { kit, C, LEAVES, tone } from 'slop/kit.js';

export const CIVIC = {
  school: { name: 'school', size: [2, 2], group: 'amenity' },
  police: { name: 'police station', size: [1, 1], group: 'amenity' },
  hospital: { name: 'hospital', size: [2, 2], group: 'amenity' },
  fire: { name: 'fire station', size: [2, 1], group: 'amenity' },
  park: { name: 'small park', size: [1, 1], group: 'decor' },
  bigpark: { name: 'park', size: [2, 2], group: 'decor' },
  fountain: { name: 'fountain', size: [1, 1], group: 'decor' },
  powerstation: { name: 'power station', size: [2, 2], group: 'power' },
  solar: { name: 'solar farm', size: [2, 2], group: 'power' },
  pump: { name: 'water pump', size: [1, 1], group: 'water' },
  watertower: { name: 'water tower', size: [1, 1], group: 'water' },
};
export const civicSpec = (kind, seed, o = {}) => ({ kind, seed, turn: o.turn ?? rng(seed * 13 + 5)() < 0.5, drop: o.drop ?? 0 });
export function drawCivic(spec) {
  const r = rng(spec.seed * 7 + 3), pick = (a) => a[Math.floor(r() * a.length)], [fu, fv] = CIVIC[spec.kind].size;
  const out = GEN[spec.kind]({ r, pick, spec, fu, fv });
  return { ...out.K.done(), desc: out.desc + (spec.drop ? ` · on a ${spec.drop}px slope` : '') };
}

const disc = (K, u, v, z, ru, rv, col, n = 20) => K.poly(Array.from({ length: n }, (_, i) => [u + Math.cos((i / n) * Math.PI * 2) * ru, v + Math.sin((i / n) * Math.PI * 2) * rv, z]), col);
const bench = (K, u, v, alongV = false) => {
  const [a, b] = alongV ? [0.025, 0.07] : [0.07, 0.025];
  K.box(u - a, u + a, v - b, v + b, 1, 3.2, '#b07a52', '#c8925f');
};
const lamp = (K, u, v, z = 1) => {
  K.box(u - 0.009, u + 0.009, v - 0.009, v + 0.009, z, z + 12, '#3b3f63');
  const [x, y] = K.xy([u, v, z + 13]); K.ctx.fillStyle = 'rgba(255,230,150,.35)'; K.ctx.beginPath(); K.ctx.arc(x, y, 6, 0, 7); K.ctx.fill();
  K.ctx.fillStyle = '#fff3c4'; K.ctx.beginPath(); K.ctx.arc(x, y, 2.6, 0, 7); K.ctx.fill();
};
const flowers = (K, r, u, v, w, d, cols) => {
  K.rect(u - w, u + w, v - d, v + d, 1.03, '#4fa857');
  for (let i = 0; i < 14; i++) {
    const [x, y] = K.xy([u - w + 0.02 + r() * (2 * w - 0.04), v - d + 0.02 + r() * (2 * d - 0.04), 2]);
    K.ctx.fillStyle = cols[i % cols.length]; K.ctx.beginPath(); K.ctx.arc(x, y, 1.9, 0, 7); K.ctx.fill();
  }
};
const flag = (K, u, v, z, h, col) => {
  K.box(u - 0.008, u + 0.008, v - 0.008, v + 0.008, z, z + h, '#e9ebf6');
  K.poly([[u, v, z + h], [u + 0.15, v, z + h - 1.5], [u + 0.15, v, z + h - 7.5], [u, v, z + h - 6]], tone(col, 1));
};
// things on the ground, drawn back to front: [u, v, draw]
const scatter = (items) => items.sort((a, b) => a[0] + a[1] - (b[0] + b[1])).forEach(([u, v, f]) => f(u, v));

const GEN = {
  school({ r, pick, spec }) {
    const K = kit(2, 2, spec.turn, 90), wall = pick(['#ffd98a', '#ffc9a3', '#f7e2b5']), roofCol = pick(['#e85d5d', '#3e6fd8', '#2fa39b']), acc = pick(['#ff5d73', '#3fb6ff', '#7a5cff']), court = pick(['#e2775a', '#3f9ad0', '#2fa36b']);
    K.pad(spec.drop, C.lawn);
    K.rect(0.05, 0.92, -0.25, 0.92, 1.02, C.paving);                       // the schoolyard
    K.rect(0.16, 0.84, 0.0, 0.56, 1.03, court);                            // a court, lined
    for (const [a, b, c, d] of [[0.19, 0.81, 0.03, 0.045], [0.19, 0.81, 0.515, 0.53], [0.19, 0.205, 0.03, 0.53], [0.795, 0.81, 0.03, 0.53], [0.19, 0.81, 0.27, 0.285]]) K.rect(a, b, c, d, 1.04, C.white);
    K.rect(-0.72, -0.52, 0.3, 0.965, 1.02, C.paving);                       // the path to the door
    K.rect(0.62, 0.86, 0.66, 0.88, 1.03, '#f1dca4');                       // sandpit
    const A = K.box(-0.9, 0.45, -0.9, -0.35, 1, 26, wall);
    K.wins(A, 'v', 6, 20, 0.05, 3.2, { margin: 0.05 }); K.wins(A, 'v', 6, 8, 0.05, 3.2, { margin: 0.05 });
    K.wins(A, 'u', 3, 20, 0.05, 3.2, { margin: 0.06 }); K.wins(A, 'u', 3, 8, 0.05, 3.2, { margin: 0.06 });
    K.panel(A, 'v', -0.9, 0.45, 24, 26, acc); K.panel(A, 'u', -0.9, -0.35, 24, 26, acc);
    K.flatRoof(A, '#ffffff', '#c9cde0');
    const cu = K.box(-0.3, -0.1, -0.75, -0.55, 28.5, 36, '#ffffff'); K.panel(cu, 'v', -0.24, -0.16, 30, 34, '#ffd23f'); K.panel(cu, 'u', -0.71, -0.59, 30, 34, '#ffd23f');
    K.roof(cu, 8, true, roofCol, roofCol);                                  // the bell cupola
    const B = K.box(-0.9, -0.35, -0.35, 0.3, 1, 14, wall);
    K.wins(B, 'u', 3, 8, 0.05, 3.2, { margin: 0.05 });
    K.panel(B, 'v', -0.72, -0.52, 1, 11.5, '#ffffff'); K.panel(B, 'v', -0.7, -0.54, 1, 10.5, acc); K.win(B, 'v', -0.8, 7.5, 0.04, 3); K.win(B, 'v', -0.43, 7.5, 0.04, 3);
    K.box(-0.76, -0.48, 0.3, 0.42, 12, 13.5, '#ffffff');                    // a canopy over the door
    K.flatRoof(B, '#ffffff', '#c9cde0');
    scatter([
      [-0.15, -0.1, (u, v) => flag(K, u, v, 1, 30, acc)],
      [0.72, -0.62, (u, v) => K.tree(u, v, 1, 0.9, pick(LEAVES))],
      [-0.18, 0.62, (u, v) => K.tree(u, v, 1, 0.85, pick(LEAVES))],
      [0.5, 0.02, (u, v) => { K.box(u - 0.012, u + 0.012, v - 0.06, v - 0.035, 1, 15, '#9aa0bd'); K.box(u - 0.06, u + 0.06, v - 0.035, v - 0.02, 11, 17, '#ffffff'); }],
      [0.4, 0.76, (u, v) => { for (const [a, b] of [[-0.07, -0.07], [0.07, -0.07], [-0.07, 0.07], [0.07, 0.07]]) K.box(u + a - 0.01, u + a + 0.01, v + b - 0.01, v + b + 0.01, 1, 10, '#ff8a3d'); K.box(u - 0.09, u + 0.09, v - 0.09, v + 0.09, 10, 11.5, '#ffd23f'); K.poly([[u + 0.09, v - 0.05, 10], [u + 0.26, v - 0.05, 1], [u + 0.26, v + 0.05, 1], [u + 0.09, v + 0.05, 10]], tone('#3fb6ff', 1)); }],
    ]);
    for (const [a, b] of [[-0.96, -0.76], [-0.48, 0.0]]) K.box(a, b, 0.92, 0.96, 1, 4, C.hedge);
    K.box(0.0, 0.96, 0.93, 0.95, 1, 6, C.white); K.box(0.93, 0.95, -0.96, 0.95, 1, 6, C.white); // the yard's fence
    return { K, desc: 'school · two storeys and a wing, a bell cupola, flag, a lined court, a climbing frame with a slide and a sandpit' };
  },
  police({ r, pick, spec }) {
    const K = kit(1, 1, spec.turn, 80), blue = pick(['#2b4c9b', '#24408a', '#2f5fb8']);
    K.pad(spec.drop, C.lawn);
    K.rect(-0.465, 0.465, 0.24, 0.465, 1.02, C.paving);                     // the forecourt
    const b = K.box(-0.4, 0.3, -0.4, 0.2, 1, 24, '#eef2ff');
    for (const side of ['u', 'v']) { const [a0, a1] = side === 'u' ? [-0.4, 0.2] : [-0.4, 0.3]; K.panel(b, side, a0, a1, 14, 18, blue); for (let s = a0; s < a1 - 0.03; s += 0.1) K.panel(b, side, s, s + 0.05, 15.3, 16.7, '#ffffff'); }
    K.panel(b, 'v', -0.13, 0.05, 1, 11.5, '#ffffff'); K.panel(b, 'v', -0.11, 0.03, 1, 10.5, blue); K.box(-0.06, -0.02, 0.2, 0.23, 12, 13.5, '#7fd3ff');
    K.win(b, 'v', -0.28, 7, 0.06, 3); K.win(b, 'v', 0.18, 7, 0.06, 3); K.wins(b, 'u', 2, 7, 0.06, 3); K.wins(b, 'v', 3, 21, 0.06, 1.6); K.wins(b, 'u', 2, 21, 0.06, 1.6);
    const z = K.flatRoof(b, '#ffffff', '#c9cde0');
    K.box(-0.14, -0.04, -0.16, -0.06, z, z + 2.6, '#ff4d5e'); K.box(-0.04, 0.06, -0.16, -0.06, z, z + 2.6, '#3fb6ff');
    K.box(0.16, 0.18, -0.32, -0.3, z, z + 20, '#9aa0bd'); K.box(0.12, 0.22, -0.32, -0.3, z + 16, z + 17, '#9aa0bd');
    K.box(0.33, 0.37, 0.28, 0.32, 1, 13, '#3b3f63'); K.box(0.32, 0.38, 0.27, 0.33, 13, 17, '#7fd3ff', '#bfe9ff'); // the blue lamp
    K.box(0.34, 0.45, -0.45, 0.16, 1, 4, C.hedge);
    return { K, desc: 'police station · white with a chequered blue band, a light bar and an aerial on the roof, a blue lamp out front' };
  },
  hospital({ r, pick, spec }) {
    const K = kit(2, 2, spec.turn, 140), glass = pick(['#6fa8ff', '#5bb6e8', '#7f9cff']), red = '#ff4d5e';
    K.pad(spec.drop, C.lawn);
    K.rect(-0.82, -0.2, 0.05, 0.965, 1.02, C.paving);                       // the drop-off, open to the front
    K.park(0.04, 0.9, 0.34, 0.86, { out: 'v', at: 0.5, w: 0.28, bays: 6, row: 1 });
    const m = K.box(-0.88, 0.25, -0.88, 0.05, 1, 50, '#f6f7ff');
    for (let k = 0; k < 3; k++) { K.ribbon(m, 'v', 6 + k * 11, 11 + k * 11, glass, '#f6f7ff', 0.05, 0.12); K.ribbon(m, 'u', 6 + k * 11, 11 + k * 11, glass, '#f6f7ff', 0.05, 0.12); }
    K.panel(m, 'v', -0.36, -0.26, 39, 49, red); K.panel(m, 'v', -0.42, -0.2, 42, 46, red);   // the red cross
    K.panel(m, 'u', -0.46, -0.36, 39, 49, red); K.panel(m, 'u', -0.52, -0.3, 42, 46, red);
    const z = K.flatRoof(m, '#ffffff', '#c9cde0');
    disc(K, -0.32, -0.42, z + 0.05, 0.27, 0.27, tone('#5f6486', 1)); disc(K, -0.32, -0.42, z + 0.06, 0.22, 0.22, tone('#ffd23f', 1)); disc(K, -0.32, -0.42, z + 0.07, 0.2, 0.2, tone('#5f6486', 1));
    for (const [a, b, c, d] of [[-0.42, -0.38, -0.52, -0.32], [-0.26, -0.22, -0.52, -0.32], [-0.38, -0.26, -0.44, -0.4]]) K.rect(a, b, c, d, z + 0.08, C.white);  // the H
    const w = K.box(0.25, 0.85, -0.78, 0.02, 1, 19, '#eef2ff');
    K.ribbon(w, 'u', 6, 13, glass, '#eef2ff', 0.05, 0.12); K.ribbon(w, 'v', 6, 13, glass, '#eef2ff', 0.05, 0.12);
    const wz = K.flatRoof(w, '#ffffff', '#c9cde0'); K.box(0.4, 0.6, -0.6, -0.4, wz, wz + 5, '#c9cde0'); K.box(0.65, 0.75, -0.3, -0.2, wz, wz + 4, '#c9cde0');
    K.panel(m, 'v', -0.66, -0.36, 1, 11, '#bfe9ff'); K.panel(m, 'v', -0.52, -0.5, 1, 11, '#f6f7ff'); // glass doors
    for (const u of [-0.78, -0.24]) K.box(u - 0.015, u + 0.015, 0.36, 0.39, 1, 13, '#e9ebf6');
    K.box(-0.82, -0.2, 0.05, 0.4, 13, 15.5, red, '#ffffff');                 // the canopy over the doors
    K.tree(-0.06, 0.6, 1, 0.7, pick(LEAVES));
    return { K, desc: 'hospital · white block with glass bands and a red cross, a helipad on the roof, a lower wing, a covered drop-off and a car park for the staff' };
  },
  fire({ r, pick, spec }) {
    const K = kit(2, 1, spec.turn, 110), wall = pick(['#d9533f', '#c94a3a', '#e0644c']), door = '#f2f2f8';
    K.pad(spec.drop, C.lawn);
    K.rect(-0.88, 0.38, 0.12, 0.465, 1.02, C.concrete);                     // the apron, out to the front
    for (const u of [-0.68, -0.25, 0.18]) K.rect(u - 0.006, u + 0.006, 0.18, 0.44, 1.03, C.yellow);
    const b = K.box(-0.9, 0.4, -0.4, 0.12, 1, 28, wall);
    for (const u of [-0.68, -0.25, 0.18]) {
      K.panel(b, 'v', u - 0.19, u + 0.19, 1, 17.5, '#ffffff'); K.panel(b, 'v', u - 0.17, u + 0.17, 1, 16.5, door);
      for (let zz = 3; zz < 16; zz += 2.6) K.panel(b, 'v', u - 0.17, u + 0.17, zz, zz + 0.5, '#c9cde0', 1, 0.004);
      K.panel(b, 'v', u - 0.13, u + 0.13, 11, 13.5, '#6f8fd8', 1, 0.005);
    }
    K.panel(b, 'v', -0.9, 0.4, 19, 20, '#ffffff'); K.wins(b, 'v', 6, 23.5, 0.045, 2.4, { margin: 0.04 }); K.wins(b, 'u', 2, 23.5, 0.05, 2.4); K.win(b, 'u', -0.14, 9, 0.05, 3);
    const z = K.flatRoof(b, '#f6f7ff', '#a9acc9');
    K.cyl(-0.2, -0.15, 0.04, z, z + 4, '#ff4d5e', '#ffb3bb', 12);
    const t = K.box(0.46, 0.82, -0.4, -0.05, 1, 50, wall);                   // the hose tower
    for (const zz of [12, 22, 32, 42]) K.win(t, 'v', 0.64, zz, 0.04, 3); K.win(t, 'u', -0.22, 42, 0.04, 3);
    K.roof(t, 7, true, '#3b3f63', wall);
    K.cyl(0.62, 0.3, 0.028, 1, 6, '#ff4d5e', '#ff4d5e', 10, 2);              // a hydrant
    K.tree(0.75, 0.25, 1, 0.75, pick(LEAVES));
    return { K, desc: 'fire station · red brick, three white engine doors onto an apron that opens to the front, a hose tower, a siren and a hydrant' };
  },
  park({ r, pick, spec }) {
    const K = kit(1, 1, spec.turn, 60), cols = [['#ff5d73', '#ffd23f', '#ffffff'], ['#7a5cff', '#ff8fb3', '#ffffff'], ['#ff8a3d', '#ffd23f', '#ff5d73']][Math.floor(r() * 3)];
    K.pad(spec.drop, C.lawnRich);
    K.rect(-0.465, 0.465, -0.07, 0.07, 1.02, C.paving); K.rect(-0.07, 0.07, -0.465, 0.465, 1.02, C.paving); // paths in from every side
    const mid = r() < 0.6 ? 'fountain' : 'statue';
    disc(K, 0, 0, 1.025, 0.2, 0.2, tone(C.paving, 1));
    const spots = [[-0.27, -0.27], [0.27, -0.27], [-0.27, 0.27], [0.27, 0.27]], items = [];
    spots.forEach(([u, v], i) => {
      const what = i === 0 ? 'tree' : pick(['tree', 'flowers', 'bench', 'tree']);
      if (what === 'tree') items.push([u, v, () => K.tree(u, v, 1, 0.65 + r() * 0.2, pick(LEAVES))]);
      else if (what === 'flowers') items.push([u, v, () => flowers(K, r, u, v, 0.12, 0.12, cols)]);
      else items.push([u, v, () => { bench(K, u, v + 0.1, false); lamp(K, u + 0.12, v - 0.08); }]);
    });
    items.push([0, 0, () => {
      if (mid === 'fountain') { K.cyl(0, 0, 0.15, 1, 3.5, '#c9cde0', '#57cdf7', 20); K.cyl(0, 0, 0.035, 3.5, 7, '#bfe9ff', '#e9fbff', 10); K.cyl(0, 0, 0.012, 7, 11, '#e9fbff', '#ffffff', 8); }
      else { K.box(-0.06, 0.06, -0.06, 0.06, 1, 6, C.stone, '#c9cde0'); K.cyl(0, 0, 0.03, 6, 16, '#d8b56a', '#e9cd85', 10, 3); }
    }]);
    scatter(items);
    return { K, desc: `small park · paths in from every side, a ${mid}, trees, ${spots.length - 1} spots of flowers, benches or trees` };
  },
  bigpark({ r, pick, spec }) {
    const K = kit(2, 2, spec.turn, 80), roofCol = pick(['#e85d5d', '#3e6fd8', '#2fa39b', '#8d5bd6']), cols = ['#ff5d73', '#ffd23f', '#ffffff', '#7a5cff'];
    K.pad(spec.drop, C.lawnRich);
    K.rect(-0.5, -0.3, -0.4, 0.965, 1.02, C.paving); K.rect(-0.4, 0.965, -0.5, -0.3, 1.02, C.paving); // paths in from the front sides
    disc(K, -0.4, -0.4, 1.025, 0.3, 0.3, tone(C.paving, 1));
    const pond = Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, k = 1 + (r() - 0.5) * 0.22; return [0.38 + Math.cos(a) * 0.42 * k, 0.4 + Math.sin(a) * 0.36 * k]; });
    K.poly(pond.map(([u, v]) => [0.38 + (u - 0.38) * 1.12, 0.4 + (v - 0.4) * 1.14, 1.02]), tone('#e6d6a8', 1));
    K.poly(pond.map(([u, v]) => [u, v, 1.03]), tone('#3fa8e8', 1));
    K.poly(pond.map(([u, v]) => [0.33 + (u - 0.38) * 0.6, 0.35 + (v - 0.4) * 0.5, 1.04]), tone('#6fd0ff', 1));
    const play = r() < 0.5, items = [];
    if (play) {
      K.rect(0.3, 0.88, -0.88, -0.4, 1.03, '#f1dca4');
      items.push([0.45, -0.65, (u, v) => { for (const uu of [u - 0.12, u + 0.12]) for (const vv of [v - 0.08, v + 0.08]) K.box(uu - 0.01, uu + 0.01, vv - 0.01, vv + 0.01, 1, 14, '#ff8a3d'); K.box(u - 0.13, u + 0.13, v - 0.01, v + 0.01, 13, 15, '#ff8a3d'); for (const uu of [u - 0.06, u + 0.06]) { K.box(uu - 0.004, uu + 0.004, v - 0.004, v + 0.004, 5, 13, '#3b3f63'); K.box(uu - 0.03, uu + 0.03, v - 0.02, v + 0.02, 4, 5, '#3fb6ff'); } }]);
      items.push([0.74, -0.55, (u, v) => { K.box(u - 0.05, u + 0.05, v - 0.05, v + 0.05, 1, 10, '#ffd23f'); K.poly([[u + 0.05, v - 0.04, 10], [u + 0.05, v + 0.04, 10], [u + 0.05, v + 0.32, 1], [u + 0.05, v + 0.22, 1]], tone('#ff5d73', 1)); }]);
    } else {
      flowers(K, r, 0.58, -0.62, 0.24, 0.18, cols);
      items.push([0.25, -0.75, (u, v) => bench(K, u, v, true)], [0.9, -0.62, (u, v) => lamp(K, u, v)]);
    }
    items.push([-0.4, -0.4, (u, v) => { // the bandstand
      K.cyl(u, v, 0.2, 1, 3, '#f6f7ff', '#e6e8f5', 16);
      for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + 0.3, pu = u + Math.cos(a) * 0.16, pv = v + Math.sin(a) * 0.16; K.box(pu - 0.008, pu + 0.008, pv - 0.008, pv + 0.008, 3, 14, '#ffffff'); }
      K.cyl(u, v, 0.23, 14, 15.5, '#ffffff', '#ffffff', 16, 0); K.cyl(u, v, 0.23, 15.5, 15.6, roofCol, roofCol, 16, 8);
    }]);
    const trees = [[-0.85, -0.85], [-0.85, 0.1], [-0.82, 0.55], [-0.6, 0.85], [0.1, -0.85], [0.82, 0.88], [0.05, 0.85], [-0.15, 0.3]];
    for (const [u, v] of trees) if (r() < 0.85) items.push([u + (r() - 0.5) * 0.08, v + (r() - 0.5) * 0.08, (a, b) => (r() < 0.25 ? K.cypress(a, b, 1, 0.8) : K.tree(a, b, 1, 0.7 + r() * 0.3, pick(LEAVES)))]);
    items.push([-0.18, 0.0, (u, v) => bench(K, u, v, true)], [0.02, -0.2, (u, v) => lamp(K, u, v)], [-0.62, 0.4, (u, v) => lamp(K, u, v)]);
    items.push([0.28, 0.3, (u, v) => { const [x, y] = K.xy([u, v, 1.5]); K.ctx.fillStyle = '#ffffff'; K.ctx.beginPath(); K.ctx.ellipse(x, y, 4, 2.4, 0, 0, 7); K.ctx.fill(); K.ctx.beginPath(); K.ctx.arc(x - 3, y - 2.5, 1.8, 0, 7); K.ctx.fill(); K.ctx.fillStyle = '#ffb238'; K.ctx.fillRect(x - 5.8, y - 2.8, 1.6, 1); }]); // a duck
    scatter(items);
    return { K, desc: `park · a pond with a duck, a bandstand, paths in from two sides, ${play ? 'a playground with swings and a slide' : 'a flower garden'}, trees, benches and lamps` };
  },
  fountain({ r, pick, spec }) {
    const K = kit(1, 1, spec.turn, 70), stone = pick(['#d9dcec', '#e8d9cc', '#cfe0ea']);
    K.pad(spec.drop, C.paving);
    disc(K, 0, 0, 1.02, 0.46, 0.46, tone('#b9bdd3', 1)); // a round plaza
    disc(K, 0, 0, 1.03, 0.36, 0.36, tone(stone, 1));
    K.cyl(0, 0, 0.27, 1, 4, stone, '#f3f4fb', 22); // the basin wall
    disc(K, 0, 0, 4.1, 0.235, 0.235, tone('#4fb8f0', 1));
    K.cyl(0, 0, 0.1, 4, 8, stone, '#f3f4fb', 14); K.cyl(0, 0, 0.17, 8, 9.5, stone, '#f3f4fb', 16); // a tiered column and bowl
    disc(K, 0, 0, 9.6, 0.145, 0.145, tone('#6fd0ff', 1));
    K.cyl(0, 0, 0.035, 9.5, 17, '#bfe9ff', '#e9fbff', 10); K.cyl(0, 0, 0.012, 17, 22, '#e9fbff', '#ffffff', 8); // the jet
    const items = [];
    for (const [u, v] of [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]]) items.push([u, v, () => (r() < 0.5 ? K.tree(u, v, 1, 0.6 + r() * 0.2, pick(LEAVES)) : lamp(K, u, v))]);
    items.push([0, -0.68, () => bench(K, 0, -0.68, false)], [0, 0.68, () => bench(K, 0, 0.68, false)]);
    scatter(items);
    return { K, desc: 'fountain · a round paved plaza around a stone basin, a tiered bowl and a jet of water, with benches, lamps and trees at the corners' };
  },
  powerstation({ r, pick, spec }) {
    const K = kit(2, 2, spec.turn, 130), wall = pick(['#d9dcec', '#e8d9cc', '#cfe0ea']), band = pick(['#ff4d5e', '#ff8a3d']);
    K.pad(spec.drop, C.concrete);
    K.rect(-0.2, 0.9, 0.2, 0.965, 1.02, C.paving);                          // the yard, open to the front
    const h = K.box(-0.9, -0.05, -0.9, -0.12, 1, 30, wall);                  // the turbine hall
    K.wins(h, 'v', 4, 18, 0.06, 4); K.wins(h, 'u', 3, 18, 0.06, 4); K.panel(h, 'v', -0.5, -0.3, 1, 14, '#5f6786');
    const z = K.flatRoof(h, '#9aa0bd', '#7b81a0');
    for (const [u, v] of [[-0.62, -0.62], [-0.3, -0.5]]) {                   // two striped chimneys on the roof
      K.cyl(u, v, 0.075, z, z + 16, '#f6f7ff', '#e3e6f5', 14); K.cyl(u, v, 0.078, z + 16, z + 24, band, null, 14); K.cyl(u, v, 0.072, z + 24, z + 32, '#f6f7ff', '#e3e6f5', 14); K.cyl(u, v, 0.075, z + 32, z + 38, band, '#3b3f63', 14);
    }
    const t = [0.5, -0.5];                                                   // the cooling tower, waisted
    K.cyl(t[0], t[1], 0.33, 1, 22, '#eceefa', '#d6daec', 22, 4); K.cyl(t[0], t[1], 0.27, 22, 42, '#eceefa', '#d6daec', 22, 4); K.cyl(t[0], t[1], 0.31, 42, 58, '#eceefa', '#3b3f63', 22, 4);
    K.cyl(t[0], t[1], 0.24, 58, 58.6, '#5f6786', '#5f6786', 22);
    for (const [dx, dy, rr] of [[0, 0, 7], [6, -7, 5.5], [-4, -13, 4.5]]) { const [x, y] = K.xy([t[0], t[1], 62]); K.ctx.fillStyle = 'rgba(246,247,255,.85)'; K.ctx.beginPath(); K.ctx.arc(x + dx, y + dy, rr, 0, 7); K.ctx.fill(); }
    const cp = K.xy([-0.5, 0.45, 1]); K.ctx.fillStyle = '#3b3f63'; K.ctx.beginPath(); K.ctx.ellipse(cp[0], cp[1] - 4, 22, 11, 0, Math.PI, 0); K.ctx.fill();   // a heap of coal
    K.box(0.15, 0.4, 0.45, 0.7, 1, 7, '#9aa0bd');                            // the transformer yard
    K.box(0.5, 0.52, 0.5, 0.52, 1, 30, '#b4bbd4'); K.box(0.6, 0.62, 0.7, 0.72, 1, 30, '#b4bbd4'); K.box(0.46, 0.66, 0.58, 0.64, 26, 28, '#b4bbd4');
    K.box(0.9, 0.93, -0.45, 0.9, 1, 5, C.metal);
    return { K, desc: 'power station · a turbine hall with two striped chimneys, a steaming cooling tower, a coal heap and a transformer yard with a pylon' };
  },
  solar({ r, pick, spec }) {
    const K = kit(2, 2, spec.turn, 60), cell = pick(['#2b5fd1', '#2748a8', '#3569c9']);
    K.pad(spec.drop, C.lawnDry);
    for (const v0 of [-0.8, -0.4, 0.0]) {                                    // rows of tilted panels, high edge at the back
      for (let u = -0.84; u < 0.7; u += 0.4) {
        K.box(u + 0.17, u + 0.19, v0 + 0.05, v0 + 0.07, 1, 4, '#9aa0bd'); K.box(u + 0.17, u + 0.19, v0 + 0.27, v0 + 0.29, 1, 8, '#9aa0bd');
        K.poly([[u, v0, 11], [u + 0.36, v0, 11], [u + 0.36, v0 + 0.34, 5], [u, v0 + 0.34, 5]], '#e9ebf6');
        K.poly([[u + 0.015, v0 + 0.02, 10.4], [u + 0.345, v0 + 0.02, 10.4], [u + 0.345, v0 + 0.32, 5.4], [u + 0.015, v0 + 0.32, 5.4]], tone(cell, 1));
        K.poly([[u + 0.18, v0 + 0.02, 10.4], [u + 0.19, v0 + 0.02, 10.4], [u + 0.19, v0 + 0.32, 5.4], [u + 0.18, v0 + 0.32, 5.4]], '#e9ebf6');
      }
    }
    K.rect(-0.2, 0.9, 0.62, 0.965, 1.02, C.paving);
    const hut = K.box(0.55, 0.85, 0.42, 0.75, 1, 12, '#eef2ff'); K.flatRoof(hut, '#c9cde0', '#9aa0bd'); K.panel(hut, 'v', 0.62, 0.78, 1, 8, '#5f6786');
    K.box(0.9, 0.93, -0.9, 0.9, 1, 5, C.metal); K.box(-0.93, -0.9, -0.9, 0.9, 1, 5, C.metal);
    return { K, desc: 'solar farm · three rows of tilted blue panels on posts, an inverter hut and a fence, open at the front' };
  },
  pump({ r, pick, spec }) {
    const K = kit(1, 1, spec.turn, 70), roofCol = pick(['#3e6fd8', '#2fa39b', '#2c4f9e']), pipe = '#3fb6ff', dark = '#2b5fa8';
    K.pad(spec.drop, C.concrete);
    K.rect(-0.3, -0.14, 0.0, 0.465, 1.02, C.paving);
    const b = K.box(-0.42, 0.04, -0.42, 0.0, 1, 15, '#e3ecff');
    K.panel(b, 'v', -0.3, -0.14, 1, 10, '#ffffff'); K.panel(b, 'v', -0.28, -0.16, 1, 9.2, roofCol); K.win(b, 'u', -0.2, 8, 0.07, 2.6);
    K.roof(b, 6, false, roofCol, '#e3ecff');
    K.cyl(0.26, -0.24, 0.13, 1, 22, '#f6f7ff', '#e3ecff', 18, 3); K.cyl(0.26, -0.24, 0.132, 14, 17, pipe, null, 18);   // the tank
    K.box(0.23, 0.29, -0.11, 0.2, 3, 6.5, pipe);                            // tank to pump
    K.box(-0.12, 0.2, 0.17, 0.23, 3, 6.5, pipe);                            // pump to the main
    K.box(-0.16, -0.08, 0.16, 0.24, 1, 6.5, dark); K.box(-0.18, -0.06, 0.14, 0.26, 1, 2, dark);
    const [x, y] = K.xy([-0.12, 0.2, 9]); K.ctx.strokeStyle = '#ff5d73'; K.ctx.lineWidth = 2.2; K.box(-0.125, -0.115, 0.195, 0.205, 6.5, 9, '#5f6786'); K.ctx.beginPath(); K.ctx.ellipse(x, y, 6, 3, 0, 0, 7); K.ctx.stroke();
    K.cyl(0.26, 0.2, 0.09, 1, 9, pipe, '#8fdcff', 14); K.box(0.2, 0.32, 0.14, 0.26, 9, 11, '#5f6786');        // the pump
    K.box(0.43, 0.45, -0.45, 0.45, 1, 6, C.metal); K.box(0.05, 0.45, 0.43, 0.45, 1, 6, C.metal); // fence, gate open at the front
    return { K, desc: 'water pump · a pump house, a tank, the pump and a valve on the pipe down to the main, behind a fence open at the front' };
  },
  watertower({ r, pick, spec }) {
    const K = kit(1, 1, spec.turn, 120), tank = pick(['#7fc8ff', '#f6f7ff', '#ff9b9b', '#9be3c2']), leg = '#9aa0bd', top = 40;
    K.pad(spec.drop, C.lawn);
    const legs = [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]], L = (u, v) => K.box(u - 0.016, u + 0.016, v - 0.016, v + 0.016, 1, top + 2, leg);
    L(...legs[0]);
    for (const z of [14, 28]) { K.box(-0.17, 0.17, -0.18, -0.16, z, z + 1.4, leg); K.box(-0.18, -0.16, -0.17, 0.17, z, z + 1.4, leg); }
    L(...legs[1]); L(...legs[2]);
    K.cyl(0, 0, 0.035, 1, top, '#c9cde0', '#c9cde0', 10);
    L(...legs[3]);
    for (const z of [14, 28]) { K.box(-0.17, 0.17, 0.16, 0.18, z, z + 1.4, leg); K.box(0.16, 0.18, -0.17, 0.17, z, z + 1.4, leg); }
    for (let z = 4; z < top; z += 3.5) K.box(0.185, 0.2, 0.13, 0.21, z, z + 0.7, '#5f6786');   // a ladder
    K.box(-0.28, 0.28, -0.28, 0.28, top, top + 0.9, '#5f6786');
    K.cyl(0, 0, 0.27, top + 0.9, top + 22, tank, tone(tank, 1), 20, 9); K.cyl(0, 0, 0.272, top + 13, top + 16, '#ffffff', null, 20);
    K.box(0.3, 0.46, -0.45, -0.4, 1, 4, C.hedge); K.box(-0.45, -0.3, 0.3, 0.46, 1, 4, C.hedge);
    return { K, desc: 'water tower · a round tank with a white band on four braced legs, a ladder and the riser pipe' };
  },
};
//# sourceURL=slop-town/src/civic.js
// Colours mirror the CSS variables in style.css.
export const COLORS = { bg: 0x151837, r: 0x46d39a, c: 0x3fb6ff, i: 0xff8a3d, bad: 0xff4d5e };
export const ZONES = ['r', 'c', 'i']; // residential, commercial, industrial. Nothing else, for now.
// 144x144 map, all of it can be zoned.
export const MAP = { n: 144, lo: 0, hi: 144 };
export const TW = 64, TH = 32; // iso tile width/height
export const LH = 10, MAXL = 6; // elevation: pixels per height level, and the highest level
//# sourceURL=slop-town/src/config.js
// Data files that sit beside the modules (economy.json and the like). A built copy carries them inside its packs
// (boot.js cuts them out and keeps their text in __slopPack, so nothing more is fetched); from the source tree each
// is fetched by its own address.
export const loadJSON = async (name) => {
  const kept = globalThis.__slopPack?.text?.[name]; if (kept !== undefined) return JSON.parse(kept);
  const r = await fetch(new URL('./' + name, import.meta.url)); if (!r.ok) throw new Error(`${r.status} for ${name}`); return r.json();
};
//# sourceURL=slop-town/src/data.js
// The debug readout (Settings: "Show debug info"): how fast the game is drawing and what it is carrying. A small panel
// in a corner, written a few times a second from numbers the scene hands it each frame. Plain DOM; it costs nothing
// while it is off.
const KEY = 'slop-town:debug', N = 120; // frames kept for the averages (about two seconds)
const ms = (v) => `${v.toFixed(1)} ms`, mb = (b) => `${(b / 1048576).toFixed(0)} MB`;

export function createDebug($) {
  const el = $('debug'), box = $('opt-debug'), frames = new Float32Array(N), work = new Float32Array(N), ticks = [], parts = new Map(); let i = 0, filled = 0, last = 0, on = false;
  const set = (v) => { on = v; el.hidden = !v; box.checked = v; try { localStorage.setItem(KEY, v ? '1' : ''); } catch { /* no room */ } };
  box.addEventListener('change', () => set(box.checked));
  try { set(localStorage.getItem(KEY) === '1'); } catch { set(false); }
  return {
    get on() { return on; },
    // once a frame: how long since the last one, and how long the game's own update took (ms)
    frame(delta, update) { if (!on) return; frames[i] = delta; work[i] = update; i = (i + 1) % N; filled = Math.min(N, filled + 1); },
    // a tick of the town (the rules: growth, jobs, traffic) and how long it took (ms)
    tick(t) { if (!on) return; ticks.push(t); if (ticks.length > 20) ticks.shift(); },
    // time one part of the frame's update: part('cars', () => ...) runs it and keeps a running average
    part(name, fn) { if (!on) return fn(); const a = performance.now(), r = fn(), d = performance.now() - a; parts.set(name, (parts.get(name) ?? d) * 0.95 + d * 0.05); return r; },
    // the panel, from what the scene says it has: { renderer, objects, shown, textures, lights, cars, walkers, trees, buildings, people, jobs, zoom, at, map, ground, sim }
    paint(now, get) {
      if (!on || now - last < 250 || !filled) return; last = now; const info = get();
      let sum = 0, worst = 0, upd = 0; for (let k = 0; k < filled; k++) { sum += frames[k]; worst = Math.max(worst, frames[k]); upd += work[k]; }
      const avg = sum / filled, heap = performance.memory, tk = ticks.length ? ticks.reduce((a, v) => a + v, 0) / ticks.length : 0;
      const rows = [
        ['FPS', `${Math.round(1000 / avg)}`], ['Frame', `${ms(avg)} avg · ${ms(worst)} worst`], ['Update', `${ms(upd / filled)} a frame`], ['Slowest', [...parts].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, v]) => `${k} ${v.toFixed(1)}`).join(' · ')],
        ['Town tick', ticks.length ? `${ms(tk)} avg · ${ms(Math.max(...ticks))} worst` : 'paused'],
        ['Memory', heap ? `${mb(heap.usedJSHeapSize)} of ${mb(heap.jsHeapSizeLimit)}` : 'not reported by this browser'],
        ['Renderer', info.renderer], ['Objects', `${info.objects} (${info.shown} drawn)`], ['Textures', String(info.textures)], ['Lights', String(info.lights)],
        ['On the move', `${info.cars} cars · ${info.walkers} walking`], ['Trees', String(info.trees)], ['Buildings', String(info.buildings)],
        ['People', `${info.people} · ${info.jobs} in work`], ['Map', `${info.map} · ground at ${info.ground}`], ['Camera', `zoom ${info.zoom.toFixed(2)} · tile ${info.at}`], ['Week', info.sim],
      ];
      el.innerHTML = `<table>${rows.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</table>`;
    },
  };
}
//# sourceURL=slop-town/src/debug.js
// The details window: who lives in a home, who works in a business or a service, a household and each of its people,
// all linked to one another, so a click leads from a house to a family, to a person, to where they work, to the people
// they work with. It only reads the town (people.js keeps the people); plain DOM. While it is open the map is told
// which places to join up with lines (on.links), and what it shows is brought up to date a few times a minute.
//
//   open('lot:' + L.key) · open('civic:' + id) · open('hh:' + hid) · open('p:' + pid)
import { clock, INFANT, PUPIL, WORKER, RETIRED, STAFF } from 'slop/people.js';
import { NAMES } from 'slop/buildings.js';
import { CIVIC } from 'slop/civic.js';
import { lookOf } from 'slop/looks.js';
import { faceSvg } from 'slop/face.js';

const SHOWN = 24; // rows of a long list on show before "show all"
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
const GROUP = { home: 'at home', sleep: 'at home', work: 'at work', school: 'at school', go: 'on the road', back: 'on the road', drive: 'on the road', goout: 'on the road', homeward: 'on the road' };

export function createDetails($, get, on) {
  const el = $('details'); let stack = [], sig = '', all = false, timer = 0;
  const now = () => get();
  const mid = (o) => [o.x + o.a / 2, o.y + o.b / 2];
  const go = (ref, text, cls = '') => `<a href="#" data-go="${ref}"${cls ? ` class="${cls}"` : ''}>${esc(text)}</a>`;
  const at = (o, label = 'Show on the map') => (o ? `<button class="at" type="button" data-at="${mid(o).join(',')}" title="${label}" aria-label="${label}">⌖</button>` : '');
  const refOf = (o) => (o.zone ? `lot:${o.key}` : `civic:${o.id}`);
  const nameOf = (city, o) => (o.zone ? (o.zone === 'r' ? NAMES[o.kind] : city.folk.firm(city.folk.tile(o))?.name ?? NAMES[o.kind]) : CIVIC[o.kind].name);
  // a long list, cut short until asked for in full
  const rows = (items, row) => `<ul class="rows">${(all ? items : items.slice(0, SHOWN)).map(row).join('')}</ul>${items.length > SHOWN ? `<button class="ghost more" type="button" data-more>${all ? 'Show fewer' : `Show all ${items.length}`}</button>` : ''}`;
  // what somebody is doing, with a link to where
  const doing = (city, s) => (s ? `${esc(s.text)}${s.at && s.code !== 'home' && s.code !== 'sleep' ? ` ${at(s.at)}` : ''}` : '');
  const tally = (city, pids, t) => {
    const n = {}; for (const pid of pids) { const s = city.folk.status(pid, t.hour, t.day), g = GROUP[s?.code] ?? 'out and about'; n[g] = (n[g] || 0) + 1; }
    return ['at home', 'at work', 'at school', 'on the road', 'out and about'].filter((g) => n[g]).map((g) => `${n[g]} ${g}`).join(' · ');
  };
  const what = (city, p) => { const title = city.folk.title(p.pid); return title || (p.role === INFANT ? 'small child' : p.role === PUPIL ? 'at school age' : p.role === RETIRED ? 'retired' : p.role === WORKER ? 'out of work' : 'at home'); };
  const personRow = (city, t, extra = () => '') => (pid) => { const p = city.folk.person(pid), s = city.folk.status(pid, t.hour, t.day); return p ? `<li>${go(`p:${pid}`, p.name)}<span>${p.age} · ${esc(what(city, p))}</span><small>${doing(city, s)}${extra(p)}</small></li>` : ''; };

  // how somebody feels, and the reasons: what they are happy about and what they are not
  const MOODS = { Happy: 'hi', Content: 'ok', 'Getting by': 'mid' };
  const feel = (m, first) => !m ? '' : `<h3>How ${esc(first)} feels</h3><p class="mood ${MOODS[m.word] ?? 'lo'}"><b>${esc(m.word)}</b><i style="--v:${Math.round(m.score * 100)}%"></i></p>${m.good.length ? `<h4>Happy about</h4><ul class="feel up">${m.good.map((g) => `<li>${esc(g)}</li>`).join('')}</ul>` : ''}${m.bad.length ? `<h4>Unhappy about</h4><ul class="feel down">${m.bad.map((g) => `<li>${esc(g)}</li>`).join('')}</ul>` : ''}`;
  const moodOf = (city, pid) => { const m = city.folk.feelings(pid); return m ? ` · <span class="mood ${MOODS[m.word] ?? 'lo'}" title="${esc([...m.good.map((g) => '+ ' + g), ...m.bad.map((g) => '− ' + g)].join('\n'))}">${esc(m.word.split(',')[0])}</span>` : ''; };
  const from = (p) => `<br>${go(`hh:${p.hid}`, `The ${p.last} household`, 'in')}`; // in a list of staff, pupils or customers: the household each comes from
  // --- what each kind of thing shows: { title, sub, body, links: [[from, to]...] in tiles } or null if it has gone ---
  const VIEW = {
    lot(key, city, t) {
      const L = city.lots.get(key), F = city.folk; if (!L || !L.kind) return null;
      if (L.zone === 'r') {
        const hh = L.state === 'built' ? F.households(L) : [], people = hh.reduce((n, h) => n + h.members.length, 0), room = city.cap(L);
        const places = new Map(); for (const h of hh) for (const pid of h.members) { const w = F.job.get(pid), o = w === undefined ? null : F.spot(w); if (o) places.set(w, o); }
        return { title: cap(NAMES[L.kind]), sub: L.state !== 'built' ? 'Nobody lives here just now.' : `Home to ${plural(people, 'person', 'people')} in ${plural(hh.length, 'household')} · room for ${room}`, links: [...places.values()].slice(0, 40).map((o) => [mid(L), mid(o)]),
          body: hh.length ? `<h3>Households</h3>${rows(hh, (h) => `<li>${go(`hh:${h.hid}`, `The ${h.name} household`)}<span>${plural(h.members.length, 'person', 'people')}</span><small>${tally(city, h.members, t)}</small></li>`)}${places.size ? `<p class="foot">The lines on the map run to the ${plural(places.size, 'place')} they work at.</p>` : ''}` : '<p class="foot">People move in as the building fills up.</p>' };
      }
      const place = F.tile(L), f = F.firm(place), staff = F.staff.get(place) ?? [], slots = Math.round(city.cap(L) * (L.state === 'built' ? L.occ : 0)), homes = new Map(), here = L.zone === 'c' && L.state === 'built' ? F.visitors(L, t.hour, t.day) : [];
      let car = 0, foot = 0, mins = 0; for (const pid of staff) { const h = F.home(pid), cm = F.commute(pid); if (h) homes.set(h.key, h); if (cm?.mode === 'car') { car++; mins += cm.mins; } else if (cm?.mode === 'foot') { foot++; mins += cm.mins; } }
      return { title: f?.name ?? cap(NAMES[L.kind]), sub: `${cap(NAMES[L.kind])} · ${L.state === 'built' ? `${staff.length} of ${slots} jobs filled` : 'closed'}`, links: [...homes.values()].slice(0, 40).map((h) => [mid(L), mid(h)]),
        body: `${staff.length ? `<p class="facts">${plural(staff.length, 'person', 'people')} from ${plural(homes.size, 'home')} work here: ${car} drive, ${foot} walk${car + foot ? `, ${Math.round(mins / (car + foot))} minutes on average` : ''}.<br>${tally(city, staff, t)}</p><h3>Staff</h3>${rows(staff, personRow(city, t, from))}` : '<p class="foot">Nobody works here yet. Jobs are taken as people in town look for work.</p>'}
          ${L.zone === 'c' ? `<h3>Customers just now</h3>${here.length ? `<ul class="rows">${here.slice(0, 12).map(personRow(city, t, from)).join('')}</ul>` : '<p class="foot">Nobody at this hour.</p>'}` : ''}` };
    },
    civic(id, city, t) {
      const c = city.civics.get(+id), F = city.folk; if (!c) return null;
      const staff = F.staff.get(-c.id) ?? [], homes = new Map(), kids = c.kind === 'school' ? F.pupils(c) : [], here = F.visitors(c, t.hour, t.day), park = !!city.E.decor[c.kind];
      for (const pid of [...staff, ...kids]) { const h = F.home(pid); if (h) homes.set(h.key, h); }
      const sub = STAFF[c.kind] ? (c.works === false ? 'Not working, so nobody is on shift' : `${staff.length} of ${STAFF[c.kind]} posts filled`) : park ? 'Open to everybody near by' : '';
      return { title: cap(CIVIC[c.kind].name), sub, links: [...homes.values()].slice(0, 40).map((h) => [mid(c), mid(h)]),
        body: `${staff.length ? `<p class="facts">${tally(city, staff, t)}</p><h3>Staff</h3>${rows(staff, personRow(city, t, from))}` : STAFF[c.kind] ? '<p class="foot">Nobody works here yet.</p>' : ''}
          ${c.kind === 'school' ? `<h3>Pupils</h3>${kids.length ? `<p class="facts">${plural(kids.length, 'child', 'children')} from the homes it reaches. ${here.length ? `${here.length} in class just now.` : 'School is out.'}</p><ul class="rows">${kids.slice(0, 12).map(personRow(city, t, from)).join('')}</ul>${kids.length > 12 ? `<p class="foot">and ${kids.length - 12} more.</p>` : ''}` : '<p class="foot">No children live within its reach yet.</p>'}` : ''}
          ${c.kind === 'hospital' || park ? `<h3>${park ? 'Here just now' : 'Patients just now'}</h3>${here.length ? `<ul class="rows">${here.slice(0, 12).map(personRow(city, t, from)).join('')}</ul>` : '<p class="foot">Nobody at this hour.</p>'}` : ''}` };
    },
    hh(hid, city, t) {
      const F = city.folk, h = F.household(+hid); if (!h) return null;
      const L = F.home(h.hid), links = [], car = on.car?.(h.hid), drivers = h.members.filter((pid) => F.job.has(pid) && F.commute(pid)?.mode === 'car').length;
      for (const pid of h.members) { const s = F.status(pid, t.hour, t.day), w = F.job.get(pid), o = w === undefined ? null : F.spot(w); if (o) links.push([mid(L), mid(o)]); if (s?.at && s.at !== L && s.at !== o) links.push([mid(L), mid(s.at)]); }
      return { title: `The ${h.name} household`, sub: `${plural(h.members.length, 'person', 'people')} · lives in ${go(refOf(L), article(NAMES[L.kind]), 'in')} ${at(L)}`, links, html: true,
        body: `<p class="facts">${tally(city, h.members, t)}${drivers && car ? `<br>${drivers > 1 ? `${drivers} cars, the first` : 'Their car is'} ${article(car)}.` : ''}</p><h3>Members</h3><ul class="rows">${h.members.map(personRow(city, t, (p) => { const w = F.job.get(p.pid), m = moodOf(city, p.pid); if (w === undefined || !F.spot(w)) return m; const s = F.shift(p.pid); return `${m}<br>Works at ${go(refOf(F.spot(w)), F.firm(w).name, 'in')} · leaves ${clock(s.leave)}, back ${clock(s.back)}`; })).join('')}</ul>` };
    },
    p(pid, city, t) {
      const F = city.folk, p = F.person(+pid); if (!p || !p.here) return null;
      const s = F.status(p.pid, t.hour, t.day), w = F.job.get(p.pid), o = w === undefined ? null : F.spot(w), sh = o ? F.shift(p.pid) : null, cm = sh?.cm, h = F.household(p.hid), row = (k, v) => `<dt>${k}</dt><dd>${v}</dd>`;
      const way = !cm ? '' : cm.mode === 'car' ? `By car, ${cm.tiles} tiles of road, about ${cm.mins} minutes${cm.mins - cm.clear >= 2 ? ` (${cm.mins - cm.clear} of them in traffic)` : ''}` : cm.mode === 'foot' ? `On foot, about ${cm.mins} minutes` : 'No road joins home and work, so it is a long way round';
      const links = []; if (o) links.push([mid(p.L), mid(o)]); if (s?.at && s.at !== p.L && s.at !== o) links.push([mid(p.L), mid(s.at)]);
      return { title: p.name, sub: `${p.age} · ${esc(what(city, p))} · ${go(`hh:${p.hid}`, `the ${p.last} household`, 'in')}`, links, html: true,
        body: `<div class="portrait">${faceSvg(lookOf(city, p).look, p.pid, p.age)}</div><p class="nowdoing"><b>${doing(city, s)}</b></p>${feel(F.feelings(p.pid), p.first)}
          ${o ? `<dl>${row('Works at', `${go(refOf(o), F.firm(w).name, 'in')} ${at(o)}`)}${row('Hours', `${clock(sh.start)} to ${clock(sh.end)}${sh.night ? ' (nights)' : ''}`)}${row('Leaves home', clock(sh.leave))}${row('Back home', clock(sh.back))}${row('The way there', way)}</dl>` : ''}
          <dl>${row('Home', `${go(refOf(p.L), cap(NAMES[p.L.kind]), 'in')} ${at(p.L)}`)}${h && h.members.length > 1 ? row('Lives with', h.members.filter((q) => q !== p.pid).map((q) => go(`p:${q}`, F.person(q).first, 'in')).join(', ')) : ''}</dl>
          <h3>Their story</h3>${F.story(p.pid).map((line) => `<p class="story">${esc(line)}</p>`).join('')}` };
    },
  };
  const article = (s) => (/^([aeiou]|SUV)/i.test(s) ? 'an ' : 'a ') + s;

  const draw = () => {
    const t = now(), city = t.city, ref = stack.at(-1); if (!ref || !city) { el.hidden = true; return; }
    const i = ref.indexOf(':'), v = VIEW[ref.slice(0, i)]?.(ref.slice(i + 1), city, t);
    const html = v ? `<header>${stack.length > 1 ? '<button class="ghost back" type="button" data-back aria-label="Back" title="Back">‹</button>' : ''}<h2>${esc(v.title)}</h2><span class="clock" title="The time of day in town">${clock(t.hour)}</span><button class="ghost x" type="button" data-close aria-label="Close">✕</button></header><div class="sub">${v.html ? v.sub : esc(v.sub)}</div><div class="body">${v.body}</div>`
      : `<header>${stack.length > 1 ? '<button class="ghost back" type="button" data-back aria-label="Back">‹</button>' : ''}<h2>Gone</h2><button class="ghost x" type="button" data-close aria-label="Close">✕</button></header><div class="body"><p class="foot">Whoever was here has moved on, or the building is no longer standing.</p></div>`;
    if (html !== sig) { const body = el.querySelector('.body'), top = body?.scrollTop ?? 0, held = document.activeElement?.closest?.('#details') && document.activeElement.dataset; sig = html; el.innerHTML = html; const b = el.querySelector('.body'); if (b) b.scrollTop = top; if (held?.go) el.querySelector(`[data-go="${held.go}"]`)?.focus(); }
    el.hidden = false; document.body.classList.add('detailing'); on.links(v?.links ?? []); on.focus?.(v && ref.startsWith('p:') ? +ref.slice(2) : null); // the person shown is picked out on the map
  };
  const close = () => { if (!stack.length) return; stack = []; sig = ''; el.hidden = true; clearInterval(timer); timer = 0; document.body.classList.remove('detailing'); on.links([]); on.focus?.(null); };
  const open = (ref, fresh = true) => { if (fresh) stack = []; if (stack.at(-1) !== ref) stack.push(ref); all = false; sig = ''; draw(); el.querySelector('.body')?.scrollTo?.(0, 0); timer ||= setInterval(draw, 2500); };
  el.addEventListener('click', (e) => {
    const a = e.target.closest('[data-go],[data-at],[data-back],[data-close],[data-more]'); if (!a) return; e.preventDefault(); const d = a.dataset;
    if ('close' in d) return close();
    if ('back' in d) { stack.pop(); all = false; sig = ''; return draw(); }
    if ('more' in d) { all = !all; return draw(); }
    if (d.at) return on.goto(...d.at.split(',').map(Number));
    open(d.go, false);
  });
  el.addEventListener('keydown', (e) => { if (e.key !== 'Escape') e.stopPropagation(); });
  return { open, close, refresh: () => { if (stack.length) draw(); }, get ref() { return stack.at(-1) ?? null; } };
}
//# sourceURL=slop-town/src/details.js
{
  "$about": "Slop Town's economy, as numbers to tune: the game reads every price, upkeep, building stat and coefficient from this file. Money is in Slop Coins. Every flow (taxes, upkeep) is per game year and is paid a little at a time. Demand runs from -1 to 1 (the bars show it as -100 to 100). Cover, pollution, crime and land value are per tile: cover 0 to 1, the rest 0 to 100.",
  "version": 2,
  "time": {
    "week_seconds_at_play": 60,
    "weeks_per_year": 40,
    "weeks_per_month": 4,
    "ticks_per_week": 4,
    "$note": "The town moves on ticks_per_week times a week; every weekly chance below is shared out over those ticks. Money is banked once a month (weeks_per_month, so ten a year): taxes in and upkeep out through the month, settled when it ends."
  },
  "trends": {"keep_months": 360, "$note": "Each month the town's numbers are written down for the graphs (see sample() in the sim): the latest keep_months months are kept, thirty-six years."},
  "onboarding": {
    "$note": "A new town is let off lightly. No fire starts until the town has built its first fire station (after that fires go on, even if the station is demolished). For the first calm_weeks no building is abandoned by bad luck alone (decay.base_per_week): only real troubles empty it. What residents come to expect (see demands) begins only as the town grows, and the advisor names each first step in turn: a road, zones, power, work, water.",
    "fires_wait_for_first_station": true,
    "calm_weeks": 40
  },
  "demands": {
    "$note": "What residents expect once the town is big enough. From from_residents on, a home with none of that in reach (no water from a wet pipe or a tower, or cover of a service below services.cover_min) is under stress, so it may be abandoned, and the share of residents going without takes demand_per_share off residential demand. Both grow from nothing at from_residents to full force at from_residents * full_at. The advisor speaks up at from_residents * warn_at, when more than warn_share of residents are out of reach, before it starts to hurt.",
    "full_at": 2,
    "warn_at": 0.6,
    "warn_share": 0.08,
    "water": {"from_residents": 200, "stress": 0.12, "demand_per_share": -0.14},
    "school": {"from_residents": 400, "stress": 0.12, "demand_per_share": -0.14},
    "fire": {"from_residents": 700, "stress": 0.08, "demand_per_share": -0.08},
    "police": {"from_residents": 1000, "stress": 0.08, "demand_per_share": -0.08},
    "hospital": {"from_residents": 1800, "stress": 0.12, "demand_per_share": -0.12}
  },
  "start": {
    "coins": {"easy": 30000, "normal": 15000, "hard": 8000},
    "debt": {"build_below": 0, "interest_per_year": 0.1, "bankrupt_after_weeks_below": 20, "bankrupt_at": -10000, "$note": "Below 0 nothing can be built or zoned, upkeep goes on and interest is charged. Below bankrupt_at for that many weeks in a row, the town is lost."}
  },
  "zoning": {
    "$note": "A permit per zoned tile, paid when it is painted. Demolish clears a tile back to bare land.",
    "permit_per_tile": {"r": 5, "c": 8, "i": 10},
    "slope_extra_per_level": 2,
    "max_rectangle_tiles": 400,
    "road_reach_tiles": 3,
    "$road_reach": "a lot grows only if one of its tiles is within this many steps (over land) of a road"
  },
  "lot_mix": {
    "$note": "Share of zoned tiles that end up in each lot size on flat rectangles of 24 to 240 tiles. For reference only: the game packs real lots.",
    "1x1": 0.13,
    "1x2": 0.18,
    "2x2": 0.55,
    "3x3": 0.14
  },
  "wealth": {"low": 0.7, "medium": 1.0, "high": 2.0, "$note": "How much each resident or job pays, against the per_capita rate."},
  "buildings": {
    "$note": "pop: residents (r, on average: homes is how many households live there, and each household's size comes from the map seed) or jobs (c, i). pays: how much more than its wealth says each of its people pays (a villa's one household is rich). power and water: units used. needs: what must reach the lot for it to grow; any lot also needs a road within road_reach_tiles. pollution: points spread around it (see land_value).",
    "home": {"zone": "r", "size": "1x1", "tiles": 1, "homes": 1, "wealth": "low", "pop": 3, "power": 1, "water": 2, "needs": ["power"], "build_weeks": 1},
    "duplex": {"zone": "r", "size": "1x2", "tiles": 2, "homes": 2, "wealth": "low", "pop": 5, "power": 2, "water": 4, "needs": ["power"], "build_weeks": 2},
    "flats": {"zone": "r", "size": "2x2", "tiles": 4, "homes": 16, "wealth": "low", "pop": 40, "power": 5, "water": 9, "needs": ["power", "water"], "build_weeks": 2, "value": "low"},
    "family": {"zone": "r", "size": "2x2", "tiles": 4, "homes": 4, "wealth": "medium", "pop": 14, "power": 4, "water": 8, "needs": ["power", "water"], "build_weeks": 2, "value": "medium"},
    "villa": {"zone": "r", "size": "2x2", "tiles": 4, "homes": 1, "wealth": "high", "pays": 4, "pop": 3, "power": 5, "water": 10, "needs": ["power", "water", "school"], "build_weeks": 3, "value": "high"},
    "tower": {"zone": "r", "size": "3x3", "tiles": 9, "homes": 72, "wealth": "medium", "pop": 200, "power": 18, "water": 30, "needs": ["power", "water", "school", "hospital"], "build_weeks": 4, "min_land_value": 55},
    "shop": {"zone": "c", "size": "1x1", "tiles": 1, "wealth": "low", "pop": 3, "power": 2, "water": 1, "needs": ["power"], "build_weeks": 1},
    "shoprow": {"zone": "c", "size": "1x2", "tiles": 2, "wealth": "low", "pop": 6, "power": 4, "water": 2, "needs": ["power"], "build_weeks": 2},
    "gas": {"zone": "c", "size": "2x2", "tiles": 4, "wealth": "low", "pop": 12, "power": 4, "water": 2, "needs": ["power"], "build_weeks": 2, "value": "low", "pollution": 4, "share": 0.3},
    "office": {"zone": "c", "size": "2x2", "tiles": 4, "wealth": "medium", "pop": 28, "power": 9, "water": 4, "needs": ["power", "water"], "build_weeks": 3, "value": "medium"},
    "glass": {"zone": "c", "size": "2x2", "tiles": 4, "wealth": "high", "pop": 40, "power": 12, "water": 5, "needs": ["power", "water", "school"], "build_weeks": 3, "value": "high"},
    "skyscraper": {"zone": "c", "size": "3x3", "tiles": 9, "wealth": "high", "pop": 160, "power": 36, "water": 14, "needs": ["power", "water", "school", "police"], "build_weeks": 5, "min_land_value": 60},
    "workshop": {"zone": "i", "size": "1x1", "tiles": 1, "wealth": "low", "pop": 4, "power": 3, "water": 2, "needs": ["power"], "build_weeks": 1, "pollution": 3},
    "warehouse": {"zone": "i", "size": "1x2", "tiles": 2, "wealth": "low", "pop": 6, "power": 4, "water": 2, "needs": ["power"], "build_weeks": 2, "pollution": 2},
    "oldworks": {"zone": "i", "size": "2x2", "tiles": 4, "wealth": "low", "pop": 22, "power": 12, "water": 8, "needs": ["power"], "build_weeks": 2, "value": "low", "pollution": 14},
    "factory": {"zone": "i", "size": "2x2", "tiles": 4, "wealth": "medium", "pop": 30, "power": 14, "water": 10, "needs": ["power", "water"], "build_weeks": 2, "value": "medium", "pollution": 10},
    "cleantech": {"zone": "i", "size": "2x2", "tiles": 4, "wealth": "high", "pop": 26, "power": 12, "water": 8, "needs": ["power", "water", "school"], "build_weeks": 3, "value": "high", "pollution": 2},
    "plant": {"zone": "i", "size": "3x3", "tiles": 9, "wealth": "medium", "pop": 150, "power": 40, "water": 30, "needs": ["power", "water", "fire"], "build_weeks": 5, "pollution": 30}
  },
  "growth": {
    "$note": "Each week an empty lot with a road and power in reach may start building: chance = per_week * demand * (0.5 + land_value / 100). Nothing starts while its zone's demand is at or below 0. A lot whose building cannot be built here (no water, no school, land too cheap for a tower) is cut into smaller lots. When demand is above upgrade_min_demand, small buildings may be replaced by one bigger one and a 2x2 on dearer land rebuilt as the better building.",
    "per_week": 0.25,
    "upgrade_per_week": 0.02,
    "upgrade_min_demand": 0.15,
    "occupancy_fill_weeks": 6,
    "$occupancy": "A new building fills up over occupancy_fill_weeks, so taxes and jobs ramp in rather than jump.",
    "occupancy_start": 0.2,
    "rubble_factor": 0.5
  },
  "decay": {
    "$note": "Each week every building adds up its stress; chance to be abandoned = base_per_week + min(stress, stress_ceiling) * per_stress. An abandoned building pays nothing, holds no one, drags its neighbours' land value down and breeds crime.",
    "base_per_week": 0.0003,
    "per_stress": 0.025,
    "stress_ceiling": 0.6,
    "$tuning": "base_per_week (bad luck) was 0.0005 and there was no stress_ceiling: luck was nearly half of all abandonment in a well-run town, and several troubles at once made leaving near certain. Measured over the reference towns in hard times.",
    "stress": {"no_road": 1.0, "no_power_after_weeks": {"weeks": 4, "stress": 0.6}, "no_water_after_weeks": {"weeks": 6, "stress": 0.4, "$applies": "buildings that need water"}, "lost_a_need": 0.3, "negative_demand": {"per_point_below": -0.2, "stress_per_point": 1.0, "$note": "stress = (threshold - demand) * 1.0 when demand < -0.2"}, "tax_above": {"rate": 14, "stress_per_point": 0.035, "$tuning": "was 0.06: 18% tax emptied a third of the town"}, "pollution_on_homes_above": {"level": 30, "stress": 0.3}, "crime_above": {"level": 40, "stress": 0.25}, "traffic_above": {"level": 25, "stress_per_point": 0.004, "$note": "traffic outside past level (0 to 100) wears on a building, more the worse it is: at a standstill (100) 0.3"}, "no_jobs": {"unemployment_above": 0.15, "stress": 0.3, "$applies": "residential", "min_people": 120}, "no_workers": {"vacancy_above": 0.4, "stress": 0.3, "$applies": "commercial and industrial"}},
    "abandoned": {"land_value_hit": -8, "radius": 2, "crime": 6, "recover_per_week": 0.04, "recover_min_demand": 0.05, "recover_below_stress": 0.15, "rubble_after_weeks": 80, "$note": "Recovering is free to the player: once its stress is below recover_below_stress (it was 0: a little traffic kept a building empty for good) and demand is up, the building is done up and moved into. After rubble_after_weeks it falls down; rubble is built over at half the usual rate, or can be cleared."}
  },
  "demand": {
    "$note": "Recomputed every week, then eased toward over ease_half_life_weeks so the bars (and growth) never jump. jobs = c jobs + i jobs. workers = residents * participation.",
    "participation": 0.42,
    "ease_half_life_weeks": 4,
    "r": {"base": 0.35, "base_fades_by_residents": 400, "floor": 0.08, "jobs_weight": 1.2, "$formula": "max(floor, base * fade) + jobs_weight * (jobs - workers) / max(workers, 40) + tax + services + parks + pollution and crime where people live", "pollution_per_point": -0.004, "crime_per_point": -0.004, "traffic_per_point": -0.001},
    "c": {"per_resident": 0.2, "crime_per_point": -0.003, "$formula": "(per_resident * residents - c_jobs) / max(per_resident * residents, 10) + tax + crime"},
    "i": {"per_resident": 0.25, "export_jobs": 40, "export_growth_per_year": 30, "$formula": "(per_resident * residents + export - i_jobs) / max(per_resident * residents + export, 20) + tax, where export = export_jobs + export_growth_per_year * years. Export is the outside world buying: it lets factories start before anyone lives here, and keeps a finished town growing slowly"},
    "services": {"per_covered_share": 0.15, "$note": "r demand + per_covered_share * how well the average home is covered by school, police, fire and hospital"},
    "parks": {"per_park_per_100_residents": 0.02, "max": 0.1}
  },
  "maps": {
    "$note": "Each kind of map's own economy, as multipliers: export_jobs and export_growth_per_year scale the outside world's buying (demand.i), per_resident the shops the residents want (demand.c). A number or a kind left out counts as 1. trait is the line the new-game panel shows for the kind: keep it true to the numbers.",
    "island": {"export_jobs": 0.5, "export_growth_per_year": 0.5, "per_resident": 1.25, "trait": "Island: shops do well here, but little is sold off the island."},
    "lake": {"export_jobs": 0.75, "export_growth_per_year": 0.75, "per_resident": 1.15, "trait": "Lake country: shops do a little better here, but factories sell less abroad."},
    "river": {"export_jobs": 2, "export_growth_per_year": 2, "per_resident": 0.8, "trait": "River valley: factories sell well here, but shops do less well."},
    "coast": {"export_jobs": 1.4, "export_growth_per_year": 1.4, "per_resident": 1, "trait": "Coast: the harbour helps factories sell a little more abroad."}
  },
  "tax": {
    "$note": "One rate per zone, set by the player. Revenue a year = sum over buildings of people * per_capita[zone] * wealth * rate / 100 * how full it is. A rate away from neutral moves that zone's demand; above the decay threshold it also stresses every building of the zone, the rich most.",
    "rate": {"min": 0, "max": 20, "default": 9, "step": 1, "neutral": 9},
    "per_capita": {"r": 50, "c": 60, "i": 50},
    "demand_per_point": -0.03,
    "zone_sensitivity": {"r": 1.0, "c": 1.2, "i": 0.9},
    "wealth_sensitivity": {"low": 0.7, "medium": 1.0, "high": 1.4}
  },
  "networks": {
    "$note": "Paid per tile when built; upkeep per tile per year. Removing a piece costs remove and refunds nothing.",
    "road": {"build": 10, "slope_extra_per_level": 5, "upkeep": 1.0, "remove": 2, "bridge": {"build": 60, "upkeep": 4, "$note": "a road tile over water is a bridge: this much to build and to keep instead of the road's own price. A pipe or a power line may follow a bridge across, at its usual price."}, "where": "ground, or over water as a bridge, which costs more to build and to keep"},
    "power": {"build": 4, "over_water": 20, "upkeep": 0.25, "remove": 1, "max_water_tiles": 2, "reach_tiles": 3, "refund_when_built_over": 1, "where": "ground, water at most max_water_tiles wide, and any water along a bridge; never in the way of anything else: it may share a tile with a road, be laid over zoned land or zoned over, and costs nothing across a standing building (which carries the power itself); a line under anything that is built (a lot's building, or a plant, service or park) is taken away and its cost refunded", "$reach": "power runs along lines tile to tile, hops up to reach_tiles between zoned land and civic buildings, and serves everything within reach_tiles of a live tile"},
    "pipe": {"build": 6, "slope_extra_per_level": 2, "upkeep": 0.3, "remove": 1, "reach_tiles": 3, "where": "ground (underground, so under roads and buildings too), and along a bridge", "$reach": "a pipe joined to a working pump or tower waters everything within reach_tiles"}
  },
  "utilities": {
    "$note": "Each plant makes units; buildings use them (see buildings). All plants feed one pool. If the town wants more than they make, the shortfall is shared out: each building has the chance supply / demand of being served that week.",
    "powerstation": {"size": [2, 2], "build": 3000, "upkeep": 400, "makes": "power", "units": 400, "pollution": 40, "pollution_radius": 8, "where": "ground"},
    "solar": {"size": [2, 2], "build": 2500, "upkeep": 60, "makes": "power", "units": 140, "pollution": 0, "where": "ground"},
    "pump": {"size": [1, 1], "build": 600, "upkeep": 120, "makes": "water", "units": 300, "where": "shore", "needs_power": true},
    "watertower": {"size": [1, 1], "build": 400, "upkeep": 50, "makes": "water", "units": 100, "where": "ground"}
  },
  "services": {
    "$note": "Each covers a disc of radius tiles: full strength at its door, half at the rim. It works only with a road in reach and power. A lot is covered when cover is at least cover_min. funding (50-120%) scales upkeep and strength: strength = funding ^ strength_exponent. A school or hospital with more residents than capacity covers proportionally less well.",
    "school": {"size": [2, 2], "build": 1500, "upkeep": 300, "radius": 21, "land_value": 8, "capacity_residents": 1200, "effect": "unlocks villas, glass offices, clean-tech; +services demand"},
    "police": {"size": [1, 1], "build": 1000, "upkeep": 220, "radius": 15, "land_value": 6, "crime_cut": 0.7, "effect": "cuts crime; unlocks skyscrapers"},
    "fire": {"size": [2, 1], "build": 1000, "upkeep": 200, "radius": 15, "contain_radius": 25, "land_value": 4, "effect": "puts fires out; unlocks heavy plants", "$contain_radius": "The second, wider ring: an engine gets there too late to save the building, but in time to stop the fire going further (see fire)."},
    "hospital": {"size": [2, 2], "build": 2500, "upkeep": 450, "radius": 24, "land_value": 6, "capacity_residents": 2000, "effect": "unlocks apartment towers"},
    "cover_min": 0.4,
    "funding": {"min": 0.5, "max": 1.2, "default": 1.0, "strength_exponent": 0.7}
  },
  "decor": {
    "$note": "Lift land value around them, most at the park itself, fading to nothing at radius. Parks also draw residents (see demand).",
    "park": {"size": [1, 1], "build": 120, "upkeep": 8, "radius": 3, "land_value": 10},
    "bigpark": {"size": [2, 2], "build": 450, "upkeep": 25, "radius": 5, "land_value": 18},
    "fountain": {"size": [1, 1], "build": 300, "upkeep": 15, "radius": 4, "land_value": 12}
  },
  "pollution": {
    "$note": "Each polluting building spreads its points around it, thinning to nothing at the radius; points from several add up (to 100 at most).",
    "building_radius": 4,
    "big_extra_radius": 2
  },
  "crime": {
    "$note": "Points spread around each building for the people in it, more around derelict ones; then scaled up by joblessness and down by schooling and police cover.",
    "per_resident": 0.15,
    "per_job": 0.08,
    "radius": 4,
    "unemployment_weight": 1.5,
    "education_cut": 0.3
  },
  "traffic": {
    "$note": "Every worker goes from home to work along the roads, by the shortest way (where two ways are as short, drivers split between them). Within walk_tiles they walk; further, they drive. The cars over a road tile, against jam_at, are its traffic: 0 to 100, where 100 is a standstill. A road at or above jammed counts as jammed: it slows every commute through it, takes land value from the tiles beside it (see land_value), wears on the buildings beside it (see decay) and puts people off moving in (see demand). The cure is more streets side by side, and work nearer to homes.",
    "walk_tiles": 8,
    "jam_at": 400,
    "jammed": 80,
    "alert_tiles": 4,
    "$alert_tiles": "the town is warned when this many road tiles are jammed",
    "drive_minutes_per_tile": 1.2,
    "walk_minutes_per_tile": 3,
    "slow_at_standstill": 4,
    "$slow_at_standstill": "a tile at a standstill takes this many times longer to cross, on top of the usual"
  },
  "fire": {
    "$note": "Chance a week that a building catches fire, once the town has had a fire station (see onboarding). What happens next depends on the fire service. Inside a station's radius the fire is put out after put_out_weeks and the building is saved, with saved_occupancy of its people left. Inside its wider contain_radius the building burns down after burn_weeks but the fire goes no further. Beyond both it burns down, and each week it burns it may jump to each building on a lot touching its own (never across a road). The chance of being saved, or contained, is the cover there divided by full_at_cover (at most 1), so a station on full funding always manages it and an underfunded one sometimes fails toward the edge of its ring.",
    "per_week": 0.0004,
    "industry_factor": 3,
    "put_out_weeks": 0.5,
    "burn_weeks": 1,
    "spread_per_week": 0.3,
    "full_at_cover": 0.5,
    "saved_occupancy": 0.5
  },
  "land_value": {
    "$note": "0 to 100 per tile. Picks a 2x2 lot's building (low / medium / high), gates the 3x3 buildings and speeds growth.",
    "base": 36,
    "bands": {"low": [0, 40], "medium": [40, 65], "high": [65, 100]},
    "waterfront": {"within_tiles": 2, "value": 15},
    "height_per_level": 2,
    "road_within_1": 4,
    "parks_max": 25,
    "industry_next_to_homes": {"radius": 3, "value": -10},
    "pollution_per_point": -0.6,
    "crime_per_point": -0.3,
    "traffic_per_point": -0.08,
    "$traffic": "per point of traffic (0 to 100) on a road beside the tile",
    "abandoned_max": -24,
    "$services": "plus each service's land_value times its cover, and each park's (see services and decor)"
  },
  "bulldoze": {"building_per_tile": 6, "abandoned_per_tile": 3, "rubble_per_tile": 1, "civic": 20},
  "targets": {
    "$note": "What the reference town (a scripted player on a flat map) is checked against: the numbers are tuned until these pass.",
    "never_below_zero_on_normal": true,
    "first_net_positive_year": 2,
    "residents_after_year_1": [250, 900],
    "residents_after_year_5": [1200, 5000],
    "payback_years": [1.5, 4],
    "$payback": "years until the net income since the start covers what the first week cost (power, water, the first zones and their roads)",
    "tax_15_vs_9_residents_after_5_years": [0.5, 0.9],
    "abandoned_share_at_default_tax_max": 0.05,
    "abandoned_share_at_20_tax_min": 0.15
  }
}
// A person's portrait: a flat, front-facing face in the clean, rounded style of an explainer-video character: big
// soft head, small dark eyes with a glint, no outlines, one side of the face in a tinted shadow. Built from their look
// (skin, hair style and colour, clothes, cap, tie) plus a seed and age, so the same person always has the same face and
// different people look different. Age shapes it: a toddler has a big round head, low wide-set eyes and a tuft of
// hair; a child wears kid's clothes; hair greys from the mid-forties; older people get lines, heavier lids, bigger ears,
// glasses more often, and men a receding or horseshoe hairline. Written once as a list of shapes and drawn two ways:
// as an SVG string for the details window and onto a canvas for the badge that floats over the person on the map.
// Front view, 100 x 100 view box, the frame's middle at (50, 50).
import { rng } from 'slop/iso.js';

const INK = '#1d2038';
const MOUTH = '#7a2f43';
const SHADE = '#2a1a4a'; // shadows are tinted, not grey
const BG = '#2b3170', RING = '#ffb238';
const KID_TOPS = ['#3fb6ff', '#ff8a3d', '#2fbf8f', '#ffd23f', '#7a5cff', '#ff5d73', '#46d39a'];

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, k) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v * (1 - k) + B[i] * k).toString(16).padStart(2, '0')).join(''); };
const n1 = (v) => +v.toFixed(1);
const poly = (pts) => 'M' + pts.map(([x, y]) => `${n1(x)},${n1(y)}`).join(' L') + ' Z';
const arc = (fn, a, b, n) => Array.from({ length: n + 1 }, (_, i) => fn(a + ((b - a) * i) / n));

// the stage of life a face is drawn at
export const stageOf = (age) => (age == null ? 'adult' : age <= 5 ? 'tot' : age <= 12 ? 'kid' : age <= 17 ? 'teen' : age < 45 ? 'adult' : age < 65 ? 'mid' : 'old');
// how grey the hair is: none until the forties, all of it by about seventy
const greyOf = (age) => (age == null ? 0 : Math.max(0, Math.min(1, (age - 42) / 26)));
// the head and body for each stage: head middle hy, half width hw and height hh, how much the jaw narrows, how square
// the head is (n: 2 is an ellipse), where the shoulders start (sy), their half width (bw) and the neck's (nw)
const BUILD = {
  tot: { hw: 22.5, hh: 21, hy: 51, jaw: 0.04, n: 2.1, sy: 76.5, bw: 27, nw: 6 },
  kid: { hw: 21, hh: 22, hy: 50, jaw: 0.08, n: 2.2, sy: 77.5, bw: 31, nw: 6.5 },
  teen: { hw: 19.5, hh: 23, hy: 48, jaw: 0.14, n: 2.3, sy: 77.5, bw: 35, nw: 7 },
  adult: { hw: 19.5, hh: 24, hy: 47, jaw: 0.16, n: 2.4, sy: 77.5, bw: 38, nw: 7.5 },
  mid: { hw: 19.8, hh: 24, hy: 47, jaw: 0.14, n: 2.45, sy: 77.5, bw: 38, nw: 7.5 },
  old: { hw: 19.5, hh: 24, hy: 47.5, jaw: 0.1, n: 2.5, sy: 78, bw: 36, nw: 7.5 },
};

// The face's own features, picked from the look, the seed and the age: head shape, eyes, nose, jaw, brows, mouth,
// glasses, facial hair, how the hair is worn.
export function faceFeatures(look, seed = 0, age = null) {
  const r = rng((seed | 0) * 2654435761 + 97);
  const fem = look.body.sex === 'f', stage = stageOf(age), child = stage === 'tot' || stage === 'kid', young = child || stage === 'teen', old = stage === 'old';
  const b = BUILD[stage];
  const nose = child ? (r() < 0.75 ? 'button' : 'soft') : fem ? (r() < 0.55 ? 'soft' : r() < 0.8 ? 'button' : 'straight') : ['straight', 'hook', 'broad', 'long', 'soft'][Math.floor(r() * 5)];
  const chin = child ? 'round' : fem ? (r() < 0.6 ? 'round' : 'pointed') : r() < 0.4 ? 'square' : r() < 0.7 ? 'round' : 'pointed';
  const brow = child ? 'soft' : fem ? (r() < 0.75 ? 'soft' : 'flat') : r() < 0.45 ? 'heavy' : r() < 0.8 ? 'flat' : 'soft';
  const smile = r(), fw = 0.95 + r() * 0.1, hairline = r(), ear = r() < 0.85, side = r() < 0.45, eyeJ = r(), gapJ = r(), mouthJ = r();
  const hw = b.hw * fw, hh = b.hh, jaw = chin === 'square' ? b.jaw * 0.55 : chin === 'pointed' ? b.jaw * 1.5 : b.jaw, n = b.n + (chin === 'square' ? 0.4 : 0);
  const eyeY = b.hy + hh * (stage === 'tot' ? 0.18 : child ? 0.13 : young ? 0.06 : 0.02) + eyeJ * 1.4;
  const mouthY = eyeY + hh * (stage === 'tot' ? 0.4 : child ? 0.46 : 0.56);
  const glasses = r() < ({ tot: 0, kid: 0.06, teen: 0.1, adult: 0.15, mid: 0.3, old: 0.55 })[stage];
  const frames = r() < 0.5 ? INK : '#7a5a44';
  // older men lose hair at the front or the top
  let style = look.hair.style; const loss = r();
  if (!fem && style === 'short' && old) style = loss < 0.45 ? 'horseshoe' : loss < 0.8 ? 'receding' : 'short';
  else if (!fem && style === 'short' && stage === 'mid' && loss < 0.3) style = 'receding';
  if (young && style === 'bald') style = 'short'; // no bald children
  if (stage === 'tot') style = fem ? 'pigtails' : 'tuft';
  else if (stage === 'kid' && fem && (style === 'bun' || style === 'pony') && loss < 0.7) style = 'pigtails';
  const beard = !fem && !young ? ['none', 'none', 'stubble', 'moustache', 'beard'][Math.floor(rng((seed | 0) * 2654435761 + 131)() * 5)] : 'none';
  return {
    stage, child, young, old, fem, nose, chin, brow, smile, hairline, ear, style, beard, glasses, frames,
    sideburn: !fem && !young && side,
    hx: 50, hy: b.hy, hw, hh, jaw, n, sy: b.sy, bw: b.bw, nw: b.nw, fw,
    eyeY, mouthY,
    eyeGap: hw * (child ? 0.45 : 0.42) + gapJ * 0.8,
    eye: stage === 'tot' ? [3.3, 3.9] : child ? [3, 3.6] : stage === 'teen' ? [2.5, 3.1] : old ? [2.1, 2.3] : fem ? [2.4, 3] : [2.2, 2.8],
    mouthW: (stage === 'tot' ? 3 : child ? 3.6 : fem ? 4.2 : 4) + mouthJ * 1.6,
    grey: greyOf(age),
  };
}

// a point on the head's outline: angle t from the top, clockwise; grow pushes it out (for hair)
const headAt = (f) => (t, grow = 0) => {
  const s = Math.sin(t), c = Math.cos(t), e = 2 / f.n;
  let x = Math.sign(s) * Math.abs(s) ** e * (f.hw + grow);
  const y = -Math.sign(c) * Math.abs(c) ** e * (f.hh + grow);
  if (y > 0) x *= 1 - f.jaw * 1.6 * (y / f.hh) ** 2; // the jaw narrows toward the chin
  return [f.hx + x, f.hy + y];
};

// The parts of a face: [{ tag, attrs }] where attrs are the SVG attributes for that shape.
export function faceParts(look, seed = 0, age = null) {
  const { body: B, clothes: C, hair: H } = look, skin = B.skin;
  const f = faceFeatures(look, seed, age), H0 = headAt(f), r = rng((seed | 0) * 7919 + 13);
  // grey hair is for age: someone young whose look has grey hair gets a colour of their own
  const base = H.color === '#c8c8d8' && age != null && age < 40 ? ['#3b2a22', '#6b4430', '#1c1a2e', '#d9b36a'][(seed | 0) % 4] : H.color;
  const hairCol = f.grey <= 0 ? base : f.grey >= 1 ? (age >= 78 ? '#e6e6ef' : '#c8c8d8') : mix(base, '#c8c8d8', f.grey * 0.85);
  const parts = [], add = (tag, attrs) => parts.push({ tag, attrs });
  const { hx, hy, hw, hh, eyeY, mouthY, sy, bw, nw } = f, eyeL = hx - f.eyeGap, eyeR = hx + f.eyeGap, chinY = hy + hh;
  const shadow = (d, a = 0.14) => add('path', { d, fill: SHADE, 'fill-opacity': a });

  // a soft light behind the head
  add('circle', { cx: 50, cy: hy, r: 36, fill: '#ffffff', 'fill-opacity': 0.05 });
  add('circle', { cx: 50, cy: hy, r: 27, fill: '#ffffff', 'fill-opacity': 0.05 });

  // clothes: children in kid's clothes, older people sometimes in a cardigan, no one young in a suit or tie
  let style = C.style, top = C.top;
  if (f.child) { style = f.stage === 'tot' || r() < 0.5 ? 'tee' : 'hoodie'; top = KID_TOPS[Math.floor(r() * KID_TOPS.length)]; }
  else if (f.stage === 'teen' && style === 'suit') style = r() < 0.5 ? 'hoodie' : 'jacket';
  else if (f.old && (style === 'tee' || style === 'hoodie') && r() < 0.6) { style = 'cardigan'; top = mix(top, '#8a7a6a', 0.45); }
  const pale = '#f6f7ff', dark = mix(top, '#000000', 0.25);

  // hood behind the neck
  if (style === 'hoodie') add('path', { d: `M${50 - nw - 8},${sy + 4} Q${50 - nw - 7},${sy - 6} 50,${sy - 6} Q${50 + nw + 7},${sy - 6} ${50 + nw + 8},${sy + 4} Z`, fill: dark });
  // neck, shaded under the chin
  add('rect', { x: 50 - nw, y: n1(chinY - 8), width: nw * 2, height: n1(100 - chinY + 8), rx: 3, fill: skin });
  shadow(`M${50 - nw},${n1(chinY - 2)} Q50,${n1(chinY + 7)} ${50 + nw},${n1(chinY - 2)} L${50 + nw},${n1(chinY + 4)} Q50,${n1(chinY + 11)} ${50 - nw},${n1(chinY + 4)} Z`, 0.2);
  // shoulders and neckline
  const scoop = style === 'dress' ? 9 : style === 'tee' ? 5 : 6;
  add('path', { d: `M${50 - bw},100 C${50 - bw + 2},${sy + 8} ${n1(50 - bw * 0.6)},${sy + 1} ${50 - nw - 5},${sy} L${50 - nw},${sy - 0.5} Q50,${sy + scoop} ${50 + nw},${sy - 0.5} L${50 + nw + 5},${sy} C${n1(50 + bw * 0.6)},${sy + 1} ${50 + bw - 2},${sy + 8} ${50 + bw},100 Z`, fill: top });
  shadow(`M${50 + nw + 5},${sy} C${n1(50 + bw * 0.6)},${sy + 1} ${50 + bw - 2},${sy + 8} ${50 + bw},100 L${50 + nw + 9},100 Z`, 0.12); // the far shoulder in shadow
  if (style === 'shirt' || style === 'suit' || style === 'jacket') {
    const collar = style === 'suit' ? pale : top === pale ? '#d9dcea' : pale;
    add('path', { d: `M${50 - nw - 1},${sy - 1} L50,${sy + 9} L${50 + nw + 1},${sy - 1} L${50 + nw - 2},${sy - 1.5} L50,${sy + 4.5} L${50 - nw + 2},${sy - 1.5} Z`, fill: collar });
  }
  if (style === 'suit') {
    add('path', { d: `M${50 - nw - 2},${sy} L${50 + nw + 2},${sy} L50,${sy + 13} Z`, fill: pale });
    add('path', { d: `M48.6,${sy + 3.5} L51.4,${sy + 3.5} L52.4,100 L47.6,100 Z`, fill: C.tie });
    add('path', { d: `M${50 - nw - 5},${sy + 0.5} L${50 - nw + 1},${sy + 1.5} L48,100 L${50 - nw - 5},100 Z`, fill: '#00000018' });
    add('path', { d: `M${50 + nw + 5},${sy + 0.5} L${50 + nw - 1},${sy + 1.5} L52,100 L${50 + nw + 5},100 Z`, fill: '#00000018' });
  }
  if (style === 'jacket') add('path', { d: `M50,${sy + 9} L50,100`, fill: 'none', stroke: '#00000030', 'stroke-width': 1.4 });
  if (style === 'cardigan') {
    add('path', { d: `M${50 - nw},${sy - 0.5} L50,${sy + 13} L${50 + nw},${sy - 0.5} Z`, fill: pale });
    add('path', { d: `M${50 - nw - 1},${sy - 1} L50,${sy + 6} L${50 + nw + 1},${sy - 1} L${50 + nw - 1.5},${sy - 1.5} L50,${sy + 3} L${50 - nw + 1.5},${sy - 1.5} Z`, fill: '#d9dcea' });
    for (const by of [sy + 16, sy + 22]) add('circle', { cx: 50, cy: by, r: 1, fill: dark });
  }
  if (style === 'hoodie') for (const dx of [-3, 3]) add('path', { d: `M${50 + dx},${sy + 3} L${50 + dx * 1.2},${sy + 12}`, fill: 'none', stroke: pale, 'stroke-width': 1.2, 'stroke-linecap': 'round' });

  // ears, behind the hair and head
  const earR = f.old ? [5, 7] : f.child ? [4.6, 5.4] : [4.2, 6], earY = eyeY + 2.5;
  if (f.ear || f.old || f.child) for (const s of [-1, 1]) {
    const ex = hx + s * (hw - 0.5);
    add('ellipse', { cx: n1(ex), cy: n1(earY), rx: earR[0], ry: earR[1], fill: skin });
    add('ellipse', { cx: n1(ex + s * 0.6), cy: n1(earY), rx: 1.7, ry: n1(earR[1] * 0.5), fill: SHADE, 'fill-opacity': 0.18 });
  }

  // hair behind the head
  const s = f.style, cap = C.extra === 'cap';
  if (s === 'long') add('path', { d: poly([...arc((t) => H0(t, 3.5), -2.2, 2.2, 40), [hx + hw + 3, 86], [hx + hw - 2, 89], [hx - hw + 2, 89], [hx - hw - 3, 86]]), fill: hairCol });
  if (s === 'bob') add('path', { d: poly([...arc((t) => H0(t, 3.5), -2.25, 2.25, 40), [hx + hw + 3, hy + hh * 0.78], [hx - hw - 3, hy + hh * 0.78]]), fill: hairCol });
  if (s === 'pony') add('path', { d: `M${n1(hx + hw * 0.6)},${n1(hy - hh * 0.75)} C${n1(hx + hw + 16)},${n1(hy - hh * 0.6)} ${n1(hx + hw + 15)},${n1(hy + hh * 0.5)} ${n1(hx + hw + 6)},${n1(hy + hh * 0.95)} C${n1(hx + hw + 7)},${n1(hy + hh * 0.3)} ${n1(hx + hw)},${n1(hy - hh * 0.1)} ${n1(hx + hw * 0.5)},${n1(hy - hh * 0.35)} Z`, fill: hairCol });
  if (s === 'bun' && !cap) add('circle', { cx: hx, cy: n1(hy - hh - 3), r: 8, fill: hairCol });
  if (s === 'pigtails' && !cap) for (const sd of [-1, 1]) {
    const big = f.stage === 'tot' ? 4.8 : 6.2;
    add('circle', { cx: n1(hx + sd * (hw + big * 0.6)), cy: n1(hy - hh * 0.25), r: big, fill: hairCol });
    add('circle', { cx: n1(hx + sd * (hw + 0.5)), cy: n1(hy - hh * 0.3), r: 1.8, fill: KID_TOPS[(seed | 0) % KID_TOPS.length] });
  }

  // head: a soft rounded square, the far side in shadow
  add('path', { d: poly(arc(H0, 0, Math.PI * 2, 72).slice(0, -1)), fill: skin });
  { const ts = arc((t) => t, 0.12, Math.PI - 0.08, 32); shadow(poly([...ts.map((t) => H0(t)), ...ts.reverse().map((t) => { const [x, y] = H0(t); return [x - 5.5 * Math.sin(t) ** 1.3, y]; })]), 0.12); }

  // cheeks: rosy on children, a hint on women
  if (f.child) for (const sd of [-1, 1]) add('circle', { cx: n1(hx + sd * hw * 0.56), cy: n1(mouthY - 3), r: f.stage === 'tot' ? 4.6 : 4.2, fill: '#ff7a7a', 'fill-opacity': 0.26 });
  else if (f.fem) for (const sd of [-1, 1]) add('circle', { cx: n1(hx + sd * hw * 0.55), cy: n1(mouthY - 4), r: 3.6, fill: '#ff8a8a', 'fill-opacity': 0.13 });

  // lines: a crease in the brow from middle age; at old age forehead lines, crow's feet, bags and the folds by the mouth
  const line = (d, a = 0.25, w = 1) => add('path', { d, fill: 'none', stroke: INK, 'stroke-opacity': a, 'stroke-width': w, 'stroke-linecap': 'round' });
  if (f.stage === 'mid') line(`M${n1(hx - 5)},${n1(hy - hh * 0.38)} Q${hx},${n1(hy - hh * 0.42)} ${n1(hx + 5)},${n1(hy - hh * 0.38)}`, 0.16);
  if (f.old) {
    line(`M${n1(hx - 7)},${n1(hy - hh * 0.42)} Q${hx},${n1(hy - hh * 0.48)} ${n1(hx + 7)},${n1(hy - hh * 0.42)}`, 0.26, 1.1);
    line(`M${n1(hx - 5)},${n1(hy - hh * 0.32)} Q${hx},${n1(hy - hh * 0.37)} ${n1(hx + 5)},${n1(hy - hh * 0.32)}`, 0.2);
    for (const [sd, ex] of [[-1, eyeL], [1, eyeR]]) {
      const ox = ex + sd * 5;
      line(`M${n1(ox)},${n1(eyeY - 1.5)} L${n1(ox + sd * 2.4)},${n1(eyeY - 2.6)} M${n1(ox)},${n1(eyeY + 1)} L${n1(ox + sd * 2.6)},${n1(eyeY + 1.4)}`, 0.24);
      line(`M${n1(ex - 2.4)},${n1(eyeY + 3.6)} Q${n1(ex)},${n1(eyeY + 5)} ${n1(ex + 2.4)},${n1(eyeY + 3.6)}`, 0.2);
    }
    line(`M${n1(hx - 6)},${n1(mouthY - 6)} Q${n1(hx - 8.5)},${n1(mouthY - 1)} ${n1(hx - 6.5)},${n1(mouthY + 3)} M${n1(hx + 6)},${n1(mouthY - 6)} Q${n1(hx + 8.5)},${n1(mouthY - 1)} ${n1(hx + 6.5)},${n1(mouthY + 3)}`, 0.24, 1.1);
  }

  // eyes: dark ovals with a glint; older eyes under a heavier lid
  const [erx, ery] = f.eye;
  for (const ex of [eyeL, eyeR]) {
    add('ellipse', { cx: n1(ex), cy: n1(eyeY), rx: erx, ry: ery, fill: INK });
    add('circle', { cx: n1(ex - erx * 0.35), cy: n1(eyeY - ery * 0.4), r: n1(erx * 0.42), fill: '#ffffff', 'fill-opacity': 0.9 });
    if (f.old) add('path', { d: `M${n1(ex - erx - 1.2)},${n1(eyeY - 0.2)} Q${n1(ex)},${n1(eyeY - ery - 2.2)} ${n1(ex + erx + 1.2)},${n1(eyeY - 0.2)} Q${n1(ex)},${n1(eyeY - ery - 0.6)} ${n1(ex - erx - 1.2)},${n1(eyeY - 0.2)} Z`, fill: mix(skin, '#000000', 0.12) });
  }
  // brows
  const browY = eyeY - ery - (f.child ? 4.6 : 4.2), browCol = f.old ? mix(hairCol, '#9a9aaa', 0.3) : hairCol;
  for (const ex of [eyeL, eyeR]) {
    const w = f.child ? 3 : 3.6;
    if (f.brow === 'heavy') add('path', { d: `M${n1(ex - w)},${n1(browY - 0.2)} Q${n1(ex)},${n1(browY - 1.9)} ${n1(ex + w)},${n1(browY - 0.2)} L${n1(ex + w)},${n1(browY + 1)} Q${n1(ex)},${n1(browY - 0.4)} ${n1(ex - w)},${n1(browY + 1)} Z`, fill: browCol });
    else if (f.brow === 'flat') add('path', { d: `M${n1(ex - w)},${n1(browY + 0.5)} L${n1(ex + w)},${n1(browY + 0.5)}`, fill: 'none', stroke: browCol, 'stroke-width': 1.8, 'stroke-linecap': 'round' });
    else add('path', { d: `M${n1(ex - w)},${n1(browY + 0.8)} Q${n1(ex)},${n1(browY - 1.4)} ${n1(ex + w)},${n1(browY + 0.8)}`, fill: 'none', stroke: browCol, 'stroke-width': f.child ? 1.4 : 1.7, 'stroke-linecap': 'round' });
  }

  // nose: a small rounded shape a shade darker than the skin; a dot on a small child
  const ny0 = eyeY + (mouthY - eyeY) * 0.3, nt = eyeY + (mouthY - eyeY) * (f.child ? 0.62 : 0.72);
  const nwid = { soft: 2.6, button: 2.2, straight: 2.4, hook: 2.6, broad: 3.6, long: 2.4 }[f.nose], ntip = f.nose === 'long' ? nt + 1.2 : nt;
  if (f.nose === 'button') add('ellipse', { cx: hx, cy: n1(ntip), rx: nwid, ry: 1.7, fill: SHADE, 'fill-opacity': 0.2 });
  else shadow(`M${n1(hx - 0.8)},${n1(ny0)} L${n1(hx - nwid)},${n1(ntip - 0.8)} Q${n1(hx - nwid)},${n1(ntip + 1.6)} ${hx},${n1(ntip + 1.6)} Q${n1(hx + nwid)},${n1(ntip + 1.6)} ${n1(hx + nwid)},${n1(ntip - 0.8)} ${f.nose === 'hook' ? `Q${n1(hx + 1.6)},${n1(ny0 + 2)} ${n1(hx + 0.8)},${n1(ny0)}` : `L${n1(hx + 0.8)},${n1(ny0)}`} Z`, 0.2);

  // facial hair, kept below the nose
  const mw = f.mouthW;
  if (f.beard === 'stubble' || f.beard === 'beard') {
    const g = f.beard === 'beard' ? 1.6 : 0.4, ts = arc((t) => t, Math.PI / 2 + 0.15, Math.PI * 1.5 - 0.15, 32);
    const top = (x) => { const k = Math.min(1, Math.abs(x - hx) / hw); return ntip + 2.5 + (eyeY + 6 - ntip - 2.5) * k ** 1.5; };
    const out = ts.map((t) => H0(t, g)), inner = [];
    for (let i = 0; i <= 16; i++) { const x = out[0][0] + ((out.at(-1)[0] - out[0][0]) * i) / 16; inner.push([x, top(x)]); }
    add('path', { d: poly([...out, ...inner]), fill: hairCol, 'fill-opacity': f.beard === 'beard' ? 1 : 0.22 });
    if (f.beard === 'beard') add('ellipse', { cx: hx, cy: n1(mouthY), rx: n1(mw + 2), ry: 2.6, fill: skin });
  }
  if (f.beard === 'moustache') add('path', { d: `M${n1(hx - mw - 0.5)},${n1(mouthY - 1.8)} Q${hx},${n1(mouthY - 5.6)} ${n1(hx + mw + 0.5)},${n1(mouthY - 1.8)} Q${hx},${n1(mouthY - 2.8)} ${n1(hx - mw - 0.5)},${n1(mouthY - 1.8)} Z`, fill: hairCol });

  // mouth: an open smile (children most often), a closed smile, a flat line or a frown
  const m = f.smile;
  if (m > (f.child ? 0.45 : 0.82)) add('path', { d: `M${n1(hx - mw)},${n1(mouthY - 1)} Q${hx},${n1(mouthY + mw * 1.3)} ${n1(hx + mw)},${n1(mouthY - 1)} Z`, fill: '#5a1f33' });
  else add('path', { d: m < 0.12 ? `M${n1(hx - mw)},${n1(mouthY + 0.8)} Q${hx},${n1(mouthY - 1.8)} ${n1(hx + mw)},${n1(mouthY + 0.8)}` : m > 0.3 ? `M${n1(hx - mw)},${n1(mouthY - 0.8)} Q${hx},${n1(mouthY + 2.2)} ${n1(hx + mw)},${n1(mouthY - 0.8)}` : `M${n1(hx - mw)},${n1(mouthY)} L${n1(hx + mw)},${n1(mouthY)}`, fill: 'none', stroke: MOUTH, 'stroke-width': 1.9, 'stroke-linecap': 'round' });

  // glasses: round frames with a faint shine
  if (f.glasses) {
    const gr = ery + 2.6;
    for (const ex of [eyeL, eyeR]) add('circle', { cx: n1(ex), cy: n1(eyeY), r: n1(gr), fill: '#ffffff', 'fill-opacity': 0.12 });
    add('path', { d: `M${n1(eyeL - gr)},${n1(eyeY)} L${n1(hx - hw + 0.5)},${n1(eyeY - 1)} M${n1(eyeR + gr)},${n1(eyeY)} L${n1(hx + hw - 0.5)},${n1(eyeY - 1)} M${n1(eyeL + gr)},${n1(eyeY - 0.5)} Q${hx},${n1(eyeY - 2.5)} ${n1(eyeR - gr)},${n1(eyeY - 0.5)}`, fill: 'none', stroke: f.frames, 'stroke-width': 1.3 });
    for (const ex of [eyeL, eyeR]) add('ellipse', { cx: n1(ex), cy: n1(eyeY), rx: n1(gr), ry: n1(gr), fill: 'none', stroke: f.frames, 'stroke-width': 1.4 });
  }

  // hair on top of the head: a cap of hair from temple to temple, its lower edge the hairline
  const capHair = (grow, tEnd, hl, p = 2.2, tilt = 0, bump = null) => {
    const out = arc((t) => H0(t, grow + (bump ? bump(t) : 0)), -tEnd, tEnd, 48), R = H0(tEnd), L = H0(-tEnd), inner = [];
    for (let i = 0; i <= 24; i++) { const k = 1 - (2 * i) / 24, temple = k > 0 ? R : L; inner.push([hx + Math.abs(k) * (temple[0] - hx), hl + (temple[1] - hl) * Math.abs(k) ** p + tilt * k * (1 - Math.abs(k))]); }
    add('path', { d: poly([...out, ...inner]), fill: hairCol });
    add('path', { d: poly([...arc((t) => H0(t, grow - 0.4), -1.0, -0.25, 12), ...arc((t) => H0(t, grow - 2.6), -0.25, -1.0, 12)]), fill: '#ffffff', 'fill-opacity': 0.13 }); // shine
  };
  const hl = hy - hh * (0.56 + f.hairline * 0.08);
  if (cap) {
    if (s !== 'bald' && s !== 'horseshoe') for (const sd of [-1, 1]) { const [tx, ty] = H0(sd * 1.6, 0.6); add('path', { d: `M${n1(tx - sd * 1)},${n1(ty)} L${n1(tx + sd * 1)},${n1(ty)} L${n1(tx + sd * 1)},${n1(hy - hh * 0.4)} L${n1(tx - sd * 3)},${n1(hy - hh * 0.4)} Z`, fill: hairCol }); }
    const cc = C.tier === 0 ? '#ff5d73' : '#3fb6ff', cd = C.tier === 0 ? '#e14563' : '#2f9be0', by = hy - hh * 0.4;
    add('path', { d: poly([...arc((t) => H0(t, 2.2), -1.45, 1.45, 36)].map(([x, y]) => [x, Math.min(y, by)])), fill: cc });
    add('circle', { cx: hx, cy: n1(hy - hh - 1.6), r: 2.1, fill: cd });
    add('path', { d: `M${n1(hx - hw - 3)},${n1(by - 1)} Q${hx},${n1(by + 4)} ${n1(hx + hw + 3)},${n1(by - 1)} Q${n1(hx + hw + 5)},${n1(by)} ${n1(hx + hw + 3)},${n1(by + 2.5)} Q${hx},${n1(by + 7.5)} ${n1(hx - hw - 3)},${n1(by + 2.5)} Q${n1(hx - hw - 5)},${n1(by)} ${n1(hx - hw - 3)},${n1(by - 1)} Z`, fill: cd });
  } else if (s === 'short') {
    capHair(1.8, 1.72, hl, 2.2, f.hairline < 0.5 ? 3 : -3);
    if (f.sideburn) for (const sd of [-1, 1]) { const [tx, ty] = H0(sd * 1.72); add('path', { d: `M${n1(tx)},${n1(ty - 1)} L${n1(tx - sd * 2.4)},${n1(ty - 1)} L${n1(tx - sd * 2)},${n1(ty + 7)} L${n1(tx - sd * 0.4)},${n1(ty + 6)} Z`, fill: hairCol }); }
  } else if (s === 'receding') capHair(1.3, 1.7, hy - hh * 0.8, 1.6);
  else if (s === 'horseshoe') {
    for (const sd of [-1, 1]) add('path', { d: poly([...arc((t) => H0(sd * t, 1.6), 0.95, 1.8, 12), ...arc((t) => H0(sd * t, -0.2), 1.8, 0.95, 12)]), fill: hairCol });
    add('ellipse', { cx: n1(hx - hw * 0.35), cy: n1(hy - hh * 0.72), rx: 5, ry: 2.2, fill: '#ffffff', 'fill-opacity': 0.18 }); // a shine on the scalp
  } else if (s === 'bald') add('ellipse', { cx: n1(hx - hw * 0.35), cy: n1(hy - hh * 0.72), rx: 5, ry: 2.2, fill: '#ffffff', 'fill-opacity': 0.16 });
  else if (s === 'curly') capHair(2.4, 1.8, hl, 2, 0, (t) => 2.6 * Math.abs(Math.sin(t * 7)));
  else if (s === 'long') {
    capHair(2.2, 1.95, hl, 2.4, 0);
    for (const sd of [-1, 1]) add('path', { d: poly([...arc((t) => H0(sd * t, 3.5), 1.4, 2.35, 12), ...arc((t) => H0(sd * t, -2.2), 2.35, 1.4, 12)]), fill: hairCol });
  } else if (s === 'bob') {
    capHair(2.4, 1.95, hy - hh * 0.32, 5, 0);
    for (const sd of [-1, 1]) add('path', { d: poly([...arc((t) => H0(sd * t, 3.5), 1.45, 2.25, 10), ...arc((t) => H0(sd * t, -1.6), 2.25, 1.45, 10)]), fill: hairCol });
  } else if (s === 'bun' || s === 'pony') capHair(1.4, 1.8, hl, 2.4, 0);
  else if (s === 'pigtails') capHair(1.6, 1.75, hy - hh * 0.5, 2.6, 3);
  else if (s === 'tuft') {
    capHair(0.8, 1.45, hy - hh * 0.72, 1.8, 0);
    add('path', { d: `M${hx - 1},${n1(hy - hh - 0.2)} Q${hx + 1},${n1(hy - hh - 6.5)} ${hx + 5},${n1(hy - hh - 4.5)} Q${hx + 1.5},${n1(hy - hh - 3.2)} ${hx + 1.8},${n1(hy - hh + 0.5)} Z`, fill: hairCol });
  }
  return parts;
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const attr = (a) => Object.entries(a).map(([k, v]) => ` ${k}="${esc(v)}"`).join('');
// One 100 x 100 SVG of the face in its round frame (a gold ring centred on the view box, everything clipped inside
// it), with no scripts or event handlers.
export function faceSvg(look, seed = 0, age = null) {
  const body = faceParts(look, seed, age).map((p) => `<${p.tag}${attr(p.attrs)}/>`).join('');
  let h = 0; for (let i = 0; i < body.length; i++) h = (h * 31 + body.charCodeAt(i)) >>> 0;
  const id = `fc${h.toString(36)}`;
  return `<svg class="face" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" role="img" aria-label="Portrait"><clipPath id="${id}"><circle cx="50" cy="50" r="48"/></clipPath><g clip-path="url(#${id})"><rect width="100" height="100" fill="${BG}"/>${body}</g><circle cx="50" cy="50" r="48.5" fill="none" stroke="${RING}" stroke-width="3"/></svg>`;
}

// The cache key for a person's map badge: the town, person, sex, age and look, so a face can never belong to someone else.
export const badgeKey = (town, pid, entry, age) => `badge:${town}:${pid}:${entry.look.body.sex}:${age}:${entry.id}`;

// The shapes of a face drawn onto a 2D canvas, in the 100 x 100 space of faceSvg, with the context already set up.
export function paintFace(x, look, seed = 0, age = null) {
  for (const { tag, attrs } of faceParts(look, seed, age)) {
    const a = (k, d) => (attrs[k] !== undefined && attrs[k] !== 'none' ? attrs[k] : d);
    x.fillStyle = a('fill', 'transparent'); x.strokeStyle = a('stroke', 'transparent'); x.lineWidth = Number(attrs['stroke-width'] ?? 1);
    x.lineCap = attrs['stroke-linecap'] ?? 'butt';
    x.globalAlpha = Number(attrs['fill-opacity'] ?? attrs['stroke-opacity'] ?? 1);
    if (tag === 'path') {
      const tok = attrs.d.match(/[a-zA-Z]|-?\d+(?:\.\d+)?/g) ?? [];
      x.beginPath();
      let cur = [0, 0], start = [0, 0];
      for (let i = 0; i < tok.length;) {
        const cmd = tok[i++], rel = cmd !== cmd.toUpperCase(), c = cmd.toUpperCase();
        const num = () => (i < tok.length && /^[-\d.]/.test(tok[i]) ? +tok[i++] : NaN);
        const pt = () => { const px = num(), py = num(); return rel ? [cur[0] + px, cur[1] + py] : [px, py]; };
        if (c === 'M') { cur = pt(); start = cur; x.moveTo(cur[0], cur[1]); }
        else if (c === 'L') { cur = pt(); x.lineTo(cur[0], cur[1]); }
        else if (c === 'Q') { const q = pt(), to = pt(); x.quadraticCurveTo(q[0], q[1], to[0], to[1]); cur = to; }
        else if (c === 'C') { const q = pt(), r = pt(), to = pt(); x.bezierCurveTo(q[0], q[1], r[0], r[1], to[0], to[1]); cur = to; }
        else if (c === 'Z') { cur = start; x.closePath(); }
        else break;
      }
      if (a('fill', '')) x.fill(); if (a('stroke', '')) x.stroke();
    } else if (tag === 'rect') { x.beginPath(); x.roundRect(+attrs.x, +attrs.y, +attrs.width, +attrs.height, +(attrs.rx ?? 0)); if (a('fill', '')) x.fill(); if (a('stroke', '')) x.stroke(); }
    else if (tag === 'ellipse') { x.beginPath(); x.ellipse(+attrs.cx, +attrs.cy, +attrs.rx, +attrs.ry, 0, 0, 7); if (a('fill', '')) x.fill(); if (a('stroke', '')) x.stroke(); }
    else if (tag === 'circle') { x.beginPath(); x.arc(+attrs.cx, +attrs.cy, +attrs.r, 0, 7); if (a('fill', '')) x.fill(); if (a('stroke', '')) x.stroke(); }
    x.globalAlpha = 1;
  }
}

// The face in its round frame on a canvas, the ring of radius R centred on (cx, cy); zoom > 1 crops in on the head.
// The face's point (50, 48) lands on the centre, so the face sits in the middle of the ring.
export function paintPortrait(x, look, seed, age, cx, cy, R, zoom = 1) {
  const k = ((R - 1.5) / 48) * zoom;
  x.save(); x.beginPath(); x.arc(cx, cy, R - 1.5, 0, 7); x.clip(); x.fillStyle = BG; x.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  x.translate(cx - 50 * k, cy - 48 * k); x.scale(k, k); paintFace(x, look, seed, age); x.restore();
  x.strokeStyle = RING; x.lineWidth = Math.max(2, R / 16); x.beginPath(); x.arc(cx, cy, R - x.lineWidth / 2, 0, 7); x.stroke();
}

// A person's face drawn into a round badge on a canvas texture, for the map, at 72 x 86: a dark rim and a point below.
export function drawFace(scene, key, look, seed = 0, age = null) {
  const c = document.createElement('canvas'); c.width = 72; c.height = 86; const x = c.getContext('2d'), R = 32;
  x.fillStyle = '#151837'; x.beginPath(); x.arc(36, 36, R + 2, 0, 7); x.moveTo(26, 64); x.lineTo(36, 84); x.lineTo(46, 64); x.fill();
  paintPortrait(x, look, seed, age, 36, 36, R, 1.25);
  scene.textures.addCanvas(key, c); return key;
}
//# sourceURL=slop-town/src/face.js
// Fires, as they are seen. The town's rules (sim.js) say which buildings are burning and what will become of each;
// this draws it: flames that take hold and lick up the building, smoke, a glow that lights the street, the walls
// going dark with soot, and the fire engine. An engine leaves the station that answers, drives the roads to the
// street nearest the fire with its red and blue lights going, plays water on the building until the fire is out (or
// the building is lost), and drives home. Everything runs on the world's clock, so Pause stops it.
import Phaser from 'phaser';
import { toScreen, lift } from 'slop/iso.js';
import { LH } from 'slop/config.js';
import { ENGINE, ensureCar, folkFeet, CAR_ANIMS, CAR_FPS } from 'slop/folk.js';
import { wayThrough, way, along, headingOf } from 'slop/ways.js';

const K = (x, y) => `${x},${y}`, D4 = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const SPEED = 2.7, SIDE = 0.11, SCALE = 0.3;       // an engine: tiles a second, how far right of the middle of the road it keeps, its size
const RED = 0xff3040, BLUE = 0x3f8cff, EMBER = 0xff8a30, SMOKE = 0x1c1922, STEAM = 0xeef4ff, WATER = 0xbfe6ff;
const MAX_PUFFS = 140, NEAR = 4;                   // puffs of smoke at once; how far from a building or station its street may be (tiles)

// two flames (a teardrop of red, orange and yellow, leaning a little each way)
export function makeFireArt(scene) {
  for (const [i, lean] of [[0, -5], [1, 6]]) {
    if (scene.textures.exists('flame' + i)) continue;
    const c = document.createElement('canvas'); c.width = 64; c.height = 96; const x = c.getContext('2d');
    const tongue = (w, h, col, dx) => { x.fillStyle = col; x.beginPath(); x.moveTo(32 + dx, 92 - h); x.bezierCurveTo(32 + w * 0.9 + dx * 0.4, 92 - h * 0.45, 32 + w, 92 - h * 0.1, 32, 92); x.bezierCurveTo(32 - w, 92 - h * 0.1, 32 - w * 0.9 + dx * 0.4, 92 - h * 0.45, 32 + dx, 92 - h); x.fill(); };
    x.shadowColor = '#ff5a1f'; x.shadowBlur = 6; tongue(24, 84, '#ff4a1c', lean);
    x.shadowBlur = 0; tongue(17, 62, '#ff9a26', lean * 0.6); tongue(10, 40, '#ffe680', lean * 0.3);
    scene.textures.addCanvas('flame' + i, c);
  }
}
// how tall a building's picture really is, from its foot to its highest painted row (shown size), found once per texture
const tops = new Map();
function heightOf(img) {
  const key = img.texture.key; if (tops.has(key)) return tops.get(key) * img.scaleY;
  let h = 40;
  try {
    const src = img.texture.getSourceImage(), f = img.frame, w = f.width, foot = Math.round(f.height * img.originY), d = src.getContext('2d').getImageData(0, 0, w, foot).data;
    let top = foot; scan: for (let y = 0; y < foot; y++) for (let x = 0; x < w; x += 2) if (d[(y * w + x) * 4 + 3] > 60) { top = y; break scan; }
    h = foot - top;
  } catch { /* a texture that can't be read: a guess will do */ }
  tops.set(key, h); return h * img.scaleY;
}

export class Fires {
  constructor(scene) {
    this.sc = scene; this.fires = new Map(); this.trucks = []; this.puffs = []; this.spare = []; this.rand = Math.random;
    this.water = scene.add.graphics().setDepth(5.45);
  }
  get size() { return this.fires.size; }
  // the fires there should be: one for every burning lot (called after the buildings were synced)
  sync(city, builds) {
    this.city = city; this.builds = builds;
    for (const L of city.lots.values()) {
      if (!L.fire) continue;
      let f = this.fires.get(L.key);
      if (!f || f.done) { if (f) this.drop(f); f = this.light(L); this.fires.set(L.key, f); if (L.fire.by != null) this.send(L, f); }
      f.fate = L.fire.fate;
    }
    for (const [key, f] of this.fires) {
      const L = city.lots.get(key); if (f.done || L?.fire) continue;
      f.done = true; f.saved = !!L && (L.state === 'built' || L.state === 'abandoned');
      if (!f.saved) for (let i = 0; i < 10; i++) this.puff(f.x + (this.rand() - 0.5) * f.w, f.y - this.rand() * f.h * 0.5, { tint: SMOKE, s0: 0.4, s1: 1.3 + 0.3 * f.size, rise: 40 + this.rand() * 60, drift: 20 + this.rand() * 30, dur: 2.2 + this.rand(), a: 0.6 }); // it falls in
    }
  }
  // a new fire on a lot: where its flames sit and what glows
  light(L) {
    const sc = this.sc, img = this.builds.get(L.key)?.img, p = toScreen(L.x + L.a / 2, L.y + L.b / 2); p.y -= L.hi * LH;
    const size = Math.max(L.a, L.b), h = Math.max(18, img ? heightOf(img) - (L.a + L.b) * 8 : 30), depth = (img?.depth ?? 3.5 + p.y / 1e5) + 2e-6;
    const f = { key: L.key, x: p.x, y: p.y, w: (L.a + L.b) * 22, h, size, k: 0, age: (L.fire.t || 0) * 60, done: false, saved: false, wet: false, flames: [], next: 0 };
    for (let i = 0, n = 4 + L.a * L.b + Math.round(h / 28); i < n; i++) {
      const u = (this.rand() - 0.5) * 0.7 * L.a, v = (this.rand() - 0.5) * 0.7 * L.b, up = i === 0 ? 0.98 : 0.12 + this.rand() * 0.86, q = toScreen(L.x + L.a / 2 + u, L.y + L.b / 2 + v);
      const s = sc.add.image(q.x, q.y - L.hi * LH - up * h + 3, 'flame' + (i % 2)).setOrigin(0.5, 0.96).setDepth(depth + i * 1e-8).setVisible(false); s.setLighting?.(false);
      f.flames.push({ s, sz: (0.2 + this.rand() * 0.16) * (0.85 + 0.2 * size) * (up > 0.8 ? 1.35 : 1), ph: this.rand() * 9, sp: 7 + this.rand() * 6, at: up });
    }
    f.glow = sc.add.image(p.x, p.y - h * 0.45, 'glow').setTint(EMBER).setBlendMode(Phaser.BlendModes.ADD).setDepth(depth + 1e-6).setAlpha(0); f.glow.setLighting?.(false);
    f.src = sc.night.add({ x: p.x, y: p.y - h * 0.4, r: 190 + 40 * size, color: EMBER, i: 0.9, z: 40, on: 0, night: false });
    return f;
  }
  drop(f) { for (const q of f.flames) q.s.destroy(); f.glow.destroy(); this.sc.night.remove(f.src); const img = this.builds?.get(f.key)?.img; if (img?.active && !f.gone) img.clearTint(); }

  // --- the engine ---
  // the road tile nearest a building or a lot (within NEAR tiles of its edge), or null
  roadBy(o) {
    const c = this.city, cx = o.x + o.a / 2 - 0.5, cy = o.y + o.b / 2 - 0.5; let best = null, at = Infinity;
    for (let y = o.y - NEAR; y < o.y + o.b + NEAR; y++) for (let x = o.x - NEAR; x < o.x + o.a + NEAR; x++) if (c.roads.has(K(x, y))) { const d = Math.hypot(x - cx, y - cy); if (d < at) { at = d; best = [x, y]; } }
    return best;
  }
  // the way along the roads from one tile to another: [[x, y], ...]. If the streets do not join up, as near as they get.
  route(from, to) {
    const roads = this.city.roads, prev = new Map([[K(...from), null]]), q = [from]; let best = from, at = Infinity;
    for (let h = 0; h < q.length; h++) {
      const [x, y] = q[h], d = Math.hypot(x - to[0], y - to[1]); if (d < at) { at = d; best = q[h]; if (!d) break; }
      for (const [dx, dy] of D4) { const k = K(x + dx, y + dy); if (roads.has(k) && !prev.has(k)) { prev.set(k, q[h]); q.push([x + dx, y + dy]); } }
    }
    const path = []; for (let p = best; p; p = prev.get(K(...p))) path.unshift(p);
    return path;
  }
  // an engine leaves the station that answers this fire
  send(L, f) {
    const sc = this.sc, st = this.city.civics.get(L.fire.by), from = st && this.roadBy(st), to = from && this.roadBy(L); if (!to) return;
    const glow = (tex, tint, depth) => { const g = sc.add.image(0, 0, tex).setTint(tint).setBlendMode(Phaser.BlendModes.ADD).setDepth(depth).setAlpha(0).setVisible(false); g.setLighting?.(false); return g; };
    const m = { path: this.route(from, to), i: 0, t: 0, sp: 0, state: 'out', f, kk: null, kt: 0, a: 0, hold: 0, keys: {}, u: 0, w: 0 };
    m.s = sc.add.image(0, 0, 'glow').setScale(SCALE).setVisible(false);
    m.bar = [glow('glow', RED, 3.7), glow('glow', BLUE, 3.7)]; m.beam = glow('beam', 0xfff1cf, 3.2).setOrigin(0, 0.5);
    m.src = sc.night.add({ x: 0, y: 0, r: 170, color: RED, i: 0, z: 34, on: 1, night: false }); // the flashing bar, on the street and the walls
    m.head = sc.night.add({ x: 0, y: 0, r: 70, color: 0xfff1cf, i: 0.6, z: 10, on: 1, cone: 0, glow: m.beam, glowAlpha: 0.26 });
    f.truck = m; this.trucks.push(m);
  }
  park(m) { m.s.destroy(); for (const g of m.bar) g.destroy(); this.sc.night.remove(m.src); this.sc.night.remove(m.head); if (m.f.truck === m) m.f.truck = null; }
  drive(m, dt, t, town) {
    const sc = this.sc, path = m.path, last = path.length - 1, f = m.f;
    if (m.state === 'out' && f.done) { m.path = path.slice(0, Math.min(last, m.i + 1) + 1).reverse(); m.t = m.i < last ? 1 - m.t : 0; m.i = 0; m.state = 'back'; return this.drive(m, 0, t, town); } // the fire is over before it got there: home again
    if (m.state === 'spray') { m.sp = 0; if (f.done && (m.hold += dt) > 1.6) { m.path = [...path].reverse(); m.i = 0; m.t = 0; m.state = 'back'; return this.drive(m, 0, t, town); } }
    else if (m.i >= last) { m.sp = 0; if (m.state === 'out') m.state = 'spray'; else { m.a -= dt * 2.5; if (m.a <= 0) return false; } }
    else {
      const left = last - m.i - m.t; m.sp += Phaser.Math.Clamp(Math.min(SPEED, 0.5 + left * 2.2) - m.sp, -8 * dt, 3.2 * dt);
      m.t += m.sp * dt; while (m.t >= 1 && m.i < last) { m.i++; m.t -= 1; } if (m.i >= last) m.t = 0;
    }
    if (m.state !== 'back' || m.i < last) m.a = Math.min(1, m.a + dt * 3);
    // m.t runs from the middle of tile m.i to the middle of the next: past half way it is on the next tile, on the
    // way through it (ways.js), so it keeps to its lane and follows the curve of a bend
    const k = m.t >= 0.5 && m.i < last ? m.i + 1 : m.i, tt = k > m.i ? m.t - 1 : m.t, dir = (j) => [path[j + 1][0] - path[j][0], path[j + 1][1] - path[j][1]];
    if (m.wc?.path !== path) m.wc = { path, ways: new Map() };
    const din = k > 0 ? dir(k - 1) : null, w = m.wc.ways.get(k) ?? m.wc.ways.set(k, way(wayThrough(din, k < last ? dir(k) : din ?? [1, 0], SIDE))).get(k);
    const at = along(w, Math.max(0, Math.min(1, din ? tt + 0.5 : tt * 2)) * w.len), d = at.d; m.d = d;
    m.u = path[k][0] + 0.5 + at.p[0]; m.w = path[k][1] + 0.5 + at.p[1];
    const want = headingOf(d); m.kk ??= want; m.kt -= dt;
    if (m.kk !== want && m.kt <= 0) { const turn = ((want - m.kk + 12) % 8) - 4; m.kk = (m.kk + (turn < 0 ? 7 : 1)) % 8; m.kt = 0.06; }
    const p = toScreen(m.u, m.w); p.y -= lift(sc.terrain, m.u, m.w); m.x = p.x; m.y = p.y;
    const anim = m.sp > 0.05 ? 'drive' : 'idle', list = (m.keys[anim + m.kk] ||= ensureCar(sc, 'fire-engine', ENGINE, anim, m.kk)), key = list[Math.floor(t * CAR_FPS[anim]) % CAR_ANIMS[anim]];
    const depth = 3.5 + p.y / 1e5 + 1e-5; m.s.setTexture(key).setOrigin(...folkFeet(key)).setPosition(p.x, p.y).setDepth(depth).setAlpha(m.a).setVisible(town);
    // lights: the bar flashes red, then blue, on the way out and at the fire; headlights at night
    const ang = m.kk * Math.PI / 4, fu = Math.cos(ang), fv = Math.sin(ang), fx = (fu - fv) * 32, fy = (fu + fv) * 16, rot = Math.atan2(fy, fx), busy = m.state !== 'back', flash = Math.floor(t * 5.5) % 2;
    const dark = sc.night.dark, bx = p.x + fx * 0.17, by = p.y + fy * 0.17 - 13, side = [-Math.sin(rot) * 3, Math.cos(rot) * 1.5];
    m.bar.forEach((g, i) => { const on = busy && flash === i; g.setPosition(bx + side[0] * (i ? -1 : 1), by + side[1] * (i ? -1 : 1)).setDepth(depth + 1e-5).setScale(on ? 0.3 + 0.12 * dark : 0.1).setAlpha(m.a * (on ? 0.95 : busy ? 0.2 : 0)).setVisible(town && busy); });
    Object.assign(m.src, { x: bx, y: by + 10, color: flash ? BLUE : RED, i: busy ? m.a * (0.12 + 0.8 * dark) : 0 });
    const hx = p.x + fx * 0.3, hy = p.y + fy * 0.3 - 2; Object.assign(m.head, { x: hx, y: hy, cone: rot, on: m.a }); m.beam.setPosition(hx, hy + 2).setRotation(rot).setScale(0.6, 0.32); if (!town) m.beam.setVisible(false);
    // water on the fire: beads running along an arc from the engine to the building
    if (m.state === 'spray' && !f.done && town) {
      const x0 = p.x, y0 = p.y - 15, x1 = f.x, y1 = f.y - f.h * 0.55, mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 26 - Math.hypot(x1 - x0, y1 - y0) * 0.22, g = this.water;
      const at = (s) => [(1 - s) * (1 - s) * x0 + 2 * s * (1 - s) * mx + s * s * x1, (1 - s) * (1 - s) * y0 + 2 * s * (1 - s) * my + s * s * y1];
      g.lineStyle(2.2, WATER, 0.4).beginPath().moveTo(x0, y0); for (let s = 0.05; s <= 1.001; s += 0.05) g.lineTo(...at(s)); g.strokePath();
      for (let i = 0; i < 16; i++) { const s = ((i + t * 9) % 16) / 16, [x, y] = at(s); g.fillStyle(i % 3 ? WATER : 0xffffff, 0.95).fillCircle(x, y, 1.3 + s * 1.5); }
      f.wet = true;
      if ((m.hold2 = (m.hold2 || 0) + dt) > 0.16) { m.hold2 = 0; this.puff(x1 + (this.rand() - 0.5) * f.w * 0.4, y1 + (this.rand() - 0.5) * 10, { tint: STEAM, s0: 0.2, s1: 0.7, rise: 26 + this.rand() * 30, drift: 8, dur: 1.2, a: 0.6 }); }
    }
    return true;
  }

  // a puff of smoke or steam, as on a building site (see site.js)
  puff(x, y, { s0 = 0.3, s1 = 1, rise = 60, drift = 20, dur = 2.4, a = 0.55, tint = SMOKE } = {}) {
    if (this.puffs.length >= MAX_PUFFS) return;
    const img = this.spare.pop() ?? this.sc.add.image(0, 0, 'puff').setDepth(5.7);
    img.setTint(tint).setPosition(x, y).setScale(s0).setAlpha(0).setVisible(true);
    this.puffs.push({ img, x, y, s0, s1, rise, drift, dur, a, t: 0 });
  }
  near(x, y, m = 260) { const v = this.sc.cameras.main.worldView; return x > v.x - m && x < v.right + m && y > v.y - m && y < v.bottom + m; }

  // every frame: `t` the world's clock, `dt` the seconds it moved on, `town` false while a map view covers the town
  update(t, dt, town = true) {
    this.water.clear(); if (!this.fires.size && !this.trucks.length && !this.puffs.length) return;
    const dark = this.sc.night.dark;
    for (let i = this.trucks.length - 1; i >= 0; i--) { const m = this.trucks[i]; if (!this.drive(m, dt, t, town)) { this.park(m); this.trucks.splice(i, 1); } }
    for (const [key, f] of this.fires) {
      f.age += dt;
      // how fierce it is: it takes hold over a few seconds, sinks under the hose, and dies when it is out
      const goal = f.done ? 0 : f.wet && f.fate === 'saved' ? 0.4 : Math.min(1, 0.3 + f.age * 0.14);
      f.k += Phaser.Math.Clamp(goal - f.k, -dt * (f.done ? (f.saved ? 0.7 : 1.6) : 0.25), dt * 0.5);
      if (f.done && f.k <= 0.01) { this.drop(f); this.fires.delete(key); continue; }
      const on = town && this.near(f.x, f.y), flick = 0.8 + 0.2 * Math.sin(t * 11 + f.x) * Math.sin(t * 7.3);
      for (const q of f.flames) {
        const wave = 0.82 + 0.22 * Math.sin(t * q.sp + q.ph) + 0.1 * Math.sin(t * q.sp * 2.7 + q.ph * 3), grown = Phaser.Math.Clamp(f.k * 1.6 - (1 - q.at) * 0.35 * (f.done ? 0 : 1), 0, 1); // the low flames come first, the roof last
        q.s.setVisible(on && grown > 0.03).setScale(q.sz * grown * (0.92 + 0.1 * Math.sin(t * q.sp * 1.3 + q.ph)), q.sz * grown * wave * 1.25).setFlipX(Math.sin(t * 3.1 + q.ph) > 0).setAlpha(0.94);
      }
      f.glow.setVisible(on).setScale((1.5 + 0.7 * f.size) * (0.6 + 0.4 * f.k)).setAlpha(f.k * flick * (0.3 + 0.4 * dark));
      f.src.on = f.k * flick; f.src.i = 0.2 + 0.75 * dark;
      const img = this.builds?.get(key)?.img;
      if (img?.active && !f.done) { const v = Math.round(255 - 120 * Math.min(1, f.age / 45)); img.setTint((v << 16) | (Math.round(v * 0.93) << 8) | Math.round(v * 0.9)); f.gone = false; } // soot
      if (on && f.k > 0.1 && t >= f.next) {
        f.next = t + 0.09 + 0.14 * (1 - f.k);
        const steam = f.wet && !f.done && this.rand() < 0.35;
        this.puff(f.x + (this.rand() - 0.5) * f.w * 0.5, f.y - f.h * (0.6 + this.rand() * 0.4), { tint: steam ? STEAM : SMOKE, s0: 0.25 + 0.1 * f.size, s1: 0.9 + 0.35 * f.size + this.rand() * 0.4, rise: 70 + this.rand() * 70, drift: 26 + this.rand() * 30, dur: 2.4 + this.rand() * 1.4, a: (steam ? 0.5 : 0.7) * f.k });
      }
    }
    for (let i = this.puffs.length - 1; i >= 0; i--) {
      const p = this.puffs[i]; p.t += dt / p.dur;
      if (p.t >= 1) { p.img.setVisible(false); this.spare.push(p.img); this.puffs.splice(i, 1); continue; }
      const k = 1 - (1 - p.t) * (1 - p.t);
      p.img.setPosition(p.x + p.drift * k, p.y - p.rise * k).setScale(p.s0 + (p.s1 - p.s0) * k).setAlpha(p.a * (1 - p.t) * Math.min(1, p.t * 6)).setVisible(town);
    }
  }
  clear() {
    for (const m of this.trucks) this.park(m); this.trucks = [];
    for (const f of this.fires.values()) { f.gone = true; this.drop(f); } this.fires.clear();
    for (const p of this.puffs) { p.img.setVisible(false); this.spare.push(p.img); } this.puffs = []; this.water.clear();
  }
}
//# sourceURL=slop-town/src/fire.js
// People and cars: little 3D models in the iso view, like the birds and aircraft (see air.js), drawn in 8 headings.
// Nothing here is a fixed drawing. A person is a LOOK (sex, income, skin, hair, clothes) and a car is a RIDE (body type,
// paint, roof, glass, wheels): every part is chosen on its own, so any mix can be generated from a seed. Each model is
// then posed for one frame of an animation (walk, run, idle, coffee, eat; drive, idle) and drawn at one heading.
// Scale: one model unit is a person's height (FOLK_SIZE tiles) or a car's length (CAR_SIZE tiles); a gull is 0.28 tiles
// across the wings, so a person is a bit taller than a gull is wide and a car about two and a half people long.
import { loft, plate, part, shift, drawModel } from 'slop/air.js';
import { tone } from 'slop/kit.js';

export const FOLK_SIZE = 0.32, CAR_SIZE = 0.8;

// --- little vector kit -------------------------------------------------------------------------------------------
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const nrm = (a) => mul(a, 1 / (Math.hypot(...a) || 1));
const lerp = (a, b, t) => add(a, mul(sub(b, a), t));
const lit = (h, f) => '#' + [1, 3, 5].map((i) => Math.min(255, Math.round(parseInt(h.slice(i, i + 2), 16) * f)).toString(16).padStart(2, '0')).join('');
const pick = (r, a) => a[Math.floor(r() * a.length) % a.length];
const map = (p, f) => part(p.faces.map((q) => ({ ...q, P: q.P.map(f) })), p);

// a part built along +x from the origin, re-aimed to run from a to b
function aim(p, a, b) {
  const u = nrm(sub(b, a));
  let e1 = sub([0, 1, 0], mul(u, u[1])); if (Math.hypot(...e1) < 0.2) e1 = sub([1, 0, 0], mul(u, u[0]));
  e1 = nrm(e1); const e2 = cross(u, e1);
  return map(p, ([x, y, z]) => add(a, add(mul(u, x), add(mul(e1, y), mul(e2, z)))));
}
// a round limb from a to b, radius r0 to r1
const tube = (a, b, r0, r1, col, n = 8) => aim(loft([[0, r0, r0, 0], [Math.hypot(...sub(b, a)), r1, r1, 0]], col, n), a, b);
// an ellipsoid at c with half sizes rx, ry, rz
function ball(c, rx, ry, rz, col, n = 8) {
  const secs = [];
  for (let k = 0; k <= 6; k++) { const t = Math.PI * (1 - k / 6); secs.push([rx * Math.cos(t), ry * Math.sin(t), rz * Math.sin(t), 0]); }
  return shift(loft(secs, col, n), ...c);
}
// a box-ish body swept through sections [x, half width low, half width high, z low, z high]; col(segment, side): side 0
// is the right (+y) side, 1 the top, 2 the left, 3 the underside; side -1 an end
function hull(secs, col) {
  const ring = ([x, a, b, z0, z1]) => [[x, a, z0], [x, b, z1], [x, -b, z1], [x, -a, z0]];
  const R = secs.map(ring), faces = [], cf = typeof col === 'function' ? col : () => col;
  const push = (P, c) => { const Q = P.filter((p, i) => { const q = P[(i + 1) % P.length]; return p[0] !== q[0] || p[1] !== q[1] || p[2] !== q[2]; }); if (Q.length > 2) faces.push({ P: Q, col: c }); };
  for (let i = 0; i + 1 < R.length; i++) for (let j = 0; j < 4; j++) push([R[i][j], R[i][(j + 1) % 4], R[i + 1][(j + 1) % 4], R[i + 1][j]], cf(i, j));
  for (const i of [0, R.length - 1]) if (secs[i][4] - secs[i][3] > 0.01) push(R[i], cf(i, -1));
  return part(faces);
}

// --- people ------------------------------------------------------------------------------------------------------
export const SKIN = ['#ffdfc4', '#f3c9a5', '#e0a97d', '#c68642', '#a0673a', '#6f4430', '#4a2c20'];
export const HAIR = { black: '#1c1a2e', brown: '#3b2a22', chestnut: '#6b4430', auburn: '#8a3f2a', blond: '#d9b36a', grey: '#c8c8d8', ginger: '#c4562b' };
export const HAIRSTYLES = { m: ['short', 'short', 'curly', 'bald'], f: ['long', 'bob', 'bun', 'pony', 'curly'] };
export const TIERS = ['low', 'medium', 'high'];
// What each income wears: tops, bottoms, shoes and styles, from faded to bright to sharp.
const WARDROBE = [
  { tops: ['#8a8fa3', '#a0795f', '#6e8b74', '#b5a47a', '#7d7fa8', '#a35d5d', '#c9c3b0'], bottoms: ['#4a5878', '#5b5e6e', '#6f6a58', '#3f4a63'], shoes: ['#6b6f85', '#8c8a86', '#55526b'], styles: ['tee', 'tee', 'hoodie'], extra: ['cap', 'none', 'none'] },
  { tops: ['#3fb6ff', '#ff8a3d', '#2fbf8f', '#ffd23f', '#7a5cff', '#ff5d73', '#f6f7ff', '#46d39a'], bottoms: ['#3d4b7a', '#c9b79c', '#4d5663', '#7b5b88', '#2f6f8f'], shoes: ['#f6f7ff', '#3b3f63', '#a0522d', '#ff5d73'], styles: ['tee', 'shirt', 'shirt', 'jacket'], extra: ['none', 'none', 'bag'] },
  { tops: ['#232744', '#2f3a55', '#3b2f3f', '#5a5f78', '#1b1b2e', '#b3202f', '#1f6f6f', '#d8c3a5'], bottoms: null, shoes: ['#171829', '#3a2418'], styles: ['suit'], extra: ['case', 'case', 'bag', 'none'] },
];
// A person is three strata, each picked on its own and swappable: the BODY (sex, skin, height), the CLOTHES (top, bottoms,
// shoes, what is carried or worn on the head) and the HAIR (style, colour). A look is {body, clothes, hair}.
export const LAYERS = ['body', 'clothes', 'hair'];
export const makeBody = (r, sex = r() < 0.5 ? 'm' : 'f') => ({ sex, skin: pick(r, SKIN), h: 0.93 + r() * 0.14 });
export function makeClothes(r, tier = Math.floor(r() * 3), sex = 'm') {
  const w = WARDROBE[tier], top = pick(r, w.tops);
  let style = pick(r, w.styles);
  if (sex === 'f' && (tier === 2 ? r() < 0.35 : tier === 1 ? r() < 0.3 : r() < 0.15)) style = 'dress';
  const legs = style === 'suit' || style === 'dress' ? (sex === 'f' ? 'skirt' : 'long') : sex === 'f' ? pick(r, ['long', 'skirt', 'shorts']) : pick(r, ['long', 'long', 'shorts']);
  let extra = pick(r, w.extra); if (extra === 'cap' && sex === 'f') extra = 'none';
  return { tier, style, top, bottom: w.bottoms ? pick(r, w.bottoms) : lit(top, 0.97), legs, shoe: pick(r, w.shoes), extra, tie: pick(r, ['#ff5d73', '#3fb6ff', '#ffd23f', '#7a5cff', '#2fbf8f']) };
}
export const makeHair = (r, sex = 'm') => ({ style: pick(r, HAIRSTYLES[sex]), color: pick(r, Object.values(HAIR)) });
export function makeLook(r, tier = Math.floor(r() * 3), sex = r() < 0.5 ? 'm' : 'f') {
  const body = makeBody(r, sex);
  return { body, clothes: makeClothes(r, tier, sex), hair: makeHair(r, sex) };
}
// the same person with one stratum (or more) swapped, e.g. wear(look, { hair: { style: 'bun', color: '#1c1a2e' } }); a
// partial stratum is merged into the old one
export const wear = (look, over) => Object.fromEntries(LAYERS.map((k) => [k, { ...look[k], ...(over[k] || {}) }]));

// frames in each animation
export const FOLK_ANIMS = { idle: 4, walk: 8, run: 8, coffee: 4, eat: 4 };
export const FOLK_FPS = { idle: 3, walk: 9, run: 14, coffee: 3, eat: 3 };
const TAU = Math.PI * 2;
// A pose, in the person's frame (x forward, y right, z up), all legs and arms as angles in the x-z plane: a thigh or upper
// arm hangs straight down at 0 and swings forward when positive; the shin or forearm bends further on top of that.
function pose(anim, f) {
  const n = FOLK_ANIMS[anim], t = f / n * TAU, o = { th: [0, 0], kn: [0, 0], ar: [[0, 0.1], [0, 0.1]], lean: 0, nod: 0, hold: null }; // index 0 = right, 1 = left
  if (anim === 'walk' || anim === 'run') {
    const run = anim === 'run', A = run ? 0.72 : 0.5, K = run ? 1.1 : 0.8, S = run ? 0.85 : 0.45;
    for (const s of [0, 1]) { const p = t + s * Math.PI; o.th[s] = A * Math.sin(p); o.kn[s] = (run ? 0.2 : 0.1) + K * Math.max(0, Math.cos(p)) ** 1.4; o.ar[s] = [-S * Math.sin(p), run ? 1.4 : 0.35]; }
    o.lean = run ? 0.2 : 0.04;
  } else if (anim === 'idle') {
    o.th = [0.03, -0.03]; o.ar = [[0.04 * Math.sin(t), 0.12], [-0.04 * Math.sin(t), 0.12]]; o.lean = 0.012 * Math.sin(t); o.nod = 0.04 * Math.sin(t + 1);
  } else {
    const [a, e, nod] = [[0.25, 1.7, 0], [0.5, 2.1, 0], [0.65, anim === 'coffee' ? 2.35 : 2.4, anim === 'coffee' ? -0.16 : 0.1], [0.45, 1.9, 0]][f];
    o.th = [0.03, -0.03]; o.ar = [[a, e], [0.04, 0.15]]; o.nod = nod; o.hold = anim;
  }
  return o;
}
const L1 = 0.25, L2 = 0.25, A1 = 0.2, A2 = 0.19;
const dir = (a) => [Math.sin(a), 0, -Math.cos(a)];

// Bring a layer's parts a hair toward the viewer, so each is drawn just after the body part it wraps (same middle).
const bias = (parts, k) => parts.map((p) => ({ ...p, c: add(p.c, mul([1, 1, 32 / 26], k)) }));
// The model for one frame, as strata: { body, clothes, hair, held }, each a list of parts, all fitted to the same skeleton
// (x forward, y right, z up; a standing person is about 1 unit tall, feet at z = 0, hips over the origin). held is what is
// in the hands (a coffee, a burger), which belongs to the animation rather than to any of the three.
export function folkLayers(look, anim = 'idle', f = 0) {
  const { body: B, clothes: C, hair: H } = look, P = pose(anim, f), fem = B.sex === 'f', skin = B.skin, st = C.style;
  const body = [], clothes = [], hair = [], held = [];
  const sw = fem ? 0.098 : 0.115, hy = fem ? 0.055 : 0.05, lr = fem ? 0.9 : 1, E = 0.007; // E: how far clothes stand off the skin
  const legs = [0, 1].map((s) => {
    const y = (s ? -1 : 1) * hy, hip = [0, y, 0], knee = add(hip, mul(dir(P.th[s]), L1)), ank = add(knee, mul(dir(P.th[s] - P.kn[s]), L2));
    return { hip, knee, ank };
  });
  const lift = 0.035 - Math.min(legs[0].ank[2], legs[1].ank[2]), up = (p) => add(p, [0, 0, lift]);
  const cover = C.legs === 'long' ? 2 : C.legs === 'shorts' ? 0.6 : 0.3, bot = C.bottom;
  // a tube from a to b over the first part (0..1) of the way only
  const part1 = (a, b, r0, r1, col, frac) => { if (frac <= 0) return []; if (frac >= 1) return [tube(a, b, r0, r1, col)]; const m = lerp(a, b, frac); return [tube(a, m, r0, r0 + (r1 - r0) * frac, col)]; };
  for (const s of [0, 1]) {
    const { hip, knee, ank } = legs[s], Hp = up(hip), K = up(knee), N = up(ank);
    body.push(tube(Hp, K, 0.052 * lr, 0.041 * lr, skin), tube(K, N, 0.041 * lr, 0.03 * lr, skin), shift(loft([[-0.04, 0.026, 0.022, 0], [0, 0.034, 0.026, 0], [0.1, 0.03, 0.018, -0.005], [0.14, 0.016, 0.01, -0.012]], skin, 8), N[0], N[1], N[2] - 0.022));
    clothes.push(...part1(Hp, K, (0.052 * lr) + E, (0.041 * lr) + E, bot, Math.min(1, cover)), ...part1(K, N, (0.041 * lr) + E, (0.03 * lr) + E, bot, Math.max(0, Math.min(1, cover - 1))));
    clothes.push(shift(loft([[-0.04, 0.03, 0.026, 0], [0, 0.04, 0.03, 0], [0.1, 0.036, 0.022, -0.005], [0.14, 0.02, 0.014, -0.012]], C.shoe, 8), N[0], N[1], N[2] - 0.022));
  }
  // spine, tipped forward by the lean
  const base = up([0, 0, 0]), LT = 0.33, u = [Math.sin(P.lean), 0, Math.cos(P.lean)], top = add(base, mul(u, LT)), at = (d, y = 0) => add(add(base, mul(u, d)), [0, y, 0]);
  const dress = st === 'dress', cloth = C.top, long = st !== 'tee', pale = lit(cloth, 1.12);
  const secs = fem ? [[0, 0.1, 0.065, 0], [0.1, 0.075, 0.055, 0], [0.22, 0.088, 0.06, 0], [LT, sw, 0.058, 0]] : [[0, 0.095, 0.065, 0], [0.12, 0.088, 0.06, 0], [0.22, 0.105, 0.07, 0], [LT, sw, 0.065, 0]];
  body.push(aim(loft(secs, skin, 12), base, top));
  const front = (i, j) => (j === 9 || j === 10) && i === 2 ? (st === 'suit' ? '#f6f7ff' : st === 'shirt' ? pale : null) : null;
  clothes.push(aim(loft(secs.map(([x, r, h, z]) => [x, r + E * 0.6, h + E * 0.6, z]), (i, j) => front(i, j) || (i === 0 && !dress ? bot : cloth), 12), base, top));
  if (st === 'suit' && !fem) clothes.push(shift(tube(at(0.28), at(0.1), 0.012, 0.016, C.tie, 6), 0.065, 0, 0));
  if (dress || C.legs === 'skirt') { const w = at(0.12), hem = dress ? 0.3 : 0.22; clothes.push(tube(w, add(w, [0, 0, -hem]), (fem ? 0.088 : 0.1) + E, (fem ? 0.135 : 0.14) + E, dress ? cloth : bot, 10)); }
  // arms
  const shoulder = (s) => add(at(LT - 0.03), [0, (s ? -1 : 1) * (sw + 0.012), 0]), hands = [];
  for (const s of [0, 1]) {
    const [a, e] = P.ar[s], sh = shoulder(s), el = add(sh, mul(dir(a), A1)), wr = add(el, mul(dir(a + e), A2));
    body.push(ball(sh, 0.044, 0.044, 0.044, skin), tube(sh, el, 0.034, 0.027, skin), tube(el, wr, 0.027, 0.021, skin), ball(wr, 0.028, 0.026, 0.028, skin));
    clothes.push(ball(sh, 0.05, 0.05, 0.05, cloth), tube(sh, el, 0.037, 0.03, cloth));
    if (long) clothes.push(tube(el, wr, 0.03, 0.024, cloth));
    hands[s] = wr;
  }
  // neck and head
  const neck = at(LT + 0.01), hd = add(base, mul([Math.sin(P.lean + P.nod), 0, Math.cos(P.lean + P.nod)], LT + 0.115)), hr = 0.087;
  body.push(tube(neck, add(neck, mul(u, 0.05)), 0.036, 0.034, skin), ball(hd, hr, hr * 0.9, hr * 1.05, skin, 10));
  for (const sd of [1, -1]) body.push(ball(add(hd, [hr * 0.92, sd * 0.032, 0.012]), 0.007, 0.007, 0.009, '#2b2f63', 5));
  if (st === 'shirt' || st === 'suit' || st === 'jacket') clothes.push(tube(add(neck, [0, 0, -0.012]), add(neck, [0, 0, 0.022]), 0.05, 0.045, st === 'suit' ? '#f6f7ff' : pale, 8));
  if (C.extra === 'cap') {
    const cc = C.tier === 0 ? '#ff5d73' : '#3fb6ff';
    clothes.push(ball(add(hd, [-0.006, 0, 0.02]), hr * 1.08, hr * 0.98, hr * 0.95, cc, 10), shift(plate([[0.06, 0.05], [0.16, 0.035], [0.16, -0.035], [0.06, -0.05]], 'xy', 0, 0.01, lit(cc, 0.8)), hd[0], hd[1], hd[2] + 0.028));
  }
  if (H.style !== 'bald') hair.push(...hairParts(H, hd, hr, C.extra === 'cap'));
  // what is carried
  const R = hands[0], Lh = hands[1], v = (p, x, z) => add(p, [x, 0, z]);
  if (P.hold === 'coffee') held.push(tube(v(R, 0.012, -0.03), v(R, 0.012, 0.045), 0.026, 0.032, '#f6f7ff', 8), tube(v(R, 0.012, -0.005), v(R, 0.012, 0.025), 0.0275, 0.0305, '#b8845a', 8), tube(v(R, 0.012, 0.045), v(R, 0.012, 0.056), 0.034, 0.034, '#3b3f63', 8));
  if (P.hold === 'eat') held.push(tube(v(R, 0.03, -0.012), v(R, 0.03, -0.003), 0.04, 0.04, '#d9a05b', 8), tube(v(R, 0.03, -0.003), v(R, 0.03, 0.008), 0.042, 0.042, '#7a3b2a', 8), tube(v(R, 0.03, 0.008), v(R, 0.03, 0.014), 0.044, 0.044, '#5fcf6a', 8), tube(v(R, 0.03, 0.014), v(R, 0.03, 0.03), 0.04, 0.036, '#e0a85f', 8));
  if (!P.hold && (C.extra === 'case' || C.extra === 'bag')) {
    const col = C.extra === 'case' ? '#3a2418' : lit(cloth === '#f6f7ff' ? '#b3202f' : C.shoe, 1.1);
    clothes.push(shift(hull(C.extra === 'case' ? [[-0.06, 0.022, 0.022, -0.14, 0], [0.06, 0.022, 0.022, -0.14, 0]] : [[-0.04, 0.02, 0.02, -0.14, -0.02], [0.04, 0.02, 0.02, -0.14, -0.02]], col), Lh[0], Lh[1] - 0.035, Lh[2]));
  }
  return { body, clothes: bias(clothes, 0.003), hair: bias(hair, 0.006), held: bias(held, 0.009) };
}
function hairParts(H, hd, hr, capped) {
  const c = H.color, out = [], s = H.style;
  const cap = (k = 1.07, back = 0.016, z = 0.018) => ball(add(hd, [-back, 0, z]), hr * k, hr * 0.96 * k, hr * 0.98 * k, c, 10);
  if (s === 'short') out.push(cap(1.04, 0.012, capped ? 0.0 : 0.02));
  if (s === 'curly') out.push(cap(capped ? 1.05 : 1.2, 0.01, 0.025), ball(add(hd, [-0.03, 0.06, 0.0]), 0.05, 0.05, 0.05, c), ball(add(hd, [-0.03, -0.06, 0.0]), 0.05, 0.05, 0.05, c));
  if (s === 'long') out.push(cap(1.08, 0.02, 0.018), tube(add(hd, [-0.055, 0, 0.0]), add(hd, [-0.075, 0, -0.2]), 0.075, 0.06, c, 8));
  if (s === 'bob') out.push(cap(1.1, 0.018, 0.016), tube(add(hd, [-0.04, 0, -0.01]), add(hd, [-0.05, 0, -0.09]), 0.095, 0.085, c, 10));
  if (s === 'bun') out.push(cap(1.06, 0.016, 0.016), ball(add(hd, [-0.06, 0, 0.085]), 0.04, 0.04, 0.04, c));
  if (s === 'pony') out.push(cap(1.06, 0.016, 0.016), tube(add(hd, [-0.08, 0, 0.03]), add(hd, [-0.14, 0, -0.1]), 0.03, 0.018, c, 6));
  return out;
}
// the whole person, or only some strata (e.g. ['body'] or ['clothes', 'hair'])
export const folkModel = (look, anim = 'idle', f = 0, layers = [...LAYERS, 'held']) => { const L = folkLayers(look, anim, f); return layers.flatMap((k) => L[k] || []); };
export const folkHeading = (k) => k * Math.PI / 4;
// the picture of a person (or their shadow) doing frame f of an animation, walking or facing along heading k (0..7)
export const drawFolk = (look, anim, f, k, shadow = false, layers) => drawModel(folkModel(look, anim, f, layers), folkHeading(k), FOLK_SIZE * look.body.h, shadow);

// --- cars --------------------------------------------------------------------------------------------------------
// Body types: lower hull sections [x, half width low, high, z low, z high], then a cabin the same way. Half width 0.22,
// length 1. Wheels sit at x = ±wb with radius wr.
export const CAR_TYPES = {
  hatch: { name: 'hatchback', body: [[-0.47, 0.19, 0.18, 0.07, 0.17], [-0.4, 0.22, 0.2, 0.06, 0.2], [0.28, 0.22, 0.2, 0.06, 0.2], [0.47, 0.19, 0.17, 0.07, 0.15]], cabin: [[-0.4, 0.2, 0.2, 0.2, 0.2], [-0.32, 0.2, 0.16, 0.2, 0.34], [0.04, 0.2, 0.16, 0.2, 0.35], [0.22, 0.2, 0.2, 0.2, 0.2]], wb: 0.3, wr: 0.08, tiers: [0, 1] },
  sedan: { name: 'sedan', body: [[-0.5, 0.2, 0.19, 0.07, 0.17], [-0.43, 0.22, 0.2, 0.06, 0.2], [0.34, 0.22, 0.2, 0.06, 0.19], [0.5, 0.19, 0.17, 0.07, 0.15]], cabin: [[-0.36, 0.2, 0.2, 0.2, 0.2], [-0.2, 0.2, 0.16, 0.2, 0.34], [0.06, 0.2, 0.16, 0.2, 0.34], [0.26, 0.2, 0.2, 0.19, 0.19]], wb: 0.31, wr: 0.082, tiers: [0, 1, 2] },
  suv: { name: 'SUV', body: [[-0.48, 0.2, 0.2, 0.09, 0.22], [-0.44, 0.23, 0.22, 0.08, 0.25], [0.32, 0.23, 0.22, 0.08, 0.25], [0.48, 0.2, 0.19, 0.09, 0.2]], cabin: [[-0.44, 0.22, 0.2, 0.25, 0.25], [-0.4, 0.22, 0.18, 0.25, 0.4], [0.1, 0.22, 0.18, 0.25, 0.4], [0.28, 0.22, 0.22, 0.2, 0.2]], wb: 0.3, wr: 0.095, tiers: [1, 2] },
  coupe: { name: 'sports coupe', body: [[-0.5, 0.19, 0.18, 0.05, 0.14], [-0.44, 0.22, 0.2, 0.05, 0.16], [0.36, 0.22, 0.19, 0.05, 0.14], [0.5, 0.19, 0.15, 0.05, 0.1]], cabin: [[-0.3, 0.2, 0.2, 0.15, 0.15], [-0.12, 0.2, 0.14, 0.15, 0.27], [0.04, 0.2, 0.14, 0.15, 0.27], [0.26, 0.2, 0.2, 0.13, 0.13]], wb: 0.3, wr: 0.088, tiers: [2] },
  // not traffic: sent out by a fire station (see fire.js). Longer than a car: a cab, a pump body and a ladder.
  engine: { name: 'fire engine', body: [[-0.62, 0.22, 0.22, 0.1, 0.22], [-0.6, 0.235, 0.235, 0.08, 0.25], [0.57, 0.235, 0.235, 0.08, 0.25], [0.62, 0.22, 0.21, 0.1, 0.22]], cabin: [[0.2, 0.228, 0.228, 0.25, 0.25], [0.21, 0.228, 0.215, 0.25, 0.47], [0.47, 0.228, 0.215, 0.25, 0.47], [0.58, 0.228, 0.228, 0.25, 0.27]], wb: 0.4, wr: 0.092, tiers: [] },
};
export const PAINT = [
  ['#a9a38c', '#7d8aa0', '#b86a5a', '#cfd3d8', '#6f8f6a', '#8c8fa3', '#b59b6a'], // low: faded
  ['#ff5d73', '#3fb6ff', '#ffd23f', '#f6f7ff', '#7a5cff', '#2fbf8f', '#ff8a3d', '#8c9bb5'], // medium: bright
  ['#1d2040', '#b3202f', '#f6f7ff', '#1c3a73', '#2a2a2a', '#c9a24a', '#5b2a86', '#0e6e5d'], // high: deep and glossy
];
export function makeRide(r, tier = Math.floor(r() * 3)) {
  const types = Object.keys(CAR_TYPES).filter((k) => CAR_TYPES[k].tiers.includes(tier)), type = pick(r, types), body = pick(r, PAINT[tier]);
  const two = tier === 2 ? r() < 0.4 : tier === 1 ? r() < 0.2 : false;
  return { tier, type, body, roof: two ? pick(r, ['#1d2040', '#f6f7ff', '#2a2a2a']) : body, glass: tier === 2 ? '#1e2340' : tier === 1 ? '#3a4f8f' : '#55649a', rim: tier === 2 ? '#e8ebfa' : tier === 1 ? '#c9cde8' : '#8d93b5', big: tier === 2, stripe: tier === 2 && type_is(type, 'coupe') && r() < 0.6 ? pick(r, ['#f6f7ff', '#ffd23f']) : null, rack: tier === 1 && type_is(type, 'suv') && r() < 0.5, wear: tier === 0 ? 1 : 0 };
}
const type_is = (a, b) => a === b;
// the fire service's ride: red, with a white band, a ladder on the pump body and a light bar on the cab
export const ENGINE = { tier: 1, type: 'engine', body: '#d9202e', roof: '#d9202e', glass: '#243056', rim: '#e8ebfa', big: false, stripe: null, rack: false, wear: 0, fire: true };
export const CAR_ANIMS = { drive: 4, idle: 2 };
export const CAR_FPS = { drive: 12, idle: 2 };

export function carModel(ride, anim = 'drive', f = 0, k = 1) {
  const T = CAR_TYPES[ride.type], idle = anim === 'idle', bob = idle ? (f ? 0.004 : 0) : (f % 2 ? 0.003 : 0), parts = [];
  const paint = ride.body, roof = ride.roof, glass = ride.glass, wr = T.wr * (ride.big ? 1.12 : 1);
  parts.push(hull(T.body, (i, j) => (j === 3 ? '#2a2d4a' : paint)));
  parts.push(hull(T.cabin, (i, j) => (j === 1 ? (i === 1 ? roof : glass) : j === 0 || j === 2 ? (i === 1 ? glass : paint) : j === -1 ? glass : paint)));
  if (ride.stripe) { const b = T.body, h = (z) => z + 0.004; parts.push(hull(b.map(([x, , , , z1], i) => [x, 0.035, 0.035, h(z1) - 0.002, h(z1) + 0.004]).slice(1, 4), ride.stripe)); }
  if (ride.fire) {
    const on = (p, o) => part(p.faces, o); // drawn over the body: the band just after it, what stands on the roof last
    parts.push(hull([[-0.6, 0.228, 0.228, 0.25, 0.43], [0.2, 0.228, 0.228, 0.25, 0.43]], paint)); // pump body
    const side = Math.cos(k * Math.PI / 4) - Math.sin(k * Math.PI / 4); // which side the viewer sees, as for the wheels
    for (const sd of [1, -1]) parts.push(on(map(hull([[-0.6, 0.004, 0.004, 0.19, 0.25], [0.57, 0.004, 0.004, 0.19, 0.25]], '#f6f7ff'), ([x, y, z]) => [x, y + sd * 0.233, z]), { layer: Math.abs(side) < 0.1 ? 0 : (side > 0) === (sd > 0) ? 0.005 : -0.5 })); // a white band along each side
    for (const sd of [1, -1]) parts.push(on(map(hull([[-0.64, 0.012, 0.012, 0.445, 0.475], [0.16, 0.012, 0.012, 0.445, 0.475]], '#e6e9fb'), ([x, y, z]) => [x, y + sd * 0.09, z]), { top: true })); // ladder rails
    for (let q = 0; q < 7; q++) parts.push(on(hull([[-0.6 + q * 0.12, 0.09, 0.09, 0.45, 0.468], [-0.585 + q * 0.12, 0.09, 0.09, 0.45, 0.468]], '#c3c8e0'), { top: true })); // rungs
    for (const sd of [1, -1]) parts.push(on(map(hull([[0.3, 0.07, 0.07, 0.47, 0.515], [0.38, 0.07, 0.07, 0.47, 0.515]], sd > 0 ? '#ff3b4a' : '#3f8cff'), ([x, y, z]) => [x, y + sd * 0.08, z]), { top: true })); // light bar: red and blue
  }
  if (ride.rack) parts.push(hull([[-0.3, 0.17, 0.17, 0.4, 0.42], [0.06, 0.17, 0.17, 0.4, 0.42]], '#3b3f63'));
  if (ride.tier === 2 && ride.type === 'coupe') parts.push(plate([[-0.4, 0.2], [-0.52, 0.2], [-0.52, -0.2], [-0.4, -0.2]], 'xy', 0.17, 0.01, ride.body));
  // lamps: white at the front, red at the back (bright when idling, with the brakes on)
  const hx = T.body[T.body.length - 1][0], tx = T.body[0][0], hz = T.body[T.body.length - 1][4], tz = T.body[0][4];
  for (const sd of [1, -1]) {
    parts.push(hull([[hx - 0.01, 0.03, 0.03, hz - 0.045, hz - 0.01], [hx + 0.012, 0.025, 0.025, hz - 0.04, hz - 0.015]].map(([x, a, b, z0, z1]) => [x, a, b, z0, z1]), '#fff6c8'));
    parts[parts.length - 1] = map(parts[parts.length - 1], ([x, y, z]) => [x, y * 1 + sd * 0.14, z]);
    const lamp = hull([[tx + 0.012, 0.035, 0.035, tz - 0.05, tz - 0.012], [tx - 0.012, 0.03, 0.03, tz - 0.045, tz - 0.015]], idle ? '#ff9aa4' : '#c0283a');
    parts.push(map(lamp, ([x, y, z]) => [x, y + sd * 0.15, z]));
  }
  // wheels: a tyre, a rim and five spokes that turn as it rolls
  const ang = (anim === 'drive' ? f : 0) * (TAU / 5 / 4) * 1;
  const oct = (r, rot = 0, n = 10) => Array.from({ length: n }, (_, i) => [Math.cos(i / n * TAU + rot) * r, Math.sin(i / n * TAU + rot) * r]);
  for (const x of [T.wb, -T.wb]) for (const sd of [1, -1]) {
    const cz = wr, at = (pts) => pts.map(([a, b]) => [x + a, cz + b]), d = sd * 0.19, near = Math.cos(k * Math.PI / 4) - Math.sin(k * Math.PI / 4), layer = Math.abs(near) < 0.1 ? 0 : (near > 0) === (sd > 0) ? 1 : -1;
    const wheel = [];
    wheel.push(plate(at(oct(wr)), 'xz', d, 0.06, '#2a2d4a'));
    wheel.push(plate(at(oct(wr * 0.62, 0.3, 12)), 'xz', d + sd * 0.032, 0.006, ride.rim));
    for (let q = 0; q < 5; q++) { const a = ang + q * TAU / 5, s = wr * 0.58, w = 0.012; wheel.push(plate(at([[-Math.sin(a) * w, Math.cos(a) * w], [Math.sin(a) * w, -Math.cos(a) * w], [Math.cos(a) * s + Math.sin(a) * w, Math.sin(a) * s - Math.cos(a) * w], [Math.cos(a) * s - Math.sin(a) * w, Math.sin(a) * s + Math.cos(a) * w]]), 'xz', d + sd * 0.037, 0.005, lit(ride.rim, 0.55))); }
    parts.push(...wheel.map((p, q) => part(p.faces, { layer: layer + (q ? (q === 1 ? 0.01 : 0.02) : 0) })));
  }
  return parts.map((p) => shift(p, 0, 0, bob));
}
export const drawCar = (ride, anim, f, k, shadow = false) => drawModel(carModel(ride, anim, f, k), folkHeading(k), CAR_SIZE, shadow);

// textures are made on demand: person/<id>/<anim>/<heading>/<frame>; returns the keys of a whole animation at a heading
const FEET = {};
export const folkFeet = (key) => FEET[key];
export function ensureFolk(scene, id, look, anim, k) {
  return Array.from({ length: FOLK_ANIMS[anim] }, (_, f) => {
    const key = `${id}.${anim}${k}f${f}`;
    if (!scene.textures.exists(key)) { const b = drawFolk(look, anim, f, k); FEET[key] = b.foot; scene.textures.addCanvas(key, b.canvas); }
    return key;
  });
}
export function ensureCar(scene, id, ride, anim, k) {
  return Array.from({ length: CAR_ANIMS[anim] }, (_, f) => {
    const key = `${id}.${anim}${k}f${f}`;
    if (!scene.textures.exists(key)) { const b = drawCar(ride, anim, f, k); FEET[key] = b.foot; scene.textures.addCanvas(key, b.canvas); }
    return key;
  });
}
//# sourceURL=slop-town/src/folk.js
// Homes: a barebones 1x1 house built from a stone plinth, a box of walls and a roof, drawn in the game's iso projection
// and lit from the upper left like everything else. Everything about a home comes from a small spec (shape plus
// colours): a theme recolours every home, and each tile rolls its own shape and picks from the theme's palette.
import { rng } from 'slop/iso.js';
import { kit } from 'slop/kit.js';

export const THEMES = {
  meadow: { label: 'Meadow', walls: ['#fff1d6', '#ffd9bd', '#d9f3e4', '#d4e8ff', '#fff7e8'], roofs: ['#e85d5d', '#3e6fd8', '#2fa39b', '#8d5bd6', '#f08a3c'], doors: ['#6b3fa0', '#2b4c9b', '#c2410c', '#1f7a6a'], trim: '#ffffff', glass: '#4a6fd1', base: '#a9acc9', chimney: '#c8644f' },
  seaside: { label: 'Seaside', walls: ['#f6f9ff', '#dff1ff', '#fff3e8', '#e3fbf6'], roofs: ['#2c4f9e', '#1c8a9e', '#e2574c', '#3a3f7a'], doors: ['#ffb238', '#e2574c', '#2c4f9e'], trim: '#ffffff', glass: '#2f6fb8', base: '#c9cfe6', chimney: '#8a93b8' },
  autumn: { label: 'Autumn', walls: ['#e9a57f', '#f3c99b', '#d98a6c', '#f6dfb8'], roofs: ['#7a3b2e', '#5b4a8a', '#3d5a3a', '#9c5a2b'], doors: ['#3d5a3a', '#7a3b2e', '#2b3566'], trim: '#fff3dc', glass: '#3b4f8f', base: '#9b8e8a', chimney: '#8f4a3a' },
  candy: { label: 'Candy', walls: ['#ffd1e8', '#d8c9ff', '#c9f3ff', '#fff1a8', '#c8f7d4'], roofs: ['#ff5fa2', '#7a5cff', '#28b6d6', '#ff8a3d'], doors: ['#7a5cff', '#ff5fa2', '#28b6d6'], trim: '#ffffff', glass: '#5a4fcf', base: '#c3b8e0', chimney: '#ff8fb3' },
};
export const SHAPES = ['gable', 'hip', 'flat'];

// A random home from a seed. theme: a THEMES key, or 'mixed' for a random theme per home.
export function homeSpec(seed, theme = 'meadow') {
  const r = rng(seed), pick = (a) => a[Math.floor(r() * a.length)];
  const t = theme === 'mixed' || !THEMES[theme] ? pick(Object.keys(THEMES)) : theme, p = THEMES[t];
  const shape = r() < 0.55 ? 'gable' : r() < 0.7 ? 'hip' : 'flat';
  const w = 0.54 + r() * 0.14, d = Math.min(w, 0.46 + r() * 0.14);
  return {
    theme: t, shape, turn: r() < 0.5, w: +w.toFixed(2), d: +d.toFixed(2), storeys: r() < 0.3 ? 2 : 1,
    pitch: shape === 'flat' ? 0 : 7 + Math.floor(r() * 4), chimney: shape !== 'flat' && r() < 0.5, door: r() < 0.5 ? 'u' : 'v',
    wall: pick(p.walls), roof: pick(p.roofs), doorCol: pick(p.doors), trim: p.trim, glass: p.glass, base: p.base, chimneyCol: p.chimney, drop: 0,
  };
}
export const describe = (s) => `${THEMES[s.theme]?.label ?? s.theme} · ${s.shape} roof · ${s.storeys} storey${s.storeys > 1 ? 's' : ''}${s.chimney ? ' · chimney' : ''} · ${s.w}×${s.d} tile${s.drop ? ` · on ${s.drop}px slope` : ''}`;

// Draws one home spec. Returns { canvas, foot }: foot is the ground point (the tile's middle) as a fraction.
export function drawHome(spec) {
  const K = kit(1, 1, spec.turn, 70), { w, d } = spec, H = 2 + spec.storeys * 13, hw = w / 2, hd = d / 2;
  K.box(-hw - 0.03, hw + 0.03, -hd - 0.03, hd + 0.03, -spec.drop, 2, spec.base); // plinth, down to the lowest ground
  const b = K.box(-hw, hw, -hd, hd, 2, H, spec.wall);
  // windows and the door, on the two front walls
  for (const [side, len] of [['u', d], ['v', w]]) {
    const n = len > 0.55 ? 2 : 1, a0 = side === 'u' ? -hd : -hw;
    for (let k = 0; k < spec.storeys; k++) for (let i = 0; i < n; i++) {
      const s = a0 + len * (i + 1) / (n + 1), z = 2 + k * 13 + 6.5;
      if (k === 0 && side === spec.door && i === n - 1) { // the door takes the last ground floor slot
        K.panel(b, side, s - 0.095, s + 0.095, 2, 12.2, spec.trim); K.panel(b, side, s - 0.075, s + 0.075, 2, 11.2, spec.doorCol);
        K.steps(side, s - 0.08, s + 0.08, (side === 'u' ? hw : hd) + 0.03, 2, -spec.drop, spec.base); // down from the plinth to the ground
        continue;
      }
      K.win(b, side, s, z, 0.07, 3.2, { trim: spec.trim, glass: spec.glass });
    }
  }
  if (spec.shape === 'flat') {
    K.box(-hw - 0.03, hw + 0.03, -hd - 0.03, hd + 0.03, H, H + 3, spec.roof);
    K.box(-hw * 0.3, hw * 0.2, -hd * 0.4, hd * 0.1, H + 3, H + 6, spec.trim); // a little rooftop box
    return K.done();
  }
  const R = K.roof(b, spec.pitch, spec.shape === 'hip', spec.roof, spec.wall);
  if (spec.chimney) { // on the front slope; its foot follows the roof
    const cu = (spec.shape === 'hip' ? 0 : hw * 0.45) * (spec.door === 'u' ? 1 : -1), v0 = hd * 0.3, v1 = v0 + 0.1;
    K.box(cu - 0.05, cu + 0.05, v0, v1, R.z(v1), R.top + 5, spec.chimneyCol);
  }
  return K.done();
}
//# sourceURL=slop-town/src/homes.js
// The HUD's numbers: the clock (pause / play / FF / FFF, up to 3x), Slop Coins, what the town makes in a year, its
// residents and the three demands. It also keeps the time: a week is 60s at Play (the speed buttons multiply that), a
// year is 40 weeks, and one orbital day on this world is 5 weeks, so dawn to dawn takes 5 minutes at Play. Each time
// the clock passes a tick of the town (sim.js: four a week) the town is moved on.
export const WEEK = 60, WEEKS_PER_YEAR = 40, WEEKS_PER_DAY = 5, DAWN = 0.3; // the game starts a little after sunrise
const SPEEDS = [0, 1, 2, 3];
const NAMES = { r: 'Residential', c: 'Commercial', i: 'Industrial' };
export const fmt = (n) => { const a = Math.abs(n); return a > 99999 ? (n / 1e6).toFixed(a > 999999 ? 1 : 2) + 'M' : Math.round(n).toLocaleString('en-US'); };
// Money is shown by the month or by the year (the budget and the net chip follow the same choice, kept between visits).
const PER = 'slop-town:period';
let period = (() => { try { return localStorage.getItem(PER) === 'year' ? 'year' : 'month'; } catch { return 'month'; } })();
export const getPeriod = () => period;
export const setPeriod = (p) => { period = p === 'year' ? 'year' : 'month'; try { localStorage.setItem(PER, period); } catch { /* no room */ } dispatchEvent(new Event('slop-period')); };
// a yearly figure as the chosen period's: a month is weeks_per_month / weeks_per_year of it
export const perPeriod = (E, yearly, p = period) => (p === 'year' ? yearly : yearly * E.time.weeks_per_month / E.time.weeks_per_year);
export const signed = (n) => (n >= 0 ? '+' : '−') + fmt(Math.abs(n));

export function createHud($, typing) {
  const offset = +(new URLSearchParams(location.search).get('week') || 0); // shifts the time of day only
  let speed = 1, resume = 1, shown = 0, weeks = 0, last = performance.now(), city = null;
  const sp = $('speed');
  for (const [txt, v, name] of [['⏸', 0, 'Pause'], ['▶', 1, 'Play'], ['▶▶', 2, 'FF'], ['▶▶▶', 3, 'FFF']]) {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.title = name; b.setAttribute('aria-label', name); b.dataset.v = v; sp.append(b);
  }
  const setSpeed = (v) => { speed = v; if (v) resume = v; sp.classList.toggle('paused', !v); for (const b of sp.children) b.setAttribute('aria-pressed', String(+b.dataset.v === v)); };
  sp.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { setSpeed(+b.dataset.v); b.blur(); } });
  setSpeed(1);
  $('netchip').addEventListener('click', () => setPeriod(period === 'year' ? 'month' : 'year'));
  addEventListener('slop-period', () => paint());
  addEventListener('keydown', (e) => {
    if (typing()) return;
    if (e.key === ' ') { e.preventDefault(); setSpeed(speed ? 0 : resume); }
    else if (e.key === '+' || e.key === '=') setSpeed(Math.min(3, Math.max(1, speed + 1)));
    else if (e.key === '-') setSpeed(Math.max(1, speed - 1));
  });

  const bar = (z, v) => {
    const i = document.querySelector(`.bar[data-z="${z}"] i`), tr = i.parentNode;
    i.classList.toggle('neg', v < 0); i.style.height = (Math.abs(v) / 100 * tr.clientHeight / 2) + 'px';
    tr.parentNode.title = `${NAMES[z]} demand: ${v > 15 ? 'wants more' : v < -15 ? 'has too much' : 'balanced'} (${v > 0 ? '+' : ''}${v})`;
  };
  const showCoins = () => { const v = Math.round(shown); $('coins').textContent = fmt(v); $('coins').closest('.hchip').classList.toggle('neg', v < 0); };
  // everything but the coins, which are eased every frame
  const paint = () => {
    if (!city) return;
    const net = city.budget.net, w = Math.floor(city.week);
    $('net').textContent = signed(perPeriod(city.E, net)); $('netlabel').textContent = period === 'year' ? 'a year' : 'a month'; $('arrow').textContent = net >= 0 ? '▲' : '▼'; $('netchip').classList.toggle('neg', net < 0);
    $('year').textContent = `Year ${Math.floor(w / WEEKS_PER_YEAR) + 1} · Month ${Math.floor((w % WEEKS_PER_YEAR) / city.E.time.weeks_per_month) + 1} · Wk ${(w % WEEKS_PER_YEAR) % city.E.time.weeks_per_month + 1}`;
    $('pop').textContent = fmt(city.stats.residents);
    for (const z of 'rci') bar(z, Math.round(city.dem[z] * 100));
  };

  return {
    // a new town, or one loaded: the clock carries on from its week
    attach(c) { city = c; weeks = c ? c.week : 0; shown = c ? c.coins : 0; last = performance.now(); showCoins(); paint(); },
    // once a frame. Returns how many ticks the town moved on (0 most frames).
    tick() {
      const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now; // wall clock, so a slow frame rate can't slow the town
      if (!city) return 0;
      shown += (city.coins - shown) * Math.min(1, dt * 8); if (Math.abs(city.coins - shown) < 1) shown = city.coins; showCoins();
      if (city.lost) return 0;
      weeks += dt * SPEEDS[speed] / WEEK;
      let n = 0; while (city.ticks < Math.floor(weeks * city.tpw) && n < 8) { city.tick(); n++; }
      if (n) paint();
      return n;
    },
    paint, setSpeed,
    // a town moved on from outside (a watched run): its money and numbers, the time of day left as it is
    follow() { if (!city) return; shown = city.coins; showCoins(); paint(); },
    phase: () => (DAWN + (weeks + offset) / WEEKS_PER_DAY) % 1, // 0 midnight, .25 sunrise, .5 noon, .75 sunset
    clock() { const p = DAWN + (weeks + offset) / WEEKS_PER_DAY; return { hour: (p % 1) * 24, day: Math.floor(p) }; }, // the hour of the day in town (0 to 24), and which day it is
    rate: () => SPEEDS[speed], // 0 paused, 1 / 2 / 3 times normal
    sync() { if (city) weeks = city.week; }, // after the town was moved on by hand (tests)
  };
}
//# sourceURL=slop-town/src/hud.js
// The little pictures on the buttons: one for each map view, the budget and the bulldozer. Plain SVG strings (24 x 24,
// drawn in the text colour unless they say otherwise), so they are crisp at any size and need no files.
const svg = (body, o = '') => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" ${o}>${body}</svg>`;
const fill = (d, rule = '') => svg(`<path fill="currentColor"${rule ? ' fill-rule="evenodd"' : ''} d="${d}"/>`);

// one picture per map view (the key is the view's)
export const VIEW_ICONS = {
  town: fill('M12 3 2.5 11.2a.8.8 0 0 0 .5 1.4h1.5V20a1 1 0 0 0 1 1h4.2v-6h4.6v6H18.5a1 1 0 0 0 1-1v-7.4H21a.8.8 0 0 0 .5-1.4L12 3Z'),
  value: fill('M7.2 3h9.6l4.7 6L12 21.5 2.5 9 7.2 3Zm1.3 2L6 8.5h12L15.5 5h-7Zm-.5 5.5 4 7.2 4-7.2H8Z', 'evenodd'),
  pollution: fill('M7.5 19a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18.4 11.3 3.9 3.9 0 0 1 17.5 19h-10Z'),
  crime: fill('M12 2.2 22.6 20.5A1 1 0 0 1 21.7 22H2.3a1 1 0 0 1-.9-1.5L12 2.2Zm-1.1 6.8v6h2.2V9h-2.2Zm0 7.6v2.2h2.2v-2.2h-2.2Z', 'evenodd'),
  police: fill('M12 2 20 5v6.2c0 5.1-3.3 8.9-8 10.8-4.7-1.9-8-5.7-8-10.8V5l8-3Zm0 5-1.4 2.9-3.2.4 2.3 2.2-.6 3.1L12 14l2.9 1.6-.6-3.1 2.3-2.2-3.2-.4L12 7Z', 'evenodd'),
  fire: fill('M12.4 1.8c.7 3.9 5.1 6.1 5.1 11.2a5.5 5.5 0 0 1-11 0c0-2.1 1-3.8 2.3-5 .1 1.5.8 2.6 1.7 3.1-.5-3.2.2-6.5 1.9-9.3ZM12 20.6a2.6 2.6 0 0 1-2.6-2.6c0-1.3 1-2.3 2.6-3.5 1.6 1.2 2.6 2.2 2.6 3.5a2.6 2.6 0 0 1-2.6 2.6Z', 'evenodd'),
  edu: fill('M12 3.2 1.2 8.9 12 14.6l8.8-4.6v6.2h2V8.9L12 3.2ZM5.8 13.2v4c0 1.6 2.9 3.2 6.2 3.2s6.2-1.6 6.2-3.2v-4L12 16.5l-6.2-3.3Z'),
  health: fill('M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z'),
  power: fill('M13.4 1.8 4.5 13.4h6l-1.2 8.8 9.2-12h-6.2l1.1-8.4Z'),
  water: fill('M12 2.3c4.3 5.2 7.3 8.6 7.3 12.4a7.3 7.3 0 0 1-14.6 0c0-3.8 3-7.2 7.3-12.4Z'),
  mood: fill('M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM8.6 8.6a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm6.8 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM7.2 14.4h9.6a4.8 4.8 0 0 1-9.6 0Z', 'evenodd'),
  traffic: fill('M5.5 5h13l2.2 6.2c.8.3 1.3 1 1.3 1.8V19a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-1H6v1a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-6c0-.8.5-1.5 1.3-1.8L5.5 5Zm1.4 2-1.4 4h13l-1.4-4H6.9ZM6 13.2a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Zm12 0a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Z', 'evenodd'),
};
// one per group of views: hills (land), a hall with columns (services), a plug (power and water), two heads (people)
export const GROUP_ICONS = {
  land: fill('M2 20 9 7l4 7 2.5-3.5L22 20H2Z'),
  services: fill('M12 2 2 8v2h20V8L12 2ZM4 11h3v7H4v-7Zm6.5 0h3v7h-3v-7Zm6.5 0h3v7h-3v-7ZM2 19h20v3H2v-3Z'),
  utilities: fill('M8 2h2v5h4V2h2v5h2v4a6 6 0 0 1-5 5.9V22h-2v-5.1A6 6 0 0 1 6 11V7h2V2Z'),
  people: fill('M8 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm8.5 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM1.5 19c0-3.3 2.9-5.5 6.5-5.5s6.5 2.2 6.5 5.5v1h-13v-1Zm15 1v-1c0-1.7-.6-3.2-1.6-4.4.5-.1 1-.1 1.6-.1 3 0 5.5 1.8 5.5 4.5v1h-5.5Z'),
};
export const BACK_ICON = fill('M15.4 5.3a1 1 0 0 1 0 1.4L10.1 12l5.3 5.3a1 1 0 1 1-1.4 1.4l-6-6a1 1 0 0 1 0-1.4l6-6a1 1 0 0 1 1.4 0Z');

// the budget: a banknote with a coin on it
export const BUDGET_ICON = svg('<path fill="currentColor" fill-rule="evenodd" d="M3 5.5h18a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 17V7A1.5 1.5 0 0 1 3 5.5Zm9 3a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM4.6 8.4a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Zm14.8 5a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z"/>');

// the graphs: two axes and a line that climbs, dips and climbs again
export const GRAPH_ICON = svg('<path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M3.5 4v16.5H21M7.5 15.5l3.6-4.6 3 2.7L19.8 6.6"/>');

// the menu (three bars) and the map views (stacked layers), for the small screen
export const MENU_ICON = svg('<path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16"/>');
export const LAYERS_ICON = svg('<path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="m12 3.5 9 4.7-9 4.7-9-4.7 9-4.7ZM3.6 12.2l8.4 4.4 8.4-4.4M3.6 16.2l8.4 4.4 8.4-4.4"/>');

// the bulldozer (its own colours): tracks, a yellow body and cab, and the blade at the front, facing left
export const BULLDOZER = `<svg class="ic dozer" viewBox="0 0 32 24" aria-hidden="true">
  <rect x="9.5" y="2.2" width="2.2" height="6" rx="1" fill="#5b6088"/>
  <path d="M14 4.5h7.2a1 1 0 0 1 .95.7L23.5 10H13V5.5a1 1 0 0 1 1-1Z" fill="#ffb238"/><path d="M15 6h5.3l.9 3H15V6Z" fill="#bfe3ff"/>
  <path d="M8 10h17.5a1.5 1.5 0 0 1 1.5 1.5V16H8v-6Z" fill="#ffb238"/><rect x="8" y="14.4" width="19" height="1.6" fill="#c9741c"/>
  <rect x="6.2" y="15.5" width="22.6" height="6.8" rx="3.4" fill="#3b3f63"/>
  <circle cx="10.4" cy="18.9" r="1.9" fill="#8c92c4"/><circle cx="17.5" cy="18.9" r="1.9" fill="#8c92c4"/><circle cx="24.6" cy="18.9" r="1.9" fill="#8c92c4"/>
  <path d="M5 12.2 9.3 14" stroke="#c9741c" stroke-width="2" stroke-linecap="round"/>
  <path d="M1.6 6.2h3.7a.9.9 0 0 1 .9.9v12.2a.9.9 0 0 1-.9.9H3.5L1.6 18V6.2Z" fill="#ff6b7a"/>
</svg>`;

// the mayor's advisor: a face for the panel that speaks, and a plain head and shoulders for the menu
export const ADVISOR = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" fill="#2b3170"/><path d="M3 34c0-8 5.500-11.500 13-11.500S29 26 29 34Z" fill="#4656b8"/><path d="M12.800 21.500 16 26l3.200-4.500v-3h-6.400Z" fill="#e9b98c"/><path d="M16 25.500 14.200 32h3.600Z" fill="#ffb238"/><circle cx="16" cy="13.600" r="7" fill="#f2c9a0"/><path d="M8.700 13.200C8 7.200 11.600 3.800 16 3.800s8 3.400 7.300 9.400c-1.400-2.600-3-4.300-7.300-4.300s-5.900 1.700-7.300 4.300Z" fill="#4a3558"/><g fill="none" stroke="#151837" stroke-width="1.100"><circle cx="13.100" cy="14.200" r="2.300"/><circle cx="18.900" cy="14.200" r="2.300"/><path d="M15.400 14.200h1.200"/></g><path d="M13.700 18.100c1.400.9 3.200.9 4.600 0" fill="none" stroke="#a8653f" stroke-width="1" stroke-linecap="round"/></svg>`;
export const ADVISOR_ICON = fill('M12 3a4.200 4.200 0 1 1 0 8.400A4.200 4.200 0 0 1 12 3Zm0 10.400c4.600 0 8.300 2.200 8.300 5v1.800a.800.800 0 0 1-.8.800h-15a.800.800 0 0 1-.8-.8v-1.800c0-2.800 3.700-5 8.300-5Z');
// the bell (kept for the catalog's pictures), and the arrow that folds the advisor's list away
export const BELL = fill('M12 2.5a1.6 1.6 0 0 1 1.6 1.6v.6A6 6 0 0 1 18 10.5v3.8l1.8 2.4a.8.8 0 0 1-.6 1.3H4.8a.8.8 0 0 1-.6-1.3L6 14.3v-3.8a6 6 0 0 1 4.4-5.8v-.6A1.6 1.6 0 0 1 12 2.5ZM9.6 19.5h4.8a2.4 2.4 0 0 1-4.8 0Z');
export const CHEVRON = fill('M5.3 8.6a1 1 0 0 1 1.4 0L12 13.9l5.3-5.3a1 1 0 1 1 1.4 1.4l-6 6a1 1 0 0 1-1.4 0l-6-6a1 1 0 0 1 0-1.4Z');

// full screen: four corners pointing out, and pointing back in to leave it
export const FULL_ICON = fill('M4 4h6v2.2H6.2V10H4V4Zm10 0h6v6h-2.2V6.2H14V4ZM4 14h2.2v3.8H10V20H4v-6Zm13.8 0H20v6h-6v-2.2h3.8V14Z');
export const UNFULL_ICON = fill('M7.8 4H10v6H4V7.8h3.8V4ZM14 4h2.2v3.8H20V10h-6V4ZM4 14h6v6H7.8v-3.8H4V14Zm10 0h6v2.2h-3.8V20H14v-6Z');
//# sourceURL=slop-town/src/icons.js
// Networks: roads, water pipes and power lines. Each is a 1x1 tile drawn for a set of arms (the tile edges, or for
// pipes also the tile corners, it connects through) on any of the 15 shapes a tile's ground can take (SLOPES).
// Flat markings are painted top-down on a square texture, then mapped onto the tile's two ground triangles (folded the
// same way as the terrain) and lit like the terrain; poles, signs and lights stand on the ground where it is.
// A tile's ground point (foot) is its middle at the height of its lowest corner.
import { kit, C, tone } from 'slop/kit.js';
import { facet } from 'slop/art.js';
import { LH } from 'slop/config.js';
import { QS } from 'slop/ways.js';

// Corner levels [top, right, bottom, left] above the tile's lowest corner: 0 or 1, never all four raised. Flat first.
export const SLOPES = Array.from({ length: 15 }, (_, i) => [i & 1, (i >> 1) & 1, (i >> 2) & 1, (i >> 3) & 1]);
const CN = ['top', 'right', 'bottom', 'left'], CS = ['T', 'R', 'B', 'L'];
export const slopeCode = (h) => (h.some(Boolean) ? h.map((v, i) => (v ? CS[i] : '')).join('') : 'flat');
export function slopeName(h) {
  const up = CN.filter((_, i) => h[i]), down = CN.filter((_, i) => !h[i]);
  if (!up.length) return 'flat';
  if (up.length === 1) return `${up[0]} corner up`;
  if (up.length === 3) return `${down[0]} corner down`;
  return h[0] === h[2] ? `saddle: ${up.join(' and ')} corners up` : `ramp up to the ${up.join('–')} edge`;
}

// Arms, in tile space (u runs down-right on screen, v down-left). Named by the compass, north at the top of the screen.
export const DIR = { NW: [-1, 0], NE: [0, -1], SE: [1, 0], SW: [0, 1], N: [-1, -1], E: [1, -1], S: [1, 1], W: [-1, 1] };
export const SIDES = ['NW', 'NE', 'SE', 'SW'], CORNERS = ['N', 'E', 'S', 'W'];
// every set of side arms, as lists: none, ends, straights, bends, tees, the crossing
export const MASKS = Array.from({ length: 16 }, (_, m) => SIDES.filter((_, i) => m & (1 << i))).sort((a, b) => a.length - b.length || shape(a).localeCompare(shape(b)));
export function shape(arms) {
  const n = arms.length, d = arms.map((a) => DIR[a]);
  if (n === 0) return 'stub';
  if (n === 1) return `end ${arms[0]}`;
  if (n === 2) return d[0][0] + d[1][0] === 0 && d[0][1] + d[1][1] === 0 ? `straight ${arms.join('–')}` : `bend ${arms.join('–')}`;
  return n === 3 ? `tee ${arms.join('–')}` : n === 4 ? 'crossing' : arms.join('–');
}
const isBend = (arms) => arms.length === 2 && shape(arms).startsWith('bend');

// --- the ground ----------------------------------------------------------------------------------------------------
const mkc = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
function ground(h) {
  const P = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].map(([u, v], i) => [u, v, h[i] * LH]);
  const tris = h[3] === h[1] ? [[P[3], P[0], P[1]], [P[3], P[1], P[2]]] : [[P[0], P[1], P[2]], [P[0], P[2], P[3]]];
  const bary = ([a, b, c], u, v) => {
    const d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]);
    const l1 = ((b[1] - c[1]) * (u - c[0]) + (c[0] - b[0]) * (v - c[1])) / d, l2 = ((c[1] - a[1]) * (u - c[0]) + (a[0] - c[0]) * (v - c[1])) / d;
    return [l1, l2, 1 - l1 - l2];
  };
  const z = (u, v) => { // height of the ground at (u, v), in px
    let best = null, bl = -1e9;
    for (const t of tris) { const l = bary(t, u, v), m = Math.min(...l); if (m > bl) { bl = m; best = [t, l]; } }
    const [t, l] = best; return t[0][2] * l[0] + t[1][2] * l[1] + t[2][2] * l[2];
  };
  return { P, tris, z };
}
// Paints texture tex (a top-down square of the tile, u to the right, v down) onto the ground, lit like the terrain.
const TS = 192;
function drape(K, G, tex) {
  const cv = K.ctx.canvas, L = mkc(cv.width, cv.height), x = L.getContext('2d');
  for (const t of G.tris) {
    const s = t.map((p) => K.xy(p)), q = t.map(([u, v]) => [(u + 0.5) * TS, (v + 0.5) * TS]);
    const [[x0, y0], [x1, y1], [x2, y2]] = q, [[X0, Y0], [X1, Y1], [X2, Y2]] = s, det = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0);
    const a = ((X1 - X0) * (y2 - y0) - (X2 - X0) * (y1 - y0)) / det, c = ((X2 - X0) * (x1 - x0) - (X1 - X0) * (x2 - x0)) / det;
    const b = ((Y1 - Y0) * (y2 - y0) - (Y2 - Y0) * (y1 - y0)) / det, d = ((Y2 - Y0) * (x1 - x0) - (Y1 - Y0) * (x2 - x0)) / det;
    const mx = (X0 + X1 + X2) / 3, my = (Y0 + Y1 + Y2) / 3, grow = s.map(([X, Y]) => { const k = Math.hypot(X - mx, Y - my); return [X + (X - mx) / k * 0.7, Y + (Y - my) / k * 0.7]; });
    const path = () => { x.beginPath(); grow.forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](...p)); x.closePath(); };
    x.save(); path(); x.clip(); x.setTransform(a, b, c, d, X0 - a * x0 - c * y0, Y0 - b * x0 - d * y0); x.drawImage(tex, 0, 0); x.restore();
    const f = facet(...t.map(([u, v, zz]) => [u, v, zz / LH]));
    if (Math.abs(f - 1) > 0.005) { x.save(); path(); x.clip(); x.globalCompositeOperation = 'source-atop'; x.fillStyle = f < 1 ? `rgba(20,24,60,${1 - f})` : `rgba(255,255,255,${f - 1})`; x.fillRect(0, 0, L.width, L.height); x.restore(); }
  }
  K.ctx.drawImage(L, 0, 0);
}
// A top-down texture: draw(x) paints in tile units, -0.5..0.5 both ways.
function texture(draw) {
  const c = mkc(TS, TS), x = c.getContext('2d'); x.setTransform(TS, 0, 0, TS, TS / 2, TS / 2); x.lineCap = 'butt'; draw(x); return c;
}
// The ground block a tile stands on, depth px deep: top (a colour or a texture) and its two front walls.
function block(K, G, top, depth, wall) {
  const [, r, b, l] = G.P;
  K.poly([r, b, [b[0], b[1], -depth], [r[0], r[1], -depth]], tone(wall, 0.72));
  K.poly([b, l, [l[0], l[1], -depth], [b[0], b[1], -depth]], tone(wall, 0.88));
  drape(K, G, typeof top === 'string' ? texture((x) => { x.fillStyle = top; x.fillRect(-0.5, -0.5, 1, 1); }) : top);
}
const GRASS = '#6ac469', EARTH = '#a8744a';
// a little grass block under the tile, for showing a sprite on its own (the catalog page)
const lawn = (K, G) => block(K, G, GRASS, 4, EARTH);

// --- roads ---------------------------------------------------------------------------------------------------------
// Two tiers. low: a two-way street, a dashed yellow centre line, zebra crossings, stop lines and stop signs where
// three or four meet. medium: a one-way street, white lane dashes and arrows the way it flows (flow: the arm it leaves by), and
// crossings with zebra stripes, stop lines and traffic lights. Pavements either side; the rest of the tile is clear.
const RW = 0.25, PW = 0.35; // half widths: carriageway, with its pavement
export const ZEBRA = QS; // how far out from a junction's middle its zebra crossings run: where walkers cross
function roadPath(x, arms, w) {
  x.beginPath();
  if (!arms.length) { x.arc(0, 0, w + 0.04, 0, Math.PI * 2); return; }
  if (isBend(arms)) {
    const [a, b] = arms.map((k) => DIR[k]), cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2, a0 = Math.atan2(-cy, -cx) - Math.PI / 4;
    x.arc(cx, cy, 0.5 + w, a0, a0 + Math.PI / 2); x.arc(cx, cy, Math.max(0.001, 0.5 - w), a0 + Math.PI / 2, a0, true); x.closePath(); return;
  }
  for (const k of arms) { const [du, dv] = DIR[k]; x.rect(du ? Math.min(du * 0.5, -w * du) : -w, dv ? Math.min(dv * 0.5, -w * dv) : -w, du ? 0.5 + w : 2 * w, dv ? 0.5 + w : 2 * w); }
  if (arms.length === 1) { x.moveTo(w, 0); x.arc(0, 0, w, 0, Math.PI * 2); } // a rounded end
}
// dashes along an arm, measured in from its edge: two per arm, so they repeat every quarter tile across tiles
function armDashes(x, k, stop, width, col, off = 0) {
  const [du, dv] = DIR[k], p = [-dv, du]; x.strokeStyle = col; x.lineWidth = width;
  for (const [a, b] of [[0.065, 0.185], [0.315, 0.435]]) {
    if (0.5 - b < stop) continue;
    x.beginPath(); x.moveTo(du * (0.5 - a) + p[0] * off, dv * (0.5 - a) + p[1] * off); x.lineTo(du * (0.5 - b) + p[0] * off, dv * (0.5 - b) + p[1] * off); x.stroke();
  }
}
function bendDashes(x, arms, width, col, off = 0) {
  const [a, b] = arms.map((k) => DIR[k]), cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2, a0 = Math.atan2(-cy, -cx) - Math.PI / 4, r = 0.5 + off, L = r * Math.PI / 2;
  x.strokeStyle = col; x.lineWidth = width;
  for (const m of [0.125 * r / 0.5, L / 2, L - 0.125 * r / 0.5]) { x.beginPath(); x.arc(cx, cy, r, a0 + (m - 0.06) / r, a0 + (m + 0.06) / r); x.stroke(); }
}
function arrow(x, px, py, ang, col) { // a painted arrow at (px, py) pointing along ang
  x.save(); x.translate(px, py); x.rotate(ang); x.fillStyle = col;
  x.fillRect(-0.12, -0.016, 0.14, 0.032); x.beginPath(); x.moveTo(0.12, 0); x.lineTo(0.02, -0.06); x.lineTo(0.02, 0.06); x.closePath(); x.fill();
  x.restore();
}
function roadTexture(arms, tier, flow, deck = false) {
  const n = arms.length, junction = n >= 3, yellow = '#ffd23f', white = C.line;
  return texture((x) => {
    if (deck) { x.fillStyle = DECK; for (const [u0, u1, v0, v1] of deckParts(arms)) x.fillRect(u0, v0, u1 - u0, v1 - v0); } // a bridge: the slab the road lies on
    x.fillStyle = '#b4b8d0'; roadPath(x, arms, PW + 0.02); x.fill();   // kerb
    x.fillStyle = C.paving; roadPath(x, arms, PW); x.fill();          // pavement
    x.fillStyle = C.asphalt; roadPath(x, arms, RW); x.fill();         // carriageway
    if (isBend(arms)) {
      if (tier === 'low') bendDashes(x, arms, 0.028, yellow);
      else {
        bendDashes(x, arms, 0.022, white);
        const [a, b] = arms.map((k) => DIR[k]), cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2, mid = Math.atan2(-cy, -cx);
        const F = DIR[flow].map((v) => v * 0.5), at = (ang) => [cx + Math.cos(ang) * 0.5, cy + Math.sin(ang) * 0.5], gap = (p) => Math.hypot(p[0] - F[0], p[1] - F[1]);
        const turn = gap(at(mid + 0.01)) < gap(at(mid - 0.01)) ? 1 : -1; // round the bend toward the arm it leaves by
        for (const r of [0.5 - 0.15, 0.5 + 0.15]) arrow(x, cx + Math.cos(mid) * r, cy + Math.sin(mid) * r, mid + turn * Math.PI / 2, white);
      }
      return;
    }
    const stop = junction ? RW + 0.02 : n === 1 ? RW : 0;
    for (const k of arms) {
      if (tier === 'low') armDashes(x, k, junction ? RW + 0.14 : stop, 0.028, yellow); // (clear of the zebra)
      else armDashes(x, k, junction ? RW + 0.14 : stop, 0.022, white);
    }
    if (tier === 'medium' && n === 2 && flow) { // arrows down both lanes, the way the street runs
      const [du, dv] = DIR[flow], p = [-dv, du];
      for (const o of [-0.15, 0.15]) arrow(x, p[0] * o, p[1] * o, Math.atan2(dv, du), white);
    }
    if (!junction) return;
    x.fillStyle = white;
    for (const k of arms) {
      const [du, dv] = DIR[k], r = [dv, -du]; // r: the right-hand side of traffic coming in along this arm
      const at = (s, o) => [du * s + r[0] * o, dv * s + r[1] * o];
      const quad = (s0, s1, o0, o1) => { const P = [at(s0, o0), at(s1, o0), at(s1, o1), at(s0, o1)]; x.beginPath(); P.forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](...p)); x.closePath(); x.fill(); };
      for (let i = 0; i < 6; i++) { const o = -RW + 0.04 + i * ((2 * RW - 0.08) / 5); quad(ZEBRA - 0.045, ZEBRA + 0.045, o - 0.025, o + 0.025); } // a zebra crossing, where walkers cross (see ways.js)
      quad(ZEBRA + 0.07, ZEBRA + 0.1, 0, RW - 0.02); // the stop line, across the lane coming in, behind the zebra
    }
  });
}
function stopSign(K, u, v, z) {
  K.box(u - 0.01, u + 0.01, v - 0.01, v + 0.01, z, z + 10, '#c9cde0');
  const [px, py] = K.xy([u, v, z + 12.5]), x = K.ctx, oct = (r, col) => { x.fillStyle = col; x.beginPath(); for (let i = 0; i < 8; i++) { const a = (i + 0.5) * Math.PI / 4; x[i ? 'lineTo' : 'moveTo'](px + Math.cos(a) * r, py + Math.sin(a) * r); } x.closePath(); x.fill(); };
  oct(5.6, '#ffffff'); oct(4.6, '#e8384f'); x.fillStyle = '#ffffff'; x.fillRect(px - 2.6, py - 0.6, 5.2, 1.2);
}
function trafficLight(K, u, v, z, hu, hv) { // pole at (u, v), its arm reaching over the lane to the head at (hu, hv)
  const pole = '#4a4f73', H = 17;
  K.box(u - 0.011, u + 0.011, v - 0.011, v + 0.011, z, z + H, pole);
  K.box(Math.min(u, hu) - 0.006, Math.max(u, hu) + 0.006, Math.min(v, hv) - 0.006, Math.max(v, hv) + 0.006, z + H - 1.5, z + H, pole);
  K.box(hu - 0.018, hu + 0.018, hv - 0.018, hv + 0.018, z + H - 8.5, z + H - 1, '#2b2f4f');
  const [px, py] = K.xy([hu + 0.018, hv + 0.018, z + H - 4.8]), x = K.ctx;
  [['#ff4d5e', 0.5], ['#ffb238', 0.5], ['#46d39a', 1]].forEach(([col, a], i) => { x.globalAlpha = a; x.fillStyle = col; x.beginPath(); x.arc(px, py - 4.6 + i * 4.6, 1.7, 0, Math.PI * 2); x.fill(); });
  x.globalAlpha = 1;
}
// A bridge: a road over water. The road lies on a concrete slab a little wider than itself, a square in the middle of
// the tile and a strip out along each arm, with a low rail down every open side, the slab's edge showing on the two
// sides that face the viewer, a pier under each of those and its shadow on the water.
const DW = 0.46, DECK = '#cfd2e4', RAIL = '#f4f5fd', PIER = '#8f96b8', SLAB = 4, RAILH = 3.2;
const deckParts = (arms) => [[-DW, DW, -DW, DW], ...arms.map((k) => { const [du, dv] = DIR[k]; return du ? [du > 0 ? DW : -0.5, du > 0 ? 0.5 : -DW, -DW, DW] : [-DW, DW, dv > 0 ? DW : -0.5, dv > 0 ? 0.5 : -DW]; })];
// the open sides of the slab, as [axis the side runs along, where it stands on the other axis, from, to]
function deckSides(arms) {
  const has = (k) => arms.includes(k), out = [];
  for (const [k, ax, at] of [['SE', 'v', DW], ['NW', 'v', -DW], ['SW', 'u', DW], ['NE', 'u', -DW]]) if (!has(k)) out.push([ax, at, -DW, DW]); // the middle square, where no arm leaves it
  for (const k of arms) { const [du, dv] = DIR[k], a = (du || dv) > 0 ? DW : -0.5, b = (du || dv) > 0 ? 0.5 : -DW; for (const at of [-DW, DW]) out.push([du ? 'u' : 'v', at, a, b]); }
  return out;
}
const sidePts = ([ax, at, a, b], z0, z1) => (ax === 'u' ? [[a, at, z0], [b, at, z0], [b, at, z1], [a, at, z1]] : [[at, a, z0], [at, b, z0], [at, b, z1], [at, a, z1]]);
function deckUnder(K, arms) { // what is under the road: shadow, piers and the slab's two near edges
  const sides = deckSides(arms).filter((s) => s[1] > 0), sh = 'rgba(12,28,72,.2)';
  for (const [u0, u1, v0, v1] of deckParts(arms)) K.poly([[u0, v0, -13], [u1, v0, -13], [u1, v1, -13], [u0, v1, -13]], sh);
  for (const [ax, at, a, b] of sides) { const m = (a + b) / 2, [u, v] = ax === 'u' ? [m, at - 0.07] : [at - 0.07, m]; if (b - a > 0.5) K.box(u - 0.06, u + 0.06, v - 0.06, v + 0.06, -13, -SLAB, PIER); }
  for (const sd of sides) K.poly(sidePts(sd, -SLAB, 0), tone('#aeb3cf', sd[0] === 'u' ? 0.9 : 0.74)); // (the side along u faces left, the lighter wall)
}
function deckRails(K, arms) { // the far rails first, then the near ones, which stand in front of the road
  const sides = deckSides(arms);
  for (const near of [false, true]) for (const sd of sides) if ((sd[1] > 0) === near) { K.poly(sidePts(sd, 0, RAILH), tone(RAIL, near ? (sd[0] === 'u' ? 0.98 : 0.84) : 0.9)); K.poly(sidePts(sd, RAILH - 0.9, RAILH), tone('#8c93b4', 1)); }
}
// spec: { arms, tier: 'low' | 'medium', flow (medium, two-arm pieces: the arm traffic leaves by), h (slope), ground, bridge }
export function drawRoad({ arms, tier = 'low', flow, h = SLOPES[0], ground: withGround = false, bridge = false }) {
  const K = kit(1, 1, false, 34, withGround ? 6 : bridge ? 16 : 0), G = ground(h), n = arms.length;
  if (tier === 'medium' && n === 2 && !flow) flow = arms[1];
  if (withGround) lawn(K, G);
  if (bridge) deckUnder(K, arms);
  drape(K, G, roadTexture(arms, tier, flow, bridge));
  if (bridge) deckRails(K, arms);
  if (n >= 3) {
    const props = arms.map((k) => { const [du, dv] = DIR[k], r = [dv, -du]; return { k, u: du * (RW + 0.06) + r[0] * (RW + 0.05), v: dv * (RW + 0.06) + r[1] * (RW + 0.05), r, du, dv }; })
      .sort((a, b) => a.u + a.v - (b.u + b.v));
    for (const p of props) {
      if (tier === 'low') stopSign(K, p.u, p.v, G.z(p.u, p.v));
      else trafficLight(K, p.u, p.v, G.z(p.u, p.v), p.du * (RW + 0.06) + p.r[0] * 0.15, p.dv * (RW + 0.06) + p.r[1] * 0.15);
    }
  }
  const what = tier === 'low' ? 'two-way street' : 'one-way street';
  const extra = n >= 3 ? (tier === 'low' ? ' · zebra crossings, stop lines and a stop sign on every arm' : ' · zebra crossings, stop lines and traffic lights') : tier === 'medium' && n === 2 ? ` · flows out ${flow}` : n === 1 ? ' · turning circle' : '';
  return { ...K.done(), desc: bridge ? `bridge · ${shape(arms)} · a concrete deck over the water with rails, piers and a shadow` : `${what} · ${shape(arms)}${extra} · ${slopeName(h)}` };
}

// --- water pipes ---------------------------------------------------------------------------------------------------
// Pipes run underground: for now each tile shows its own block of earth, cut away from above, with the pipe in a
// trench along the arms (sides and corners, so pipes can run diagonally). Dry pipes are steel; wet ones are blue with
// water running through them, in FRAMES frames that loop (the stripes move one way along each line of pipe, so they
// carry on from tile to tile). Three or more arms meet at a valve.
export const FRAMES = 4;
const PIPE = {
  dry: { edge: '#5f6786', body: '#9aa5c6', hi: '#dfe5f7', flange: '#7c86a8' },
  wet: { edge: '#1d4f8f', body: '#2f8fdc', hi: '#a9e4ff', flange: '#1d4f8f', water: '#57cdf7', flow: '#e9fbff' },
};
const SUN2 = [-0.95, -0.31];
function pipeTexture(arms, wet, frame) {
  const P = wet ? PIPE.wet : PIPE.dry, seg = (x, k) => { const [du, dv] = DIR[k]; x.beginPath(); x.moveTo(0, 0); x.lineTo(du * 0.5, dv * 0.5); x.stroke(); }; // side arms end mid-edge, corner arms at the corner
  return texture((x) => {
    x.fillStyle = EARTH; x.fillRect(-0.5, -0.5, 1, 1);
    const r = rngLite(arms.join() + (wet ? 1 : 0));
    for (let i = 0; i < 26; i++) { x.fillStyle = ['#8f5f3b', '#c08a5c', '#7a4f33', '#b88a55'][i % 4]; x.beginPath(); x.arc(r() - 0.5, r() - 0.5, 0.008 + r() * 0.016, 0, Math.PI * 2); x.fill(); }
    x.strokeStyle = '#7d5236'; x.lineWidth = 0.22; arms.forEach((k) => seg(x, k)); // the trench
    x.fillStyle = '#7d5236'; x.beginPath(); x.arc(0, 0, 0.11, 0, Math.PI * 2); x.fill();
    if (!arms.length) { x.fillStyle = P.edge; x.beginPath(); x.arc(0, 0, 0.1, 0, Math.PI * 2); x.fill(); }
    x.strokeStyle = P.edge; x.lineWidth = 0.15; arms.forEach((k) => seg(x, k));
    x.strokeStyle = P.body; x.lineWidth = 0.115; arms.forEach((k) => seg(x, k));
    if (wet) {
      x.strokeStyle = P.water; x.lineWidth = 0.06; arms.forEach((k) => seg(x, k));
      x.strokeStyle = P.flow; x.lineWidth = 0.03;
      for (const k of arms) { // stripes every quarter tile along u (or v), shifted a step each frame
        const [du, dv] = DIR[k], along = du ? 'u' : 'v', d = along === 'u' ? du : dv, ph = (frame / FRAMES) * 0.25;
        for (let s = -0.5 + ph - 0.25; s < 0.5; s += 0.25) {
          const a = Math.max(s, d > 0 ? 0 : -0.5), b = Math.min(s + 0.09, d > 0 ? 0.5 : 0); if (b <= a) continue;
          const pt = (t) => (along === 'u' ? [t, du && dv ? t * dv / du : 0] : [0, t]);
          x.beginPath(); x.moveTo(...pt(a)); x.lineTo(...pt(b)); x.stroke();
        }
      }
    }
    x.strokeStyle = P.hi; x.lineWidth = 0.028;
    for (const k of arms) { // a highlight down the lit side of each pipe
      const [du, dv] = DIR[k], m = Math.hypot(du, dv), p = [-dv / m, du / m], sg = p[0] * SUN2[0] + p[1] * SUN2[1] >= 0 ? 1 : -1;
      x.beginPath(); x.moveTo(p[0] * sg * 0.032, p[1] * sg * 0.032); x.lineTo(du * 0.5 + p[0] * sg * 0.032, dv * 0.5 + p[1] * sg * 0.032); x.stroke();
    }
    for (const k of arms) { // a flange on each arm
      const [du, dv] = DIR[k], m = Math.hypot(du, dv), a = [du / m, dv / m], p = [-a[1], a[0]], s = 0.3;
      x.fillStyle = P.flange; x.beginPath();
      [[s - 0.02, -0.09], [s + 0.02, -0.09], [s + 0.02, 0.09], [s - 0.02, 0.09]].forEach(([t, o], i) => x[i ? 'lineTo' : 'moveTo'](a[0] * t + p[0] * o, a[1] * t + p[1] * o));
      x.closePath(); x.fill();
    }
    if (arms.length) { x.fillStyle = P.edge; x.beginPath(); x.arc(0, 0, 0.088, 0, Math.PI * 2); x.fill(); x.fillStyle = P.body; x.beginPath(); x.arc(-0.008, -0.008, 0.07, 0, Math.PI * 2); x.fill(); }
  });
}
function rngLite(str) { let s = 7; for (const ch of str) s = (Math.imul(s, 31) + ch.charCodeAt(0)) >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
// spec: { arms (sides and corners), wet, frame, h }
export function drawPipe({ arms, wet = false, frame = 0, h = SLOPES[0] }) {
  const K = kit(1, 1, false, 24, 10), G = ground(h);
  block(K, G, pipeTexture(arms, wet, frame), 8, '#8c5f3f');
  if (arms.length >= 3 || (arms.length === 2 && arms.some((k) => CORNERS.includes(k)) && arms.some((k) => SIDES.includes(k)))) { // a valve where pipes meet
    const z = G.z(0, 0); K.cyl(0, 0, 0.05, z, z + 5, wet ? '#1d4f8f' : '#5f6786', wet ? '#2f8fdc' : '#9aa5c6', 12);
    K.box(-0.008, 0.008, -0.008, 0.008, z + 5, z + 8, '#5f6786');
    const [px, py] = K.xy([0, 0, z + 8.5]), x = K.ctx; x.strokeStyle = '#ff5d73'; x.lineWidth = 2.2; x.beginPath(); x.ellipse(px, py, 7, 3.5, 0, 0, Math.PI * 2); x.stroke();
  }
  const kind = arms.length === 0 ? 'cap' : arms.length === 1 ? `end ${arms[0]}` : arms.length === 2 ? `run ${arms.join('–')}` : `${arms.length}-way ${arms.join('–')}`;
  return { ...K.done(), desc: `${wet ? 'water pipe, flowing' : 'water pipe, dry'} · ${kind}${arms.length >= 3 ? ' · valve' : ''} · underground block · ${slopeName(h)}` };
}
export const pipeFrames = (spec) => Array.from({ length: FRAMES }, (_, f) => drawPipe({ ...spec, wet: true, frame: f }));

// --- power lines ---------------------------------------------------------------------------------------------------
// One modern kind: a slim steel pole in the middle of the tile, a crossarm for each way the line runs (two cables
// on insulators at its ends) and, where three or four lines meet, a second arm and a transformer. Each cable sags to
// its lowest point at the tile edge, where the next tile's cable carries on.
const PH = 38, SAG = 6, ARM = 0.12;
// pole: false draws the cables only, slung low across the tile: a line crossing a road. side: [u, v] stands the pole
// there instead of in the middle (on the pavement), its arm reaching out over the carriageway: a line along a road.
export function drawPower({ arms, h = SLOPES[0], ground: withGround = false, pole = true, side = null }) {
  const K = kit(1, 1, false, PH + 22, withGround ? 6 : 0), G = ground(h), z0 = G.z(0, 0), x = K.ctx;
  if (withGround) lawn(K, G);
  const axes = new Set(arms.map((k) => (DIR[k][0] ? 'u' : 'v'))); if (!axes.size) axes.add('u');
  const zArm = (ax) => z0 + PH - (ax === 'v' && axes.size > 1 ? 6 : 0); // the second arm hangs a little lower
  const wire = (k) => {
    const [du, dv] = DIR[k], ax = du ? 'u' : 'v', p = [-dv, du], top = zArm(ax) + 3, ze = G.z(du * 0.5, dv * 0.5) + (top - z0) - SAG, za = pole ? top : ze - 2;
    x.strokeStyle = '#3b3f63'; x.lineWidth = 1.3; x.lineCap = 'round';
    for (const o of [-ARM + 0.01, ARM - 0.01]) {
      x.beginPath();
      for (let i = 0; i <= 14; i++) { const t = i / 14, zz = za + (ze - za) * (2 * t - t * t); x[i ? 'lineTo' : 'moveTo'](...K.xy([du * 0.5 * t + p[0] * o, dv * 0.5 * t + p[1] * o, zz])); }
      x.stroke();
    }
  };
  const back = arms.filter((k) => k === 'NW' || k === 'NE'), front = arms.filter((k) => !back.includes(k));
  back.forEach(wire);
  if (!pole) { front.forEach(wire); return { ...K.done(), desc: 'power line · crossing a road' }; }
  const [pu, pv] = side ?? [0, 0], zp = side ? G.z(pu, pv) : z0;
  K.box(pu - 0.045, pu + 0.045, pv - 0.045, pv + 0.045, zp - 2, zp + 2, '#c9cde0'); // footing
  K.box(pu - 0.02, pu + 0.02, pv - 0.02, pv + 0.02, zp + 2, zp + 18, '#dfe3f3'); K.box(pu - 0.015, pu + 0.015, pv - 0.015, pv + 0.015, zp + 18, z0 + PH + 2, '#eef0fa');
  for (const ax of ['u', 'v']) {
    if (!axes.has(ax)) continue;
    const z = zArm(ax); // the arm lies across the line: along v for a line along u (and reaches back to a pole at the side)
    if (ax === 'u') K.box(-0.012, 0.012, Math.min(pv, -ARM - 0.01), Math.max(pv, ARM + 0.01), z - 1.6, z, '#8c93b4'); else K.box(Math.min(pu, -ARM - 0.01), Math.max(pu, ARM + 0.01), -0.012, 0.012, z - 1.6, z, '#8c93b4');
    for (const o of [-ARM + 0.01, ARM - 0.01]) { const [u, v] = ax === 'u' ? [0, o] : [o, 0]; K.cyl(u, v, 0.012, z, z + 3, '#9fd8ff', '#d8f2ff', 8); }
  }
  if (arms.length >= 3) { K.cyl(0.05, 0.05, 0.034, z0 + 20, z0 + 28, '#b4bbd4', '#dfe3f3', 12); K.box(0.012, 0.03, 0.012, 0.03, z0 + 24, z0 + 25.5, '#8c93b4'); }
  front.forEach(wire);
  const kind = arms.length === 0 ? 'lone pole' : `${shape(arms)}`;
  if (side) return { ...K.done(), desc: `power line · along a road: the pole on the pavement, its arm over the carriageway · ${slopeName(h)}` };
  return { ...K.done(), desc: `power line · ${kind}${arms.length >= 3 ? ' · junction pole with a second arm and a transformer' : ''} · ${slopeName(h)}` };
}
//# sourceURL=slop-town/src/infra.js
import { TW, TH, MAP, LH, MAXL } from 'slop/config.js';

// Tile (x, y) is the diamond whose TOP corner is at toScreen(x, y). x runs down-right, y down-left.
export const toScreen = (x, y) => ({ x: ((x - y) * TW) / 2, y: ((x + y) * TH) / 2 });
export const toTile = (wx, wy) => {
  const a = wx / (TW / 2), b = (wy - TH / 2) / (TH / 2);
  return [Math.floor((a + b) / 2), Math.floor((b - a) / 2)];
};
// How far inside the map a point on screen is, 0 (at pad tiles from the edge, or outside) to 1 (span tiles further in).
// Anything that moves across the map's edge is faded by this, so it dissolves instead of being cut off by the frame.
export const edge = (wx, wy, pad = 0, span = 2) => { const u = wx / TW + wy / TH, v = wy / TH - wx / TW; return Math.max(0, Math.min(1, (Math.min(u, v, MAP.n - u, MAP.n - v) - pad) / span)); };
export const inBounds = (x, y) => x >= MAP.lo && y >= MAP.lo && x < MAP.hi && y < MAP.hi;

export function rng(seed) { // mulberry32
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const hash = (x, y, s) => rng((x * 73856093) ^ (y * 19349663) ^ (s * 83492791))();
const smooth = (t) => t * t * (3 - 2 * t);
export function noise(x, y, s) {
  const x0 = Math.floor(x), y0 = Math.floor(y), fx = smooth(x - x0), fy = smooth(y - y0);
  const a = hash(x0, y0, s), b = hash(x0 + 1, y0, s), c = hash(x0, y0 + 1, s), d = hash(x0 + 1, y0 + 1, s);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}
const fbm = (x, y, s) => noise(x, y, s) * 0.6 + noise(x * 2.1, y * 2.1, s + 1) * 0.3 + noise(x * 4.3, y * 4.3, s + 2) * 0.1;

// Tiles: 'g0' 'g1' 'g2' grass, 'd' dirt, 'w' water. Every map has big water of some kind, picked by the seed:
//   island  land ringed by sea
//   lake    landlocked, with a large lake
//   river   landlocked, a river meandering from one edge of the map to the other
//   coast   sea along one edge, with a river running down to it
// plus scattered ponds and dirt patches. A seed that leaves the map mostly under water is quietly re-rolled.
export const KINDS = ['island', 'lake', 'river', 'coast'];
export function makeTerrain(seed) {
  for (let k = 0; k < 30; k++) {
    const t = generate(seed + k * 7919), land = (x0, x1) => { let n = 0; for (let y = x0; y < x1; y++) for (let x = x0; x < x1; x++) if (t[y][x] !== 'w') n++; return n / ((x1 - x0) ** 2); };
    if (land(MAP.lo, MAP.hi) > 0.5) return t;
  }
  return generate(seed);
}
function generate(seed) {
  const { n } = MAP, c = (n - 1) / 2, r = rng(seed * 31 + 7), kind = KINDS[Math.floor(r() * KINDS.length)], rows = [];
  const along = r() < 0.5, flip = r() < 0.5;                                   // which way the river (or the coast) runs
  const lx = c + (r() - 0.5) * n * 0.3, ly = c + (r() - 0.5) * n * 0.3, lr = 0.24 + r() * 0.1; // lake centre and size
  const ph = r() * 6.28, bend = 4 + r() * 6, mid = n * (0.35 + r() * 0.3);
  const centre = (u) => mid + Math.sin(u * 0.1 + ph) * bend + (noise(u * 0.05, 0.5, seed + 21) - 0.5) * n * 0.35; // river meander
  const width = (u) => 1 + noise(u * 0.08, 3.5, seed + 22) * 1.3;
  for (let y = 0; y < n; y++) {
    const row = [];
    for (let x = 0; x < n; x++) {
      const d = Math.hypot(x - c, y - c) / (n / 2), wob = fbm(x * 0.07, y * 0.07, seed) - 0.5;
      let u = along ? x : y, v = along ? y : x; if (flip) v = n - 1 - v;
      let water;
      if (kind === 'island') water = d + wob * 0.45 > 0.9;
      else if (kind === 'lake') water = Math.hypot(x - lx, y - ly) / (n / 2) + wob * 0.5 < lr;
      else if (kind === 'river') water = Math.abs(v - centre(u)) < width(u);
      else water = v < n * 0.17 + wob * n * 0.25 || Math.abs(u - centre(v)) < width(v); // sea on one side, river across
      const pond = (kind === 'island' ? d < 0.55 : d < 0.85) && fbm(x * 0.13 + 40, y * 0.13 + 40, seed + 5) > 0.7;
      if (water || pond) { row.push('w'); continue; }
      if (fbm(x * 0.12 + 90, y * 0.12 + 10, seed + 9) > 0.68) { row.push('d'); continue; }
      row.push('g' + Math.floor(hash(x, y, seed) * 3));
    }
    rows.push(row);
  }
  rows.seed = seed; rows.kind = kind; rows.h = heights(rows, seed);
  return rows;
}

// Elevation. Every tile corner has a whole-number height level (0..MAXL), and corners next to each other (diagonals
// too) never differ by more than one, so the land only ever steps up or down one level at a time: no cliffs. Water is
// level 0 and so is every tile next to water, so shores, lakes and rivers stay flat. Inland, the target height is
// domain-warped noise kept low and broad, so most of the land is flat, with a few gentle rises of a level or two
// (how hilly a map is varies a little by seed).
function heights(t, seed) {
  const n = t.length, N = n + 1, h = new Int8Array(N * N), s = seed + 313, amp = 0.55 + rng(s)() * 0.45;
  const wet = (x, y) => t[Math.max(0, Math.min(n - 1, y))][Math.max(0, Math.min(n - 1, x))] === 'w';
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let shore = false;
    for (let j = y - 2; j <= y + 1 && !shore; j++) for (let i = x - 2; i <= x + 1; i++) if (wet(i, j)) { shore = true; break; }
    if (shore) continue;
    const wu = x + (noise(x * 0.04, y * 0.04, s + 3) - 0.5) * 16, wv = y + (noise(x * 0.04, y * 0.04, s + 4) - 0.5) * 16;
    const H = noise(wu * 0.04, wv * 0.04, s) * 0.75 + noise(wu * 0.09, wv * 0.09, s + 1) * 0.25; // broad and smooth: wide flats, a few rises
    h[y * N + x] = Math.max(0, Math.min(MAXL, Math.floor(Math.max(0, H - 0.46) * 9 * amp)));
  }
  for (let pass = 0; pass < 3; pass++) { // no lone bumps or thin ridges: a corner with few neighbours as high as itself comes down
    const was = h.slice();
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const l = was[y * N + x]; if (!l) continue; let up = 0;
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const X = x + i, Y = y + j; if ((i || j) && X >= 0 && Y >= 0 && X < N && Y < N && was[Y * N + X] >= l) up++; }
      if (up < 5) h[y * N + x] = l - 1;
    }
  }
  for (let changed = true; changed;) { // pull every corner down to at most one above its lowest neighbour
    changed = false;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const X = x + i, Y = y + j; if (X < 0 || Y < 0 || X >= N || Y >= N) continue;
      if (h[y * N + x] > h[Y * N + X] + 1) { h[y * N + x] = h[Y * N + X] + 1; changed = true; }
    }
  }
  return h;
}
// level of corner (x, y), corners 0..n; past the edge, the nearest corner
export const level = (t, x, y) => { const N = t.length + 1, c = (v) => Math.max(0, Math.min(N - 1, v)); return t.h[c(y) * N + c(x)]; };
// how far the ground is raised, in pixels, at any point (u, v) in tile coordinates (bilinear across the tile)
export const lift = (t, u, v) => {
  const x = Math.floor(u), y = Math.floor(v), fx = u - x, fy = v - y;
  return ((level(t, x, y) * (1 - fx) + level(t, x + 1, y) * fx) * (1 - fy) + (level(t, x, y + 1) * (1 - fx) + level(t, x + 1, y + 1) * fx) * fy) * LH;
};
// screen position of a raised corner
export const corner = (t, x, y) => { const p = toScreen(x, y); p.y -= level(t, x, y) * LH; return p; };
// the four raised corners of tile (x, y): top, right, bottom, left
export const quad = (t, x, y) => [corner(t, x, y), corner(t, x + 1, y), corner(t, x + 1, y + 1), corner(t, x, y + 1)];

export const parseSeed = (v) => { // a number, or any text hashed to one
  v = String(v).trim() || '1';
  if (/^\d{1,6}$/.test(v)) return Number(v);
  let h = 7; for (const ch of v) h = (Math.imul(h, 31) + ch.charCodeAt(0)) % 1000003;
  return h;
};
// a tile's raised corners as [[x, y], ...] on screen, pulled in toward its middle by k
export const tileAt = (t, x, y, k = 1) => { const q = quad(t, x, y), mx = q.reduce((a, p) => a + p.x, 0) / 4, my = q.reduce((a, p) => a + p.y, 0) / 4; return q.map((p) => [mx + (p.x - mx) * k, my + (p.y - my) * k]); };
// whether (x, y) is inside the polygon [[x, y], ...]
export const insidePoly = (pts, x, y) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
//# sourceURL=slop-town/src/iso.js
// A small kit for drawing buildings in the game's iso projection, lit from the upper left like everything else.
// A lot is fu x fv tiles. Points are [u, v, z]: u and v in tiles from the middle of the lot, z in game pixels above its
// ground. Everything is drawn at 2x (shown at half size in game). A turned lot is mirrored across the tile diagonal,
// so u runs along the map's y axis instead of x: a 2x1 lot drawn turned fills a 1x2 lot.
// The two walls facing the viewer are always +u (right, darker) and +v (left, lighter). Draw back to front.
import { blank } from 'slop/canvas.js';

const S = 2, ZW = 26, BAY_HALF = 0.13; // ZW: pixels of height per tile width, for the lighting; BAY_HALF: half a parked car's length, in tiles
// Kerbside bays (see verge): a car parked along the front edge of a lot needs a strip VERGE_DEEP tiles deep and
// VERGE_LONG long, kept CORNER tiles clear of the lot's corners; it pulls in and out SWING tiles along the edge.
const VERGE_DEEP = 0.17, VERGE_LONG = 0.32, CORNER = 0.17, SWING = 0.24;

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const avg = (P) => P.reduce((m, p) => [m[0] + p[0] / P.length, m[1] + p[1] / P.length, m[2] + p[2] / P.length], [0, 0, 0]);
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const tone = (h, f) => `rgb(${hex(h).map((v) => Math.min(255, Math.round(v * f))).join(',')})`;
export const mix = (a, b, t) => '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');

export const C = {
  lawn: '#7fd37a', lawnDry: '#a9cf7c', lawnRich: '#62c96a', dirt: '#c7a27c', concrete: '#cfd2e4', paving: '#e4e3f0', asphalt: '#5f6486',
  line: '#f4f4ff', stone: '#a9acc9', hedge: '#3f9e5a', pool: '#57cdf7', trunk: '#8a5a44', glass: '#4a6fd1', glassHi: '#a9d0ff',
  dark: '#3b3f63', metal: '#b4bbd4', smoke: '#eef0fa', brick: '#c0614a', rust: '#b8674a', white: '#f6f7ff', yellow: '#ffd23f',
};
export const CARS = ['#ff5d73', '#3fb6ff', '#ffd23f', '#f6f7ff', '#7a5cff', '#2fbf8f', '#ff8a3d'];
export const LEAVES = ['#3fb86a', '#2fa39b', '#6cc04a'];

export function kit(fu, fv, turn = false, zMax = 80, zMin = 24) { // zMax / zMin: room above and below the ground, in px (empty rows are cropped off)
  const half = (fu + fv) / 2, M = 12, W = Math.ceil(half * 64 * S + M * 2), OX = W / 2;
  const OY = Math.ceil(M + zMax * S + half * 16 * S), H = Math.ceil(OY + half * 16 * S + M + zMin * S);
  const c = blank(W, H);
  const ctx = c.getContext('2d');
  const T = (p) => (turn ? [p[1], p[0], p[2]] : p);
  // A matching normal map, so lamps can light the walls that face them: every face paints which way it points, in
  // screen terms (x right, y up, z toward the viewer). What no face paints is ground, which faces up.
  const nc = blank(W, H); const nctx = nc.getContext('2d');
  const enc = (v) => Math.round((v * 0.5 + 0.5) * 255);
  const norm = (nu, nv, nz) => { const sx = (nu - nv) * 0.707, sy = nz * 0.6 - (nu + nv) * 0.32, sz = (nu + nv) * 0.64 + nz * 0.8, m = Math.hypot(sx, sy, sz) || 1; return `rgb(${enc(sx / m)},${enc(sy / m)},${enc(sz / m)})`; };
  nctx.fillStyle = norm(0, 0, 1); nctx.fillRect(0, 0, W, H);
  const nfill = (P, col) => { nctx.fillStyle = col; nctx.beginPath(); P.forEach((p, i) => nctx[i ? 'lineTo' : 'moveTo'](...xy(p))); nctx.closePath(); nctx.fill(); };
  // And a height map, for the finest shadows (see shade.js): every face writes how high each of its pixels is above the
  // lot's ground, in red ((z + HZ) / 2, so a pad's sides below the ground fit too), green and blue full (the game tints
  // them with the ground's height and the building's mark). Written pixel by pixel, not as a canvas gradient, which
  // the browser dithers. What no face covers (ground, signs) is at the ground.
  const HZ = 40, red = (z) => Math.max(0, Math.min(255, Math.round((z + HZ) / 2)));
  let hd = null; // (W x H x 4, made with the first face)
  const hfill = (P) => {
    const s = P.map(xy); let best = 0, A = 0, B = 0;
    for (let i = 1; i + 1 < P.length; i++) { // the affine z(x, y) of the face, from its widest triangle
      const e1 = [s[i][0] - s[0][0], s[i][1] - s[0][1]], e2 = [s[i + 1][0] - s[0][0], s[i + 1][1] - s[0][1]], det = e1[0] * e2[1] - e1[1] * e2[0];
      if (Math.abs(det) <= Math.abs(best)) continue;
      const d1 = P[i][2] - P[0][2], d2 = P[i + 1][2] - P[0][2]; best = det; A = (d1 * e2[1] - d2 * e1[1]) / det; B = (e1[0] * d2 - e2[0] * d1) / det;
    }
    if (Math.abs(best) < 1e-6) return;
    hd ??= new Uint8ClampedArray(W * H * 4);
    const C0 = P[0][2] - A * s[0][0] - B * s[0][1]; let y0 = Infinity, y1 = -Infinity;
    for (const p of s) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
    for (let y = Math.max(0, Math.ceil(y0 - 0.5)); y <= Math.min(H - 1, Math.floor(y1 - 0.5)); y++) { // (the face is convex: one run of pixels a row)
      const yc = y + 0.5; let xa = Infinity, xb = -Infinity;
      for (let i = 0; i < s.length; i++) { const p = s[i], q = s[(i + 1) % s.length]; if ((p[1] <= yc) === (q[1] <= yc)) continue; const x = p[0] + (q[0] - p[0]) * (yc - p[1]) / (q[1] - p[1]); xa = Math.min(xa, x); xb = Math.max(xb, x); }
      for (let x = Math.max(0, Math.ceil(xa - 0.5)); x <= Math.min(W - 1, Math.floor(xb - 0.5)); x++) { const k = (y * W + x) * 4; hd[k] = red(A * (x + 0.5) + B * yc + C0); hd[k + 1] = hd[k + 2] = hd[k + 3] = 255; }
    }
  };
  const glow = []; // every window's glass, as screen quads: the night lights are made from these
  // What throws a shadow (see shade.js): every solid as its points, [x, y, z] with x and y in tiles from the lot's middle
  // along the map's axes (turned already) and z in px above its ground. A solid lower than LOW px casts nothing worth drawing.
  const cast = [], LOW = 3;
  // The bays of its car parks, where the cars of the people who live or work there stand (see Net.parking): each
  // { x, y, d }, its middle in tiles from the lot's middle along the map's axes (turned already), and d the way a car
  // parked in it faces, along the map's axes.
  const bays = [];
  // What stands or lies on the lot, as [u0, u1, v0, v1] (not turned): kerbside bays (see verge) keep clear of it all.
  const taken = [], take = (u0, u1, v0, v1) => taken.push([Math.min(u0, u1), Math.max(u0, u1), Math.min(v0, v1), Math.max(v0, v1)]);
  let padding = false; // (the pad is the ground itself, not something on it)
  const caster = (P) => { if (Math.max(...P.map((p) => p[2])) >= LOW) cast.push(P.map((p) => { const q = T(p); return [+q[0].toFixed(3), +q[1].toFixed(3), +q[2].toFixed(1)]; })); };
  // ways onto the lot: paths and drives that reach its front edges, [side, s0, s1, drive]; and the pad's drop (see pad)
  const ways = []; let padDrop = null;
  const xy = (p) => [OX + (p[0] - p[1]) * 32 * S, OY + (p[0] + p[1]) * 16 * S - p[2] * S];
  const fill = (P, col) => { ctx.fillStyle = col; ctx.beginPath(); P.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](...xy(p))); ctx.closePath(); ctx.fill(); };
  const poly = (P, col) => fill(P.map(T), col);
  const circle = (x, y, r, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); };

  // One face of a convex solid with centre c. Faces turned away from the viewer are skipped; the rest are shaded by
  // which way they face: tops brightest, the left (+v) walls a little darker, the right (+u) walls darker still.
  // col is a colour or a function of the light. Returns the light (0 if the face is hidden).
  const face = (P0, col, c, dz = 0) => {
    const P = P0.map(T).map((p) => [p[0], p[1], p[2] + dz]), Cc = T(c);
    let n = cross(sub(P[1], P[0]), sub(P[2], P[0])); const m0 = avg(P);
    if (n[0] * (m0[0] - Cc[0]) + n[1] * (m0[1] - Cc[1]) + n[2] * (m0[2] - Cc[2]) < 0) n = n.map((v) => -v);
    if (n[0] + n[1] + 32 * n[2] <= 1e-9) return 0;
    const N = [n[0], n[1], n[2] * ZW], m = Math.hypot(...N), [x, y, z] = N.map((v) => v / m);
    const f = z * z * 1.05 + y * y * (y > 0 ? 0.9 : 1.08) + x * x * (x > 0 ? 0.74 : 1.1);
    fill(P, typeof col === 'function' ? col(f) : tone(col, f)); nfill(P, norm(x, y, z)); hfill(P); return f;
  };
  // A box: its visible faces, the top in its own colour. Returns its bounds and the light on its +u and +v walls.
  const box = (u0, u1, v0, v1, z0, z1, col, top = col) => {
    const cc = [(u0 + u1) / 2, (v0 + v1) / 2, (z0 + z1) / 2], q = (z) => [[u0, v0, z], [u1, v0, z], [u1, v1, z], [u0, v1, z]];
    const a = q(z0), b = q(z1), f = [];
    for (let i = 0; i < 4; i++) f[i] = face([a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]], col, cc);
    face(b, top, cc); caster([...a, ...b]); if (!padding) take(u0, u1, v0, v1);
    return { u0, u1, v0, v1, z0, z1, u: f[1], v: f[2] };
  };
  // A flat shape on a wall of box b: side 'u' (the +u wall; s runs along v) or 'v' (the +v wall; s runs along u).
  const quad = (b, side, s0, s1, z0, z1) => { const at = (s, z) => xy(T(side === 'u' ? [b.u1 + 0.003, s, z] : [s, b.v1 + 0.003, z])); return [at(s0, z0), at(s1, z0), at(s1, z1), at(s0, z1)]; };
  const panel = (b, side, s0, s1, z0, z1, col, k = 1, out = 0.003) => {
    const at = (s, z) => (side === 'u' ? [b.u1 + out, s, z] : [s, b.v1 + out, z]);
    poly([at(s0, z0), at(s1, z0), at(s1, z1), at(s0, z1)], tone(col, b[side] * k));
  };
  const span = (b, side) => (side === 'u' ? [b.v0, b.v1] : [b.u0, b.u1]);
  // A window centred at s along the wall and z up it: hw half width (tiles), hh half height (px). o: trim, glass, frame.
  const win = (b, side, s, z, hw, hh, o = {}) => {
    const fr = o.frame ?? 0.018, trim = o.trim === undefined ? '#ffffff' : o.trim;
    if (trim) panel(b, side, s - hw - fr, s + hw + fr, z - hh - 0.8, z + hh + 0.8, trim);
    panel(b, side, s - hw, s + hw, z - hh, z + hh, o.glass ?? C.glass);
    if (o.glint !== false) panel(b, side, s - hw, s - hw + hw * 0.7, z - hh * 0.2, z + hh, o.hi ?? C.glassHi);
    glow.push(quad(b, side, s - hw, s + hw, z - hh, z + hh));
  };
  // n windows spread along a wall at height z; skip: indexes to leave out
  const wins = (b, side, n, z, hw, hh, o = {}) => {
    const [a0, a1] = span(b, side), m = o.margin ?? 0;
    for (let i = 0; i < n; i++) if (!o.skip?.includes(i)) win(b, side, a0 + m + (a1 - a0 - 2 * m) * (i + 0.5) / n, z, hw, hh, o);
  };
  // a strip of glass along a wall between z0 and z1, split by mullions every `step` tiles
  const ribbon = (b, side, z0, z1, glass, frame, m = 0.04, step = 0.12) => {
    const [a0, a1] = span(b, side), n = Math.max(1, Math.round((a1 - a0 - 2 * m) / step));
    panel(b, side, a0 + m, a1 - m, z0, z1, glass);
    panel(b, side, a0 + m, a0 + m + (a1 - a0 - 2 * m) * 0.3, z0 + (z1 - z0) * 0.45, z1, C.glassHi, 0.95);
    for (let i = 1; i < n; i++) { const s = a0 + m + (a1 - a0 - 2 * m) * i / n; panel(b, side, s - 0.008, s + 0.008, z0, z1, frame); }
    for (let i = 0; i < n; i++) glow.push(quad(b, side, a0 + m + (a1 - a0 - 2 * m) * i / n + 0.012, a0 + m + (a1 - a0 - 2 * m) * (i + 1) / n - 0.012, z0 + 0.8, z1 - 0.8));
  };
  // A striped awning sticking out of a wall over s0..s1, its top edge at z.
  const awning = (b, side, s0, s1, z, out, cA, cB, n = 6) => {
    const at = (s, o, zz) => (side === 'u' ? [b.u1 + o, s, zz] : [s, b.v1 + o, zz]);
    for (let i = 0; i < n; i++) {
      const a = s0 + (s1 - s0) * i / n, e = s0 + (s1 - s0) * (i + 1) / n, col = i % 2 ? cB : cA;
      poly([at(a, 0.004, z), at(e, 0.004, z), at(e, out, z - 4), at(a, out, z - 4)], tone(col, 0.97));
      poly([at(a, out, z - 4), at(e, out, z - 4), at(e, out, z - 6.5), at(a, out, z - 6.5)], tone(col, b[side] || 0.85));
    }
  };
  // A pitched roof on box b, ridge along u (or along v): gable (ends in endCol) or hip. rise in px, e the overhang.
  // Drawn twice, the first time a little low and dark, for the thickness of its edges.
  const roof = (b, rise, hip, col, endCol, alongV = false, e = 0.06) => {
    const cu = (b.u0 + b.u1) / 2, cv = (b.v0 + b.v1) / 2;
    const hl = (alongV ? b.v1 - b.v0 : b.u1 - b.u0) / 2, hd = (alongV ? b.u1 - b.u0 : b.v1 - b.v0) / 2;
    const k = rise / hd, ze = b.z1 - k * e, D = hd + e, top = b.z1 + rise;
    const uu = hip ? hl + e : hl + 0.02, rl = hip ? Math.max(0, uu - D) : uu;
    const m = (p) => (alongV ? [cu + p[1], cv + p[0], p[2]] : [cu + p[0], cv + p[1], p[2]]);
    const planes = [
      [[[-uu, D, ze], [uu, D, ze], [rl, 0, top], [-rl, 0, top]], col],
      [[[uu, -D, ze], [-uu, -D, ze], [-rl, 0, top], [rl, 0, top]], col],
      [[[uu, -D, ze], [uu, D, ze], [rl, 0, top]], hip ? col : endCol],
      [[[-uu, D, ze], [-uu, -D, ze], [-rl, 0, top]], hip ? col : endCol],
      [[[-uu, -D, ze], [uu, -D, ze], [uu, D, ze], [-uu, D, ze]], col],
    ].map(([P, cl]) => [P.filter((p, i) => i < 3 || p[0] !== P[2][0]).map(m), cl]);
    const cR = m([0, 0, ze + (top - ze) / 3]);
    for (const [P] of planes) face(P, (f) => tone(col, f * 0.62), cR, -1.6);
    for (const [P, cl] of planes) face(P, cl, cR);
    caster(planes.flatMap(([P]) => P));
    return { top, ze, D, m, z: (a) => top - (top - ze) * (Math.abs(a) / D) }; // z(a): roof height a tiles from the ridge
  };
  // A flat roof: a rim (parapet) round an inset darker deck. Returns the deck height.
  const flatRoof = (b, rim, deck, h = 2.5, out = 0.015) => {
    box(b.u0 - out, b.u1 + out, b.v0 - out, b.v1 + out, b.z1, b.z1 + h, rim);
    const i = 0.035; poly([[b.u0 + i, b.v0 + i, b.z1 + h], [b.u1 - i, b.v0 + i, b.z1 + h], [b.u1 - i, b.v1 - i, b.z1 + h], [b.u0 + i, b.v1 - i, b.z1 + h]], tone(deck, 0.95));
    return b.z1 + h;
  };
  // An upright prism of n sides (a cylinder at the default 18), with an optional cone (cap px tall) on top, or no top.
  const cyl = (cu, cv, r, z0, z1, col, top = col, n = 18, cap = 0) => {
    const ring = (z, rr = r) => Array.from({ length: n }, (_, i) => [cu + Math.cos((i / n) * Math.PI * 2) * rr, cv + Math.sin((i / n) * Math.PI * 2) * rr, z]);
    const a = ring(z0), b = ring(z1), cc = [cu, cv, (z0 + z1) / 2]; take(cu - r, cu + r, cv - r, cv + r);
    for (let i = 0; i < n; i++) face([a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]], col, cc);
    caster(cap ? [...a, [cu, cv, z1 + cap]] : [...a, ...b]);
    if (top === null) return; // null: no top, for a band round a taller cylinder
    if (!cap) { face(b, top, cc); return; }
    const ap = [cu, cv, z1 + cap], ccap = [cu, cv, z1 + cap / 3];
    for (let i = 0; i < n; i++) face([b[i], b[(i + 1) % n], ap], top, ccap);
  };
  // A mound (a low cone) for piles of scrap, gravel or coal.
  const pile = (cu, cv, r, z, h, col) => cyl(cu, cv, r, z, z + 0.01, col, col, 9, h);
  // A flat rectangle on the ground (or any height), lit as a top.
  // One laid on the lot's ground (z about 1) that runs out to its +v or +u edge is a way in: a path or a yard's mouth.
  const rect = (u0, u1, v0, v1, z, col, f = 1) => {
    if (z >= 1 && Math.min(u1 - u0, v1 - v0) >= 0.06) take(u0, u1, v0, v1); // (a thin line across a plaza is only paint)
    if (z >= 1 && z < 1.1) { // (a thin strip, like the lines across a plaza, is not a way in; a broad one is a yard, for vehicles)
      if (v1 >= fv / 2 - 0.06 && u1 - u0 >= 0.08 && u1 - u0 < 1.4) ways.push(['v', u0, u1, u1 - u0 > 0.6]);
      else if (u1 >= fu / 2 - 0.06 && v1 - v0 >= 0.08 && v1 - v0 < 1.4) ways.push(['u', v0, v1, v1 - v0 > 0.6]);
    }
    poly([[u0, v0, z], [u1, v0, z], [u1, v1, z], [u0, v1, z]], tone(col, f));
  };
  // A car park or yard: a kerb round an asphalt floor (o.col), o.bays bays marked along one long side (o.row 0: the low
  // side, 1: the high side; o.line their colour), and driveways out to the lot's +u or +v edge (o.out 'u' or 'v') at
  // o.at (one place or a list), o.w wide: the ways in. Lots never carry roads, so a park stays off the far edges.
  const park = (u0, u1, v0, v1, o = {}) => {
    const k = 0.03, e = 0.035, col = o.col ?? C.asphalt, kerb = o.kerb ?? C.concrete, w = o.w ?? 0.26, ats = [].concat(o.at ?? []);
    const mouth = (s, g, z, cl) => (o.out === 'u' ? poly([[u1 - 0.01, s - w / 2 - g, z], [fu / 2 - e, s - w / 2 - g, z], [fu / 2 - e, s + w / 2 + g, z], [u1 - 0.01, s + w / 2 + g, z]], tone(cl, 1)) : poly([[s - w / 2 - g, v1 - 0.01, z], [s + w / 2 + g, v1 - 0.01, z], [s + w / 2 + g, fv / 2 - e, z], [s - w / 2 - g, fv / 2 - e, z]], tone(cl, 1)));
    rect(u0 - k, u1 + k, v0 - k, v1 + k, 1.02, kerb); for (const s of ats) mouth(s, k, 1.02, kerb);
    rect(u0, u1, v0, v1, 1.03, col); for (const s of ats) { mouth(s, 0, 1.03, col); ways.push([o.out === 'u' ? 'u' : 'v', s - w / 2, s + w / 2, true]); }
    if (!o.bays) return;
    const alongU = u1 - u0 >= v1 - v0, d = o.depth ?? 0.2, lc = o.line ?? C.line;
    for (let i = 0; i <= o.bays; i++) {
      if (alongU) { const u = u0 + 0.03 + (u1 - u0 - 0.06) * i / o.bays, [a, b] = o.row ? [v1 - d, v1] : [v0, v0 + d]; rect(u - 0.01, u + 0.01, a, b, 1.04, lc); }
      else { const v = v0 + 0.03 + (v1 - v0 - 0.06) * i / o.bays, [a, b] = o.row ? [u1 - d, u1] : [u0, u0 + d]; rect(a, b, v - 0.01, v + 0.01, 1.04, lc); }
    }
    // where a car stands in each bay: nose in to the bay's back, as far out as a car is long (but on the asphalt)
    const [s0, s1, c0, c1] = alongU ? [u0, u1, v0, v1] : [v0, v1, u0, u1], back = o.row ? c1 : c0, out = o.row ? -1 : 1;
    const mid = Math.min(c1 - BAY_HALF, Math.max(c0 + BAY_HALF, back + out * BAY_HALF));
    // and the way a car takes between the bay and the street, one for each driveway: out of the bay into the aisle,
    // along the aisle to the driveway, and down it to the lot's edge (points from the bay to the edge)
    const aisle = o.row ? (c0 + c1 - d) / 2 : (c0 + d + c1) / 2, at = (sv, cv) => (alongU ? [sv, cv] : [cv, sv]), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const mouths = ats.map((m) => (o.out === 'u' ? { inner: [u1 - 0.02, m], edge: [fu / 2, m] } : { inner: [m, v1 - 0.02], edge: [m, fv / 2] }));
    const xy2 = (p) => { const q = T([p[0], p[1], 0]); return [+q[0].toFixed(3), +q[1].toFixed(3)]; }, n = T(o.out === 'u' ? [1, 0, 0] : [0, 1, 0]);
    for (let i = 0; i < o.bays; i++) {
      const s = s0 + 0.03 + (s1 - s0 - 0.06) * (i + 0.5) / o.bays, p = xy2(at(s, mid)), f = T(alongU ? [0, -out, 0] : [-out, 0, 0]);
      const ways = mouths.map((m) => { const toward = alongU ? m.inner[0] : m.inner[1]; return [at(s, mid), at(s, aisle), at(clamp(toward, s0, s1), aisle), m.inner, m.edge].map(xy2); });
      bays.push({ x: p[0], y: p[1], d: [f[0], f[1]], ways, n: [n[0], n[1]] });
    }
  };
  // The lot's raised ground: a slab from the lowest corner of the lot (drop below) up to z=1, inset by m.
  // Where it stands proud of the ground (on a slope), each way in gets steps down to the ground, or a ramp for a drive:
  // see ingress, which done() calls once everything else is drawn.
  const pad = (drop, top, side = C.stone, m = 0.035) => { padding = true; box(-fu / 2 + m, fu / 2 - m, -fv / 2 + m, fv / 2 - m, -drop, 1, side, top); padding = false; padDrop = { drop, side, edge: m }; return 1; };
  // Steps out from the +v (or +u) wall at e (tiles from the middle), across s0..s1, from z1 down to z0. Drawn from the
  // wall outward, each tread lower than the last, so each hides the riser behind it.
  const steps = (side, s0, s1, e, z1, z0, col = C.concrete) => {
    const rise = z1 - z0, n = Math.max(1, Math.round(rise / 2.6)), run = 0.045, at = (s, d, z) => (side === 'v' ? [s, e + d, z] : [e + d, s, z]);
    const bx = (d, z) => { const p = [at(s0, 0, z0), at(s1, d, z)]; box(Math.min(p[0][0], p[1][0]), Math.max(p[0][0], p[1][0]), Math.min(p[0][1], p[1][1]), Math.max(p[0][1], p[1][1]), z0, z, col, tone(col, 1.04)); };
    for (let i = 1; i <= n; i++) bx(i * run, z1 - (rise * (i - 1)) / n);
  };
  // A ramp for a drive: a wedge out from the wall at e, across s0..s1, falling from z1 at the wall to z0.
  const ramp = (side, s0, s1, e, z1, z0, col = C.asphalt, wall = C.stone) => {
    const L = Math.min(0.34, 0.06 + (z1 - z0) * 0.024), at = (s, d, z) => (side === 'v' ? [s, e + d, z] : [e + d, s, z]);
    const c = side === 'v' ? [(s0 + s1) / 2, e + L / 3, z0 + (z1 - z0) / 3] : [e + L / 3, (s0 + s1) / 2, z0 + (z1 - z0) / 3];
    face([at(s0, 0, z1), at(s0, L, z0), at(s0, 0, z0)], wall, c); face([at(s1, 0, z1), at(s1, L, z0), at(s1, 0, z0)], wall, c);
    face([at(s0, 0, z1), at(s1, 0, z1), at(s1, L, z0), at(s0, L, z0)], col, c);
  };
  // the ways in, once the lot is drawn: only where the pad stands proud of the ground
  const ingress = () => {
    if (!padDrop || padDrop.drop <= 0) return;
    const { drop, edge } = padDrop, seen = [];
    for (const [side, a, b, drive] of ways) {
      const mid = (a + b) / 2, w = Math.min(b - a, drive ? 0.5 : 0.16), s0 = mid - w / 2, s1 = mid + w / 2;
      if (seen.some(([sd, m]) => sd === side && Math.abs(m - mid) < 0.2)) continue; seen.push([side, mid]);
      const e = (side === 'v' ? fv : fu) / 2 - edge;
      if (drive) ramp(side, s0, s1, e, 1, -drop); else steps(side, s0, s1, e, 1, -drop);
    }
  };
  // the points of an upright octagonal prism, standing in for something round when it casts a shadow
  const ring = (u, v, r, z0, z1) => [z0, z1].flatMap((z) => Array.from({ length: 8 }, (_, i) => [u + Math.cos(i * Math.PI / 4) * r, v + Math.sin(i * Math.PI / 4) * r, z]));
  // A round tree, s times the usual size, standing at (u, v, z).
  const tree = (u, v, z, s = 1, col = LEAVES[0]) => {
    const [x, y] = xy(T([u, v, z]));
    caster(ring(u, v, 0.13 * s, z + 4 * s, z + 15 * s)); take(u - 0.15 * s, u + 0.15 * s, v - 0.15 * s, v + 0.15 * s);
    ctx.fillStyle = C.trunk; ctx.fillRect(x - 1.7 * s, y - 13 * s, 3.4 * s, 13 * s);
    circle(x + 1.5 * s, y - 19 * s, 10.5 * s, tone(col, 0.78)); circle(x - 1.5 * s, y - 21 * s, 9 * s, tone(col, 1));
    circle(x - 4.5 * s, y - 25 * s, 3.6 * s, tone(col, 1.28));
  };
  // A slim cypress, for smart gardens.
  const cypress = (u, v, z, s = 1, col = '#2f8f5a') => {
    const [x, y] = xy(T([u, v, z]));
    caster(ring(u, v, 0.07 * s, z + 2 * s, z + 15 * s)); take(u - 0.09 * s, u + 0.09 * s, v - 0.09 * s, v + 0.09 * s);
    ctx.fillStyle = C.trunk; ctx.fillRect(x - 1.2 * s, y - 5 * s, 2.4 * s, 5 * s);
    ctx.fillStyle = tone(col, 0.8); ctx.beginPath(); ctx.ellipse(x, y - 17 * s, 6 * s, 14 * s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = tone(col, 1.1); ctx.beginPath(); ctx.ellipse(x - 1.6 * s, y - 18 * s, 3.6 * s, 12 * s, 0, 0, Math.PI * 2); ctx.fill();
  };
  // A little car facing along u (or along v).
  const car = (u, v, z, alongV, col) => {
    const [a, b] = alongV ? [0.045, 0.085] : [0.085, 0.045], [a2, b2] = alongV ? [0.04, 0.045] : [0.045, 0.04];
    box(u - a, u + a, v - b, v + b, z, z + 3, col);
    box(u - a2, u + a2, v - b2, v + b2, z + 3, z + 5.6, '#cfe6ff', col);
  };
  // Smoke rising from (u, v, z) and drifting right: n puffs.
  const smoke = (u, v, z, n = 4, col = C.smoke, sz = 1) => {
    const [x, y] = xy(T([u, v, z]));
    for (let i = n - 1; i >= 0; i--) {
      const px = x + i * 6 * sz + Math.sin(i * 1.9) * 2, py = y - 6 - i * 10 * sz, r = (5 + i * 2.4) * sz;
      ctx.globalAlpha = 0.92 - i * 0.12; circle(px + 1.5, py + 1.5, r, tone(col, 0.84)); circle(px, py, r, col);
    }
    ctx.globalAlpha = 1;
  };
  // A wind turbine on a white pole at (u, v, z), h px tall.
  const turbine = (u, v, z, h, ang = 0.3) => {
    box(u - 0.018, u + 0.018, v - 0.018, v + 0.018, z, z + h, C.white);
    const [x, y] = xy(T([u, v, z + h + 1]));
    for (let k = 0; k < 3; k++) {
      const a = ang + (k * Math.PI * 2) / 3, L = 26, dx = Math.cos(a), dy = Math.sin(a);
      ctx.fillStyle = tone(C.white, k ? 0.86 : 1); ctx.beginPath(); ctx.moveTo(x - dy * 2, y + dx * 2); ctx.lineTo(x + dx * L, y + dy * L); ctx.lineTo(x + dy * 2, y - dx * 2); ctx.closePath(); ctx.fill();
    }
    circle(x, y, 3, '#dfe3f3');
  };
  // Kerbside bays: wherever a strip along one of the lot's two front edges (+u, +v: the sides a lot turns to its
  // street) is clear of everything drawn on it and of the ways in, and away from the lot's corners, a car can stand
  // there side on to the street, as on a lay-by. Each is a bay like a car park's (see park), marked verge, that is
  // driven into straight off the street (in: the way from the bay back to the edge it is entered by, behind it) and
  // left forwards (ways: the way out, ahead of it). Whether there is a street beside it is the town's to say (see
  // Net.usable): a lot's look is shared by every lot that looks the same.
  const verge = () => {
    for (const side of ['u', 'v']) {
      const e = (side === 'v' ? fv : fu) / 2, len = side === 'v' ? fu : fv, c0 = e - VERGE_DEEP, cm = e - 0.035 - (VERGE_DEEP - 0.035) / 2;
      const at = (s, c) => (side === 'v' ? [s, c] : [c, s]);
      const clear = (s0, s1) => {
        if (ways.some(([sd, a, b]) => sd === side && a < s1 + 0.04 && b > s0 - 0.04)) return false;
        const [u0, v0] = at(s0, c0), [u1, v1] = at(s1, e);
        return !taken.some((t) => t[0] < u1 && t[1] > u0 && t[2] < v1 && t[3] > v0);
      };
      const xy2 = ([u, v]) => { const q = T([u, v, 0]); return [+q[0].toFixed(3), +q[1].toFixed(3)]; }, n = T(side === 'u' ? [1, 0, 0] : [0, 1, 0]);
      const f = T(side === 'v' ? [1, 0, 0] : [0, 1, 0]); // parked facing along the edge, toward +u (or +v)
      for (let s = -len / 2 + CORNER; s + VERGE_LONG <= len / 2 - CORNER + 1e-6;) {
        if (!clear(s, s + VERGE_LONG)) { s += 0.04; continue; }
        const m = s + VERGE_LONG / 2, p = xy2(at(m, cm));
        bays.push({ x: p[0], y: p[1], d: [f[0], f[1]], verge: true, fwd: true, n: [n[0], n[1]],
          ways: [[at(m, cm), at(m + SWING, e)].map(xy2)], in: [[at(m, cm), at(m - SWING, e)].map(xy2)] });
        s += VERGE_LONG + 0.02;
      }
    }
  };
  // Crops off empty rows at the top; returns the canvas and its ground point (the lot's middle) as a fraction.
  // Crops off empty rows at the top and the bottom; returns the canvas and its ground point (the lot's middle) as a
  // fraction, and what casts a shadow.
  const done = () => {
    verge(); ingress();
    const d = ctx.getImageData(0, 0, W, H).data; let top = 0, bot = H;
    scan: for (; top < H; top++) for (let x = 0; x < W; x++) if (d[(top * W + x) * 4 + 3]) break scan;
    scan2: for (; bot > top; bot--) for (let x = 0; x < W; x++) if (d[((bot - 1) * W + x) * 4 + 3]) break scan2;
    top = Math.max(0, top - 2); bot = Math.max(Math.min(H, bot + 2), OY + 1); const h = bot - top;
    const o = blank(W, h); o.getContext('2d').drawImage(c, 0, -top);
    const on = blank(W, h); on.getContext('2d').drawImage(nc, 0, -top);
    // the height map: unpainted pixels at the ground, and only where the picture is
    const oh = blank(W, h), hx = oh.getContext('2d'), im = hx.createImageData(W, h), o4 = im.data, g = red(0);
    for (let y = 0; y < h; y++) for (let x = 0; x < W; x++) {
      const k = ((y + top) * W + x) * 4, j = (y * W + x) * 4; if (d[k + 3] < 128) continue;
      o4[j] = hd && hd[k + 3] ? hd[k] : g; o4[j + 1] = o4[j + 2] = o4[j + 3] = 255;
    }
    hx.putImageData(im, 0, 0);
    return { canvas: o, normal: on, height: oh, foot: [OX / W, (OY - top) / h], glow: glow.map((q) => q.map(([x, y]) => [x, y - top])), cast, bays };
  };
  return { ctx, fu, fv, hu: fu / 2, hv: fv / 2, xy: (p) => xy(T(p)), poly, face, box, panel, win, wins, ribbon, awning, roof, flatRoof, cyl, pile, rect, park, pad, steps, ramp, tree, cypress, car, smoke, turbine, done };
}
//# sourceURL=slop-town/src/kit.js
// The flat view of a watched run (the play hook's detail "plain"): the map from above on one 2D canvas, redrawn at
// most once a frame. Cheap enough to keep up with a fast-forward.
import { XY } from 'slop/sim-base.js';

const GROUND = '#6f9b5a', WATER = '#2f6da8', ROAD = '#4a4a55';
const ZONE = { r: '#46d39a', c: '#3fb6ff', i: '#ff8a3d' }, BUILT = { r: '#1f8f63', c: '#1c6f9f', i: '#b8581d' };
const CIVIC = { powerstation: ['#f2d13c', 'P'], solar: ['#f2d13c', 'S'], pump: ['#8fd3ff', 'W'], watertower: ['#8fd3ff', 'W'], school: ['#e9e4ff', 'E'], police: ['#e9e4ff', 'L'], fire: ['#ff6a6a', 'F'], hospital: ['#ffffff', 'H'], bigpark: ['#2e7d32', ''] };

export function flatView() {
  let city = null, pending = false;
  const canvas = document.getElementById('flat') ?? document.body.appendChild(Object.assign(document.createElement('canvas'), { id: 'flat' }));
  const draw = () => {
    pending = false;
    if (!city || canvas.hidden) return;
    const d = Math.min(devicePixelRatio || 1, 2), W = Math.round(innerWidth * d), H = Math.round(innerHeight * d), n = city.n;
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    const g = canvas.getContext('2d'), bar = 40 * d;
    // the town and some land round it, never closer than 48 tiles across; the whole map before there is a town
    let x0 = n, y0 = n, x1 = 0, y1 = 0;
    for (const key of city.roads) { const [x, y] = XY(key); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const side = city.roads.size ? Math.min(n, Math.max(48, x1 - x0 + 16, y1 - y0 + 16)) : n, k = Math.min(W / side, (H - bar) / side);
    const from = (lo, hi) => (side === n ? 0 : Math.max(0, Math.min(n - side, (lo + hi) / 2 - side / 2)));
    const ox = (W - side * k) / 2 - from(x0, x1) * k, top = bar - from(y0, y1) * k;
    const rect = (x, y, a, b, c) => { g.fillStyle = c; g.fillRect(ox + x * k, top + y * k, a * k + 0.5, b * k + 0.5); };
    g.fillStyle = '#151837'; g.fillRect(0, 0, W, H);
    rect(0, 0, n, n, GROUND);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (city.water(x, y)) rect(x, y, 1, 1, WATER);
    for (const [key, z] of city.zones) { const [x, y] = XY(key); rect(x, y, 1, 1, ZONE[z]); }
    for (const key of city.roads) { const [x, y] = XY(key); rect(x, y, 1, 1, ROAD); }
    for (const L of city.lots.values()) {
      if (L.state === 'empty') continue;
      rect(L.x + 0.1, L.y + 0.1, L.a - 0.2, L.b - 0.2, L.fire ? '#ff2a2a' : L.state === 'built' ? BUILT[L.zone] : L.state === 'building' ? '#d9c38a' : '#57504a');
    }
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${Math.max(9, 1.6 * k)}px system-ui, sans-serif`;
    for (const v of city.civics.values()) {
      const [c, letter] = CIVIC[v.kind] ?? ['#cccccc', ''];
      rect(v.x, v.y, v.a, v.b, c);
      g.fillStyle = '#151837'; g.fillText(letter, ox + (v.x + v.a / 2) * k, top + (v.y + v.b / 2) * k);
    }
    const w = Math.floor(city.week), E = city.E;
    g.fillStyle = '#151837'; g.fillRect(0, 0, W, bar);
    g.fillStyle = '#f4f1ff'; g.font = `${14 * d}px system-ui, sans-serif`;
    g.fillText(`Year ${Math.floor(w / E.time.weeks_per_year) + 1}  ·  ${Math.round(city.stats.residents)} residents  ·  ◎ ${Math.round(city.coins)}  ·  ${Math.round(city.budget.net)} a year${city.lost ? '  ·  bankrupt' : ''}`, W / 2, bar / 2);
  };
  const ask = () => { if (!pending) { pending = true; queueMicrotask(draw); } };
  return {
    show(c) { city = c; canvas.hidden = false; ask(); },
    changed: ask,
    ticked: ask,
    hide() { canvas.hidden = true; },
  };
}
//# sourceURL=slop-town/src/lab-view.js
// The play hook (the optimizer's contract, version 1). With ?lab=1 the page sets window.__lab to what createLab makes:
// the town's own rules run step by step with nothing drawn, and the decisions of src/planner.js as the controls.
// watch() is the exception: it plays a run on the page, in the game's own view or a flat one (see lab-view.js).
//
// A step is a month (4 weeks, 16 ticks): the decision given is taken, then the town runs. The seed is the map's, as in
// ?seed=, and the town's dice come from it, so the same seed, knobs and inputs always give the same run. Nothing here
// reads the clock except watch(), for its pace. This file touches no DOM until watch(), so tests run it under node.
import { City } from 'slop/sim.js';
import { makeTerrain } from 'slop/iso.js';
import { Planner, DECISIONS } from 'slop/planner.js';

export const KNOBS = {
  years: { value: 40, min: 1, max: 100, note: 'how many years a run lasts' },
  money: { value: 1, min: 0, max: 2, note: 'starting money: 0 tight, 1 normal, 2 plenty' },
};
const MODES = ['hard', 'normal', 'easy'];
const LEVELS = ['full', 'plain'], DETAIL = 'slop-town:watch-detail';
const r2 = (x) => Math.round((x ?? 0) * 100) / 100;

// E: economy.json. views: { full, plain }, each () => (a promise of) { show(city), changed(), ticked(), hide() }.
export function createLab(E, views = {}) {
  let run = null; // { city, planner, step, limit }
  let watching = 0, view = null;
  let level = (() => { try { return Math.max(0, LEVELS.indexOf(localStorage.getItem(DETAIL))); } catch { return 0; } })();
  const W = E.time.weeks_per_year, M = E.time.weeks_per_month, TPM = M * E.time.ticks_per_week;
  const BEAT = M * E.time.week_seconds_at_play; // seconds a watched month takes: what it takes a player at Play

  function build({ seed = 1, knobs = {}, start } = {}) {
    if (!Number.isInteger(seed)) throw new Error('seed is an integer');
    if (start !== undefined && start !== null) throw new Error('this game has no start: every run begins on bare land');
    const K = Object.fromEntries(Object.entries(KNOBS).map(([n, k]) => [n, k.value]));
    for (const [n, v] of Object.entries(knobs ?? {})) {
      const k = KNOBS[n];
      if (!k) throw new Error(`unknown knob ${n}: the knobs are ${Object.keys(KNOBS).join(', ')}`);
      if (typeof v !== 'number' || v < k.min || v > k.max) throw new Error(`knob ${n} is a number from ${k.min} to ${k.max}`);
      K[n] = v;
    }
    const city = new City(E, makeTerrain(seed), { seed, mode: MODES[Math.round(K.money)] });
    return { city, planner: new Planner(city), step: 0, limit: Math.round(K.years * W / M) };
  }
  const over = () => run.city.lost || run.step >= run.limit;
  const decisions = (input) => (input === null || input === undefined ? [] : Array.isArray(input) ? input : [input]);

  // Plain JSON: what the HUD, the budget, the graphs and the advisor show, in numbers.
  function state() {
    if (!run) throw new Error('reset first');
    const { city: c, planner } = run, s = c.stats, done = over();
    const open = { r: 0, c: 0, i: 0 };
    for (const L of c.lots.values()) if (L.state === 'empty' || L.state === 'building') open[L.zone] += L.a * L.b;
    const civics = {};
    for (const v of c.civics.values()) civics[v.kind] = (civics[v.kind] ?? 0) + 1;
    const out = {
      step: run.step, t: run.step, score: c.lost ? 0 : Math.round(s.residents * (s.mood ?? 1)), done, // happy residents: the people living here, times how happy the town is
      week: r2(c.week), years: run.limit * M / W,
      coins: Math.round(c.coins), yearly: Math.round(c.budget.net), residents: Math.round(s.residents), jobs: { c: Math.round(s.jobs.c), i: Math.round(s.jobs.i) },
      dem: { r: r2(c.dem.r), c: r2(c.dem.c), i: r2(c.dem.i) }, tax: c.tax.r,
      mood: r2(s.mood ?? 1), abandoned: r2(s.abandoned), unemployment: r2(s.unemployment), vacancy: r2(s.vacancy),
      power: { need: Math.round(s.need.power), supply: c.supply.power }, water: { need: Math.round(s.need.water), supply: c.supply.water },
      tiles: { ...s.tiles }, open, lots: { ...s.lots },
      homes: Object.fromEntries(Object.entries(s.homes).map(([k, v]) => [k, r2(v)])),
      unserved: Object.fromEntries(Object.entries(s.unserved).map(([k, v]) => [k, r2(v)])),
      civics, blocks: { used: planner.used().length, free: planner.blocks.size - planner.used().length },
      can: Object.fromEntries(DECISIONS.map((d) => [d, !done && planner.can(d) ? 1 : 0])),
    };
    if (done) out.cause = c.lost ? 'bankrupt' : 'time';
    return out;
  }

  function reset(o) { watching = 0; run = build(o); return state(); }
  function take(list) { for (const d of list) run.planner.do(d); }
  function step(input = null) {
    if (!run) throw new Error('reset first');
    if (over()) return state();
    take(decisions(input));
    run.city.advance(M);
    run.step++;
    return state();
  }

  // The same reset and decisions as fast play, a tick at a time on the page's clock (so a fast-forward speeds it up),
  // so it ends where fast play does. A watch started while one plays ends that one.
  async function watch({ seed, knobs, start, inputs = [], maxSteps = Infinity } = {}) {
    const mine = ++watching;
    run = build({ seed, knobs, start });
    const queue = new Map();
    for (const [n, a] of inputs) queue.set(Number(n), [...(queue.get(Number(n)) ?? []), a]);
    let shown = -1;
    const look = async () => {
      if (shown === level) return;
      const want = level, make = views[LEVELS[want]];
      const next = make ? await make() : null;
      if (mine !== watching || want !== level) return;
      view?.hide(); view = next; view?.show(run.city); shown = want;
    };
    await look();
    if (mine !== watching) return state();
    let acc = 0, ticks = 0, last = null;
    return new Promise((resolve, reject) => {
      const frame = (now) => {
        if (mine !== watching) return resolve(state());
        acc += last === null ? 0 : Math.max(0, Math.min(4 * BEAT / TPM, (now - last) / 1000)); last = now;
        try {
          while (acc >= BEAT / TPM && !over() && run.step < maxSteps) {
            acc -= BEAT / TPM;
            if (ticks === 0) { const due = queue.get(run.step); if (due) { take(due); view?.changed(); } }
            run.city.tick(); view?.ticked();
            if (++ticks === TPM) { ticks = 0; run.step++; }
          }
        } catch (err) { return reject(err); }
        if (over() || run.step >= maxSteps) { watching = 0; return resolve(state()); }
        look().catch((err) => console.warn('the view could not be changed', err));
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    });
  }

  const detail = {
    levels: LEVELS,
    get level() { return level; },
    set(i) {
      level = Math.max(0, Math.min(LEVELS.length - 1, Math.round(Number(i)) || 0));
      try { localStorage.setItem(DETAIL, LEVELS[level]); } catch { /* no room */ }
    },
  };

  const knobs = Object.fromEntries(Object.entries(KNOBS).map(([n, k]) => [n, { ...k }]));
  // speed: how fast a watched run is shown unless the watcher says otherwise, a player's own pace
  return { version: 1, game: 'slop-town', speed: 1, actions: [...DECISIONS], knobs, reset, step, state, watch, detail };
}
//# sourceURL=slop-town/src/lab.js
// Is this a device to go easy on memory with? A phone or a tablet closes a page that takes too much (Safari on an
// iPhone or iPad reloads it, over and over, somewhere past 1 GB), so there the game draws the ground and surf smaller,
// keeps one copy of a picture instead of two, and loads the guide only when it is opened (see docs/dev/rendering.md).
// nav: the browser's navigator; small: whether the screen is a phone's. Safari never says how much memory there is
// (deviceMemory), and an iPad says it is a Mac: one with a touch screen, which no Mac has.
export function isLean(nav, small = false) {
  const ios = /iPhone|iPad|iPod/.test(`${nav.userAgent} ${nav.platform}`) || (/^Mac/.test(nav.platform ?? '') && nav.maxTouchPoints > 1);
  return small || ios || (nav.deviceMemory ?? 8) <= 4;
}
//# sourceURL=slop-town/src/lean.js
// Things that move or grow on the island: grass tufts, trees, bushes, water ripples, lapping surf and birds.
// All art is drawn on canvases at startup. Decor is placed from the seed; everything is culled to the camera.
import { TW, TH, MAP } from 'slop/config.js';
import { rng, toScreen, noise, lift, edge } from 'slop/iso.js';
import { bakeLapSteps } from 'slop/art.js';
import { drain } from 'slop/pace.js';
import { loft, plate, mirror, shift, part, drawModel } from 'slop/air.js';
import { SUN } from 'slop/shade.js';

const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const add = (scene, key, c) => { if (!scene.textures.exists(key)) scene.textures.addCanvas(key, c); };
// Everything is lit from the upper left, like the hills, and drawn at double size (shown at half) so it stays crisp.
// Flat three-tone ball: dark, mid and a highlight, each a plain circle nudged toward the light.
const ball = (ctx, x, y, r, [d, m, l]) => {
  ctx.save(); ctx.fillStyle = d; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.clip();
  ctx.fillStyle = m; ctx.beginPath(); ctx.arc(x - r * 0.2, y - r * 0.24, r, 0, 7); ctx.fill();
  ctx.fillStyle = l; ctx.beginPath(); ctx.arc(x - r * 0.46, y - r * 0.52, r * 0.68, 0, 7); ctx.fill(); ctx.restore();
};
// What each throws a shadow with (see shade.js), at size 1: an upright ring of points round its leaves (r tiles across,
// from z0 to z1 px up) and, for a pine, the tip of its cone.
const ring = (r, z0, z1) => [z0, z1].flatMap((z) => Array.from({ length: 8 }, (_, i) => [Math.cos(i * Math.PI / 4) * r, Math.sin(i * Math.PI / 4) * r, z]));
const CASTS = { round: [ring(0.26, 15, 37)], pine: [[...ring(0.22, 6, 6), [0, 0, 43]]], bush: [ring(0.22, 2, 11)] };
const castOf = (key) => (key === 'bush' ? CASTS.bush : key === 'tree3' || key === 'tree4' ? CASTS.pine : key.startsWith('tree') ? CASTS.round : null);
const sized = (cast, k) => cast.map((P) => P.map(([u, v, z]) => [u * k, v * k, z * k]));
const trunk = (ctx, x, y0, y1) => { ctx.fillStyle = '#8b5a3c'; ctx.fillRect(x - 3.5, y0, 7, y1 - y0); ctx.fillStyle = '#6b4130'; ctx.fillRect(x, y0, 3.5, y1 - y0); };
const LEAF = [['#1f8a5b', '#35b36c', '#72d680'], ['#15786f', '#22a58b', '#5fd3aa'], ['#4c9c3c', '#7ec64e', '#b6e26c']];
const PINE = [['#126a58', '#27a07a', '#4cc394'], ['#1b7a4c', '#34ad62', '#66cf7c']];
// origin (0..1) of each sprite: the point that stands on the ground
export const FOOT = { tree0: [30 / 72, 84 / 92], tree1: [30 / 72, 84 / 92], tree2: [30 / 72, 84 / 92], tree3: [24 / 60, 92 / 104], tree4: [24 / 60, 92 / 104], bush: [26 / 56, 32 / 40], tuft: [0.5, 0.95], flower0: [0.5, 0.9], flower1: [0.5, 0.9], flower2: [0.5, 0.9] };

// size: half the wingspan in tiles, chord: wing breadth (1 is a gull's), flap: beats a second, glide: how much of the
// time it soars instead. Each bird is a little 3D model drawn like the aircraft (see air.js) in 16 headings, wings
// out (frame 0) and raised (frame 1), plus a flat shadow.
export const BIRDS = {
  swift: { body: '#2b2f63', tip: '#2b2f63', head: '#2b2f63', tail: 'fork', size: 0.1, chord: 0.7, flap: 5, glide: 0.75 },
  crow: { body: '#262a4e', tip: '#3c4378', head: '#262a4e', beak: '#3c4378', bill: 0.14, tail: 'fan', size: 0.12, chord: 1.15, flap: 3, glide: 0.6 },
  gull: { body: '#ffffff', tip: '#39406e', head: '#ffffff', beak: '#ffc94a', bill: 0.14, tail: 'round', size: 0.14, chord: 0.85, flap: 2.2, glide: 0.1 },
  heron: { body: '#a7b4d2', tip: '#3a4470', head: '#e8eef8', beak: '#ffb54a', bill: 0.3, tail: 'round', legs: true, size: 0.17, chord: 1.25, flap: 1.4, glide: 0.4 },
  hawk: { body: '#b4703f', tip: '#5a3424', head: '#e6c79a', beak: '#3a2a20', bill: 0.1, tail: 'fan', size: 0.16, chord: 1.4, flap: 2, glide: -0.7 },
};
export const BIRD_DIRS = 16;
export const BIRD_FEET = {}; // texture key -> origin
// model units: half wingspan 1; x forward, y right, z up
function birdModel(o, f) {
  const parts = [loft([[-0.42, 0.05, 0.05, 0], [-0.2, 0.12, 0.11, 0], [0.12, 0.12, 0.11, 0], [0.3, 0.07, 0.07, 0.02]], o.body, 10)];
  parts.push(loft([[0.28, 0.07, 0.07, 0.03], [0.38, 0.095, 0.095, 0.04], [0.48, 0.05, 0.05, 0.04]], o.head, 10));
  if (o.beak) parts.push(loft([[0.47, 0.03, 0.025, 0.035], [0.47 + o.bill, 0.004, 0.004, 0.03]], o.beak, 6));
  const tail = { fork: [[-0.36, 0.05], [-0.8, 0.22], [-0.62, 0], [-0.8, -0.22], [-0.36, -0.05]], fan: [[-0.36, 0.06], [-0.66, 0.2], [-0.72, 0], [-0.66, -0.2], [-0.36, -0.06]], round: [[-0.36, 0.06], [-0.55, 0.12], [-0.62, 0], [-0.55, -0.12], [-0.36, -0.06]] }[o.tail];
  parts.push(plate(tail, 'xy', 0.01, 0.02, o.body));
  if (o.legs) for (const sd of [1, -1]) parts.push(shift(loft([[-0.3, 0.014, 0.014, -0.04], [-0.95, 0.01, 0.01, -0.05]], '#5b4a3a', 5), 0, sd * 0.035));
  // wings: an inner and an outer (tip-coloured) panel each side, hinged at the body; raised on frame 1
  const k = o.chord, inner = [[0.14, 0.08], [0.1 * k, 0.55], [-0.16 * k, 0.55], [-0.18, 0.08]], outer = [[0.1 * k, 0.55], [-0.04, 1], [-0.16 * k - 0.06, 0.95], [-0.16 * k, 0.55]];
  const up = f ? 0.85 : 0.08, lift = (sd) => (p) => part(p.faces.map((q) => ({ ...q, P: q.P.map(([x, y, z]) => { const r = Math.abs(y) - 0.08; return [x, Math.sign(y) * (0.08 + r * Math.cos(up)), z + r * Math.sin(up)]; }) })));
  for (const sd of [1, -1]) {
    const m = (p) => (sd > 0 ? p : mirror(p));
    parts.push(lift(sd)(plate(m(inner), 'xy', 0.02, 0.025, o.body)), lift(sd)(plate(m(outer), 'xy', 0.02, 0.022, o.tip)));
  }
  return parts;
}
export const birdHeading = (dx, dy) => ((Math.round(Math.atan2(dy, dx) / (Math.PI * 2 / BIRD_DIRS)) % BIRD_DIRS) + BIRD_DIRS) % BIRD_DIRS;
export const drawBird = (kind, k, f, shadow = false) => drawModel(birdModel(BIRDS[kind], f), k * Math.PI * 2 / BIRD_DIRS, BIRDS[kind].size, shadow);

export function makeLifeArt(scene) {
  let c, x;
  LEAF.forEach((pal, i) => { // round trees
    c = mk(72, 92); x = c.getContext('2d'); trunk(x, 30, 50, 84);
    ball(x, 44, 44, 13, pal); ball(x, 30, 31, 26, pal); add(scene, 'tree' + i, c);
  });
  PINE.forEach(([d, m, l], i) => { // pines: three stacked cones, light half and dark half
    c = mk(60, 104); x = c.getContext('2d'); trunk(x, 24, 76, 92);
    [[80, 20], [59, 16], [39, 12]].forEach(([y, w], k) => {
      x.fillStyle = d; x.beginPath(); x.moveTo(24, y - 34); x.lineTo(24 + w, y); x.quadraticCurveTo(24, y + 6, 24 - w, y); x.fill();
      x.fillStyle = k === 2 ? l : m; x.beginPath(); x.moveTo(24, y - 34); x.lineTo(24 - w, y); x.quadraticCurveTo(18, y + 4, 22, y + 2); x.fill();
    }); add(scene, 'tree' + (3 + i), c);
  });
  c = mk(56, 40); x = c.getContext('2d'); ball(x, 17, 23, 10, LEAF[0]); ball(x, 32, 20, 13, LEAF[0]); add(scene, 'bush', c);
  c = mk(24, 20); x = c.getContext('2d'); x.lineCap = 'round'; x.lineWidth = 3; x.strokeStyle = '#a9ee8e';
  for (const [dx, h] of [[-7, 11], [0, 16], [7, 10]]) { x.beginPath(); x.moveTo(12, 18); x.quadraticCurveTo(12, 18 - h / 2, 12 + dx, 18 - h); x.stroke(); } add(scene, 'tuft', c);
  ['#ffffff', '#ffd85a', '#ff8fb3'].forEach((col, i) => { // a few flowers
    c = mk(28, 18); x = c.getContext('2d');
    for (const [fx, fy] of [[6, 11], [14, 5], [22, 12]]) { x.fillStyle = '#3fa85a'; x.fillRect(fx - 1, fy, 2, 5); x.fillStyle = col; x.beginPath(); x.arc(fx, fy, 3.2, 0, 7); x.fill(); }
    add(scene, 'flower' + i, c);
  });
  // ripple: one rounded stripe; it is laid along the tile grid and stretches as it passes
  c = mk(44, 8); x = c.getContext('2d'); x.lineCap = 'round'; x.lineWidth = 4; x.strokeStyle = '#a6e0ff';
  x.beginPath(); x.moveTo(4, 4); x.lineTo(40, 4); x.stroke(); add(scene, 'wave', c);
  // birds: textures <kind><heading>f<frame> and their shadows <kind>S<heading>f<frame>
  for (const kind of Object.keys(BIRDS)) for (let k = 0; k < BIRD_DIRS; k++) for (let f = 0; f < 2; f++) for (const sh of [false, true]) {
    const b = drawBird(kind, k, f, sh), key = `${kind}${sh ? 'S' : ''}${k}f${f}`; BIRD_FEET[key] = b.foot; add(scene, key, b.canvas);
  }
}

export class Life {
  constructor(scene) { this.scene = scene; this.items = []; this.waves = []; this.laps = []; this.birds = []; this.tiles = new Map(); this.lapKeys = []; }

  clear() {
    for (const it of this.items) if (it.cast) this.scene.shade?.drop(it.id);
    for (const o of [...this.items, ...this.waves, ...this.birds, ...this.laps]) { o.sh?.destroy(); (o.s || o).destroy(); }
    for (const k of this.lapKeys) if (this.scene.textures.exists(k)) this.scene.textures.remove(k);
    this.items = []; this.waves = []; this.birds = []; this.laps = []; this.lapKeys = []; this.tiles.clear();
  }

  // laps: the surf, drawn ahead (bakeLapSteps) under keys of its own; without them it is drawn now, once the old surf is
  // gone. [] for none yet: the trees and birds go up now, and the surf when it is made (see surf)
  build(terrain, seed, laps) {
    this.clear(); laps ??= drain(bakeLapSteps(this.scene, terrain));
    const sc = this.scene, n = terrain.length, r = rng(seed + 4242), at = (x, y) => terrain[Math.max(0, Math.min(n - 1, y))][Math.max(0, Math.min(n - 1, x))]; // past the edge: the nearest tile
    const grass = (x, y) => at(x, y)[0] === 'g', allLand = (x, y) => [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].every(([a, b]) => at(x + a, y + b) !== 'w');
    const allWater = (x, y) => [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].every(([a, b]) => at(x + a, y + b) === 'w');
    const put = (key, x, y, u, v, depth, amp, sp, size = 1) => {
      const p = toScreen(x + u, y + v), base = lift(terrain, x + u, y + v); p.y -= base; const img = sc.add.image(p.x, p.y, key).setOrigin(...FOOT[key]).setScale(0.5 * size).setDepth(depth + p.y / 1e5);
      const it = { s: img, key: `${x},${y}`, ph: r() * 6.28, amp, sp, hidden: false, id: 'd' + this.items.length, cast: castOf(key) && sized(castOf(key), size), base };
      if (it.cast) sc.shade?.set(it.id, p.x, p.y, it.cast, img, { kind: 'tree', base });
      this.items.push(it); (this.tiles.get(it.key) || this.tiles.set(it.key, []).get(it.key)).push(it);
    };
    const spot = () => 0.15 + r() * 0.7;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const t = at(x, y);
      if (t === 'w') {
        if (allWater(x, y) && r() < 0.55) { const p = toScreen(x + spot(), y + spot()); this.waves.push({ s: sc.add.image(p.x, p.y, 'wave').setDepth(0.5).setRotation(0.4636).setAlpha(0), x: p.x, y: p.y, ph: r() * 6.28 + (x + y) * 0.5, sp: 0.7 + r() * 0.4, len: 0.6 + r() * 0.6 }); }
        continue;
      }
      if (!grass(x, y)) continue;
      if (!allLand(x, y)) { if (r() < 0.08) put('tuft', x, y, spot(), spot(), 2.6, 6, 1.6); continue; }
      // woods gather where the forest noise is high; pines and broadleaf trees keep to their own stands
      const forest = Math.max(0, noise(x * 0.09, y * 0.09, seed + 77) - 0.5) * 2.4, pines = noise(x * 0.06, y * 0.06, seed + 99) > 0.55, kind = noise(x * 0.11, y * 0.11, seed + 55) * 3, roll = r();
      if (roll < 0.02 + forest * 0.5) {
        for (let k = 1 + (r() < forest) + (r() < forest * 0.6); k > 0; k--) {
          const pine = r() < (pines ? 0.85 : 0.08);
          put('tree' + (pine ? 3 + (kind > 1.5) : r() < 0.2 ? Math.floor(r() * 3) : Math.min(2, Math.floor(kind))), x, y, spot(), spot(), 3.5, 1.2, 0.9, 0.8 + r() * 0.35);
        }
      } else if (roll < 0.06 + forest * 0.7) put('bush', x, y, spot(), spot(), 3.5, 1.5, 1.1, 0.8 + r() * 0.4);
      else if (r() < 0.12) put('tuft', x, y, spot(), spot(), 2.6, 6, 1.6);
      else if (r() < 0.045) put('flower' + Math.floor(r() * 3), x, y, spot(), spot(), 2.6, 3, 1.3);
    }
    this.surf(laps);
    this.birds = []; this.addBirds(terrain, r);
  }
  // the surf's frames (see bakeLapSteps), put along the coast
  surf(laps) {
    const sc = this.scene;
    for (const l of laps) { this.lapKeys.push(l.key); this.laps.push(Object.assign(sc.add.image(l.x, l.y, l.key).setOrigin(0).setScale(l.k).setDepth(1).setAlpha(0), { f: l.f, c: l.c })); }
  }

  // A handful of birds, high up, each kind where it belongs: swifts or crows loop the island's edge, a hawk soars over
  // the land, gulls wheel over the biggest water (sea, lake or river) and a heron circles one of the larger ponds.
  addBirds(terrain, r) {
    const sc = this.scene, n = terrain.length, mid = n / 2;
    const bird = (kind, cx, cy, R, speed) => {
      const h = 110 + r() * 70;
      const sh = sc.add.image(0, 0, kind + 'S0f0').setDepth(4.5).setScale(0.5).setAlpha(0.16);
      const s = sc.add.image(0, 0, kind + '0f0').setDepth(8).setScale(0.5);
      this.birds.push({ s, sh, kind, cx, cy, R, w: speed / R * (r() < 0.5 ? 1 : -1), a: r() * 6.28, ph: r() * 6, h });
    };
    const edge = r() < 0.5 ? 'swift' : 'crow';
    for (let i = 0; i < 2; i++) bird(edge, mid, mid, mid * (0.7 + r() * 0.2), edge === 'swift' ? 4 : 2.6);
    bird('hawk', mid + (r() - 0.5) * n * 0.3, mid + (r() - 0.5) * n * 0.3, 5 + r() * 3, 1.2);
    // water bodies: the biggest is the sea; the others are ponds
    const seen = new Uint8Array(n * n), bodies = [];
    for (let i = 0; i < n * n; i++) {
      if (seen[i] || terrain[(i / n) | 0][i % n] !== 'w') continue;
      const body = [], stack = [i]; seen[i] = 1;
      while (stack.length) {
        const k = stack.pop(); body.push(k); const x = k % n, y = (k / n) | 0;
        for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b; if (X >= 0 && Y >= 0 && X < n && Y < n && !seen[Y * n + X] && terrain[Y][X] === 'w') { seen[Y * n + X] = 1; stack.push(Y * n + X); } }
      }
      bodies.push(body);
    }
    bodies.sort((a, b) => b.length - a.length);
    const centre = (body) => { let x = 0, y = 0; for (const k of body) { x += k % n; y += (k / n) | 0; } return [x / body.length + 0.5, y / body.length + 0.5]; };
    if (bodies[0]) for (let g = 0; g < 2; g++) { const k = bodies[0][Math.floor(r() * bodies[0].length)]; bird('gull', (k % n) + 0.5, ((k / n) | 0) + 0.5, 3 + r() * 3, 1.8); }
    const ponds = bodies.slice(1).filter((b) => b.length >= 12);
    if (ponds.length) { const [x, y] = centre(ponds[Math.floor(r() * ponds.length)]); bird('heron', x, y, 3 + r() * 2, 1.1); }
  }

  // hide decor on tiles that have been zoned
  sync(zones) {
    for (const [k, list] of this.tiles) for (const it of list) {
      const hide = zones.has(k); if (hide === it.hidden) continue; it.hidden = hide;
      if (it.cast) { if (hide) this.scene.shade?.drop(it.id); else this.scene.shade?.set(it.id, it.s.x, it.s.y, it.cast, it.s, { kind: 'tree', base: it.base }); }
    }
  }

  update(t) {
    const v = this.scene.cameras.main.worldView, m = 80, x0 = v.x - m, x1 = v.right + m, y0 = v.y - m, y1 = v.bottom + m;
    const vis = (x, y) => x > x0 && x < x1 && y > y0 && y < y1;
    for (const it of this.items) {
      const s = it.s, on = !it.hidden && vis(s.x, s.y); s.visible = on;
      if (on) s.rotation = Math.sin(t * it.sp + it.ph + s.x * 0.01) * it.amp * 0.0175;
    }
    for (const w of this.waves) { // a stripe swells, slides across the grid and thins out again
      const on = vis(w.x, w.y); w.s.visible = on;
      if (on) { const p = Math.sin(t * w.sp + w.ph), a = Math.max(0, p); w.s.setAlpha(a * 0.55).setScale(0.5 * w.len * (0.35 + 0.65 * a), 0.5).setPosition(w.x - p * 5, w.y + p * 2.5); }
    }
    // surf cycle: 5s, a ring creeps in toward the beach, brightens, and fades; the four chunks run out of step
    for (const l of this.laps) {
      const p = ((t / 5 + l.c * 0.23) % 1), pos = p * 2, env = Math.sin(Math.PI * p);
      l.setAlpha(Math.max(0, 1 - Math.abs(pos - l.f)) * env * 0.75);
    }
    const dt = Math.min(0.1, Math.max(0, t - (this.lastT ?? t))); this.lastT = t; // the world's clock, so a paused town holds its birds still
    for (const b of this.birds) {
      b.a += b.w * dt;
      const o = BIRDS[b.kind], at = (a) => { const wob = 1 + Math.sin(a * 2 + b.ph) * 0.06; return [b.cx + Math.cos(a) * b.R * wob, b.cy + Math.sin(a) * b.R * wob]; };
      const [x0, y0] = at(b.a), [x1, y1] = at(b.a + Math.sign(b.w) * 0.02), p = toScreen(x0, y0), k = birdHeading(x1 - x0, y1 - y0);
      const f = Math.sin(t * 0.4 + b.ph) > o.glide ? Math.floor((t * o.flap + b.ph) % 2) : 0; // now and then it glides
      const key = `${b.kind}${k}f${f}`, skey = `${b.kind}S${k}f${f}`;
      b.s.setTexture(key).setOrigin(...BIRD_FEET[key]).setPosition(p.x, p.y - b.h + Math.sin(t * 1.1 + b.ph) * 4).setAlpha(edge(p.x, p.y - b.h, 0.3, 1.5));
      const sx = p.x + b.h * SUN.x, sy = p.y + b.h * SUN.y; // its shadow, away from the sun
      b.sh.setTexture(skey).setOrigin(...BIRD_FEET[skey]).setPosition(sx, sy).setAlpha(0.16 * SUN.k * edge(sx, sy, 0.3, 1.5));
    }
  }
}
//# sourceURL=slop-town/src/life.js
// How a person looks on the street, and the car their household drives: pure choices from the town's seed and the
// people in it, kept apart from the drawing so tests and views can share them without Phaser.
import { rng } from 'slop/iso.js';
import { makeRide, makeLook, CAR_TYPES } from 'slop/folk.js';

// A household's car: one of a few for each income (so a villa's is not a tenement's), always the same one for the
// same household. { id, ride, name }.
const TIER = { low: 0, medium: 1, high: 2 }, rides = {};
export function carOf(city, hid) {
  const L = city.folk.home(hid); if (!L) return null;
  const tier = TIER[city.kinds[L.kind].wealth] ?? 1, slot = tier * 4 + (hid % 4), id = `car-h${slot}`, ride = (rides[id] ||= makeRide(rng(slot * 7919 + 101), tier));
  return { id, ride, name: CAR_TYPES[ride.type].name };
}

// A person's look on the street: one of a few for each income and sex (so a person always looks the same, and only a
// handful of walkers are ever drawn). { id, look }.
const looks = {};
export function lookOf(city, p) {
  const tier = TIER[city.kinds[p.L.kind].wealth] ?? 1, v = (p.pid * 7 + (p.pid >> 8)) % 3, id = `folk-${tier}${p.sex}${v}`;
  return { id, look: (looks[id] ||= makeLook(rng(tier * 131 + v * 17 + (p.sex === 'f' ? 7 : 0) + 5), tier, p.sex)) };
}
//# sourceURL=slop-town/src/looks.js
// Lots: zoned tiles grouped into 1x1, 1x2, 2x2 and 3x3 plots, one building each. No drawing here, so the town's rules
// (sim.js) and the tests can use it without a browser.
import { level } from 'slop/iso.js';
import { LH } from 'slop/config.js';

export const SIZES = { '1x1': [1, 1], '1x2': [2, 1], '2x2': [2, 2], '3x3': [3, 3] };
export const VARIANTS = 12; // looks per kind (each look is one texture)
export const hash = (...n) => { let h = 0x811c9dc5; for (const v of n) { h = Math.imul(h ^ (v | 0), 0x01000193); h ^= h >>> 15; } h = Math.imul(h ^ (h >>> 13), 0x5bd1e995); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
// Some shops and shop rows keep late hours: a tavern, a bar, a diner or a music hall, where people go of an evening
// (see People.outing) and which is drawn as one (see buildings.js). Which ones comes from the lot's place and look, so
// the same lot is always the same.
export const NIGHT_SHARE = { shop: 0.4, shoprow: 0.5 };
export const nightspot = (kind, x, y, seed) => hash(x, y, seed, 71) < (NIGHT_SHARE[kind] ?? 0);
export const lotKey = (L) => `${L.zone}:${L.x},${L.y}:${L.a}x${L.b}`;
// lowest and highest corner of an a x b patch of ground
export const span = (terrain, x, y, a, b) => { let lo = 99, hi = -1; for (let j = 0; j <= b; j++) for (let i = 0; i <= a; i++) { const l = level(terrain, x + i, y + j); lo = Math.min(lo, l); hi = Math.max(hi, l); } return [lo, hi]; };
// may a lot (or a civic building) stand on this patch: at most one level out of flat
export const flatEnough = (terrain, x, y, a, b) => { if (a * b === 1) return true; const [lo, hi] = span(terrain, x, y, a, b); return hi - lo <= 1; };

// The lot at (x, y), a by b tiles. Its look (seed) and, for a 2x2, a stand-in land value come from the map seed and
// its place, so the same zones always give the same town.
export function makeLot(terrain, seed, x, y, a, b, zone) {
  const [lo, hi] = span(terrain, x, y, a, b), size = a * b === 1 ? '1x1' : a * b === 2 ? '1x2' : a === 2 ? '2x2' : '3x3', v = hash(seed, x, y, 7);
  return { x, y, a, b, zone, size, long: b > a, value: size === '2x2' ? (v < 0.35 ? 'low' : v < 0.75 ? 'medium' : 'high') : undefined, seed: 1 + Math.floor(hash(seed, x, y, a * 5 + b) * VARIANTS), hi, drop: (hi - lo) * LH };
}

// Fills the zoned tiles with lots. It reads the tiles row by row and, at the first one not yet in a lot, lays the
// biggest plot the map seed picks for that spot: a 3x3, a 2x2, a pair or a single. So lots line up with the corner of
// whatever block was zoned, and a block 6 tiles deep fills with whole 3x3 and 2x2 lots. A lot needs one zone
// throughout and ground no more than one level out of flat. A size that would leave a strip one tile wide beside or
// below it is passed over when another fits. Patches of the map take only small plots, for variety.
//   keep  lots that stay exactly as they are (a lot with a building on it is never regrouped)
//   cap   (x, y) => the biggest lot side allowed on that tile: 3 (anything), 2 (no 3x3) or 1 (no 2x2 either)
//   front (x, y, a, b) => the side a building on that patch would turn its front to: 'x', 'y' or null (see City.facing).
//         A pair's building has its front on a long side, so where a pair could lie either way it is laid the way
//         that puts that side on the street.
export function packLots(zones, terrain, seed, { keep = [], cap, front } = {}) {
  const used = new Set(), lots = [], at = (x, y) => zones.get(`${x},${y}`);
  for (const L of keep) { lots.push(L); for (let j = 0; j < L.b; j++) for (let i = 0; i < L.a; i++) used.add(`${L.x + i},${L.y + j}`); }
  const tiles = [...zones.keys()].map((k) => k.split(',').map(Number)).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
  const open = (x, y, z) => at(x, y) === z && !used.has(`${x},${y}`);
  const fits = (x, y, a, b, z) => {
    for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) if (!open(x + i, y + j, z) || (cap && a === b && cap(x + i, y + j) < a)) return false;
    return flatEnough(terrain, x, y, a, b);
  };
  const run = (x, y, dx, dy, z) => { let n = 0; while (n < 7 && open(x + n * dx, y + n * dy, z)) n++; return n; }; // free tiles in a row from here
  for (const [x, y] of tiles) {
    const z = at(x, y); if (used.has(`${x},${y}`)) continue;
    const across = run(x, y, 1, 0, z), down = run(x, y, 0, 1, z), h = hash(seed, x, y, 3);
    // about a third of the map, in patches of 4 x 4 tiles, is small plots: streets of houses, shops and workshops
    const small = hash(seed, x >> 2, y >> 2, 9) < 0.32;
    // the square sizes that fit, best first: one that leaves no one-tile strip, then the seed's choice
    const sq = small ? null : [3, 2].filter((s) => fits(x, y, s, s, z)).map((s) => ({ s, bad: (across - s === 1) + (down - s === 1) })).sort((p, q) => p.bad - q.bad || (h < 0.3 ? q.s - p.s : p.s - q.s))[0];
    const pair = hash(seed, x, y, 5) < (small ? 0.55 : 1);
    const across2 = !sq && pair && fits(x, y, 2, 1, z), down2 = !sq && pair && fits(x, y, 1, 2, z);
    const onX = across2 && down2 && front ? (front(x, y, 2, 1) === 'y') - (front(x, y, 1, 2) === 'x') : 0; // 1: only lying across looks onto a street; -1: only lying down the map does
    const [a, b] = sq ? [sq.s, sq.s] : across2 && (!down2 || (onX ? onX > 0 : hash(seed, x, y, 11) < 0.5)) ? [2, 1] : down2 ? [1, 2] : [1, 1];
    for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) used.add(`${x + i},${y + j}`);
    lots.push(makeLot(terrain, seed, x, y, a, b, z));
  }
  return lots;
}
//# sourceURL=slop-town/src/lots.js
import Phaser from 'phaser';
import { COLORS, ZONES, MAP, TW, TH, LH } from 'slop/config.js';
import { toScreen, inBounds, makeTerrain, parseSeed, rng, corner, lift, level, edge, tileAt } from 'slop/iso.js';
import { span } from 'slop/lots.js';
import { City } from 'slop/sim.js';
import { loadJSON } from 'slop/data.js';
import { bakeTerrainSteps, bakeLapSteps, makeClouds } from 'slop/art.js';
import { painters } from 'slop/painters.js';
import { prune } from 'slop/artcache.js';
import { saver } from 'slop/save.js';
import { paintHere } from 'slop/paint.js';
import { pace, drain, part } from 'slop/pace.js';
import { isLean } from 'slop/lean.js';
import { Life, makeLifeArt } from 'slop/life.js';
import { Air, makeAirArt } from 'slop/air.js';
import { Sea, makeSeaArt } from 'slop/sea.js';
import { createMusic } from 'slop/music.js';
import { createHud, fmt } from 'slop/hud.js';
import { createUi } from 'slop/ui.js';
import { skyTint } from 'slop/sky.js';
import { Shade, Auto, LEVELS } from 'slop/shade.js';
import { Night, makeGlowArt, MAX_LIGHTS } from 'slop/night.js';
import { Net } from 'slop/net.js';
import { carOf, lookOf } from 'slop/looks.js';
import { NavLights } from 'slop/navlights.js';
import { Sites, makeSiteArt } from 'slop/site.js';
import { Pops } from 'slop/pops.js';
import { Fires, makeFireArt } from 'slop/fire.js';
import { GROUPS, toolIcon, toolName, isCivic } from 'slop/tools.js';
import { createDebug } from 'slop/debug.js';
// the scene's parts, each a module of its own so it can be tested without the rest (see docs/dev/rendering.md)
import { mipTextures, badgeOf, placeBays, civicTexture, lotTexture, lotLook, civicLookJob, lookUp, lotSig, netSig, civicLook, makeMarks } from 'slop/scene-looks.js';
import { poly, drawGrid, drawZones, drawOverlay, drawPipes, pipesShown, drawPin, outlineOf } from 'slop/scene-layers.js';
import { cellAt, selection } from 'slop/scene-input.js';
import { buildDemo } from 'slop/scene-demo.js';
import { selfTest } from 'slop/scene-selftest.js';
import { createLab } from 'slop/lab.js';
import { flatView } from 'slop/lab-view.js';

// The music is made here, not fetched, so it can start the moment the game's code is in: before anything is drawn.
// Most browsers hold sound back until the page is first clicked or a key is pressed; the first one wakes it.
// ?lab=1: the play hook (see lab.js). No game is started, no sound made and nothing saved until a run is watched.
const LAB = new URLSearchParams(location.search).get('lab') === '1';
if (LAB) document.body.classList.add('lab');
const music = createMusic(); if (!LAB) music.start();
const WAKES = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'];
const wake = () => { music.start(); if (music.playing) for (const e of WAKES) removeEventListener(e, wake, true); }; // until one lets it out
if (!LAB) for (const e of WAKES) addEventListener(e, wake, true);

const E = await loadJSON('economy.json'); // every price and rule of the town (see sim.js)
const PICKS = ZONES; // 1 to 3; keys 4 to 9 are the GROUPS; 0 is demolish
const NET_COLOR = 0xffd84a, NETS = ['road', 'power', 'pipe'];
const $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search), TEST = Q.has('test');
// the painters (workers that paint the slow pictures beside the page: see painters.js) start now, so they are ready
// by the time there is something to paint. What they paint is kept between visits (see artcache.js): this visit's
// number tells the store which pictures are still being asked for.
const VISIT = (() => { try { const n = (Number(localStorage.getItem('slop-town:visit')) || 0) + 1; localStorage.setItem('slop-town:visit', String(n)); return n; } catch { return 0; } })();
const LEAN = isLean(navigator, matchMedia('(max-width: 720px), (max-height: 520px)').matches); // short of memory: see lean.js
const paint = painters(Q.has('painters') ? Number(Q.get('painters')) || 0 : LEAN ? 2 : 6, { visit: VISIT });
const bus = new EventTarget(); // the settings panel tells the scene about new seeds
const randomSeed = () => String(Math.floor(Math.random() * 1e6));
const startSeed = Q.get('seed') || randomSeed();
// The splash screen has a map of its own, always an island; a whole day and night there passes in DEMO_DAY seconds, starting late in the afternoon.
const islandSeed = () => { for (let s = Math.floor(Math.random() * 1e6); ; s++) if (makeTerrain(s).kind === 'island') return String(s); };
const DEMO_DAY = 100, DEMO_DUSK = 0.68;
// how sharp the ground and the surf are drawn: half as sharp (a quarter of the memory) where memory is short
const GROUND_RES = LEAN ? 0.5 : 1, LAP_RES = LEAN ? 0.25 : 0.5;
const typing = () => document.activeElement?.tagName === 'INPUT' && document.activeElement.type !== 'range' && document.activeElement.type !== 'checkbox';
const hud = createHud($, typing);
const debug = createDebug($); // Settings: show debug info
// Settings: how fine the shadows are, one of LEVELS or auto (the finest the device keeps up with: see Auto in shade.js)
const SHADOWS = 'slop-town-shadows';
const shadows = { pref: (() => { try { const v = localStorage.getItem(SHADOWS); return v === 'auto' || LEVELS.includes(v) ? v : 'auto'; } catch { return 'auto'; } })(), auto: new Auto('medium', LEAN ? 'medium' : 'high'), shown: '' };
const shadowLevel = (dt) => (shadows.pref === 'auto' ? shadows.auto.tick(dt) : LEAN && shadows.pref === 'high' ? 'medium' : shadows.pref); // (the finest take too much memory)
const NAMES = { off: 'Off', low: 'Low', medium: 'Medium', high: 'High' };
function wireShadows() {
  const box = $('opt-shadows'); if (LEAN) { box.querySelector('option[value=high]')?.remove(); if (shadows.pref === 'high') shadows.pref = 'medium'; }
  box.value = shadows.pref;
  box.addEventListener('change', () => { shadows.pref = box.value; try { localStorage.setItem(SHADOWS, box.value); } catch { /* no room */ } });
}
// the auto choice says which level it has settled on
function showShadows(level) { if (shadows.shown === level) return; shadows.shown = level; const o = $('opt-shadows')?.querySelector('option[value=auto]'); if (o) o.textContent = `Auto (${NAMES[level]})`; }
const ui = createUi($, { pops: (p) => bus.dispatchEvent(new CustomEvent('pops', { detail: p })), goto: (x, y) => bus.dispatchEvent(new CustomEvent('goto', { detail: [x, y] })), spot: () => bus.dispatchEvent(new Event('spot')), links: (l) => bus.dispatchEvent(new CustomEvent('links', { detail: l })), clock: () => hud.clock(), car: (hid) => bus.car?.(hid) ?? null, focus: (pid) => bus.dispatchEvent(new CustomEvent('focus', { detail: pid })), view: (k) => bus.dispatchEvent(new CustomEvent('view', { detail: k })), change: () => bus.dispatchEvent(new Event('change')) });
const coin = (n) => `<b>◎ ${fmt(n)}</b>`;
// the player's town, kept in the browser a piece at a time (see save.js); the game's own test keeps nothing
const kept = (() => { try { return saver(localStorage); } catch { return null; } })();
const store = { get: () => (TEST || LAB ? null : kept?.load() ?? null), set: (seed, town) => (TEST || LAB ? 0 : kept?.save(seed, town) ?? -1), clear: () => { if (!LAB) kept?.clear(); } };
const SAVE_EVERY = 20000; // ms: a town is kept this often while it is played, as well as whenever the page is put away



class Boot extends Phaser.Scene {
  constructor() { super('boot'); }
  preload() { this.load.svg('logo', 'assets/logo.svg', { width: 176, height: 176 }); }
  create() {
    mipTextures(this.textures, LEAN);
    load(this).catch((err) => { console.error(err); ready(this.game); }); // whatever went wrong, the game can still be played
  }
  // the sprites every map shares, one kind at a time
  *art() {
    const all = [makeClouds, makeLifeArt, makeAirArt, makeSeaArt, makeGlowArt, makeMarks, makeSiteArt, makeFireArt];
    for (const [i, make] of all.entries()) { make(this); yield (i + 1) / all.length; }
  }
}

class Town extends Phaser.Scene {
  constructor() { super('town'); }
  create() {
    this.builds = new Map(); this.civs = new Map(); this.marks = new Map(); this.wins = new Set(); this.tool = null; this.drag = null; this.pan = null; this.turn = false; this.view = 'town'; this.hintT = 0; this.chunks = []; this.w = null; this.turns = 0; this.bare = true; this.held = false; this.saveT = 0; this.cars = 0;
    const cam = this.cameras.main;
    cam.setBackgroundColor(COLORS.bg);
    this.night = new Night(this); this.dim = [];
    // everything that can be lit is: sprites take the ambient colour and the lamp, window and headlight lights
    this.sys.events.on('addedtoscene', (o) => { if (o.setLighting && !o.noLight) o.setLighting(true); });

    this.gridGfx = this.add.graphics().setDepth(2); this.dim.push(this.gridGfx);
    this.zoneGfx = this.add.graphics().setDepth(3); this.dim.push(this.zoneGfx);
    this.overGfx = this.add.graphics().setDepth(5.2); // the map views, laid over everything on the ground
    this.pipeGfx = this.add.graphics().setDepth(5.3).setVisible(false);
    this.halo = this.add.image(0, 0, 'glow').setVisible(false).setBlendMode(Phaser.BlendModes.ADD).setLighting(false); this.halos = []; this.halo2 = this.add.image(0, 0, 'glow').setVisible(false).setBlendMode(Phaser.BlendModes.ADD).setLighting(false); this.badge = this.add.image(0, 0, 'glow').setVisible(false).setOrigin(0.5, 1).setScale(0.5).setDepth(5.7).setLighting(false); this.focus = null; this.lit = null; this.links = []; // the golden glow on whatever the pointer is over
    this.hover = this.add.graphics().setDepth(5.5); this.pinGfx = this.add.graphics().setDepth(5.45); // what a tool would do, or what is pointed at; and what was clicked on to keep its details open
    this.shade = new Shade(this); this.sites = new Sites(this); this.fires = new Fires(this); this.pops = new Pops(this); this.life = new Life(this); this.air = new Air(this, Math.floor(Math.random() * 1e9)); this.sea = new Sea(this, Math.floor(Math.random() * 1e9));
    this.dim.push(this.air.g, this.sea.g, this.sea.top);
    this.addClouds(); this.addFrame();
    if (Q.has('debug')) window.town = this;
    this.keys = this.input.keyboard.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT', false); // false: don't swallow keys from the seed box

    this.nav = new NavLights(this); this.net = new Net(this); this.demo = !Q.has('nodemo') && !TEST && !LAB; if (!this.demo) $('gobo').classList.add('off');
    this.demoT = 0; this.fit(); this.scale.on('resize', () => this.fit()); // the maps are made by load(), a slice at a time
    bus.addEventListener('seed', (e) => { store.clear(); this.newWorld(e.detail); });
    bus.addEventListener('again', () => { store.clear(); this.newWorld(this.seedText); });
    bus.addEventListener('view', (e) => this.setView(e.detail));
    bus.addEventListener('pops', (e) => { if (!this.demo && !LAB) this.pops.show(e.detail, (x, y) => { const p = toScreen(x, y); return { x: p.x, y: p.y - level(this.terrain, Math.floor(x), Math.floor(y)) * LH - 34 }; }); }); // (not in a watched run: its months go by far faster than a label fades)
    bus.addEventListener('change', () => { hud.paint(); if (this.view !== 'town') this.drawOverlay(); });
    bus.addEventListener('spot', () => this.drawPin());
    bus.addEventListener('links', (e) => { this.links = e.detail; this.drawPin(); });
    bus.addEventListener('focus', (e) => { if (this.focus !== e.detail) { this.focus = e.detail; this.focusT = 0; this.focusTried = false; } }); bus.car = (hid) => carOf(this.city, hid)?.name ?? null;
    bus.addEventListener('goto', (e) => { const [x, y] = e.detail, p = toScreen(x, y); cam.pan(p.x, p.y - level(this.terrain, Math.floor(x), Math.floor(y)) * LH, 450, 'Sine.easeInOut'); if (cam.zoom < 0.7) cam.zoomTo(0.9, 450, 'Sine.easeInOut'); }); // a notification that says where: go and look

    const input = this.input; input.mouse?.disableContextMenu();
    const onMap = (p) => p.event?.target?.tagName === 'CANVAS';
    // two fingers: pinch to zoom and drag to move, whatever tool is in hand (one finger draws, or moves the map with no tool)
    input.addPointer(1);
    const fingers = () => [input.pointer1, input.pointer2].filter((q) => q?.isDown && q.wasTouch);
    const grip = (f) => ({ d: Math.hypot(f[0].x - f[1].x, f[0].y - f[1].y) || 1, x: (f[0].x + f[1].x) / 2, y: (f[0].y + f[1].y) / 2 });
    input.on('pointerdown', (p) => {
      if (this.demo || !onMap(p)) return;
      const f = fingers();
      if (f.length >= 2) { this.drag = null; this.pan = null; this.hover.clear(); this.pinch = { ...grip(f), z: cam.zoom, d0: grip(f).d }; return; }
      if (p.rightButtonDown() || p.middleButtonDown()) { // a right click lets go: of what was being drawn, else of the tool, else of what is being inspected. Dragging with it still pans.
        this.let = { moved: 0, drawing: !!this.drag, right: p.rightButtonDown() };
        if (this.drag) { this.drag = null; this.drawHover(p); }
        return;
      }
      if (!this.tool) { this.pan = { moved: 0 }; return; }
      const at = this.cell(p);
      if (isCivic(this.tool)) return this.commit([at]);
      this.drag = { from: at, to: at }; this.drawHover(p);
    });
    input.on('pointerup', (p) => {
      if (this.pinch) { if (!fingers().length) this.pinch = null; return; } // lifting a finger after a pinch is not a tap
      if (this.let) { const l = this.let; this.let = null; if (l.right && l.moved < 6 && onMap(p) && !l.drawing) this.letGo(); }
      if (this.pan) { const still = this.pan.moved < 6; this.pan = null; if (still && onMap(p)) { const m = this.moverAt(p), who = m && this.city.folk.person(m.trip.pid); if (who) { ui.show(); ui.details.open(m.kind === 'car' ? `hh:${who.hid}` : `p:${who.pid}`); } else this.inspect(...this.cell(p)); } } // a car: its household; somebody walking: them
      if (this.drag) { const tiles = this.selection(); this.drag = null; this.commit(tiles); this.drawHover(p); }
    });
    input.on('pointermove', (p) => {
      if (this.pinch) {
        const f = fingers(); if (f.length < 2) return;
        const g = grip(f); cam.setZoom(Phaser.Math.Clamp(this.pinch.z * g.d / this.pinch.d0, 0.2, 2.5));
        cam.scrollX -= (g.x - this.pinch.x) / cam.zoom; cam.scrollY -= (g.y - this.pinch.y) / cam.zoom; this.pinch.x = g.x; this.pinch.y = g.y; return;
      }
      const dx = p.x - p.prevPosition.x, dy = p.y - p.prevPosition.y;
      if (p.rightButtonDown() || p.middleButtonDown() || (this.pan && p.isDown)) { cam.scrollX -= dx / cam.zoom; cam.scrollY -= dy / cam.zoom; if (this.let) this.let.moved += Math.abs(dx) + Math.abs(dy); if (this.pan) this.pan.moved += Math.abs(dx) + Math.abs(dy); }
      else if (this.drag) this.drag.to = this.cell(p);
      this.drawHover(p);
    });
    this.game.canvas.addEventListener('pointerleave', () => { if (!this.drag) this.hover.clear(); this.lit = null; this.aim = null; ui.peek(); });
    input.on('wheel', (_p, _o, _dx, dy) => cam.setZoom(Phaser.Math.Clamp(cam.zoom * (dy > 0 ? 0.9 : 1.1), 0.2, 2.5)));

    this.last = Object.fromEntries(GROUPS.map((g) => [g.g, g.kinds[0]]));
    this.groupIcons();
    const onTool = (e) => {
      const b = e.target.closest('.tool'); if (!b) return;
      if (b.dataset.group) this.pickGroup(b.dataset.group); else this.pick(this.tool === b.dataset.zone ? null : b.dataset.zone);
    };
    $('tools').addEventListener('click', onTool); $('flyout').addEventListener('click', onTool);
    input.keyboard.on('keydown', (e) => {
      if (typing() || this.demo || LAB) return;
      const n = Number(e.key), z = PICKS[n - 1];
      if (z) this.pick(z); else if (n >= 4 && n <= 3 + GROUPS.length) this.pickGroup(GROUPS[n - 4].g, true);
      else if (e.key === '0' || e.key === 'b' || e.key === 'B') this.pick(this.tool === 'demolish' ? null : 'demolish');
      else if (e.key === 'r' || e.key === 'R') { this.turn = !this.turn; this.drawHover(this.input.activePointer); }
      else if (e.key === 'Escape') this.dropAll(); // everything in hand goes at once: what was being drawn, the tool, and what was being looked at
    });
    $('opt-grid').addEventListener('change', (e) => this.gridGfx.setVisible(e.target.checked && this.view === 'town'));
    // kept whenever the page is put away (a phone may close a tab in the background without a word) or closed, and
    // every SAVE_EVERY ms while it is played; only what changed is written (see save.js)
    addEventListener('pagehide', () => this.save());
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.save(); });
    setInterval(() => { if (!document.hidden) this.save(); }, SAVE_EVERY);
    if (TEST) window.__slop = { E, scene: this, hud, ui, get city() { return this.scene.city; }, selfTest: () => selfTest(this, { E, hud, ui, debug }) };
    // The browser dropped the graphics context and gave a new one. Where memory is short the pictures are not kept to
    // be put back (see mipTextures), so the page is loaded again, the town saved first; but not twice in a minute.
    if (LEAN) this.game.canvas.addEventListener('webglcontextrestored', () => {
      this.save(); const k = 'slop-town:restored', now = Date.now(); let last = 0;
      try { last = Number(sessionStorage.getItem(k)) || 0; sessionStorage.setItem(k, String(now)); } catch { last = now; }
      if (now - last > 60000) location.reload(); else this.hint('The picture was lost. Reload the page to carry on.', false, 60000);
    });
    townMade(this);
  }

  // Play: the town kept from last time, if it is of this map; else a new one. [seed, saved town or null]
  // the player's map: [seed, saved town or null]
  firstMap() { const s = store.get(), keep = s && (!Q.get('seed') || Q.get('seed') === s.seed); return keep ? [s.seed, s.city] : [startSeed, null]; }
  begin() { this.newWorld(...this.firstMap()); }
  save() { if (!this.demo && this.city && !this.city.lost) store.set(this.seedText, this.city.toJSON()); }

  // (re)generate the map for a seed (a number or any text) and found a town on it, or bring back a saved one
  newWorld(seedText, record = true, saved = null) { const w = drain(this.prepare(seedText, saved, this.demo)); drain(this.dress(w)); this.enter(w, record); }

  // A map is made in two goes, a piece at a time (generators: see pace.js), its pictures under texture keys of its
  // own so the map on screen stays as it is meanwhile. prepare() founds its town (the splash town built up, or a
  // saved one read back) and paints its ground: for the splash only the squares the camera will look at, else all of
  // it. dress() does the rest out of sight: every building, civic building and piece of street drawn into the
  // texture cache, the surf, and the ground still to paint. enter() shows a map, dressed or not; fill() puts up what
  // has been made since: the town as soon as it is drawn, then the surf, then the ground. The splash town is not
  // dressed but put up on screen as it is drawn (see rise).
  *prepare(seedText, saved = null, demo = false, paint = paintHere, founded = null) { // founded: a town already made (a watched run's)
    const seed = String(seedText), num = parseSeed(seed), tag = `-${++maps}`;
    const terrain = makeTerrain(num); yield 0.05;
    let city = founded;
    if (saved) try { city = City.from(E, terrain, saved); } catch (err) { console.warn('the saved town could not be read', err); }
    city ??= new City(E, terrain, { seed: num, mode: $('ng-mode').value });
    const plan = demo ? buildDemo(city, terrain) : null; yield 0.15;
    const w = { seed, num, terrain, city, plan, tag, ground: [], laps: [], warmed: false, surfed: false, dressed: false };
    yield* part(bakeTerrainSteps(this, terrain, GROUND_RES, tag, plan ? this.inView(plan) : undefined, w.ground, paint), 0.15, 1);
    return w;
  }
  *dress(w, paint = paintHere) { yield* part(this.dressTown(w, paint), 0, 0.3); yield* part(this.dressRest(w, paint), 0.3, 1); }
  // the town: every building, civic building and piece of street (what Play waits for)
  *dressTown(w, paint = paintHere) { if (!w.warmed) yield* this.warm(w.city, w.terrain, paint); w.warmed = true; this.fill(w); }
  // then the surf and the ground still to paint, each put up as it is made if the map is on screen by then
  *dressRest(w, paint = paintHere) {
    if (!w.surfed) yield* part(bakeLapSteps(this, w.terrain, w.tag, w.laps, paint, LAP_RES), 0, 0.6); w.surfed = true; this.fill(w);
    const have = new Set(w.ground.map(([k]) => k));
    yield* part(bakeTerrainSteps(this, w.terrain, GROUND_RES, w.tag, (q) => !have.has(`terrain${w.tag}:${q.i}`), w.ground, paint), 0.6, 1);
    w.dressed = true; this.fill(w);
  }
  // the look of every building a town shows (see scene-looks.js)
  looks(city, terrain) { return [...[...city.lots.values()].filter((L) => L.state !== 'empty').map(lotLook), ...[...city.civics.values()].map((c) => civicLookJob(civicLook(terrain, c).spec))]; }
  // draws what a town shows into the texture cache, a piece at a time: yields how much is done
  *warm(city, terrain, paint = paintHere) {
    const looks = this.looks(city, terrain);
    const all = looks.length + city.roads.size + city.lines.size || 1; let done = looks.length;
    yield* lookUp(this, looks, paint, (i) => (i + 1) / all);
    for (const _ of this.net.warm(terrain, city.roads, city.lines)) yield ++done / all;
  }
  // shows a map made by prepare(), in place of the one on screen: as much of it as has been made
  enter(w, record = true) {
    ++this.turns; // the map going stops being dressed, if it still was
    this.terrain = w.terrain; this.shade.setGround(w.terrain, lift); this.seedNum = w.num; this.seedText = w.seed; this.clearBuilds(); this.life.clear();
    for (const c of this.chunks) c.destroy();
    this.chunks = [];
    const keep = new Set(w.ground.map(([k]) => k)); // the old map's pictures go with it, all it had made
    for (const k of [...(this.w?.ground ?? []).map(([k]) => k), ...(this.w?.laps ?? []).map((l) => l.key)]) if (!keep.has(k) && this.textures.exists(k)) this.textures.remove(k);
    this.dropLooks(w);
    this.w = w; this.bare = true; this.surfed = false; this.grown = false;
    this.sea.build(this.terrain); this.drawGrid(); this.net.clear(); this.netSig = '';
    this.city = w.city;
    if (this.demo && w.plan) this.showDemo(w.plan);
    this.fill(w);
    if (!this.demo) { hud.attach(this.city); ui.attach(this.city); }
    bus.seed = w.seed; bus.built = () => !this.demo && this.city.roads.size + this.city.zones.size + this.city.civics.size > 0;
    if (!record) return;
    const u = new URL(location.href); u.searchParams.set('seed', w.seed); history.replaceState(null, '', u);
  }
  // lets go of the pictures of buildings the map w has none of: the splash town's, or the last game's
  dropLooks(w) {
    const keep = new Set(this.looks(w.city, w.terrain).map((k) => k.key)), of = (k) => k.replace(/^dots:/, '').replace(/(\|h|:lit\d)$/, '');
    for (const k of this.textures.getTextureKeys()) { const o = of(k); if (/^(b|ruin|rubble|civ):/.test(o) && !keep.has(o)) this.textures.remove(k); }
  }
  // puts up what has been made of the map on screen: ground squares it has not shown yet, the town once its
  // pictures are all drawn, and the surf and trees once the surf is
  fill(w) {
    if (w !== this.w) return;
    if (w.ground.length !== this.chunks.length) {
      const on = new Set(this.chunks.map((c) => c.texture.key));
      for (const [key, x, y, k] of w.ground) if (!on.has(key)) this.chunks.push(this.add.image(x, y, key).setOrigin(0).setScale(k).setDepth(0));
    }
    if (!this.grown) { this.grown = true; this.life.build(this.terrain, this.seedNum, []); this.life.sync(this.occupied()); } // trees and birds first, off where the town is or will be
    if (w.warmed && this.bare) { this.bare = false; this.syncAll(); }
    if (w.surfed && !this.surfed) { this.surfed = true; this.life.surf(w.laps); }
  }
  // The splash town put up on the map on screen a piece at a time, while the loading card is up and the clock stands
  // still: its streets first, then its buildings from the edge of town in to the middle, each fading in as it is
  // drawn, then the surf (the trees are up already: see fill). The ground nobody can see yet comes later (groundLeft).
  *rise(w, paint = paintHere) {
    const { city, terrain, plan: { townAt } } = w, from = (x, y) => { const p = toScreen(x, y); return Math.hypot(p.x - townAt.x, p.y - townAt.y); };
    const show = (o) => this.appear(o);
    this.drawZones();
    const tile = (k) => k.split(',').map((v) => +v + 0.5), streets = [...city.roads].sort((a, b) => from(...tile(b)) - from(...tile(a)));
    yield* part(this.net.lay(terrain, city.roads, city.lines, w.num, show, streets), 0, 0.15);
    this.netSig = netSig(city); this.sea.bridges(city.bridges);
    // each building's pictures are asked for at once, outside first, and it goes up as soon as they are in
    const lots = [...city.lots.values()].filter((L) => L.state !== 'empty').map((L) => ({ d: from(L.x + L.a / 2, L.y + L.b / 2), look: lotLook(L), put: () => { const v = { sig: lotSig(L), img: this.building(L) }; this.builds.set(L.key, v); return v.img; } }));
    const civics = [...city.civics.values()].map((c) => ({ d: from(c.x + c.a / 2, c.y + c.b / 2), look: civicLookJob(civicLook(terrain, c).spec), put: () => this.civic(c) }));
    const all = [...lots, ...civics].sort((a, b) => b.d - a.d);
    yield* lookUp(this, all.map((o) => o.look), paint, (i) => { show(all[i].put()); return 0.15 + 0.5 * (i + 1) / all.length; });
    w.warmed = true; this.fill(w); // the rest of it (the signs, the building sites), all of it drawn by now
    yield* part(bakeLapSteps(this, terrain, w.tag, w.laps, paint, LAP_RES), 0.65, 1); w.surfed = true; this.fill(w);
  }
  // the rest of a map's ground, the squares out of sight (see prepare)
  *groundLeft(w, paint = paintHere) {
    const have = new Set(w.ground.map(([k]) => k));
    yield* bakeTerrainSteps(this, w.terrain, GROUND_RES, w.tag, (q) => !have.has(`terrain${w.tag}:${q.i}`), w.ground, paint);
    this.fill(w); w.dressed = true;
  }
  // a plane over the map now, part way across (they come on the clock: one would not, with the clock stopped)
  aloft() { if (this.air.craft) return; this.air.launch('plane', this.sim || 0); const c = this.air.craft; c.t0 -= (c.len * 0.4) / c.o.speed; }
  // fades something (or a list of things) in, as it is put on the map
  appear(o, ms = 450) { if (!still) { [o].flat().forEach((s) => s.setAlpha(0)); this.tweens.add({ targets: o, alpha: 1, duration: ms, ease: 'Sine.easeOut' }); } }

  // the splash town (see buildDemo): the camera looks at the middle of it, and the ship comes in to the nearest shore
  showDemo({ townAt, townSize, near }) {
    this.townAt = townAt; this.townSize = townSize; this.sea.near = near; this.sea.first = 'ship'; this.sea.jump = true; this.sea.next = (this.sim || 0) + 1;
    this.fit();
  }
  // where the splash camera stands over its town: its zoom, the point it centres on, and how far right the town is
  // pushed to leave room for the card on a wide screen
  demoCam({ townAt: c, townSize = 1350 }) {
    const { width, height } = this.scale, wide = width >= 900, z = Phaser.Math.Clamp(Math.min((wide ? width * 0.7 : width * 1.4) / townSize, height * 1.5 / townSize), 0.3, 0.8), off = wide ? width * 0.15 : 0;
    return { z, x: c.x - off / z, y: c.y, off };
  }
  // which of the ground's squares (see groundSquares) the splash camera sees, with some to spare for a window made bigger
  inView(plan) {
    const { z, x, y } = this.demoCam(plan), hw = this.scale.width * 0.65 / z, hh = this.scale.height * 0.65 / z;
    return (q) => q.ox < x + hw && q.ox + q.cw > x - hw && q.oy < y + hh && q.oy + q.cw > y - hh;
  }

  // Play, first: the player's own town is dressed, behind the veil (and the splash town stops being dressed, if it
  // still was) (in long slices: the veil is down, and nothing on screen needs to move meanwhile). Its surf and the
  // rest of its ground come once the game is in (dressLater): they are big pictures, slow to make, and the town
  // can be played without them for a moment.
  async dressNext() { ++this.turns; paint.drop('splash'); await this.nextMade; if (this.next) await pace(this.dressTown(this.next, paint), { budget: 40 }); }
  dressLater() { const w = this.w; if (w && !w.dressed && !this.demo) return pace(this.dressRest(w, paint), { budget: 8, alive: () => this.w === w }).catch((err) => console.warn(err)); }
  // then the splash town goes, and the player's own map takes the island's place
  endDemo() { if (!this.demo) return; this.demo = false; this.held = false; this.sea.near = null; this.sea.first = null; if (this.next) this.enter(this.next); else this.begin(); this.next = null; this.fit(); }

  drawGrid() { drawGrid(this.gridGfx.clear(), this.terrain); } // tile lines that follow the ground

  fit() { // buildable square on screen, centred
    const { width, height } = this.scale, cam = this.cameras.main, side = 24;
    if (this.demo && this.townAt) { // the splash: the little night town, pushed right to leave room for the card on a wide screen
      const { z, x, y, off } = this.demoCam(this);
      cam.setZoom(z); cam.centerOn(x, y); gobo(width / 2 + off, height / 2, Math.max(width, height)); return;
    }
    cam.setZoom(Math.min(width / (side * TW + 220), (height - 150) / (side * TH + 200)));
    cam.centerOn(0, ((MAP.lo + MAP.hi) * TH) / 2);
  }

  // Clouds, their shadows and birds drift past the map's edge; this frame, in the background colour, covers
  // everything outside the map diamond so nothing spills off it.
  addFrame() {
    const W = (MAP.n * TW) / 2, H = (MAP.n * TH) / 2, B = 1e5, g = this.add.graphics().setDepth(10);
    for (const pts of [
      [[0, 0], [W, H], [B, H], [B, -B], [0, -B]], [[W, H], [0, 2 * H], [0, B], [B, B], [B, H]],
      [[0, 2 * H], [-W, H], [-B, H], [-B, B], [0, B]], [[-W, H], [0, 0], [0, -B], [-B, -B], [-B, H]],
    ]) poly(g, pts, COLORS.bg);
  }

  // Clouds drift slowly. Each throws a shadow on the ground; the cloud itself fades out as you zoom in,
  // so up close you mostly just see the shadows pass over the land, and zoomed right out you see the clouds.
  addClouds() {
    const r = rng(11), W = MAP.n * TW / 2;
    this.clouds = [];
    for (let i = 0; i < Math.round(12 * (MAP.n / 72) ** 2); i++) { // as many over the map as there were over the first, smaller one
      const sc = 1.1 + r() * 1.1, x = (r() * 2 - 1) * W, y = 150 + r() * MAP.n * TH * 0.9, key = 'cloud' + (i % 3);
      const shadow = this.add.image(x, y, 'shadow' + (i % 3)).setTint(0x0a0c24).setAlpha(0.26).setScale(sc, sc * 0.6).setDepth(6);
      const cloud = this.add.image(x, y, key).setScale(sc, sc * 0.6).setDepth(7);
      this.clouds.push({ cloud, shadow, speed: 6 + r() * 8, lift: 120 + r() * 80 });
    }
    this.wrap = W + 600;
  }

  update(time, delta) {
    if (!this.city) return; // the splash's map is still being made (see load)
    const cam = this.cameras.main, dt = delta / 1000, t0 = performance.now();
    if (!LAB && debug.part('town tick', () => hud.tick())) { debug.part('redraw after a tick', () => this.afterTick()); debug.tick(performance.now() - t0); }
    const rate = this.held ? 0 : LAB ? 1 : hud.rate(); // held: the splash town is still being put up (see load)
    const to = this.framing; // a watched run's camera (see stage), let go of once there so a watcher can look about
    if (to) {
      // a share of what is left each frame
      const k = 0.15, mid = cam.midPoint, z = cam.zoom + (to.z - cam.zoom) * k, x = mid.x + (to.x - mid.x) * k, y = mid.y + (to.y - mid.y) * k;
      cam.setZoom(z); cam.centerOn(x, y);
      if (Math.abs(z - to.z) < 0.005 && Math.hypot(x - to.x, y - to.y) < 4) this.framing = null;
    }
    this.sim = (this.sim || 0) + dt * rate; // the world's own clock: everything that moves runs on it, so Pause stops it and 3x speeds it up
    const sdt = dt * rate;
    { const phase = this.demo ? (DEMO_DUSK + (this.demoT += this.held ? 0 : dt) / DEMO_DAY) % 1 : hud.phase(), tint = skyTint(phase); debug.part('cars and walkers', () => this.net.update(sdt)); debug.part('shadows', () => { const lv = shadowLevel(dt); this.shade.setLevel(lv); showShadows(this.shade.level); this.shade.update(phase); }); this.nav.update(this.sim, this.air, this.sea); debug.part('lights', () => this.night.update(tint, dt)); this.air.craft?.s.setTint(tint); debug.part('windows', () => this.lightWindows(this.sim)); const a = 1 - 0.6 * this.night.dark; for (const g of this.dim) g.setAlpha(a); this.sky?.(tint); }
    const blink = 0.65 + 0.35 * Math.sin(time / 260); for (const m of this.marks.values()) m.setAlpha(blink);
    this.glow(this.lit, 0.8 + 0.2 * Math.sin(time / 320)); debug.part('who is picked out', () => this.follow(dt, time));
    if (!this.demo && (this.saveT += dt) > 15) { this.saveT = 0; debug.part('saving', () => this.save()); }
    if (!this.bare && !this.held && (this.streetT = (this.streetT || 0) + dt * Math.max(1, hud.rate())) > 1.2) debug.part('who is out', () => this.traffic()); // faster time, busier changes
    // WASD / arrows pan, clamped to the map
    if (!typing()) {
      const k = this.keys, dx = (k.D.isDown || k.RIGHT.isDown) - (k.A.isDown || k.LEFT.isDown), dy = (k.S.isDown || k.DOWN.isDown) - (k.W.isDown || k.UP.isDown);
      if (dx || dy) { const v = (650 * dt) / cam.zoom / Math.hypot(dx, dy); cam.scrollX += dx * v; cam.scrollY += dy * v; }
    }
    const W = (MAP.n * TW) / 2, cx = Phaser.Math.Clamp(cam.scrollX + cam.width / 2, -W, W), cy = Phaser.Math.Clamp(cam.scrollY + cam.height / 2, 0, MAP.n * TH);
    cam.scrollX = cx - cam.width / 2; cam.scrollY = cy - cam.height / 2;

    // clouds: fully visible when zoomed out, almost gone when zoomed in; aircraft fade the same way, by height
    const t = Phaser.Math.Clamp((cam.zoom - 0.4) / 0.5, 0, 1), alpha = 0.9 - 0.84 * t;
    const high = Phaser.Math.Clamp((cam.zoom - 0.6) / 0.6, 0, 1); // aircraft start fading a little later
    this.pops.update(dt, cam.zoom); debug.part('trees and wildlife', () => this.life.update(this.sim)); debug.part('building sites', () => this.sites.update(this.sim, sdt, this.view === 'town')); this.fires.update(this.sim, sdt, this.view === 'town'); this.air.update(this.sim, high); debug.part('sea', () => this.sea.update(this.sim)); if (this.demo && !this.sea.it && !this.sea.first) { this.sea.first = 'ship'; this.sea.next = Math.min(this.sea.next, this.sim + 8); } // the splash always has a ship on the way
    for (const c of this.clouds) {
      c.cloud.x += c.speed * sdt; if (c.cloud.x > this.wrap) c.cloud.x = -this.wrap;
      c.cloud.setAlpha(alpha * edge(c.cloud.x, c.cloud.y, 1.5, 3.5)); // clouds are wide, so they start to go well before the edge
      c.shadow.setPosition(c.cloud.x + c.lift * 0.5, c.cloud.y + c.lift + 40); c.shadow.setAlpha(0.26 * edge(c.shadow.x, c.shadow.y, 1.5, 3.5));
    }
    debug.part('see-through', () => this.xray(dt));
    debug.frame(delta, performance.now() - t0); debug.paint(time, () => this.stats());
  }
  // What is pointed at is never hidden. Nothing is see-through until the pointer rests on something: a building, a
  // car, a tile, or the spot a tool is about to work on. Then whatever stands in front of it, and over it on screen,
  // fades for as long as it is pointed at, and fills in again after; so does whatever stands in front of the person
  // being followed. Worked out every few frames; the fading itself is smooth.
  xray(dt) {
    const faded = (this.faded ||= new Map()), SEE = 0.28;
    if ((this.xrayN = (this.xrayN || 0) + 1) % 4 === 0) {
      for (const k of faded.keys()) faded.set(k, 1);
      const shown = []; // what must stay in view: { r: its box on screen, depth, img }
      // a sprite's box, drawn in at the sides (an iso building's picture is empty at its lower corners)
      const box = (img, k) => { const w = img.displayWidth, h = img.displayHeight, x0 = img.x - img.originX * w, y0 = img.y - img.originY * h; return [x0 + w * k, y0, x0 + w * (1 - k), y0 + h]; };
      if (this.view === 'town' && !this.demo && this.city) {
        const a = this.aim, t = this.terrain;
        if (a?.img?.active && a.img.visible) shown.push({ r: box(a.img, a.mover ? 0 : 0.14), depth: a.img.depth, img: a.img });
        else if (a?.o) { const o = a.o, q = [corner(t, o.x, o.y), corner(t, o.x + o.a, o.y), corner(t, o.x + o.a, o.y + o.b), corner(t, o.x, o.y + o.b)], w = (q[1].x - q[3].x) * 0.2; shown.push({ r: [q[3].x + w, q[0].y, q[1].x - w, q[2].y], depth: 3.5 + (q[0].y + q[2].y) / 2e5 }); }
        const f = this.focus != null && this.focusOn; if (f?.active && f.visible && f !== a?.img) shown.push({ r: box(f, 0), depth: f.depth, img: f });
      }
      if (shown.length) {
        const over = (img) => { const r = box(img, 0.14); for (const s of shown) if (img !== s.img && img.depth > s.depth + 1e-7 && r[0] < s.r[2] && r[2] > s.r[0] && r[1] < s.r[3] && r[3] > s.r[1]) return true; return false; };
        for (const b of this.builds.values()) if (b.img.visible && over(b.img)) faded.set(b.img, SEE);
        for (const c of this.civs.values()) if (over(c)) faded.set(c, SEE);
      }
    }
    const k = Math.min(1, dt * 8);
    for (const [img, to] of faded) {
      if (!img.active) { faded.delete(img); continue; }
      const a = img.alpha + (to - img.alpha) * k; img.setAlpha(Math.abs(a - to) < 0.01 ? to : a);
      if (to === 1 && img.alpha === 1) faded.delete(img);
    }
  }
  // what the debug readout shows of the scene (see debug.js)
  stats() {
    const cam = this.cameras.main, list = this.children.list, c = this.city, m = this.net.movers, at = this.cell({ x: cam.width / 2, y: cam.height / 2 });
    let shown = 0; for (const o of list) if (o.visible && o.alpha > 0) shown++;
    return { renderer: this.game.renderer.type === Phaser.WEBGL ? 'WebGL' : 'Canvas', objects: list.length, shown, textures: this.textures.getTextureKeys().length, lights: this.night.sources.size,
      cars: m.filter((v) => v.kind === 'car' && v.s.visible).length + ' of ' + m.filter((v) => v.kind === 'car').length, walkers: m.filter((v) => v.kind === 'folk').length, trees: this.life.items.length,
      buildings: this.builds.size + this.civs.size, people: Math.round(c?.stats.residents ?? 0).toLocaleString('en-US'), jobs: (c?.folk.job.size ?? 0).toLocaleString('en-US'),
      zoom: cam.zoom, at: at.join(','), map: `${MAP.n}×${MAP.n}`, ground: GROUND_RES === 1 ? 'full' : 'half', sim: this.demo ? 'the opening' : (c ? `${Math.floor(c.week)} (year ${c.year})` : '') };
  }

  groupIcons() { for (const g of GROUPS) $('tools').querySelector(`[data-group="${g.g}"] img`).src = toolIcon(this.last[g.g]); }
  // A group button picks the kind used last; pressing it again puts the tool away. From the keyboard, pressing it again
  // steps to the group's next kind instead.
  pickGroup(g, cycle) {
    const grp = GROUPS.find((x) => x.g === g), at = grp.kinds.indexOf(this.tool);
    if (at < 0) return this.pick(this.last[g]);
    if (cycle && grp.kinds.length > 1) return this.pick(grp.kinds[(at + 1) % grp.kinds.length]);
    this.pick(null);
  }
  // Esc: nothing is left in hand. With no tool the pointer only looks: whatever it is over shows its details.
  dropAll() {
    const had = this.tool || this.drag; this.drag = null;
    if (this.tool) this.pick(null); else this.hover.clear();
    ui.show(); if (had) this.drawHover(this.input.activePointer);
  }
  // what a right click puts down: the tool, or else what is being inspected, or else the map view
  letGo() {
    if (this.tool) this.pick(null);
    else if (ui.spot()) ui.show();
    else if (this.view !== 'town') ui.setView('town');
  }
  pick(z) {
    this.tool = z; this.drag = null;
    const grp = GROUPS.find((g) => g.kinds.includes(z));
    if (grp) { this.last[grp.g] = z; this.groupIcons(); }
    for (const b of document.querySelectorAll('#tools .tool')) b.setAttribute('aria-pressed', String(b.dataset.group ? b.dataset.group === grp?.g : b.dataset.zone === z));
    const fly = $('flyout');
    fly.hidden = !(grp && grp.kinds.length > 1);
    if (!fly.hidden) {
      fly.innerHTML = grp.kinds.map((k) => `<button class="tool" data-zone="${k}" type="button" aria-pressed="${k === z}"><img class="ico" alt="" src="${toolIcon(k)}"><span>${toolName(k)}</span></button>`).join('');
      const at = $('tools').querySelector(`[data-group="${grp.g}"]`).getBoundingClientRect(), box = $('tools').getBoundingClientRect(); fly.style.top = 'auto';
      if (document.body.classList.contains('compact')) { fly.style.left = fly.style.right = '8px'; fly.style.bottom = `${innerHeight - box.top + 8}px`; } // a row above the tools
      else { fly.style.right = 'auto'; fly.style.left = `${box.right + 8}px`; fly.style.bottom = `${Math.max(14, innerHeight - at.bottom - 6)}px`; } // beside them, its bottom level with the button's
    }
    this.hover.clear(); this.drawPipes(); ui.peek(); ui.hand(z ? { r: 'Residential zone', c: 'Commercial zone', i: 'Industrial zone', demolish: 'Demolish' }[z] ?? toolName(z) : null); this.input.setDefaultCursor(z ? 'crosshair' : 'default');
    if (z) { ui.show(); this.hint(this.priceOf(z), true, 2600); } else { clearTimeout(this.hintT); $('hint').hidden = true; }
  }
  // what a tool costs, said once when it is picked up
  priceOf(z) {
    const N = E.networks, u = this.city.spec(z);
    if (ZONES.includes(z)) return `${{ r: 'Residential', c: 'Commercial', i: 'Industrial' }[z]} zone · ${coin(E.zoning.permit_per_tile[z])} a tile · drag a rectangle`;
    if (z === 'demolish') return this.view === 'water' ? 'Demolish pipes · drag a rectangle' : 'Demolish · drag a rectangle';
    if (z === 'road') return `Road · ${coin(N.road.build)} a tile · ${coin(N.road.bridge.build)} over water, as a bridge · drag a line`;
    if (NETS.includes(z)) return `${toolName(z)} · ${coin(N[z].build)} a tile · drag a line`;
    return `${toolName(z)} · ${coin(u.build)}, then ${coin(u.upkeep)} a year${u.size[0] !== u.size[1] ? ' · R turns it' : ''}`;
  }
  // Which tile is under the pointer. Raised ground sits higher on screen than its flat spot, so look along the
  // column of tiles in front of the flat guess and take the frontmost one whose raised outline holds the point.
  cell(p) { const w = this.cameras.main.getWorldPoint(p.x, p.y); return cellAt(this.terrain, w.x, w.y); }
  // the tiles a drag covers: a rectangle for zones and demolishing, a line with one corner for roads, lines and pipes
  selection() { return selection(this.drag.from, this.drag.to, { line: NETS.includes(this.tool), max: E.zoning.max_rectangle_tiles }); }
  opts() { return { turn: this.turn, pipes: this.tool === 'demolish' && this.view === 'water' }; }
  // The tool's footprint under the pointer (or the whole drag), in its colour where it can go and red where it can't,
  // with what it would cost. With no tool: the outline of whatever is under the pointer.
  drawHover(p) {
    const g = this.hover.clear(); this.lit = null; this.aim = null; if (this.demo) return; // aim: what is pointed at, which is kept in view (see xray)
    if (p.event?.target?.tagName !== 'CANVAS') return void ui.peek();
    const at = this.cell(p), t = this.terrain, outline = (pts, col, w = 2) => g.lineStyle(w, col, 1).strokePoints(pts.map(([a, b]) => ({ x: a, y: b })), true);
    if (!this.tool) { // what a click would look at
      if (!inBounds(...at) || this.pan?.moved > 6) return void ui.peek();
      const m = p.wasTouch ? null : this.moverAt(p);
      if (m) { this.lit = m.s; this.aim = { img: m.s, mover: true }; return void ui.peekWho(m.trip.pid); } // a car (whose it is) or somebody walking (who)
      if (!p.wasTouch) ui.peek(...at); // its details, for as long as the pointer is on it (a click keeps them open)
      const a = this.city.at(...at), o = a.civic || (a.lot?.state !== 'empty' && a.lot) || { x: at[0], y: at[1], a: 1, b: 1 };
      if (!p.wasTouch) this.lit = (a.civic ? this.civs.get(a.civic.id) : a.lot && a.lot.state !== 'empty' ? this.builds.get(a.lot.key)?.img : null) ?? null; // a building lights up
      if (!p.wasTouch) this.aim = this.lit ? { img: this.lit } : { o };
      return void outline(outlineOf(t, o).map((q) => [q.x, q.y]), 0xffcf5a, 1.5);
    }
    const civic = isCivic(this.tool), tiles = this.drag ? this.selection() : [at], plan = this.city.plan(this.tool, tiles, this.opts());
    const col = this.tool === 'demolish' ? COLORS.bad : COLORS[this.tool] ?? NET_COLOR, ok = new Set(plan.ok.map(([x, y]) => `${x},${y}`));
    if (inBounds(...at)) this.aim = { o: (civic && plan.footprint) || { x: at[0], y: at[1], a: 1, b: 1 } }; // where the tool is about to work
    const shown = civic ? (() => { const f = plan.footprint, out = []; for (let j = 0; j < f.b; j++) for (let i = 0; i < f.a; i++) out.push([f.x + i, f.y + j]); return out; })() : tiles;
    for (const [x, y] of shown) {
      if (!inBounds(x, y)) continue;
      const good = ok.has(`${x},${y}`), d = tileAt(t, x, y);
      poly(g, d, good ? col : COLORS.bad, good ? 0.4 : this.tool === 'demolish' ? 0.08 : 0.22); if (shown.length < 60) outline(d, good ? col : COLORS.bad, 1.5);
    }
    if (civic && plan.footprint) { // how far it reaches: a ring (a fire station has two: saved inside the first, the fire held inside the second)
      const u = this.city.spec(this.tool), f = plan.footprint, c = toScreen(f.x + f.a / 2, f.y + f.b / 2); c.y -= lift(t, f.x + f.a / 2, f.y + f.b / 2);
      const ring = (r, a) => { if (r) g.lineStyle(2, col === NET_COLOR ? 0xffffff : col, a).strokeEllipse(c.x, c.y, r * TW * Math.SQRT2, r * TH * Math.SQRT2); };
      ring(u.radius ?? u.pollution_radius, 0.75); ring(u.contain_radius, 0.4);
    }
    const n = plan.ok.length, poor = plan.cost > this.city.coins;
    const free = (plan.bridged ? ` · ${plan.bridged} across buildings, free` : '') + (plan.spans ? ` · ${plan.spans} of bridge` : '');
    if (this.drag || civic) this.hint(n ? `${civic ? toolName(this.tool) : `${n} tile${n > 1 ? 's' : ''}`} · ${coin(plan.cost)}${free}${poor ? ' · not enough coins' : ''}` : plan.why, n > 0 && !poor, 1e9);
  }
  // do what the tool does to these tiles, and say what it cost or why it could not be done
  commit(tiles) {
    const r = this.city.apply(this.tool, tiles, this.opts());
    if (!r.done) return this.hint(r.why || 'Nothing to do here');
    this.hint(r.cost ? `−${coin(r.cost)}${r.bridged ? ` · ${r.bridged} across buildings, free` : ''}` : r.bridged ? `Free: the buildings carry the power` : 'Done', true, 1400);
    this.afterEdit();
  }
  inspect(x, y) { if (inBounds(x, y)) ui.show(x, y); else ui.show(); }
  // the time of day: the town's clock, or on the splash the evening it shows
  clock() { if (!this.demo) return hud.clock(); const p = DEMO_DUSK + this.demoT / DEMO_DAY; return { hour: (p % 1) * 24, day: Math.floor(p) }; }
  // the car or walker under the pointer (nearest within a few pixels; a walker is a smaller target, so it counts closer)
  moverAt(p) {
    const w = this.cameras.main.getWorldPoint(p.x, p.y), reach = Math.max(9, 13 / this.cameras.main.zoom); let best = null, bd = reach;
    for (const m of this.net.movers) { if (!m.trip || !m.s.visible || m.park > 0.6) continue; const d = Math.hypot(m.s.x - w.x, m.s.y - (m.kind === 'car' ? 5 : 9) - w.y) * (m.kind === 'car' ? 1 : 0.8); if (d < bd) { bd = d; best = m; } }
    return best;
  }
  // The person whose details are open, picked out on the map: a glow on them, and their portrait floating over them.
  // Out on the street they are the car or walker carrying them (put on the road if they are on the way somewhere and
  // not yet shown); otherwise the building they are in.
  follow(dt, time) {
    const pid = this.focus, F = this.city?.folk; if (pid == null || !F || this.demo) { this.halo2.setVisible(false); this.badge.setVisible(false); return; }
    const p = F.person(pid); if (!p) { this.halo2.setVisible(false); this.badge.setVisible(false); return; }
    if ((this.focusT -= dt) <= 0) { // every half second: where are they?
      this.focusT = 0.5; let m = this.net.movers.find((v) => v.trip?.pid === pid && v.park === undefined) ?? null;
      if (!m && !this.focusTried) { this.focusTried = true; const now = this.clock(), out = F.moving(now.hour, now.day), t = [...out.cars, ...out.foot].find((v) => v.pid === pid); if (t && this.net.roads?.size) m = this.net.spawn(out.cars.includes(t) ? 'car' : 'folk', F.route(t), Math.random); }
      const s = F.status(pid, this.clock().hour, this.clock().day), at = s?.at;
      this.focusOn = m ? m.s : at ? (at.zone ? this.builds.get(at.key)?.img : this.civs.get(at.id)) ?? null : null; this.focusTop = m ? (m.kind === 'car' ? 16 : 24) : null;
      const look = lookOf(this.city, p), key = badgeOf(this, pid, look, p.age);
      if (this.badge.texture.key !== key) this.badge.setTexture(key);
    }
    const img = this.focusOn; if (!img?.active || !img.visible) { this.halo2.setVisible(false); this.badge.setVisible(false); return; }
    this.glow(img, 0.85 + 0.15 * Math.sin(time / 280), this.halo2);
    const top = this.focusTop ?? img.originY * img.displayHeight + 4, z = this.cameras.main.zoom;
    this.badge.setPosition(img.x, img.y - top - 3 + Math.sin(time / 300) * 2.5).setScale(Math.min(0.9, Math.max(0.45, 0.5 / z))).setVisible(true);
  }
  // A soft golden glow on one sprite (a building, a car), as if a lamp were turned on it; null puts it out. The glow
  // is the sprite's own outline, blurred and tinted, made the first time that picture is pointed at.
  glow(img, a = 1, h = this.halo) {
    const P = 14; if (!img?.active || !img.visible) { if (h.visible) h.setVisible(false); return; }
    const key = img.texture.key, hk = 'halo:' + key, f = img.frame, w = f.width, ht = f.height;
    if (!this.textures.exists(hk)) {
      if (this.halos.length > 90) { h.setTexture('glow'); for (const k of this.halos) this.textures.remove(k); this.halos = []; }
      const c = document.createElement('canvas'), src = img.texture.getSourceImage(); c.width = w + 2 * P; c.height = ht + 2 * P; const x = c.getContext('2d');
      x.shadowColor = '#ffcf5a'; x.shadowBlur = 11; for (let i = 0; i < 2; i++) x.drawImage(src, 0, 0, w, ht, P, P, w, ht);
      x.shadowColor = 'transparent'; x.shadowBlur = 0; x.globalCompositeOperation = 'source-in'; x.fillStyle = '#ffc64a'; x.fillRect(0, 0, c.width, c.height);
      x.globalCompositeOperation = 'destination-out'; x.globalAlpha = 0.82; x.drawImage(src, 0, 0, w, ht, P, P, w, ht); // inside the outline only a warm wash is left
      this.textures.addCanvas(hk, c); this.halos.push(hk);
    }
    h.setTexture(hk).setOrigin((img.originX * w + P) / (w + 2 * P), (img.originY * ht + P) / (ht + 2 * P)).setPosition(img.x, img.y).setScale(img.scaleX, img.scaleY).setDepth(img.depth + 2e-6).setAlpha(a).setVisible(true);
  }
  // the outline of what was clicked on, for as long as its details are kept open; and lines from it to the places and
  // homes its people have to do with, while the details window is showing them
  drawPin() { const g = this.pinGfx.clear(); if (!this.demo && this.city) drawPin(g, this.city, this.terrain, ui.spot(), this.links); }
  hint(text, ok = false, ms = 1600) { const el = $('hint'); el.innerHTML = text; el.classList.toggle('ok', ok); el.hidden = false; clearTimeout(this.hintT); this.hintT = setTimeout(() => { el.hidden = true; }, ms); }

  // --- the town drawn from the City: called after the player changes something, and after each tick ---
  afterEdit() { this.syncAll(); hud.paint(); ui.refresh(); this.drawPin(); }
  afterTick() {
    this.syncLots();
    if (this.city.ticks % this.city.tpw === 0) { this.traffic(); if (this.view !== 'town') this.drawOverlay(); this.drawPipes(); }
    ui.refresh();
  }
  syncAll() { this.drawZones(); this.syncNet(); this.syncCivics(); this.syncLots(); this.drawPipes(); this.drawOverlay(); this.life.sync(this.occupied()); }
  occupied() { const c = this.city, m = new Map(c.zones); for (const k of c.roads) m.set(k, 1); for (const k of c.lines) m.set(k, 1); for (const k of c.civicAt.keys()) m.set(k, 1); return m; } // tiles the trees keep off
  drawZones() { drawZones(this.zoneGfx.clear(), this.city, this.terrain); }
  syncNet() {
    const c = this.city, sig = netSig(c); if (sig === this.netSig) return; this.netSig = sig;
    this.net.build(this.terrain, c.roads, c.lines, this.seedNum); this.sea.bridges(c.bridges); this.traffic();
  }
  // the bays of a place's car park, on the map (see placeBays): a lot's tile, or minus a civic building's id
  baysAt(place) {
    if (place < 0) return this.civs.get(-place)?.bays ?? null;
    const n = this.city.n, x = place % n, y = (place - x) / n, L = this.city.lotAt.get(`${x},${y}`);
    return L && L.x === x && L.y === y ? this.builds.get(L.key)?.img.bays ?? null : null;
  }
  // the cars and people on the streets: whoever is out at this hour (see Net.streets). Asked again every second or so.
  traffic() { this.streetT = 0; this.net.streets(this.clock(), { most: this.demo ? { car: 70, folk: 60 } : { car: 60, folk: 50 } }); }
  civic(c) {
    const { spec, hi } = civicLook(this.terrain, c), { key, foot, cast, bays } = civicTexture(this, spec);
    const p = toScreen(c.x + c.a / 2, c.y + c.b / 2); p.y -= hi * LH;
    const img = this.add.image(p.x, p.y, key).setOrigin(...foot).setScale(0.5).setDepth(3.5 + p.y / 1e5); this.civs.set(c.id, img);
    img.bays = placeBays(bays, c, hi, img.depth);
    const id = 'c' + c.id; this.shade.set(id, p.x, p.y, cast, img, { kind: 'building', base: hi * LH, lot: [c.x, c.y, c.a, c.b] }); img.once('destroy', () => this.shade.drop(id, img));
    return img;
  }
  syncCivics() {
    const keep = new Set();
    for (const c of this.city.civics.values()) {
      keep.add(c.id); if (!this.civs.has(c.id)) this.civic(c);
    }
    for (const [id, img] of this.civs) if (!keep.has(id)) { img.destroy(); this.civs.delete(id); }
  }
  clearBuilds() { this.lit = null; this.aim = null; this.halo?.setVisible(false); this.halo2?.setVisible(false); this.badge?.setVisible(false); this.badge?.setTexture('glow'); for (const k of this.textures.getTextureKeys()) if (k.startsWith('badge:')) this.textures.remove(k); this.focus = null; this.links = []; this.pops?.clear(); this.sites?.clear(); this.fires?.clear(); this.pinGfx?.clear(); for (const b of this.builds.values()) b.img.destroy(); this.builds.clear(); for (const c of this.civs.values()) c.destroy(); this.civs.clear(); for (const m of this.marks.values()) m.destroy(); this.marks.clear(); }
  // One building per lot that has one. Its look comes from the map seed and the lot, so it stays the same until the
  // lot's state changes: a site (the building rising from the ground), the building, its abandoned self, or rubble.
  syncLots() {
    const keep = new Set(), marks = new Set(), city = this.city;
    const mark = (id, o, what, hi) => { // a sign over something going without
      marks.add(id); let m = this.marks.get(id);
      if (!m) { const p = toScreen(o.x + o.a / 2, o.y + o.b / 2); m = this.add.image(p.x, p.y - hi * LH - 26 - 12 * Math.max(o.a, o.b), 'mark-' + what).setScale(0.42).setDepth(5.4).setLighting(false); this.marks.set(id, m); }
      if (m.texture.key !== 'mark-' + what) m.setTexture('mark-' + what);
    };
    for (const L of city.lots.values()) {
      if (L.state === 'empty') continue;
      const sig = lotSig(L); let v = this.builds.get(L.key); // (a power cut only puts its windows out: see lightWindows)
      if (!v || v.sig !== sig) { v?.img.destroy(); v = { sig, img: this.building(L) }; this.builds.set(L.key, v); }
      if (L.state === 'built') { const w = L.why.find((k) => k === 'road' || k === 'power' || k === 'water') || (L.dark >= 1 ? 'power' : null); if (w) mark(L.key, L, w, L.hi); }
      keep.add(L.key);
    }
    for (const c of city.civics.values()) if (c.works === false) mark('c' + c.id, c, E.utilities[c.kind] || city.max(city.f.power, c) <= 0 ? 'power' : 'road', span(this.terrain, c.x, c.y, c.a, c.b)[1]);
    for (const [k, b] of this.builds) if (!keep.has(k)) { b.img.destroy(); this.builds.delete(k); }
    for (const [k, m] of this.marks) if (!marks.has(k)) { m.destroy(); this.marks.delete(k); }
    this.sites.sync(city, this.builds); this.fires.sync(city, this.builds);
  }
  building(L) {
    const { key, foot, lights, cast, bays } = lotTexture(this, L);
    const p = toScreen(L.x + L.a / 2, L.y + L.b / 2); p.y -= L.hi * LH; const depth = 3.5 + p.y / 1e5;
    const img = this.add.image(p.x, p.y, key).setOrigin(...foot).setScale(0.5).setDepth(depth);
    img.bays = L.state === 'built' ? placeBays(bays, L, L.hi, depth) : [];
    this.shade.set(L.key, p.x, p.y, cast, img, { kind: 'building', base: L.hi * LH, lot: [L.x, L.y, L.a, L.b] }); img.once('destroy', () => this.shade.drop(L.key, img)); // (only its own: a new look for the lot may already stand)
    if (L.state === 'building') img.setTint(0xc8cbe0);
    if (lights && L.state === 'built') this.windows(img, lights, depth, L);
    return img;
  }
  // Lit windows: a glowing copy of the building, a random half of its windows on, swapping to another half now and
  // then. Each building has its own bedtime, so a town doesn't light up in one go. It also throws a little real light.
  windows(img, lights, depth, L) {
    const r = rng(L.x * 977 + L.y * 131 + this.seedNum), thr = 0.1 + r() * 0.5, h = img.displayHeight;
    const glow = this.add.image(img.x, img.y, lights[0]).setOrigin(img.originX, img.originY); glow.setScale(0.5 * img.frame.width / glow.frame.width).setDepth(depth + 1e-6).setBlendMode(Phaser.BlendModes.ADD).setLighting(false).setAlpha(0);
    const src = this.night.add({ x: img.x, y: img.y - h * 0.35, r: 80 + Math.min(L.a, L.b) * 25, color: 0xffc46a, i: 0.3, on: 0, night: false });
    const w = { glow, lights, thr, src, swap: r() * 300, at: 0, L, img };
    this.wins.add(w);
    img.once('destroy', () => { glow.destroy(); this.night.remove(src); this.wins.delete(w); });
  }
  lightWindows(t) {
    const d = this.night.dark, view = this.cameras.main.worldView;
    for (const w of this.wins) {
      const on = w.L.dark > 0 ? 0 : Phaser.Math.Clamp((d - w.thr) * 5, 0, 1), g = w.glow; // no power, no lights
      w.src.on = on; g.setAlpha(on * w.img.alpha); // (a see-through building's windows fade with it)
      if (on <= 0) { g.visible = false; continue; }
      g.visible = g.x > view.x - 300 && g.x < view.right + 300 && g.y > view.y - 300 && g.y < view.bottom + 300;
      if (t > w.swap) { w.at = 1 - w.at; g.setTexture(w.lights[w.at]); w.swap = t + 120 + ((w.thr * 997) % 1) * 260; }
    }
  }
  // --- the map views and the pipes ---
  setView(k) {
    this.view = k; const town = k === 'town';
    this.zoneGfx.setVisible(town); this.gridGfx.setVisible(town && $('opt-grid').checked); for (const m of this.marks.values()) m.setVisible(town);
    this.drawOverlay(); this.drawPipes();
  }
  drawOverlay() { const g = this.overGfx.clear(); if (!this.demo) drawOverlay(g, this.view, this.city, this.terrain, E); }
  // Pipes are underground: they are drawn only while laying them, or in the water view. Blue carries water, grey is dry.
  // Pipes are underground: they are drawn only while laying them, or in the water view (see scene-layers.js)
  drawPipes() { const g = this.pipeGfx.clear(), show = !this.demo && pipesShown(this.view, this.tool); g.setVisible(show); if (show) drawPipes(g, this.city, this.terrain); }
}



// --- loading ---
// The music is already playing (see the top of this file). First the art (the clouds, aircraft, birds and trees among
// it); then both maps' ground at once, the splash's first: the splash map comes up behind the card with the clock
// stopped, its ground, trees, birds and clouds and a plane overhead, while the player's own map (its town read back
// or founded, and all its ground) is made out of sight. Then the splash town is put up a piece at a time (see
// Town.rise): Play comes ready (and the bar goes) as its streets start to show. When the splash town and the
// player's map are both done the clock starts; then the splash's out-of-sight ground, and the guide in its frame.
// Each is a generator run a slice at a time (see pace.js), so the bar keeps moving and nothing on screen sticks; the slowest
// pictures (ground, surf, buildings) are painted by painters beside the page (see painters.js), on the computer's
// other cores. Play pressed early lets the rest of the splash go, and the player's map is drawn behind the veil.
let maps = 0; // maps made so far: each one's ground and surf are kept under keys of their own (see prepare)
let townMade; const townReady = new Promise((done) => { townMade = done; });
// The bar: how far it is to Play. boot.js fills the first PACKS of it as the game's files arrive; the rest is shared
// out between the jobs here that Play waits for, by how long each takes. It never goes back, and it goes once Play
// is ready: what is made after that is made out of sight.
const PACKS = 0.4, JOBS = { art: 0.25, splash: 0.75 }, done = Object.fromEntries(Object.keys(JOBS).map((k) => [k, 0]));
let shown = 0;
function progress(job, share) {
  done[job] = Math.max(done[job], Math.min(1, share));
  const all = Object.keys(JOBS).reduce((n, k) => n + JOBS[k] * done[k], 0);
  shown = Math.max(shown, PACKS + (1 - PACKS) * all); $('load').firstElementChild.style.transform = `translateX(${(shown - 1) * 100}%)`;
}
async function load(boot) {
  const step = (job) => ({ onProgress: (p) => progress(job, p) });
  await pace(boot.art(), step('art'));
  boot.scene.start('town');
  const town = await townReady;
  if (LAB) return void stageReady(town);
  if (!town.demo) { town.begin(); ready(boot.game); await warmGuide(); return; } // no splash (?nodemo, tests): the town is founded only now, so its clock starts with Play ready
  town.held = true;
  // both maps' ground at once; the painters take the splash's first, and let it go if Play is pressed
  const first = paint.group('splash', 0, false), splashMade = pace(town.prepare(islandSeed(), null, true, first), step('splash')); // a new island every visit: its pictures are not kept
  town.nextMade = pace(town.prepare(...town.firstMap(), false, paint), { budget: 6 }).then((w) => { town.next = w; }, (err) => console.error(err));
  const splash = await splashMade;
  town.enter(splash, false); town.aloft();
  const turn = town.turns, onSplash = () => town.turns === turn; // (Play pressed: the splash is let go)
  boot.game.events.once(Phaser.Core.Events.POST_RENDER, () => requestAnimationFrame(reveal)); // the ground, trees and clouds, under the card
  playable(boot.game); // as the streets start to show
  await pace(town.rise(splash, first), { budget: 12, alive: onSplash });
  await town.nextMade;
  ready(boot.game);
  if (onSplash()) await pace(town.groundLeft(splash, first), { budget: 6, alive: () => onSplash() && town.w === splash });
  await starting; // Play was pressed: the game goes in first
  await warmGuide();
  prune(paint.store, VISIT); // the picture store let go of what is no longer asked for
}
// Play comes ready (the veil lifts too, if no frame has done it yet)
function playable(game) {
  if (playable.done) return; playable.done = true;
  for (const k of Object.keys(JOBS)) progress(k, 1);
  $('load').classList.add('done');
  const play = $('play');
  play.disabled = false; play.textContent = 'Play';
  play.addEventListener('click', () => { music.start(); start(game); }, { once: true }); // audio needs this click
  play.focus();
  game.events.once(Phaser.Core.Events.POST_RENDER, () => requestAnimationFrame(reveal));
  setTimeout(reveal, 1000); // never stay dark if a frame never comes
}
// all loaded: the clock starts
function ready(game) {
  if (ready.done) return; ready.done = true;
  const town = game.scene.getScene('town'); if (town) town.held = false; // everything starts
  playable(game);
}
// The guide (the catalog page, in a frame over the game) loads once Play is ready and the player's map is made:
// laid out but out of sight, so it opens at once later (opened before then, it loads there and then). The page says how far it has got and when it is drawn; it is waited for no longer than
// GUIDE_WAIT ms, and if it is late it carries on drawing in the background.
// Where memory is short it is loaded only when it is opened, and let go when it is closed.
const GUIDE_WAIT = 30000;
function warmGuide(onProgress = () => {}) {
  if (LEAN) return Promise.resolve();
  const box = $('catalog'), f = $('catalog-frame');
  if (f.getAttribute('src')) return Promise.resolve(); // opened already
  return new Promise((done) => {
    const end = () => { removeEventListener('message', hear); clearTimeout(late); if (box.classList.contains('warm')) { box.classList.remove('warm'); box.hidden = true; } onProgress(1); done(); };
    const hear = (e) => { if (e.origin !== location.origin || e.source !== f.contentWindow) return; if (e.data?.catalog === 'progress') onProgress(e.data.share); else if (e.data?.catalog === 'ready') end(); };
    const late = setTimeout(end, GUIDE_WAIT);
    addEventListener('message', hear);
    f.addEventListener('error', end, { once: true });
    box.classList.add('warm'); box.hidden = false; f.src = 'catalog/?embed=1';
  });
}

// The night-coloured veil over the game: it lifts when the first picture is ready (so the town fades in whether the
// game came from the network or from the cache), and dips again for a moment when Play is pressed, to change the
// splash town for your own map behind it.
// the pool of light over the splash city: centred on the town as it is on screen, as wide as the screen; gone once you play
const gobo = (x, y, r) => { const g = $('gobo').style; g.setProperty('--gx', `${Math.round(x)}px`); g.setProperty('--gy', `${Math.round(y)}px`); g.setProperty('--gr', `${Math.round(r * 0.62)}px`); };
const veil = $('veil'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let lifted = false;
const fade = (to, ms) => new Promise((done) => { veil.style.transition = still ? 'none' : `opacity ${ms}ms ease`; veil.style.opacity = to; setTimeout(done, still ? 0 : ms); });
const reveal = () => { if (!lifted) { lifted = true; fade(0, 1500); } };
const frame = () => new Promise((done) => requestAnimationFrame(() => done()));

// A small screen (a phone, held either way) gets its own layout: the status along the top, the tools along the bottom,
// and everything else behind the menu button. style.css does the drawing; this says when, and how much room is left.
const small = matchMedia('(max-width: 720px), (max-height: 520px)');
function layout() {
  const root = document.documentElement, body = document.body, box = (id) => ($(id).hidden ? null : $(id).getBoundingClientRect());
  body.classList.toggle('compact', small.matches);
  if (!small.matches) { body.classList.remove('menu-open', 'views-open', 'notes-open'); $('menu').setAttribute('aria-expanded', 'false'); }
  const h = box('hud'), t = box('tools');
  root.style.setProperty('--below', `${Math.round(h ? h.bottom + 8 : 60)}px`); // where the status ends: what opens under it starts here
  root.style.setProperty('--dock', `${t ? Math.round(innerHeight - t.top) : 70}px`); // how much of the bottom the tools take
  const k = box('corner'); root.style.setProperty('--side', `${Math.round(Math.max(h ? h.right : 240, k ? innerWidth - k.left : 0) + 12)}px`); // what stands either side of the map views, which sit in the middle
  document.body.classList.toggle('tight', !!h && !!t && t.top - h.bottom < 236); // no room between the two for a tile's details: they go beside the tools
  ui.fit();
}
small.addEventListener('change', layout); addEventListener('resize', layout); addEventListener('orientationchange', layout);
new ResizeObserver(layout).observe($('hud')); new ResizeObserver(layout).observe($('tools'));
for (const id of ['hud', 'tools', 'corner']) $(id).addEventListener('animationend', layout); // they slide in: measure again once they have landed

let starting; // going into the game, from Play till the veil has lifted (a promise)
function start(game) { return (starting = goIn(game)); }
async function goIn(game) {
  const guide = (on) => $('catalog-frame').contentWindow?.postMessage({ catalog: 'hold', on }, location.origin); // (see catalog.js)
  guide(true);
  lifted = true; // the splash is going: the town behind it need not fade in on its own
  $('splash').classList.add('hide'); $('gobo').classList.add('off');
  await fade(1, 550);
  // the player's map is drawn behind the veil; the game stops drawing frames nobody can see meanwhile, so they do not
  // take the time
  const town = game.scene.getScene('town');
  game.loop.sleep(); try { await town?.dressNext(); } finally { game.loop.wake(); }
  for (const id of ['hud', 'tools', 'corner', 'views', 'alerts']) $(id).hidden = false;
  layout(); town?.endDemo(); hud.paint();
  game.canvas.focus();
  await frame(); await frame(); // the player's map drawn once behind the veil, so the fade runs on frames that come on time
  await fade(0, 1400);
  town?.dressLater(); // the surf and any ground still to paint
  guide(false);
}

// panels: gear = settings, ? = about; one open at a time, Esc / outside click closes
function wireUi() {
  const pairs = [['gear', 'settings'], ['info', 'about'], ['bud', 'budget']];
  const close = () => { pairs.forEach(([b, p]) => { $(p).hidden = true; $(b).setAttribute('aria-expanded', 'false'); }); $('about').style.zIndex = ''; $('alerts').classList.remove('under'); document.body.classList.remove('notes-open'); $('nt').setAttribute('aria-expanded', 'false'); };
  pairs.forEach(([b, p]) => $(b).addEventListener('click', (e) => { e.stopPropagation(); const open = $(p).hidden; close(); $(p).hidden = !open; $(b).setAttribute('aria-expanded', String(open)); $('alerts').classList.toggle('under', open); if (p === 'budget') ui.openBudget(); }));
  $('coins').addEventListener('click', () => $('bud').click());
  // the menu button (small screens): the buttons of the top right fold into it, with the map views and notifications beside them
  const body = document.body, menu = (on) => { body.classList.toggle('menu-open', on); $('menu').setAttribute('aria-expanded', String(on)); };
  $('menu').addEventListener('click', (e) => { e.stopPropagation(); const on = !body.classList.contains('menu-open'); close(); menu(on); });
  $('corner').addEventListener('click', (e) => { if (e.target.closest('.btns button')) menu(false); }, true); // choosing something puts the menu away
  $('vw').addEventListener('click', (e) => { e.stopPropagation(); const on = !body.classList.contains('views-open'); body.classList.toggle('views-open', on); $('vw').setAttribute('aria-expanded', String(on)); });
  $('nt').addEventListener('click', (e) => { e.stopPropagation(); const on = !body.classList.contains('notes-open'); close(); body.classList.toggle('notes-open', on); $('nt').setAttribute('aria-expanded', String(on)); });
  // the graphs: a window over the map (the button or G), closed by Esc, the cross or a click outside it
  $('gra').addEventListener('click', (e) => { e.stopPropagation(); close(); ui.graphs.toggle(); });
  // the catalog: the whole catalog page in a modal (loaded the first time it opens); Esc or the page behind closes it
  const shut = () => { $('catalog').hidden = true; if (LEAN) { const f = $('catalog-frame'), blank = f.cloneNode(); blank.removeAttribute('src'); f.replaceWith(blank); } game_focus(); }; // (a new frame: the old page goes, all it drew with it)
  const game_focus = () => document.querySelector('#game canvas')?.focus();
  // the guide opens at its top, or at a section (the how-to-play button goes to the first town and the controls)
  const openGuide = (at = '') => {
    close(); const f = $('catalog-frame');
    if (!f.getAttribute('src')) f.src = `catalog/?embed=1${at}`; else if (at) { try { f.contentWindow.location.hash = ''; f.contentWindow.location.hash = at; } catch { /* not ready yet */ } }
    $('catalog').classList.remove('warm'); $('catalog').hidden = false; f.focus();
  };
  $('book').addEventListener('click', (e) => { e.stopPropagation(); openGuide(); });
  $('howto').addEventListener('click', (e) => { e.stopPropagation(); openGuide('#gp-first'); });
  $('catalog-x').addEventListener('click', shut);
  $('catalog').addEventListener('pointerdown', (e) => { if (e.target === $('catalog')) shut(); });
  addEventListener('message', (e) => { if (e.origin === location.origin && e.data === 'catalog-close') shut(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('catalog').hidden) shut(); });
  document.addEventListener('pointerdown', (e) => { if (!e.target.closest('.panel, #corner, #hud, #tools, #flyout')) close(); if (!e.target.closest('#corner')) menu(false); if (!e.target.closest('#alerts, #corner')) body.classList.remove('notes-open'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); if ((e.key === 'm' || e.key === 'M') && !typing()) $('mute').click(); if ((e.key === 'g' || e.key === 'G') && !typing() && !e.ctrlKey && !e.metaKey && $('catalog').hidden && $('newgame').hidden && !$('corner').hidden) $('gra').click(); if ((e.key === 'f' || e.key === 'F') && !typing() && !e.ctrlKey && !e.metaKey && !e.altKey && $('catalog').hidden && $('newgame').hidden && !$('corner').hidden && !$('full').hidden) $('full').click(); });
  // New game: a window to pick the map and the starting money, then everything starts afresh
  const ng = () => !$('newgame').hidden;
  // what the land of the seed in the box is good for (an empty box gets a random one at the start, so says nothing)
  const trait = () => { const seed = $('ng-seed').value.trim(); $('ng-trait').textContent = seed ? E.maps[makeTerrain(parseSeed(seed)).kind].trait : ''; };
  const openNew = () => { close(); $('ng-seed').value = randomSeed(); $('ng-warn').hidden = !bus.built?.(); trait(); $('newgame').hidden = false; $('ng-seed').focus(); $('ng-seed').select(); };
  const shutNew = () => { $('newgame').hidden = true; game_focus(); };
  const startNew = () => { const seed = $('ng-seed').value.trim() || randomSeed(); $('newgame').hidden = true; game_focus(); bus.dispatchEvent(new CustomEvent('seed', { detail: seed })); };
  $('ng-open').addEventListener('click', (e) => { e.stopPropagation(); openNew(); });
  $('ng-roll').addEventListener('click', () => { $('ng-seed').value = randomSeed(); trait(); });
  $('ng-same').addEventListener('click', () => { $('ng-seed').value = bus.seed ?? randomSeed(); trait(); });
  $('ng-seed').addEventListener('input', trait);
  $('ng-start').addEventListener('click', startNew);
  $('ng-cancel').addEventListener('click', shutNew);
  $('ng-seed').addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') startNew(); else if (e.key === 'Escape') shutNew(); });
  $('newgame').addEventListener('pointerdown', (e) => { if (e.target === $('newgame')) shutNew(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && ng()) shutNew(); });
  $('over-again').addEventListener('click', () => { $('over').hidden = true; bus.dispatchEvent(new Event('again')); });
  // sound
  const paint = () => { for (const id of ['mute', 'hush']) { $(id).setAttribute('aria-pressed', String(music.state.muted)); $(id).classList.toggle('off', music.state.muted); } };
  for (const id of ['mute', 'hush']) $(id).addEventListener('click', () => { music.setMuted(!music.state.muted); paint(); });
  $('opt-vol').value = music.state.volume * 100;
  $('opt-vol').addEventListener('input', (e) => { music.setVolume(e.target.value / 100); if (music.state.muted) { music.setMuted(false); paint(); } });
  paint();
}
wireUi(); wireShadows();

const startGame = () => new Phaser.Game({
  type: Phaser.AUTO, parent: 'game', transparent: false, backgroundColor: COLORS.bg,
  scale: { mode: Phaser.Scale.RESIZE, width: '100%', height: '100%' },
  render: { antialias: true, roundPixels: false, mipmapFilter: 'LINEAR_MIPMAP_LINEAR', maxLights: MAX_LIGHTS },
  scene: [Boot, Town],
});

// A watched run in the game's own view: the game is started for the first one, and shows the run's town. The run moves
// the town on; the scene only draws it (see lab.js).
let stageReady, staged = null;
function stage() {
  staged ??= new Promise((done) => { stageReady = done; startGame(); });
  return staged.then((town) => {
    let framed = '';
    // the camera takes in the streets, and moves out as the town grows
    const frameTown = () => {
      const c = town.city, key = `${c.roads.size}`; if (key === framed || !c.roads.size) return; framed = key;
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      for (const k of c.roads) { const [x, y] = k.split(',').map(Number), p = toScreen(x, y); x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); }
      const cam = town.cameras.main, z = Phaser.Math.Clamp(Math.min(town.scale.width / (x1 - x0 + 500), town.scale.height / (y1 - y0 + 300)), 0.25, 1.1);
      town.framing = { x: (x0 + x1) / 2, y: (y0 + y1) / 2, z }; // eased to in update(), so a street laid on the way only moves the mark
    };
    return {
      show(city) {
        town.game.loop.wake(); document.body.classList.add('staged'); $('hud').hidden = false;
        const w = drain(town.prepare(city.seed, null, false, paintHere, city)); drain(town.dress(w)); town.enter(w, false);
        frameTown();
      },
      changed() { town.afterEdit(); hud.follow(); frameTown(); },
      ticked() { town.afterTick(); hud.follow(); },
      hide() { document.body.classList.remove('staged'); $('hud').hidden = true; town.game.loop.sleep(); }, // nothing drawn while the flat map is up
    };
  });
}
if (LAB) window.__lab = createLab(E, { full: stage, plain: flatView });
else startGame();
//# sourceURL=slop-town/src/main.js
// Chill generative lounge, synthesized with WebAudio at runtime (no audio files, nothing fetched).
// Slow jazzy 8-bar loop (maj9 / m9 / 13 chords), electric piano, warm pad, soft bass, brushes,
// and a sparse pentatonic melody that is different every time. start() can run at once, but most browsers keep the sound
// held until the page is first clicked or a key is pressed: start() again from that gesture lets it out.
const FADE = 3; // seconds to fade the music in
const BPM = 66, BEAT = 60 / BPM, STEP = BEAT / 2, BAR = BEAT * 4;
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
const CHORDS = [
  { c: [48, 52, 55, 59, 62], b: 36 }, // Cmaj9
  { c: [45, 48, 52, 55, 59], b: 33 }, // Am9
  { c: [50, 53, 57, 60, 64], b: 38 }, // Dm9
  { c: [53, 59, 62, 64, 69], b: 31 }, // G13
  { c: [53, 57, 60, 64, 67], b: 41 }, // Fmaj9
  { c: [52, 55, 59, 62, 66], b: 40 }, // Em9
  { c: [50, 53, 57, 60, 64], b: 38 }, // Dm9
  { c: [53, 59, 62, 64, 69], b: 31 }, // G13
];
const MELODY = [67, 69, 72, 74, 76, 79, 81, 84]; // C major pentatonic

export function createMusic() {
  const saved = JSON.parse(localStorage.getItem('slop-town-audio') || '{}');
  const state = { muted: !!saved.muted, volume: saved.volume ?? 0.7 };
  const save = () => localStorage.setItem('slop-town-audio', JSON.stringify(state));
  let ctx, master, dry, wet, echo, noiseBuf, timer, next = 0, step = 0, mel = 3, faded = false, live = false, fadeEnd = 0;

  const env = (g, t, peak, attack, dur) => { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); };
  const osc = (type, f, t, dur, dest, detune = 0) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = detune; o.connect(dest); o.start(t); o.stop(t + dur + 0.1); return o; };

  function piano(t, m, vel, dur = 2.4, send = 1) {
    const g = ctx.createGain(); env(g, t, vel, 0.01, dur);
    const bell = ctx.createGain(); env(bell, t, vel * 0.18, 0.003, 0.18);
    osc('sine', hz(m), t, dur, g); osc('triangle', hz(m), t, dur, g, 3); osc('sine', hz(m) * 14, t, 0.2, bell);
    const out = ctx.createGain(); out.gain.value = send; g.connect(out); bell.connect(out);
    out.connect(dry); out.connect(wet); const e = ctx.createGain(); e.gain.value = 0.35 * send; out.connect(e); e.connect(echo);
  }
  function pad(t, notes, dur) {
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 650; lp.Q.value = 0.2;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.02, t + 1.2); g.gain.setValueAtTime(0.02, t + dur - 0.3); g.gain.linearRampToValueAtTime(0.0001, t + dur + 1.4);
    lp.connect(g); g.connect(dry); g.connect(wet);
    for (const m of notes) { osc('sawtooth', hz(m), t, dur + 1.5, lp, -7); osc('sawtooth', hz(m), t, dur + 1.5, lp, 7); }
  }
  function bass(t, m, vel) {
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380;
    const g = ctx.createGain(); env(g, t, vel, 0.02, 1.1); lp.connect(g); g.connect(dry);
    osc('sine', hz(m), t, 1.1, lp); osc('triangle', hz(m) * 2, t, 1.1, lp);
  }
  function brush(t, vel, freq, dur) {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf; const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = freq; bp.Q.value = 0.8;
    const g = ctx.createGain(); env(g, t, vel, 0.004, dur); s.connect(bp); bp.connect(g); g.connect(dry); s.start(t); s.stop(t + dur + 0.05);
  }

  function schedule(t, s) {
    const bar = Math.floor(s / 8) % CHORDS.length, k = s % 8, ch = CHORDS[bar], j = () => (Math.random() - 0.5) * 0.02;
    if (k === 0) { pad(t, [ch.c[1], ch.c[3], ch.c[4]], BAR); ch.c.forEach((m, i) => piano(t + i * 0.035 + j(), m, 0.05, 3)); }
    if (k === 5 && Math.random() < 0.65) ch.c.slice(2).forEach((m, i) => piano(t + i * 0.03 + j(), m, 0.032, 2));
    if (k === 0) bass(t, ch.b, 0.26);
    if (k === 4 && Math.random() < 0.8) bass(t + j(), ch.b + (Math.random() < 0.5 ? 7 : 0), 0.18);
    if (k % 2 === 1) brush(t, 0.018, 7000, 0.07);
    if (k === 2 || k === 6) brush(t, 0.022, 3200, 0.2);
    if (Math.random() < (k % 2 ? 0.07 : 0.15)) { mel = Math.max(0, Math.min(MELODY.length - 1, mel + [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)])); piano(t + j(), MELODY[mel], 0.045, 2.8, 1.2); }
  }
  // The first sound fades in from silence over FADE seconds, once, and only when the context is really running.
  const goal = () => (state.muted ? 0 : state.volume * 0.9);
  function beginFade() {
    if (faded || ctx.state !== 'running') return;
    faded = true; fadeEnd = ctx.currentTime + FADE;
    const g = master.gain; g.cancelScheduledValues(ctx.currentTime); g.setValueAtTime(0, ctx.currentTime); g.linearRampToValueAtTime(goal(), fadeEnd);
  }
  function tick() {
    if (ctx.state !== 'running') { live = false; return; } // blocked or hidden: schedule nothing, so no stale notes burst out later
    if (!live) { live = true; next = ctx.currentTime + 0.15; }
    beginFade();
    while (next < ctx.currentTime + 0.5) { schedule(next, step); next += STEP; step = (step + 1) % (8 * CHORDS.length); }
  }
  const apply = () => {
    if (!master || !faded) return; // before the fade begins it reads the latest state itself
    const g = master.gain, now = ctx.currentTime;
    if (now < fadeEnd) { g.cancelScheduledValues(now); g.setValueAtTime(g.value, now); g.linearRampToValueAtTime(goal(), fadeEnd); } // retarget the ramp
    else g.setTargetAtTime(goal(), now, 0.15);
  };

  function start() {
    if (ctx) { ctx.resume(); tick(); return; }
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor(); master.connect(comp); comp.connect(ctx.destination);
    dry = ctx.createGain(); dry.connect(master);
    wet = ctx.createGain(); wet.gain.value = 0.5; const verb = ctx.createConvolver(); // generated 3 s reverb tail
    const len = ctx.sampleRate * 3, ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3; }
    verb.buffer = ir; wet.connect(verb); verb.connect(master);
    echo = ctx.createDelay(2); echo.delayTime.value = BEAT * 0.75; const fb = ctx.createGain(); fb.gain.value = 0.32; const lpf = ctx.createBiquadFilter();
    lpf.type = 'lowpass'; lpf.frequency.value = 2200; echo.connect(lpf); lpf.connect(fb); fb.connect(echo); lpf.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const nd = noiseBuf.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    next = ctx.currentTime + 0.15; timer = setInterval(tick, 150); ctx.addEventListener?.('statechange', tick); tick();
    document.addEventListener('visibilitychange', () => { if (document.hidden) ctx.suspend(); else ctx.resume(); });
  }
  return {
    start, state,
    get playing() { return ctx?.state === 'running'; }, // false while the browser still holds the sound back
    setMuted(m) { state.muted = m; save(); apply(); },
    setVolume(v) { state.volume = v; save(); apply(); },
  };
}
//# sourceURL=slop-town/src/music.js
// Running lights at night. Ships carry red and green sidelights, a white masthead light and stern light, and a lit
// bridge; their lamps throw real (Phaser) light on the water and shore and leave a loose streak of reflection on the
// water. Planes carry wingtip lights, a tail light, a flashing beacon and a row of lit cabin windows. Those are weak
// lights: they glow, but they don't light the ground (and cast no shadows).
import Phaser from 'phaser';
import { AIR, offset, project, skyAlpha } from 'slop/air.js';
import { SEA } from 'slop/sea.js';

const RED = 0xff3040, GREEN = 0x3cff8c, WHITE = 0xfff4d8, WARM = 0xffd070;

export class NavLights {
  constructor(scene) {
    this.sc = scene; this.dots = []; this.used = 0;
    this.lamps = [0, 1].map((i) => scene.night.add({ x: 0, y: 0, r: 100 - i * 25, color: i ? WARM : WHITE, i: i ? 0.14 : 0.28, z: 24, on: 0 }));
  }
  dot(x, y, color, s, a, depth = 9.6, sy = s) { // one pooled additive glow spot
    let d = this.dots[this.used++];
    if (!d) d = this.dots[this.used - 1] = this.sc.add.image(0, 0, 'glow').setBlendMode(Phaser.BlendModes.ADD).setLighting(false);
    d.setPosition(x, y).setTint(color).setScale(s, sy).setAlpha(a).setDepth(depth).setVisible(true);
  }
  update(t, air, sea) {
    const dark = this.sc.night.dark; this.used = 0;
    for (const l of this.lamps) l.on = 0;
    const view = this.sc.cameras.main.worldView;
    const ship = sea.it?.kind === 'ship' && sea.it.sprites[0].visible ? sea.it.sprites[0] : null;
    if (dark > 0.05 && ship) {
      const k = Number(/ship(\d+)f/.exec(ship.texture.key)?.[1] ?? 0), ang = k * Math.PI * 2 / 16, S = SEA.ship.size, at = (p) => { const [ox, oy] = project(S, ang, p); return [ship.x + ox, ship.y + oy]; };
      const dark = this.sc.night.dark * ship.alpha; // fades with the ship at the map's edge
      const lamps = [[at([0.92, 0.15, 0.2]), RED], [at([0.92, -0.15, 0.2]), GREEN], [at([-0.87, 0, 0.52]), WHITE], [at([-1.08, 0, 0.22]), WHITE]];
      for (const [[x, y], c] of lamps) { const w = c === WHITE ? 0.55 : 1; this.dot(x, y, c, 0.2 * w, dark * w); this.dot(x, y + 14, c, 0.08, dark * 0.45, 0.9, 0.5); } // the lamp, and its streak on the water
      for (const y of [-0.12, -0.04, 0.04, 0.12]) { const [px, py] = at([-0.715, y, 0.36]); this.dot(px, py, WARM, 0.07, dark * 0.7, 9.6); } // lit bridge windows
      const [bx, by] = at([0.9, 0, 0.3]), [dx, dy] = at([-0.8, 0, 0.35]);
      this.lamps[0].x = bx; this.lamps[0].y = by; this.lamps[0].on = 1; this.lamps[1].x = dx; this.lamps[1].y = dy; this.lamps[1].on = 1;
    }
    const c = air.craft;
    if (dark > 0.05 && c && c.s.alpha > 0.05) {
      const a = c.s.alpha * dark, pt = (p) => { const [ox, oy] = offset(c.kind, c.k, p); return [c.s.x + ox, c.s.y + oy]; };
      const flash = (Math.sin(t * 7) > 0.6 ? 1 : 0.1) * a, d = c.s.depth + 0.01;
      const spec = { plane: { tip: [0.1, 0.43, 0.07], tail: [-0.33, 0, 0.05], top: [0, 0, 0.09], cab: [-0.04, 0.2, 0.045] }, jet: { tip: [-0.2, 0.74, -0.03], tail: [-0.8, 0, 0.06], top: [0, 0, 0.09], cab: [-0.25, 0.5, 0.05] }, heli: { tip: [0.12, 0.09, 0.01], tail: [-0.52, 0, 0.07], top: [0, 0, 0.14], cab: [0.0, 0.02, 0.04] } }[c.kind];
      const [lx, ly] = pt([spec.tip[0], -spec.tip[1], spec.tip[2]]), [rx, ry] = pt(spec.tip), [tx, ty] = pt(spec.tail), [ux, uy] = pt(spec.top);
      this.dot(lx, ly, RED, 0.15, a * 0.8, d); this.dot(rx, ry, GREEN, 0.15, a * 0.8, d); this.dot(tx, ty, WHITE, 0.12, a * 0.7, d); this.dot(ux, uy, RED, 0.2, flash * 0.9, d);
      const n = c.kind === 'heli' ? 1 : 5; // lit cabin windows in a row along the fuselage
      for (let i = 0; i < n; i++) { const [px, py] = pt([spec.cab[0] + i * spec.cab[1] / Math.max(1, n - 1) * (c.kind === 'jet' ? 1 : 0.5), 0, spec.cab[2]]); this.dot(px, py, WARM, 0.05, a * 0.5, d); }
    }
    for (let i = this.used; i < this.dots.length; i++) this.dots[i].visible = false;
  }
}
//# sourceURL=slop-town/src/navlights.js
// Roads (bridges where they cross water), power lines, lamp posts and the cars that drive on them, placed on the map.
// The lights are the point: lamps along the road, headlights and tail lights on every car.
import Phaser from 'phaser';
import { drawRoad, drawPower, SLOPES, DIR, SIDES } from 'slop/infra.js';
import { toScreen, level, lift, rng } from 'slop/iso.js';
import { LH } from 'slop/config.js';
import { drain } from 'slop/pace.js';
import { ensureCar, ensureFolk, folkFeet, CAR_ANIMS, CAR_FPS, FOLK_ANIMS, FOLK_FPS } from 'slop/folk.js';
import { carOf, lookOf } from 'slop/looks.js';
import { wayThrough, way, along as onWay, headingOf } from 'slop/ways.js';

const K = (x, y) => `${x},${y}`;
const slope = (t, x, y) => { const c = [level(t, x, y), level(t, x + 1, y), level(t, x + 1, y + 1), level(t, x, y + 1)], m = Math.min(...c), h = c.map((v) => v - m); return { h: SLOPES.find((s) => s.every((v, i) => v === h[i])) || SLOPES[0], base: m }; };
const hash = (x, y, s) => { let h = (x * 73856093) ^ (y * 19349663) ^ (s * 83492791); h = Math.imul(h ^ (h >>> 13), 0x5bd1e995); return ((h ^ (h >>> 15)) >>> 0) / 4294967296; };
const WARM = 0xffd08a, LAMP_GAP = 3, PARK_SCALE = 0.26, CREEP = 0.55, BACK = 0.3, NONE = 0xffff; // CREEP: tiles a second across a car park, BACK: reversing out of a bay
// the sides of tile x,y that join a neighbour in set; a straight piece; and a line running along a straight street (a: the road's arms, l: the line's)
const arms = (set, x, y) => SIDES.filter((a) => set.has(K(x + DIR[a][0], y + DIR[a][1])));
const straight = (a) => a.length === 2 && DIR[a[0]][0] === -DIR[a[1]][0] && DIR[a[0]][1] === -DIR[a[1]][1];
const along = (a, l) => !!a && straight(a) && l.length > 0 && l.every((s) => !!DIR[s][0] === !!DIR[a[0]][0]);
// A household's car: one of a few for each income (so a villa's is not a tenement's), always the same one for the
// same household. { id, ride, name }.
// a street lamp: a slim pole and an arm reaching over the road, drawn at double size (shown at half)
function lampArt(scene) {
  if (scene.textures.exists('lamp')) return;
  const c = document.createElement('canvas'); c.width = 36; c.height = 100; const x = c.getContext('2d');
  x.fillStyle = '#4a4f73'; x.fillRect(16, 14, 4, 82); x.fillStyle = '#6a7099'; x.fillRect(16, 14, 1.6, 82);
  x.fillStyle = '#4a4f73'; x.fillRect(16, 12, 14, 3.5);
  x.fillStyle = '#2b2f4f'; x.beginPath(); x.roundRect(24, 14, 11, 6, 2); x.fill();
  x.fillStyle = '#fff3c8'; x.fillRect(26, 19, 7, 2.4);
  scene.textures.addCanvas('lamp', c);
}
const LAMP_HEAD = [29.5 / 36, 19.5 / 100], LAMP_FOOT = [18 / 36, 94 / 100];
// What casts a shadow (see shade.js): [x, y, z] points, x and y in tiles from the foot, z in px up. A lamp post is its
// pole and its arm (which reaches out to the right on the screen: along +x, -y); a person, a slim upright prism;
// a car, a box turned to its heading (k, eighths of a turn).
const LAMP_CAST = [[[-0.015, -0.015, 0], [0.015, 0.015, 0], [-0.015, -0.015, 41], [0.015, 0.015, 41]], [[0, 0, 40], [0.11, -0.11, 40], [0, 0, 42], [0.11, -0.11, 42]]];
const FOLK_CAST = [[0, 1, 2, 3, 4, 5].flatMap((i) => [0, 13].map((z) => [Math.cos(i * 1.047) * 0.035, Math.sin(i * 1.047) * 0.035, z]))];
const CARS_CAST = Array.from({ length: 8 }, (_, k) => {
  const a = k * Math.PI / 4, c = Math.cos(a), s = Math.sin(a);
  return [[-0.14, 0.14].flatMap((l) => [-0.075, 0.075].flatMap((w) => [0, 7].map((z) => [l * c - w * s, l * s + w * c, z])))];
});
const carCast = (k) => CARS_CAST[((k % 8) + 8) % 8];

export class Net {
  constructor(scene) { this.scene = scene; this.objs = []; this.srcs = []; this.movers = []; this.tiles = new Map(); this.made = {}; this.lots = new Map(); this.parked = []; lampArt(scene); }
  clear() {
    for (const o of this.objs) o.destroy();
    for (const id of this.shades) this.scene.shade?.drop(id); this.shades = [];
    for (const s of this.srcs) this.scene.night.remove(s);
    for (const c of this.movers) { c.s.destroy(); for (const o of c.fx) o.destroy(); if (c.src) this.scene.night.remove(c.src); c.fxs?.forEach((f) => this.scene.night.sources.delete(f)); }
    this.folk?.out.clear(); this.clearParking();
    this.objs = []; this.srcs = []; this.movers = []; this.tiles.clear(); this.rr = null; this.made = {};
  }
  get folk() { return this.scene.city?.folk; } // the town's people: everybody on the street is one of them (see People.moving)
  tex(key, draw) { const sc = this.scene; if (!sc.textures.exists(key)) { const b = draw(); sc.textures.addCanvas(key, b.canvas); this.feet[key] = b.foot; this.casts[key] = b.cast; } return key; }
  feet = {}; casts = {}; shades = []; // the ids of the shadows it has handed to the scene's shade
  glow(x, y, depth, color, sx, sy, a = 1) { // an additive soft spot, shining only at night (see Night)
    const g = this.scene.add.image(x, y, 'glow').setScale(sx, sy).setTint(color).setDepth(depth).setBlendMode(Phaser.BlendModes.ADD).setLighting(false).setAlpha(0);
    this.objs.push(g); return Object.assign(g, { glowAlpha: a });
  }
  // Every piece of road and line, each joined to its neighbours: a generator that draws a piece's texture the first
  // time it is needed, hands it to put(key, x, y, base, depth) and yields. Returns each road tile's arms.
  *pieces(terrain, roads, power, put, order = roads) {
    const place = (kind, set, x, y, draw, depth, o = {}) => {
      const a = arms(set, x, y), { h, base } = slope(terrain, x, y), idx = SLOPES.indexOf(h), key = this.tex(`${kind}:${a}:${idx}:${JSON.stringify(o)}`, () => draw({ arms: a, h, ...o }));
      put(key, x, y, base, depth); return a;
    };
    const armsAt = new Map();
    for (const k of order) {
      const [x, y] = k.split(',').map(Number);
      armsAt.set(k, place('road', roads, x, y, (o) => drawRoad({ ...o, tier: 'low' }), 3.1, terrain[y]?.[x] === 'w' ? { bridge: true } : {})); // over water: a bridge
      yield;
    }
    // A line over a road: crossing it, just the cables; running along a straight street, the pole stands on the far
    // pavement with its arm out over the carriageway (and the street's lamps keep to the near side: see build).
    for (const k of power) { const [x, y] = k.split(',').map(Number); place('power', power, x, y, (o) => drawPower(o), 3.5, !roads.has(k) ? {} : along(armsAt.get(k), arms(power, x, y)) ? { side: DIR[armsAt.get(k)[0]][0] ? [0, -0.42] : [-0.42, 0] } : { pole: false }); yield; }
    return armsAt;
  }
  // draws every piece these roads and lines will need, without putting anything on the map (see pace.js)
  *warm(terrain, roads, power) { yield* this.pieces(terrain, roads, power, () => {}); }
  // roads and power: sets of 'x,y'. Draws each tile joined to its neighbours, then lamps along the roads.
  build(terrain, roads, power, seed) { drain(this.lay(terrain, roads, power, seed)); }
  // the same a piece at a time, yielding how much is done (see pace.js): the splash lays its streets so while the
  // loading card is up. shown(img): each piece and lamp post as it is put down; order: the road tiles in the order to lay them.
  *lay(terrain, roads, power, seed, shown = () => {}, order = roads) {
    this.clear(); const sc = this.scene; this.terrain = terrain; this.roads = roads; this.cross = new Set(); this.junc = new Map();
    const put = (key, x, y, base, depth) => {
      const p = toScreen(x + 0.5, y + 0.5); p.y -= base * LH; const img = sc.add.image(p.x, p.y, key).setOrigin(...this.feet[key]).setScale(0.5).setDepth(depth + p.y / 1e5); this.objs.push(img); shown(img);
      if (key.startsWith('power:') && this.casts[key]?.length) { const id = `pole:${x},${y}`; sc.shade?.set(id, p.x, p.y, this.casts[key], null, { kind: 'prop', base: base * LH }); this.shades.push(id); } // a road's kerbs are too low to bother with
    };
    const work = this.pieces(terrain, roads, power, put, order), all = roads.size + power.size + 1; let r, i = 0;
    while (!(r = work.next()).done) yield ++i / all;
    const armsAt = r.value, before = this.objs.length;
    for (const [k, a] of armsAt) { this.tiles.set(k, 'road'); if (a.length >= 3) this.cross.add(k); }
    for (const k of power) if (!roads.has(k)) this.tiles.set(k, 'power');
    // Lamps: one on a corner of each junction, then one every LAMP_GAP tiles along the streets leading away from it,
    // on alternate sides. None is put within two tiles of another, so a junction never gets a cluster.
    const dist = new Map(), queue = [...(this.cross.size ? this.cross : [...roads].slice(0, 1))], lamps = [];
    for (const k of queue) dist.set(k, 0);
    for (let i = 0; i < queue.length; i++) {
      const k = queue[i], [x, y] = k.split(',').map(Number), n = dist.get(k), a = armsAt.get(k);
      if (n % LAMP_GAP === 0 && !lamps.some(([lx, ly]) => Math.max(Math.abs(lx - x), Math.abs(ly - y)) <= 2)) {
        lamps.push([x, y]);
        if (a.length !== 2 || DIR[a[0]][0] !== -DIR[a[1]][0] || DIR[a[0]][1] !== -DIR[a[1]][1]) this.lamp(x, y, -0.4, -0.4); // a junction, bend or street end: on the far corner
        else { const d = DIR[a[0]], s = power.has(k) && along(a, arms(power, x, y)) ? (d[0] || -d[1]) : (n / LAMP_GAP) % 2 ? 1 : -1; this.lamp(x, y, -d[1] * 0.42 * s, d[0] * 0.42 * s); } // (beside a line: the side the poles are not on)
      }
      for (const s of a) { const j = K(x + DIR[s][0], y + DIR[s][1]); if (!dist.has(j)) { dist.set(j, n + 1); queue.push(j); } }
    }
    for (const o of this.objs.slice(before)) if (o.glowAlpha === undefined) shown(o); // the lamp posts (their glow is the night's to show)
    yield 1;
  }
  // a lamp just off the carriageway (ox, oy: where in the tile, from its centre), with its glow and the pool of light it throws
  lamp(x, y, ox, oy) {
    const sc = this.scene, u = x + 0.5 + ox, v = y + 0.5 + oy;
    const foot = toScreen(u, v); foot.y -= lift(this.terrain, u, v);
    const img = sc.add.image(foot.x, foot.y, 'lamp').setOrigin(...LAMP_FOOT).setScale(0.5).setDepth(3.5 + foot.y / 1e5);
    const hx = foot.x + (LAMP_HEAD[0] - LAMP_FOOT[0]) * 18, hy = foot.y - (LAMP_FOOT[1] - LAMP_HEAD[1]) * 50;
    const pool = this.glow(foot.x + 3, foot.y + 2, 3.2, WARM, 1.1, 0.55, 0.2), bulb = this.glow(hx, hy, 3.6 + foot.y / 1e5, 0xfff0c0, 0.3, 0.3, 0.9);
    const thr = 0.16 + Math.random() * 0.3, src = sc.night.add({ x: hx, y: hy + 18, r: 120, color: WARM, i: 0.38, z: 40, glow: pool, on: 1, thr });
    this.srcs.push(src, sc.night.add({ x: hx, y: hy, r: 0, color: WARM, i: 0, glow: bulb, on: 1, thr }));
    this.objs.push(img); const id = `lamp:${u},${v}`; sc.shade?.set(id, foot.x, foot.y, LAMP_CAST, null, { kind: 'prop', base: lift(this.terrain, u, v) }); this.shades.push(id);
  }

  // Everybody on the streets is somebody (see People.moving): a car is a household's car carrying one of its people to
  // work, home or on an errand, and a walker is a person on the way somewhere. Both follow the roads from where the
  // trip starts to where it ends, then pull in (or step inside) and are gone. Nobody out, nothing on the road: the
  // streets are busy at the rush hours and quiet at night. Cars keep right, stop for anyone in the road ahead and queue
  // behind the car in front, and only one car at a time is let into a junction.
  remove(c) {
    c.s.destroy(); for (const o of c.fx) { o.destroy(); const i = this.objs.indexOf(o); if (i >= 0) this.objs.splice(i, 1); }
    if (c.src) this.scene.night.remove(c.src); c.fxs?.forEach((f) => this.scene.night.sources.delete(f));
    if (c.own) this.junc.delete(c.own);
    if (c.trip) this.folk?.out.delete(c.trip.pid);
    { const D = c.dock; if (D && !D.out && D.P.who[D.i] === c.trip.pid && !D.P.s[D.i]) D.P.who[D.i] = null; } // a bay kept for it, never reached
    const i = this.movers.indexOf(c); if (i >= 0) this.movers.splice(i, 1);
  }
  // --- parked cars ---
  // Every car park drawn on a lot (its bays: see kit.park) holds the cars of the people who live or work there, or
  // are out for the evening there (People.parking), as many as it has bays. A car keeps its bay while it is parked;
  // one driving off leaves from its bay (see streets), and one that gets where it is going pulls into a free bay
  // there (see dock). this.lots: place → { bays, who: [pid or null], s: [sprite or null] }; the scene says where a
  // place's bays are (baysAt).
  clearParking() { for (const P of this.lots.values()) for (const sp of P.s) sp?.destroy(); this.lots.clear(); this.parked = []; }
  lotOf(place) {
    const bays = this.scene.baysAt?.(place) ?? null; let P = this.lots.get(place);
    if (P && P.bays !== bays) { for (let i = 0; i < P.s.length; i++) this.free(P, i); this.lots.delete(place); P = null; }
    if (!bays?.length) return null;
    if (!P) this.lots.set(place, (P = { bays, who: bays.map(() => null), s: bays.map(() => null) }));
    return P;
  }
  free(P, i) { const sp = P.s[i]; if (sp) { sp.destroy(); const j = this.parked.indexOf(sp); if (j >= 0) this.parked.splice(j, 1); } P.who[i] = null; P.s[i] = null; }
  // a free bay for a car that can be driven into, starting from its favourite (so the same car tends to stand in the
  // same place); -1: full
  bayFor(P, pid) { const n = P.who.length, k = Math.floor(hash(pid, n, 7) * n); for (let j = 0; j < n; j++) { const i = (k + j) % n; if (P.who[i] === null && this.usable(P.bays[i])) return i; } return -1; }
  // the household's car, standing in bay i, engine off
  fill(P, i, pid) {
    const sc = this.scene, p = this.folk?.person(pid), car = p && carOf(sc.city, p.hid); if (!car) return;
    const b = P.bays[i], key = ensureCar(sc, car.id, car.ride, 'drive', b.k)[0];
    const sp = sc.add.image(b.x, b.y, key).setOrigin(...folkFeet(key)).setScale(PARK_SCALE).setDepth(b.depth);
    sp.pid = pid; sp.k = b.k; P.who[i] = pid; P.s[i] = sp; this.parked.push(sp);
  }
  // Bring the car parks up to date with where the cars are at this hour. A car on the street (or pulling in) is not
  // parked anywhere yet; one that got where it was going early keeps its bay there.
  parking(now) {
    const F = this.folk; if (!F) return;
    const { at, bound } = F.parking(now.hour, now.day), live = new Set(this.movers.filter((m) => m.kind === 'car' && m.trip).map((m) => m.trip.pid));
    for (const place of new Set([...this.lots.keys(), ...at.keys()])) {
      const P = this.lotOf(place); if (!P) continue;
      for (let i = 0; i < P.who.length; i++) if (P.who[i] !== null && !live.has(P.who[i]) && !this.usable(P.bays[i])) this.free(P, i); // no way in from a street: nobody parks there
      const want = (at.get(place) ?? []).filter((pid) => !live.has(pid)), keep = new Set(want);
      for (let i = 0; i < P.who.length; i++) { const pid = P.who[i]; if (pid !== null && !keep.has(pid) && !live.has(pid) && bound.get(pid) !== place) this.free(P, i); }
      for (const pid of want) { if (P.who.includes(pid)) continue; const i = this.bayFor(P, pid); if (i < 0) break; this.fill(P, i, pid); }
    }
  }

  // drop every car and walker (the roads stay)
  clearTraffic() { for (const c of [...this.movers]) this.remove(c); this.movers = []; this.junc?.clear(); }
  // Bring the streets up to date with who is out (People.moving, at this hour): some of each kind are put on the road,
  // as many as show (share) of those out, up to most. Newcomers start where their trip does. Called every second or so.
  streets(now, { share = 1 / 3, most = { car: 60, folk: 50 } } = {}) {
    const F = this.folk; if (!this.roads?.size || !F) return;
    const r = (this.rr ||= rng(this.scene.seedNum * 5 + 1)), out = F.moving(now.hour, now.day), n = this.scene.city.n;
    // cars leaving a car park drive out of their bay: these are shown first
    let leaving = this.movers.filter((m) => m.kind === 'car' && m.park === undefined).length;
    for (const t of out.cars) {
      if (leaving >= most.car) break; if (t.fromAt === undefined || F.out.has(t.pid) || !this.roads.has(K(t.from % n, Math.floor(t.from / n)))) continue;
      if (!this.bayOf(t)) continue;
      if (this.spawn('car', F.route(t), r)) leaving++;
    }
    for (const [kind, list] of [['car', out.cars], ['folk', out.foot]]) {
      const mine = this.movers.filter((m) => m.kind === kind && m.park === undefined), want = Math.min(most[kind], Math.round(list.length * share));
      for (let k = mine.length, tries = 0; k < want && tries < want * 3; tries++) {
        const t = list[Math.floor(r() * list.length)]; if (F.out.has(t.pid) || !this.roads.has(K(t.from % n, Math.floor(t.from / n)))) continue;
        this.spawn(kind, F.route(t), r); k++;
      }
    }
    this.made = { car: out.cars.length, folk: out.foot.length }; // how many are out, of whom some are shown
    this.parking(now);
  }
  // the bay a trip's car is parked in where the trip starts: { P, i }, or null
  bayOf(t) { const P = t.fromAt === undefined ? null : this.lots.get(t.fromAt), i = P ? P.who.indexOf(t.pid) : -1; return i >= 0 && P.s[i] ? { P, i } : null; }
  // put somebody on the street for a trip (a car parked where it starts drives out of its bay)
  spawn(kind, trip, r) {
    const F = this.folk, n = this.scene.city.n, p = F.person(trip.pid); if (!p) return null;
    // A car parked where the trip starts drives out of its bay by a driveway that opens onto a street, and sets off
    // from that street; one going where there is a car park drives to the street its driveway opens onto.
    const bay = kind === 'car' ? this.bayOf(trip) : null; let out = null;
    if (bay) {
      const b = bay.P.bays[bay.i]; this.free(bay.P, bay.i);
      for (const w of b.ways ?? []) { const t = this.mouthTile(b, w); if (t >= 0 && trip.F[t] !== NONE && (!out || trip.F[t] < trip.F[out.t])) out = { b, w, t }; }
      if (out) trip.from = out.t;
    }
    if (kind === 'car' && trip.toAt !== undefined) {
      const P = this.lotOf(trip.toAt); let best = -1, bf = null;
      for (const t of new Set(P ? P.bays.filter((b) => this.usable(b)).flatMap((b) => (b.in ?? b.ways ?? []).map((w) => this.mouthTile(b, w))) : [])) { if (t < 0) continue; const G = F.field(t); if (G[trip.from] !== NONE && (best < 0 || G[trip.from] < bf[trip.from])) { best = t; bf = G; } }
      if (best >= 0) { trip.to = best; trip.F = bf; }
    }
    const m = { kind, x: trip.from % n, y: Math.floor(trip.from / n), din: null, dout: null, d: [1, 0], to: null, way: null, go: 0, keys: {}, fx: [], sp: 0, jam: 0, kt: 0, trip, fade: 0 };
    if (kind === 'car') {
      const car = carOf(this.scene.city, p.hid); m.id = car.id; m.ride = car.ride; m.v = 0.9 + r() * 0.3; m.side = 0.11; m.scale = 0.28;
      m.beam = this.glow(0, 0, 3.2, 0xfff1cf, 0, 0, 0.26).setTexture('beam').setOrigin(0, 0.5);
      m.tail = [this.glow(0, 0, 3.7, 0xff2a3a, 0.07, 0.07, 1), this.glow(0, 0, 3.7, 0xff2a3a, 0.07, 0.07, 1)];
      m.head = [this.glow(0, 0, 3.7, 0xfff6dc, 0.08, 0.08, 1), this.glow(0, 0, 3.7, 0xfff6dc, 0.08, 0.08, 1)]; m.thr = 0.12 + r() * 0.3; // drivers switch on at slightly different moments
      const lamp = (g) => this.scene.night.add({ x: 0, y: 0, r: 0, i: 0, glow: g, on: 1, thr: m.thr });
      m.src = this.scene.night.add({ x: 0, y: 0, r: 70, color: 0xfff1cf, i: 0.6, z: 10, on: 1, cone: 0, thr: m.thr });
      m.fx = [m.beam, ...m.tail, ...m.head]; m.fxs = m.fx.map(lamp);
    } else { const lk = lookOf(this.scene.city, p); m.id = lk.id; m.look = lk.look; m.v = 0.3 + r() * 0.12; m.side = (r() < 0.5 ? -1 : 1) * 0.3; m.scale = p.age < 13 ? 0.3 : 0.4; }
    m.s = this.scene.add.image(0, 0, 'glow').setScale(m.scale).setVisible(false);
    this.movers.push(m); F.out.set(trip.pid, { code: trip.code, text: trip.text });
    this.pick(m); this.place(m); m.kk = headingOf(m.d);
    if (out) { m.kk = out.b.k; m.dock = this.drive([...out.w.map(([u, w]) => [u, w, out.b.z]), [m.u, m.w, lift(this.terrain, m.u, m.w)]], true, out.b); m.fade = undefined; this.place(m); }
    return m;
  }
  // The way on from the tile it is on (m.x, m.y), coming in going m.din: the next tile, and the way through this one
  // (see ways.js). At the end of its trip, or where the road was taken away under it, it pulls in.
  pick(c) {
    const n = this.scene.city.n, cur = c.y * n + c.x, j = cur === c.trip.to || !this.roads.has(K(c.x, c.y)) ? cur : this.folk.next(cur, c.trip.F, c.trip.pid);
    c.dout = j === cur ? null : [j % n - c.x, Math.floor(j / n) - c.y]; c.to = c.dout ? [c.x + c.dout[0], c.y + c.dout[1]] : [c.x, c.y];
    c.way = way(wayThrough(c.din, c.dout, c.side, { walk: c.kind === 'folk', junction: this.cross.has(K(c.x, c.y)) })); c.go = 0;
  }
  // where it is now on its way, in map tiles (u, w), and the way it faces (d)
  place(c) {
    const { p, d } = onWay(c.way, c.go); c.u = c.x + 0.5 + p[0]; c.w = c.y + 0.5 + p[1]; c.d = d;
    c.z = null; const D = c.dock; if (!D) return;
    // in or out of a car park, along its drive (see drive): where it has got to, how high, and which way it faces
    let i = 0; while (i < D.seg.length - 1 && D.s > D.seg[i].end) i++;
    const g = D.seg[i], k = Math.max(0, Math.min(1, (D.s - g.start) / g.len)), [a, b] = [D.pts[i], D.pts[i + 1]];
    c.u = a[0] + (b[0] - a[0]) * k; c.w = a[1] + (b[1] - a[1]) * k; c.z = a[2] + (b[2] - a[2]) * k;
    c.d = D.out && i === 0 && !D.fwd ? [-g.d[0], -g.d[1]] : g.d; // backing out of the bay, nose in, then off forwards (a kerbside bay is left forwards)
  }
  // Whether a bay can be driven into and out of: a car park's when one of its driveways opens onto a street; a
  // kerbside one (see kit's verge) when it stands beside a straight stretch of street, not at a junction or a bend,
  // where it is driven into straight off the street and left the same way.
  usable(b) {
    const mouths = [...(b.ways ?? []), ...(b.in ?? [])].map((w) => this.mouthTile(b, w));
    if (!b.verge) return mouths.some((t) => t >= 0);
    if (!mouths.length || mouths.some((t) => t < 0)) return false;
    const n = this.scene.city.n; return mouths.every((t) => { const x = t % n, y = (t - x) / n; return !this.cross?.has(K(x, y)) && straight(arms(this.roads, x, y)); });
  }
  // the street tile a car park's driveway opens onto (just past the lot's edge), or -1 where there is no street
  mouthTile(b, w) {
    const n = this.scene.city.n, e = w[w.length - 1], x = Math.floor(e[0] + b.n[0] * 0.3), y = Math.floor(e[1] + b.n[1] * 0.3);
    return x >= 0 && y >= 0 && x < n && y < n && this.roads.has(K(x, y)) ? y * n + x : -1;
  }
  // a drive through points [u, w, z (px above the map's zero)]: its pieces, for place() to follow at CREEP
  drive(pts, out, b, extra = {}) {
    const seg = []; let at = 0, P = [pts[0]];
    for (const q of pts.slice(1)) { const a = P[P.length - 1], du = q[0] - a[0], dv = q[1] - a[1], len = Math.hypot(du, dv); if (len < 1e-3) continue; seg.push({ start: at, len, end: (at += len), d: [du / len, dv / len] }); P.push(q); }
    return seg.length ? { pts: P, seg, total: at, s: 0, out, fwd: !!b.fwd, k: b.k, depth: b.depth, ...extra } : null;
  }
  // A car at the end of its trip, on the street a car park's driveway opens onto, pulls into a free bay there: up
  // the driveway, along the aisle and in, nose first (the bay is kept for it). null: no bay to go to from here.
  dock(c) {
    const at = c.trip.toAt; if (c.kind !== 'car' || at === undefined) return null;
    const P = this.lotOf(at); if (!P || P.who.includes(c.trip.pid)) return null;
    const n = this.scene.city.n, here = c.y * n + c.x, k0 = this.bayFor(P, c.trip.pid); if (k0 < 0) return null;
    for (let j = 0; j < P.bays.length; j++) {
      const i = (k0 + j) % P.bays.length, b = P.bays[i]; if (P.who[i] !== null) continue;
      if (!this.usable(b)) continue;
      const w = (b.in ?? b.ways ?? []).find((v) => this.mouthTile(b, v) === here); if (!w) continue;
      const D = this.drive([[c.u, c.w, lift(this.terrain, c.u, c.w)], ...[...w].reverse().map(([u, v]) => [u, v, b.z])], false, b, { P, i }); if (!D) continue;
      P.who[i] = c.trip.pid; return D;
    }
    return null;
  }
  update(dt) {
    const sc = this.scene, view = sc.cameras.main.worldView, all = this.movers, step = Math.min(dt, 0.1), gone = [], shades = [];
    for (const c of all) {
      const car = c.kind === 'car', [du, dv] = c.d; let stop = false, line = false, jam = false;
      if (c.dock) {
        const D = c.dock, back = D.out && !D.fwd && D.s < D.seg[0].end; D.s += step * (back ? BACK : CREEP); c.sp = D.s < D.total ? 0.5 : 0;
        if (D.s >= D.total) { if (D.out) { c.dock = null; c.fade = undefined; } else { if (D.P.who[D.i] === c.trip.pid && this.lots.get(c.trip.toAt) === D.P) { D.P.who[D.i] = null; this.fill(D.P, D.i, c.trip.pid); } gone.push(c); continue; } }
      } else {
      if (car) {
        for (const o of all) {
          if (o === c) continue;
          const ru = o.u - c.u, rv = o.w - c.w, ahead = ru * du + rv * dv, off = Math.abs(rv * du - ru * dv);
          if (o.kind === 'folk') { if (ahead > 0.05 && ahead < 0.8 && off < 0.16) stop = true; }
          else if (c.jam < 6 && ahead > 0.02 && ahead < 0.5 && off < 0.14 && o.d[0] * du + o.d[1] * dv > -0.5) stop = jam = true;
        }
        c.jam = jam || c.jam >= 6 ? c.jam + step : 0; if (c.jam > 7.5) c.jam = 0; // never queue for ever
        const j = K(c.to[0], c.to[1]); // only one car at a time in a junction: the next waits at the line
        if (c.dout && this.cross.has(j) && c.go >= c.way.len * 0.4 && c.own !== j) { if (!this.junc.has(j)) { if (c.own) this.junc.delete(c.own); this.junc.set(j, c); c.own = j; } else stop = line = true; }
      }
      if (c.park !== undefined) { stop = true; c.park += step; if (c.park > 1.6) { gone.push(c); continue; } } // there: it pulls in (or they step inside), and is gone
      if (c.fade !== undefined) { c.fade += step * 2; if (c.fade >= 1) c.fade = undefined; }
      c.sp += Phaser.Math.Clamp((stop ? 0 : c.v) - c.sp, -(car ? 5 : 9) * step, (car ? 1.6 : 3) * step);
      c.go += step * c.sp; if (line && c.go > c.way.len * 0.85) { c.go = c.way.len * 0.85; c.sp = 0; }
      while (c.go >= c.way.len) {
        if (!c.dout) { c.go = c.way.len; if (c.park === undefined && !(c.dock = this.dock(c))) c.park = 0; break; } // there: it pulls into a bay, or in and out of sight (or they step inside)
        const over = c.go - c.way.len; c.x = c.to[0]; c.y = c.to[1]; c.din = c.dout; this.pick(c); c.go = over;
      }
      if (c.own && c.own !== K(c.to[0], c.to[1]) && c.own !== K(c.x, c.y)) { this.junc.delete(c.own); c.own = null; }
      }
      this.place(c);
      // the way it faces turns a step at a time, following the curve of its way
      const want = headingOf(c.d); c.kt -= step;
      if (c.kk !== want && c.kt <= 0) { const turn = ((want - c.kk + 12) % 8) - 4; c.kk = (c.kk + (turn < 0 ? 7 : 1)) % 8; c.kt = car ? 0.06 : 0.04; }

      const p = toScreen(c.u, c.w); p.y -= c.z ?? lift(this.terrain, c.u, c.w);
      if (!(p.x > view.x - 80 && p.x < view.right + 80 && p.y > view.y - 80 && p.y < view.bottom + 80)) { c.s.visible = false; if (car) { c.src.on = 0; c.fxs.forEach((f) => { f.on = 0; }); } continue; }
      const still = c.sp < 0.03, anim = car ? (still ? 'idle' : 'drive') : (still ? 'idle' : 'walk');
      const n = (car ? CAR_ANIMS : FOLK_ANIMS)[anim], fps = (car ? CAR_FPS : FOLK_FPS)[anim];
      const list = (c.keys[anim + c.kk] ||= car ? ensureCar(sc, c.id, c.ride, anim, c.kk) : ensureFolk(sc, c.id, c.look, anim, c.kk)), key = list[Math.floor(sc.sim * fps) % n];
      c.s.setTexture(key).setOrigin(...folkFeet(key)).setPosition(p.x, p.y).setDepth(Math.max(3.5 + p.y / 1e5 + 1e-5, c.dock?.depth ?? 0)).setVisible(true).setAlpha(c.park > 0.6 ? Math.max(0, 1.6 - c.park) : c.fade ?? 1); c.lit = c.s.alpha;
      if (c.s.alpha > 0.5) shades.push({ x: p.x, y: p.y, cast: car ? carCast(c.kk) : FOLK_CAST });
      if (!car) continue;
      { const lit = c.park > 0.6 || c.fade !== undefined ? 0 : 1; c.src.on = lit; c.fxs.forEach((f) => { f.on = lit; }); }
      const a = c.kk * Math.PI / 4, fu = Math.cos(a), fv = Math.sin(a), fx = (fu - fv) * 32, fy = (fu + fv) * 16;
      const ang = Math.atan2(fy, fx), side = [-Math.sin(ang), Math.cos(ang)];
      const hx = p.x + fx * 0.16, hy = p.y + fy * 0.16 - 2, tx = p.x - fx * 0.16, ty = p.y - fy * 0.16 - 2;
      Object.assign(c.src, { x: hx, y: hy, cone: ang });
      c.beam.setPosition(hx - fx * 0.06, hy - fy * 0.06 + 2).setRotation(ang).setScale(0.55, 0.3); Object.assign(c.fxs[0], { x: hx, y: hy });
      c.tail.forEach((g, i) => { const gx2 = tx + side[0] * (i ? 2.2 : -2.2), gy2 = ty + side[1] * (i ? 2.2 : -2.2) * 0.5; g.setPosition(gx2, gy2); Object.assign(c.fxs[i + 1], { x: gx2, y: gy2 }); });
      c.head.forEach((g, i) => { const gx2 = hx + side[0] * (i ? 2.2 : -2.2), gy2 = hy + side[1] * (i ? 2.2 : -2.2) * 0.5; g.setPosition(gx2, gy2).setDepth(c.s.depth + 1e-5); Object.assign(c.fxs[i + 3], { x: gx2, y: gy2 }); });
      c.tail[0].depth = c.tail[1].depth = c.s.depth + 1e-5; // (the beam stays down on the road, under trees, buildings and the car itself)
    }
    for (const c of gone) this.remove(c);
    for (const sp of this.parked) if (sp.x > view.x - 40 && sp.x < view.right + 40 && sp.y > view.y - 40 && sp.y < view.bottom + 40) shades.push({ x: sp.x, y: sp.y, cast: carCast(sp.k ?? 0) });
    sc.shade?.moving(shades);
  }
}
//# sourceURL=slop-town/src/net.js
// Night lighting. The world is lit by Phaser 4's own lights: the ambient colour is the sky's tint (see sky.js), and
// every lit sprite (setLighting) also catches point lights from lamp posts, windows, headlights and boat lamps.
// Phaser draws only a handful of lights at once (MAX_LIGHTS: the game is told the same number), so sources are kept
// in a plain list and handed to a small pool of real lights each frame. When more are in view than the pool holds,
// neighbours are merged: the view is cut into squares and each square's sources become one wider, softer light at
// their middle, carrying the light they gave between them. So a whole town is lit evenly however far out the camera
// is, and close in every lamp is its own light again. Windows, lamp bulbs and lamp pools are also drawn as soft
// additive glow sprites, so each still shines as a point of its own.
// Phaser 4 has no cast shadows from other sprites (only a sprite's own self-shadow), so nothing here blocks light:
// the dark side of a building is faked by drawing glow only on the walls that face the viewer.
import Phaser from 'phaser';

export const MAX_LIGHTS = 16;
const CELL = 48, SPARE = 3, CONE_SHARE = 0.3, MERGED = 0.5; // the smallest square sources are merged over (px); squares left free before lights are split again; how much of a full circle a headlight's beam fills; how strong a merged light is beside the lights it stands for (a little under, so a town seen from afar still looks like night)
const rgb = (c) => [(c >> 16) & 255, (c >> 8) & 255, c & 255];
// how dark it is, 0 (day) to 1 (night), from the sky tint
export const darkness = (tint) => { const [r, g, b] = rgb(tint); return Phaser.Math.Clamp((255 - (r * 0.3 + g * 0.5 + b * 0.2)) / 175, 0, 1); };

// a soft round spot of light, white in the middle
export function makeGlowArt(scene) {
  if (scene.textures.exists('glow')) return;
  const mk = (key, size, draw) => { const c = document.createElement('canvas'); c.width = c.height = size; draw(c.getContext('2d'), size); scene.textures.addCanvas(key, c); };
  mk('glow', 128, (x, s) => { const g = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, s, s); });
  // a wedge of headlight beam pointing along +x, from a point at the left edge
  mk('beam', 128, (x, s) => { const g = x.createRadialGradient(8, s / 2, 0, 8, s / 2, s * 0.85); g.addColorStop(0, 'rgba(255,255,255,.75)'); g.addColorStop(0.35, 'rgba(255,255,255,.3)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.filter = 'blur(7px)'; x.fillStyle = g; x.beginPath(); x.moveTo(8, s / 2); x.arc(8, s / 2, s * 0.85, -0.5, 0.5); x.closePath(); x.fill(); }); // soft at the edges: it is light spilt on the road, not a solid wedge
}

export class Night {
  constructor(scene) {
    this.scene = scene; this.dark = 0; this.sources = new Set(); this.pool = []; this.t = 0;
    scene.lights.enable().setAmbientColor(0xffffff);
    for (let i = 0; i < MAX_LIGHTS; i++) { const l = scene.lights.addLight(0, 0, 1, 0xffffff, 0); this.pool.push(l); }
  }
  // make a thing take part in the lighting
  lit(obj) { return obj.setLighting(true); }
  // A light source: { x, y, r (radius), color, i (intensity), on (0..1 or a function), glow (a sprite to fade with the night) }.
  add(src) { src.on ??= 1; this.sources.add(src); return src; }
  remove(src) { this.sources.delete(src); src.glow?.destroy?.(); }
  update(tint, dt) {
    const sc = this.scene, cam = sc.cameras.main; this.dark = darkness(tint); this.t += dt;
    sc.lights.setAmbientColor(tint);
    const d = this.dark, view = cam.worldView, pad = 120;
    const near = [];
    for (const s of this.sources) {
      // each night light has its own point in the dusk at which it switches on (and off again at dawn), so they come on in ones and twos
      if (s.night !== false) { s.thr ??= 0.16 + Math.random() * 0.3; const want = d > s.thr ? 0.55 + 0.45 * d : 0; s.sw = (s.sw ?? want) + Phaser.Math.Clamp(want - (s.sw ?? want), -dt * 3, dt * 3); }
      const on = (typeof s.on === 'function' ? s.on(this.t) : s.on) * (s.night === false ? 1 : s.sw);
      s.lvl = on;
      if (s.glow) { s.glow.setAlpha(on * (s.glowAlpha ?? s.glow.glowAlpha ?? 1)); s.glow.visible = on > 0.02 && s.x > view.x - pad && s.x < view.right + pad && s.y > view.y - pad && s.y < view.bottom + pad; }
      if (on > 0.02 && s.i && s.x > view.x - s.r && s.x < view.right + s.r && s.y > view.y - s.r && s.y < view.bottom + s.r) near.push(s);
    }
    const lights = this.gather(near);
    this.pool.forEach((l, k) => {
      const s = lights[k];
      if (!s) { l.intensity = 0; l.radius = 1; return; }
      const [r, g, b] = rgb(s.color);
      l.x = s.x; l.y = s.y; l.z = s.z ?? s.r * 0.12; l.radius = s.r; l.intensity = s.i * s.lvl; l.setColor ? l.setColor(s.color) : (l.color?.setTo?.(r, g, b));
      if (s.cone != null) l.setCone(s.cone, 0.5, 0.9); else l.coneEnabled = false;
    });
  }
  // The lights to draw for these sources: themselves if the pool has room for them all, else one light per square
  // of a grid fixed to the ground (so moving the camera does not regroup them), the squares just big enough to fit
  // the pool. A merged light sits at its sources' middle, reaches as far as they are spread, and gives the same
  // light in all (a light's worth is its strength times its radius squared).
  gather(near) {
    if (near.length <= MAX_LIGHTS) { this.level = 0; return near; }
    const cells = (k) => { const c = CELL * 2 ** k, m = new Map(); for (const s of near) { const key = (Math.floor(s.x / c) + 4096) * 8192 + Math.floor(s.y / c) + 4096; let g = m.get(key); if (!g) m.set(key, g = []); g.push(s); } return m; };
    let k = Math.max(1, this.level || 1), m = cells(k);
    while (m.size > MAX_LIGHTS) m = cells(++k);
    while (k > 1) { const finer = cells(k - 1); if (finer.size > MAX_LIGHTS - SPARE) break; m = finer; k--; } // split again only with room to spare, so the grid does not flip back and forth
    this.level = k;
    const out = [];
    for (const g of m.values()) {
      if (g.length === 1) { out.push(g[0]); continue; }
      let w = 0, x = 0, y = 0, e = 0, R = 0, G = 0, B = 0, far = 0;
      for (const s of g) { const a = s.i * s.lvl * (s.cone != null ? CONE_SHARE : 1), [r, gr, b] = rgb(s.color); w += a; x += a * s.x; y += a * s.y; e += a * s.r * s.r; R += a * r; G += a * gr; B += a * b; }
      x /= w; y /= w;
      for (const s of g) far += s.i * s.lvl * (s.cone != null ? CONE_SHARE : 1) * ((s.x - x) ** 2 + (s.y - y) ** 2);
      const r2 = e / w + 4.8 * far / w, r = Math.sqrt(r2);
      out.push({ x, y, r, z: r * 0.16, color: (Math.round(R / w) << 16) | (Math.round(G / w) << 8) | Math.round(B / w), i: Math.min(0.62, MERGED * e / r2), lvl: 1 });
    }
    return out;
  }
}
//# sourceURL=slop-town/src/night.js
// The notifications: what needs attention right now (the town's alerts, which stand until the trouble is gone) and a
// short log of things that happened (fires, bankruptcy). Either kind can be dismissed. A dismissed
// alert stays away until its trouble has gone and then come back. Pure data, no drawing.
export const VISIBLE = 5; // rows on show at a time; the rest are a scroll away
export const KEEP = 20;   // events kept in the log

export class Notes {
  constructor() { this.reset(); }
  reset() { this.alerts = []; this.dismissed = new Set(); this.log = []; this.seq = 1; }
  // the alerts that stand just now, worst first: [{ code, text, view, cls }]
  setAlerts(list) {
    const now = new Set(list.map((a) => a.code));
    for (const code of this.dismissed) if (!now.has(code)) this.dismissed.delete(code); // gone: it may speak again if it returns
    this.alerts = list;
  }
  // something happened: newest goes first. Returns its key.
  add(text, cls = '', at = null) { const e = { id: this.seq++, text, cls, at }; this.log.unshift(e); this.log.length = Math.min(this.log.length, KEEP); return `e:${e.id}`; }
  items() { return [...this.alerts.filter((a) => !this.dismissed.has(a.code)).map((a) => ({ ...a, key: `a:${a.code}` })), ...this.log.map((e) => ({ ...e, key: `e:${e.id}` }))]; }
  get count() { return this.items().length; }
  dismiss(key) { if (key.startsWith('a:')) this.dismissed.add(key.slice(2)); else this.log = this.log.filter((e) => `e:${e.id}` !== key); }
  clear() { for (const a of this.alerts) this.dismissed.add(a.code); this.log = []; }
}

// What a batch of the town's events says, as notes: [{ text, cls, at }]. A building lost to fire and bankruptcy are
// notes; a fire starting is an alert for as long as it burns (see City.alerts), and an abandoned building and a
// refund are words over the spot (see popsOf). names: building kind -> name. at: the tile it happened on, to go and look.
export function newsOf(events, names) {
  const out = [], cap = (s) => s[0].toUpperCase() + s.slice(1), article = (s) => (/^[aeiou]/.test(s) ? 'an ' : 'a ') + s;
  const money = (n) => (n % 1 ? n.toFixed(1) : String(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  for (const e of events.filter((x) => x.type === 'fire')) out.push({ text: `A fire destroyed ${article(names[e.text] || 'building')}`, cls: 'bad', at: e.x === undefined ? null : [e.x, e.y] });
  if (events.some((x) => x.type === 'bankrupt')) out.push({ text: 'The town is bankrupt', cls: 'bad' });
  return out;
}

// Words that float up from the spot where something happened, and are not kept: an abandoned building ("Abandoned" and
// its cause, in red), power lines paid back ("+◎ 8"), and a fire's start and end ("Fire!", then "Saved" or "Burned down").
// [{ x, y, text, kind }] in tile coordinates; a rush of them is cut short.
export const POPS = 6;
export function popsOf(events, why) {
  const money = (n) => (n % 1 ? n.toFixed(1) : String(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const out = []; for (const e of events) {
    if (e.x === undefined) continue;
    if (e.type === 'abandoned') out.push({ x: e.x, y: e.y, text: e.text !== 'luck' && why[e.text] ? `Abandoned: ${why[e.text]}` : 'Abandoned', kind: 'bad' });
    else if (e.type === 'refund') out.push({ x: e.x, y: e.y, text: `+◎ ${money(e.coins)}`, kind: 'coin' });
    else if (e.type === 'fire-start') out.push({ x: e.x, y: e.y, text: 'Fire!', kind: 'bad' });
    else if (e.type === 'fire-out') out.push({ x: e.x, y: e.y, text: 'Saved', kind: 'good' });
    else if (e.type === 'fire') out.push({ x: e.x, y: e.y, text: 'Burned down', kind: 'bad' });
  }
  return out.slice(0, POPS);
}
//# sourceURL=slop-town/src/notes.js
// The map views: each one colours every tile of land by one of the town's numbers (sim.js keeps them per tile), so the
// player can see what is holding a district back. No drawing here: tint() says what colour a tile is in a view, and
// the scene paints it.
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
// a colour along a list of stops, t from 0 to 1, as 0xrrggbb
export function ramp(stops, t) {
  const u = Math.max(0, Math.min(1, t)) * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(u)), f = u - i, a = hex(stops[i]), b = hex(stops[i + 1]);
  return (Math.round(a[0] + (b[0] - a[0]) * f) << 16) | (Math.round(a[1] + (b[1] - a[1]) * f) << 8) | Math.round(a[2] + (b[2] - a[2]) * f);
}
const DARK = '#1b1f4a';
const pct = (v) => `${Math.round(v * 100)}%`;

// k: the tile number shown (see City.f); max: the value drawn as "high"; avg: the figure for the legend
export const VIEWS = [
  { k: 'town', name: 'Town' },
  { k: 'value', name: 'Land value', stops: [DARK, '#3a6ea5', '#58c9a3', '#ffe27a'], lo: 'Cheap', hi: 'Sought after', max: 100, get: (c, i) => c.f.value[i],
    note: 'Dear land grows better buildings, and faster. Water, parks, schools and safety lift it; pollution, crime, industry next door and derelict buildings drag it down.',
    avg: (c) => `Homes: ${Math.round(c.stats.homes.value)}` },
  { k: 'pollution', name: 'Pollution', stops: [DARK, '#6b5a3a', '#c98a2b', '#ffd23f'], lo: 'Clean', hi: 'Filthy', max: 60, get: (c, i) => c.f.pollution[i],
    note: 'Smoke from industry and power stations. It cuts land value, and homes in the thick of it empty out. Keep industry downwind of homes, or build clean.',
    avg: (c) => `Homes: ${Math.round(c.stats.homes.pollution)}` },
  { k: 'crime', name: 'Crime', stops: [DARK, '#5a2f6b', '#c0396b', '#ff6b5e'], lo: 'Safe', hi: 'Dangerous', max: 60, get: (c, i) => c.f.crime[i],
    note: 'Worst where people are crowded, out of work, or near derelict buildings. Police cut it most; schooling helps. Above 40, buildings start to empty.',
    avg: (c) => `Homes: ${Math.round(c.stats.homes.crime)}` },
  { k: 'police', name: 'Police', stops: [DARK, '#2f4f9a', '#4f8ff0', '#bfe3ff'], lo: 'None', hi: 'Full cover', max: 1, get: (c, i) => c.f.police[i], cover: 'police',
    note: 'What each police station reaches. It needs a road and power to work. Skyscrapers only go up inside it.' },
  { k: 'fire', name: 'Fire', stops: [DARK, '#7a3524', '#e0622f', '#ffc46a'], lo: 'None', hi: 'Full cover', max: 1, get: (c, i) => c.f.fire[i], cover: 'fire',
    note: 'Bright: an engine reaches a fire in time and the building is saved. Dim, further out: it comes too late for the building, but stops the fire there. Beyond both, a fire burns from building to building until a road stops it. Heavy plants only go up in the bright part.' },
  { k: 'edu', name: 'Education', stops: [DARK, '#4a3a8f', '#8a6cf0', '#e1d4ff'], lo: 'None', hi: 'Full cover', max: 1, get: (c, i) => c.f.edu[i], cover: 'school',
    note: 'What each school reaches. Villas, glass offices and clean-tech need it, and it cuts crime. A school with too many pupils reaches less well.' },
  { k: 'health', name: 'Health', stops: [DARK, '#1f6b6b', '#2fbf8f', '#c9ffe9'], lo: 'None', hi: 'Full cover', max: 1, get: (c, i) => c.f.health[i], cover: 'hospital',
    note: 'What each hospital reaches. Apartment towers only go up inside it. A hospital with too many patients reaches less well.' },
  { k: 'power', name: 'Power', stops: [DARK, '#d9a92a'], lo: 'No power', hi: 'Powered', max: 1, get: (c, i) => c.f.power[i],
    note: 'Power runs along lines, and hops up to 3 tiles between zoned land and buildings. Red: zoned land out of reach. Nothing grows without it.',
    avg: (c) => `Using ${c.stats.need.power} of ${c.supply.power}` },
  { k: 'water', name: 'Water', stops: [DARK, '#2f7fc0'], lo: 'Dry', hi: 'Watered', max: 1, get: (c, i) => c.f.water[i],
    note: 'Pipes joined to a pump or tower water everything within 3 tiles. The pipes themselves are drawn in. Small plots do without; 2×2 and 3×3 buildings need it.',
    avg: (c) => `Using ${c.stats.need.water} of ${c.supply.water}` },
  { k: 'mood', name: 'Mood', stops: ['#3fbf7a', '#ffd23f', '#ff5d5e'], lo: 'Content', hi: 'Leaving', max: 1,
    note: 'How close each building is to being abandoned: its troubles added up. Click a building to see them. Derelict ones are dark.',
    avg: (c) => `Abandoned: ${pct(c.stats.abandoned)}` },
  { k: 'traffic', name: 'Traffic', stops: ['#3fbf7a', '#ffd23f', '#ff5d5e'], lo: 'Clear', hi: 'Standstill', max: 100, get: (c, i) => c.f.traffic[i],
    note: 'The cars on each road, from everybody driving between home and work. A jammed road makes every trip through it longer, takes value from the land beside it and wears on the buildings there. Lay more streets side by side, or bring work and homes closer: people within a short walk leave the car at home.',
    avg: (c) => `${c.folk.stats.cars} drive · ${c.folk.stats.walk} walk · ${c.folk.stats.jammed} jammed` },
];
// The views are kept in a few groups, so the row of buttons stays short: a group's button opens its own views.
export const VIEW_GROUPS = [
  { g: 'land', name: 'Land', kinds: ['value', 'pollution', 'crime'] },
  { g: 'services', name: 'Services', kinds: ['edu', 'health', 'police', 'fire'] },
  { g: 'utilities', name: 'Power and water', kinds: ['power', 'water'] },
  { g: 'people', name: 'People', kinds: ['mood', 'traffic'] },
];
export const groupOf = (k) => VIEW_GROUPS.find((g) => g.kinds.includes(k)) || null;
export const view = (k) => VIEWS.find((v) => v.k === k);

// The colour of tile (x, y) in a view: [colour, alpha], or null to leave the ground as it is.
export function tint(v, city, x, y) {
  const i = y * city.n + x; if (city.water(x, y)) return null;
  const k = `${x},${y}`;
  if (v.k === 'traffic') return city.roads.has(k) ? [ramp(v.stops, city.f.traffic[i] / v.max), 0.95] : [0x1b1f4a, 0.82]; // only the roads are coloured
  if (city.roads.has(k)) return [0x8a90b8, 0.85]; // streets stay readable in every view
  if (v.k === 'mood') {
    const L = city.lotAt.get(k);
    if (!L || L.state === 'empty' || L.state === 'building') return [0x1b1f4a, 0.9];
    if (L.state === 'abandoned' || L.state === 'rubble') return [0x3a1030, 0.9];
    return [ramp(v.stops, L.stress / 0.9), 0.92];
  }
  const t = Math.max(0, Math.min(1, v.get(city, i) / v.max));
  if (v.k === 'fire' && !t && city.f.contain[i] > 0) return [ramp(v.stops, 0.2), 0.9]; // the second ring: fires are held, not put out
  if ((v.k === 'power' || v.k === 'water') && !t) {
    const L = city.lotAt.get(k);
    if (L && (v.k === 'power' || (L.kind ? city.kinds[L.kind].needs.includes('water') : L.a > 1 && L.b > 1))) return [0xff4d5e, 0.8]; // zoned, and going without
  }
  return [ramp(v.stops, t), 0.9];
}
export const css = (v) => `linear-gradient(90deg, ${v.stops.join(', ')})`;
//# sourceURL=slop-town/src/overlay.js
// Long jobs in slices. Drawing a map, a town or the catalog takes far longer than one frame, and done in one go it
// freezes the page: the loading bar stops, the splash card's animation sticks. So a slow job is written as a
// generator that yields between pieces of work, and pace() runs it a slice at a time: pieces until the slice's
// time is used up, then a pause for the browser to draw a frame, then the next slice.
//
// A piece can yield a number from 0 to 1, how much of the whole job is done, or [share, note] with a word on what
// is being made ('buildings 12 of 40'); both are handed on to onProgress.
// drain() runs the same generator in one go, for when there is nothing on screen to keep moving.

// the browser gets a turn: after the next frame where there is one (a page in view), else after a timer
export const nextTurn = () => new Promise((done) => {
  if (typeof requestAnimationFrame === 'function' && typeof document !== 'undefined' && document.visibilityState === 'visible') requestAnimationFrame(() => setTimeout(done, 0));
  else setTimeout(done, 0);
});

// runs work (a generator) in slices of about budget ms; resolves with what the generator returns.
//   onProgress(share, note): what the work yields, once per slice, the latest (note: the latest one given)
//   alive(): asked before each slice; false stops the work (the promise then resolves with undefined)
//   now, wait: the clock and the pause between slices (for the tests)
// A piece may also yield a promise, of something being made elsewhere (a picture from a painter: see painters.js):
// the slice ends there, and the work goes on with what it comes to (as the yield's value) once it is there, or with
// its error thrown in. The page draws meanwhile.
const later = (v) => v !== null && typeof v === 'object' && typeof v.then === 'function';
export async function pace(work, { budget = 10, onProgress, alive = () => true, now = () => performance.now(), wait = nextTurn } = {}) {
  let note, back = { value: undefined }, end = -Infinity;
  for (;;) {
    if (!alive()) { work.return?.(); return undefined; }
    if (now() >= end) end = now() + budget; // a new slice; else the one a wait broke into goes on
    let share, owed;
    for (;;) {
      const r = 'error' in back ? work.throw(back.error) : work.next(back.value); back = { value: undefined };
      if (r.done) { if (share !== undefined) onProgress?.(share, note); return r.value; }
      if (later(r.value)) { owed = r.value; break; }
      const [s, n] = Array.isArray(r.value) ? r.value : [r.value]; if (typeof s === 'number') share = s; if (n !== undefined) note = n;
      if (now() >= end) break;
    }
    if (share !== undefined) onProgress?.(share, note);
    if (owed) { try { back = { value: await owed }; } catch (error) { back = { error }; } if (now() < end) continue; }
    await wait(); end = -Infinity;
  }
}

// runs work to the end at once: it must not wait for anything (yield a promise)
export function drain(work) { for (;;) { const r = work.next(); if (r.done) return r.value; if (later(r.value)) throw new Error('drain: the work waits for something; run it with pace'); } }

// one job as a part of a bigger one: runs work inside another generator, its shares of the work turned into shares
// of the whole (from a to b); returns what work returns. What it waits for is passed up, and what that comes to (or
// its error) is passed back down to it.
export function* part(work, a, b) {
  const to = (v) => a + (b - a) * v; let back = { value: undefined };
  for (;;) {
    const r = 'error' in back ? work.throw(back.error) : work.next(back.value); if (r.done) return r.value;
    const v = r.value, up = later(v) ? v : typeof v === 'number' ? to(v) : Array.isArray(v) && typeof v[0] === 'number' ? [to(v[0]), v[1]] : v;
    try { back = { value: yield up }; } catch (error) { back = { error }; }
  }
}
//# sourceURL=slop-town/src/pace.js
// What a painter paints: the pictures that take longest to make (the ground, the surf, the buildings), by job name.
// A painter is a worker beside the page (see painters.js): it loads this module, paints the jobs it is sent on
// OffscreenCanvases and hands back each picture as an ImageBitmap, which the page turns into a texture. The same
// jobs can be painted on the page itself (paintHere), which is what happens where there are no painters.
//   ground: (terrain, res, square) → canvas, a square of the ground (art.js)
//   lap: (terrain, quarter, frame) → canvas, a frame of the surf (art.js)
//   building, ruin: (spec) → { canvas, normal, foot, lights? }; rubble: (a, b, seed); civic: (spec) (buildings.js, civic.js)
import { GROUND_JOBS } from 'slop/art.js';
import { buildingArt, drawRuin } from 'slop/buildings.js';
import { drawRubble } from 'slop/ruin.js';
import { drawCivic } from 'slop/civic.js';
import { artStore, terrainHash } from 'slop/artcache.js';

export const JOBS = { ...GROUND_JOBS, building: buildingArt, ruin: drawRuin, rubble: drawRubble, civic: drawCivic };
export const ON_TERRAIN = new Set(['ground', 'lap']); // jobs whose first argument is a map's terrain
export const paintHere = (kind, ...args) => JOBS[kind](...args);

// A picture as it goes back to the page: every canvas in it an ImageBitmap (moved, not copied: listed in moved).
// Words that only the catalog uses (a building's description) and the window outlines are left out.
export function packUp(v, moved) {
  if (v && typeof v.transferToImageBitmap === 'function') { const b = v.transferToImageBitmap(); moved.push(b); return b; }
  if (Array.isArray(v)) return v.map((x) => packUp(x, moved));
  if (v && typeof v === 'object') { const o = {}; for (const [k, x] of Object.entries(v)) if (!LEFT_OUT.has(k)) o[k] = packUp(x, moved); return o; }
  return v;
}
const LEFT_OUT = new Set(['desc', 'glow']);
// A picture as it is stored (see artcache.js): the same, with every canvas a PNG. Called before packUp, which empties
// the canvases: each is copied as it is asked for, though the PNG comes later.
function storable(v) {
  if (v && typeof v.convertToBlob === 'function') return v.convertToBlob({ type: 'image/png' });
  if (Array.isArray(v)) return v.map(storable);
  if (v && typeof v === 'object') { const o = {}; for (const [k, x] of Object.entries(v)) if (!LEFT_OUT.has(k)) o[k] = storable(x); return o; }
  return v;
}
async function settle(v) {
  if (v && typeof v.then === 'function') return v;
  if (Array.isArray(v)) return Promise.all(v.map(settle));
  if (v && typeof v === 'object') { const o = {}; for (const [k, x] of Object.entries(v)) o[k] = await settle(x); return o; }
  return v;
}
// how big a stored picture is: its PNGs
const bytesOf = (v) => (typeof Blob !== 'undefined' && v instanceof Blob ? v.size : v && typeof v === 'object' ? Object.values(v).reduce((n, x) => n + bytesOf(x), 0) : 0);
// a stored picture made ready for the page again, as packUp would have made it: every PNG an ImageBitmap
async function unpack(v, moved) {
  if (typeof Blob !== 'undefined' && v instanceof Blob) { const b = await createImageBitmap(v, { colorSpaceConversion: 'none' }); moved.push(b); return b; }
  if (Array.isArray(v)) return Promise.all(v.map((x) => unpack(x, moved)));
  if (v && typeof v === 'object') { const o = {}; for (const [k, x] of Object.entries(v)) o[k] = await unpack(x, moved); return o; }
  return v;
}

// In a painter. It is told each map's terrain once ({ terrain: id, rows }), and keeps the last few; then jobs,
// { job: id, kind, args, keep } (with a terrain's id in place of the terrain), and answers { job: id, pic } or
// { job, error }. A job marked keep is looked for in the picture store first (see artcache.js), and stored once
// painted; globalThis.__slopArt (set by boot.js) says which store, if any.
if (typeof document === 'undefined' && typeof WorkerGlobalScope !== 'undefined') {
  const terrains = new Map(), store = artStore(globalThis.__slopArt);
  const keyOf = (m, t) => `${m.kind}|${JSON.stringify(ON_TERRAIN.has(m.kind) ? [t.hash, ...m.args.slice(1)] : m.args)}`;
  addEventListener('message', async ({ data: m }) => {
    if (m?.terrain !== undefined) { terrains.set(m.terrain, { rows: m.rows, hash: null }); if (terrains.size > 3) terrains.delete(terrains.keys().next().value); return; }
    if (m?.job === undefined) return;
    try {
      const args = [...m.args], t = ON_TERRAIN.has(m.kind) ? terrains.get(args[0]) : null;
      if (t) { args[0] = t.rows; t.hash ??= terrainHash(t.rows); }
      const pics = m.keep ? await store : null, key = pics && keyOf(m, t);
      const kept = key && await pics.get(key);
      if (kept) try { const moved = []; postMessage({ job: m.job, pic: await unpack(kept, moved) }, moved); return; } catch { /* a picture that will not read: painted afresh */ }
      const art = JOBS[m.kind](...args), saving = key && storable(art);
      const moved = [], pic = packUp(art, moved);
      postMessage({ job: m.job, pic }, moved);
      if (saving) settle(saving).then((v) => pics.put(key, v, bytesOf(v)), () => {});
    } catch (err) { postMessage({ job: m.job, error: String(err?.stack ?? err) }); }
  });
}
//# sourceURL=slop-town/src/paint.js
// Painters: workers beside the page that paint the slow pictures (see paint.js) on the computer's other cores,
// several at once, while the page goes on drawing. painters() gives a paint(kind, ...args) function: it returns a
// promise of the picture, and is marked ahead (it is worth asking for many pictures before they are needed: see
// inTurn in art.js). Where there can be no painters (an old browser, one core, ?painters=0) it paints on the page,
// at once, and returns the picture itself.
// paint.group(name, rank, keep) gives a paint function of its own for one piece of work: its jobs go before those of
// a higher rank (the default is 1), and paint.drop(name) forgets those not yet started (their promises are rejected).
// Pictures are kept between visits (see artcache.js) unless keep is false: for ones that will not be asked for again.
// opts.visit: this visit's number, which tells the store what has been asked for lately (see prune in artcache.js).
//
// A painter runs boot.js (the only plain script the game has), which loads paint.js and what it imports: from the
// source tree by their addresses, from a built copy out of the packs the page has already fetched (see boot.js).
// One that fails to start is let go; if none start, or one fails at a job, the job is painted on the page instead.
import { paintHere, ON_TERRAIN } from 'slop/paint.js';
import { storeName } from 'slop/artcache.js';

export function painters(most = 6, opts = {}) {
  const here = (kind, ...args) => paintHere(kind, ...args);
  here.group = () => here; here.drop = () => {}; here.store = null;
  const boot = document.querySelector('script[data-entry]')?.src;
  const n = Math.min(most, (navigator.hardwareConcurrency || 2) - 1);
  if (!boot || n < 1 || typeof Worker === 'undefined' || typeof OffscreenCanvas === 'undefined' || typeof createImageBitmap === 'undefined') return here;

  const queue = [], all = [], ids = new WeakMap(); let nextJob = 0, nextMap = 0;
  const inline = (j) => { try { j.done(paintHere(j.kind, ...j.args)); } catch (err) { j.fail(err); } };
  const pump = () => {
    const ready = all.filter((p) => p.ready);
    if (!ready.length && all.every((p) => p.gone)) { for (const j of queue.splice(0)) setTimeout(() => inline(j)); return; }
    for (;;) {
      const p = ready.filter((q) => !q.gone && q.out.size < 2).sort((a, b) => a.out.size - b.out.size)[0]; // two each, so none waits between jobs
      if (!p || !queue.length) return;
      let at = 0; for (let i = 1; i < queue.length; i++) if (queue[i].rank < queue[at].rank) at = i; // the first of the lowest rank
      const [j] = queue.splice(at, 1), args = [...j.args];
      if (ON_TERRAIN.has(j.kind)) {
        let id = ids.get(args[0]); if (id === undefined) ids.set(args[0], (id = nextMap++));
        if (!p.maps.has(id)) { p.w.postMessage({ terrain: id, rows: args[0] }); p.maps.add(id); }
        args[0] = id;
      }
      j.id = nextJob++; p.out.set(j.id, j); p.w.postMessage({ job: j.id, kind: j.kind, args, keep: j.keep });
    }
  };
  const letGo = (p) => { if (p.gone) return; p.gone = true; p.w.terminate(); for (const j of p.out.values()) queue.unshift(j); p.out.clear(); pump(); };
  const pack = globalThis.__slopPack, root = new URL('.', boot).href, art = pack?.art ? { name: storeName(pack.art), visit: opts.visit ?? 0 } : null;
  for (let i = 0; i < n; i++) {
    const p = { w: new Worker(boot), ready: false, gone: false, out: new Map(), maps: new Set() };
    p.w.addEventListener('message', ({ data: m }) => {
      if (m?.painter === 'ready') { p.ready = true; pump(); return; }
      if (m?.painter === 'failed') { console.warn('a painter could not start:', m.error); letGo(p); return; }
      const j = p.out.get(m?.job); if (!j) return;
      p.out.delete(m.job);
      if (m.error) { console.warn('a painter failed at a job; painting it here', m.error); setTimeout(() => inline(j)); } else j.done(m.pic);
      pump();
    });
    p.w.addEventListener('error', (e) => { e.preventDefault?.(); console.warn('a painter stopped:', e.message); letGo(p); });
    p.w.postMessage({ painter: { root, code: pack?.code, art } });
    all.push(p);
  }
  const asker = (rank, group, keep = true) => Object.assign((kind, ...args) => new Promise((done, fail) => { queue.push({ kind, args, done, fail, rank, group, keep }); pump(); }), { ahead: true });
  const paint = asker(1);
  paint.group = (name, rank = 1, keep = true) => asker(rank, name, keep);
  paint.store = art?.name; // (see prune in artcache.js)
  paint.drop = (name) => { for (const j of queue.filter((q) => q.group === name)) { queue.splice(queue.indexOf(j), 1); j.fail(new Error(`${name}: no longer wanted`)); } };
  return paint;
}
//# sourceURL=slop-town/src/painters.js
// The people of the town. No drawing and no browser here. Every home holds households, every household has members,
// and every member is somebody: a name, an age, a place in the family, a past, a job to go to and hours to keep.
//
// Almost none of it is stored. A home's households, and who each person is, come from the map seed and the lot, so
// the same town always has the same people in it and a saved town stays small. People move in as their building fills
// (City: occupancy) and are gone when it empties. What is kept is who works where (staff), because that is a choice
// that has to last: step() runs once a tick, lets go of staff whose home or workplace has gone, and gives a measured
// number of people without work one of the open jobs, near home if it can.
//
// From who works where comes the traffic: traffic() sends every worker along the roads from home to work (those near
// enough walk) and counts the cars over each road tile, into city.f.traffic (0 to 100; 100 is a standstill).
//
//   pid   a person: home lot's tile * 256 + their number in the building.  hid   a household: its first member's pid
//   place a place of work: a lot's tile (>= 0), or minus a civic building's id
import { hash, nightspot } from 'slop/lots.js';

const NO = 0xffff, HIRES = 160; // HIRES: the most people given a job in one tick
export const INFANT = 0, PUPIL = 1, WORKER = 2, HOME = 3, RETIRED = 4;
// who a civic building takes on while it works
export const STAFF = { school: 18, hospital: 36, police: 10, fire: 10, powerstation: 14, solar: 3, pump: 2, watertower: 1 };
const NIGHT = new Set(['hospital', 'police', 'fire', 'powerstation', 'oldworks', 'factory', 'plant', 'gas']); // some here work nights
const WORKS = 0.645; // the share of adults under 65 who go out to work
const SIZES = { low: [3, 3, 2, 2, 1], medium: [2, 3, 3, 2, 1], high: [1, 3, 3, 3, 2] }; // how likely a household of 1, 2, 3, 4, 5 is
const HOUSE = { family: [1, 2, 3, 3, 2], villa: [0, 3, 3, 3, 2] }; // townhouses are mostly families; nobody rattles round a villa alone
const MOST = 255; // the most people one building can hold (a person's number in it is one byte)
// Leisure. OWL: the share of grown-ups (18 to 74) who like a night out, and OUT_NIGHTS the share of evenings they go,
// to a tavern, bar or diner near home (see outing). WALKER (OLD_WALKER for the retired): those who like a walk, on
// WALK_DAYS of the days; SLEEPLESS of them walk in the small hours instead, some nights. LATE: nightspot staff who work
// the evening shift.
const OWL = 0.22, OUT_NIGHTS = 0.55, WALKER = 0.3, OLD_WALKER = 0.5, WALK_DAYS = 0.5, SLEEPLESS = 0.06, LATE = 0.7;
const NIGHT_SPOTS = [['Tavern', 'barkeep'], ['Bar & Grill', 'grill cook'], ['Diner', 'short-order cook'], ['Music Hall', 'stagehand'], ['Lounge', 'bartender'], ['Bowling Alley', 'lane keeper'], ['Pizzeria', 'pizza cook'], ['Jazz Club', 'pianist'], ['Taproom', 'cellar hand'], ['Supper Club', 'head waiter']];

const FIRST = {
  f: 'Ada Bea Cora Dalia Edith Freya Greta Hana Ines Jun Kira Lena Mira Nora Ola Priya Quinn Rosa Sana Tess Uma Vera Wren Xena Yara Zofia Amara Bao Chidi Dara Esme Farah Gwen Hoa Imani Jaya Keiko Lucia Mei Nadia Orla Pilar Rhea Sofia Thandi Una Vida Wanda Yuki Zara'.split(' '),
  m: 'Abel Bram Cyrus Dev Emil Finn Gus Hugo Idris Joss Kofi Leo Milo Nico Otto Pavel Quill Raul Sam Teo Ugo Vik Wim Xavi Yusuf Zane Anton Bodhi Cal Dario Enzo Felix Goran Hari Ivo Jari Kenji Luca Mateo Nils Omar Petr Rafi Stefan Tomas Ulf Viktor Wes Yann Zeb'.split(' '),
};
const LAST = 'Okafor Lindqvist Varga Mbeki Hale Castellan Dubois Nakamura Petrov Singh Alvarez Novak Achebe Brandt Moreau Tanaka Kowalski Reyes Haddad Larsen Osei Ferrari Ivanova Khan Mendoza Byrne Yilmaz Soto Abara Fischer Marlow Quist Okoro Santos Banerjee Lund Costa Ueda Farrow Pike Thorne Ashby Oduya Vance Calder Rowe Ibarra Stroud Wick Maddox Eze Halloran Brix Tull Garrow Penhale Odell Sorrel Quarmby Flint'.split(' ');
const FROM = ['the hill farms inland', 'a fishing village up the coast', 'Port Gristle', 'the mill towns across the water', 'a barge on the long canal', 'the salt marshes', 'Upper Dross', 'a lighthouse nobody visits', 'the old capital', 'a mining camp in the far hills', 'the next island over', 'a travelling fair'];
const WHY_CAME = ['for the work', 'after a bad harvest', 'to be near the sea', 'following a sweetheart', 'on the promise of cheap land', 'because the ferry happened to stop here', 'to get away from the family', 'with nothing but a suitcase', 'chasing a rumour of good wages'];
const TRAITS = ['stubborn', 'gentle', 'restless', 'thrifty', 'generous', 'quick to laugh', 'slow to anger', 'a worrier', 'sure of everything', 'shy', 'a talker', 'methodical', 'a dreamer', 'fiercely loyal', 'nosy', 'patient', 'proud', 'easily bored', 'superstitious', 'unflappable', 'sentimental', 'blunt', 'curious', 'early to rise'];
const LIKES = ['the gulls over the water', 'the smell of fresh bread', 'a quiet street after dark', 'watching the ships come in', 'the park on a clear day', 'a good argument', 'the hum of the power lines', 'rain on a tin roof', 'the first light on the hills', 'a well-swept pavement', 'counting the planes overhead', 'the fountain', 'the night shift whistle', 'a long walk home', 'new buildings going up', 'the lamps coming on at dusk'];
const HATES = ['factory smoke', 'sitting in traffic', 'the tax office', 'rubble left lying', 'noisy neighbours', 'power cuts', 'a dry tap', 'empty shops', 'being late', 'the smell of the works', 'crowds', 'sirens at night', 'mud on the road', 'waiting'];
const QUIRKS = ['keeps a jar of every coin ever found in the street', 'names the crows on the roof', 'has never once been on a boat', 'whistles the same four notes all day', 'can tell the hour by the light on the water', 'writes long letters and never posts them', 'is building a model of the town out of matchsticks', 'refuses to walk under power lines', 'knows every street lamp by number', 'still has the ticket for the ferry that brought the family here', 'waves at every fire engine', 'grows tomatoes on the window ledge', 'keeps a list of everyone who owes them a favour', 'has slept through two fires', 'counts steps on the way to work'];
const DREAMS = ['a house by the water', 'a shop of their own', 'seeing the mainland once', 'a garden big enough for a tree', 'one whole week of doing nothing', 'a seat on the town council', 'teaching the children to sail', 'paying off the last of the debts', 'a street named after the family', 'a quieter job', 'a faster car', 'a room with a view of the hills'];
const CHILD = ['wants to be a firefighter', 'collects bottle caps', 'is afraid of the dark', 'knows the name of every ship', 'draws on every wall', 'has a pet beetle in a matchbox', 'runs everywhere', 'asks why about everything', 'is saving up for a kite', 'can already whistle'];
export const isNightspot = (o) => !!o && o.zone === 'c' && o.state === 'built' && nightspot(o.kind, o.x, o.y, o.seed);
const SHOPS = [['Bakery', 'baker'], ['Grocery', 'grocer'], ['Barbershop', 'barber'], ['Flowers', 'florist'], ['Books', 'bookseller'], ['Hardware', 'ironmonger'], ['Café', 'cook'], ['Tailors', 'tailor'], ['Fishmonger', 'fishmonger'], ['Pharmacy', 'chemist']];
const TITLES = {
  shop: ['shop assistant', 'cashier'], shoprow: ['shop assistant', 'cashier', 'stock hand'], gas: ['pump attendant', 'mechanic', 'cashier'],
  office: ['clerk', 'accountant', 'typist', 'surveyor', 'lawyer'], glass: ['analyst', 'architect', 'broker', 'designer', 'receptionist'], skyscraper: ['banker', 'executive', 'receptionist', 'lift operator', 'lawyer', 'clerk'],
  workshop: ['carpenter', 'welder', 'potter', 'cobbler'], warehouse: ['packer', 'forklift driver', 'storekeeper'], oldworks: ['stoker', 'foundry hand', 'machinist'], factory: ['machinist', 'fitter', 'line worker', 'foreman'],
  cleantech: ['technician', 'engineer', 'lab assistant'], plant: ['boilerman', 'crane driver', 'fitter', 'shift boss'],
  school: ['teacher', 'teacher', 'teacher', 'caretaker', 'school cook'], hospital: ['nurse', 'nurse', 'doctor', 'porter', 'surgeon', 'midwife'], police: ['constable', 'constable', 'sergeant', 'detective', 'desk officer'],
  fire: ['firefighter', 'firefighter', 'engine driver', 'watch officer'], powerstation: ['stoker', 'turbine hand', 'engineer'], solar: ['panel cleaner', 'technician'], pump: ['pump keeper'], watertower: ['tower keeper'],
};
const LEAD = { school: 'head teacher', hospital: 'matron', police: 'chief constable', fire: 'station chief', powerstation: 'chief engineer' }; // one each: whoever was taken on first
const FIRM = { office: ['& Partners', 'Insurance', 'Surveyors', 'Shipping Office'], glass: ['Holdings', 'Design', 'Trading Co.'], skyscraper: ['Tower', 'Bank', 'Exchange'], workshop: ['Workshop', 'Joinery', 'Forge'], warehouse: ['Storage', 'Freight'], oldworks: ['Ironworks', 'Foundry'], factory: ['Manufacturing', 'Mill', 'Cannery'], cleantech: ['Labs', 'Instruments'], plant: ['Heavy Industries', 'Steel'], gas: ['Motors', 'Fuel'] };

// a small random stream from a few numbers (the same numbers always give the same stream)
const rng = (...n) => { let s = Math.floor(hash(...n) * 4294967296) >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), s | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const pick = (r, a) => a[Math.floor(r() * a.length) % a.length];
const within = (h, a, b) => { const A = ((a % 24) + 24) % 24, B = ((b % 24) + 24) % 24; return ((h - A + 24) % 24) < ((B - A + 24) % 24); };
export const clock = (h) => { const m = Math.round((((h % 24) + 24) % 24) * 60) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
const CIVIC_NAME = { school: 'school', hospital: 'hospital', police: 'police station', fire: 'fire station', powerstation: 'power station', solar: 'solar farm', pump: 'water pump', watertower: 'water tower' };
const article = (s) => (/^[aeiou]/i.test(s) ? 'an ' : 'a ') + s;

export class People {
  constructor(city) { Object.assign(this, { c: city, staff: new Map(), job: new Map(), cur: 0, plans: new WeakMap(), fields: new Map(), ver: -1, out: new Map(), way: new Map(), paths: new Map(), nearAt: -1, nearVer: -1, nearBy: new Map(), memo: new Map(), memoDay: null, stats: { cars: 0, walk: 0, stuck: 0, tiles: 0 } }); }
  tile(o) { return o.y * this.c.n + o.x; }
  xy(t) { return [t % this.c.n, Math.floor(t / this.c.n)]; }
  home(pid) { const [x, y] = this.xy(pid >> 8), L = this.c.lotAt.get(`${x},${y}`); return L && L.zone === 'r' && L.x === x && L.y === y && L.kind ? L : null; }
  // a place of work as the thing on the map: a lot or a civic building (null if it has gone)
  spot(place) { if (place < 0) return this.c.civics.get(-place) ?? null; const [x, y] = this.xy(place), L = this.c.lotAt.get(`${x},${y}`); return L && L.x === x && L.y === y ? L : null; }
  placeOf(o) { return o.zone ? this.tile(o) : -o.id; }

  // --- who lives in a building: its households, and each person's age and part in life. From the seed and the lot. ---
  plan(L) {
    let p = this.plans.get(L); if (p && p.kind === L.kind) return p;
    // one household to a dwelling (b.homes: a house has one, a duplex two, flats and towers many), each of its own size
    const c = this.c, b = c.kinds[L.kind], H = b.homes ?? 1, t = this.tile(L), w = HOUSE[L.kind] ?? SIZES[b.wealth], sum = w.reduce((a, v) => a + v, 0);
    p = { kind: L.kind, of: new Uint8Array(MOST), age: new Uint8Array(MOST), role: new Uint8Array(MOST), rel: new Uint8Array(MOST), hh: [], workers: [], size: 0 };
    for (let i = 0, h = 0; h < H && i < MOST; h++) {
      const r = rng(c.seed, t, h, 17); let size = 1, roll = r() * sum; for (const v of w) { if ((roll -= v) < 0) break; size++; }
      size = Math.min(size, 5, MOST - i); p.size = i + size; const elder = r() < 0.12, head = elder ? 66 + Math.floor(r() * 22) : size === 1 ? 20 + Math.floor(r() * 45) : 24 + Math.floor(r() * 36);
      p.hh.push({ start: i, size });
      for (let m = 0; m < size; m++, i++) {
        let a = head, rel = 0; // 0 head, 1 partner, 2 child, 3 grown child
        if (m === 1 && r() < 0.8) { a = Math.max(21, head - 6 + Math.floor(r() * 12)); rel = 1; }
        else if (m && elder) { a = 28 + Math.floor(r() * 24); rel = 3; }
        else if (m && head > 44 && r() < 0.3) { a = 18 + Math.floor(r() * 7); rel = 3; }
        else if (m) { a = Math.floor(r() * Math.min(18, head - 19)); rel = 2; }
        p.of[i] = h; p.age[i] = a; p.rel[i] = rel; p.role[i] = a < 5 ? INFANT : a < 18 ? PUPIL : a >= 65 ? RETIRED : r() < WORKS ? WORKER : HOME;
        if (p.role[i] === WORKER) p.workers.push(i);
      }
    }
    this.plans.set(L, p); return p;
  }
  // how many people a home holds when full: its households added up
  size(L) { return this.plan(L).size; }
  // how many people live in a home now: households move in whole, in order, as the building fills
  present(L) {
    if (L.zone !== 'r' || L.state !== 'built') return 0;
    const n = Math.round(this.plan(L).size * L.occ); let cut = 0;
    for (const h of this.plan(L).hh) { if (h.start + h.size / 2 > n) break; cut = h.start + h.size; }
    return cut;
  }
  // the households living in a home now: [{ hid, name, members: [pid] }]
  households(L) {
    const n = this.present(L), t = this.tile(L), out = [];
    for (const h of this.plan(L).hh) { if (h.start >= n) break; out.push({ hid: t * 256 + h.start, name: this.surname(t, h.start), members: Array.from({ length: h.size }, (_, m) => t * 256 + h.start + m) }); }
    return out;
  }
  household(hid) { const L = this.home(hid); return (L && this.households(L).find((h) => h.hid === hid)) || null; }
  surname(t, start) { return LAST[Math.floor(hash(this.c.seed, t, start, 29) * LAST.length)]; }
  // one person: { pid, hid, L, name, first, last, age, sex, role, rel, here }. here: living in the building now
  person(pid) {
    const L = this.home(pid), i = pid & 255; if (!L || i >= this.plan(L).size) return null;
    const p = this.plan(L), t = pid >> 8, H = p.hh[p.of[i]], r = rng(this.c.seed, t, i, 23), sex = r() < 0.5 ? 'f' : 'm', first = pick(r, FIRST[sex]), last = this.surname(t, H.start);
    return { pid, hid: t * 256 + H.start, L, first, last, name: `${first} ${last}`, age: p.age[i], sex, role: p.role[i], rel: p.rel[i], here: i < this.present(L) };
  }
  // what a place of work is called, and what its people do there
  firm(place) {
    const o = this.spot(place); if (!o) return null;
    if (place < 0) return { name: `the ${CIVIC_NAME[o.kind] ?? o.kind}`, kind: o.kind, titles: TITLES[o.kind] || ['hand'] };
    const r = rng(this.c.seed, place, 37), owner = pick(r, LAST), k = o.kind;
    if (isNightspot(o)) { const [what, trade] = pick(r, NIGHT_SPOTS); return { name: `${owner}'s ${what}`, kind: k, night: true, titles: [trade, 'bartender', 'waiter', 'cook', 'dishwasher'] }; }
    if (k === 'shop' || k === 'shoprow') { const [what, trade] = pick(r, SHOPS); return { name: `${owner}'s ${what}`, kind: k, titles: [trade, ...TITLES[k]] }; }
    return { name: `${owner} ${pick(r, FIRM[k] || ['Works'])}`, kind: k, titles: TITLES[k] || ['hand'] };
  }
  title(pid) { const w = this.job.get(pid), f = w === undefined ? null : this.firm(w); return !f ? null : LEAD[f.kind] && this.staff.get(w)?.[0] === pid ? LEAD[f.kind] : f.titles[Math.floor(hash(this.c.seed, pid, 43) * f.titles.length)]; }
  // A life in a few lines: where they came from, what they are like, and what is on their mind today.
  story(pid) {
    const p = this.person(pid); if (!p) return [];
    const r = rng(this.c.seed, pid, 31), out = [], they = p.sex === 'f' ? 'She' : 'He', their = p.sex === 'f' ? 'her' : 'his', L = p.L;
    const head = this.person(p.hid), kin = p.rel === 1 ? `${p.sex === 'f' ? 'Wife' : 'Husband'} of ${head.first}.` : p.rel === 2 ? `${p.sex === 'f' ? 'Daughter' : 'Son'} of ${head.first}.` : p.rel === 3 ? `Grown ${p.sex === 'f' ? 'daughter' : 'son'} of ${head.first}, still at home.` : '';
    if (p.age < 5) { out.push(`${kin} Born in Slop Town, and not yet old enough for school.`, `${they} ${pick(r, ['is learning to walk', 'has just found out about puddles', 'sleeps through anything', 'cries when the fire engine goes by', 'laughs at the gulls'])}.`); return out; }
    if (p.age < 18) { out.push(`${kin} ${r() < 0.6 ? 'Born in Slop Town.' : `Was small when the family came from ${pick(r, FROM)}.`}`, `${they} ${pick(r, CHILD)}, and is ${pick(r, TRAITS)}.`); if (!this.school(L)) out.push('There is no school in reach, so the days are long.'); return out; }
    const T = this.traits(pid); out.push(`${kin ? kin + ' ' : ''}${T.born ? 'Born and raised in Slop Town.' : `Came from ${T.from} ${T.why}.`}`);
    out.push(`${they} is ${T.t1}${T.t2 !== T.t1 ? ` and ${T.t2}` : ''}, loves ${T.like} and cannot stand ${T.hate}.`);
    out.push(`${they} ${T.quirk}. Dreams of ${T.dream}.`);
    const f = this.job.has(pid) ? this.firm(this.job.get(pid)) : null, title = this.title(pid);
    if (f) out.push(`Works as ${article(title)} at ${f.name}${f.name.endsWith('.') ? '' : '.'}`);
    else if (p.role === WORKER) out.push(`Out of work for now, and going round the town asking.`);
    else if (p.role === RETIRED) out.push(`Retired after ${20 + Math.floor(r() * 25)} years as ${article(pick(r, Object.values(TITLES).flat()))}.`);
    else out.push(pick(r, ['Keeps the house running.', 'Looks after the family.', 'Is studying by post for a diploma.', 'Paints, and sells one now and then.']));
    const why = L.why || [], mood = why.includes('pollution') ? `Complains that the smoke gets into ${their} washing.` : why.includes('crime') ? 'Has started locking the door twice.' : why.includes('traffic') ? 'Says the street outside is one long queue.' : why.includes('tax') ? 'Mutters about the taxes.' : why.includes('power') ? 'Is tired of sitting in the dark.' : why.includes('water') ? 'Carries water up from the street.' : why.includes('jobs') ? 'Worries there is no work to be had.' : L.fire ? 'The building is on fire.' : '';
    if (mood) out.push(mood);
    return out;
  }

  // a grown-up's character, always the same for the same person: where from, what they are like, love and cannot stand
  traits(pid) {
    const r = rng(this.c.seed, pid, 47), born = r() < 0.25;
    return { born, from: pick(r, FROM), why: pick(r, WHY_CAME), t1: pick(r, TRAITS), t2: pick(r, TRAITS), like: pick(r, LIKES), hate: pick(r, HATES), quirk: pick(r, QUIRKS), dream: pick(r, DREAMS) };
  }
  // How somebody feels about their life here, and why: { score (0 miserable to 1 happy), word, good: [why], bad: [why] }.
  // Their street (land value, smoke, crime, traffic), the services that reach their home, power and water, work and the
  // way to it, school for the children, the taxes, and what they themselves love or cannot stand.
  feelings(pid) {
    const p = this.person(pid); if (!p) return null;
    const c = this.c, E = c.E, f = c.f, L = p.L, S = E.services, good = [], bad = [], N = this.near(L), adult = p.age >= 18;
    let score = 0.6; const up = (v, why) => { score += v; good.push(why); }, down = (v, why) => { score -= v; bad.push(why); };
    const T = adult ? this.traits(pid) : null, loves = (k) => T && T.like === k, hates = (k) => T && T.hate === k;
    const value = c.avg(f.value, L), smoke = c.avg(f.pollution, L), crime = c.avg(f.crime, L), jam = c.max(f.jam, L), cov = (k) => c.max(f[k], L) >= S.cover_min;
    if (value >= 60) up(0.08, 'A good address: the street is well kept and sought after'); else if (value < 20) down(0.06, 'The street is shabby and going downhill');
    if (smoke > 8) down(Math.min(0.25, smoke / 120) * (hates('factory smoke') || hates('the smell of the works') ? 1.8 : 1), hates('factory smoke') ? 'Smoke from the works, which they cannot stand' : 'Smoke and fumes from the works drift over the house');
    if (crime > 25) down(Math.min(0.2, crime / 300), 'Does not feel safe on the street after dark'); else if (cov('police')) up(0.03, 'The police keep an eye on the street');
    if (jam > 25) down(Math.min(0.22, (jam - 25) / 330) * (hates('sitting in traffic') ? 1.8 : 1), `Traffic outside the door, ${jam >= E.traffic.jammed ? 'jammed solid' : jam >= 50 ? 'heavy' : 'busy'} most of the day`);
    else if (c.roads.size && jam < 5 && loves('a quiet street after dark')) up(0.04, 'Loves how quiet the street is');
    if (L.dark > 0) down(hates('power cuts') ? 0.2 : 0.12, 'The power keeps cutting out'); if (L.dry > 0) down(hates('a dry tap') ? 0.18 : 0.1, 'The taps run dry'); else if (c.expects('water') > 0 && !c.watered(L)) down(hates('a dry tap') ? 0.18 : 0.1, 'No water on tap');
    if (N.parks.length) up(loves('the park on a clear day') || loves('the fountain') ? 0.1 : 0.05, loves('the park on a clear day') ? 'A park near by, which they love' : 'A park within a short walk');
    if (N.shops.length) up(0.03, 'Shops near by'); else if (adult) down(0.04, hates('empty shops') ? 'No shops near, which they hate' : 'Nowhere near to shop');
    if (cov('health')) up(0.03, 'A hospital in reach'); else if (p.age >= 60 || p.age < 5) down(0.06, 'No hospital in reach');
    if (cov('fire')) up(0.02, 'A fire station near by');
    if (p.role === PUPIL) { if (N.school) up(0.08, 'Goes to school'); else down(0.1, 'No school in reach'); }
    else if (adult && !N.school && this.household(p.hid)?.members.some((q) => this.plan(L).role[q & 255] === PUPIL)) down(0.07, 'No school for the children');
    const w = this.job.get(pid);
    if (w !== undefined && this.spot(w)) {
      up(0.1, `Steady work at ${this.firm(w).name}`); const cm = this.commute(pid);
      if (cm?.mode === 'foot') up(loves('a long walk home') ? 0.08 : 0.04, 'Walks to work');
      else if (cm?.mode === 'car') { const lost = cm.mins - cm.clear; if (lost >= 2) down(Math.min(0.2, lost / 60) * (hates('sitting in traffic') || hates('waiting') ? 1.8 : 1), `Loses ${lost * 2} minutes a day in traffic`); else if (cm.mins > 35) down(0.04, `A long drive to work, ${cm.mins} minutes each way`); }
      else if (cm?.mode === 'none') down(0.1, 'No road goes from home to work');
    } else if (p.role === WORKER) down(0.22, 'Out of work');
    const tax = c.tax.r, nt = E.tax.rate.neutral; if (adult && tax > nt + 1) down(Math.min(0.15, (tax - nt) * 0.015) * (hates('the tax office') ? 1.8 : 1), `The taxes (${tax}%) are too high`); else if (adult && tax < nt - 1) up(0.04, `Low taxes (${tax}%)`);
    if (L.fire) down(0.4, 'The house is on fire');
    score = Math.max(0, Math.min(1, score));
    const word = score >= 0.8 ? 'Happy' : score >= 0.62 ? 'Content' : score >= 0.45 ? 'Getting by' : score >= 0.28 ? 'Unhappy' : 'Miserable, and thinking of leaving';
    return { score, word, good, bad };
  }

  // --- who works where ---
  // every place of work, and how many it takes on now
  slots() {
    const c = this.c, m = new Map();
    for (const L of c.lots.values()) if (L.zone !== 'r' && L.state === 'built') m.set(this.tile(L), Math.round(c.kinds[L.kind].pop * L.occ));
    for (const v of c.civics.values()) if (STAFF[v.kind] && v.works !== false) m.set(-v.id, STAFF[v.kind]);
    return m;
  }
  // Once a tick. Staff whose home has emptied or whose workplace has shrunk are let go; then people without work are
  // given the open jobs, a measured number at a time, each taking the nearest of a few they hear of.
  step() {
    const c = this.c, n = c.n, slots = this.slots(), cut = new Map(), homes = [];
    for (const L of c.lots.values()) if (L.zone === 'r' && L.state === 'built') { const k = this.present(L); if (k) { cut.set(this.tile(L), k); homes.push(L); } }
    for (const [place, list] of this.staff) {
      const s = slots.get(place) ?? 0; let k = 0;
      for (const pid of list) { if (k < s && (cut.get(pid >> 8) ?? 0) > (pid & 255)) list[k++] = pid; else this.job.delete(pid); }
      list.length = k; if (!k) this.staff.delete(place);
    }
    const open = []; for (const [p, s] of slots) { const k = s - (this.staff.get(p)?.length ?? 0); if (k > 0) open.push([p, k]); }
    if (!open.length || !homes.length) return;
    const at = (place) => (place < 0 ? this.tile(c.civics.get(-place)) : place); let left = HIRES, q = 0;
    for (; q < homes.length && left > 0 && open.length; q++) {
      const L = homes[(this.cur + q) % homes.length], t = this.tile(L), here = cut.get(t), hx = t % n, hy = (t - hx) / n;
      for (const i of this.plan(L).workers) {
        if (i >= here) break; const pid = t * 256 + i; if (this.job.has(pid)) continue;
        let best = 0, bd = Infinity;
        for (let k = 0; k < 4; k++) { const j = Math.floor(hash(pid, c.ticks, k) * open.length), w = at(open[j][0]), d = Math.abs(w % n - hx) + Math.abs(Math.floor(w / n) - hy); if (d < bd) { bd = d; best = j; } }
        const o = open[best]; this.job.set(pid, o[0]); (this.staff.get(o[0]) || this.staff.set(o[0], []).get(o[0])).push(pid);
        if (--o[1] === 0) { open[best] = open[open.length - 1]; open.pop(); }
        if (--left === 0 || !open.length) break;
      }
    }
    this.cur = (this.cur + Math.max(0, q - (left === 0 ? 1 : 0))) % homes.length; // a home cut short is first next time
  }

  // --- the way to work ---
  // the road tile a building at this tile is reached from (-1: none in reach): downhill on the steps-to-a-road map
  access(t) {
    const c = this.c, n = c.n, road = c.f.road, x0 = t % n, y0 = (t - x0) / n; let at = -1, d = 255;
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const x = x0 + i, y = y0 + j; if (x < n && y < n && road[y * n + x] < d) { d = road[y * n + x]; at = y * n + x; } }
    while (d > 0) { const x = at % n, y = (at - x) / n; let nx = -1; for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < n && Y < n && road[Y * n + X] === d - 1) { nx = Y * n + X; break; } } if (nx < 0) return -1; at = nx; d--; }
    return at;
  }
  // steps along the roads to road tile b from every other road tile (NO: no way). Kept until the roads change.
  field(b) {
    const c = this.c; if (this.ver !== c.roadVer) { this.ver = c.roadVer; this.fields.clear(); }
    let F = this.fields.get(b); if (F) return F;
    const n = c.n, road = c.f.road, q = [b]; F = new Uint16Array(n * n).fill(NO); F[b] = 0;
    for (let h = 0; h < q.length; h++) { const i = q[h], x = i % n, d = F[i] + 1; for (const j of [x > 0 ? i - 1 : -1, x < n - 1 ? i + 1 : -1, i - n, i + n]) if (j >= 0 && j < n * n && road[j] === 0 && F[j] === NO) { F[j] = d; q.push(j); } }
    this.fields.set(b, F); return F;
  }
  // the next road tile on the way down a field. Where two ways are as short, each driver has their own favourite.
  next(cur, F, salt) {
    const n = this.c.n, x = cur % n, want = F[cur] - 1, N = n * n, c = this.nb ||= new Int32Array(4); let k = 0;
    if (x > 0 && F[cur - 1] === want) c[k++] = cur - 1; if (x < n - 1 && F[cur + 1] === want) c[k++] = cur + 1;
    if (cur - n >= 0 && F[cur - n] === want) c[k++] = cur - n; if (cur + n < N && F[cur + n] === want) c[k++] = cur + n;
    return k ? c[((salt * 7 + cur * 13) >>> 0) % k] : cur;
  }
  // the road tiles of one driver's way, from a to b: kept until the roads change (a driver always takes the same way)
  path(pid, a, b, F) {
    const v = this.c.roadVer, kept = this.paths.get(pid); if (kept && kept.v === v && kept.a === a && kept.b === b) return kept.t;
    const t = new Int32Array(F[a] + 1); let cur = a, i = 0; t[i++] = cur; while (cur !== b && i < t.length) { cur = this.next(cur, F, pid); t[i++] = cur; }
    this.paths.set(pid, { v, a, b, t }); return t;
  }
  // Count the cars over every road tile: each worker drives the shortest way from home to work, or walks if it is near.
  traffic() {
    const c = this.c, n = c.n, f = c.f, T = c.E.traffic, load = (this.loads ||= new Uint16Array(n * n)).fill(0), acc = (this.accs ||= new Int32Array(n * n)).fill(-2);
    const access = (t) => (acc[t] === -2 ? (acc[t] = this.access(t)) : acc[t]); let cars = 0, walk = 0, stuck = 0, tiles = 0;
    f.traffic.fill(0); f.jam.fill(0);
    for (const [place, list] of this.staff) {
      const o = this.spot(place), b = o ? access(this.tile(o)) : -1; if (b < 0) { stuck += list.length; continue; }
      const F = this.field(b);
      for (const pid of list) {
        const a = access(pid >> 8), d = a < 0 ? NO : F[a];
        if (d === NO) { stuck++; continue; } if (d <= T.walk_tiles) { walk++; continue; }
        cars++; tiles += d; for (const t of this.path(pid, a, b, F)) load[t]++;
      }
    }
    let worst = 0, jammed = 0;
    for (const k of c.roads) {
      const [x, y] = k.split(',').map(Number), i = y * n + x, v = Math.min(100, load[i] / T.jam_at * 100); if (!v) continue;
      f.traffic[i] = v; if (v > worst) worst = v; if (v >= T.jammed) jammed++;
      for (let j = Math.max(0, y - 1); j <= Math.min(n - 1, y + 1); j++) for (let u = Math.max(0, x - 1); u <= Math.min(n - 1, x + 1); u++) if (f.jam[j * n + u] < v) f.jam[j * n + u] = v;
    }
    this.stats = { cars, walk, stuck, tiles, worst, jammed };
    // each worker's way to work, kept until the next count: how they go, how far and how long, with today's traffic
    const way = this.way; way.clear(); if (this.paths.size > this.job.size * 1.5 + 100) for (const pid of this.paths.keys()) if (!this.job.has(pid)) this.paths.delete(pid);
    for (const [place, list] of this.staff) {
      const o = this.spot(place), b = o ? access(this.tile(o)) : -1, F = b < 0 ? null : this.field(b);
      for (const pid of list) {
        const a = access(pid >> 8), d = a < 0 || !F ? NO : F[a];
        if (d === NO) { way.set(pid, { mode: 'none', tiles: 0, mins: 0, jam: 0, a, b }); continue; }
        if (d <= T.walk_tiles) { way.set(pid, { mode: 'foot', tiles: d, mins: Math.round(3 + d * T.walk_minutes_per_tile), jam: 0, a, b }); continue; }
        const P = this.path(pid, a, b, F); let jam = f.traffic[a], slow = 0; for (let i = 1; i < P.length; i++) { const v = f.traffic[P[i]]; if (v > jam) jam = v; slow += 1 + T.slow_at_standstill * (v / 100) ** 2; }
        way.set(pid, { mode: 'car', tiles: d, mins: Math.round(2 + slow * T.drive_minutes_per_tile), clear: Math.round(2 + d * T.drive_minutes_per_tile), jam, a, b });
      }
    }
  }
  // one person's way to work: { mode: 'car' | 'foot' | 'none', tiles, mins, jam (the worst traffic on the way), a, b }
  commute(pid) {
    const w = this.job.get(pid), o = w === undefined ? null : this.spot(w); if (!o) return null;
    const kept = this.way.get(pid); if (kept && this.ver === this.c.roadVer) return kept; // counted with the traffic (see traffic())
    const c = this.c, T = c.E.traffic, a = this.access(pid >> 8), b = this.access(this.tile(o)), F = b < 0 ? null : this.field(b), d = a < 0 || !F ? NO : F[a];
    if (d === NO) return { mode: 'none', tiles: 0, mins: 0, jam: 0, a, b };
    if (d <= T.walk_tiles) return { mode: 'foot', tiles: d, mins: Math.round(3 + d * T.walk_minutes_per_tile), jam: 0, a, b };
    let cur = a, jam = c.f.traffic[a], slow = 0; while (cur !== b) { cur = this.next(cur, F, pid); const v = c.f.traffic[cur]; if (v > jam) jam = v; slow += 1 + T.slow_at_standstill * (v / 100) ** 2; }
    return { mode: 'car', tiles: d, mins: Math.round(2 + slow * T.drive_minutes_per_tile), clear: Math.round(2 + d * T.drive_minutes_per_tile), jam, a, b };
  }

  // --- the day: when each worker leaves and comes back, and where everybody is at a given hour ---
  // night: a night shift; late: an evening shift at a tavern or bar (till after midnight)
  shift(pid) {
    const w = this.job.get(pid), o = this.spot(w), r = rng(this.c.seed, pid, 41), night = !!o && NIGHT.has(o.kind) && r() < 0.3, late = !night && isNightspot(o) && hash(pid, 59) < LATE;
    const start = night ? 20 + r() * 2.5 : late ? 16 + hash(pid, 58) * 2 : 6.5 + r() * 2.5, end = start + 8 + r() * 1.5, cm = this.commute(pid), trip = (cm?.mins ?? 0) / 60;
    return { night, late, start, end, leave: start - trip, back: end + trip, cm };
  }

  // --- time off: a night out, a walk ---
  // what has been worked out for somebody for one day, kept for that day (and the one before: a night out runs past midnight)
  daily(kind, pid, day, make) {
    if (this.memoDay !== day) { const old = this.memo; this.memo = new Map(); if (this.memoDay === day - 1) for (const [k, v] of old) if (k.endsWith(':' + (day - 1))) this.memo.set(k, v); this.memoDay = day; }
    const k = `${kind}${pid}:${day}`; let v = this.memo.get(k); if (v === undefined) { v = make() ?? null; this.memo.set(k, v); } return v;
  }
  // the way between two road tiles, for an evening out: on foot if it is not far, else by car if they have one (they
  // drive to work), else not at all. { mode, mins } or null.
  hop(pid, a, b) {
    const T = this.c.E.traffic; if (a < 0 || b < 0) return null; const d = this.field(b)[a]; if (d === NO) return null;
    if (d <= T.walk_tiles * 2) return { mode: 'foot', mins: Math.round(3 + d * T.walk_minutes_per_tile) };
    return this.commute(pid)?.mode === 'car' ? { mode: 'car', mins: Math.round(2 + d * T.drive_minutes_per_tile) } : null;
  }
  // somebody who likes a night out (always the same people), and somebody who likes a walk
  owl(pid) { const L = this.home(pid), a = L ? this.plan(L).age[pid & 255] : 0; return a >= 18 && a < 75 && hash(this.c.seed, pid, 61) < OWL; }
  walker(pid) { const L = this.home(pid), p = L && this.plan(L), i = pid & 255; return !!p && p.age[i] >= 18 && hash(this.c.seed, pid, 67) < (p.role[i] === RETIRED ? OLD_WALKER : WALKER); }
  // A night out on this day, or null: to one of the taverns, bars and diners near home, some evenings, never when they
  // are at work. Hours from that day's midnight (past 24: after midnight). { o, place, name, mode, a, b, leave, arrive, depart, back }
  outing(pid, day) {
    return this.daily('o', pid, day, () => {
      if (!this.owl(pid) || hash(pid, day, 73) > OUT_NIGHTS) return null;
      const L = this.home(pid), N = this.near(L); if (!N.night.length || (pid & 255) >= this.present(L)) return null;
      const o = N.night[Math.floor(hash(pid, day, 79) * Math.min(3, N.night.length))], place = this.tile(o), a = this.access(pid >> 8), b = this.access(place), go = this.hop(pid, a, b); if (!go) return null;
      const trip = go.mins / 60, leave = 18.5 + hash(pid, day, 83) * 4.5, arrive = leave + trip, depart = arrive + 1.5 + hash(pid, day, 89) * 3, back = depart + trip;
      if (this.job.has(pid) && this.spot(this.job.get(pid))) { const s = this.shift(pid); for (let h = leave - 0.5; h < back + 0.5; h += 0.25) if (within(h, s.leave - 0.5, s.back + 0.5)) return null; }
      return { o, place, name: this.firm(place).name, mode: go.mode, a, b, leave, arrive, depart, back };
    });
  }
  // the night out somebody is on at this hour, if any: { v: the outing, t: the hour in its day's terms }
  tonight(pid, hour, day) {
    for (const [d, t] of [[day, hour], [day - 1, hour + 24]]) { const v = this.outing(pid, d); if (v && t >= v.leave && t < v.back && this.spot(v.place) === v.o) return { v, t }; }
    return null;
  }
  // A walk on this day, or null: out along the streets from home and back, half an hour to over an hour. The retired
  // and those at home go in the morning or the afternoon, workers after work, and a few who cannot sleep in the small
  // hours. { a, b (where they turn back: a road tile), start, mid, end }
  stroll(pid, day) {
    return this.daily('s', pid, day, () => {
      if (!this.walker(pid) || hash(pid, day, 97) > WALK_DAYS) return null;
      const L = this.home(pid); if ((pid & 255) >= this.present(L)) return null;
      const a = this.access(pid >> 8); if (a < 0) return null;
      const h = (k) => hash(pid, day, k), job = this.job.has(pid) && this.spot(this.job.get(pid)); let start;
      if (hash(this.c.seed, pid, 101) < SLEEPLESS && h(103) < 0.5) start = 0.5 + h(107) * 4;
      else if (job) { const s = this.shift(pid); start = s.night ? 15 + h(107) * 2 : s.late ? 11 + h(107) * 2.5 : (s.back % 24) + 0.4 + h(107) * 2.5; if (start > 21.5) return null; }
      else start = h(109) < 0.5 ? 7.5 + h(107) * 3.5 : 14 + h(107) * 5;
      const end = start + 0.5 + h(113) * 0.8, b = this.wander(a, pid * 31 + day, 4 + Math.floor(h(127) * 6)); if (b === a) return null;
      const o = this.outing(pid, day); if (o && start < o.back && end > o.leave) return null;
      return { a, b, start, mid: (start + end) / 2, end };
    });
  }
  // where a walk along the roads from road tile a turns back: steps tiles on, never straight back the way it came
  wander(a, salt, steps) {
    const n = this.c.n, road = this.c.f.road; let cur = a, prev = -1;
    for (let k = 0; k < steps; k++) {
      const x = cur % n, nb = [x > 0 ? cur - 1 : -1, x < n - 1 ? cur + 1 : -1, cur - n, cur + n].filter((j) => j >= 0 && j < n * n && road[j] === 0 && j !== prev);
      if (!nb.length) break; prev = cur; cur = nb[Math.floor(hash(salt, k, 109) * nb.length)];
    }
    return cur;
  }
  // on the way to work, at work or on the way back just now
  busy(pid, hour) { const w = this.job.get(pid); if (w === undefined || !this.spot(w)) return false; const s = this.shift(pid); return within(hour, s.leave, s.back); }
  // what a grown-up is doing with their time off just now, if anything (see status)
  leisure(pid, hour, day) {
    const g = this.tonight(pid, hour, day);
    if (g) {
      const { v, t } = g, by = v.mode === 'car' ? 'Driving' : 'Walking';
      if (t < v.arrive) return { code: 'goout', text: `${by} to ${v.name} for the evening`, at: null };
      if (t < v.depart) return { code: 'night', text: `Out for the evening at ${v.name}`, at: v.o };
      return { code: 'homeward', text: `${by} home from ${v.name}`, at: null };
    }
    const s = this.stroll(pid, day); if (s && within(hour, s.start, s.end)) return { code: 'stroll', text: s.start < 5 ? 'Out for a walk: cannot sleep' : 'Out for a walk', at: null };
    return null;
  }
  // The places a home's people go: the school that takes its children, and shops, parks and a hospital near by.
  near(L) {
    const c = this.c; if (this.nearAt !== c.ticks || this.nearVer !== c.mapVer) { this.nearAt = c.ticks; this.nearVer = c.mapVer; this.nearBy.clear(); }
    let v = this.nearBy.get(L); if (v) return v;
    const cx = L.x + L.a / 2, cy = L.y + L.b / 2, far = (o) => Math.hypot(o.x + o.a / 2 - cx, o.y + o.b / 2 - cy), S = c.E.services, by = (list, R) => list.map((o) => [far(o), o]).filter((p) => p[0] <= R).sort((p, q) => p[0] - q[0]).slice(0, 6).map((p) => p[1]);
    const civ = [...c.civics.values()];
    v = { school: c.max(c.f.edu, L) >= S.cover_min ? by(civ.filter((o) => o.kind === 'school' && o.works), S.school.radius + 2)[0] ?? null : null,
      hospital: c.max(c.f.health, L) >= S.cover_min ? by(civ.filter((o) => o.kind === 'hospital' && o.works), S.hospital.radius + 2)[0] ?? null : null,
      parks: by(civ.filter((o) => c.E.decor[o.kind]), 10), shops: by([...c.lots.values()].filter((o) => o.zone === 'c' && o.state === 'built'), 12),
      night: by([...c.lots.values()].filter(isNightspot), 28) };
    this.nearBy.set(L, v); return v;
  }
  school(L) { return this.near(L).school; }
  // Where somebody is and what they are doing: { code, text, at }. at: the lot or civic building they are in (their
  // home, when at home), or null when they are on the way. hour: 0 to 24. day: a number that changes each day.
  status(pid, hour, day) {
    const L = this.home(pid); if (!L) return null;
    const out = this.out.get(pid); if (out) return { code: out.code, text: out.text, at: null }; // on the street just now (see Net)
    const role = this.plan(L).role[pid & 255], N = this.near(L), roll = (k) => hash(pid, day, k), one = (list, k) => list[Math.floor(roll(k) * list.length)];
    const home = { code: 'home', text: 'At home', at: L }, sleep = (a, b) => (within(hour, a, b) ? { code: 'sleep', text: 'Asleep at home', at: L } : null);
    const shop = (k) => { const s = N.shops.length ? one(N.shops, k) : null; return s && { code: 'shop', text: `Shopping at ${this.firm(this.tile(s)).name}`, at: s }; };
    const park = (text) => (N.parks.length ? { code: 'park', text, at: one(N.parks, 9) } : null);
    if (role === INFANT) return sleep(19, 7) || home;
    if (role === PUPIL) return (N.school && within(hour, 8.5, 15) && { code: 'school', text: 'At school', at: N.school }) || (within(hour, 15, 18) && roll(1) < 0.4 && park('Playing in the park')) || sleep(21, 7) || home;
    const w = this.job.get(pid), o = w === undefined ? null : this.spot(w);
    if (o) {
      const s = this.shift(pid), by = s.cm.mode === 'car' ? 'Driving' : 'Walking', name = this.firm(w).name;
      if (within(hour, s.leave, s.start)) return { code: 'go', text: `${by} to work`, at: null };
      if (within(hour, s.start, s.end)) return { code: 'work', text: `At work at ${name}`, at: o };
      if (within(hour, s.end, s.back)) return { code: 'back', text: `${by} home`, at: null };
      const free = this.leisure(pid, hour, day); if (free) return free;
      if (within(hour, s.back, s.back + 1.5) && roll(2) < 0.3) { const v = shop(6); if (v) return v; }
      return sleep(s.night ? s.back + 1.5 : s.late ? s.back + 0.5 : 23, s.night ? s.back + 9 : s.late ? s.back + 8.5 : 6) || home;
    }
    const free = this.leisure(pid, hour, day); if (free) return free;
    if (role === WORKER) return (within(hour, 9, 16) && { code: 'seek', text: 'Out looking for work', at: null }) || sleep(23, 7) || home;
    return (role === RETIRED && N.hospital && within(hour, 9, 11) && roll(5) < 0.08 && { code: 'care', text: 'At the hospital for a check-up', at: N.hospital }) || (within(hour, 10, 12) && roll(3) < 0.45 && shop(7))
      || (within(hour, 14, 16.5) && roll(4) < 0.4 && park(role === RETIRED ? 'Feeding the birds in the park' : 'Out in the park')) || sleep(22.5, 6.5) || home;
  }
  // everybody whose day has brought them to this place just now, and does not work there: shoppers, pupils, patients
  visitors(o, hour, day) {
    const out = [], cx = o.x + o.a / 2, cy = o.y + o.b / 2;
    for (const L of this.c.lots.values()) {
      if (L.zone !== 'r' || L.state !== 'built' || Math.hypot(L.x + L.a / 2 - cx, L.y + L.b / 2 - cy) > 19) continue;
      const N = this.near(L); if (N.school !== o && N.hospital !== o && !N.parks.includes(o) && !N.shops.includes(o) && !N.night.includes(o)) continue;
      const t = this.tile(L) * 256, n = this.present(L); for (let i = 0; i < n; i++) { const s = this.status(t + i, hour, day); if (s.at === o && s.code !== 'work') out.push(t + i); }
    }
    return out;
  }
  // the children a school takes (whether or not it is school time)
  pupils(o) {
    const out = [];
    for (const L of this.c.lots.values()) { if (L.zone !== 'r' || L.state !== 'built' || this.near(L).school !== o) continue; const p = this.plan(L), t = this.tile(L) * 256, n = this.present(L); for (let i = 0; i < n; i++) if (p.role[i] === PUPIL) out.push(t + i); }
    return out;
  }
  // Who is out on the streets at this hour: { cars: [trip], foot: [trip] }. Everyone on the way to work or home, by car
  // or on foot as their way to work goes, and some of those at home walking to the shops or the park and back. A trip:
  // { pid, from, to (road tiles), F (the way: see next()), code, text }. Cheap enough to ask every second or two.
  moving(hour, day) {
    const cars = [], foot = [], c = this.c;
    for (const [pid, place] of this.job) {
      const cm = this.way.get(pid); if (!cm || cm.mode === 'none' || cm.a < 0 || cm.b < 0 || !this.spot(place)) continue;
      const s = this.shift(pid), go = within(hour, s.leave, s.start), back = !go && within(hour, s.end, s.back); if (!go && !back) continue;
      const by = cm.mode === 'car' ? 'Driving' : 'Walking', code = cm.mode === 'car' ? 'drive' : 'walk', home = pid >> 8;
      const t = go ? { pid, from: cm.a, to: cm.b, fromAt: home, toAt: place, code, text: `${by} to work` } : { pid, from: cm.b, to: cm.a, fromAt: place, toAt: home, code, text: `${by} home` };
      (cm.mode === 'car' ? cars : foot).push(t);
    }
    // errands on foot: in the day, now and then somebody at home walks to a shop or a park near by
    if (within(hour, 9, 19)) for (const L of c.lots.values()) {
      if (L.zone !== 'r' || L.state !== 'built' || hash(L.x, L.y, day, Math.floor(hour * 2)) > 0.35) continue;
      const N = this.near(L), list = [...N.shops.slice(0, 3), ...N.parks.slice(0, 2)]; if (!list.length) continue;
      const n = this.present(L), i = Math.floor(hash(L.x, L.y, day, Math.floor(hour), 3) * n), pid = this.tile(L) * 256 + i; if (!n || this.job.has(pid)) continue;
      const p = this.plan(L); if (p.role[i] === INFANT) continue;
      const o = list[Math.floor(hash(pid, day, hour | 0) * list.length)], a = this.access(this.tile(L)), b = this.access(this.tile(o)); if (a < 0 || b < 0 || a === b) continue;
      const shop = !!o.zone, name = shop ? this.firm(this.tile(o)).name : 'the park';
      foot.push({ pid, from: a, to: b, code: 'walk', text: shop ? `Walking to ${name}` : 'Walking to the park' });
    }
    // time off: nights out (there and back, on foot or by car) and walks (out along the streets and back)
    for (const L of c.lots.values()) {
      if (L.zone !== 'r' || L.state !== 'built') continue;
      const n = this.present(L), t0 = this.tile(L) * 256;
      for (let i = 0; i < n; i++) {
        const pid = t0 + i, g = this.owl(pid) ? this.tonight(pid, hour, day) : null;
        if (g) {
          const { v, t } = g, car = v.mode === 'car', by = car ? 'Driving' : 'Walking', code = car ? 'drive' : 'walk', list = car ? cars : foot;
          if (t < v.arrive) list.push({ pid, from: v.a, to: v.b, fromAt: pid >> 8, toAt: v.place, code, text: `${by} to ${v.name} for the evening` });
          else if (t >= v.depart) list.push({ pid, from: v.b, to: v.a, fromAt: v.place, toAt: pid >> 8, code, text: `${by} home from ${v.name}` });
          continue;
        }
        if (!this.walker(pid)) continue;
        const s = this.stroll(pid, day); if (!s || !within(hour, s.start, s.end) || this.busy(pid, hour)) continue;
        const there = within(hour, s.start, s.mid);
        foot.push({ pid, from: there ? s.a : s.b, to: there ? s.b : s.a, code: 'walk', text: s.start < 5 ? 'Out for a walk: cannot sleep' : 'Out for a walk' });
      }
    }
    return { cars, foot };
  }
  // Where every car is parked at this hour: { at: Map(place → [pid]), bound: Map(pid → place) }. A car is a driver's
  // (one who drives to work): at home, at work while they work, or at the tavern while they are out for the evening
  // there; bound: those on the road just now, and where they are going.
  parking(hour, day) {
    const at = new Map(), bound = new Map(), put = (place, pid) => (at.get(place) || at.set(place, []).get(place)).push(pid);
    for (const [pid, place] of this.job) {
      const cm = this.way.get(pid); if (!cm || cm.mode !== 'car' || !this.spot(place)) continue;
      const s = this.shift(pid), home = pid >> 8;
      if (within(hour, s.leave, s.start)) { bound.set(pid, place); continue; }
      if (within(hour, s.start, s.end)) { put(place, pid); continue; }
      if (within(hour, s.end, s.back)) { bound.set(pid, home); continue; }
      const g = this.owl(pid) ? this.tonight(pid, hour, day) : null;
      if (g && g.v.mode === 'car') { const { v, t } = g; if (t < v.arrive) bound.set(pid, v.place); else if (t < v.depart) put(v.place, pid); else bound.set(pid, home); continue; }
      put(home, pid);
    }
    return { at, bound };
  }
  // the way for a trip from moving(), filled in when it is used (a field is made once per destination and kept)
  route(t) { return { ...t, F: this.field(t.to) }; }

  // --- keeping it: only who works where ---
  toJSON() { return { cur: this.cur, staff: [...this.staff].map(([p, l]) => [p, [...l]]) }; }
  load(d) { this.staff = new Map((d?.staff ?? []).map(([p, l]) => [p, [...l]])); this.cur = d?.cur ?? 0; this.job = new Map(); for (const [p, l] of this.staff) for (const pid of l) this.job.set(pid, p); }
}
//# sourceURL=slop-town/src/people.js
// The mayor's hand: turns one decision ("zone more homes", "a school") into the tools a player would use, on whatever
// land the seed gave. It only ever calls city.plan() and city.apply() (and setTax), as the game's own toolbar does.
// The map is cut into blocks: a street round 6 x 6 tiles, a pipe under it and a power line along it. The town grows from the middle of the
// largest stretch of ground, one block beside another, so power and water carry across. No drawing, no DOM.
import { K } from 'slop/sim-base.js';

export const DECISIONS = ['wait', 'zone-r', 'zone-c', 'zone-i', 'power', 'solar', 'water', 'school', 'police', 'fire', 'hospital', 'park', 'clear', 'tax-down', 'tax-up'];
const PITCH = 7, IN = 6, MIN_LAND = 28; // a block: IN x IN inside a street; MIN_LAND of its tiles must be ground
const CIVIC = { school: 'school', police: 'police', fire: 'fire', hospital: 'hospital', park: 'bigpark', power: 'powerstation', solar: 'solar' };

export class Planner {
  constructor(city) {
    this.city = city;
    const blocks = new Map(), count = Math.floor((city.n - 1) / PITCH);
    for (let by = 0; by < count; by++) for (let bx = 0; bx < count; bx++) {
      const x = bx * PITCH + 1, y = by * PITCH + 1;
      let land = 0;
      for (let j = 0; j < IN; j++) for (let i = 0; i < IN; i++) if (!city.water(x + i, y + j)) land++;
      if (land >= MIN_LAND) blocks.set(`${bx},${by}`, { bx, by, x, y, use: null });
    }
    // keep the largest stretch of blocks that touch: a town cannot grow across what it cannot reach
    let best = [];
    const seen = new Set();
    for (const [k, b] of blocks) {
      if (seen.has(k)) continue;
      const group = [b]; seen.add(k);
      for (let h = 0; h < group.length; h++) for (const [key, o] of this.around(blocks, group[h])) if (!seen.has(key)) { seen.add(key); group.push(o); }
      if (group.length > best.length) best = group;
    }
    this.blocks = new Map(best.map((b) => [`${b.bx},${b.by}`, b]));
    const mx = best.reduce((a, b) => a + b.bx, 0) / best.length, my = best.reduce((a, b) => a + b.by, 0) / best.length;
    this.middle = best.reduce((a, b) => (Math.hypot(b.bx - mx, b.by - my) < Math.hypot(a.bx - mx, a.by - my) ? b : a), best[0]);
  }
  *around(blocks, b) {
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = `${b.bx + dx},${b.by + dy}`, o = blocks.get(k); if (o && this.joined(b, dx, dy)) yield [k, o]; }
  }
  // whether the street between block b and its neighbour that way is mostly on ground: power does not cross wide water
  joined(b, dx, dy) {
    let ground = 0;
    for (let i = 0; i < IN; i++) if (!this.city.water(dx ? b.x + (dx > 0 ? IN : -1) : b.x + i, dy ? b.y + (dy > 0 ? IN : -1) : b.y + i)) ground++;
    return ground >= IN - 2;
  }
  used(use) { return [...this.blocks.values()].filter((b) => (use ? b.use === use : b.use)); }
  // the blocks a new one could be: those beside the town (or the middle, to begin)
  frontier() {
    const used = this.used();
    if (!used.length) return this.middle ? [this.middle] : [];
    const out = new Set();
    for (const b of used) for (const [, o] of this.around(this.blocks, b)) if (!o.use) out.add(o);
    return [...out];
  }
  // where the next block for `use` goes: near its own kind and the middle of town; homes well away from smoke
  pick(use) {
    const far = (a, list) => (list.length ? Math.min(...list.map((b) => Math.hypot(a.bx - b.bx, a.by - b.by))) : 0);
    const own = this.used(use), dirty = [...this.used('i'), ...this.used('plant')], homes = this.used('r'), m = this.middle;
    const score = (b) => {
      const mid = Math.hypot(b.bx - m.bx, b.by - m.by);
      if (use === 'r') return far(b, own) + 0.4 * mid - 1.5 * Math.min(3, dirty.length ? far(b, dirty) : 3);
      if (use === 'i' || use === 'plant') return far(b, dirty) + 0.3 * mid - 1.5 * Math.min(3, homes.length ? far(b, homes) : 3);
      return far(b, own) + 0.5 * mid;
    };
    let best = null, bs = Infinity;
    for (const b of this.frontier()) { const s = score(b); if (s < bs) { bs = s; best = b; } }
    return best;
  }

  // the street round a block and its pipe: the tiles on ground (a street over water is a bridge, not laid for this)
  street(b) {
    const t = [], c = this.city;
    for (let i = -1; i <= IN; i++) t.push([b.x + i, b.y - 1], [b.x + i, b.y + IN]);
    for (let i = 0; i < IN; i++) t.push([b.x - 1, b.y + i], [b.x + IN, b.y + i]);
    return t.filter(([x, y]) => c.inb(x, y) && !c.water(x, y));
  }
  inside(b) { const t = []; for (let j = 0; j < IN; j++) for (let i = 0; i < IN; i++) t.push([b.x + i, b.y + j]); return t; }
  // what opening a block would take: [tool, tiles] in order, and the whole price
  opening(b, zone) {
    const c = this.city, street = this.street(b), steps = [['road', street], ['pipe', street], ['power', street]]; // the line carries power across a block with nothing on it yet
    if (zone) steps.push([zone, this.inside(b)]);
    let cost = 0;
    for (const [tool, tiles] of steps) cost += c.plan(tool, tiles).cost;
    return { steps, cost };
  }

  // somewhere in block b for a building of this kind: { at (the tile to click), lit }, or null. A service does nothing
  // without power, and a plant's power goes nowhere unless zoned land or a building is within a hop of it: `lit` says
  // whether that holds, and a spot where it does wins.
  spot(b, kind) {
    const c = this.city, u = c.spec(kind), [a, d] = u.size, plant = u.makes === 'power';
    let found = null;
    for (let j = 0; j + d <= IN; j++) for (let i = 0; i + a <= IN; i++) {
      const at = [b.x + i + a - 1, b.y + j + d - 1], p = c.planCivic(kind, at);
      if (!p.ok.length) continue;
      if (plant ? this.inReach(p.footprint) : c.max(c.f.power, p.footprint) > 0) return { at, lit: true };
      found ??= { at, lit: false };
    }
    return found;
  }
  inReach(fp) {
    const c = this.city, r = c.E.networks.power.reach_tiles;
    for (let y = fp.y - r; y < fp.y + fp.b + r; y++) for (let x = fp.x - r; x < fp.x + fp.a + r; x++) {
      const k = K(x, y);
      if (c.inb(x, y) && (c.zones.has(k) || c.civicAt.has(k))) return true;
    }
    return false;
  }
  // a building of `kind` in the blocks kept for `use`, near the tile `near` if given; a new block if none has room.
  // A powered spot is taken over an unpowered one.
  placing(kind, use, near) {
    const c = this.city, d = (b) => (near ? Math.hypot(b.x + 3 - near[0], b.y + 3 - near[1]) : 0), R = c.spec(kind).radius, price = c.spec(kind).build;
    let dark = null;
    for (const b of this.used(use).sort((p, q) => d(p) - d(q))) {
      if (near && R && d(b) > R * 0.7) continue;
      const s = this.spot(b, kind);
      if (!s) continue;
      const out = { block: b, use, steps: [[kind, [s.at]]], cost: price };
      if (s.lit) return out;
      dark ??= out;
    }
    const first = near ? null : this.pick(use);
    for (const b of [...(first ? [first] : []), ...this.frontier().sort((p, q) => d(p) - d(q))]) {
      const s = this.spot(b, kind);
      if (!s) continue;
      const open = this.opening(b), out = { block: b, use, steps: [...open.steps, [kind, [s.at]]], cost: open.cost + price };
      if (s.lit) return out;
      dark ??= out;
    }
    return dark;
  }

  // What a decision would do now: { block?, use?, steps, cost } or null if there is nowhere for it (or nothing to do).
  plan(decision) {
    const c = this.city;
    if (c.lost) return null;
    if (decision === 'wait') return { steps: [], cost: 0 };
    if (decision === 'tax-up' || decision === 'tax-down') {
      const to = c.tax.r + (decision === 'tax-up' ? 1 : -1), R = c.E.tax.rate;
      return to < R.min || to > R.max ? null : { steps: [], cost: 0, tax: to };
    }
    if (decision === 'clear') {
      const tiles = [], zones = [];
      for (const L of c.lots.values()) if (L.state === 'abandoned' || L.state === 'rubble') c.tiles(L, (_, x, y) => { tiles.push([x, y]); zones.push([L.zone, x, y]); });
      return tiles.length ? { steps: [['demolish', tiles]], cost: c.plan('demolish', tiles).cost, rezone: zones } : null;
    }
    if (c.coins < 0) return null; // in debt nothing can be built
    if (decision.startsWith('zone-')) {
      const z = decision.slice(5), b = this.pick(z);
      if (!b) return null;
      return { block: b, use: z, ...this.opening(b, z) };
    }
    if (decision === 'water') {
      // a pump if a tile of the town's blocks touches the water, else a tower
      // (a block whose pipes are dry first: more water where it already runs reaches nobody new)
      const dry = (b) => !this.street(b).some(([x, y]) => c.wet?.[y * c.n + x]), used = this.used();
      for (const b of [...used.filter(dry), ...used.filter((u) => !dry(u))]) {
        const at = this.inside(b).find((t) => c.planCivic('pump', t).ok.length);
        if (!at) continue;
        // a pump stands beside water, often on the side with no street: pipes across the block join it to the rest
        const pipes = [...this.street(b), ...this.inside(b).filter(([x, y]) => (x === at[0] || y === at[1]) && !c.water(x, y))];
        return { steps: [['pipe', pipes], ['pump', [at]]], cost: c.plan('pipe', pipes).cost + c.spec('pump').build };
      }
      return this.placing('watertower', 'civic');
    }
    const kind = CIVIC[decision];
    if (!kind) throw new Error(`unknown decision ${JSON.stringify(decision)}: the decisions are ${DECISIONS.join(', ')}`);
    if (kind === 'powerstation' || kind === 'solar') return this.placing(kind, 'plant');
    // a service goes where the people without it live
    const near = c.stats.unservedAt[decision === 'park' ? 'school' : decision] ?? undefined;
    return this.placing(kind, 'civic', near);
  }
  // whether a decision can be taken now. What costs nothing can be done even in debt.
  affords(p) { return !!p && (p.cost === 0 || p.cost <= this.city.coins); }
  can(decision) { return this.affords(this.plan(decision)); }
  // take it. All of it or none: false if there is nowhere for it or not the coins.
  do(decision) {
    const c = this.city, p = this.plan(decision);
    if (!this.affords(p)) return false;
    if (p.tax !== undefined) for (const z of 'rci') c.setTax(z, p.tax);
    for (const [tool, tiles] of p.steps) c.apply(tool, tiles);
    if (p.rezone) for (const z of 'rci') { const tiles = p.rezone.filter((t) => t[0] === z).map(([, x, y]) => [x, y]); if (tiles.length) c.apply(z, tiles); }
    if (p.block) p.block.use ??= p.use;
    return true;
  }
}
//# sourceURL=slop-town/src/planner.js
// Words that float up from the spot where something happened and fade: "Abandoned" in red over a building that has just
// emptied, "+◎ 8" in gold over one that went up on power lines. Phaser text in the world, kept the same size on screen.
import Phaser from 'phaser';

const LIFE = 2.8, RISE = 46, GAP = 0.35; // seconds shown; pixels climbed (on screen); seconds between neighbours
const STYLE = {
  bad: { color: '#ff6b6e', fontStyle: 'italic 900' },
  coin: { color: '#ffd24a', fontStyle: '800' },
  good: { color: '#6fe6ae', fontStyle: 'italic 900' },
};

export class Pops {
  constructor(scene) { this.sc = scene; this.list = []; }
  // text over the world point (x, y); `wait` seconds before it appears
  add(x, y, text, kind = 'bad', wait = 0) {
    const s = STYLE[kind] ?? STYLE.bad;
    const t = this.sc.add.text(x, y, text, { fontFamily: 'ui-rounded, "SF Pro Rounded", Nunito, system-ui, sans-serif', fontSize: '15px', fontStyle: s.fontStyle, color: s.color, stroke: '#14081f', strokeThickness: 4 })
      .setOrigin(0.5, 1).setDepth(8.5).setResolution(2).setAlpha(0).setVisible(false);
    t.setLighting?.(false);
    this.list.push({ t, x, y, age: -wait });
  }
  update(dt, zoom) {
    const k = Phaser.Math.Clamp(1 / zoom, 0.4, 3);
    for (let i = this.list.length - 1; i >= 0; i--) {
      const p = this.list[i]; p.age += dt;
      if (p.age < 0) continue;
      if (p.age >= LIFE) { p.t.destroy(); this.list.splice(i, 1); continue; }
      const u = p.age / LIFE, ease = 1 - (1 - Math.min(1, u * 1.6)) ** 3;
      p.t.setVisible(true).setScale(k * (0.85 + 0.15 * Math.min(1, u * 6))).setPosition(p.x, p.y - (RISE * ease) * k).setAlpha(u < 0.65 ? Math.min(1, u * 8) : (1 - u) / 0.35);
    }
  }
  // a batch from popsOf(): [{ x, y, text, kind }], each a moment after the one before it
  show(pops, toWorld) { pops.forEach((q, i) => { const p = toWorld(q.x, q.y); this.add(p.x, p.y, q.text, q.kind, i * GAP); }); }
  clear() { for (const p of this.list) p.t.destroy(); this.list = []; }
}
//# sourceURL=slop-town/src/pops.js
// What time does to a building. abandoned() takes any drawn building and returns the same one left empty: faded,
// stained walls, dead glass, boarded and broken windows, holes in a pitched roof, a lawn gone to straw and weeds along
// the front. It works on the finished picture, so every building gets it without being drawn twice: the window quads
// say where the glass is, and the normal map says which pixels are walls and which are sloping roofs.
// drawRubble() is what is left when an abandoned building finally falls: a cracked slab with heaps of broken masonry.
import { rng } from 'slop/iso.js';
import { kit, C, tone, mix } from 'slop/kit.js';

import { blank as mk } from 'slop/canvas.js';
const WEED = ['#6f8a3a', '#8a9a45', '#55742f', '#9aa34e', '#7c8f3c'];
// the lawn colours the kit paints (a pad's top is lit 1.05, a flat patch 1)
const LAWNS = [C.lawn, C.lawnDry, C.lawnRich].flatMap((h) => [1, 1.05].map((f) => [1, 3, 5].map((i) => Math.min(255, Math.round(parseInt(h.slice(i, i + 2), 16) * f)))));

// a tuft of weeds standing at (px, py), h pixels tall
function tuft(x, r, px, py, h) {
  const n = 3 + Math.floor(r() * 4);
  x.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const lean = (i / (n - 1) - 0.5) * 1.5 + (r() - 0.5) * 0.4, hh = h * (0.55 + r() * 0.45), tx = px + lean * hh * 0.55, ty = py - hh;
    x.strokeStyle = WEED[Math.floor(r() * WEED.length)]; x.lineWidth = 1.5 + r() * 1.1;
    x.beginPath(); x.moveTo(px + lean * 1.5, py); x.quadraticCurveTo(px + lean * hh * 0.1, py - hh * 0.6, tx, ty); x.stroke();
    if (r() < 0.22) { x.fillStyle = r() < 0.5 ? '#d9cf8a' : '#c9b6d6'; x.beginPath(); x.arc(tx, ty, 1.5, 0, 7); x.fill(); }
  }
}

export function abandoned(b, seed = 1) {
  const W = b.canvas.width, H = b.canvas.height, r = rng((seed | 0) * 2654435 + 17);
  const out = mk(W, H), x = out.getContext('2d', { willReadFrequently: true });
  x.drawImage(b.canvas, 0, 0);
  const img = x.getImageData(0, 0, W, H), d = img.data, orig = new Uint8ClampedArray(d);
  const nd = b.normal?.width === W && b.normal.height === H ? b.normal.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, W, H).data : null;
  // 1 a wall (it faces the viewer), 2 a sloping roof, 0 flat: the ground, a flat roof, or nothing at all
  const kind = new Uint8Array(W * H);
  if (nd) for (let p = 0, i = 0; p < W * H; p++, i += 4) { if (orig[i + 3] < 40) continue; const g = nd[i + 1], rr = nd[i]; kind[p] = g < 108 ? 1 : (Math.abs(rr - 128) > 8 || Math.abs(g - 204) > 10) ? 2 : 0; }
  const quads = b.glow || [];

  // grime, drawn on a layer of its own and laid over the walls only: streaks running down from under the eaves and
  // from every window sill, and a tide mark of damp along the bottom of the walls
  const gl = mk(W, H), gx = gl.getContext('2d', { willReadFrequently: true });
  const streak = (sx, sy, len, w, a) => { const g = gx.createLinearGradient(0, sy, 0, sy + len); g.addColorStop(0, `rgba(34,27,22,${a})`); g.addColorStop(1, 'rgba(34,27,22,0)'); gx.fillStyle = g; gx.fillRect(sx - w / 2, sy, w, len); };
  if (nd) {
    for (let px = 2; px < W - 2; px += 1 + Math.floor(r() * 3)) {
      for (let py = 1; py < H - 1; py++) {
        const p = py * W + px;
        if (kind[p] === 1 && kind[p - W] !== 1) { if (r() < 0.3) streak(px, py, 10 + r() * 42, 1.5 + r() * 3, 0.28 + r() * 0.34); } // the top of a wall
        else if (kind[p] === 1 && kind[p + W] !== 1 && orig[(p + W) * 4 + 3] > 40 && r() < 0.5) { const hh = 4 + r() * 9; const g = gx.createLinearGradient(0, py - hh, 0, py); g.addColorStop(0, 'rgba(40,46,30,0)'); g.addColorStop(1, 'rgba(40,46,30,.5)'); gx.fillStyle = g; gx.fillRect(px - 1, py - hh, 3, hh + 1); } // and its foot
      }
    }
  }
  for (const q of quads) { // under each sill
    const ys = q.map((p) => p[1]), xs = q.map((p) => p[0]), y1 = Math.max(...ys), x0 = Math.min(...xs), x1 = Math.max(...xs);
    for (let k = 0; k < 2; k++) if (r() < 0.6) streak(x0 + r() * (x1 - x0), y1 - 2, 8 + r() * 22, 1.5 + r() * 2, 0.3 + r() * 0.3);
  }
  // holes in a sloping roof: the tiles gone, dark rafters showing
  const rl = mk(W, H), rx = rl.getContext('2d', { willReadFrequently: true });
  if (nd) {
    const spots = []; for (let p = 0; p < W * H; p += 7) if (kind[p] === 2) spots.push(p);
    const n = Math.min(7, Math.round(spots.length / 220));
    for (let k = 0; k < n; k++) {
      const p = spots[Math.floor(r() * spots.length)], cx = p % W, cy = Math.floor(p / W), rad = 5 + r() * 9, m = 7 + Math.floor(r() * 4);
      rx.fillStyle = '#2b2530'; rx.beginPath();
      for (let i = 0; i < m; i++) { const a = (i / m) * Math.PI * 2, rr = rad * (0.6 + r() * 0.6); rx[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * rr * 1.5, cy + Math.sin(a) * rr * 0.8); }
      rx.closePath(); rx.fill();
      rx.strokeStyle = '#6b5846'; rx.lineWidth = 1.3; for (let i = -1; i <= 1; i++) { rx.beginPath(); rx.moveTo(cx - rad * 1.4, cy + i * rad * 0.42 + 1); rx.lineTo(cx + rad * 1.4, cy + i * rad * 0.42 - 1); rx.stroke(); }
    }
    // re-cut the rafters to the holes
    const hole = mk(W, H), hx = hole.getContext('2d'); hx.drawImage(rl, 0, 0);
    rx.globalCompositeOperation = 'destination-in'; rx.fillStyle = '#000'; rx.drawImage(hole, 0, 0); rx.globalCompositeOperation = 'source-over';
  }
  const gd = gx.getImageData(0, 0, W, H).data, hd = rx.getImageData(0, 0, W, H).data;

  // Glass that is no single window (a curtain wall, a shop front): each unbroken stretch of it is cut into panes
  // about one mullion wide and one storey tall, following the slope of its wall, and some of the panes are boarded
  // or smashed. 1 boarded, 2 smashed, 3 filmed over with dust. Stretches that hold a window quad are left to the quads.
  const isGlass = (i) => orig[i + 2] > orig[i] + 30 && orig[i + 2] >= orig[i + 1] && (Math.max(orig[i], orig[i + 1], orig[i + 2]) - Math.min(orig[i], orig[i + 1], orig[i + 2])) / orig[i + 2] > 0.28;
  const pane = new Uint8Array(W * H), seam = new Uint8Array(W * H);
  if (nd) {
    const label = new Int32Array(W * H), comps = [];
    for (let p0 = 0; p0 < W * H; p0++) {
      if (label[p0] || kind[p0] !== 1 || !isGlass(p0 * 4)) continue;
      const id = comps.length + 1, px = [p0]; label[p0] = id;
      for (let k = 0; k < px.length; k++) { const p = px[k], cx = p % W; for (const q of [p - W, p + W, cx > 0 ? p - 1 : -1, cx < W - 1 ? p + 1 : -1]) if (q >= 0 && q < W * H && !label[q] && kind[q] === 1 && isGlass(q * 4)) { label[q] = id; px.push(q); } }
      comps.push({ px, quad: false });
    }
    for (const q of quads) for (const [qx, qy] of [[(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2], ...q]) { const id = qx >= 0 && qx < W && qy >= 0 && qy < H ? label[Math.round(qy) * W + Math.round(qx)] : 0; if (id) comps[id - 1].quad = true; }
    comps.forEach((c, n) => {
      if (c.quad || c.px.length < 90) return;
      const left = nd[c.px[c.px.length >> 1] * 4] < 128, slope = left ? 0.5 : -0.5; let x0 = W, x1 = 0, c0 = 1e9, c1 = -1e9;
      for (const p of c.px) { const cx = p % W, cc = Math.floor(p / W) - slope * cx; x0 = Math.min(x0, cx); x1 = Math.max(x1, cx); c0 = Math.min(c0, cc); c1 = Math.max(c1, cc); }
      const nx = Math.max(1, Math.round((x1 - x0 + 1) / 9.3)), ny = Math.max(1, Math.round((c1 - c0 + 1) / 20)), state = new Uint8Array(nx * ny);
      const pr = rng(((seed | 0) * 977 + n * 131 + x0 * 7 + Math.round(c0)) | 0);
      for (let k = 0; k < state.length; k++) { const t = pr(); state[k] = t < 0.16 ? 1 : t < 0.3 ? 2 : t < 0.4 ? 3 : 0; }
      for (const p of c.px) {
        const cx = p % W, cc = Math.floor(p / W) - slope * cx, i = Math.min(nx - 1, Math.floor(((cx - x0) / (x1 - x0 + 1)) * nx)), fj = ((cc - c0) / (c1 - c0 + 1)) * ny, j = Math.min(ny - 1, Math.floor(fj));
        pane[p] = state[j * nx + i]; if (pane[p] === 1 && (((cc - c0) % 7) < 1.2)) seam[p] = 1;
      }
    });
  }

  // blotches: smooth noise, so the fading and the stains come in patches
  const cell = 22, s0 = (seed | 0) * 131 + 7, lat = (ix, iy) => rng((ix * 73856093) ^ (iy * 19349663) ^ s0)();
  const cols = Math.ceil(W / cell) + 2, rows = Math.ceil(H / cell) + 2, grid = new Float32Array(cols * rows);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) grid[j * cols + i] = lat(i, j);
  const blotch = (px, py) => { const fx = px / cell, fy = py / cell, ix = Math.floor(fx), iy = Math.floor(fy), tx = fx - ix, ty = fy - iy, a = grid[iy * cols + ix], bb = grid[iy * cols + ix + 1], c = grid[(iy + 1) * cols + ix], e = grid[(iy + 1) * cols + ix + 1]; return a + (bb - a) * tx + (c - a) * ty + (a - bb - c + e) * tx * ty; };

  for (let py = 0, i = 0, p = 0; py < H; py++) for (let px = 0; px < W; px++, i += 4, p++) {
    if (d[i + 3] === 0) continue;
    let R = d[i], G = d[i + 1], B = d[i + 2];
    const L = 0.3 * R + 0.55 * G + 0.15 * B, mx = Math.max(R, G, B), mn = Math.min(R, G, B), n = blotch(px, py), wall = kind[p] === 1;
    let t, k, f;
    if (wall && B > R + 30 && B >= G && (mx - mn) / mx > 0.28) { t = [L * 0.36, L * 0.4, L * 0.5]; k = 0.86; f = 0.8; }      // glass: dead and dusty
    else if (G > R * 1.06 && G > B * 1.02) { t = [L * 1.04, L * 0.93, L * 0.56]; k = 0.74; f = 0.84 + n * 0.16; }                     // grass and leaves: straw
    else { t = [L * 1.0, L * 0.93, L * 0.83]; k = 0.62; f = (wall ? 0.7 : 0.76) + n * (wall ? 0.3 : 0.2); }                          // paint, brick, tiles: dust
    R = (R + (t[0] - R) * k) * f; G = (G + (t[1] - G) * k) * f; B = (B + (t[2] - B) * k) * f;
    if (pane[p] === 1) { const lit = (nd[i] < 128 ? 1 : 0.78) * (seam[p] ? 0.68 : 0.9 + n * 0.2); R = 164 * lit; G = 130 * lit; B = 90 * lit; }
    else if (pane[p] === 2) { R = 15; G = 16; B = 25; }
    else if (pane[p] === 3) { R += (150 - R) * 0.45; G += (146 - G) * 0.45; B += (138 - B) * 0.45; }
    if (wall && n > 0.66) { const m = Math.min(1, (n - 0.66) * 5) * 0.4; R += (58 - R) * m; G += (64 - G) * m; B += (48 - B) * m; } // mould where the stain is worst
    if (hd[i + 3] && kind[p] === 2) { const a = hd[i + 3] / 255; R += (hd[i] - R) * a; G += (hd[i + 1] - G) * a; B += (hd[i + 2] - B) * a; }
    if (gd[i + 3] && wall) { const a = gd[i + 3] / 255; R += (gd[i] - R) * a; G += (gd[i + 1] - G) * a; B += (gd[i + 2] - B) * a; }
    d[i] = R; d[i + 1] = G; d[i + 2] = B;
  }
  x.putImageData(img, 0, 0);

  // windows: all dark; a good share boarded up, a few broken. One hidden behind something (a tree, a wing of the
  // building) is left alone: its middle is no longer glass in the picture.
  const many = quads.length > 70;
  const path = (q) => { x.beginPath(); q.forEach(([px, py], i) => x[i ? 'lineTo' : 'moveTo'](px, py)); x.closePath(); };
  for (const q of quads) {
    const cx = (q[0][0] + q[2][0]) / 2, cy = (q[0][1] + q[2][1]) / 2, roll = r(), shade = r(), i = (Math.round(cy) * W + Math.round(cx)) * 4;
    if (!(cx >= 0 && cx < W && cy >= 0 && cy < H) || !(orig[i + 3] > 40 && orig[i + 2] > orig[i] + 20)) continue;
    const lit = q[1][0] > q[0][0] ? 1 : 0.78; // the wall facing left is the brighter one
    if (roll < (many ? 0.24 : 0.48)) {
      const g = 1.12, big = q.map(([px, py]) => [cx + (px - cx) * g, cy + (py - cy) * g]), ply = mix('#a8855a', '#7d6344', shade);
      x.fillStyle = tone(ply, lit); path(big); x.fill();
      x.strokeStyle = tone(ply, lit * 0.68); x.lineWidth = 1;
      const tall = Math.hypot(big[3][0] - big[0][0], big[3][1] - big[0][1]), planks = Math.max(2, Math.min(4, Math.round(tall / 6)));
      for (let k = 1; k < planks; k++) { const u = k / planks; x.beginPath(); x.moveTo(big[0][0] + (big[3][0] - big[0][0]) * u, big[0][1] + (big[3][1] - big[0][1]) * u); x.lineTo(big[1][0] + (big[2][0] - big[1][0]) * u, big[1][1] + (big[2][1] - big[1][1]) * u); x.stroke(); }
    } else {
      x.fillStyle = roll > 0.8 ? '#0f1019' : `rgba(30,33,48,${0.72 + shade * 0.2})`; path(q); x.fill();
      if (roll > 0.8) { // broken: what is left of the pane, in shards along the frame
        x.fillStyle = 'rgba(176,196,214,.6)';
        for (let k = 0; k < 2; k++) { const a = q[k * 2], e = q[k * 2 + 1], m = [(a[0] + e[0]) / 2 + (cx - (a[0] + e[0]) / 2) * (0.5 + r() * 0.4), (a[1] + e[1]) / 2 + (cy - (a[1] + e[1]) / 2) * (0.5 + r() * 0.4)]; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(a[0] + (e[0] - a[0]) * 0.7, a[1] + (e[1] - a[1]) * 0.7); x.lineTo(m[0], m[1]); x.closePath(); x.fill(); }
      }
    }
  }

  // weeds: across a lawn, thick along the lot's front edges, and on the bare ground round a building with no lot slab
  const alpha = (px, py) => (px < 0 || py < 0 || px >= W || py >= H ? 0 : orig[(py * W + px) * 4 + 3]);
  const lawn = (px, py) => { const i = (py * W + px) * 4; return orig[i + 3] > 200 && LAWNS.some((c) => Math.abs(orig[i] - c[0]) < 9 && Math.abs(orig[i + 1] - c[1]) < 9 && Math.abs(orig[i + 2] - c[2]) < 9); };
  for (let k = Math.round((W * H) / 700); k > 0; k--) { const px = Math.floor(r() * W), py = Math.floor(r() * H); if (lawn(px, py) && lawn(px, Math.max(0, py - 5))) tuft(x, r, px, py, 6 + r() * 8); }
  const fx = b.foot[0] * W, fy = b.foot[1] * H, half = (W - 24) / 4; // the lot's diamond is `half` wide each way from the foot, and half that tall
  let slab = 0; for (let k = 0; k < 40; k++) { const u = r() * 2 - 1, v = (r() * 2 - 1) * (1 - Math.abs(u)); if (alpha(Math.round(fx + u * half * 0.9), Math.round(fy + v * half * 0.45)) > 40) slab++; }
  if (slab < 30) { // no slab: weeds on the open ground, those behind the building drawn behind it
    const spots = [];
    for (let k = Math.round(half * 0.5); k > 0; k--) { const u = r() * 2 - 1, v = (r() * 2 - 1) * (1 - Math.abs(u)), px = Math.round(fx + u * half * 0.86), py = Math.round(fy + v * half * 0.43); if (alpha(px, py) < 40) spots.push([px, py]); }
    spots.sort((a, e) => a[1] - e[1]);
    for (const [px, py] of spots) { x.globalCompositeOperation = py < fy ? 'destination-over' : 'source-over'; tuft(x, r, px, py, 7 + r() * 9); }
    x.globalCompositeOperation = 'source-over';
  }
  for (let px = 3; px < W - 3; px += 4 + Math.floor(r() * 7)) { // the front outline of whatever stands here
    let py = H - 1; while (py > 0 && alpha(px, py) < 40) py--;
    if (py > 0 && r() < 0.8) tuft(x, r, px, py - 1 - r() * 3, 7 + r() * 11);
  }
  return { canvas: out, foot: b.foot, normal: b.normal, height: b.height, cast: b.cast };
}

// A fallen building on a lot of a by b tiles (a along the map's x): a cracked slab, heaps of broken brick and concrete,
// stumps of wall, a few bent beams and weeds. Drawn with the kit, so it is lit and sized like the buildings.
export function drawRubble(a = 1, b = 1, seed = 1) {
  const fu = Math.max(a, b), fv = Math.min(a, b), K = kit(fu, fv, b > a, 40), r = rng((seed | 0) * 7919 + a * 31 + b * 57 + 3);
  const hu = fu / 2, hv = fv / 2, x = K.ctx, area = fu * fv;
  const slabCol = mix(C.concrete, '#8f8a86', 0.55), dirt = mix(C.dirt, '#7d6a58', 0.5);
  K.pad(0, dirt, mix(C.stone, '#7a746f', 0.5));
  // what is left of the floor slab: a few big plates with dirt showing between them
  const nu = Math.max(2, Math.round(fu * 2)), nv = Math.max(2, Math.round(fv * 2)), m = 0.09;
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    if (r() < 0.22) continue;
    const u0 = -hu + m + (fu - 2 * m) * i / nu, u1 = -hu + m + (fu - 2 * m) * (i + 1) / nu, v0 = -hv + m + (fv - 2 * m) * j / nv, v1 = -hv + m + (fv - 2 * m) * (j + 1) / nv, g = 0.012 + r() * 0.02, j2 = () => (r() - 0.5) * 0.05;
    K.poly([[u0 + g + j2(), v0 + g + j2(), 1.02], [u1 - g + j2(), v0 + g + j2(), 1.02], [u1 - g + j2(), v1 - g + j2(), 1.02], [u0 + g + j2(), v1 - g + j2(), 1.02]], tone(slabCol, 0.86 + r() * 0.2));
  }
  // cracks
  x.strokeStyle = 'rgba(52,44,40,.6)'; x.lineWidth = 1.4; x.lineJoin = 'round';
  for (let k = Math.round(area * 3); k > 0; k--) {
    let u = (r() - 0.5) * (fu - 0.3), v = (r() - 0.5) * (fv - 0.3); x.beginPath(); x.moveTo(...K.xy([u, v, 1.03]));
    for (let s = 0; s < 4; s++) { u += (r() - 0.5) * 0.3; v += (r() - 0.5) * 0.3; x.lineTo(...K.xy([Math.max(-hu + 0.06, Math.min(hu - 0.06, u)), Math.max(-hv + 0.06, Math.min(hv - 0.06, v)), 1.03])); }
    x.stroke();
  }
  const MAS = ['#a86a58', '#94949f', '#b5aa9c', '#85808c', '#9c5c4a', '#aaa39e'];
  const items = [], put = (u, v, f) => items.push([u, v, f]), inU = (u, pad = 0.14) => Math.max(-hu + pad, Math.min(hu - pad, u)), inV = (v, pad = 0.14) => Math.max(-hv + pad, Math.min(hv - pad, v));
  // heaps: a broad mound with a smaller one on its shoulder and loose blocks round its foot
  for (let k = Math.max(1, Math.round(area * 1.3)); k > 0; k--) {
    const u = inU((r() - 0.5) * (fu - 0.5), 0.3), v = inV((r() - 0.5) * (fv - 0.5), 0.3), rad = 0.2 + r() * 0.13, h = 4.5 + r() * 5, col = MAS[Math.floor(r() * MAS.length)], col2 = MAS[Math.floor(r() * MAS.length)], du = (r() - 0.5) * 0.2, dv = (r() - 0.5) * 0.2;
    put(u, v, () => { K.pile(u, v, rad, 1, h, col); });
    put(u + du + 0.01, v + dv + 0.01, () => { K.pile(inU(u + du), inV(v + dv), rad * 0.6, 1, h * 0.7, col2); });
  }
  // loose blocks and slabs of wall lying about
  for (let k = Math.round(area * 6); k > 0; k--) {
    const u = inU((r() - 0.5) * (fu - 0.2)), v = inV((r() - 0.5) * (fv - 0.2)), w = 0.025 + r() * 0.05, dd = 0.025 + r() * 0.05, h = 1.5 + r() * 4, col = MAS[Math.floor(r() * MAS.length)];
    put(u, v, () => K.box(u - w, u + w, v - dd, v + dd, 1, 1 + h, col, mix(col, '#ffffff', 0.12)));
  }
  // stumps of wall along the two back edges, their tops stepped where they broke
  for (const side of ['u', 'v']) {
    if (r() < 0.2) continue;
    const len = side === 'u' ? fu : fv, n = 2 + Math.floor(r() * 3 * Math.max(1, len * 0.7)), s0 = -len / 2 + 0.12 + r() * (len * 0.35), step = 0.09 + r() * 0.05, col = MAS[Math.floor(r() * MAS.length)], back = (side === 'u' ? -hv : -hu) + 0.1;
    for (let i = 0; i < n; i++) {
      const s = s0 + i * step, h = 4 + r() * 13; if (s + step > len / 2 - 0.1) break;
      if (side === 'u') put(s, back, () => K.box(s, s + step, back, back + 0.07, 1, 1 + h, col)); else put(back, s, () => K.box(back, back + 0.07, s, s + step, 1, 1 + h, col));
    }
  }
  // bent beams: rusty steel sticking up out of the heaps
  for (let k = Math.max(1, Math.round(area * 0.8)); k > 0; k--) {
    const u = inU((r() - 0.5) * (fu - 0.5), 0.25), v = inV((r() - 0.5) * (fv - 0.5), 0.25), h = 9 + r() * 14, lu = (r() - 0.5) * 0.3, lv = (r() - 0.5) * 0.3;
    put(u, v, () => {
      const p0 = K.xy([u, v, 1]), p1 = K.xy([u + lu * 0.4, v + lv * 0.4, 1 + h * 0.7]), p2 = K.xy([u + lu, v + lv, 1 + h]);
      x.lineCap = 'round'; x.strokeStyle = '#5a3a30'; x.lineWidth = 2.8; x.beginPath(); x.moveTo(...p0); x.lineTo(...p1); x.lineTo(...p2); x.stroke();
      x.strokeStyle = '#9a5a42'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(p0[0] - 0.6, p0[1]); x.lineTo(p1[0] - 0.6, p1[1]); x.lineTo(p2[0] - 0.6, p2[1]); x.stroke();
    });
  }
  // weeds, thickest round the edges
  for (let k = Math.round(area * 7 + 6); k > 0; k--) {
    const edge = r() < 0.55, u = edge ? (r() < 0.5 ? hu - 0.06 - r() * 0.1 : (r() - 0.5) * fu * 0.94) : (r() - 0.5) * (fu - 0.2), v = edge && Math.abs(u) < hu - 0.17 ? hv - 0.06 - r() * 0.1 : (r() - 0.5) * (fv - 0.2), h = 6 + r() * 9;
    put(u, v, () => { const [px, py] = K.xy([u, v, 1]); tuft(x, r, px, py, h); });
  }
  items.sort((p, q) => p[0] + p[1] - (q[0] + q[1])).forEach(([, , f]) => f());
  return K.done();
}
//# sourceURL=slop-town/src/ruin.js
// Keeping the player's town in the browser (localStorage), a piece at a time.
//
// The saved town (City.toJSON) is split by its top-level fields: the roads, the zones, the lots, the people, the
// graphs, and the small numbers together. Each piece is kept under a key of its own, and a save writes only the
// pieces that changed since the last one. Roads and zones change when the player builds; the lots and the people
// change as the town lives. So saving often costs little.
//
// A save is all or nothing. A changed piece goes under a new key (its name and the save's number), then the index
// that lists the keys of the whole save is written, and only then are the keys it replaced removed. A save cut off
// half way (the tab killed, no room left) leaves the last index and every key it names as they were.
//
// The index is under KEY; the town of an older version of the game, all in one piece under KEY, is still read.
// Also run by the tests, with a Map-like storage of their own (see test/unit/save.test.mjs).
export const KEY = 'slop-town:town';
const PART = `${KEY}:`; // + field + '@' + save number
const SMALL = '_'; // the piece that holds every field small enough not to need a piece of its own
const OWN = new Set(['zones', 'roads', 'lines', 'pipes', 'civics', 'caps', 'lots', 'history', 'trends', 'folk']);

// The town split into its pieces: { field or SMALL: text }
export function pieces(town) {
  const out = {}, small = {};
  for (const [k, v] of Object.entries(town)) { if (OWN.has(k)) out[k] = JSON.stringify(v); else small[k] = v; }
  out[SMALL] = JSON.stringify(small);
  return out;
}

// storage: { getItem, setItem, removeItem, key(i), length } (localStorage, or the tests' own)
export function saver(storage) {
  let last = null; // the index as last read or written: { n, seed, parts: { field: key } }, and the texts it holds
  const read = (k) => { try { return storage.getItem(k); } catch { return null; } };
  const index = () => { try { const v = JSON.parse(read(KEY)); return v && v.parts ? v : null; } catch { return null; } };

  return {
    /** The saved { seed, city }, or null. */
    load() {
      const raw = read(KEY); if (!raw) return null;
      let v; try { v = JSON.parse(raw); } catch { return null; }
      if (v && v.city && !v.parts) return v; // the old way: the whole town in one piece (it goes at the next save)
      if (!v?.parts) return null;
      const texts = {}, city = {};
      for (const [field, key] of Object.entries(v.parts)) {
        const t = read(key); if (t == null) return null; // a piece missing: nothing can be trusted
        texts[field] = t;
        try { if (field === SMALL) Object.assign(city, JSON.parse(t)); else city[field] = JSON.parse(t); } catch { return null; }
      }
      last = { ...v, texts };
      return { seed: v.seed, city };
    },
    /** Keeps the town, writing only the pieces that changed. Returns how many it wrote, or -1 if it could not. */
    save(seed, town) {
      if (!last) { last = index(); if (last) { last.texts = {}; for (const [f, k] of Object.entries(last.parts)) last.texts[f] = read(k); } }
      const now = pieces(town), n = (last?.n ?? 0) + 1, parts = {}, wrote = [];
      const same = last && last.seed === seed;
      try {
        for (const [field, text] of Object.entries(now)) {
          if (same && last.texts[field] === text && last.parts[field]) { parts[field] = last.parts[field]; continue; }
          const key = `${PART}${field}@${n}`; storage.setItem(key, text); wrote.push(key); parts[field] = key;
        }
        storage.setItem(KEY, JSON.stringify({ n, seed, parts }));
      } catch {
        for (const k of wrote) try { storage.removeItem(k); } catch { /* nothing to do */ }
        return -1;
      }
      this.tidy(parts);
      last = { n, seed, parts, texts: now };
      return wrote.length;
    },
    /** Removes every piece the index does not name (those replaced, and any a cut-off save left behind). */
    tidy(parts = index()?.parts ?? {}) {
      const keep = new Set(Object.values(parts)), gone = [];
      try { for (let i = 0; i < storage.length; i++) { const k = storage.key(i); if (k?.startsWith(PART) && !keep.has(k)) gone.push(k); } } catch { return; }
      for (const k of gone) try { storage.removeItem(k); } catch { /* nothing to do */ }
    },
    /** Forgets the town (a new map). */
    clear() {
      try { storage.removeItem(KEY); } catch { /* nothing to do */ }
      last = null; this.tidy({});
    },
  };
}
//# sourceURL=slop-town/src/save.js
// The splash town, built on the island behind the opening card. No drawing here: it lays the town out on a City
// with the same calls a player makes, so it can be tested in node (test/render/scene.test.mjs).
import { MAP, TW } from 'slop/config.js';
import { toScreen, level } from 'slop/iso.js';

// The splash town: a city in the middle of the island, on the flattest dry ground near the centre. A grid of streets
// (a road every 7 tiles, so 6 x 6 blocks): towers and offices downtown, flats and terraces round them, works and the
// power station out east, a school, a hospital, police, fire and parks among the homes. It is built in one go.
// Returns where it is: { townAt (its middle on screen), townSize, near (the shore the ship comes in to) }.
export function buildDemo(city, terrain) {
  const t = terrain, BX = 6, BY = 5, W = BX * 7 + 1, H = BY * 7 + 1, c = MAP.n / 2; let best = null;
  for (let y0 = Math.max(3, Math.round(c - H / 2 - 18)); y0 <= Math.min(MAP.n - H - 3, c - H / 2 + 18); y0 += 2) for (let x0 = Math.max(3, Math.round(c - W / 2 - 18)); x0 <= Math.min(MAP.n - W - 3, c - W / 2 + 18); x0 += 2) {
    let lo = 9, hi = 0, wet = 0;
    for (let y = y0; y <= y0 + H; y += 2) for (let x = x0; x <= x0 + W; x += 2) { if (t[y][x] === 'w') wet++; const l = level(t, x, y); lo = Math.min(lo, l); hi = Math.max(hi, l); }
    const score = wet * 40 + (hi - lo) * 12 + Math.hypot(x0 + W / 2 - c, y0 + H / 2 - c);
    if (!best || score < best.score) best = { score, x0, y0 };
  }
  const { x0, y0 } = best, roads = [], at = (x, y) => [x0 + x, y0 + y], blk = (bx, by) => [bx * 7 + 1, by * 7 + 1];
  for (let k = 0; k <= BY; k++) for (let x = 0; x < W; x++) roads.push(at(x, k * 7));
  for (let k = 0; k <= BX; k++) for (let y = 0; y < H; y++) roads.push(at(k * 7, y));
  city.coins = 1e9; city.apply('road', roads);
  const raise = () => { for (const L of city.lots.values()) if (L.state === 'empty') Object.assign(L, { state: 'built', kind: city.kindFor[L.zone][L.size === '2x2' ? L.value : L.size], occ: 1, t: 0, face: city.facing(L) }); };
  const zone = (x, y, w, h, z) => { const tiles = []; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) tiles.push(at(x + i, y + j)); city.apply(z, tiles); raise(); };
  // (i, j): the building's top-left tile in its block. A civic building is placed by its front corner, the tile at
  // its bottom right (see City.footprint), so that is the one handed over
  const civic = (kind, bx, by, i, j) => { const [x, y] = blk(bx, by), [a, b] = city.spec(kind).size; city.apply(kind, [at(x + i + a - 1, y + j + b - 1)]); };
  // what each block is: d downtown (built up in 3 x 3 squares, so it grows towers), r homes, c shops, i works, s services
  const PLAN = ['rrsrrr', 'rcddcr', 'sddddi', 'rcddci', 'rrsrii'];
  for (let by = 0; by < BY; by++) for (let bx = 0; bx < BX; bx++) {
    const kind = PLAN[by][bx], [x, y] = blk(bx, by);
    if (kind === 'd') { const z = (bx + by) % 3 === 0 ? 'r' : 'c'; for (const [i, j] of [[0, 0], [3, 0], [0, 3], [3, 3]]) zone(x + i, y + j, 3, 3, (i + j) % 6 === 3 && bx % 2 ? 'r' : z); }
    else if (kind !== 's') zone(x, y, 6, 6, kind);
  }
  // the services' blocks: a school and a park, a hospital and police, a fire station and a little green
  civic('school', 2, 0, 0, 0); civic('bigpark', 2, 0, 3, 0); civic('park', 2, 0, 5, 3); zone(...blk(2, 0).map((v, k) => v + [0, 3][k]), 6, 3, 'r');
  civic('hospital', 0, 2, 0, 0); civic('police', 0, 2, 3, 0); civic('fountain', 0, 2, 4, 1); zone(...blk(0, 2).map((v, k) => v + [0, 3][k]), 6, 3, 'r');
  civic('fire', 2, 4, 0, 0); civic('bigpark', 2, 4, 3, 0); zone(...blk(2, 4).map((v, k) => v + [0, 3][k]), 6, 3, 'c');
  for (const [i, j] of [[0, 0], [3, 0], [0, 3]]) civic('powerstation', BX, BY - 1, i + 1, j); // past the last street, beside the works
  civic('watertower', BX, BY - 2, 1, 2);
  city.fill();
  // the camera looks at the middle of town; the ship comes in to the nearest shore
  const mx = x0 + W / 2, my = y0 + H / 2; let shore = null, sd = Infinity;
  for (let y = 0; y < MAP.n; y += 2) for (let x = 0; x < MAP.n; x += 2) if (t[y][x] === 'w') { const d = Math.hypot(x - mx, y - my); if (d < sd) { sd = d; shore = [x, y]; } }
  return { townAt: toScreen(mx, my), townSize: (W + H) * TW / 2, near: shore ?? [mx + 20, my] };
}
//# sourceURL=slop-town/src/scene-demo.js
// From the pointer to the map: which tile is under a point on screen, and which tiles a drag covers. Plain functions
// of the ground and the drag, so they can be tested in node (test/render/input.test.mjs).
import { LH, TH, MAXL } from 'slop/config.js';
import { toTile, inBounds, tileAt, insidePoly } from 'slop/iso.js';

// Which tile holds the point (wx, wy) in world space. Raised ground sits higher on screen than its flat spot, so look
// along the column of tiles in front of the flat guess and take the frontmost one whose raised outline holds it.
export function cellAt(t, wx, wy) {
  const [a, b] = toTile(wx, wy), K = Math.ceil((MAXL * LH) / TH) + 1;
  let best = null;
  for (let k = 0; k <= K; k++) for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
    const x = a + k + i, y = b + k + j;
    if (inBounds(x, y) && (!best || x + y > best[0] + best[1]) && insidePoly(tileAt(t, x, y), wx, wy)) best = [x, y];
  }
  return best || [a, b];
}

// The tiles a drag from [x0, y0] to [x1, y1] covers: for a network (line: true) a line with one corner, the longer
// leg first; otherwise a rectangle of no more than max tiles, kept to the corner the drag started from.
export function selection([x0, y0], [x1, y1], { line = false, max = Infinity } = {}) {
  const out = [];
  if (line) {
    const sx = Math.sign(x1 - x0) || 1, sy = Math.sign(y1 - y0) || 1, wide = Math.abs(x1 - x0) >= Math.abs(y1 - y0);
    if (wide) { for (let x = x0; x !== x1 + sx; x += sx) out.push([x, y0]); for (let y = y0 + sy; y !== y1 + sy && y1 !== y0; y += sy) out.push([x1, y]); }
    else { for (let y = y0; y !== y1 + sy; y += sy) out.push([x0, y]); for (let x = x0 + sx; x !== x1 + sx && x1 !== x0; x += sx) out.push([x, y1]); }
    return out;
  }
  const xa = Math.min(x0, x1), ya = Math.min(y0, y1);
  let w = Math.abs(x1 - x0) + 1, h = Math.abs(y1 - y0) + 1; while (w * h > max) { if (w > h) w--; else h--; }
  const xs = x1 < x0 ? x0 - w + 1 : xa, ys = y1 < y0 ? y0 - h + 1 : ya;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) out.push([xs + i, ys + j]);
  return out;
}
//# sourceURL=slop-town/src/scene-input.js
// The flat layers drawn over the ground with Phaser graphics: the tile grid, the zones, the map views (land value,
// pollution, ...), the pipes, and the outline of what was clicked on. Each is a plain function of the town and a
// graphics object g, which it draws into and does not clear: so it can be tested in node with a graphics that only
// writes down what it was told (test/render/layers.test.mjs). The scene (main.js) says when to draw which.
import { COLORS, MAP } from 'slop/config.js';
import { toScreen, corner, lift, tileAt } from 'slop/iso.js';
import { view as viewOf, tint } from 'slop/overlay.js';

// a filled polygon, from [[x, y], ...]
export const poly = (g, pts, color, a = 1) => { g.fillStyle(color, a).beginPath().moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) g.lineTo(p[0], p[1]); g.closePath().fillPath(); };
// a footprint's outline on the ground, as screen points
export const outlineOf = (t, o) => [corner(t, o.x, o.y), corner(t, o.x + o.a, o.y), corner(t, o.x + o.a, o.y + o.b), corner(t, o.x, o.y + o.b)];

// tile lines that follow the ground
export function drawGrid(g, t) {
  g.lineStyle(1, 0xffffff, 0.14);
  for (let i = MAP.lo; i <= MAP.hi; i++) {
    const a = [], b = [];
    for (let j = MAP.lo; j <= MAP.hi; j++) { a.push(corner(t, i, j)); b.push(corner(t, j, i)); }
    g.strokePoints(a, false, false).strokePoints(b, false, false);
  }
}

// every zoned tile, washed in its zone's colour
export function drawZones(g, city, t) {
  for (const [k, z] of city.zones) { const [x, y] = k.split(',').map(Number); poly(g, tileAt(t, x, y, 0.96), COLORS[z], 0.35); }
}

// A map view (see overlay.js): every tile in its colour, civic buildings outlined (brightest those the view is about),
// and in the power view the lines. E: the economy. Nothing for the town view.
export function drawOverlay(g, key, city, t, E) {
  const v = viewOf(key); if (!v || v.k === 'town') return;
  for (let y = 0; y < MAP.n; y++) for (let x = 0; x < MAP.n; x++) { const col = tint(v, city, x, y); if (col) poly(g, tileAt(t, x, y, 1.02), col[0], col[1]); }
  for (const b of city.civics.values()) {
    const mine = v.cover === b.kind || E.utilities[b.kind]?.makes === v.k || (v.k === 'value' && E.decor[b.kind]) || (v.k === 'pollution' && E.utilities[b.kind]?.pollution);
    const q = outlineOf(t, b);
    if (mine) poly(g, q.map((p) => [p.x, p.y]), 0xffffff, b.works === false ? 0.25 : 0.9);
    g.lineStyle(mine ? 2.5 : 1, 0xffffff, mine ? 1 : 0.5).strokePoints(q, true);
  }
  if (v.k === 'power') for (const k of city.lines) { const [x, y] = k.split(',').map(Number); poly(g, tileAt(t, x, y, 0.5), 0xffffff, 0.95); }
}

// Pipes are underground: drawn only while laying them, or in the water view. Blue carries water, grey is dry.
export const PIPE = { wet: 0x3fd0ff, dry: 0x9aa0c4 };
export function drawPipes(g, city, t) {
  const mid = (x, y) => { const p = toScreen(x + 0.5, y + 0.5); p.y -= lift(t, x + 0.5, y + 0.5); return p; };
  for (const k of city.pipes) {
    const [x, y] = k.split(',').map(Number), a = mid(x, y), col = city.wet[y * city.n + x] ? PIPE.wet : PIPE.dry;
    for (const [dx, dy] of [[1, 0], [0, 1]]) if (city.pipes.has(`${x + dx},${y + dy}`)) { const b = mid(x + dx, y + dy); g.lineStyle(7, 0x151837, 0.9).lineBetween(a.x, a.y, b.x, b.y); g.lineStyle(4, col, 1).lineBetween(a.x, a.y, b.x, b.y); }
    g.fillStyle(0x151837, 0.9).fillCircle(a.x, a.y, 4.5); g.fillStyle(col, 1).fillCircle(a.x, a.y, 3);
  }
}
// whether the pipes show: in the water view, or with a tool that lays or feeds them in hand
export const pipesShown = (view, tool) => view === 'water' || tool === 'pipe' || tool === 'pump' || tool === 'watertower';

// The outline of what was clicked on (at: a tile, or null), and lines from it to the places its people have to do with
// (links: [[from, to], ...] in map tiles).
export function drawPin(g, city, t, at, links) {
  const px = ([x, y]) => { const q = toScreen(x, y); q.y -= lift(t, x, y); return q; };
  for (const [from, to] of links) { const a = px(from), b = px(to); g.lineStyle(4, 0x151837, 0.55).lineBetween(a.x, a.y, b.x, b.y); g.lineStyle(1.8, 0xffcf5a, 0.9).lineBetween(a.x, a.y, b.x, b.y); g.fillStyle(0x151837, 0.8).fillCircle(b.x, b.y, 5); g.fillStyle(0xffcf5a, 1).fillCircle(b.x, b.y, 3.2); }
  if (!at) return;
  const a = city.at(...at), o = a.civic || (a.lot?.state !== 'empty' && a.lot) || { x: at[0], y: at[1], a: 1, b: 1 };
  g.lineStyle(2.5, 0xffb238, 1).strokePoints(outlineOf(t, o), true);
}
//# sourceURL=slop-town/src/scene-layers.js
// What the things on the map look like, as textures: a lot's building (or its ruin, or rubble), a civic building, the
// signs over a building going without, and the face badge over a person. Each look is { key, job, make(scene, art) }:
// key names its texture, job is what to ask a painter for (see paint.js), make turns what was painted into the
// texture. Nothing here keeps any state of the scene's own; the scene (main.js) decides what stands where.
import { LH } from 'slop/config.js';
import { toScreen } from 'slop/iso.js';
import { lotSpec, buildingTexture, ruinTexture, rubbleTexture, buildingKey, ruinKey, rubbleKey, addTexture } from 'slop/buildings.js';
import { span } from 'slop/lots.js';
import { civicSpec, drawCivic } from 'slop/civic.js';
import { inTurn } from 'slop/art.js';
import { headingOf } from 'slop/ways.js';
import { drawFace, badgeKey } from 'slop/face.js';

// Sprites are drawn at twice their shown size, so zoomed out several texels land on one screen pixel and plain
// bilinear sampling skips most of them (jagged edges, shimmer). Mipmaps fix that, but WebGL 1 only makes them for
// power-of-two textures: so every canvas texture is padded up to one, and its frame kept at the real size.
// lean (see lean.js): Phaser keeps the canvas a texture came from as well as the graphics card's copy. shed(canvas)
// lets the canvas go once it has been handed over, for pictures nothing reads back: the ground, the surf, normal maps,
// lit windows. (A building's own picture is read, for its glow and its dotted outline, so it stays.) A shed picture
// cannot be put back if the browser drops the graphics context: main.js loads the page again then.
export function mipTextures(textures, lean = false) {
  const add = textures.addCanvas.bind(textures), pot = (n) => 2 ** Math.ceil(Math.log2(Math.max(1, n)));
  const shed = (c) => { if (c && c.width) c.width = c.height = 0; };
  // half(picture): a copy half the size, padded to a power of two, for the soft pictures where memory is short
  const half = (d) => { const o = document.createElement('canvas'); o.width = Math.max(1, pot(d.width) / 2); o.height = Math.max(1, pot(d.height) / 2); o.getContext('2d').drawImage(d, 0, 0, d.width / 2, d.height / 2); d.close?.(); return o; };
  if (lean) Object.assign(textures, { shed, half });
  const pad = (c, W, H) => { const o = document.createElement('canvas'); o.width = W; o.height = H; o.getContext('2d').drawImage(c, 0, 0); return o; };
  // Phaser makes power-of-two textures repeat, which with mipmaps bleeds one edge into the opposite one (a line
  // where two terrain pieces meet), so they are all set to clamp
  const CLAMP = 0x812f, make = textures.createCanvas.bind(textures);
  textures.createCanvas = (...a) => { const tex = make(...a); if (tex) { const re = tex.refresh.bind(tex); tex.refresh = () => { re(); tex.setWrap(CLAMP); return tex; }; tex.setWrap(CLAMP); } return tex; };
  // a picture from a painter (an ImageBitmap: see painters.js) is copied to a canvas, which Phaser needs, and let go
  const copy = (c, W, H) => { const o = pad(c, W, H); c.close?.(); return o; };
  const own = (c) => (typeof HTMLCanvasElement === 'undefined' || c instanceof HTMLCanvasElement ? c : copy(c, c.width, c.height));
  textures.addCanvas = (key, c, skip) => {
    const w = c.width, h = c.height, W = pot(w), H = pot(h), fits = W === w && H === h, fit = (d) => (fits ? own(d) : copy(d, W, H));
    const tex = add(key, fit(c), skip); if (!tex) return tex;
    if (!fits) tex.get().setSize(w, h, 0, 0);
    tex.setWrap(CLAMP);
    const data = tex.setDataSource.bind(tex); tex.setDataSource = (d) => { const c = lean ? half(d) : fit(d); data(c); tex.setWrap(CLAMP); if (lean) shed(c); }; // the normal map must match
    return tex;
  };
}

export function badgeOf(scene, pid, entry, age) {
  const key = badgeKey(scene.seedText, pid, entry, age); if (scene.textures.exists(key)) return key;
  return drawFace(scene, key, entry.look, pid, age);
}
// A car park's bays where a building stands on the map: each { u, w (map tiles), x, y (on screen, on the lot's
// raised ground), z (that ground's height, px), k (the heading a parked car faces), depth (just over the building's
// own, which holds the ground), ways (for each driveway, the points in map tiles from the bay to the lot's edge), n
// (the way out of the lot at its edge); and for a kerbside bay (see kit's verge) verge, fwd and in (the way it is
// driven into, from the bay back to the edge) }.
export const placeBays = (bays, o, hi, depth) => (bays ?? []).map((b) => {
  const cx = o.x + o.a / 2, cy = o.y + o.b / 2, u = cx + b.x, w = cy + b.y, q = toScreen(u, w), z = hi * LH + 1, map = (ws) => ws.map((pts) => pts.map(([x, y]) => [cx + x, cy + y]));
  return { u, w, x: q.x, y: q.y - z, z, k: headingOf(b.d), depth: depth + 2e-6, ways: map(b.ways ?? []), n: b.n ?? [0, 1], ...(b.verge ? { verge: true, fwd: true, in: map(b.in ?? []) } : {}) };
});
// A civic building's texture, made once per look (from art, its pictures, if a painter has made them). Returns { key, foot }.
const civicFeet = new Map();
export function civicTexture(scene, spec, art) {
  const key = 'civ:' + JSON.stringify(spec);
  if (!scene.textures.exists(key) || !civicFeet.has(key)) { const b = art ?? drawCivic(spec); addTexture(scene, key, b); civicFeet.set(key, { foot: b.foot, cast: b.cast ?? [], bays: b.bays ?? [] }); }
  return { key, ...civicFeet.get(key) };
}
// A lot's texture as it stands (a site and a building look the same; abandoned and fallen ones have their own). { key, foot, lights }
export function lotTexture(scene, L) { return lotLook(L).make(scene); }
// What a lot's or a civic building's texture is made from: { key, job, make(scene, art) }. job is what to ask a
// painter for (see paint.js); make(scene, art) turns what it painted into the texture, or paints it here without art.
export function lotLook(L) {
  if (L.state === 'rubble') return { key: rubbleKey(L.a, L.b, L.seed), job: ['rubble', L.a, L.b, L.seed], make: (s, art) => rubbleTexture(s, L.a, L.b, L.seed, art) };
  const spec = lotSpec({ ...L, theme: 'mixed' });
  return L.state === 'abandoned' ? { key: ruinKey(spec), job: ['ruin', spec], make: (s, art) => ruinTexture(s, spec, art) }
    : { key: buildingKey(spec), job: ['building', spec], make: (s, art) => buildingTexture(s, spec, art) };
}
export const civicLookJob = (spec) => ({ key: 'civ:' + JSON.stringify(spec), job: ['civic', spec], make: (s, art) => civicTexture(s, spec, art) });
// Paints the looks a list of them needs that the texture cache has not got, each once (all at once, by painters),
// and turns each into its texture; use(i) is told of each in order once its texture is there, and its answer yielded.
export function* lookUp(scene, looks, paint, use) {
  const asked = new Set(), jobs = looks.map((k) => { if (scene.textures.exists(k.key) || asked.has(k.key)) return null; asked.add(k.key); return k.job; });
  yield* inTurn(paint, jobs, (art, i) => { if (art) looks[i].make(scene, art); return use(i); });
}
// what a lot's building looks like and what the streets are: when it changes, it is drawn again
export const lotSig = (L) => `${L.state}|${L.kind}|${L.value}`, netSig = (c) => `${[...c.roads].join(';')}|${[...c.lines].join(';')}`;
// a civic building's look where it stands: turned, and dropped to the lowest corner of its ground
export const civicLook = (terrain, c) => { const [lo, hi] = span(terrain, c.x, c.y, c.a, c.b); return { spec: civicSpec(c.kind, c.seed, { turn: c.a !== c.b ? c.turn : undefined, drop: (hi - lo) * LH }), hi }; };
// The little signs that float over a building going without something: a bolt (power), a drop (water), a road.
export function makeMarks(scene) {
  const draw = { power: (x) => { x.fillStyle = '#ffd84a'; x.beginPath(); x.moveTo(26, 8); x.lineTo(14, 26); x.lineTo(22, 26); x.lineTo(18, 40); x.lineTo(34, 20); x.lineTo(25, 20); x.closePath(); x.fill(); },
    water: (x) => { x.fillStyle = '#3fd0ff'; x.beginPath(); x.moveTo(24, 8); x.bezierCurveTo(36, 24, 36, 40, 24, 40); x.bezierCurveTo(12, 40, 12, 24, 24, 8); x.fill(); },
    road: (x) => { x.fillStyle = '#c9cde0'; x.beginPath(); x.moveTo(18, 10); x.lineTo(30, 10); x.lineTo(36, 40); x.lineTo(12, 40); x.closePath(); x.fill(); x.fillStyle = '#2b2f4f'; for (const y of [14, 23, 32]) x.fillRect(23, y, 2, 5); } };
  for (const [k, f] of Object.entries(draw)) {
    const c = document.createElement('canvas'); c.width = c.height = 48; const x = c.getContext('2d');
    x.fillStyle = 'rgba(21,24,55,.9)'; x.beginPath(); x.arc(24, 24, 23, 0, 7); x.fill(); x.strokeStyle = '#ff4d5e'; x.lineWidth = 3; x.beginPath(); x.arc(24, 24, 21.5, 0, 7); x.stroke(); f(x);
    scene.textures.addCanvas('mark-' + k, c);
  }
}
//# sourceURL=slop-town/src/scene-looks.js
// The game's test of itself, run in a real browser by the smoke test (the page opened with ?test=1, then
// window.__slop.selfTest()): a tiny town is laid out with the same calls the mouse makes, time is run on, and the
// picture is checked against the town. Returns { ok, steps: [{ name, ok, detail }] }.
//
// Only what needs the whole game wired together belongs here: the scene, the panels and the town at once. A rule of
// the town by itself is tested in node (test/systems), a piece of drawing by itself in test/render. See
// docs/dev/testing.md.
import { span } from 'slop/lots.js';

const $ = (id) => document.getElementById(id);

export async function selfTest(scene, { E, hud, ui, debug }) {
  const steps = [], step = (name, ok, detail = '') => { steps.push({ name, ok: !!ok, detail: String(detail) }); return ok; };
  try {
    const c = scene.city, t = scene.terrain, n = c.n;
    step('a town was founded on the map', c && c.coins === E.start.coins.normal && c.lots.size === 0, `coins ${c.coins}`);
    { // the advisor: a face, and the first thing a new mayor is told
      const first = $('notes-list').querySelector('li.say');
      step('the advisor greets a new mayor with the first step: a road', !!$('notes-toggle').querySelector('.face svg') && c.alerts()[0]?.code === 'start-road' && /Welcome, Mayor/.test(first?.textContent ?? '') && first.classList.contains('nudge'), first?.textContent);
    }
    // the flattest dry 14 x 10 patch, beside water if there is one
    let best = null;
    for (let y0 = 3; y0 < n - 13; y0++) for (let x0 = 3; x0 < n - 17; x0++) {
      let bad = 0; for (let y = y0; y < y0 + 10 && !bad; y++) for (let x = x0; x < x0 + 14; x++) if (t[y][x] === 'w') { bad = 1; break; }
      if (bad) continue; const [lo, hi] = span(t, x0, y0, 14, 10); if (hi - lo > 1) continue;
      const score = Math.hypot(x0 - n / 2, y0 - n / 2); if (!best || score < best.score) best = { x0, y0, score };
    }
    if (!step('there is flat land to build on', best)) return { ok: false, steps };
    const { x0, y0 } = best, rect = (x, y, w, h) => { const o = []; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) o.push([x0 + x + i, y0 + y + j]); return o; };
    const act = (tool, tiles) => { scene.tool = tool; const before = c.coins, r = c.apply(tool, tiles, {}); scene.afterEdit(); return { ...r, paid: before - c.coins }; };
    const road = act('road', rect(0, 4, 14, 1));
    step('a road is laid and paid for', road.done && road.paid === road.cost && road.cost > 0 && c.roads.size === 14, `${road.cost} coins`);
    step('and the advisor moves on to the next step: zoning', c.alerts()[0]?.code === 'start-zone' && /beside the road/.test($('notes-list').querySelector('li.say')?.textContent ?? ''), $('notes-list').querySelector('li.say')?.textContent);
    step('zoning costs a permit a tile', act('r', rect(0, 1, 6, 3)).paid >= 18 * E.zoning.permit_per_tile.r && act('c', rect(6, 1, 3, 3)).done && act('i', rect(0, 5, 6, 3)).done, `${c.zones.size} tiles zoned`);
    act('power', rect(2, 1, 1, 3));
    act('power', rect(11, 1, 1, 3)); act('c', rect(10, 1, 2, 3)); // (zones and power lines over each other: see test/systems)
    act('r', rect(12, 1, 2, 3)); act('power', rect(1, 2, 5, 1));
    step('a power station and a water tower go up', act('powerstation', [[x0 + 12, y0 + 8]]).done && act('watertower', [[x0 + 9, y0 + 6]]).done && act('pipe', rect(0, 4, 14, 1)).done && act('pipe', rect(9, 5, 1, 1)).done, `${c.civics.size} civic buildings`);
    step('they are drawn', scene.civs.size === c.civics.size && scene.net.tiles.size >= 14);
    scene.pick(null);
    let waited = 0;
    while (waited < 24 * c.tpw && ![...c.lots.values()].some((L) => L.state === 'building')) { c.tick(); waited++; }
    hud.sync(); scene.afterTick(); scene.syncLots();
    const going = [...c.lots.values()].filter((L) => L.state === 'building'), site = [...scene.sites.sites.values()][0];
    step('lots being built are marked as building sites', going.length > 0 && scene.sites.size === going.length && going.every((L) => scene.sites.has(L.key)), `${going.length} sites after ${(waited / c.tpw).toFixed(2)} weeks`);
    step('each site has a hammer and a progress bar that is part way', !!site && site.hammers.length > 0 && site.shown > 0 && site.shown < 1, site && `${Math.round(site.shown * 100)}% done`);
    if (site) {
      scene.sites.update(scene.sim, 0.1, true); scene.cameras.main.centerOn(site.x, site.y); scene.cameras.main.preRender(); scene.sites.update(scene.sim, 0.1, true);
      step('what is still to be built shows faintly, inside a dotted outline', site.ghost?.visible && site.dots?.visible && site.ghost.alpha < 0.5 && site.dots.texture.key.startsWith('dots:'), `${Math.round(site.shown * 100)}% risen`);
      scene.sites.burst(site, true);
    }
    step('a finished site gives off dust', scene.sites.puffs.length > 5, `${scene.sites.puffs.length} puffs`);
    c.advance((40 * c.tpw - waited) / c.tpw); hud.sync(); scene.afterTick(); scene.syncLots();
    const built = [...c.lots.values()].filter((L) => L.state === 'built').length;
    step('after a year people have moved in', c.stats.residents > 20 && built > 3, `${Math.round(c.stats.residents)} residents, ${built} buildings`);
    { // the streets: everybody on them is somebody out at this hour (at the busiest hour of the day, all of them shown), in the dead of night nobody
      const net = scene.net, size = (h) => { const o = c.folk.moving(h, 2); return o.cars.length + o.foot.length; }, busy = [7, 7.5, 8, 8.5, 9, 12.5, 17, 17.5].reduce((a, h) => (size(h) > size(a) ? h : a));
      const at = (hour) => { net.clearTraffic(); net.streets({ hour, day: 2 }, { share: 1 }); return net.movers; }, rush = at(busy).slice(), out = c.folk.moving(busy, 2), night = at(3).length; at(busy); // (clearing the streets sends everybody home: put the busy hour back before asking who is out)
      step(`everybody on the streets is somebody on their way, as many as are out at the hour (${busy}h)`, rush.length > 0 && rush.every((m) => m.trip && c.folk.person(m.trip.pid) && c.folk.out.has(m.trip.pid)) && rush.filter((m) => m.kind === 'car').length <= out.cars.length && night <= Math.max(2, rush.length / 4), `${rush.filter((m) => m.kind === 'car').length} cars of ${out.cars.length} driving, ${rush.filter((m) => m.kind === 'folk').length} walking; ${night} night owls out at 3 in the morning`);
      const lots = [...net.lots.values()], parked = lots.flatMap((q) => q.who.filter((p) => p !== null)), road = new Set(net.movers.filter((m) => m.kind === 'car' && !m.dock).map((m) => m.trip.pid));
      step('parked cars stand in the car parks, one to a bay, and none is on the road as well', lots.every((q) => q.who.length === q.bays.length) && new Set(parked).size === parked.length && parked.every((p) => !road.has(p) && c.folk.commute(p)?.mode === 'car'), `${parked.length} parked in ${lots.length} car parks`);
      const kerb = lots.flatMap((q) => q.bays.filter((b, i) => b.verge && q.who[i] !== null));
      step('cars parked at the kerb of a lot stand beside a straight stretch of street', kerb.every((b) => net.usable(b)), `${kerb.length} at the kerb, of ${lots.reduce((s, q) => s + q.bays.filter((b) => b.verge && net.usable(b)).length, 0)} kerbside bays in use`);
    }
    step('every building has its picture', [...c.lots.values()].filter((L) => L.state !== 'empty').every((L) => scene.builds.get(L.key)?.img.active), `${scene.builds.size} pictures`);
    { // the budget, by the month and by the year
      const bud = $('budget'), net = () => { const t = bud.querySelector('.sum td:last-child').textContent; return parseFloat(t.replace(/[^0-9.]/g, '')) * (/[−-]/.test(t) ? -1 : 1); };
      bud.hidden = false; bud.querySelector('[data-per="month"]')?.click(); ui.openBudget(); const month = net(), head = bud.querySelector('h3:nth-of-type(3)')?.textContent; bud.querySelector('[data-per="year"]').click();
      const year = net(); step('the budget shows a month or a year', /month/i.test(head) && /year/i.test(bud.textContent) && Math.abs(year - month * 10) <= 10 && Math.abs(month) > 0, `${month} a month, ${year} a year`);
      bud.querySelector('[data-per="month"]').click(); bud.hidden = true;
    }
    { // the graphs: nine tabs, and a line on each once the town has a couple of months behind it
      const g = ui.graphs, win = $('trends'); g.show();
      const names = [...win.querySelectorAll('[role="tab"]')], months = c.trends.length; let drawn = 0;
      for (const t of names) { t.click(); if (months < 2 ? win.querySelector('.empty') : win.querySelectorAll('.chart path.ln').length) drawn++; }
      g.hide(); step('the graphs open, with a tab for each subject', names.length === 9 && drawn === 9 && win.hidden, `${names.length} tabs, ${months} months written down`);
    }
    { // the people: households in every home, jobs for those who work, and a window that leads from one to the next
      const F = c.folk, home = [...c.lots.values()].find((L) => L.zone === 'r' && L.state === 'built' && F.households(L).length), hh = home && F.households(home)[0], win = $('details');
      if (step('every home has households, and people have jobs to go to', hh && hh.members.length > 0 && F.job.size > 0, `${F.job.size} in work; ${F.stats.cars} drive, ${F.stats.walk} walk`)) {
        scene.inspect(home.x, home.y); const opened = !win.hidden && win.querySelectorAll('[data-go^="hh:"]').length > 0; win.querySelector('[data-go^="hh:"]')?.click();
        const family = win.querySelectorAll('.rows li').length === hh.members.length; win.querySelector('.rows [data-go^="p:"]')?.click(); const story = win.querySelectorAll('.story').length >= 2;
        ui.details.open(`p:${[...F.job.keys()][0]}`); const who = win.querySelector('h2')?.textContent; win.querySelector('dl [data-go]')?.click(); const staff = win.querySelectorAll('.rows [data-go^="p:"]').length > 0 && scene.links.length > 0;
        scene.dropAll(); step('a click on a home opens its households, their people and where each works, linked to one another', opened && family && story && staff && win.hidden && scene.links.length === 0, who);
        scene.lit = scene.builds.get(home.key).img; scene.glow(scene.lit); step('what the pointer is on lights up', scene.halo.visible && scene.halo.texture.key.startsWith('halo:')); scene.lit = null; scene.glow(null);
      }
    }
    { // the people, closer: no more households than a home has dwellings, how each feels and why, the one shown picked out
      const F = c.folk, win = $('details');
      const now = scene.clock(), pid = [...F.job.keys()].find((id) => F.status(id, now.hour, now.day)?.at) ?? [...F.job.keys()][0], f = F.feelings(pid); ui.details.open(`p:${pid}`);
      const said = win.querySelector('.feel') && win.querySelectorAll('.feel li').length === f.good.length + f.bad.length;
      step('a person says how they feel, and why', said && f.good.length + f.bad.length > 0, `${f.word}: ${[...f.good, ...f.bad].slice(0, 2).join('; ')}`);
      scene.focusT = 0; scene.follow(0.016, 0);
      step('the person shown is picked out on the map, with their face portrait in the window and over them', scene.focus === pid && !!win.querySelector('.portrait svg.face') && scene.badge.visible && scene.badge.texture.key.startsWith('badge:') && scene.halo2.visible, scene.focusOn?.texture?.key?.slice(0, 24));
      ui.details.close(); scene.follow(0.016, 0); step('and let go when the window closes', scene.focus === null && !scene.badge.visible);
    }
    { // nothing is see-through until something is pointed at: then what stands in front of it fades, and fills in again after
      const look = (aim, view = 'town') => { scene.aim = aim; scene.view = view; scene.xrayN = 3; scene.xray(1); scene.view = 'town'; return [...(scene.faded?.keys() ?? [])]; };
      const none = look(null).length === 0; let found = null, front = [];
      for (const L of [...c.lots.values()].filter((v) => v.state === 'built')) { const img = scene.builds.get(L.key)?.img; if (!img) continue; front = look({ img }); if (front.length) { found = img; break; } }
      const see = !!found && found.alpha === 1 && front.every((img) => img.alpha < 0.5 && img.depth > found.depth), inView = !!found && look({ img: found }, 'value').length === 0, back = look(null).length === 0 && front.every((img) => img.alpha === 1);
      step('nothing is see-through until a building is pointed at: then what stands in front of it fades, and fills in again after', none && see && inView && back, `${front.length} faded`);
    }
    { // the debug readout, from the settings
      const box = $('opt-debug'), was = box.checked; box.checked = true; box.dispatchEvent(new Event('change')); debug.frame(16.7, 2); debug.paint(1e9, () => scene.stats()); // (a frame's numbers, in case the browser draws none while it is tested in the background)
      const rows = [...$('debug').querySelectorAll('th')].map((t) => t.textContent);
      step('the debug readout opens from the settings, with frame rate, frame time and memory', !$('debug').hidden && ['FPS', 'Frame', 'Memory'].every((r) => rows.includes(r)), rows.join(', '));
      box.checked = was; box.dispatchEvent(new Event('change')); step('the opening spotlight is gone once the game has begun', $('gobo').classList.contains('off'));
    }
    { // the map views come in groups: a group's button opens its own views, with a way back
      const strip = $('views'), names = () => [...strip.querySelectorAll('button')].map((b) => b.getAttribute('aria-label')); const top = names();
      strip.querySelector('[data-g="services"]').click(); const inside = names(), shown = scene.view; strip.querySelector('[data-back]').click();
      step('the map views are grouped, and a group opens its own', top.length === 5 && top[0] === 'Town' && inside.length === 5 && inside.includes('Fire') && shown === 'edu' && names().length === 5, `${top.join(', ')} · ${inside.slice(1).join(', ')}`); ui.setView('town');
    }
    for (const v of ['value', 'pollution', 'crime', 'power', 'water', 'mood', 'traffic']) { ui.setView(v); if (!step(`the ${v} view is drawn`, scene.view === v && !$('legend').hidden && scene.overGfx.commandBuffer?.length !== 0)) break; }
    ui.setView('town');
    scene.inspect(x0 + 1, y0 + 1); step('the inspector says what is on a tile', !$('inspect').hidden && $('inspect').textContent.length > 20, $('inspect').querySelector('h3')?.textContent);
    { // with nothing in hand the pointer looks; a click keeps the card; Esc lets go of everything
      const card = $('inspect'), kept = card.classList.contains('kept'); scene.inspect(x0 + 1, y0 + 1); ui.peek(x0 + 2, y0 + 1);
      const looks = !card.hidden && !card.classList.contains('kept') && !!card.querySelector('.tip'); scene.inspect(x0 + 1, y0 + 1); scene.pick('road');
      const holds = /Road/.test($('hand').textContent) && card.hidden; scene.drag = { from: [x0, y0], to: [x0 + 2, y0] }; scene.dropAll();
      step('pointing at a tile shows what is there, and Esc puts everything down', kept && looks && holds && !scene.tool && !scene.drag && $('hand').hidden, $('inspect').querySelector('h3')?.textContent); ui.peek();
    }
    { // a fire: flames on the building and a warning that says where, until it is out
      const L = [...c.lots.values()].find((l) => l.state === 'built');
      c.ignite(L); L.fire.fate = 'saved'; scene.afterTick(); const f = scene.fires.fires.get(L.key), told = c.alerts()[0];
      step('a building on fire burns on the map, and the town is told where', !!f && f.flames.length > 3 && told.code === 'fire' && told.at?.length === 2 && /on fire/.test($('notes-list').textContent), `${f?.flames.length} flames on a ${L.kind}`);
      c.burn(E.fire.put_out_weeks); scene.afterTick();
      step('when the fire is out the building stands and the warning goes', !L.fire && L.state === 'built' && f.done && f.saved && !/on fire/.test($('notes-list').textContent)); scene.fires.clear(); scene.pops.clear();
    }
    { // an abandoned building and a refund float over the spot, and are not the advisor's business
      const before = $('notes-count').textContent, n = scene.pops.list.length;
      c.events.push({ type: 'abandoned', text: 'tax', x: x0 + 1, y: y0 + 1, week: c.week }, { type: 'refund', text: 'home', n: 1, coins: 4, x: x0 + 2, y: y0 + 1, week: c.week }); ui.refresh();
      step('abandoned and refunded show over the spot, not in the advisor\'s list', scene.pops.list.length === n + 2 && $('notes-count').textContent === before, `${scene.pops.list.map((q) => q.t.text).slice(-2).join(', ')}`); scene.pops.clear();
    }
    { // what the advisor has to say: a list that scrolls five at a time, can be dismissed and folded away
      for (let i = 0; i < 7; i++) c.events.push({ type: 'fire', text: 'home', week: c.week }); // enough happenings to fill the list
      ui.refresh(); const list = $('notes-list'), rows = () => list.children.length, first = rows();
      step('the advisor lists what needs attention and what happened', first >= 7 && $('notes-count').textContent === String(first) && !$('alerts').hidden, `${first} showing`);
      const room = list.getBoundingClientRect().height; step('five show at a time, the rest scroll', room > 0 && room <= 5 * 50 && list.scrollHeight > list.clientHeight, `${Math.round(room)}px for ${rows()}`);
      list.querySelector('.x')?.click(); step('a line of advice can be dismissed', rows() === first - 1 && $('notes-count').textContent === String(first - 1));
      $('notes-toggle').click(); const hidden = getComputedStyle(list).display === 'none' && $('notes-toggle').getAttribute('aria-expanded') === 'false'; $('notes-toggle').click();
      step('the list folds away and opens again', hidden && getComputedStyle(list).display !== 'none');
    }
    for (const z of 'rci') c.setTax(z, 20); c.advance(60); hud.sync(); scene.afterTick(); scene.syncLots();
    const gone = [...c.lots.values()].filter((L) => L.state === 'abandoned' || L.state === 'rubble');
    step('at 20% tax buildings are abandoned, and shown derelict', gone.length > 0 && gone.every((L) => /^(ruin|rubble):/.test(scene.builds.get(L.key)?.img.texture.key)), `${gone.length} derelict`);
    { // a power line is never in the way: a park goes up over one (and its cost comes back), and a line may run along a street
      const back = c.refunded, laid = act('power', rect(1, 9, 3, 1)), park = act('park', [[x0 + 2, y0 + 9]]), under = c.lines.has(`${x0 + 2},${y0 + 9}`);
      const along = act('power', rect(6, 4, 3, 1)), both = [6, 7, 8].every((i) => c.lines.has(`${x0 + i},${y0 + 4}`) && c.roads.has(`${x0 + i},${y0 + 4}`));
      step('a power line is never in the way: a park goes up over one, and a line runs along a street on roadside poles', laid.done && park.done && !under && c.refunded - back === E.networks.power.build * E.networks.power.refund_when_built_over && along.done && both && scene.textures.getTextureKeys().some((k) => k.startsWith('power:') && k.includes('"side"')), park.why || along.why || `${c.refunded - back} coins back`);
    }
    { // a bridge: a road carried over water, at its own price
      let at = null; const wet = (x, y) => t[y]?.[x] === 'w', dry = (x, y) => t[y]?.[x] && !wet(x, y) && !c.at(x, y).lot && !c.at(x, y).civic;
      find: for (let y = 2; y < n - 2; y++) for (let x = 2; x < n - 4; x++) if (dry(x, y) && wet(x + 1, y) && wet(x + 2, y)) { at = [x, y]; break find; }
      const tiles = at ? [[at[0], at[1]], [at[0] + 1, at[1]], [at[0] + 2, at[1]]] : [], r = at ? act('road', tiles) : {}, N = E.networks.road;
      const drawn = scene.textures.getTextureKeys().some((k) => k.startsWith('road:') && k.includes('"bridge":true')), pipe = at ? act('pipe', [tiles[1]]).done : false;
      step('a road over water is a bridge, at a bridge\'s price, and a pipe may follow it across', !!at && r.done && r.spans === 2 && r.cost >= 2 * N.bridge.build + N.build && c.bridges.size === 2 && drawn && pipe, at ? `${r.cost} coins for 3 tiles at ${at}` : 'no shore found');
      if (at) { act('demolish', tiles); step('and comes down with what hung on it', c.bridges.size === 0 && !c.pipes.has(tiles[1].join(',')) && !tiles.some((q) => c.roads.has(q.join(','))), `${c.roads.size} road tiles left`); }
    }
    const dem = act('demolish', rect(0, 0, 14, 10));
    step('demolishing clears it all', dem.done && c.lots.size === 0 && c.roads.size === 0 && c.civics.size === 0 && scene.builds.size === 0 && scene.civs.size === 0 && scene.sites.size === 0, `${dem.cost} coins`);
    scene.traffic(); step('the streets empty with the town', scene.net.movers.length === 0);
  } catch (err) { step('no errors', false, err?.stack || err); }
  return { ok: steps.every((s) => s.ok), steps };
}
//# sourceURL=slop-town/src/scene-selftest.js
// Now and then, out on the sea (big water that runs off the map's edge, not a lake, pond or river): a cargo ship
// sails in from one edge of the map and round the coast to another, leaving a wake; a pod of dolphins leaps past; or
// a whale surfaces, blows and dives with its tail up. One at a time, about as often as an aircraft goes over.
// Each is a little 3D model like the aircraft (see air.js); the dolphins and whale are drawn cut off at the water line
// for every frame of their leap or dive, so they rise out of the sea and sink back into it.
import { MAP } from 'slop/config.js';
import { rng, toScreen, edge } from 'slop/iso.js';
import { part, loft, plate, mirror, shift, drawModel } from 'slop/air.js';

const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const add = (scene, key, c) => { if (!scene.textures.exists(key)) scene.textures.addCanvas(key, c); };
const NAVY = '#2b2f63', WHITE = '#f4f1ff', ORANGE = '#ff8a3d', GLASS = '#7fd6ff';
const BOXES = ['#ff6b5e', '#3fb6ff', '#46d39a', '#ffc94a', '#ff8a3d', '#a98bff', '#f4f1ff'];

// a straight-sided solid: outline pts (x, y) from z0 up to z1, its deck (top) in its own colour
function prism(pts, z0, z1, col, top = col, layer = 0) {
  const A = pts.map(([x, y]) => [x, y, z1]), B = pts.map(([x, y]) => [x, y, z0]), faces = [{ P: A, col: top }, { P: B, col }];
  for (let i = 0; i < pts.length; i++) faces.push({ P: [A[i], A[(i + 1) % pts.length], B[(i + 1) % pts.length], B[i]], col });
  return part(faces, { layer });
}
// layer: what is drawn over what, whatever the depth sort says (a hull is one big part whose centre sits among the boxes on it)
const box = (x0, x1, y0, y1, z0, z1, col, top, layer = 1) => prism([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1, col, top, layer);

// model units: x forward, y right, z up, the water at z = 0
function ship() {
  const hull = [[-1.1, -0.2], [0.7, -0.21], [1.05, -0.08], [1.15, 0], [1.05, 0.08], [0.7, 0.21], [-1.1, 0.2]];
  const parts = [prism(hull, 0, 0.05, '#d9534f'), prism(hull, 0.05, 0.17, NAVY, '#5a6396'),
    box(-1.02, -0.72, -0.18, 0.18, 0.17, 0.46, WHITE), box(-0.725, -0.705, -0.16, 0.16, 0.38, 0.43, GLASS, undefined, 2), // bridge, its windows
    box(-0.98, -0.84, -0.06, 0.06, 0.46, 0.6, ORANGE), box(-0.98, -0.84, -0.06, 0.06, 0.6, 0.63, NAVY, undefined, 2)]; // funnel
  let n = 0;
  for (let i = 0; i < 5; i++) for (const [y0, y1] of [[-0.17, -0.005], [0.005, 0.17]]) { // containers, two stacks a bay
    const x0 = -0.62 + i * 0.3, w = i === 4 ? 0.7 : 1, tiers = 1 + ((i * 3 + (y0 > 0)) % 3 > 0);
    for (let t = 0; t < tiers; t++) parts.push(box(x0, x0 + 0.27, y0 * w, y1 * w, 0.17 + t * 0.08, 0.245 + t * 0.08, BOXES[(n++ * 5 + i) % BOXES.length]));
  }
  return parts;
}
// belly paler than the back: j runs round the body from the right side, up over the back and under
const shade = (back, belly) => (i, j) => (j < 0 ? back : j >= 7 && j <= 11 ? belly : back);
function dolphin() {
  const parts = [loft([[-0.5, 0.02, 0.02, 0.01], [-0.35, 0.055, 0.065, 0.01], [-0.05, 0.1, 0.115, 0.02], [0.22, 0.085, 0.1, 0.01], [0.36, 0.04, 0.045, -0.01], [0.5, 0.015, 0.015, -0.02]], shade('#5b72b8', '#cfd8f2')),
    plate([[0.02, 0.1], [-0.12, 0.26], [-0.17, 0.25], [-0.2, 0.1]], 'xz', 0, 0.02, '#4a5fa3'), // dorsal fin
    plate([[-0.46, 0.02], [-0.6, 0.16], [-0.64, 0.13], [-0.58, 0], [-0.64, -0.13], [-0.6, -0.16], [-0.46, -0.02]], 'xy', 0.01, 0.018, '#4a5fa3')]; // flukes
  for (const sd of [1, -1]) parts.push(plate((sd > 0 ? (p) => p : mirror)([[0.15, 0.08], [0.02, 0.2], [-0.02, 0.19], [0.05, 0.08]]), 'xy', -0.05, 0.015, '#4a5fa3'));
  return parts;
}
function whale() {
  const parts = [loft([[-0.52, 0.03, 0.025, 0.02], [-0.35, 0.07, 0.06, 0.01], [-0.05, 0.15, 0.12, 0], [0.28, 0.15, 0.12, 0], [0.45, 0.1, 0.085, -0.01], [0.53, 0.03, 0.03, -0.03]], shade('#3c4378', '#9aa6d6'), 14),
    plate([[-0.18, 0.1], [-0.25, 0.16], [-0.3, 0.15], [-0.33, 0.08]], 'xz', 0, 0.03, '#323866'), // a little hump of a fin
    plate([[-0.48, 0.02], [-0.66, 0.3], [-0.74, 0.26], [-0.66, 0.02], [-0.66, -0.02], [-0.74, -0.26], [-0.66, -0.3], [-0.48, -0.02]], 'xy', 0.02, 0.025, '#323866')]; // flukes
  for (const sd of [1, -1]) parts.push(plate((sd > 0 ? (p) => p : mirror)([[0.22, 0.13], [0.02, 0.36], [-0.05, 0.34], [0.1, 0.13]]), 'xy', -0.08, 0.02, '#323866'));
  return parts;
}

// size: tiles per model unit; frames: how a leap (dolphin) or a surfacing (whale) goes, as [lift, pitch] over its
// course, eased between. The ship sails in 16 headings; the dolphins and whale swim straight, along one of 8.
const ease = (t) => t * t * (3 - 2 * t);
const keyed = (keys, s) => { let i = 0; while (i + 2 < keys.length && keys[i + 1][0] <= s) i++; const [a, b] = [keys[i], keys[i + 1]], t = ease(Math.min(1, Math.max(0, (s - a[0]) / (b[0] - a[0])))); return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
export const SEA = {
  ship: { name: 'cargo ship', model: ship, size: 1.2, dirs: 16, frames: 1, speed: 1 },
  dolphin: { name: 'dolphin', model: dolphin, size: 0.7, dirs: 8, frames: 12, leap: 1, gap: 0.7, leaps: 4, speed: 1.5,
    pose: (s) => [-0.26 + 0.7 * Math.sin(Math.PI * s), (0.5 - s) * 1.9] },
  whale: { name: 'whale', model: whale, size: 1.5, dirs: 8, frames: 24, time: 12, speed: 0.22, blow: [0.24, 0.44],
    pose: (s) => keyed([[0, -0.32, 0.12], [0.22, -0.085, 0.02], [0.5, -0.08, -0.06], [0.64, -0.13, -0.45], [0.78, -0.2, -1.15], [0.9, -0.42, -1.4], [1, -0.95, -1.45]], s) },
};
export const SEA_FEET = {};
// draws a sea creature or ship at heading k and frame f (the step of its leap or dive)
export function drawSea(kind, k, f = 0) {
  const o = SEA[kind], [lift, pitch] = o.pose ? o.pose(f / (o.frames - 1)) : [0, 0];
  return drawModel(o.model(), k * Math.PI * 2 / o.dirs, o.size, false, { lift, pitch, wet: !!o.pose });
}
// textures: ship<k>, dolphin<k>f<f>, whale<k>f<f>
export function makeSeaArt(scene) {
  for (const [kind, o] of Object.entries(SEA)) for (let k = 0; k < o.dirs; k++) for (let f = 0; f < o.frames; f++) {
    const b = drawSea(kind, k, f), key = `${kind}${k}f${f}`; SEA_FEET[key] = b.foot; add(scene, key, b.canvas);
  }
}
// where the whale's blowhole is, in game px from its middle, at step s of its dive
export function blowhole(k, s) {
  const o = SEA.whale, [lift, pitch] = o.pose(s), [x, z] = [0.3, 0.12], a = k * Math.PI / 4;
  const X = (x * Math.cos(pitch) - z * Math.sin(pitch)) * o.size, Z = (x * Math.sin(pitch) + z * Math.cos(pitch) + lift) * o.size, u = X * Math.cos(a), v = X * Math.sin(a);
  return [(u - v) * 32, (u + v) * 16 - Z * 26];
}

// Foam, drawn each frame into a Graphics (or the catalog page's stand-in): rings spreading where something broke the
// surface, the ship's wake (a V of two lines that spread and fade behind it) and the whale's spout.
export function drawFoam(g, sea, now) {
  for (const r of sea.rings) {
    const k = (now - r.t) / r.life; if (k < 0 || k >= 1) continue;
    const p = toScreen(r.u, r.v), R = (r.r + k * r.grow) * 32;
    g.lineStyle(2.2 * (1 - k) + 0.6, 0xe8f6ff, 0.75 * (1 - k)); g.strokeEllipse(p.x, p.y, R * 2, R);
  }
  for (const side of [1, -1]) for (let i = 1; i < sea.wake.length; i++) {
    const a = sea.wake[i - 1], b = sea.wake[i], k = (now - b.t) / 6; if (k >= 1) continue;
    const at = (w, kk) => { const spread = side * (0.12 + kk * 1.1); return toScreen(w.u - w.dv * spread, w.v + w.du * spread); };
    const pa = at(a, (now - a.t) / 6), pb = at(b, k);
    g.lineStyle(1.2 + k * 3, 0xe8f6ff, 0.6 * (1 - k) ** 1.6 * (sea.fade ? edge(pb.x, pb.y, 0.5) : 1)); g.beginPath(); g.moveTo(pa.x, pa.y); g.lineTo(pb.x, pb.y); g.strokePath();
  }
  for (const d of sea.spray) {
    const k = (now - d.t) / d.life; if (k < 0 || k >= 1) continue;
    const t = now - d.t; g.fillStyle(0xffffff, 0.8 * (1 - k)); g.fillCircle(d.x + d.vx * t, d.y + d.vy * t + 30 * t * t, d.r * (1 + k * 1.5));
  }
}

export class Sea {
  constructor(scene, seed = 1) {
    this.scene = scene; this.r = rng(seed * 13 + 5); this.now = 0; this.it = null; this.rings = []; this.wake = []; this.spray = [];
    this.g = scene.add.graphics().setDepth(0.6); this.top = scene.add.graphics().setDepth(4.4); // foam on the water; the spout over the whale
    // ?sea=ship|dolphin|whale sends one straight away (dolphins and whales where you are looking)
    const want = new URLSearchParams(location.search).get('sea');
    this.first = SEA[want] ? want : null;
  }

  // Finds the sea: water joined to the map's edge, big enough to count. dist: tiles to the nearest land, so ships
  // keep two tiles off the coast and whales three. The ship's routes start on edge tiles of open water.
  build(terrain) {
    this.stop(); this.next = this.now + (this.first ? 1 : 15 + this.r() * 20);
    const n = terrain.length, wet = (x, y) => terrain[y][x] === 'w', seen = new Int32Array(n * n).fill(-1), bodies = [];
    for (let i = 0; i < n * n; i++) {
      if (seen[i] >= 0 || !wet(i % n, (i / n) | 0)) continue;
      const body = { tiles: [], edge: false }, stack = [i]; seen[i] = bodies.length;
      while (stack.length) {
        const k = stack.pop(), x = k % n, y = (k / n) | 0; body.tiles.push(k); if (!x || !y || x === n - 1 || y === n - 1) body.edge = true;
        for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b; if (X >= 0 && Y >= 0 && X < n && Y < n && seen[Y * n + X] < 0 && wet(X, Y)) { seen[Y * n + X] = bodies.length; stack.push(Y * n + X); } }
      }
      bodies.push(body);
    }
    const dist = new Int32Array(n * n).fill(1e9), q = [];
    for (let i = 0; i < n * n; i++) if (!wet(i % n, (i / n) | 0)) { dist[i] = 0; q.push(i); }
    for (let h = 0; h < q.length; h++) { const k = q[h], x = k % n, y = (k / n) | 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const X = x + a, Y = y + b; if (X >= 0 && Y >= 0 && X < n && Y < n && dist[Y * n + X] > dist[k] + 1) { dist[Y * n + X] = dist[k] + 1; q.push(Y * n + X); } } }
    const sea = new Uint8Array(n * n);
    for (const b of bodies) if (b.edge && b.tiles.length >= 150) for (const k of b.tiles) sea[k] = 1;
    this.shut = new Uint8Array(n * n); // tiles a bridge stands on or beside: no ship goes there (see bridges)
    this.map = { n, dist, sea, ok: (x, y, d) => x >= 0 && y >= 0 && x < n && y < n && sea[y * n + x] && dist[y * n + x] >= d && !this.shut[y * n + x] };
    this.ports = []; for (let i = 0; i < n; i++) for (const [x, y] of [[i, 0], [i, n - 1], [0, i], [n - 1, i]]) if (this.map.ok(x, y, 2)) this.ports.push([x, y]);
    this.open = []; for (let i = 0; i < n * n; i++) if (this.map.ok(i % n, (i / n) | 0, 3)) this.open.push([i % n, (i / n) | 0]);
  }

  // the town's bridges ('x,y' of every road tile over water): a ship's way is found round them, or not at all
  bridges(set) {
    if (!this.map) return; const n = this.map.n; this.shut.fill(0);
    for (const k of set) { const [x, y] = k.split(',').map(Number); for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (x + i >= 0 && y + j >= 0 && x + i < n && y + j < n) this.shut[(y + j) * n + x + i] = 1; }
  }

  stop() {
    if (this.it) for (const s of this.it.sprites) s.destroy();
    this.it = null; this.rings = []; this.wake = []; this.spray = [];
  }

  // The ship's route: in from off the map at one edge tile, the cheapest way through open sea to an edge tile on
  // another side (open water costs less than water near the coast or the map's edge), and out again. Rounded off into a smooth line.
  route() {
    const { n, dist, ok } = this.map, r = this.r;
    if (!this.ports.length) return null;
    const side = ([x, y]) => (y === 0 ? 1 : 0) | (y === n - 1 ? 2 : 0) | (x === 0 ? 4 : 0) | (x === n - 1 ? 8 : 0);
    for (let tries = 0; tries < 6; tries++) {
      const s = this.ports[Math.floor(r() * this.ports.length)], cost = new Float64Array(n * n).fill(Infinity), from = new Int32Array(n * n).fill(-1), open = [[0, s[1] * n + s[0]]];
      cost[s[1] * n + s[0]] = 0;
      while (open.length) { // a small Dijkstra; a sorted list is plenty at this size
        let bi = 0; for (let i = 1; i < open.length; i++) if (open[i][0] < open[bi][0]) bi = i;
        const [c, k] = open[bi]; open[bi] = open[open.length - 1]; open.pop(); if (c > cost[k]) continue;
        const x = k % n, y = (k / n) | 0;
        for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
          const X = x + a, Y = y + b; if ((!a && !b) || !ok(X, Y, 2) || (a && b && (!ok(x + a, y, 2) || !ok(x, y + b, 2)))) continue;
          const K = Y * n + X, nc = c + Math.hypot(a, b) * (1 + 4 / Math.min(dist[K], Math.min(X, Y, n - 1 - X, n - 1 - Y) + 0.5));
          if (nc < cost[K]) { cost[K] = nc; from[K] = k; open.push([nc, K]); }
        }
      }
      const ends = this.ports.filter((p) => !(side(p) & side(s)) && cost[p[1] * n + p[0]] < Infinity), far = Math.max(0, ...ends.map((p) => cost[p[1] * n + p[0]]));
      const pick = ends.filter((p) => cost[p[1] * n + p[0]] >= far * 0.6 && cost[p[1] * n + p[0]] > n * 0.4);
      if (!pick.length) continue;
      const e = pick[Math.floor(r() * pick.length)], path = [];
      for (let k = e[1] * n + e[0]; k >= 0; k = from[k]) path.unshift([k % n + 0.5, ((k / n) | 0) + 0.5]);
      const out = ([x, y]) => { const sd = side([x, y]); return [(sd & 4 ? -1 : sd & 8 ? 1 : 0) * 5, (sd & 1 ? -1 : sd & 2 ? 1 : 0) * 5]; };
      const [ax, ay] = out(s), [bx, by] = out(e); path.unshift([path[0][0] + ax, path[0][1] + ay]); path.push([path.at(-1)[0] + bx, path.at(-1)[1] + by]);
      let P = path; for (let it = 0; it < 4; it++) { const Q = [P[0]]; for (let i = 0; i + 1 < P.length; i++) { const [a, b] = [P[i], P[i + 1]]; Q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); } Q.push(P.at(-1)); P = Q; }
      const len = [0]; for (let i = 1; i < P.length; i++) len.push(len[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
      return { P, len, total: len.at(-1) };
    }
    return null;
  }

  // a spot of open sea, in view if any is, with water all along the way it will swim
  spot(far) {
    const v = this.scene.cameras.main.worldView, mx = v.width * 0.15, my = v.height * 0.15, r = this.r, list = [];
    for (const [x, y] of this.open) { const p = toScreen(x + 0.5, y + 0.5); if (p.x > v.x + mx && p.x < v.right - mx && p.y > v.y + my && p.y < v.bottom - my) list.push([x, y]); }
    for (let t = 0; t < 40 && list.length; t++) {
      const [x, y] = list[Math.floor(r() * list.length)], k = Math.floor(r() * 8), dx = Math.cos(k * Math.PI / 4), dy = Math.sin(k * Math.PI / 4);
      let clear = true; for (let s = 0; s <= far; s += 0.5) if (!this.map.ok(Math.floor(x + 0.5 + dx * s), Math.floor(y + 0.5 + dy * s), 2)) { clear = false; break; }
      if (clear) return { u: x + 0.5, v: y + 0.5, k, dx, dy };
    }
    return null;
  }

  launch(kind, now) {
    const sc = this.scene, o = SEA[kind], r = this.r, img = () => sc.add.image(0, 0, `${kind}0f0`).setScale(0.5).setVisible(false);
    if (kind === 'ship') {
      let path = this.route(), t0 = now; if (!path) return false;
      if (this.near) { // the splash screen's town: of a few routes take the one that passes closest, and join the first ship a little way short of it
        const gap = (q) => { let best = [1e9, 0]; q.P.forEach(([x, y], i) => { const d = Math.hypot(x - this.near[0], y - this.near[1]); if (d < best[0]) best = [d, q.len[i]]; }); return best; };
        for (let i = 0; i < 6; i++) { const q = this.route(); if (q && gap(q)[0] < gap(path)[0]) path = q; }
        if (this.jump) { t0 = now - Math.max(0, gap(path)[1] - 16) / o.speed; this.jump = false; }
      }
      this.it = { kind, o, path, t0, sprites: [img()], last: 0 }; return true;
    }
    const len = kind === 'dolphin' ? o.leaps * (o.leap + o.gap) + 0.6 : o.time, at = this.spot(len * o.speed + 1.5); if (!at) return false;
    const pod = kind === 'dolphin' ? Array.from({ length: 2 + (r() < 0.5) }, (_, i) => ({ side: i ? (i % 2 ? 0.45 : -0.45) : 0, back: i ? 0.25 + r() * 0.3 : 0, late: i ? 0.15 + r() * 0.25 : 0, splash: -1 })) : [{ side: 0, back: 0, late: 0, splash: -1 }];
    this.it = { kind, o, ...at, pod, t0: now, len, sprites: pod.map(img), blown: 0 };
    return true;
  }

  update(now) {
    this.now = now;
    if (!this.it && this.map && now > this.next) {
      const roll = this.r(), kind = this.first || (roll < 0.45 ? 'ship' : roll < 0.8 ? 'dolphin' : 'whale');
      if (this.launch(kind, now)) this.first = null; else this.next = now + (this.first ? 2 : 20 + this.r() * 25); // nothing fit (or no sea in view): wait for the next turn
    }
    const it = this.it;
    if (it?.kind === 'ship') {
      const { P, len, total } = it.path, d = (now - it.t0) * it.o.speed, at = (s) => { s = Math.max(0, Math.min(total, s)); let i = 1; while (i < len.length - 1 && len[i] < s) i++; const t = (s - len[i - 1]) / (len[i] - len[i - 1] || 1); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t]; };
      const [u, v] = at(d), [u0, v0] = at(d - 0.8), [u1, v1] = at(d + 0.8), m = Math.hypot(u1 - u0, v1 - v0) || 1, du = (u1 - u0) / m, dv = (v1 - v0) / m;
      const k = ((Math.round(Math.atan2(dv, du) / (Math.PI / 8)) % 16) + 16) % 16, key = `ship${k}f0`, p = toScreen(u, v), s = it.sprites[0];
      s.setTexture(key).setOrigin(...SEA_FEET[key]).setPosition(p.x, p.y + Math.sin(now * 1.3) * 0.8).setDepth(3.5 + p.y / 1e5).setAlpha(edge(p.x, p.y, 0.5)).setVisible(true);
      if (now - it.last > 0.15) { it.last = now; const back = 1.05 * it.o.size; this.wake.push({ u: u - du * back, v: v - dv * back, du, dv, t: now }); }
      if (d > total) { s.destroy(); this.it = null; this.next = now + 20 + this.r() * 25; }
    } else if (it) {
      const o = it.o, T = now - it.t0;
      it.pod.forEach((m, i) => {
        const s = it.sprites[i], t = T - m.late, dist = Math.max(0, t) * o.speed - m.back, u = it.u + it.dx * dist - it.dy * m.side, v = it.v + it.dy * dist + it.dx * m.side;
        let f = -1;
        if (it.kind === 'dolphin') { const c = t / (o.leap + o.gap), ph = (c % 1) * (o.leap + o.gap) / o.leap; if (t >= 0 && c < o.leaps && ph < 1) { f = Math.min(o.frames - 1, Math.floor(ph * o.frames)); if (Math.floor(c) !== m.splash) { m.splash = Math.floor(c); this.ring(u, v, now, 0.1, 0.6, 0.9); } if (f >= o.frames - 2 && m.in !== m.splash) { m.in = m.splash; this.ring(u + it.dx * 0.1, v + it.dy * 0.1, now, 0.08, 0.7, 1); } } }
        else if (t >= 0 && t < o.time) { const sp = t / o.time; f = Math.min(o.frames - 1, Math.floor(sp * o.frames)); if (it.blown === 0 && sp > 0.1) { it.blown = 1; this.ring(u, v, now, 0.3, 1, 2.5); } if (it.blown === 1 && sp > 0.82) { it.blown = 2; this.ring(u, v, now, 0.25, 0.9, 2.5); } if (sp > o.blow[0] && sp < o.blow[1] && this.r() < 0.8) this.blow(u, v, it.k, sp, now); }
        if (f < 0) { s.setVisible(false); return; }
        const key = `${it.kind}${it.k}f${f}`, p = toScreen(u, v);
        s.setTexture(key).setOrigin(...SEA_FEET[key]).setPosition(p.x, p.y).setDepth(3.5 + p.y / 1e5).setVisible(true);
      });
      if (T > it.len + 0.6) { this.stop(); this.next = now + 20 + this.r() * 25; }
    }
    this.rings = this.rings.filter((r) => now - r.t < r.life); this.wake = this.wake.filter((w) => now - w.t < 6); this.spray = this.spray.filter((d) => now - d.t < d.life);
    this.g.clear(); drawFoam(this.g, { rings: this.rings, wake: this.wake, spray: [], fade: true }, now);
    this.top.clear(); drawFoam(this.top, { rings: [], wake: [], spray: this.spray }, now);
  }
  ring(u, v, t, r, grow, life) { this.rings.push({ u, v, t, r, grow, life }); }
  blow(u, v, k, s, now) { // the spout: puffs of spray thrown up from the blowhole, falling back as they fade
    const p = toScreen(u, v), [ox, oy] = blowhole(k, s), r = this.r;
    for (let i = 0; i < 2; i++) this.spray.push({ x: p.x + ox, y: p.y + oy, vx: (r() - 0.5) * 14, vy: -38 - r() * 22, t: now, life: 1 + r() * 0.5, r: 1.6 + r() * 1.6 });
  }
}
//# sourceURL=slop-town/src/sea.js
// Shadows. Everything that stands up (buildings, trees, lamp posts, power poles, cars and people) throws one away from
// the sun, and the sun moves: low in the east in the morning (long shadows), high at noon, low in the west at dusk, and
// gone at night. At noon it shines from where the art is lit, the upper left, so a shadow falls to the lower right, as
// the walls are shaded.
//
// What casts a shadow is a list of solids, each as its points (see kit.js, which records them as it draws). How much is
// drawn depends on the quality (the settings), one of LEVELS:
//   off     no shadows at all (nor under the birds and aircraft)
//   low     buildings only, onto flat ground: the outline (convex hull) of each solid pushed along the ground
//   medium  everything that stands up; the shadows follow the lie of the land, and fall on the roofs and the sunny walls
//           of the buildings beside them (worked out solid by solid, as boxes)
//   high    every pixel is asked whether anything stands between it and the sun: the buildings paint a height map as
//           they are drawn (kit.js), the town is kept as a map of how tall it is from above, and a shader steps from
//           each pixel toward the sun through that map. Cars and people still throw theirs as outlines.
// Outlines are drawn in one flat colour into a texture the size of the screen, laid over the ground once, see-through,
// so where two overlap the ground is no darker than under one.
import { TW, TH, LH } from 'slop/config.js';

export const LEVELS = ['off', 'low', 'medium', 'high'];
const ZT = 30; // px of height that make one tile: how tall things are beside how wide (a storey is about 12 px)
const NOON = Math.atan2(0.42, -1), SWING = 1.25; // the way to the sun at noon (in map x, y), and how far it swings either side by dawn and dusk (radians)
const TOP = 0.95, MOST = 3.2; // the sun's height at noon (radians); the longest a shadow gets, in tiles per tile of height
const ALPHA = 0.26, COLOR = 0x101a4a; // how dark a shadow is at its darkest, and its tint (shadows are tinted, not grey)
const DEPTH = 3.3; // over the roads (3.1) and the building sites' ground, under anything standing (3.5 and up)
const OVER = 4.05; // the finest shadows: over everything standing (3.5 to 3.6), under the sea's spout, birds and aircraft
const FIELD = 6; // px per tile of the town's height map, seen from above
const STEP = 0.12; // tiles between the shader's steps toward the sun
const HZ = 40; // a height map's red is (z + HZ) / 2 (see kit.js)
const LINEAR = 0, NEAREST = 1; // (Phaser's texture filters)
const BUDGET = 3; // ms a frame for working shadows out again (the rest wait for the next frame, showing what they had)
const FADE = 450; // ms a shadow takes to fade in, once first worked out (as long as a building takes to appear: see Town.appear)
const CELL = 4; // tiles a side of the cells that things are sorted into, to find who stands near whom
const cell = (x, y) => (x + 4096) * 8192 + (y + 4096);
const KINDS = { off: [], low: ['building'], medium: ['building', 'tree', 'prop'], high: ['building', 'tree', 'prop'] };

// The sun at a time of day (phase: 0 midnight, .25 sunrise, .5 noon, .75 sunset): where a point h px up throws its
// shadow, as screen px per px of height (x, y) and as tiles per px of height (du, dv), and how strong shadows are (k).
export function sunAt(phase) {
  const s = Math.sin((phase - 0.25) * Math.PI * 2), k = Math.max(0, Math.min(1, (s - 0.02) / 0.16)); // shadows fade in after sunrise and out before sunset
  const elev = Math.max(0.05, s) * TOP, len = Math.min(MOST, 1 / Math.tan(elev)) / ZT; // tiles of shadow per px of height
  const az = NOON + Math.max(-1, Math.min(1, (phase - 0.5) * 4)) * SWING, du = -Math.cos(az) * len, dv = -Math.sin(az) * len; // away from the sun
  return { x: (du - dv) * TW / 2, y: (du + dv) * TH / 2, du, dv, k };
}
// the shared sun, for whoever draws a shadow of their own (birds, aircraft): set each frame by Shade.update
export const SUN = sunAt(0.5);

// The outline of a set of 2D points, counter-clockwise (Andrew's monotone chain), as a list of [x, y].
export function hullPts(pts) {
  pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], hi = [];
  for (const p of pts) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = pts.length - 1; i >= 0; i--) { const p = pts[i]; while (hi.length >= 2 && cross(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop(); hi.push(p); }
  lo.pop(); hi.pop(); return [...lo, ...hi];
}
const hull = (pts) => hullPts(pts).flat();
// A polygon (a list of [a, b]) cut to the box a0..a1, b0..b1 (Sutherland and Hodgman).
export function clip(P, a0, a1, b0, b1) {
  const edge = (P, inside, cut) => { const o = []; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], ip = inside(p), iq = inside(q); if (ip) o.push(p); if (ip !== iq) o.push(cut(p, q)); } return o; };
  const at = (p, q, i, v) => { const t = (v - p[i]) / (q[i] - p[i]); return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; };
  for (const [i, v, lo] of [[0, a0, true], [0, a1, false], [1, b0, true], [1, b1, false]]) { if (P.length < 3) return []; P = edge(P, (p) => (lo ? p[i] >= v : p[i] <= v), (p, q) => at(p, q, i, v)); }
  return P.length >= 3 ? P : [];
}
// The shadow of one solid (its points [x, y, z]: x, y in tiles from (X, Y), z in px above the ground there) onto flat
// ground, as an outline. A solid standing on something (a chimney on a roof) is pushed from its own foot, so it is
// pushed by its own height only. cap: the highest it reaches yet (a building going up), in px.
function shadowOf(P, X, Y, sx, sy, cap = Infinity) {
  let base = Infinity; for (const p of P) base = Math.min(base, p[2]); base = Math.max(0, Math.min(cap, base));
  return hull(P.map(([u, v, z]) => { const h = Math.max(0, Math.min(cap, z) - base); return [X + (u - v) * TW / 2 + h * sx, Y + (u + v) * TH / 2 - base + h * sy]; }));
}
// The same onto the land as it lies: each point follows its ray down until it meets the ground (ground(u, v), px).
// t: the thing ({ U, V: its foot in tiles; base: px of ground there; cap }).
export function shadowOnLand(P, t, sun, ground) {
  let base = Infinity; for (const p of P) base = Math.min(base, p[2]); if (base > 1.5) return shadowOf(P, t.x, t.y, sun.x, sun.y, t.cap);
  return hull(P.map(([u, v, z]) => {
    const Z = t.base + Math.max(0, Math.min(t.cap ?? Infinity, z)), pu = t.U + u, pv = t.V + v; let d = Math.max(0, Z - t.base);
    for (let i = 0; i < 6; i++) d = 0.5 * d + 0.5 * Math.max(0, Z - ground(pu + sun.du * d, pv + sun.dv * d)); // (halfway each time: it settles even where the land is steep)
    const qu = pu + sun.du * d, qv = pv + sun.dv * d; return [(qu - qv) * TW / 2, (qu + qv) * TH / 2 - (Z - d)];
  }));
}

// The finest shadows' shader: for each pixel of the screen, where it is in the town (from the height map of what is
// drawn there, or else the land), then up toward the sun in steps through the town's height map, seen from above.
const FRAG = `#pragma phaserTemplate(shaderName)
#pragma phaserTemplate(extensions)
#pragma phaserTemplate(features)
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#pragma phaserTemplate(fragmentDefine)
varying vec2 outTexCoord;
#pragma phaserTemplate(outVariables)
#pragma phaserTemplate(fragmentHeader)
uniform sampler2D uH;   // what is drawn at each pixel: red, its height in its own picture; green, its ground's; blue, its mark
uniform sampler2D uF;   // the town from above: red, how tall (px / 2); green, whose (its mark)
uniform sampler2D uT;   // the land: red, px up at each corner
uniform vec4 uView;     // the world at the top left (x, y), world px per pixel, 1 to turn the picture upside down
uniform vec2 uSize;     // pixels across and down
uniform vec4 uSun;      // the way a shadow goes, tiles per px of height (du, dv); how dark; the tallest thing (px)
uniform vec3 uColor;
uniform vec4 uMap;      // tiles across, field px per tile, 1 to read the textures drawn by the game upside down, step (tiles)
vec2 tileAt(vec2 w, float z) { float a = w.x / 32.0, b = (w.y + z) / 16.0; return vec2(a + b, b - a) * 0.5; }
vec2 fy(vec2 uv) { return uMap.z > 0.5 ? vec2(uv.x, 1.0 - uv.y) : uv; }
float occ(vec2 q, float zr, float self) {
  float n = uMap.x * uMap.y; vec2 f = q * uMap.y - 0.5, i = floor(f), r = f - i; float o = 0.0;
  for (int k = 0; k < 4; k++) {
    vec2 d = vec2(mod(float(k), 2.0), floor(float(k) / 2.0));
    vec4 c = texture2D(uF, fy((i + d + 0.5) / n));
    float id = floor(c.g * 255.0 + 0.5), hit = (id > 0.5 && abs(id - self) > 0.5) ? clamp((c.r * 510.0 - zr - 1.0) / 6.0, 0.0, 1.0) : 0.0; // (a ramp, not a step: the height maps are dithered a little)
    o += hit * mix(1.0 - r.x, r.x, d.x) * mix(1.0 - r.y, r.y, d.y);
  }
  return o;
}
void main () {
  vec2 s = vec2(outTexCoord.x, uView.w > 0.5 ? 1.0 - outTexCoord.y : outTexCoord.y);
  vec2 w = uView.xy + s * uSize * uView.z;
  vec4 h = texture2D(uH, fy(s));
  float z = 0.0, self = 0.0;
  if (h.a > 0.5) {
    vec3 c = h.rgb / h.a * 255.0; z = c.r * 2.0 - ${HZ.toFixed(1)} + c.g * 2.0; self = floor(c.b + 0.5);
    // heights come in steps of 2 px: smoothed with the pixels round about that are of the same thing and near enough
    float sum = z, n = 1.0;
    for (int k = 0; k < 8; k++) {
      float a = float(k) * 0.785398;
      vec4 q = texture2D(uH, fy(s + vec2(cos(a), sin(a)) * 3.0 / uSize));
      if (q.a < 0.5) continue;
      vec3 e = q.rgb / q.a * 255.0; float zq = e.r * 2.0 - ${HZ.toFixed(1)} + e.g * 2.0;
      if (abs(floor(e.b + 0.5) - self) < 0.5 && abs(zq - z) < 5.0) { sum += zq; n += 1.0; }
    }
    z = sum / n;
  }
  else for (int i = 0; i < 4; i++) { vec2 uv = tileAt(w, z); z = texture2D(uT, (uv + 0.5) / (uMap.x + 1.0)).r * 255.0; }
  vec2 p = tileAt(w, z);
  float top = uSun.w - z, len = length(uSun.xy), shade = 0.0;
  if (top > 0.0 && len > 0.0) {
    float dt = uMap.w / len, t = dt * 0.5;
    for (int i = 0; i < 80; i++) { if (t > top || shade > 0.99) break; shade = max(shade, occ(p - uSun.xy * t, z + t, self)); t += dt; }
  }
  float a = uSun.z * shade;
  gl_FragColor = vec4(uColor * a, a);
}`;

export class Shade {
  constructor(scene) {
    this.scene = scene; this.things = new Map(); this.movers = []; this.key = 'shade'; this.stamp = 0; this.last = ''; this.level = 'medium';
    this.ground = null; this.n = 0; this.pads = null; this.padOf = new Map(); this.marks = 0; this.recv = new Map(); this.max = 0;
    this.g = scene.make.graphics({}, false); // drawn into the texture, never shown itself
    const cam = scene.cameras.main; this.w = Math.max(1, Math.ceil(cam.width)); this.h = Math.max(1, Math.ceil(cam.height));
    if (scene.textures.exists(this.key)) scene.textures.remove(this.key);
    this.rt = scene.textures.addDynamicTexture(this.key, this.w, this.h);
    this.img = scene.add.image(0, 0, this.key).setOrigin(0).setDepth(DEPTH).setAlpha(0);
  }
  // the quality (one of LEVELS): what throws a shadow, and how finely
  setLevel(level) {
    if (level === 'high' && !this.ready()) level = 'medium'; // (no shader where WebGL is missing)
    if (!LEVELS.includes(level) || level === this.level) return;
    this.level = level; this.last = ''; this.hiLast = ''; this.hbufLast = '';
    if (level !== 'high') this.hi?.out?.setVisible(false);
    if (level !== 'medium') for (const r of this.recv.values()) r.g.setVisible(false);
  }
  // The map: its terrain (rows of tiles with their corners' heights, see iso.js) and the height of the land at any point
  // (lift(terrain, u, v), px). A lot's ground is its pad's, not the land's (see set).
  setGround(terrain, lift) {
    this.n = terrain.length; this.pads = new Int16Array(this.n * this.n).fill(-1); this.padOf = new Map(); this.terrain = terrain;
    this.ground = (u, v) => { const x = Math.floor(u), y = Math.floor(v); if (x >= 0 && y >= 0 && x < this.n && y < this.n) { const p = this.pads[y * this.n + x]; if (p >= 0) return p; } return lift(terrain, u, v); };
    this.stamp++;
  }
  // Something standing still that throws a shadow: id, its foot on the screen (x, y), its solids (see kit.js), optionally
  // whose shadow it is (its image: see drop; it is also what the finest shadows read the height of), and o:
  // { kind: 'building' | 'tree' | 'prop' (what it is, for the quality), base: px of ground under its foot,
  //   lot: [x, y, a, b] (the tiles it raises to its base) }. Its outlines are worked out again only when the sun moves on.
  set(id, x, y, cast, owner = null, o = {}) {
    this.unpad(id); const was = this.things.get(id);
    if (!cast?.length) { if (this.things.delete(id)) this.stamp++; return; }
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, top = 0;
    for (const P of cast) for (const [u, v, z] of P) { const px = (u - v) * TW / 2, py = (u + v) * TH / 2; x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py); top = Math.max(top, z); }
    const base = o.base ?? 0, a = x / (TW / 2), b = (y + base) / (TH / 2), mark = (this.marks = this.marks % 254 + 1);
    this.things.set(id, { id, x, y, cast, box: [x + x0, y + y0, x + x1, y + y1], top, cap: Infinity, at: -1, out: null, owner, kind: o.kind ?? 'prop', base, U: (a + b) / 2, V: (b - a) / 2, mark, born: was ? -Infinity : -1 });
    if (o.lot && this.pads) {
      const [lx, ly, la, lb] = o.lot, tiles = [];
      for (let j = ly; j < ly + lb; j++) for (let i = lx; i < lx + la; i++) if (i >= 0 && j >= 0 && i < this.n && j < this.n) { this.pads[j * this.n + i] = base; tiles.push(j * this.n + i); }
      this.padOf.set(id, tiles);
    }
    this.stamp++;
  }
  unpad(id) { const tiles = this.padOf.get(id); if (tiles) { for (const k of tiles) this.pads[k] = -1; this.padOf.delete(id); } }
  // how much of a thing has risen so far (0..1: a building going up), so its shadow is only as tall as it is
  rise(id, k) { const t = this.things.get(id), cap = k >= 1 ? Infinity : t ? t.top * k : 0; if (!t || Math.abs((t.cap === Infinity ? t.top : t.cap) - (cap === Infinity ? t.top : cap)) < 0.5) return; t.cap = cap; t.at = -1; this.stamp++; }
  // owner: drop it only if it is still that one's shadow
  drop(id, owner) {
    const t = this.things.get(id); if (!t || (owner !== undefined && t.owner !== owner)) return;
    this.things.delete(id); this.unpad(id); this.stamp++;
    const r = this.recv.get(id); if (r) { r.g.destroy(); this.recv.delete(id); }
  }
  clear() { this.things.clear(); this.pads?.fill(-1); this.padOf.clear(); for (const r of this.recv.values()) r.g.destroy(); this.recv.clear(); this.stamp++; }
  // things that move, for this frame only: a list of { x, y, cast } (see net.js)
  moving(list) { this.movers = list; }
  // the stamp as the slower work sees it: moved on at most every 0.4 s (a building going up changes it every frame)
  slow() { const now = performance.now(); if (this.sStamp !== this.stamp && now - (this.sT ?? -1e9) > 400) { this.sStamp = this.stamp; this.sT = now; } return this.sStamp; }

  // Once a frame: phase, the time of day; shown, false to hide every shadow (another view of the map).
  update(phase, shown = true) {
    const cam = this.scene.cameras.main, sun = sunAt(phase), lvl = this.level, kinds = KINDS[lvl];
    if (lvl === 'off') sun.k = 0; Object.assign(SUN, sun);
    const a = shown ? ALPHA * sun.k : 0; this.img.setAlpha(a);
    if (!a) { this.last = ''; this.hiLast = ''; this.hi?.out?.setVisible(false); for (const r of this.recv.values()) r.g.setVisible(false); return; }
    if (Math.ceil(cam.width) !== this.w || Math.ceil(cam.height) !== this.h) { this.w = Math.max(1, Math.ceil(cam.width)); this.h = Math.max(1, Math.ceil(cam.height)); this.rt.setSize(this.w, this.h); this.last = ''; this.hiLast = ''; this.hbufLast = ''; }
    const v = cam.worldView, z = cam.zoom, bucket = Math.round(phase * 720); // the sun is moved on in steps of two minutes of the day
    const view = `${v.x.toFixed(1)},${v.y.toFixed(1)},${z.toFixed(4)}`, len = Math.hypot(sun.x, sun.y);
    if (lvl === 'medium') this.onWalls(sun, bucket, v, a);
    if (lvl === 'high') this.fine(sun, bucket, v, z, view);
    const sig = `${lvl}|${bucket}|${view}|${this.stamp}`;
    if (sig === this.last && !this.movers.length && !this.busy) return; this.last = sig; this.busy = false;
    // Outlines are worked out again for as long as BUDGET allows; the rest show the ones they had (the sun a little
    // behind) or, the first time, nothing yet: and next frame goes on with them. Each fades in when it is first shown.
    const g = this.g.clear(), land = lvl !== 'low' && this.ground, now = performance.now(), end = now + BUDGET;
    const tri = (o) => { for (let i = 2; i + 3 < o.length; i += 2) g.fillTriangle(o[0], o[1], o[i], o[i + 1], o[i + 2], o[i + 3]); };
    if (lvl !== 'high') for (const t of this.things.values()) {
      if (!kinds.includes(t.kind)) continue;
      const [bx0, by0, bx1, by1] = t.box, r = t.top * len; // (its shadow reaches no further from its foot than r)
      if (bx1 + r < v.x || bx0 - r > v.right || by1 + r < v.y || by0 - r > v.bottom) continue;
      if (t.at !== bucket || t.land !== !!land) {
        if (performance.now() < end) { t.at = bucket; t.land = !!land; t.out = t.cast.map((P) => (land ? shadowOnLand(P, t, sun, this.ground) : shadowOf(P, t.x, t.y, sun.x, sun.y, t.cap))); if (t.born < 0) t.born = now; }
        else this.busy = true;
      }
      if (!t.out) continue;
      const k = Math.min(1, (now - t.born) / FADE); if (k < 1) this.busy = true; // (fading in: drawn again next frame)
      if (k > 0) { g.fillStyle(COLOR, k); for (const o of t.out) tri(o); }
    }
    g.fillStyle(COLOR, 1);
    if (lvl !== 'low') for (const m of this.movers) for (const P of m.cast) tri(shadowOf(P, m.x, m.y, sun.x, sun.y));
    g.setScale(z).setPosition(-v.x * z, -v.y * z);
    this.rt.clear(); this.rt.draw(g, 0, 0); this.rt.render();
    this.img.setPosition(v.x, v.y).setScale(1 / z);
  }

  // --- medium: shadows on the roofs and sunny walls of buildings, drawn just over each building ----------------------
  // Each box of a building (a solid of 8 points) takes the shadows of the solids that stand near it toward the sun: on
  // its top, and on its +u and +v walls (the two that can be seen) when they face the sun. Exact for boxes.
  // A building's shadows are worked out again when the sun moves on or the town changes, a few buildings a frame (as
  // many as fit in BUDGET); one not done yet keeps what it had, and one seen for the first time fades in once it is done.
  onWalls(sun, bucket, v, alpha) {
    const kinds = KINDS.medium, stamp = this.slow(), sig = `${bucket}|${stamp}`, now = performance.now(), end = now + BUDGET;
    if (this.gridAt !== stamp) { // the things in cells of CELL tiles, to find who stands near whom
      this.gridAt = stamp; this.grid = new Map(); this.wallTop = 0; this.span = 0;
      for (const t of this.things.values()) {
        if (!kinds.includes(t.kind)) continue; const s = this.solidOf(t);
        this.wallTop = Math.max(this.wallTop, s.qt); this.span = Math.max(this.span, t.U - s.u0, s.u1 - t.U, t.V - s.v0, s.v1 - t.V);
        const k = cell(Math.floor(t.U / CELL), Math.floor(t.V / CELL)); let c = this.grid.get(k); if (!c) this.grid.set(k, (c = [])); c.push(t);
      }
    }
    const seen = new Set();
    for (const R of this.things.values()) {
      if (R.kind !== 'building' || !R.owner?.active) continue;
      const [bx0, by0, bx1, by1] = R.box; if (bx1 < v.x - 40 || bx0 > v.right + 40 || by1 < v.y - 40 || by0 - R.top > v.bottom + 40) continue;
      seen.add(R.id); let r = this.recv.get(R.id);
      if (!r) { r = { g: this.scene.add.graphics().setVisible(false), sig: '', born: -1 }; this.recv.set(R.id, r); }
      if (r.sig !== sig && performance.now() < end) { r.sig = sig; this.walls(R, r.g.clear(), sun); if (r.born < 0) r.born = performance.now(); }
      if (r.born < 0) continue; // (not worked out yet: nothing to show)
      r.g.setDepth(R.owner.depth + 5e-7).setAlpha(alpha * Math.min(1, (now - r.born) / FADE)).setVisible(R.owner.visible);
    }
    for (const [id, r] of this.recv) if (!seen.has(id)) r.g.setVisible(false);
  }
  // The shadows on one building R's boxes, drawn into g.
  walls(R, g, sun) {
    const boxes = this.boxesOf(R); if (!boxes.length) return;
    let ru0 = Infinity, ru1 = -Infinity, rv0 = Infinity, rv1 = -Infinity, rz0 = Infinity;
    for (const b of boxes) { ru0 = Math.min(ru0, b.u0); ru1 = Math.max(ru1, b.u1); rv0 = Math.min(rv0, b.v0); rv1 = Math.max(rv1, b.v1); rz0 = Math.min(rz0, b.z0); }
    const D = this.wallTop - rz0; if (D <= 0) return;
    // who could throw a shadow on it: those toward the sun from it, no further than the tallest thing's shadow reaches,
    // and whose own shadow (its footprint swept away from the sun as far as it is taller than R's foot) touches R
    const hit = (s, z0, u0, u1, v0, v1) => {
      const d = s.qt - z0; if (d <= 0) return false; const a = sun.du * d, b = sun.dv * d, m = 0.05;
      return s.u0 + Math.min(0, a) < u1 + m && s.u1 + Math.max(0, a) > u0 - m && s.v0 + Math.min(0, b) < v1 + m && s.v1 + Math.max(0, b) > v0 - m;
    };
    const su = -sun.du * D, sv = -sun.dv * D, sp = this.span, near = [];
    const cu0 = Math.floor((Math.min(ru0, ru0 + su) - sp) / CELL), cu1 = Math.floor((Math.max(ru1, ru1 + su) + sp) / CELL);
    const cv0 = Math.floor((Math.min(rv0, rv0 + sv) - sp) / CELL), cv1 = Math.floor((Math.max(rv1, rv1 + sv) + sp) / CELL);
    for (let cy = cv0; cy <= cv1; cy++) for (let cx = cu0; cx <= cu1; cx++) for (const C of this.grid.get(cell(cx, cy)) ?? []) {
      if (C === R) continue; const s = this.solidOf(C); if (hit(s, rz0, ru0, ru1, rv0, rv1)) near.push(s);
    }
    const fan = (pts) => { for (let i = 1; i + 1 < pts.length; i++) g.fillTriangle(pts[0][0], pts[0][1], pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]); };
    g.fillStyle(COLOR, 1);
    for (const s of near) {
      // all of a neighbour's solids at once, so one face takes one outline from it (no darker where its parts overlap)
      const Q = s.Q;
      for (const b of boxes) {
        if (!hit(s, b.z0, b.u0, b.u1, b.v0, b.v1)) continue;
        if (s.qt > b.z1 && !b.under) { // on its top (unless a roof sits on it)
          const pts = clip(hullPts(Q.map(([u, vv, zz]) => { const d = Math.max(0, zz - b.z1); return [u + sun.du * d, vv + sun.dv * d]; })), b.u0, b.u1, b.v0, b.v1);
          fan(pts.map(([u, vv]) => [(u - vv) * TW / 2, (u + vv) * TH / 2 - b.z1]));
        }
        // on its +u wall, if the sun is on that side (a shadow going toward -u); its +v wall likewise
        if (sun.du < -1e-6 && s.u1 > b.u1) {
          const pts = clip(hullPts(Q.filter((q) => q[0] > b.u1 - 0.05).map(([u, vv, zz]) => { const d = Math.max(0, (u - b.u1) / -sun.du); return [vv + sun.dv * d, zz - d]; })), b.v0, b.v1, b.z0, b.z1);
          fan(pts.map(([vv, zz]) => [(b.u1 - vv) * TW / 2, (b.u1 + vv) * TH / 2 - zz]));
        }
        if (sun.dv < -1e-6 && s.v1 > b.v1) {
          const pts = clip(hullPts(Q.filter((q) => q[1] > b.v1 - 0.05).map(([u, vv, zz]) => { const d = Math.max(0, (vv - b.v1) / -sun.dv); return [u + sun.du * d, zz - d]; })), b.u0, b.u1, b.z0, b.z1);
          fan(pts.map(([u, zz]) => [(u - b.v1) * TW / 2, (u + b.v1) * TH / 2 - zz]));
        }
      }
    }
  }
  // A thing's solids all together, in tiles and px above the sea: its points, how high it reaches and its bounds on
  // the map. Kept until it rises further.
  solidOf(t) {
    if (t.sol?.cap === t.cap) return t.sol;
    const Q = []; let qt = 0, u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
    for (const P of t.cast) for (const [u, vv, zz] of P) {
      const q = [t.U + u, t.V + vv, t.base + Math.max(0, Math.min(t.cap, zz))]; Q.push(q);
      qt = Math.max(qt, q[2]); u0 = Math.min(u0, q[0]); u1 = Math.max(u1, q[0]); v0 = Math.min(v0, q[1]); v1 = Math.max(v1, q[1]);
    }
    return (t.sol = { cap: t.cap, Q, qt, u0, u1, v0, v1 });
  }
  // A building's boxes that take shadows (its solids of 8 points, at least 3 px tall), each marked under if a roof (or
  // anything broad) stands on its top and hides it. Kept until it rises further.
  boxesOf(R) {
    if (R.boxes?.cap === R.cap) return R.boxes.list;
    const boxes = [], bound = (P) => {
      let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity, z0 = Infinity, z1 = -Infinity, zc = -Infinity;
      for (const [u, vv, zz] of P) { u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, vv); v1 = Math.max(v1, vv); z0 = Math.min(z0, zz); z1 = Math.max(z1, zz); zc = Math.max(zc, Math.min(R.cap, zz)); }
      return { u0: R.U + u0, u1: R.U + u1, v0: R.V + v0, v1: R.V + v1, z0, z1, zc };
    };
    const all = R.cast.map(bound);
    for (const [i, P] of R.cast.entries()) {
      const k = all[i]; if (P.length !== 8 || k.zc - k.z0 < 3) continue;
      const b = { u0: k.u0, u1: k.u1, v0: k.v0, v1: k.v1, z0: R.base + k.z0, z1: R.base + k.zc };
      b.under = all.some((o) => { const ou = Math.min(o.u1, b.u1) - Math.max(o.u0, b.u0), ov = Math.min(o.v1, b.v1) - Math.max(o.v0, b.v0); return o.z0 >= k.zc - 8 && o.z1 > k.zc + 2 && ou > 0 && ov > 0 && ou * ov > 0.5 * (b.u1 - b.u0) * (b.v1 - b.v0); });
      boxes.push(b);
    }
    R.boxes = { cap: R.cap, list: boxes }; return boxes;
  }

  // --- high: the shader --------------------------------------------------------------------------------------------
  // Returns false where it cannot be done.
  fine(sun, bucket, v, z, view) {
    const hi = this.ready(); if (!hi) return false;
    const stamp = this.slow();
    if (this.landOf !== this.terrain) this.land();
    if (this.fieldAt !== stamp) this.field(stamp);
    if (hi.w !== this.w || hi.h !== this.h) this.size();
    hi.out.setVisible(true).setPosition(v.x, v.y).setScale(1 / z);
    const hsig = `${view}|${stamp}|${this.w}x${this.h}`, sig = `${hsig}|${bucket}`;
    if (sig === this.hiLast) return true; this.hiLast = sig;
    if (hsig !== this.hbufLast) { // what is drawn at each pixel, back to front, as its height (each picture's key|h: see kit.js)
      this.hbufLast = hsig; const H = hi.hbuf, list = []; H.clear();
      for (const t of this.things.values()) {
        const o = t.owner; if (!o?.active || !o.visible || o.isCropped || t.cap !== Infinity) continue;
        const [bx0, by0, bx1, by1] = t.box; if (bx1 < v.x - 64 || bx0 > v.right + 64 || by1 < v.y - 32 || by0 - t.top - 32 > v.bottom) continue;
        const hk = this.heightKey(o.texture.key, o); if (hk) list.push([o, hk, t]);
      }
      list.sort((p, q) => p[0].depth - q[0].depth);
      for (const [o, hk, t] of list) H.stamp(hk, undefined, (o.x - v.x) * z, (o.y - v.y) * z, { originX: o.originX, originY: o.originY, scaleX: o.scaleX * z, scaleY: o.scaleY * z, tint: (255 << 16) | (Math.max(0, Math.min(255, Math.round(t.base / 2))) << 8) | t.mark });
      H.render();
    }
    const s = hi.shader;
    s.setUniform('uView', [v.x, v.y, 1 / z, hi.flipOut]);
    s.setUniform('uSize', [this.w, this.h]);
    s.setUniform('uSun', [sun.du, sun.dv, ALPHA * sun.k, this.max]);
    s.setUniform('uMap', [this.n || 144, FIELD, hi.flipIn, STEP]);
    s.renderImmediate();
    return true;
  }
  // the textures and the shader, made the first time the finest shadows are asked for (null where they cannot be)
  ready() {
    if (this.hi !== undefined) return this.hi;
    const sc = this.scene; this.hi = null;
    if (!sc.sys.renderer?.gl || !sc.add.shader) return null;
    try {
      const hbuf = sc.textures.addDynamicTexture('shade-h', this.w, this.h); hbuf.setFilter(NEAREST);
      this.hi = { hbuf, w: 0, h: 0, color: [((COLOR >> 16) & 255) / 255, ((COLOR >> 8) & 255) / 255, (COLOR & 255) / 255], flipIn: 1, flipOut: 1 };
      this.land(); this.field(this.slow()); this.size(); return this.hi;
    } catch (err) { console.warn('the finest shadows cannot be drawn here', err); this.hi = null; return null; }
  }
  // (again) the shader the size of the screen, drawing into a texture shown over the town
  size() {
    const sc = this.scene, hi = this.hi; hi.w = this.w; hi.h = this.h; hi.hbuf.setSize(this.w, this.h);
    hi.out?.destroy(); hi.shader?.destroy(); if (sc.textures.exists('shade-o')) sc.textures.remove('shade-o');
    hi.shader = sc.add.shader({ name: 'slopShade', fragmentSource: FRAG, initialUniforms: { uH: 0, uF: 1, uT: 2, uColor: hi.color } }, 0, 0, this.w, this.h, ['shade-h', 'shade-f', 'shade-t']);
    hi.shader.removeFromDisplayList?.(); // (it draws into a texture, never onto the screen itself)
    hi.shader.setOrigin(0).setRenderToTexture('shade-o');
    hi.out = sc.add.image(0, 0, 'shade-o').setOrigin(0).setDepth(OVER).setVisible(false);
    this.hiLast = ''; this.hbufLast = '';
  }
  // The land's height at each corner, a texture (n + 1) square, read smoothly between corners as lift does.
  land() {
    const sc = this.scene, t = this.terrain; this.landOf = t;
    const N = (t?.length ?? 144) + 1, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), im = x.createImageData(N, N);
    for (let k = 0; k < N * N; k++) { im.data[k * 4] = Math.min(255, (t?.h?.[k] ?? 0) * LH); im.data[k * 4 + 3] = 255; }
    x.putImageData(im, 0, 0);
    if (sc.textures.exists('shade-t')) sc.textures.remove('shade-t');
    sc.textures.addCanvas('shade-t', c)?.setFilter(LINEAR);
    this.hi?.shader?.setTextures(['shade-h', 'shade-f', 'shade-t']);
  }
  // The town seen from above: every solid's footprint filled with how tall it reaches and whose it is, lowest first, so
  // the tallest wins where two overlap.
  field(stamp) {
    const sc = this.scene, size = (this.n || 144) * FIELD; this.fieldAt = stamp;
    let F = sc.textures.exists('shade-f') ? sc.textures.get('shade-f') : null;
    if (!F || F.width !== size) { if (F) sc.textures.remove('shade-f'); F = sc.textures.addDynamicTexture('shade-f', size, size); F.setFilter(NEAREST); this.hi?.shader?.setTextures(['shade-h', 'shade-f', 'shade-t']); }
    const all = [], kinds = KINDS.high; this.max = 0;
    for (const t of this.things.values()) {
      if (!kinds.includes(t.kind)) continue;
      if (t.foot?.cap !== t.cap) { // (its footprints are kept until it rises further)
        const list = [];
        for (const P of t.cast) {
          let top = 0; for (const p of P) top = Math.max(top, Math.min(t.cap, p[2]));
          if (top >= 2) list.push([t.base + top, t.mark, hull(P.map(([u, v]) => [(t.U + u) * FIELD, (t.V + v) * FIELD]))]);
        }
        t.foot = { cap: t.cap, list };
      }
      for (const f of t.foot.list) { this.max = Math.max(this.max, f[0]); all.push(f); }
    }
    all.sort((a, b) => a[0] - b[0]);
    const g = (this.fg ??= sc.make.graphics({}, false)).clear();
    for (const [zt, mark, o] of all) { g.fillStyle((Math.min(255, Math.round(zt / 2)) << 16) | (mark << 8), 1); for (let i = 2; i + 3 < o.length; i += 2) g.fillTriangle(o[0], o[1], o[i], o[i + 1], o[i + 2], o[i + 3]); }
    F.clear(); F.draw(g, 0, 0); F.render();
  }
  // The height map of a picture: its own (painted with it: see kit.js) or, for a tree, made here: each pixel as high as
  // it is above the picture's foot. null for anything else (it is read as the ground under it).
  heightKey(key, img) {
    const hk = key + '|h', T = this.scene.textures; if (T.exists(hk)) return hk;
    if ((this.noHeight ??= new Set()).has(key)) return null;
    const fr = T.getFrame(key), src = fr?.source?.image;
    if (!fr || !src || !(key.startsWith('tree') || key === 'bush')) { this.noHeight.add(key); return null; }
    const w = fr.cutWidth, h = fr.cutHeight, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
    x.drawImage(src, fr.cutX, fr.cutY, w, h, 0, 0, w, h); x.globalCompositeOperation = 'source-in';
    const foot = img.originY * h, k = 0.5, gr = x.createLinearGradient(0, foot + HZ / k, 0, foot - (510 - HZ) / k); // (z = (foot - y) * k px: drawn at 2x)
    gr.addColorStop(0, 'rgb(0,255,255)'); gr.addColorStop(1, 'rgb(255,255,255)'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
    T.addCanvas(hk, c); return hk;
  }
  destroy() {
    this.g.destroy(); this.img.destroy(); this.fg?.destroy(); this.hi?.out?.destroy(); this.hi?.shader?.destroy(); for (const r of this.recv.values()) r.g.destroy();
    for (const k of [this.key, 'shade-h', 'shade-f', 'shade-t', 'shade-o']) if (this.scene.textures.exists(k)) this.scene.textures.remove(k);
  }
}

// Auto: the finest shadows the device keeps up with. Fed each frame's length, it steps down a level when the frame rate
// stays under SLOW for a couple of seconds, and back up when it has stayed over FAST for a while. A level it had to step
// down from is not tried again for a while, longer each time, so it does not see-saw.
export class Auto {
  static SLOW = 40; static FAST = 55;
  constructor(level = 'high', top = 'high') { this.level = level; this.top = LEVELS.indexOf(top); // top: never finer than this
    this.fps = 60; this.low = 0; this.high = 0; this.wait = 0; this.ban = {}; this.tries = {}; this.t = 0; }
  // dt: seconds since the last frame. Returns the level to draw at.
  tick(dt) {
    if (!(dt > 0) || dt > 0.25) return this.level; // a hitch (a level changing, a hidden tab) says nothing about the drawing
    this.t += dt; this.fps += (1 / dt - this.fps) * Math.min(1, dt * 2); // (smoothed over about half a second)
    if (this.wait > 0) { this.wait -= dt; return this.level; }
    const i = LEVELS.indexOf(this.level);
    this.low = this.fps < Auto.SLOW ? this.low + dt : 0; this.high = this.fps > Auto.FAST ? this.high + dt : 0;
    if (this.low > 2 && i > 1) { const n = (this.tries[this.level] = (this.tries[this.level] ?? 0) + 1); this.ban[this.level] = this.t + 30 * 2 ** (n - 1); this.go(LEVELS[i - 1]); }
    else if (this.high > 8 && i < this.top && !(this.ban[LEVELS[i + 1]] > this.t)) this.go(LEVELS[i + 1]);
    return this.level;
  }
  go(level) { this.level = level; this.low = this.high = 0; this.wait = 1.5; this.fps = Math.max(this.fps, Auto.SLOW + 1); }
}
//# sourceURL=slop-town/src/shade.js
// What every part of the town's rules shares: the zones, the services and their cover maps, the maps a player can
// look at, and the small helpers for tile keys. No rules here (see sim.js for how the parts fit together).
export const ZONES = ['r', 'c', 'i'];
export const SERVICES = { school: 'edu', police: 'police', fire: 'fire', hospital: 'health' }; // civic kind -> its cover map
export const FIELDS = ['value', 'pollution', 'crime', 'edu', 'health', 'police', 'fire', 'power', 'water', 'road'];
export const K = (x, y) => `${x},${y}`, XY = (k) => k.split(',').map(Number);
export const clamp = (v, a = -1, b = 1) => Math.max(a, Math.min(b, v));
export const D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
export const BUILT = new Set(['building', 'built', 'abandoned', 'rubble']); // a lot in one of these has something standing on it
//# sourceURL=slop-town/src/sim-base.js
// Decay: a building under stress (see sim-stress.js) may be abandoned; an abandoned one is moved back into, or falls
// down to rubble. Fires start here too (they burn in sim-fire.js). Part of the town's rules: see sim.js.
import { weeklyRisk } from 'slop/sim-stress.js';

// --- decay: stressed buildings are abandoned; abandoned ones are moved back into, or fall down; fires ---
export function decay(city, dw) {
  const { E, stats: s } = city, A = E.decay.abandoned, F = E.fire;
  for (const L of city.lots.values()) {
    if (L.state === 'built') {
      const b = city.kinds[L.kind];
      L.dark = city.max(city.f.power, L) > 0 && (s.served.power >= 1 || city.rand() < s.served.power) ? 0 : L.dark + dw;
      L.dry = !b.needs.includes('water') || (city.max(city.f.water, L) > 0 && (s.served.water >= 1 || city.rand() < s.served.water)) ? 0 : L.dry + dw;
      const { st, why, parts } = city.stressOf(L); L.stress = st; L.why = why;
      if (city.rand() < weeklyRisk(city, st) * dw) {
        L.state = 'abandoned'; L.t = 0; L.occ = 0; L.cause = parts.reduce((a, p) => (p[1] > a[1] ? p : a), ['luck', 0])[0]; // the heaviest trouble
        city.say('abandoned', L.cause, L); continue;
      }
      if (city.kindled && !L.fire && city.rand() < F.per_week * dw * (L.zone === 'i' ? F.industry_factor : 1)) city.ignite(L); // (kindled: the town has had a fire station)
    } else if (L.state === 'abandoned') {
      L.t += dw; L.dark = L.dry = 0;
      const { st, why } = city.stressOf(L); L.stress = st; L.why = why;
      if (st <= (A.recover_below_stress ?? 0) && !L.fire && city.dem[L.zone] > A.recover_min_demand && city.rand() < A.recover_per_week * dw) { L.state = 'built'; L.t = 0; L.occ = E.growth.occupancy_start; }
      else if (L.t >= A.rubble_after_weeks) { L.state = 'rubble'; L.t = 0; }
    }
  }
}
//# sourceURL=slop-town/src/sim-decay.js
// Demand: how much the town wants more homes (r), shops (c) and industry (i), from -1 to 1. Part of the town's rules:
// see sim.js.
import { SERVICES, ZONES, clamp } from 'slop/sim-base.js';

// how this kind of map scales one of the numbers below (see maps in economy.json)
const mapScale = (city, key) => city.E.maps?.[city.t.kind]?.[key] ?? 1;

// --- demand: what the town wants more of, eased so it never jumps ---
export function demand(city, dw) {
  const { E, stats: s } = city, D = E.demand, T = E.tax, W = E.time.weeks_per_year;
  const tax = (z) => (city.tax[z] - T.rate.neutral) * T.demand_per_point * T.zone_sensitivity[z];
  const parks = [...city.civics.values()].filter((c) => E.decor[c.kind]).length;
  const exports = D.i.export_jobs * mapScale(city, 'export_jobs') + D.i.export_growth_per_year * mapScale(city, 'export_growth_per_year') * city.week / W;
  const cWant = D.c.per_resident * mapScale(city, 'per_resident') * s.residents, iWant = D.i.per_resident * s.residents + exports;
  city.raw = {
    r: Math.max(D.r.floor, D.r.base * Math.max(0, 1 - s.residents / D.r.base_fades_by_residents)) + D.r.jobs_weight * (s.jobsAll - s.workers) / Math.max(s.workers, 40) + tax('r')
      + D.services.per_covered_share * s.homes.cover + Math.min(D.parks.max, parks * D.parks.per_park_per_100_residents * 100 / Math.max(100, s.residents))
      + D.r.pollution_per_point * s.homes.pollution + D.r.crime_per_point * s.homes.crime + D.r.traffic_per_point * s.homes.traffic
      + ['water', ...Object.keys(SERVICES)].reduce((a, k) => a + E.demands[k].demand_per_share * city.expects(k) * s.unserved[k], 0), // word gets round that there is no water, or no school
    c: (cWant - s.jobs.c) / Math.max(cWant, 10) + tax('c') + D.c.crime_per_point * s.homes.crime,
    i: (iWant - s.jobs.i) / Math.max(iWant, 20) + tax('i'),
  };
  const ease = 1 - 0.5 ** (dw / D.ease_half_life_weeks);
  for (const z of ZONES) city.dem[z] += (clamp(city.raw[z]) - city.dem[z]) * ease;
}
//# sourceURL=slop-town/src/sim-demand.js
// Fire: a building catches fire and burns for a while; how it ends depends on how well a fire station reaches it.
// Part of the town's rules: see sim.js.
import { K } from 'slop/sim-base.js';

// --- fire ---
// A building catches fire. What becomes of it is settled here, by how well the fire service reaches it: 'saved' (an
// engine gets there in time), 'contained' (too late for this building, but the fire goes no further) or 'wild' (nobody
// comes). by: the station that answers, for the picture. from: the building it jumped from, if it did.
export function ignite(city, L, from = null) {
  const F = city.E.fire, odds = (m) => Math.min(1, city.max(m, L)) / F.full_at_cover, roll = city.rand();
  const fate = roll < odds(city.f.fire) ? 'saved' : roll < odds(city.f.contain) ? 'contained' : 'wild';
  L.fire = { t: 0, fate, by: fate === 'wild' ? null : city.station(L) };
  city.say('fire-start', L.kind, L); Object.assign(city.events.at(-1), { key: L.key, fate, spread: !!from });
}
// the working fire station nearest a lot (its id), or null
export function station(city, L) {
  let best = null, at = Infinity;
  for (const c of city.civics.values()) if (c.kind === 'fire' && c.works) { const d = Math.hypot(c.x + c.a / 2 - L.x - L.a / 2, c.y + c.b / 2 - L.y - L.b / 2); if (d < at) { at = d; best = c.id; } }
  return best;
}
// the buildings a fire could jump to: those standing on lots that touch this one (a road between them stops it)
export function beside(city, L) {
  const out = new Set();
  for (let j = -1; j <= L.b; j++) for (let i = -1; i <= L.a; i++) { const N = city.lotAt.get(K(L.x + i, L.y + j)); if (N && N !== L && !N.fire && (N.state === 'built' || N.state === 'abandoned')) out.add(N); }
  return out;
}
// Fires burn on: a saved building is put out (and half emptied), the others burn down; a wild one may jump first.
export function burn(city, dw) {
  const F = city.E.fire;
  for (const L of [...city.lots.values()]) {
    const fi = L.fire; if (!fi) continue;
    if (city.lots.get(L.key) !== L || (L.state !== 'built' && L.state !== 'abandoned')) { L.fire = null; continue; }
    fi.t += dw;
    if (fi.fate === 'saved') {
      if (fi.t >= F.put_out_weeks) { L.fire = null; if (L.state === 'built') L.occ = Math.max(Math.min(L.occ, city.E.growth.occupancy_start), L.occ * F.saved_occupancy); city.say('fire-out', L.kind, L); }
      continue;
    }
    if (fi.fate === 'wild') for (const N of city.beside(L)) if (city.rand() < F.spread_per_week * dw) city.ignite(N, L);
    if (fi.t >= F.burn_weeks) { L.fire = null; L.state = 'rubble'; L.t = 0; L.occ = 0; city.say('fire', L.kind, L); }
  }
}
//# sourceURL=slop-town/src/sim-fire.js
// Growth: empty lots start building, building sites are finished, new buildings fill up; and redevelopment, where
// small buildings give way to bigger ones. Part of the town's rules: see sim.js.
import { K } from 'slop/sim-base.js';
import { flatEnough, makeLot, lotKey } from 'slop/lots.js';

// --- growth: empty lots start building, sites get finished, buildings fill up ---
export function grow(city, dw) {
  const G = city.E.growth; let split = false;
  for (const L of [...city.lots.values()]) {
    if (L.state === 'building') { L.t -= dw; if (L.t <= 0) { L.state = 'built'; L.t = 0; L.occ = G.occupancy_start; } continue; }
    if (L.state === 'built') { L.occ = Math.min(1, L.occ + dw / G.occupancy_fill_weeks); continue; }
    if (L.state !== 'empty' && L.state !== 'rubble') continue;
    const d = city.dem[L.zone];
    L.why = !city.nearRoad(L) ? ['road'] : !(city.max(city.f.power, L) > 0) ? ['power'] : d <= 0 ? ['demand'] : [];
    if (L.why.length) continue;
    const lv = city.lotValue(L);
    if (city.rand() >= G.per_week * dw * d * (0.5 + lv / 100) * (L.state === 'rubble' ? G.rubble_factor : 1)) continue;
    const pick = city.choose(L, lv);
    if (pick.kind) city.begin(L, pick.kind, pick.value);
    else { city.tiles(L, (_, x, y) => city.caps.set(K(x, y), pick.cap)); L.state = 'empty'; split = true; }
  }
  if (split) city.repack();
}

// --- redevelopment: when demand is strong, small buildings give way to one bigger one, and a 2x2 on land that has
// gone up in value is rebuilt as the better building ---
export function upgrade(city, dw) {
  const G = city.E.growth;
  for (const L of [...city.lots.values()]) {
    if (L.state !== 'built' || L.fire || L.occ < 1 || city.dem[L.zone] < G.upgrade_min_demand || city.rand() >= G.upgrade_per_week * dw || city.lots.get(L.key) !== L) continue;
    if (city.merge(L, 3) || city.merge(L, 2) || L.size !== '2x2') continue;
    const pick = city.choose(L), worth = (k) => city.kinds[k].pop * city.rate(k);
    if (pick.kind && pick.kind !== L.kind && worth(pick.kind) > worth(L.kind)) city.begin(L, pick.kind, pick.value);
  }
}
export function merge(city, L, side) {
  if (L.a * L.b >= side * side) return false;
  const x0 = L.x - (L.x % side), y0 = L.y - (L.y % side), old = new Set(); let was = 0;
  for (let j = 0; j < side; j++) for (let i = 0; i < side; i++) {
    const o = city.lotAt.get(K(x0 + i, y0 + j));
    if (!o || o.fire || o.zone !== L.zone || o.a * o.b >= side * side || !['built', 'empty', 'rubble'].includes(o.state) || o.x < x0 || o.y < y0 || o.x + o.a > x0 + side || o.y + o.b > y0 + side) return false;
    old.add(o);
  }
  if (!flatEnough(city.t, x0, y0, side, side)) return false;
  const M = { ...makeLot(city.t, city.seed, x0, y0, side, side, L.zone), state: 'empty' }, pick = city.choose(M);
  for (const o of old) was += o.state === 'built' ? city.kinds[o.kind].pop * city.rate(o.kind) : 0;
  if (!pick.kind || city.kinds[pick.kind].pop * city.rate(pick.kind) <= was) return false;
  for (const o of old) city.lots.delete(o.key);
  M.key = lotKey(M); city.lots.set(M.key, M); city.tiles(M, (_, x, y) => { city.lotAt.set(K(x, y), M); city.caps.delete(K(x, y)); });
  city.begin(M, pick.kind, pick.value); city.sortLots();
  return true;
}
//# sourceURL=slop-town/src/sim-growth.js
// The town's maps, worked out afresh from what stands on it: who has a road, power and water, what each service
// covers, pollution, crime and land value (survey); and the head counts (census). Both read the city and write only
// city.f, city.supply, city.wet and city.stats. Part of the town's rules: see sim.js.
import { SERVICES, K, XY, clamp, D4 } from 'slop/sim-base.js';

// The survey runs every tick and is most of the rules' work, so its loops are written out flat. Tile keys are looked up
// once each, and a disc (all its middles are on a tile or half way between two) is a list of the tiles it touches as
// steps from its middle's tile, with their distances, in the order City.disc goes through them.
const at = new Map(), spot = (k) => { let v = at.get(k); if (!v) at.set(k, v = XY(k)); return v; };
const rings = new Map();
function ring(fx, fy, r) {
  const key = `${fx},${fy},${r}`; let o = rings.get(key); if (o) return o;
  const X = [], Y = [], D = [];
  for (let j = Math.floor(fy - r); j <= Math.ceil(fy + r); j++) for (let i = Math.floor(fx - r); i <= Math.ceil(fx + r); i++) { const d = Math.hypot(i - fx, j - fy); if (d <= r) { X.push(i); Y.push(j); D.push(d); } }
  rings.set(key, o = { X: Int16Array.from(X), Y: Int16Array.from(Y), D: Float64Array.from(D), fade: Float64Array.from(D, (d) => 1 - d / (r + 1)), cover: Float64Array.from(D, (d) => 1 - 0.5 * (d / r) ** 2) }); return o;
}
// m[tile] += amount, thinning out with distance (faded) or the same all over
function spread(n, m, cx, cy, r, amount, faded = true) {
  const x = Math.floor(cx), y = Math.floor(cy), { X, Y, fade } = ring(cx - x, cy - y, r);
  for (let k = 0; k < X.length; k++) { const i = x + X[k], j = y + Y[k]; if (i >= 0 && j >= 0 && i < n && j < n) m[j * n + i] += faded ? amount * fade[k] : amount; }
}
// m[tile] is at least s, falling to half at the edge
function reachOut(n, m, cx, cy, r, s) {
  const x = Math.floor(cx), y = Math.floor(cy), { X, Y, cover } = ring(cx - x, cy - y, r);
  for (let k = 0; k < X.length; k++) { const i = x + X[k], j = y + Y[k]; if (i >= 0 && j >= 0 && i < n && j < n) { const v = s * cover[k]; if (v > m[j * n + i]) m[j * n + i] = v; } }
}
const seas = new WeakMap(), sea = (city) => { let w = seas.get(city.t); if (!w) { const n = city.n; seas.set(city.t, w = new Uint8Array(n * n)); for (let i = 0; i < n * n; i++) w[i] = city.water(i % n, Math.floor(i / n)) ? 1 : 0; } return w; };
// m[tile] = 1 for every tile within r of (x, y), as a square
function mark(n, m, x, y, r) { const a = Math.max(0, x - r), b = Math.min(n - 1, x + r), e = Math.min(n - 1, y + r); for (let j = Math.max(0, y - r); j <= e; j++) m.fill(1, j * n + a, j * n + b + 1); }

// --- the maps: who has a road, power and water, what each service covers, pollution, crime, land value ---
const kept = new WeakMap(); // city.f -> what the roads, power, water and parks in it were worked out from
export function survey(city) {
  const { n, f, E } = city, n2 = n * n, reach = E.zoning.road_reach_tiles;
  // Roads, power, water and parks change only when something is built, zoned or taken down: until then they stand.
  const from = [city.mapVer, city.roadVer, city.zones.size, city.roads.size, city.lines.size, city.pipes.size, ...city.civics.keys()].join(), stands = kept.get(f) === from; let q = [];
  if (!stands) {
  // roads: steps over land from the nearest road tile
  f.road.fill(255);
  for (const k of city.roads) { const [x, y] = spot(k); f.road[y * n + x] = 0; q.push(y * n + x); }
  for (let h = 0; h < q.length; h++) {
    const i = q[h], d = f.road[i], x = i % n, y = (i - x) / n; if (d >= reach) continue;
    for (const [dx, dy] of D4) { const X = x + dx, Y = y + dy, j = Y * n + X; if (city.inb(X, Y) && !city.water(X, Y) && f.road[j] === 255) { f.road[j] = d + 1; q.push(j); } }
  }
  }
  city.folk.traffic(); // the cars on every road, from who works where: f.traffic on the road itself, f.jam on it and the tiles beside it
  if (!stands) {
  // power: starts at the plants, runs along lines tile to tile, and hops up to reach tiles between zoned land and
  // civic buildings; everything within reach of a live tile has power
  f.power.fill(0);
  const cond = new Uint8Array(n2), on = new Uint8Array(n2), pr = E.networks.power.reach_tiles; q = [];
  for (const k of city.zones.keys()) { const [x, y] = spot(k); cond[y * n + x] = 1; }
  for (const k of city.lines) { const [x, y] = spot(k); cond[y * n + x] = 2; }
  let pHave = 0;
  for (const c of city.civics.values()) {
    const u = E.utilities[c.kind], plant = u?.makes === 'power';
    if (plant) pHave += u.units;
    city.tiles(c, (i) => { cond[i] = 1; if (plant) { on[i] = 1; q.push(i); } });
  }
  for (let h = 0; h < q.length; h++) {
    const i = q[h], x = i % n, y = (i - x) / n;
    const x0 = Math.max(0, x - pr), x1 = Math.min(n - 1, x + pr), y1 = Math.min(n - 1, y + pr), land = cond[i] === 1, power = f.power;
    for (let v = Math.max(0, y - pr); v <= y1; v++) for (let j = v * n + x0, e = v * n + x1; j <= e; j++) { power[j] = 1; if (!on[j] && (cond[j] === 1 || (cond[j] === 2 && land))) { on[j] = 1; q.push(j); } } // land and buildings carry power on to the next land, and on to a line beyond them
    for (const [dx, dy] of D4) { const X = x + dx, Y = y + dy, j = Y * n + X; if (city.inb(X, Y) && cond[j] === 2 && !on[j]) { on[j] = 1; q.push(j); } }
  }
  // water: from working pumps and towers, along pipes tile to tile; everything within reach of a wet pipe has water
  f.water.fill(0);
  const wet = new Uint8Array(n2), wr = E.networks.pipe.reach_tiles; let wHave = 0; q = [];
  const pipe = (x, y) => { const j = y * n + x; if (city.inb(x, y) && !wet[j] && city.pipes.has(K(x, y))) { wet[j] = 1; q.push(j); } };
  for (const c of city.civics.values()) {
    const u = E.utilities[c.kind]; if (u?.makes !== 'water') continue;
    c.works = !u.needs_power || city.max(f.power, c) > 0; if (!c.works) continue;
    wHave += u.units;
    city.tiles(c, (i, x, y) => { mark(n, f.water, x, y, wr); pipe(x, y); for (const [dx, dy] of D4) pipe(x + dx, y + dy); });
  }
  for (let h = 0; h < q.length; h++) { const i = q[h], x = i % n, y = (i - x) / n; mark(n, f.water, x, y, wr); for (const [dx, dy] of D4) pipe(x + dx, y + dy); }
  city.supply = { power: pHave, water: wHave }; city.wet = wet; // wet: the pipes that carry water
  }
  // services: each working one covers a disc, strongest at its door; short of room for everyone, it covers less well
  const S = E.services, res = city.stats?.residents ?? 0, room = {};
  for (const c of city.civics.values()) if (c.kind in SERVICES) { c.works = city.nearRoad(c) && city.max(f.power, c) > 0; if (c.works) room[c.kind] = (room[c.kind] || 0) + (S[c.kind].capacity_residents || Infinity); }
  for (const k of Object.values(SERVICES)) f[k].fill(0);
  if (!stands) f.park.fill(0); f.contain.fill(0);
  for (const c of city.civics.values()) {
    const cx = c.x + c.a / 2 - 0.5, cy = c.y + c.b / 2 - 0.5;
    if (c.kind in SERVICES) {
      if (!c.works) continue;
      const s = city.funding[c.kind] ** S.funding.strength_exponent * Math.min(1, room[c.kind] / Math.max(1, res)), m = f[SERVICES[c.kind]], r = S[c.kind].radius;
      reachOut(n, m, cx, cy, r, s);
      if (c.kind === 'fire') { reachOut(n, f.contain, cx, cy, S.fire.contain_radius, s); } // the wider ring: too far to save a building, near enough to stop the fire there
    } else if (!stands && E.decor[c.kind]) { const p = E.decor[c.kind]; city.disc(cx, cy, p.radius, (j, d) => { f.park[j] += p.land_value * (1 - d / (p.radius + 1)); }); }
  }
  kept.set(f, from);
  // pollution: from every working factory and power station, thinning out with distance
  const P = E.pollution; f.pollution.fill(0);
  const smoke = (o, amount, r) => spread(n, f.pollution, o.x + o.a / 2 - 0.5, o.y + o.b / 2 - 0.5, r, amount);
  for (const L of city.lots.values()) { const b = L.state === 'built' && city.kinds[L.kind]; if (b?.pollution) smoke(L, b.pollution * Math.max(0.3, L.occ), P.building_radius + (L.a > 2 ? P.big_extra_radius : 0)); }
  for (const c of city.civics.values()) { const u = E.utilities[c.kind]; if (u?.pollution) smoke(c, u.pollution, u.pollution_radius); }
  // crime: where people and jobs are crowded together and around derelict buildings; police and schooling cut it
  const C = E.crime, near = new Float32Array(n2), ind = f.ind.fill(0), ab = new Float32Array(n2), A = E.decay.abandoned, LV = E.land_value;
  for (const L of city.lots.values()) {
    const cx = L.x + L.a / 2 - 0.5, cy = L.y + L.b / 2 - 0.5;
    const pts = L.state === 'built' ? city.pop(L) * (L.zone === 'r' ? C.per_resident : C.per_job) : L.state === 'abandoned' ? A.crime : L.state === 'rubble' ? A.crime / 2 : 0;
    if (pts) spread(n, near, cx, cy, C.radius, pts);
    if (L.state === 'abandoned') spread(n, ab, cx, cy, A.radius + L.a / 2, A.land_value_hit, false);
    if (L.zone === 'i' && L.state === 'built') city.tiles(L, (_, x, y) => mark(n, ind, x, y, LV.industry_next_to_homes.radius));
  }
  const idle = 1 + C.unemployment_weight * (city.stats?.unemployment ?? 0), cut = S.police.crime_cut;
  for (let i = 0; i < n2; i++) {
    f.pollution[i] = Math.min(100, f.pollution[i]);
    f.crime[i] = Math.min(100, near[i] * idle * (1 - C.education_cut * f.edu[i]) * (1 - cut * f.police[i]));
  }
  // land value
  const { value, road, edu, police, fire, health, park, pollution, crime, jam } = f, { shore, height } = city, wetland = sea(city);
  const base = LV.base, front = LV.waterfront.value, up = LV.height_per_level, near1 = LV.road_within_1, vs = S.school.land_value, vp = S.police.land_value, vf = S.fire.land_value, vh = S.hospital.land_value, pm = LV.parks_max, pp = LV.pollution_per_point, cp = LV.crime_per_point, ih = LV.industry_next_to_homes.value, am = LV.abandoned_max, tp = LV.traffic_per_point;
  for (let i = 0; i < n2; i++) value[i] = wetland[i] ? 0 : clamp(base + shore[i] * front + height[i] * up + (road[i] <= 1 ? near1 : 0)
    + edu[i] * vs + police[i] * vp + fire[i] * vf + health[i] * vh + Math.min(pm, park[i]) + pollution[i] * pp + crime[i] * cp + ind[i] * ih + Math.max(am, ab[i]) + jam[i] * tp, 0, 100);
}

// --- head counts ---
const without = (o, L, p) => { o.p += p; o.x += (L.x + L.a / 2) * p; o.y += (L.y + L.b / 2) * p; };
export function census(city) {
  const s = { residents: 0, jobs: { c: 0, i: 0 }, lots: { empty: 0, building: 0, built: 0, abandoned: 0, rubble: 0 }, need: { power: 0, water: 0 }, tiles: { r: 0, c: 0, i: 0 } };
  const sum = { value: 0, pollution: 0, crime: 0, traffic: 0, cover: 0, edu: 0, health: 0, police: 0, fire: 0 }; let homes = 0, calm = 0, standing = 0;
  const min = city.E.services.cover_min, lack = Object.fromEntries(['water', ...Object.keys(SERVICES)].map((k) => [k, { p: 0, x: 0, y: 0 }])); // the residents out of each service's reach, and where they live
  for (const z of city.zones.values()) s.tiles[z]++;
  for (const L of city.lots.values()) {
    s.lots[L.state]++;
    if (L.state === 'abandoned') standing++; // an empty building counts against the town's mood in full
    if (L.state !== 'built') continue;
    standing++; calm += Math.min(1, L.stress / 0.9);
    const b = city.kinds[L.kind], p = city.cap(L) * L.occ;
    if (L.zone === 'r') { s.residents += p; homes += p; sum.value += city.avg(city.f.value, L) * p; sum.pollution += city.avg(city.f.pollution, L) * p; sum.crime += city.avg(city.f.crime, L) * p; sum.traffic += city.max(city.f.jam, L) * p; if (!city.watered(L)) without(lack.water, L, p); for (const [kind, k] of Object.entries(SERVICES)) { const v = Math.min(1, city.max(city.f[k], L)); sum[k] += v * p; sum.cover += v / 4 * p; if (v < min) without(lack[kind], L, p); } }
    else s.jobs[L.zone] += p;
    if (city.max(city.f.power, L) > 0) s.need.power += b.power;
    if (city.max(city.f.water, L) > 0) s.need.water += b.water;
  }
  s.workers = s.residents * city.E.demand.participation; s.jobsAll = s.jobs.c + s.jobs.i;
  s.unemployment = s.workers > city.E.decay.stress.no_jobs.min_people ? Math.max(0, (s.workers - s.jobsAll) / s.workers) : 0;
  s.vacancy = s.jobsAll > city.E.decay.stress.no_jobs.min_people ? Math.max(0, (s.jobsAll - s.workers) / s.jobsAll) : 0;
  s.served = { power: s.need.power ? Math.min(1, city.supply.power / s.need.power) : 1, water: s.need.water ? Math.min(1, city.supply.water / s.need.water) : 1 };
  s.unserved = {}; s.unservedAt = {}; // the share of residents with no school (fire station, ...) in reach, and the middle of where they live
  for (const [k, o] of Object.entries(lack)) { s.unserved[k] = homes ? o.p / homes : 0; s.unservedAt[k] = o.p ? [o.x / o.p, o.y / o.p] : null; }
  s.homes = Object.fromEntries(Object.entries(sum).map(([k, v]) => [k, homes ? v / homes : 0])); // what the average resident lives with
  s.mood = standing ? 1 - (calm + s.lots.abandoned) / standing : null; // 1 is content, 0 is leaving; nothing to say before there is a town
  s.abandoned = s.lots.abandoned / Math.max(1, s.lots.built + s.lots.abandoned);
  city.stats = s;
}
//# sourceURL=slop-town/src/sim-maps.js
// Money: the year's taxes less upkeep and interest, a share of it every tick, banked at the end of each month; and
// bankruptcy. Part of the town's rules: see sim.js.

// --- money: a share of the year's taxes and upkeep builds up every tick and is banked at the end of each month ---
export function money(city, dw) {
  const { E } = city, W = E.time.weeks_per_year, N = E.networks, income = { r: 0, c: 0, i: 0 }, upkeep = { roads: city.roads.size * N.road.upkeep + city.bridges.size * (N.road.bridge.upkeep - N.road.upkeep), power: city.lines.size * N.power.upkeep, water: city.pipes.size * N.pipe.upkeep, services: 0, parks: 0 };
  for (const L of city.lots.values()) if (L.state === 'built') { const b = city.kinds[L.kind]; income[L.zone] += city.cap(L) * L.occ * E.tax.per_capita[L.zone] * city.rate(L.kind) * city.tax[L.zone] / 100; }
  for (const c of city.civics.values()) {
    const u = city.spec(c.kind);
    if (E.utilities[c.kind]) upkeep[u.makes] += u.upkeep; else if (E.decor[c.kind]) upkeep.parks += u.upkeep; else upkeep.services += u.upkeep * city.funding[c.kind];
  }
  const interest = city.coins < 0 ? -city.coins * E.start.debt.interest_per_year : 0, tot = (o) => Object.values(o).reduce((a, v) => a + v, 0);
  const net = tot(income) - tot(upkeep) - interest;
  city.budget = { income, upkeep, interest, net, in: tot(income), out: tot(upkeep) + interest };
  city.accrued += net * dw / W; city.yearNet += net * dw / W; // banked at the end of the month
  const debt = E.start.debt;
  city.low = city.coins < debt.bankrupt_at ? city.low + dw : 0;
  if (dw && city.low >= debt.bankrupt_after_weeks_below && !city.lost) { city.lost = true; city.say('bankrupt', ''); }
}
//# sourceURL=slop-town/src/sim-money.js
// Stress: each building's troubles this week, one rule per trouble, added up. A built building's stress sets its
// chance of being abandoned (see weeklyRisk; decay in sim-decay.js rolls it); an abandoned one with any stress left is
// not moved back into. Part of the town's rules: see sim.js.
//
// Every rule is { id, of(city, L, so_far) } and gives back a list of [why, stress] (empty when the building is fine
// on that count). The order of the rules is the order of the reasons a building gives (the inspector and the
// "Abandoned" pop-up go by weight instead; equal weights keep this order), so a new rule goes where its reason should rank. Every number comes from E.decay.stress.
import { SERVICES } from 'slop/sim-base.js';

const one = (why, v) => [[why, v]], none = [];

export const RULES = [
  { id: 'road', of: (c, L) => (!c.nearRoad(L) ? one('road', c.E.decay.stress.no_road) : none) },
  { id: 'power', of: (c, L) => { const T = c.E.decay.stress.no_power_after_weeks; return L.dark >= T.weeks ? one('power', T.stress) : none; } },
  { id: 'water', of: (c, L) => { const T = c.E.decay.stress.no_water_after_weeks; return L.dry >= T.weeks ? one('water', T.stress) : none; } },
  // a service the building's own kind needs (a school for the better homes, ...) is out of reach
  { id: 'lost-need', of: (c, L) => c.missing(L.kind, L).filter((m) => m in SERVICES).map((m) => [m, c.E.decay.stress.lost_a_need]) },
  // what a town this size expects to have near home, from E.demands: more the bigger the town
  { id: 'expected-service', of: (c, L, so) => {
    if (L.zone !== 'r') return none;
    const out = [];
    if (!so.includes('water') && !c.watered(L) && c.expects('water') > 0) out.push(['water', c.E.demands.water.stress * c.expects('water')]);
    for (const k of Object.keys(SERVICES)) { const e = c.expects(k); if (e > 0 && !so.includes(k) && !(c.max(c.f[SERVICES[k]], L) >= c.E.services.cover_min)) out.push([k, c.E.demands[k].stress * e]); }
    return out;
  } },
  { id: 'demand', of: (c, L) => { const d = c.dem[L.zone], T = c.E.decay.stress.negative_demand; return d < T.per_point_below ? one('demand', (T.per_point_below - d) * T.stress_per_point) : none; } },
  { id: 'tax', of: (c, L) => { const T = c.E.decay.stress.tax_above, t = c.tax[L.zone]; return t > T.rate ? one('tax', (t - T.rate) * T.stress_per_point * c.E.tax.wealth_sensitivity[c.kinds[L.kind].wealth]) : none; } },
  { id: 'pollution', of: (c, L) => { const T = c.E.decay.stress.pollution_on_homes_above; return L.zone === 'r' && c.avg(c.f.pollution, L) > T.level ? one('pollution', T.stress) : none; } },
  { id: 'crime', of: (c, L) => { const T = c.E.decay.stress.crime_above; return c.avg(c.f.crime, L) > T.level ? one('crime', T.stress) : none; } },
  // the busier the road outside, the less anyone wants to stay
  { id: 'traffic', of: (c, L) => { const T = c.E.decay.stress.traffic_above, j = c.max(c.f.jam, L) - T.level; return j > 0 ? one('traffic', j * T.stress_per_point) : none; } },
  { id: 'jobs', of: (c, L) => { const T = c.E.decay.stress.no_jobs; return L.zone === 'r' && c.stats.unemployment > T.unemployment_above ? one('jobs', T.stress) : none; } },
  { id: 'workers', of: (c, L) => { const T = c.E.decay.stress.no_workers; return L.zone !== 'r' && c.stats.vacancy > T.vacancy_above ? one('workers', T.stress) : none; } },
];

// A building's troubles this week: { st (all of them added up), why (each reason, in rule order), parts ([why, stress]) }
export function stressOf(city, L, rules = RULES) {
  const why = [], parts = []; let st = 0;
  for (const r of rules) for (const [w, v] of r.of(city, L, why)) { st += v; why.push(w); parts.push([w, v]); }
  return { st, why, parts };
}

// Bad luck: the chance a week that any building is abandoned for no reason at all. None while the town is new.
export function luck(city) { const E = city.E; return city.week < E.onboarding.calm_weeks ? 0 : E.decay.base_per_week; }
// How much of a building's stress counts towards leaving: all of it, or no more than E.decay.stress_ceiling if that is
// set, so a building with many troubles at once is not certain to go
export function felt(city, st) { const c = city.E.decay.stress_ceiling; return c == null ? st : Math.min(st, c); }
// A built building's chance a week of being abandoned, at stress st
export function weeklyRisk(city, st) { return luck(city) + felt(city, st) * city.E.decay.per_stress; }

// Why a building is in the state it is, for the inspector, debugging and tuning:
// { state, stress, felt, risk (chance a week of being abandoned), yearly (the same over a year, if nothing changed),
//   parts: [{ why, stress, share }] most first }
export function explain(city, L) {
  const { st, parts } = stressOf(city, L), risk = L.state === 'built' ? weeklyRisk(city, st) : 0;
  return {
    key: L.key, kind: L.kind, zone: L.zone, state: L.state, stress: st, felt: felt(city, st), risk, yearly: 1 - (1 - risk) ** city.E.time.weeks_per_year, luck: luck(city),
    parts: parts.map(([why, v]) => ({ why, stress: v, share: st ? v / st : 0 })).sort((a, b) => b.stress - a.stress),
  };
}
//# sourceURL=slop-town/src/sim-stress.js
// The order a tick runs the town's rules in. Each system is { name, step(city, dw) } and changes the city in place;
// after them all the city settles (its maps, head counts and money are brought up to date: see City.settle).
//
// A City may be made with only some of them (new City(E, terrain, { systems: ['growth'] })), so a test can watch one
// rule at work without the others moving the town under it. The order matters: the town's dice are rolled in it, so
// changing it changes every game (the baseline will show by how much).
import { demand } from 'slop/sim-demand.js';
import { grow, upgrade } from 'slop/sim-growth.js';
import { decay } from 'slop/sim-decay.js';
import { burn } from 'slop/sim-fire.js';

export const SYSTEMS = [
  { name: 'demand', step: demand }, // what the town wants more of (eases towards it)
  { name: 'growth', step: grow }, // empty lots start building; sites finish; buildings fill up
  { name: 'decay', step: decay }, // stressed buildings are abandoned; abandoned ones recover or fall down; fires start
  { name: 'fire', step: burn }, // fires burn on: put out, burn down, or spread
  { name: 'upgrade', step: upgrade }, // small buildings give way to bigger ones
  { name: 'people', step: (city) => city.folk.step() }, // households move in and out, find work (people.js)
];
export const SYSTEM_NAMES = SYSTEMS.map((s) => s.name);

// the systems a City runs, from a list of names (all of them, in order, without one)
export function pickSystems(names) {
  if (!names) return SYSTEMS;
  for (const n of names) if (!SYSTEM_NAMES.includes(n)) throw new Error(`no system '${n}': there are ${SYSTEM_NAMES.join(', ')}`);
  return SYSTEMS.filter((s) => names.includes(s.name));
}
//# sourceURL=slop-town/src/sim-systems.js
// The town's rules. No drawing and no browser here: a City holds the map's zones, roads, power lines, pipes, civic
// buildings and lots, and tick() moves it on a quarter of a week. Every number comes from economy.json (E).
//
//   const city = new City(E, terrain, { seed, mode });
//   city.apply('r', [[10, 10], [11, 10]]);       // zone two tiles (plan() gives the cost without doing it)
//   city.apply('road', tiles); city.apply('powerstation', [[20, 12]]); city.apply('demolish', tiles);
//   city.advance(40);                            // a year
//   city.f.value / .pollution / .crime / .edu ...  one number per tile: the maps the player can look at
//
// What drives what:
//   road, power, water     a lot grows only within reach of a road and of power; bigger buildings also need water
//   services (cover 0..1)  school -> education, hospital -> health, police, fire: they unlock the better buildings,
//                          lift land value, cut crime and fires
//   pollution              from industry and power stations; lowers land value, drives people from homes
//   crime                  from crowding, empty jobs and derelict buildings; police and schools cut it
//   land value             picks which building a 2x2 lot gets and whether a 3x3 can be built; speeds growth
//   demand (r, c, i)       jobs against workers, shops and factories against residents, moved by tax
//   stress                 each building's troubles added up: its chance of being abandoned
//   people and traffic     every home's people are somebody, with a job to drive to (people.js); the cars on each
//                          road are counted, and a jammed street drags down the land beside it and wears on its buildings
//   fire                   a building catches fire and burns for a while. Close to a fire station the fire is put
//                          out and the building saved; further out (the station's second, wider ring) the building
//                          is lost but the fire is held there; beyond that it may jump to the buildings beside it.
//                          No fire starts until the town has had a fire station (see onboarding in economy.json)
//   what residents demand  past a certain size the town expects a school, a fire station, police and a hospital: homes
//                          out of their reach are under stress and fewer people want to move in (demands)
//   bridges                a road over water is a bridge: dearer to build and keep. Pipes and power lines may follow it
//
// Where each rule lives (every one a plain function of the city, so it can be tested on its own):
//   sim-maps.js     survey (the maps) and census (the head counts)    sim-demand.js   demand
//   sim-growth.js   growth and redevelopment                           sim-stress.js   stress, one rule per trouble
//   sim-decay.js    abandonment, recovery, rubble; fires starting     sim-fire.js     fires burning
//   sim-money.js    taxes, upkeep, bankruptcy                          sim-systems.js  the order a tick runs them in
import { packLots, makeLot, lotKey, flatEnough, span, hash } from 'slop/lots.js';
import { People } from 'slop/people.js';
import { ZONES, SERVICES, FIELDS, K, XY, clamp, D4, BUILT } from 'slop/sim-base.js';
import { survey, census } from 'slop/sim-maps.js';
import { demand } from 'slop/sim-demand.js';
import { grow, upgrade, merge } from 'slop/sim-growth.js';
import { stressOf, explain } from 'slop/sim-stress.js';
import { decay } from 'slop/sim-decay.js';
import { ignite, station, beside, burn } from 'slop/sim-fire.js';
import { money } from 'slop/sim-money.js';
import { pickSystems } from 'slop/sim-systems.js';

export { ZONES, SERVICES, FIELDS };

export class City {
  // systems: the names of the rules a tick runs (see sim-systems.js); all of them unless a test says otherwise
  constructor(E, terrain, { seed = 1, mode = 'normal', systems } = {}) {
    const n = terrain.length, n2 = n * n;
    this.systems = pickSystems(systems);
    Object.assign(this, { E, t: terrain, n, seed, mode, ticks: 0, lost: false, low: 0, yearNet: 0, spent: 0, nextId: 1, accrued: 0, lastMonth: 0, refunded: 0, roadVer: 0, mapVer: 0, kindled: !E.onboarding.fires_wait_for_first_station });
    this.rs = (Math.imul(seed | 0, 2654435761) + 12345) >>> 0;
    this.coins = E.start.coins[mode] ?? E.start.coins.normal;
    this.tax = { r: E.tax.rate.default, c: E.tax.rate.default, i: E.tax.rate.default };
    this.funding = Object.fromEntries(Object.keys(SERVICES).map((k) => [k, E.services.funding.default]));
    this.zones = new Map(); this.roads = new Set(); this.lines = new Set(); this.pipes = new Set(); this.bridges = new Set(); // bridges: the road tiles that stand over water
    this.civics = new Map(); this.civicAt = new Map(); this.lots = new Map(); this.lotAt = new Map(); this.caps = new Map();
    this.dem = { r: 0, c: 0, i: 0 }; this.raw = { r: 0, c: 0, i: 0 }; this.history = []; this.trends = []; this.events = [];
    this.f = { road: new Uint8Array(n2).fill(255), power: new Uint8Array(n2), water: new Uint8Array(n2) };
    for (const k of ['value', 'pollution', 'crime', 'edu', 'health', 'police', 'fire', 'contain', 'park', 'ind', 'traffic', 'jam']) this.f[k] = new Float32Array(n2);
    this.kinds = Object.fromEntries(Object.entries(E.buildings).filter(([k]) => k[0] !== '$'));
    this.kindFor = { r: {}, c: {}, i: {} };
    for (const [k, b] of Object.entries(this.kinds)) this.kindFor[b.zone][b.size === '2x2' ? b.value : b.size] = k;
    // what never changes: which tiles are near water, and how high each stands
    this.shore = new Uint8Array(n2); this.height = new Uint8Array(n2);
    const w = E.land_value.waterfront.within_tiles;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      this.height[y * n + x] = span(terrain, x, y, 1, 1)[0];
      if (this.water(x, y)) this.stamp(x, y, w, (j) => { this.shore[j] = 1; });
    }
    this.folk = new People(this); // who lives where and works where (people.js)
    this.supply = { power: 0, water: 0 }; this.settle(0);
  }

  // --- small helpers ---
  water(x, y) { return this.t[y]?.[x] === 'w'; }
  inb(x, y) { return x >= 0 && y >= 0 && x < this.n && y < this.n; }
  rand() { let s = this.rs = (this.rs + 0x6d2b79f5) >>> 0; s = Math.imul(s ^ (s >>> 15), s | 1); s ^= s + Math.imul(s ^ (s >>> 7), s | 61); return ((s ^ (s >>> 14)) >>> 0) / 4294967296; }
  get tpw() { return this.E.time.ticks_per_week; }
  get week() { return this.ticks / this.tpw; }
  get year() { return Math.floor(this.week / this.E.time.weeks_per_year) + 1; }
  // every tile within r of (x, y), as a square
  stamp(x, y, r, fn) { const n = this.n; for (let j = Math.max(0, y - r); j <= Math.min(n - 1, y + r); j++) for (let i = Math.max(0, x - r); i <= Math.min(n - 1, x + r); i++) fn(j * n + i, i, j); }
  // every tile within r of the point (cx, cy), as a disc: fn(index, distance)
  disc(cx, cy, r, fn) { const n = this.n; for (let j = Math.max(0, Math.floor(cy - r)); j <= Math.min(n - 1, Math.ceil(cy + r)); j++) for (let i = Math.max(0, Math.floor(cx - r)); i <= Math.min(n - 1, Math.ceil(cx + r)); i++) { const d = Math.hypot(i - cx, j - cy); if (d <= r) fn(j * n + i, d); } }
  tiles(o, fn) { for (let j = 0; j < o.b; j++) for (let i = 0; i < o.a; i++) fn((o.y + j) * this.n + o.x + i, o.x + i, o.y + j); }
  max(f, o) { let m = -Infinity; this.tiles(o, (i) => { if (f[i] > m) m = f[i]; }); return m; }
  min(f, o) { let m = Infinity; this.tiles(o, (i) => { if (f[i] < m) m = f[i]; }); return m; }
  avg(f, o) { let s = 0; this.tiles(o, (i) => { s += f[i]; }); return s / (o.a * o.b); }
  // Land value as this lot's own zone sees it: industry does not mind its own smoke and neighbours.
  lotValue(L) {
    if (L.zone !== 'i') return this.avg(this.f.value, L);
    const V = this.E.land_value; let s = 0;
    this.tiles(L, (i) => { s += this.f.value[i] - this.f.pollution[i] * V.pollution_per_point - this.f.ind[i] * V.industry_next_to_homes.value; });
    return Math.min(100, s / (L.a * L.b));
  }
  nearRoad(o) { return this.min(this.f.road, o) <= this.E.zoning.road_reach_tiles; }
  spec(kind) { const E = this.E; return E.utilities[kind] ?? E.services[kind] ?? E.decor[kind]; }
  // how many a building holds when full: a home's households added up (see People), a workplace's jobs
  cap(L) { return L.zone === 'r' ? this.folk.size(L) : this.kinds[L.kind].pop; }
  pop(L) { return L.state === 'built' ? this.cap(L) * L.occ : 0; }
  // what each of a kind's people pays, against the per-capita rate: its wealth, times anything extra it pays (pays)
  rate(kind) { const b = this.kinds[kind]; return this.E.wealth[b.wealth] * (b.pays ?? 1); }
  say(type, text, o) { this.events.push({ type, text, week: this.week, x: o ? o.x + o.a / 2 : undefined, y: o ? o.y + o.b / 2 : undefined }); if (this.events.length > 40) this.events.shift(); }

  // --- the rules, each in its own module (see sim-systems.js for the order a tick runs them in). These stay as methods
  // so the rest of the game, and the tests, can call any of them on its own. ---
  survey() { survey(this); }
  census() { census(this); }
  demand(dw) { demand(this, dw); }
  grow(dw) { grow(this, dw); }
  upgrade(dw) { upgrade(this, dw); }
  merge(L, side) { return merge(this, L, side); }
  stressOf(L) { return stressOf(this, L); }
  explain(L) { return explain(this, L); } // why a building is as it is: each stress, and its chance of being abandoned (sim-stress.js)
  decay(dw) { decay(this, dw); }
  ignite(L, from = null) { ignite(this, L, from); }
  station(L) { return station(this, L); }
  beside(L) { return beside(this, L); }
  burn(dw) { burn(this, dw); }
  money(dw) { money(this, dw); }




  // How strongly the town now expects a service: 0 below the size at which people start to ask for it, rising to 1
  expects(kind) { const D = this.E.demands, from = D[kind].from_residents; return clamp((this.stats.residents - from) / (from * (D.full_at - 1)), 0, 1); }
  watered(o) { return this.max(this.f.water, o) >= 1; }
  // what this lot is short of to hold a building of this kind
  missing(kind, L) {
    const { f, E } = this, out = [];
    for (const need of this.kinds[kind].needs) {
      const m = need === 'power' ? f.power : need === 'water' ? f.water : f[SERVICES[need]];
      if (!(this.max(m, L) >= (need in SERVICES ? E.services.cover_min : 1))) out.push(need);
    }
    return out;
  }
  band(v) { const B = this.E.land_value.bands; return v >= B.high[0] ? 'high' : v >= B.medium[0] ? 'medium' : 'low'; }
  // The building for a lot now: { kind, value } or, if nothing its size can be built here, { cap, want } (cut the lot
  // into smaller ones no bigger than cap)
  choose(L, lv = this.lotValue(L)) {
    const kf = this.kindFor[L.zone];
    if (L.size === '3x3') { const k = kf['3x3'], m = this.missing(k, L); if (lv < (this.kinds[k].min_land_value || 0)) m.push('value'); return m.length ? { cap: 2, want: m } : { kind: k }; }
    if (L.size !== '2x2') return { kind: kf[L.size] };
    const order = ['high', 'medium', 'low'], from = order.indexOf(this.band(lv)); let want = [];
    for (const v of order.slice(from)) {
      const b = this.kinds[kf[v]], m = this.missing(kf[v], L);
      if (b.share && hash(this.seed, L.x, L.y, 41) >= b.share) continue; // only some lots take this kind (one gas station, not a street of them)
      if (!m.length) return { kind: kf[v], value: v, want }; want = want.length ? want : m;
    }
    return { cap: 1, want };
  }
  // A power line under a lot that is about to be built on goes: the building carries the power itself. Its cost comes back.
  begin(L, kind, value) { this.unwire(L, kind); this.start(L, kind, value); }
  // the power lines under o (a lot, or a civic building's footprint) are taken away and paid back; kind: what is going up there
  unwire(o, kind) {
    const under = []; this.tiles(o, (_, x, y) => { if (this.lines.has(K(x, y))) under.push(K(x, y)); });
    if (!under.length) return;
    const N = this.E.networks.power, back = Math.round(under.length * N.build * N.refund_when_built_over * 100) / 100;
    for (const k of under) this.lines.delete(k);
    this.coins += back; this.refunded += back; this.say('refund', kind, o); Object.assign(this.events.at(-1), { n: under.length, coins: back });
  }
  start(L, kind, value) { Object.assign(L, { state: 'building', kind, value, t: this.kinds[kind].build_weeks, total: this.kinds[kind].build_weeks, occ: 0, dark: 0, dry: 0, why: [], stress: 0, fire: null, face: this.facing(L) }); }
  // Which way a building going up on this lot turns its front. Of a lot's four sides the viewer sees two: 'y' (the
  // next row down the map, on the viewer's left) and 'x' (the next column, on the right). The front goes to the one
  // with the nearer road before it, so a building looks onto its street whenever the street is on a side that can
  // be seen. null: no road before either, or one as near before both; the building's own look decides.
  facing(L) {
    const reach = this.E.zoning.road_reach_tiles;
    const near = (dx, dy) => { for (let k = 0; k <= reach; k++) for (let i = 0; i < (dx ? L.b : L.a); i++) if (this.roads.has(K(dx ? L.x + L.a + k : L.x + i, dy ? L.y + L.b + k : L.y + i))) return k; return 99; };
    const x = near(1, 0), y = near(0, 1);
    return x === y ? null : x < y ? 'x' : 'y';
  }







  // Every empty lot gets its building at once, full, a 2x2's kind picked by the map seed: the splash screen's town.
  fill() { for (const L of this.lots.values()) if (L.state === 'empty') Object.assign(L, { state: 'built', kind: this.kindFor[L.zone][L.size === '2x2' ? L.value : L.size], occ: 1, t: 0, face: this.facing(L) }); this.refresh(); for (let k = 0; k < 40; k++) this.folk.step(); this.refresh(); }

  // --- time ---
  tick() {
    if (this.lost) return;
    const tpw = this.tpw, dw = 1 / tpw, W = this.E.time.weeks_per_year;
    this.ticks++;
    for (const s of this.systems) s.step(this, dw);
    this.settle(dw);
    if (this.ticks % (tpw * this.E.time.weeks_per_month) === 0) { this.bank(); this.sample(); }
    if (this.ticks % (tpw * W) === 0) { this.history.push({ year: this.year - 1, coins: Math.round(this.coins), net: Math.round(this.yearNet), residents: Math.round(this.stats.residents), jobs: Math.round(this.stats.jobsAll) }); this.yearNet = 0; }
  }
  // The month ends: what the town earned and owed through it is paid in or out.
  bank() { this.coins += this.accrued; this.lastMonth = this.accrued; this.accrued = 0; }
  // Each month's reading of the town, kept for the graphs: one number per line, rounded so a long game stays small.
  sample() {
    const s = this.stats, h = s.homes, T = this.E.trends, r = (v, d = 1) => Math.round(v * 10 ** d) / 10 ** d;
    this.trends.push({ m: Math.round(this.week / this.E.time.weeks_per_month), res: Math.round(s.residents), jobs: Math.round(s.jobsAll), coins: Math.round(this.coins), net: Math.round(this.lastMonth),
      r: r(this.dem.r * 100, 0), c: r(this.dem.c * 100, 0), i: r(this.dem.i * 100, 0), mood: s.mood === null ? null : r(s.mood * 100), aband: r(s.abandoned * 100),
      crime: r(h.crime), poll: r(h.pollution), traffic: r(h.traffic), value: r(h.value), out: r(s.unemployment * 100), open: r(s.vacancy * 100),
      edu: r(h.edu * 100, 0), health: r(h.health * 100, 0), police: r(h.police * 100, 0), fire: r(h.fire * 100, 0), power: r(s.served.power * 100, 0), water: r(s.served.water * 100, 0) });
    if (this.trends.length > T.keep_months) this.trends.shift();
  }
  get weeksToPayday() { const M = this.E.time.weeks_per_month; return M - (this.week % M); }
  // Bring the counts, the maps and the budget up to date with what stands on the map now (and take dw weeks' money).
  // The maps use the head counts and the head counts use the maps, so: count, survey, count again.
  settle(dw = 0) { this.census(); this.survey(); this.census(); this.money(dw); }
  advance(weeks) { for (let i = 0, n = Math.round(weeks * this.tpw); i < n; i++) this.tick(); return this; }

  // Regroup the zoned tiles into lots. A lot with anything standing on it stays as it is.
  repack() {
    const keep = [...this.lots.values()].filter((L) => BUILT.has(L.state));
    const cap = this.caps.size ? (x, y) => this.caps.get(K(x, y)) ?? 3 : undefined;
    const next = new Map();
    const front = this.roads.size ? (x, y, a, b) => this.facing({ x, y, a, b }) : undefined; // a pair of tiles is laid the way that looks onto its street
    for (const L of packLots(this.zones, this.t, this.seed, { keep, cap, front })) {
      const key = L.key ?? lotKey(L), was = this.lots.get(key);
      next.set(key, was ?? Object.assign(L, { key, state: 'empty', kind: null, t: 0, occ: 0, dark: 0, dry: 0, stress: 0, why: [] }));
    }
    this.lots = next; this.sortLots(); this.lotAt.clear();
    for (const L of next.values()) this.tiles(L, (_, x, y) => this.lotAt.set(K(x, y), L));
  }
  // lots are always gone through in map order, so a town plays on the same whether or not it was saved and loaded
  sortLots() { this.lots = new Map([...this.lots].sort(([, a], [, b]) => a.y - b.y || a.x - b.x)); }
  // after the player changes anything: the maps and counts are brought up to date at once
  refresh() { this.mapVer++; this.settle(0); }

  // --- what the player may do. plan() says what it would do and cost; apply() does it if there are the coins. ---
  // tiles: [[x, y], ...]. Returns { ok: tiles it applies to, cost, why: the first reason a tile was left out }
  plan(tool, tiles, o = {}) {
    const seen = new Set(), list = tiles.filter(([x, y]) => !seen.has(K(x, y)) && seen.add(K(x, y)));
    if (ZONES.includes(tool)) return this.planZone(tool, list);
    if (tool === 'road' || tool === 'power' || tool === 'pipe') return this.planNet(tool, list);
    if (tool === 'demolish') return this.planDemolish(list, o);
    if (this.spec(tool)) return this.planCivic(tool, list[0], o);
    return { ok: [], cost: 0, why: 'Unknown tool' };
  }
  apply(tool, tiles, o = {}) {
    const p = this.plan(tool, tiles, o);
    if (!p.ok.length) return { ...p, done: false };
    if (p.cost > this.coins) return { ...p, done: false, why: 'Not enough Slop Coins' };
    this.coins -= p.cost; this.spent += p.cost; p.do(); delete p.do;
    this.refresh();
    return { ...p, done: true };
  }
  free(x, y) { const L = this.lotAt.get(K(x, y)); return !L || L.state === 'empty'; } // nothing built on this tile's lot
  slope(x, y) { const [lo, hi] = span(this.t, x, y, 1, 1); return hi - lo; }
  unzone(list) { let n = 0; for (const [x, y] of list) if (this.zones.delete(K(x, y))) { this.caps.delete(K(x, y)); n++; } if (n) this.repack(); }

  planZone(z, list) {
    const Z = this.E.zoning, ok = []; let cost = 0, why = '';
    for (const [x, y] of list) {
      const k = K(x, y);
      const bad = !this.inb(x, y) ? 'Off the map' : this.water(x, y) ? "Can't zone on water" : this.roads.has(k) ? 'A road is here' : this.civicAt.has(k) ? 'A building is here' : this.zones.get(k) === z ? 'Already zoned' : !this.free(x, y) ? 'Demolish the building first' : '';
      if (bad) { why ||= bad; continue; }
      ok.push([x, y]); cost += Z.permit_per_tile[z] + Z.slope_extra_per_level * this.slope(x, y);
    }
    return { ok, cost, why, do: () => { for (const [x, y] of ok) { this.zones.set(K(x, y), z); this.caps.delete(K(x, y)); } this.repack(); } };
  }

  // a channel a power line may cross: at most max tiles of water with land at both ends, along either axis
  narrow(x0, y0, max = this.E.networks.power.max_water_tiles) {
    for (const [dx, dy] of [[1, 0], [0, 1]]) {
      let a = 0, b = 0, x = x0, y = y0;
      while (this.inb(x - dx, y - dy) && this.water(x - dx, y - dy)) { x -= dx; y -= dy; a++; }
      const landA = this.inb(x - dx, y - dy); x = x0; y = y0;
      while (this.inb(x + dx, y + dy) && this.water(x + dx, y + dy)) { x += dx; y += dy; b++; }
      if (landA && this.inb(x + dx, y + dy) && a + b + 1 <= max) return true;
    }
    return false;
  }
  planNet(kind, list) {
    const N = this.E.networks, ok = [], bridged = new Set(); let cost = 0, why = '', spans = 0; // spans: tiles of bridge
    const set = kind === 'road' ? this.roads : kind === 'power' ? this.lines : this.pipes;
    for (const [x, y] of list) {
      const k = K(x, y), wet = this.inb(x, y) && this.water(x, y);
      let bad = !this.inb(x, y) ? 'Off the map' : set.has(k) ? 'Already here' : '';
      if (!bad && kind === 'power' && !wet && (this.civicAt.has(k) || !this.free(x, y))) { ok.push([x, y]); bridged.add(k); continue; } // across a standing building: the building carries the power, so no line and no charge
      const deck = wet && this.roads.has(k); // a bridge is here: pipes and power lines may follow it across
      if (!bad && kind === 'pipe') bad = wet && !deck ? 'Pipes need ground, or a bridge to cross on' : '';
      else if (!bad && kind === 'power') bad = wet ? (deck || this.narrow(x, y) ? '' : 'Too wide for a power line to cross without a bridge') : '';
      else if (!bad && !wet) bad = this.civicAt.has(k) ? 'A building is here' : !this.free(x, y) ? 'Demolish the building first' : ''; // (a road over water is a bridge)
      if (bad) { why ||= bad; continue; }
      ok.push([x, y]); if (kind === 'road' && wet) spans++;
      cost += kind === 'power' ? (wet && !deck ? N.power.over_water : N.power.build) : kind === 'road' && wet ? N.road.bridge.build : N[kind].build + N[kind].slope_extra_per_level * this.slope(x, y);
    }
    return { ok, cost, why, bridged: bridged.size, spans, do: () => { for (const [x, y] of ok) if (!bridged.has(K(x, y))) { set.add(K(x, y)); if (kind === 'road' && this.water(x, y)) this.bridges.add(K(x, y)); } if (kind === 'road') { this.roadVer++; this.unzone(ok); this.repack(); } } }; // a new street may turn the empty lots beside it
  }

  // a civic building's footprint when the pointer is on (x, y): that tile is its front corner
  footprint(kind, x, y, turn = false) { const [a, b] = turn ? [...this.spec(kind).size].reverse() : this.spec(kind).size; return { x: x - a + 1, y: y - b + 1, a, b }; }
  planCivic(kind, at, o = {}) {
    const u = this.spec(kind), fp = this.footprint(kind, at[0], at[1], o.turn), cells = []; let why = '', shore = false;
    for (let j = 0; j < fp.b; j++) for (let i = 0; i < fp.a; i++) cells.push([fp.x + i, fp.y + j]);
    for (const [x, y] of cells) {
      const k = K(x, y);
      why ||= !this.inb(x, y) ? 'Off the map' : this.water(x, y) ? 'That needs ground' : this.roads.has(k) ? 'A road is in the way' : this.civicAt.has(k) || !this.free(x, y) ? 'A building is in the way' : '';
      if (D4.some(([dx, dy]) => this.inb(x + dx, y + dy) && this.water(x + dx, y + dy))) shore = true;
    }
    why ||= !flatEnough(this.t, fp.x, fp.y, fp.a, fp.b) ? 'Too steep here' : u.where === 'shore' && !shore ? 'A water pump must stand beside water' : '';
    return {
      ok: why ? [] : cells, cost: u.build, why, footprint: fp,
      do: () => { const c = { id: this.nextId++, kind, ...fp, turn: !!o.turn, seed: 1 + Math.floor(this.rand() * 1e6) }; this.civics.set(c.id, c); for (const [x, y] of cells) this.civicAt.set(K(x, y), c.id); this.unwire(fp, kind); this.unzone(cells); if (kind === 'fire') this.kindled = true; }, // (a line under it goes, paid back: the building carries the power)
    };
  }

  // Demolish: everything on the tile goes, down to bare land. A pipe goes only if nothing else was there, or pipes: true.
  planDemolish(list, o = {}) {
    const B = this.E.bulldoze, N = this.E.networks, ok = [], lots = new Set(), civ = new Set(), roads = [], lines = [], pipes = [], zoned = []; let cost = 0;
    for (const [x, y] of list) {
      const k = K(x, y), L = this.lotAt.get(k); let hit = false;
      if (o.pipes) { if (this.pipes.has(k)) { pipes.push(k); cost += N.pipe.remove; ok.push([x, y]); } continue; }
      if (this.civicAt.has(k)) { civ.add(this.civicAt.get(k)); hit = true; }
      if (L && L.state !== 'empty') { if (!lots.has(L)) { lots.add(L); cost += L.a * L.b * (L.state === 'abandoned' ? B.abandoned_per_tile : L.state === 'rubble' ? B.rubble_per_tile : B.building_per_tile); } hit = true; }
      else if (this.zones.has(k)) { zoned.push([x, y]); hit = true; }
      if (this.roads.has(k)) { roads.push(k); cost += N.road.remove; hit = true; if (this.bridges.has(k) && this.pipes.has(k)) { pipes.push(k); cost += N.pipe.remove; } } // a bridge takes the pipe slung under it
      if (this.lines.has(k)) { lines.push(k); cost += N.power.remove; hit = true; }
      if (!hit && this.pipes.has(k)) { pipes.push(k); cost += N.pipe.remove; hit = true; }
      if (hit) ok.push([x, y]);
    }
    cost += civ.size * B.civic;
    return {
      ok, cost, why: ok.length ? '' : 'Nothing to demolish here', lots: lots.size, civics: civ.size,
      do: () => {
        for (const id of civ) { const c = this.civics.get(id); this.tiles(c, (_, x, y) => this.civicAt.delete(K(x, y))); this.civics.delete(id); }
        for (const L of lots) { this.lots.delete(L.key); this.tiles(L, (_, x, y) => zoned.push([x, y])); }
        for (const k of roads) { this.roads.delete(k); this.bridges.delete(k); } if (roads.length) this.roadVer++; for (const k of lines) this.lines.delete(k); for (const k of pipes) this.pipes.delete(k);
        for (const [x, y] of zoned) { this.zones.delete(K(x, y)); this.caps.delete(K(x, y)); }
        this.repack();
      },
    };
  }

  setTax(z, v) { const R = this.E.tax.rate; this.tax[z] = clamp(Math.round(v), R.min, R.max); this.money(0); }
  setFunding(k, v) { const F = this.E.services.funding; this.funding[k] = clamp(v, F.min, F.max); this.refresh(); }

  // everything about one tile, for the inspector
  at(x, y) {
    const i = y * this.n + x, k = K(x, y), f = this.f;
    return {
      x, y, water: this.water(x, y), zone: this.zones.get(k), lot: this.lotAt.get(k), civic: this.civics.get(this.civicAt.get(k)), road: this.roads.has(k), line: this.lines.has(k), pipe: this.pipes.has(k),
      value: f.value[i], pollution: f.pollution[i], crime: f.crime[i], edu: f.edu[i], health: f.health[i], police: f.police[i], fire: f.fire[i], power: !!f.power[i], wet: !!f.water[i], roadDist: f.road[i], traffic: f.traffic[i], jam: f.jam[i],
    };
  }

  // what most needs the player's attention, worst first: [{ code, n }]
  alerts() {
    const s = this.stats, out = [], lots = [...this.lots.values()], empty = lots.filter((L) => L.state === 'empty');
    const add = (code, on, n, at) => { if (on) out.push({ code, n, at }); }; // at: a tile to go and look at
    add('bankrupt', this.lost); add('debt', this.coins < 0 && !this.lost);
    const burning = lots.filter((L) => L.fire); add('fire', burning.length > 0, burning.length, burning[0] && [burning[0].x + burning[0].a / 2, burning[0].y + burning[0].b / 2]);
    // a new town's first steps, one at a time: a road, zones, power; then the wait, work for the people, and water
    const begun = lots.length > empty.length, D = this.E.demands;
    add('start-road', !this.roads.size && !this.zones.size && !this.civics.size);
    add('start-zone', this.roads.size > 0 && !this.zones.size);
    add('noplant', this.zones.size > 0 && !this.supply.power);
    add('power', this.supply.power > 0 && s.served.power < 1, Math.round((1 - s.served.power) * 100));
    add('unpowered', this.supply.power > 0 && empty.some((L) => L.why?.[0] === 'power'));
    add('noroad', empty.filter((L) => L.why?.[0] === 'road').length > 0, empty.filter((L) => L.why?.[0] === 'road').length);
    add('start-grow', !begun && this.supply.power > 0 && empty.some((L) => !L.why?.length));
    add('start-jobs', s.tiles.r > 0 && !s.tiles.c && !s.tiles.i);
    add('start-water', s.lots.built >= 6 && !this.supply.water);
    add('water', s.served.water < 1 && s.need.water > 0, Math.round((1 - s.served.water) * 100));
    add('nowater', lots.some((L) => L.state === 'built' && L.why?.includes('water')));
    // what a town this size expects: said a little before it begins to hurt (soon), and from then on as trouble
    for (const k of ['water', 'school', 'fire', 'police', 'hospital']) if ((k !== 'water' || this.supply.water) && s.residents >= D[k].from_residents * D.warn_at && s.unserved[k] > D.warn_share) out.push({ code: 'need-' + k, n: Math.round(s.unserved[k] * 100), at: s.unservedAt[k], soon: !(this.expects(k) > 0) });
    add('abandoned', s.abandoned > 0.05, Math.round(s.abandoned * 100));
    add('tax', ZONES.some((z) => this.tax[z] > this.E.decay.stress.tax_above.rate));
    add('jobs', s.unemployment > this.E.decay.stress.no_jobs.unemployment_above, Math.round(s.unemployment * 100));
    add('workers', s.vacancy > this.E.decay.stress.no_workers.vacancy_above, Math.round(s.vacancy * 100));
    add('traffic', this.folk.stats.jammed >= this.E.traffic.alert_tiles, this.folk.stats.jammed);
    add('crime', s.homes.crime > 30); add('pollution', s.homes.pollution > 25);
    add('losing', this.budget.net < 0 && s.residents > 0);
    for (const z of ZONES) add('want-' + z, this.dem[z] > 0.35 && !empty.some((L) => L.zone === z && !L.why?.length));
    return out;
  }

  // --- keeping a town: plain data out, a City back ---
  toJSON() {
    const lots = [...this.lots.values()].filter((L) => L.state !== 'empty').map(({ x, y, a, b, zone, state, kind, value, t, total, occ, dark, dry, face, fire, cause }) => ({ x, y, a, b, zone, state, kind, value, t, total, occ, dark, dry, face: face ?? undefined, fire: fire ? { ...fire } : undefined, cause }));
    return { v: 1, seed: this.seed, mode: this.mode, ticks: this.ticks, rs: this.rs, coins: this.coins, tax: this.tax, funding: this.funding, dem: this.dem, low: this.low, lost: this.lost, yearNet: this.yearNet, spent: this.spent, nextId: this.nextId, accrued: this.accrued, lastMonth: this.lastMonth, refunded: this.refunded, kindled: this.kindled,
      zones: [...this.zones], roads: [...this.roads], lines: [...this.lines], pipes: [...this.pipes], civics: [...this.civics.values()].map(({ works, ...c }) => c), caps: [...this.caps], lots, history: this.history, trends: this.trends, folk: this.folk.toJSON() };
  }
  clone() { return City.from(this.E, this.t, JSON.parse(JSON.stringify(this.toJSON()))); } // through the saved form, as a reload would
  static from(E, terrain, d) {
    const c = new City(E, terrain, { seed: d.seed, mode: d.mode });
    Object.assign(c, { ticks: d.ticks, rs: d.rs, coins: d.coins, tax: { ...d.tax }, funding: { ...d.funding }, dem: { ...d.dem }, low: d.low, lost: d.lost, yearNet: d.yearNet, spent: d.spent, nextId: d.nextId, accrued: d.accrued ?? 0, lastMonth: d.lastMonth ?? 0, refunded: d.refunded ?? 0, kindled: d.kindled ?? (!E.onboarding.fires_wait_for_first_station || d.civics.some((v) => v.kind === 'fire') || d.lots.some((l) => l.fire)), history: d.history.slice(), trends: (d.trends ?? []).slice() });
    c.zones = new Map(d.zones); c.roads = new Set(d.roads); c.lines = new Set(d.lines); c.pipes = new Set(d.pipes); c.caps = new Map(d.caps); for (const k of c.roads) if (c.water(...XY(k))) c.bridges.add(k);
    for (const v of d.civics) { c.civics.set(v.id, { ...v }); c.tiles(v, (_, x, y) => c.civicAt.set(K(x, y), v.id)); }
    for (const s of d.lots) { const L = { ...makeLot(terrain, d.seed, s.x, s.y, s.a, s.b, s.zone), ...s, fire: s.fire ? { ...s.fire } : null, stress: 0, why: [] }; L.key = lotKey(L); c.lots.set(L.key, L); }
    c.repack(); c.folk.load(d.folk); c.refresh();
    return c;
  }
}
//# sourceURL=slop-town/src/sim.js
// Building sites. A lot being built is easy to miss, so each one says so: the plot is cleared and fenced with hazard
// dashes, the building rises out of it behind a progress bar, a builder's hammer swings on top and dust puffs off
// with every blow. When it is finished there is a last burst of dust. All of it runs on the world's clock, so Pause
// stops it, and only what is on screen is animated.

import { corner, toScreen } from 'slop/iso.js';
import { LH } from 'slop/config.js';
import { progress, hammer, blows, SWING } from 'slop/bustle.js';

const DIRT = 0x8a6a45, AMBER = 0xffb238, NAVY = 0x151837, MAX_PUFFS = 90;

// the two little textures sites need: a soft puff and a hammer (grip at the foot)
export function makeSiteArt(scene) {
  if (!scene.textures.exists('puff')) {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 30);
    g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(0.55, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.beginPath(); x.arc(32, 32, 30, 0, 7); x.fill();
    scene.textures.addCanvas('puff', c);
  }
  if (!scene.textures.exists('hammer')) {
    const c = document.createElement('canvas'); c.width = 40; c.height = 64; const x = c.getContext('2d');
    x.fillStyle = '#b98a5a'; x.beginPath(); x.roundRect(17.5, 16, 5, 46, 2); x.fill(); x.fillStyle = '#d6a672'; x.fillRect(17.5, 16, 1.8, 46);
    x.fillStyle = '#5b6088'; x.beginPath(); x.roundRect(5, 4, 30, 15, 3); x.fill(); x.fillStyle = '#aeb4d0'; x.beginPath(); x.roundRect(5, 4, 30, 6.5, 3); x.fill();
    x.fillStyle = '#e6e9fb'; x.fillRect(9, 5.5, 14, 2);
    scene.textures.addCanvas('hammer', c);
  }
}

// The outline of a building as a dotted line: every few pixels along the edge of its picture, a dot. Made once per
// picture, the first time a building with that look is being built.
function dotsOf(scene, img) {
  const key = 'dots:' + img.texture.key; if (scene.textures.exists(key)) return key;
  const f = img.frame, w = Math.ceil(f.width), h = Math.ceil(f.height), src = document.createElement('canvas'); src.width = w; src.height = h;
  const sx = src.getContext('2d', { willReadFrequently: true }); sx.drawImage(img.texture.getSourceImage(), 0, 0, w, h, 0, 0, w, h);
  const a = sx.getImageData(0, 0, w, h).data, solid = (x, y) => x >= 0 && y >= 0 && x < w && y < h && a[(y * w + x) * 4 + 3] > 60;
  const out = document.createElement('canvas'); out.width = w; out.height = h; const o = out.getContext('2d'); o.fillStyle = '#ffffff';
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (!solid(x, y) || (solid(x - 1, y) && solid(x + 1, y) && solid(x, y - 1) && solid(x, y + 1))) continue; // inside, not on the edge
    if ((x + y * 3) % 9 < 3) o.fillRect(x - 1, y - 1, 3, 3); // a dot, then a gap
  }
  scene.textures.addCanvas(key, out); return key;
}

export class Sites {
  constructor(scene) {
    this.scene = scene; this.sites = new Map(); this.puffs = []; this.spare = [];
    this.ground = scene.add.graphics().setDepth(3.05); this.bars = scene.add.graphics().setDepth(5.35);
    this.rand = Math.random;
  }
  get size() { return this.sites.size; }
  has(key) { return this.sites.has(key); }
  // the sites there should be: one for every lot being built (called after the buildings were synced)
  sync(city, builds) {
    const live = new Set();
    for (const L of city.lots.values()) {
      if (L.state !== 'building') continue;
      const img = builds.get(L.key)?.img; if (!img) continue;
      live.add(L.key); let s = this.sites.get(L.key);
      if (!s) {
        const t = city.t, p = toScreen(L.x + L.a / 2, L.y + L.b / 2), size = Math.max(L.a, L.b);
        s = { L, img, size, shown: progress(L), x: p.x, y: p.y - L.hi * LH, phase: this.rand(), seen: -1, hammers: [],
          outline: [corner(t, L.x, L.y), corner(t, L.x + L.a, L.y), corner(t, L.x + L.a, L.y + L.b), corner(t, L.x, L.y + L.b)] };
        // what is still to be built: the rest of the building, faint, inside a dotted outline
        s.ghost = this.scene.add.image(img.x, img.y, img.texture.key).setOrigin(img.originX, img.originY).setScale(img.scaleX).setDepth(img.depth + 2e-6).setTint(0xbfd0ff).setAlpha(0.26);
        s.dots = this.scene.add.image(img.x, img.y, dotsOf(this.scene, img)).setOrigin(img.originX, img.originY).setScale(img.scaleX).setDepth(img.depth + 3e-6).setTint(0xffe2a0).setAlpha(0.95).setLighting(false); s.dots.noLight = true;
        for (let i = 0; i < (size > 2 ? 2 : 1); i++) s.hammers.push({ img: this.scene.add.image(0, 0, 'hammer').setOrigin(0.5, 0.94).setScale(0.42).setDepth(5.36).setVisible(false), phase: this.rand(), seen: -1 });
        this.sites.set(L.key, s);
      }
      s.L = L; s.img = img;
    }
    for (const [key, s] of this.sites) if (!live.has(key)) { // done (or demolished)
      if (city.lots.get(key)?.state === 'built') this.burst(s);
      this.drop(s); this.sites.delete(key);
    }
  }
  drop(s) { for (const h of s.hammers) h.img.destroy(); s.ghost?.destroy(); s.dots?.destroy(); if (s.img.active) { s.img.setCrop(); this.scene.shade?.rise(s.L.key, 1); } }
  clear() { for (const s of this.sites.values()) this.drop(s); this.sites.clear(); for (const p of this.puffs) { p.img.setVisible(false); this.spare.push(p.img); } this.puffs = []; this.ground.clear(); this.bars.clear(); }

  // a puff of dust: from (x, y) it rises by `rise` and drifts by `drift`, swelling from s0 to s1 and fading, over `dur` seconds
  puff(x, y, { s0 = 0.2, s1 = 0.6, rise = 22, drift = 0, dur = 1.1, a = 0.85, tint = 0xf3ead6 } = {}) {
    if (this.puffs.length >= MAX_PUFFS) return;
    const img = this.spare.pop() ?? this.scene.add.image(0, 0, 'puff').setDepth(5.6);
    img.setTint(tint).setPosition(x, y).setScale(s0).setAlpha(a).setVisible(true);
    this.puffs.push({ img, x, y, s0, s1, rise, drift, dur, a, t: 0 });
  }
  // the last burst when a building is finished
  burst(s, force = false) {
    if (!force && !this.near(s.x, s.y)) return;
    for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2 + this.rand(); this.puff(s.x + Math.cos(a) * 6 * s.size, s.y - 4 + Math.sin(a) * 3 * s.size, { s0: 0.3, s1: 0.9 + 0.1 * s.size, rise: 14 + this.rand() * 18, drift: Math.cos(a) * 26, dur: 1.4 + this.rand() * 0.5, a: 0.8 }); }
    for (let i = 0; i < 5; i++) this.puff(s.x + (this.rand() - 0.5) * 10 * s.size, s.y - 18 * s.size, { s0: 0.2, s1: 0.7, rise: 40 + this.rand() * 30, dur: 1.8, a: 0.55, tint: 0xf4f0ff });
  }
  near(x, y, m = 160) { const v = this.scene.cameras.main.worldView; return x > v.x - m && x < v.right + m && y > v.y - m && y < v.bottom + m; }

  // every frame: `t` the world's clock, `dt` the seconds it moved on, `town` false while a map view covers the town
  update(t, dt, town = true) {
    const zoom = this.scene.cameras.main.zoom, fine = town && zoom > 0.3, big = Math.min(1.8, Math.max(1, 0.8 / zoom));
    const ground = this.ground.clear(), bars = this.bars.clear();
    for (const s of this.sites.values()) {
      const img = s.img, f = img.frame, goal = progress(s.L); s.shown += (goal - s.shown) * Math.min(1, 3 * Math.max(dt, 0.016));
      const on = this.near(s.x, s.y, 220); if (!on) { for (const h of s.hammers) h.img.setVisible(false); s.ghost.setVisible(false); s.dots.setVisible(false); continue; }
      img.setCrop(0, f.height * (1 - s.shown), f.width, f.height * s.shown); this.scene.shade?.rise(s.L.key, s.shown); // its shadow only as tall as what has risen
      for (const g of [s.ghost, s.dots]) g.setVisible(town).setCrop(0, 0, f.width, f.height * (1 - s.shown) + 1); // the part still to come
      const bottom = img.y + (1 - img.originY) * img.displayHeight, top = bottom - s.shown * img.displayHeight;
      if (!fine) { for (const h of s.hammers) h.img.setVisible(false); continue; }
      // the cleared plot and its dashed fence
      ground.fillStyle(DIRT, 0.4).beginPath().moveTo(s.outline[0].x, s.outline[0].y); for (const c of s.outline.slice(1)) ground.lineTo(c.x, c.y); ground.closePath().fillPath();
      for (let e = 0; e < 4; e++) {
        const a = s.outline[e], b = s.outline[(e + 1) % 4], n = Math.max(3, Math.round(Math.hypot(b.x - a.x, b.y - a.y) / 9));
        for (let i = 0; i < n; i += 2) { const u = i / n, v = Math.min(1, (i + 1) / n); ground.lineStyle(2.2, i % 4 ? 0x2b2f4f : AMBER, 0.95).lineBetween(a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u, a.x + (b.x - a.x) * v, a.y + (b.y - a.y) * v); }
      }
      // the progress bar, over the top of what has risen so far
      const w = (26 + 11 * s.size) * big, h = 6.5 * big, x0 = s.x - w / 2, y0 = top - 30 * big - 4;
      bars.fillStyle(NAVY, 0.92).fillRoundedRect(x0 - 2, y0 - 2, w + 4, h + 4, (h + 4) / 2);
      bars.fillStyle(0xffffff, 0.14).fillRoundedRect(x0, y0, w, h, h / 2);
      bars.fillStyle(AMBER, 1).fillRoundedRect(x0, y0, Math.max(h, w * s.shown), h, h / 2);
      bars.fillStyle(0xffffff, 0.5).fillRoundedRect(x0 + 2, y0 + 1, Math.max(0, w * s.shown - 4), h * 0.28, h * 0.14);
      // the hammers: up slowly, down hard, and dust at each blow
      for (const hm of s.hammers) {
        const at = (t + (hm.phase + s.phase) * SWING) / SWING, m = hammer(at), n = blows(t, hm.phase + s.phase);
        const hx = s.x + (hm === s.hammers[0] ? -7 : 9) * s.size * 0.7, hy = top + 8;
        hm.img.setVisible(true).setPosition(hx, hy).setRotation(m.angle);
        if (hm.seen !== n) { if (hm.seen >= 0) { this.puff(hx + Math.sin(0.35) * 24 * 0.5 + 6, hy - 2, { s0: 0.18, s1: 0.55, rise: 14, drift: 8, dur: 0.8, a: 0.9 }); if (n % 2) this.puff(s.x + (this.rand() - 0.5) * 12 * s.size, s.y + (this.rand() - 0.2) * 5 * s.size, { s0: 0.35, s1: 1.15, rise: 30, drift: (this.rand() - 0.5) * 24, dur: 1.7, a: 0.85 }); } hm.seen = n; }
      }
    }
    for (let i = this.puffs.length - 1; i >= 0; i--) {
      const p = this.puffs[i]; p.t += dt / p.dur;
      if (p.t >= 1) { p.img.setVisible(false); this.spare.push(p.img); this.puffs.splice(i, 1); continue; }
      const k = 1 - (1 - p.t) * (1 - p.t);
      p.img.setPosition(p.x + p.drift * k, p.y - p.rise * k).setScale(p.s0 + (p.s1 - p.s0) * k).setAlpha(p.a * (1 - p.t) * Math.min(1, p.t * 8)).setVisible(town);
    }
  }
}
//# sourceURL=slop-town/src/site.js
// Time of day. phase: 0 midnight, .25 sunrise, .5 noon, .75 sunset. Returns the colour the world is multiplied by:
// white at midday, gold at the horizon, deep blue at night. Blue is kept dark but still readable.
const STOPS = [[-0.35, [52, 60, 120]], [-0.08, [120, 96, 136]], [0.08, [255, 190, 130]], [0.3, [255, 236, 214]], [0.6, [255, 255, 255]]];
export function skyTint(phase) {
  const s = Math.sin((phase - 0.25) * Math.PI * 2); // sun height, -1..1
  if (s <= STOPS[0][0]) return pack(STOPS[0][1]);
  for (let i = 1; i < STOPS.length; i++) if (s <= STOPS[i][0]) {
    const [a, A] = STOPS[i - 1], [b, B] = STOPS[i], t = (s - a) / (b - a);
    return pack(A.map((v, k) => v + (B[k] - v) * t));
  }
  return 0xffffff;
}
const pack = ([r, g, b]) => (Math.round(r) << 16) | (Math.round(g) << 8) | Math.round(b);
//# sourceURL=slop-town/src/sky.js
// The build tools shared by the game's toolbar and the catalog: what each is called, which key picks it, the icon (the
// real piece, drawn by infra.js) and where it may go. Roads and power lines live on the surface; pipes run underground.
import { drawRoad, drawPipe, drawPower } from 'slop/infra.js';
import { CIVIC, civicSpec, drawCivic } from 'slop/civic.js';

export const NETS = [
  { k: 'road', name: 'Road', arms: ['NW', 'SE'], draw: (arms) => drawRoad({ arms, tier: 'low', ground: true }) },
  { k: 'power', name: 'Power line', arms: ['NW', 'SE'], draw: (arms) => drawPower({ arms, ground: true }) },
  { k: 'pipe', name: 'Water pipe', arms: ['NW', 'SE'], draw: (arms) => drawPipe({ arms }) },
];
const cache = {};
export const netIcon = (k) => cache[k] ||= (() => { const n = NETS.find((t) => t.k === k); return n.draw(n.arms).canvas.toDataURL(); })();

// Buttons for the tools placed one piece at a time (keys 4 to 8). A group with several kinds opens a second set of
// selectors beside the toolbar to say which one.
export const GROUPS = [
  { g: 'road', name: 'Road', kinds: ['road'] },
  { g: 'power', name: 'Power', kinds: ['power', 'powerstation', 'solar'] },
  { g: 'water', name: 'Water', kinds: ['pipe', 'watertower', 'pump'] },
  { g: 'school', name: 'School', kinds: ['school'] },
  { g: 'services', name: 'Services', kinds: ['police', 'fire', 'hospital'] },
  { g: 'decor', name: 'Decor', kinds: ['park', 'bigpark', 'fountain'] },
];
export const isCivic = (k) => k in CIVIC && GROUPS.some((g) => g.kinds.includes(k));
export const civicName = (k) => CIVIC[k].name[0].toUpperCase() + CIVIC[k].name.slice(1);
const icons = {};
export const civicIcon = (k) => icons[k] ||= drawCivic(civicSpec(k, 1)).canvas.toDataURL();
export const toolIcon = (k) => (isCivic(k) ? civicIcon(k) : netIcon(k));
export const toolName = (k) => (isCivic(k) ? civicName(k) : NETS.find((n) => n.k === k).name);

// A water channel is "narrow" if along either axis its run is at most 2 tiles with land at both ends.
export const NARROW = 2;
export function narrow(water, inb, x0, y0) {
  for (const [dx, dy] of [[1, 0], [0, 1]]) {
    let a = 0, b = 0, x = x0, y = y0;
    while (inb(x - dx, y - dy) && water(x - dx, y - dy)) { x -= dx; y -= dy; a++; }
    const landA = inb(x - dx, y - dy);
    x = x0; y = y0;
    while (inb(x + dx, y + dy) && water(x + dx, y + dy)) { x += dx; y += dy; b++; }
    if (landA && inb(x + dx, y + dy) && a + b + 1 <= NARROW) return true;
  }
  return false;
}
// '' if the tool may go on this tile, else why not.
export function netProblem(k, water, inb, x, y, deck = false) { // deck: a bridge is on this tile already
  if (!inb(x, y)) return 'Off the map';
  if (!water(x, y) || deck) return '';
  if (k === 'road') return ''; // over water a road is a bridge
  if (k === 'power') return narrow(water, inb, x, y) ? '' : 'Too wide for a power line to cross without a bridge';
  if (isCivic(k)) return `${civicName(k)} needs ground`;
  return 'Pipes need ground, or a bridge to cross on';
}
//# sourceURL=slop-town/src/tools.js
// The graphs: a window of line charts, one tab for each thing worth watching (people, money, demand, mood, crime,
// pollution, jobs, land value, services). The sim writes the town's numbers down once a month (city.trends); this file
// only reads them. Charts are plain SVG strings, so they are crisp at any size; the window is plain DOM.
//
//   plot(chart, rows, w, h)   one chart's SVG, the x of every month in it, and the y of every line
//   createTrends($, getCity)  the window: tabs, a range, a crosshair that reads the values, and a table under each tab
import { fmt } from 'slop/hud.js';

// One colour per thing it shows, the same wherever it appears. The hues are the dark-surface steps of one validated set;
// the three zones keep the game's own colours.
const BLUE = '#338ced', ORANGE = '#e76624', AQUA = '#00a888', YELLOW = '#d28e05', MAGENTA = '#e24d8b', GREEN = '#0aac23', VIOLET = '#9887ef', RED = '#eb6263';

// min / max fix an end of the scale (left open, it follows the line, so a calm one still shows what it does); top is the least the scale may reach (so a calm line is not blown up to fill the box);
// span is the least a left-open scale covers; zero draws the line at nothing; unit follows every value.
export const TABS = [
  { k: 'people', name: 'People', note: 'Residents live in homes; jobs are the shops and factories. A town grows when the two keep pace.', charts: [
    { title: 'Residents and jobs', lines: [{ k: 'res', name: 'Residents', color: BLUE }, { k: 'jobs', name: 'Jobs', color: ORANGE }], min: 0, top: 100 }] },
  { k: 'money', name: 'Money', note: 'The bank balance moves once a month, on payday. The second chart is what each month added or took away.', charts: [
    { title: 'Slop Coins in the bank', lines: [{ k: 'coins', name: 'Coins', color: '#ffb238' }], zero: true, top: 1000 },
    { title: 'Net, each month', lines: [{ k: 'net', name: 'Net', color: AQUA }], zero: true, top: 100 }] },
  { k: 'demand', name: 'Demand', note: 'What the town is asking for. Above zero it wants more of that zone; below zero it has too much.', charts: [
    { title: 'Demand for each zone', lines: [{ k: 'r', name: 'Residential', color: 'var(--r)' }, { k: 'c', name: 'Commercial', color: 'var(--c)' }, { k: 'i', name: 'Industrial', color: 'var(--i)' }], min: -100, max: 100, zero: true }] },
  { k: 'mood', name: 'Mood', note: 'How close buildings are to giving up: their troubles added up. Abandoned buildings count in full against it.', charts: [
    { title: 'Happiness', unit: '%', lines: [{ k: 'mood', name: 'Happiness', color: GREEN }], max: 100, span: 30 },
    { title: 'Buildings abandoned', unit: '%', lines: [{ k: 'aband', name: 'Abandoned', color: MAGENTA }], min: 0, top: 10 }] },
  { k: 'crime', name: 'Crime', note: 'The average crime where people live, 0 to 100. Police and schools cut it; crowding, unemployment and derelict buildings feed it.', charts: [
    { title: 'Crime where people live', lines: [{ k: 'crime', name: 'Crime', color: RED }], min: 0, top: 20 }] },
  { k: 'pollution', name: 'Pollution', note: 'The average smoke where people live, 0 to 100. It comes from industry and power stations, and empties the homes nearby.', charts: [
    { title: 'Pollution where people live', lines: [{ k: 'poll', name: 'Pollution', color: YELLOW }], min: 0, top: 20 }] },
  { k: 'jobs', name: 'Jobs', note: 'Workers with no job to go to, and jobs with nobody to fill them. Zone shops and factories for the first, homes for the second. Getting to work puts cars on the roads: the second chart is the traffic on the streets people live beside, 0 to 100.', charts: [
    { title: 'Out of work and unfilled jobs', unit: '%', lines: [{ k: 'out', name: 'Out of work', color: ORANGE }, { k: 'open', name: 'Jobs unfilled', color: BLUE }], min: 0, top: 10 },
    { title: 'Traffic where people live', lines: [{ k: 'traffic', name: 'Traffic', color: MAGENTA }], min: 0, top: 20 }] },
  { k: 'value', name: 'Land value', note: 'The average land value under people\'s homes, 0 to 100. Dear land grows better buildings, faster.', charts: [
    { title: 'Land value under homes', lines: [{ k: 'value', name: 'Land value', color: AQUA }], top: 60, span: 30 }] },
  { k: 'services', name: 'Services', note: 'The share of residents each service reaches, and of what the town uses that power and water cover.', charts: [
    { title: 'Residents reached by', unit: '%', lines: [{ k: 'edu', name: 'School', color: BLUE }, { k: 'health', name: 'Hospital', color: AQUA }, { k: 'police', name: 'Police', color: VIOLET }, { k: 'fire', name: 'Fire', color: RED }], min: 0, max: 100 },
    { title: 'Power and water supplied', unit: '%', lines: [{ k: 'power', name: 'Power', color: YELLOW }, { k: 'water', name: 'Water', color: BLUE }], min: 0, max: 100 }] },
];
export const RANGES = [{ k: 'short', name: '2 years', months: 20 }, { k: 'mid', name: '10 years', months: 100 }, { k: 'all', name: 'All', months: Infinity }];

const MONTHS_A_YEAR = 10;
// "Yr 3" at the start of a year, "Yr 3 · m4" inside one
export const when = (m) => { const y = Math.floor(m / MONTHS_A_YEAR) + 1, mo = m % MONTHS_A_YEAR; return mo ? `Yr ${y} · m${mo}` : `Yr ${y}`; };
const minus = (s) => s.replace('-', '−');
const short = (v) => { const a = Math.abs(v); return minus(a >= 1e6 ? `${+(v / 1e6).toFixed(1)}M` : a >= 10000 ? `${Math.round(v / 1000)}k` : a >= 1000 ? `${+(v / 1000).toFixed(1)}k` : String(+v.toFixed(a < 10 ? 1 : 0))); };
export const show = (v, unit = '') => (v === null || v === undefined ? '–' : minus(Math.abs(v) < 10 && v % 1 ? v.toFixed(1) : fmt(v)) + unit);
// a round step (1, 2, 5 × a power of ten) that gives about n intervals over a span
const niceStep = (span, n) => { const raw = span / n, p = 10 ** Math.floor(Math.log10(raw)), f = raw / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p; };

// The scale of one chart: where the y axis starts and ends, and the ticks on it.
export function scale(chart, rows) {
  const vals = []; for (const r of rows) for (const l of chart.lines) if (typeof r[l.k] === 'number') vals.push(r[l.k]);
  let lo = chart.min ?? Math.min(...vals, chart.zero ? 0 : Infinity), hi = chart.max ?? Math.max(...vals, chart.top ?? -Infinity, chart.zero ? 0 : -Infinity);
  if (!isFinite(lo)) lo = 0; if (!isFinite(hi)) hi = lo + 1; if (hi <= lo) hi = lo + 1;
  if (chart.span && chart.min === undefined && hi - lo < chart.span) { if (chart.max !== undefined) lo = hi - chart.span; else hi = lo + chart.span; } // a calm line is not stretched to fill the box
  const step = niceStep(hi - lo, 4);
  if (chart.min === undefined) lo = Math.floor(lo / step) * step; if (chart.max === undefined) hi = Math.ceil(hi / step) * step;
  const ticks = []; for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + 1e-9; v += step) ticks.push(+v.toFixed(6));
  return { lo, hi, ticks };
}

// One chart as geometry and SVG: the width and height are those of its box (it is scaled to fit by the page).
export function plot(chart, rows, w = 560, h = 150) {
  const L = 40, R = 12, T = 10, B = 22, pw = w - L - R, ph = h - T - B, s = scale(chart, rows);
  const n = rows.length, m0 = rows[0]?.m ?? 0, m1 = rows[n - 1]?.m ?? 1, span = Math.max(1, m1 - m0);
  const X = (m) => L + (n < 2 ? pw / 2 : ((m - m0) / span) * pw), Y = (v) => T + ph - ((Math.max(s.lo, Math.min(s.hi, v)) - s.lo) / (s.hi - s.lo)) * ph;
  const xs = rows.map((r) => +X(r.m).toFixed(1));
  let g = '';
  for (const t of s.ticks) g += `<line class="grid" x1="${L}" x2="${w - R}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}"/><text class="ylab" x="${L - 7}" y="${(Y(t) + 3.5).toFixed(1)}" text-anchor="end">${short(t)}</text>`;
  if (chart.zero && s.lo < 0 && s.hi > 0) g += `<line class="zero" x1="${L}" x2="${w - R}" y1="${Y(0).toFixed(1)}" y2="${Y(0).toFixed(1)}"/>`;
  // the months along the bottom: a round step, so there are about six labels
  const ms = niceStep(span, 5), step = ms < 1 ? 1 : ms;
  for (let m = Math.ceil(m0 / step) * step; m <= m1; m += step) g += `<text class="xlab" x="${X(m).toFixed(1)}" y="${h - 5}" text-anchor="middle">${when(m)}</text>`;
  const ys = {}; let paths = '';
  for (const l of chart.lines) {
    ys[l.k] = rows.map((r) => (typeof r[l.k] === 'number' ? +Y(r[l.k]).toFixed(1) : null));
    let d = '', pen = false;
    rows.forEach((r, i) => { const y = ys[l.k][i]; if (y === null) { pen = false; return; } d += `${pen ? 'L' : 'M'}${xs[i]} ${y}`; pen = true; });
    const last = ys[l.k].findLastIndex((y) => y !== null);
    paths += `<path class="ln" d="${d}" stroke="${l.color}"/>` + (last >= 0 ? `<circle class="end" cx="${xs[last]}" cy="${ys[l.k][last]}" r="3.5" fill="${l.color}"/>` : '');
  }
  return { svg: `<svg viewBox="0 0 ${w} ${h}">${g}${paths}<line class="cross" y1="${T}" y2="${T + ph}" x1="0" x2="0" hidden/></svg>`, xs, ys, scale: s, box: { w, h, L, R, T, B } };
}

// --- the window ---
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function createTrends($, getCity) {
  const el = $('trends'), KEY = 'slop-town:graphs';
  let tab = 'people', range = 'mid', drawn = -1; // drawn: how many months the window shows now
  try { const s = JSON.parse(localStorage.getItem(KEY) || '{}'); if (TABS.some((t) => t.k === s.tab)) tab = s.tab; if (RANGES.some((r) => r.k === s.range)) range = s.range; } catch { /* nothing kept */ }
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify({ tab, range })); } catch { /* no room */ } };
  const rowsOf = () => { const all = getCity()?.trends ?? [], r = RANGES.find((x) => x.k === range); return all.slice(Math.max(0, all.length - r.months)); };

  el.innerHTML = `<div class="pane" role="dialog" aria-modal="true" aria-labelledby="gr-title">
    <header><h2 id="gr-title">Graphs</h2><div class="seg" role="group" aria-label="How far back"></div><button id="gr-x" class="ghost" type="button" aria-label="Close the graphs">✕</button></header>
    <div class="tabs" role="tablist" aria-label="What to graph"></div>
    <div class="body" role="tabpanel" tabindex="-1"></div></div>`;
  const tabs = el.querySelector('.tabs'), body = el.querySelector('.body'), seg = el.querySelector('.seg'), tip = document.createElement('div'); tip.className = 'tip'; tip.hidden = true; el.firstElementChild.append(tip);

  const draw = () => {
    if (el.hidden) return;
    const rows = rowsOf(), T = TABS.find((t) => t.k === tab), W = Math.max(260, Math.round(body.clientWidth) || 560), plots = T.charts.map((c) => plot(c, rows, W)); drawn = getCity()?.trends.length ?? 0;
    tabs.innerHTML = TABS.map((t) => `<button type="button" role="tab" id="gt-${t.k}" data-tab="${t.k}" aria-selected="${t.k === tab}" tabindex="${t.k === tab ? 0 : -1}">${t.name}</button>`).join('');
    seg.innerHTML = RANGES.map((r) => `<button type="button" data-range="${r.k}" aria-pressed="${r.k === range}">${r.name}</button>`).join('');
    body.setAttribute('aria-labelledby', `gt-${tab}`);
    if (rows.length < 2) { body.innerHTML = `<p class="empty">Nothing to draw yet. The town's numbers are written down once a month, so a line appears after the second payday.</p>`; return; }
    const last = rows[rows.length - 1];
    body.innerHTML = `<p class="note">${esc(T.note)}</p>` + T.charts.map((c, ci) => {
      const p = plots[ci], u = c.unit ?? '';
      const keys = c.lines.map((l) => `<span class="key"><i style="background:${l.color}"></i>${esc(l.name)} <b>${show(last[l.k], u)}</b></span>`).join('');
      return `<section class="chart" data-c="${ci}"><div class="ch"><h3>${esc(c.title)}</h3><div class="keys">${keys}</div></div><div class="plot" tabindex="0" role="group" aria-label="${esc(c.title)}: use the left and right arrows to read each month">${p.svg}</div></section>`;
    }).join('') + `<details class="table"><summary>Show as a table</summary><div class="scroll"><table><thead><tr><th>When</th>${T.charts.flatMap((c) => c.lines).map((l) => `<th>${esc(l.name)}</th>`).join('')}</tr></thead><tbody>${rows.slice().reverse().map((r) => `<tr><td>${when(r.m)}</td>${T.charts.flatMap((c) => c.lines.map((l) => `<td>${show(r[l.k], c.unit ?? '')}</td>`)).join('')}</tr>`).join('')}</tbody></table></div></details>`;
    body.querySelectorAll('.chart').forEach((sec) => { const c = T.charts[+sec.dataset.c]; sec._plot = plots[+sec.dataset.c]; sec._chart = c; sec._rows = rows; });
  };

  // the crosshair: it snaps to the nearest month and the tooltip lists every line at that month
  const read = (sec, i) => {
    const P = sec._plot, c = sec._chart, r = sec._rows[i], svg = sec.querySelector('svg'), cross = svg.querySelector('.cross'), box = sec.querySelector('.plot').getBoundingClientRect(), card = el.firstElementChild.getBoundingClientRect();
    cross.setAttribute('x1', P.xs[i]); cross.setAttribute('x2', P.xs[i]); cross.hidden = false;
    sec.querySelectorAll('.dot').forEach((d) => d.remove());
    for (const l of c.lines) { const y = P.ys[l.k][i]; if (y !== null) svg.insertAdjacentHTML('beforeend', `<circle class="dot" cx="${P.xs[i]}" cy="${y}" r="4" fill="${l.color}"/>`); }
    tip.innerHTML = `<small>${when(r.m)}</small>` + c.lines.map((l) => `<div><i style="background:${l.color}"></i><b>${show(r[l.k], c.unit ?? '')}</b> <span>${esc(l.name)}</span></div>`).join('');
    tip.hidden = false;
    const x = box.left + (P.xs[i] / P.box.w) * box.width - card.left, tw = tip.offsetWidth, flip = x + 14 + tw > card.width - 8; // beside the line, on the side with room
    tip.style.left = `${Math.max(8, flip ? x - 14 - tw : x + 14)}px`;
    tip.style.top = `${box.top - card.top + 8}px`; sec._at = i;
  };
  const unread = () => { tip.hidden = true; body.querySelectorAll('.cross').forEach((c) => { c.hidden = true; }); body.querySelectorAll('.dot').forEach((d) => d.remove()); };
  body.addEventListener('pointermove', (e) => {
    const sec = e.target.closest('.chart'); if (!sec || !e.target.closest('.plot')) { unread(); return; }
    const P = sec._plot, box = sec.querySelector('.plot').getBoundingClientRect(), x = ((e.clientX - box.left) / box.width) * P.box.w;
    let best = 0; P.xs.forEach((v, i) => { if (Math.abs(v - x) < Math.abs(P.xs[best] - x)) best = i; });
    body.querySelectorAll('.cross').forEach((c) => { c.hidden = true; }); read(sec, best);
  });
  body.addEventListener('pointerleave', unread);
  body.addEventListener('focusout', (e) => { if (e.target.closest('.plot')) unread(); });
  body.addEventListener('keydown', (e) => {
    const plotEl = e.target.closest('.plot'), sec = plotEl?.closest('.chart'); if (!sec || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault(); const n = sec._rows.length, at = sec._at ?? n - 1;
    read(sec, e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : Math.max(0, Math.min(n - 1, at + (e.key === 'ArrowRight' ? 1 : -1))));
  });

  addEventListener('resize', () => draw());
  const pick = (k) => { tab = k; keep(); draw(); el.querySelector(`#gt-${k}`)?.focus(); };
  tabs.addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); if (b) pick(b.dataset.tab); });
  tabs.addEventListener('keydown', (e) => { // the arrows move along the tabs
    const i = TABS.findIndex((t) => t.k === tab), j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? TABS.length - 1 : -1;
    if (j >= 0) { e.preventDefault(); pick(TABS[(j + TABS.length) % TABS.length].k); }
  });
  seg.addEventListener('click', (e) => { const b = e.target.closest('[data-range]'); if (b) { range = b.dataset.range; keep(); draw(); el.querySelector(`[data-range="${range}"]`)?.focus(); } });

  const api = {
    get open() { return !el.hidden; },
    show() { el.hidden = false; draw(); el.querySelector('[role="tab"][aria-selected="true"]')?.focus(); },
    hide() { if (el.hidden) return false; el.hidden = true; unread(); document.querySelector('#game canvas')?.focus(); return true; },
    toggle() { if (el.hidden) api.show(); else api.hide(); },
    // a new month: draw again (only when there is something new, so a hovering pointer is left alone)
    refresh() { if (!el.hidden && (getCity()?.trends.length ?? 0) !== drawn) draw(); },
  };
  $('gr-x').addEventListener('click', api.hide);
  el.addEventListener('pointerdown', (e) => { if (e.target === el) api.hide(); });
  el.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); api.hide(); } else if (e.key !== 'Tab') e.stopPropagation(); }); // the map's own keys stay quiet behind it
  return api;
}
//# sourceURL=slop-town/src/trends.js
// The panels around the map that explain the town: the map-view tabs and their legend, the budget (taxes, service
// funding, the year's income and costs), the inspector (what is on a tile and what it needs), the mayor's advisor (who
// says what needs attention, the most pressing thing first), and passing messages. Plain DOM; the scene tells it what
// to show.
import { VIEWS, VIEW_GROUPS, groupOf, view, css } from 'slop/overlay.js';
import { ZONES, SERVICES } from 'slop/sim.js';
import { NAMES } from 'slop/buildings.js';
import { CIVIC } from 'slop/civic.js';
import { fmt, signed, getPeriod, setPeriod, perPeriod } from 'slop/hud.js';
import { VIEW_ICONS, GROUP_ICONS, BACK_ICON, BUDGET_ICON, GRAPH_ICON, MENU_ICON, LAYERS_ICON, BULLDOZER, ADVISOR, ADVISOR_ICON, CHEVRON, FULL_ICON, UNFULL_ICON } from 'slop/icons.js';
import { createTrends } from 'slop/trends.js';
import { Notes, newsOf, popsOf } from 'slop/notes.js';
import { createDetails } from 'slop/details.js';

const ZONE = { r: 'Residential', c: 'Commercial', i: 'Industrial' };
const cap = (s) => s[0].toUpperCase() + s.slice(1);
// why a lot is not growing, or what is driving a building out
export const WHY = {
  road: 'No road within 3 tiles', power: 'No power', water: 'No water', demand: 'Nobody wants more of this zone right now', school: 'Needs a school in reach',
  hospital: 'Needs a hospital in reach', police: 'Needs a police station in reach', fire: 'Needs a fire station in reach', value: 'Land value too low',
  tax: 'Taxes are too high', pollution: 'Too much pollution', crime: 'Too much crime', traffic: 'The road outside is jammed', jobs: 'Not enough jobs in town', workers: 'Not enough workers in town', luck: 'Fell out of use',
};
// A standing building whose chance of being abandoned within the year is at least this is called "at risk"
export const RISK_AT = 0.25;
const odds = (p) => (p > 0.6 ? 'more likely than not' : `about 1 in ${Math.round(1 / p)}`);
// What the inspector says of a standing building's troubles, from City.explain: { risk (the warning, or null), causes (heaviest first) }
export function troubles({ parts, yearly }) {
  return {
    risk: parts.length && yearly >= RISK_AT ? `At risk, ${odds(yearly)} to be abandoned this year. Main cause: ${WHY[parts[0].why].toLowerCase()}` : null,
    causes: parts.map((p) => `${WHY[p.why]} · ${Math.round(p.share * 100)}%`),
  };
}
// the same causes, short enough to float over the map with "Abandoned"
export const SHORT_WHY = {
  road: 'no road', power: 'no power', water: 'no water', demand: 'low demand', school: 'no school', hospital: 'no hospital', police: 'no police', fire: 'no fire station',
  tax: 'high taxes', pollution: 'pollution', crime: 'crime', traffic: 'traffic', jobs: 'no jobs', workers: 'no workers',
};
// What the advisor says about each thing the town reports (City.alerts): the words, the map view that shows it, and
// how it is said: 'bad' (trouble now), 'nudge' (a new mayor's next step, or something the town will want soon), 'good' (a chance), or plain advice. A function
// is given the alert's number and whether it is only on its way (soon).
const want = (what, view) => (n, soon) => [soon ? `The town has grown: people are asking for ${what}. ${n}% of residents have none in reach` : `People are leaving for want of ${what}: ${n}% of residents have none in reach`, view, soon ? 'nudge' : 'bad'];
const ALERT = {
  bankrupt: ['The town is bankrupt', null, 'bad'],
  debt: ['We are in debt, Mayor: nothing can be built until the coins are back above zero', null, 'bad'],
  fire: (n) => [n > 1 ? `${n} buildings are on fire!` : 'A building is on fire!', null, 'bad'],
  'start-road': ['Welcome, Mayor. Every town starts with a road: pick Road and drag a line over open land', null, 'nudge'],
  'start-zone': ['Now mark out land beside the road for homes, shops and industry: people build within 3 tiles of a road', null, 'nudge'],
  noplant: ['Nothing will grow without power: build a power station, a little way from the homes (it smokes)', 'power', 'bad'],
  power: (n) => [`Power is ${n}% short: we need another plant`, 'power', 'bad'],
  unpowered: ['Some zoned land has no power in reach: zone up to it, or run a power line there', 'power'],
  noroad: (n) => [`${n} lot${n > 1 ? 's are' : ' is'} too far from a road to be built on`, null],
  'start-grow': ['Roads, land and power are in place. Give people a few weeks to arrive: the ▶▶ button hurries time along', null, 'nudge'],
  'start-jobs': ['People need work near home: zone some shops and industry as well', null, 'nudge'],
  'start-water': ['A growing town expects water, and bigger buildings need it: put up a water tower and run a pipe under the street', 'water', 'nudge'],
  water: (n) => [`Water is ${n}% short: add a pump or a tower`, 'water', 'bad'],
  nowater: ['Buildings are going without water', 'water', 'bad'],
  'need-water': (n) => [`${n}% of residents have no water on tap: run pipes to them`, 'water', 'nudge'],
  'need-school': want('a school', 'edu'), 'need-fire': want('a fire station', 'fire'), 'need-police': want('a police station', 'police'), 'need-hospital': want('a hospital', 'health'),
  abandoned: (n) => [`${n}% of our buildings stand abandoned`, 'mood', 'bad'],
  tax: ['Taxes above 14% are driving people out', 'mood', 'bad'],
  jobs: (n) => [`${n}% of workers have no job: zone shops or industry`, null],
  workers: (n) => [`${n}% of jobs are unfilled: zone more homes`, null],
  traffic: (n) => [`${n} stretches of road are jammed: lay more streets, or bring work nearer to homes`, 'traffic', 'bad'],
  crime: ['Crime is high where people live: build police', 'crime', 'bad'],
  pollution: ['Homes are choking on smoke: keep industry and power stations away from them', 'pollution', 'bad'],
  losing: ['We are spending more than we earn', null, 'bad'],
  'want-r': ['People want homes: zone more residential', null, 'good'],
  'want-c': ['Shops are wanted: zone more commercial', null, 'good'],
  'want-i': ['Industry is wanted: zone more industrial', null, 'good'],
};
const CALM = 'All is well, Mayor. Nothing needs you just now.';
const article = (s) => (/^[aeiou]/.test(s) ? 'an ' : 'a ') + s;

export function createUi($, on) {
  let city = null, cur = 'town', spot = null, peek = null, who = null, toastT = 0, lastNotes = '', sliding = false; // spot: the tile clicked on, kept open; peek: the tile the pointer is on
  const notes = new Notes(), COLLAPSED = 'slop-town:notes-collapsed'; let folded = false, seen = new Set();
  try { folded = localStorage.getItem(COLLAPSED) === '1'; } catch { /* no storage */ }

  // --- map views ---
  $('bud').innerHTML = BUDGET_ICON; $('gra').innerHTML = GRAPH_ICON; $('menu').innerHTML = MENU_ICON; $('vw').innerHTML = LAYERS_ICON; $('nt').insertAdjacentHTML('afterbegin', ADVISOR_ICON); $('dozer').innerHTML = BULLDOZER;
  // full screen: the button (or F) takes the whole screen and gives it back. Hidden where the browser can't (an iPhone).
  { const b = $('full'), el = document.documentElement, can = !!(document.fullscreenEnabled ?? document.webkitFullscreenEnabled), now = () => !!(document.fullscreenElement ?? document.webkitFullscreenElement);
    const paint = () => { b.innerHTML = now() ? UNFULL_ICON : FULL_ICON; b.setAttribute('aria-pressed', String(now())); b.dataset.label = now() ? 'Leave full screen' : 'Full screen'; b.title = `${b.dataset.label} (F)`; };
    b.hidden = !can; paint();
    b.addEventListener('click', () => { try { const p = now() ? (document.exitFullscreen ?? document.webkitExitFullscreen).call(document) : (el.requestFullscreen ?? el.webkitRequestFullscreen).call(el); p?.catch?.(() => {}); } catch { /* refused: stay as we are */ } b.blur(); });
    for (const ev of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(ev, paint); }
  const strip = $('views'), tip = $('tip');
  // The row of views: the town, then a button for each group. A group's button opens that group's own views in the
  // row's place (showing the one looked at last), with a way back to the first row.
  let group = null; const lastIn = {};
  const tab = (k, name, icon, on, more = '') => `<button type="button" ${more} aria-label="${name}" aria-pressed="${on}">${icon}<span class="nm">${name}</span></button>`;
  const drawStrip = () => {
    const g = VIEW_GROUPS.find((x) => x.g === group);
    strip.innerHTML = g ? `<button type="button" class="back" data-back aria-label="All map views" title="Back to all map views">${BACK_ICON}<span class="nm">${g.name}</span></button>` + g.kinds.map((k) => tab(k, view(k).name, VIEW_ICONS[k], k === cur, `data-k="${k}"`)).join('')
      : tab('town', 'Town', VIEW_ICONS.town, cur === 'town', 'data-k="town"') + VIEW_GROUPS.map((x) => tab(x.g, x.name, GROUP_ICONS[x.g], x.kinds.includes(cur), `data-g="${x.g}" aria-haspopup="true"`)).join('');
    strip.classList.toggle('sub', !!g); fit();
  };
  const small = () => document.body.classList.contains('compact'); // the small-screen layout: see style.css
  // When the names would not fit beside the panels, the tabs become pictures; the one you point at says what it is.
  const fit = () => { strip.classList.remove('compact'); tip.hidden = true; if (strip.scrollWidth > strip.clientWidth + 1) strip.classList.add('compact'); };
  const say = (b) => { if (!b || !strip.classList.contains('compact')) { tip.hidden = true; return; } const r = b.getBoundingClientRect(); tip.textContent = b.getAttribute('aria-label'); tip.hidden = false; tip.style.left = `${Math.min(innerWidth - 50, Math.max(50, r.left + r.width / 2))}px`; tip.style.top = `${r.bottom + 9}px`; };
  strip.addEventListener('pointerover', (e) => { if (e.pointerType !== 'touch') say(e.target.closest('button')); });
  strip.addEventListener('focusin', (e) => say(e.target.closest('button')));
  strip.addEventListener('pointerleave', () => say(null));
  strip.addEventListener('focusout', () => say(null));
  strip.addEventListener('scroll', () => say(null));
  addEventListener('resize', fit);
  const legend = () => {
    const v = view(cur), el = $('legend');
    el.hidden = cur === 'town' || $('views').hidden; if (el.hidden || !city) return;
    el.innerHTML = `<span class="now">${v.avg ? v.avg(city) : v.cover ? `${[...city.civics.values()].filter((c) => c.kind === v.cover && c.works).length} working` : ''}</span><b>${v.name}</b>
      <div class="ramp" style="background:${css(v)}"></div><div class="ends"><span>${v.lo}</span><span>${v.hi}</span></div><p>${v.note}</p><i class="x" aria-hidden="true">Tap to close</i>`;
  };
  const setView = (k, tell = true) => { cur = k; const g = groupOf(k); if (g) { lastIn[g.g] = k; group = g.g; } drawStrip(); legend(); if (tell) on.view(k); };
  strip.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if ('back' in b.dataset) { group = null; drawStrip(); strip.querySelector('[aria-pressed="true"]')?.focus(); return; }
    if (b.dataset.g) { const g = VIEW_GROUPS.find((x) => x.g === b.dataset.g); group = g.g; setView(g.kinds.includes(cur) ? cur : lastIn[g.g] ?? g.kinds[0]); return; } // the group's views, and the one looked at last
    setView(b.dataset.k === cur && cur !== 'town' ? 'town' : b.dataset.k); if (small() && cur === 'town') document.body.classList.remove('views-open');
  });
  drawStrip();
  $('legend').addEventListener('click', () => { if (small() && cur !== 'town') setView('town'); }); // on a small screen the key is the way back to the town

  // --- budget ---
  const bud = $('budget');
  const budget = () => {
    if (bud.hidden || !city) return;
    const E = city.E, B = city.budget, R = E.tax.rate, F = E.services.funding, have = (k) => [...city.civics.values()].some((c) => c.kind === k);
    const money = (v) => (Math.abs(v) < 10 && Math.abs(v) % 1 > 0.05 ? v.toFixed(1) : fmt(v)), per = (v) => perPeriod(E, v), unit = getPeriod() === 'year' ? 'a year' : 'a month';
    const taxRow = (z) => `<label class="brow"><span><i class="dot" style="background:var(--${z})"></i>${ZONE[z]}</span><input type="range" data-tax="${z}" min="${R.min}" max="${R.max}" step="${R.step}" value="${city.tax[z]}"><output>${city.tax[z]}%</output><small>${money(per(B.income[z]))}</small></label>`;
    const fundRow = (k) => `<label class="brow${have(k) ? '' : ' off'}"><span>${cap(CIVIC[k].name.replace(' station', ''))}</span><input type="range" data-fund="${k}" min="${F.min * 100}" max="${F.max * 100}" step="10" value="${Math.round(city.funding[k] * 100)}"><output>${Math.round(city.funding[k] * 100)}%</output><small></small></label>`;
    const line = (name, v) => (Math.round(per(v) * 10) ? `<tr><td>${name}</td><td>${v < 0 ? '−' : ''}${money(Math.abs(per(v)))}</td></tr>` : '');
    const s = city.stats, focus = document.activeElement?.dataset, hold = focus?.tax ? `[data-tax="${focus.tax}"]` : focus?.fund ? `[data-fund="${focus.fund}"]` : '';
    const ledger = getPeriod() === 'year'
      ? `<span>Banked each month, ten a year</span>`
      : `<span>Last month <b class="${city.lastMonth < 0 ? 'neg' : 'pos'}">${signed(city.lastMonth)}</b></span><span>Payday in ${Math.max(1, Math.ceil(city.weeksToPayday - 1e-9))} week${Math.ceil(city.weeksToPayday - 1e-9) > 1 ? 's' : ''}</span>`;
    bud.innerHTML = `<div class="bhead"><h2>Budget</h2><div class="seg" role="group" aria-label="Show the budget by"><button type="button" data-per="month" aria-pressed="${getPeriod() === 'month'}">Month</button><button type="button" data-per="year" aria-pressed="${getPeriod() === 'year'}">Year</button></div></div>
      <div class="payday">${ledger}</div>
      <h3>Taxes · income ${unit}</h3>${ZONES.map(taxRow).join('')}
      <h3>Service funding</h3>${Object.keys(SERVICES).map(fundRow).join('')}
      <h3>${getPeriod() === 'year' ? 'A year' : 'A month'}, at today's rate</h3>
      <table>${line('Taxes', B.in)}${line('Roads', -B.upkeep.roads)}${line('Power', -B.upkeep.power)}${line('Water', -B.upkeep.water)}${line('Services', -B.upkeep.services)}${line('Parks', -B.upkeep.parks)}${B.interest ? line('Interest on debt', -B.interest) : ''}
        <tr class="sum ${B.net < 0 ? 'neg' : 'pos'}"><td>Net</td><td>${per(B.net) < 0 ? '−' : '+'}${money(Math.abs(per(B.net)))}</td></tr></table>
      <p class="facts">${fmt(s.residents)} residents · ${fmt(s.jobsAll)} jobs · ${Math.round(s.unemployment * 100)}% out of work${s.vacancy > 0.01 ? ` · ${Math.round(s.vacancy * 100)}% of jobs unfilled` : ''}<br>Each point of tax above ${R.neutral}% cools demand for that zone; above ${E.decay.stress.tax_above.rate}% buildings start to empty.${city.refunded ? `<br>Power lines paid back when buildings went up over them: ◎ ${fmt(city.refunded)}.` : ''}</p>`;
    if (hold) bud.querySelector(hold)?.focus();
  };
  bud.addEventListener('click', (e) => { const b = e.target.closest('[data-per]'); if (b) { setPeriod(b.dataset.per); b.blur(); } });
  addEventListener('slop-period', () => budget());
  bud.addEventListener('input', (e) => {
    const t = e.target; if (!city) return;
    sliding = true;
    if (t.dataset.tax) { city.setTax(t.dataset.tax, +t.value); t.nextElementSibling.textContent = `${city.tax[t.dataset.tax]}%`; }
    else if (t.dataset.fund) { city.setFunding(t.dataset.fund, t.value / 100); t.nextElementSibling.textContent = `${t.value}%`; }
    on.change();
  });
  bud.addEventListener('change', () => { sliding = false; budget(); }); // the sums are redrawn once the slider is let go
  bud.addEventListener('keydown', (e) => e.stopPropagation());

  // --- graphs: the town's numbers month by month, in a window of their own ---
  const graphs = createTrends($, () => city);

  // --- inspector ---
  const inspect = () => {
    const el = $('inspect'), at = spot || peek; document.body.classList.toggle('inspecting', !!(spot && city));
    if (!spot && who !== null && city) { // somebody on the street: a car (whose it is) or a person walking; and where they are off to
      const p = city.folk.person(who), t = on.clock(), s = p && city.folk.status(who, t.hour, t.day), walking = s?.code === 'walk'; if (p) { el.classList.remove('kept'); el.innerHTML = walking ? `<h3>${p.name}</h3><div class="sub">${p.age}${city.folk.title(who) ? ` · ${city.folk.title(who)}` : ''} · the ${p.last} household</div><ul><li>${s.text}</li></ul><p class="tip">Click to meet them</p>` : `<h3>The ${p.last} household's ${on.car(p.hid) ?? 'car'}</h3><div class="sub">${p.name}, ${p.age}${city.folk.title(who) ? ` · ${city.folk.title(who)}` : ''}</div><ul><li>${s?.text ?? ''}</li></ul><p class="tip">Click to meet the household</p>`; el.hidden = false; return; }
    }
    if (!at || !city) { el.hidden = true; return; }
    el.classList.toggle('kept', !!spot);
    const a = city.at(at[0], at[1]), L = a.lot, c = a.civic, E = city.E, items = []; let title = 'Open land', sub = '';
    const bad = (t) => items.push(`<li class="bad">${t}</li>`), good = (t) => items.push(`<li class="good">${t}</li>`), say = (t) => items.push(`<li>${t}</li>`);
    if (a.water) { title = a.road ? (a.line ? 'Bridge, with a power line along it' : 'Bridge') : a.line ? 'Power line over the water' : 'Water'; if (a.road) sub = `Upkeep ${fmt(E.networks.road.bridge.upkeep)} a year`; }
    else if (c) {
      const u = city.spec(c.kind); title = CIVIC[c.kind].name; sub = `Upkeep ${fmt(u.upkeep * (city.funding[c.kind] ?? 1))} a year`;
      if (u.makes) say(`Makes ${u.units} units of ${u.makes}`);
      if (c.kind in SERVICES) { if (c.works) good(c.kind === 'fire' ? `Working: saves buildings ${u.radius} tiles around, holds fires ${u.contain_radius} tiles around` : `Working: reaches ${u.radius} tiles`); else { if (!city.nearRoad(c)) bad(WHY.road); if (!(city.max(city.f.power, c) > 0)) bad(WHY.power); } }
      else if (u.makes === 'water' && c.works === false) bad('Not pumping: no power');
      if (u.pollution) say(`Pollutes ${u.pollution_radius} tiles around`);
      if (u.land_value && !(c.kind in SERVICES)) good(`Lifts land value ${u.radius} tiles around`);
    } else if (L) {
      const size = `${L.a}×${L.b}`, b = L.kind && city.kinds[L.kind];
      if (L.state === 'empty') {
        title = `Empty ${ZONE[L.zone].toLowerCase()} lot`; sub = `${size} tiles`;
        if (L.why?.length) L.why.forEach((w) => bad(WHY[w])); else {
          const p = city.choose(L); if (p.kind) good(`Ready for ${article(NAMES[p.kind])}`); else say('Will be cut into smaller plots');
          for (const w of p.want || []) say(`For something better: ${WHY[w].toLowerCase()}`);
        }
      } else if (L.state === 'building') { title = NAMES[L.kind]; sub = `Being built · ${Math.max(1, Math.ceil(L.t))} week${L.t > 1 ? 's' : ''} to go`; }
      else if (L.state === 'rubble') { title = 'Rubble'; sub = `${ZONE[L.zone]} lot, ${size}`; say('Will be built over in time, or demolish it to clear the lot'); }
      else {
        title = (L.state === 'abandoned' ? 'Abandoned ' : '') + NAMES[L.kind]; const n = Math.round(city.cap(L) * L.occ), most = city.cap(L);
        sub = L.state === 'abandoned' ? `${ZONE[L.zone]} · empty for ${Math.floor(L.t)} week${Math.floor(L.t) === 1 ? '' : 's'}` : `${n} of ${most} ${L.zone === 'r' ? 'residents' : 'jobs'} · pays ${fmt(most * L.occ * E.tax.per_capita[L.zone] * city.rate(L.kind) * city.tax[L.zone] / 100)} a year`;
        if (L.state === 'built') {
          const t = troubles(city.explain(L));
          if (t.risk) bad(`<b>${t.risk}</b>`);
          t.causes.forEach((c, i) => bad(i ? c : `<b>${c}</b>`));
          if (!t.causes.length) good('Nothing troubling it');
          if (L.dark > 0 && !L.why.includes('power')) bad('Power is cutting out');
        } else {
          if (L.cause) bad(`<b>Emptied because: ${WHY[L.cause]}</b>`);
          if (L.why?.length) L.why.forEach((w) => bad(WHY[w])); else say('People will move back in when demand picks up');
        }
      }
      if (L.fire) bad(`On fire: ${{ saved: 'a fire engine is on its way', contained: 'too far from a fire station to be saved, but the fire will be held here', wild: 'no fire station reaches it, and the fire may spread' }[L.fire.fate]}`);
    } else if (a.road) title = a.line ? 'Road, with a power line over it' : 'Road';
    else if (a.line) title = 'Power line';
    if (a.pipe) say(a.wet ? 'A water pipe runs under here' : 'A dry pipe runs under here: join it to a pump or tower');
    const row = (k, v) => `<dt>${k}</dt><dd>${v}</dd>`, cover = (v) => (v >= E.services.cover_min ? `${Math.round(v * 100)}%` : 'none');
    el.innerHTML = `${spot ? '<button class="ghost x" type="button" aria-label="Close">✕</button>' : ''}<h3>${title}</h3><div class="sub">${sub}</div>${items.length ? `<ul>${items.join('')}</ul>` : ''}
      ${a.water ? '' : `<dl>${row('Land value', Math.round(a.value))}${row('Pollution', Math.round(a.pollution))}${row('Crime', Math.round(a.crime))}${row('Power · water', `${a.power ? 'yes' : 'no'} · ${a.wet ? 'yes' : 'no'}`)}${row('School · hospital', `${cover(a.edu)} · ${cover(a.health)}`)}${row('Police · fire', `${cover(a.police)} · ${cover(a.fire)}`)}${row(a.road ? 'Traffic' : 'Traffic near by', Math.round(a.road ? a.traffic : a.jam))}</dl>`}${spot ? '' : '<p class="tip">Click to keep this open</p>'}`;
    el.hidden = false;
  };
  $('inspect').addEventListener('click', (e) => { if (e.target.closest('.x')) { spot = null; details.close(); inspect(); on.spot?.(); } });
  // --- the details window: the people of a home, a business or a service, and each household and person (details.js) ---
  const details = createDetails($, () => ({ city, ...on.clock() }), { goto: (x, y) => on.goto(x, y), links: (l) => on.links(l), car: (hid) => on.car(hid), focus: (pid) => on.focus?.(pid) });
  const detail = () => { // what was clicked on, if people have to do with it
    const a = spot && city ? city.at(spot[0], spot[1]) : null;
    if (a?.civic) details.open(`civic:${a.civic.id}`); else if (a?.lot?.kind && (a.lot.state === 'built' || a.lot.state === 'abandoned')) details.open(`lot:${a.lot.key}`); else details.close();
  };
  // the tool in hand, said beside the tools (with nothing in hand there is nothing to say: the pointer just looks at things)
  const hand = (name) => { $('hand').innerHTML = name ? `<b>${name}</b> in hand · <kbd>Esc</kbd> puts it down` : ''; $('hand').hidden = !name; $('hand').classList.toggle('busy', !!name); };
  hand(null);

  // --- the advisor: what needs attention (the most pressing first, said out loud at the top) and what has just
  // happened, in one list that can be folded away ---
  $('notes-toggle').querySelector('.face').innerHTML = ADVISOR; $('notes-toggle').querySelector('.chev').innerHTML = CHEVRON;
  const alerts = () => {
    if (!city) return;
    notes.setAlerts(city.alerts().filter((a) => ALERT[a.code]).map((a) => { const t = ALERT[a.code], [text, view, cls] = typeof t === 'function' ? t(a.n, a.soon) : t; return { code: a.code, text, view: view || null, cls: cls || '', at: a.at || null }; }));
    drawNotes();
  };
  const drawNotes = () => {
    const items = notes.items(), el = $('alerts'), list = $('notes-list'), sig = JSON.stringify([items.map((i) => i.key + i.text + (i.at || '')), folded]);
    if (sig === lastNotes) return; lastNotes = sig;
    const fresh = folded && items.some((i) => !seen.has(i.key));
    if (!folded) seen = new Set(items.map((i) => i.key));
    el.classList.toggle('folded', folded); el.classList.toggle('empty', !items.length); el.classList.toggle('fresh', fresh);
    $('notes-toggle').setAttribute('aria-expanded', String(!folded)); $('notes-count').textContent = items.length; $('notes-count').hidden = !items.length; $('nt-count').textContent = items.length; $('nt-count').hidden = !items.length; $('menu').classList.toggle('has', items.length > 0); $('notes-clear').hidden = !items.length || folded;
    const top = list.scrollTop;
    // the first is what the advisor is saying; the rest wait their turn under it. With nothing to say, a word of calm.
    list.innerHTML = items.map((i, at) => `<li data-key="${i.key}"${i.view ? ` data-view="${i.view}"` : ''}${i.at ? ` data-at="${i.at.join(',')}"` : ''} class="${i.cls}${at ? '' : ' say'}" title="${i.text}${i.at ? ' (click to go there)' : i.view ? ` (shows the ${view(i.view).name.toLowerCase()} map)` : ''}"><span class="t">${i.text}</span><button class="x" type="button" aria-label="Dismiss">✕</button></li>`).join('') || `<li class="calm say"><span class="t">${CALM}</span></li>`;
    list.scrollTop = top;
  };
  $('notes-toggle').addEventListener('click', () => { folded = !folded; try { localStorage.setItem(COLLAPSED, folded ? '1' : '0'); } catch { /* no storage */ } lastNotes = ''; drawNotes(); });
  $('notes-clear').addEventListener('click', () => { notes.clear(); drawNotes(); });
  $('notes-list').addEventListener('click', (e) => {
    const li = e.target.closest('li'); if (!li?.dataset.key) return;
    if (e.target.closest('.x')) { notes.dismiss(li.dataset.key); drawNotes(); }
    else if (li.dataset.at) { const v = li.dataset.view || 'town'; if (cur !== v) setView(v); on.goto(...li.dataset.at.split(',').map(Number)); if (small()) document.body.classList.remove('notes-open'); } // go and look, in the map view that shows it
    else if (li.dataset.view) setView(li.dataset.view);
  });

  const toast = (text, ms = 3500) => { const el = $('toast'); el.textContent = text; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, ms); };

  return {
    fit,
    attach(c) { city = c; graphs.hide(); details.close(); spot = peek = who = null; notes.reset(); seen = new Set(); lastNotes = ''; this.refresh(); $('over').hidden = !c?.lost; },
    // after a tick or an edit
    refresh() {
      if (!city) return;
      legend(); if (!sliding) budget(); inspect(); alerts(); graphs.refresh(); details.refresh();
      const news = city.events.splice(0);
      if (news.some((e) => e.type === 'bankrupt')) $('over').hidden = false;
      const said = newsOf(news, NAMES); for (const n of said) notes.add(n.text, n.cls, n.at);
      if (said.length) { toast(said.at(-1).text, said.at(-1).cls === 'good' ? 6000 : 3500); lastNotes = ''; drawNotes(); }
      const pops = popsOf(news, SHORT_WHY); if (pops.length) on.pops(pops); // words over the spot, not notes
    },
    openBudget: budget,
    graphs,
    spot: () => spot,
    show(x, y) { const was = spot; spot = x === undefined || (spot && spot[0] === x && spot[1] === y) ? null : [x, y]; inspect(); detail(); if (was || spot) on.spot?.(); }, // a click keeps a tile's details open; a second click on it, or none, lets go
    // the tile under the pointer (none: the pointer is not on the map). Its details show unless another tile's are kept open.
    peek(x, y) { const at = x === undefined ? null : [x, y]; if (String(at) === String(peek) && who === null) return; peek = at; who = null; if (!spot) inspect(); },
    // a car under the pointer instead: its driver (a person of the town)
    peekWho(pid) { if (who === pid) return; who = pid; peek = null; if (!spot) inspect(); },
    details,
    hand,
    setView, toast,
    get view() { return cur; },
  };
}
//# sourceURL=slop-town/src/ui.js
// The way a car or a walker takes through one road tile: a line of points in the tile, from its middle (u, v), from
// where it comes in at one edge to where it leaves at another. It keeps to a side of the way it is going: a car to its
// lane (side about 0.11 of a tile to the right of the middle of the road), a walker to a pavement (side +-0.3).
//   straight on      a straight line
//   a turn           a quarter circle round the corner of the tile the road bends about, as the road itself is drawn:
//                    the lane (or the pavement, inside or outside the bend) follows the curve
//   a turn or straight on at a junction, on foot
//                    round the junction's corners on the pavement, and over each street on its zebra crossing, never
//                    through the middle of the junction (QS: where the corners are)
//   turning back     round the middle of the tile (a dead end)
// din: the way it was going coming in (null: it starts here, in the middle of the tile); dout: the way it goes on
// (null: its trip ends here, and it pulls in to the kerb, or steps off the pavement indoors). Directions are [du, dv]
// steps to a neighbouring tile.
export const QS = 0.35;
const add = (a, b) => [a[0] + b[0], a[1] + b[1]], mul = (a, k) => [a[0] * k, a[1] * k];
// the side of travel along d, s to its right (in tile space): positive s keeps right
export const perp = (d, s) => [-d[1] * s, d[0] * s];
const same = (a, b) => a[0] === b[0] && a[1] === b[1];
// points round a circle about c, from a to b, the short way (or the long way, with long), every ~0.06 of a tile
function round(c, a, b, long = false) {
  const r = Math.hypot(a[0] - c[0], a[1] - c[1]), a0 = Math.atan2(a[1] - c[1], a[0] - c[0]);
  let sw = Math.atan2(b[1] - c[1], b[0] - c[0]) - a0; while (sw > Math.PI) sw -= 2 * Math.PI; while (sw < -Math.PI) sw += 2 * Math.PI;
  if (long) sw = sw > 0 ? sw - 2 * Math.PI : sw + 2 * Math.PI;
  const n = Math.max(2, Math.ceil((Math.abs(sw) * Math.max(r, 0.05)) / 0.06));
  return Array.from({ length: n + 1 }, (_, i) => [c[0] + Math.cos(a0 + (sw * i) / n) * r, c[1] + Math.sin(a0 + (sw * i) / n) * r]);
}
// the four corners of a junction a walker goes round, in order round the square
const CORNERS = [[-QS, -QS], [QS, -QS], [QS, QS], [-QS, QS]];
const cornerOf = (p) => CORNERS.findIndex((c) => Math.sign(c[0]) === Math.sign(p[0]) && Math.sign(c[1]) === Math.sign(p[1]));

export function wayThrough(din, dout, side, { walk = false, junction = false, kerb = walk ? side * 1.4 : 0.3 } = {}) {
  const d0 = din ?? dout ?? [1, 0];
  const E = din ? add(mul(din, -0.5), perp(din, side)) : perp(d0, side); // where it comes in
  if (!dout) return [E, add(perp(d0, side), mul(d0, din ? -0.05 : 0.02)), add(mul(d0, din ? 0.15 : 0.12), perp(d0, kerb))]; // pulling in
  const X = add(mul(dout, 0.5), perp(dout, side)); // where it leaves
  if (!din) return [E, X];
  if (walk && junction) { // round the corners, crossing each street on its zebra
    const s = Math.sign(side) || 1, a = cornerOf(add(mul(din, -QS), perp(din, s * QS))), b = cornerOf(add(mul(dout, QS), perp(dout, s * QS)));
    const fwd = (b - a + 4) % 4, step = fwd <= 2 ? 1 : -1, out = [E];
    for (let i = a, n = 0; n < 5; i = (i + step + 4) % 4, n++) { out.push(CORNERS[i]); if (i === b) break; }
    return [...out, X];
  }
  if (same(din, dout)) return [E, X];
  if (same(din, mul(dout, -1))) { // turning back: round the middle of the tile, the far side first
    const a = perp(din, side), b = perp(dout, side), mid = mul(din, Math.max(Math.abs(side), 0.12));
    return [E, ...round([0, 0], a, mid).slice(0, -1), ...round([0, 0], mid, b), X];
  }
  return round(add(mul(din, -0.5), mul(dout, 0.5)), E, X); // a bend: round the corner the road turns about
}

// A way with its length: { pts, at: [distance to each point], len }.
export function way(pts) {
  const at = [0]; for (let i = 1; i < pts.length; i++) at.push(at[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return { pts, at, len: at.at(-1) };
}
// where on a way, s along it: { p: [u, v], d: [du, dv] the way it is facing there (a unit step) }
export function along(w, s) {
  const { pts, at } = w; let i = 1; while (i < pts.length - 1 && at[i] < s) i++;
  const a = pts[i - 1], b = pts[i], L = at[i] - at[i - 1] || 1, k = Math.max(0, Math.min(1, (s - at[i - 1]) / L));
  const d = [b[0] - a[0], b[1] - a[1]], m = Math.hypot(d[0], d[1]) || 1;
  return { p: [a[0] + d[0] * k, a[1] + d[1] * k], d: [d[0] / m, d[1] / m] };
}
// the nearest of the eight headings a sprite is drawn at for a facing [du, dv] (0: +u, 2: +v, 4: -u, 6: -v)
export const headingOf = (d) => ((Math.round(Math.atan2(d[1], d[0]) / (Math.PI / 4)) % 8) + 8) % 8;
//# sourceURL=slop-town/src/ways.js
