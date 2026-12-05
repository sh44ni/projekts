import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('../.perf/tools/node_modules/playwright');
const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const SERVICE_SLUGS = [
  'custom-software-development',
  'web-application-development',
  'mobile-app-development',
  'mvp-development',
  'ai-automation',
  'product-design',
  'search-engine-optimization',
  'paid-advertising',
];

const FALLBACK_BLOG_SLUGS = [
  'how-much-does-custom-software-development-cost',
  'programmatic-local-seo-nextjs-technical-checklist',
  'ai-workflow-automation-human-in-the-loop-guardrails',
  'what-is-an-mvp-and-how-do-you-build-one',
  'flutter-vs-react-native-which-should-you-choose',
  'google-ads-meta-capi-server-side-attribution',
];

function discoverBlogRoutes() {
  const blogDir = path.resolve(process.cwd(), 'apps/website/.next/server/app/blog');
  if (fs.existsSync(blogDir)) {
    const htmls = fs.readdirSync(blogDir).filter((f) => f.endsWith('.html'));
    if (htmls.length > 0) {
      return htmls.map((f) => `/blog/${f.replace(/\.html$/, '')}`);
    }
  }
  return FALLBACK_BLOG_SLUGS.map((s) => `/blog/${s}`);
}

function getDefaultRoutes() {
  return [
    '/',
    '/about',
    '/services',
    '/pricing',
    '/contact',
    '/case-studies',
    '/blog',
    '/case-studies/glitz-and-glamour-studio',
    ...SERVICE_SLUGS.map((s) => `/services/${s}`),
    ...discoverBlogRoutes(),
  ];
}

