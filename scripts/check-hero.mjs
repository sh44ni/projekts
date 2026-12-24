import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';

// Fail when a Three.js upgrade invalidates the custom robot shaders.
for (const chunk of ['<project_vertex>', '<begin_vertex>', '<defaultnormal_vertex>']) {
  assert(THREE.ShaderLib.physical.vertexShader.includes(chunk), chunk);
}
for (const chunk of ['<emissivemap_fragment>', '<dithering_fragment>']) {
  assert(THREE.ShaderLib.physical.fragmentShader.includes(chunk), chunk);
}
const html = fs.readFileSync('apps/website/.next/server/app/index.html', 'utf8');
for (const token of ['data-hero', 'data-probo-mount', 'data-card-mount="web"', 'data-card-mount="phone"', 'data-card-mount="flow"', 'proboStageGlow', 'js-intro-pending']) {
  assert(html.includes(token), `Missing hero content: ${token}`);
}
const robotButton = html.match(/<button[^>]*data-probo-btn[^>]*>([\s\S]*?)<\/button>/)?.[1];
assert(robotButton, 'Missing existing robot interaction');
assert(!/<img|<picture|<video/i.test(robotButton), 'The robot must never show a poster or stand-in');
assert(!/data-probo-poster|class="probo-poster"/.test(html), 'Unexpected robot poster');
assert(
  (html.includes('pv-work-stage-tabs') || html.includes('data-featured-work')) &&
    html.includes('/case-studies/glitz/bookings-dec26.webp') &&
    html.includes('/case-studies/riseup/pipeline-dec26.webp'),
  'Missing redesigned case study stage'
);
const workSectionHtml = html.split('id="work"')[1]?.split('</section>')[0] || '';
for (const result of ['314', '69', '$1,440', '16', '31', '21', '$150K+', 'Current pipeline value', 'Organic booking requests']) {
  assert(workSectionHtml.includes(result), `Missing result in the homepage work section: ${result}`);
}
assert(!workSectionHtml.includes('pv-work-diagram-dots'), 'Case study card must not render nested browser-dot chrome');
const serviceHtml = fs.readFileSync('apps/website/.next/server/app/services/custom-software-development.html', 'utf8');
assert(
  serviceHtml.includes('data-pilot="custom-crm"') &&
    serviceHtml.includes('/case-studies/riseup/pipeline-dec26.webp') &&
    serviceHtml.includes('offer=custom-crm') &&
    serviceHtml.includes('pv-service-workbench') &&
    serviceHtml.includes('/services/media/thumb-ops.webp'),
  'Missing editorial service hero scene or realistic deliverable media'
);
const webService = fs.readFileSync('apps/website/.next/server/app/services/web-application-development.html','utf8');
assert(webService.includes('pv-service-hero-photo') && webService.includes('/services/web-application-development.webp'), 'Non-pilot service hero missing');
const proboSrc = fs.readFileSync('lib/probo.js', 'utf8');
const waveLine = proboSrc.match(/^\s*wave:\s*\{.*$/m)?.[0] || '';
const shZ = Number(waveLine.match(/shoulderL:\s*\[[^\]]*,\s*([-\d.]+)\s*\]/)?.[1]);
const elZ = Number(waveLine.match(/elbowL:\s*\[[^\]]*,\s*([-\d.]+)\s*\]/)?.[1]);
assert(waveLine.includes("expression: 'happy'") && shZ + elZ <= 140, `Wave pose folds too close to head (${shZ + elZ}deg)`);
const heroSrc = fs.readFileSync('components/HeroSection.jsx', 'utf8');
const waveHoldMatch = heroSrc.match(/waveHoldSec:\s*([\d.]+)/);
assert(waveHoldMatch && Number(waveHoldMatch[1]) >= 1.8, 'Hero entry waveHoldSec must hold long enough for a clear greeting');
assert(fs.existsSync('apps/website/public/probo-avatar.webp') && fs.statSync('apps/website/public/probo-avatar.webp').size < 40 * 1024, 'Missing or oversized public/probo-avatar.webp');
assert(fs.existsSync('apps/control/app/api/chat/route.js'), 'Missing app/api/chat/route.js');
for (const rel of fs.readdirSync('apps/website/.next/static', { recursive: true })) {
  const p = path.join('apps/website/.next/static', rel);
  if (fs.statSync(p).isFile() && /\.(js|css|html)$/i.test(p)) {
    assert(!fs.readFileSync(p, 'utf8').includes('sk-proj-'), `Secret leak in ${p}`);
  }
}

