import { isPricingApproved } from '../catalog-public.js';

export const PROBO_CARD_SCHEMA_VERSION = 1;
export const MAX_CARDS_PER_TURN = 2;

export const PROBO_CARD_TYPES = new Set([
  'caseStudy',
  'package',
  'costComparison',
  'roadmap',
  'resource',
  'handoffReview',
]);

export const PROFILE_ALLOWLIST_FIELDS = new Set([
  'businessName',
  'industry',
  'teamSize',
  'primaryGoal',
  'currentTools',
  'painPoints',
  'notes',
]);

export const CLIENT_REFERRAL_ALLOWLIST = [
  'glitz',
  'glitz-and-glamour',
  'riseup',
  'rise-up',
  'alghawali',
  'himalaya',
  'thinkontrip',
  'opulique',
];

const CLIENT_REFERRAL_SET = new Set(CLIENT_REFERRAL_ALLOWLIST);

const EMAIL_PATTERN = /[^\s@]+@[^\s@]+\.[^\s@]{2,}/;
const PHONE_PATTERN = /(?:\+?\d[\d\s().-]{6,}\d)/;
const SSN_PATTERN = /\b\d{3}-\d{2}-\d{4}\b/;
const SECRET_PATTERN =
  /\b(?:sk-[a-zA-Z0-9_-]{8,}|sk-proj-[a-zA-Z0-9_-]{6,}|AIza[0-9A-Za-z_-]{16,}|ghp_[A-Za-z0-9]{16,}|xox[baprs]-[A-Za-z0-9-]{10,}|api[_-]?key\s*[:=]|password\s*[:=]|bearer\s+[A-Za-z0-9._-]{12,})\b/i;

const STATIC_ALLOWLISTED_ROUTES = new Map([
  ['/', { title: 'Home', description: 'Digital business solutions, proof, and discovery paths' }],
  ['/services', { title: 'Services', description: 'Explore custom software, web, mobile, AI, SEO, and paid ads' }],
  ['/solutions', { title: 'Solutions', description: 'Workflow blueprints by industry and business bottleneck' }],
  ['/pricing', { title: 'Pricing & Packages', description: 'Fixed-scope paths, monthly care, and custom quote policy' }],
  ['/case-studies', { title: 'Case Studies', description: 'Verified client builds and measurable outcomes' }],
  ['/tools', { title: 'Planning Tools', description: 'Multi-subscription TCO and Wallet loyalty calculators' }],
  [
    '/tools/custom-software-tco-calculator',
    { title: 'Software Savings & TCO Calculator', description: 'Compare monthly SaaS seats against an owned build' },
  ],
  [
    '/tools/wallet-loyalty-cost-calculator',
    { title: 'Wallet Loyalty Cost Calculator', description: 'Compare pass SaaS vs custom Apple & Google Wallet passes' },
  ],
  ['/about', { title: 'About Projekts Vision', description: 'Leadership, operating hubs, and 100% IP ownership model' }],
  ['/contact', { title: 'Talk to Our Team', description: 'Share a project brief or request a written fixed quote' }],
]);

export function matchClientReferral(rawUtmSource) {
  if (typeof rawUtmSource !== 'string') return '';
  const cleaned = rawUtmSource.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
  return CLIENT_REFERRAL_SET.has(cleaned) ? cleaned : '';
}

export function containsSensitiveSecret(raw) {
  if (typeof raw !== 'string') return false;
  return SECRET_PATTERN.test(raw) || SSN_PATTERN.test(raw);
}

export function containsRawContactPii(raw) {
  if (typeof raw !== 'string') return false;
  if (EMAIL_PATTERN.test(raw)) return true;
  const phoneMatch = raw.match(PHONE_PATTERN);
  if (phoneMatch) {
    const digits = phoneMatch[0].replace(/\D/g, '');
    if (digits.length >= 8 && digits.length <= 15) return true;
  }
  return false;
}

function cleanScalar(val, maxLen = 240) {
  if (typeof val === 'number' && Number.isFinite(val)) {
    return String(val).slice(0, maxLen);
  }
  if (typeof val !== 'string') return '';
  return val.replace(/[\x00-\x1f\x7f]/g, ' ').trim().slice(0, maxLen);
}

