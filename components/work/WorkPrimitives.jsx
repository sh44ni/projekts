'use client';

import { ViewTransition, useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { RESPONSIVE_SIZES, RESPONSIVE_SRCSETS } from '../../lib/responsive-srcsets';
import { ArrowRightIcon } from './WorkStaticPrimitives';

/**
 * Interactive case-study stage: renders real shipped screens with accessible module switching,
 * or falls back to a clean architectural flow diagram when no captures exist.
 */
export function WorkPreviewVisual({
  entry,
  variant = 'featured',
  surface = 'hero',
  href,
  priority = false,
  tags = [],
}) {
  const uid = useId();
  const tabRefs = useRef([]);
  const preloadedRef = useRef(false);
  const swapTimerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(null);
  const [hasSwitched, setHasSwitched] = useState(false);
  const [motionDisabled, setMotionDisabled] = useState(false);

  useEffect(() => {
    preloadedRef.current = false;
  }, [entry?.slug]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setMotionDisabled(Boolean(mq?.matches));
    };
    sync();
    mq?.addEventListener?.('change', sync);
    return () => {
      mq?.removeEventListener?.('change', sync);
    };
  }, []);

  useEffect(
    () => () => {
      if (swapTimerRef.current) clearTimeout(swapTimerRef.current);
    },
    []
  );

  const heroVisual = entry?.heroVisual;
  const screens =
    Array.isArray(entry?.showcaseScreens) && entry.showcaseScreens.length > 0
      ? entry.showcaseScreens
      : heroVisual?.src
      ? [
          {
            id: 'primary',
            label: heroVisual.captionTitle || entry?.client || 'Interface',
            route: heroVisual.captionTitle || '',
            src: heroVisual.src,
            alt: heroVisual.alt || `${entry?.client || 'Project'} interface preview`,
            caption: '',
            width: heroVisual.width || 1440,
            height: heroVisual.height || 900,
          },
        ]
      : [];

  const safeIndex = screens.length > 0 ? Math.min(activeIndex, screens.length - 1) : 0;
  const activeScreen = screens[safeIndex] || null;
  const outgoingScreen =
    prevIndex !== null && prevIndex !== safeIndex ? screens[prevIndex] || null : null;
  const hasTabs = screens.length > 1;
  const shouldAnimateSwap = hasSwitched && !motionDisabled;
  const statusText = heroVisual?.status || (entry?.sample ? 'Preview' : 'Production');
  const routeText = activeScreen?.route || heroVisual?.captionTitle || entry?.client || 'System architecture';
  const panelId = `${uid}-stage-panel`;
  const pillTags = Array.isArray(tags) ? tags.slice(0, 4) : [];
  const gradId = `pvArchLine-${(entry?.slug || 'system').replace(/[^a-zA-Z0-9_-]/g, '')}-${variant}`;

  const warmOtherScreens = () => {
    if (preloadedRef.current || screens.length <= 1 || typeof window === 'undefined') return;
    preloadedRef.current = true;
    for (let i = 0; i < screens.length; i += 1) {
      if (i === safeIndex) continue;
      const src = screens[i]?.src;
      if (!src) continue;
      const img = new window.Image();
      img.decoding = 'async';
      img.src = src;
      img.decode?.().catch(() => {});
    }
  };

  const selectScreen = (nextIdx) => {
    if (nextIdx === safeIndex || nextIdx < 0 || nextIdx >= screens.length) return;
    warmOtherScreens();
    if (swapTimerRef.current) clearTimeout(swapTimerRef.current);
    if (!motionDisabled) {
      setPrevIndex(safeIndex);
      swapTimerRef.current = setTimeout(() => {
        swapTimerRef.current = null;
        setPrevIndex(null);
      }, 300);
    } else {
      setPrevIndex(null);
    }
    setHasSwitched(true);
    setActiveIndex(nextIdx);
  };

  const handleTabKeyDown = (event, index) => {
    if (!hasTabs) return;
    let nextIndex = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % screens.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + screens.length) % screens.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = screens.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      selectScreen(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const screenLayers = activeScreen ? (
    <>
      {outgoingScreen ? (
        <img
          key={`out-${outgoingScreen.id}`}
          src={outgoingScreen.src}
          srcSet={RESPONSIVE_SRCSETS[outgoingScreen.src]}
          sizes={RESPONSIVE_SRCSETS[outgoingScreen.src] ? RESPONSIVE_SIZES : undefined}
          alt=""
          aria-hidden="true"
          width={outgoingScreen.width || 1440}
          height={outgoingScreen.height || 900}
          loading="eager"
          decoding="async"
          className="pv-work-shot-img pv-work-shot-img--outgoing"
        />
      ) : null}
      <img
        key={activeScreen.id}
        src={activeScreen.src}
        srcSet={RESPONSIVE_SRCSETS[activeScreen.src]}
        sizes={RESPONSIVE_SRCSETS[activeScreen.src] ? RESPONSIVE_SIZES : undefined}
        alt={activeScreen.alt}
        width={activeScreen.width || 1440}
        height={activeScreen.height || 900}
        loading={priority || hasSwitched || safeIndex !== 0 ? 'eager' : 'lazy'}
        decoding="async"
        className={`pv-work-shot-img${shouldAnimateSwap ? ' pv-stage-screen-enter' : ''}`}
      />
    </>
  ) : null;

  return (
    <div className={`pv-work-visual pv-work-visual--${variant} pv-work-visual--${surface}`}>
      <div className="pv-work-stage">
        <div className="pv-work-stage-bar">
          <span
            key={shouldAnimateSwap ? `route-${safeIndex}` : 'route-init'}
            className={`pv-work-stage-route${shouldAnimateSwap ? ' pv-stage-route-enter' : ''}`}
          >
            {routeText}
          </span>
          <span className="pv-work-stage-status">
            <span className="pv-work-stage-dot" aria-hidden="true" />
            <span>{statusText}</span>
          </span>
        </div>

        {activeScreen ? (
          <ViewTransition name={entry?.slug ? `cs-stage-${entry.slug}` : undefined}>
            <div
              id={hasTabs ? panelId : undefined}
              role={hasTabs ? 'tabpanel' : undefined}
              aria-labelledby={hasTabs ? `${uid}-tab-${activeScreen.id}` : undefined}
              className="pv-work-stage-viewport"
            >
              {href ? (
                <Link
                  href={href}
                  prefetch={false}
                  className="pv-work-stage-link"
                  aria-label={`Open ${entry?.client || 'project'} case study — viewing ${activeScreen.label}`}
                >
                  {screenLayers}
                  <span className="pv-work-stage-open" aria-hidden="true">
                    <span>Inspect {entry?.client || 'project'} build</span>
                    <ArrowRightIcon className="pv-work-stage-open-icon" />
                  </span>
                </Link>
              ) : (
                screenLayers
              )}
            </div>
          </ViewTransition>
        ) : (
          <svg
            viewBox="0 0 640 210"
            className="pv-work-diagram-svg"
            role="img"
            aria-label={`${entry?.client || 'System'} architecture flow diagram`}
          >
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(185, 166, 255, 0.25)" />
                <stop offset="50%" stopColor="rgba(239, 230, 255, 0.78)" />
                <stop offset="100%" stopColor="rgba(185, 166, 255, 0.25)" />
              </linearGradient>
            </defs>
            <path d="M110 105 H530" stroke={`url(#${gradId})`} strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
            {(heroVisual?.nodes || [
              { code: '01', title: 'Discovery & Scope', meta: 'Web · Mobile · API' },
              { code: '02', title: 'Core Platform', meta: 'Auth · Database' },
              { code: '03', title: 'Automation', meta: 'Workflows · Sync' },
              { code: '04', title: 'Launch & QA', meta: 'SEO · Telemetry' },
            ]).slice(0, 4).map((node, i) => {
              const x = 32 + i * 150;
              return (
                <g key={node.code}>
                  <rect
                    x={x}
                    y="48"
                    width="126"
                    height="112"
                    rx="12"
                    fill="#111019"
                    stroke="rgba(185, 166, 255, 0.26)"
                  />
                  <text x={x + 14} y="74" fill="#B9A6FF" fontSize="11" fontWeight="600" fontFamily="inherit">
                    {node.code}
                  </text>
                  <text x={x + 14} y="102" fill="#F4F4F8" fontSize="12.5" fontWeight="600" fontFamily="inherit">
                    {node.title}
                  </text>
                  <text x={x + 14} y="128" fill="#9A9AAE" fontSize="10.5" fontFamily="inherit">
                    {node.meta}
                  </text>
                </g>
              );
            })}
          </svg>
        )}

        {hasTabs ? (
          <div className="pv-work-stage-controls">
            <div
              className="pv-work-stage-tabs"
              role="tablist"
              aria-label={`${entry?.client || 'Project'} live system modules`}
              style={{ '--tab-idx': safeIndex, '--tab-count': screens.length }}
            >
              <span className="pv-work-stage-pill" aria-hidden="true" />
              {screens.map((screen, idx) => {
                const isSelected = idx === safeIndex;
                return (
                  <button
                    key={screen.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`${uid}-tab-${screen.id}`}
                    type="button"
                    role="tab"
                    tabIndex={isSelected ? 0 : -1}
                    aria-selected={isSelected}
                    aria-controls={panelId}
                    className={`pv-work-stage-tab${isSelected ? ' is-active' : ''}`}
                    onClick={() => selectScreen(idx)}
                    onPointerEnter={warmOtherScreens}
                    onFocus={warmOtherScreens}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  >
                    {screen.label}
                  </button>
                );
              })}
            </div>
            {activeScreen?.caption ? (
              <p
                key={shouldAnimateSwap ? `caption-${safeIndex}` : 'caption-init'}
                className={`pv-work-stage-caption${shouldAnimateSwap ? ' pv-stage-caption-enter' : ''}`}
              >
                {activeScreen.caption}
              </p>
            ) : null}
          </div>
        ) : pillTags.length > 0 ? (
          <div className="pv-work-diagram-footer">
            {pillTags.map((tag) => (
              <span key={tag} className="pv-work-diagram-pill">
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
