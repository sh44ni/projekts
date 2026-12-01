import * as THREE from './three-probo-core.js';
import { acquireProboWorkerTask } from './probo-worker.js';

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
  wave:      { expression: 'happy',    hands: ['open', 'relaxed'],    joints: { ...IDLE_ARMS, torso: [0, -4, 2], head: [-3, 6, 4], shoulderL: [-14, 0, 76], elbowL: [-6, 0, 54], wristL: [0, 90, 12] } },
  present:   { expression: 'happy',    hands: ['open', 'relaxed'],    joints: { ...IDLE_ARMS, torso: [0, 8, 0], head: [8, 24, -5], shoulderL: [-22, 0, 70], elbowL: [0, 0, 14], wristL: [0, 180, 0] } },
  thumbsUp:  { expression: 'wink',     hands: ['thumbsUp', 'relaxed'],joints: { ...IDLE_ARMS, torso: [0, -6, 0], head: [-3, 8, -7], shoulderL: [-38, 0, 12], elbowL: [-92, 0, 0], wristL: [0, -20, 0] } },
  think:     { expression: 'thinking', hands: ['relaxed', 'point'],   joints: { ...IDLE_ARMS, torso: [4, 0, 0], head: [-8, -12, 9], shoulderR: [-40, 0, -6], elbowR: [-82, 0, 16], wristR: [-14, 24, 6] } },
  celebrate: { expression: 'happy',    hands: ['open', 'open'],       joints: { ...IDLE_ARMS, torso: [-3, 0, 0], head: [-10, 0, 0], shoulderL: [-8, 0, 125], shoulderR: [-8, 0, -125], elbowL: [0, 0, 22], elbowR: [0, 0, -22], wristL: [0, 90, 0], wristR: [0, -90, 0] } },
  // Hero Jump Sequence Poses
  crouch:    { expression: 'curious',  hands: ['relaxed', 'relaxed'], lift: -0.02, joints: { ...IDLE_ARMS, torso: [8, 0, 0], head: [-6, 4, 0], shoulderL: [14, 0, 14], shoulderR: [14, 0, -14], elbowL: [-30, 0, 0], elbowR: [-30, 0, 0], hipL: [-24, 0, 2], hipR: [-24, 0, -2], kneeL: [46, 0, 0], kneeR: [46, 0, 0], ankleL: [-22, 0, 0], ankleR: [-22, 0, 0] } },
  launch:    { expression: 'wide',     hands: ['relaxed', 'relaxed'], lift: 0.015, joints: { ...IDLE_ARMS, torso: [-4, 0, 0], head: [-4, 2, 0], shoulderL: [-18, 0, 24], shoulderR: [-18, 0, -24], elbowL: [-24, 0, 0], elbowR: [-24, 0, 0], hipL: [4, 0, 2], hipR: [4, 0, -2], kneeL: [6, 0, 0], kneeR: [6, 0, 0], ankleL: [10, 0, 0], ankleR: [10, 0, 0] } },
  tuck:      { expression: 'wide',     hands: ['relaxed', 'relaxed'], lift: 0,     joints: { ...IDLE_ARMS, torso: [5, 0, 0], head: [-5, 0, 0], shoulderL: [-14, 0, 28], shoulderR: [-14, 0, -28], elbowL: [-28, 0, 0], elbowR: [-28, 0, 0], hipL: [-26, 0, 3], hipR: [-26, 0, -3], kneeL: [52, 0, 0], kneeR: [52, 0, 0], ankleL: [-14, 0, 0], ankleR: [-14, 0, 0] } },
  descend:   { expression: 'wide',     hands: ['open', 'open'],       lift: 0,     joints: { ...IDLE_ARMS, torso: [3, 0, 0], head: [5, 0, 0], shoulderL: [-12, 0, 24], shoulderR: [-12, 0, -24], elbowL: [-22, 0, 4], elbowR: [-22, 0, -4], hipL: [-10, 0, 2], hipR: [-10, 0, -2], kneeL: [20, 0, 0], kneeR: [20, 0, 0], ankleL: [-8, 0, 0], ankleR: [-8, 0, 0] } },
  land:      { expression: 'happy',    hands: ['relaxed', 'relaxed'], lift: -0.02, joints: { ...IDLE_ARMS, torso: [7, 0, 0], head: [4, 0, 0], shoulderL: [8, 0, 18], shoulderR: [8, 0, -18], elbowL: [-30, 0, 0], elbowR: [-30, 0, 0], hipL: [-18, 0, 2], hipR: [-18, 0, -2], kneeL: [32, 0, 0], kneeR: [32, 0, 0], ankleL: [-14, 0, 0], ankleR: [-14, 0, 0] } },
  rebound:   { expression: 'happy',    hands: ['relaxed', 'relaxed'], lift: 0.01,  joints: { ...IDLE_ARMS, torso: [-2, 0, 0], head: [-2, 0, 0], shoulderL: [-4, 0, 12], shoulderR: [-4, 0, -12], elbowL: [-20, 0, 0], elbowR: [-20, 0, 0], hipL: [-3, 0, 1.5], hipR: [-3, 0, -1.5], kneeL: [6, 0, 0], kneeR: [6, 0, 0], ankleL: [-3, 0, 0], ankleR: [-3, 0, 0] } },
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
export const EMOTES = ['hop', 'wave', 'present', 'thumbsUp', 'think', 'celebrate'];
const flatExpr = e => [e.L.w, e.L.h, e.L.x, e.L.y, e.L.r, e.L.arc, e.R.w, e.R.h, e.R.x, e.R.y, e.R.r, e.R.arc, e.smile];

/* =========================================================================
   Geometry & Texture Helpers
   ========================================================================= */
function drawingCanvas(w, h) {
  const c = typeof document !== 'undefined' ? document.createElement('canvas') : new OffscreenCanvas(w, h);
  c.width = w; c.height = h;
  return c;
}
function canvasTex(w, h, draw, srgb = true) {
  const c = drawingCanvas(w, h);
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
}
const radial = (stops) => (ctx, w, h) => {
  const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  stops.forEach(([o, c]) => g.addColorStop(o, c)); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
};

function dataTexFromPixels(d, N, repeat) {
  const size = N || Math.round(Math.sqrt(d.length / 4));
  const t = new THREE.DataTexture(d, size, size);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true; t.anisotropy = 4; t.repeat.set(...repeat); t.needsUpdate = true; return t;
}

function buildThreeGeo(d) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(d.position, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(d.normal, 3));
  if (d.uv) g.setAttribute('uv', new THREE.BufferAttribute(d.uv, 2));
  if (d.sDir) g.setAttribute('sDir', new THREE.BufferAttribute(d.sDir, 3));
  if (d.index) g.setIndex(new THREE.BufferAttribute(d.index, 1));
  if (d.groups) for (const grp of d.groups) g.addGroup(grp.start, grp.count, grp.materialIndex);
  if (d.bbox) g.boundingBox = new THREE.Box3(new V3(d.bbox[0], d.bbox[1], d.bbox[2]), new V3(d.bbox[3], d.bbox[4], d.bbox[5]));
  if (d.bsphere) g.boundingSphere = new THREE.Sphere(new V3(d.bsphere[0], d.bsphere[1], d.bsphere[2]), d.bsphere[3]);
  return g;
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

function pill(c, cx, cy, w, h, rot) {
  c.save(); c.translate(cx, cy); c.rotate(rot * DEG);
  const r = Math.min(w, h) / 2, x = -w / 2, y = -h / 2;
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); c.fill(); c.restore();
}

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

export const yieldToMain = () => new Promise(r => setTimeout(() => r(), 0));

/* =========================================================================
   Mount Probo into a Hero Stage Container
   ========================================================================= */
