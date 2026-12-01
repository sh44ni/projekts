import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

/* =========================================================================
   PROBO 3D MODULE — Reused from robot-mascot.html with hero jump poses & stage API
   ========================================================================= */
export const PROBO_CONFIG = {
  colors: {
    pearl: '#ECEAF0', sheen: '#CBBFEA',          // white shell + lavender sheen
    metal: '#A39BBB', metalLight: '#C9C2DC',     // brushed lavender metal (ear cup face uses metalLight)
    black: '#08080b', glass: '#020203',
    glow: '#EFE6FF', halo: '#B9A6FF',            // glow core + halo tint
    floor: '#0b0b0f',
  },
  height: 2.0,                                    // total robot height in world units
  proportions: { head: 0.41, neck: 0.025, torso: 0.25, legs: 0.30 }, // share of total height
  headExponent: 2.6,                              // superellipsoid exponent: 2 = sphere, higher = boxier
  headWidthRatio: 1.3,                            // head width / head height (without bump)
  screen: { bezelW: 0.74, bezelH: 0.60, bezelExp: 3.6, glassW: 0.65, glassH: 0.488, glassExp: 4.2, cy: -0.015 },
  seamWarp: 0.62,                                 // >0 enlarges the chest pentagon / front panels
  socketDepth: 0.008,                             // emblem socket recess depth
  emblemScale: 0.124,                             // logo units (half-height = 1) -> world units
  glow: { eyes: 3.2, seams: 2.3, rings: 2.2 },    // emissive strengths (must exceed bloom threshold to glow)
  bloom: { strength: 0.34, radius: 0.5, threshold: 1.5 }, // threshold above white shell peak so it never halos
  springs: { elbow: [16, 0.42], wrist: [13, 0.38], head: [7.5, 0.55] }, // follow-through: [frequency rad/s, damping ratio]
  toneMapping: 'AgX',                             // 'AgX' (filmic, natural highlights) or 'ACESFilmic'
  exposure: 1.75,
  surface: { orangePeel: 0, brushed: 0.12, smudge: false }, // smooth lacquer finish without edge speckle
  camera: { fov: 26, theta: -11, phi: -2.8, targetY: 0.96, frameHalfHeight: 1.12, frameHalfWidth: 0.72 },
  follow: { strength: 1, yaw: 25, pitch: 12, damping: 5.5 }, // head/eye pointer follow (degrees)
  poseTime: 0.48, exprTime: 0.18,                 // default transition durations (seconds)
};

const DEG = Math.PI / 180, V2 = THREE.Vector2, V3 = THREE.Vector3;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
const cubicInOut = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const poseEase = t => cubicInOut(t) + 0.22 * t * Math.sin(Math.PI * t) ** 2;

/* derived dimensions */
const H = PROBO_CONFIG.height, PR = PROBO_CONFIG.proportions;
const LEG_H = H * PR.legs, TORSO_H = H * PR.torso, NECK_H = H * PR.neck, HEAD_H = H * PR.head;
const HD = { p: PROBO_CONFIG.headExponent, bump: HEAD_H * 0.07 };
HD.b = (HEAD_H - HD.bump) / 2; HD.a = HD.b * PROBO_CONFIG.headWidthRatio; HD.c = HD.b * 1.1;
const TD = { rx: TORSO_H * 0.58, ry: TORSO_H * 0.54, rz: TORSO_H * 0.5, k: 0.12, cy: TORSO_H * 0.5, shX: TORSO_H * 0.66, shY: TORSO_H * 0.74 };

/* =========================================================================
   POSES & EXPRESSIONS (including the 6 hero jump phases: crouch, launch, tuck, descend, land, rebound)
   ========================================================================= */
export const JOINTS = ['hips', 'torso', 'neck', 'head', 'shoulderL', 'shoulderR', 'elbowL', 'elbowR', 'wristL', 'wristR', 'hipL', 'hipR', 'kneeL', 'kneeR', 'ankleL', 'ankleR'];
const IDLE_ARMS = { shoulderL: [3, 0, 8], shoulderR: [3, 0, -8], elbowL: [-14, 0, 0], elbowR: [-14, 0, 0], wristL: [0, -8, 0], wristR: [0, 8, 0], hipL: [0, 0, 1], hipR: [0, 0, -1] };

export const POSES = {
  idle:      { expression: 'neutral',  hands: ['relaxed', 'relaxed'], joints: { ...IDLE_ARMS } },
  wave:      { expression: 'happy',    hands: ['open', 'relaxed'],    joints: { ...IDLE_ARMS, torso: [0, -4, -2], head: [-2, 6, -6], shoulderL: [-12, 0, 86], elbowL: [0, 0, 82], wristL: [0, 90, -6] } },
  present:   { expression: 'happy',    hands: ['open', 'relaxed'],    joints: { ...IDLE_ARMS, torso: [0, 8, 0], head: [8, 24, -5], shoulderL: [-22, 0, 70], elbowL: [0, 0, 14], wristL: [0, 180, 0] } },
  thumbsUp:  { expression: 'wink',     hands: ['thumbsUp', 'relaxed'],joints: { ...IDLE_ARMS, torso: [0, -6, 0], head: [-3, 8, -7], shoulderL: [-38, 0, 12], elbowL: [-92, 0, 0], wristL: [0, -20, 0] } },
  think:     { expression: 'thinking', hands: ['relaxed', 'point'],   joints: { ...IDLE_ARMS, torso: [4, 0, 0], head: [-8, -12, 9], shoulderR: [-40, 0, -6], elbowR: [-82, 0, 16], wristR: [-14, 24, 6] } },
  celebrate: { expression: 'happy',    hands: ['open', 'open'],       joints: { ...IDLE_ARMS, torso: [-3, 0, 0], head: [-10, 0, 0], shoulderL: [-8, 0, 125], shoulderR: [-8, 0, -125], elbowL: [0, 0, 22], elbowR: [0, 0, -22], wristL: [0, 90, 0], wristR: [0, -90, 0] } },
  // Hero Jump Sequence Poses
  crouch:    { expression: 'curious',  hands: ['fist', 'fist'],       lift: -0.05, joints: { ...IDLE_ARMS, torso: [12, 0, 0], head: [-8, 8, 0], shoulderL: [22, 0, 16], shoulderR: [22, 0, -16], elbowL: [-42, 0, 0], elbowR: [-42, 0, 0], hipL: [-30, 0, 2], hipR: [-30, 0, -2], kneeL: [58, 0, 0], kneeR: [58, 0, 0], ankleL: [-28, 0, 0], ankleR: [-28, 0, 0] } },
  launch:    { expression: 'wide',     hands: ['open', 'open'],       lift: 0.02,  joints: { ...IDLE_ARMS, torso: [-6, 0, 0], head: [-6, 4, 0], shoulderL: [-28, 0, 74], shoulderR: [-28, 0, -74], elbowL: [-16, 0, 12], elbowR: [-16, 0, -12], hipL: [10, 0, 3], hipR: [10, 0, -3], kneeL: [-6, 0, 0], kneeR: [-6, 0, 0], ankleL: [14, 0, 0], ankleR: [14, 0, 0] } },
  tuck:      { expression: 'wide',     hands: ['open', 'open'],       lift: 0,     joints: { ...IDLE_ARMS, torso: [6, 0, 0], head: [-8, 0, 0], shoulderL: [-16, 0, 114], shoulderR: [-16, 0, -114], elbowL: [-20, 0, 18], elbowR: [-20, 0, -18], wristL: [0, 42, 0], wristR: [0, -42, 0], hipL: [-38, 0, 4], hipR: [-38, 0, -4], kneeL: [72, 0, 0], kneeR: [72, 0, 0], ankleL: [-20, 0, 0], ankleR: [-20, 0, 0] } },
  descend:   { expression: 'wide',     hands: ['open', 'open'],       lift: 0,     joints: { ...IDLE_ARMS, torso: [3, 0, 0], head: [5, 0, 0], shoulderL: [-10, 0, 88], shoulderR: [-10, 0, -88], elbowL: [-14, 0, 12], elbowR: [-14, 0, -12], hipL: [-12, 0, 3], hipR: [-12, 0, -3], kneeL: [24, 0, 0], kneeR: [24, 0, 0], ankleL: [-10, 0, 0], ankleR: [-10, 0, 0] } },
  land:      { expression: 'happy',    hands: ['open', 'open'],       lift: -0.05, joints: { ...IDLE_ARMS, torso: [11, 0, 0], head: [7, 0, 0], shoulderL: [12, 0, 38], shoulderR: [12, 0, -38], elbowL: [-34, 0, 10], elbowR: [-34, 0, -10], hipL: [-28, 0, 3], hipR: [-28, 0, -3], kneeL: [54, 0, 0], kneeR: [54, 0, 0], ankleL: [-26, 0, 0], ankleR: [-26, 0, 0] } },
  rebound:   { expression: 'happy',    hands: ['open', 'relaxed'],    lift: 0.04,  joints: { ...IDLE_ARMS, torso: [-3, 0, 0], head: [-4, 0, 0], shoulderL: [-10, 0, 32], shoulderR: [-10, 0, -32], elbowL: [-18, 0, 0], elbowR: [-18, 0, 0], hipL: [5, 0, 2], hipR: [5, 0, -2], kneeL: [-4, 0, 0], kneeR: [-4, 0, 0], ankleL: [8, 0, 0], ankleR: [8, 0, 0] } },
};

