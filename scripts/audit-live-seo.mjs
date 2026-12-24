#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import zlib from 'node:zlib';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CONCURRENCY = 6;
const JACCARD_THRESHOLD = 0.15;
export const GENERIC_ANCHORS = new Set([
  'explore service',
  'read article',
  'read more',
  'learn more',
  'click here',
  'explore',
  'view',
  'details',
  'inspect build',
]);
const ARTICLE_TYPES = new Set(['Article', 'BlogPosting', 'NewsArticle', 'TechArticle']);
const NAMED_ENTITIES = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  mdash: '—',
  ndash: '–',
  rsquo: '’',
  lsquo: '‘',
  rdquo: '”',
  ldquo: '“',
  hellip: '…',
};

export function decodeEntities(str) {
  if (!str) return '';
  return str.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, code) => {
    const low = code.toLowerCase();
    if (NAMED_ENTITIES[low]) return NAMED_ENTITIES[low];
    if (low.startsWith('#x')) {
      const cp = Number.parseInt(low.slice(2), 16);
      return Number.isFinite(cp) ? String.fromCodePoint(cp) : m;
    }
    if (low.startsWith('#')) {
      const cp = Number.parseInt(low.slice(1), 10);
      return Number.isFinite(cp) ? String.fromCodePoint(cp) : m;
    }
    return m;
  });
}

export function parseAttrs(attrString) {
  const attrs = {};
  const re = /([a-zA-Z_:][\w:.-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let m;
  while ((m = re.exec(attrString)) !== null) {
    const key = m[1].toLowerCase();
    const val = m[2] ?? m[3] ?? m[4] ?? '';
    attrs[key] = decodeEntities(val);
  }
  return attrs;
}

export function getIgnoredRanges(html) {
  const ranges = [];
  const re = /<!--[\s\S]*?-->|<(script|style|noscript|template)\b[^>]*>[\s\S]*?<\/\1>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    ranges.push([m.index, m.index + m[0].length]);
  }
  return ranges;
}

export function inRanges(idx, ranges) {
  for (let i = 0; i < ranges.length; i++) {
    if (idx >= ranges[i][0] && idx < ranges[i][1]) return true;
    if (ranges[i][0] > idx) break;
  }
  return false;
}

export function stripHtmlToText(fragment) {
  if (!fragment) return '';
  const cleaned = fragment
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|noscript|template|svg)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
  return decodeEntities(cleaned).replace(/\s+/g, ' ').trim();
}

export function extractHiddenStreamDivs(html, ignoredRanges = getIgnoredRanges(html)) {
  const blocks = [];
  const openRe = /<div\b([^>]*)>/gi;
  let m;
  while ((m = openRe.exec(html)) !== null) {
    if (inRanges(m.index, ignoredRanges)) continue;
    const attrs = parseAttrs(m[1]);
    if (!('hidden' in attrs) || !attrs.id || !attrs.id.startsWith('S:')) continue;

    // Balance nested <div> elements while skipping script/style/noscript/template spans.
    const tagRe = /<\/?div\b[^>]*>/gi;
    tagRe.lastIndex = m.index;
    let depth = 0;
    let endIdx = html.length;
    let tm;
    while ((tm = tagRe.exec(html)) !== null) {
      if (inRanges(tm.index, ignoredRanges)) continue;
      if (tm[0][1] === '/') {
        depth--;
        if (depth === 0) {
          endIdx = tm.index + tm[0].length;
          break;
        }
      } else {
        depth++;
      }
    }
    blocks.push(html.slice(m.index, endIdx));
    openRe.lastIndex = endIdx;
  }
  return blocks;
}

function countSyllables(word) {
  let w = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!w) return 0;
  if (w.length <= 3) return 1;
  w = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '');
  const groups = w.match(/[aeiouy]{1,2}/g);
  return Math.max(1, groups ? groups.length : 1);
}

export function computeReadability(text) {
  const words = text.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || [];
  if (!words.length) {
    return { mainWords: 0, fleschReadingEase: null, avgWordsPerSentence: 0 };
  }
  const sentences = text.split(/[.!?]+(?:\s|$)/).map((s) => s.trim()).filter(Boolean);
  const sentCount = Math.max(1, sentences.length);
  const syllables = words.reduce((sum, w) => sum + countSyllables(w), 0);
  const avgWps = words.length / sentCount;
  const flesch = 206.835 - 1.015 * avgWps - 84.6 * (syllables / words.length);
  return {
    mainWords: words.length,
    fleschReadingEase: Math.round(flesch * 10) / 10,
    avgWordsPerSentence: Math.round(avgWps * 10) / 10,
  };
}

export function normalizePath(p) {
  if (!p) return '/';
  return p.length > 1 ? p.replace(/\/+$/, '') : '/';
}

export function normalizeInternalHref(href, pageOrigin) {
  if (!href) return null;
  const trimmed = href.trim();
  if (!trimmed || trimmed.startsWith('#') || /^(mailto|tel|javascript|data):/i.test(trimmed)) {
    return null;
  }
  if (trimmed.startsWith('//')) return null;
  try {
    const base = pageOrigin || 'https://projektsvision.com';
    const u = new URL(trimmed, base);
    if (!trimmed.startsWith('/')) {
      const allowedOrigins = new Set([
        base,
        'https://projektsvision.com',
        'http://projektsvision.com',
      ]);
      if (!allowedOrigins.has(u.origin)) return null;
    }
    return normalizePath(u.pathname);
  } catch {
    return null;
  }
}

