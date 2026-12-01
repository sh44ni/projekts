import * as THREE from './three-probo-scenes.js';
import { mountProbo, PROBO_CONFIG } from './probo.js';
import { acquireProboWorkerTask, acquireSharedProboWorkerData } from './probo-worker.js';
import {
  VARIANT_DIMENSIONS,
  SCENE_KEYS,
  normalizeVariant,
  normalizeSceneKey,
} from './probo-cameo-meta.js';

export { VARIANT_DIMENSIONS, SCENE_KEYS, normalizeVariant, normalizeSceneKey };

/* =========================================================================
   PROBO DIRECTED 3D SCENES — Pose Library, Studio Props & Singleton Engine
   ========================================================================= */

const DEG = Math.PI / 180;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smooth = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};
const easeOutCubic = t => 1 - Math.pow(1 - clamp(t, 0, 1), 3);

const IDLE_ARMS = {
  shoulderL: [3, 0, 8],
  shoulderR: [3, 0, -8],
  elbowL: [-14, 0, 0],
  elbowR: [-14, 0, 0],
  wristL: [0, -8, 0],
  wristR: [0, 8, 0],
  hipL: [0, 0, 1],
  hipR: [0, 0, -1],
};

const eye = (w, h, x = 0, y = 0, r = 0, arc = 0) => ({ w, h, x, y, r, arc });

/* -------------------------------------------------------------------------
   1. Canonical Expressions & Reusable Action Poses (Never mutates POSES)
   ------------------------------------------------------------------------- */
export const SCENE_EXPRESSIONS = {
  neutral:   { L: eye(50, 104), R: eye(50, 104), smile: 0 },
  blink:     { L: eye(52, 8, 0, 2), R: eye(52, 8, 0, 2), smile: 0.15 },
  happy:     { L: eye(52, 96, 0, -8, 0, 1), R: eye(52, 96, 0, -8, 0, 1), smile: 1 },
  curious:   { L: eye(56, 120, -4, -6), R: eye(62, 130, 4, -10, -8), smile: 0.15 },
  inspect:   { L: eye(50, 96, -8, -6, 3, 0), R: eye(60, 124, -6, -10, -6, 0), smile: 0.12 },
  focused:   { L: eye(54, 88, 0, -4, 3, 0), R: eye(54, 88, 0, -4, -3, 0), smile: 0.25 },
  thinking:  { L: eye(46, 68, 16, -24), R: eye(52, 102, 16, -24), smile: 0.08 },
  analyze:   { L: eye(52, 88, 8, -6, 2, 0), R: eye(54, 98, 8, -6, -3, 0), smile: 0.32 },
  listen:    { L: eye(54, 112, -2, -6, 0, 0), R: eye(54, 112, 2, -6, 0, 0), smile: 0.58 },
  proud:     { L: eye(52, 94, 0, -8, 0, 0.88), R: eye(52, 94, 0, -8, 0, 0.88), smile: 0.88 },
  celebrate: { L: eye(54, 100, 0, -10, 0, 1), R: eye(54, 100, 0, -10, 0, 1), smile: 1 },
};

const GRIP_LENS   = [0.68, 0.76, 0.82, 0.86, 0.58];
const GRIP_BOARD  = [0.62, 0.68, 0.74, 0.78, 0.42];
const GRIP_STYLUS = [0.64, 0.72, 0.84, 0.88, 0.60];
const TYPE_HAND   = [0.40, 0.34, 0.44, 0.52, 0.28];

export const ACTION_POSES = {
  idle: {
    expression: 'neutral',
    hands: ['relaxed', 'relaxed'],
    joints: { ...IDLE_ARMS },
  },
  blink: {
    expression: 'blink',
    hands: ['relaxed', 'relaxed'],
    joints: { ...IDLE_ARMS, head: [2, 0, 0] },
  },
  inspect: {
    expression: 'inspect',
    shiftX: 0.22,
    hands: ['relaxed', GRIP_LENS],
    joints: {
      ...IDLE_ARMS,
      torso: [4, -14, 2],
      neck: [2, -4, 1],
      head: [2, -14, 4],
      shoulderL: [6, 0, 11],
      elbowL: [-20, 0, 0],
      shoulderR: [-36, 8, -50],
      elbowR: [-36, 0, -22],
      wristR: [-6, -8, 18],
      hipL: [-3, 0, 2],
      hipR: [2, 0, -1],
      kneeL: [6, 0, 0],
    },
  },
  think: {
    expression: 'thinking',
    shiftX: -0.20,
    hands: ['open', 'point'],
    joints: {
      ...IDLE_ARMS,
      torso: [4, 10, -2],
      head: [-4, 13, -6],
      shoulderL: [-28, 10, 28],
      elbowL: [-50, 0, 12],
      wristL: [-8, 56, -4],
      shoulderR: [-40, 0, -8],
      elbowR: [-84, 0, 16],
      wristR: [-14, 24, 6],
    },
  },
  point: {
    expression: 'focused',
    shiftX: -0.22,
    hands: ['point', 'relaxed'],
    joints: {
      ...IDLE_ARMS,
      torso: [3, 12, -2],
      head: [2, 16, -4],
      shoulderL: [-36, 12, 42],
      elbowL: [-30, 0, 14],
      wristL: [-6, 78, -6],
      shoulderR: [5, 0, -10],
      elbowR: [-18, 0, 0],
    },
  },
  type: {
    expression: 'focused',
    lift: -0.03,
    shiftX: 0.22,
    hands: [TYPE_HAND, TYPE_HAND],
    joints: {
      ...IDLE_ARMS,
      torso: [10, -16, 0],
      neck: [3, -4, 0],
      head: [9, -10, 0],
      shoulderL: [-54, -26, -38],
      shoulderR: [-46, 12, -20],
      elbowL: [-32, 0, -18],
      elbowR: [-40, 0, -8],
      wristL: [-4, -84, 8],
      wristR: [-4, 84, -8],
      hipL: [-10, 0, 1.5],
      hipR: [-10, 0, -1.5],
      kneeL: [20, 0, 0],
      kneeR: [20, 0, 0],
      ankleL: [-10, 0, 0],
      ankleR: [-10, 0, 0],
    },
  },
  organize: {
    expression: 'focused',
    shiftX: -0.22,
    hands: ['open', 'relaxed'],
    joints: {
      ...IDLE_ARMS,
      torso: [4, 13, -2],
      head: [2, 15, -4],
      shoulderL: [-42, 14, 34],
      elbowL: [-50, 0, 14],
      wristL: [-8, 68, -6],
      shoulderR: [-22, -8, -16],
      elbowR: [-42, 0, -8],
      wristR: [-6, -40, 4],
    },
  },
  deploy: {
    expression: 'proud',
    shiftX: 0.20,
    hands: ['relaxed', 'open'],
    joints: {
      ...IDLE_ARMS,
      torso: [3, -12, 1],
      head: [1, -12, 3],
      shoulderL: [4, 0, 10],
      elbowL: [-18, 0, 0],
      shoulderR: [-36, 12, -28],
      elbowR: [-52, 0, -10],
      wristR: [-6, -58, 8],
    },
  },
  celebrate: {
    expression: 'celebrate',
    lift: 0.015,
    shiftX: 0,
    hands: ['open', 'open'],
    joints: {
      ...IDLE_ARMS,
      torso: [-3, 0, 0],
      head: [-5, 0, 0],
      shoulderL: [-28, 0, 56],
      shoulderR: [-28, 0, -56],
      elbowL: [-52, 0, 18],
      elbowR: [-52, 0, -18],
      wristL: [0, 68, 0],
      wristR: [0, -68, 0],
    },
  },
  analyze: {
    expression: 'analyze',
    shiftX: -0.22,
    hands: ['point', 'relaxed'],
    joints: {
      ...IDLE_ARMS,
      torso: [3, 13, -2],
      head: [2, 16, -4],
      shoulderL: [-38, 12, 34],
      elbowL: [-48, 0, 12],
      wristL: [-6, 58, -8],
      shoulderR: [-18, 0, -12],
      elbowR: [-36, 0, 4],
    },
  },
  listen: {
    expression: 'listen',
    shiftX: 0.04,
    hands: [GRIP_BOARD, GRIP_STYLUS],
    joints: {
      ...IDLE_ARMS,
      torso: [2, -4, -1],
      head: [2, 4, -3],
      shoulderL: [-26, 8, 24],
      elbowL: [-54, 0, 10],
      wristL: [6, -12, -8],
      shoulderR: [-30, 6, -24],
      elbowR: [-52, 0, -6],
      wristR: [-8, -22, 10],
    },
  },
};

const SUPPLEMENTAL_POSES = {
  pointLeft: {
    expression: 'focused',
    shiftX: 0.21,
    hands: ['relaxed', 'open'],
    joints: {
      ...IDLE_ARMS,
      torso: [4, -13, 2],
      head: [2, -16, 4],
      shoulderL: [5, 0, 10],
      elbowL: [-18, 0, 0],
      shoulderR: [-38, 12, -38],
      elbowR: [-36, 0, -14],
      wristR: [-6, -74, 6],
    },
  },
  inspectSweep: {
    expression: 'curious',
    shiftX: 0.22,
    hands: ['relaxed', GRIP_LENS],
    joints: {
      ...IDLE_ARMS,
      torso: [6, -18, 3],
      head: [-2, -18, 5],
      shoulderL: [8, 0, 12],
      elbowL: [-22, 0, 0],
      shoulderR: [-44, 10, -54],
      elbowR: [-34, 0, -24],
      wristR: [-10, -12, 18],
    },
  },
  organizeReach: {
    expression: 'curious',
    shiftX: -0.22,
    hands: ['point', 'relaxed'],
    joints: {
      ...IDLE_ARMS,
      torso: [6, 17, -3],
      head: [3, 19, -5],
      shoulderL: [-52, 18, 46],
      elbowL: [-34, 0, 16],
      wristL: [-10, 76, -8],
      shoulderR: [-18, -6, -14],
      elbowR: [-38, 0, -6],
    },
  },
  deployPress: {
    expression: 'focused',
    lift: -0.02,
    shiftX: 0.18,
    hands: ['relaxed', 'point'],
    joints: {
      ...IDLE_ARMS,
      torso: [10, -16, 3],
      head: [10, -18, 4],
      shoulderL: [8, 0, 12],
      elbowL: [-22, 0, 0],
      shoulderR: [-44, 14, -34],
      elbowR: [-26, 0, -8],
      wristR: [8, 78, -10],
      hipL: [-6, 0, 2],
      hipR: [-8, 0, -2],
      kneeL: [12, 0, 0],
      kneeR: [16, 0, 0],
      ankleL: [-6, 0, 0],
      ankleR: [-8, 0, 0],
    },
  },
  deploySuccess: {
    expression: 'celebrate',
    lift: 0.012,
    shiftX: 0.20,
    hands: ['relaxed', 'fist'],
    joints: {
      ...IDLE_ARMS,
      torso: [-2, -8, 1],
      head: [-3, -8, 2],
      shoulderL: [-8, 0, 16],
      elbowL: [-28, 0, 4],
      shoulderR: [-44, 8, -34],
      elbowR: [-86, 0, -12],
      wristR: [0, 18, 0],
    },
  },
  analyzeAdjust: {
    expression: 'focused',
    shiftX: -0.22,
    hands: ['point', 'relaxed'],
    joints: {
      ...IDLE_ARMS,
      torso: [6, 16, -2],
      head: [5, 18, -4],
      shoulderL: [-30, 14, 38],
      elbowL: [-34, 0, 10],
      wristL: [4, 66, -8],
      shoulderR: [-16, 0, -12],
      elbowR: [-32, 0, 4],
    },
  },
  contactInspect: {
    expression: 'curious',
    shiftX: 0.06,
    hands: [GRIP_BOARD, GRIP_STYLUS],
    joints: {
      ...IDLE_ARMS,
      torso: [3, -10, 1],
      head: [1, -13, 4],
      shoulderL: [-26, 8, 24],
      elbowL: [-54, 0, 10],
      wristL: [6, -12, -8],
      shoulderR: [-36, 12, -26],
      elbowR: [-50, 0, -8],
      wristR: [-10, -34, 8],
    },
  },
  contactCelebrate: {
    expression: 'celebrate',
    lift: 0.012,
    shiftX: 0.04,
    hands: [GRIP_BOARD, GRIP_STYLUS],
    joints: {
      ...IDLE_ARMS,
      torso: [-2, -4, 0],
      head: [-4, 2, -2],
      shoulderL: [-26, 8, 26],
      elbowL: [-54, 0, 12],
      wristL: [6, -10, -8],
      shoulderR: [-44, 6, -40],
      elbowR: [-72, 0, -14],
      wristR: [-6, -24, 6],
    },
  },
};