export function sanitizeProfilePatch(rawPatch, provenance = 'user_reported') {
  if (!rawPatch || typeof rawPatch !== 'object' || Array.isArray(rawPatch)) {
    return { ok: false, error: 'Profile patch must be a plain object.' };
  }

  const safeProvenance = provenance === 'tool_computed' ? 'tool_computed' : 'user_reported';
  const sanitized = {};
  const rejectedFields = [];

  for (const [key, rawValue] of Object.entries(rawPatch)) {
    if (!PROFILE_ALLOWLIST_FIELDS.has(key)) {
      rejectedFields.push(`${key} (not allowlisted)`);
      continue;
    }
    if (rawValue === null || rawValue === undefined) continue;

    if (key === 'currentTools' || key === 'painPoints') {
      const items = Array.isArray(rawValue) ? rawValue : [rawValue];
      const cleanedItems = [];
      let rejected = false;
      for (const item of items.slice(0, 12)) {
        const str = cleanScalar(item, 140);
        if (!str) continue;
        if (containsSensitiveSecret(str) || containsRawContactPii(str)) {
          rejected = true;
          break;
        }
        cleanedItems.push(str);
      }
      if (rejected) {
        rejectedFields.push(`${key} (sensitive secret or contact PII rejected)`);
        continue;
      }
      sanitized[key] = cleanedItems;
      continue;
    }

    const str = cleanScalar(rawValue, key === 'notes' ? 400 : 180);
    if (!str) continue;
    if (containsSensitiveSecret(str) || containsRawContactPii(str)) {
      rejectedFields.push(`${key} (sensitive secret or contact PII rejected)`);
      continue;
    }
    sanitized[key] = str;
  }

  if (rejectedFields.length > 0 && Object.keys(sanitized).length === 0) {
    return {
      ok: false,
      error: `Rejected profile fields: ${rejectedFields.join(', ')}`,
      rejectedFields,
    };
  }

  return {
    ok: true,
    patch: sanitized,
    provenance: safeProvenance,
    rejectedFields,
  };
}

export function resolveAllowlistedRoute(resourceId, catalog) {
  if (typeof resourceId !== 'string') return null;
  const trimmed = resourceId.trim();
  if (!trimmed || /^https?:\/\//i.test(trimmed) || trimmed.startsWith('//')) return null;

  const normalized = trimmed.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
  if (STATIC_ALLOWLISTED_ROUTES.has(normalized)) {
    const info = STATIC_ALLOWLISTED_ROUTES.get(normalized);
    return {
      resourceId: normalized,
      href: normalized,
      title: info.title,
      description: info.description,
    };
  }

  const services = catalog?.services || [];
  const matchedService = services.find((s) => s.id === trimmed || s.route === normalized);
  if (matchedService) {
    return {
      resourceId: matchedService.id,
      href: matchedService.route,
      title: matchedService.buyerTitle || matchedService.specialistTitle,
      description: matchedService.buyerSummary,
    };
  }

  const packages = catalog?.packages || [];
  const matchedPkg = packages.find((p) => p.id === trimmed);
  if (matchedPkg) {
    return {
      resourceId: matchedPkg.id,
      href: '/pricing',
      title: matchedPkg.name,
      description: matchedPkg.bestFit,
    };
  }

  if (/^\/(?:services|solutions|case-studies|tools|blog)\/[a-z0-9-]+$/i.test(normalized)) {
    return {
      resourceId: normalized,
      href: normalized,
      title: normalized.split('/').pop().replace(/-/g, ' '),
      description: 'Projekts Vision resource page',
    };
  }

  return null;
}

export function sanitizeCalcShareSummary(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const currency = typeof raw.currency === 'string' && /^[A-Z]{3}$/.test(raw.currency.trim().toUpperCase())
    ? raw.currency.trim().toUpperCase()
    : 'USD';
  const horizonMonths = Number(raw.horizonMonths);
  if (!Number.isInteger(horizonMonths) || horizonMonths < 1 || horizonMonths > 120) return null;

  const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : 0);
  return {
    version: 1,
    source: 'calculator',
    mode: raw.mode === 'wallet' ? 'wallet' : 'tco',
    currency,
    horizonMonths,
    rowCount: Math.max(0, Math.round(num(raw.rowCount))),
    replacedCount: Math.max(0, Math.round(num(raw.replacedCount))),
    retainedCount: Math.max(0, Math.round(num(raw.retainedCount))),
    unknownCount: Math.max(0, Math.round(num(raw.unknownCount))),
    hasIncompleteEstimate: Boolean(raw.hasIncompleteEstimate || num(raw.unknownCount) > 0),
    replacedMonthly: num(raw.replacedMonthly),
    retainedMonthly: num(raw.retainedMonthly),
    customMonthlyCost: num(raw.customMonthlyCost),
    upfrontTotal: num(raw.upfrontTotal),
    existingTotal: num(raw.existingTotal),
    customTotal: num(raw.customTotal),
    netSavings: num(raw.netSavings),
    breakEvenMonth:
      typeof raw.breakEvenMonth === 'number' && Number.isInteger(raw.breakEvenMonth) && raw.breakEvenMonth > 0
        ? raw.breakEvenMonth
        : null,
    paymentProcessingMonthly: num(raw.paymentProcessingMonthly),
    isIllustrativeExample: Boolean(raw.isIllustrativeExample),
  };
}