function resolveJsonLdRef(val, idMap) {
  if (!val) return null;
  if (typeof val === 'string') return idMap.get(val) || null;
  if (typeof val === 'object' && !val['@type'] && typeof val['@id'] === 'string') {
    return idMap.get(val['@id']) || val;
  }
  return val;
}

function nodeTypesOf(node) {
  const raw = node?.['@type'];
  return Array.isArray(raw) ? raw : raw ? [raw] : [];
}

export function extractJsonLd(html) {
  const types = [];
  const typeSet = new Set();
  const idMap = new Map();
  const articles = [];
  const trackedNodes = [];
  const jsonLdParseErrors = [];

  function walk(node, parentKey = null) {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      node.forEach((item) => walk(item, parentKey));
      return;
    }
    const nodeTypes = nodeTypesOf(node);
    if (typeof node['@id'] === 'string' && (nodeTypes.length > 0 || !idMap.has(node['@id']))) {
      idMap.set(node['@id'], node);
    }
    for (const t of nodeTypes) {
      if (typeof t === 'string' && !typeSet.has(t)) {
        typeSet.add(t);
        types.push(t);
      }
    }
    if (nodeTypes.length) trackedNodes.push({ node, nodeTypes, parentKey });
    if (nodeTypes.some((t) => ARTICLE_TYPES.has(t))) articles.push(node);
    for (const [k, v] of Object.entries(node)) {
      if (v && typeof v === 'object') walk(v, k);
    }
  }

  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = parseAttrs(m[1]);
    if ((attrs.type || '').toLowerCase() !== 'application/ld+json') continue;
    try {
      walk(JSON.parse(m[2]));
    } catch (err) {
      jsonLdParseErrors.push(err?.message || 'Invalid JSON-LD');
    }
  }

  const authorTypeSet = new Set();
  let datePublished = null;
  let dateModified = null;

  for (const art of articles) {
    if (!datePublished && typeof art.datePublished === 'string') datePublished = art.datePublished;
    if (!dateModified && typeof art.dateModified === 'string') dateModified = art.dateModified;
    const authors = Array.isArray(art.author) ? art.author : art.author ? [art.author] : [];
    for (const rawAuthor of authors) {
      const resolved = resolveJsonLdRef(rawAuthor, idMap);
      for (const t of nodeTypesOf(resolved)) authorTypeSet.add(t);
    }
  }

  const schemaIssues = [];
  const seenIssues = new Set();
  const addIssue = (msg) => {
    if (!seenIssues.has(msg)) {
      seenIssues.add(msg);
      schemaIssues.push(msg);
    }
  };

  for (const { node, nodeTypes, parentKey } of trackedNodes) {
    const nonRefKeys = Object.keys(node).filter((k) => k !== '@id' && k !== '@type' && k !== '@context');
    if (nonRefKeys.length === 0) continue;

    if (nodeTypes.includes('Organization') && !String(node.name || '').trim()) {
      addIssue('Organization missing name');
    }
    if (nodeTypes.includes('WebSite') && !String(node.url || '').trim()) {
      addIssue('WebSite missing url');
    }
    if (nodeTypes.some((t) => ARTICLE_TYPES.has(t)) && parentKey !== 'blogPost') {
      if (!String(node.headline || '').trim()) addIssue('Article missing headline');
      if (!String(node.datePublished || '').trim()) addIssue('Article missing datePublished');
      if ('reviewedBy' in node) {
        addIssue('Article must not set reviewedBy directly; use WebPage');
      }
      const authors = Array.isArray(node.author) ? node.author : node.author ? [node.author] : [];
      if (!authors.length) {
        addIssue('Article missing author');
      } else {
        const aTypes = authors.flatMap((a) => nodeTypesOf(resolveJsonLdRef(a, idMap)));
        if (!aTypes.includes('Person')) {
          addIssue(`Article author must be Person (got ${aTypes.join(', ') || 'unknown'})`);
        }
      }
    }
    if (nodeTypes.some((t) => ['SoftwareApplication', 'WebApplication', 'MobileApplication'].includes(t))) {
      if (!String(node.name || '').trim()) addIssue('SoftwareApplication missing name');
      if (!String(node.applicationCategory || '').trim()) {
        addIssue('SoftwareApplication missing applicationCategory');
      }
      if (!node.offers) {
        addIssue('SoftwareApplication missing offers');
      }
    }
    if (nodeTypes.includes('Service') && parentKey !== 'itemOffered') {
      if (!String(node.name || '').trim()) addIssue('Service missing name');
      const provider = resolveJsonLdRef(node.provider, idMap);
      if (!provider || (typeof provider === 'object' && !provider.name && !provider['@id'])) {
        addIssue('Service missing provider');
      }
    }
    if (nodeTypes.includes('BreadcrumbList')) {
      if (!Array.isArray(node.itemListElement) || node.itemListElement.length === 0) {
        addIssue('BreadcrumbList missing itemListElement');
      }
    }
  }

  return {
    jsonLdTypes: types,
    articleAuthorTypes: [...authorTypeSet],
    datePublished,
    dateModified,
    jsonLdParseErrors,
    jsonLdSchemaIssues: schemaIssues,
  };
}

const VOID_HTML_TAGS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr',
]);