export const ALL_SCENE_POSES = {
  ...ACTION_POSES,
  ...SUPPLEMENTAL_POSES,
};

/* -------------------------------------------------------------------------
   2. Camera Presets, Variant Dimensions & Canonical Scene Registry
   ------------------------------------------------------------------------- */
export const CAMERA_PRESETS = {
  process: {
    fov: 26,
    theta: -6,
    phi: -3.2,
    targetX: 0,
    targetY: 0.95,
    targetZ: 0,
    frameHalfHeight: 1.13,
    frameHalfWidth: 1.23,
  },
  service: {
    fov: 26,
    theta: -7,
    phi: -3.0,
    targetX: 0,
    targetY: 0.95,
    targetZ: 0,
    frameHalfHeight: 1.13,
    frameHalfWidth: 1.25,
  },
  contact: {
    fov: 26,
    theta: -8,
    phi: -2.8,
    targetX: 0,
    targetY: 0.95,
    targetZ: 0,
    frameHalfHeight: 1.13,
    frameHalfWidth: 1.08,
  },
};

export const ALL_BAKE_SCENES = [
  ...SCENE_KEYS.process.map(sceneKey => ({
    variant: 'process',
    sceneKey,
    filename: `process-${sceneKey}.webp`,
    width: 1000,
    height: 800,
  })),
  ...SCENE_KEYS.service.map(sceneKey => ({
    variant: 'service',
    sceneKey,
    filename: `service-${sceneKey}.webp`,
    width: 1040,
    height: 780,
  })),
  ...SCENE_KEYS.contact.map(sceneKey => ({
    variant: 'contact',
    sceneKey,
    filename: `contact-${sceneKey}.webp`,
    width: 840,
    height: 840,
  })),
];

/* -------------------------------------------------------------------------
   3. Geometry & Studio Prop Helpers
   ------------------------------------------------------------------------- */
function roundedBoxGeo(w, h, d, r = 0.016) {
  const rr = Math.min(r, w * 0.45, h * 0.45);
  const hw = w / 2;
  const hh = h / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-hw + rr, -hh);
  shape.lineTo(hw - rr, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + rr);
  shape.lineTo(hw, hh - rr);
  shape.quadraticCurveTo(hw, hh, hw - rr, hh);
  shape.lineTo(-hw + rr, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - rr);
  shape.lineTo(-hw, -hh + rr);
  shape.quadraticCurveTo(-hw, -hh, -hw + rr, -hh);

  const bevel = Math.min(0.0035, d * 0.25, rr * 0.35);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.002, d - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 6,
  });
  geo.center();
  return geo;
}

function tubeBetween(points, radius = 0.006, tubularSegments = 20) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  return new THREE.TubeGeometry(curve, tubularSegments, radius, 8, false);
}

const COL_DIM        = new THREE.Color(0x524a6e);
const COL_VIOLET     = new THREE.Color(0xa78bfa);
const COL_DEEP_VIO   = new THREE.Color(0x8b5cf6);
const COL_CORE       = new THREE.Color(0xefe6ff);
const COL_EMERALD    = new THREE.Color(0x34d399);

function makeGlowMat(hex = 0xa78bfa) {
  return new THREE.MeshBasicMaterial({ color: hex });
}

/* -------------------------------------------------------------------------
   4. Coherent Studio Prop Builder (`buildSceneProps`)
   ------------------------------------------------------------------------- */