export const HANDS = {
  open: [0, 0, 0, 0, 0], relaxed: [0.22, 0.3, 0.36, 0.42, 0.2], fist: [1, 1, 1, 1, 0.85],
  thumbsUp: [1, 1, 1, 1, 0], point: [0, 1, 1, 1, 0.75],
};

const eye = (w, h, x = 0, y = 0, r = 0, arc = 0) => ({ w, h, x, y, r, arc });
export const EXPR = {
  neutral:  { L: eye(50, 104), R: eye(50, 104), smile: 0 },
  happy:    { L: eye(52, 96, 0, -8, 0, 1), R: eye(52, 96, 0, -8, 0, 1), smile: 1 },
  curious:  { L: eye(56, 122, -4, -6), R: eye(62, 132, 4, -10, -9), smile: 0 },
  wide:     { L: eye(58, 128, 0, -6), R: eye(58, 128, 0, -6), smile: 0.2 },
  thinking: { L: eye(44, 62, 24, -34), R: eye(50, 100, 24, -34), smile: 0 },
  wink:     { L: eye(50, 104), R: eye(52, 90, 0, -6, 0, 1), smile: 0.55 },
};
const flatExpr = e => [e.L.w, e.L.h, e.L.x, e.L.y, e.L.r, e.L.arc, e.R.w, e.R.h, e.R.x, e.R.y, e.R.r, e.R.arc, e.smile];

/* =========================================================================
   Geometry & Texture Helpers
   ========================================================================= */
function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
}
const radial = (stops) => (ctx, w, h) => {
  const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  stops.forEach(([o, c]) => g.addColorStop(o, c)); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
};

function mapWithNormal(fn, n, p, nn) {
  fn(n, p);
  const t1 = Math.abs(n.y) > 0.9 ? new V3(1, 0, 0) : new V3(0, 1, 0);
  t1.cross(n).normalize(); const t2 = new V3().crossVectors(n, t1), q = new V3(), e = 1e-3;
  const a = fn(q.copy(n).addScaledVector(t1, e).normalize(), new V3());
  const b = fn(q.copy(n).addScaledVector(t1, -e).normalize(), new V3());
  const c = fn(q.copy(n).addScaledVector(t2, e).normalize(), new V3());
  const d = fn(q.copy(n).addScaledVector(t2, -e).normalize(), new V3());
  nn.crossVectors(a.sub(b), c.sub(d)).normalize();
  if (nn.dot(n) < 0) nn.negate();
  return p;
}
function deformSphere(geo, fn) {
  const pos = geo.attributes.position, nor = geo.attributes.normal, sDir = new Float32Array(pos.count * 3), n = new V3(), p = new V3(), nn = new V3();
  for (let i = 0; i < pos.count; i++) {
    n.fromBufferAttribute(pos, i).normalize(); sDir[i * 3] = n.x; sDir[i * 3 + 1] = n.y; sDir[i * 3 + 2] = n.z;
    mapWithNormal(fn, n, p, nn);
    pos.setXYZ(i, p.x, p.y, p.z); nor.setXYZ(i, nn.x, nn.y, nn.z);
  }
  geo.setAttribute('sDir', new THREE.BufferAttribute(sDir, 3));
  pos.needsUpdate = nor.needsUpdate = true; geo.computeBoundingBox(); geo.computeBoundingSphere();
  return geo;
}
const superMap = (a, b, c, p) => (n, o) => {
  const r = Math.pow(Math.abs(n.x) ** p + Math.abs(n.y) ** p + Math.abs(n.z) ** p, -1 / p);
  return o.set(a * n.x * r, b * n.y * r, c * n.z * r);
};
const superGeo = (a, b, c, p, ws = 48, hs = 32) => deformSphere(new THREE.SphereGeometry(1, ws, hs), superMap(a, b, c, p));
const smoothProfile = (pts, n = 64) => new THREE.SplineCurve(pts).getPoints(n);
function lozenge(r0, r1, h, q = 4.2, seg = 72) {
  const pts = [], qe = Math.min(q, 4.5);
  for (let i = seg; i >= 0; i--) {
    const t = 0.5 - 0.5 * Math.cos(Math.PI * i / seg), env = Math.pow(Math.max(0, 1 - Math.abs(2 * t - 1) ** qe), 1 / qe);
    pts.push(new V2(Math.max(1e-4, (r0 + (r1 - r0) * t) * env), -h * t));
  }
  return new THREE.LatheGeometry(pts, 112);
}

function hashI(x, y, s) { let h = Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(s, 83492791); h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
function fbm(N, fx, fy, oct, seed) {
  const out = new Float32Array(N * N); let amp = 1, tot = 0;
  for (let o = 0; o < oct; o++) {
    const gx = fx << o, gy = fy << o;
    for (let y = 0; y < N; y++) {
      const v = y / N * gy, j = Math.floor(v), ty = v - j, sy = ty * ty * (3 - 2 * ty), j1 = (j + 1) % gy;
      for (let x = 0; x < N; x++) {
        const u = x / N * gx, i = Math.floor(u), tx = u - i, sx = tx * tx * (3 - 2 * tx), i1 = (i + 1) % gx;
        const a = hashI(i, j, seed + o), b = hashI(i1, j, seed + o), c = hashI(i, j1, seed + o), d = hashI(i1, j1, seed + o);
        const top = a + (b - a) * sx, bot = c + (d - c) * sx; out[y * N + x] += amp * (top + (bot - top) * sy);
      }
    }
    tot += amp; amp *= 0.5;
  }
  for (let k = 0; k < out.length; k++) out[k] /= tot;
  return out;
}
function dataTex(N, fill, repeat) {
  const d = new Uint8Array(N * N * 4); fill(d);
  const t = new THREE.DataTexture(d, N, N);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true; t.anisotropy = 4; t.repeat.set(...repeat); t.needsUpdate = true; return t;
}
function normalTex(h, N, strength, repeat) {
  return dataTex(N, d => {
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const dx = h[y * N + (x + 1) % N] - h[y * N + (x - 1 + N) % N], dy = h[((y + 1) % N) * N + x] - h[((y - 1 + N) % N) * N + x];
      const nx = -dx * strength, ny = -dy * strength, l = Math.hypot(nx, ny, 1), i = (y * N + x) * 4;
      d[i] = (nx / l * 0.5 + 0.5) * 255; d[i + 1] = (ny / l * 0.5 + 0.5) * 255; d[i + 2] = (1 / l * 0.5 + 0.5) * 255; d[i + 3] = 255;
    }
  }, repeat);
}
function grayTex(h, N, lo, hi, repeat) {
  return dataTex(N, d => { for (let k = 0; k < N * N; k++) { const v = (lo + (hi - lo) * h[k]) * 255; d[k * 4] = d[k * 4 + 1] = d[k * 4 + 2] = v; d[k * 4 + 3] = 255; } }, repeat);
}

function softGlowMat(col, p = 1.6) {
  const m = new THREE.MeshBasicMaterial({ color: col });
  m.onBeforeCompile = sh => {
    sh.vertexShader = 'varying vec3 vGN, vGV;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvGN = normalize(normalMatrix * normal); vGV = -mvPosition.xyz;');
    sh.fragmentShader = 'varying vec3 vGN, vGV;\n' + sh.fragmentShader.replace('#include <dithering_fragment>', `#include <dithering_fragment>\nfloat gf = pow(clamp(abs(dot(normalize(vGN), normalize(vGV))), 0.0, 1.0), ${p.toFixed(2)}); gl_FragColor.rgb = mix(vec3(0.06, 0.05, 0.09), gl_FragColor.rgb, gf);`);
  };
  m.customProgramCacheKey = () => 'sg' + p;
  return m;
}

