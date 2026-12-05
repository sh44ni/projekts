import assert from 'node:assert/strict';
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('../.perf/tools/node_modules/playwright');

const PORT = Number(process.env.VERIFY_PORT || 3100);
const ORIGIN = process.env.VERIFY_ORIGIN || `http://localhost:${PORT}`;
const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const RESULTS_DIR = path.resolve(process.cwd(), '.perf/results');
const ROUTES = ['/', '/about', '/case-studies', '/services/custom-software-development'];

fs.mkdirSync(RESULTS_DIR, { recursive: true });

function classifyHeavyChunks() {
  const chunksDir = path.resolve(process.cwd(), 'apps/website/.next/static/chunks');
  const heavy = new Map();
  if (!fs.existsSync(chunksDir)) return heavy;
  for (const file of fs.readdirSync(chunksDir)) {
    if (!file.endsWith('.js')) continue;
    const full = path.join(chunksDir, file);
    const src = fs.readFileSync(full, 'utf8');
    const kinds = [];
    if (src.includes('WebGLRenderer') || src.includes('PMREMGenerator')) kinds.push('three');
    if (src.includes('GreenSock') || src.includes('_gsap')) kinds.push('gsap');
    if (src.includes('proboWorkerFactory')) kinds.push('probo-worker');
    if (src.includes('probo:compile:start')) kinds.push('probo-3d');
    if (kinds.length) {
      heavy.set(file, { kinds, bytes: fs.statSync(full).size });
    }
  }
  return heavy;
}

async function isServerUp(url) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(1500) });
    return res.ok;
  } catch {
    return false;
  }
}

