# Phased plan toward Lighthouse 100

This is an implementation plan; creating it does not change the site. The current single-run production baseline is mobile 44 / desktop 62 Performance, 96 Accessibility, 96 Best Practices, and 100 SEO. Mobile LCP is 5.0s and TBT is 4,860ms. Repeated measurements must establish the working baseline before estimating gains.

## Requirements throughout

- Preserve layout, colors, typography, robot geometry/materials, camera projection, and the existing intro's choreography and relative timing.
- Preserve pointer tracking, click interactions and all six emotes. Consecutive emotes must differ; busy clicks must not interrupt playback.
- Introduce no visible controls, loaders or placeholders. Keep the canvas invisible until its first real frame; retain the approximately 300ms reveal.
- Preserve the clipping fix and the single coherent stage glow. Keep the existing DPR caps and visible rendering quality.
- Do not identify Lighthouse or delay work until after its measurement window. Improve the real startup path.

## Phase 0 — Establish repeatable measurements

**Work:** Pin the existing Lighthouse CLI version and Chrome binary. Run five cold mobile and five desktop production audits sequentially, on the same hardware with competing builds/audits stopped. Retain every result and report median, range and test conditions. Record warm runs separately. Add performance marks around environment generation, material/texture generation, geometry generation, shader compilation, first submitted frame and first presentation opportunity. Attribute the long tasks from traces rather than treating a React bundle URL as proof that React itself is the cause.

**Deliverable:** A reproducible baseline, a ranked list of actual startup costs, and deterministic screenshots/animation samples to compare against every later phase.

**Gate:** Production build and existing interaction tests pass; measurements distinguish navigation time, live-frame readiness and first-three-live-seconds frame pacing. LCP does not include the WebGL robot, so it cannot replace a robot-readiness measurement.

## Phase 1 — Remove audit deductions without visible changes

**Work:** Correct the invalid `aria-label` usage on the empty services anchor, choosing semantics appropriate to an anchor rather than adding a false landmark. Resolve the `/favicon.ico` 404 without adding a new visible design element. Recheck console errors and preserve all existing SEO metadata.

**Target:** Accessibility 100, Best Practices 100, SEO 100. These are acceptance targets to verify, not promised results.

**Gate:** Both device audits pass the affected checks, console is clean, keyboard navigation is unchanged, and screenshots are unchanged. Performance is measured but no score increase is assumed from these audit fixes.

## Phase 2 — Shorten the critical loading and hydration path

**Work:** Self-host the exact existing Outfit font files/weights and preload only what the first viewport needs. Separate static hero markup from the small client bootstrap that attaches behavior. Experiment with an early-fetched Three.js split; retain it only if cold-load measurements improve, since the earlier dynamic-import experiment added a serial download dependency. Schedule hidden card initialization within the existing intro's lead-in, early enough to preserve its reveal and count-up timings. There are no existing analytics or substantial below-fold sections to defer.

**Target:** Reduce critical-path bytes and hydration CPU time; seek mobile LCP at or below 2.5s without later robot readiness. Use measured deltas to set the next score milestone.

**Gate:** Same font shapes and line wrapping; no newly visible copy before its original animation cue. The server already emits hero HTML, but CSS hides it during startup: server rendering alone will not solve visible LCP. Do not shorten/remove the intro or its synchronization to improve a metric. No loading waterfall or first-live-frame regression.

## Phase 3 — Move procedural construction off the main thread

**Work:** Extract pure geometry and procedural texture calculations from `mountProbo` in `lib/probo.js`. Generate them in a Web Worker and transfer typed-array buffers back without copies. Preserve exact Float32 attributes, normals, indices, texture bytes and mesh/rig transforms. Keep DOM-dependent texture drawing and WebGL work on their supported thread. Use cooperative yielding for remaining JavaScript construction, with cleanup/cancellation and a compatible main-thread path that obeys the same invisible-canvas rule.

