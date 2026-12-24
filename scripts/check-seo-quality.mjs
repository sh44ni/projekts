#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  analyzePage,
  computeInboundLinks,
  computeNearDuplicatePairs,
  getIgnoredRanges,
  inRanges,
  normalizeInternalHref,
  normalizePath,
  parseAttrs,
  parseSitemap,
} from './audit-live-seo.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const CONCURRENCY = 6;

const PROFILE_RANK = { G1: 1, G2: 2, G3: 3, G4: 4, G5: 5, G6: 6, GF: 7 };

// Explicit 20px Google desktop SERP Arial per-character width lookup table (in px).
const TITLE_CHAR_PX_20 = {
  // Narrow glyphs (~5–6px)
  i: 5, j: 5, l: 5, I: 6, '1': 6, '|': 5, '.': 5, ',': 5, ':': 6, ';': 6, '!': 6, "'": 5, '’': 5, '‘': 5,
  // Narrow-mid glyphs (~6–7px)
  f: 6, r: 7, t: 6, '(': 7, ')': 7, '[': 7, ']': 7, '-': 7, ' ': 6, '/': 6,
  // Standard lowercase (~10–11px)
  a: 11, b: 11, c: 10, d: 11, e: 11, g: 11, h: 11, k: 10, n: 11, o: 11, p: 11, q: 11, s: 10, u: 11, v: 10, x: 10, y: 10, z: 10,
  // Digits 0, 2–9 (~11px)
  '0': 11, '2': 11, '3': 11, '4': 11, '5': 11, '6': 11, '7': 11, '8': 11, '9': 11,
  // Wide lowercase (~15–16px)
  w: 15, m: 16,
  // Standard uppercase (~13–14px)
  A: 13, B: 13, C: 14, D: 14, E: 13, F: 13, G: 14, H: 14, J: 13, K: 13, L: 13, N: 14, O: 14, P: 13, Q: 14, R: 14, S: 13, T: 13, U: 14, V: 13, X: 13, Y: 13, Z: 13,
  // Wide uppercase (~17–19px)
  M: 17, W: 19,
  // Common punctuation & symbols
  '&': 15, '@': 18, '%': 17, '—': 18, '–': 11, '?': 11, '+': 12, '$': 11, '×': 12, '"': 8, '“': 9, '”': 9,
};

export function estimateTitlePixelWidth(title = '') {
  let px = 0;
  for (const ch of String(title || '')) {
    px += TITLE_CHAR_PX_20[ch] ?? 11;
  }
  return Math.round(px);
}

const BLOCKED_H2_PHRASES = [
  'continue reading',
  'ready to put this into production?',
  'related capability & shipped proof',
  'checks before relying on the workflow',
  'primary references',
  'relevant work and practical next steps',
  'engineering references',
  'an illustrative workflow',
  'exceptions belong in the scope',
];

const ALLOWLIST_H2 = new Set(['frequently asked questions', 'sources']);

const BANNED_PHRASES = [
  'executive leadership',
  'engineering command',
  'active corridors',
  'unified mandate',
  'zero junior handoffs',
  'across all of america',
  'engineered around',
  'world-class',
  'cutting-edge',
  'seamless',
  'robust',
  'leverage',
  'synergy',
  "in today's fast-paced",
  'unlock',
  'supercharge',
];