export async function mountProbo(container, opts = {}) {
  let hostContainer = container;
  const poseLib = opts.extraPoses ? { ...POSES, ...opts.extraPoses } : POSES;
  const exprLib = opts.extraExpressions ? { ...EXPR, ...opts.extraExpressions } : EXPR;

  const readMobile = () => opts.mobile ?? (globalThis.matchMedia?.('(pointer: coarse)').matches || globalThis.innerWidth <= 768);
  let isMobile = readMobile();
  const mobileLite = opts.lod ? opts.lod === 'mobile' : isMobile;
  const workerTask = opts.workerTask || acquireProboWorkerTask({
    smudge: PROBO_CONFIG.surface.smudge,
    lod: mobileLite ? 'mobile' : 'high',
  });

  const mqReduce = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)') || {};
  let REDUCED = opts.reducedMotion ?? mqReduce.matches ?? false;
  const onReduceChange = e => { REDUCED = e.matches; syncLoop(); };
  mqReduce.addEventListener?.('change', onReduceChange);

  // DPR capped at 2 on desktop, 1.25 on mobileLite
  const getPR = () => opts.pixelRatio || Math.min(globalThis.devicePixelRatio || 1, mobileLite ? 1.25 : 2);

  const canvas = opts.canvas || document.createElement('canvas');
  if (!opts.canvas && hostContainer) hostContainer.appendChild(canvas);

  const antialias = !mobileLite;
  const powerPreference = mobileLite ? 'default' : 'high-performance';
  const preserveDrawingBuffer = !!opts.preserveDrawingBuffer || !!opts.manualLoop;
  const ctxAttrs = {
    alpha: true,
    depth: true,
    stencil: false,
    antialias,
    premultipliedAlpha: true,
    preserveDrawingBuffer,
    powerPreference,
  };
  performance.mark('probo:context:start');
  let gl = canvas.getContext('webgl2', ctxAttrs) || canvas.getContext('webgl', ctxAttrs);
  performance.mark('probo:context:created');
  // Decide the caller's existing device fallback before expensive extension,
  // material and shader setup. Never build a rig that will be discarded.
  if (gl && opts.acceptContext && !opts.acceptContext(gl)) {
    mqReduce.removeEventListener?.('change', onReduceChange);
    workerTask.cancel();
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    if (!opts.canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
    performance.mark('probo:context:declined');
    return null;
  }

  for (const ext of [
    'EXT_color_buffer_float',
    'WEBGL_clip_cull_distance',
    'OES_texture_float_linear',
    'EXT_color_buffer_half_float',
    'WEBGL_multisampled_render_to_texture',
    'WEBGL_render_shared_exponent',
    'EXT_texture_filter_anisotropic',
    'KHR_parallel_shader_compile',
  ]) {
    gl?.getExtension(ext);
  }
  performance.mark('probo:context:end');
  performance.measure('probo:context', 'probo:context:start', 'probo:context:end');

  await yieldToMain();
  if (opts.signal?.aborted) {
    mqReduce.removeEventListener?.('change', onReduceChange);
    workerTask.cancel();
    if (!opts.canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
    return null;
  }

  let renderer = null;
  performance.mark('probo:renderer:start');
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      context: gl || undefined,
      antialias,
      alpha: true,
      powerPreference,
      preserveDrawingBuffer,
    });
  } catch {
    renderer = null;
  }
  performance.mark('probo:renderer:end');
  performance.measure('probo:renderer', 'probo:renderer:start', 'probo:renderer:end');
  gl = gl || renderer?.getContext?.() || null;
  if (!renderer || !gl) {
    renderer?.dispose?.();
    mqReduce.removeEventListener?.('change', onReduceChange);
    workerTask.cancel();
    if (!opts.canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
    opts.onContextLost?.('unavailable');
    return null;
  }

  let state = null;
  let loopRunning = false;
  const onWebglContextLost = e => {
    e.preventDefault();
    if (state) state.paused = true;
    loopRunning = false;
    renderer.setAnimationLoop(null);
    opts.onContextLost?.('lost');
  };
  canvas.addEventListener('webglcontextlost', onWebglContextLost, false);

  if (typeof process !== 'undefined' && process.env.NODE_ENV === 'production') {
    renderer.debug.checkShaderErrors = false;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(getPR());
  renderer.toneMapping = PROBO_CONFIG.toneMapping === 'AgX' ? THREE.AgXToneMapping : THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = PROBO_CONFIG.exposure;
  renderer.shadowMap.enabled = false;

  await yieldToMain();
  if (opts.signal?.aborted) {
    canvas.removeEventListener('webglcontextlost', onWebglContextLost, false);
    mqReduce.removeEventListener?.('change', onReduceChange);
    workerTask.cancel();
    renderer.dispose();
    if (!opts.canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
    return null;
  }

  const scene = new THREE.Scene();
  const CC = { ...PROBO_CONFIG.camera, ...opts.camera };
  const camera = new THREE.PerspectiveCamera(CC.fov, 1, 0.1, 60);
  const target = new V3(CC.targetX || 0, CC.targetY, CC.targetZ || 0);

  const M = {}, allMats = [], J = {}, parts = {}, hands = {}, dots = [];
  const geoCache = new WeakMap();
  const toThreeGeo = d => {
    let g = geoCache.get(d);
    if (!g) {
      g = buildThreeGeo(d);
      geoCache.set(d, g);
    }
    return g;
  };
  let dotGeo;
  let environmentTarget;
  let ready = false;
  let destroyed = false;
  const isCancelled = () => destroyed || !!opts.signal?.aborted;

  let fitDist = 5;
  const blankPose = () => { const o = { lift: 0, shiftX: 0, handL: [0, 0, 0, 0, 0], handR: [0, 0, 0, 0, 0] }; for (const j of JOINTS) o[j] = [0, 0, 0]; return o; };
  const copyPose = o => JSON.parse(JSON.stringify(o));
  const resolveHand = h => Array.isArray(h) ? [...h] : [...(HANDS[h] || HANDS.relaxed)];
  function targetFor(nameOrPose) {
    const p = (typeof nameOrPose === 'object' && nameOrPose) ? nameOrPose : (poseLib[nameOrPose] || POSES.idle);
    const o = blankPose();
    if (p.joints) for (const [k, v] of Object.entries(p.joints)) o[k] = [...v];
    o.lift = p.lift || 0;
    o.shiftX = p.shiftX || 0;
    const ph = p.hands || ['relaxed', 'relaxed'];
    o.handL = resolveHand(ph[0]);
    o.handR = resolveHand(ph[1]);
    return o;
  }
  function lerpPose(a, b, e, out) {
    for (const k in b) {
      if (Array.isArray(b[k])) for (let i = 0; i < b[k].length; i++) out[k][i] = a[k][i] + (b[k][i] - a[k][i]) * e;
      else out[k] = a[k] + (b[k] - a[k]) * e;
    }
    return out;
  }

  state = {
    pose: 'idle', poseStart: 0, poseDur: PROBO_CONFIG.poseTime,
    tw: { t: 1, from: targetFor('idle'), to: targetFor('idle') },
    composed: targetFor('idle'),
    expression: 'neutral', nextBlink: 2.2, blinkStart: -9, doubleBlinkArmed: false,
    saccadeX: 0, saccadeY: 0, saccadeTargetX: 0, saccadeTargetY: 0, nextSaccade: 1.8, lastPointerMoveClock: -10,
    paused: false, visible: true, docVisible: !globalThis.document?.hidden,
    hopStart: -99, nodStart: -99,
    emote: null, lastEmote: null,
    flight: { pitch: 0, yaw: 0, scaleX: 1, scaleY: 1, scaleZ: 1, airRatio: 0, cameraDip: 0 },
  };
  const work = blankPose();
  const follow = { yaw: 0, pitch: 0, targetYaw: 0, targetPitch: 0, overrideYaw: null, overridePitch: null };
  let clock = 0;

  function updateCamera() {
    const th = CC.theta * DEG, ph = CC.phi * DEG, cp = Math.cos(ph);
    target.x = CC.targetX || 0;
    target.y = CC.targetY - state.flight.cameraDip * 0.008;
    target.z = CC.targetZ || 0;
    camera.position.set(target.x + fitDist * cp * Math.sin(th), target.y + fitDist * Math.sin(ph), target.z + fitDist * cp * Math.cos(th));
    camera.lookAt(target);
  }

  function resize() {
    isMobile = readMobile();
    const rect = (!opts.fixedSize && hostContainer) ? hostContainer.getBoundingClientRect() : { width: 0, height: 0 };
    const w = Math.max(1, (opts.fixedSize ? opts.width : rect.width) || opts.width || 520);
    const h = Math.max(1, (opts.fixedSize ? opts.height : rect.height) || opts.height || 560);
    const padding = opts.overscan ?? 0;
    const fullW = w * (1 + padding * 2), fullH = h * (1 + padding * 2);
    const pr = getPR();
    renderer.setPixelRatio(pr);
    renderer.setSize(fullW, fullH, false);
    if (!opts.overscan && canvas.style) {
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      canvas.style.display = 'block';
    }
    if (opts.trueAspect) camera.aspect = w / h;
    // Extend the frustum into a transparent gutter, keeping each original
    // pixel's projection, camera distance, robot size and anchor unchanged.
    camera.setViewOffset(w, h, -w * padding, -h * padding, fullW, fullH);
    const tanV = Math.tan(CC.fov * DEG / 2);
    fitDist = Math.max(CC.frameHalfHeight / tanV, CC.frameHalfWidth / (tanV * camera.aspect));
    updateCamera();
  }

  resize();
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  if (hostContainer) ro?.observe(hostContainer);

  // Pause rendering when hero is off-screen or tab is hidden
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(entries => {
    for (const e of entries) state.visible = e.isIntersecting;
    syncLoop();
  }, { threshold: 0.02 }) : null;
  const ioTarget = hostContainer?.closest?.('[data-hero]') || hostContainer;
  if (ioTarget) io?.observe(ioTarget);

  const onVisChange = () => { state.docVisible = !globalThis.document?.hidden; syncLoop(); };
  globalThis.document?.addEventListener('visibilitychange', onVisChange);

  async function queueCompileMeshes(meshes, cam, targetScene, renderTarget = null) {
    const programs = new Set();
    let sliceStart = performance.now();
    for (let i = 0; i < meshes.length; i++) {
      const mesh = meshes[i];
      if (isCancelled()) return programs;
      if (renderTarget) renderer.setRenderTarget(renderTarget);
      renderer.compile(mesh, cam, targetScene);
      if (renderTarget) renderer.setRenderTarget(null);
      gl?.flush();
      if (mesh.material) {
        const prog = renderer.properties.get(mesh.material)?.currentProgram;
        if (prog) programs.add(prog);
      }
      if (i < meshes.length - 1 && performance.now() - sliceStart >= 5.0) {
        await yieldToMain();
        sliceStart = performance.now();
      }
    }
    return programs;
  }

  async function waitForProgramsCooperative(programs, initialWait = true, onIdlePoll = null) {
    if (!programs || programs.size === 0) return;
    const pending = new Set(programs);
    const waitDeadline = performance.now() + 1800;
    if (initialWait) {
      if (onIdlePoll) onIdlePoll();
      await new Promise(r => setTimeout(() => r(), 8));
    }
    while (pending.size > 0) {
      if (isCancelled() || gl?.isContextLost?.() || performance.now() >= waitDeadline) break;
      const t0 = performance.now();
      let reflected = false;
      let checked = 0;
      for (const prog of pending) {
        if (gl?.isContextLost?.()) break;
        if (prog.isReady()) {
          pending.delete(prog);
          prog.getUniforms();
          gl?.flush();
          reflected = true;
          if (performance.now() - t0 >= 4.5) break;
        } else if (++checked >= 4) {
          break;
        }
      }
      if (isCancelled() || gl?.isContextLost?.() || performance.now() >= waitDeadline) break;
      if (!reflected && onIdlePoll) {
        onIdlePoll();
      }
      if (reflected) {
        if (pending.size > 0) await yieldToMain();
      } else if (pending.size > 0) {
        await new Promise(r => setTimeout(() => r(), 8));
      }
    }
  }

  function geoByteSize(geo) {
    let bytes = geo.index ? geo.index.array.byteLength : 0;
    for (const k in geo.attributes) bytes += geo.attributes[k].array.byteLength;
    return bytes;
  }

  async function preuploadSceneMeshesCooperative(allMeshes, warmMeshes, uniqueGeos) {
    const origVisible = allMeshes.map(m => m.visible);
    for (let i = 0; i < allMeshes.length; i++) allMeshes[i].visible = false;
    for (let i = 0; i < uniqueGeos.length; i++) uniqueGeos[i].setDrawRange(0, 0);
    const noop = () => {};
    const prevOnBeforeRender = scene.onBeforeRender;
    const prevAutoClear = renderer.autoClear;
    const prevAutoReset = renderer.info.autoReset;
    scene.onBeforeRender = noop;
    renderer.autoClear = false;
    renderer.info.autoReset = false;

    const uploadedGeos = new Set();
    let idx = 0;
    while (idx < warmMeshes.length && !isCancelled() && !gl?.isContextLost?.()) {
      const batch = [];
      let batchBytes = 0;
      while (idx < warmMeshes.length) {
        const m = warmMeshes[idx];
        const gBytes = uploadedGeos.has(m.geometry) ? 0 : geoByteSize(m.geometry);
        if (batch.length > 0 && (batchBytes + gBytes > 3600000 || batch.length >= 28)) break;
        uploadedGeos.add(m.geometry);
        batchBytes += gBytes;
        m.visible = true;
        batch.push(m);
        idx++;
      }
      renderer.render(scene, camera);
      gl?.flush();
      for (let i = 0; i < batch.length; i++) batch[i].visible = false;
      if (idx < warmMeshes.length) {
        scene.onBeforeRender = prevOnBeforeRender;
        renderer.autoClear = prevAutoClear;
        renderer.info.autoReset = prevAutoReset;
        await yieldToMain();
        if (isCancelled()) break;
        scene.onBeforeRender = noop;
        renderer.autoClear = false;
        renderer.info.autoReset = false;
      }
    }

    for (let i = 0; i < uniqueGeos.length; i++) uniqueGeos[i].setDrawRange(0, Infinity);
    for (let i = 0; i < allMeshes.length; i++) allMeshes[i].visible = origVisible[i];
    scene.onBeforeRender = prevOnBeforeRender;
    renderer.autoClear = prevAutoClear;
    renderer.info.autoReset = prevAutoReset;
  }

  async function buildMaterials(workerData) {
    const C = PROBO_CONFIG.colors, SF = PROBO_CONFIG.surface;
    const N = Math.round(Math.sqrt(workerData.brushedPixels.length / 4));
    const brushed = dataTexFromPixels(workerData.brushedPixels, N, [3, 1]);
    renderer.initTexture(brushed);
    const smudgeN = workerData.smudgePixels ? Math.round(Math.sqrt(workerData.smudgePixels.length / 4)) : N;
    const smudge = SF.smudge && workerData.smudgePixels ? dataTexFromPixels(workerData.smudgePixels, smudgeN, [2, 2]) : null;
    if (smudge) renderer.initTexture(smudge);
    gl?.flush();
    await yieldToMain();
    if (isCancelled()) return;
    const noSpecBloom = (m, key) => {
      m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', 'gl_FragColor.rgb = min(gl_FragColor.rgb, vec3(1.35));\n#include <dithering_fragment>'); };
      m.customProgramCacheKey = () => key;
      return m;
    };
    if (mobileLite) {
      M.pearl = noSpecBloom(new THREE.MeshStandardMaterial({ color: C.pearl, roughness: 0.22, metalness: 0.02, envMapIntensity: 0.9, roughnessMap: smudge }), 'pearl_m');
      M.metal = noSpecBloom(new THREE.MeshStandardMaterial({ color: C.metal, metalness: 0.85, roughness: 0.32, normalMap: brushed, normalScale: new V2(SF.brushed, SF.brushed) }), 'metal_m');
      M.pearlDS = M.pearl.clone(); M.pearlDS.side = THREE.DoubleSide; noSpecBloom(M.pearlDS, 'pearlds_m');
      M.metalLight = noSpecBloom(new THREE.MeshStandardMaterial({ color: C.metalLight, metalness: 0.55, roughness: 0.28, normalMap: brushed, normalScale: new V2(SF.brushed * 0.5, SF.brushed * 0.5) }), 'metallight_m');
      M.black = noSpecBloom(new THREE.MeshStandardMaterial({ color: C.black, roughness: 0.2, metalness: 0.04 }), 'black_m');
      M.glass = new THREE.MeshStandardMaterial({ color: C.glass, roughness: 0.1, metalness: 0, envMapIntensity: 0.55, emissive: 0xffffff, emissiveIntensity: PROBO_CONFIG.glow.eyes });
    } else {
      M.pearl = noSpecBloom(new THREE.MeshPhysicalMaterial({ color: C.pearl, roughness: 0.24, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.07, sheen: 0.28, sheenColor: new THREE.Color(C.sheen), sheenRoughness: 0.42, envMapIntensity: 0.85, roughnessMap: smudge }), 'pearl');
      M.metal = noSpecBloom(new THREE.MeshPhysicalMaterial({ color: C.metal, metalness: 0.85, roughness: 0.32, anisotropy: 0.6, normalMap: brushed, normalScale: new V2(SF.brushed, SF.brushed) }), 'metal');
      M.pearlDS = M.pearl.clone(); M.pearlDS.side = THREE.DoubleSide; noSpecBloom(M.pearlDS, 'pearlds');
      M.metalLight = noSpecBloom(new THREE.MeshPhysicalMaterial({ color: C.metalLight, metalness: 0.55, roughness: 0.28, anisotropy: 0.5, normalMap: brushed, normalScale: new V2(SF.brushed * 0.5, SF.brushed * 0.5) }), 'metallight');
      M.black = noSpecBloom(new THREE.MeshPhysicalMaterial({ color: C.black, roughness: 0.22, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06 }), 'black');
      M.glass = new THREE.MeshPhysicalMaterial({ color: C.glass, roughness: 0.1, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 0.55, emissive: 0xffffff, emissiveIntensity: PROBO_CONFIG.glow.eyes });
    }
    M.glass.onBeforeCompile = sh => {
      sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', 'gl_FragColor.rgb = min(gl_FragColor.rgb - totalEmissiveRadiance, vec3(1.1)) + totalEmissiveRadiance;\n#include <dithering_fragment>');
    };
    M.glass.customProgramCacheKey = () => mobileLite ? 'glass_m' : 'glass';
    const glowCol = new THREE.Color(C.glow).lerp(new THREE.Color(C.halo), 0.3);
    M.glow = softGlowMat(glowCol.clone().multiplyScalar(PROBO_CONFIG.glow.rings), 1.5);
    M.seam = softGlowMat(new THREE.Color(C.glow).lerp(new THREE.Color(C.halo), 0.45).multiplyScalar(PROBO_CONFIG.glow.seams), 1.4);
    M.groove = new THREE.MeshStandardMaterial({ color: 0x16141e, roughness: 0.55 });
    M.emblemMetal = noSpecBloom(M.metal.clone(), mobileLite ? 'emetal_m' : 'emetal');
    M.emblemMetal.emissive = new THREE.Color(C.halo); M.emblemMetal.emissiveIntensity = 0.38; M.emblemMetal.color.set(C.metalLight); M.emblemMetal.roughness = 0.26;
    if (!mobileLite) { M.emblemMetal.clearcoat = 0.5; M.emblemMetal.clearcoatRoughness = 0.1; }
    M.emblemRim = M.metal.clone(); M.emblemRim.emissive = new THREE.Color(C.halo); M.emblemRim.emissiveIntensity = 1.65;
    M.emblemRim.onBeforeCompile = sh => {
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= pow(clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 1.35);')
        .replace('#include <dithering_fragment>', 'gl_FragColor.rgb = min(gl_FragColor.rgb - totalEmissiveRadiance, vec3(1.2)) + totalEmissiveRadiance;\n#include <dithering_fragment>');
    };
    M.emblemRim.customProgramCacheKey = () => mobileLite ? 'erim_m' : 'erim';
    allMats.push(...Object.values(M));
  }

  let cleanupEnv = null;
  async function buildEnvironment() {
    const env = new THREE.Scene();
    env.background = new THREE.Color(0x050506);
    const soft = canvasTex(128, 128, (c, w, h) => {
      c.fillStyle = '#000'; c.fillRect(0, 0, w, h);
      c.shadowColor = '#fff'; c.shadowBlur = 18; c.fillStyle = '#fff'; c.fillRect(20, 20, w - 40, h - 40);
      const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0.25)');
      c.shadowBlur = 0; c.fillStyle = g; c.fillRect(0, 0, w, h);
    }, false);
    const envMeshes = [];
    const box = (w, h, pos, intensity, tint = 0xffffff) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: soft, color: new THREE.Color(tint).multiplyScalar(intensity), side: THREE.DoubleSide }));
      m.position.set(...pos); m.lookAt(0, 0, 0); env.add(m); envMeshes.push(m);
    };
    box(5, 3.6, [4.5, 4, 5], 2.4);
    box(0.7, 6.5, [-6, 1, 1.5], 2.8);
    box(2.4, 2.4, [0, 7, 0.5], 1.8);
    box(0.8, 5.5, [1.5, 1.5, -6], 0.9, 0xe8e2ff);
    const bounce = new THREE.Mesh(new THREE.CircleGeometry(9, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x9a94a8).multiplyScalar(0.03), side: THREE.DoubleSide }));
    bounce.rotation.x = -Math.PI / 2; bounce.position.y = -3; env.add(bounce); envMeshes.push(bounce);
    const walls = new THREE.Mesh(new THREE.SphereGeometry(12, 32, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x1a1822).multiplyScalar(0.18), side: THREE.BackSide }));
    env.add(walls); envMeshes.push(walls);

    await yieldToMain();
    if (isCancelled()) {
      env.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); });
      soft.dispose();
      return false;
    }

    const pm = new THREE.PMREMGenerator(renderer);
    let envDisposed = false;
    cleanupEnv = () => {
      if (envDisposed) return;
      envDisposed = true;
      pm.dispose();
      env.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); });
      soft.dispose();
    };

    pm._setSize(256);
    const pmremTarget = pm._allocateTarget();
    const sourceTarget = pm._getSourceTarget(true);
    environmentTarget = pmremTarget;
    scene.environment = pmremTarget.texture;
    renderer.initTexture(soft);
    renderer.initRenderTarget(pmremTarget);
    renderer.initRenderTarget(sourceTarget);
    pm._renderCube = () => {};
    pm._blur(sourceTarget, 0.02);
    pm._applyPMREM({ texture: { mipmaps: [1] } });
    delete pm._renderCube;

    const pmTempMeshes = [pm._blurMaterial, pm._ggxMaterial, pm._integrationMaterial]
      .filter(Boolean)
      .map(mat => {
        const m = new THREE.Mesh(pm._boxMesh.geometry, mat);
        env.add(m);
        return m;
      });
    gl?.flush();

    await yieldToMain();
    if (isCancelled()) { cleanupEnv(); return false; }

    const envPrograms = await queueCompileMeshes([envMeshes[0], bounce, walls, ...pmTempMeshes], pm._cubeCamera.children[0], env, sourceTarget);
    for (const m of pmTempMeshes) env.remove(m);
    if (isCancelled()) { cleanupEnv(); return false; }

    await waitForProgramsCooperative(envPrograms, true, opts.onIdlePoll);
    if (isCancelled()) { cleanupEnv(); return false; }

    await yieldToMain();
    if (isCancelled()) { cleanupEnv(); return false; }

    sourceTarget.texture.mipmapsAutoUpdate = false;
    const autoClear = renderer.autoClear, autoClearColor = renderer.autoClearColor, autoClearDepth = renderer.autoClearDepth, autoClearStencil = renderer.autoClearStencil;
    renderer.autoClear = renderer.autoClearColor = renderer.autoClearDepth = renderer.autoClearStencil = true;
    const cubeCamera = new THREE.CubeCamera(0.1, 100, sourceTarget);
    cubeCamera.update(renderer, env);
    renderer.autoClear = autoClear; renderer.autoClearColor = autoClearColor; renderer.autoClearDepth = autoClearDepth; renderer.autoClearStencil = autoClearStencil;
    sourceTarget.texture.mipmapsAutoUpdate = true;
    gl?.flush();

    await yieldToMain();
    if (isCancelled()) { cleanupEnv(); return false; }

    const origRenderCube = pm._renderCube;
    pm._renderCube = (target, lod, mat) => {
      if (target === pmremTarget) origRenderCube.call(pm, target, lod, mat);
    };
    pm._blur(pmremTarget, 0.02);
    delete pm._renderCube;
    gl?.flush();

    await yieldToMain();
    if (isCancelled()) { cleanupEnv(); return false; }

    pm._renderCube = (target, lod, mat) => {
      if (target === sourceTarget) origRenderCube.call(pm, target, lod, mat);
    };
    pm._blur(pmremTarget, 0.02);
    delete pm._renderCube;
    gl?.flush();

    await yieldToMain();
    if (isCancelled()) { cleanupEnv(); return false; }

    pm._renderCube = (target, lod, mat) => {
      if (lod <= 1) origRenderCube.call(pm, target, lod, mat);
    };
    pm._applyPMREM(pmremTarget);
    delete pm._renderCube;
    gl?.flush();

    await yieldToMain();
    if (isCancelled()) { cleanupEnv(); return false; }

    pm._renderCube = (target, lod, mat) => {
      if (lod > 1) origRenderCube.call(pm, target, lod, mat);
    };
    pm._applyPMREM(pmremTarget);
    delete pm._renderCube;
    cleanupEnv();
    gl?.flush();
    await yieldToMain();
    return true;
  }

  function joint(name, parent, x = 0, y = 0, z = 0) {
    const g = new THREE.Group(); g.name = name; g.position.set(x, y, z); parent.add(g); J[name] = g; return g;
  }
  function addMesh(geo, mat, parent, name) {
    const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; parent.add(m);
    if (name) { m.name = name; parts[name] = m; }
    return m;
  }
  function jointDot(parent, x, y, z, dotGeoDesc) {
    dotGeo ??= toThreeGeo(dotGeoDesc);
    const mat = M.glow.clone(); allMats.push(mat);
    const m = addMesh(dotGeo, mat, parent); m.position.set(x, y, z); m.castShadow = false;
    dots.push({ mat, base: mat.color.clone(), phase: dots.length * 1.9 });
  }
  function hinge(parent, name, x, pA, rA, pB, rB, outerSign = 0, dotGeoDesc) {
    for (const sx of [1, -1]) {
      const g = new THREE.Group(); g.position.x = sx * x; g.rotation.z = -sx * Math.PI / 2; parent.add(g);
      addMesh(toThreeGeo(sx > 0 ? pA : pB), M.black, g, name + (sx > 0 ? 'DiscA' : 'DiscB'));
      addMesh(toThreeGeo(sx > 0 ? rA : rB), M.metal, g).position.y = 0.0115;
      if (!outerSign || sx === outerSign) jointDot(g, 0, 0.012, 0, dotGeoDesc);
    }
  }
  function cupOver(parent, name, cupDesc, ringDesc, R, open) {
    addMesh(toThreeGeo(cupDesc), M.pearl, parent, name);
    addMesh(toThreeGeo(ringDesc), M.metal, parent).position.y = (R - R * 0.045) * Math.cos(open);
  }

  const face = { ctx: null, tex: null, cur: flatExpr(EXPR.neutral), from: null, to: null, t: 1, last: [] };
  function drawFace(v, blink, lx, ly) {
    const c = face.ctx;
    c.save();
    if (mobileLite) c.scale(0.5, 0.5);
    c.globalAlpha = 1; c.shadowBlur = 0; c.fillStyle = '#000'; c.fillRect(0, 0, 512, 384);
    c.fillStyle = 'rgba(190,175,255,0.045)'; for (let y = 0; y < 384; y += 4) c.fillRect(0, y, 512, 1.5);
    c.fillStyle = c.strokeStyle = '#F2ECFF'; c.shadowColor = 'rgba(185,166,255,0.95)'; c.shadowBlur = mobileLite ? 13 : 26; c.lineCap = 'round';
    for (let i = 0; i < 2; i++) {
      const [w, h, x, y, r, arc] = v.slice(i * 6, i * 6 + 6), cx = 256 + (i ? 105 : -105) + x + lx, cy = 184 + y + ly;
      if (arc < 0.999) { c.globalAlpha = 1 - arc; pill(c, cx, cy, w, Math.max(6, h * blink), r); }
      if (arc > 0.001) { c.globalAlpha = arc; const rr = w * 0.95; c.lineWidth = w * 0.42; c.beginPath(); c.arc(cx, cy + rr * 0.5, rr, Math.PI * 1.2, Math.PI * 1.8); c.stroke(); }
    }
    if (v[12] > 0.001) { c.globalAlpha = v[12]; c.lineWidth = 12; c.beginPath(); c.arc(256 + lx * 0.7, 226 + ly * 0.7, 34, Math.PI * 0.2, Math.PI * 0.8); c.stroke(); }
    c.globalAlpha = 1;
    c.restore();
  }

  function buildHead(pivot, geos) {
    const core = new THREE.Group(); core.position.y = HD.b - 0.015; pivot.add(core);
    addMesh(toThreeGeo(geos.headShell), M.pearl, core, 'headShell');
    const fw = mobileLite ? 256 : 512, fh = mobileLite ? 192 : 384;
    const c = drawingCanvas(fw, fh);
    face.ctx = c.getContext('2d');
    face.tex = new THREE.CanvasTexture(c); face.tex.colorSpace = THREE.SRGBColorSpace; face.tex.anisotropy = mobileLite ? 2 : 4;
    addMesh(toThreeGeo(geos.bezel), M.black, core, 'bezel');
    M.glass.emissiveMap = face.tex;
    addMesh(toThreeGeo(geos.glass), M.glass, core, 'glass');
    drawFace(face.cur, 1, 0, 0);
    face.last = [...face.cur, 1, 0, 0];
    renderer.initTexture(face.tex);
    gl?.flush();
    const cupG = toThreeGeo(geos.earCup), collarGeo = toThreeGeo(geos.earCollar);
    const discGeo = toThreeGeo(geos.earDisc), ringGeo = toThreeGeo(geos.earRing);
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

  function buildTorso(pivot, workerData) {
    const { geos, patFacesFlat, patN0 } = workerData;
    const shell = addMesh(toThreeGeo(geos.torsoShell), M.pearl, pivot, 'torsoShell');
    addMesh(toThreeGeo(geos.collar), M.metal, pivot, 'collar');
    addMesh(toThreeGeo(geos.waistBand), M.metal, pivot, 'waistBand');

    if (!mobileLite && geos.torsoShell.sDir) {
      const faces = [];
      for (let i = 0; i < patFacesFlat.length; i += 3) faces.push(new V3(patFacesFlat[i], patFacesFlat[i + 1], patFacesFlat[i + 2]));
      const n0 = new V3(patN0[0], patN0[1], patN0[2]);
      const mat = M.pearl.clone();
      const seamCol = new THREE.Color(PROBO_CONFIG.colors.glow).lerp(new THREE.Color(PROBO_CONFIG.colors.halo), 0.42).multiplyScalar(PROBO_CONFIG.glow.seams);
      mat.onBeforeCompile = sh => {
        sh.uniforms.uFaces = { value: faces };
        sh.uniforms.uN0 = { value: n0 };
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
    }
    parts.seams = shell;

    addMesh(toThreeGeo(geos.emblemChevron), M.emblemMetal, pivot, 'emblemChevron');
    addMesh(toThreeGeo(geos.emblemRim), M.emblemRim, pivot, 'emblemRim');
    addMesh(toThreeGeo(geos.emblemFill), M.pearl, pivot, 'emblemFill');
  }

  function buildNeck(pivot, geos) {
    addMesh(toThreeGeo(geos.neck), M.black, pivot, 'neck').position.y = NECK_H / 2;
    addMesh(toThreeGeo(geos.neckCup), M.pearl, pivot, 'neckCup').position.y = -0.006;
    addMesh(toThreeGeo(geos.neckRing), M.metal, pivot).position.y = 0.022;
    jointDot(pivot, 0, 0.033, 0.151, geos.dotGeo);
  }

  function buildHand(side, wrist, armGeos) {
    const s = side === 'L' ? 1 : -1, hand = new THREE.Group(); hand.name = 'hand' + side; hand.scale.setScalar(1.55); wrist.add(hand);
    addMesh(toThreeGeo(armGeos.palm), M.pearl, hand, 'palm' + side).position.y = -0.047;
    const ringGeo = toThreeGeo(armGeos.fingerRing), Z = [0.0345, 0.0115, -0.0115, -0.0345], SC = [1, 1.08, 1, 0.86], LEN = [0.024, 0.02, 0.016];
    const fingers = [];
    let capIdx = 0;
    for (let k = 0; k < 4; k++) {
      const segs = []; let par = hand, prev = 0;
      for (let j = 0; j < 3; j++) {
        const g = new THREE.Group(); g.position.set(j ? 0 : -s * 0.002, j ? -prev : -0.086, j ? 0 : Z[k]); par.add(g);
        const len = LEN[j] * SC[k], r = 0.0122 - 0.0006 * j;
        addMesh(toThreeGeo(armGeos.fingerCaps[capIdx++]), M.pearl, g, j ? null : `finger${side}${k}`).position.y = -len / 2 - r * 0.2;
        if (!j) { const ring = addMesh(ringGeo, M.glow, g); ring.rotation.x = Math.PI / 2; ring.position.y = -0.004; }
        segs.push(g); par = g; prev = len + r * 0.6;
      }
      fingers.push(segs);
    }
    const thumb = []; let par = hand, prev = 0;
    for (let j = 0; j < 2; j++) {
      const g = new THREE.Group(); g.position.set(j ? 0 : -s * 0.011, j ? -prev : -0.03, j ? 0 : 0.05); par.add(g);
      const len = [0.019, 0.015][j], r = 0.0135 - 0.001 * j;
      addMesh(toThreeGeo(armGeos.thumbCaps[j]), M.pearl, g, j ? null : 'thumb' + side).position.y = -len / 2 - r * 0.2;
      thumb.push(g); par = g; prev = len + r * 0.6;
    }
    return { s, fingers, thumb };
  }

  function buildArm(side, torso, armGeos, dotGeoDesc) {
    const s = side === 'L' ? 1 : -1;
    const sh = joint('shoulder' + side, torso, s * TD.shX, TD.shY, 0);
    const BALL = 0.085;
    addMesh(toThreeGeo(armGeos.shoulderBall), M.black, sh, 'shoulderBall' + side);
    const cap = new THREE.Group(); cap.position.set(s * 0.018, 0.014, 0); sh.add(cap);
    cupOver(cap, 'pauldron' + side, armGeos.pauldronCup, armGeos.pauldronRing, 0.108, 0.6 * Math.PI);
    const d = new V3(s * 0.55, -0.36, 0.75).normalize().multiplyScalar(BALL); jointDot(sh, d.x, d.y, d.z, dotGeoDesc);
    addMesh(toThreeGeo(armGeos.upperArm), M.pearl, sh, 'upperArm' + side).position.y = -0.005;
    const hg = new THREE.Group(); hg.position.y = -0.2; sh.add(hg);
    hinge(hg, 'elbow' + side, 0.082, armGeos.elbowPuckA, armGeos.elbowRingA, armGeos.elbowPuckB, armGeos.elbowRingB, s, dotGeoDesc);
    const el = joint('elbow' + side, sh, 0, -0.2, 0);
    addMesh(toThreeGeo(armGeos.elbowCore), M.black, el, 'elbowCore' + side);
    addMesh(toThreeGeo(armGeos.forearm), M.pearl, el, 'forearm' + side).position.y = 0.02;
    addMesh(toThreeGeo(armGeos.cuff), M.metal, el, 'cuff' + side).position.y = -0.15;
    addMesh(toThreeGeo(armGeos.cuffRing), M.glow, el).position.y = -0.166;
    const wr = joint('wrist' + side, el, 0, -0.205, 0);
    addMesh(toThreeGeo(armGeos.wristBall), M.black, wr, 'wristBall' + side);
    addMesh(toThreeGeo(armGeos.wristRing), M.metal, wr).position.y = -0.012;
    hands[side] = buildHand(side, wr, armGeos);
  }

  function buildLeg(side, hips, legGeos, dotGeoDesc) {
    const s = side === 'L' ? 1 : -1, X = 0.165, SC = LEG_H / 0.61;
    const cup = new THREE.Group(); cup.position.set(s * X, 0, 0); cup.scale.setScalar(SC); hips.add(cup);
    cupOver(cup, 'hipCup' + side, legGeos.hipCup, legGeos.hipCupRing, 0.13, 0.62 * Math.PI);
    const hip = joint('hip' + side, hips, s * X, 0, 0); hip.scale.setScalar(SC);
    addMesh(toThreeGeo(legGeos.hipBall), M.black, hip, 'hipBall' + side);
    jointDot(hip, s * 0.02, -0.052, 0.104, dotGeoDesc);
    addMesh(toThreeGeo(legGeos.thigh), M.pearl, hip, 'thigh' + side).position.y = -0.055;
    const hg = new THREE.Group(); hg.position.y = -0.16; hip.add(hg);
    hinge(hg, 'knee' + side, 0.11, legGeos.kneePuckA, legGeos.kneeRingA, legGeos.kneePuckB, legGeos.kneeRingB, s, dotGeoDesc);
    const knee = joint('knee' + side, hip, 0, -0.16, 0);
    addMesh(toThreeGeo(legGeos.kneeCore), M.black, knee, 'kneeCore' + side);
    addMesh(toThreeGeo(legGeos.shin), M.pearl, knee, 'shin' + side).position.y = 0.025;
    const ankle = joint('ankle' + side, knee, 0, -0.065, 0);
    addMesh(toThreeGeo(legGeos.ankleRing), M.black, ankle, 'ankleRing' + side).position.y = -0.02;
    addMesh(toThreeGeo(legGeos.ankleGlow), M.glow, ankle).position.y = -0.012;
    addMesh(toThreeGeo(legGeos.ankleMetal), M.metal, ankle).position.y = -0.03;
    jointDot(ankle, 0, -0.022, 0.087, dotGeoDesc);
    const boot = new THREE.Group(); boot.position.y = -0.385; ankle.add(boot);
    addMesh(toThreeGeo(legGeos.boot), M.pearl, boot, 'boot' + side);
    addMesh(toThreeGeo(legGeos.bootCap), M.black, boot).position.y = 0.34;
    addMesh(toThreeGeo(legGeos.bootCollar), M.pearl, boot).position.y = 0.345;
    addMesh(toThreeGeo(legGeos.toe), M.pearl, boot, 'toe' + side);
    addMesh(toThreeGeo(legGeos.sole), M.black, boot, 'sole' + side);
    addMesh(toThreeGeo(legGeos.soleGlow), M.glow, boot);
  }

  async function buildRobot(workerData) {
    const { geos } = workerData;
    const root = joint('root', scene);
    const hips = joint('hips', root, 0, LEG_H, 0);
    const torso = joint('torso', hips);
    const neck = joint('neck', torso, 0, TORSO_H, 0);
    const head = joint('head', neck, 0, NECK_H, 0);
    buildHead(head, geos);
    buildNeck(neck, geos);
    await yieldToMain();
    if (isCancelled()) return root;
    buildTorso(torso, workerData);
    buildArm('L', torso, geos.armL, geos.dotGeo);
    buildArm('R', torso, geos.armR, geos.dotGeo);
    await yieldToMain();
    if (isCancelled()) return root;
    buildLeg('L', hips, geos.legL, geos.dotGeo);
    buildLeg('R', hips, geos.legR, geos.dotGeo);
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

  let robot = null, mirror = null, contactShadow = null, soleShadowL = null, soleShadowR = null;
  const robotNodes = [], mirrorNodes = [], syncPairs = [], mirrorMeshes = [];

  function setPose(nameOrPose, dur = PROBO_CONFIG.poseTime) {
    const isObj = typeof nameOrPose === 'object' && nameOrPose !== null;
    const p = isObj ? nameOrPose : poseLib[nameOrPose];
    if (!p) return;
    state.tw = { t: 0, from: copyPose(state.composed), to: targetFor(p) };
    state.pose = isObj ? (p.name || 'custom') : nameOrPose;
    state.poseStart = clock;
    state.poseDur = Math.max(0.06, dur);
    if (p.expression) setExpression(p.expression);
  }
  function setExpression(nameOrExpr) {
    const isObj = typeof nameOrExpr === 'object' && nameOrExpr !== null;
    const e = isObj ? nameOrExpr : exprLib[nameOrExpr];
    if (!e) return;
    face.from = face.cur.slice();
    face.to = flatExpr(e);
    face.t = 0;
    state.expression = isObj ? (e.name || 'custom') : nameOrExpr;
  }
  function resetPoseImmediate(nameOrPose, exprOverride) {
    const isObj = typeof nameOrPose === 'object' && nameOrPose !== null;
    const p = isObj ? nameOrPose : poseLib[nameOrPose];
    if (!p) return;
    const tgt = targetFor(p);
    state.tw = { t: 1, from: copyPose(tgt), to: copyPose(tgt) };
    state.composed = copyPose(tgt);
    state.pose = isObj ? (p.name || 'custom') : nameOrPose;
    state.poseStart = clock - 2.0;
    state.poseDur = 0.06;
    for (const k of Object.keys(springs)) delete springs[k];
    const ex = exprOverride || p.expression;
    const eObj = (typeof ex === 'object' && ex) ? ex : exprLib[ex];
    if (eObj) {
      face.cur = flatExpr(eObj);
      face.from = face.cur.slice();
      face.to = face.cur.slice();
      face.t = 1;
      state.expression = typeof ex === 'string' ? ex : 'custom';
    }
  }

  function poseLayer(name, ts, t, o, w) {
    const rm = REDUCED ? 0.25 : 1;
    switch (name) {
      case 'idle': {
        const ws = Math.sin(t * 2 * Math.PI / 5.5), th = 2.2 * ws * rm * w;
        const brIdle = Math.sin(t * 1.42) * rm * w;
        for (const s of ['L', 'R']) { o['hip' + s][2] += th; o['ankle' + s][2] -= th; }
        o.shiftX -= Math.sin(th * DEG) * 0.22;
        o.torso[2] -= th * 0.7; o.head[2] -= th * 0.4;
        o.shoulderL[2] += 1.0 * brIdle; o.shoulderR[2] -= 1.0 * brIdle;
        o.kneeL[0] += Math.max(0, ws) * 5 * rm * w; o.kneeR[0] += Math.max(0, -ws) * 5 * rm * w;
        o.wristL[2] += Math.sin(t * 1.1) * 4 * rm * w; o.wristR[2] += Math.sin(t * 1.1 + 1.3) * 4 * rm * w;
        o.elbowL[0] += Math.sin(t * 0.8) * 2.5 * rm * w; o.elbowR[0] += Math.sin(t * 0.8 + 1) * 2.5 * rm * w;
        break;
      }
      case 'wave': {
        // Lift arm clear of the head first, then run 1 Hz outward-first friendly waves
        const waveEnv = smooth(0.18, 0.42, ts);
        const phase = Math.max(0, ts - 0.2) * (Math.PI * 2);
        o.elbowL[2] -= Math.sin(phase) * 14 * rm * w * waveEnv;
        o.wristL[2] -= Math.sin(phase - 0.5) * 15 * rm * w * waveEnv;
        break;
      }
      case 'present': o.shoulderL[2] += Math.sin(t * 1.2) * 1.5 * rm * w; break;
      case 'thumbsUp': o.elbowL[0] += Math.sin(ts * 3) * 3 * rm * w; break;
      case 'think': o.head[2] += Math.sin(t * 1.3) * 2 * rm * w; break;
      case 'inspect':
      case 'listen':
      case 'analyze':
      case 'organize':
      case 'point':
      case 'pointLeft':
      case 'deploy': {
        const brCalm = Math.sin(t * 1.42) * rm * w;
        o.shoulderL[2] += 0.8 * brCalm;
        o.shoulderR[2] -= 0.8 * brCalm;
        o.wristL[2] += Math.sin(t * 1.05) * 1.6 * rm * w;
        o.wristR[2] += Math.sin(t * 1.05 + 1.1) * 1.6 * rm * w;
        break;
      }
    }
  }

  const SPRING_J = { elbowL: 'elbow', elbowR: 'elbow', wristL: 'wrist', wristR: 'wrist', head: 'head' }, springs = {};
  function applySprings(dt) {
    // A hidden warm-up render must not seed or advance the animation springs.
    if (dt === 0) return;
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
    if (!J.root) return;
    if (state.emote) {
      const elapsed = clock - state.emote.start;
      if (!state.emote.returning && elapsed >= state.emote.hold) {
        state.emote.returning = true;
        setPose('idle', 0.48);
        setExpression('neutral');
      }
      if (elapsed >= state.emote.hold + 0.48) state.emote = null;
    }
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
    work.head[1] += Math.sin(clock * 0.46) * 1.8 * rm;
    work.head[2] += Math.sin(clock * 0.35 + 1) * 1.1 * rm;

    // Smooth coordinated upper-body + neck + head follow
    const ty = follow.overrideYaw !== null ? follow.overrideYaw : follow.targetYaw;
    const tp = follow.overridePitch !== null ? follow.overridePitch : follow.targetPitch;
    const k = dt > 0 ? 1 - Math.exp(-dt * PROBO_CONFIG.follow.damping) : 1;
    follow.yaw += (ty - follow.yaw) * k;
    follow.pitch += (tp - follow.pitch) * k;
    work.torso[1] += follow.yaw * 0.22;
    work.torso[0] -= follow.pitch * 0.12;
    work.neck[1] += follow.yaw * 0.14;
    work.neck[0] -= follow.pitch * 0.08;
    work.head[1] += follow.yaw * 0.72;
    work.head[0] -= follow.pitch * 0.82;

    applySprings(dt);
    for (const j of JOINTS) J[j].rotation.set(work[j][0] * DEG, work[j][1] * DEG, work[j][2] * DEG);

    const fl = state.flight;
    J.root.position.set(work.shiftX, work.lift, 0);
    J.root.rotation.set(fl.pitch * DEG, fl.yaw * DEG, 0);
    J.root.scale.set(fl.scaleX, fl.scaleY, fl.scaleZ);

    const br = Math.sin(clock * 1.42) * rm;
    J.torso.scale.set(1 + 0.0045 * br, 1 + 0.010 * br, 1 + 0.0045 * br);
    applyCurls(hands.L, work.handL); applyCurls(hands.R, work.handR);

    const totalLift = Math.max(0, work.lift) + fl.airRatio * 0.5;
    if (contactShadow) {
      const shFade = clamp(1 - totalLift * 1.65, 0.08, 1);
      contactShadow.position.x = work.shiftX;
      contactShadow.material.opacity = 0.88 * shFade;
      contactShadow.scale.setScalar(clamp(1 - fl.airRatio * 0.45 + Math.max(0, work.lift) * 1.2, 0.45, 1.3));
      if (soleShadowL && soleShadowR) {
        const soleFade = clamp(1 - totalLift * 2.4, 0, 1);
        soleShadowL.position.x = work.shiftX + 0.165;
        soleShadowR.position.x = work.shiftX - 0.165;
        soleShadowL.material.opacity = 0.94 * soleFade;
        soleShadowR.material.opacity = 0.94 * soleFade;
      }
    }
    if (mirror) {
      mirror.visible = fl.airRatio < 0.08;
    }
  }

  function updateFace(dt) {
    if (!face.ctx) return;
    if (face.t < 1) {
      face.t = Math.min(1, face.t + (dt || 0.016) / PROBO_CONFIG.exprTime);
      const e = smooth(0, 1, face.t); for (let i = 0; i < face.cur.length; i++) face.cur[i] = face.from[i] + (face.to[i] - face.from[i]) * e;
    }
    if (clock > state.nextBlink) {
      state.blinkStart = clock;
      if (!state.doubleBlinkArmed && Math.random() < 0.18) {
        state.doubleBlinkArmed = true;
        state.nextBlink = clock + 0.22;
      } else {
        state.doubleBlinkArmed = false;
        state.nextBlink = clock + 3.4 + Math.random() * 3.0;
      }
    }
    const bp = (clock - state.blinkStart) / 0.155;
    let blink = 1;
    if (bp >= 0 && bp < 1) {
      const closeOpen = bp < 0.36
        ? Math.sin((bp / 0.36) * (Math.PI * 0.5))
        : Math.cos(((bp - 0.36) / 0.64) * (Math.PI * 0.5));
      blink = 1 - 0.93 * closeOpen;
    }
    if (!REDUCED && dt > 0) {
      const pointerIdle = (clock - state.lastPointerMoveClock) > 0.65 && follow.overrideYaw === null;
      if (pointerIdle && clock > state.nextSaccade) {
        state.saccadeTargetX = (Math.random() * 2 - 1) * 5.0;
        state.saccadeTargetY = (Math.random() * 2 - 1) * 3.4;
        state.nextSaccade = clock + 2.4 + Math.random() * 2.4;
      } else if (!pointerIdle) {
        state.saccadeTargetX = 0;
        state.saccadeTargetY = 0;
      }
      const sk = Math.min(1, dt * 14);
      state.saccadeX += (state.saccadeTargetX - state.saccadeX) * sk;
      state.saccadeY += (state.saccadeTargetY - state.saccadeY) * sk;
    } else if (REDUCED) {
      state.saccadeX = 0;
      state.saccadeY = 0;
    }
    const lx = clamp(follow.yaw / PROBO_CONFIG.follow.yaw, -1, 1) * 20 + state.saccadeX;
    const ly = clamp(-follow.pitch / PROBO_CONFIG.follow.pitch, -1, 1) * 12 + state.saccadeY;
    const sig = [...face.cur, blink, lx, ly];
    if (sig.some((v, i) => !(Math.abs(v - face.last[i]) < 0.02))) { drawFace(face.cur, blink, lx, ly); face.last = sig; face.tex.needsUpdate = true; }
  }

  const mirrorBounds = new THREE.Box3();
  function syncMirror() {
    if (!mirror || !mirror.visible) return;
    // Only Group transforms animate in updatePose; static Mesh local transforms never change.
    for (let i = 0; i < syncPairs.length; i++) {
      const [a, b] = syncPairs[i];
      b.position.copy(a.position);
      b.quaternion.copy(a.quaternion);
      b.scale.copy(a.scale);
    }
    mirror.position.set(robot.position.x, -robot.position.y, robot.position.z);
    mirror.quaternion.copy(robot.quaternion);
    mirror.scale.set(state.flight.scaleX, -state.flight.scaleY, state.flight.scaleZ);
  }
  function cullTransparentMirrorMeshes() {
    if (!mirror || !mirror.visible) return;
    // The mirror shader is exactly transparent below -0.14. Avoid submitting or
    // cloning mirror materials for meshes in that region (head, torso, arms).
    for (let i = 0; i < mirrorMeshes.length; i++) {
      const node = mirrorMeshes[i];
      if (!node.geometry.boundingBox) node.geometry.computeBoundingBox();
      const vis = mirrorBounds.copy(node.geometry.boundingBox).applyMatrix4(node.matrixWorld).max.y > -0.14;
      node.visible = vis;
      if (vis && !node.userData.mirrored) {
        node.material = mirrorMat(node.material);
        node.userData.mirrored = true;
      }
    }
  }
  // Three calls this after updating world matrices and before collecting draws.
  // Reuse that update instead of walking the reflected hierarchy twice.
  scene.onBeforeRender = cullTransparentMirrorMeshes;

  function step(dt) {
    clock += dt;
    updateCamera();
    updatePose(dt);
    updateDots();
    updateFace(dt);
    opts.onBeforeRenderStep?.(clock, dt);
    syncMirror();
    renderer.render(scene, camera);
    opts.onAfterRenderStep?.(state);
  }

  let last = performance.now();
  function syncLoop() {
    const run = ready && !destroyed && !opts.manualLoop && !state.paused && (!REDUCED || !!state.emote) && state.visible && state.docVisible;
    if (run === loopRunning) return;
    loopRunning = run;
    last = performance.now();
    renderer.setAnimationLoop(run ? animate : null);
  }
  function animate(now) {
    if (
      mobileLite &&
      state.pose === 'idle' &&
      state.tw.t >= 1 &&
      !state.emote &&
      state.flight.airRatio === 0 &&
      (clock - state.hopStart) > 0.7 &&
      (now - last) < 31
    ) {
      return;
    }
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
    last = now;
    if (!state.paused && (!REDUCED || state.emote) && state.visible && state.docVisible) {
      step(dt);
      syncLoop();
    }
  }

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    state.paused = true;
    workerTask.cancel();
    cleanupEnv?.();
    renderer.setAnimationLoop(null);
    canvas.removeEventListener('webglcontextlost', onWebglContextLost, false);
    ro?.disconnect();
    io?.disconnect();
    mqReduce.removeEventListener?.('change', onReduceChange);
    globalThis.document?.removeEventListener('visibilitychange', onVisChange);
    environmentTarget?.dispose();
    const geometries = new Set(), materials = new Set(allMats), textures = new Set();
    if (face.tex) textures.add(face.tex);
    scene.traverse(o => { if (o.geometry) geometries.add(o.geometry); if (o.material) materials.add(o.material); });
    materials.forEach(m => { for (const v of Object.values(m)) if (v?.isTexture) textures.add(v); m.dispose(); });
    geometries.forEach(g => g.dispose());
    textures.forEach(t => t.dispose());
    renderer.dispose();
    if (!opts.canvas && canvas.parentNode) {
      canvas.parentNode.removeChild(canvas);
    }
  }

  const api = {
    canvas,
    renderer,
    scene,
    camera,
    state,
    POSES,
    EXPR,
    poseLib,
    exprLib,
    materials: M,
    joints: J,
    parts,
    hands,
    get mirror() { return mirror; },
    mobileLite,
    setPose,
    setExpression,
    resetPoseImmediate,
    setPointerNormalized(nx, ny) {
      // nx, ny in [-1, 1] relative to stage/Probo
      const nextYaw = clamp(nx * PROBO_CONFIG.follow.yaw, -PROBO_CONFIG.follow.yaw, PROBO_CONFIG.follow.yaw);
      const nextPitch = clamp(ny * PROBO_CONFIG.follow.pitch, -PROBO_CONFIG.follow.pitch, PROBO_CONFIG.follow.pitch);
      if (Math.abs(nextYaw - follow.targetYaw) > 0.15 || Math.abs(nextPitch - follow.targetPitch) > 0.15) {
        state.lastPointerMoveClock = clock;
      }
      follow.targetYaw = nextYaw;
      follow.targetPitch = nextPitch;
    },
    glanceAt(yawDeg, pitchDeg, nod = false) {
      follow.overrideYaw = yawDeg === null ? null : clamp(yawDeg, -PROBO_CONFIG.follow.yaw, PROBO_CONFIG.follow.yaw);
      follow.overridePitch = pitchDeg === null ? null : clamp(pitchDeg, -PROBO_CONFIG.follow.pitch, PROBO_CONFIG.follow.pitch);
      if (nod) state.nodStart = clock;
    },
    triggerBlink() {
      state.blinkStart = clock;
      state.nextBlink = clock + 3.4 + Math.random() * 3.0;
    },
    triggerHop() {
      state.hopStart = clock;
      setExpression('happy');
    },
    triggerEmote() {
      if (state.emote || state.paused || !state.docVisible || !state.visible) return null;
      const choices = EMOTES.filter(name => name !== state.lastEmote);
      const name = choices[Math.floor(Math.random() * choices.length)];
      const hold = name === 'hop' ? 0.65 : 1.35;
      follow.overrideYaw = null;
      follow.overridePitch = null;
      state.lastEmote = name;
      state.emote = { name, start: clock, hold, returning: false };
      if (name === 'hop') { state.hopStart = clock; setExpression('happy'); }
      else setPose(name, 0.34);
      syncLoop();
      return name;
    },
    setFlight(patch) {
      Object.assign(state.flight, patch);
    },
    setCamera(camPatch, nextOverscan) {
      if (camPatch) Object.assign(CC, camPatch);
      if (nextOverscan !== undefined) opts.overscan = nextOverscan;
      camera.fov = CC.fov;
      resize();
    },
    setContainer(newHostEl, w, h) {
      if (destroyed) return;
      if (hostContainer && hostContainer !== newHostEl) {
        ro?.unobserve(hostContainer);
        io?.unobserve(hostContainer);
      }
      hostContainer = newHostEl || null;
      if (w !== undefined) opts.width = w;
      if (h !== undefined) opts.height = h;
      if (!opts.canvas && hostContainer && canvas.parentNode !== hostContainer) {
        hostContainer.appendChild(canvas);
      }
      if (hostContainer) {
        ro?.observe(hostContainer);
        io?.observe(hostContainer);
        const r = hostContainer.getBoundingClientRect();
        state.visible = r.bottom > -120 && r.top < (globalThis.innerHeight || 900) + 120;
      }
      resize();
      syncLoop();
    },
    setPaused(p) {
      state.paused = !!p;
      syncLoop();
    },
    setVisibility(visible, pageVisible) {
      state.visible = !!visible;
      state.docVisible = !!pageVisible;
      syncLoop();
    },
    setReducedMotion(reduced) {
      REDUCED = !!reduced;
      syncLoop();
    },
    resizeView(width, height, pixelRatio, mobile) {
      Object.assign(opts, { width, height, pixelRatio, mobile });
      resize();
    },
    renderOnce(dt = 0.016, settleSteps = 1) {
      if (destroyed) return;
      for (let i = 0; i < settleSteps - 1; i++) {
        clock += dt;
        updateCamera();
        updatePose(dt);
        updateDots();
        updateFace(dt);
        opts.onBeforeRenderStep?.(clock, dt);
      }
      step(dt);
    },
    resize,
    destroy,
  };

  if (isCancelled()) { destroy(); return api; }

  performance.mark('probo:env:start');
  const envOk = await buildEnvironment();
  performance.mark('probo:env:end');
  performance.measure('probo:env', 'probo:env:start', 'probo:env:end');
  if (isCancelled() || !envOk) { destroy(); return api; }

  const workerData = await workerTask.promise;
  if (isCancelled() || !workerData) { destroy(); return api; }

  performance.mark('probo:materials:start');
  await buildMaterials(workerData);
  performance.mark('probo:materials:end');
  performance.measure('probo:materials', 'probo:materials:start', 'probo:materials:end');

  await yieldToMain();
  if (isCancelled()) { destroy(); return api; }

  performance.mark('probo:geometry:start');
  robot = await buildRobot(workerData);
  if (isCancelled()) { destroy(); return api; }

  const useGroundShadows = !opts.posterCutout;
  const useMirror = !mobileLite && !opts.posterCutout && opts.mirror !== false;
  if (useMirror) {
    mirror = robot.clone(true);
    robot.traverse(o => robotNodes.push(o));
    mirror.traverse(o => {
      mirrorNodes.push(o);
      if (o.isMesh) {
        o.castShadow = o.receiveShadow = false;
        // Pre-assign mirror material and keep visible through compile/preupload so zero shader programs link at runtime.
        o.material = mirrorMat(o.material);
        o.userData.mirrored = true;
        o.visible = true;
        mirrorMeshes.push(o);
      }
    });
    for (let i = 1; i < robotNodes.length; i++) {
      if (!robotNodes[i].isMesh) syncPairs.push([robotNodes[i], mirrorNodes[i]]);
    }
    scene.add(mirror);
    updatePose(0);
    syncMirror();
    mirror.updateMatrixWorld(true);
    dots.forEach(d => { d.mmat = mirrorCache.get(d.mat); });

    await yieldToMain();
    if (isCancelled()) { destroy(); return api; }
  } else {
    updatePose(0);
  }

  if (useGroundShadows) {
    const { geos } = workerData;
    const sh = canvasTex(256, 256, radial([[0, 'rgba(0,0,0,0.88)'], [0.42, 'rgba(0,0,0,0.52)'], [0.75, 'rgba(0,0,0,0.18)'], [1, 'rgba(0,0,0,0)']]));
    renderer.initTexture(sh);
    contactShadow = new THREE.Mesh(toThreeGeo(geos.contactShadow), new THREE.MeshBasicMaterial({ map: sh, transparent: true, depthWrite: false, opacity: 0.88 }));
    contactShadow.rotation.x = -Math.PI / 2; contactShadow.position.set(0, 0.002, 0.04); contactShadow.renderOrder = 2; scene.add(contactShadow);

    const soleTex = canvasTex(128, 128, radial([[0, 'rgba(0,0,0,0.96)'], [0.55, 'rgba(0,0,0,0.78)'], [0.82, 'rgba(0,0,0,0.28)'], [1, 'rgba(0,0,0,0)']]));
    renderer.initTexture(soleTex);
    gl?.flush();
    const soleGeo = toThreeGeo(geos.soleShadow);
    soleShadowL = new THREE.Mesh(soleGeo, new THREE.MeshBasicMaterial({ map: soleTex, transparent: true, depthWrite: false, opacity: 0.94 }));
    soleShadowL.rotation.x = -Math.PI / 2; soleShadowL.position.set(0.165, 0.004, 0.045); soleShadowL.renderOrder = 3; scene.add(soleShadowL);
    soleShadowR = new THREE.Mesh(soleGeo, soleShadowL.material);
    soleShadowR.rotation.x = -Math.PI / 2; soleShadowR.position.set(-0.165, 0.004, 0.045); soleShadowR.renderOrder = 3; scene.add(soleShadowR);
  }

  const key = new THREE.DirectionalLight(0xfffaf4, 2.35);
  key.position.set(2.8, 4.6, 3.4); key.target.position.set(0, 1, 0);
  const rim = new THREE.DirectionalLight(0xdccbff, 1.62); rim.position.set(-3.2, 3.0, -3.6);
  const kicker = new THREE.DirectionalLight(0xb9a6ff, 0.82); kicker.position.set(3.2, 1.8, -3.0);
  const fill = new THREE.DirectionalLight(0xb9a6ff, 0.38); fill.position.set(0, -2.4, 1.8);
  const hemi = new THREE.HemisphereLight(0xf6f3ff, 0x0b0914, 0.30);
  scene.add(key, key.target, rim, kicker, fill, hemi);
  performance.mark('probo:geometry:end');
  performance.measure('probo:geometry', 'probo:geometry:start', 'probo:geometry:end');

  await yieldToMain();
  if (isCancelled()) { destroy(); return api; }

  // Compile visible robot and reflected material variants, then pre-upload VAOs/VBOs/IBOs once shaders finish.
  performance.mark('probo:compile:start');
  const allSceneMeshes = [];
  const uniqueMatMeshes = [];
  const warmMeshes = [];
  const uniqueGeos = [];
  const seenProgKeys = new Set();
  const seenMats = new Set();
  const seenGeos = new Set();
  const seenPairs = new Set();
  scene.traverse(o => {
    if (!o.isMesh) return;
    allSceneMeshes.push(o);
    if (o.geometry && !seenGeos.has(o.geometry)) {
      seenGeos.add(o.geometry);
      uniqueGeos.push(o.geometry);
    }
    if (o.visible && o.material) {
      const progKey = `${o.material.type}:${!!o.material.map}:${o.material.side}:${o.material.customProgramCacheKey()}`;
      if (!seenProgKeys.has(progKey)) {
        seenProgKeys.add(progKey);
        uniqueMatMeshes.push(o);
      }
      const pairKey = `${o.geometry.id}:${progKey}`;
      if (!seenPairs.has(pairKey) || !seenMats.has(o.material)) {
        seenPairs.add(pairKey);
        seenMats.add(o.material);
        warmMeshes.push(o);
      }
    }
  });
  robot.visible = false;
  if (mirror) mirror.visible = false;
  const scenePrograms = await queueCompileMeshes(uniqueMatMeshes, camera, scene);
  robot.visible = true;
  if (mirror) mirror.visible = true;
  if (isCancelled()) { destroy(); return api; }

  await waitForProgramsCooperative(scenePrograms, true, opts.onIdlePoll);
  if (isCancelled()) { destroy(); return api; }

  await yieldToMain();
  if (isCancelled()) { destroy(); return api; }

  await preuploadSceneMeshesCooperative(allSceneMeshes, warmMeshes, uniqueGeos);
  if (isCancelled()) { destroy(); return api; }

  if (mirror) {
    mirror.visible = true;
    mirror.updateMatrixWorld(true);
    cullTransparentMirrorMeshes();
    mirror.visible = state.flight.airRatio < 0.08;
  }

  performance.mark('probo:compile:end');
  performance.measure('probo:compile', 'probo:compile:start', 'probo:compile:end');

  await yieldToMain();
  if (isCancelled()) { destroy(); return api; }

  performance.mark('probo:first-submit:start');
  step(0);
  performance.mark('probo:first-submit');
  performance.measure('probo:first-submit', 'probo:first-submit:start', 'probo:first-submit');
  ready = true;
  state.paused = !!opts.startPaused;
  syncLoop();

  await yieldToMain();
  if (isCancelled()) { destroy(); return api; }

  return api;
}