function analyzeVisibleImages(html, ignoredRanges) {
  let imgCount = 0;
  let imgsMissingAlt = 0;
  let nonDecorativeImgsMissingAlt = 0;
  let contentImgCount = 0;
  let imgsMissingDims = 0;
  const formats = {};
  const stack = [];

  for (const m of html.matchAll(/<\/?([a-zA-Z][\w:-]*)\b([^>]*)>/g)) {
    if (inRanges(m.index, ignoredRanges)) continue;
    const isClose = m[0][1] === '/';
    const tag = m[1].toLowerCase();
    if (isClose) {
      for (let i = stack.length - 1; i >= 0; i--) {
        if (stack[i].tag === tag) {
          stack.length = i;
          break;
        }
      }
      continue;
    }

    const attrText = m[2];
    const attrs = parseAttrs(attrText);
    const selfClosing = VOID_HTML_TAGS.has(tag) || /\/\s*$/.test(attrText);

    if (tag === 'img') {
      imgCount++;
      const classes = (attrs.class || '').split(/\s+/).filter(Boolean);
      const isProboFallback = classes.includes('probo-stage-fallback');
      const inAriaHidden = attrs['aria-hidden'] === 'true' || stack.some((s) => s.ariaHidden);
      const inProboStage = stack.some((s) => s.proboStage);
      const hasAlt = 'alt' in attrs;
      const altText = hasAlt ? attrs.alt.trim() : '';
      const isDecorative =
        isProboFallback ||
        inAriaHidden ||
        attrs.role === 'presentation' ||
        attrs.role === 'none' ||
        (inProboStage && hasAlt && altText === '');

      if (!hasAlt) imgsMissingAlt++;
      if (!isDecorative && !altText) nonDecorativeImgsMissingAlt++;
      if (!isDecorative && altText) contentImgCount++;

      const w = Number.parseFloat(attrs.width || '');
      const h = Number.parseFloat(attrs.height || '');
      if (!(w > 0 && h > 0)) imgsMissingDims++;

      const src = (attrs.src || '').split(/[?#]/)[0];
      const ext = src.startsWith('data:')
        ? 'data'
        : (path.posix.extname(src).replace(/^\./, '').toLowerCase() || 'unknown');
      formats[ext] = (formats[ext] || 0) + 1;
    }

    if (!selfClosing) {
      const classes = (attrs.class || '').split(/\s+/).filter(Boolean);
      stack.push({
        tag,
        ariaHidden: attrs['aria-hidden'] === 'true',
        proboStage: classes.includes('probo-cameo-stage'),
      });
    }
  }

  return {
    count: imgCount,
    imgsMissingAlt,
    nonDecorativeImgsMissingAlt,
    contentImgCount,
    imgsMissingDims,
    formats,
  };
}
function round1(n) {
  return Math.round(n * 10) / 10;
}

export function analyzePage({
  url,
  path: pagePath,
  sitemapLoc = url,
  sitemapLastmod = null,
  status = 200,
  ms = 0,
  html,
}) {
  const htmlBytes = Buffer.byteLength(html, 'utf8');
  const gzipBytes = zlib.gzipSync(Buffer.from(html, 'utf8')).length;
  const ignoredRanges = getIgnoredRanges(html);
  const pageOrigin = (() => {
    try {
      return new URL(url).origin;
    } catch {
      return 'https://projektsvision.com';
    }
  })();

  // Title & meta
  const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? decodeEntities(titleMatch[1]).replace(/\s+/g, ' ').trim() : '';

  let description = '';
  const robotsParts = [];
  let ogTitle = '';
  let ogImage = '';
  let ogType = '';
  let evidenceMeta = null;
  for (const m of html.matchAll(/<meta\b([^>]*)>/gi)) {
    const attrs = parseAttrs(m[1]);
    const name = (attrs.name || '').toLowerCase();
    const prop = (attrs.property || '').toLowerCase();
    const content = (attrs.content || '').trim();
    if (name === 'description' && !description) description = content;
    if (name === 'robots' && content) robotsParts.push(content);
    if ((prop === 'og:title' || name === 'og:title') && !ogTitle) ogTitle = content;
    if ((prop === 'og:image' || name === 'og:image') && !ogImage) ogImage = content;
    if ((prop === 'og:type' || name === 'og:type') && !ogType) ogType = content;
    if (name === 'pv-evidence-count' && content !== '') {
      const n = Number.parseInt(content, 10);
      if (Number.isFinite(n)) evidenceMeta = n;
    }
  }

  let canonical = '';
  for (const m of html.matchAll(/<link\b([^>]*)>/gi)) {
    const attrs = parseAttrs(m[1]);
    const rels = (attrs.rel || '').toLowerCase().split(/\s+/);
    if (rels.includes('canonical') && attrs.href) {
      canonical = attrs.href.trim();
      break;
    }
  }
  const canonicalMatchesSelf = Boolean(canonical && (canonical === sitemapLoc || canonical === url));

  // Headings in document order (excluding ignored script/style/noscript/template blocks)
  const h1 = [];
  const h2 = [];
  let prevHeadingLevel = 0;
  let headingSkipCount = 0;
  for (const m of html.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)) {
    if (inRanges(m.index, ignoredRanges)) continue;
    const level = Number(m[1]);
    const text = stripHtmlToText(m[2]);
    if (level === 1) h1.push(text);
    if (level === 2) h2.push(text);
    if (prevHeadingLevel > 0 && level > prevHeadingLevel + 1) headingSkipCount++;
    prevHeadingLevel = level;
  }

  // RSC flight payload bytes
  let rscBytes = 0;
  for (const m of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
    if (/self\.__next_f/.test(m[1])) {
      rscBytes += Buffer.byteLength(m[0], 'utf8');
    }
  }

  // Visible text bytes & readability
  const bodyMatch = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  const totalText = stripHtmlToText(bodyMatch ? bodyMatch[1] : html);
  const totalTextBytes = Buffer.byteLength(totalText, 'utf8');

  const mainMatch = html.match(/<main\b([^>]*)>([\s\S]*?)<\/main>/i);
  const mainAttrs = mainMatch ? parseAttrs(mainMatch[1]) : {};
  const mainHtml = mainMatch ? mainMatch[2] : '';
  const mainText = stripHtmlToText(mainHtml);
  const mainTextBytes = Buffer.byteLength(mainText, 'utf8');
  const readability = computeReadability(mainText);
  const evidenceAttrRaw = mainAttrs['data-evidence-count'] ?? html.match(/<article\b[^>]*\bdata-evidence-count="(\d+)"/i)?.[1];
  const evidenceCount =
    evidenceMeta !== null
      ? evidenceMeta
      : evidenceAttrRaw != null && /^\d+$/.test(String(evidenceAttrRaw).trim())
        ? Number.parseInt(String(evidenceAttrRaw).trim(), 10)
        : null;

  const nonRscBytes = Math.max(1, htmlBytes - rscBytes);
  const textToHtmlPct = htmlBytes ? round1((totalTextBytes / htmlBytes) * 100) : 0;
  const textToHtmlExclRscPct = round1((totalTextBytes / nonRscBytes) * 100);
  const mainTextPctOfAllText = totalTextBytes ? round1((mainTextBytes / totalTextBytes) * 100) : 0;
  const rscPct = htmlBytes ? round1((rscBytes / htmlBytes) * 100) : 0;

  // Streamed hidden divs (<div hidden id="S:...">)
  const hiddenDivs = extractHiddenStreamDivs(html, ignoredRanges);
  const hiddenStreamChars = hiddenDivs.reduce((sum, block) => sum + stripHtmlToText(block).length, 0);
  const hiddenStreamPct = totalText.length ? round1((hiddenStreamChars / totalText.length) * 100) : 0;

  // Inline styles (<style> outside <noscript> and inline style="" attributes)
  const noscriptRanges = [];
  for (const m of html.matchAll(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi)) {
    noscriptRanges.push([m.index, m.index + m[0].length]);
  }
  let inlineStyleTagsCount = 0;
  let inlineStyleTagBytes = 0;
  for (const m of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    if (inRanges(m.index, noscriptRanges)) continue;
    inlineStyleTagsCount++;
    inlineStyleTagBytes += Buffer.byteLength(m[1], 'utf8');
  }
  let inlineStyleAttrCount = 0;
  for (const m of html.matchAll(/<[a-zA-Z][\w:-]*\b([^>]*)>/g)) {
    if (inRanges(m.index, ignoredRanges)) continue;
    const attrs = parseAttrs(m[1]);
    if ('style' in attrs) inlineStyleAttrCount++;
  }

  // Links inside <main>
  const internalLinksSet = new Set();
  const genericMatches = [];
  for (const m of mainHtml.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const attrs = parseAttrs(m[1]);
    const normPath = normalizeInternalHref(attrs.href, pageOrigin);
    if (normPath) internalLinksSet.add(normPath);
    const anchorText = stripHtmlToText(m[2])
      .replace(/[→↗›».:…]+$/g, '')
      .trim()
      .toLowerCase();
    if (GENERIC_ANCHORS.has(anchorText)) {
      genericMatches.push({ text: anchorText, href: attrs.href || '' });
    }
  }

  // Question-style H2 direct-answer paragraphs inside <main> (excluding <aside>)
  const mainNoAside = mainHtml
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|noscript|template|aside)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ');
  const questionH2Answers = [];
  const h2Re = /<h2\b[^>]*>([\s\S]*?)<\/h2>/gi;
  let h2Match;
  while ((h2Match = h2Re.exec(mainNoAside)) !== null) {
    const heading = stripHtmlToText(h2Match[1]);
    if (!heading.endsWith('?')) continue;
    const after = mainNoAside.slice(h2Match.index + h2Match[0].length);
    const nextHeadingIdx = after.search(/<h[1-6]\b/i);
    const windowHtml = nextHeadingIdx >= 0 ? after.slice(0, nextHeadingIdx) : after;
    const firstP = windowHtml.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i);
    const pText = firstP ? stripHtmlToText(firstP[1]) : '';
    const words = pText ? pText.split(/\s+/).filter(Boolean).length : 0;
    questionH2Answers.push({ heading, words });
  }

  // Images in visible HTML
  const images = analyzeVisibleImages(html, ignoredRanges);

  const jld = extractJsonLd(html);

  return {
    url,
    path: normalizePath(pagePath),
    status,
    ms,
    htmlBytes,
    gzipBytes,
    title,
    titleLength: title.length,
    description,
    descriptionLength: description.length,
    canonical,
    canonicalMatchesSelf,
    robots: robotsParts.join(', '),
    ogTitle,
    ogImage,
    ogType,
    h1,
    h1Count: h1.length,
    h2,
    h2Count: h2.length,
    questionH2Answers,
    headingSkipCount,
    mainTextBytes,
    mainWords: readability.mainWords,
    totalTextBytes,
    textToHtmlPct,
    textToHtmlExclRscPct,
    mainTextPctOfAllText,
    rscBytes,
    rscPct,
    evidenceCount,
    hiddenStreamDivCount: hiddenDivs.length,
    hiddenStreamChars,
    hiddenStreamPct,
    inlineStyleTagsCount,
    inlineStyleTagBytes,
    inlineStyleAttrCount,
    internalLinksInMain: [...internalLinksSet],
    inboundInMainCount: 0,
    genericAnchorsInMain: {
      count: genericMatches.length,
      matches: genericMatches,
    },
    images,
    jsonLdTypes: jld.jsonLdTypes,
    articleAuthorTypes: jld.articleAuthorTypes,
    datePublished: jld.datePublished,
    dateModified: jld.dateModified,
    jsonLdParseErrors: jld.jsonLdParseErrors,
    jsonLdSchemaIssues: jld.jsonLdSchemaIssues,
    fleschReadingEase: readability.fleschReadingEase,
    avgWordsPerSentence: readability.avgWordsPerSentence,
    sitemapLastmod,
    _mainShinglesText: mainText,
  };
}