const legacyEmail = ['ch' + 'ris', 'projektsvision.com'].join('@');
for (const dir of ['apps/website/app', 'components', 'content', 'lib', 'scripts']) {
  for (const rel of fs.readdirSync(dir, { recursive: true })) {
    const p = path.join(dir, rel);
    if (fs.statSync(p).isFile() && /\.(js|jsx|ts|tsx|mjs|cjs|css|json)$/i.test(p)) {
      assert(!fs.readFileSync(p, 'utf8').includes(legacyEmail), `Legacy email found in ${p}`);
    }
  }
}

const aboutHtml = fs.readFileSync('apps/website/.next/server/app/about.html', 'utf8');
const caseStudiesHtml = fs.readFileSync('apps/website/.next/server/app/case-studies.html', 'utf8');
for (const [label, doc] of [['index.html', html], ['about.html', aboutHtml], ['case-studies.html', caseStudiesHtml], ['custom-software-development.html', serviceHtml]]) {
  assert(!doc.includes(legacyEmail), `Legacy email found in built ${label}`);
}
assert(html.includes('info@projektsvision.com'), 'Missing info@projektsvision.com in index.html');
assert(aboutHtml.includes('info@projektsvision.com'), 'Missing info@projektsvision.com in about.html');
const privacyHtml = fs.readFileSync('apps/website/.next/server/app/privacy.html', 'utf8');
const termsHtml = fs.readFileSync('apps/website/.next/server/app/terms.html', 'utf8');
for (const [label, doc] of [['index.html', html], ['about.html', aboutHtml], ['privacy.html', privacyHtml], ['terms.html', termsHtml]]) {
  assert(doc.includes('+1 (888) 516-1318'), `Missing display phone number in ${label}`);
  assert(doc.includes('sms:+18885161318'), `Missing sms:+18885161318 link in ${label}`);
  assert(!doc.includes('tel:+18885161318'), `Unexpected tel:+18885161318 link in ${label}`);
  assert(!/toll[- ]free/i.test(doc), `Unexpected toll-free copy in ${label}`);
  assert(doc.includes('"telephone":"+18885161318"'), `Missing Organization.telephone schema in ${label}`);
}

const aboutVisible = aboutHtml.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
const zkIdx = aboutVisible.indexOf('Zeeshan Khan');
const clIdx = aboutVisible.indexOf('Christian Lavalle');
const ufIdx = aboutVisible.indexOf('Umar Farooq');
const baIdx = aboutVisible.indexOf('Bilal Ahmed');
assert(
  zkIdx !== -1 && zkIdx < clIdx && clIdx < ufIdx && ufIdx < baIdx,
  `Invalid leadership order in about.html (ZK=${zkIdx}, CL=${clIdx}, UF=${ufIdx}, BA=${baIdx})`
);
assert(!/north\s+america/i.test(aboutHtml), 'about.html must not restrict Christian Lavalle to North America');

for (const token of ['riseuprac.com', 'Telal Al-Bidaya', 'alghawalimanpower.com', 'himalayasecurity.com']) {
  assert(html.includes(token), `Missing featured frosted project in index.html: ${token}`);
}
for (const token of ['riseuprac.com', 'Telal Al-Bidaya', 'alghawalimanpower.com', 'himalayasecurity.com', 'thinkontrip.com', 'Opulique Oman']) {
  assert(caseStudiesHtml.includes(token), `Missing portfolio project in case-studies.html: ${token}`);
}

const normalizeTagText = (s) =>
  s
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();