const BANNED_PHRASE_PATTERNS = BANNED_PHRASES.map((phrase) => ({
  phrase,
  re: new RegExp(`\\b${phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i'),
}));

const WORD_MINIMUMS = {
  service: 1800,
  solution: 1200,
  guide: 1500,
  'case-study': 1500,
  tool: 800,
  team: 150,
};

const PAYLOAD_BUDGETS = {
  guide: { maxGzipBytes: 30 * 1024, minTextExclRscPct: 30, minMainOfTextPct: 70, maxRscPct: 60 },
  'case-study': { maxGzipBytes: 30 * 1024, minTextExclRscPct: 30, minMainOfTextPct: 70, maxRscPct: 60 },
  service: { maxGzipBytes: 40 * 1024, minTextExclRscPct: 25, minMainOfTextPct: 65, maxRscPct: 60 },
  solution: { maxGzipBytes: 40 * 1024, minTextExclRscPct: 25, minMainOfTextPct: 65, maxRscPct: 60 },
  default: { maxGzipBytes: 40 * 1024, minTextExclRscPct: 20, minMainOfTextPct: 60, maxRscPct: 60 },
};

const COMMERCIAL_TYPES = new Set(['core', 'service', 'solution']);

function parseIsoYmd(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const m = raw.trim().match(/^(\d{4}-\d{2}-\d{2})(?:$|T)/);
  if (!m) return null;
  const d = new Date(`${m[1]}T00:00:00Z`);
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== m[1]) return null;
  return m[1];
}

function extractAllInternalLinks(html, pageOrigin) {
  const ignoredRanges = getIgnoredRanges(html);
  const links = new Set();
  for (const m of html.matchAll(/<a\b([^>]*)>/gi)) {
    if (inRanges(m.index, ignoredRanges)) continue;
    const attrs = parseAttrs(m[1]);
    const norm = normalizeInternalHref(attrs.href, pageOrigin);
    if (norm) links.add(norm);
  }
  return [...links];
}

function wordMinimumFor(type, pagePath) {
  if (type === 'core') return pagePath === '/' ? 900 : null;
  return WORD_MINIMUMS[type] ?? null;
}

function payloadBudgetFor(type) {
  return PAYLOAD_BUDGETS[type] ?? PAYLOAD_BUDGETS.default;
}

function groupByValue(pages, pickValue) {
  const groups = new Map();
  for (const p of pages) {
    const val = pickValue(p);
    if (!val) continue;
    if (!groups.has(val)) groups.set(val, []);
    groups.get(val).push(p.path);
  }
  return groups;
}

function formatOthers(paths, selfPath) {
  const others = paths.filter((p) => p !== selfPath);
  if (others.length <= 3) return others.join(', ');
  return `${others.slice(0, 3).join(', ')} (+${others.length - 3} more)`;
}

export function evaluateQuality({
  pages,
  manifestByPath = new Map(),
  sitemapEntries = [],
  redirects = [],
  redirectChecks = [],
  profile = 'G1',
  onlyPath = null,
  origin = 'http://127.0.0.1:3100',
  todayUtc = new Date().toISOString().slice(0, 10),
}) {
  const rank = PROFILE_RANK[profile];
  if (!rank) throw new Error(`Unknown profile "${profile}". Expected one of: ${Object.keys(PROFILE_RANK).join(', ')}`);

  const g2Plus = rank >= PROFILE_RANK.G2;
  const g3Plus = rank >= PROFILE_RANK.G3;
  const g5Plus = rank >= PROFILE_RANK.G5;
  const errors = [];
  const warnings = [];

  const pushFinding = (severity, pagePath, rule, message) => {
    if (severity === 'off') return;
    const item = { path: pagePath, rule, message };
    if (severity === 'error') errors.push(item);
    else warnings.push(item);
  };

  computeInboundLinks(pages);
  const jaccardPairs = computeNearDuplicatePairs(pages, 0.2);

  const titleGroups = groupByValue(pages, (p) => (p.title ? p.title : null));
  const descGroups = groupByValue(pages, (p) => (p.description ? p.description : null));
  const ogImageGroups = groupByValue(pages, (p) => (p.ogImage ? p.ogImage : null));
  const redirectSourceSet = new Set(redirects.map((r) => normalizePath(r.source)));

  // Sitemap duplicate & coverage checks
  const sitemapPathCounts = new Map();
  for (const entry of sitemapEntries) {
    try {
      const p = normalizePath(new URL(entry.loc).pathname);
      sitemapPathCounts.set(p, (sitemapPathCounts.get(p) || 0) + 1);
    } catch {
      pushFinding('error', entry.loc, 'sitemap-status', `Invalid sitemap URL: ${entry.loc}`);
    }
  }
  for (const [p, count] of sitemapPathCounts.entries()) {
    if (count > 1 && (!onlyPath || p === onlyPath)) {
      pushFinding('error', p, 'sitemap-status', `Duplicate sitemap entry (${count} occurrences)`);
    }
  }
  if (!onlyPath && manifestByPath.size > 0 && sitemapEntries.length > 0) {
    for (const p of manifestByPath.keys()) {
      if (!sitemapPathCounts.has(p)) {
        pushFinding('error', p, 'sitemap-status', 'Indexable manifest route missing from /sitemap.xml');
      }
    }
  }

  for (const page of pages) {
    if (onlyPath && page.path !== onlyPath) continue;
    const manifestEntry = manifestByPath.get(page.path);
    const pageType = page._pageType || manifestEntry?.type || 'guide';

    // 1. G1+ HTTP & structural checks
    if (page.status !== 200) {
      pushFinding('error', page.path, 'http-status', `Expected HTTP 200, received ${page.status}`);
    }
    if (page.h1Count !== 1) {
      pushFinding('error', page.path, 'h1-count', `Expected 1 H1 element, found ${page.h1Count}`);
    }
    if (!page.canonicalMatchesSelf) {
      pushFinding(
        'error',
        page.path,
        'canonical-self',
        `Canonical "${page.canonical || 'missing'}" does not match "${page.sitemapLoc || page.url}"`
      );
    }
    if ((page.jsonLdParseErrors || []).length > 0) {
      pushFinding(
        'error',
        page.path,
        'jsonld-parse',
        `Invalid JSON-LD (${page.jsonLdParseErrors.join('; ')})`
      );
    }
    for (const issue of page.jsonLdSchemaIssues || []) {
      pushFinding('error', page.path, 'jsonld-schema', issue);
    }

    // 2. Hidden streaming divs (<div hidden id="S:..."> only)
    if (page.hiddenStreamDivCount > 0) {
      pushFinding(
        'error',
        page.path,
        'hidden-stream-divs',
        `Found ${page.hiddenStreamDivCount} streamed <div hidden id="S:..."> block(s) (${page.hiddenStreamPct}% of visible text)`
      );
    }

    // 3. Blocked H2 phrases (Appendix C)
    for (const h2 of page.h2 || []) {
      const norm = h2.replace(/\s+/g, ' ').trim().toLowerCase();
      if (!norm) {
        pushFinding('error', page.path, 'blocked-h2', 'Empty/untitled <h2> element');
        continue;
      }
      if (ALLOWLIST_H2.has(norm)) continue;
      const hit = BLOCKED_H2_PHRASES.find((phrase) => norm.includes(phrase));
      if (hit) {
        pushFinding('error', page.path, 'blocked-h2', `Blocked H2 phrase "${h2}"`);
      }
    }

    // 4. Generic anchor text in <main> (Appendix C)
    if (page.genericAnchorsInMain?.count > 0) {
      const sample = [...new Set(page.genericAnchorsInMain.matches.map((m) => m.text))].slice(0, 4).join(', ');
      pushFinding(
        'error',
        page.path,
        'generic-anchors',
        `${page.genericAnchorsInMain.count} generic anchor(s) in <main> (${sample})`
      );
    }

    // 5. Image dimensions & non-decorative alt
    if (page.images?.imgsMissingDims > 0) {
      pushFinding(
        'error',
        page.path,
        'img-dims',
        `${page.images.imgsMissingDims} <img> element(s) missing width/height`
      );
    }
    if ((page.images?.nonDecorativeImgsMissingAlt || 0) > 0 || (page.images?.imgsMissingAlt || 0) > 0) {
      const count = Math.max(page.images.nonDecorativeImgsMissingAlt || 0, page.images.imgsMissingAlt || 0);
      pushFinding(
        'error',
        page.path,
        'img-alt',
        `${count} non-decorative <img> element(s) missing non-empty alt`
      );
    }

    // 6. Sitemap lastmod rules (when route is in sitemap or sitemapLastmod was provided)
    const inSitemap = sitemapPathCounts.has(page.path) || page._inSitemap === true;
    if (inSitemap) {
      if (!page.sitemapLastmod) {
        pushFinding('error', page.path, 'sitemap-lastmod', 'Sitemap entry missing <lastmod>');
      } else {
        const lastmodYmd = parseIsoYmd(page.sitemapLastmod);
        if (!lastmodYmd) {
          pushFinding('error', page.path, 'sitemap-lastmod', `Invalid <lastmod> date "${page.sitemapLastmod}"`);
        } else {
          if (lastmodYmd > todayUtc) {
            pushFinding(
              'error',
              page.path,
              'sitemap-lastmod',
              `<lastmod> ${lastmodYmd} is after today UTC (${todayUtc})`
            );
          }
          const pubYmd = parseIsoYmd(page.datePublished);
          if (pubYmd && lastmodYmd < pubYmd) {
            pushFinding(
              'error',
              page.path,
              'sitemap-lastmod',
              `<lastmod> ${lastmodYmd} is earlier than JSON-LD datePublished (${pubYmd})`
            );
          }
        }
      }
    }

    // 7. Unique og:image (G1+ error)
    if (!page.ogImage) {
      pushFinding('error', page.path, 'unique-og-image', 'Missing og:image meta tag');
    } else {
      const shared = ogImageGroups.get(page.ogImage) || [];
      if (shared.length > 1) {
        pushFinding(
          'error',
          page.path,
          'unique-og-image',
          `og:image "${page.ogImage}" is shared with ${formatOthers(shared, page.path)}`
        );
      }
    }

    // 8. Title & description uniqueness (G1+ error) + lengths (G1/G2 warn, G3+ error)
    if (page.title) {
      const dupTitles = titleGroups.get(page.title) || [];
      if (dupTitles.length > 1) {
        pushFinding(
          'error',
          page.path,
          'duplicate-title',
          `Title duplicates ${formatOthers(dupTitles, page.path)}`
        );
      }
    }
    if (page.description) {
      const dupDescs = descGroups.get(page.description) || [];
      if (dupDescs.length > 1) {
        pushFinding(
          'error',
          page.path,
          'duplicate-description',
          `Meta description duplicates ${formatOthers(dupDescs, page.path)}`
        );
      }
    }

    const g3Severity = g3Plus ? 'error' : 'warn';
    if (
      page.title &&
      page.h1?.[0] &&
      page.title.trim().toLowerCase() === page.h1[0].trim().toLowerCase()
    ) {
      pushFinding(
        g3Severity,
        page.path,
        'duplicate-h1-title',
        'Page <title> duplicates primary <h1> verbatim'
      );
    }
    if (!page.title || page.titleLength > 60) {
      pushFinding(
        g3Severity,
        page.path,
        'title-length',
        !page.title ? 'Missing <title>' : `Title length ${page.titleLength} > 60 chars`
      );
    }
    if (g5Plus && page.title) {
      const px = estimateTitlePixelWidth(page.title);
      if (px > 580) {
        pushFinding(
          'error',
          page.path,
          'title-pixel-width',
          `Title estimated width ${px}px > 580px`
        );
      }
    }
    if (g5Plus) {
      if (page.descriptionLength < 140 || page.descriptionLength > 155) {
        pushFinding(
          'error',
          page.path,
          'description-length',
          `Description length ${page.descriptionLength} outside 140–155 chars (G5+)`
        );
      }
      if (!String(page.ogTitle || '').trim()) {
        pushFinding(
          'error',
          page.path,
          'og-title',
          'Missing non-empty og:title meta tag'
        );
      }
      for (const qa of page.questionH2Answers || []) {
        if (qa.words < 40 || qa.words > 60) {
          pushFinding(
            'error',
            page.path,
            'question-h2-answer-words',
            `Question H2 "${qa.heading}" direct <p> has ${qa.words} words (expected 40–60)`
          );
        }
      }
    } else if (page.descriptionLength < 110 || page.descriptionLength > 160) {
      pushFinding(
        g3Severity,
        page.path,
        'description-length',
        `Description length ${page.descriptionLength} outside 110–160 chars`
      );
    }

    // 9. HTML gzip & text/HTML budgets (§1.3)
    const budget = payloadBudgetFor(pageType);
    const budgetHits = [];
    if (page.gzipBytes > budget.maxGzipBytes) {
      budgetHits.push(`gzip ${(page.gzipBytes / 1024).toFixed(1)}KB > ${budget.maxGzipBytes / 1024}KB`);
    }
    if (page.textToHtmlExclRscPct < budget.minTextExclRscPct) {
      budgetHits.push(`text/HTML(excl RSC) ${page.textToHtmlExclRscPct}% < ${budget.minTextExclRscPct}%`);
    }
    if ((page.mainTextPctOfAllText ?? 100) < budget.minMainOfTextPct) {
      budgetHits.push(`main/allText ${page.mainTextPctOfAllText}% < ${budget.minMainOfTextPct}%`);
    }
    if (page.rscPct > budget.maxRscPct) {
      budgetHits.push(`RSC ${page.rscPct}% > ${budget.maxRscPct}%`);
    }
    if (g3Plus && page.textToHtmlPct <= 10.5) {
      budgetHits.push(`raw text/HTML ${page.textToHtmlPct}% <= 10.5%`);
    }
    if (budgetHits.length > 0) {
      pushFinding(g3Severity, page.path, 'payload-budget', budgetHits.join('; '));
    }

    // 10. Main-content word minimum
    const minWords = wordMinimumFor(pageType, page.path);
    if (minWords !== null && page.mainWords < minWords) {
      pushFinding(
        g3Severity,
        page.path,
        'word-minimum',
        `Main words ${page.mainWords} < ${minWords} (${pageType})`
      );
    }

    // 11. Inbound contextual links in <main> (G1 warn, G2+ error)
    if (page.inboundInMainCount < 3) {
      pushFinding(
        g2Plus ? 'error' : 'warn',
        page.path,
        'inbound-links',
        `Inbound contextual links in <main>: ${page.inboundInMainCount} (< 3)`
      );
    }

    // 12. Internal links to redirecting URLs (G2+ error when redirects exist)
    if (g2Plus && redirectSourceSet.size > 0) {
      const links = page._allInternalLinks || page.internalLinksInMain || [];
      const badTargets = links.filter((t) => redirectSourceSet.has(t));
      if (badTargets.length > 0) {
        pushFinding(
          'error',
          page.path,
          'redirect-link',
          `Internal link(s) point to redirecting URL: ${badTargets.join(', ')}`
        );
      }
    }

    // 13. G3+ evidence & real content image (skip marketing gates on legal policy pages)
    if (g3Plus && pageType !== 'legal') {
      if ((page.images?.contentImgCount || 0) < 1) {
        pushFinding(
          'error',
          page.path,
          'content-image',
          'Missing >= 1 real content image outside Probo decorative fallback'
        );
      }
      const evCount = page._evidenceCount ?? page.evidenceCount ?? manifestEntry?.evidenceCount ?? null;
      if (evCount === null || evCount < 2) {
        pushFinding(
          'error',
          page.path,
          'evidence-entries',
          evCount === null ? 'Missing >= 2 evidence entries' : `Only ${evCount} evidence entry (< 2)`
        );
      }
    }

    // 14. Always warnings: readability & Appendix C banned phrases
    const minFlesch = COMMERCIAL_TYPES.has(pageType) ? 45 : 40;
    if (page.fleschReadingEase !== null && page.fleschReadingEase < minFlesch) {
      pushFinding(
        'warn',
        page.path,
        'readability-flesch',
        `Flesch Reading Ease ${page.fleschReadingEase} < ${minFlesch} (${pageType})`
      );
    }
    if (page.avgWordsPerSentence > 20) {
      pushFinding(
        'warn',
        page.path,
        'readability-sentence',
        `Avg words/sentence ${page.avgWordsPerSentence} > 20`
      );
    }
    const mainText = page._mainShinglesText || '';
    const bannedHits = BANNED_PHRASE_PATTERNS.filter(({ re }) => re.test(mainText)).map((x) => x.phrase);
    if (bannedHits.length > 0) {
      pushFinding(
        'warn',
        page.path,
        'banned-phrases',
        `Appendix C banned phrase(s): ${bannedHits.join(', ')}`
      );
    }
  }

  // Cross-page Jaccard > 0.20 (G1/G2 warn, G3+ error)
  for (const pair of jaccardPairs) {
    if (onlyPath && pair.a !== onlyPath && pair.b !== onlyPath) continue;
    const targetPath = onlyPath || pair.a;
    const otherPath = targetPath === pair.a ? pair.b : pair.a;
    pushFinding(
      g3Plus ? 'error' : 'warn',
      targetPath,
      'jaccard-similarity',
      `5-gram Jaccard ${pair.jaccard} > 0.20 with ${otherPath}`
    );
  }

  // G2+ redirect hop verification
  if (g2Plus && !onlyPath) {
    for (const rc of redirectChecks) {
      if (!rc.ok) {
        pushFinding('error', rc.source, 'redirect-hop', rc.message);
      }
    }
  }

  const countByRule = (items) => {
    const out = {};
    for (const item of items) out[item.rule] = (out[item.rule] || 0) + 1;
    return out;
  };

  return {
    checkedAt: new Date().toISOString(),
    origin,
    profile,
    only: onlyPath,
    passed: errors.length === 0,
    counts: {
      pagesChecked: onlyPath ? pages.filter((p) => p.path === onlyPath).length : pages.length,
      sitemapEntries: sitemapEntries.length,
      errors: errors.length,
      warnings: warnings.length,
      errorsByRule: countByRule(errors),
      warningsByRule: countByRule(warnings),
    },
    errors,
    warnings,
  };
}

async function runPool(items, limit, worker) {
  const results = new Array(items.length);
  let next = 0;
  async function runner() {
    while (next < items.length) {
      const idx = next++;
      results[idx] = await worker(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, runner));
  return results;
}

function assertLocalOrigin(origin) {
  const parsed = new URL(origin);
  if (!['127.0.0.1', 'localhost'].includes(parsed.hostname)) {
    throw new Error('This checker only targets a local preview (127.0.0.1 or localhost).');
  }
}

async function crawlForQuality(originInput, { profile, onlyPath }) {
  const origin = originInput.replace(/\/+$/, '');
  assertLocalOrigin(origin);

  const manifest = JSON.parse(
    fs.readFileSync(path.join(ROOT_DIR, 'SEO-SINGLE-LAUNCH-MANIFEST.json'), 'utf8')
  );
  const active = manifest.pages.filter((p) => p.release !== 'excluded-standalone' && p.indexable);
  const manifestByPath = new Map(active.map((p) => [normalizePath(p.path), p]));

  const redirectsFile = path.join(ROOT_DIR, 'content', 'redirects.json');
  const redirects = fs.existsSync(redirectsFile)
    ? JSON.parse(fs.readFileSync(redirectsFile, 'utf8'))
    : [];

  const smRes = await fetch(`${origin}/sitemap.xml`, { signal: AbortSignal.timeout(30000) });
  if (!smRes.ok) throw new Error(`Failed to fetch ${origin}/sitemap.xml: ${smRes.status}`);
  const sitemapEntries = parseSitemap(await smRes.text());
  const sitemapByPath = new Map();
  for (const entry of sitemapEntries) {
    try {
      sitemapByPath.set(normalizePath(new URL(entry.loc).pathname), entry);
    } catch {
      // Invalid sitemap URL is reported inside evaluateQuality.
    }
  }

  const targetPaths = new Set([...manifestByPath.keys(), ...sitemapByPath.keys()]);
  if (onlyPath) targetPaths.add(onlyPath);

  const pages = await runPool([...targetPaths], CONCURRENCY, async (reqPath) => {
    const smEntry = sitemapByPath.get(reqPath);
    const fetchUrl = `${origin}${reqPath === '/' ? '/' : reqPath}`;
    const sitemapLoc = smEntry?.loc || `https://projektsvision.com${reqPath === '/' ? '/' : reqPath}`;
    const t0 = performance.now();
    const res = await fetch(fetchUrl, { signal: AbortSignal.timeout(30000), redirect: 'manual' });
    const html = await res.text();
    const ms = Math.round(performance.now() - t0);
    const analyzed = analyzePage({
      url: fetchUrl,
      path: reqPath,
      sitemapLoc,
      sitemapLastmod: smEntry?.lastmod ?? null,
      status: res.status,
      ms,
      html,
    });
    analyzed._inSitemap = Boolean(smEntry);
    analyzed._allInternalLinks = extractAllInternalLinks(html, fetchUrl);
    return analyzed;
  });

  const redirectChecks = [];
  if (PROFILE_RANK[profile] >= PROFILE_RANK.G2 && redirects.length > 0 && !onlyPath) {
    const checks = await runPool(redirects, CONCURRENCY, async (rule) => {
      const srcPath = normalizePath(rule.source);
      const expectedDest = normalizePath(rule.destination);
      const res = await fetch(`${origin}${srcPath}`, { signal: AbortSignal.timeout(30000), redirect: 'manual' });
      const loc = res.headers.get('location') || '';
      let destPath = null;
      try {
        destPath = normalizePath(new URL(loc, origin).pathname);
      } catch {
        destPath = null;
      }
      if (![301, 308].includes(res.status) || destPath !== expectedDest) {
        return {
          source: srcPath,
          ok: false,
          message: `Expected 301 to ${expectedDest}, got ${res.status} -> ${loc || 'none'}`,
        };
      }
      const destRes = await fetch(`${origin}${expectedDest}`, {
        signal: AbortSignal.timeout(30000),
        redirect: 'manual',
      });
      if (destRes.status !== 200) {
        return {
          source: srcPath,
          ok: false,
          message: `Redirect destination ${expectedDest} returned HTTP ${destRes.status}`,
        };
      }
      return { source: srcPath, ok: true };
    });
    redirectChecks.push(...checks);
  }

  return evaluateQuality({
    pages,
    manifestByPath,
    sitemapEntries,
    redirects,
    redirectChecks,
    profile,
    onlyPath,
    origin,
  });
}

function buildSyntheticLinkerHtml(targetPath, idx) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Helper Page ${idx} For Link Graph Testing</title>
  <meta name="description" content="Unique helper description number ${idx} covering custom software delivery workflows, release verification, and contextual navigation links today." />
  <link rel="canonical" href="https://projektsvision.com/helper-${idx}" />
  <meta property="og:title" content="Helper Page ${idx} — Custom Software Link Graph Fixture" />
  <meta property="og:image" content="https://projektsvision.com/og/helper-${idx}.png" />
</head>
<body>
  <main data-evidence-count="2">
    <h1>Helper Page ${idx}</h1>
    <p>Inspect the <a href="${targetPath}">Apple and Google Wallet loyalty architecture guide</a> for detailed schema patterns and deployment notes.</p>
  </main>
</body>
</html>`;
}

function makeAnalyzedFixture({ url, pagePath, html, lastmod, inSitemap = true, pageType = 'guide' }) {
  const page = analyzePage({
    url,
    path: pagePath,
    sitemapLoc: url,
    sitemapLastmod: lastmod,
    status: 200,
    ms: 1,
    html,
  });
  page._inSitemap = inSitemap;
  page._pageType = pageType;
  page._allInternalLinks = extractAllInternalLinks(html, url);
  return page;
}

function runSelfTest() {
  const fixtureDir = path.join(__dirname, 'fixtures', 'seo-quality');
  const passHtml = fs.readFileSync(path.join(fixtureDir, 'pass-guide.html'), 'utf8');
  const failHtml = fs.readFileSync(path.join(fixtureDir, 'fail-all.html'), 'utf8');
  const todayUtc = '2026-12-01';

  // Build 3 distinct inbound linker pages so pass-guide has >= 3 contextual links in <main>.
  const makePassSet = (lastmodValue = '2026-11-30', htmlOverride = passHtml) => {
    const passPage = makeAnalyzedFixture({
      url: 'https://projektsvision.com/blog/wallet-guide',
      pagePath: '/blog/wallet-guide',
      html: htmlOverride,
      lastmod: lastmodValue,
      pageType: 'guide',
    });
    const helpers = [1, 2, 3].map((i) =>
      makeAnalyzedFixture({
        url: `https://projektsvision.com/helper-${i}`,
        pagePath: `/helper-${i}`,
        html: buildSyntheticLinkerHtml('/blog/wallet-guide', i),
        lastmod: lastmodValue,
        pageType: 'core',
      })
    );
    return {
      pages: [passPage, ...helpers],
      sitemapEntries: [passPage, ...helpers].map((p) => ({ loc: p.url, lastmod: lastmodValue })),
    };
  };

  // 1. Passing fixture under G1 & G2, including identical lastmod across all pages (must PASS!).
  const g1Set = makePassSet('2026-11-30');
  const g1Pass = evaluateQuality({ ...g1Set, profile: 'G1', onlyPath: '/blog/wallet-guide', todayUtc });
  assert.equal(g1Pass.passed, true, `Expected G1 pass, got errors: ${JSON.stringify(g1Pass.errors)}`);
  assert.equal(g1Pass.counts.errors, 0);
  // Under G1, pass-guide (~330 words) triggers only word-minimum warning, zero readability/banned warnings.
  assert.deepEqual(Object.keys(g1Pass.counts.warningsByRule), ['word-minimum']);

  const g2Pass = evaluateQuality({ ...g1Set, profile: 'G2', onlyPath: '/blog/wallet-guide', todayUtc });
  assert.equal(g2Pass.passed, true, `Expected G2 pass with identical valid lastmods, got: ${JSON.stringify(g2Pass.errors)}`);

  // 2. Passing fixture padded with >= 1500 distinct readable words passes G3, G5, G6 & GF cleanly.
  const extraSentences = Array.from({ length: 120 }, (_, i) => {
    const n = i + 1;
    return `Section note ${n} explains how pass token ${n * 7} validates checkout event ${n * 11} in queue ${n * 13}.`;
  }).join(' ');
  const longPassHtml = passHtml.replace('</article>', `<p>${extraSentences}</p></article>`);
  const g3Set = makePassSet('2026-11-30', longPassHtml);
  const g5Pass = evaluateQuality({ ...g3Set, profile: 'G5', onlyPath: '/blog/wallet-guide', todayUtc });
  assert.equal(g5Pass.passed, true, `Expected G5 pass, got errors: ${JSON.stringify(g5Pass.errors)}`);
  const g6Pass = evaluateQuality({ ...g3Set, profile: 'G6', onlyPath: '/blog/wallet-guide', todayUtc });
  assert.equal(g6Pass.passed, true, `Expected G6 pass, got errors: ${JSON.stringify(g6Pass.errors)}`);
  const gfPass = evaluateQuality({ ...g3Set, profile: 'GF', onlyPath: '/blog/wallet-guide', todayUtc });
  assert.equal(gfPass.passed, true, `Expected GF pass, got errors: ${JSON.stringify(gfPass.errors)}`);
  assert.equal(gfPass.counts.warnings, 0, `Expected 0 warnings on GF pass fixture, got: ${JSON.stringify(gfPass.warnings)}`);

  // 2b. G5+ pixel-width (> 580px even when <= 60 chars), 140–155 description, and og:title rules.
  const wideShortTitle = 'W'.repeat(35); // 35 chars <= 60, 665px > 580px
  assert.ok(estimateTitlePixelWidth(wideShortTitle) > 580);
  assert.ok(estimateTitlePixelWidth('Apple Wallet Loyalty Cards: Costs and Setup') <= 580);
  const desc125 = 'Short valid G4 description covering Apple and Google Wallet loyalty ledger architecture and instant checkout stamp syncs now.'; // 125 chars
  assert.equal(desc125.length, 125);
  const g5FailHtml = longPassHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${wideShortTitle}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${desc125}" />`)
    .replace(/<meta property="og:title"[^>]*>\s*/, '')
    .replace('<h2>Sources</h2>', '<h2>How do Wallet stamps sync?</h2><p>Too short for a snippet answer.</p><h2>Sources</h2>');
  const g5FailSet = makePassSet('2026-11-30', g5FailHtml);
  const g4Allows = evaluateQuality({ ...g5FailSet, profile: 'G4', onlyPath: '/blog/wallet-guide', todayUtc });
  assert.equal(g4Allows.passed, true, `G4 should allow <=60ch wide title, 125ch desc, and missing og:title, got: ${JSON.stringify(g4Allows.errors)}`);
  const g5Catches = evaluateQuality({ ...g5FailSet, profile: 'G5', onlyPath: '/blog/wallet-guide', todayUtc });
  assert.equal(g5Catches.passed, false);
  assert.equal(g5Catches.counts.errorsByRule['title-pixel-width'], 1, 'Expected G5 title-pixel-width error');
  assert.equal(g5Catches.counts.errorsByRule['description-length'], 1, 'Expected G5 description-length (< 140) error');
  assert.equal(g5Catches.counts.errorsByRule['og-title'], 1, 'Expected G5 og-title error');
  assert.equal(g5Catches.counts.errorsByRule['question-h2-answer-words'], 1, 'Expected G5 question-h2-answer-words error');

  // 3. Probo fallback alone cannot satisfy G3 content-image requirement.
  const proboOnlyHtml = longPassHtml.replace(/<figure>[\s\S]*?<\/figure>/i, '');
  const proboOnlySet = makePassSet('2026-11-30', proboOnlyHtml);
  const proboG1 = evaluateQuality({ ...proboOnlySet, profile: 'G1', onlyPath: '/blog/wallet-guide', todayUtc });
  assert.equal(proboG1.passed, true, 'Probo fallback with alt="" must not trigger img-alt error in G1');
  const proboG3 = evaluateQuality({ ...proboOnlySet, profile: 'G3', onlyPath: '/blog/wallet-guide', todayUtc });
  assert.equal(proboG3.passed, false);
  assert.ok(proboG3.counts.errorsByRule['content-image'] === 1, 'Expected G3 content-image error when only Probo fallback exists');

  // 4. Sitemap lastmod rules: missing, > today, < datePublished.
  for (const badLastmod of [null, '2026-12-05', '2026-11-01']) {
    const badLmSet = makePassSet(badLastmod);
    const res = evaluateQuality({ ...badLmSet, profile: 'G1', onlyPath: '/blog/wallet-guide', todayUtc });
    assert.equal(res.passed, false, `Expected failure for lastmod=${badLastmod}`);
    assert.ok(res.counts.errorsByRule['sitemap-lastmod'] === 1, `Expected sitemap-lastmod error for ${badLastmod}`);
  }

  // 5. Failing fixture triggers all structural/HTML/metadata/schema/anchor/H2/hidden-stream errors.
  const failPage = makeAnalyzedFixture({
    url: 'https://projektsvision.com/blog/fail-all',
    pagePath: '/blog/fail-all',
    html: failHtml,
    lastmod: null,
    pageType: 'guide',
  });
  const dupSibling = makeAnalyzedFixture({
    url: 'https://projektsvision.com/blog/fail-dup',
    pagePath: '/blog/fail-dup',
    html: failHtml,
    lastmod: '2026-11-30',
    pageType: 'guide',
  });
  const sharedInputs = {
    pages: [failPage, dupSibling],
    sitemapEntries: [
      { loc: 'https://projektsvision.com/blog/fail-all', lastmod: null },
      { loc: 'https://projektsvision.com/blog/fail-dup', lastmod: '2026-11-30' },
    ],
    redirects: [{ source: '/blog/old-redirect-source', destination: '/blog/wallet-guide' }],
    onlyPath: '/blog/fail-all',
    todayUtc,
  };

  const failG1 = evaluateQuality({ ...sharedInputs, profile: 'G1' });
  assert.equal(failG1.passed, false);
  for (const expectedErr of [
    'h1-count',
    'canonical-self',
    'jsonld-parse',
    'jsonld-schema',
    'hidden-stream-divs',
    'blocked-h2',
    'generic-anchors',
    'img-dims',
    'img-alt',
    'sitemap-lastmod',
    'unique-og-image',
    'duplicate-title',
    'duplicate-description',
  ]) {
    assert.ok(failG1.counts.errorsByRule[expectedErr] >= 1, `G1 missing expected error rule: ${expectedErr}`);
  }
  for (const expectedWarn of [
    'title-length',
    'description-length',
    'word-minimum',
    'jaccard-similarity',
    'inbound-links',
    'readability-flesch',
    'readability-sentence',
    'banned-phrases',
  ]) {
    assert.ok(failG1.counts.warningsByRule[expectedWarn] >= 1, `G1 missing expected warn rule: ${expectedWarn}`);
  }

  const failG2 = evaluateQuality({ ...sharedInputs, profile: 'G2' });
  assert.ok(failG2.counts.errorsByRule['inbound-links'] >= 1, 'G2 must error on inbound-links < 3');
  assert.ok(failG2.counts.errorsByRule['redirect-link'] >= 1, 'G2 must error on internal link to redirect');

  const failG3 = evaluateQuality({ ...sharedInputs, profile: 'G3' });
  for (const g3Err of ['title-length', 'description-length', 'word-minimum', 'jaccard-similarity', 'content-image', 'evidence-entries']) {
    assert.ok(failG3.counts.errorsByRule[g3Err] >= 1, `G3 missing expected error rule: ${g3Err}`);
  }
  // Readability & banned phrases remain warnings even in GF.
  const failGF = evaluateQuality({ ...sharedInputs, profile: 'GF' });
  assert.ok(failGF.counts.warningsByRule['readability-flesch'] >= 1);
  assert.ok(failGF.counts.warningsByRule['readability-sentence'] >= 1);
  assert.ok(failGF.counts.warningsByRule['banned-phrases'] >= 1);
  assert.equal(failGF.counts.errorsByRule['readability-flesch'], undefined);
  assert.equal(failGF.counts.errorsByRule['banned-phrases'], undefined);

  assert.throws(() => assertLocalOrigin('https://projektsvision.com'), /local preview/);
  assert.doesNotThrow(() => assertLocalOrigin('http://127.0.0.1:3100'));
  assert.doesNotThrow(() => assertLocalOrigin('http://localhost:3100'));

  console.log('self-test OK (pass/fail fixtures and G1..GF profile assertions passed)');
}

