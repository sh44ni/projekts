'use client';

import { useEffect, useRef, useState } from 'react';
import {
  VARIANT_DIMENSIONS,
  normalizeVariant,
  normalizeSceneKey,
} from '../../lib/probo-cameo-meta';

let scenesModulePromise = null;
let hasRequestedStageEngine = false;

const SCROLL_SETTLE_MS = 220;
let activeCameoCount = 0;
let lastScrollAt = 0;
let scrollListenerBound = false;

function onCameoWindowScroll() {
  lastScrollAt = Date.now();
}

function acquireCameoScrollTracker() {
  activeCameoCount += 1;
  if (!scrollListenerBound && typeof window !== 'undefined') {
    scrollListenerBound = true;
    window.addEventListener('scroll', onCameoWindowScroll, { passive: true });
  }
}

function releaseCameoScrollTracker() {
  activeCameoCount = Math.max(0, activeCameoCount - 1);
  if (activeCameoCount === 0 && scrollListenerBound && typeof window !== 'undefined') {
    scrollListenerBound = false;
    window.removeEventListener('scroll', onCameoWindowScroll);
  }
}

function loadProboScenesModule() {
  if (!scenesModulePromise) {
    scenesModulePromise = import('../../lib/probo-stage');
  }
  return scenesModulePromise;
}

function requestSingletonStageEngine() {
  hasRequestedStageEngine = true;
  return loadProboScenesModule().then(mod => mod.getSingletonStageEngine());
}

if (typeof window !== 'undefined' && window.location.search.includes('bake=1')) {
  loadProboScenesModule()
    .then(mod => mod.installProboBakeApi())
    .catch(() => {});
}

