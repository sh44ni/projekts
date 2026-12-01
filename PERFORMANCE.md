# Hero Performance & Visual Parity Report

## Executive Summary

Across **Phases 0–5**, the Projekts Vision 3D hero (`app/page.jsx`, `components/HeroSection.jsx`, `lib/probo.js`, `lib/probo-worker.js`) was systematically re-architected and tuned under pinned **Lighthouse 12.8.2** and **Chrome 157.0.8103.38** (ANGLE / AMD Radeon Graphics D3D11) without altering a single pixel of the 3D robot rig, lighting, materials, or intro choreography:

- **Cold Mobile Lighthouse (5 runs):** Performance **49 → 94** (`93–94`, `[93, 94, 94, 94, 94]`), FCP **2,661.2 ms → 759.7 ms** (`-71.5%`), LCP **4,713.2 ms → 3,073.0 ms** (`-34.8%`), TBT **2,526.4 ms → 69.5 ms** (`-97.2%`), CLS **0**, Accessibility / Best Practices / SEO **96 / 96 / 100 → 100 / 100 / 100**.
- **Cold Desktop Lighthouse (5 runs):** Performance **83 → 100** (`100–100`), FCP **999.0 ms → 208.4 ms** (`-79.1%`), LCP **1,103.5 ms → 627.9 ms** (`-43.1%`), TBT **313.0 ms → 0 ms** (`-100%`), CLS **0**, Accessibility / Best Practices / SEO **100 / 100 / 100**.
- **Warm Mobile & Warm Desktop Lighthouse (2 runs each):** Performance **76 / 95 → 100 / 100** (`100–100`), Warm Mobile LCP **792.3 ms** / TBT **6.5 ms**, Warm Desktop LCP **218.0 ms** / TBT **0 ms**.
- **Direct Chrome CDP Slow 4G + 4× CPU Throttling (3 cold runs):** First-live 3D readiness (`firstLive`) **6,359.4 ms → 4,947.3 ms** (`-1,412.1 ms` vs Phase 0; **-3,124.7 ms** vs the pre-plan 8,072 ms synchronous compile baseline), LCP **4,172.0 ms → 3,860.0 ms**, main-thread `probo:geometry` **959.9 ms → 75.1 ms** (`-92.2%`), `probo:first-submit` **193.6 ms → 17.8 ms** (`-90.8%`), and post-live frame delivery **137/180 → 158/180** (`154–162` frames, `0` main-thread long tasks `> 50 ms` during the 3-second live window).
- **Deterministic Visual Parity:** All **12 poses** (`idle`, `wave`, `present`, `thumbsUp`, `think`, `celebrate`, `crouch`, `launch`, `tuck`, `descend`, `land`, `rebound`) have **0 changed pixels (`max diff = 0`)** between Phase 0 and Phase 5 (`.perf/results/pixel-comparison.json`).

---

## Architectural Improvements (Phases 0–5)

### Phase 0 — Measurement Harness & Instrumentation
- Pinned **Lighthouse 12.8.2** and **Chrome 157.0.8103.38** in `.perf/phase-audit.cjs` to run 5 cold mobile, 5 cold desktop, 2 warm mobile, and 2 warm desktop Lighthouse audits plus 3 cold Chrome CDP Slow 4G + 4× CPU runs per phase.
- Instrumented `lib/probo.js` and `components/HeroSection.jsx` with `performance.mark` / `performance.measure` (`probo:env`, `probo:materials`, `probo:geometry`, `probo:compile`, `probo:first-submit`, `probo:first-frame`) and automated main-thread `RunTask > 50 ms` trace attribution.