function parseCli(argv) {
  const opts = {
    origin: 'http://127.0.0.1:3100',
    profile: 'G1',
    only: null,
    selfTest: false,
    json: false,
    out: null,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--self-test') opts.selfTest = true;
    else if (arg === '--json') opts.json = true;
    else if (arg.startsWith('--origin=')) opts.origin = arg.slice('--origin='.length);
    else if (arg === '--origin') opts.origin = argv[++i];
    else if (arg.startsWith('--profile=')) opts.profile = arg.slice('--profile='.length).toUpperCase();
    else if (arg === '--profile') opts.profile = (argv[++i] || '').toUpperCase();
    else if (arg.startsWith('--only=')) opts.only = normalizePath(arg.slice('--only='.length));
    else if (arg === '--only') opts.only = normalizePath(argv[++i]);
    else if (arg.startsWith('--out=')) opts.out = arg.slice('--out='.length);
    else if (arg === '--out') opts.out = argv[++i];
    else if (!arg.startsWith('-')) opts.origin = arg;
    else throw new Error(`Unknown flag: ${arg}`);
  }
  return opts;
}

async function main() {
  const opts = parseCli(process.argv.slice(2));
  if (opts.selfTest) {
    runSelfTest();
    return;
  }

  const report = await crawlForQuality(opts.origin, {
    profile: opts.profile,
    onlyPath: opts.only,
  });

  if (opts.out) {
    const outPath = path.resolve(opts.out);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(report, null, 2));
  }

  if (opts.json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(
      JSON.stringify(
        {
          origin: report.origin,
          profile: report.profile,
          only: report.only,
          passed: report.passed,
          counts: report.counts,
          out: opts.out || null,
        },
        null,
        2
      )
    );
  }

  if (!report.passed) {
    process.exitCode = 1;
  }
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  main().catch((err) => {
    console.error(err);
    process.exitCode = 1;
  });
}