export function buildSceneProps(instance) {
  if (!instance?.scene) return null;
  if (instance._proboSceneProps) return instance._proboSceneProps;

  const M = instance.materials || {};
  const pearl = M.pearl || new THREE.MeshStandardMaterial({ color: 0xeceaf0, roughness: 0.24 });
  const metal = M.metal || new THREE.MeshStandardMaterial({ color: 0xa39bbb, metalness: 0.82, roughness: 0.3 });
  const metalLight = M.metalLight || new THREE.MeshStandardMaterial({ color: 0xc9c2dc, metalness: 0.58, roughness: 0.26 });
  const black = M.black || new THREE.MeshStandardMaterial({ color: 0x08080b, roughness: 0.22 });

  const darkGlass = new THREE.MeshPhysicalMaterial({
    color: 0x090810,
    roughness: 0.36,
    metalness: 0.08,
    clearcoat: 0.18,
    clearcoatRoughness: 0.34,
  });
  const glowCore = makeGlowMat(0xefe6ff);
  const glowViolet = makeGlowMat(0xa78bfa);
  const glowDeep = makeGlowMat(0x8b5cf6);
  const glowEmerald = makeGlowMat(0x34d399);
  const glowMuted = makeGlowMat(0x4a4363);
  const wireDim = new THREE.MeshBasicMaterial({
    color: 0x5d5578,
    wireframe: true,
    transparent: true,
    opacity: 0.44,
  });
  const lensGlassMat = new THREE.MeshBasicMaterial({
    color: 0xc8b8ff,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
  });
  const scannerConeMat = new THREE.MeshBasicMaterial({
    color: 0xb9a6ff,
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const stagePropsRoot = new THREE.Group();
  stagePropsRoot.name = 'stagePropsRoot';
  instance.scene.add(stagePropsRoot);

  /* --- A. HANDHELD PROPS (Attached to Probo's Wrists) --- */
  const wristR = instance.joints?.wristR || instance.scene.getObjectByName('wristR');
  const wristL = instance.joints?.wristL || instance.scene.getObjectByName('wristL');

  // 1) Magnifying Glass on wristR (`discover` + `search-engine-optimization`)
  // Note: In `inspect` pose, wristR has total arm rotX ≈ -90°, so +Z_local = World UP (+Y),
  // -X_local = Viewer LEFT (-X), and -Y_local = Toward Camera (+Z).
  const magnifierProp = new THREE.Group();
  magnifierProp.name = 'magnifierProp';
  magnifierProp.visible = false;
  magnifierProp.position.set(-0.035, -0.105, 0.030);
  magnifierProp.rotation.set(0.06, 0.10, 0.48);
  magnifierProp.scale.setScalar(1.25);
  {
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.017, 0.175, 18), black);
    handle.rotation.x = Math.PI / 2;
    handle.position.set(0, 0, 0.036);
    magnifierProp.add(handle);

    const handleSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.055, 18), metalLight);
    handleSleeve.rotation.x = Math.PI / 2;
    handleSleeve.position.set(0, 0, 0.095);
    magnifierProp.add(handleSleeve);

    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.019, 0.0045, 10, 24), glowCore);
    collar.position.set(0, 0, 0.124);
    magnifierProp.add(collar);

    // Lens head at top of handle (+Z_local = World UP), circular face normal ~26° off camera
    const lensHead = new THREE.Group();
    lensHead.position.set(0, 0, 0.238);
    lensHead.rotation.set(Math.PI / 2 - 0.10, 0, -0.44);
    magnifierProp.add(lensHead);

    const rimMesh = new THREE.Mesh(new THREE.TorusGeometry(0.108, 0.0155, 18, 48), metalLight);
    lensHead.add(rimMesh);

    const innerRingMat = makeGlowMat(0xefe6ff);
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.092, 0.005, 12, 42), innerRingMat);
    lensHead.add(innerRing);

    const glassGeo = new THREE.SphereGeometry(0.091, 24, 16);
    glassGeo.scale(1, 1, 0.18);
    const glassMat = new THREE.MeshBasicMaterial({
      color: 0xb794f4,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    });
    lensHead.add(new THREE.Mesh(glassGeo, glassMat));

    // Soft scan beam projecting toward the board (-X / back of lens)
    const coneGeo = new THREE.CylinderGeometry(0.088, 0.155, 0.22, 24, 1, true);
    coneGeo.rotateZ(Math.PI / 2);
    coneGeo.translate(-0.12, 0, -0.04);
    const coneMesh = new THREE.Mesh(coneGeo, scannerConeMat);
    lensHead.add(coneMesh);
    magnifierProp.userData = { innerRingMat, coneMesh };
  }
  wristR?.add(magnifierProp);

  // 2) 3D Clipboard / Project Checklist on wristL (`contact:*`)
  // Positioned forward (`y = -0.198`) and outward (`x = 0.095`) in `wristL` space so the palm &
  // curved fingers cradle `rimBack` cleanly from behind without ever piercing the front board.
  const clipboardMat = new THREE.MeshPhysicalMaterial({
    color: 0x090812,
    roughness: 0.46,
    metalness: 0.06,
    clearcoat: 0.14,
    clearcoatRoughness: 0.42,
    envMapIntensity: 0.28,
  });
  const clipboardProp = new THREE.Group();
  clipboardProp.name = 'clipboardProp';
  clipboardProp.visible = false;
  clipboardProp.position.set(0.118, -0.224, 0.068);
  clipboardProp.rotation.set(1.36, -0.16, -0.10);
  clipboardProp.scale.setScalar(1.26);
  const checklistRows = [];
  {
    const board = new THREE.Mesh(roundedBoxGeo(0.225, 0.295, 0.015, 0.024), clipboardMat);
    clipboardProp.add(board);

    const rimBack = new THREE.Mesh(roundedBoxGeo(0.242, 0.312, 0.010, 0.027), metalLight);
    rimBack.position.z = -0.007;
    clipboardProp.add(rimBack);

    const clip = new THREE.Mesh(roundedBoxGeo(0.098, 0.032, 0.020, 0.010), pearl);
    clip.position.set(0, 0.138, 0.012);
    clipboardProp.add(clip);

    for (let i = 0; i < 3; i++) {
      const y = 0.056 - i * 0.068;
      const dotMat = makeGlowMat(0x6d5fa0);
      const barMat = makeGlowMat(0x6d5fa0);
      const dot = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.012, 16), dotMat);
      dot.rotation.x = Math.PI / 2;
      dot.position.set(-0.070, y, 0.012);
      const bar = new THREE.Mesh(roundedBoxGeo(0.116, 0.022, 0.010, 0.008), barMat);
      bar.position.set(0.018, y, 0.012);
      clipboardProp.add(dot, bar);
      checklistRows.push({ dotMat, barMat, bar });
    }
  }
  wristL?.add(clipboardProp);

  // 3) Precision Stylus on wristR (`contact:*`) — dark obsidian barrel seated inside thumb-index grip
  const stylusProp = new THREE.Group();
  stylusProp.name = 'stylusProp';
  stylusProp.visible = false;
  stylusProp.position.set(0.024, -0.118, 0.044);
  stylusProp.rotation.set(0.20, 0.16, -0.22);
  stylusProp.scale.setScalar(1.24);
  {
    const bodyGeo = new THREE.CylinderGeometry(0.0078, 0.0078, 0.165, 14);
    bodyGeo.rotateX(Math.PI / 2);
    const body = new THREE.Mesh(bodyGeo, black);
    body.position.z = 0.028;
    stylusProp.add(body);

    const gripGeo = new THREE.CylinderGeometry(0.0092, 0.0092, 0.048, 14);
    gripGeo.rotateX(Math.PI / 2);
    const grip = new THREE.Mesh(gripGeo, metalLight);
    grip.position.z = 0.066;
    stylusProp.add(grip);

    const nibGeo = new THREE.ConeGeometry(0.0082, 0.026, 14);
    nibGeo.rotateX(Math.PI / 2);
    const nib = new THREE.Mesh(nibGeo, glowCore);
    nib.position.z = 0.122;
    stylusProp.add(nib);
  }
  wristR?.add(stylusProp);

  /* --- B. WORLD / STAGE PROPS (`stagePropsRoot`) --- */
  const groups = {};
  const addSceneGroup = (id, pos, rotYDeg = 0, baseScale = 1) => {
    const g = new THREE.Group();
    g.name = `scene_${id}`;
    g.position.set(...pos);
    g.rotation.y = rotYDeg * DEG;
    if (baseScale !== 1) g.scale.setScalar(baseScale);
    g.visible = false;
    stagePropsRoot.add(g);
    groups[id] = g;
    return g;
  };

  const makeBoardFrame = (parent, w, h, trimMat = metal) => {
    const panel = new THREE.Mesh(roundedBoxGeo(w, h, 0.016, 0.026), darkGlass);
    const backing = new THREE.Mesh(roundedBoxGeo(w + 0.022, h + 0.022, 0.01, 0.03), trimMat);
    backing.position.z = -0.008;
    const headerBar = new THREE.Mesh(roundedBoxGeo(w - 0.06, 0.013, 0.006, 0.005), metalLight);
    headerBar.position.set(0, h / 2 - 0.032, 0.011);
    parent.add(backing, panel, headerBar);
    return panel;
  };

  const sceneFactories = {
    /* 1. PROCESS: DISCOVER — Angled 3D Workflow Blueprint (-0.82, 1.14, 0.18) */
    'process:discover': () => {
      const g = addSceneGroup('process:discover', [-0.82, 1.14, 0.18], 22, 1.16);
      makeBoardFrame(g, 0.54, 0.40);
      const coords = [
        [-0.18, 0.05, 0.018],
        [-0.04, 0.10, 0.022],
        [-0.04, -0.08, 0.022],
        [0.10, 0.02, 0.024],
        [0.20, 0.02, 0.026],
      ];
      const links = [
        [coords[0], coords[1]],
        [coords[0], coords[2]],
        [coords[1], coords[3]],
        [coords[2], coords[3]],
        [coords[3], coords[4]],
      ];
      const linkMats = links.map(([a, b]) => {
        const mat = makeGlowMat(0x524a6e);
        const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.018];
        g.add(new THREE.Mesh(tubeBetween([a, mid, b], 0.0052, 12), mat));
        return mat;
      });
      const nodeMats = coords.map((pos, idx) => {
        const puck = new THREE.Group();
        puck.position.set(...pos);
        const base = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.034, 0.016, 20), idx === 4 ? metalLight : pearl);
        base.rotation.x = Math.PI / 2;
        const capMat = makeGlowMat(0x524a6e);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, 0.020, 20), capMat);
        cap.rotation.x = Math.PI / 2;
        puck.add(base, cap);
        g.add(puck);
        return { puck, capMat };
      });
      g.userData.update = (p, clk) => {
        g.position.y = 1.14 + Math.sin(clk * 1.5) * 0.012;
        nodeMats.forEach((n, i) => {
          const local = smooth(i * 0.14, i * 0.14 + 0.36, p);
          n.capMat.color.copy(COL_DIM).lerp(i === 4 ? COL_CORE : COL_VIOLET, local);
          n.puck.position.z = 0.018 + 0.012 * local;
        });
        linkMats.forEach((m, i) => {
          const local = smooth(i * 0.12 + 0.08, i * 0.12 + 0.42, p);
          m.color.copy(COL_DIM).lerp(COL_CORE, local);
        });
      };
      return g;
    },

    /* 2. PROCESS: STRATEGIZE — 3D Roadmap / Whiteboard (+0.80, 1.15, 0.18) */
    'process:strategize': () => {
      const g = addSceneGroup('process:strategize', [0.80, 1.15, 0.18], -20, 1.16);
      makeBoardFrame(g, 0.56, 0.42);
      const laneYs = [0.09, -0.01, -0.11];
      const cards = [];
      laneYs.forEach((ly, i) => {
        const track = new THREE.Mesh(roundedBoxGeo(0.46, 0.008, 0.005, 0.003), metal);
        track.position.set(0, ly, 0.011);
        g.add(track);

        const cardGrp = new THREE.Group();
        const targetX = -0.13 + i * 0.13;
        const startX = i === 0 ? targetX : targetX + 0.085;
        cardGrp.position.set(startX, ly, 0.022);
        const cardBody = new THREE.Mesh(roundedBoxGeo(0.148, 0.066, 0.018, 0.012), pearl);
        const stripeMat = makeGlowMat(i === 0 ? 0xa78bfa : 0x524a6e);
        const stripe = new THREE.Mesh(roundedBoxGeo(0.108, 0.014, 0.008, 0.005), stripeMat);
        stripe.position.set(0, 0.008, 0.01);
        cardGrp.add(cardBody, stripe);
        g.add(cardGrp);
        cards.push({ cardGrp, startX, targetX, stripeMat });
      });
      const link1Mat = makeGlowMat(0x524a6e);
      const link2Mat = makeGlowMat(0x524a6e);
      g.add(new THREE.Mesh(tubeBetween([[-0.06, 0.09, 0.02], [0.0, 0.04, 0.024], [0.0, -0.01, 0.02]], 0.0045, 10), link1Mat));
      g.add(new THREE.Mesh(tubeBetween([[0.07, -0.01, 0.02], [0.13, -0.06, 0.024], [0.13, -0.11, 0.02]], 0.0045, 10), link2Mat));
      g.userData.update = (p, clk) => {
        g.position.y = 1.15 + Math.sin(clk * 1.4) * 0.012;
        cards.forEach((c, i) => {
          const slide = smooth(i * 0.12, 0.68 + i * 0.1, p);
          c.cardGrp.position.x = c.startX + (c.targetX - c.startX) * slide;
          c.stripeMat.color.copy(COL_DIM).lerp(i === 2 ? COL_CORE : COL_VIOLET, slide);
        });
        link1Mat.color.copy(COL_DIM).lerp(COL_VIOLET, smooth(0.35, 0.75, p));
        link2Mat.color.copy(COL_DIM).lerp(COL_CORE, smooth(0.55, 0.92, p));
      };
      return g;
    },

    /* 3. PROCESS: CREATE — 3/4 Obsidian Workstation + Open Glowing Laptop + UI Preview Card */
    'process:create': () => {
      const g = addSceneGroup('process:create', [0, 0, 0], 0);
      // Angled 3/4 dark-obsidian workstation on viewer-left (-0.21, 0.03, 0.24), rotY = +48° so BOTH
      // Probo's hands hover right over the dark keyboard AND Probo's chest "P" emblem stays unobstructed!
      const station = new THREE.Group();
      station.position.set(-0.30, 0.03, 0.24);
      station.rotation.y = 48 * DEG;
      station.scale.setScalar(1.08);

      const footRing = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.018, 24), black);
      footRing.position.set(0, 0.009, -0.02);
      const column = new THREE.Mesh(roundedBoxGeo(0.058, 0.64, 0.058, 0.014), black);
      column.position.set(0, 0.33, -0.02);
      const columnTrim = new THREE.Mesh(roundedBoxGeo(0.010, 0.54, 0.064, 0.004), glowViolet);
      columnTrim.position.set(0, 0.33, -0.02);
      const tabletop = new THREE.Mesh(roundedBoxGeo(0.56, 0.024, 0.30, 0.022), darkGlass);
      tabletop.position.set(0, 0.665, 0);
      const deskRim = new THREE.Mesh(roundedBoxGeo(0.572, 0.009, 0.310, 0.022), metal);
      deskRim.position.set(0, 0.658, 0);
      station.add(footRing, column, columnTrim, deskRim, tabletop);

      // Dark-obsidian 3D Laptop hinged at -Z_local so the glowing code screen faces +Z_local
      // (which at rotY=+48° points toward BOTH Probo and the viewer in crisp 3/4 perspective!)
      const laptop = new THREE.Group();
      laptop.position.set(0.03, 0.682, 0.02);
      const lapBase = new THREE.Mesh(roundedBoxGeo(0.35, 0.014, 0.22, 0.014), black);
      const lapBaseTrim = new THREE.Mesh(roundedBoxGeo(0.356, 0.006, 0.226, 0.014), metal);
      lapBaseTrim.position.y = -0.004;
      const keyGlow = new THREE.Mesh(roundedBoxGeo(0.28, 0.005, 0.115, 0.006), glowViolet);
      keyGlow.position.set(0, 0.008, 0.028);
      laptop.add(lapBaseTrim, lapBase, keyGlow);

      const lidPivot = new THREE.Group();
      lidPivot.position.set(0, 0.007, -0.102);
      lidPivot.rotation.x = -0.28; // tilted slightly back like a real open MacBook Pro
      const lidOuter = new THREE.Mesh(roundedBoxGeo(0.35, 0.23, 0.012, 0.014), black);
      lidOuter.position.set(0, 0.115, -0.004);
      const lidRim = new THREE.Mesh(roundedBoxGeo(0.356, 0.236, 0.006, 0.015), metal);
      lidRim.position.set(0, 0.115, -0.007);
      const screenGlass = new THREE.Mesh(roundedBoxGeo(0.322, 0.202, 0.006, 0.010), darkGlass);
      screenGlass.position.set(0, 0.115, 0.003);

      // Crisp glowing code / UI lines on the visible +Z_local face of the open screen
      const codeSpecs = [
        { x: -0.05, y: 0.172, w: 0.17, mat: glowCore },
        { x: -0.02, y: 0.142, w: 0.22, mat: glowViolet },
        { x: -0.06, y: 0.112, w: 0.14, mat: glowEmerald },
        { x: -0.01, y: 0.082, w: 0.20, mat: glowViolet },
        { x: -0.05, y: 0.052, w: 0.15, mat: glowCore },
      ];
      codeSpecs.forEach(cs => {
        const bar = new THREE.Mesh(roundedBoxGeo(cs.w, 0.013, 0.006, 0.005), cs.mat);
        bar.position.set(cs.x, cs.y, 0.008);
        lidPivot.add(bar);
      });
      lidPivot.add(lidRim, lidOuter, screenGlass);
      laptop.add(lidPivot);
      station.add(laptop);
      g.add(station);

      // Floating UI Preview Card cleanly above-left at (-0.76, 1.30, 0.14)
      const preview = new THREE.Group();
      preview.position.set(-0.76, 1.30, 0.14);
      preview.rotation.y = 24 * DEG;
      preview.scale.setScalar(1.14);
      makeBoardFrame(preview, 0.40, 0.29);
      const uiBlocks = [
        { pos: [0, 0.050, 0.016], size: [0.30, 0.058, 0.012], mat: makeGlowMat(0x524a6e), target: COL_VIOLET },
        { pos: [-0.076, -0.038, 0.016], size: [0.132, 0.078, 0.012], mat: makeGlowMat(0x524a6e), target: COL_CORE },
        { pos: [0.076, -0.038, 0.016], size: [0.132, 0.078, 0.012], mat: makeGlowMat(0x524a6e), target: COL_EMERALD },
      ].map(b => {
        const m = new THREE.Mesh(roundedBoxGeo(...b.size, 0.008), b.mat);
        m.position.set(...b.pos);
        preview.add(m);
        return { mesh: m, mat: b.mat, target: b.target, baseZ: b.pos[2] };
      });
      g.add(preview);

      g.userData.update = (p, clk, inst) => {
        preview.position.y = 1.30 + Math.sin(clk * 1.5) * 0.012;
        uiBlocks.forEach((b, i) => {
          const local = smooth(i * 0.18, i * 0.18 + 0.42, p);
          b.mat.color.copy(COL_DIM).lerp(b.target, local);
          const sc = 0.72 + 0.28 * local;
          b.mesh.scale.set(sc, sc, 1);
          b.mesh.position.z = b.baseZ + 0.008 * local;
        });
        if (inst?.joints && p < 0.82) {
          const burst = Math.sin(Math.PI * clamp(p / 0.82, 0, 1));
          const tap = Math.sin(p * 34) * 4.5 * burst;
          inst.joints.wristL.rotation.x += tap * DEG;
          inst.joints.wristR.rotation.x -= tap * DEG;
        }
      };
      return g;
    },

    /* 4. PROCESS: LAUNCH — Deployment Console Pedestal + Release Status Beacon */
    'process:launch': () => {
      const g = addSceneGroup('process:launch', [-0.68, 0.03, 0.20], 20, 1.09);
      const baseDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.185, 0.024, 28), metal);
      baseDisc.position.y = 0.012;
      const pedCol = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.092, 0.72, 24), black);
      pedCol.position.y = 0.37;
      const pedRing = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.005, 10, 28), glowViolet);
      pedRing.rotation.x = Math.PI / 2;
      pedRing.position.y = 0.55;

      const deck = new THREE.Group();
      deck.position.y = 0.74;
      deck.rotation.x = 0.34;
      const deckSlab = new THREE.Mesh(roundedBoxGeo(0.28, 0.20, 0.028, 0.022), metalLight);
      deckSlab.rotation.x = Math.PI / 2;
      const btnSocket = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.068, 0.022, 24), black);
      btnSocket.position.y = 0.014;
      const btnMat = makeGlowMat(0xa78bfa);
      const btnCap = new THREE.Mesh(new THREE.CylinderGeometry(0.050, 0.052, 0.028, 24), btnMat);
      btnCap.position.y = 0.030;
      deck.add(deckSlab, btnSocket, btnCap);
      g.add(baseDisc, pedCol, pedRing, deck);

      const beacon = new THREE.Group();
      beacon.position.set(0, 1.16, 0);
      const outerGimbal = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.009, 14, 42), metalLight);
      const statusRingMat = makeGlowMat(0xa78bfa);
      const statusRing = new THREE.Mesh(new THREE.TorusGeometry(0.122, 0.008, 12, 40), statusRingMat);
      const coreMat = makeGlowMat(0x8b5cf6);
      const coreOct = new THREE.Mesh(new THREE.OctahedronGeometry(0.054, 0), coreMat);
      beacon.add(outerGimbal, statusRing, coreOct);
      g.add(beacon);

      g.userData.update = (p, clk) => {
        const press = p < 0.42 ? Math.sin((p / 0.42) * Math.PI) : 0;
        btnCap.position.y = 0.030 - 0.016 * press;
        const deployed = smooth(0.38, 0.58, p);
        btnMat.color.copy(COL_VIOLET).lerp(COL_EMERALD, deployed);
        statusRingMat.color.copy(COL_VIOLET).lerp(COL_EMERALD, deployed);
        coreMat.color.copy(COL_DEEP_VIO).lerp(COL_CORE, deployed);
        beacon.position.y = 1.16 + 0.035 * deployed + Math.sin(clk * 1.6) * 0.010;
        outerGimbal.rotation.y = deployed * (Math.PI * 0.5);
        coreOct.rotation.y = deployed * (Math.PI * 0.75) + clk * 0.25;
      };
      return g;
    },

    /* 5. PROCESS: IMPROVE — 3D Performance Dashboard & Control Console (+0.80, 1.14, 0.20) */
    'process:improve': () => {
      const g = addSceneGroup('process:improve', [0.80, 1.14, 0.20], -22, 1.16);
      makeBoardFrame(g, 0.56, 0.42);
      const rail = new THREE.Mesh(roundedBoxGeo(0.014, 0.25, 0.008, 0.005), metal);
      rail.position.set(-0.19, -0.015, 0.014);
      const railFillMat = makeGlowMat(0xa78bfa);
      const railFill = new THREE.Mesh(roundedBoxGeo(0.008, 0.24, 0.009, 0.004), railFillMat);
      railFill.position.set(-0.19, -0.015, 0.016);
      const sliderKnob = new THREE.Mesh(roundedBoxGeo(0.052, 0.028, 0.022, 0.008), pearl);
      sliderKnob.position.set(-0.19, -0.08, 0.024);
      g.add(rail, railFill, sliderKnob);

      const barSpecs = [
        { x: -0.06, baseH: 0.09, maxH: 0.16, col: COL_VIOLET },
        { x: 0.04, baseH: 0.11, maxH: 0.21, col: COL_CORE },
        { x: 0.14, baseH: 0.13, maxH: 0.26, col: COL_EMERALD },
      ];
      const bars = barSpecs.map(b => {
        const mat = makeGlowMat(0x524a6e);
        const mesh = new THREE.Mesh(roundedBoxGeo(0.054, 1, 0.016, 0.008), mat);
        mesh.position.set(b.x, -0.14 + b.baseH / 2, 0.018);
        mesh.scale.y = b.baseH;
        g.add(mesh);
        return { ...b, mesh, mat };
      });

      const curveMat = makeGlowMat(0x524a6e);
      const curveMesh = new THREE.Mesh(
        tubeBetween(
          [
            [-0.10, -0.05, 0.028],
            [-0.01, -0.01, 0.032],
            [0.08, 0.06, 0.034],
            [0.18, 0.13, 0.036],
          ],
          0.0065,
          20
        ),
        curveMat
      );
      const peakDotMat = makeGlowMat(0x524a6e);
      const peakDot = new THREE.Mesh(new THREE.SphereGeometry(0.018, 16, 12), peakDotMat);
      peakDot.position.set(0.18, 0.13, 0.036);
      g.add(curveMesh, peakDot);

      g.userData.update = (p, clk) => {
        g.position.y = 1.14 + Math.sin(clk * 1.45) * 0.012;
        const slide = smooth(0.0, 0.56, p);
        sliderKnob.position.y = -0.09 + 0.16 * slide;
        const rise = smooth(0.18, 0.88, p);
        bars.forEach(b => {
          const h = b.baseH + (b.maxH - b.baseH) * rise;
          b.mesh.scale.y = h;
          b.mesh.position.y = -0.14 + h / 2;
          b.mat.color.copy(COL_DIM).lerp(b.col, rise);
        });
        curveMat.color.copy(COL_DIM).lerp(COL_CORE, rise);
        peakDotMat.color.copy(COL_DIM).lerp(COL_EMERALD, smooth(0.55, 0.92, p));
      };
      return g;
    },

    /* 6. SERVICE: CUSTOM SOFTWARE DEVELOPMENT — 3 Interlocking Architecture Modules */
    'service:custom-software-development': () => {
      const g = addSceneGroup('service:custom-software-development', [-0.78, 1.12, 0.20], 20, 1.18);
      const modPortal = new THREE.Mesh(roundedBoxGeo(0.19, 0.115, 0.065, 0.016), pearl);
      modPortal.position.set(-0.14, 0.115, 0.02);
      const modCore = new THREE.Group();
      const coreBody = new THREE.Mesh(roundedBoxGeo(0.20, 0.135, 0.085, 0.018), metalLight);
      const coreRingMat = makeGlowMat(0xa78bfa);
      const coreRing = new THREE.Mesh(roundedBoxGeo(0.15, 0.024, 0.092, 0.008), coreRingMat);
      modCore.add(coreBody, coreRing);
      modCore.position.set(0.02, 0.0, 0.04);

      const modErp = new THREE.Group();
      modErp.position.set(0.14, -0.125, 0.01);
      for (let i = 0; i < 2; i++) {
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.046, 24), i === 0 ? black : metal);
        cyl.position.y = (i - 0.5) * 0.054;
        modErp.add(cyl);
      }
      const conduitMat = makeGlowMat(0x524a6e);
      const c1 = new THREE.Mesh(tubeBetween([[-0.14, 0.06, 0.02], [-0.05, 0.03, 0.04], [0.02, 0.0, 0.04]], 0.0065, 12), conduitMat);
      const c2 = new THREE.Mesh(tubeBetween([[0.02, -0.02, 0.04], [0.09, -0.07, 0.03], [0.14, -0.10, 0.01]], 0.0065, 12), conduitMat);
      g.add(modPortal, modCore, modErp, c1, c2);

      g.userData.update = (p, clk) => {
        g.position.y = 1.12 + Math.sin(clk * 1.4) * 0.012;
        const dock = easeOutCubic(smooth(0, 0.78, p));
        modCore.position.set(0.08 - 0.06 * dock, 0.04 - 0.04 * dock, 0.09 - 0.05 * dock);
        conduitMat.color.copy(COL_DIM).lerp(COL_CORE, smooth(0.35, 0.88, p));
        coreRingMat.color.copy(COL_VIOLET).lerp(COL_EMERALD, smooth(0.55, 0.95, p));
      };
      return g;
    },

    /* 7. SERVICE: WEB APPLICATION DEVELOPMENT — 3D Browser + Layered KPI Cards */
    'service:web-application-development': () => {
      const g = addSceneGroup('service:web-application-development', [0.82, 1.15, 0.20], -20, 1.15);
      makeBoardFrame(g, 0.58, 0.40);
      [-0.23, -0.205, -0.18].forEach((dx, idx) => {
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.0075, 10, 8), idx === 2 ? glowEmerald : glowViolet);
        dot.position.set(dx, 0.168, 0.014);
        g.add(dot);
      });
      const kpi1 = new THREE.Mesh(roundedBoxGeo(0.21, 0.11, 0.016, 0.012), pearl);
      const kpi1Bar = new THREE.Mesh(roundedBoxGeo(0.15, 0.016, 0.008, 0.005), glowViolet);
      kpi1Bar.position.set(0, 0.018, 0.01);
      kpi1.add(kpi1Bar);

      const kpi2 = new THREE.Mesh(roundedBoxGeo(0.22, 0.11, 0.016, 0.012), metalLight);
      const kpi2Bar = new THREE.Mesh(roundedBoxGeo(0.16, 0.016, 0.008, 0.005), glowEmerald);
      kpi2Bar.position.set(0, 0.018, 0.01);
      kpi2.add(kpi2Bar);

      const chartCard = new THREE.Group();
      const chartSlab = new THREE.Mesh(roundedBoxGeo(0.46, 0.12, 0.014, 0.012), black);
      chartCard.add(chartSlab);
      for (let i = 0; i < 5; i++) {
        const bh = 0.035 + i * 0.012;
        const bar = new THREE.Mesh(roundedBoxGeo(0.045, bh, 0.012, 0.006), i === 4 ? glowCore : glowViolet);
        bar.position.set(-0.15 + i * 0.075, -0.035 + bh / 2, 0.012);
        chartCard.add(bar);
      }
      g.add(kpi1, kpi2, chartCard);

      g.userData.update = (p, clk) => {
        g.position.y = 1.15 + Math.sin(clk * 1.45) * 0.012;
        const e = easeOutCubic(smooth(0, 0.85, p));
        kpi1.position.set(-0.12, 0.055, 0.016 + 0.036 * e);
        kpi2.position.set(0.12, 0.055, 0.016 + 0.052 * e);
        chartCard.position.set(0, -0.095, 0.014 + 0.024 * e);
      };
      return g;
    },

    /* 8. SERVICE: MOBILE APP DEVELOPMENT — 3D Smartphone + Gliding App Cards */
    'service:mobile-app-development': () => {
      const g = addSceneGroup('service:mobile-app-development', [-0.72, 1.14, 0.24], 22, 1.18);
      const chassis = new THREE.Mesh(roundedBoxGeo(0.27, 0.51, 0.026, 0.038), metalLight);
      const screen = new THREE.Mesh(roundedBoxGeo(0.242, 0.48, 0.012, 0.03), black);
      screen.position.z = 0.010;
      const island = new THREE.Mesh(roundedBoxGeo(0.068, 0.015, 0.006, 0.007), metal);
      island.position.set(0, 0.205, 0.018);
      g.add(chassis, screen, island);

      const appCards = [
        { y: 0.11, h: 0.095, mat: pearl, accent: glowViolet, startX: -0.07 },
        { y: -0.02, h: 0.115, mat: metalLight, accent: glowCore, startX: 0.07 },
        { y: -0.15, h: 0.062, mat: pearl, accent: glowEmerald, startX: -0.05 },
      ].map((c, idx) => {
        const grp = new THREE.Group();
        const slab = new THREE.Mesh(roundedBoxGeo(0.195, c.h, 0.014, 0.014), c.mat);
        const pill = new THREE.Mesh(roundedBoxGeo(0.13, 0.014, 0.008, 0.006), c.accent);
        pill.position.set(0, 0, 0.009);
        grp.add(slab, pill);
        g.add(grp);
        return { grp, ...c, idx };
      });

      g.userData.update = (p, clk) => {
        g.position.y = 1.14 + Math.sin(clk * 1.5) * 0.012;
        appCards.forEach(c => {
          const t = easeOutCubic(smooth(c.idx * 0.14, c.idx * 0.14 + 0.62, p));
          grpPos(c.grp, c.startX * (1 - t), c.y, 0.056 - 0.026 * t);
        });
      };
      return g;
    },

    /* 9. SERVICE: MVP DEVELOPMENT — 3-Module Prototype Stack + 2 Floor Wireframe Cubes */
    'service:mvp-development': () => {
      const g = addSceneGroup('service:mvp-development', [0, 0, 0], 0);
      const stackGroup = new THREE.Group();
      stackGroup.position.set(0.72, 1.06, 0.22);
      stackGroup.rotation.y = -20 * DEG;
      stackGroup.scale.setScalar(1.18);

      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.20, 0.022, 28), metal);
      plinth.position.y = -0.16;
      const mod1 = new THREE.Mesh(roundedBoxGeo(0.25, 0.082, 0.18, 0.016), black);
      mod1.position.y = -0.10;
      const mod2 = new THREE.Mesh(roundedBoxGeo(0.23, 0.082, 0.165, 0.016), metalLight);
      mod2.position.y = -0.005;
      const mod3 = new THREE.Mesh(roundedBoxGeo(0.21, 0.084, 0.15, 0.016), pearl);
      const seamMat = makeGlowMat(0xa78bfa);
      const seam = new THREE.Mesh(roundedBoxGeo(0.022, 0.26, 0.168, 0.006), seamMat);
      seam.position.y = -0.005;
      stackGroup.add(plinth, mod1, mod2, mod3, seam);
      g.add(stackGroup);

      const discard1 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.11), wireDim);
      discard1.position.set(0.68, 0.68, 0.18);
      discard1.rotation.set(0.28, 0.42, 0.18);
      const discard2 = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.088, 0.088), wireDim);
      discard2.position.set(0.84, 0.62, 0.12);
      discard2.rotation.set(-0.22, -0.35, 0.14);
      g.add(discard1, discard2);

      g.userData.update = (p, clk) => {
        stackGroup.position.y = 1.06 + Math.sin(clk * 1.45) * 0.010;
        const snap = easeOutCubic(smooth(0.08, 0.72, p));
        mod3.position.y = 0.20 - 0.11 * snap;
        seamMat.color.copy(COL_VIOLET).lerp(COL_EMERALD, smooth(0.62, 0.92, p));
      };
      return g;
    },

    /* 10. SERVICE: AI AUTOMATION — 4-Node Supervised Workflow (-0.78, 1.14, 0.20) */
    'service:ai-automation': () => {
      const g = addSceneGroup('service:ai-automation', [-0.78, 1.14, 0.20], 20, 1.16);
      makeBoardFrame(g, 0.56, 0.38);
      const doc = new THREE.Mesh(roundedBoxGeo(0.092, 0.12, 0.016, 0.010), pearl);
      doc.position.set(-0.19, 0.01, 0.022);
      const aiOct = new THREE.Mesh(new THREE.OctahedronGeometry(0.056, 0), metalLight);
      aiOct.position.set(-0.06, 0.01, 0.034);
      const aiHalo = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.0045, 10, 32), glowViolet);
      aiHalo.position.copy(aiOct.position);
      const gateMat = makeGlowMat(0x524a6e);
      const gateRing = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.0085, 12, 32), gateMat);
      gateRing.position.set(0.08, 0.01, 0.028);
      const gateCore = new THREE.Mesh(new THREE.SphereGeometry(0.022, 16, 12), gateMat);
      gateCore.position.copy(gateRing.position);
      const syncCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.088, 22), metal);
      syncCyl.position.set(0.20, 0.01, 0.024);
      const syncCapMat = makeGlowMat(0x524a6e);
      const syncCap = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.030, 0.094, 20), syncCapMat);
      syncCap.position.copy(syncCyl.position);

      const pipeMat = makeGlowMat(0x524a6e);
      const pipe = new THREE.Mesh(
        tubeBetween([[-0.19, 0.01, 0.02], [-0.06, 0.01, 0.025], [0.08, 0.01, 0.025], [0.20, 0.01, 0.02]], 0.0055, 20),
        pipeMat
      );
      g.add(doc, aiOct, aiHalo, gateRing, gateCore, syncCyl, syncCap, pipe);

      g.userData.update = (p, clk) => {
        g.position.y = 1.14 + Math.sin(clk * 1.45) * 0.012;
        aiOct.rotation.y = p * Math.PI * 0.5 + clk * 0.35;
        pipeMat.color.copy(COL_DIM).lerp(COL_VIOLET, smooth(0.1, 0.65, p));
        gateMat.color.copy(COL_DIM).lerp(COL_EMERALD, smooth(0.42, 0.82, p));
        syncCapMat.color.copy(COL_DIM).lerp(COL_CORE, smooth(0.65, 0.96, p));
      };
      return g;
    },

    /* 11. SERVICE: PRODUCT DESIGN — 3D Component & Design-System Canvas (+0.80, 1.15, 0.20) */
    'service:product-design': () => {
      const g = addSceneGroup('service:product-design', [0.80, 1.15, 0.20], -20, 1.16);
      makeBoardFrame(g, 0.54, 0.40);
      const railMat = makeGlowMat(0x524a6e);
      [-0.08, 0.08].forEach(ry => {
        const r = new THREE.Mesh(roundedBoxGeo(0.46, 0.005, 0.004, 0.002), railMat);
        r.position.set(0, ry, 0.012);
        g.add(r);
      });
      const tokens = [pearl, glowViolet, metalLight].map((mat, i) => {
        const sp = new THREE.Mesh(new THREE.SphereGeometry(0.028, 20, 16), mat);
        sp.position.set(-0.15 + i * 0.075, 0.085, 0.026);
        g.add(sp);
        return sp;
      });
      const compA = new THREE.Mesh(roundedBoxGeo(0.20, 0.095, 0.018, 0.014), pearl);
      const compAPill = new THREE.Mesh(roundedBoxGeo(0.12, 0.024, 0.010, 0.010), glowDeep);
      compAPill.position.set(0, -0.012, 0.011);
      compA.add(compAPill);

      const compB = new THREE.Mesh(roundedBoxGeo(0.19, 0.095, 0.018, 0.014), metalLight);
      const compBLine = new THREE.Mesh(roundedBoxGeo(0.13, 0.014, 0.008, 0.005), glowCore);
      compBLine.position.set(0, 0.015, 0.011);
      compB.add(compBLine);
      g.add(compA, compB);

      g.userData.update = (p, clk) => {
        g.position.y = 1.15 + Math.sin(clk * 1.45) * 0.012;
        const snap = easeOutCubic(smooth(0, 0.82, p));
        compA.position.set(-0.11 - 0.04 * (1 - snap), -0.055, 0.024);
        compB.position.set(0.12 + 0.04 * (1 - snap), -0.055, 0.024);
        tokens.forEach((sp, i) => {
          sp.position.z = 0.018 + 0.014 * smooth(i * 0.15, i * 0.15 + 0.5, p);
        });
        railMat.color.copy(COL_DIM).lerp(COL_CORE, smooth(0.45, 0.9, p));
      };
      return g;
    },

    /* 12. SERVICE: SEARCH ENGINE OPTIMIZATION (Flagship SERP + CWV + Rank #1 + Curve) */
    'service:search-engine-optimization': () => {
      const g = addSceneGroup('service:search-engine-optimization', [-0.82, 1.14, 0.18], 22, 1.16);
      makeBoardFrame(g, 0.56, 0.44);

      const searchPill = new THREE.Mesh(roundedBoxGeo(0.34, 0.042, 0.012, 0.018), black);
      searchPill.position.set(-0.05, 0.145, 0.016);
      const cwvMat = makeGlowMat(0x524a6e);
      const cwvRing = new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.0055, 10, 28), cwvMat);
      cwvRing.position.set(0.19, 0.145, 0.020);
      const cwvDot = new THREE.Mesh(new THREE.SphereGeometry(0.011, 14, 10), cwvMat);
      cwvDot.position.copy(cwvRing.position);
      g.add(searchPill, cwvRing, cwvDot);

      const targetSlab = new THREE.Group();
      const tBody = new THREE.Mesh(roundedBoxGeo(0.36, 0.068, 0.018, 0.012), pearl);
      const tBarMat = makeGlowMat(0xa78bfa);
      const tBar = new THREE.Mesh(roundedBoxGeo(0.24, 0.015, 0.008, 0.006), tBarMat);
      tBar.position.set(-0.03, 0.008, 0.011);
      targetSlab.add(tBody, tBar);

      const otherSlab1 = new THREE.Mesh(roundedBoxGeo(0.35, 0.060, 0.014, 0.010), metal);
      const otherSlab2 = new THREE.Mesh(roundedBoxGeo(0.35, 0.060, 0.014, 0.010), metal);
      g.add(targetSlab, otherSlab1, otherSlab2);

      const curveMat = makeGlowMat(0x524a6e);
      const visCurve = new THREE.Mesh(
        tubeBetween(
          [
            [0.14, -0.15, 0.026],
            [0.17, -0.07, 0.030],
            [0.20, 0.01, 0.034],
            [0.23, 0.09, 0.038],
          ],
          0.006,
          18
        ),
        curveMat
      );
      g.add(visCurve);

      g.userData.update = (p, clk) => {
        g.position.y = 1.14 + Math.sin(clk * 1.45) * 0.012;
        const rankUp = easeOutCubic(smooth(0.18, 0.86, p));
        targetSlab.position.set(-0.04, -0.115 + 0.170 * rankUp, 0.020 + 0.018 * rankUp);
        otherSlab1.position.set(-0.04, 0.055 - 0.085 * rankUp, 0.016);
        otherSlab2.position.set(-0.04, -0.030 - 0.085 * rankUp, 0.016);
        cwvMat.color.copy(COL_DIM).lerp(COL_EMERALD, smooth(0.15, 0.55, p));
        tBarMat.color.copy(COL_VIOLET).lerp(COL_EMERALD, smooth(0.55, 0.92, p));
        curveMat.color.copy(COL_DIM).lerp(COL_CORE, smooth(0.25, 0.88, p));
      };
      return g;
    },

    /* 13. SERVICE: PAID ADVERTISING (Distinct Multi-Card Search Pill + Meta Creative + 2-Fader Pod) */
    'service:paid-advertising': () => {
      const g = addSceneGroup('service:paid-advertising', [0.81, 1.14, 0.20], -20, 1.15);

      // A) Top Floating Google Search Query Pill Bar (distinct wide capsule silhouette!)
      const searchBar = new THREE.Group();
      searchBar.position.set(0, 0.21, 0.025);
      const pillShell = new THREE.Mesh(roundedBoxGeo(0.54, 0.078, 0.020, 0.036), darkGlass);
      const pillRim = new THREE.Mesh(roundedBoxGeo(0.556, 0.092, 0.012, 0.042), metalLight);
      pillRim.position.z = -0.006;
      const searchIcon = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.0045, 10, 24), glowCore);
      searchIcon.position.set(-0.21, 0, 0.014);
      const queryLineMat = makeGlowMat(0x524a6e);
      const queryLine = new THREE.Mesh(roundedBoxGeo(0.24, 0.016, 0.008, 0.007), queryLineMat);
      queryLine.position.set(-0.03, 0, 0.014);
      const adBadge = new THREE.Mesh(roundedBoxGeo(0.082, 0.036, 0.010, 0.014), glowEmerald);
      adBadge.position.set(0.19, 0, 0.014);
      searchBar.add(pillRim, pillShell, searchIcon, queryLine, adBadge);
      g.add(searchBar);

      // B) Left Sleek Dual-Fader Campaign Console Pod (closest to Probo's L hand)
      const faderPod = new THREE.Group();
      faderPod.position.set(-0.185, -0.015, 0.015);
      const podBack = new THREE.Mesh(roundedBoxGeo(0.16, 0.28, 0.016, 0.022), darkGlass);
      const podTrim = new THREE.Mesh(roundedBoxGeo(0.174, 0.294, 0.010, 0.026), metal);
      podTrim.position.z = -0.006;
      faderPod.add(podTrim, podBack);
      const faders = [-0.038, 0.038].map((fx, idx) => {
        const track = new THREE.Mesh(
          roundedBoxGeo(0.010, 0.20, 0.008, 0.004),
          idx === 0 ? glowViolet : glowEmerald
        );
        track.position.set(fx, 0, 0.011);
        const knob = new THREE.Mesh(roundedBoxGeo(0.044, 0.026, 0.020, 0.007), pearl);
        knob.position.set(fx, -0.06, 0.020);
        faderPod.add(track, knob);
        return knob;
      });
      g.add(faderPod);

      // C) Prominent Meta Visual Ad Creative Card (right side, with 3D play prism & CTA button)
      const metaCreative = new THREE.Group();
      metaCreative.position.set(0.095, -0.015, 0.028);
      const cardFrame = new THREE.Mesh(roundedBoxGeo(0.34, 0.28, 0.018, 0.024), pearl);
      const mediaWell = new THREE.Mesh(roundedBoxGeo(0.295, 0.165, 0.012, 0.014), black);
      mediaWell.position.set(0, 0.032, 0.010);
      // Stylized 3D Play Prism inside visual creative
      const playMat = makeGlowMat(0xa78bfa);
      const playGeo = new THREE.ConeGeometry(0.044, 0.068, 3);
      playGeo.rotateZ(-Math.PI / 2);
      playGeo.rotateY(0.15);
      const playPrism = new THREE.Mesh(playGeo, playMat);
      playPrism.position.set(0.008, 0.032, 0.024);
      const playHalo = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.0045, 10, 32), glowCore);
      playHalo.position.set(0, 0.032, 0.020);
      // CTA pill at bottom of Meta card
      const ctaMat = makeGlowMat(0x8b5cf6);
      const ctaPill = new THREE.Mesh(roundedBoxGeo(0.22, 0.036, 0.012, 0.016), ctaMat);
      ctaPill.position.set(0, -0.092, 0.012);
      metaCreative.add(cardFrame, mediaWell, playHalo, playPrism, ctaPill);
      g.add(metaCreative);

      // D) Bottom Floating Conversion Sparkline & Emerald ROAS Node
      const sparkMat = makeGlowMat(0x524a6e);
      const sparkTube = new THREE.Mesh(
        tubeBetween(
          [
            [-0.22, -0.20, 0.024],
            [-0.08, -0.185, 0.030],
            [0.08, -0.155, 0.036],
            [0.24, -0.115, 0.042],
          ],
          0.007,
          20
        ),
        sparkMat
      );
      const roasNode = new THREE.Mesh(new THREE.SphereGeometry(0.022, 16, 12), glowEmerald);
      roasNode.position.set(0.24, -0.115, 0.042);
      g.add(sparkTube, roasNode);

      g.userData.update = (p, clk) => {
        g.position.y = 1.14 + Math.sin(clk * 1.45) * 0.012;
        const fSlide = smooth(0, 0.58, p);
        faders[0].position.y = -0.065 + 0.115 * fSlide;
        faders[1].position.y = -0.045 + 0.095 * fSlide;
        const rise = smooth(0.18, 0.88, p);
        queryLineMat.color.copy(COL_DIM).lerp(COL_CORE, rise);
        playMat.color.copy(COL_VIOLET).lerp(COL_CORE, rise);
        ctaMat.color.copy(COL_DEEP_VIO).lerp(COL_VIOLET, rise);
        sparkMat.color.copy(COL_DIM).lerp(COL_EMERALD, rise);
        metaCreative.position.z = 0.022 + 0.018 * rise;
      };
      return g;
    },

    /* 14–18. CONTACT SUB-SCENES (`software`, `mobile`, `seo`, `ads`, `celebrate`) */
    // Shifted cleanly to (-0.65, 1.18, 0.20) for crisp negative space above stylus & beside ear-cup!
    'contact:software': () => {
      const g = addSceneGroup('contact:software', [-0.65, 1.18, 0.20], 20, 1.18);
      makeBoardFrame(g, 0.34, 0.25);
      const n1 = new THREE.Mesh(roundedBoxGeo(0.088, 0.058, 0.016, 0.008), pearl);
      n1.position.set(-0.08, 0.03, 0.018);
      const n2 = new THREE.Mesh(roundedBoxGeo(0.098, 0.064, 0.018, 0.008), metalLight);
      n2.position.set(0.06, -0.03, 0.022);
      const link = new THREE.Mesh(tubeBetween([[-0.08, 0.03, 0.018], [0.0, 0.0, 0.022], [0.06, -0.03, 0.022]], 0.0055, 10), glowCore);
      g.add(n1, n2, link);
      g.userData.update = (p, clk) => {
        const s = 1.18 * (0.86 + 0.14 * easeOutCubic(p));
        g.scale.setScalar(s);
        g.position.y = 1.18 + Math.sin(clk * 1.5) * 0.010;
      };
      return g;
    },

    // Mini Mobile UI Mockup
    'contact:mobile': () => {
      const g = addSceneGroup('contact:mobile', [-0.63, 1.18, 0.22], 22, 1.18);
      const frame = new THREE.Mesh(roundedBoxGeo(0.18, 0.32, 0.020, 0.026), metalLight);
      const scr = new THREE.Mesh(roundedBoxGeo(0.158, 0.295, 0.010, 0.022), black);
      scr.position.z = 0.008;
      const c1 = new THREE.Mesh(roundedBoxGeo(0.125, 0.065, 0.010, 0.010), pearl);
      c1.position.set(0, 0.055, 0.018);
      const c2 = new THREE.Mesh(roundedBoxGeo(0.125, 0.055, 0.010, 0.010), glowViolet);
      c2.position.set(0, -0.035, 0.018);
      g.add(frame, scr, c1, c2);
      g.userData.update = (p, clk) => {
        const s = 1.18 * (0.86 + 0.14 * easeOutCubic(p));
        g.scale.setScalar(s);
        g.position.y = 1.18 + Math.sin(clk * 1.5) * 0.010;
      };
      return g;
    },

    // Mini SEO Search-Analysis Card
    'contact:seo': () => {
      const g = addSceneGroup('contact:seo', [-0.65, 1.18, 0.20], 20, 1.18);
      makeBoardFrame(g, 0.34, 0.25);
      const topRank = new THREE.Mesh(roundedBoxGeo(0.24, 0.048, 0.016, 0.010), pearl);
      topRank.position.set(-0.01, 0.035, 0.020);
      const badge = new THREE.Mesh(new THREE.SphereGeometry(0.015, 14, 10), glowEmerald);
      badge.position.set(0.12, 0.035, 0.024);
      const curve = new THREE.Mesh(
        tubeBetween([[-0.11, -0.075, 0.020], [-0.02, -0.045, 0.024], [0.09, -0.005, 0.026]], 0.006, 14),
        glowCore
      );
      g.add(topRank, badge, curve);
      g.userData.update = (p, clk) => {
        const s = 1.18 * (0.86 + 0.14 * easeOutCubic(p));
        g.scale.setScalar(s);
        g.position.y = 1.18 + Math.sin(clk * 1.5) * 0.010;
      };
      return g;
    },

    // Mini Paid-Ads Campaign Card
    'contact:ads': () => {
      const g = addSceneGroup('contact:ads', [-0.65, 1.18, 0.20], 20, 1.18);
      makeBoardFrame(g, 0.34, 0.25);
      const adTile = new THREE.Mesh(roundedBoxGeo(0.13, 0.11, 0.016, 0.010), pearl);
      adTile.position.set(-0.07, 0.0, 0.020);
      [0.05, 0.085, 0.125].forEach((bh, idx) => {
        const b = new THREE.Mesh(
          roundedBoxGeo(0.032, bh, 0.014, 0.006),
          idx === 2 ? glowEmerald : idx === 1 ? glowCore : glowViolet
        );
        b.position.set(0.03 + idx * 0.045, -0.065 + bh / 2, 0.020);
        g.add(b);
      });
      g.add(adTile);
      g.userData.update = (p, clk) => {
        const s = 1.18 * (0.86 + 0.14 * easeOutCubic(p));
        g.scale.setScalar(s);
        g.position.y = 1.18 + Math.sin(clk * 1.5) * 0.010;
      };
      return g;
    },

    // Contact Celebrate Verified Beacon
    'contact:celebrate': () => {
      const g = addSceneGroup('contact:celebrate', [-0.66, 1.24, 0.22], 18, 1.18);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.009, 14, 40), glowEmerald);
      const outer = new THREE.Mesh(new THREE.TorusGeometry(0.138, 0.0045, 10, 40), metalLight);
      const checkA = new THREE.Mesh(roundedBoxGeo(0.052, 0.017, 0.014, 0.006), glowCore);
      checkA.position.set(-0.022, -0.012, 0.01);
      checkA.rotation.z = -0.68;
      const checkB = new THREE.Mesh(roundedBoxGeo(0.092, 0.017, 0.014, 0.006), glowCore);
      checkB.position.set(0.022, 0.008, 0.01);
      checkB.rotation.z = 0.68;
      g.add(ring, outer, checkA, checkB);
      g.userData.update = (p, clk) => {
        const s = 1.18 * easeOutCubic(smooth(0, 0.65, p));
        g.scale.setScalar(Math.max(0.01, s));
        g.position.y = 1.24 + Math.sin(clk * 1.6) * 0.012;
        outer.rotation.z = clk * 0.3;
      };
      return g;
    },
  };

  function ensureSceneGroup(sceneId) {
    if (groups[sceneId]) return groups[sceneId];
    const factory = sceneFactories[sceneId];
    return factory ? factory() : null;
  }

  function grpPos(grp, x, y, z) {
    grp.position.set(x, y, z);
  }

  function updateChecklist(checklistProgress = 0, isCelebrate = false) {
    const count = isCelebrate ? 3 : clamp(Math.round(Number(checklistProgress) || 0), 0, 3);
    const activeColor = isCelebrate || count >= 3 ? COL_EMERALD : COL_VIOLET;
    checklistRows.forEach((row, idx) => {
      const lit = idx < count;
      row.dotMat.color.copy(lit ? activeColor : COL_DIM);
      row.barMat.color.copy(lit ? (isCelebrate ? COL_EMERALD : COL_CORE) : COL_DIM);
    });
  }

  function setActiveScene(variant, sceneKey, progress = 1, clock = 0, extra = {}) {
    const id = `${variant}:${sceneKey}`;
    const activeGroup = ensureSceneGroup(id);
    for (const [k, grp] of Object.entries(groups)) {
      grp.visible = k === id;
    }

    const usesMagnifier =
      id === 'process:discover' || id === 'service:search-engine-optimization';
    const usesContactKit = variant === 'contact';

    magnifierProp.visible = usesMagnifier;
    clipboardProp.visible = usesContactKit;
    stylusProp.visible = usesContactKit;

    if (usesMagnifier && magnifierProp.userData) {
      const isSeo = id === 'service:search-engine-optimization';
      magnifierProp.userData.innerRingMat.color.copy(
        isSeo ? COL_EMERALD : COL_CORE
      );
      scannerConeMat.opacity = 0.11 + 0.09 * Math.sin(Math.PI * clamp(progress, 0, 1));
    }

    if (usesContactKit) {
      updateChecklist(extra.checklistProgress ?? 0, sceneKey === 'celebrate');
    }

    if (activeGroup?.userData?.update) {
      activeGroup.userData.update(clamp(progress, 0, 1), clock, instance);
    }
  }

  const controller = {
    root: stagePropsRoot,
    handheld: { magnifierProp, clipboardProp, stylusProp },
    groups,
    ensureSceneGroup,
    setActiveScene,
    updateChecklist,
  };
  instance._proboSceneProps = controller;
  return controller;
}