function routeToSlug(route) {
  if (route === '/') return 'home';
  return route.replace(/^\//, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '');
}

function formatTimestampDir(d = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}`;
}

function isIgnoredConsoleNoise(text) {
  const s = String(text || '');
  return (
    /favicon\.ico/i.test(s) ||
    /\/api\/analytics\/collect/i.test(s) ||
    /ERR_ABORTED.*analytics/i.test(s)
  );
}

async function scrollAndSettle(page) {
  await page.evaluate(async () => {
    const maxY = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    const step = Math.max(250, Math.floor(window.innerHeight * 0.5));
    for (let y = 0; y <= maxY; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo({ top: maxY, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 500));
    window.scrollTo({ top: 0, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 350));
  });
}

const VIEWPORT_HEIGHTS = {
  360: 800,
  390: 844,
  768: 1024,
  1024: 768,
  1440: 900,
  1920: 1080,
};

function toViewport(width) {
  return {
    width,
    height: VIEWPORT_HEIGHTS[width] ?? Math.round(width * 0.7),
  };
}

function shouldSkipDollarCheck(routePath) {
  return /^\/(tools|blog|_explorations|explorations|lp)(\/|$)/.test(routePath);
}

function parseCliArgs(argv) {
  let urlFlag = null;
  let routesFlag = null;
  let viewportsFlag = null;
  let outDirFlag = null;
  let isBaseline = false;
  const positionals = [];

  for (const arg of argv) {
    if (arg.startsWith('--url=')) {
      urlFlag = arg.slice('--url='.length).trim();
    } else if (arg.startsWith('--routes=')) {
      routesFlag = arg.slice('--routes='.length);
    } else if (arg.startsWith('--viewports=')) {
      viewportsFlag = arg.slice('--viewports='.length);
    } else if (arg.startsWith('--outDir=')) {
      outDirFlag = arg.slice('--outDir='.length).trim();
    } else if (arg === '--baseline') {
      isBaseline = true;
    } else if (!arg.startsWith('--')) {
      positionals.push(arg);
    }
  }

  let baseUrl = urlFlag;
  let positionalRoutes = positionals;

  if (!baseUrl) {
    if (
      positionals.length > 0 &&
      (/^https?:\/\//i.test(positionals[0]) || (!routesFlag && !isBaseline && !viewportsFlag && !outDirFlag))
    ) {
      baseUrl = positionals[0];
      positionalRoutes = positionals.slice(1);
    } else if (routesFlag !== null || isBaseline || viewportsFlag !== null || outDirFlag !== null) {
      baseUrl = 'http://127.0.0.1:3100';
    }
  }

  const parsedFlagRoutes = routesFlag
    ? routesFlag
        .split(',')
        .map((r) => r.trim())
        .filter(Boolean)
    : [];
  const customRoutes = [...parsedFlagRoutes, ...positionalRoutes];
  const routes = customRoutes.length > 0 ? customRoutes : getDefaultRoutes();

  let widths = isBaseline ? [360, 390, 768, 1024, 1440, 1920] : [1440, 390];
  if (viewportsFlag !== null) {
    const parsed = viewportsFlag
      .split(',')
      .map((w) => Number.parseInt(w.trim(), 10))
      .filter((w) => Number.isFinite(w) && w > 0);
    if (parsed.length > 0) {
      widths = parsed;
    }
  }

  return {
    baseUrl,
    routes,
    viewports: widths.map(toViewport),
    outDirFlag,
    isBaseline,
  };
}

async function auditViewport(browser, baseUrl, route, viewport, outDir, captureViewportShot = false) {
  const routePath = route.split('?')[0];
  const isHomeRoute = routePath === '/';
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  const consoleErrors = [];
  const ignoredNoise = [];
  const pageErrors = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const txt = msg.text();
      if (isIgnoredConsoleNoise(txt)) {
        ignoredNoise.push(txt);
      } else {
        consoleErrors.push(txt);
      }
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(String(err?.message || err));
  });

  const targetUrl = `${baseUrl.replace(/\/$/, '')}${route}${route.includes('?') ? '&' : '?'}intro=0`;
  const failures = [];
  let status = null;

  try {
    const resp = await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 30000 });
    status = resp ? resp.status() : null;
    if (status !== 200) {
      failures.push(`HTTP status ${status}`);
    }

    await scrollAndSettle(page);
    await page.waitForTimeout(250);

    const domAudit = await page.evaluate(() => {
      const vw = window.innerWidth;
      const sw = document.documentElement.scrollWidth;
      const offenders = [];
      if (sw > vw + 1) {
        const all = document.querySelectorAll('body *');
        for (const el of all) {
          const rect = el.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0 && rect.right > vw + 1) {
            offenders.push({
              tag: el.tagName.toLowerCase(),
              cls: typeof el.className === 'string' ? el.className.trim().slice(0, 80) : '',
              right: Math.round(rect.right),
            });
          }
        }
        offenders.sort((a, b) => b.right - a.right);
      }

      const brokenImgs = [];
      for (const img of document.querySelectorAll('img')) {
        const style = window.getComputedStyle(img);
        if (style.display === 'none' || style.visibility === 'hidden') continue;
        if (img.closest('[hidden]') || img.closest('.is-visually-hidden')) continue;
        const rect = img.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) continue;
        if (img.complete && img.naturalWidth === 0) {
          brokenImgs.push(img.getAttribute('src') || img.alt || 'unknown-img');
        }
      }

      const h1Count = document.querySelectorAll('h1').length;
      const visibleText = (document.body?.innerText || '').replace(/\s+/g, ' ');
      const clone = document.body ? document.body.cloneNode(true) : null;
      if (clone) {
        clone
          .querySelectorAll('.build-cards, .pv-service-workbench-stage, script, style')
          .forEach((el) => el.remove());
      }
      const copyText = ((clone && clone.innerText) || document.body?.innerText || '').replace(/\s+/g, ' ');

      const proboHeroPresent = Boolean(document.querySelector('[data-hero] [data-probo-mount]'));

      return {
        vw,
        sw,
        offenders: offenders.slice(0, 5),
        brokenImgs,
        h1Count,
        visibleText,
        copyText,
        proboHeroPresent,
      };
    });

    if (domAudit.sw > domAudit.vw + 1) {
      failures.push(
        `Horizontal overflow (${domAudit.sw} > ${domAudit.vw}): ${domAudit.offenders
          .map((o) => `${o.tag}.${o.cls}@${o.right}`)
          .join(', ')}`
      );
    }
    if (domAudit.brokenImgs.length > 0) {
      failures.push(`Broken images: ${domAudit.brokenImgs.join(', ')}`);
    }
    if (domAudit.h1Count !== 1) {
      failures.push(`Expected 1 <h1>, found ${domAudit.h1Count}`);
    }

    const bannedPatterns = [
      { label: 'in compilation', re: /in compilation/i },
      { label: 'hello kitty', re: /hello kitty/i },
      { label: 'jojo', re: /\bjojo\b/i },
      { label: 'Teams we', re: /Teams we/i },
      { label: 'Read the case studies', re: /Read the case studies/i },
    ];
    for (const bp of bannedPatterns) {
      if (bp.re.test(domAudit.visibleText)) {
        failures.push(`Banned/retired text present: ${bp.label}`);
      }
    }

    if (!shouldSkipDollarCheck(routePath)) {
      const allowPackages =
        (routePath === '/' || routePath === '/pricing') &&
        process.env.PACKAGES_PRICING_APPROVED !== 'false';
      const dollarRegex = allowPackages
        ? /\$\s*(?!1,000(?!\d|,\d)|3,500(?!\d|,\d)|500(?!\d|,\d)|99(?:\s*\/\s*(?:yr|year)|\s+(?:per|a)\s+year)\b)\d[\d,]*/gi
        : /\$\s*(?!500\b|99(?:\s*\/\s*(?:yr|year)|\s+(?:per|a)\s+year)\b)\d[\d,]*/gi;
      const badDollars = domAudit.copyText.match(dollarRegex);
      if (badDollars && badDollars.length > 0) {
        failures.push(`Unexpected dollar amounts: ${badDollars.join(', ')}`);
      }
    }

    if (consoleErrors.length > 0) {
      failures.push(`Console errors: ${consoleErrors.join(' | ')}`);
    }
    if (pageErrors.length > 0) {
      failures.push(`Page errors: ${pageErrors.join(' | ')}`);
    }

    // Wait for web fonts and force scroll-reveal and content-visibility:auto sections visible so captures show zero blank bands
    await page.addStyleTag({
      content:
        'section,footer,.pv-footer,.pv-reveal{content-visibility:visible!important;contain-intrinsic-size:auto!important}',
    });
    await page.evaluate(async () => {
      await document.fonts?.ready;
      document.documentElement.classList.remove('js-reveal-ready');
      document.querySelectorAll('.pv-reveal').forEach((el) => el.classList.add('is-revealed'));
    });
    await page.waitForTimeout(300);

    if (captureViewportShot) {
      await page.screenshot({
        path: path.join(outDir, `${routeToSlug(route)}-${viewport.width}-viewport.png`),
        fullPage: false,
      });
    }

    // Prevent sticky header from being stamped over top hero content in fullPage stitch
    await page.addStyleTag({
      content: '.site-header{position:relative!important;transform:none!important}',
    });
    await page.waitForTimeout(100);

    const shotFile = `${routeToSlug(route)}-${viewport.width}.png`;
    await page.screenshot({
      path: path.join(outDir, shotFile),
      fullPage: true,
    });

    return {
      route,
      width: viewport.width,
      status,
      ok: failures.length === 0,
      failures,
      ignoredNoise,
      screenshot: shotFile,
      ...(isHomeRoute ? { proboHeroPresent: domAudit.proboHeroPresent } : {}),
    };
  } catch (err) {
    failures.push(`Navigation/eval error: ${err?.message || err}`);
    return {
      route,
      width: viewport.width,
      status,
      ok: false,
      failures,
      ignoredNoise,
      screenshot: null,
      ...(isHomeRoute ? { proboHeroPresent: false } : {}),
    };
  } finally {
    await context.close();
  }
}

async function runPool(tasks, concurrency, workerFn) {
  const results = new Array(tasks.length);
  let nextIdx = 0;
  async function worker() {
    while (nextIdx < tasks.length) {
      const idx = nextIdx++;
      results[idx] = await workerFn(tasks[idx]);
    }
  }
  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  return results;
}

async function main() {
  const { baseUrl, routes, viewports, outDirFlag, isBaseline } = parseCliArgs(process.argv.slice(2));
  if (!baseUrl) {
    console.error(
      'Usage: node scripts/visual-qa.mjs [--url=<baseUrl>] [--routes=/,/pricing] [--viewports=1440,390] [--outDir=<path>] [--baseline] [<baseUrl> [route ...]]'
    );
    process.exit(2);
  }

  const runId = formatTimestampDir();
  const outDir = path.resolve(
    process.cwd(),
    outDirFlag || (isBaseline ? '.perf/results/visual-qa/baseline' : path.join('.perf/results/visual-qa', runId))
  );
  fs.mkdirSync(outDir, { recursive: true });

  const jobs = [];
  for (let i = 0; i < routes.length; i++) {
    for (const vp of viewports) {
      jobs.push({ route: routes[i], vp, captureViewportShot: i === 0 });
    }
  }

  const browser = await chromium.launch({ executablePath: CHROME_PATH, headless: true });
  let results;
  try {
    results = await runPool(jobs, 3, ({ route, vp, captureViewportShot }) =>
      auditViewport(browser, baseUrl, route, vp, outDir, captureViewportShot)
    );
  } finally {
    await browser.close();
  }

  const ignoredSet = new Set();
  for (const r of results) {
    for (const n of r.ignoredNoise || []) ignoredSet.add(n);
  }

  const passed = results.filter((r) => r.ok).length;
  const failed = results.filter((r) => !r.ok);
  const homeResults = results.filter((r) => r.route.split('?')[0] === '/');

  const summary = {
    runId,
    baseUrl,
    outDir,
    totalChecks: results.length,
    passed,
    failedCount: failed.length,
    ...(homeResults.length > 0 ? { proboHeroPresent: homeResults.some((r) => r.proboHeroPresent) } : {}),
    ignoredNoise: [...ignoredSet],
    results,
  };
  fs.writeFileSync(path.join(outDir, 'summary.json'), JSON.stringify(summary, null, 2));

  console.log(`\nVisual QA run: ${outDir}`);
  for (const r of results) {
    console.log(
      `${r.ok ? 'PASS' : 'FAIL'} ${String(r.width).padStart(4)} ${r.route.padEnd(55)} [${r.status ?? 'ERR'}]${
        r.failures.length ? ' -> ' + r.failures.join('; ') : ''
      }`
    );
  }
  if (ignoredSet.size > 0) {
    console.log(`\nIgnored console noise (${ignoredSet.size}): ${[...ignoredSet].join(' | ')}`);
  }
  console.log(`\nSummary: ${passed}/${results.length} passed, ${failed.length} failed.`);

  if (failed.length > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