/* ---------- head & torso math ---------- */
function headMap(n, o) {
  const p = HD.p, r = Math.pow(Math.abs(n.x) ** p + Math.abs(n.y) ** p + Math.abs(n.z) ** p, -1 / p);
  o.set(HD.a * n.x * r, HD.b * n.y * r, HD.c * n.z * r);
  if (n.y > 0) o.y += HD.bump * smooth(0.72, 0.05, Math.hypot(n.x * 0.9, n.z * 1.1));
  return o;
}
function headZ(x, y) { const p = HD.p; return HD.c * Math.pow(Math.max(0, 1 - Math.abs(x / HD.a) ** p - Math.abs(y / HD.b) ** p), 1 / p); }
function headSurf(x, y, off, p, n) {
  const z = headZ(x, y), e = 1e-3, dzx = (headZ(x + e, y) - headZ(x - e, y)) / (2 * e), dzy = (headZ(x, y + e) - headZ(x, y - e)) / (2 * e);
  n.set(-dzx, -dzy, 1).normalize();
  return p.set(x + n.x * off, y + n.y * off, z + n.z * off);
}
function facePatch(w, h, pe, off, cy, baseOff = 0.0003, R = 36, K = 240) {
  const pos = [], nor = [], uv = [], idx = [], p = new V3(), n = new V3(), out = new V3(), tang = new V3();
  for (let j = 0; j <= R; j++) {
    const u = j / R, r = u < 0.7 ? u / 0.7 * 0.92 : 0.92 + 0.08 * smooth(0, 1, (u - 0.7) / 0.3);
    const lip = r > 0.92 ? (r - 0.92) / 0.08 * Math.PI * 0.5 : 0;
    const hOff = baseOff + (off - baseOff) * Math.cos(lip), tilt = 0.24 * Math.sin(lip);
    for (let k = 0; k <= K; k++) {
      const t = 2 * Math.PI * k / K, c = Math.cos(t), s = Math.sin(t);
      const ux = Math.sign(c) * Math.abs(c) ** (2 / pe), vy = Math.sign(s) * Math.abs(s) ** (2 / pe);
      headSurf(r * ux * w / 2, r * vy * h / 2 + cy, hOff, p, n);
      if (tilt > 0) { out.set(ux * w, vy * h, 0).normalize(); tang.copy(out).addScaledVector(n, -out.dot(n)).normalize(); n.addScaledVector(tang, tilt).normalize(); }
      pos.push(p.x, p.y, p.z); nor.push(n.x, n.y, n.z); uv.push(r * ux * 0.5 + 0.5, r * vy * 0.5 + 0.5);
    }
  }
  for (let j = 0; j < R; j++) for (let k = 0; k < K; k++) {
    const a = j * (K + 1) + k, b = a + 1, c = a + K + 1, d = c + 1; idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); return g;
}

function pill(c, cx, cy, w, h, rot) {
  c.save(); c.translate(cx, cy); c.rotate(rot * DEG);
  const r = Math.min(w, h) / 2, x = -w / 2, y = -h / 2;
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); c.fill(); c.restore();
}

function eggBase(n, o) { const s = 1 + TD.k * n.y; return o.set(n.x * TD.rx * s, TD.cy + n.y * TD.ry, n.z * TD.rz * s); }
function eggNormal(p, o) { return o.set(p.x / TD.rx ** 2, (p.y - TD.cy) / TD.ry ** 2, p.z / TD.rz ** 2).normalize(); }

function computePattern() {
  const phi = (1 + Math.sqrt(5)) / 2, raw = [];
  for (const b of [[0, 1, 3 * phi], [1, 2 + phi, 2 * phi], [phi, 2, phi ** 3]])
    for (const sx of (b[0] ? [1, -1] : [1])) for (const sy of [1, -1]) for (const sz of [1, -1]) {
      const v = [b[0] * sx, b[1] * sy, b[2] * sz];
      raw.push(new V3(v[0], v[1], v[2]), new V3(v[1], v[2], v[0]), new V3(v[2], v[0], v[1]));
    }
  const edges = [];
  for (let i = 0; i < raw.length; i++) for (let j = i + 1; j < raw.length; j++) if (raw[i].distanceTo(raw[j]) < 2.01) edges.push([i, j]);
  const n0 = new V3(0, 0.12, 1).normalize();
  const right = new V3(1, 0, 0).addScaledVector(n0, -n0.x).normalize(), up = new V3().crossVectors(n0, right);
  const verts = raw.map(v => v.clone().normalize().applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, phi).normalize(), n0)));
  const ang = v => Math.atan2(v.dot(up), v.dot(right));
  const pent = [...verts].sort((a, b) => b.dot(n0) - a.dot(n0)).slice(0, 5);
  const spin = new THREE.Quaternion().setFromAxisAngle(n0, Math.PI / 2 - ang(pent[0]));
  verts.forEach(v => v.applyQuaternion(spin));
  pent.sort((a, b) => ang(a) - ang(b));
  const W = PROBO_CONFIG.seamWarp;
  const warp = v => {
    const ca = clamp(v.dot(n0), -1, 1), a = Math.acos(ca); if (a < 1e-6) return v.clone();
    const a2 = a + W * Math.sin(a), d = v.clone().addScaledVector(n0, -ca).normalize();
    return n0.clone().multiplyScalar(Math.cos(a2)).addScaledVector(d, Math.sin(a2));
  };
  const p2 = pent.map(v => { const w = warp(v), d = w.dot(n0); return new V2(w.dot(right) / d, w.dot(up) / d); });
  const pn = p2.map((p, i) => { const q = p2[(i + 1) % 5]; return new V2(q.y - p.y, -(q.x - p.x)).normalize(); });
  const adj = verts.map(() => []);
  for (const [i, j] of edges) { adj[i].push(j); adj[j].push(i); }
  const faces = [n0.clone().divideScalar(n0.dot(pent[0]))], fn = new V3(), e1 = new V3(), e2 = new V3();
  for (let j = 0; j < verts.length; j++) for (const i of adj[j]) for (const k of adj[j]) if (i < k) {
    e1.subVectors(verts[i], verts[j]); e2.subVectors(verts[k], verts[j]); fn.crossVectors(e1, e2).normalize();
    if (fn.dot(verts[j]) < 0) fn.negate();
    const d = fn.dot(verts[j]);
    if (d > 0.85 && verts.every(v => fn.dot(v) <= d + 1e-4) && faces.every(m => m.clone().normalize().dot(fn) < 0.99)) faces.push(fn.clone().divideScalar(d));
  }
  return { verts, edges, faces, n0, right, up, warp, pent, p2, pn };
}

function buildLogoShape() {
  const BOWL = [[47, 24], [87, 47.1], [87, 92], [50, 113.4], [50, 94.4], [71, 82.2], [71, 56.9], [30.5, 33.5]];
  const STEM = [[13, 69.4], [31, 59], [47, 68.2], [29, 78.6], [29, 125], [13, 115.8]];
  const CX = 50, CY = 74.5, K = 1 / 50.5, R = 1.8;
  const toShape = pts => {
    const n = pts.length, dense = [], sub = (a, b, m) => { for (let k = 0; k < m; k++) { const t = k / m; dense.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } };
    const corners = pts.map((p, i) => {
      const a = pts[(i - 1 + n) % n], b = pts[(i + 1) % n];
      const ux = a[0] - p[0], uy = a[1] - p[1], ul = Math.hypot(ux, uy), vx = b[0] - p[0], vy = b[1] - p[1], vl = Math.hypot(vx, vy);
      const r = Math.min(R, ul * 0.3, vl * 0.3);
      return { p0: [p[0] + ux / ul * r, p[1] + uy / ul * r], c: p, p1: [p[0] + vx / vl * r, p[1] + vy / vl * r] };
    });
    for (let i = 0; i < n; i++) {
      const { p0, c, p1 } = corners[i], next = corners[(i + 1) % n];
      for (let k = 0; k <= 8; k++) {
        const t = k / 8, u = 1 - t;
        dense.push([u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1]]);
      }
      sub(p1, next.p0, 18);
    }
    const s = new THREE.Shape();
    dense.forEach(([x, y], i) => { const X = (x - CX) * K, Y = (CY - y) * K; i ? s.lineTo(X, Y) : s.moveTo(X, Y); });
    s.closePath(); return s;
  };
  return { bowl: toShape(BOWL), stem: toShape(STEM) };
}

function wrapToChest(g, pat, S, lift) {
  const pos = g.attributes.position, nor = g.attributes.normal, dir = new V3(), p = new V3(), nm = new V3(), r2 = new V3(), u2 = new V3(), q = new V3();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) * S, y = pos.getY(i) * S, z = (pos.getZ(i) + lift) * S;
    dir.copy(pat.n0).addScaledVector(pat.right, x / TD.rx).addScaledVector(pat.up, y / TD.rx).normalize();
    mapWithNormal(eggBase, dir, p, nm);
    p.addScaledVector(nm, 0.0006 + z);
    r2.copy(pat.right).addScaledVector(nm, -pat.right.dot(nm)).normalize(); u2.crossVectors(nm, r2);
    q.set(0, 0, 0).addScaledVector(r2, nor.getX(i)).addScaledVector(u2, nor.getY(i)).addScaledVector(nm, nor.getZ(i)).normalize();
    pos.setXYZ(i, p.x, p.y, p.z); nor.setXYZ(i, q.x, q.y, q.z);
  }
  g.computeBoundingBox(); g.computeBoundingSphere(); return g;
}

function puck(r, t, seg = 128) {
  const e = Math.min(t * 0.46, r * 0.46), pts = [new V2(1e-4, -t / 2)];
  for (let i = 0; i <= 20; i++) { const a = -Math.PI / 2 + i / 20 * Math.PI / 2; pts.push(new V2(r - e + e * Math.cos(a), -t / 2 + e + e * Math.sin(a))); }
  for (let i = 0; i <= 20; i++) { const a = i / 20 * Math.PI / 2; pts.push(new V2(r - e + e * Math.cos(a), t / 2 - e + e * Math.sin(a))); }
  pts.push(new V2(1e-4, t / 2));
  return new THREE.LatheGeometry(pts, seg);
}
function cupGeo(r, open) {
  const pts = [], th = r * 0.09, rm = r - th * 0.5;
  for (let i = 0; i <= 40; i++) { const a = open * (1 - i / 40); pts.push(new V2(Math.max(1e-4, (r - th) * Math.sin(a)), (r - th) * Math.cos(a))); }
  for (let i = 1; i <= 40; i++) { const a = open * i / 40; pts.push(new V2(Math.max(1e-4, r * Math.sin(a)), r * Math.cos(a))); }
  const nx = Math.sin(open), ny = Math.cos(open), tx = ny, ty = -nx;
  for (let i = 1; i <= 14; i++) {
    const b = Math.PI * i / 14, rr = rm + th * 0.5 * Math.cos(b), off = th * 0.5 * Math.sin(b);
    pts.push(new V2(Math.max(1e-4, rr * nx + off * tx), rr * ny + off * ty));
  }
  return new THREE.LatheGeometry(pts, 128);
}
const torusY = (R, tube) => new THREE.TorusGeometry(R, tube, 24, 144).rotateX(Math.PI / 2);
function toeCurve(g) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i); if (z > 0.08) p.setY(i, p.getY(i) + 0.9 * (z - 0.08) ** 2); } p.needsUpdate = true; return g; }