/* -------------------------------------------------------------------------
   5. Scene Choreography Specs (Start Pose -> Settled Pose + Gaze + Duration)
   ------------------------------------------------------------------------- */
export const SCENE_DIRECTIVES = {
  'process:discover': {
    startPose: 'inspectSweep',
    settledPose: 'inspect',
    expression: 'inspect',
    flight: { yaw: -6, pitch: 1, airRatio: 0 },
    duration: 0.90,
  },
  'process:strategize': {
    startPose: 'organizeReach',
    settledPose: 'organize',
    expression: 'thinking',
    flight: { yaw: 8, pitch: 1, airRatio: 0 },
    nodAt: 0.55,
    duration: 0.90,
  },
  'process:create': {
    startPose: 'type',
    settledPose: 'type',
    expression: 'focused',
    flight: { yaw: -26, pitch: 0, airRatio: 0 },
    duration: 0.90,
  },
  'process:launch': {
    startPose: 'deployPress',
    midPose: { at: 0.44, pose: 'deploySuccess', dur: 0.34 },
    settledPose: 'deploy',
    settledAt: 0.86,
    expression: 'proud',
    flight: { yaw: -6, pitch: 0, airRatio: 0 },
    duration: 0.95,
  },
  'process:improve': {
    startPose: 'analyzeAdjust',
    settledPose: 'analyze',
    expression: 'analyze',
    flight: { yaw: 8, pitch: 0, airRatio: 0 },
    duration: 0.90,
  },

  // 8 Services
  'service:custom-software-development': {
    startPose: 'pointLeft',
    settledPose: 'pointLeft',
    expression: 'focused',
    flight: { yaw: -7, pitch: 0, airRatio: 0 },
    nodAt: 0.60,
    duration: 0.88,
  },
  'service:web-application-development': {
    startPose: 'organizeReach',
    settledPose: 'organize',
    expression: 'focused',
    flight: { yaw: 7, pitch: 0, airRatio: 0 },
    duration: 0.88,
  },
  'service:mobile-app-development': {
    startPose: 'pointLeft',
    settledPose: 'pointLeft',
    expression: 'happy',
    flight: { yaw: -8, pitch: 1, airRatio: 0 },
    duration: 0.88,
  },
  'service:mvp-development': {
    startPose: 'organizeReach',
    settledPose: 'point',
    expression: 'proud',
    flight: { yaw: 7, pitch: 0, airRatio: 0 },
    nodAt: 0.58,
    duration: 0.88,
  },
  'service:ai-automation': {
    startPose: 'pointLeft',
    settledPose: 'pointLeft',
    expression: 'analyze',
    flight: { yaw: -7, pitch: 0, airRatio: 0 },
    nodAt: 0.55,
    duration: 0.90,
  },
  'service:product-design': {
    startPose: 'organizeReach',
    settledPose: 'organize',
    expression: 'happy',
    flight: { yaw: 7, pitch: 0, airRatio: 0 },
    duration: 0.88,
  },
  'service:search-engine-optimization': {
    startPose: 'inspectSweep',
    settledPose: 'inspect',
    expression: 'inspect',
    flight: { yaw: -7, pitch: 1, airRatio: 0 },
    duration: 0.92,
  },
  'service:paid-advertising': {
    startPose: 'analyzeAdjust',
    settledPose: 'analyze',
    expression: 'analyze',
    flight: { yaw: 8, pitch: 0, airRatio: 0 },
    duration: 0.90,
  },

  // 6 Contact Sub-scenes
  'contact:listen': {
    startPose: 'listen',
    settledPose: 'listen',
    expression: 'listen',
    flight: { yaw: -4, pitch: 0, airRatio: 0 },
    duration: 0.70,
  },
  'contact:software': {
    startPose: 'contactInspect',
    settledPose: 'listen',
    expression: 'focused',
    flight: { yaw: -6, pitch: 0, airRatio: 0 },
    nodAt: 0.45,
    duration: 0.82,
  },
  'contact:mobile': {
    startPose: 'contactInspect',
    settledPose: 'listen',
    expression: 'happy',
    flight: { yaw: -6, pitch: 0, airRatio: 0 },
    nodAt: 0.45,
    duration: 0.82,
  },
  'contact:seo': {
    startPose: 'contactInspect',
    settledPose: 'listen',
    expression: 'curious',
    flight: { yaw: -6, pitch: 0, airRatio: 0 },
    nodAt: 0.45,
    duration: 0.82,
  },
  'contact:ads': {
    startPose: 'contactInspect',
    settledPose: 'listen',
    expression: 'analyze',
    flight: { yaw: -6, pitch: 0, airRatio: 0 },
    nodAt: 0.45,
    duration: 0.82,
  },
  'contact:celebrate': {
    startPose: 'contactCelebrate',
    settledPose: 'contactCelebrate',
    expression: 'celebrate',
    flight: { yaw: -3, pitch: 0, airRatio: 0 },
    nodAt: 0.25,
    duration: 0.85,
  },
};