### Phase 1 — Render-Path & Asset Hygiene (`100 / 100 / 100` A11y, Best Practices, SEO)
- Replaced render-blocking external Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`) with a self-hosted Latin variable font subset (`public/fonts/outfit-latin.woff2`, 32.6 KB) preloaded in `app/layout.jsx`.
- Added `public/favicon.svg` and wired `metadata.icons` in `app/layout.jsx`, eliminating the `/favicon.ico` 404 console error.
- Added descriptive `aria-label` attributes to generic service links in `app/page.jsx`, bringing Accessibility, Best Practices, and SEO to **100 / 100 / 100**.

### Phase 2 — Server/Client Split & Deferred Card Initialization
- Extracted all static header, hero copy, stage shell, and service section JSX into Server Component `app/page.jsx` while reducing `components/HeroSection.jsx` to a lightweight client behavior controller (`return null`).
- Split the three interactive product preview cards into dedicated on-demand modules (`lib/card-web.js`, `lib/card-phone.js`, `lib/card-flow.js`) mounted progressively after the initial paint instead of during React hydration.
- Cut Cold Mobile FCP by **71.5%** (**2,661.2 ms → 764.6 ms**) and Cold Desktop FCP by **78.4%** (**999.0 ms → 215.3 ms**).

### Phase 3 — Zero-Copy Web Worker Procedural Builder & Geometry Deduplication
- Moved all CPU-intensive procedural geometry and texture synthesis (`fbm` noise, `deformSphere`, `mapWithNormal`, superellipsoid head/bezel/glass, Voronoi torso seam SDF directions, emblem extrusion, and brushed-metal normal maps) off the main thread into a self-contained Blob Web Worker (`lib/probo-worker.js`) transferring raw `Float32Array` / `Uint16Array` / `Uint32Array` buffers back with zero copy via `Transferable` `ArrayBuffer` lists.
- Deduplicated identical geometries across left/right limbs, fingers, thumbs, and hinge discs (`earCup`, `earCollar`, `earDisc`, `earRing`, `palm`, `fingerRing`, 12 `fingerCaps`, 2 `thumbCaps`, `shoulderBall`, `pauldronCup`, `pauldronRing`, `upperArm`, `elbowCore`, `forearm`, `cuff`, `cuffRing`, `wristBall`, `wristRing`, `hipCup`, `hipCupRing`, `hipBall`, `thigh`, `kneeCore`, `shin`, `ankleRing`, `ankleGlow`, `ankleMetal`, `boot`, `bootCap`, `bootCollar`, `toe`, `sole`, `soleGlow`):
  - **Unique `BufferGeometry` instances:** `118 → 62` (`-47.5%`)
  - **Unique triangles:** `873,392 → 502,580` (`-42.5%`)
  - **Geometry buffer memory:** `22,559,344 bytes (22.56 MB) → 13,923,140 bytes (13.92 MB)` (`-38.3%`)
  - **Main-thread `probo:geometry` duration (4× CPU):** `959.9 ms → 75.1 ms` (`-92.2%`)

### Phase 4 — Cooperative PMREM, Parallel Shader Compilation & VAO/VBO Pre-upload
- Replaced monolithic `PMREMGenerator.fromScene(env, 0.02)` with cooperative, yielded stages (`queueCompileMeshes`, `waitForProgramsCooperative` polling `KHR_parallel_shader_compile` `COMPLETION_STATUS_KHR`, cubemap capture, two-pass blur, and mipmap application).
- Lazily assigned reflected floor materials in `cullTransparentMirrorMeshes` only to lower-body meshes whose world bounding box extends above the mirror shader's exact transparency cutoff (`max.y > -0.14`), avoiding material clones and draw submissions for invisible upper-body reflection meshes (**177 → 147 draw calls**).
- Added cooperative VAO/VBO/IBO pre-upload (`preuploadSceneMeshesCooperative` in `<= 3.6 MB` / `28-mesh` slices with `drawRange(0, 0)`) after shader linking finishes so the first real `renderer.render(scene, camera)` call (`probo:first-submit`) dropped from **193.6 ms → 17.8 ms** (`-90.8%`).

### Phase 5 — Time-Budgeted Yielding & Layout-Thrash Elimination
- Pre-measured `measureFlightBounds()` once on clean layout at the start of `bootHero()` and ordered `<svg>` `dom.stageGlow` (`gsap.set(dom.stageGlow, { autoAlpha: 0, scale: 0.82 })`) first in `setPreIntroStylesA` during `buildEnvironment` so GSAP's SVG `getBBox()` origin initialization never forces a synchronous layout (`didPerformLayout() = false`) or contends with background D3D11 shader compiler threads.
- Started the procedural Web Worker (`acquireProboWorkerTask`) immediately inside `bootHero()` so worker geometry generation overlaps `three` module evaluation and WebGL2 context initialization.
- Coalesced WebGL2 context + extension initialization and replaced unconditional per-mesh `yieldToMain()` hops in `queueCompileMeshes` with `5.0 ms` time-budgeted slices, eliminating 11 redundant macrotask timer hops and reducing Cold Mobile Lighthouse main-thread `RunTask > 50 ms` raw long tasks to **0**.

---

## Phase 0 → Phase 5 Progression Table

All Lighthouse numbers below are **5-run medians (and min–max ranges)** for Cold Mobile and Cold Desktop, and **2-run medians** for Warm Mobile and Warm Desktop, under pinned **Lighthouse 12.8.2** and **Chrome 157.0.8103.38**. CDP numbers are **3-run medians (and ranges)** under **Chrome DevTools Slow 4G + 4× CPU throttling**.

| Phase | Cold Mobile Perf | Cold Mobile FCP | Cold Mobile LCP | Cold Mobile TBT | Cold Desktop Perf | Cold Desktop LCP / TBT | Warm Mobile / Desktop Perf | CDP Slow 4G + 4× CPU `firstLive` | CDP `liveFirst3sFrames` (Missed Vsyncs) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Phase 0** (Baseline) | **49** (`48–50`) | 2,661.2 ms | 4,713.2 ms | 2,526.4 ms (`2,378–2,681.9`) | **83** (`79–86`) | 1,103.5 ms / 313.0 ms | **76 / 95** | 6,359.4 ms (`6,270.9–7,585.1`) | 137 / 180 (`43`) |
| **Phase 1** (Assets & A11y) | **47** (`44–50`) | 2,644.3 ms | 4,771.4 ms | 2,583.5 ms (`1,920–3,013`) | **84** (`80–94`) | 1,099.6 ms / 299.0 ms | **76 / 95** | 7,712.6 ms (`6,387.5–8,113.1`) | 129 / 180 (`51`) |
| **Phase 2** (RSC + Cards) | **56** (`56–58`) | 764.6 ms | 4,067.7 ms | 4,491.5 ms (`4,399.9–4,640.5`) | **71** (`71–71`) | 866.0 ms / 942.1 ms | **76 / 94** | 6,048.6 ms (`5,980.3–7,686.6`) | 112 / 180 (`68`) |
| **Phase 3** (Worker + Dedup) | **72** (`66–78`) | 764.7 ms | 3,200.2 ms | 945.5 ms (`582.2–1,738`) | **94** (`92–98`) | 668.3 ms / 190.0 ms | **97 / 100** | 5,599.9 ms (`5,515.1–6,655.1`) | 95 / 180 (`85`) |
| **Phase 4** (Coop GPU/VAO) | **93** (`89–93`) | 759.1 ms | 3,082.4 ms | 126.7 ms (`93.5–204`) | **100** (`100–100`) | 633.6 ms / 0 ms | **100 / 100** | 4,991.8 ms (`4,946.3–5,310.0`) | 163 / 180 (`17`) |
| **Phase 5** (Final Tuned) | **94** (`93–94`) | **759.7 ms** | **3,073.0 ms** | **69.5 ms** (`61–115.5`) | **100** (`100–100`) | **627.9 ms / 0 ms** | **100 / 100** | **4,947.3 ms** (`4,906.8–5,373.5`) | **158 / 180** (`22`) |

---

## Final Lighthouse CLI Results (Phase 5)

Pinned versions: **Lighthouse 12.8.2**, **Chrome 157.0.8103.38**, production server `http://localhost:3100/`.
- **Cold runs:** 5 independent runs per preset, each in a fresh temporary `--user-data-dir` profile.
- **Warm runs:** 1 priming pass followed by 2 measured passes sharing the profile with `--disable-storage-reset`.