export function computeInboundLinks(pages) {
  const inbound = new Map(pages.map((p) => [p.path, 0]));
  for (const page of pages) {
    for (const target of page.internalLinksInMain) {
      if (target !== page.path && inbound.has(target)) {
        inbound.set(target, inbound.get(target) + 1);
      }
    }
  }
  for (const page of pages) {
    page.inboundInMainCount = inbound.get(page.path) || 0;
  }
}

function buildShingles(text, n = 5) {
  const words = (text || '').toLowerCase().match(/[a-z0-9]+/g) || [];
  const set = new Set();
  for (let i = 0; i <= words.length - n; i++) {
    set.add(words.slice(i, i + n).join(' '));
  }
  return set;
}

export function computeNearDuplicatePairs(pages, threshold = JACCARD_THRESHOLD) {
  const shingles = pages.map((p) => buildShingles(p._mainShinglesText ?? p.mainText ?? '', 5));
  const pairs = [];
  for (let i = 0; i < pages.length; i++) {
    const a = shingles[i];
    if (!a.size) continue;
    for (let j = i + 1; j < pages.length; j++) {
      const b = shingles[j];
      if (!b.size) continue;
      const [small, large] = a.size <= b.size ? [a, b] : [b, a];
      let shared = 0;
      for (const s of small) {
        if (large.has(s)) shared++;
      }
      if (!shared) continue;
      const jaccard = shared / (a.size + b.size - shared);
      if (jaccard > threshold) {
        pairs.push({
          a: pages[i].path,
          b: pages[j].path,
          jaccard: Math.round(jaccard * 1000) / 1000,
          sharedShingles: shared,
        });
      }
    }
  }
  pairs.sort((x, y) => y.jaccard - x.jaccard);
  return pairs;
}