export function resolveFieldGlance(focusedField) {
  switch (String(focusedField || '')) {
    case 'name':
      return [-12, 5, false];
    case 'email':
      return [-12, 2, false];
    case 'projectType':
      return [-13, -1, true];
    case 'message':
      return [-12, -5, false];
    default:
      return null;
  }
}

/* -------------------------------------------------------------------------
   6. Shared Worker Data & Hero Gate
   ------------------------------------------------------------------------- */
function getSharedWorkerData(lod = 'high') {
  return acquireSharedProboWorkerData({ smudge: PROBO_CONFIG.surface.smudge, lod });
}

export function createClonedWorkerTask(lod = 'high') {
  return acquireProboWorkerTask({ smudge: PROBO_CONFIG.surface.smudge, lod });
}

let heroGatePromise = null;
export function waitForHeroGate() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.resolve();
  }
  if (!document.querySelector('[data-hero]')) {
    return Promise.resolve();
  }
  if (heroGatePromise) return heroGatePromise;

  const params = new URLSearchParams(window.location.search);
  if (params.get('bake') === '1') {
    heroGatePromise = Promise.resolve();
    return heroGatePromise;
  }

  heroGatePromise = new Promise(resolve => {
    let settled = false;
    let observer = null;
    let minDelayDone = false;

    const isHeroUnlocked = () => {
      if (!document.querySelector('[data-hero]')) return true;
      if (window.scrollY > 40) return true;
      const root = document.documentElement;
      return (
        !root.classList.contains('js-intro-pending') &&
        !root.classList.contains('is-intro-active')
      );
    };

    const finish = () => {
      if (settled) return;
      settled = true;
      observer?.disconnect();
      clearTimeout(fallbackTimer);
      window.removeEventListener('scroll', onScroll);
      resolve();
    };

    const check = () => {
      if (minDelayDone && isHeroUnlocked()) finish();
    };
    const onScroll = () => {
      if (window.scrollY > 40) finish();
    };

    setTimeout(() => {
      minDelayDone = true;
      check();
    }, 120);
    // shortcut: 8.5s safety unlock if hero intro never removes js-intro-pending, upgrade if hero exposes explicit promise
    const fallbackTimer = setTimeout(finish, 8500);
    window.addEventListener('scroll', onScroll, { passive: true });

    if (typeof MutationObserver !== 'undefined') {
      observer = new MutationObserver(check);
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class'],
      });
    }
  });

  return heroGatePromise;
}