Test selective build-time caching only for expensive assets whose compressed transfer and decode costs beat runtime generation on Slow 4G. The current geometry occupies 22.6MB uncompressed; exporting it wholesale could increase loading time substantially. Geometry compression must be lossless for the affected attributes, with pixel comparisons proving equivalence.

**Target:** First reduce mobile TBT below 1,000ms, then below 200ms. Worker startup and transfer overhead must not erase the benefit. No worker change can be assumed to eliminate GPU/driver stalls.

**Gate:** Attribute/texture comparisons pass; deterministic pose renders remain pixel-identical; intro timeline events retain their times; no static flash or delayed interaction; cancellation/unmount releases worker and GPU resources. Continue only if repeated cold runs improve both blocking time and real startup responsiveness.

## Phase 4 — Reduce remaining GPU preparation and frame cost

**Work:** Reprofile after Phase 3. Measure PMREM/environment generation, first texture/buffer uploads, shader variants, draw calls and CPU frame cost separately. Compare a selectively cached environment against runtime PMREM using the same appearance. Check whether material programs, identical geometries or rigid meshes can share resources or batch draws without changing shaders, transparent sorting, reflections, normals or highlights. Retain hidden asynchronous shader warm-up and timeline zero.

Consider an OffscreenCanvas render-worker prototype only if main-thread WebGL submission remains the dominant measured bottleneck. Treat it as a separate experiment: browser support, pixel output, GSAP/worker timing coordination, resize, input, visibility, context recovery and teardown must all pass before adoption. Keep the proven main-thread path for unsupported browsers, with the real canvas hidden during preparation.

**Target:** Mobile/desktop Performance at least 90 as a measured milestone; no multi-second post-reveal stalls. Seek 60fps on the unthrottled reference device and substantially better p95 frame intervals under 4× CPU throttling.

**Gate:** Original camera scale and rendering quality remain intact. Do not reduce polygon detail, DPR, material fidelity, lights or animation frequency merely to raise the score. Cache or batching experiments that fail visual parity or worsen readiness are rejected.

## Phase 5 — Final tuning toward 95–100 and regression gates

**Work:** Address only the remaining measured bottlenecks, rerun the full production and responsive suite, then repeat five cold Lighthouse runs per device. Repeat actual Chrome CDP 4× CPU / Slow 4G tests separately from Lighthouse's default simulated throttling. Keep final HTML/JSON reports, traces, first-load evidence and pixel comparisons. Verify on representative real mobile hardware when available; desktop CPU emulation alone is not a substitute.

**Stretch targets:** Performance 95–100; the other categories 100; mobile LCP at or below 1.5s, TBT below 100ms and CLS near zero. These are engineering budgets, not a formula guaranteeing a 100 score. Check the pinned Lighthouse scoring curves for the final remaining gap. Protect median first-live readiness and report cold shader-cache variability.

**Gate:** No regression at 320, 390, 540, 768, 900, 1024, 1280, 1366, 1440, 1920 and 2560px widths; no clipped animated limbs; click/hover/keyboard/reduced-motion behavior works; visibility pause and cleanup pass. Capture the intro as well as settled poses: settled-pose screenshots alone do not prove timing parity. Report rAF missed-opportunity estimates honestly as proxies, and use browser frame traces for actual dropped/presented frames where available.

## Delivery order and reporting

Execute 0 → 1 → 2 → 3 → 4 → 5. Each phase produces a separately reviewable change and before/after measurements. Reject regressions before starting the next phase. Do not invent a score increase for an unimplemented phase; adjust the next milestone using the new trace. Existing hard constraints take priority over an exact score.

The highest-return performance work is expected in Phases 2–4, particularly removing main-thread procedural construction. Which change actually dominates remains a profiling question.

References: [Lighthouse scoring and variability](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring), [breaking up long tasks and moving work off the main thread](https://web.dev/articles/optimize-long-tasks).