const SPLAY = [0.13, 0.045, -0.045, -0.13];
function applyCurls(h, c) {
  const s = h.s;
  h.fingers.forEach((f, k) => {
    const v = clamp(c[k], 0, 1.05);
    f[0].rotation.set(-SPLAY[k] * (1 - v), 0, -s * v * 1.25); f[1].rotation.z = -s * v * 1.5; f[2].rotation.z = -s * v * 1.15;
  });
  const v = clamp(c[4], 0, 1.05);
  h.thumb[0].rotation.set(-0.6 + v * 0.85, 0, -s * 0.15 - s * v * 0.6); h.thumb[1].rotation.z = -s * v * 1.0;
}

/* =========================================================================
   Mount Probo into a Hero Stage Container
   ========================================================================= */
export async function mountProbo(container, opts = {}) {
  let isMobile = matchMedia('(pointer: coarse)').matches || innerWidth <= 768;
  const mqReduce = matchMedia('(prefers-reduced-motion: reduce)');
  let REDUCED = mqReduce.matches;
  mqReduce.addEventListener?.('change', e => { REDUCED = e.matches; });

  // DPR capped at 2 on desktop, 1.5 on mobile per spec
  const getPR = () => Math.min(devicePixelRatio || 1, isMobile ? 1.5 : 2);

  const canvas = opts.canvas || document.createElement('canvas');
  if (!opts.canvas) container.appendChild(canvas);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!opts.preserveDrawingBuffer || !!opts.manualLoop });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(getPR());
  renderer.toneMapping = PROBO_CONFIG.toneMapping === 'AgX' ? THREE.AgXToneMapping : THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = PROBO_CONFIG.exposure;
  renderer.shadowMap.enabled = false;

  const scene = new THREE.Scene();
  const CC = { ...PROBO_CONFIG.camera, ...opts.camera };
  const camera = new THREE.PerspectiveCamera(CC.fov, 1, 0.1, 60);
  const target = new V3(0, CC.targetY, 0);

  const M = {}, allMats = [], J = {}, parts = {}, hands = {}, dots = [];
  let dotGeo;

  function buildMaterials() {
    const C = PROBO_CONFIG.colors, SF = PROBO_CONFIG.surface, N = 256;
    const brushed = normalTex(fbm(N, 2, 128, 2, 23), N, 5, [3, 1]);
    const smudge = SF.smudge ? grayTex(fbm(N, 3, 3, 4, 37), N, 0.88, 1.0, [2, 2]) : null;
    const noSpecBloom = (m, key) => {
      m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', 'gl_FragColor.rgb = min(gl_FragColor.rgb, vec3(1.35));\n#include <dithering_fragment>'); };
      m.customProgramCacheKey = () => key;
      return m;
    };
    M.pearl = noSpecBloom(new THREE.MeshPhysicalMaterial({ color: C.pearl, roughness: 0.24, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.07, sheen: 0.28, sheenColor: new THREE.Color(C.sheen), sheenRoughness: 0.42, envMapIntensity: 0.85, roughnessMap: smudge }), 'pearl');
    M.metal = noSpecBloom(new THREE.MeshPhysicalMaterial({ color: C.metal, metalness: 0.85, roughness: 0.32, anisotropy: 0.6, normalMap: brushed, normalScale: new V2(SF.brushed, SF.brushed) }), 'metal');
    M.pearlDS = M.pearl.clone(); M.pearlDS.side = THREE.DoubleSide; noSpecBloom(M.pearlDS, 'pearlds');
    M.metalLight = noSpecBloom(new THREE.MeshPhysicalMaterial({ color: C.metalLight, metalness: 0.55, roughness: 0.28, anisotropy: 0.5, normalMap: brushed, normalScale: new V2(SF.brushed * 0.5, SF.brushed * 0.5) }), 'metallight');
    M.black = noSpecBloom(new THREE.MeshPhysicalMaterial({ color: C.black, roughness: 0.22, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06 }), 'black');
    M.glass = new THREE.MeshPhysicalMaterial({ color: C.glass, roughness: 0.1, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 0.55, emissive: 0xffffff, emissiveIntensity: PROBO_CONFIG.glow.eyes });
    M.glass.onBeforeCompile = sh => {
      sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', 'gl_FragColor.rgb = min(gl_FragColor.rgb - totalEmissiveRadiance, vec3(1.1)) + totalEmissiveRadiance;\n#include <dithering_fragment>');
    };
    M.glass.customProgramCacheKey = () => 'glass';
    const glowCol = new THREE.Color(C.glow).lerp(new THREE.Color(C.halo), 0.3);
    M.glow = softGlowMat(glowCol.clone().multiplyScalar(PROBO_CONFIG.glow.rings), 1.5);
    M.seam = softGlowMat(new THREE.Color(C.glow).lerp(new THREE.Color(C.halo), 0.45).multiplyScalar(PROBO_CONFIG.glow.seams), 1.4);
    M.groove = new THREE.MeshStandardMaterial({ color: 0x16141e, roughness: 0.55 });
    M.emblemMetal = noSpecBloom(M.metal.clone(), 'emetal'); M.emblemMetal.emissive = new THREE.Color(C.halo); M.emblemMetal.emissiveIntensity = 0.38; M.emblemMetal.color.set(C.metalLight); M.emblemMetal.roughness = 0.26; M.emblemMetal.clearcoat = 0.5; M.emblemMetal.clearcoatRoughness = 0.1;
    M.emblemRim = M.metal.clone(); M.emblemRim.emissive = new THREE.Color(C.halo); M.emblemRim.emissiveIntensity = 1.65;
    M.emblemRim.onBeforeCompile = sh => {
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= pow(clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 1.35);')
        .replace('#include <dithering_fragment>', 'gl_FragColor.rgb = min(gl_FragColor.rgb - totalEmissiveRadiance, vec3(1.2)) + totalEmissiveRadiance;\n#include <dithering_fragment>');
    };
    M.emblemRim.customProgramCacheKey = () => 'erim';
    allMats.push(...Object.values(M));
  }

  function buildEnvironment() {
    const env = new THREE.Scene();
    env.background = new THREE.Color(0x050506);
    const soft = canvasTex(128, 128, (c, w, h) => {
      c.fillStyle = '#000'; c.fillRect(0, 0, w, h);
      c.shadowColor = '#fff'; c.shadowBlur = 18; c.fillStyle = '#fff'; c.fillRect(20, 20, w - 40, h - 40);
      const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0.25)');
      c.shadowBlur = 0; c.fillStyle = g; c.fillRect(0, 0, w, h);
    }, false);
    const box = (w, h, pos, intensity, tint = 0xffffff) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: soft, color: new THREE.Color(tint).multiplyScalar(intensity), side: THREE.DoubleSide }));
      m.position.set(...pos); m.lookAt(0, 0, 0); env.add(m);
    };
    box(5, 3.6, [4.5, 4, 5], 2.4);
    box(0.7, 6.5, [-6, 1, 1.5], 2.8);
    box(2.4, 2.4, [0, 7, 0.5], 1.8);
    box(0.8, 5.5, [1.5, 1.5, -6], 0.9, 0xe8e2ff);
    const bounce = new THREE.Mesh(new THREE.CircleGeometry(9, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x9a94a8).multiplyScalar(0.03), side: THREE.DoubleSide }));
    bounce.rotation.x = -Math.PI / 2; bounce.position.y = -3; env.add(bounce);
    const walls = new THREE.Mesh(new THREE.SphereGeometry(12, 32, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x1a1822).multiplyScalar(0.18), side: THREE.BackSide }));
    env.add(walls);
    const pm = new THREE.PMREMGenerator(renderer);
    const tex = pm.fromScene(env, 0.02).texture;
    pm.dispose();
    return tex;
  }

  function joint(name, parent, x = 0, y = 0, z = 0) {
    const g = new THREE.Group(); g.name = name; g.position.set(x, y, z); parent.add(g); J[name] = g; return g;
  }
  function addMesh(geo, mat, parent, name) {
    const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; parent.add(m);
    if (name) { m.name = name; parts[name] = m; }
    return m;
  }
  function jointDot(parent, x, y, z) {
    dotGeo ??= new THREE.SphereGeometry(0.0075, 16, 12);
    const mat = M.glow.clone(); allMats.push(mat);
    const m = addMesh(dotGeo, mat, parent); m.position.set(x, y, z); m.castShadow = false;
    dots.push({ mat, base: mat.color.clone(), phase: dots.length * 1.9 });
  }
  function hinge(parent, name, x, r, outerSign = 0) {
    for (const sx of [1, -1]) {
      const g = new THREE.Group(); g.position.x = sx * x; g.rotation.z = -sx * Math.PI / 2; parent.add(g);
      addMesh(puck(r, 0.024), M.black, g, name + (sx > 0 ? 'DiscA' : 'DiscB'));
      addMesh(torusY(r * 0.7, 0.0042), M.metal, g).position.y = 0.0115;
      if (!outerSign || sx === outerSign) jointDot(g, 0, 0.012, 0);
    }
  }
  function cupOver(parent, name, R, open) {
    addMesh(cupGeo(R, open), M.pearl, parent, name);
    addMesh(torusY((R - R * 0.045) * Math.sin(open), 0.006), M.metal, parent).position.y = (R - R * 0.045) * Math.cos(open);
  }

  const face = { ctx: null, tex: null, cur: flatExpr(EXPR.neutral), from: null, to: null, t: 1, last: [] };
  function drawFace(v, blink, lx, ly) {
    const c = face.ctx;
    c.globalAlpha = 1; c.shadowBlur = 0; c.fillStyle = '#000'; c.fillRect(0, 0, 512, 384);
    c.fillStyle = 'rgba(190,175,255,0.045)'; for (let y = 0; y < 384; y += 4) c.fillRect(0, y, 512, 1.5);
    c.fillStyle = c.strokeStyle = '#F2ECFF'; c.shadowColor = 'rgba(185,166,255,0.95)'; c.shadowBlur = 26; c.lineCap = 'round';
    for (let i = 0; i < 2; i++) {
      const [w, h, x, y, r, arc] = v.slice(i * 6, i * 6 + 6), cx = 256 + (i ? 105 : -105) + x + lx, cy = 184 + y + ly;
      if (arc < 0.999) { c.globalAlpha = 1 - arc; pill(c, cx, cy, w, Math.max(6, h * blink), r); }
      if (arc > 0.001) { c.globalAlpha = arc; const rr = w * 0.95; c.lineWidth = w * 0.42; c.beginPath(); c.arc(cx, cy + rr * 0.5, rr, Math.PI * 1.2, Math.PI * 1.8); c.stroke(); }
    }
    if (v[12] > 0.001) { c.globalAlpha = v[12]; c.lineWidth = 12; c.beginPath(); c.arc(256 + lx * 0.7, 226 + ly * 0.7, 34, Math.PI * 0.2, Math.PI * 0.8); c.stroke(); }
    c.globalAlpha = 1;
  }

  function buildHead(pivot) {
    const core = new THREE.Group(); core.position.y = HD.b - 0.015; pivot.add(core);
    addMesh(deformSphere(new THREE.SphereGeometry(1, 144, 108), headMap), M.pearl, core, 'headShell');
    const c = document.createElement('canvas'); c.width = 512; c.height = 384;
    face.ctx = c.getContext('2d');
    face.tex = new THREE.CanvasTexture(c); face.tex.colorSpace = THREE.SRGBColorSpace; face.tex.anisotropy = 4;
    const S = PROBO_CONFIG.screen;
    addMesh(facePatch(S.bezelW, S.bezelH, S.bezelExp, 0.0065, S.cy, 0.0003), M.black, core, 'bezel');
    M.glass.emissiveMap = face.tex;
    addMesh(facePatch(S.glassW, S.glassH, S.glassExp, 0.0082, S.cy, 0.0066), M.glass, core, 'glass');
    drawFace(face.cur, 1, 0, 0);
    const prof = [[0.0005, 0.045], [0.14, 0.045], [0.151, 0.054], [0.156, 0.074], [0.153, 0.094], [0.145, 0.107], [0.131, 0.114], [0.118, 0.116], [0.112, 0.112], [0.0005, 0.11]].map(([r, y]) => new V2(r, y));
    const cupG = new THREE.LatheGeometry(smoothProfile(prof, 80), 128), collarGeo = new THREE.CylinderGeometry(0.152, 0.16, 0.07, 128);
    const discGeo = new THREE.CylinderGeometry(0.108, 0.108, 0.008, 128), ringGeo = new THREE.TorusGeometry(0.124, 0.0042, 12, 160);
    for (const side of ['L', 'R']) {
      const s = side === 'L' ? 1 : -1, g = new THREE.Group();
      g.position.set(s * (HD.a - 0.045), 0, -0.01); g.rotation.z = -s * Math.PI / 2; core.add(g);
      addMesh(collarGeo, M.pearl, g, 'earCollar' + side).position.y = 0.02;
      addMesh(cupG, M.metal, g, 'earCup' + side);
      addMesh(discGeo, M.metalLight, g).position.y = 0.111;
      const r = addMesh(ringGeo, M.glow, g); r.rotation.x = Math.PI / 2; r.position.y = 0.1165;
    }
    return core;
  }

  function buildTorso(pivot) {
    const pat = computePattern();
    const shell = addMesh(deformSphere(new THREE.SphereGeometry(1, 192, 144), eggBase), M.pearl, pivot, 'torsoShell');
    const band = (ny0, ny1, h, name) => {
      const g = new THREE.SphereGeometry(1, 192, 20, 0, Math.PI * 2, Math.acos(ny1), Math.acos(ny0) - Math.acos(ny1));
      const tmp = new V3();
      return addMesh(deformSphere(g, (n, o) => {
        eggBase(n, o); const t = clamp((n.y - ny0) / (ny1 - ny0), 0, 1);
        return o.addScaledVector(eggNormal(o, tmp), h * Math.pow(Math.sin(Math.PI * t), 0.35));
      }), M.metal, pivot, name);
    };
    band(0.76, 0.92, 0.012, 'collar');
    band(-0.82, -0.62, 0.01, 'waistBand');

    const mat = M.pearl.clone();
    const seamCol = new THREE.Color(PROBO_CONFIG.colors.glow).lerp(new THREE.Color(PROBO_CONFIG.colors.halo), 0.42).multiplyScalar(PROBO_CONFIG.glow.seams);
    mat.onBeforeCompile = sh => {
      sh.uniforms.uFaces = { value: pat.faces };
      sh.uniforms.uN0 = { value: pat.n0 };
      sh.uniforms.uWarp = { value: PROBO_CONFIG.seamWarp };
      sh.uniforms.uSeamCol = { value: seamCol };
      sh.vertexShader = 'attribute vec3 sDir;\nvarying vec3 vSDir;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvSDir = sDir;');
      sh.fragmentShader = 'uniform vec3 uFaces[32], uN0, uSeamCol;\nuniform float uWarp;\nvarying vec3 vSDir;\n' + sh.fragmentShader
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          vec3 vn = normalize(vSDir);
          float a2 = acos(clamp(dot(vn, uN0), -1.0, 1.0)), a = a2;
          for (int k = 0; k < 3; k++) a -= (a + uWarp * sin(a) - a2) / (1.0 + uWarp * cos(a));
          vec3 u = (a2 > 1e-5) ? (uN0 * cos(a) + normalize(vn - uN0 * dot(vn, uN0)) * sin(a)) : uN0;
          int bI = 0; float bS = dot(u, uFaces[0]); vec3 m0 = uFaces[0];
          for (int i = 1; i < 32; i++) { float s = dot(u, uFaces[i]); if (s > bS) { bS = s; bI = i; m0 = uFaces[i]; } }
          float sDist = 1.0;
          for (int i = 0; i < 32; i++) {
            if (i == bI) continue;
            vec3 dm = m0 - uFaces[i]; float di = dot(u, dm) / length(dm);
            float h = clamp(0.5 + 0.5 * (sDist - di) / 0.005, 0.0, 1.0);
            sDist = sDist * (1.0 - h) + di * h - 0.005 * h * (1.0 - h);
          }
          float fw = max(fwidth(sDist), 0.0005);
          float groove = 1.0 - smoothstep(0.0055 - fw, 0.0055 + fw, sDist);
          float sGlow = (1.0 - smoothstep(0.0022 - fw, 0.0022 + fw, sDist)) * pow(clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 1.2);
          if (bI == 0) diffuseColor.rgb *= mix(0.84, 0.94, smoothstep(0.005, 0.025, sDist));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.03, 0.025, 0.05), groove);
          totalEmissiveRadiance += uSeamCol * sGlow;`)
        .replace('#include <dithering_fragment>', 'gl_FragColor.rgb = min(gl_FragColor.rgb - totalEmissiveRadiance, vec3(1.35)) + totalEmissiveRadiance;\n#include <dithering_fragment>');
    };
    mat.customProgramCacheKey = () => 'torsoSeams';
    allMats.push(mat);
    shell.material = mat;
    parts.seams = shell;

    const { bowl, stem } = buildLogoShape(), S = PROBO_CONFIG.emblemScale;
    const piece = (shape, o, m, name, extraLift = 0) => addMesh(wrapToChest(new THREE.ExtrudeGeometry(shape, { curveSegments: 8, bevelEnabled: true, bevelSegments: 10, ...o }), pat, S, o.bevelThickness + extraLift), m, pivot, name);
    piece(bowl, { depth: 0.15, bevelThickness: 0.052, bevelSize: 0.048 }, M.emblemMetal, 'emblemChevron');
    piece(stem, { depth: 0.085, bevelThickness: 0.042, bevelSize: 0.078 }, M.emblemRim, 'emblemRim');
    piece(stem, { depth: 0.155, bevelThickness: 0.048, bevelSize: 0.015 }, M.pearl, 'emblemFill', 0.012);
  }

  function buildNeck(pivot) {
    addMesh(puck(0.15, NECK_H + 0.05), M.black, pivot, 'neck').position.y = NECK_H / 2;
    addMesh(new THREE.TorusGeometry(0.162, 0.024, 24, 128).rotateX(Math.PI / 2), M.pearl, pivot, 'neckCup').position.y = -0.006;
    addMesh(torusY(0.152, 0.0045), M.metal, pivot).position.y = 0.022;
    jointDot(pivot, 0, 0.033, 0.151);
  }

  function buildHand(side, wrist) {
    const s = side === 'L' ? 1 : -1, hand = new THREE.Group(); hand.scale.setScalar(1.55); wrist.add(hand);
    addMesh(new RoundedBoxGeometry(0.05, 0.082, 0.1, 6, 0.024), M.pearl, hand, 'palm' + side).position.y = -0.047;
    const ringGeo = new THREE.TorusGeometry(0.0132, 0.0024, 10, 32), Z = [0.0345, 0.0115, -0.0115, -0.0345], SC = [1, 1.08, 1, 0.86], LEN = [0.024, 0.02, 0.016];
    const fingers = [];
    for (let k = 0; k < 4; k++) {
      const segs = []; let par = hand, prev = 0;
      for (let j = 0; j < 3; j++) {
        const g = new THREE.Group(); g.position.set(j ? 0 : -s * 0.002, j ? -prev : -0.086, j ? 0 : Z[k]); par.add(g);
        const len = LEN[j] * SC[k], r = 0.0122 - 0.0006 * j;
        addMesh(new THREE.CapsuleGeometry(r, len, 8, 24), M.pearl, g, j ? null : `finger${side}${k}`).position.y = -len / 2 - r * 0.2;
        if (!j) { const ring = addMesh(ringGeo, M.glow, g); ring.rotation.x = Math.PI / 2; ring.position.y = -0.004; }
        segs.push(g); par = g; prev = len + r * 0.6;
      }
      fingers.push(segs);
    }
    const thumb = []; let par = hand, prev = 0;
    for (let j = 0; j < 2; j++) {
      const g = new THREE.Group(); g.position.set(j ? 0 : -s * 0.011, j ? -prev : -0.03, j ? 0 : 0.05); par.add(g);
      const len = [0.019, 0.015][j], r = 0.0135 - 0.001 * j;
      addMesh(new THREE.CapsuleGeometry(r, len, 8, 24), M.pearl, g, j ? null : 'thumb' + side).position.y = -len / 2 - r * 0.2;
      thumb.push(g); par = g; prev = len + r * 0.6;
    }
    return { s, fingers, thumb };
  }

  function buildArm(side, torso) {
    const s = side === 'L' ? 1 : -1;
    const sh = joint('shoulder' + side, torso, s * TD.shX, TD.shY, 0);
    const BALL = 0.085;
    addMesh(new THREE.SphereGeometry(BALL, 64, 48), M.black, sh, 'shoulderBall' + side);
    const cap = new THREE.Group(); cap.position.set(s * 0.018, 0.014, 0); sh.add(cap);
    cupOver(cap, 'pauldron' + side, 0.108, 0.6 * Math.PI);
    const d = new V3(s * 0.55, -0.36, 0.75).normalize().multiplyScalar(BALL); jointDot(sh, d.x, d.y, d.z);
    addMesh(lozenge(0.074, 0.08, 0.225, 7), M.pearl, sh, 'upperArm' + side).position.y = -0.005;
    const hg = new THREE.Group(); hg.position.y = -0.2; sh.add(hg);
    hinge(hg, 'elbow' + side, 0.082, 0.088, s);
    const el = joint('elbow' + side, sh, 0, -0.2, 0);
    addMesh(new THREE.SphereGeometry(0.08, 64, 48), M.black, el, 'elbowCore' + side);
    addMesh(lozenge(0.08, 0.09, 0.24, 6), M.pearl, el, 'forearm' + side).position.y = 0.02;
    addMesh(puck(0.0905, 0.03), M.metal, el, 'cuff' + side).position.y = -0.15;
    addMesh(torusY(0.0905, 0.0036), M.glow, el).position.y = -0.166;
    const wr = joint('wrist' + side, el, 0, -0.205, 0);
    addMesh(new THREE.SphereGeometry(0.05, 48, 32), M.black, wr, 'wristBall' + side);
    addMesh(torusY(0.049, 0.004), M.metal, wr).position.y = -0.012;
    hands[side] = buildHand(side, wr);
  }

  function buildLeg(side, hips) {
    const s = side === 'L' ? 1 : -1, X = 0.165, SC = LEG_H / 0.61;
    const cup = new THREE.Group(); cup.position.set(s * X, 0, 0); cup.scale.setScalar(SC); hips.add(cup);
    cupOver(cup, 'hipCup' + side, 0.13, 0.62 * Math.PI);
    const hip = joint('hip' + side, hips, s * X, 0, 0); hip.scale.setScalar(SC);
    addMesh(new THREE.SphereGeometry(0.118, 64, 48), M.black, hip, 'hipBall' + side);
    jointDot(hip, s * 0.02, -0.052, 0.104);
    addMesh(lozenge(0.112, 0.108, 0.13, 7), M.pearl, hip, 'thigh' + side).position.y = -0.055;
    const hg = new THREE.Group(); hg.position.y = -0.16; hip.add(hg);
    hinge(hg, 'knee' + side, 0.11, 0.095, s);
    const knee = joint('knee' + side, hip, 0, -0.16, 0);
    addMesh(new THREE.SphereGeometry(0.1, 64, 48), M.black, knee, 'kneeCore' + side);
    addMesh(lozenge(0.096, 0.095, 0.13, 6), M.pearl, knee, 'shin' + side).position.y = 0.025;
    const ankle = joint('ankle' + side, knee, 0, -0.065, 0);
    addMesh(puck(0.085, 0.03), M.black, ankle, 'ankleRing' + side).position.y = -0.02;
    addMesh(torusY(0.0862, 0.003), M.glow, ankle).position.y = -0.012;
    addMesh(torusY(0.0858, 0.004), M.metal, ankle).position.y = -0.03;
    jointDot(ankle, 0, -0.022, 0.087);
    const boot = new THREE.Group(); boot.position.y = -0.385; ankle.add(boot);
    const shaft = [[0.0005, 0.03], [0.124, 0.03], [0.129, 0.08], [0.124, 0.22], [0.127, 0.31], [0.13, 0.332], [0.122, 0.348], [0.106, 0.352], [0.091, 0.347], [0.083, 0.34], [0.0005, 0.338]].map(([r, y]) => new V2(r, y));
    addMesh(new THREE.LatheGeometry(smoothProfile(shaft, 80), 128), M.pearl, boot, 'boot' + side);
    addMesh(new THREE.CylinderGeometry(0.085, 0.085, 0.006, 96), M.black, boot).position.y = 0.34;
    addMesh(torusY(0.118, 0.02), M.pearl, boot).position.y = 0.345;
    addMesh(toeCurve(superGeo(0.142, 0.1, 0.19, 2.4, 96, 64).translate(0, 0.1, 0.05)), M.pearl, boot, 'toe' + side);
    addMesh(toeCurve(new THREE.CylinderGeometry(1, 1, 0.034, 128).scale(0.152, 1, 0.207).translate(0, 0.017, 0.05)), M.black, boot, 'sole' + side);
    addMesh(toeCurve(new THREE.TorusGeometry(1, 0.02, 10, 160).rotateX(Math.PI / 2).scale(0.153, 0.11, 0.208).translate(0, 0.035, 0.05)), M.glow, boot);
  }

  function buildRobot() {
    const root = joint('root', scene);
    const hips = joint('hips', root, 0, LEG_H, 0);
    const torso = joint('torso', hips);
    const neck = joint('neck', torso, 0, TORSO_H, 0);
    const head = joint('head', neck, 0, NECK_H, 0);
    buildHead(head); buildNeck(neck); buildTorso(torso);
    buildArm('L', torso); buildArm('R', torso);
    buildLeg('L', hips); buildLeg('R', hips);
    return root;
  }

  const mirrorCache = new Map();
  function mirrorMat(mat) {
    if (mirrorCache.has(mat)) return mirrorCache.get(mat);
    const m = mat.clone(), baseCompile = mat.onBeforeCompile, baseKey = mat.customProgramCacheKey ? mat.customProgramCacheKey() : '';
    m.transparent = true;
    m.onBeforeCompile = sh => {
      if (baseCompile) baseCompile(sh);
      sh.vertexShader = 'varying float vMirY;\n' + sh.vertexShader
        .replace('#include <project_vertex>', '#include <project_vertex>\nvMirY = (modelMatrix * vec4(transformed, 1.0)).y;')
        .replace('#include <defaultnormal_vertex>', '#include <defaultnormal_vertex>\n{ vec3 wn = (vec4(transformedNormal, 0.0) * viewMatrix).xyz; wn.y = -wn.y; transformedNormal = normalize((viewMatrix * vec4(wn, 0.0)).xyz); }');
      sh.fragmentShader = 'varying float vMirY;\n' + sh.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\ngl_FragColor.a *= smoothstep(-0.14, -0.005, vMirY) * 0.24;');
    };
    m.customProgramCacheKey = () => 'mirror_' + baseKey;
    mirrorCache.set(mat, m); allMats.push(m); return m;
  }

  scene.environment = buildEnvironment();
  buildMaterials();
  const robot = buildRobot();

  let mirror = null, contactShadow = null, catcher = null, soleShadowL = null, soleShadowR = null;
  const robotNodes = [], mirrorNodes = [];
  if (!opts.posterCutout) {
    mirror = robot.clone(true);
    mirror.traverse(o => { if (o.isMesh) { o.material = mirrorMat(o.material); o.castShadow = o.receiveShadow = false; } });
    scene.add(mirror);
    robot.traverse(o => robotNodes.push(o)); mirror.traverse(o => mirrorNodes.push(o));
    dots.forEach(d => { d.mmat = mirrorCache.get(d.mat); });

    catcher = new THREE.Mesh(new THREE.CircleGeometry(1.4, 64), new THREE.ShadowMaterial({ opacity: 0.36, depthWrite: false }));
    catcher.rotation.x = -Math.PI / 2; catcher.position.y = 0.001; catcher.receiveShadow = true; catcher.renderOrder = 2; scene.add(catcher);
    const sh = canvasTex(256, 256, radial([[0, 'rgba(0,0,0,0.88)'], [0.42, 'rgba(0,0,0,0.52)'], [0.75, 'rgba(0,0,0,0.18)'], [1, 'rgba(0,0,0,0)']]));
    contactShadow = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 0.92), new THREE.MeshBasicMaterial({ map: sh, transparent: true, depthWrite: false, opacity: 0.88 }));
    contactShadow.rotation.x = -Math.PI / 2; contactShadow.position.set(0, 0.002, 0.04); contactShadow.renderOrder = 2; scene.add(contactShadow);

    const soleTex = canvasTex(128, 128, radial([[0, 'rgba(0,0,0,0.96)'], [0.55, 'rgba(0,0,0,0.78)'], [0.82, 'rgba(0,0,0,0.28)'], [1, 'rgba(0,0,0,0)']]));
    const soleGeo = new THREE.PlaneGeometry(0.46, 0.54);
    soleShadowL = new THREE.Mesh(soleGeo, new THREE.MeshBasicMaterial({ map: soleTex, transparent: true, depthWrite: false, opacity: 0.94 }));
    soleShadowL.rotation.x = -Math.PI / 2; soleShadowL.position.set(0.165, 0.004, 0.045); soleShadowL.renderOrder = 3; scene.add(soleShadowL);
    soleShadowR = new THREE.Mesh(soleGeo, soleShadowL.material);
    soleShadowR.rotation.x = -Math.PI / 2; soleShadowR.position.set(-0.165, 0.004, 0.045); soleShadowR.renderOrder = 3; scene.add(soleShadowR);
  }

  const key = new THREE.DirectionalLight(0xfffaf4, 2.35);
  key.position.set(2.8, 4.6, 3.4); key.target.position.set(0, 1, 0);
  const rim = new THREE.DirectionalLight(0xe2d4ff, 1.55); rim.position.set(-3.2, 3.0, -3.6);
  const kicker = new THREE.DirectionalLight(0xc9b8ff, 0.75); kicker.position.set(3.2, 1.8, -3.0);
  const fill = new THREE.DirectionalLight(0xb9a6ff, 0.38); fill.position.set(0, -2.4, 1.8);
  const hemi = new THREE.HemisphereLight(0xf6f3ff, 0x0b0914, 0.30);
  scene.add(key, key.target, rim, kicker, fill, hemi);

  // State & Animation
  const blankPose = () => { const o = { lift: 0, shiftX: 0, handL: [0, 0, 0, 0, 0], handR: [0, 0, 0, 0, 0] }; for (const j of JOINTS) o[j] = [0, 0, 0]; return o; };
  const copyPose = o => JSON.parse(JSON.stringify(o));
  function targetFor(name) {
    const p = POSES[name], o = blankPose();
    for (const [k, v] of Object.entries(p.joints)) o[k] = [...v];
    o.lift = p.lift || 0; o.handL = [...HANDS[p.hands[0]]]; o.handR = [...HANDS[p.hands[1]]];
    return o;
  }
  function lerpPose(a, b, e, out) {
    for (const k in b) {
      if (Array.isArray(b[k])) for (let i = 0; i < b[k].length; i++) out[k][i] = a[k][i] + (b[k][i] - a[k][i]) * e;
      else out[k] = a[k] + (b[k] - a[k]) * e;
    }
    return out;
  }

  const state = {
    pose: 'idle', poseStart: 0, poseDur: PROBO_CONFIG.poseTime,
    tw: { t: 1, from: targetFor('idle'), to: targetFor('idle') },
    composed: targetFor('idle'),
    expression: 'neutral', nextBlink: 2.2, blinkStart: -9,
    paused: false, visible: true, docVisible: !document.hidden,
    hopStart: -99, nodStart: -99,
    flight: { pitch: 0, yaw: 0, scaleX: 1, scaleY: 1, scaleZ: 1, airRatio: 0, cameraDip: 0 },
  };
  const work = blankPose();
  const follow = { yaw: 0, pitch: 0, targetYaw: 0, targetPitch: 0, overrideYaw: null, overridePitch: null };
  let clock = 0;

  function setPose(name, dur = PROBO_CONFIG.poseTime) {
    if (!POSES[name]) return;
    state.tw = { t: 0, from: copyPose(state.composed), to: targetFor(name) };
    state.pose = name; state.poseStart = clock; state.poseDur = Math.max(0.06, dur);
    setExpression(POSES[name].expression);
  }
  function setExpression(name) {
    if (!EXPR[name]) return;
    face.from = face.cur.slice(); face.to = flatExpr(EXPR[name]); face.t = 0;
    state.expression = name;
  }

  function poseLayer(name, ts, t, o, w) {
    const rm = REDUCED ? 0.25 : 1;
    switch (name) {
      case 'idle': {
        const ws = Math.sin(t * 2 * Math.PI / 5.5), th = 2.2 * ws * rm * w;
        for (const s of ['L', 'R']) { o['hip' + s][2] += th; o['ankle' + s][2] -= th; }
        o.shiftX -= Math.sin(th * DEG) * 0.22;
        o.torso[2] -= th * 0.7; o.head[2] -= th * 0.4;
        o.kneeL[0] += Math.max(0, ws) * 5 * rm * w; o.kneeR[0] += Math.max(0, -ws) * 5 * rm * w;
        o.wristL[2] += Math.sin(t * 1.1) * 4 * rm * w; o.wristR[2] += Math.sin(t * 1.1 + 1.3) * 4 * rm * w;
        o.elbowL[0] += Math.sin(t * 0.8) * 2.5 * rm * w; o.elbowR[0] += Math.sin(t * 0.8 + 1) * 2.5 * rm * w;
        break;
      }
      case 'wave':
        o.elbowL[2] += Math.sin(ts * 8.2) * 18 * rm * w;
        o.wristL[2] += Math.sin(ts * 8.2 - 0.6) * 9 * rm * w;
        break;
      case 'present': o.shoulderL[2] += Math.sin(t * 1.2) * 1.5 * rm * w; break;
      case 'thumbsUp': o.elbowL[0] += Math.sin(ts * 3) * 3 * rm * w; break;
      case 'think': o.head[2] += Math.sin(t * 1.3) * 2 * rm * w; break;
    }
  }

  const SPRING_J = { elbowL: 'elbow', elbowR: 'elbow', wristL: 'wrist', wristR: 'wrist', head: 'head' }, springs = {};
  function applySprings(dt) {
    for (const [j, kind] of Object.entries(SPRING_J)) {
      const [w, z] = PROBO_CONFIG.springs[kind], tgt = work[j];
      const s = springs[j] ??= { p: [...tgt], v: [0, 0, 0] };
      if (REDUCED || dt <= 0) { s.p = [...tgt]; s.v = [0, 0, 0]; continue; }
      const n = Math.max(1, Math.ceil(dt * 120)), h = dt / n;
      for (let k = 0; k < n; k++) for (let a = 0; a < 3; a++) { s.v[a] += (w * w * (tgt[a] - s.p[a]) - 2 * z * w * s.v[a]) * h; s.p[a] += s.v[a] * h; }
      for (let a = 0; a < 3; a++) tgt[a] = s.p[a];
    }
  }

  function updateDots() {
    for (const d of dots) {
      const f = REDUCED ? 0.95 : 0.7 + 0.45 * (0.5 + 0.5 * Math.sin(clock * 2.2 + d.phase));
      d.mat.color.copy(d.base).multiplyScalar(f); d.mmat?.color.copy(d.base).multiplyScalar(f);
    }
  }

  function updatePose(dt) {
    const tw = state.tw; tw.t = Math.min(1, tw.t + dt / state.poseDur);
    lerpPose(tw.from, tw.to, poseEase(tw.t), work);
    const ts = clock - state.poseStart;
    poseLayer(state.pose, ts, clock, work, smooth(0, 1, ts / state.poseDur));
    lerpPose(work, work, 0, state.composed);

    // Interactive click hop impulse
    const hopT = clock - state.hopStart;
    if (hopT >= 0 && hopT < 0.65 && !REDUCED) {
      const crouch = Math.exp(-(((hopT - 0.08) / 0.06) ** 2)) + 0.65 * Math.exp(-(((hopT - 0.54) / 0.07) ** 2));
      const air = hopT > 0.14 && hopT < 0.48 ? Math.sin(Math.PI * (hopT - 0.14) / 0.34) : 0;
      work.lift += 0.16 * air - 0.045 * crouch;
      for (const s of ['L', 'R']) { work['hip' + s][0] -= 26 * crouch; work['knee' + s][0] += 48 * crouch; work['ankle' + s][0] -= 22 * crouch; }
      work.shoulderL[2] += 22 * air; work.shoulderR[2] -= 22 * air;
    }

    // Affirmative nod when hovering Primary CTA
    const nodT = clock - state.nodStart;
    if (nodT >= 0 && nodT < 0.55) {
      work.head[0] += Math.sin(nodT / 0.55 * Math.PI * 2) * 8.5 * (1 - nodT / 0.55);
    }

    const rm = REDUCED ? 0 : 1;
    work.head[1] += Math.sin(clock * 0.5) * 2.0 * rm;
    work.head[2] += Math.sin(clock * 0.37 + 1) * 1.2 * rm;

    // Smooth head/eye follow
    const ty = follow.overrideYaw !== null ? follow.overrideYaw : follow.targetYaw;
    const tp = follow.overridePitch !== null ? follow.overridePitch : follow.targetPitch;
    const k = dt > 0 ? 1 - Math.exp(-dt * PROBO_CONFIG.follow.damping) : 1;
    follow.yaw += (ty - follow.yaw) * k;
    follow.pitch += (tp - follow.pitch) * k;
    work.head[1] += follow.yaw;
    work.head[0] -= follow.pitch;

    applySprings(dt);
    for (const j of JOINTS) J[j].rotation.set(work[j][0] * DEG, work[j][1] * DEG, work[j][2] * DEG);

    const fl = state.flight;
    J.root.position.set(work.shiftX, work.lift, 0);
    J.root.rotation.set(fl.pitch * DEG, fl.yaw * DEG, 0);
    J.root.scale.set(fl.scaleX, fl.scaleY, fl.scaleZ);

    const br = Math.sin(clock * 1.7) * rm;
    J.torso.scale.set(1 + 0.004 * br, 1 + 0.009 * br, 1 + 0.004 * br);
    applyCurls(hands.L, work.handL); applyCurls(hands.R, work.handR);

    const totalLift = Math.max(0, work.lift) + fl.airRatio * 0.5;
    if (contactShadow && catcher) {
      const shFade = clamp(1 - totalLift * 1.65, 0.08, 1);
      contactShadow.position.x = work.shiftX;
      contactShadow.material.opacity = 0.88 * shFade;
      contactShadow.scale.setScalar(clamp(1 - fl.airRatio * 0.45 + Math.max(0, work.lift) * 1.2, 0.45, 1.3));
      catcher.material.opacity = 0.36 * shFade;
      if (soleShadowL && soleShadowR) {
        const soleFade = clamp(1 - totalLift * 2.4, 0, 1);
        soleShadowL.position.x = work.shiftX + 0.165;
        soleShadowR.position.x = work.shiftX - 0.165;
        soleShadowL.material.opacity = 0.94 * soleFade;
      }
    }
    if (mirror) {
      mirror.visible = fl.airRatio < 0.08;
    }
  }

  function updateFace(dt) {
    if (face.t < 1) {
      face.t = Math.min(1, face.t + (dt || 0.016) / PROBO_CONFIG.exprTime);
      const e = smooth(0, 1, face.t); for (let i = 0; i < face.cur.length; i++) face.cur[i] = face.from[i] + (face.to[i] - face.from[i]) * e;
    }
    if (clock > state.nextBlink) { state.blinkStart = clock; state.nextBlink = clock + 3.2 + Math.random() * 2.8; }
    const bp = (clock - state.blinkStart) / 0.16, blink = bp >= 0 && bp < 1 ? 1 - 0.92 * Math.sin(Math.PI * bp) : 1;
    const lx = clamp(follow.yaw / PROBO_CONFIG.follow.yaw, -1, 1) * 20;
    const ly = clamp(-follow.pitch / PROBO_CONFIG.follow.pitch, -1, 1) * 12;
    const sig = [...face.cur, blink, lx, ly];
    if (sig.some((v, i) => !(Math.abs(v - face.last[i]) < 0.02))) { drawFace(face.cur, blink, lx, ly); face.last = sig; face.tex.needsUpdate = true; }
  }

  function syncMirror() {
    if (!mirror || !mirror.visible) return;
    for (let i = 1; i < robotNodes.length; i++) { const a = robotNodes[i], b = mirrorNodes[i]; b.position.copy(a.position); b.quaternion.copy(a.quaternion); b.scale.copy(a.scale); }
    mirror.position.set(robot.position.x, -robot.position.y, robot.position.z); mirror.quaternion.copy(robot.quaternion); mirror.scale.set(state.flight.scaleX, -state.flight.scaleY, state.flight.scaleZ);
  }

  let fitDist = 5;
  function updateCamera() {
    const th = CC.theta * DEG, ph = CC.phi * DEG, cp = Math.cos(ph);
    target.y = CC.targetY - state.flight.cameraDip * 0.008;
    camera.position.set(target.x + fitDist * cp * Math.sin(th), target.y + fitDist * Math.sin(ph), target.z + fitDist * cp * Math.cos(th));
    camera.lookAt(target);
  }

  function resize() {
    isMobile = matchMedia('(pointer: coarse)').matches || innerWidth <= 768;
    const rect = container.getBoundingClientRect();
    const w = Math.max(240, rect.width || opts.width || 520);
    const h = Math.max(280, rect.height || opts.height || 560);
    const pr = Math.min(devicePixelRatio || 1, isMobile ? 1.5 : 2);
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const tanV = Math.tan(CC.fov * DEG / 2);
    fitDist = Math.max(CC.frameHalfHeight / tanV, CC.frameHalfWidth / (tanV * camera.aspect));
    updateCamera();
  }

  resize();
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  ro?.observe(container);

  // Pause rendering when hero is off-screen or tab is hidden
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(entries => {
    for (const e of entries) state.visible = e.isIntersecting;
  }, { threshold: 0.02 }) : null;
  io?.observe(container);

  document.addEventListener('visibilitychange', () => { state.docVisible = !document.hidden; });

  function step(dt) {
    clock += dt;
    updateCamera();
    updatePose(dt);
    updateDots();
    updateFace(dt);
    syncMirror();
    renderer.clear(true, true, true);
    renderer.render(scene, camera);
  }

  let last = performance.now();
  function animate(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!state.paused && !REDUCED && state.visible && state.docVisible) {
      step(dt);
    }
  }
  if (!opts.manualLoop) {
    step(0.016);
    renderer.setAnimationLoop(animate);
  }

  return {
    canvas,
    renderer,
    scene,
    camera,
    state,
    POSES,
    EXPR,
    setPose,
    setExpression,
    setPointerNormalized(nx, ny) {
      // nx, ny in [-1, 1] relative to stage/Probo
      follow.targetYaw = clamp(nx * PROBO_CONFIG.follow.yaw, -PROBO_CONFIG.follow.yaw, PROBO_CONFIG.follow.yaw);
      follow.targetPitch = clamp(ny * PROBO_CONFIG.follow.pitch, -PROBO_CONFIG.follow.pitch, PROBO_CONFIG.follow.pitch);
    },
    glanceAt(yawDeg, pitchDeg, nod = false) {
      follow.overrideYaw = yawDeg === null ? null : clamp(yawDeg, -PROBO_CONFIG.follow.yaw, PROBO_CONFIG.follow.yaw);
      follow.overridePitch = pitchDeg === null ? null : clamp(pitchDeg, -PROBO_CONFIG.follow.pitch, PROBO_CONFIG.follow.pitch);
      if (nod) state.nodStart = clock;
    },
    triggerHop() {
      state.hopStart = clock;
      setExpression('happy');
    },
    setFlight(patch) {
      Object.assign(state.flight, patch);
    },
    setPaused(p) {
      state.paused = !!p;
      if (!p) { last = performance.now(); step(0.016); }
    },
    renderOnce(dt = 0.016, settleSteps = 1) {
      for (let i = 0; i < settleSteps - 1; i++) {
        clock += dt;
        updateCamera();
        updatePose(dt);
        updateDots();
        updateFace(dt);
      }
      step(dt);
    },
    resize,
  };
}
