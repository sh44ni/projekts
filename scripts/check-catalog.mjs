import assert from 'node:assert/strict';
import fs from 'node:fs';
import { BUYER_GOALS, CATALOG_SERVICES, PACKAGES } from '../content/packages.ts';
import { CLAIMS } from '../content/claims.ts';
import { getPublicCatalog, isPricingApproved } from '../lib/catalog-public.js';

function assertUniqueIds(items, key, label) {
  const seen = new Set();
  for (const item of items) {
    const id = item[key];
    assert.equal(typeof id, 'string', `${label} missing string ${key}`);
    assert(id.trim().length > 0, `${label} has empty ${key}`);
    assert(!seen.has(id), `Duplicate ${label} ${key}: ${id}`);
    seen.add(id);
  }
  return seen;
}

// 1. Unique IDs across goals, services, packages, and claims
assert.equal(BUYER_GOALS.length, 4, 'Expected exactly 4 buyer goals');
const goalIds = assertUniqueIds(BUYER_GOALS, 'id', 'BUYER_GOALS');
const serviceIds = assertUniqueIds(CATALOG_SERVICES, 'id', 'CATALOG_SERVICES');
assertUniqueIds(PACKAGES, 'id', 'PACKAGES');
assertUniqueIds(CLAIMS, 'claimId', 'CLAIMS');

assert.equal(CATALOG_SERVICES.length, 10, 'Expected all 10 existing service routes in CATALOG_SERVICES');

for (const svc of CATALOG_SERVICES) {
  assert(svc.goals.length >= 1, `Service ${svc.id} must map to at least 1 buyer goal`);
  for (const g of svc.goals) {
    assert(goalIds.has(g), `Service ${svc.id} references unknown goal ${g}`);
  }
}

// 2. Every service route (and goal route) exists in SEO-SINGLE-LAUNCH-MANIFEST.json
const manifest = JSON.parse(fs.readFileSync(new URL('../SEO-SINGLE-LAUNCH-MANIFEST.json', import.meta.url), 'utf8'));
const manifestPaths = new Set((manifest.pages || []).map((p) => p.path));

