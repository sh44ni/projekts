import assert from 'node:assert/strict';
import { assertSeoFields } from '../content/validate.ts';

const LEADERS = ['zeeshan-khan', 'christian-lavalle', 'umar-farooq', 'bilal-ahmed'];

const validGuide = {
  slug: 'test-guide',
  author: 'zeeshan-khan',
  primaryKeyword: 'custom software cost',
  secondaryKeywords: ['software budget', 'mvp quote'],
  searchIntent: 'informational',
  publishedAt: '2026-11-30',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  sources: [
    { label: 'Next.js Docs', url: 'https://nextjs.org/docs' },
    { label: 'OWASP Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/' },
  ],
  evidence: [
    { type: 'metric', ref: 'gsc-2026-11', note: 'Measured click data' },
    { type: 'diagram', ref: '/diagrams/cost-drivers.svg', note: 'Scope diagram' },
  ],
};

// Valid item passes without throwing
assertSeoFields('guide', validGuide, LEADERS);

// Missing primaryKeyword returns early (no-op)
assertSeoFields('guide', { slug: 'legacy-guide' }, LEADERS);

// Missing evidence throws
assert.throws(
  () => assertSeoFields('guide', { ...validGuide, evidence: [] }, LEADERS),
  /evidence/i
);

// Invalid searchIntent throws
assert.throws(
  () => assertSeoFields('guide', { ...validGuide, searchIntent: 'navigational' }, LEADERS),
  /searchIntent/i
);

// Missing reviewedBy on service/solution/pillar/team throws
assert.throws(
  () => assertSeoFields('service', { ...validGuide, slug: 'test-service' }, LEADERS),
  /reviewedBy/i
);

// Self-reviewed team profile throws
assert.throws(
  () =>
    assertSeoFields(
      'team',
      { ...validGuide, slug: 'zeeshan-khan', author: 'zeeshan-khan', reviewedBy: 'zeeshan-khan' },
      LEADERS
    ),
  /distinct leader/i
);

// Valid team profile passes
assertSeoFields(
  'team',
  { ...validGuide, slug: 'zeeshan-khan', author: 'zeeshan-khan', reviewedBy: 'umar-farooq' },
  LEADERS
);

console.log('Content model SEO validation checks passed.');