async function waitForServer(url, timeoutMs = 25000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (await isServerUp(url)) return;
    await new Promise(r => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for production server at ${url}`);
}

function killServerTree(child) {
  if (!child?.pid) return;
  try {
    child.kill();
  } catch {}
  if (process.platform === 'win32') {
    try {
      execFileSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], { stdio: 'ignore' });
    } catch {}
  }
}

async function flickScrollFiveSteps(page) {
  const maxScroll = await page.evaluate(() =>
    Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
  );
  for (let step = 1; step <= 5; step++) {
    const targetY = Math.round((maxScroll * step) / 5);
    await page.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), targetY);
    await page.waitForTimeout(90);
  }
  // Allow 380ms + stagger CSS opacity transition on newly revealed elements to settle.
  await page.waitForFunction(
    () => {
      const els = [...document.querySelectorAll('.pv-reveal, section')];
      return els.every(el => getComputedStyle(el).opacity === '1');
    },
    { timeout: 2500 }
  );
}

async function main() {
  const heavyChunks = classifyHeavyChunks();
  assert(
    [...heavyChunks.values()].some(v => v.kinds.includes('three')) &&
      [...heavyChunks.values()].some(v => v.kinds.includes('gsap')),
    'Expected split Three.js and GSAP chunks in .next/static/chunks'
  );
  const skippedHeavyBytes = [...heavyChunks.values()].reduce((sum, c) => sum + c.bytes, 0);

  let spawnedServer = null;
  if (!(await isServerUp(`${ORIGIN}/`))) {
    spawnedServer = spawn(
      process.execPath,
      ['node_modules/next/dist/bin/next', 'start', '-p', String(PORT)],
      { cwd: process.cwd(), stdio: 'ignore' }
    );
    await waitForServer(`${ORIGIN}/`);
  }

  let browser = null;
  const summary = {};

  try {
    browser = await chromium.launch({ executablePath: CHROME_PATH, headless: true });

    /* =========================================================================
       PROFILE A — Ultra-Low-End 2GB RAM Budget Android (360x800, 6x CPU, Fast 3G)
       ========================================================================= */
    {
      const context = await browser.newContext({
        viewport: { width: 360, height: 800 },
        isMobile: true,
        hasTouch: true,
        deviceScaleFactor: 2,
      });
      await context.addInitScript(() => {
        Object.defineProperty(Navigator.prototype, 'deviceMemory', {
          get: () => 2,
          configurable: true,
        });
        Object.defineProperty(Navigator.prototype, 'hardwareConcurrency', {
          get: () => 2,
          configurable: true,
        });
        window.__webglContextsCreated = 0;
        const origGetContext = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
          if (typeof type === 'string' && /webgl|experimental-webgl/i.test(type)) {
            window.__webglContextsCreated += 1;
          }
          return origGetContext.call(this, type, ...rest);
        };
      });

      const page = await context.newPage();
      const pageErrors = [];
      const consoleErrors = [];
      const requestedUrls = [];
      let downloadedJsBytes = 0;

      page.on('pageerror', err => pageErrors.push(err.message));
      page.on('console', msg => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('request', req => requestedUrls.push(req.url()));
      page.on('response', async res => {
        try {
          if (res.url().includes('/_next/static/') && res.url().endsWith('.js')) {
            const buf = await res.body();
            downloadedJsBytes += buf.length;
          }
        } catch {}
      });

      const cdp = await context.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Performance.enable');
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 });
      await cdp.send('Network.emulateNetworkConditions', {
        offline: false,
        latency: 150,
        downloadThroughput: Math.floor((1.6 * 1024 * 1024) / 8),
        uploadThroughput: Math.floor((750 * 1024) / 8),
        connectionType: 'cellular3g',
      });

      await page.goto(`${ORIGIN}/`, { waitUntil: 'load', timeout: 45000 });
      await page.waitForSelector('.probo-button.has-fallback', { timeout: 15000 });
      await page.evaluate(async () => {
        await document.fonts?.ready;
        await new Promise(resolve => {
          const img = new Image();
          img.onload = img.onerror = () => resolve();
          img.src = '/probo-hero-mobile.webp';
        });
      });

      const heroCheck = await page.evaluate(() => {
        const btn = document.querySelector('[data-probo-btn]');
        const mount = document.querySelector('[data-probo-mount]');
        return {
          hasFallback: btn?.classList.contains('has-fallback') ?? false,
          hasWebgl: btn?.classList.contains('has-webgl') ?? false,
          bgImage: mount ? getComputedStyle(mount).backgroundImage : '',
          webglContexts: window.__webglContextsCreated || 0,
          canvasCount: mount ? mount.querySelectorAll('canvas').length : -1,
          imgInsideBtn: btn ? btn.querySelectorAll('img').length : -1,
        };
      });

      assert.equal(heroCheck.hasFallback, true, 'Profile A: .probo-button.has-fallback did not activate');
      assert.equal(heroCheck.hasWebgl, false, 'Profile A: .has-webgl must not activate on low tier');
      assert(
        heroCheck.bgImage.includes('probo-hero-mobile.webp'),
        `Profile A: expected probo-hero-mobile.webp background, got ${heroCheck.bgImage}`
      );
      assert.equal(heroCheck.webglContexts, 0, `Profile A: expected 0 WebGL contexts, got ${heroCheck.webglContexts}`);
      assert.equal(heroCheck.canvasCount, 0, 'Profile A: expected 0 canvas inside [data-probo-mount]');
      assert.equal(heroCheck.imgInsideBtn, 0, 'Profile A: expected 0 <img> inside [data-probo-btn]');

      const heroShotPath = path.join(RESULTS_DIR, 'lowend-tier-low-360x800.png');
      await page.screenshot({ path: heroShotPath, fullPage: false });

      // Scroll down to trigger lazy client logos & verify all sections render at opacity === '1'
      await flickScrollFiveSteps(page);
      await page.evaluate(async () => {
        const el = document.querySelector('#clients');
        if (el) {
          const top = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - 84));
          window.scrollTo({ top, behavior: 'instant' });
        }
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      });
      await page.waitForFunction(
        () => {
          const imgs = [...document.querySelectorAll('#clients img.pv-client-logo')];
          return imgs.length >= 6 && imgs.every(img => img.complete && img.naturalWidth > 0);
        },
        { timeout: 20000 }
      );
      await page.waitForTimeout(200);

      const clientsWorkShotPath = path.join(RESULTS_DIR, 'lowend-clients-work-360x800.png');
      await page.screenshot({ path: clientsWorkShotPath, fullPage: false });

      const sectionState = await page.evaluate(() => {
        const selectors = {
          hero: '[data-hero]',
          clients: '#clients',
          services: '#services',
          work: '#work',
          faq: '#faq',
          contact: '#contact',
        };
        const opacities = {};
        for (const [key, sel] of Object.entries(selectors)) {
          const el = document.querySelector(sel);
          opacities[key] = el ? getComputedStyle(el).opacity : null;
        }
        const logos = [...document.querySelectorAll('#clients img.pv-client-logo')].map(img => ({
          src: img.getAttribute('src'),
          naturalWidth: img.naturalWidth,
        }));
        const bodyText = document.body.innerText || '';
        const bannedFound = ["Teams we've built for", 'Read the case studies', 'Pause motion'].filter(t =>
          bodyText.toLowerCase().includes(t.toLowerCase())
        );
        const pauseBtns = document.querySelectorAll('.pause-motion-btn, [data-pause-motion]').length;
        return { opacities, logos, bannedFound, pauseBtns };
      });

      for (const [name, op] of Object.entries(sectionState.opacities)) {
        assert.equal(op, '1', `Profile A: section "${name}" opacity expected "1", got "${op}"`);
      }
      assert(sectionState.logos.length >= 6, 'Profile A: missing client logos');
      for (const logo of sectionState.logos) {
        assert(logo.naturalWidth > 0, `Profile A: client logo failed to decode: ${logo.src}`);
      }
      assert.deepEqual(sectionState.bannedFound, [], `Profile A: forbidden copy present: ${sectionState.bannedFound}`);
      assert.equal(sectionState.pauseBtns, 0, 'Profile A: unexpected pause-motion element');

      // Scroll back to top and tap Probo button
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await page.waitForTimeout(150);
      await page.locator('[data-probo-btn]').tap();
      await page.waitForSelector('.probo-bubble.is-visible', { timeout: 5000 });
      const bubbleText = await page.locator('[data-probo-bubble]').textContent();
      assert.equal(bubbleText, "Hi, I'm Probo.", 'Profile A: Probo tap bubble mismatch');

      // Verify 0 Three.js / GSAP / Probo-3D chunks downloaded
      const forbiddenDownloads = [];
      for (const url of requestedUrls) {
        for (const [chunkName, meta] of heavyChunks.entries()) {
          if (url.includes(chunkName)) {
            forbiddenDownloads.push(`${chunkName} (${meta.kinds.join('+')})`);
          }
        }
      }
      assert.deepEqual(
        forbiddenDownloads,
        [],
        `Profile A: Three.js/GSAP chunks downloaded on low tier: ${forbiddenDownloads.join(', ')}`
      );

      // Measure JS Heap size (< 30 MB)
      const cdpPerf = await cdp.send('Performance.getMetrics');
      const cdpHeap = cdpPerf.metrics.find(m => m.name === 'JSHeapUsedSize')?.value ?? null;
      const perfMemHeap = await page.evaluate(() => performance.memory?.usedJSHeapSize ?? null);
      const usedJSHeapSize = cdpHeap ?? perfMemHeap;
      assert(
        typeof usedJSHeapSize === 'number' && usedJSHeapSize > 0 && usedJSHeapSize < 30 * 1024 * 1024,
        `Profile A: usedJSHeapSize ${usedJSHeapSize} exceeded 30 MB limit`
      );
      assert.deepEqual(pageErrors, [], `Profile A pageerror: ${pageErrors.join('; ')}`);
      assert.deepEqual(consoleErrors, [], `Profile A console.error: ${consoleErrors.join('; ')}`);

      summary.profileA = {
        viewport: '360x800',
        cpuThrottlingRate: 6,
        network: 'Fast 3G (150ms RTT, 1.6Mbps down)',
        webglContexts: heroCheck.webglContexts,
        threeGsapRequests: forbiddenDownloads.length,
        downloadedJsKB: Number((downloadedJsBytes / 1024).toFixed(1)),
        skipped3dGsapJsKB: Number((skippedHeavyBytes / 1024).toFixed(1)),
        usedJSHeapMB: Number((usedJSHeapSize / (1024 * 1024)).toFixed(2)),
        clientLogosLoaded: sectionState.logos.length,
        bubbleText,
        screenshots: [heroShotPath, clientsWorkShotPath],
      };
      console.log(
        `[PASS] Profile A (2GB Budget Android 360x800, 6x CPU, Fast 3G): 0 WebGL, 0 Three/GSAP reqs, heap=${summary.profileA.usedJSHeapMB}MB`
      );
      await context.close();
    }

    /* =========================================================================
       PROFILE B — Mainstream Mobile Phone (390x844, ?tier=mid, 4x CPU slowdown)
       ========================================================================= */
    {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
        deviceScaleFactor: 2,
      });
      await context.addInitScript(() => {
        window.__proboWorkerLods = [];
        const origPost = Worker.prototype.postMessage;
        Worker.prototype.postMessage = function (msg, ...rest) {
          if (msg && typeof msg === 'object' && 'lod' in msg) {
            window.__proboWorkerLods.push(msg.lod);
          }
          return origPost.call(this, msg, ...rest);
        };
      });

      const page = await context.newPage();
      const pageErrors = [];
      const consoleErrors = [];
      page.on('pageerror', err => pageErrors.push(err.message));
      page.on('console', msg => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });

      const cdp = await context.newCDPSession(page);
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });

      const routeAudits = {};
      let mobileMidShotPath = null;
      let workerLods = [];
      let canvasOverscanWidth = null;

      for (const route of ROUTES) {
        const url = route === '/' ? `${ORIGIN}/?tier=mid` : `${ORIGIN}${route}`;
        await page.goto(url, { waitUntil: 'load', timeout: 45000 });

        if (route === '/') {
          await page.waitForSelector('.probo-button.has-webgl', { timeout: 25000 });
          // Wait for intro timeline to finish so Probo and cards are settled on stage for screenshot
          await page.waitForFunction(
            () => !document.documentElement.classList.contains('is-intro-active') && !document.documentElement.classList.contains('js-intro-pending'),
            { timeout: 15000 }
          );
          await page.waitForTimeout(150);

          const homeWebglCheck = await page.evaluate(() => {
            const canvas = document.querySelector('[data-probo-mount] canvas');
            const dust = document.querySelector('[data-dust-canvas]');
            return {
              workerLods: window.__proboWorkerLods || [],
              canvasWidthStyle: canvas?.style.width || null,
              dustDisplay: dust ? getComputedStyle(dust).display : null,
            };
          });
          workerLods = homeWebglCheck.workerLods;
          canvasOverscanWidth = homeWebglCheck.canvasWidthStyle;
          assert(
            workerLods.includes('mobile') && canvasOverscanWidth === '130%',
            `Profile B: expected mobile LOD (workerLods=${JSON.stringify(workerLods)}, canvasWidth=${canvasOverscanWidth})`
          );
          assert.equal(
            homeWebglCheck.dustDisplay,
            'none',
            `Profile B: expected dust-canvas display:none on mobile, got ${homeWebglCheck.dustDisplay}`
          );

          mobileMidShotPath = path.join(RESULTS_DIR, 'mobile-tier-mid-390x844.png');
          await page.screenshot({ path: mobileMidShotPath, fullPage: false });
        }

        await flickScrollFiveSteps(page);

        const audit = await page.evaluate(() => {
          const reveals = [...document.querySelectorAll('.pv-reveal')];
          const sections = [...document.querySelectorAll('section')];
          const stuckReveals = reveals
            .filter(el => getComputedStyle(el).opacity !== '1')
            .map(el => el.className);
          const stuckSections = sections
            .filter(el => getComputedStyle(el).opacity !== '1')
            .map(el => el.id || el.className);
          const dust = document.querySelector('[data-dust-canvas]');
          return {
            revealCount: reveals.length,
            sectionCount: sections.length,
            stuckReveals,
            stuckSections,
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            dustDisplay: dust ? getComputedStyle(dust).display : 'absent',
          };
        });

        assert.deepEqual(audit.stuckReveals, [], `Profile B (${route}): stuck .pv-reveal elements`);
        assert.deepEqual(audit.stuckSections, [], `Profile B (${route}): stuck <section> elements`);
        assert(
          audit.scrollWidth <= audit.innerWidth,
          `Profile B (${route}): horizontal overflow (${audit.scrollWidth} > ${audit.innerWidth})`
        );
        if (audit.dustDisplay !== 'absent') {
          assert.equal(audit.dustDisplay, 'none', `Profile B (${route}): dust-canvas must be display:none`);
        }
        routeAudits[route] = audit;
      }

      assert.deepEqual(pageErrors, [], `Profile B pageerror: ${pageErrors.join('; ')}`);
      assert.deepEqual(consoleErrors, [], `Profile B console.error: ${consoleErrors.join('; ')}`);

      summary.profileB = {
        viewport: '390x844',
        cpuThrottlingRate: 4,
        lod: workerLods[0] || 'mobile',
        canvasOverscanWidth,
        routesVerified: routeAudits,
        screenshot: mobileMidShotPath,
      };
      console.log(
        `[PASS] Profile B (Mid Mobile 390x844, ?tier=mid, 4x CPU): WebGL lod='mobile', 4 routes flick-scrolled, 0 stuck reveals, 0 overflow`
      );
      await context.close();
    }

    /* =========================================================================
       PROFILE C — Mid-Session Forced WebGL Context Loss Torture Test (390x844)
       ========================================================================= */
    {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
        deviceScaleFactor: 2,
      });
      const page = await context.newPage();
      const pageErrors = [];
      const consoleErrors = [];
      page.on('pageerror', err => pageErrors.push(err.message));
      page.on('console', msg => {
        if (msg.type() === 'error' && !/CONTEXT_LOST_WEBGL/i.test(msg.text())) {
          consoleErrors.push(msg.text());
        }
      });

      await page.goto(`${ORIGIN}/?tier=mid&intro=0`, { waitUntil: 'load', timeout: 30000 });
      await page.waitForSelector('.probo-button.has-webgl', { timeout: 20000 });

      const recovery = await page.evaluate(async () => {
        const mount = document.querySelector('[data-probo-mount]');
        const btn = document.querySelector('[data-probo-btn]');
        const canvas = mount?.querySelector('canvas');
        if (!canvas) throw new Error('Missing WebGL canvas inside [data-probo-mount]');
        const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
        const ext = gl?.getExtension('WEBGL_lose_context');
        if (!ext) throw new Error('WEBGL_lose_context extension unavailable');

        const t0 = performance.now();
        ext.loseContext();

        while (performance.now() - t0 <= 500) {
          if (btn?.classList.contains('has-fallback')) {
            const elapsedMs = Number((performance.now() - t0).toFixed(2));
            return {
              recovered: true,
              elapsedMs,
              hasWebgl: btn.classList.contains('has-webgl'),
              bgImage: getComputedStyle(mount).backgroundImage,
              remainingCanvases: mount.querySelectorAll('canvas').length,
            };
          }
          await new Promise(r => requestAnimationFrame(r));
        }
        return { recovered: false, elapsedMs: performance.now() - t0 };
      });

      assert.equal(recovery.recovered, true, `Profile C: .has-fallback did not activate within 500ms (${recovery.elapsedMs}ms)`);
      assert(recovery.elapsedMs <= 500, `Profile C: recovery took ${recovery.elapsedMs}ms (> 500ms)`);
      assert.equal(recovery.hasWebgl, false, 'Profile C: .has-webgl was not removed on context loss');
      assert(
        recovery.bgImage.includes('probo-hero-mobile.webp'),
        `Profile C: fallback background missing probo-hero-mobile.webp (${recovery.bgImage})`
      );
      assert.equal(recovery.remainingCanvases, 0, 'Profile C: stale WebGL canvas remained in DOM');
      assert.deepEqual(pageErrors, [], `Profile C unhandled errors: ${pageErrors.join('; ')}`);
      assert.deepEqual(consoleErrors, [], `Profile C console.error: ${consoleErrors.join('; ')}`);

      summary.profileC = {
        viewport: '390x844',
        recoveryMs: recovery.elapsedMs,
        remainingCanvases: recovery.remainingCanvases,
        unhandledErrors: pageErrors.length,
      };
      console.log(
        `[PASS] Profile C (Forced WebGL Context Loss 390x844): recovered to probo-hero-mobile.webp in ${recovery.elapsedMs}ms with 0 errors`
      );
      await context.close();
    }

    /* =========================================================================
       PROFILE D — JS-Disabled / Pre-Hydration SSR Paint Test (390x844, no JS)
       ========================================================================= */
    {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
        deviceScaleFactor: 2,
        javaScriptEnabled: false,
      });
      const page = await context.newPage();

      const requiredSelectorsByRoute = {
        '/': [
          '[data-hero]',
          'h1',
          '[data-eyebrow]',
          '[data-subhead]',
          '[data-primary-cta]',
          '#clients',
          '#services',
          '#work',
          '#faq',
          '#contact',
          'footer.pv-footer',
        ],
        '/about': ['h1', '.pv-about-team-band', '#clients', 'footer.pv-footer'],
        '/case-studies': ['h1', '#clients', 'footer.pv-footer'],
        '/services/custom-software-development': ['h1', '.pv-service-hero-photo', 'footer.pv-footer'],
      };

      const ssrAudits = {};
      for (const route of ROUTES) {
        await page.goto(`${ORIGIN}${route}`, { waitUntil: 'load', timeout: 25000 });
        const check = await page.evaluate(reqSelectors => {
          const missingOrHidden = [];
          for (const sel of reqSelectors) {
            const el = document.querySelector(sel);
            if (!el) {
              missingOrHidden.push(`${sel}:missing`);
              continue;
            }
            const cs = getComputedStyle(el);
            const rect = el.getBoundingClientRect();
            if (cs.opacity !== '1' || cs.visibility === 'hidden' || cs.display === 'none' || rect.height <= 0) {
              missingOrHidden.push(`${sel}:opacity=${cs.opacity},vis=${cs.visibility},h=${rect.height}`);
            }
          }
          const h1LinesHidden = [...document.querySelectorAll('[data-h1-line]')].filter(
            el => getComputedStyle(el).opacity !== '1'
          ).length;
          const hiddenSections = [...document.querySelectorAll('section, .pv-reveal')].filter(
            el => getComputedStyle(el).opacity !== '1' || getComputedStyle(el).visibility === 'hidden'
          ).length;
          const ssrClientLogos = [...document.querySelectorAll('#clients img.pv-client-logo')].map(img =>
            img.getAttribute('src')
          );
          return {
            missingOrHidden,
            h1LinesHidden,
            hiddenSections,
            ssrClientLogosCount: ssrClientLogos.length,
            allClientLogosRealSrc: ssrClientLogos.every(src => src && src.startsWith('/clients/')),
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
          };
        }, requiredSelectorsByRoute[route]);

        assert.deepEqual(
          check.missingOrHidden,
          [],
          `Profile D (${route} no-JS): hidden or missing required SSR elements: ${check.missingOrHidden.join('; ')}`
        );
        assert.equal(check.h1LinesHidden, 0, `Profile D (${route} no-JS): H1 lines hidden`);
        assert.equal(check.hiddenSections, 0, `Profile D (${route} no-JS): hidden <section> or .pv-reveal`);
        if (check.ssrClientLogosCount > 0) {
          assert.equal(check.allClientLogosRealSrc, true, `Profile D (${route} no-JS): client logos missing /clients/ src`);
        }
        assert(
          check.scrollWidth <= check.innerWidth,
          `Profile D (${route} no-JS): horizontal overflow (${check.scrollWidth} > ${check.innerWidth})`
        );
        ssrAudits[route] = check;
      }

      summary.profileD = {
        viewport: '390x844',
        javaScriptEnabled: false,
        routesVerified: ssrAudits,
      };
      console.log(
        `[PASS] Profile D (JS-Disabled SSR Paint 390x844): all 4 routes rendered at opacity='1' with 0 blank/hidden sections`
      );
      await context.close();
    }

    /* =========================================================================
       PROFILE E — 4GB RAM / 8-Core Infinix Android (HTTPS mem=4 & HTTP-LAN mem=undefined)
       ========================================================================= */
    {
      const infinixModes = [
        { key: 'httpsDeviceMemory4', deviceMemory: 4 },
        { key: 'httpLanNoDeviceMemory', deviceMemory: undefined },
      ];
      summary.profileE = {};

      for (const mode of infinixModes) {
        const context = await browser.newContext({
          viewport: { width: 393, height: 873 },
          isMobile: true,
          hasTouch: true,
          deviceScaleFactor: 2.75,
          userAgent:
            'Mozilla/5.0 (Linux; Android 13; Infinix X6831) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
        });
        await context.addInitScript(memVal => {
          Object.defineProperty(Navigator.prototype, 'deviceMemory', {
            get: () => memVal,
            configurable: true,
          });
          Object.defineProperty(Navigator.prototype, 'hardwareConcurrency', {
            get: () => 8,
            configurable: true,
          });
          window.__webglContextsCreated = 0;
          const origGetContext = HTMLCanvasElement.prototype.getContext;
          HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
            if (typeof type === 'string' && /webgl|experimental-webgl/i.test(type)) {
              window.__webglContextsCreated += 1;
            }
            return origGetContext.call(this, type, ...rest);
          };
        }, mode.deviceMemory);

        const page = await context.newPage();
        const pageErrors = [];
        const consoleErrors = [];
        const requestedUrls = [];
        page.on('pageerror', err => pageErrors.push(err.message));
        page.on('console', msg => {
          if (msg.type() === 'error') consoleErrors.push(msg.text());
        });
        page.on('request', req => requestedUrls.push(req.url()));

        const cdp = await context.newCDPSession(page);
        await cdp.send('Network.enable');
        await cdp.send('Performance.enable');
        await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 });
        await cdp.send('Network.emulateNetworkConditions', {
          offline: false,
          latency: 150,
          downloadThroughput: Math.floor((1.6 * 1024 * 1024) / 8),
          uploadThroughput: Math.floor((750 * 1024) / 8),
          connectionType: 'cellular4g',
        });

        await page.goto(`${ORIGIN}/`, { waitUntil: 'domcontentloaded', timeout: 45000 });

        // Probo MUST already be visible at domcontentloaded via pure CSS before full JS hydration!
        const earlyPaint = await page.evaluate(() => {
          const btn = document.querySelector('[data-probo-btn]');
          const mount = document.querySelector('[data-probo-mount]');
          const btnCs = btn ? getComputedStyle(btn) : null;
          const mountCs = mount ? getComputedStyle(mount) : null;
          return {
            btnOpacity: btnCs?.opacity ?? null,
            btnVisibility: btnCs?.visibility ?? null,
            mountOpacity: mountCs?.opacity ?? null,
            mountBg: mountCs?.backgroundImage ?? '',
            introPending: document.documentElement.classList.contains('js-intro-pending'),
            revealReady: document.documentElement.classList.contains('js-reveal-ready'),
          };
        });

        assert.equal(earlyPaint.btnOpacity, '1', `Profile E (${mode.key}): Probo button hidden at DCL`);
        assert.equal(earlyPaint.btnVisibility, 'visible', `Profile E (${mode.key}): Probo button visibility hidden at DCL`);
        assert.equal(earlyPaint.mountOpacity, '1', `Profile E (${mode.key}): Probo mount opacity !== 1 at DCL`);
        assert(
          earlyPaint.mountBg.includes('probo-hero-mobile.webp'),
          `Profile E (${mode.key}): missing CSS probo-hero-mobile.webp at DCL (${earlyPaint.mountBg})`
        );
        assert.equal(earlyPaint.introPending, false, `Profile E (${mode.key}): js-intro-pending delayed mobile Hero`);
        assert.equal(earlyPaint.revealReady, false, `Profile E (${mode.key}): js-reveal-ready delayed mobile sections`);

        await page.waitForSelector('.probo-button.has-fallback', { timeout: 15000 });

        // Without scrolling at all, every section must already be opacity === '1' (zero reveal delay)
        const instantSectionOpacities = await page.evaluate(() => {
          const out = {};
          for (const sel of ['[data-hero]', '#clients', '#services', '#work', '#faq', '#contact']) {
            const el = document.querySelector(sel);
            out[sel] = el ? getComputedStyle(el).opacity : null;
          }
          return out;
        });
        for (const [sel, op] of Object.entries(instantSectionOpacities)) {
          assert.equal(op, '1', `Profile E (${mode.key}): ${sel} delayed at opacity=${op} before scroll`);
        }

        await page.locator('[data-probo-btn]').tap();
        await page.waitForSelector('.probo-bubble.is-visible', { timeout: 5000 });
        assert.equal(await page.locator('[data-probo-bubble]').textContent(), "Hi, I'm Probo.");

        const webglCount = await page.evaluate(() => window.__webglContextsCreated || 0);
        assert.equal(webglCount, 0, `Profile E (${mode.key}): expected 0 WebGL contexts on 4GB Infinix`);

        const forbiddenDownloads = [];
        for (const url of requestedUrls) {
          for (const [chunkName, meta] of heavyChunks.entries()) {
            if (url.includes(chunkName)) {
              forbiddenDownloads.push(`${chunkName} (${meta.kinds.join('+')})`);
            }
          }
        }
        assert.deepEqual(
          forbiddenDownloads,
          [],
          `Profile E (${mode.key}): Three.js/GSAP downloaded on 4GB Infinix: ${forbiddenDownloads.join(', ')}`
        );
        assert.deepEqual(pageErrors, [], `Profile E (${mode.key}) pageerror: ${pageErrors.join('; ')}`);
        assert.deepEqual(consoleErrors, [], `Profile E (${mode.key}) console.error: ${consoleErrors.join('; ')}`);

        let shotPath = null;
        if (mode.key === 'httpsDeviceMemory4') {
          shotPath = path.join(RESULTS_DIR, 'infinix-4gb-393x873.png');
          await page.screenshot({ path: shotPath, fullPage: false });
        }

        summary.profileE[mode.key] = {
          viewport: '393x873',
          deviceMemory: mode.deviceMemory ?? 'undefined (HTTP LAN)',
          hardwareConcurrency: 8,
          webglContexts: webglCount,
          threeGsapRequests: forbiddenDownloads.length,
          earlyPaintProboVisible: true,
          zeroRevealDelay: true,
          screenshot: shotPath,
        };
        await context.close();
      }

      console.log(
        `[PASS] Profile E (4GB/8-Core Infinix Android 393x873, HTTPS mem=4 & HTTP-LAN mem=undefined): instant CSS Probo at DCL, 0 WebGL, 0 Three/GSAP, 0 reveal delay`
      );
    }

    const outJson = path.join(RESULTS_DIR, 'mobile-perf-torture.json');
    fs.writeFileSync(outJson, JSON.stringify(summary, null, 2));
    console.log(`All 5 low-end mobile torture profiles passed -> ${outJson}`);
  } finally {
    if (browser) {
      await browser.close().catch(() => {});
    }
    killServerTree(spawnedServer);
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
