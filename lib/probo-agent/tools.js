import { createHash, randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';
import { CASE_STUDIES } from '../../content/case-studies.ts';
import { getPublicCatalog, isPricingApproved } from '../catalog-public.js';
import { calculateSubscriptionSavings } from '../cost-models.mjs';
import {
  createConsentedAdvisorLead,
  getChatProfile,
  getCrmDb,
  saveBusinessReport,
  upsertChatProfile,
} from '../crm-db.js';
import {
  resolveAllowlistedRoute,
  sanitizeProfilePatch,
  validateProboCard,
} from './schemas.js';
import { analyzePublicWebsite } from './ssrf-guard.js';
import { lookupSoftwareReference } from './vendor-reference.js';

export const MAX_TOOL_ITERATIONS = 3;
export const MAX_TOOL_CALLS_PER_TURN = 4;
export const CHAT_AUTH_COOKIE_NAME = 'pv_chat_auth';

export function generateSessionSecret() {
  return randomBytes(24).toString('base64url');
}

export function hashSessionSecret(secret) {
  return createHash('sha256').update(String(secret || '')).digest('hex');
}

export function parseCookieValue(cookieHeader, name) {
  if (typeof cookieHeader !== 'string' || !cookieHeader) return '';
  const pairs = cookieHeader.split(';');
  for (const pair of pairs) {
    const eq = pair.indexOf('=');
    if (eq === -1) continue;
    const key = pair.slice(0, eq).trim();
    if (key === name) {
      return decodeURIComponent(pair.slice(eq + 1).trim());
    }
  }
  return '';
}

export function getChatSessionTtlDays() {
  const raw = Number(process.env.CHAT_SESSION_TTL_DAYS || 30);
  if (Number.isFinite(raw) && raw >= 1 && raw <= 365) return Math.round(raw);
  return 30;
}

export function buildChatAuthCookie(request, secret, maxAgeDays = getChatSessionTtlDays()) {
  const maxAge = Math.max(60, Math.round(maxAgeDays * 86400));
  const proto = request?.headers?.get?.('x-forwarded-proto')?.toLowerCase() || '';
  const isHttps = proto === 'https' || String(request?.url || '').startsWith('https://');
  const secureFlag = process.env.NODE_ENV === 'production' && isHttps ? '; Secure' : '';
  return `${CHAT_AUTH_COOKIE_NAME}=${encodeURIComponent(secret)}; HttpOnly; SameSite=Lax; Path=/api/chat; Max-Age=${maxAge}${secureFlag}`;
}

export function verifyChatSessionCookie(request, chatSessionId) {
  if (typeof chatSessionId !== 'string' || !chatSessionId.trim()) {
    return { exists: false, authorized: false, expired: false, profile: null };
  }
  const cleanId = chatSessionId.trim();
  const profile = getChatProfile(cleanId, { includeExpired: true });
  let hasReports = false;
  if (!profile) {
    const row = getCrmDb()
      .prepare('SELECT 1 AS ok FROM business_reports WHERE chat_session_id = ? LIMIT 1')
      .get(cleanId);
    hasReports = Boolean(row?.ok);
  }
  if (!profile && !hasReports) {
    return { exists: false, authorized: false, expired: false, profile: null };
  }
  if (!profile && hasReports) {
    return { exists: true, authorized: false, expired: false, profile: null };
  }

  let expired = false;
  if (profile.expires_at) {
    const expMs = Date.parse(profile.expires_at);
    if (!Number.isNaN(expMs) && expMs <= Date.now()) {
      expired = true;
    }
  }

  const cookieSecret = parseCookieValue(request?.headers?.get?.('cookie') || '', CHAT_AUTH_COOKIE_NAME);
  if (!cookieSecret || !profile.session_secret_hash) {
    return { exists: true, authorized: false, expired, profile };
  }

  const expected = Buffer.from(profile.session_secret_hash, 'hex');
  const actual = Buffer.from(hashSessionSecret(cookieSecret), 'hex');
  if (expected.length === 0 || expected.length !== actual.length) {
    return { exists: true, authorized: false, expired, profile };
  }

  const matched = timingSafeEqual(expected, actual);
  return { exists: true, authorized: !expired && matched, expired, profile };
}

export const PROBO_V2_TOOLS = [
  {
    type: 'function',
    name: 'get_business_services',
    description:
      'Retrieve Projekts Vision business services, deliverables, exclusions, and routes from the verified public catalog.',
    parameters: {
      type: 'object',
      properties: {
        goal: {
          type: 'string',
          enum: ['get-online', 'grow-online', 'work-smarter', 'own-more-spend-less'],
        },
        industry: { type: 'string' },
        query: { type: 'string' },
      },
      additionalProperties: false,
    },
  },
  {
    type: 'function',
    name: 'get_packages',
    description:
      'Retrieve commercial packages and pricing display policy from the verified catalog. Never invent prices when approval is pending.',
    parameters: {
      type: 'object',
      properties: {
        goal: { type: 'string' },
        packageId: { type: 'string' },
      },
      additionalProperties: false,
    },
  },
  {
    type: 'function',
    name: 'find_case_studies',
    description:
      'Find published case studies and approved public claims matching an industry or business need. Excludes prohibited or unapproved metrics.',
    parameters: {
      type: 'object',
      properties: {
        industry: { type: 'string' },
        need: { type: 'string' },
      },
      additionalProperties: false,
    },
  },
  {
    type: 'function',
    name: 'lookup_software',
    description:
      'Look up dated static reference info for common SaaS tools (Square Appointments, Square Loyalty, Fresha, Vagaro, JobNimbus, HubSpot, etc.). Returns unknown when unverified.',
    parameters: {
      type: 'object',
      properties: {
        vendor: { type: 'string' },
        product: { type: 'string' },
        region: { type: 'string' },
      },
      required: ['vendor'],
      additionalProperties: false,
    },
  },
  {
    type: 'function',
    name: 'calculate_software_costs',
    description:
      'Calculate deterministic current software subscription spend over a horizon in months using integer minor-unit math.',
    parameters: {
      type: 'object',
      properties: {
        subscriptions: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              name: { type: 'string' },
              billingCycle: { type: 'string', enum: ['monthly', 'annual'] },
              baseFee: { type: 'number' },
              seats: { type: 'number' },
              perSeatFee: { type: 'number' },
              knownMonthlyTotal: { type: 'number' },
              usageFee: { type: 'number' },
              status: { type: 'string', enum: ['replace', 'keep', 'unknown'] },
              isPaymentProcessing: { type: 'boolean' },
            },
          },
        },
        horizonMonths: { type: 'number' },
        currency: { type: 'string' },
      },
      required: ['subscriptions'],
      additionalProperties: false,
    },
  },
  {
    type: 'function',
    name: 'calculate_potential_savings',
    description:
      'Calculate deterministic multi-subscription savings and break-even month vs an owned custom build.',
    parameters: {
      type: 'object',
      properties: {
        subscriptions: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              name: { type: 'string' },
              billingCycle: { type: 'string', enum: ['monthly', 'annual'] },
              baseFee: { type: 'number' },
              seats: { type: 'number' },
              perSeatFee: { type: 'number' },
              knownMonthlyTotal: { type: 'number' },
              usageFee: { type: 'number' },
              status: { type: 'string', enum: ['replace', 'keep', 'unknown'] },
              isPaymentProcessing: { type: 'boolean' },
            },
          },
        },
        buildCost: { type: 'number' },
        migrationCost: { type: 'number' },
        trainingCost: { type: 'number' },
        customMonthlyCost: { type: 'number' },
        horizonMonths: { type: 'number' },
        currency: { type: 'string' },
      },
      required: ['subscriptions', 'buildCost'],
      additionalProperties: false,
    },
  },
  {
    type: 'function',
    name: 'update_business_profile',
    description:
      'Save allowlisted non-PII discovery facts (businessName, industry, teamSize, primaryGoal, currentTools, painPoints, notes) for the active visitor session.',
    parameters: {
      type: 'object',
      properties: {
        chatSessionId: { type: 'string' },
        patch: { type: 'object' },
        provenance: { type: 'string', enum: ['user_reported', 'tool_computed'] },
      },
      required: ['patch'],
      additionalProperties: false,
    },
  },
  {
    type: 'function',
    name: 'generate_business_assessment',
    description:
      'Persist a versioned editable Business Opportunity Report (non-binding planning estimate) for the active visitor session.',
    parameters: {
      type: 'object',
      properties: {
        chatSessionId: { type: 'string' },
        title: { type: 'string' },
        summary: { type: 'string' },
        recommendations: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              title: { type: 'string' },
              why: { type: 'string' },
              serviceId: { type: 'string' },
              priority: { type: 'string', enum: ['now', 'next', 'later'] },
            },
          },
        },
        nextSteps: { type: 'array', items: { type: 'string' } },
      },
      required: ['recommendations'],
      additionalProperties: false,
    },
  },
  {
    type: 'function',
    name: 'navigate_to_resource',
    description:
      'Resolve an allowlisted internal Projekts Vision page or resource card so the visitor can click to open it.',
    parameters: {
      type: 'object',
      properties: {
        resourceId: { type: 'string' },
      },
      required: ['resourceId'],
      additionalProperties: false,
    },
  },
  {
    type: 'function',
    name: 'submit_business_inquiry',
    description:
      'Submit a consented inquiry to the Projekts Vision team ONLY when the visitor has explicitly confirmed consent and provided contact details.',
    parameters: {
      type: 'object',
      properties: {
        chatSessionId: { type: 'string' },
        contact: {
          type: 'object',
          properties: {
            name: { type: 'string' },
            email: { type: 'string' },
            phone: { type: 'string' },
            company: { type: 'string' },
            serviceSlug: { type: 'string' },
            brief: { type: 'string' },
          },
          required: ['name', 'email'],
        },
        reportId: { type: 'string' },
        consentToken: { type: 'boolean' },
        shareReport: { type: 'boolean' },
        shareTranscript: { type: 'boolean' },
        marketingOptIn: { type: 'boolean' },
        idempotencyKey: { type: 'string' },
      },
      required: ['contact', 'consentToken', 'shareReport', 'shareTranscript', 'idempotencyKey'],
      additionalProperties: false,
    },
  },
  {
    type: 'function',
    name: 'analyze_website',
    description:
      'R3-gated public website title/meta/heading inspector. Only active when PROBO_WEB_ANALYZER_ENABLED=true and visitor explicitly requests inspecting their URL.',
    parameters: {
      type: 'object',
      properties: {
        url: { type: 'string' },
        explicitUserRequest: { type: 'boolean' },
      },
      required: ['url', 'explicitUserRequest'],
      additionalProperties: false,
    },
  },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function matchesQuery(haystack, query) {
  if (!query) return true;
  const q = String(query).trim().toLowerCase();
  if (!q) return true;
  const terms = q.split(/\s+/).filter(Boolean);
  const text = haystack.toLowerCase();
  return terms.some((t) => text.includes(t));
}

