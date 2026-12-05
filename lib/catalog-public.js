import { BUYER_GOALS, CATALOG_SERVICES, PACKAGES } from '../content/packages.ts';
import { CLAIMS } from '../content/claims.ts';

const USD_WHOLE_FORMATTER = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const PENDING_POLICY = 'Custom written fixed quote (starting price pending founder approval)';

export function isPricingApproved(overrideFlag) {
  if (typeof overrideFlag === 'boolean') return overrideFlag;
  const raw =
    overrideFlag ??
    process.env.PACKAGES_PRICING_APPROVED ??
    process.env.NEXT_PUBLIC_PACKAGES_PRICING_APPROVED;
  if (raw === 'false') return false;
  if (raw === 'true') return true;
  return PACKAGES.every((pkg) => pkg.approvalStatus === 'approved');
}

function formatPackagePrice(pkg) {
  if (pkg.startingPriceMinor === null) {
    return {
      startingPriceFormatted: 'Custom quote',
      pricingDisplayPolicy: 'Written fixed quote tailored to scope',
    };
  }
  const dollars = pkg.startingPriceMinor / 100;
  const formatted = USD_WHOLE_FORMATTER.format(dollars);
  if (pkg.billingUnit === 'month') {
    return {
      startingPriceFormatted: `From ${formatted}/mo`,
      pricingDisplayPolicy: 'Optional flat monthly partnership starting rate',
    };
  }
  if (pkg.id === 'business-launch') {
    return {
      startingPriceFormatted: `From ${formatted}`,
      pricingDisplayPolicy: 'Depending on initial scope · written fixed quote',
    };
  }
  return {
    startingPriceFormatted: `From ${formatted}`,
    pricingDisplayPolicy: 'Starting fixed project price depending on scope',
  };
}

export function getPublicCatalog({ pricingApproved } = {}) {
  const approvedPricing = isPricingApproved(pricingApproved);

  const claims = CLAIMS.filter(
    (claim) => claim.status !== 'prohibited' && claim.permissionStatus === 'approved-public'
  ).map((claim) => ({ ...claim }));

  const approvedClaimIdSet = new Set(claims.map((c) => c.claimId));

  const packages = PACKAGES.map((pkg) => {
    const canExposePrice =
      pkg.startingPriceMinor === null
        ? pkg.approvalStatus === 'approved'
        : approvedPricing && pkg.approvalStatus === 'approved';
    if (!canExposePrice) {
      return {
        ...pkg,
        inclusions: [...pkg.inclusions],
        boundaries: [...pkg.boundaries],
        exclusions: [...pkg.exclusions],
        startingPriceMinor: null,
        startingPriceFormatted: null,
        pricingDisplayPolicy: PENDING_POLICY,
      };
    }

    const { startingPriceFormatted, pricingDisplayPolicy } = formatPackagePrice(pkg);
    return {
      ...pkg,
      inclusions: [...pkg.inclusions],
      boundaries: [...pkg.boundaries],
      exclusions: [...pkg.exclusions],
      startingPriceFormatted,
      pricingDisplayPolicy,
    };
  });

  const services = CATALOG_SERVICES.map((service) => ({
    ...service,
    goals: [...service.goals],
    relatedVendorIds: service.relatedVendorIds ? [...service.relatedVendorIds] : [],
    deliverables: [...service.deliverables],
    exclusions: [...service.exclusions],
    relevantIndustries: [...service.relevantIndustries],
    approvedClaimIds: service.approvedClaimIds.filter((id) => approvedClaimIdSet.has(id)),
  }));

  const goals = BUYER_GOALS.map((goal) => ({ ...goal }));

  return {
    goals,
    services,
    packages,
    claims,
  };
}