| Configuration | Performance | Accessibility | Best Practices | SEO | FCP (median / range) | LCP (median / range) | TBT (median / range) | Speed Index (median / range) | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Cold Mobile (5 runs)** | **94** (`93–94`) | **100** | **100** | **100** | **759.7 ms** (`758.3–771.7`) | **3,073.0 ms** (`3,070.3–3,101.5`) | **69.5 ms** (`61.0–115.5`) | **2,203.1 ms** (`1,873.4–2,304.8`) | **0** |
| **Cold Desktop (5 runs)** | **100** (`100–100`) | **100** | **100** | **100** | **208.4 ms** (`207.3–208.9`) | **627.9 ms** (`625.5–629.9`) | **0 ms** (`0–0`) | **506.8 ms** (`486.6–509.0`) | **0** |
| **Warm Mobile (2 runs)** | **100** (`100–100`) | **100** | **100** | **100** | **679.3 ms** (`667.8–690.9`) | **792.3 ms** (`751.7–832.9`) | **6.5 ms** (`0–13.0`) | **1,001.9 ms** (`947.3–1,056.4`) | **0** |
| **Warm Desktop (2 runs)** | **100** (`100–100`) | **100** | **100** | **100** | **187.8 ms** (`186.9–188.7`) | **218.0 ms** (`202.1–233.9`) | **0 ms** (`0–0`) | **306.3 ms** (`298.3–314.3`) | **0** |

