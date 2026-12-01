'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import ProboCameo from '../shared/ProboCameo';
import Section from '../shared/Section';
import Reveal from '../shared/Reveal';
import { SERVICES_SUMMARY as SERVICES } from '../../content/services-summary';
import { trackEvent } from '../../lib/analytics';

const ServiceVisualPreview = dynamic(
  () => import('../cards/ServiceVisualPreview'),
  { ssr: false }
);

const PREVIEW_CAPTIONS = {
  architecture: 'System architecture & live sync',
  web: 'Operations & revenue web dashboard',
  phone: 'iOS & Android booking companion',
  roadmap: 'Six-week MVP scope & launch tracker',
  flow: 'Inbound lead AI workflow',
  'design-canvas': 'Interactive component & flow canvas',
  'seo-discovery': 'Search discovery & technical SEO inspector',
  'campaign-lab': 'Google Ads & Meta Ads campaign lab',
};

const DEFAULT_SERVICE_INSIGHT = {
  pose: 'present',
  role: 'Engineering Guide',
  shortLabel: 'this track',
  tip: 'Senior-led scoping with production milestones and clean source ownership.',
};

const PROBO_SERVICE_INSIGHTS = {
  'custom-software-development': {
    pose: 'builderStrategize',
    role: 'Systems Architect',
    shortLabel: 'custom software',
    tip: 'Lock data boundaries and two-way ERP/CRM sync contracts before building.',
  },
  'web-application-development': {
    pose: 'present',
    role: 'Web Engineering',
    shortLabel: 'web app',
    tip: 'Typed Next.js routes, role permissions, and sub-second dashboard state.',
  },
  'mobile-app-development': {
    pose: 'builderAssemble',
    role: 'Mobile Build',
    shortLabel: 'mobile app',
    tip: 'Shared domain logic with offline caching and smooth 60fps gestures.',
  },
  'mvp-development': {
    pose: 'thumbsUp',
    role: 'Launch Lead',
    shortLabel: 'startup MVP',
    tip: 'Narrow to the one workflow that proves traction inside six weeks.',
  },
  'ai-automation': {
    pose: 'think',
    role: 'Workflow Copilot',
    shortLabel: 'AI automation',
    tip: 'Keep retrieval cited and gate every external write with human review.',
  },
  'product-design': {
    pose: 'present',
    role: 'Product Systems',
    shortLabel: 'product design',
    tip: 'Interactive Figma prototypes mapped 1:1 to production UI tokens.',
  },
  'search-engine-optimization': {
    pose: 'seoExplore',
    role: 'Search Inspector',
    shortLabel: 'SEO audit',
    tip: 'Indexable SSR pages, structured schema, and Core Web Vitals in code.',
  },
  'paid-advertising': {
    pose: 'adsGoogle',
    role: 'Attribution Lab',
    shortLabel: 'paid ads',
    tip: 'Pair high-intent landing pages with server-side conversions from day one.',
  },
};