const getTagText = (doc, tag) =>
  normalizeTagText(doc.match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'))?.[1] || '');

const pageMetaSrc = fs.readFileSync('content/page-meta.ts', 'utf8');
function getExpectedPageMeta(routeKey) {
  const escaped = routeKey.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const startMatch = new RegExp(`^\\s*['"\`]${escaped}['"\`]\\s*:\\s*\\{`, 'm').exec(pageMetaSrc);
  if (!startMatch) return {};
  const openIdx = startMatch.index + startMatch[0].length - 1;
  let depth = 0;
  let quote = null;
  let inLineComment = false;
  let inBlockComment = false;
  let endIdx = -1;
  for (let i = openIdx; i < pageMetaSrc.length; i++) {
    const ch = pageMetaSrc[i];
    const next = pageMetaSrc[i + 1];
    if (inLineComment) {
      if (ch === '\n') inLineComment = false;
      continue;
    }
    if (inBlockComment) {
      if (ch === '*' && next === '/') {
        inBlockComment = false;
        i++;
      }
      continue;
    }
    if (quote) {
      if (ch === '\\') {
        i++;
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === '/' && next === '/') {
      inLineComment = true;
      i++;
      continue;
    }
    if (ch === '/' && next === '*') {
      inBlockComment = true;
      i++;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      quote = ch;
      continue;
    }
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) {
        endIdx = i;
        break;
      }
    }
  }
  if (endIdx === -1) return {};
  const block = pageMetaSrc.slice(openIdx, endIdx + 1);
  const readField = (field) => {
    const m = block.match(new RegExp(`\\b${field}\\s*:\\s*(['"\`])((?:\\\\.|(?!\\1)[\\s\\S])*?)\\1`));
    if (!m) return undefined;
    return normalizeTagText(m[2].replace(/\\(['"`\\])/g, '$1'));
  };
  return {
    expectedTitle: readField('expectedTitle'),
    expectedH1: readField('expectedH1'),
  };
}

const routeSeoAssertions = [
  {
    route: '/',
    doc: html,
    label: 'Home',
    titleFallback: /Custom Software (Development )?& AI Automation Company/i,
    h1Fallback: /Custom software development and AI automation that run your business\./i,
  },
  {
    route: '/about',
    doc: aboutHtml,
    label: 'About',
    titleFallback: /About Us \| Software Company Since 2021/i,
    h1Fallback: /software development company/i,
  },
  {
    route: '/case-studies',
    doc: caseStudiesHtml,
    label: 'Case studies',
    titleFallback: /Case Studies: Software, Apps & SEO \| Projekts Vision/i,
    h1Fallback: /Software development case studies & client results/i,
  },
  {
    route: '/services/custom-software-development',
    doc: serviceHtml,
    label: 'Service',
    titleFallback: /Custom Software Development Company \| Projekts Vision/i,
    h1ExactFallback: 'Custom software development',
  },
];

for (const check of routeSeoAssertions) {
  const { expectedTitle, expectedH1 } = getExpectedPageMeta(check.route);
  const actualTitle = getTagText(check.doc, 'title');
  const actualH1 = getTagText(check.doc, 'h1');
  if (expectedTitle) {
    assert.equal(actualTitle, expectedTitle, `${check.label} title mismatch against content/page-meta.ts`);
  } else {
    assert(check.titleFallback.test(actualTitle), `${check.label} title SEO regression`);
  }
  if (expectedH1) {
    assert.equal(actualH1, expectedH1, `${check.label} H1 mismatch against content/page-meta.ts`);
  } else if (check.h1ExactFallback) {
    assert.equal(actualH1, check.h1ExactFallback, `${check.label} H1 SEO regression`);
  } else {
    assert(check.h1Fallback.test(actualH1), `${check.label} H1 SEO regression`);
  }
}

const bannedTokens = [
  'pause-motion',
  'is-motion-paused',
  'pv-motion-paused',
  'projekts:motion-change',
  'Teams we',
  'Read the case studies',
];
for (const dir of ['apps/website/app', 'components', 'lib']) {
  for (const rel of fs.readdirSync(dir, { recursive: true })) {
    const p = path.join(dir, rel);
    if (fs.statSync(p).isFile() && /\.(js|jsx|ts|tsx|mjs|cjs|css|json)$/i.test(p)) {
      const src = fs.readFileSync(p, 'utf8');
      for (const banned of bannedTokens) {
        assert(!src.includes(banned), `Forbidden legacy token "${banned}" found in ${p}`);
      }
    }
  }
}
for (const [label, doc] of [['index.html', html], ['about.html', aboutHtml]]) {
  for (const banned of bannedTokens) {
    assert(!doc.includes(banned), `Forbidden legacy token "${banned}" found in built ${label}`);
  }
}

assert(
  fs.existsSync('apps/website/public/probo-hero-mobile.webp') &&
    fs.statSync('apps/website/public/probo-hero-mobile.webp').size < 35 * 1024,
  'Missing or oversized public/probo-hero-mobile.webp (< 35 KB required)'
);
assert(fs.existsSync('lib/device-tier.js'), 'Missing lib/device-tier.js');

const clientsSectionHtml = html.match(/<section\b[^>]*id="clients"[^>]*>([\s\S]*?)<\/section>/i)?.[1] || '';
assert(clientsSectionHtml.includes('pv-clients-grid'), 'Missing .pv-clients-grid in index.html #clients');
const clientImgTags = clientsSectionHtml.match(/<img\b[^>]*>/gi) || [];
assert(clientImgTags.length >= 6, `Expected client logo <img> tags in #clients SSR HTML, found ${clientImgTags.length}`);
for (const imgTag of clientImgTags) {
  assert(/\bsrc="\/clients\/[^"]+"/i.test(imgTag), `Client logo missing SSR src="/clients/...": ${imgTag}`);
  assert(!imgTag.includes('data:image/gif'), `Client logo contains EMPTY_PIXEL placeholder: ${imgTag}`);
}
assert(!clientsSectionHtml.includes('data:image/gif'), 'Unexpected data:image/gif placeholder in #clients SSR HTML');
assert(
  html.includes('div[hidden][id^="S:"]{display:block!important}'),
  'Missing noscript fallback rule un-hiding React Suspense streaming containers when JS is disabled'
);

// CRM SEO isolation & zero public CSS payload checks
const robotsSrc = fs.readFileSync('content/robots.ts', 'utf8');
assert(robotsSrc.includes("'/api/'") && robotsSrc.includes("'/explorations'"), 'content/robots.ts must disallow /api/ and /explorations');
assert(!robotsSrc.includes("'/crm'"), 'content/robots.ts must not disallow /crm so Googlebot can read noindex');
assert(!/\bhost\s*:/.test(robotsSrc), 'content/robots.ts must not emit malformed Host: directive');
assert(fs.existsSync('apps/website/.next/server/app/robots.txt.body'), 'Missing built .next/server/app/robots.txt.body');
const robotsBody = fs.readFileSync('apps/website/.next/server/app/robots.txt.body', 'utf8');
assert(/Disallow:\s*\/api\//m.test(robotsBody) && /Disallow:\s*\/explorations(\s|$)/m.test(robotsBody), 'Built robots.txt must disallow /api/ and /explorations');
assert(!/Disallow:\s*\/crm(\s|$)/m.test(robotsBody), 'Built robots.txt must not block /crm crawl (relies on noindex header)');
assert(!/^Host:/m.test(robotsBody), 'Built robots.txt must not emit Host: directive');
const nextCfgSrc = fs.readFileSync('apps/website/next.config.mjs', 'utf8');
assert(/source:\s*['"]\/crm['"][\s\S]{0,120}permanent:\s*true/.test(nextCfgSrc), 'apps/website/next.config.mjs must permanently redirect /crm (308)');
const crmPageSrc = fs.readFileSync('apps/control/app/crm/page.jsx', 'utf8');
assert(crmPageSrc.includes('index: false') && crmPageSrc.includes('follow: false'), 'apps/control/app/crm/page.jsx must set robots noindex/nofollow');

const crmCssChunks = [];
for (const rel of fs.readdirSync('apps/website/.next/static', { recursive: true })) {
  const p = path.join('apps/website/.next/static', rel);
  if (fs.statSync(p).isFile() && /\.css$/i.test(p)) {
    const css = fs.readFileSync(p, 'utf8');
    if (css.includes('.crm-shell') || css.includes('.crm-login-stage')) {
      crmCssChunks.push(path.basename(p));
    }
  }
}
assert(crmCssChunks.length === 0, 'Website build must contain no compiled CRM styles');
for (const chunkName of crmCssChunks) {
  assert(!html.includes(chunkName), `Public index.html must NOT load CRM stylesheet chunk ${chunkName}`);
}
assert(!html.includes('.crm-shell') && !html.includes('crm.css'), 'Public index.html must not inline or reference crm.css');

console.log('Production hero, CRM SEO/CSS isolation, mobile tier/fallback, SSR client logos, email migration, leadership order, frosted portfolio, SEO H1/titles, Probo chat safety, and shader checks passed');