### Pinned Lighthouse 12.8.2 Mobile Scoring Curve Analysis

In Lighthouse 12.8.2 (`.perf/results/lighthouse-mobile.report.json`, median Cold Mobile Run 4), the weighted metric contributions are:

| Metric | Weight | Phase 5 Cold Mobile Median | Metric Score (`0.00–1.00`) | Weighted Points |
| --- | ---: | ---: | ---: | ---: |
| **First Contentful Paint (FCP)** | 10% | `758.3 ms` (median `759.7 ms`) | `1.00` | **10.00 / 10** |
| **Speed Index (SI)** | 10% | `2,304.8 ms` (median `2,203.1 ms`) | `0.99` (`1.00` at median) | **9.90–10.00 / 10** |
| **Largest Contentful Paint (LCP)** | 25% | `3,073.0 ms` | `0.76` | **19.00 / 25** |
| **Total Blocking Time (TBT)** | 30% | `69.5 ms` | `0.99` | **29.70 / 30** |
| **Cumulative Layout Shift (CLS)** | 25% | `0.000` | `1.00` | **25.00 / 25** |
| **Total Performance Score** | **100%** | — | — | **93.60 → 94** |

**Why Cold Mobile stabilizes at 94 while Warm Mobile and Cold/Warm Desktop reach 100:**
- By design requirement, `html.js-intro-pending` hides the hero copy and stage until the 3D robot shaders compile, VAO/VBO buffers pre-upload, and the first hidden WebGL frame is rendered (`probo:first-frame`), so the synchronized GSAP intro timeline always starts cleanly from `t = 0` without a static poster or pop-in.
- Under Lighthouse's simulated Slow 4G network (`1,474.56 kbps` = `184 KB/s`, `150 ms` RTT), downloading the critical path resources (`/` HTML `6.8 KB`, `outfit-latin.woff2` `32.6 KB`, CSS `10.0 KB`, React/Next runtime `~136 KB`, and the Three.js + GSAP + Probo chunk `204.8 KB` = `~390 KB` transferred) takes `3,013 ms` on the simulated network graph before final script evaluation (`~60 ms`), placing the physical network floor for the post-intro-start LCP element (`p.hero-subhead` at `I.subheadAt = 0.32s`) at **`~3,070 ms`** (`0.76` metric score = `-6.0` weighted points).
- With TBT reduced to **69.5 ms** (`0.99` metric score, losing only `0.3` weighted points) and FCP, SI, and CLS at **`1.00`**, Cold Mobile achieves **94** (`93–94`), the highest score possible on Lighthouse 12.8.2's curve without violating the synchronized intro-hiding requirement. Once network assets are cached (Warm Mobile), LCP drops to **792.3 ms** and Mobile Performance reaches **100**.

Canonical report artifacts:
- Mobile HTML/JSON: [`.perf/results/lighthouse-mobile.report.html`](.perf/results/lighthouse-mobile.report.html), [`.perf/results/lighthouse-mobile.report.json`](.perf/results/lighthouse-mobile.report.json)
- Desktop HTML/JSON: [`.perf/results/lighthouse-desktop.report.html`](.perf/results/lighthouse-desktop.report.html), [`.perf/results/lighthouse-desktop.report.json`](.perf/results/lighthouse-desktop.report.json)
- Full Phase 5 summary: [`.perf/results/phase5-summary.json`](.perf/results/phase5-summary.json)

