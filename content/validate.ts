// Self-contained validator with zero imports and erasable-only TS syntax
// so Node 22.18 can execute it directly via native type-stripping.

const VALID_INTENTS = new Set(['informational', 'commercial', 'transactional']);
const VALID_EVIDENCE_TYPES = new Set(['screenshot', 'metric', 'code', 'quote', 'diagram', 'data']);

function isValidIsoDate(val: unknown): val is string {
  if (typeof val !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(val)) return false;
  const d = new Date(`${val}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === val;
}

export interface ValidatableSeoItem {
  slug?: string;
  path?: string;
  isPillar?: boolean;
  primaryKeyword?: string;
  secondaryKeywords?: unknown;
  searchIntent?: unknown;
  author?: unknown;
  reviewedBy?: unknown;
  publishedAt?: unknown;
  updatedAt?: unknown;
  lastReviewedAt?: unknown;
  sources?: unknown;
  evidence?: unknown;
}

/**
 * Validates required SEO & E-E-A-T metadata on items that opt in via `primaryKeyword`.
 */
export function assertSeoFields(
  kind: string,
  item: ValidatableSeoItem | null | undefined,
  leaderIds: Iterable<string>
): void {
  if (!item?.primaryKeyword) return;

  const id = `${kind}:${item.slug ?? item.path ?? 'unknown'}`;
  const leaders = leaderIds instanceof Set ? leaderIds : new Set(leaderIds);

  if (typeof item.author !== 'string' || !item.author.trim()) {
    throw new Error(`${id} missing author`);
  }
  if (!leaders.has(item.author)) {
    throw new Error(`${id} invalid author "${item.author}"`);
  }

  const needsReviewer =
    kind === 'service' ||
    kind === 'solution' ||
    kind === 'pillar' ||
    kind === 'team' ||
    item.isPillar === true;
  if (needsReviewer && (typeof item.reviewedBy !== 'string' || !item.reviewedBy.trim())) {
    throw new Error(`${id} missing reviewedBy`);
  }
  if (item.reviewedBy !== undefined && item.reviewedBy !== null && item.reviewedBy !== '') {
    if (typeof item.reviewedBy !== 'string' || !leaders.has(item.reviewedBy)) {
      throw new Error(`${id} invalid reviewedBy "${String(item.reviewedBy)}"`);
    }
    if (kind === 'team' && item.reviewedBy === item.author) {
      throw new Error(`${id} reviewedBy must be a distinct leader from author`);
    }
  }

  if (
    !Array.isArray(item.secondaryKeywords) ||
    item.secondaryKeywords.length < 1 ||
    item.secondaryKeywords.some((k) => typeof k !== 'string' || !k.trim())
  ) {
    throw new Error(`${id} missing secondaryKeywords`);
  }

  if (typeof item.searchIntent !== 'string' || !item.searchIntent) {
    throw new Error(`${id} missing searchIntent`);
  }
  if (!VALID_INTENTS.has(item.searchIntent)) {
    throw new Error(`${id} invalid searchIntent "${item.searchIntent}"`);
  }

  if (!item.lastReviewedAt) {
    throw new Error(`${id} missing lastReviewedAt`);
  }
  if (!isValidIsoDate(item.lastReviewedAt)) {
    throw new Error(`${id} invalid lastReviewedAt "${String(item.lastReviewedAt)}"`);
  }

  if (!item.updatedAt) {
    throw new Error(`${id} missing updatedAt`);
  }
  if (!isValidIsoDate(item.updatedAt)) {
    throw new Error(`${id} invalid updatedAt "${String(item.updatedAt)}"`);
  }

  if (!Array.isArray(item.evidence) || item.evidence.length < 2) {
    throw new Error(`${id} missing evidence (>= 2 entries required)`);
  }
  for (let i = 0; i < item.evidence.length; i++) {
    const ev = item.evidence[i] as Record<string, unknown> | null;
    if (!ev || typeof ev !== 'object' || typeof ev.type !== 'string' || !VALID_EVIDENCE_TYPES.has(ev.type)) {
      throw new Error(`${id} invalid evidence[${i}].type`);
    }
    if (typeof ev.ref !== 'string' || !ev.ref.trim()) {
      throw new Error(`${id} missing evidence[${i}].ref`);
    }
    if (typeof ev.note !== 'string' || !ev.note.trim()) {
      throw new Error(`${id} missing evidence[${i}].note`);
    }
  }

  if (kind === 'guide' || kind === 'pillar') {
    if (!item.publishedAt) {
      throw new Error(`${id} missing publishedAt`);
    }
    if (!isValidIsoDate(item.publishedAt)) {
      throw new Error(`${id} invalid publishedAt "${String(item.publishedAt)}"`);
    }
  }

  if (kind === 'guide' || kind === 'pillar' || kind === 'team') {
    if (!Array.isArray(item.sources) || item.sources.length < 2) {
      throw new Error(`${id} missing sources (>= 2 entries required)`);
    }
  }
}
