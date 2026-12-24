'use client';

import { useEffect } from 'react';
import { detectDeviceTier, isLowEndRenderer } from '../lib/device-tier';

let cachedHeroDepsPromise = null;
let cachedHeroDepsKey = null;
function loadHeroDeps(lod = 'high', needGsap = true) {
  const key = `${lod}:${needGsap ? 1 : 0}`;
  if (!cachedHeroDepsPromise || cachedHeroDepsKey !== key) {
    cachedHeroDepsKey = key;
    cachedHeroDepsPromise = Promise.all([
      needGsap ? import('gsap') : Promise.resolve(null),
      Promise.resolve(null),
      import('../lib/probo-hero'),
    ]);
  }
  return cachedHeroDepsPromise;
}

if (typeof window !== 'undefined' && window.innerWidth > 768) {
  const initParams = new URLSearchParams(window.location.search);
  if (
    initParams.get('tier') !== 'low' &&
    (initParams.get('intro') === '0' || initParams.has('t'))
  ) {
    const preloadLod = initParams.get('tier') === 'mid' ? 'mobile' : 'high';
    loadHeroDeps(preloadLod, true).catch(() => {});
  }
}

export default function HeroSection() {
  useEffect(() => {
    let cancelledOuter = false;
    let teardown = null;
    let bootTimer = 0;
    let innerTimer = 0;
    let rafId = 0;

    const deviceProfile = detectDeviceTier();
    const bootParams = new URLSearchParams(window.location.search);
    const hasSeekParam = bootParams.has('t');
    const isInstantBoot = bootParams.get('intro') === '0' || hasSeekParam;
    const bootLod = deviceProfile.tier === 'mid' ? 'mobile' : 'high';
    const needGsap = !deviceProfile.isMobile || hasSeekParam;

    const launchDesktopCooperativeBoot = async () => {
      try {
        const [gsapMod, workerMod, proboMod] = await loadHeroDeps('high', true);
        if (cancelledOuter) return;
        innerTimer = window.setTimeout(() => {
          if (!cancelledOuter) {
            teardown = bootHero(gsapMod, workerMod, proboMod);
          }
        }, 0);
      } catch (err) {
        console.error('Hero boot failed', err);
        if (!cancelledOuter) {
          teardown = bootHero(null, null, null);
        }
      }
    };

    const launchMobileCooperativeBoot = async () => {
      try {
        const [gsapMod, workerMod, proboMod] = await loadHeroDeps('mobile', hasSeekParam);
        if (cancelledOuter) return;
        innerTimer = window.setTimeout(() => {
          if (!cancelledOuter) {
            teardown = bootHero(gsapMod, workerMod, proboMod);
          }
        }, 0);
      } catch (err) {
        console.error('Hero boot failed', err);
        if (!cancelledOuter) {
          teardown = bootHero(null, null, null);
        }
      }
    };

    if (deviceProfile.tier === 'low') {
      teardown = bootHero(null, null, null);
    } else if (isInstantBoot) {
      loadHeroDeps(bootLod, needGsap)
        .then(([gsapMod, workerMod, proboMod]) => {
          if (!cancelledOuter) {
            teardown = bootHero(gsapMod, workerMod, proboMod);
          }
        })
        .catch(err => {
          console.error('Hero boot failed', err);
          if (!cancelledOuter) {
            teardown = bootHero(null, null, null);
          }
        });
    } else if (deviceProfile.tier === 'high') {
      rafId = requestAnimationFrame(() => {
        bootTimer = window.setTimeout(launchDesktopCooperativeBoot, 0);
      });
    } else {
      rafId = requestAnimationFrame(() => {
        bootTimer = window.setTimeout(launchMobileCooperativeBoot, 60);
      });
    }

    const onPageHide = e => {
      if (!e.persisted) {
        cancelledOuter = true;
        if (rafId) cancelAnimationFrame(rafId);
        clearTimeout(bootTimer);
        clearTimeout(innerTimer);
        const fn = teardown;
        teardown = null;
        fn?.();
      }
    };
    window.addEventListener('pagehide', onPageHide);

    return () => {
      cancelledOuter = true;
      window.removeEventListener('pagehide', onPageHide);
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(bootTimer);
      clearTimeout(innerTimer);
      const fn = teardown;
      teardown = null;
      fn?.();
    };

    function bootHero(gsapMod, workerMod, proboMod) {
    let cancelled = false;
    const gsap = gsapMod ? (gsapMod.gsap || gsapMod.default || gsapMod) : null;
    const isMobileLayout = Boolean(deviceProfile.isMobile);
    const isLowTier =
      deviceProfile.tier === 'low' ||
      !proboMod ||
      ((!isMobileLayout || bootParams.has('t')) && !gsap);
    const proboLod = deviceProfile.tier === 'mid' ? 'mobile' : 'high';
    const proboOverscan = deviceProfile.tier === 'mid' ? 0.15 : 0.25;

    const CONFIG = {
      colors: {
        bg: '#050507',
        surface: '#0c0c11',
        text: '#F4F4F8',
        muted: '#9A9AAE',
        lavender: '#A9A9BC',
        glow: '#EFE6FF',
        halo: '#B9A6FF',
      },
      intro: {
        maxAssetWaitMs: 1500,
        skipDuration: 0.3,
        repeatFadeDuration: 0.5,
        eyebrowAt: 0.02,
        h1Duration: 0.65,
        h1Stagger: 0.07,
        subheadAt: 0.03,
        ctasAt: 0.18,
        dropY: 0.16,
        fadeDur: 0.32,
        fallDur: 0.42,
        absorbDur: 0.12,
        settleDur: 0.42,
        waveAt: 0.62,
        waveHoldSec: 2.2,
        chipsAt: 1.95,
      },
      interaction: {
        magneticMaxPx: 8,
        parallaxStage: 0.92,
        idleLookAroundSec: 10,
        bubbleDurationMs: 2200,
        dustCount: 150,
      },
    };

    const qs = (s, el = document) => el.querySelector(s);
    const qsa = (s, el = document) => [...el.querySelectorAll(s)];

    const dom = {
      header: qs('[data-header]'),
      menuToggle: qs('[data-menu-toggle]'),
      mobileSheet: qs('[data-mobile-sheet]'),
      sheetLinks: qsa('[data-sheet-link]'),
      hero: qs('[data-hero]'),
      heroCopy: qs('[data-parallax-copy]'),
      copyCol: qs('[data-parallax-copy]'),
      stageCol: qs('[data-parallax-stage]'),
      eyebrow: qs('[data-eyebrow]'),
      h1Lines: qsa('[data-h1-line]'),
      shimmer: qs('[data-shimmer]'),
      subhead: qs('[data-subhead]'),
      primaryCta: qs('[data-primary-cta]'),
      secondaryCta: qs('[data-secondary-cta]'),
      chips: qsa('.service-chip'),
      buildCardsWrap: qs('.build-cards'),
      buildCards: qsa('[data-build-card]'),
      proboWrap: qs('[data-probo-wrap]'),
      proboBtn: qs('[data-probo-btn]'),
      proboMount: qs('[data-probo-mount]'),
      proboBubble: qs('[data-probo-bubble]'),
      spotlight: qs('[data-spotlight]'),
      dustCanvas: qs('[data-dust-canvas]'),
    };

    const params = new URLSearchParams(window.location.search);
    const forceNoIntro = params.get('intro') === '0';
    const seekTimeParam = params.has('t') ? parseFloat(params.get('t')) : null;
    const vwParam = params.has('vw') ? parseInt(params.get('vw'), 10) : null;
    if (vwParam && vwParam > 0) {
      document.documentElement.style.maxWidth = `${vwParam}px`;
      document.body.style.maxWidth = `${vwParam}px`;
    }
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hadSeenIntro = sessionStorage.getItem('pv_hero_intro_seen') === '1';

    if (dom.proboBtn && !isLowTier && !isMobileLayout && !forceNoIntro && !mqReduced.matches && seekTimeParam === null) {
      dom.proboBtn.style.opacity = '0';
      dom.proboBtn.style.visibility = 'hidden';
    }

    let isPaused = document.hidden;
    let isHeroVisible = true;
    let probo3D = null;
    let fallbackActive = false;
    let introStarted = false;
    let introDone = false;
    let lastPointerTime = performance.now();
    let bubbleTimer = null;
    let waveReturnTimer = null;
    const clearWaveReturn = () => {
      if (waveReturnTimer) {
        clearTimeout(waveReturnTimer);
        waveReturnTimer = null;
      }
    };
    let dustRafId = null;
    let dustW = 0;
    let dustH = 0;
    const dustCtx = !isMobileLayout && dom.dustCanvas ? dom.dustCanvas.getContext('2d') : null;
    const dustParticles = [];
    let flightMetrics = null;
    let lastStageW = 0;
    let lastStageH = 0;

    function measureFlightBounds() {
      const stageRect = dom.stageCol.getBoundingClientRect();
      lastStageW = Math.round(stageRect.width);
      lastStageH = Math.round(stageRect.height);
      flightMetrics = {
        stageH: dom.stageCol.clientHeight || Math.round(stageRect.height) || 500,
      };
    }
    if (!isLowTier) {
      measureFlightBounds();
    }

    /* 1. NAVIGATION: Sticky Hide/Show on Scroll + Mobile Sheet Focus Trap */
    let lastScrollY = window.scrollY;
    let scrollTicking = false;

    function applyScrollEffects(y) {
      if (isMobileLayout) return;
      const vh = Math.max(1, window.innerHeight || 1);
      const progress = Math.min(1, Math.max(0, y / vh));

      if (dom.dustCanvas) {
        if (!isHeroVisible) {
          dom.dustCanvas.style.opacity = '0';
          dustCtx?.clearRect(0, 0, dustW || dom.dustCanvas.width, dustH || dom.dustCanvas.height);
        } else {
          dom.dustCanvas.style.opacity = String((0.75 * (1 - progress)).toFixed(3));
        }
      }

      if (!mqReduced.matches && !isPaused && isHeroVisible && introDone && y > 2) {
        if (dom.stageCol) {
          const clampedY = Math.min(y, vh * 1.25);
          const offset = clampedY * (1 - CONFIG.interaction.parallaxStage);
          dom.stageCol.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        }
        if (dom.heroCopy) {
          const copyY = -y * 0.08;
          const copyOpacity = Math.max(0.35, 1 - 0.65 * progress * progress);
          dom.heroCopy.style.transform = `translate3d(0, ${copyY.toFixed(2)}px, 0)`;
          dom.heroCopy.style.opacity = copyOpacity.toFixed(3);
        }
      } else {
        if (dom.stageCol) dom.stageCol.style.transform = '';
        if (dom.heroCopy) {
          dom.heroCopy.style.transform = '';
          dom.heroCopy.style.opacity = '';
        }
      }
    }

    function onScroll() {
      const y = window.scrollY;
      const dy = y - lastScrollY;
      if (y > 90 && dy > 6 && !dom.mobileSheet.classList.contains('is-open')) {
        dom.header.classList.add('is-hidden');
      } else if (dy < -4 || y <= 90) {
        dom.header.classList.remove('is-hidden');
      }
      lastScrollY = y;
      applyScrollEffects(y);
      scrollTicking = false;
    }

    function onWindowScroll() {
      if (!scrollTicking) {
        requestAnimationFrame(onScroll);
        scrollTicking = true;
      }
    }
    window.addEventListener('scroll', onWindowScroll, { passive: true });

    function setMobileMenu(open) {
      dom.menuToggle.setAttribute('aria-expanded', String(open));
      dom.mobileSheet.classList.toggle('is-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) {
        dom.sheetLinks[0]?.focus();
      } else {
        dom.menuToggle.focus();
      }
    }

    function onMenuToggleClick() {
      const open = dom.menuToggle.getAttribute('aria-expanded') !== 'true';
      setMobileMenu(open);
    }
    dom.menuToggle.addEventListener('click', onMenuToggleClick);

    const onSheetLinkClick = () => setMobileMenu(false);
    dom.sheetLinks.forEach(link => {
      link.addEventListener('click', onSheetLinkClick);
    });

    function onDocKeydown(e) {
      if (!dom.mobileSheet.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileMenu(false);
        return;
      }
      if (e.key === 'Tab') {
        const focusables = [dom.menuToggle, ...dom.sheetLinks];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener('keydown', onDocKeydown);

    /* 2. AMBIENT DUST PARTICLES & CURSOR SPOTLIGHT */
    function initDust() {
      if (isMobileLayout || !dom.dustCanvas || !dustCtx) return;
      const w = (dustW = dom.dustCanvas.width = window.innerWidth);
      const h = (dustH = dom.dustCanvas.height = window.innerHeight);
      if (!dustParticles.length) {
        for (let i = 0; i < CONFIG.interaction.dustCount; i++) {
          dustParticles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: 0.6 + Math.random() * 1.3,
            vx: (Math.random() - 0.5) * 0.18,
            vy: -0.12 - Math.random() * 0.28,
            a: 0.14 + Math.random() * 0.36,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }
    }
    if (!isMobileLayout) {
      window.addEventListener('resize', initDust, { passive: true });
    }

    function renderDustFrame(now) {
      dustRafId = null;
      if (isMobileLayout || !dustCtx || cancelled || isPaused || !isHeroVisible) return;
      if (!dustParticles.length) initDust();
      const w = dom.dustCanvas.width;
      const h = dom.dustCanvas.height;
      dustCtx.clearRect(0, 0, w, h);
      // The stage SVG owns the lavender spotlight. The old radial wash here
      // duplicated it at a second, pointer-dependent position.
      dustCtx.fillStyle = 'rgb(215, 205, 245)';
      const t = now * 0.001;
      for (const p of dustParticles) {
        if (!isPaused && !mqReduced.matches) {
          p.x += p.vx + Math.sin(t * 0.7 + p.phase) * 0.08;
          p.y += p.vy;
          if (p.y < -4) {
            p.y = h + 4;
            p.x = Math.random() * w;
          }
          if (p.x < -4) p.x = w + 4;
          if (p.x > w + 4) p.x = -4;
        }
        const twinkle = 0.75 + 0.25 * Math.sin(t * 1.8 + p.phase);
        // Match Canvas2D's original rgba alpha quantization exactly, without
        // parsing 150 new CSS color strings on every frame.
        dustCtx.globalAlpha = Math.round(Number((p.a * twinkle).toFixed(3)) * 255) / 255;
        dustCtx.beginPath();
        dustCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        dustCtx.fill();
      }
      dustCtx.globalAlpha = 1;
      if (!isMobileLayout && introStarted && seekTimeParam === null && !isPaused && isHeroVisible && !mqReduced.matches && !cancelled) {
        dustRafId = requestAnimationFrame(renderDustFrame);
      }
    }
    if (!isMobileLayout && seekTimeParam !== null) {
      dustRafId = requestAnimationFrame(renderDustFrame);
    }

    /* 3. MICRO-INTERACTIONS: Magnetic Primary CTA, Chips -> Cards + Probo Glance */
    function onPrimaryMove(e) {
      if (isMobileLayout || e.pointerType === 'touch' || mqReduced.matches || isPaused) return;
      const r = dom.primaryCta.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      const max = CONFIG.interaction.magneticMaxPx;
      dom.primaryCta.style.setProperty('--mag-x', `${(dx * max).toFixed(2)}px`);
      dom.primaryCta.style.setProperty('--mag-y', `${(dy * max).toFixed(2)}px`);
    }
    dom.primaryCta.addEventListener('pointermove', onPrimaryMove);

    const onPrimaryEnter = () => {
      probo3D?.glanceAt(-20, -5, true);
    };
    const onPrimaryLeave = () => {
      dom.primaryCta.style.setProperty('--mag-x', '0px');
      dom.primaryCta.style.setProperty('--mag-y', '0px');
      probo3D?.glanceAt(null, null, false);
    };
    dom.primaryCta.addEventListener('pointerenter', onPrimaryEnter);
    dom.primaryCta.addEventListener('focus', onPrimaryEnter);
    dom.primaryCta.addEventListener('pointerleave', onPrimaryLeave);
    dom.primaryCta.addEventListener('blur', onPrimaryLeave);

    const CARD_GLANCE = {
      browser: [-16, 8],
      phone: [15, 5],
      flow: [-16, -4],
      all: [-16, 3],
    };

    let idleInspectTimer = null;
    let idleCardCursor = 0;
    const IDLE_INSPECT_TARGETS = [
      { key: 'browser', yaw: -18, pitch: 5 },
      { key: 'flow', yaw: -16, pitch: -4 },
      { key: 'phone', yaw: 15, pitch: 5 },
    ];

    function clearIdleInspect() {
      if (idleInspectTimer) {
        clearTimeout(idleInspectTimer);
        idleInspectTimer = null;
      }
      dom.buildCards.forEach(card => card.classList.remove('is-probo-inspecting'));
    }

    function highlightChipTarget(targetKey, highlightDom = true) {
      clearIdleInspect();
      dom.buildCards.forEach(card => {
        const key = card.dataset.buildCard;
        const match = targetKey === 'all' || targetKey === key;
        card.classList.toggle('is-highlighted', highlightDom && !!targetKey && match);
      });
      if (!introDone || isPaused || waveReturnTimer || probo3D?.state.emote) return;
      if (targetKey && CARD_GLANCE[targetKey]) {
        const [yaw, pitch] = CARD_GLANCE[targetKey];
        probo3D?.setExpression('curious');
        probo3D?.glanceAt(yaw, pitch, false);
      } else {
        probo3D?.setExpression('neutral');
        probo3D?.glanceAt(null, null, false);
      }
    }

    const chipHandlers = dom.chips.map(chip => {
      const key = chip.dataset.chip;
      const enter = () => highlightChipTarget(key, true);
      const leave = () => highlightChipTarget(null, false);
      chip.addEventListener('pointerenter', enter);
      chip.addEventListener('focus', enter);
      chip.addEventListener('pointerleave', leave);
      chip.addEventListener('blur', leave);
      return { chip, enter, leave };
    });

    const cardHandlers = dom.buildCards.map(card => {
      const key = card.dataset.buildCard;
      const enter = () => highlightChipTarget(key, false);
      const leave = () => highlightChipTarget(null, false);
      card.addEventListener('pointerenter', enter);
      card.addEventListener('focusin', enter);
      card.addEventListener('pointerleave', leave);
      card.addEventListener('focusout', leave);
      return { card, enter, leave };
    });

    function onWindowPointerMove(e) {
      if (isMobileLayout || e.pointerType === 'touch' || !isHeroVisible) return;
      lastPointerTime = performance.now();
      if (idleInspectTimer) {
        clearIdleInspect();
        if (!probo3D?.state.emote) {
          probo3D?.glanceAt(null, null, false);
          probo3D?.setExpression('neutral');
        }
      }
      if (probo3D && !isPaused) {
        const r = dom.proboBtn.getBoundingClientRect();
        const cx = r.left + r.width * 0.5;
        const cy = r.top + r.height * 0.38;
        const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.45)));
        const ny = Math.max(-1, Math.min(1, -(e.clientY - cy) / (window.innerHeight * 0.45)));
        probo3D.setPointerNormalized(nx, ny);
      }
    }
    if (!isMobileLayout) {
      window.addEventListener('pointermove', onWindowPointerMove, { passive: true });
    }

    const onProboEnter = () => {
      if (!introDone || isPaused || waveReturnTimer || probo3D?.state.emote) return;
      clearIdleInspect();
      probo3D?.setExpression('curious');
      probo3D?.glanceAt(5, 4, false);
    };
    const onProboLeave = () => {
      if (!introDone || isPaused || waveReturnTimer || probo3D?.state.emote) return;
      probo3D?.setExpression('neutral');
      probo3D?.glanceAt(null, null, false);
    };
    const onProboClick = () => {
      if (!introDone || (masterTL && masterTL.progress() < 1) || isPaused) return;
      clearIdleInspect();
      clearWaveReturn();
      clearTimeout(bubbleTimer);
      if (dom.proboBubble.classList.contains('is-visible')) {
        dom.proboBubble.classList.remove('is-visible');
        return;
      }
      probo3D?.triggerEmote();
      dom.proboBubble.textContent = "Hi, I'm Probo.";
      dom.proboBubble.classList.add('is-visible');
      bubbleTimer = setTimeout(() => {
        dom.proboBubble.classList.remove('is-visible');
      }, CONFIG.interaction.bubbleDurationMs);
    };

    dom.proboBtn.addEventListener('pointerenter', onProboEnter);
    dom.proboBtn.addEventListener('pointerleave', onProboLeave);
    dom.proboBtn.addEventListener('click', onProboClick);

    const idleInterval =
      !isLowTier && seekTimeParam === null
        ? setInterval(() => {
            if (
              !introDone ||
              isPaused ||
              !isHeroVisible ||
              mqReduced.matches ||
              !probo3D ||
              probo3D.state.emote ||
              waveReturnTimer ||
              dom.proboBubble?.classList.contains('is-visible') ||
              dom.buildCards.some(c => c.classList.contains('is-highlighted'))
            ) {
              return;
            }
            if (performance.now() - lastPointerTime > CONFIG.interaction.idleLookAroundSec * 1000) {
              lastPointerTime = performance.now();
              clearIdleInspect();
              const target = IDLE_INSPECT_TARGETS[idleCardCursor % IDLE_INSPECT_TARGETS.length];
              idleCardCursor += 1;
              const targetCard = dom.buildCards.find(c => c.dataset.buildCard === target.key);
              targetCard?.classList.add('is-probo-inspecting');
              probo3D.setExpression('curious');
              probo3D.glanceAt(target.yaw, target.pitch, false);
              idleInspectTimer = setTimeout(() => {
                idleInspectTimer = null;
                dom.buildCards.forEach(c => c.classList.remove('is-probo-inspecting'));
                if (!cancelled && !probo3D?.state.emote) {
                  probo3D?.glanceAt(null, null, false);
                  probo3D?.setExpression('neutral');
                }
              }, 1600);
            }
          }, 1000)
        : null;

    /* REALISTIC PRODUCT UI CARD MODULES (Web, Mobile, AI Flow) */
    const cardControllers = [];
    const staticMode = isLowTier || forceNoIntro || mqReduced.matches || seekTimeParam !== null;
    const staticCards = staticMode || isMobileLayout;
    let proboFlightStarted = staticMode;
    let cardsMounted = false;
    let webMounted = false;
    let webOrdersMounted = false;
    let webCard = null;
    let phoneMounted = false;
    let flowMounted = false;

    function mountNextCard() {
      if (cardsMounted || cancelled) return false;
      const startPausedUntilPop = !staticCards && !hadSeenIntro && !introDone;
      const initialPaused = staticCards || startPausedUntilPop || !introDone;
      if (!webMounted) {
        webMounted = true;
        const deferOrders = !staticCards && !mqReduced.matches;
        const { mountWebCard } = require('../lib/card-web');
        webCard = mountWebCard(qs('[data-card-mount="web"]'), {
          paused: initialPaused,
          reducedMotion: staticCards,
          deferOrders,
        });
        if (!deferOrders) webOrdersMounted = true;
        if (staticCards || mqReduced.matches) webCard.showStaticFinal();
        cardControllers.push(webCard);
        return true;
      }
      if (!webOrdersMounted) {
        webOrdersMounted = true;
        webCard?.completeMount();
        return true;
      }
      if (!phoneMounted) {
        phoneMounted = true;
        const { mountPhoneCard } = require('../lib/card-phone');
        const c = mountPhoneCard(qs('[data-card-mount="phone"]'), {
          paused: initialPaused,
          reducedMotion: staticCards,
          staticFinal: staticCards,
        });
        if (staticCards || mqReduced.matches) c.showStaticFinal();
        cardControllers.push(c);
        return true;
      }
      if (!flowMounted) {
        flowMounted = true;
        const { mountFlowCard } = require('../lib/card-flow');
        const c = mountFlowCard(qs('[data-card-mount="flow"]'), {
          paused: initialPaused,
          reducedMotion: staticCards,
          staticFinal: staticCards,
        });
        if (staticCards || mqReduced.matches) c.showStaticFinal();
        cardControllers.push(c);
        cardsMounted = true;
        return false;
      }
      cardsMounted = true;
      return false;
    }

    function ensureCardsMounted() {
      while (!cardsMounted && !cancelled) {
        if (!mountNextCard()) break;
      }
      webCard?.completeMount();
    }

    let cardsRevealTimer = null;
    let cardsRevealed = false;
    const clearCardsRevealTimer = () => {
      if (cardsRevealTimer) {
        clearTimeout(cardsRevealTimer);
        cardsRevealTimer = null;
      }
    };

    function revealCards(immediate = false) {
      if (cancelled) return;
      ensureCardsMounted();
      clearCardsRevealTimer();
      const shouldStatic = staticCards || mqReduced.matches;
      if (immediate) {
        cardsRevealed = true;
        dom.buildCardsWrap?.setAttribute('data-reveal', 'done');
        if (shouldStatic) {
          cardControllers.forEach(c => c.showStaticFinal());
        } else if (!isPaused) {
          cardControllers.forEach(c => c.resume());
        }
        return;
      }
      if (cardsRevealed) return;
      cardsRevealed = true;
      dom.buildCardsWrap?.setAttribute('data-reveal', 'revealing');
      if (!isMobileLayout && !isPaused && !mqReduced.matches && seekTimeParam === null) {
        cardControllers.forEach(c => c.resume());
      }
      cardsRevealTimer = setTimeout(() => {
        cardsRevealTimer = null;
        if (!cancelled) {
          dom.buildCardsWrap?.setAttribute('data-reveal', 'done');
        }
      }, 1100);
    }

    let heroIO = null;
    if (typeof IntersectionObserver !== 'undefined' && dom.hero) {
      heroIO = new IntersectionObserver(
        entries => {
          for (const entry of entries) {
            if (!entry.isIntersecting) {
              isHeroVisible = false;
              dom.hero.classList.add('is-offscreen');
              if (!isMobileLayout && dom.dustCanvas) {
                dom.dustCanvas.style.opacity = '0';
                dustCtx?.clearRect(0, 0, dustW || dom.dustCanvas.width, dustH || dom.dustCanvas.height);
              }
              syncPauseState();
            } else {
              isHeroVisible = true;
              dom.hero.classList.remove('is-offscreen');
              syncPauseState();
            }
          }
        },
        { threshold: 0.05 }
      );
      heroIO.observe(dom.hero);
    }

    const onReducedMotionChange = e => {
      if (e.matches) {
        revealCards(true);
      }
      syncPauseState();
    };
    mqReduced.addEventListener?.('change', onReducedMotionChange);

    function syncPauseState() {
      isPaused = document.hidden;
      const active = !isPaused && isHeroVisible;
      probo3D?.setPaused(!active || !proboFlightStarted);
      if (seekTimeParam === null) masterTL?.paused(!active);

      if (!isMobileLayout && !isHeroVisible) {
        if (dom.dustCanvas) dom.dustCanvas.style.opacity = '0';
        dustCtx?.clearRect(0, 0, dustW || dom.dustCanvas.width, dustH || dom.dustCanvas.height);
      }

      if (isPaused) {
        dom.primaryCta?.style.setProperty('--mag-x', '0px');
        dom.primaryCta?.style.setProperty('--mag-y', '0px');
        if (introDone && dom.primaryCta) {
          if (gsap) {
            gsap.set(dom.primaryCta, { x: 0, y: 0, clearProps: 'transform' });
          } else {
            dom.primaryCta.style.transform = '';
          }
        }
      }

      if (!active || mqReduced.matches) {
        cardControllers.forEach(c => c.pause());
        if (dustRafId) cancelAnimationFrame(dustRafId);
        dustRafId = null;
        applyScrollEffects(window.scrollY);
      } else {
        if (!isMobileLayout && !isLowTier && (cardsRevealed || introDone) && !forceNoIntro && seekTimeParam === null) {
          cardControllers.forEach(c => c.resume());
        }
        if (!isMobileLayout && introStarted && proboFlightStarted && !dustRafId && seekTimeParam === null) {
          dustRafId = requestAnimationFrame(renderDustFrame);
        }
        applyScrollEffects(window.scrollY);
      }
    }
    document.addEventListener('visibilitychange', syncPauseState);

    /* 4. THE CENTERPIECE INTRO ANIMATION TIMELINE */
    const flightProxy = {
      y: 0,
      pitch: 0,
      yaw: 0,
      scaleX: 1,
      scaleY: 1,
      scaleZ: 1,
      airRatio: 0,
      opacity: 0,
    };

    const flightResizeObserver = !isLowTier && typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(entries => {
          if (fallbackActive) return;
          const cr = entries[0]?.contentRect;
          if (cr && Math.round(cr.width) === lastStageW && Math.round(cr.height) === lastStageH) return;
          measureFlightBounds();
          applyFlightState();
        })
      : null;
    if (flightResizeObserver && dom.stageCol) {
      flightResizeObserver.observe(dom.stageCol);
    }

    function applyFlightState() {
      if (fallbackActive) return;
      if (!flightMetrics) measureFlightBounds();
      const { stageH } = flightMetrics;
      const yPx = -flightProxy.y * stageH * 0.3;
      const op = Math.max(0, Math.min(1, flightProxy.opacity));
      dom.proboBtn.style.opacity = op.toFixed(3);
      dom.proboBtn.style.visibility = op > 0.002 ? 'visible' : 'hidden';

      if (probo3D) {
        dom.proboBtn.style.transform = `translate3d(0, ${yPx.toFixed(1)}px, 0)`;
        probo3D.setFlight({
          pitch: flightProxy.pitch,
          yaw: flightProxy.yaw,
          scaleX: flightProxy.scaleX,
          scaleY: flightProxy.scaleY,
          scaleZ: flightProxy.scaleZ,
          airRatio: flightProxy.airRatio,
          cameraDip: 0,
        });
      } else {
        const rotDeg = -flightProxy.yaw * 0.25 + flightProxy.pitch * 0.6;
        dom.proboBtn.style.transform = `translate3d(0, ${yPx.toFixed(1)}px, 0) rotate(${rotDeg.toFixed(2)}deg) scale(${flightProxy.scaleX.toFixed(3)}, ${flightProxy.scaleY.toFixed(3)})`;
      }
    }

    const easePower2Out = gsap ? gsap.parseEase('power2.out') : t => 1 - (1 - t) * (1 - t);
    const easePower2In = gsap ? gsap.parseEase('power2.in') : t => t * t;

    function computeFlightState(t) {
      const I = CONFIG.intro;
      const absorbEnd = I.fallDur + I.absorbDur;
      const settleEnd = absorbEnd + I.settleDur;

      flightProxy.pitch = 0;
      flightProxy.yaw = 0;

      if (t <= 0) {
        flightProxy.opacity = 0;
        flightProxy.y = I.dropY;
        flightProxy.airRatio = 1;
        flightProxy.scaleX = 1;
        flightProxy.scaleY = 1;
        flightProxy.scaleZ = 1;
      } else if (t < I.fallDur) {
        const u = t / I.fallDur;
        const y = I.dropY * (1 - easePower2In(u));
        flightProxy.y = y;
        flightProxy.airRatio = y / I.dropY;
        flightProxy.opacity = easePower2Out(Math.min(1, t / I.fadeDur));
        flightProxy.scaleX = 1;
        flightProxy.scaleY = 1;
        flightProxy.scaleZ = 1;
      } else if (t < absorbEnd) {
        const u = (t - I.fallDur) / I.absorbDur;
        const e = easePower2Out(u);
        flightProxy.y = 0;
        flightProxy.airRatio = 0;
        flightProxy.opacity = 1;
        flightProxy.scaleY = 1 + (0.975 - 1) * e;
        flightProxy.scaleX = 1 + (1.012 - 1) * e;
        flightProxy.scaleZ = flightProxy.scaleX;
      } else if (t < settleEnd) {
        const uSec = t - absorbEnd;
        const w = 10;
        const norm = 1 - (1 + w * I.settleDur) * Math.exp(-w * I.settleDur);
        const damped = (1 - (1 + w * uSec) * Math.exp(-w * uSec)) / norm;
        flightProxy.y = 0;
        flightProxy.airRatio = 0;
        flightProxy.opacity = 1;
        flightProxy.scaleY = 0.975 + (1 - 0.975) * damped;
        flightProxy.scaleX = 1.012 + (1 - 1.012) * damped;
        flightProxy.scaleZ = flightProxy.scaleX;
      } else {
        flightProxy.y = 0;
        flightProxy.airRatio = 0;
        flightProxy.opacity = 1;
        flightProxy.scaleX = 1;
        flightProxy.scaleY = 1;
        flightProxy.scaleZ = 1;
      }
    }

    let masterTL = null;
    let preIntroStylesASet = false;
    let preIntroStylesBSet = false;
    let preIntroStylesCSet = false;
    const copyAlreadyRevealed = seekTimeParam === null;

    let mobileHeroImg = null;
    function ensureMobileHeroImg() {
      if (typeof window === 'undefined' || !dom.proboBtn?.parentElement) return null;
      if (mobileHeroImg && mobileHeroImg.isConnected) return mobileHeroImg;
      const existing = dom.proboBtn.parentElement.querySelector('.probo-hero-mobile-img');
      if (existing) {
        mobileHeroImg = existing;
        return existing;
      }
      const img = document.createElement('img');
      img.className = 'probo-hero-mobile-img';
      img.src = '/probo-hero-mobile.webp';
      img.alt = '';
      img.setAttribute('aria-hidden', 'true');
      img.width = 800;
      img.height = 800;
      img.loading = 'eager';
      img.decoding = 'async';
      img.setAttribute('fetchpriority', 'high');
      dom.proboBtn.parentElement.insertBefore(img, dom.proboBtn);
      mobileHeroImg = img;
      return img;
    }
    if (window.innerWidth <= 768) ensureMobileHeroImg();

    function activateFallbackStage() {
      if (cancelled) return;
      fallbackActive = true;
      clearWaveReturn();
      clearIdleInspect();
      if (masterTL) {
        masterTL.kill();
        masterTL = null;
      }
      if (probo3D) {
        const prev = probo3D;
        probo3D = null;
        prev.destroy?.();
      }
      if (dom.proboMount) {
        const staleCanvas = dom.proboMount.querySelector('canvas');
        if (staleCanvas) staleCanvas.remove();
      }
      ensureMobileHeroImg();
      if (dom.proboBtn) {
        dom.proboBtn.classList.remove('has-webgl');
        dom.proboBtn.classList.add('has-fallback');
        dom.proboBtn.style.opacity = '1';
        dom.proboBtn.style.visibility = 'visible';
        dom.proboBtn.style.transform = 'translate3d(0, 0, 0)';
      }
      [dom.eyebrow, ...dom.h1Lines, dom.subhead, dom.primaryCta, dom.secondaryCta, ...dom.chips].forEach(el => {
        if (!el) return;
        el.style.opacity = '';
        el.style.visibility = '';
        el.style.transform = '';
      });
      dom.shimmer?.classList.add('is-shimmering');

      revealCards(true);

      proboFlightStarted = true;
      introStarted = true;
      introDone = true;
      document.documentElement.classList.remove('js-intro-pending', 'is-intro-active');
    }

    function setPreIntroStylesA() {
      if (preIntroStylesASet || cancelled || isLowTier || !gsap) return;
      preIntroStylesASet = true;
      if (!flightMetrics) measureFlightBounds();
      if (!copyAlreadyRevealed) {
        gsap.set(dom.eyebrow, { autoAlpha: 0, y: 12 });
        gsap.set(dom.h1Lines, { autoAlpha: 1, y: 0, yPercent: 112 });
      } else {
        dom.shimmer?.classList.add('is-shimmering');
      }
    }

    function setPreIntroStylesB() {
      if (preIntroStylesBSet || cancelled || isLowTier || !gsap) return;
      preIntroStylesBSet = true;
      if (!flightMetrics) measureFlightBounds();
      if (!copyAlreadyRevealed) {
        gsap.set(dom.subhead, { autoAlpha: 0, y: 16 });
        gsap.set([dom.primaryCta, dom.secondaryCta], { autoAlpha: 0, y: 14 });
      }
    }

    function setPreIntroStylesC() {
      if (preIntroStylesCSet || cancelled || isLowTier || !gsap) return;
      preIntroStylesCSet = true;
      if (!flightMetrics) measureFlightBounds();
      if (!copyAlreadyRevealed) {
        gsap.set(dom.chips, { autoAlpha: 0, y: 10 });
      }
      computeFlightState(0);
      applyFlightState();
      document.documentElement.classList.add('is-intro-active');
    }

    function setPreIntroStyles() {
      setPreIntroStylesA();
      setPreIntroStylesB();
      setPreIntroStylesC();
    }

    function buildIntroTimeline() {
      if (isLowTier || fallbackActive) {
        activateFallbackStage();
        return;
      }
      const I = CONFIG.intro;
      const mobileDirectStage = isMobileLayout && seekTimeParam === null;
      const scrolledAwayBeforeIntro = !isHeroVisible && seekTimeParam === null;

      if (forceNoIntro || mqReduced.matches || mobileDirectStage || scrolledAwayBeforeIntro || !gsap) {
        proboFlightStarted = true;
        revealCards(true);
        dom.shimmer?.classList.add('is-shimmering');
        introDone = true;
        document.documentElement.classList.remove('js-intro-pending', 'is-intro-active');
        computeFlightState(99);
        applyFlightState();
        if (mobileDirectStage && !forceNoIntro && !mqReduced.matches && isHeroVisible) {
          probo3D?.setPose('wave', 0.34);
          clearWaveReturn();
          waveReturnTimer = setTimeout(() => {
            waveReturnTimer = null;
            if (!cancelled && !probo3D?.state.emote) {
              probo3D?.setPose('idle', 0.55);
              probo3D?.setExpression('neutral');
            }
          }, I.waveHoldSec * 1000);
        } else {
          probo3D?.setPose('idle', 0.1);
          probo3D?.setExpression('neutral');
        }
        return;
      }

      sessionStorage.setItem('pv_hero_intro_seen', '1');
      setPreIntroStyles();
      document.documentElement.classList.add('is-intro-active');
      document.documentElement.classList.remove('js-intro-pending');
      gsap.ticker?.tick?.();

      proboFlightStarted = true;
      if (seekTimeParam !== null) {
        revealCards(true);
      } else if (!cardsRevealed) {
        revealCards(false);
      }

      const tl = gsap.timeline({
        onUpdate: () => {
          computeFlightState(tl.time());
          applyFlightState();
        },
        onComplete: () => {
          proboFlightStarted = true;
          introDone = true;
          performance.mark('hero:intro:settled');
          document.documentElement.classList.remove('is-intro-active');
          computeFlightState(99);
          applyFlightState();
          if (!waveReturnTimer && !probo3D?.state.emote) {
            probo3D?.setPose('idle', 0.55);
            probo3D?.setExpression('neutral');
          }
          syncPauseState();
        },
      });
      masterTL = tl;

      const flightTotalDur = I.fallDur + I.absorbDur + I.settleDur;
      tl.to({}, { duration: flightTotalDur }, 0);

      if (!copyAlreadyRevealed) {
        tl.to(dom.eyebrow, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'expo.out' }, I.eyebrowAt);
        tl.to(
          dom.h1Lines,
          {
            autoAlpha: 1,
            y: 0,
            yPercent: 0,
            duration: I.h1Duration,
            ease: 'expo.out',
            stagger: I.h1Stagger,
            onStart: () => {
              dom.shimmer?.classList.add('is-shimmering');
            },
          },
          I.eyebrowAt + 0.03
        );

        const subheadStartAt = seekTimeParam !== null ? 0.32 : I.subheadAt;
        const ctasStartAt = seekTimeParam !== null ? 0.44 : I.ctasAt;
        tl.to(dom.subhead, { autoAlpha: 1, y: 0, duration: 0.44, ease: 'power2.out' }, subheadStartAt);

        tl.to(
          [dom.primaryCta, dom.secondaryCta],
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
            ease: 'power2.out',
            stagger: 0.06,
          },
          ctasStartAt
        );
      }

      if (seekTimeParam === null) {
        probo3D?.setPose('descend', 0.01);
        probo3D?.setExpression('curious');
      }

      tl.call(
        () => {
          probo3D?.setPose('descend', 0.01);
          probo3D?.setExpression('curious');
        },
        null,
        0
      );

      tl.call(
        () => {
          probo3D?.setPose('land', 0.1);
          probo3D?.setExpression('happy');
        },
        null,
        Math.max(0.01, I.fallDur - 0.06)
      );

      tl.call(
        () => {
          probo3D?.setPose('idle', 0.45);
        },
        null,
        I.fallDur + I.absorbDur
      );

      tl.call(
        () => {
          probo3D?.setPose('wave', 0.34);
          if (seekTimeParam === null) {
            clearWaveReturn();
            waveReturnTimer = setTimeout(() => {
              waveReturnTimer = null;
              if (!cancelled && !probo3D?.state.emote) {
                probo3D?.setPose('idle', 0.55);
                probo3D?.setExpression('neutral');
              }
            }, I.waveHoldSec * 1000);
          }
        },
        null,
        I.waveAt
      );

      if (!copyAlreadyRevealed) {
        tl.to(
          dom.chips,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.42,
            ease: 'power2.out',
            stagger: 0.04,
          },
          I.chipsAt
        );
      }

      if (seekTimeParam !== null && !Number.isNaN(seekTimeParam)) {
        tl.pause(seekTimeParam);
        computeFlightState(seekTimeParam);
        if (seekTimeParam < I.fallDur - 0.06) {
          probo3D?.setPose('descend', 0.01);
          probo3D?.setExpression('curious');
        } else if (seekTimeParam < I.fallDur + I.absorbDur) {
          probo3D?.setPose('land', 0.01);
          probo3D?.setExpression('happy');
        } else if (seekTimeParam < I.waveAt) {
          probo3D?.setPose('idle', 0.01);
          probo3D?.setExpression('neutral');
        } else if (seekTimeParam < I.waveAt + I.waveHoldSec) {
          probo3D?.setPose('wave', 0.01);
        } else {
          probo3D?.setPose('idle', 0.01);
          probo3D?.setExpression('neutral');
        }
        applyFlightState();
        probo3D?.renderOnce(0.12, 8);
      }
    }

    function skipIntro(e) {
      if (introDone || !masterTL || !gsap || seekTimeParam !== null) return;
      if (e.type === 'keydown' && ['Tab', 'Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return;
      clearWaveReturn();
      proboFlightStarted = true;
      revealCards(true);
      introDone = true;
      syncPauseState();
      gsap.to(masterTL, {
        progress: 1,
        duration: CONFIG.intro.skipDuration,
        ease: 'power2.out',
        onComplete: () => {
          clearWaveReturn();
          document.documentElement.classList.remove('is-intro-active');
          if (probo3D) probo3D.state.emote = null;
          probo3D?.setPose('idle', 0.3);
          probo3D?.setExpression('neutral');
        },
      });
    }

    if (!isLowTier) {
      ['pointerdown', 'wheel', 'keydown'].forEach(ev => {
        window.addEventListener(ev, skipIntro, { passive: true });
      });
    }

    /* 5. PRE-WARM 3D PROBO BEFORE STARTING INTRO TIMELINE (OR ZERO-VRAM LOW-TIER FALLBACK) */
    const mountAbort = new AbortController();
    let earlyWorkerTask = null;
    let idleTimer = 0;
    let mobileWatchdogTimer = 0;

    function ensureIntroStarted() {
      if (introStarted || cancelled) return;
      introStarted = true;
      if (staticMode || isMobileLayout) revealCards(true);
      buildIntroTimeline();
      syncPauseState();
    }

    if (isLowTier) {
      activateFallbackStage();
      syncPauseState();
    } else {
      const isMobileSettled = isMobileLayout && seekTimeParam === null;
      if (isMobileSettled) {
        revealCards(true);
      }
      const isAnimatedIntro = !forceNoIntro && !mqReduced.matches && seekTimeParam === null && !isMobileSettled;
      const prepSteps = isAnimatedIntro
        ? [
            setPreIntroStylesA,
            setPreIntroStylesB,
            setPreIntroStylesC,
            mountNextCard,
            mountNextCard,
            mountNextCard,
            () => {
              mountNextCard();
              revealCards(false);
            },
          ]
        : [mountNextCard, mountNextCard, mountNextCard, mountNextCard];
      let stepIdx = 0;
      const runPrepStep = () => {
        if (cancelled || introStarted || stepIdx >= prepSteps.length) return false;
        prepSteps[stepIdx++]();
        return stepIdx < prepSteps.length;
      };

      if (isMobileSettled) {
        const watchdogMs = 4500;
        mobileWatchdogTimer = window.setTimeout(() => {
          if (!cancelled && !probo3D && !fallbackActive) {
            mountAbort.abort();
            earlyWorkerTask?.cancel();
            activateFallbackStage();
            syncPauseState();
          }
        }, watchdogMs);
      }

      earlyWorkerTask = workerMod?.acquireProboWorkerTask({ smudge: false, lod: proboLod });
      idleTimer = setTimeout(async () => {
        if (cancelled) {
          earlyWorkerTask.cancel();
          return;
        }
        try {
          const { mountProbo } = proboMod;
          const instance = await mountProbo(dom.proboMount, {
            manualLoop: seekTimeParam !== null,
            preserveDrawingBuffer: seekTimeParam !== null,
            posterCutout: false,
            startPaused: true,
            lod: proboLod,
            overscan: proboOverscan,
            onContextLost: () => activateFallbackStage(),
            acceptContext: gl => deviceProfile.reason === 'query-override' || !isLowEndRenderer(gl),
            allowWeakRenderer: deviceProfile.reason === 'query-override',
            mainThread: bootParams.get('render') === 'main',
            signal: mountAbort.signal,
            onIdlePoll: runPrepStep,
            workerTask: earlyWorkerTask,
          });
          clearTimeout(mobileWatchdogTimer);
          if (cancelled || fallbackActive) {
            instance?.destroy?.();
            return;
          }
          if (!instance) {
            activateFallbackStage();
            return;
          }
          if (proboOverscan !== 0.25 && instance.canvas) {
            const pct = proboOverscan * 100;
            const sizePct = 100 + pct * 2;
            instance.canvas.style.left = `-${pct}%`;
            instance.canvas.style.top = `-${pct}%`;
            instance.canvas.style.setProperty('width', `${sizePct}%`, 'important');
            instance.canvas.style.setProperty('height', `${sizePct}%`, 'important');
          }
          probo3D = instance;
          const syncT = seekTimeParam !== null ? seekTimeParam : isMobileSettled ? 99 : masterTL ? masterTL.time() : 0;
          computeFlightState(syncT);
          applyFlightState();
          performance.mark('probo:first-frame:start');
          await probo3D.renderOnce(0);
          // Give the first live frame a presentation opportunity while hidden.
          await new Promise(resolve => requestAnimationFrame(resolve));
          if (cancelled || fallbackActive) return;
          if (forceNoIntro || mqReduced.matches || isMobileSettled) {
            ensureIntroStarted();
            await probo3D?.renderOnce(0);
          }
          if (dom.proboMount) {
            dom.proboMount.style.backgroundImage = '';
          }
          dom.proboBtn.classList.remove('has-fallback');
          dom.proboBtn.classList.add('has-webgl');
          performance.mark('probo:first-frame');
          performance.measure('probo:first-frame', 'probo:first-frame:start', 'probo:first-frame');
        } catch (err) {
          clearTimeout(mobileWatchdogTimer);
          console.error('Probo could not initialize', err);
          probo3D = null;
          if (!cancelled) {
            activateFallbackStage();
            return;
          }
        }
        if (cancelled || fallbackActive) return;
        ensureIntroStarted();
        if (seekTimeParam !== null && probo3D) {
          computeFlightState(seekTimeParam);
          applyFlightState();
          probo3D.renderOnce(0.25);
          probo3D.renderOnce(0.25);
        }
      }, 0);
    }

    return () => {
      cancelled = true;
      mountAbort.abort();
      earlyWorkerTask?.cancel();
      if (!introDone && !hadSeenIntro) {
        sessionStorage.removeItem('pv_hero_intro_seen');
      }
      clearTimeout(idleTimer);
      clearTimeout(mobileWatchdogTimer);
      clearTimeout(bubbleTimer);
      clearCardsRevealTimer();
      clearWaveReturn();
      clearIdleInspect();
      document.documentElement.classList.remove('is-intro-active');
      if (idleInterval) clearInterval(idleInterval);
      if (dustRafId) cancelAnimationFrame(dustRafId);
      window.removeEventListener('scroll', onWindowScroll);
      window.removeEventListener('resize', initDust);
      window.removeEventListener('pointermove', onWindowPointerMove);
      ['pointerdown', 'wheel', 'keydown'].forEach(ev => {
        window.removeEventListener(ev, skipIntro);
      });
      document.removeEventListener('keydown', onDocKeydown);
      dom.menuToggle?.removeEventListener('click', onMenuToggleClick);
      dom.sheetLinks.forEach(link => link.removeEventListener('click', onSheetLinkClick));
      dom.primaryCta?.removeEventListener('pointermove', onPrimaryMove);
      dom.primaryCta?.removeEventListener('pointerenter', onPrimaryEnter);
      dom.primaryCta?.removeEventListener('focus', onPrimaryEnter);
      dom.primaryCta?.removeEventListener('pointerleave', onPrimaryLeave);
      dom.primaryCta?.removeEventListener('blur', onPrimaryLeave);
      chipHandlers.forEach(({ chip, enter, leave }) => {
        chip.removeEventListener('pointerenter', enter);
        chip.removeEventListener('focus', enter);
        chip.removeEventListener('pointerleave', leave);
        chip.removeEventListener('blur', leave);
      });
      cardHandlers.forEach(({ card, enter, leave }) => {
        card.removeEventListener('pointerenter', enter);
        card.removeEventListener('focusin', enter);
        card.removeEventListener('pointerleave', leave);
        card.removeEventListener('focusout', leave);
      });
      dom.proboBtn?.removeEventListener('pointerenter', onProboEnter);
      dom.proboBtn?.removeEventListener('pointerleave', onProboLeave);
      dom.proboBtn?.removeEventListener('click', onProboClick);
      mqReduced.removeEventListener?.('change', onReducedMotionChange);
      document.removeEventListener('visibilitychange', syncPauseState);
      dom.hero?.classList.remove('is-offscreen');
      if (dom.stageCol) dom.stageCol.style.transform = '';
      if (dom.heroCopy) {
        dom.heroCopy.style.transform = '';
        dom.heroCopy.style.opacity = '';
      }
      if (dom.dustCanvas) dom.dustCanvas.style.opacity = '';
      if (dom.proboMount) {
        dom.proboMount.style.backgroundImage = '';
        dom.proboMount.style.backgroundSize = '';
        dom.proboMount.style.backgroundPosition = '';
        dom.proboMount.style.backgroundRepeat = '';
      }
      if (mobileHeroImg) {
        mobileHeroImg.remove();
        mobileHeroImg = null;
      }
      heroIO?.disconnect();
      flightResizeObserver?.disconnect();
      masterTL?.kill();
      cardControllers.forEach(c => c.destroy());
      probo3D?.destroy?.();
      dom.proboBtn?.classList.remove('has-webgl', 'has-fallback');
    };
    }
  }, []);

  return null;
}
