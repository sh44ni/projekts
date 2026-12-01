'use client';

import { useEffect, useRef, useState } from 'react';
import { mountWebCard } from '../../lib/card-web';
import { mountPhoneCard } from '../../lib/card-phone';
import { mountFlowCard } from '../../lib/card-flow';
import {
  ArchitecturePreviewCard,
  RoadmapPreviewCard,
  DesignCanvasPreviewCard,
  SeoPreviewCard,
  CampaignLabPreviewCard,
} from './ServicePreviewCards';

/**
 * Mounts an imperative hero DOM preview card (web, phone, or flow) into a reusable container.
 */
export function ServiceDomCardMount({ kind, paused }) {
  const hostRef = useRef(null);
  const controllerRef = useRef(null);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return undefined;

    const mountFn =
      kind === 'web'
        ? mountWebCard
        : kind === 'phone'
        ? mountPhoneCard
        : kind === 'flow'
        ? mountFlowCard
        : null;

    if (!mountFn) return undefined;

    const instance = mountFn(el, { paused: Boolean(paused) });
    controllerRef.current = instance;

    return () => {
      controllerRef.current = null;
      if (instance && typeof instance.destroy === 'function') {
        instance.destroy();
      }
    };
  }, [kind]);

  useEffect(() => {
    const ctrl = controllerRef.current;
    if (!ctrl) return;
    if (paused) {
      if (typeof ctrl.pause === 'function') ctrl.pause();
    } else if (typeof ctrl.resume === 'function') {
      ctrl.resume();
    }
  }, [paused]);

  return (
    <div
      ref={hostRef}
      className={`pv-service-dom-card pv-service-dom-card--${kind}`}
      aria-hidden="true"
    />
  );
}

/**
 * Shared service UI preview used on homepage #services and /services/[slug] detail pages.
 */
export default function ServiceVisualPreview({ previewKind, paused: externalPaused }) {
  const [autoPaused, setAutoPaused] = useState(false);

  useEffect(() => {
    if (externalPaused !== undefined || typeof window === 'undefined') return undefined;
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setAutoPaused(Boolean(mq?.matches));
    };
    sync();
    mq?.addEventListener?.('change', sync);
    return () => {
      mq?.removeEventListener?.('change', sync);
    };
  }, [externalPaused]);

  const paused = externalPaused !== undefined ? Boolean(externalPaused) : autoPaused;

  switch (previewKind) {
    case 'architecture':
      return <ArchitecturePreviewCard paused={paused} />;
    case 'web':
      return <ServiceDomCardMount kind="web" paused={paused} />;
    case 'phone':
      return <ServiceDomCardMount kind="phone" paused={paused} />;
    case 'roadmap':
      return <RoadmapPreviewCard paused={paused} />;
    case 'flow':
      return <ServiceDomCardMount kind="flow" paused={paused} />;
    case 'seo-discovery':
      return <SeoPreviewCard paused={paused} />;
    case 'campaign-lab':
      return <CampaignLabPreviewCard paused={paused} />;
    case 'design-canvas':
    default:
      return <DesignCanvasPreviewCard paused={paused} />;
  }
}
