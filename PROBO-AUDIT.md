# PROJECT PROBO — Technical, Content & Creative Audit

## 1. Original Mascot Assets & 3D Architecture
- **100% Procedural Three.js Character (`three@0.187.0`)**: There are no external `.glb`/`.gltf` meshes. Canonical Probo is procedurally synthesized off-main-thread via a Blob Web Worker in `lib/probo-worker.js` and assembled/rendered in `lib/probo.js` (`H = 2.0` world units: `LEG_H = 0.60`, `TORSO_H = 0.50`, `NECK_H = 0.05`, `HEAD_H = 0.82`).
- **Canonical Identity Features Preserved**:
  - Ceramic-pearl white/silver shell (`M.pearl`, `#ECEAF0`, clearcoat `1.0`, lavender sheen `#CBBFEA`) with Voronoi glowing chest seams (`torsoSeams` shader) and conformally wrapped isometric Projekts **"P"** chest emblem (`M.emblemMetal` / `M.emblemRim`).
  - Brushed lavender-silver metallic collars, cuffs, and ear components (`M.metal` `#A39BBB`, `M.metalLight` `#C9C2DC`, procedural anisotropic fBm normal map).
  - Obsidian visor (`M.glass` `#020203`) driven by a `512×384` `CanvasTexture` (`drawFace`) with `#F2ECFF` luminous pill/arc eyes, `#B9A6FF` phosphor bloom, and subtle 4px scanlines.
- **Static & Legacy Assets**:
  - `public/probo-poster.png` (338 KB): Used strictly for OpenGraph/Twitter/JSON-LD metadata (`scripts/check-hero.mjs` forbids any `<img>`/`<picture>`/`<video>` inside `[data-probo-btn]`).
  - Root `probo.js`, `robot-mascot.html`, `card-*.js`, `index.html`, and `frames/001.png..100.png`: Legacy standalone prototype files untouched by Next.js.

## 2. Rigging, Joints & Articulation
Probo is **fully hierarchically rigged** with **16 3-DOF Euler (`XYZ`) joints** + **per-finger 3-phalanx curl articulation**:
- **Body & Head**: `J.root` (`shiftX`, `lift`, `flight`), `J.hips`, `J.torso` (breathing scale), `J.neck`, `J.head` (spring-damped pointer tracking + `glanceAt` + nod).
- **Arms & Hands**: `J.shoulderL/R`, `J.elbowL/R` (spring), `J.wristL/R` (spring), `hands.L/R` (`4 × 3` finger phalanges + `2` thumb phalanges accepting `HANDS` presets or custom 5-tuples `[index, middle, ring, pinky, thumb]`).
- **Legs & Grounding**: `J.hipL/R`, `J.kneeL/R`, `J.ankleL/R`, boots (`y = 0`), dynamic `contactShadow`, `soleShadowL/R`, and hero `mirror` reflection.
- **Rig Limitations Found & Minimal Safe Upgrades**:
  1. `targetFor()` in `lib/probo.js` did not copy `p.shiftX` onto `work.shiftX` — 1-line fix unlocks lateral weight shifts.
  2. `poseLayer()` only animated `idle`, `wave`, `present`, `thumbsUp`, `think` — adding lightweight procedural micro-layers unlocks `inspect`, `type`, `organize`, `deploy`, `celebrate`, `analyze`, and `listen` without continuous distracting loops.
  3. Named attachment sockets (`handL/R`, `stageAnchor` on `scene`) allow clean prop mounting without ad-hoc offsets.

## 3. Current Placements & Key Problems Identified
| Section | Current Implementation | Diagnosed Issues |
|---|---|---|
| **Hero** (`HeroSection.jsx`) | Full-body `mountProbo` (`overscan: 0.25`) + 3 DOM build cards | Strong foundation; needs calmer natural breathing/eye saccades, deeper soft violet rim lighting, and subtle interaction with a minimal floating software interface cue. |
| **Services** (`ServicesSection.jsx`) | Tiny `112×106` `service-guide` bust inside `.pv-services-copilot` box; hidden `<=960px` | Generic boxed copilot card detached from the active service; waist sliced at `y ≈ 0.64`; invisible on tablet/mobile. |
| **Process** (`ProcessSection.jsx`) | Tiny `156×144` `process-walker` bust in `.pv-process-console-cameo` box | Zero stage visuals or props; cramped thumbnail box; waist clipped; stages 02–05 unmounted from DOM when inactive. |
| **Audiences** (`AudiencesSection.jsx`) | Tiny `112×104` `audience-copilot` bust inside `.pv-audience-copilot-readout` | Repetitive boxed thumbnail competing with Process & Services; removing decorative cameo clutter focuses attention on directed scenes. |
| **FAQ** (`FaqSection.jsx`) | Tiny `112×104` `faq-thinking` bust in `.pv-faq-copilot` box | Redundant decorative box repeating the open FAQ answer; wastes a WebGL pool slot. |
| **Contact** (`ContactSection.jsx`) | `220×200` `cta-wave` bust in bordered `.pv-contact-probo-dock` with `52px` gradient cut | Bordered box + bottom gradient hides feet; lacks project-brief clipboard prop and distinct visual states for Software, Mobile, SEO, and Paid Ads tracks. |

## 4. Infrastructure & Performance Architecture
- **Stack**: Next.js `16.4.5`, React `19.3.1`, `three@0.187.0`, `gsap@3.15.1`. Blender is not installed; Node, Python 3.12, ffmpeg, and Three.js procedural geometry/shader pipelines are available.
- **Bottleneck Solved**: `ProboCameo.jsx` previously created up to 3 independent WebGL2 contexts (`MAX_LIVE_CAMEOS = 3`) and called `inst.destroy()` on scroll eviction, causing repeated PMREM/shader recompilation churn. Replacing this with a **Singleton Stage Engine** (1 shared `WebGLRenderer` + `Scene` + `Probo` rig + modular 3D scene props + high-DPI 2D `<canvas>` snapshot cache + single active canvas handoff) keeps total WebGL contexts `<= 2` sitewide with zero shader rebuilds.

## 5. Content & SEO Preservation Baseline (Locked)
- **Routes**: `/` + 8 `/services/[slug]` SSG pages + `/about`, `/case-studies`, `/blog`, `/privacy`, `/terms`, `/api/contact`, `/clients/[file]`, `/robots.txt`, `/sitemap.xml` (9 indexed URLs).
- **Headings & Copy**: 1 H1 (`#hero-heading`), 6 rendered H2s (`#services-heading`, `#process-heading`, `#work-heading`, `#audiences-heading`, `#faq-heading`, `#contact-heading`), 8 Services (`Custom software development`, `Web application development`, `Mobile app development`, `MVP development for startups`, `AI automation`, `Product design (UI/UX)`, `Search Engine Optimization (SEO)`, `Paid Advertising — Google Ads & Meta Ads`), 5 Process stages (`01 Discover`..`05 Improve`), 10 FAQ items across 5 categories + `FAQPage` JSON-LD, and 5 Contact form fields (`name`, `email`, `projectType` with 9 options, `message`, `companyWebsite` honeypot).