export default function ProboCameo({
  variant: rawVariant,
  sceneKey: rawSceneKey,
  actionTrigger,
  checklistProgress = 0,
  focusedField = '',
  posterSrc,
  priority = false,
  mobileStatic = true,
  width: propWidth,
  height: propHeight,
  className = '',
  style,
  caption = null,
  // Legacy prop compatibility
  slot,
  state: legacyState = '',
  mode: legacyMode = '',
  stepIndex = 0,
  hopKey,
}) {
  const variant = normalizeVariant(rawVariant, slot);
  const [eventOverrideScene, setEventOverrideScene] = useState('');

  const resolvedSceneKey = normalizeSceneKey(
    variant,
    eventOverrideScene || rawSceneKey,
    stepIndex,
    legacyState,
    legacyMode
  );

  // Clear legacy event override when caller explicitly changes rawSceneKey
  useEffect(() => {
    if (rawSceneKey) setEventOverrideScene('');
  }, [rawSceneKey]);

  const defaultDims = VARIANT_DIMENSIONS[variant] || VARIANT_DIMENSIONS.service;
  const width = propWidth || defaultDims.width;
  const height = propHeight || defaultDims.height;

  const currentSceneId = `${variant}:${resolvedSceneKey}`;
  const resolvedPosterSrc =
    posterSrc || `/probo/scenes/${variant}-${resolvedSceneKey}.webp`;
  const effectiveTrigger = actionTrigger !== undefined ? actionTrigger : hopKey;

  const rootRef = useRef(null);
  const webglHostRef = useRef(null);
  const snapshotRef = useRef(null);
  const ownerRef = useRef(null);
  const enteredOnceRef = useRef(false);
  const prevSceneIdRef = useRef(currentSceneId);
  const prevTriggerRef = useRef(effectiveTrigger);

  const [isWebglLive, setIsWebglLive] = useState(false);
  const [paintedSceneId, setPaintedSceneId] = useState('');
  const [snapshotSceneId, setSnapshotSceneId] = useState('');
  const [posterFailed, setPosterFailed] = useState(false);
  const [staticMode, setStaticMode] = useState(false);
  const [posterArmed, setPosterArmed] = useState(Boolean(priority));

  useEffect(() => {
    if (priority || posterArmed || typeof window === 'undefined') return undefined;
    const el = rootRef.current;
    let done = false;
    let io = null;
    const onScroll = () => {
      if (window.scrollY > 10) arm();
    };
    const arm = () => {
      if (done) return;
      done = true;
      setPosterArmed(true);
      window.removeEventListener('scroll', onScroll);
      io?.disconnect();
    };
    if (window.scrollY > 10 || typeof IntersectionObserver === 'undefined' || !el) {
      arm();
      return undefined;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    io = new IntersectionObserver(
      entries => {
        if (entries.some(e => e.isIntersecting)) arm();
      },
      { rootMargin: '480px 0px' }
    );
    io.observe(el);
    return () => {
      done = true;
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, [priority, posterArmed]);

  // Reset poster error flag whenever the target .webp URL changes
  useEffect(() => {
    setPosterFailed(false);
  }, [resolvedPosterSrc]);

  // Ensure Playwright bake API is exposed when ?bake=1 is present
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.search.includes('bake=1')) {
      loadProboScenesModule()
        .then(mod => mod.installProboBakeApi())
        .catch(() => {});
    }
  }, []);

  // Track viewport mobileStatic & reduced-motion state
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mqMobile = window.matchMedia('(max-width: 768px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let initTimer = 0;

    const computeStaticVal = () =>
      Boolean(mqReduced.matches) ||
      (mobileStatic && Boolean(mqMobile.matches));

    const computeStatic = () => {
      setStaticMode(computeStaticVal());
    };

    const initialNext = computeStaticVal();
    if (initialNext) {
      if (ownerRef.current) ownerRef.current.staticMode = true;
      initTimer = window.setTimeout(() => setStaticMode(true), 0);
    }
    mqMobile.addEventListener?.('change', computeStatic);
    mqReduced.addEventListener?.('change', computeStatic);

    return () => {
      if (initTimer) window.clearTimeout(initTimer);
      mqMobile.removeEventListener?.('change', computeStatic);
      mqReduced.removeEventListener?.('change', computeStatic);
    };
  }, [mobileStatic]);

  // Keep mutable owner descriptor synced with latest props
  if (!ownerRef.current) {
    ownerRef.current = {
      variant,
      sceneKey: resolvedSceneKey,
      checklistProgress,
      focusedField,
      width,
      height,
      inView: false,
      intersectionRatio: 0,
      enteredOnce: false,
      staticMode: false,
      hostEl: null,
      snapshotCanvas: null,
      sceneId: currentSceneId,
      onLiveChange: null,
      onPainted: null,
      onSnapshot: null,
    };
  }
  ownerRef.current.variant = variant;
  ownerRef.current.sceneKey = resolvedSceneKey;
  ownerRef.current.checklistProgress = checklistProgress;
  ownerRef.current.focusedField = focusedField;
  ownerRef.current.width = width;
  ownerRef.current.height = height;
  ownerRef.current.staticMode = staticMode;
  ownerRef.current.sceneId = currentSceneId;

  // Viewport lifecycle & Singleton Stage Engine coordination
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const el = rootRef.current;
    const hostEl = webglHostRef.current;
    const snapEl = snapshotRef.current;
    if (!el || !hostEl || !snapEl) return undefined;

    let cancelled = false;
    const owner = ownerRef.current;
    owner.hostEl = hostEl;
    owner.snapshotCanvas = snapEl;
    owner.onLiveChange = live => {
      if (cancelled) return;
      const isLive = Boolean(live);
      setIsWebglLive(isLive);
      if (!isLive) setPaintedSceneId('');
    };
    owner.onPainted = sceneId => {
      if (!cancelled) setPaintedSceneId(sceneId || owner.sceneId);
    };
    owner.onSnapshot = ok => {
      if (!cancelled && ok) setSnapshotSceneId(owner.sceneId);
    };

    const isStaticNow =
      staticMode ||
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) ||
      (mobileStatic && Boolean(window.matchMedia?.('(max-width: 768px)').matches));

    if (isStaticNow) {
      // Release live WebGL if we switched into static/reduced-motion mode
      if (isWebglLive && hasRequestedStageEngine) {
        requestSingletonStageEngine()
          .then(stage => {
            stage.unregisterOwner?.(owner);
            stage.releaseStage(owner);
          })
          .catch(() => {});
      }
      return () => {
        cancelled = true;
      };
    }

    let registered = false;
    let syncTimer = 0;
    let rafId1 = 0;
    let rafId2 = 0;
    let ricId = 0;
    let ricFallbackTimer = 0;
    acquireCameoScrollTracker();

    const clearPendingSync = () => {
      if (syncTimer) {
        window.clearTimeout(syncTimer);
        syncTimer = 0;
      }
      if (rafId1) {
        window.cancelAnimationFrame(rafId1);
        rafId1 = 0;
      }
      if (rafId2) {
        window.cancelAnimationFrame(rafId2);
        rafId2 = 0;
      }
      if (ricId && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(ricId);
        ricId = 0;
      }
      if (ricFallbackTimer) {
        window.clearTimeout(ricFallbackTimer);
        ricFallbackTimer = 0;
      }
    };

    const claimIfEligible = (playTransition = false) => {
      requestSingletonStageEngine()
        .then(stage => {
          if (cancelled) return;
          if (!registered) {
            registered = true;
            stage.registerOwner?.(owner);
          }
          if (!owner.inView) return;
          const active = stage.getActiveOwner();
          if (active === owner) return;
          if (!active || !active.inView) {
            enteredOnceRef.current = true;
            owner.enteredOnce = true;
            stage.claimStage(owner, { playTransition });
          } else if (
            (owner.intersectionRatio || 0) >= 0.4 &&
            (!active.inView || (active.intersectionRatio || 0) < 0.22)
          ) {
            enteredOnceRef.current = true;
            owner.enteredOnce = true;
            stage.claimStage(owner, { playTransition: true });
          } else if (posterFailed && owner.inView) {
            stage.bakeStandbySnapshot(owner);
          }
        })
        .catch(() => {});
    };

    const flushViewportSync = () => {
      if (cancelled) return;
      if (owner.inView) {
        claimIfEligible(!enteredOnceRef.current);
        if ((owner.intersectionRatio || 0) < 0.22 && hasRequestedStageEngine) {
          requestSingletonStageEngine()
            .then(stage => {
              if (
                !cancelled &&
                stage.getActiveOwner() === owner &&
                (owner.intersectionRatio || 0) < 0.22
              ) {
                stage.handoffIfSuperseded?.(owner);
              }
            })
            .catch(() => {});
        }
      } else if (registered && hasRequestedStageEngine) {
        requestSingletonStageEngine()
          .then(stage => {
            if (!cancelled && !owner.inView) {
              stage.releaseStage(owner);
            }
          })
          .catch(() => {});
      }
    };

    const scheduleIdleFlush = () => {
      if (cancelled) return;
      const runFlush = () => {
        ricId = 0;
        ricFallbackTimer = 0;
        if (cancelled) return;
        if (lastScrollAt > 0 && Date.now() - lastScrollAt < SCROLL_SETTLE_MS) {
          scheduleViewportSync();
          return;
        }
        flushViewportSync();
      };
      if (typeof window.requestIdleCallback === 'function') {
        ricId = window.requestIdleCallback(runFlush, { timeout: 300 });
      } else {
        ricFallbackTimer = window.setTimeout(runFlush, 0);
      }
    };

    const scheduleViewportSync = () => {
      if (cancelled) return;
      clearPendingSync();
      if (lastScrollAt === 0) {
        scheduleIdleFlush();
        return;
      }
      const elapsed = Date.now() - lastScrollAt;
      const waitMs = Math.max(0, SCROLL_SETTLE_MS - elapsed);
      syncTimer = window.setTimeout(() => {
        syncTimer = 0;
        if (cancelled) return;
        if (Date.now() - lastScrollAt < SCROLL_SETTLE_MS) {
          scheduleViewportSync();
          return;
        }
        const y1 = window.scrollY;
        rafId1 = window.requestAnimationFrame(() => {
          rafId1 = 0;
          if (cancelled) return;
          const y2 = window.scrollY;
          if (y2 !== y1 || Date.now() - lastScrollAt < SCROLL_SETTLE_MS) {
            lastScrollAt = Date.now();
            scheduleViewportSync();
            return;
          }
          rafId2 = window.requestAnimationFrame(() => {
            rafId2 = 0;
            if (cancelled) return;
            if (window.scrollY !== y2 || Date.now() - lastScrollAt < SCROLL_SETTLE_MS) {
              lastScrollAt = Date.now();
              scheduleViewportSync();
              return;
            }
            scheduleIdleFlush();
          });
        });
      }, waitMs);
    };

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            entries => {
              for (const entry of entries) {
                const ratio = entry.isIntersecting ? entry.intersectionRatio : 0;
                const vis = entry.isIntersecting && ratio >= 0.08;
                owner.intersectionRatio = ratio;
                owner.inView = vis;
              }
              scheduleViewportSync();
            },
            { rootMargin: '90px 0px', threshold: [0, 0.08, 0.2, 0.45] }
          )
        : null;

    if (io) {
      io.observe(el);
    } else {
      owner.inView = true;
      owner.intersectionRatio = 1;
      scheduleViewportSync();
    }

    // Legacy custom contact celebration events fallback
    const onContactCelebrate = () => {
      if (variant === 'contact' && !cancelled) {
        setEventOverrideScene('celebrate');
      }
    };
    if (variant === 'contact') {
      window.addEventListener('projekts:contact-celebrate', onContactCelebrate);
      window.addEventListener('projekts:contact-success', onContactCelebrate);
    }

    return () => {
      cancelled = true;
      clearPendingSync();
      releaseCameoScrollTracker();
      owner.inView = false;
      owner.intersectionRatio = 0;
      io?.disconnect();
      if (variant === 'contact') {
        window.removeEventListener('projekts:contact-celebrate', onContactCelebrate);
        window.removeEventListener('projekts:contact-success', onContactCelebrate);
      }
      if (registered && hasRequestedStageEngine) {
        requestSingletonStageEngine()
          .then(stage => {
            stage.unregisterOwner?.(owner);
            stage.releaseStage(owner);
          })
          .catch(() => {});
      }
    };
  }, [variant, staticMode]);

  // If in staticMode (or standby) and pre-baked .webp is missing in dev, bake a 1-frame 2D snapshot
  useEffect(() => {
    if (!posterFailed || snapshotSceneId === currentSceneId) return undefined;
    const owner = ownerRef.current;
    if (!owner?.inView) return undefined;
    let cancelled = false;
    let settleTimer = 0;
    const runBake = () => {
      if (cancelled || !owner.inView) return;
      if (lastScrollAt > 0 && Date.now() - lastScrollAt < SCROLL_SETTLE_MS) {
        settleTimer = window.setTimeout(runBake, SCROLL_SETTLE_MS);
        return;
      }
      requestSingletonStageEngine()
        .then(stage => {
          if (cancelled || !owner.inView) return;
          if (!staticMode) {
            stage.claimStage(owner, { playTransition: false });
          } else {
            stage.bakeStandbySnapshot(owner);
          }
        })
        .catch(() => {});
    };
    if (lastScrollAt > 0 && Date.now() - lastScrollAt < SCROLL_SETTLE_MS) {
      settleTimer = window.setTimeout(runBake, SCROLL_SETTLE_MS);
    } else {
      runBake();
    }
    return () => {
      cancelled = true;
      if (settleTimer) window.clearTimeout(settleTimer);
    };
  }, [posterFailed, currentSceneId, snapshotSceneId, staticMode]);

  // Drive purposeful 0.9s scene transitions when sceneKey or actionTrigger changes
  useEffect(() => {
    const sceneChanged = prevSceneIdRef.current !== currentSceneId;
    const triggerChanged =
      effectiveTrigger !== undefined && prevTriggerRef.current !== effectiveTrigger;
    prevSceneIdRef.current = currentSceneId;
    prevTriggerRef.current = effectiveTrigger;

    if (!sceneChanged && !triggerChanged) return;
    if (sceneChanged) {
      // Clear stale snapshot pixels so an older scene frame can never linger behind the new scene.
      setSnapshotSceneId(prev => (prev === currentSceneId ? prev : ''));
      const snapEl = snapshotRef.current;
      if (snapEl) {
        snapEl.getContext('2d')?.clearRect(0, 0, snapEl.width, snapEl.height);
      }
    }
    if (staticMode) return;

    const owner = ownerRef.current;
    if (!owner?.hostEl || (!owner.inView && !hasRequestedStageEngine)) return;

    // Explicit state changes (clicking a process step, selecting a service, updating contact brief)
    // claim the singleton stage and play the brief purposeful animation before settling calmly.
    requestSingletonStageEngine()
      .then(stage => {
        if (!rootRef.current) return;
        stage.updateOwnerScene(owner, { playTransition: true });
      })
      .catch(() => {});
  }, [currentSceneId, effectiveTrigger, staticMode]);

  // Sync Contact checklist bars & field-focus gaze
  useEffect(() => {
    if (variant !== 'contact' || staticMode) return;
    const owner = ownerRef.current;
    if (!owner?.inView) return;
    requestSingletonStageEngine()
      .then(stage => {
        if (stage.getActiveOwner() !== owner) {
          stage.claimStage(owner, { playTransition: false });
        }
        stage.setContactState(owner, checklistProgress, focusedField);
      })
      .catch(() => {});
  }, [variant, checklistProgress, focusedField, staticMode]);

  const handlePointerMove = e => {
    if (staticMode) return;
    const el = rootRef.current;
    const owner = ownerRef.current;
    if (!el || !owner) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
    const ny = Math.max(-1, Math.min(1, -((e.clientY - rect.top) / rect.height - 0.45) * 2));

    requestSingletonStageEngine()
      .then(stage => {
        if (stage.getActiveOwner() !== owner && owner.inView) {
          stage.claimStage(owner, { playTransition: false });
        }
        stage.notifyPointer(owner, nx, ny);
      })
      .catch(() => {});
  };

  const handleStageClick = () => {
    if (staticMode) return;
    const owner = ownerRef.current;
    if (!owner) return;
    requestSingletonStageEngine()
      .then(stage => stage.replayAction(owner))
      .catch(() => {});
  };

  const hasMatchingSnapshot = snapshotSceneId === currentSceneId;
  const showWebgl = isWebglLive && !staticMode;
  const webglReady = showWebgl && paintedSceneId === currentSceneId;
  const showSnapshot = !staticMode && !webglReady && hasMatchingSnapshot;
  const showPoster = !webglReady && !showSnapshot && !posterFailed;

  return (
    <div
      ref={rootRef}
      className={`probo-cameo probo-cameo--${variant}${staticMode ? ' is-static' : ''}${webglReady ? ' is-webgl-live' : ''}${showSnapshot ? ' has-snapshot' : ''}${className ? ` ${className}` : ''}`}
      data-probo-cameo={slot || variant}
      data-probo-variant={variant}
      data-probo-scene={resolvedSceneKey}
      aria-hidden="true"
      style={{
        '--cameo-w': `${width}px`,
        '--cameo-h': `${height}px`,
        '--cameo-aspect': `${width} / ${height}`,
        ...style,
      }}
    >
      <div
        className={`probo-cameo-stage${staticMode ? ' is-static' : ''}`}
        data-probo-stage={variant}
        onPointerMove={handlePointerMove}
        onClick={handleStageClick}
      >
        <div className="probo-cameo-floor-glow" />
        {posterArmed ? (
          <img
            className={`probo-stage-fallback${showPoster ? ' is-visible' : ''}`}
            src={resolvedPosterSrc}
            alt=""
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            width={width}
            height={height}
            onLoad={() => setPosterFailed(false)}
            onError={() => setPosterFailed(true)}
          />
        ) : null}
        <canvas
          ref={snapshotRef}
          className={`probo-cameo-snapshot${showSnapshot ? ' is-visible' : ''}`}
          aria-hidden="true"
        />
        <div
          ref={webglHostRef}
          className={`probo-cameo-webgl${webglReady ? ' is-visible' : ''}`}
        />
      </div>

      {caption ? (
        <span className="probo-cameo-caption">{caption}</span>
      ) : null}
    </div>
  );
}
