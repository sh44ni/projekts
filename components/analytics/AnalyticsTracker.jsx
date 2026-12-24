'use client';

import { currentOffer, validOffer, publicPath } from '../../lib/lead-context';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { detectDeviceTier } from '../../lib/device-tier.js';
import {
  getClientDeviceContext,
  getClientTelemetryIds,
  getSessionAttribution,
  skipBrowserAnalytics,
} from '../../lib/analytics.js';

const CTA_SELECTOR = 'a[href^="tel:"], a[href^="sms:"], [data-placement][href], [data-primary-cta], [data-secondary-cta], .btn-nav, .mobile-sheet-cta';
const IMMEDIATE_EVENTS = new Set(['lead_submitted', 'probo_chat_lead_submit', 'chat_open', 'phone_click']);
const MAX_ENGAGED_SLICE_MS = 10 * 60 * 1000;

function computeScrollMilestone() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return 0;
  const doc = document.documentElement;
  const scrollTop = window.scrollY || doc?.scrollTop || 0;
  if (scrollTop <= 4) return 0;

  const viewportH = window.innerHeight || doc?.clientHeight || 0;
  const fullH = Math.max(doc?.scrollHeight || 0, document.body?.scrollHeight || 0);
  const scrollable = fullH - viewportH;
  if (scrollable <= 0) return 100;

  const pct = Math.round((scrollTop / scrollable) * 100);
  if (pct >= 95) return 100;
  if (pct >= 75) return 75;
  if (pct >= 50) return 50;
  if (pct >= 25) return 25;
  return 0;
}

function sendAnalyticsPayload(payload) {
  let json = '';
  try {
    json = JSON.stringify(payload);
  } catch {
    return;
  }

  try {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([json], { type: 'application/json' });
      if (navigator.sendBeacon('/api/analytics/collect', blob)) {
        return;
      }
    }
  } catch {
    // Fall back to fetch keepalive below
  }

  if (typeof fetch === 'function') {
    fetch('/api/analytics/collect', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: json,
      keepalive: true,
    }).catch(() => {});
  }
}