for (const svc of CATALOG_SERVICES) {
  assert(manifestPaths.has(svc.route), `Service route ${svc.route} missing from SEO-SINGLE-LAUNCH-MANIFEST.json`);
  const ctaBase = svc.ctaHref.split(/[?#]/)[0];
  assert(manifestPaths.has(ctaBase), `Service CTA base path ${ctaBase} missing from SEO-SINGLE-LAUNCH-MANIFEST.json`);
}

for (const goal of BUYER_GOALS) {
  for (const href of [goal.primaryHref, goal.secondaryHref]) {
    const base = href.split(/[?#]/)[0];
    assert(manifestPaths.has(base), `Goal ${goal.id} href ${base} missing from SEO-SINGLE-LAUNCH-MANIFEST.json`);
  }
}

// 3. Every approvedClaimIds on services resolves in CLAIMS and is approved-public + non-prohibited
const claimById = new Map(CLAIMS.map((c) => [c.claimId, c]));
for (const svc of CATALOG_SERVICES) {
  assert(svc.approvedClaimIds.length >= 1, `Service ${svc.id} must reference at least 1 approved claim`);
  for (const claimId of svc.approvedClaimIds) {
    const record = claimById.get(claimId);
    assert(record, `Service ${svc.id} references unknown claimId ${claimId}`);
    assert.notEqual(record.status, 'prohibited', `Service ${svc.id} references prohibited claim ${claimId}`);
    assert.equal(
      record.permissionStatus,
      'approved-public',
      `Service ${svc.id} references non-public claim ${claimId} (${record.permissionStatus})`
    );
  }
}

// 4. Verify docs/transformation/06-claim-registry.json parity with content/claims.ts when docs/ exists
const registryUrl = new URL('../docs/transformation/06-claim-registry.json', import.meta.url);
if (fs.existsSync(registryUrl)) {
  const registryJson = JSON.parse(fs.readFileSync(registryUrl, 'utf8'));
  assert(Array.isArray(registryJson.claims), '06-claim-registry.json must contain a claims array');
  assert.equal(
    registryJson.claims.length,
    CLAIMS.length,
    '06-claim-registry.json claims count must match content/claims.ts'
  );
  for (const c of registryJson.claims) {
    const tsClaim = claimById.get(c.claimId);
    assert(tsClaim, `06-claim-registry.json claim ${c.claimId} missing from content/claims.ts`);
    assert.equal(c.status, tsClaim.status, `Status mismatch for ${c.claimId}`);
    assert.equal(c.permissionStatus, tsClaim.permissionStatus, `permissionStatus mismatch for ${c.claimId}`);
  }
}

// 5. Verify approved defaults and getPublicCatalog({ pricingApproved: false }) emergency kill-switch
assert.equal(isPricingApproved(), true);
assert.equal(isPricingApproved(false), false);
assert.equal(isPricingApproved(true), true);
assert.equal(isPricingApproved('true'), true);
assert.equal(isPricingApproved('false'), false);

const unapprovedCatalog = getPublicCatalog({ pricingApproved: false });
assert.equal(unapprovedCatalog.services.length, serviceIds.size);
for (const pkg of unapprovedCatalog.packages) {
  if (pkg.id !== 'custom-business-solutions') {
    assert.equal(pkg.startingPriceMinor, null, `Kill-switch must clear startingPriceMinor for ${pkg.id}`);
    assert.equal(pkg.startingPriceFormatted, null, `Kill-switch must hide price for ${pkg.id}`);
  } else {
    assert.equal(pkg.startingPriceMinor, null);
    assert.equal(pkg.startingPriceFormatted, 'Custom quote');
  }
}

for (const claim of unapprovedCatalog.claims) {
  assert.notEqual(claim.status, 'prohibited', `Prohibited claim leaked: ${claim.claimId}`);
  assert.equal(claim.permissionStatus, 'approved-public', `Non-public claim leaked: ${claim.claimId}`);
}
const publicClaimIds = new Set(unapprovedCatalog.claims.map((c) => c.claimId));
assert(!publicClaimIds.has('riseup-private-16k-job-claim'), 'Prohibited $16,000 claim must be excluded');
assert(!publicClaimIds.has('telal-domain-link'), 'Restricted telalalbidaya.cloud claim must be excluded');
assert(!publicClaimIds.has('al-ghawali-manpower-metrics'), 'Unconfirmed metrics claim must be excluded');

// 6. Verify default catalog and getPublicCatalog({ pricingApproved: true }) expose 100000, 350000, 50000 cleanly
for (const catalogVariant of [getPublicCatalog(), getPublicCatalog({ pricingApproved: true })]) {
  const pkgById = new Map(catalogVariant.packages.map((p) => [p.id, p]));
  assert.equal(pkgById.get('business-launch')?.startingPriceMinor, 100000);
  assert.equal(pkgById.get('business-launch')?.startingPriceFormatted, 'From $1,000');
  assert.equal(pkgById.get('business-growth')?.startingPriceMinor, 350000);
  assert.equal(pkgById.get('business-growth')?.startingPriceFormatted, 'From $3,500');
  assert.equal(pkgById.get('monthly-partnership')?.startingPriceMinor, 50000);
  assert.equal(pkgById.get('monthly-partnership')?.startingPriceFormatted, 'From $500/mo');
  assert.equal(pkgById.get('custom-business-solutions')?.startingPriceMinor, null);
  assert.equal(pkgById.get('custom-business-solutions')?.startingPriceFormatted, 'Custom quote');
}

console.log(
  'Catalog IDs, manifest routes, claim registry parity, pricing approval gate, and claim sanitization checks passed.'
);

// 7. Verify lib/probo-chat-knowledge.js contains zero stale forbidden strings
const proboKnowledgeSrc = fs.readFileSync(new URL('../lib/probo-chat-knowledge.js', import.meta.url), 'utf8');
const FORBIDDEN_PROBO_STRINGS = [
  'Vista, CA',
  '7 to 75',
  '259',
  '10-phase',
  '4-stage',
  'no standalone case pages',
];
const foundForbidden = FORBIDDEN_PROBO_STRINGS.filter((token) => proboKnowledgeSrc.includes(token));
assert.equal(
  foundForbidden.length,
  0,
  `lib/probo-chat-knowledge.js still contains stale forbidden strings: ${foundForbidden.join(', ')}`
);

console.log('Probo knowledge stale-string guard passed.');