function stats(values) {
  const nums = values.filter((v) => typeof v === 'number' && Number.isFinite(v)).sort((a, b) => a - b);
  if (!nums.length) return { avg: null, median: null };
  const avg = round1(nums.reduce((s, v) => s + v, 0) / nums.length);
  const mid = Math.floor(nums.length / 2);
  const median = nums.length % 2 ? nums[mid] : round1((nums[mid - 1] + nums[mid]) / 2);
  return { avg, median };
}

export function buildSummary(pages, nearDuplicatePairs, origin) {
  const titleGroups = new Map();
  const descGroups = new Map();
  const lastmods = new Set();
  const ogImages = new Set();
  const statusCounts = {};

  for (const p of pages) {
    statusCounts[p.status] = (statusCounts[p.status] || 0) + 1;
    if (p.title) {
      if (!titleGroups.has(p.title)) titleGroups.set(p.title, []);
      titleGroups.get(p.title).push(p.path);
    }
    if (p.description) {
      if (!descGroups.has(p.description)) descGroups.set(p.description, []);
      descGroups.get(p.description).push(p.path);
    }
    if (p.sitemapLastmod) lastmods.add(p.sitemapLastmod);
    if (p.ogImage) ogImages.add(p.ogImage);
  }

  const duplicateTitles = [...titleGroups.entries()]
    .filter(([, paths]) => paths.length > 1)
    .map(([title, paths]) => ({ title, paths }));
  const duplicateDescs = [...descGroups.entries()]
    .filter(([, paths]) => paths.length > 1)
    .map(([description, paths]) => ({ description, paths }));
  const hiddenStreamPages = pages
    .filter((p) => p.hiddenStreamDivCount > 0)
    .map((p) => ({
      path: p.path,
      hiddenStreamDivCount: p.hiddenStreamDivCount,
      hiddenStreamPct: p.hiddenStreamPct,
    }));

  const metricKeys = [
    'ms',
    'htmlBytes',
    'gzipBytes',
    'mainWords',
    'textToHtmlPct',
    'textToHtmlExclRscPct',
    'rscPct',
    'fleschReadingEase',
    'avgWordsPerSentence',
    'inboundInMainCount',
    'inlineStyleAttrCount',
  ];
  const avg = {};
  const median = {};
  for (const k of metricKeys) {
    const s = stats(pages.map((p) => p[k]));
    avg[k] = s.avg;
    median[k] = s.median;
  }

  return {
    origin,
    crawledAt: new Date().toISOString(),
    totalUrls: pages.length,
    statusCounts,
    uniqueLastmodCount: lastmods.size,
    uniqueLastmods: [...lastmods].sort(),
    duplicateTitleCount: duplicateTitles.length,
    duplicateTitles,
    duplicateDescCount: duplicateDescs.length,
    duplicateDescs,
    titlesOver60Count: pages.filter((p) => p.titleLength > 60).length,
    descsOutside110To160Count: pages.filter(
      (p) => p.descriptionLength < 110 || p.descriptionLength > 160
    ).length,
    hiddenStreamPagesCount: hiddenStreamPages.length,
    hiddenStreamPages,
    nearDuplicatePairCount: nearDuplicatePairs.length,
    pairsOver20PctCount: nearDuplicatePairs.filter((x) => x.jaccard > 0.2).length,
    totalGenericAnchorsInMain: pages.reduce((s, p) => s + p.genericAnchorsInMain.count, 0),
    personAuthorPagesCount: pages.filter((p) => p.articleAuthorTypes.includes('Person')).length,
    orgAuthorPagesCount: pages.filter((p) => p.articleAuthorTypes.includes('Organization')).length,
    uniqueOgImageCount: ogImages.size,
    avg,
    median,
  };
}