export function captureCanvasSnapshot(sourceCanvas, targetCanvas) {
  if (!sourceCanvas || !targetCanvas || sourceCanvas.width <= 0 || sourceCanvas.height <= 0) {
    return false;
  }
  try {
    if (targetCanvas.width !== sourceCanvas.width) targetCanvas.width = sourceCanvas.width;
    if (targetCanvas.height !== sourceCanvas.height) targetCanvas.height = sourceCanvas.height;
    const ctx = targetCanvas.getContext('2d');
    if (!ctx) return false;
    ctx.clearRect(0, 0, targetCanvas.width, targetCanvas.height);
    ctx.drawImage(sourceCanvas, 0, 0, targetCanvas.width, targetCanvas.height);
    return true;
  } catch {
    return false;
  }
}

/* -------------------------------------------------------------------------
   7. Singleton Stage Engine (At most ONE shared lower-page WebGL context)
   ------------------------------------------------------------------------- */
let singletonStagePromise = null;
let singletonStage = null;

function createOffscreenParkingHost() {
  const el = document.createElement('div');
  el.style.cssText =
    'position:fixed;left:-9999px;top:0;width:500px;height:400px;pointer-events:none;visibility:hidden;overflow:hidden;';
  el.setAttribute('aria-hidden', 'true');
  document.body.appendChild(el);
  return el;
}