/**
 * Validate and normalize a ProboCard v1 object against catalog and session context.
 */
export function validateProboCard(card, { catalog, caseStudies = [], pricingApproved } = {}) {
  if (!card || typeof card !== 'object' || Array.isArray(card)) return null;
  if (card.schemaVersion !== undefined && card.schemaVersion !== PROBO_CARD_SCHEMA_VERSION) {
    return null;
  }
  const type = card.type;
  if (!PROBO_CARD_TYPES.has(type)) return null;

  const approvedPricing = isPricingApproved(pricingApproved);

  if (type === 'package') {
    const pkg = (catalog?.packages || []).find((p) => p.id === card.packageId);
    if (!pkg) return null;
    const exposePrice =
      pkg.startingPriceMinor === null
        ? pkg.approvalStatus === 'approved'
        : approvedPricing && pkg.approvalStatus === 'approved';
    return {
      schemaVersion: 1,
      type: 'package',
      packageId: pkg.id,
      name: pkg.name,
      bestFit: pkg.bestFit,
      startingPriceFormatted: exposePrice ? pkg.startingPriceFormatted : null,
      pricingDisplayPolicy: pkg.pricingDisplayPolicy,
      inclusions: pkg.inclusions.slice(0, 4),
      boundaries: pkg.boundaries.slice(0, 3),
      ctaLabel: pkg.ctaLabel,
      ctaHref: pkg.ctaHref,
    };
  }

  if (type === 'caseStudy') {
    const cs = caseStudies.find((c) => c.slug === card.caseId && c.published && !c.sample);
    if (!cs) return null;
    return {
      schemaVersion: 1,
      type: 'caseStudy',
      caseId: cs.slug,
      client: cs.client,
      industry: cs.industry || '',
      location: cs.location || '',
      headline: cs.cardHeadline || cs.title,
      summary: cs.cardSummary || cs.headline,
      href: `/case-studies/${cs.slug}`,
    };
  }

  if (type === 'costComparison') {
    if (typeof card.calculationId !== 'string' || !card.calculationId.trim()) return null;
    return {
      schemaVersion: 1,
      type: 'costComparison',
      calculationId: card.calculationId.slice(0, 80),
      currency: cleanScalar(card.currency || 'USD', 8),
      horizonMonths: Number(card.horizonMonths) || 36,
      existingTotal: Number(card.existingTotal) || 0,
      customTotal: Number(card.customTotal) || 0,
      netSavings: Number(card.netSavings) || 0,
      breakEvenMonth:
        typeof card.breakEvenMonth === 'number' && Number.isInteger(card.breakEvenMonth)
          ? card.breakEvenMonth
          : null,
      unknownCount: Math.max(0, Number(card.unknownCount) || 0),
      hasIncompleteEstimate: Boolean(card.hasIncompleteEstimate || Number(card.unknownCount) > 0),
      paymentProcessingMonthly: Math.max(0, Number(card.paymentProcessingMonthly) || 0),
      provenance: card.provenance === 'user_reported' ? 'user_reported' : 'tool_computed',
    };
  }

  if (type === 'roadmap') {
    if (typeof card.reportId !== 'string' || !card.reportId.trim()) return null;
    return {
      schemaVersion: 1,
      type: 'roadmap',
      reportId: card.reportId.slice(0, 80),
      title: cleanScalar(card.title || 'Business Opportunity Report', 160),
      summary: cleanScalar(card.summary || '', 320),
      recommendationCount: Math.max(0, Number(card.recommendationCount) || 0),
      estimateNote:
        'Planning estimate only — exact pricing is locked in a written fixed quote before work starts.',
    };
  }

  if (type === 'resource') {
    const resolved = resolveAllowlistedRoute(card.resourceId || card.href, catalog);
    if (!resolved) return null;
    return {
      schemaVersion: 1,
      type: 'resource',
      resourceId: resolved.resourceId,
      title: cleanScalar(card.title || resolved.title, 120),
      description: cleanScalar(card.description || resolved.description, 220),
      href: resolved.href,
    };
  }

  if (type === 'handoffReview') {
    return {
      schemaVersion: 1,
      type: 'handoffReview',
      reportId: typeof card.reportId === 'string' ? card.reportId.slice(0, 80) : '',
      summary: cleanScalar(
        card.summary || 'Review what you want to share before sending your request to our team.',
        260
      ),
      serviceSlug: cleanScalar(card.serviceSlug || 'other', 80),
    };
  }

  return null;
}