export function parseSitemap(xml) {
  const entries = [];
  for (const m of xml.matchAll(/<url\b[^>]*>([\s\S]*?)<\/url>/gi)) {
    const block = m[1];
    const loc = block.match(/<loc>\s*([\s\S]*?)\s*<\/loc>/i)?.[1]?.trim();
    if (!loc) continue;
    const lastmod = block.match(/<lastmod>\s*([\s\S]*?)\s*<\/lastmod>/i)?.[1]?.trim() || null;
    entries.push({ loc: decodeEntities(loc), lastmod });
  }
  return entries;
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

export async function auditOrigin(originInput) {
  const origin = originInput.replace(/\/+$/, '');
  const smRes = await fetch(`${origin}/sitemap.xml`, { signal: AbortSignal.timeout(30000) });
  if (!smRes.ok) throw new Error(`Failed to fetch ${origin}/sitemap.xml: ${smRes.status}`);
  const entries = parseSitemap(await smRes.text());
  if (!entries.length) throw new Error(`No <url> entries found in ${origin}/sitemap.xml`);

  const pages = await runPool(entries, CONCURRENCY, async ({ loc, lastmod }) => {
    const u = new URL(loc);
    const reqPath = normalizePath(u.pathname);
    const fetchUrl = `${origin}${reqPath === '/' ? '/' : reqPath}${u.search}`;
    const t0 = performance.now();
    const res = await fetch(fetchUrl, { signal: AbortSignal.timeout(30000), redirect: 'manual' });
    const html = await res.text();
    const ms = Math.round(performance.now() - t0);
    return analyzePage({
      url: fetchUrl,
      path: reqPath,
      sitemapLoc: loc,
      sitemapLastmod: lastmod,
      status: res.status,
      ms,
      html,
    });
  });

  computeInboundLinks(pages);
  const nearDuplicatePairs = computeNearDuplicatePairs(pages);
  for (const p of pages) delete p._mainShinglesText;

  return {
    summary: buildSummary(pages, nearDuplicatePairs, origin),
    nearDuplicatePairs,
    pages,
  };
}

export function compareCrawls(oldReport, newReport) {
  const oldPages = new Map((oldReport.pages || []).map((p) => [normalizePath(p.path), p]));
  const newPages = new Map((newReport.pages || []).map((p) => [normalizePath(p.path), p]));
  const addedUrls = [...newPages.keys()].filter((p) => !oldPages.has(p)).sort();
  const removedUrls = [...oldPages.keys()].filter((p) => !newPages.has(p)).sort();
  const regressions = [];
  const titleChanges = [];

  for (const [p, cur] of newPages.entries()) {
    const prev = oldPages.get(p);
    if (cur.status !== 200 && (!prev || prev.status === 200)) {
      regressions.push({ path: p, field: 'status', from: prev?.status ?? null, to: cur.status });
    }
    if (!cur.canonicalMatchesSelf && (!prev || prev.canonicalMatchesSelf)) {
      regressions.push({ path: p, field: 'canonical', from: prev?.canonical ?? null, to: cur.canonical });
    }
    if (cur.h1Count !== 1 && (!prev || prev.h1Count === 1)) {
      regressions.push({ path: p, field: 'h1Count', from: prev?.h1Count ?? null, to: cur.h1Count });
    }
    if ((!cur.title || cur.titleLength > 60) && (!prev || (prev.title && prev.titleLength <= 60))) {
      regressions.push({ path: p, field: 'titleLength', from: prev?.titleLength ?? null, to: cur.titleLength });
    }
    if (
      (cur.descriptionLength < 110 || cur.descriptionLength > 160) &&
      (!prev || (prev.descriptionLength >= 110 && prev.descriptionLength <= 160))
    ) {
      regressions.push({
        path: p,
        field: 'descriptionLength',
        from: prev?.descriptionLength ?? null,
        to: cur.descriptionLength,
      });
    }
    if (cur.hiddenStreamDivCount > 0 && (!prev || prev.hiddenStreamDivCount === 0)) {
      regressions.push({
        path: p,
        field: 'hiddenStreamDivCount',
        from: prev?.hiddenStreamDivCount ?? 0,
        to: cur.hiddenStreamDivCount,
      });
    }
    if (!prev) continue;

    if (prev.title !== cur.title) {
      titleChanges.push({ path: p, from: prev.title, to: cur.title });
    }
    if (prev.mainWords >= 300 && cur.mainWords < Math.floor(prev.mainWords * 0.8)) {
      regressions.push({ path: p, field: 'mainWords', from: prev.mainWords, to: cur.mainWords });
    }
    if (prev.inboundInMainCount >= 3 && cur.inboundInMainCount < 3) {
      regressions.push({
        path: p,
        field: 'inboundInMainCount',
        from: prev.inboundInMainCount,
        to: cur.inboundInMainCount,
      });
    }
    const prevParseErrs = prev.jsonLdParseErrors?.length || 0;
    const curParseErrs = cur.jsonLdParseErrors?.length || 0;
    if (curParseErrs > prevParseErrs) {
      regressions.push({ path: p, field: 'jsonLdParseErrors', from: prevParseErrs, to: curParseErrs });
    }
    if ((prev.articleAuthorTypes || []).includes('Person') && !(cur.articleAuthorTypes || []).includes('Person')) {
      regressions.push({
        path: p,
        field: 'articleAuthorTypes',
        from: prev.articleAuthorTypes,
        to: cur.articleAuthorTypes,
      });
    }
  }

  const pickDelta = (key) => ({
    from: oldReport.summary?.[key] ?? null,
    to: newReport.summary?.[key] ?? null,
  });

  return {
    comparedAt: new Date().toISOString(),
    passed: regressions.length === 0,
    counts: {
      oldUrls: oldPages.size,
      newUrls: newPages.size,
      addedUrls: addedUrls.length,
      removedUrls: removedUrls.length,
      titleChanges: titleChanges.length,
      regressions: regressions.length,
    },
    summaryDelta: {
      totalUrls: pickDelta('totalUrls'),
      titlesOver60Count: pickDelta('titlesOver60Count'),
      descsOutside110To160Count: pickDelta('descsOutside110To160Count'),
      hiddenStreamPagesCount: pickDelta('hiddenStreamPagesCount'),
      pairsOver20PctCount: pickDelta('pairsOver20PctCount'),
      totalGenericAnchorsInMain: pickDelta('totalGenericAnchorsInMain'),
      personAuthorPagesCount: pickDelta('personAuthorPagesCount'),
      uniqueOgImageCount: pickDelta('uniqueOgImageCount'),
      medianMainWords: {
        from: oldReport.summary?.median?.mainWords ?? null,
        to: newReport.summary?.median?.mainWords ?? null,
      },
      medianFleschReadingEase: {
        from: oldReport.summary?.median?.fleschReadingEase ?? null,
        to: newReport.summary?.median?.fleschReadingEase ?? null,
      },
    },
    addedUrls,
    removedUrls,
    titleChanges,
    regressions,
  };
}

function defaultOutPath(origin) {
  const host = new URL(origin).host.replace(/[^a-zA-Z0-9.-]+/g, '-');
  const date = new Date().toISOString().slice(0, 10);
  return path.join(process.cwd(), '.local-seo', `crawl-${host}-${date}.json`);
}

function runSelfTest() {
  const fixtureDir = path.join(__dirname, 'fixtures', 'seo-audit');
  const readFix = (name) => fs.readFileSync(path.join(fixtureDir, name), 'utf8');

  const good = analyzePage({
    url: 'https://projektsvision.com/blog/wallet-guide',
    path: '/blog/wallet-guide',
    sitemapLastmod: '2026-11-28',
    html: readFix('good-article.html'),
  });
  assert.equal(good.title, 'Apple Wallet Loyalty Guide | Projekts Vision');
  assert.equal(good.titleLength, 44);
  assert.equal(good.canonicalMatchesSelf, true);
  assert.equal(good.robots, 'index, follow');
  assert.equal(good.ogTitle, 'Apple Wallet Loyalty Guide — Shared Pass Ledger');
  assert.equal(good.ogType, 'article');
  assert.equal(good.h1Count, 1);
  assert.equal(good.h2Count, 1);
  assert.equal(good.headingSkipCount, 0);
  // Noscript CSS `div[hidden][id^="S:"]` must NOT be counted as a hidden stream div or inline style tag.
  assert.equal(good.hiddenStreamDivCount, 0);
  assert.equal(good.hiddenStreamChars, 0);
  assert.equal(good.inlineStyleTagsCount, 0);
  assert.ok(good.rscBytes > 0, 'RSC payload bytes should be measured');
  assert.ok(good.textToHtmlExclRscPct > good.textToHtmlPct, 'Excluding RSC should raise text/HTML pct');
  assert.deepEqual(good.articleAuthorTypes, ['Person']);
  assert.equal(good.datePublished, '2026-11-15');
  assert.equal(good.dateModified, '2026-11-28');
  assert.equal(good.genericAnchorsInMain.count, 0);
  assert.equal(good.images.count, 1);
  assert.equal(good.images.imgsMissingAlt, 0);
  assert.equal(good.images.imgsMissingDims, 0);
  assert.equal(good.images.formats.webp, 1);
  assert.ok(good.fleschReadingEase > 70, `Expected easy Flesch score on simple prose, got ${good.fleschReadingEase}`);

  const bad = analyzePage({
    url: 'https://projektsvision.com/services/apple-google-wallet-development',
    path: '/services/apple-google-wallet-development',
    sitemapLastmod: '2026-11-28',
    html: readFix('streaming-issues.html'),
  });
  assert.equal(bad.title, 'Custom Software & Automation Systems');
  assert.equal(bad.ogTitle, '');
  assert.equal(bad.canonicalMatchesSelf, false);
  assert.equal(bad.headingSkipCount, 1);
  assert.equal(bad.hiddenStreamDivCount, 2);
  assert.ok(bad.hiddenStreamChars >= 60);
  assert.ok(bad.hiddenStreamPct > 0);
  assert.equal(bad.inlineStyleTagsCount, 1);
  assert.ok(bad.inlineStyleTagBytes > 0);
  assert.equal(bad.inlineStyleAttrCount, 2);
  assert.equal(bad.genericAnchorsInMain.count, 3);
  assert.deepEqual(
    bad.genericAnchorsInMain.matches.map((m) => m.text),
    ['explore service', 'read article', 'learn more']
  );
  assert.equal(bad.images.count, 2);
  assert.equal(bad.images.imgsMissingAlt, 1);
  assert.equal(bad.images.imgsMissingDims, 2);
  assert.deepEqual(bad.articleAuthorTypes, ['Organization']);

  const dup = analyzePage({
    url: 'https://projektsvision.com/near-duplicate',
    path: '/near-duplicate',
    sitemapLastmod: '2026-11-29',
    html: readFix('near-duplicate.html'),
  });

  const pages = [good, bad, dup];
  computeInboundLinks(pages);
  assert.equal(good.inboundInMainCount, 2);
  assert.equal(bad.inboundInMainCount, 1);
  assert.equal(dup.inboundInMainCount, 0);

  const pairs = computeNearDuplicatePairs(pages);
  assert.equal(pairs.length, 1);
  assert.equal(pairs[0].a, '/services/apple-google-wallet-development');
  assert.equal(pairs[0].b, '/near-duplicate');
  assert.ok(pairs[0].jaccard > 0.15, `Expected Jaccard > 0.15, got ${pairs[0].jaccard}`);

  const summary = buildSummary(pages, pairs, 'fixture://seo-audit');
  assert.equal(summary.totalUrls, 3);
  assert.equal(summary.uniqueLastmodCount, 2);
  assert.equal(summary.hiddenStreamPagesCount, 1);
  assert.equal(summary.personAuthorPagesCount, 1);
  assert.equal(summary.orgAuthorPagesCount, 1);
  assert.equal(summary.totalGenericAnchorsInMain, 3);

  // Verify --compare regression detector catches status, canonical, title, words, links, and schema regressions.
  const baseCrawl = {
    summary,
    pages: [{ ...good, mainWords: 1200, inboundInMainCount: 5, descriptionLength: 145 }],
  };
  const regressedCrawl = {
    summary: { ...summary, personAuthorPagesCount: 0 },
    pages: [
      {
        ...good,
        status: 500,
        canonicalMatchesSelf: false,
        title: 'X'.repeat(65),
        titleLength: 65,
        descriptionLength: 90,
        mainWords: 600,
        inboundInMainCount: 1,
        articleAuthorTypes: ['Organization'],
      },
    ],
  };
  const diff = compareCrawls(baseCrawl, regressedCrawl);
  assert.equal(diff.passed, false);
  for (const field of [
    'status',
    'canonical',
    'titleLength',
    'descriptionLength',
    'mainWords',
    'inboundInMainCount',
    'articleAuthorTypes',
  ]) {
    assert.ok(diff.regressions.some((r) => r.field === field), `Expected compareCrawls to flag ${field}`);
  }
  assert.equal(compareCrawls(baseCrawl, baseCrawl).passed, true);

  console.log('self-test OK (3 fixtures + compareCrawls assertions passed)');
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes('--self-test')) {
    runSelfTest();
    return;
  }

  let origin = null;
  let outPath = null;
  let comparePaths = null;
  let failOnRegression = false;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--out') {
      outPath = args[++i];
      if (!outPath) throw new Error('--out requires a file path');
    } else if (args[i] === '--compare') {
      const oldP = args[++i];
      const newP = args[++i];
      if (!oldP || !newP) throw new Error('--compare requires <old.json> <new.json>');
      comparePaths = [oldP, newP];
    } else if (args[i] === '--fail-on-regression') {
      failOnRegression = true;
    } else if (!args[i].startsWith('-')) {
      origin = args[i];
    } else {
      throw new Error(`Unknown flag: ${args[i]}`);
    }
  }

  if (comparePaths) {
    const oldReport = JSON.parse(fs.readFileSync(path.resolve(comparePaths[0]), 'utf8'));
    const newReport = JSON.parse(fs.readFileSync(path.resolve(comparePaths[1]), 'utf8'));
    const diff = compareCrawls(oldReport, newReport);
    if (outPath) {
      const target = path.resolve(outPath);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, JSON.stringify(diff, null, 2));
    }
    console.log(JSON.stringify({ ...diff, titleChanges: diff.titleChanges.slice(0, 10) }, null, 2));
    if (failOnRegression && !diff.passed) process.exitCode = 1;
    return;
  }

  if (!origin) {
    console.error(
      'Usage: node scripts/audit-live-seo.mjs <origin> [--out <path>] | --compare <old.json> <new.json> [--out <path>] | --self-test'
    );
    process.exitCode = 1;
    return;
  }

  const report = await auditOrigin(origin);
  const targetPath = outPath || defaultOutPath(origin);
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, JSON.stringify(report, null, 2));
  console.log(JSON.stringify({ out: targetPath, summary: report.summary }, null, 2));
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  main().catch((err) => {
    console.error(err);
    process.exitCode = 1;
  });
}
