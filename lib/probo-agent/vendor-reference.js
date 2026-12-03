/**
 * Curated, dated static vendor reference data for R2 lookup_software.
 * Never guesses live regional prices when plan pricing is unverified or absent.
 */

export const VENDOR_REFERENCE_VERIFIED_AS_OF = '2026-12-03';

export const VENDOR_REFERENCES = {
  'square-appointments': {
    vendorId: 'square-appointments',
    name: 'Square Appointments',
    aliases: ['square appointments', 'square booking', 'squareup appointments'],
    category: 'Salon & Appointment Booking',
    verifiedAsOf: VENDOR_REFERENCE_VERIFIED_AS_OF,
    pricingStatus: 'varies-by-location-and-tier',
    pricingNotes:
      'Offers tiered per-location plans (including a free single-location starter tier and paid Plus/Premium tiers in supported regions). Payment processing transaction rates are billed separately from software tiers.',
    keepWhen:
      'Keep Square Appointments when you have 1 location, standard service menus, and low monthly software fees without complex custom booking rules.',
    customAlternativeFit:
      'Consider an owned platform when you want automated Apple & Google Wallet stamps tied to bookings, bilingual custom contracts, or multi-location logic without per-location feature gates.',
    paymentProcessingNote:
      'Card-processing fees remain separate from software subscriptions regardless of whether you keep SaaS or build custom.',
  },
  'square-loyalty': {
    vendorId: 'square-loyalty',
    name: 'Square Loyalty',
    aliases: ['square loyalty', 'square rewards'],
    category: 'Customer Loyalty & Rewards',
    verifiedAsOf: VENDOR_REFERENCE_VERIFIED_AS_OF,
    pricingStatus: 'varies-by-location-tier',
    pricingNotes:
      'Priced as a monthly per-location add-on tied to Square POS in supported regions; exact tier varies by participating location count and market.',
    keepWhen:
      'Keep Square Loyalty if your checkout runs smoothly on Square POS and the monthly add-on is small relative to repeat customer revenue.',
    customAlternativeFit:
      'Custom Apple PassKit and Google Wallet loyalty fits when you want lock-screen stamp cards stamped automatically on visit completion with zero monthly per-location loyalty SaaS fees (note: $99/yr Apple Developer membership and hosting still apply).',
    paymentProcessingNote: 'Merchant card processing fees remain separate.',
  },
  fresha: {
    vendorId: 'fresha',
    name: 'Fresha',
    aliases: ['fresha'],
    category: 'Salon & Wellness Booking',
    verifiedAsOf: VENDOR_REFERENCE_VERIFIED_AS_OF,
    pricingStatus: 'varies-by-region-and-usage',
    pricingNotes:
      'Combines booking software, optional team/add-on fees, marketplace new-client commission fees, and payment processing fees depending on region and plan.',
    keepWhen:
      'Keep Fresha if you rely on its consumer marketplace discovery and your total monthly fees stay predictable.',
    customAlternativeFit:
      'Consider owning your booking and local SEO platform when marketplace commissions, add-on fees, or branded experience limits outweigh convenience.',
    paymentProcessingNote: 'Card processing fees are separate from software/marketplace fees.',
  },
  vagaro: {
    vendorId: 'vagaro',
    name: 'Vagaro',
    aliases: ['vagaro'],
    category: 'Salon, Spa & Fitness Software',
    verifiedAsOf: VENDOR_REFERENCE_VERIFIED_AS_OF,
    pricingStatus: 'varies-by-bookable-calendars',
    pricingNotes:
      'Priced based on the number of bookable calendars/staff plus optional feature add-ons (forms, branded app, marketing, text packs).',
    keepWhen:
      'Keep Vagaro when a small team fits comfortably on the base calendar tier and built-in templates work out of the box.',
    customAlternativeFit:
      'Custom software becomes attractive as calendar seats and paid add-ons stack up, or when you need custom bilingual contracts and Wallet passes.',
    paymentProcessingNote: 'Payment gateway/merchant fees remain separate.',
  },
  jobnimbus: {
    vendorId: 'jobnimbus',
    name: 'JobNimbus',
    aliases: ['jobnimbus', 'job nimbus'],
    category: 'Roofing & Contractor CRM',
    verifiedAsOf: VENDOR_REFERENCE_VERIFIED_AS_OF,
    pricingStatus: 'quote-and-per-user-tiers',
    pricingNotes:
      'Priced on tiered per-user plans with workflow, automation, and integration tiers depending on seat count and billing cycle.',
    keepWhen:
      'Keep JobNimbus if your crew uses its standard boards and per-user cost stays reasonable for your team size.',
    customAlternativeFit:
      'Consider a tailored CRM when per-seat costs escalate across estimators and crews, or when you need custom multi-stage SLA timers, 50+ RBAC rules, and custom Proposal Studio PDFs.',
    paymentProcessingNote: 'Any integrated financing or card processing fees remain separate.',
  },
  acculynx: {
    vendorId: 'acculynx',
    name: 'AccuLynx',
    aliases: ['acculynx'],
    category: 'Roofing Business Management',
    verifiedAsOf: VENDOR_REFERENCE_VERIFIED_AS_OF,
    pricingStatus: 'unknown-custom-quote',
    pricingNotes:
      'Sales-quoted per-user plans with optional add-ons; exact current monthly bill must be provided by the visitor (user_reported).',
    keepWhen:
      'Keep AccuLynx if your estimating and supplier integrations are deeply embedded and team seat spend is acceptable.',
    customAlternativeFit:
      'Custom CRM/estimating platforms fit when per-seat licensing restricts field visibility or custom proposal workflows.',
    paymentProcessingNote: 'Merchant/financing fees are separate.',
  },
  roofr: {
    vendorId: 'roofr',
    name: 'Roofr',
    aliases: ['roofr'],
    category: 'Roofing Measurements, Proposals & CRM',
    verifiedAsOf: VENDOR_REFERENCE_VERIFIED_AS_OF,
    pricingStatus: 'varies-by-plan-and-measurements',
    pricingNotes:
      'Offers tiered software subscriptions separate from per-report aerial roof measurement fees.',
    keepWhen:
      'Keep Roofr for fast aerial measurements and simple proposals when team seat limits do not constrain you.',
    customAlternativeFit:
      'You can keep aerial measurement reports as a low-cost input while building an owned multi-stage CRM and custom proposal engine around your process.',
    paymentProcessingNote: 'Measurement credits and payment fees are separate from CRM software.',
  },
  hubspot: {
    vendorId: 'hubspot',
    name: 'HubSpot',
    aliases: ['hubspot', 'hubspot crm'],
    category: 'CRM & Marketing Automation',
    verifiedAsOf: VENDOR_REFERENCE_VERIFIED_AS_OF,
    pricingStatus: 'varies-by-hub-seats-and-contacts',
    pricingNotes:
      'Includes a free core CRM tier, with paid Starter, Professional, and Enterprise hubs scaling by paid seats and marketing contact tiers.',
    keepWhen:
      'Keep HubSpot (especially Free or low-cost Starter) when standard contact tracking and email sequences already match your sales process.',
    customAlternativeFit:
      'Custom CRM or selective API integration makes sense when Professional/Enterprise seat jumps and contact-tier overages outpace a tailored build.',
    paymentProcessingNote: 'Commerce/payment processing fees remain separate.',
  },
  gohighlevel: {
    vendorId: 'gohighlevel',
    name: 'GoHighLevel',
    aliases: ['gohighlevel', 'highlevel', 'ghl'],
    category: 'Marketing & Lead Automation Suite',
    verifiedAsOf: VENDOR_REFERENCE_VERIFIED_AS_OF,
    pricingStatus: 'varies-by-plan-and-usage',
    pricingNotes:
      'Monthly account tier plus metered SMS, voice, email, and AI usage charges.',
    keepWhen:
      'Keep GoHighLevel if standard funnel templates and SMS workflows cover your needs cleanly.',
    customAlternativeFit:
      'Consider custom portals/automations when you need strict RBAC permissions, owned databases, bilingual contracts, or deep operational workflows beyond marketing funnels.',
    paymentProcessingNote: 'Stripe/merchant fees and telecom SMS usage are separate.',
  },
};