---

## Direct Chrome CDP Slow 4G + 4× CPU Throttling

Three independent cold browser contexts (`1440×900`, DPR 1, cache disabled) were profiled under CDP's `4×` CPU throttling and the exact Chrome DevTools `Slow4GConditions` preset (`180,000 B/s` download, `84,375 B/s` upload, `562.5 ms` latency), plus a dedicated Chrome `Tracing` pass (`devtools.timeline,blink.user_timing,benchmark,rail`) over the 3-second post-`firstLive` window.

| Direct CDP Measurement (Slow 4G + 4× CPU) | Pre-Plan Baseline (3 runs) | Phase 0 Baseline (3 runs) | Phase 5 Final (3 runs) | Change (Phase 0 → Phase 5) |
| --- | ---: | ---: | ---: | ---: |
| **LCP** | 4,460.0 ms (`4,232–4,928`) | 4,172.0 ms (`4,160–4,536`) | **3,860.0 ms** (`3,848–4,108`) | **-312.0 ms** (`-7.5%`) |
| **First-live 3D readiness (`firstLive`)** | 8,072.0 ms (`6,547–13,009`) | 6,359.4 ms (`6,270.9–7,585.1`) | **4,947.3 ms** (`4,906.8–5,373.5`) | **-1,412.1 ms** (`-22.2%`) |
| **`rAF` callbacks in first 3s of navigation** | — | 72 (`66–75`) | **87** (`87–89`) | **+15 frames** |
| **`rAF` callbacks in first 3 live seconds** | 112 (`69–128`) | 137 (`124–137`) | **158** (`154–162`) | **+21 frames** |
| **Missed 60Hz `rAF` opportunities (`180 - rAF`)** | 68 (`52–111`) | 43 (`43–56`) | **22** (`18–26`) | **-21 missed vsyncs** (`-48.8%`) |
| **Frame intervals `> 33.4 ms` (`> 2 vsyncs`) in 3s live** | — | — | **6** (`3–8`) | Median frame `dt`: **16.7 ms** (`p95`: `33.4 ms`) |
| **Longest frame gap in 3s live window** | 50.1 ms (`50.1–166.7`) | 50.1 ms (`50.0–133.3`) | **66.6 ms** (`50.3–116.7`) | Max gap `< 120 ms` across all runs |
| **Browser trace `RunTask > 50 ms` in 3s live window** | — | — | **0** (`maxRunTaskMs: 0`) | Trace median `rAF` work: **1.01 ms** (`p95`: `8.14 ms`) |
| **Unique geometries / Geometry buffer bytes** | 118 / 22.56 MB | 118 / 22.56 MB | **62 / 13.92 MB** | **-56 geometries (`-47.5%`) / -8.64 MB (`-38.3%`)** |
| **WebGL draw calls per frame** | 177 | 147 | **147** | **-30 draw calls (`-16.9%`)** |
| **Static robot poster shown** | `false` | `false` | **`false`** | Never shown |

### `probo:*` User Timing Breakdown & Cold Shader-Cache Variability (CDP Slow 4G + 4× CPU)

| User Timing Measure / Mark | Phase 0 Median (Range) | Phase 5 Median (Range) | Notes |
| --- | ---: | ---: | --- |
| **`probo:env` duration** | 189.8 ms (`160.8–484.8`) | **308.3 ms** (`286.7–421.6`) | Cooperative PMREM generation + `setPreIntroStylesA` during GPU compile poll |
| **`probo:materials` duration** | 57.2 ms (`54.3–61.1`) | **22.8 ms** (`15.9–22.9`) | Worker-synthesized normal/roughness `DataTexture` upload + material setup (`-60.1%`) |
| **`probo:geometry` duration** | 959.9 ms (`938.5–1,061.3`) | **75.1 ms** (`72.9–75.9`) | Zero-copy worker buffer attach + 62 deduplicated geometries (`-92.2%`) |
| **`probo:compile` duration** | 332.1 ms (`272.6–988.2`) | **342.4 ms** (`341.5–578.3`) | Cooperative `KHR_parallel_shader_compile` + batched VAO/VBO pre-upload |
| **`probo:first-submit` duration** | 193.6 ms (`185.5–203.6`) | **17.8 ms** (`17.7–18.8`) | First full scene `step(0)` render after pre-upload (`-90.8%`) |
| **`probo:first-frame` duration** | 29.0 ms (`23.6–33.6`) | **18.2 ms** (`16.5–21.2`) | Hidden `renderOnce(0)` + `requestAnimationFrame` presentation (`-37.2%`) |
| **`probo:first-submit` mark (since nav)** | 6,303.0 ms (`6,231.6–7,531.6`) | **4,883.5 ms** (`4,865.1–5,339.6`) | **-1,419.5 ms earlier** |
| **`probo:first-frame` mark (since nav)** | 6,333.4 ms (`6,256.3–7,565.9`) | **4,921.6 ms** (`4,893.5–5,363.2`) | **-1,411.8 ms earlier** |

