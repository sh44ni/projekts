import type { ServiceItem } from './types';

export interface ServiceProofScreen {
  id: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export const SERVICE_PROOF_SCREENS: Record<string, ServiceProofScreen> = {
  'telal-dashboard-rent-collection': {
    id: 'telal-dashboard-rent-collection',
    src: '/case-studies/telal/dashboard-rent-collection.webp',
    alt: 'Telal Al-Bidaya bilingual property ERP dashboard showing rent collection status, lease alerts, and 0.001 OMR totals',
    caption:
      'Telal Al-Bidaya v2 bilingual EN/AR property ERP dashboard tracking paid, pending, and 14-day overdue rent with 0.001 OMR ledgers.',
    width: 1200,
    height: 750,
  },
  'riseup-crm-pipeline-kanban': {
    id: 'riseup-crm-pipeline-kanban',
    src: '/case-studies/riseup/crm-pipeline-kanban.webp',
    alt: 'Rise Up Roofing 15-stage Kanban CRM pipeline displaying SLA timers and role-locked project cards',
    caption:
      'Rise Up Roofing 5-macro and 15-stage Kanban CRM tracking enquiry-to-job handoffs with 24h–168h SLA timers and 53 RBAC permissions.',
    width: 1200,
    height: 750,
  },
  'riseup-interactive-roof-estimator': {
    id: 'riseup-interactive-roof-estimator',
    src: '/case-studies/riseup/interactive-roof-estimator.webp',
    alt: 'Rise Up Roofing interactive roof estimate web application calculating material options and monthly ranges',
    caption:
      'Rise Up Roofing online roof estimator guiding California homeowners through shingle, tile, metal, and TPO options into the CRM.',
    width: 1200,
    height: 750,
  },
  'glitz-storefront-hero': {
    id: 'glitz-storefront-hero',
    src: '/case-studies/glitz/storefront-hero.webp',
    alt: 'Glitz & Glamour Studio custom salon booking platform storefront in San Marcos Suite 101',
    caption:
      'San Marcos Suite 101 salon storefront connecting 28 bookable services, Kitty 2.0 AI chat, and member loyalty accounts.',
    width: 1200,
    height: 750,
  },
  'riseup-san-diego-projects-map': {
    id: 'riseup-san-diego-projects-map',
    src: '/case-studies/riseup/san-diego-projects-map.webp',
    alt: 'San Diego County interactive Leaflet roof replacement map on riseuprac.com showing completed local projects',
    caption:
      'Interactive San Diego County project map supporting riseuprac.com across 32 California city hubs (24,081 GSC impressions as of Oct 11, 2026).',
    width: 1200,
    height: 750,
  },
  'glitz-gsc-growth-verified': {
    id: 'glitz-gsc-growth-verified',
    src: '/case-studies/glitz/gsc-growth-verified.webp',
    alt: 'Verified Google Search Console performance report for glitzandglamours.com showing 90-day clicks and impressions',
    caption:
      'Glitz & Glamour Studio Search Console export as of Dec 1, 2026: 266 clicks, 11,851 impressions (+77.7% vs prior 90d), and 64/69 URLs indexed.',
    width: 1200,
    height: 750,
  },
  'glitz-seo-service-areas': {
    id: 'glitz-seo-service-areas',
    src: '/case-studies/glitz/seo-service-areas.webp',
    alt: 'Glitz & Glamour Studio local service area landing hub for North County San Diego cities',
    caption:
      'Crawlable Next.js 16 local service-area hub anchored in San Marcos Suite 101 with single-H1 HTML and structured schema.',
    width: 1200,
    height: 750,
  },
  'glitz-wallet-dual-passes': {
    id: 'glitz-wallet-dual-passes',
    src: '/case-studies/glitz/wallet-dual-passes.webp',
    alt: 'Glitz & Glamour Studio Apple Wallet and Google Wallet dual 10-stamp loyalty passes',
    caption:
      'Dual Apple PassKit (.pkpass) and Google Wallet RS256 loyalty passes synced from one PostgreSQL member ledger.',
    width: 1200,
    height: 750,
  },
  'glitz-admin-bookings-stamps': {
    id: 'glitz-admin-bookings-stamps',
    src: '/case-studies/glitz/admin-bookings-stamps.webp',
    alt: 'Glitz & Glamour Studio admin bookings console triggering automatic Wallet stamps on visit completion',
    caption:
      'Studio booking queue enforcing the !booking.stampAwarded guard before pushing APNs and Google Wallet updates.',
    width: 1200,
    height: 750,
  },
  'glitz-mobile-member-companion': {
    id: 'glitz-mobile-member-companion',
    src: '/case-studies/glitz/mobile-member-companion.webp',
    alt: 'Glitz & Glamour Expo iOS and Android member companion app sharing live booking and loyalty APIs',
    caption:
      'Expo React Native member app sharing live PostgreSQL booking slots, stamp counts, and Apple Sign-In with the web platform.',
    width: 1200,
    height: 750,
  },
};

const boundaries: Record<string,{ fit: string; limit: string; check: string }> = {
};
export function enrichService(service: ServiceItem): ServiceItem {
  const b = boundaries[service.slug]; if (!b) return service;
  return { ...service, updatedAt: '2026-11-30', bodySections: [...(service.bodySections || []), { id: 'fit-and-acceptance', h2: 'Fit, limits and a useful acceptance check', paragraphs: [b.fit, b.limit, b.check] }] };
}