function normalizeVendorKey(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function lookupSoftwareReference({ vendor, product = '', region = '' } = {}) {
  const query = normalizeVendorKey(vendor || product);
  if (!query) {
    return {
      ok: true,
      status: 'unknown',
      provenance: 'vendor_reference',
      verifiedAsOf: VENDOR_REFERENCE_VERIFIED_AS_OF,
      reason: 'No vendor name supplied. Ask the visitor for their current software name and actual monthly bill.',
    };
  }

  for (const entry of Object.values(VENDOR_REFERENCES)) {
    const idNorm = normalizeVendorKey(entry.vendorId);
    const nameNorm = normalizeVendorKey(entry.name);
    const aliasMatch = entry.aliases.some((a) => normalizeVendorKey(a) === query || query.includes(normalizeVendorKey(a)));
    if (query === idNorm || query === nameNorm || aliasMatch) {
      return {
        ok: true,
        status: 'verified_reference',
        provenance: 'vendor_reference',
        region: region ? String(region).trim().slice(0, 40) : 'unspecified',
        exactPriceKnown: false,
        note: 'Static reference only — ask the visitor for their actual current monthly or annual spend (user_reported) before running cost calculations.',
        ...entry,
      };
    }
  }

  return {
    ok: true,
    status: 'unknown',
    provenance: 'vendor_reference',
    vendor: String(vendor || product).trim().slice(0, 120),
    region: region ? String(region).trim().slice(0, 40) : 'unspecified',
    verifiedAsOf: VENDOR_REFERENCE_VERIFIED_AS_OF,
    reason:
      'Vendor is not in our dated static reference table. Do NOT guess pricing; ask the visitor for their actual current plan cost (user_reported) or mark it unknown.',
  };
}