export function getSingletonStageEngine() {
  if (singletonStage) return Promise.resolve(singletonStage);
  if (singletonStagePromise) return singletonStagePromise;

  singletonStagePromise = (async () => {
    await waitForHeroGate();
    const parkingEl = createOffscreenParkingHost();

    let propCtrl = null;
    const runtime = {
      variant: 'process',
      sceneKey: 'discover',
      checklistProgress: 0,
      animStart: 0,
      animDuration: 0.9,
      settleWindow: 1.85,
      playing: false,
      midFired: false,
      settledFired: false,
      nodFired: false,
      directive: SCENE_DIRECTIVES['process:discover'],
      pointerWakeUntil: 0,
      activeOwner: null,
      rafId: 0,
      lastNow: 0,
    };

    const stageLod = (typeof window !== 'undefined' && (window.matchMedia?.('(pointer: coarse)').matches || window.innerWidth <= 768)) ? 'mobile' : 'high';

    const inst = await mountProbo(parkingEl, {
      width: 500,
      height: 400,
      lod: (typeof window !== 'undefined' && (window.matchMedia?.('(pointer: coarse)').matches || window.innerWidth <= 768)) ? 'mobile' : 'high',
      overscan: 0,
      posterCutout: false,
      mirror: false,
      trueAspect: true,
      preserveDrawingBuffer: true,
      manualLoop: true,
      camera: CAMERA_PRESETS.process,
      extraPoses: ALL_SCENE_POSES,
      extraExpressions: SCENE_EXPRESSIONS,
      workerTask: createClonedWorkerTask(stageLod),
      onBeforeRenderStep(clock) {
        if (!propCtrl) return;
        const progress = runtime.playing
          ? clamp((performance.now() / 1000 - runtime.animStart) / runtime.animDuration, 0, 1)
          : 1;
        propCtrl.setActiveScene(runtime.variant, runtime.sceneKey, progress, clock, {
          checklistProgress: runtime.checklistProgress,
        });
      },
    });
    if (!inst) {
      parkingEl.remove();
      singletonStagePromise = null;
      throw new Error('WebGL unavailable');
    }

    propCtrl = buildSceneProps(inst);

    const owners = new Set();

    const stopLoop = () => {
      if (runtime.rafId) {
        cancelAnimationFrame(runtime.rafId);
        runtime.rafId = 0;
      }
    };

    const snapshotActiveOwner = () => {
      const owner = runtime.activeOwner;
      if (owner?.snapshotCanvas) {
        if (captureCanvasSnapshot(inst.canvas, owner.snapshotCanvas)) {
          owner.onSnapshot?.(true);
        }
      }
    };

    const tick = now => {
      runtime.rafId = 0;
      if (document.hidden) {
        snapshotActiveOwner();
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - runtime.lastNow) / 1000));
      runtime.lastNow = now;
      const nowSec = now / 1000;
      const elapsed = nowSec - runtime.animStart;
      const dir = runtime.directive;

      if (runtime.playing && dir) {
        const p = clamp(elapsed / runtime.animDuration, 0, 1);
        if (!runtime.midFired && dir.midPose && p >= dir.midPose.at) {
          runtime.midFired = true;
          inst.setPose(dir.midPose.pose, dir.midPose.dur || 0.34);
        }
        if (!runtime.settledFired && p >= (dir.settledAt ?? 0.38)) {
          runtime.settledFired = true;
          inst.setPose(dir.settledPose, 0.44);
          if (dir.expression) inst.setExpression(dir.expression);
        }
        if (!runtime.nodFired && dir.nodAt && p >= dir.nodAt) {
          runtime.nodFired = true;
          inst.glanceAt(null, null, true);
        }
      }

      inst.renderOnce(dt, 1);

      const keepForTransition = runtime.playing && elapsed < runtime.settleWindow;
      const keepForPointer = nowSec < runtime.pointerWakeUntil;

      if (keepForTransition || keepForPointer) {
        runtime.rafId = requestAnimationFrame(tick);
      } else {
        runtime.playing = false;
        snapshotActiveOwner();
      }
    };

    const ensureLoopRunning = () => {
      if (typeof window === 'undefined' || document.hidden) return;
      if (!runtime.rafId) {
        runtime.lastNow = performance.now();
        runtime.rafId = requestAnimationFrame(tick);
      }
    };

    const applyScene = (variant, sceneKey, options = {}) => {
      const v = normalizeVariant(variant);
      const sk = normalizeSceneKey(v, sceneKey);
      const id = `${v}:${sk}`;
      const dir = SCENE_DIRECTIVES[id] || SCENE_DIRECTIVES['process:discover'];

      runtime.variant = v;
      runtime.sceneKey = sk;
      runtime.directive = dir;
      if (options.checklistProgress !== undefined) {
        runtime.checklistProgress = options.checklistProgress;
      }

      inst.setCamera(CAMERA_PRESETS[v], 0);
      inst.setFlight(dir.flight || { yaw: 0, pitch: 0, airRatio: 0 });

      const reduced = Boolean(
        window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
      );

      if (options.playTransition && !reduced) {
        runtime.playing = true;
        runtime.animStart = performance.now() / 1000;
        runtime.animDuration = dir.duration || 0.9;
        runtime.settleWindow = runtime.animDuration + 0.85;
        runtime.midFired = false;
        runtime.settledFired = dir.startPose === dir.settledPose && !dir.midPose;
        runtime.nodFired = false;
        propCtrl.ensureSceneGroup(id);
        inst.setPose(dir.startPose, 0.24);
        if (dir.startPose === dir.settledPose && dir.expression) {
          inst.setExpression(dir.expression);
        }
        inst.renderOnce(0.016, 1);
        ensureLoopRunning();
      } else {
        runtime.playing = false;
        inst.resetPoseImmediate(dir.settledPose, dir.expression);
        propCtrl.setActiveScene(v, sk, 1, 1.2, {
          checklistProgress: runtime.checklistProgress,
        });
        inst.renderOnce(0.016, 4);
        snapshotActiveOwner();
      }
    };

    const stageApi = {
      inst,
      propCtrl,
      parkingEl,
      registerOwner(owner) {
        if (owner) owners.add(owner);
      },
      unregisterOwner(owner) {
        owners.delete(owner);
      },
      getActiveOwner() {
        return runtime.activeOwner;
      },
      claimStage(owner, options = {}) {
        if (!owner?.hostEl) return;
        const switchingOwner = runtime.activeOwner && runtime.activeOwner !== owner;
        if (switchingOwner) {
          const outgoing = runtime.activeOwner;
          stopLoop();
          runtime.playing = false;
          snapshotActiveOwner();
          outgoing.snapshotCanvas?.classList.add('is-visible');
          outgoing.onLiveChange?.(false);
        }
        runtime.activeOwner = owner;
        owner.enteredOnce = true;
        inst.setContainer(owner.hostEl, owner.width, owner.height);
        applyScene(owner.variant, owner.sceneKey, {
          playTransition: Boolean(options.playTransition),
          checklistProgress: owner.checklistProgress ?? 0,
        });
        if (owner.variant === 'contact') {
          const g = resolveFieldGlance(owner.focusedField);
          inst.glanceAt(g ? g[0] : null, g ? g[1] : null, g ? g[2] : false);
        } else {
          inst.glanceAt(null, null, false);
        }
        owner.onLiveChange?.(true);
        const targetSceneId = owner.sceneId;
        requestAnimationFrame(() => {
          if (runtime.activeOwner === owner && owner.sceneId === targetSceneId) {
            owner.onPainted?.(targetSceneId);
          }
        });
      },
      updateOwnerScene(owner, options = {}) {
        if (runtime.activeOwner !== owner) {
          this.claimStage(owner, options);
          return;
        }
        applyScene(owner.variant, owner.sceneKey, {
          playTransition: Boolean(options.playTransition),
          checklistProgress: owner.checklistProgress ?? 0,
        });
        const targetSceneId = owner.sceneId;
        requestAnimationFrame(() => {
          if (runtime.activeOwner === owner && owner.sceneId === targetSceneId) {
            owner.onPainted?.(targetSceneId);
          }
        });
      },
      handoffIfSuperseded(owner) {
        if (runtime.activeOwner !== owner) return;
        for (const candidate of owners) {
          if (
            candidate !== owner &&
            candidate.inView &&
            candidate.hostEl &&
            !candidate.staticMode &&
            (candidate.intersectionRatio || 0) >= 0.4
          ) {
            this.claimStage(candidate, { playTransition: true });
            break;
          }
        }
      },
      releaseStage(owner) {
        if (runtime.activeOwner !== owner) return;
        stopLoop();
        runtime.playing = false;
        snapshotActiveOwner();
        owner.snapshotCanvas?.classList.add('is-visible');
        owner.onLiveChange?.(false);
        runtime.activeOwner = null;
        inst.setContainer(parkingEl, 500, 400);
        for (const candidate of owners) {
          if (candidate !== owner && candidate.inView && candidate.hostEl && !candidate.staticMode) {
            const playTransition =
              !candidate.enteredOnce || (candidate.intersectionRatio || 0) >= 0.4;
            this.claimStage(candidate, { playTransition });
            break;
          }
        }
      },
      notifyPointer(owner, nx, ny) {
        if (runtime.activeOwner !== owner) return;
        const reduced = Boolean(
          window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
        );
        if (reduced) return;
        inst.setPointerNormalized(nx, ny);
        runtime.pointerWakeUntil = performance.now() / 1000 + 0.75;
        ensureLoopRunning();
      },
      setContactState(owner, checklistProgress, focusedField) {
        if (runtime.activeOwner !== owner) return;
        runtime.checklistProgress = checklistProgress ?? 0;
        propCtrl.updateChecklist(
          runtime.checklistProgress,
          runtime.sceneKey === 'celebrate'
        );
        const g = resolveFieldGlance(focusedField);
        inst.glanceAt(g ? g[0] : null, g ? g[1] : null, g ? g[2] : false);
        runtime.pointerWakeUntil = performance.now() / 1000 + 0.65;
        ensureLoopRunning();
      },
      replayAction(owner) {
        this.claimStage(owner, { playTransition: true });
        inst.triggerBlink();
      },
      bakeStandbySnapshot(owner) {
        if (!owner?.snapshotCanvas || runtime.playing) return false;
        const prevOwner = runtime.activeOwner;
        if (prevOwner === owner) {
          const sameOk = captureCanvasSnapshot(inst.canvas, owner.snapshotCanvas);
          if (sameOk) owner.onSnapshot?.(true);
          return sameOk;
        }
        if (prevOwner) {
          snapshotActiveOwner();
          prevOwner.onLiveChange?.(false);
          runtime.activeOwner = null;
        }
        const dims = VARIANT_DIMENSIONS[owner.variant] || VARIANT_DIMENSIONS.service;
        const w = owner.width || dims.width;
        const h = owner.height || dims.height;
        parkingEl.style.width = `${w}px`;
        parkingEl.style.height = `${h}px`;
        inst.setContainer(parkingEl, w, h);
        applyScene(owner.variant, owner.sceneKey, {
          playTransition: false,
          checklistProgress: owner.checklistProgress ?? 0,
        });
        const ok = captureCanvasSnapshot(inst.canvas, owner.snapshotCanvas);
        if (ok) owner.onSnapshot?.(true);
        return ok;
      },
    };

    singletonStage = stageApi;
    return stageApi;
  })();

  return singletonStagePromise;
}