export async function executeProboTool(name, rawArgs = {}, context = {}) {
  const args = rawArgs && typeof rawArgs === 'object' && !Array.isArray(rawArgs) ? rawArgs : {};
  const pricingApproved = isPricingApproved(context.pricingApproved);
  const catalog = getPublicCatalog({ pricingApproved });
  const cards = [];

  switch (name) {
    case 'get_business_services': {
      const goal = typeof args.goal === 'string' ? args.goal.trim().toLowerCase() : '';
      const industry = typeof args.industry === 'string' ? args.industry.trim() : '';
      const query = typeof args.query === 'string' ? args.query.trim() : '';

      const matches = catalog.services.filter((svc) => {
        if (goal && !svc.goals.includes(goal)) return false;
        const blob = [
          svc.id,
          svc.buyerTitle,
          svc.buyerSummary,
          svc.specialistTitle,
          ...(svc.deliverables || []),
          ...(svc.relevantIndustries || []),
        ].join(' ');
        if (industry && !matchesQuery(blob, industry)) return false;
        if (query && !matchesQuery(blob, query)) return false;
        return true;
      });

      const selected = (matches.length > 0 ? matches : catalog.services).slice(0, 5);
      return {
        result: {
          ok: true,
          count: selected.length,
          services: selected.map((s) => ({
            id: s.id,
            buyerTitle: s.buyerTitle,
            buyerSummary: s.buyerSummary,
            goals: s.goals,
            route: s.route,
            deliverables: s.deliverables,
            exclusions: s.exclusions,
            relatedVendorIds: s.relatedVendorIds,
            ctaHref: s.ctaHref,
          })),
        },
        cards,
      };
    }

    case 'get_packages': {
      const packageId = typeof args.packageId === 'string' ? args.packageId.trim().toLowerCase() : '';
      const goal = typeof args.goal === 'string' ? args.goal.trim().toLowerCase() : '';
      let packages = catalog.packages;
      if (packageId) {
        const hit = packages.filter((p) => p.id === packageId);
        if (hit.length > 0) packages = hit;
      } else if (goal === 'get-online') {
        packages = packages.filter((p) => p.id === 'business-launch' || p.id === 'business-growth');
      } else if (goal === 'work-smarter' || goal === 'own-more-spend-less') {
        packages = packages.filter((p) => p.id === 'custom-business-solutions' || p.id === 'monthly-partnership');
      }

      if (packageId && packages.length === 1) {
        const card = validateProboCard(
          { schemaVersion: 1, type: 'package', packageId: packages[0].id },
          { catalog, pricingApproved }
        );
        if (card) cards.push(card);
      }

      return {
        result: {
          ok: true,
          pricingApproved,
          quotePolicy:
            'New software/website builds run on fixed project quotes agreed before work starts; ongoing SEO/ads/care runs on flat monthly contracts. Zero hourly billing.',
          packages: packages.map((p) => ({
            id: p.id,
            name: p.name,
            kind: p.kind,
            bestFit: p.bestFit,
            startingPriceFormatted: p.startingPriceFormatted,
            pricingDisplayPolicy: p.pricingDisplayPolicy,
            inclusions: p.inclusions,
            boundaries: p.boundaries,
            exclusions: p.exclusions,
            ctaHref: p.ctaHref,
          })),
        },
        cards,
      };
    }

    case 'find_case_studies': {
      const industry = typeof args.industry === 'string' ? args.industry.trim() : '';
      const need = typeof args.need === 'string' ? args.need.trim() : '';
      const claimsByClient = new Map();
      for (const claim of catalog.claims) {
        if (!claimsByClient.has(claim.clientId)) claimsByClient.set(claim.clientId, []);
        claimsByClient.get(claim.clientId).push(claim);
      }

      const published = CASE_STUDIES.filter((cs) => cs.published && !cs.sample);
      const filtered = published.filter((cs) => {
        const blob = [
          cs.slug,
          cs.client,
          cs.industry,
          cs.location,
          cs.title,
          cs.cardHeadline,
          cs.cardSummary,
          ...(cs.tags || []),
          ...(cs.services || []),
        ].join(' ');
        if (industry && !matchesQuery(blob, industry)) return false;
        if (need && !matchesQuery(blob, need)) return false;
        return true;
      });

      const list = (filtered.length > 0 ? filtered : published).slice(0, 3);
      for (const cs of list.slice(0, 2)) {
        const card = validateProboCard(
          { schemaVersion: 1, type: 'caseStudy', caseId: cs.slug },
          { catalog, caseStudies: CASE_STUDIES, pricingApproved }
        );
        if (card) cards.push(card);
      }

      return {
        result: {
          ok: true,
          caseStudies: list.map((cs) => ({
            slug: cs.slug,
            client: cs.client,
            industry: cs.industry,
            location: cs.location,
            headline: cs.cardHeadline || cs.title,
            summary: cs.cardSummary || cs.headline,
            href: `/case-studies/${cs.slug}`,
            approvedClaims: (claimsByClient.get(cs.slug) || []).map((c) => ({
              claimId: c.claimId,
              statement: c.statement,
              dateWindow: c.dateWindow,
            })),
          })),
          compactPortfolioClients: [
            'Al Ghawali Manpower Services',
            'Himalaya Security Services',
            'Think On Trip',
            'Opulique Oman',
          ],
        },
        cards,
      };
    }

    case 'lookup_software': {
      return {
        result: lookupSoftwareReference({
          vendor: args.vendor,
          product: args.product,
          region: args.region,
        }),
        cards,
      };
    }

    case 'calculate_software_costs': {
      try {
        const calc = calculateSubscriptionSavings({
          subscriptions: Array.isArray(args.subscriptions) ? args.subscriptions : [],
          horizonMonths: args.horizonMonths ?? 36,
          currency: args.currency || 'USD',
          buildCost: 0,
          migrationCost: 0,
          trainingCost: 0,
          customMonthlyCost: 0,
        });
        const calculationId = `calc_${randomUUID().slice(0, 8)}`;
        const card = validateProboCard(
          {
            schemaVersion: 1,
            type: 'costComparison',
            calculationId,
            currency: calc.currency,
            horizonMonths: calc.horizonMonths,
            existingTotal: calc.existingTotal,
            customTotal: calc.existingTotal,
            netSavings: 0,
            breakEvenMonth: null,
            unknownCount: calc.unknownCount,
            hasIncompleteEstimate: calc.hasIncompleteEstimate,
            paymentProcessingMonthly: calc.paymentProcessingMonthly,
            provenance: 'tool_computed',
          },
          { catalog, pricingApproved }
        );
        if (card) cards.push(card);

        return {
          result: {
            ok: true,
            calculationId,
            provenance: 'tool_computed',
            currency: calc.currency,
            horizonMonths: calc.horizonMonths,
            replacedMonthly: calc.replacedMonthly,
            retainedMonthly: calc.retainedMonthly,
            existingMonthlyTotal: calc.existingMonthlyTotal,
            existingTotal: calc.existingTotal,
            unknownCount: calc.unknownCount,
            hasIncompleteEstimate: calc.hasIncompleteEstimate,
            paymentProcessingMonthly: calc.paymentProcessingMonthly,
            paymentProcessingTotal: calc.paymentProcessingTotal,
            rows: calc.rows,
          },
          cards,
        };
      } catch (err) {
        return {
          result: { ok: false, error: err?.message || 'Invalid software cost inputs.' },
          cards,
        };
      }
    }

    case 'calculate_potential_savings': {
      try {
        const calc = calculateSubscriptionSavings({
          subscriptions: Array.isArray(args.subscriptions) ? args.subscriptions : [],
          buildCost: args.buildCost ?? args.build ?? 0,
          migrationCost: args.migrationCost ?? args.migration ?? 0,
          trainingCost: args.trainingCost ?? args.training ?? 0,
          customMonthlyCost: args.customMonthlyCost ?? args.customMonthly ?? 0,
          horizonMonths: args.horizonMonths ?? 36,
          currency: args.currency || 'USD',
        });
        const calculationId = `sav_${randomUUID().slice(0, 8)}`;
        const card = validateProboCard(
          {
            schemaVersion: 1,
            type: 'costComparison',
            calculationId,
            currency: calc.currency,
            horizonMonths: calc.horizonMonths,
            existingTotal: calc.existingTotal,
            customTotal: calc.customTotal,
            netSavings: calc.netSavings,
            breakEvenMonth: calc.breakEvenMonth,
            unknownCount: calc.unknownCount,
            hasIncompleteEstimate: calc.hasIncompleteEstimate,
            paymentProcessingMonthly: calc.paymentProcessingMonthly,
            provenance: 'tool_computed',
          },
          { catalog, pricingApproved }
        );
        if (card) cards.push(card);

        return {
          result: {
            ok: true,
            calculationId,
            provenance: 'tool_computed',
            currency: calc.currency,
            horizonMonths: calc.horizonMonths,
            existingTotal: calc.existingTotal,
            customTotal: calc.customTotal,
            netSavings: calc.netSavings,
            monthlySavings: calc.monthlySavings,
            breakEvenMonth: calc.breakEvenMonth,
            unknownCount: calc.unknownCount,
            hasIncompleteEstimate: calc.hasIncompleteEstimate,
            paymentProcessingMonthly: calc.paymentProcessingMonthly,
            paymentProcessingTotal: calc.paymentProcessingTotal,
          },
          cards,
        };
      } catch (err) {
        return {
          result: { ok: false, error: err?.message || 'Invalid savings calculation inputs.' },
          cards,
        };
      }
    }

    case 'update_business_profile': {
      const chatSessionId = context.chatSessionId;
      if (!chatSessionId) {
        return { result: { ok: false, error: 'Missing active chatSessionId.' }, cards };
      }

      const check = sanitizeProfilePatch(args.patch, args.provenance || 'user_reported');
      if (!check.ok) {
        return { result: { ok: false, blocked: true, error: check.error }, cards };
      }

      const existing = getChatProfile(chatSessionId);
      const existingProfile = existing?.profile || {};
      const nextProvenanceMap = {
        ...(existingProfile.provenanceByField || {}),
      };
      for (const key of Object.keys(check.patch)) {
        nextProvenanceMap[key] = check.provenance;
      }

      const mergedProfile = {
        ...existingProfile,
        ...check.patch,
        provenanceByField: nextProvenanceMap,
      };

      const saved = upsertChatProfile({
        chatSessionId,
        sessionSecretHash: existing?.session_secret_hash || context.sessionSecretHash,
        profile: mergedProfile,
        expiresAt: existing?.expires_at ?? context.expiresAt,
      });

      return {
        result: {
          ok: true,
          chatSessionId,
          provenance: check.provenance,
          rejectedFields: check.rejectedFields,
          profile: saved.profile,
        },
        cards,
      };
    }

    case 'generate_business_assessment': {
      const chatSessionId = context.chatSessionId;
      if (!chatSessionId) {
        return { result: { ok: false, error: 'Missing active chatSessionId.' }, cards };
      }

      const recs = Array.isArray(args.recommendations) ? args.recommendations.slice(0, 6) : [];
      if (recs.length === 0) {
        return { result: { ok: false, error: 'At least one recommendation is required.' }, cards };
      }

      const profileRow = getChatProfile(chatSessionId);
      const reportPayload = {
        title:
          typeof args.title === 'string' && args.title.trim()
            ? args.title.trim().slice(0, 160)
            : 'Personalized Business Opportunity Report',
        summary:
          typeof args.summary === 'string' ? args.summary.trim().slice(0, 1000) : '',
        recommendations: recs.map((r) => ({
          title: String(r?.title || 'Recommended initiative').trim().slice(0, 140),
          why: String(r?.why || '').trim().slice(0, 400),
          serviceId: String(r?.serviceId || 'other').trim().slice(0, 80),
          priority: r?.priority === 'now' || r?.priority === 'next' || r?.priority === 'later' ? r.priority : 'now',
        })),
        nextSteps: Array.isArray(args.nextSteps)
          ? args.nextSteps.slice(0, 6).map((s) => String(s || '').trim().slice(0, 200)).filter(Boolean)
          : [],
        profile: profileRow?.profile || {},
        pricingApproved,
        estimateDisclaimer:
          'Planning estimate only — not a binding quote. Exact pricing and milestones are agreed in a written fixed quote before work begins.',
        generatedAt: new Date().toISOString(),
      };

      const savedReport = saveBusinessReport({
        chatSessionId,
        report: reportPayload,
      });

      const card = validateProboCard(
        {
          schemaVersion: 1,
          type: 'roadmap',
          reportId: savedReport.id,
          title: reportPayload.title,
          summary: reportPayload.summary,
          recommendationCount: reportPayload.recommendations.length,
        },
        { catalog, pricingApproved }
      );
      if (card) cards.push(card);

      return {
        result: {
          ok: true,
          reportId: savedReport.id,
          version: savedReport.version,
          estimateDisclaimer: reportPayload.estimateDisclaimer,
        },
        cards,
      };
    }

    case 'navigate_to_resource': {
      const resolved = resolveAllowlistedRoute(args.resourceId, catalog);
      if (!resolved) {
        return {
          result: {
            ok: false,
            blocked: true,
            error: 'Requested route is not in the allowlisted site routes.',
          },
          cards,
        };
      }

      const card = validateProboCard(
        {
          schemaVersion: 1,
          type: 'resource',
          resourceId: resolved.resourceId,
          title: resolved.title,
          description: resolved.description,
        },
        { catalog, pricingApproved }
      );
      if (card) cards.push(card);

      return {
        result: {
          ok: true,
          ...resolved,
        },
        cards,
      };
    }

    case 'submit_business_inquiry': {
      const chatSessionId = context.chatSessionId;
      if (!chatSessionId) {
        return { result: { ok: false, error: 'Missing active chatSessionId.' }, cards };
      }

      if (args.consentToken !== true || context.consentDeclined === true) {
        return {
          result: {
            ok: false,
            blocked: true,
            status: 400,
            reason: 'explicit_consent_required',
            error:
              'Explicit visitor consent is required before submitting an inquiry. Never write a lead without consent.',
          },
          cards,
        };
      }

      const contact = args.contact && typeof args.contact === 'object' ? args.contact : {};
      const name = typeof contact.name === 'string' ? contact.name.trim() : '';
      const email = typeof contact.email === 'string' ? contact.email.trim() : '';
      const idempotencyKey =
        typeof args.idempotencyKey === 'string' ? args.idempotencyKey.trim() : '';

      if (name.length < 2 || !EMAIL_RE.test(email)) {
        return {
          result: {
            ok: false,
            status: 400,
            error: 'Valid contact name and email are required.',
          },
          cards,
        };
      }
      if (!/^[A-Za-z0-9_-]{8,128}$/.test(idempotencyKey)) {
        return {
          result: {
            ok: false,
            status: 400,
            error: 'Valid idempotencyKey (8-128 alphanumeric/_/- chars) is required.',
          },
          cards,
        };
      }

      try {
        const committed = createConsentedAdvisorLead({
          submissionId: idempotencyKey,
          chatSessionId,
          name,
          email,
          phone: typeof contact.phone === 'string' ? contact.phone.trim().slice(0, 60) : '',
          company: typeof contact.company === 'string' ? contact.company.trim().slice(0, 160) : '',
          projectType: typeof contact.serviceSlug === 'string' ? contact.serviceSlug.trim() : 'other',
          brief: typeof contact.brief === 'string' ? contact.brief.trim().slice(0, 4000) : '',
          source: 'probo_chat_card',
          shareReport: Boolean(args.shareReport),
          shareTranscript: Boolean(args.shareTranscript),
          marketingOptIn: Boolean(args.marketingOptIn),
          privacyVersion: '2026-12-03-v1',
          requirements: args.reportId ? { reportId: String(args.reportId).slice(0, 128) } : undefined,
        });

        if (!committed?.lead?.id) {
          return {
            result: { ok: false, error: 'Database commit did not return a lead ID.' },
            cards,
          };
        }

        return {
          result: {
            ok: true,
            leadId: committed.lead.id,
            consentId: committed.consent?.id ?? null,
            replayed: Boolean(committed.replayed),
          },
          cards,
        };
      } catch (err) {
        return {
          result: {
            ok: false,
            status: err?.code === 'CONTACT_SUBMISSION_CONFLICT' ? 409 : 500,
            error: err?.message || 'Could not commit inquiry.',
          },
          cards,
        };
      }
    }

    case 'analyze_website': {
      const enabled =
        typeof context.webAnalyzerEnabled === 'boolean'
          ? context.webAnalyzerEnabled
          : process.env.PROBO_WEB_ANALYZER_ENABLED === 'true';
      if (!enabled) {
        return {
          result: {
            ok: false,
            blocked: true,
            reason: 'disabled',
            message: 'Website analyzer is disabled in this release.',
          },
          cards,
        };
      }
      if (args.explicitUserRequest !== true) {
        return {
          result: {
            ok: false,
            blocked: true,
            reason: 'explicit_user_request_required',
            message: 'analyze_website requires explicitUserRequest: true from the visitor.',
          },
          cards,
        };
      }

      const analyzed = await analyzePublicWebsite(args.url, context.ssrfOptions || {});
      return {
        result: analyzed,
        cards,
      };
    }

    default:
      return {
        result: { ok: false, error: `Unknown tool: ${name}` },
        cards,
      };
  }
}