export default function ServicesSection({ services = SERVICES }) {
  const safeServices =
    Array.isArray(services) && services.length > 0 ? services : SERVICES;

  const layoutRef = useRef(null);
  const hoverTimerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState(0);
  const [mountedMobileIndices, setMountedMobileIndices] = useState(() => new Set([0]));
  const [mountedDesktopIndices, setMountedDesktopIndices] = useState(() => new Set([0]));
  const [previewReady, setPreviewReady] = useState(false);
  const [isDesktopViewport, setIsDesktopViewport] = useState(false);
  const [isOffscreen, setIsOffscreen] = useState(true);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  const ensureMobileMounted = idx => {
    if (idx < 0) return;
    setMountedMobileIndices(prev => {
      if (prev.has(idx)) return prev;
      const next = new Set(prev);
      next.add(idx);
      return next;
    });
  };

  const ensureDesktopMounted = idx => {
    if (idx < 0) return;
    setMountedDesktopIndices(prev => {
      if (prev.has(idx)) return prev;
      const next = new Set(prev);
      next.add(idx);
      return next;
    });
  };

  useEffect(() => {
    const el = layoutRef.current;
    if (!el || typeof window === 'undefined') return;

    const mqDesktop = window.matchMedia?.('(min-width: 961px)');
    const syncDesktop = () => setIsDesktopViewport(mqDesktop ? mqDesktop.matches : true);
    syncDesktop();
    mqDesktop?.addEventListener?.('change', syncDesktop);

    const mq =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncReduced = () => setIsReducedMotion(Boolean(mq?.matches));
    syncReduced();
    if (mq && typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', syncReduced);
    }

    let unlocked = false;
    let io = null;
    let proximityIo = null;
    let idleHandle = 0;
    let idleFallbackTimer = 0;
    let heroGateTimer = 0;
    let heroGateMo = null;
    let loadScheduled = false;
    const unlockPreviews = () => {
      if (unlocked) return;
      unlocked = true;
      setPreviewReady(true);
      heroGateMo?.disconnect();
      heroGateMo = null;
      if (heroGateTimer) {
        window.clearTimeout(heroGateTimer);
        heroGateTimer = 0;
      }
      proximityIo?.disconnect();
      proximityIo = null;
    };

    const scheduleIdleUnlock = () => {
      if (unlocked || loadScheduled) return;
      loadScheduled = true;
      if (typeof window.requestIdleCallback === 'function') {
        idleHandle = window.requestIdleCallback(unlockPreviews, { timeout: 1500 });
      } else {
        idleFallbackTimer = window.setTimeout(unlockPreviews, 300);
      }
    };

    const isHeroSettled = () => {
      const cls = document.documentElement.classList;
      return !cls.contains('js-intro-pending') && !cls.contains('is-intro-active');
    };

    const waitHeroThenIdle = () => {
      if (unlocked || loadScheduled) return;
      if (isHeroSettled() || window.scrollY > 40) {
        scheduleIdleUnlock();
        return;
      }
      if (typeof MutationObserver !== 'undefined') {
        heroGateMo = new MutationObserver(() => {
          if (isHeroSettled()) {
            heroGateMo?.disconnect();
            heroGateMo = null;
            scheduleIdleUnlock();
          }
        });
        heroGateMo.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ['class'],
        });
      }
      heroGateTimer = window.setTimeout(() => {
        heroGateTimer = 0;
        scheduleIdleUnlock();
      }, 6000);
    };

    if (document.readyState === 'complete') {
      waitHeroThenIdle();
    } else {
      window.addEventListener('load', waitHeroThenIdle, { once: true });
    }

    if (typeof IntersectionObserver !== 'undefined') {
      proximityIo = new IntersectionObserver(
        entries => {
          if (entries.some(entry => entry.isIntersecting)) {
            unlockPreviews();
          }
        },
        { rootMargin: '80px 0px' }
      );
      proximityIo.observe(el);

      io = new IntersectionObserver(
        entries => {
          for (const entry of entries) {
            setIsOffscreen(!entry.isIntersecting);
            if (entry.isIntersecting) unlockPreviews();
          }
        },
        { threshold: 0.05 }
      );
      io.observe(el);
    } else {
      unlockPreviews();
    }

    return () => {
      if (hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current);
        hoverTimerRef.current = null;
      }
      window.removeEventListener('load', waitHeroThenIdle);
      heroGateMo?.disconnect();
      if (heroGateTimer) {
        window.clearTimeout(heroGateTimer);
      }
      if (idleHandle && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleHandle);
      }
      if (idleFallbackTimer) {
        window.clearTimeout(idleFallbackTimer);
      }
      mqDesktop?.removeEventListener?.('change', syncDesktop);
      proximityIo?.disconnect();
      io?.disconnect();
      if (mq && typeof mq.removeEventListener === 'function') {
        mq.removeEventListener('change', syncReduced);
      }
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const syncHashTarget = () => {
      const rawHash = (window.location.hash || '').split('?')[0].toLowerCase();
      if (rawHash === '#seo-discovery') {
        const idx = safeServices.findIndex(
          s => s.slug === 'search-engine-optimization' || s.preview === 'seo-discovery'
        );
        if (idx >= 0) {
          setPreviewReady(true);
          ensureDesktopMounted(idx);
          setActiveIndex(idx);
          setMobileOpenIndex(idx);
          ensureMobileMounted(idx);
        }
      } else if (rawHash === '#campaign-lab' || rawHash === '#growth-flywheel') {
        const idx = safeServices.findIndex(
          s => s.slug === 'paid-advertising' || s.preview === 'campaign-lab'
        );
        if (idx >= 0) {
          setPreviewReady(true);
          ensureDesktopMounted(idx);
          setActiveIndex(idx);
          setMobileOpenIndex(idx);
          ensureMobileMounted(idx);
        }
      }
    };
    syncHashTarget();
    window.addEventListener('hashchange', syncHashTarget);
    window.addEventListener('popstate', syncHashTarget);
    return () => {
      window.removeEventListener('hashchange', syncHashTarget);
      window.removeEventListener('popstate', syncHashTarget);
    };
  }, [safeServices]);

  const globalPaused = isOffscreen || isReducedMotion;
  const activeService = safeServices[activeIndex] || safeServices[0];
  const activeCaption =
    PREVIEW_CAPTIONS[activeService?.preview] || 'Interactive product preview';
  const activeInsight =
    PROBO_SERVICE_INSIGHTS[activeService?.slug] || DEFAULT_SERVICE_INSIGHT;

  const cancelHoverIntent = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const handleActivate = idx => {
    cancelHoverIntent();
    setPreviewReady(true);
    ensureDesktopMounted(idx);
    setActiveIndex(idx);
  };

  const handlePointerEnter = idx => {
    cancelHoverIntent();
    setPreviewReady(true);
    if (idx === activeIndex) return;
    hoverTimerRef.current = setTimeout(() => {
      hoverTimerRef.current = null;
      ensureDesktopMounted(idx);
      setActiveIndex(idx);
    }, 65);
  };

  const handleMobileToggle = idx => {
    cancelHoverIntent();
    setPreviewReady(true);
    setActiveIndex(idx);
    ensureMobileMounted(idx);
    setMobileOpenIndex(prev => (prev === idx ? -1 : idx));
    const svc = safeServices[idx];
    if (svc) {
      trackEvent('service_preview_toggle', { slug: svc.slug, preview: svc.preview });
    }
  };

  return (
    <Section
      id="services"
      rhythm="spacious"
      heading="One team across software development, product design, AI & growth."
      intro="Design, software, AI systems and demand generation — hover or select any capability to inspect the live deliverable."
    >
      <span id="seo-discovery" className="pv-anchor-alias" aria-hidden="true" />
      <span id="campaign-lab" className="pv-anchor-alias" aria-hidden="true" />
      <span id="growth-flywheel" className="pv-anchor-alias" aria-hidden="true" />

      <div
        ref={layoutRef}
        className="pv-services-layout"
        data-active-index={activeIndex}
      >
        <Reveal className="pv-services-list">
          {safeServices.map((service, idx) => {
            const isActive = idx === activeIndex;
            const isMobileOpen = idx === mobileOpenIndex;
            const shouldMountMobile =
              previewReady && !isDesktopViewport && (isMobileOpen || mountedMobileIndices.has(idx));
            const mobilePanelId = `pv-service-mobile-preview-${service.slug}`;

            return (
              <div
                key={service.slug}
                className={`pv-service-row${isActive ? ' is-active' : ''}`}
                data-service-slug={service.slug}
              >
                <Link
                  href={`/services/${service.slug}`}
                  prefetch={false}
                  className="pv-service-row-link"
                  onPointerEnter={() => handlePointerEnter(idx)}
                  onPointerLeave={cancelHoverIntent}
                  onFocus={() => handleActivate(idx)}
                  onClick={() =>
                    trackEvent('service_row_click', {
                      slug: service.slug,
                      title: service.title,
                    })
                  }
                >
                  <span className="pv-service-marker" aria-hidden="true" />

                  <div className="pv-service-row-main">
                    <div className="pv-service-row-head">
                      <h3 className="pv-service-h3">{service.title}</h3>
                      <span className="pv-service-arrow" aria-hidden="true">
                        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path
                            d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </div>

                    <p className="pv-service-line">{service.shortLine}</p>

                    {Array.isArray(service.tags) && service.tags.length > 0 ? (
                      <ul
                        className="pv-service-tags"
                        aria-label={`${service.title} capabilities`}
                      >
                        {service.tags.map(tag => (
                          <li key={tag} className="pv-service-tag">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </Link>

                <div className="pv-service-row-actions">
                  <button
                    type="button"
                    className="pv-service-preview-toggle"
                    aria-expanded={isMobileOpen}
                    aria-controls={mobilePanelId}
                    onClick={() => handleMobileToggle(idx)}
                  >
                    <span>{isMobileOpen ? 'Hide preview' : 'Preview interface'}</span>
                  </button>
                </div>

                <div
                  id={mobilePanelId}
                  className={`pv-service-mobile-preview${isMobileOpen ? ' is-open' : ''}`}
                  aria-hidden={!isMobileOpen}
                >
                  <div className="pv-service-mobile-preview-inner">
                    {shouldMountMobile ? (
                      <div className="pv-service-mobile-showcase">
                        <ProboCameo
                          variant="service"
                          sceneKey={service.slug}
                          width={296}
                          height={222}
                          mobileStatic
                          caption={null}
                          className="pv-service-mobile-probo"
                        />
                        <div className="pv-service-mobile-card-wrap" data-preview-kind={service.preview}>
                          <ServiceVisualPreview
                            previewKind={service.preview}
                            paused={globalPaused || !isMobileOpen}
                          />
                        </div>
                      </div>
                    ) : isMobileOpen ? (
                      // Reserve the initial architecture preview's final layout
                      // while its interactive card module loads.
                      <div className="pv-service-mobile-showcase" aria-hidden="true">
                        <div className="pv-service-mobile-probo pv-service-probo-placeholder" />
                        <div className="pv-service-card-placeholder" />
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>

        <div className="pv-services-preview-col">
          <div className="pv-services-preview-sticky">
            <div className="pv-services-preview-header">
              <span className="pv-services-preview-caption">
                <span className="pv-services-preview-dot" />
                <span>{activeCaption}</span>
              </span>
              <span className="pv-services-preview-meta">
                {String(activeIndex + 1).padStart(2, '0')} / {String(safeServices.length).padStart(2, '0')}
              </span>
            </div>

            <div className="pv-services-probo-wrap">
              {previewReady && isDesktopViewport ? (
                <ProboCameo
                  variant="service"
                  sceneKey={activeService?.slug || 'custom-software-development'}
                  actionTrigger={activeIndex}
                  width={348}
                  height={261}
                  caption={null}
                  className="pv-services-probo-stage"
                />
              ) : null}
            </div>

            <div className="pv-services-preview-stage" aria-hidden="true">
              {previewReady && isDesktopViewport
                ? safeServices.map((service, idx) => {
                    const isLayerActive = idx === activeIndex;
                    const shouldMountDesktop =
                      isLayerActive || mountedDesktopIndices.has(idx);
                    if (!shouldMountDesktop) return null;
                    return (
                      <div
                        key={service.slug}
                        className={`pv-services-preview-layer${
                          isLayerActive ? ' is-active' : ''
                        }`}
                        data-preview-kind={service.preview}
                      >
                        <ServiceVisualPreview
                          previewKind={service.preview}
                          paused={globalPaused || !isLayerActive}
                        />
                      </div>
                    );
                  })
                : null}
            </div>

            <div className="pv-services-copilot" data-service-copilot={activeService?.slug}>
              <div className="pv-services-copilot-head">
                <span className="pv-services-copilot-role">{activeInsight.role}</span>
                {activeService?.slug ? (
                  <a
                    href={`#contact?service=${activeService.slug}`}
                    className="pv-services-copilot-cta"
                    onClick={() =>
                      trackEvent('service_copilot_scope', {
                        slug: activeService.slug,
                      })
                    }
                  >
                    <span>Scope {activeInsight.shortLabel}</span>
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                ) : null}
              </div>
              <p className="pv-services-copilot-tip">{activeInsight.tip}</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