export default function AnalyticsTracker() {
  const pathname = usePathname() || '/';
  const stateRef = useRef({
    path: '/',
    enteredAt: 0,
    visibleSince: 0,
    bankedMs: 0,
    maxScrollPct: 0,
    sentScrollPct: 0,
    pageviewSent: false,
    queue: [],
  });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (!pathname || pathname.startsWith('/crm')) return undefined;
    if (skipBrowserAnalytics()) return undefined;

    // Capture landing session IDs & UTM/referrer attribution before any internal navigation
    getClientTelemetryIds();
    getSessionAttribution();
    currentOffer();
    window.addEventListener('hashchange', currentOffer);

    const now = Date.now();
    const state = stateRef.current;
    state.path = pathname;
    state.enteredAt = now;
    state.visibleSince = document.visibilityState === 'hidden' ? 0 : now;
    state.bankedMs = 0;
    state.maxScrollPct = computeScrollMilestone();
    state.sentScrollPct = 0;
    state.pageviewSent = false;
    state.queue = [];

    let idleId = null;
    let pageviewTimer = null;
    let queueTimer = null;
    let scrollTimer = null;
    let rafId = null;

    const consumeEngagedMs = () => {
      const ts = Date.now();
      let total = state.bankedMs;
      if (document.visibilityState !== 'hidden' && state.visibleSince > 0) {
        total += Math.max(0, ts - state.visibleSince);
        state.visibleSince = ts;
      } else {
        state.visibleSince = document.visibilityState === 'hidden' ? 0 : ts;
      }
      state.bankedMs = 0;
      return Math.min(MAX_ENGAGED_SLICE_MS, Math.max(0, Math.round(total)));
    };

    const buildSessionMeta = (exitPath) => {
      const attr = getSessionAttribution();
      const dev = getClientDeviceContext();
      const tierCheck = detectDeviceTier();
      return {
        entryPath: attr.entryPath || '',
        exitPath: publicPath(exitPath || state.path || pathname) || '',
        referrer: attr.referrer || '',
        utmSource: attr.utmSource || '',
        utmMedium: attr.utmMedium || '',
        utmCampaign: attr.utmCampaign || '',
        hasClickId: Boolean(attr.hasClickId),
        hasSocialClickId: Boolean(attr.hasSocialClickId),
        deviceType: dev.deviceType,
        deviceTier: tierCheck?.tier || dev.deviceTier,
        screenW: dev.screenW,
        timezone: dev.timezone,
        maxScrollPct: state.maxScrollPct,
      };
    };

    const flush = ({ includeExitPulse = false, forcePageviewIfPending = false } = {}) => {
      if (queueTimer !== null) {
        window.clearTimeout(queueTimer);
        queueTimer = null;
      }
      if (scrollTimer !== null) {
        window.clearTimeout(scrollTimer);
        scrollTimer = null;
      }

      const { visitorId, sessionId } = getClientTelemetryIds();
      if (!visitorId || !sessionId) return;

      const activePath = state.path || pathname;
      if (activePath.startsWith('/crm')) {
        state.queue = [];
        return;
      }

      const attr = getSessionAttribution();
      const events = [];

      if (forcePageviewIfPending && !state.pageviewSent) {
        state.pageviewSent = true;
        events.push({
          event_type: 'pageview',
          path: activePath,
          referrer: attr.referrer || '',
          scroll_pct: state.maxScrollPct,
          duration_ms: 0,
          created_at: new Date().toISOString(),
        });
      }

      if (state.queue.length > 0) {
        events.push(...state.queue.splice(0, 50));
      }

      const deltaMs = consumeEngagedMs();
      const hasNewScroll = state.maxScrollPct > state.sentScrollPct;

      if (events.length > 0) {
        events[events.length - 1].duration_ms =
          (events[events.length - 1].duration_ms || 0) + deltaMs;
        if (state.maxScrollPct > (events[events.length - 1].scroll_pct || 0)) {
          events[events.length - 1].scroll_pct = state.maxScrollPct;
        }
        state.sentScrollPct = Math.max(state.sentScrollPct, state.maxScrollPct);
      } else if (hasNewScroll || (includeExitPulse && deltaMs >= 500)) {
        events.push({
          event_type: hasNewScroll && !includeExitPulse ? 'scroll' : 'engagement',
          path: activePath,
          referrer: attr.referrer || '',
          scroll_pct: state.maxScrollPct,
          duration_ms: deltaMs,
          created_at: new Date().toISOString(),
        });
        state.sentScrollPct = Math.max(state.sentScrollPct, state.maxScrollPct);
      } else {
        // Bank back negligible dwell slice if nothing was sent yet
        state.bankedMs += deltaMs;
        return;
      }

      sendAnalyticsPayload({
        visitorId,
        sessionId,
        sessionMeta: buildSessionMeta(activePath),
        events: events.map(event => ({...event, path:publicPath(event.path) || ''})),
      });
    };

    const scheduleQueueFlush = (immediate = false) => {
      if (immediate) {
        flush({ forcePageviewIfPending: !state.pageviewSent });
        return;
      }
      if (queueTimer !== null) return;
      queueTimer = window.setTimeout(() => {
        queueTimer = null;
        flush();
      }, 300);
    };

    const enqueueEvent = (eventType, meta = {}) => {
      const activePath = state.path || pathname;
      if (!eventType || activePath.startsWith('/crm')) return;
      const normalizedType =
        eventType === 'contact_submit_success'
          ? 'lead_submitted'
          : String(eventType)
              .trim()
              .toLowerCase()
              .replace(/[^a-z0-9_:-]/g, '_')
              .slice(0, 64);
      if (!normalizedType) return;

      const attr = getSessionAttribution();
      state.queue.push({
        event_type: normalizedType,
        path: activePath,
        referrer: attr.referrer || '',
        scroll_pct: state.maxScrollPct,
        duration_ms: 0,
        meta,
        created_at: new Date().toISOString(),
      });

      scheduleQueueFlush(IMMEDIATE_EVENTS.has(normalizedType));
    };

    const sendInitialPageview = () => {
      idleId = null;
      pageviewTimer = null;
      if (state.pageviewSent) return;
      state.pageviewSent = true;
      state.maxScrollPct = Math.max(state.maxScrollPct, computeScrollMilestone());
      const attr = getSessionAttribution();
      state.queue.unshift({
        event_type: 'pageview',
        path: state.path || pathname,
        referrer: attr.referrer || '',
        scroll_pct: state.maxScrollPct,
        duration_ms: 0,
        created_at: new Date().toISOString(),
      });
      flush();
    };

    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(sendInitialPageview, { timeout: 1500 });
    } else {
      pageviewTimer = window.setTimeout(sendInitialPageview, 900);
    }

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const milestone = computeScrollMilestone();
        if (milestone > state.maxScrollPct) {
          state.maxScrollPct = milestone;
          if (state.pageviewSent && scrollTimer === null) {
            scrollTimer = window.setTimeout(() => {
              scrollTimer = null;
              flush();
            }, 1200);
          }
        }
      });
    };

    const onCustomAnalytics = (e) => {
      const detail = e?.detail;
      if (!detail || typeof detail !== 'object' || !detail.event) return;
      const { event, timestamp: _ts, ...rest } = detail;
      enqueueEvent(event, rest);
    };

    const onDelegatedClick = (e) => {
      const el =
        e?.target && typeof e.target.closest === 'function'
          ? e.target.closest(CTA_SELECTOR)
          : null;
      if (!el) return;
      const rawHref = (el.getAttribute('href') || '').trim();
      if (rawHref.startsWith('tel:') || rawHref.startsWith('sms:')) {
        const meta = {
          page: publicPath(pathname),
          placement: el.dataset.placement || 'phone_link',
        };
        enqueueEvent('phone_click', meta);
        try {
          if (typeof window.gtag === 'function') window.gtag('event', 'phone_click', meta);
          else if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: 'phone_click', ...meta, timestamp: Date.now() });
          if (typeof window.fbq === 'function') window.fbq('trackCustom', 'phone_click', meta);
        } catch {}
        return;
      }
      const url = new URL(rawHref, window.location.href);
      const serviceId = url.searchParams.get('service') || '';
      const offerId = validOffer(url.searchParams.get('offer'), serviceId);
      enqueueEvent('cta_click', {
        page: publicPath(pathname),
        serviceId: /^[a-z][a-z-]{1,64}$/.test(serviceId) ? serviceId : '',
        offerId, placement: el.dataset.placement || 'navigation',
      });
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        const ts = Date.now();
        if (state.visibleSince > 0) {
          state.bankedMs += Math.max(0, ts - state.visibleSince);
          state.visibleSince = 0;
        }
        flush({
          includeExitPulse: true,
          forcePageviewIfPending: ts - state.enteredAt >= 150,
        });
      } else {
        state.visibleSince = Date.now();
      }
    };

    const onPageHide = () => {
      const ts = Date.now();
      if (state.visibleSince > 0) {
        state.bankedMs += Math.max(0, ts - state.visibleSince);
        state.visibleSince = 0;
      }
      flush({
        includeExitPulse: true,
        forcePageviewIfPending: ts - state.enteredAt >= 150,
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('projekts:analytics', onCustomAnalytics);
    document.addEventListener('click', onDelegatedClick, { passive: true, capture: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pagehide', onPageHide);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('projekts:analytics', onCustomAnalytics);
      document.removeEventListener('click', onDelegatedClick, { capture: true });
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('hashchange', currentOffer);
      window.removeEventListener('pagehide', onPageHide);

      if (idleId !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (pageviewTimer !== null) {
        window.clearTimeout(pageviewTimer);
      }
      if (queueTimer !== null) {
        window.clearTimeout(queueTimer);
      }
      if (scrollTimer !== null) {
        window.clearTimeout(scrollTimer);
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }

      const elapsed = Date.now() - state.enteredAt;
      if (elapsed >= 150) {
        flush({
          includeExitPulse: true,
          forcePageviewIfPending: true,
        });
      }
    };
  }, [pathname]);

  return null;
}