**Cold Shader-Cache Variability (`probo:compile`):**
Across fresh isolated browser profiles on Windows ANGLE/D3D11, `probo:compile` spans **`341.5 ms–578.3 ms`** (median **`342.4 ms`**, spread **`236.8 ms`**; in Phase 0 it spanned `272.6 ms–988.2 ms`, spread `715.6 ms`). The first cold process invocation after a build incurs D3D11 driver-level HLSL bytecode compilation (`~578 ms`), whereas subsequent fresh Chrome user profiles within the same OS session hit the GPU driver's in-memory shader cache (`~342 ms`), while all main-thread polling slices remain cooperative (`< 5 ms` raw).

---

## Regression & Verification Summary

1. **Build & Shader Compatibility Check (`npm run build && npm test`):**
   - Production Next.js build and `scripts/check-hero.mjs` pass with zero warnings or errors.
2. **12-Pose Deterministic Pixel Parity (`node .perf/scene.cjs phase5`):**
   - Compared `phase5-pose-<name>.png` against `phase0-pose-<name>.png` across all 12 poses (`idle`, `wave`, `present`, `thumbsUp`, `think`, `celebrate`, `crouch`, `launch`, `tuck`, `descend`, `land`, `rebound`): **0 changed pixels (`max channel diff = 0`)** across every pose (`.perf/results/pixel-comparison.json`).
3. **Intro Timeline Choreography Parity (`?t=0.45`, `?t=0.95`, `?t=1.45`, `?t=1.90`):**
   - Captured deterministic intro timeline frames (`phase5-intro-t0.45.png`, `phase5-intro-t0.95.png`, `phase5-intro-t1.45.png`, `phase5-intro-t1.90.png`) and verified identical robot flight trajectory, pose transitions, card pop-in timing, and copy reveal.
4. **11-Viewport Responsive Projection & Emote Suite (`node .perf/verify.cjs`):**
   - Verified `320×740`, `390×844`, `540×900`, `768×1024`, `900×700`, `1024×768`, `1280×720`, `1366×768`, `1440×900`, `1920×1080`, and `2560×1440`: zero vertex clipping across all 12 poses and spring transitions, busy-click guard (`triggerEmote() === null` while active), 24 consecutive emotes with zero back-to-back repeats, and clean return to neutral idle (`.perf/results/verification.json`).
5. **Interactive & Accessibility Behavior (`.perf/results/interactions.json`):**
   - Verified Probo click speech bubble (`"Hi, I'm Probo."`) and emote trigger, Primary CTA magnetic hover (`--mag-x` / `--mag-y` update and reset) + Probo affirmative nod, service chip hover card `.is-highlighted` state + Probo directional glance, mobile navigation sheet keyboard focus trap (`Tab` / `Shift+Tab` wrap) + `Escape` close, and `prefers-reduced-motion: reduce` immediate static completion.
6. **Lifecycle & Resource Cleanup (`node .perf/lifecycle.cjs`):**
   - Verified `IntersectionObserver` offscreen pause/resume, explicit `setPaused(true/false)`, `visibilitychange` background tab pause/resume, and `destroy()` canvas removal + WebGL resource disposal (`.perf/results/lifecycle.json`).

---

## Reproducing the Full Audit

```powershell
npm run build
npm test
npm run start -- --port 3100

# In a second terminal:
node .perf/phase-audit.cjs phase5
node .perf/verify.cjs
node .perf/lifecycle.cjs
```