/* -------------------------------------------------------------------------
   8. Deterministic Baker API (`renderSceneToCanvas` & `__PROBO_SCENES_API__`)
   ------------------------------------------------------------------------- */
let bakerEnginePromise = null;

async function getDedicatedBakerEngine(width = 1000, height = 800) {
  if (bakerEnginePromise) return bakerEnginePromise;
  bakerEnginePromise = (async () => {
    const host = createOffscreenParkingHost();
    host.style.width = `${width}px`;
    host.style.height = `${height}px`;
    const inst = await mountProbo(host, {
      width,
      height,
      fixedSize: true,
      pixelRatio: 1,
      overscan: 0,
      posterCutout: false,
      mirror: false,
      trueAspect: true,
      preserveDrawingBuffer: true,
      manualLoop: true,
      camera: CAMERA_PRESETS.process,
      extraPoses: ALL_SCENE_POSES,
      extraExpressions: SCENE_EXPRESSIONS,
      workerTask: createClonedWorkerTask(),
    });
    const propCtrl = buildSceneProps(inst);
    return { inst, propCtrl, host };
  })();
  return bakerEnginePromise;
}

export function measureProjectedBounds(inst) {
  inst.scene.updateMatrixWorld(true);
  inst.camera.updateMatrixWorld(true);
  const v = new THREE.Vector3();
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;

  for (const rootName of ['root', 'stagePropsRoot']) {
    const grp = inst.scene.getObjectByName(rootName);
    if (!grp || !grp.visible) continue;
    grp.traverse(obj => {
      if (!obj.isMesh || !obj.visible) return;
      let cur = obj;
      while (cur) {
        if (!cur.visible) return;
        cur = cur.parent;
      }
      const pos = obj.geometry?.attributes?.position;
      if (!pos) return;
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i).applyMatrix4(obj.matrixWorld).project(inst.camera);
        if (v.x < minX) minX = v.x;
        if (v.x > maxX) maxX = v.x;
        if (v.y < minY) minY = v.y;
        if (v.y > maxY) maxY = v.y;
      }
    });
  }
  const maxAbsX = Math.max(Math.abs(minX), Math.abs(maxX));
  const maxAbsY = Math.max(Math.abs(minY), Math.abs(maxY));
  return {
    fits: maxAbsX <= 0.99 && maxAbsY <= 0.99,
    minX,
    maxX,
    minY,
    maxY,
    maxAbsX,
    maxAbsY,
  };
}

export async function renderSceneToCanvas(
  engineOrNull,
  variant,
  sceneKey,
  width,
  height,
  opts = {}
) {
  const v = normalizeVariant(variant);
  const sk = normalizeSceneKey(v, sceneKey);
  const dims = VARIANT_DIMENSIONS[v] || VARIANT_DIMENSIONS.service;
  const w = width || dims.width * 2;
  const h = height || dims.height * 2;

  const holder = engineOrNull?.inst
    ? engineOrNull
    : engineOrNull?.scene
      ? { inst: engineOrNull, propCtrl: buildSceneProps(engineOrNull) }
      : await getDedicatedBakerEngine(w, h);

  const { inst, propCtrl } = holder;
  if (holder.host) {
    holder.host.style.width = `${w}px`;
    holder.host.style.height = `${h}px`;
  }
  inst.setContainer(holder.host || inst.canvas.parentElement, w, h);
  inst.renderer.setPixelRatio(opts.pixelRatio || 1);
  inst.renderer.setSize(w, h, false);
  inst.setCamera(CAMERA_PRESETS[v], 0);

  const id = `${v}:${sk}`;
  const dir = SCENE_DIRECTIVES[id] || SCENE_DIRECTIVES['process:discover'];
  inst.glanceAt(null, null, false);
  inst.setPointerNormalized(0, 0);
  inst.setFlight(dir.flight || { yaw: 0, pitch: 0, airRatio: 0 });
  inst.resetPoseImmediate(dir.settledPose, dir.expression);

  const checklistProgress =
    opts.checklistProgress !== undefined
      ? opts.checklistProgress
      : sk === 'celebrate'
        ? 3
        : 2;

  const progress = opts.progress !== undefined ? opts.progress : 1.0;
  propCtrl.setActiveScene(v, sk, progress, 1.0, { checklistProgress });
  inst.renderOnce(0.016, 4);
  propCtrl.setActiveScene(v, sk, progress, 1.0, { checklistProgress });
  inst.renderOnce(0, 1);

  const outCanvas = opts.targetCanvas || document.createElement('canvas');
  captureCanvasSnapshot(inst.canvas, outCanvas);
  const bounds = measureProjectedBounds(inst);

  return {
    canvas: outCanvas,
    width: outCanvas.width,
    height: outCanvas.height,
    bounds,
    toDataURL: (type = 'image/webp', quality = 0.92) =>
      outCanvas.toDataURL(type, quality),
  };
}

export async function renderTurnaroundToCanvas(
  poseName = 'idle',
  thetaDeg = -11,
  width = 800,
  height = 900,
  opts = {}
) {
  const holder = await getDedicatedBakerEngine(width, height);
  const { inst, propCtrl } = holder;
  holder.host.style.width = `${width}px`;
  holder.host.style.height = `${height}px`;
  inst.setContainer(holder.host, width, height);
  inst.renderer.setPixelRatio(opts.pixelRatio || 1);
  inst.renderer.setSize(width, height, false);

  for (const g of Object.values(propCtrl.groups)) g.visible = false;
  propCtrl.handheld.magnifierProp.visible = Boolean(opts.magnifier);
  propCtrl.handheld.clipboardProp.visible = Boolean(opts.clipboard);
  propCtrl.handheld.stylusProp.visible = Boolean(opts.clipboard);
  if (opts.clipboard) propCtrl.updateChecklist(3, false);

  inst.setCamera(
    {
      fov: 26,
      theta: thetaDeg,
      phi: opts.phi ?? -2.8,
      targetX: 0,
      targetY: 0.98,
      targetZ: 0,
      frameHalfHeight: 1.16,
      frameHalfWidth: 0.96,
    },
    0
  );
  inst.glanceAt(null, null, false);
  inst.setPointerNormalized(0, 0);
  inst.setFlight({ yaw: 0, pitch: 0, airRatio: 0 });
  inst.resetPoseImmediate(poseName, opts.expression);
  inst.renderOnce(0.016, 4);

  const outCanvas = opts.targetCanvas || document.createElement('canvas');
  captureCanvasSnapshot(inst.canvas, outCanvas);
  return {
    canvas: outCanvas,
    width: outCanvas.width,
    height: outCanvas.height,
    bounds: measureProjectedBounds(inst),
    toDataURL: (type = 'image/webp', quality = 0.92) =>
      outCanvas.toDataURL(type, quality),
  };
}

export function installProboBakeApi() {
  if (typeof window === 'undefined') return null;
  if (window.__PROBO_SCENES_API__) return window.__PROBO_SCENES_API__;

  const api = {
    SCENE_KEYS,
    ALL_BAKE_SCENES,
    ACTION_POSES,
    SCENE_EXPRESSIONS,
    CAMERA_PRESETS,
    VARIANT_DIMENSIONS,
    getEngine: getDedicatedBakerEngine,
    async renderScene(variant, sceneKey, width, height, opts = {}) {
      const res = await renderSceneToCanvas(null, variant, sceneKey, width, height, opts);
      return {
        variant,
        sceneKey,
        width: res.width,
        height: res.height,
        bounds: res.bounds,
        webpDataUrl: res.toDataURL('image/webp', opts.quality ?? 0.92),
        pngDataUrl: res.toDataURL('image/png'),
      };
    },
    async renderTurnaround(poseName, thetaDeg, width = 800, height = 900, opts = {}) {
      const res = await renderTurnaroundToCanvas(poseName, thetaDeg, width, height, opts);
      return {
        poseName,
        thetaDeg,
        width: res.width,
        height: res.height,
        bounds: res.bounds,
        webpDataUrl: res.toDataURL('image/webp', opts.quality ?? 0.92),
        pngDataUrl: res.toDataURL('image/png'),
      };
    },
  };

  window.__PROBO_SCENES_API__ = api;
  return api;
}
