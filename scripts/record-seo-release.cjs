// Record completed local verification without asserting deployment or ranking results.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const read = relative => JSON.parse(fs.readFileSync(path.join(root, relative), 'utf8'));
const manifest = read('SEO-SINGLE-LAUNCH-MANIFEST.json');
const crawl = read('.local-seo/release-crawl.json');
const contact = read('.local-seo/contact-check.json');
const contentInventory = read('SEO-CONTENT-INVENTORY.json');
const performance = read('.local-seo/lighthouse/summary.json');
const repeated = read('.local-seo/repeatability/summary.json');
const vps = read('.local-seo/vps-inspection.json');
const publicDeployment = read('.local-seo/public-deployment-check.json');
const restartDrill = read('.local-seo/restart-drill.json');
const active = manifest.pages.filter(p => p.release !== 'excluded-standalone');
if (crawl.errors.length || crawl.records.length !== active.length || !active.every(p => crawl.records.some(r => r.path === p.path && r.status === 200))) throw Error('A complete passing local crawl is required.');
if (performance.length !== 14 || performance.some(r => r.error || r.runtimeError)) throw Error('All fourteen template/device measurements must finish first.');
if (performance.some(r => ['accessibility','best-practices','seo'].some(k => r.scores[k] !== 100))) throw Error('Resolve the scored accessibility, best-practices or SEO deductions before recording a clean checkpoint.');
const buildId = fs.readFileSync(path.join(root, 'apps/website/.next/BUILD_ID'), 'utf8').trim();
if (crawl.buildId !== buildId || contact.buildId !== buildId) throw Error('Crawl and contact evidence must identify the current build.');
if (restartDrill.buildId !== buildId || !restartDrill.sharedDatabasePreserved || !restartDrill.retryReceiptPreserved) throw Error('Matching-build isolated directory-switch evidence is required.');
if (repeated.buildId !== buildId || repeated.samples.length !== 20 || repeated.groups.some(g => g.runs !== 5)) throw Error('Five matching-build cold samples per home/service/device group are required.');
if (repeated.samples.some(r => ['accessibility','best-practices','seo'].some(k => r.scores[k] !== 100))) throw Error('Resolve non-performance score deductions in repeated measurements.');
const missedBudgets = repeated.groups.filter(g => g.score.median < 90 || g.tbtMs.median > 200);
if (performance.some(r => r.buildId !== buildId)) throw Error('Performance reports must match the current candidate build.');
if (contentInventory.buildId !== buildId || contentInventory.guideCount !== 50) throw Error('Content inventory must match the current candidate.');
const files = [];
function addDirectory(dir) {
  for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const relative = `${dir}/${entry.name}`;
    if (relative === 'apps/website/public/uploads' || entry.name === '__pycache__') continue;
    if (entry.isSymbolicLink()) throw Error(`Do not fingerprint a runtime symlink: ${relative}`);
    if (entry.isDirectory()) addDirectory(relative);
    else files.push(relative);
  }
}
// Deliberately enumerate only application inputs, never neighbouring projects,
// private configuration or production data.
for (const dir of ['apps/website/app', 'components', 'content', 'lib', 'apps/website/public', 'clients', 'scripts', 'ops']) addDirectory(dir);
files.push('next.config.mjs', 'package.json', 'package-lock.json');
const hash = crypto.createHash('sha256');
for (const relative of files.sort()) { hash.update(relative); hash.update('\0'); hash.update(fs.readFileSync(path.join(root, relative))); }
const result = {
  recordedAt: new Date().toISOString(), buildId, sourceSha256: hash.digest('hex'), sourceFiles: files.length,
  deploymentPerformed: false, deploymentAuthorized: false, readyForDeployment: false,
  state: 'page-build-verified-local-release-held',
  inventory: manifest.expected,
  commandsPassed: ['npm run build', 'npm test', 'npm run test:seo', 'npm run check:seo-release', 'npm run check:contact-api', 'python scripts/check-sqlite-backup.py', 'node scripts/check-release-restart.cjs'],
  isolatedRestartDrill: restartDrill,
  crawl: { testedAt: crawl.testedAt, indexable: crawl.indexable, publicPages: crawl.publicPages, sitemap: crawl.sitemap, negativeRoutes: crawl.negativeRoutes, images: crawl.images, errors: crawl.errors },
  contact,
  contentObservations: { guides: contentInventory.guideCount, articleWords: contentInventory.articleWords, allHaveReferences: contentInventory.allHaveReferences, allHaveTechnicalContact: contentInventory.allHaveTechnicalContact, qualification: contentInventory.qualification },
  browserVerification: { widths: [320, 390, 1366], checks: ['live worker-rendered homepage robot and click response', 'narrow mobile layout without horizontal overflow', 'cold mobile contact anchor settles under the header', 'desktop process scene transition and contact stage handoff', 'outgoing scene snapshots retained; one shared live stage', 'contact field interaction without console errors', 'Wallet specialist maps to the mobile scene'], qualification: 'Representative desktop/mobile UI checks, plus prior tool/solution/guide checks. This is not exhaustive physical-device coverage, a six-emote sweep or a deterministic twelve-pose pixel comparison.' },
  performance: { conditions: 'Lighthouse 12.8.2, Chrome 158, local production preview; one sample per each of seven templates and two devices, supplemented by five sequential fresh-profile cold samples per home/service/device group. Simulated presets; lab values, not field Core Web Vitals.', belowPerformance90: performance.filter(p => p.scores.performance < 90).map(p => ({ template: p.name, device: p.device, score: p.scores.performance })), repeatability: repeated, missedBudgets, samples: performance },
  hostingInspection: { inspectedAt: vps.inspectedAt, readOnly: true, node: vps.node, application: vps.siteProcesses[0].name, directory: vps.siteProcesses[0].cwd, productionBuildId: vps.siteProcesses[0].buildId, productionSitemapUrls: vps.localUpstreamChecks.find(r=>r.path==='/sitemap.xml').urlCount, nginxValid: vps.nginx.configurationValid, publicChecks: publicDeployment, runbook: 'ops/VPS-RELEASE.md' },
  releaseHolds: [
    ...missedBudgets.map(g => `${g.name} ${g.device}: five-run performance median ${g.score.median}, median TBT ${Math.round(g.tbtMs.median)}ms; target 90 performance and <=200ms TBT.`),
    'Offscreen rendering uses the original rig/shaders and passed representative visual/interaction checks, but the existing twelve-pose deterministic pixel-comparison gate has not been rerun for this architecture.',
    'VPS permissions need hardening; inactive Linux build, production data backup, retained assets, actual rollback rehearsal and provider delivery remain release-window checks. The server was inspected read-only and has not been changed.'
  ],
  externalLaunchWork: ['Check production-only environment and persistent CRM path without fixtures; verify configured provider delivery.', 'Prepare Search Console ownership and submit the final sitemap after the authorized complete launch.', 'Run the complete manifest crawl against production and confirm staging restrictions are absent.'],
  qualifications: ['Six additional clients remain compilation entries with overview/stack; six standalone paths return 404.', 'Illustrative workflows and calculator inputs are labelled; they are not verified client outcomes or agency price quotes.', 'Organization authorship and named technical contacts do not assert independent human review.', 'An unconfirmed registered legal entity name is omitted; the established brand remains.', 'No Search Console traffic baseline or keyword-volume dataset was available; 10000 impressions/day remains an objective, not a forecast.'],
  evidenceFiles: ['.local-seo/release-crawl.json', '.local-seo/contact-check.json', '.local-seo/lighthouse/summary.json', 'SEO-CONTENT-INVENTORY.json']
};
for (const page of active) page.state = 'implemented-verified-local';
manifest.verification = { buildId, testedAt: crawl.testedAt, readyForDeployment: false, report: 'SEO-RELEASE-VERIFICATION.json' };
fs.writeFileSync(path.join(root, 'SEO-SINGLE-LAUNCH-MANIFEST.json'), JSON.stringify(manifest, null, 2) + '\n');
fs.writeFileSync(path.join(root, 'SEO-RELEASE-VERIFICATION.json'), JSON.stringify(result, null, 2) + '\n');
const row = name => {
  const m = performance.find(p => p.name === name && p.device === 'mobile');
  const d = performance.find(p => p.name === name && p.device === 'desktop');
  return `| ${name} | ${m.scores.performance} | ${d.scores.performance} | ${(m.lcpMs / 1000).toFixed(2)}s | ${Math.round(m.tbtMs)}ms |`;
};
const status = `# SEO build status — 1 December 2026

The complete amended page inventory is built locally. **Deployment is held and has not been performed.** The existing VPS still serves the older 21-URL sitemap. The 86-URL local candidate passes its route, conversion and regression checks; repeated performance, deterministic worker visual parity and production release-window gates are reported separately below.

## Inventory delivered

| Family | Indexable pages |
| --- | ---: |
| Core pages and hubs | 9 |
| Services | 10 |
| Solutions | 14 |
| Guides | 50 |
| Detailed case study | 1 |
| Working tools | 2 |
| Total | 86 |

Both legal pages are public and noindex, giving **88 public pages**. The implementation adds 54 indexable routes to the local starting inventory of 32; the older live deployment currently lists 21 sitemap URLs. Rise Up, Telal Al-Bidaya, Al Ghawali, Himalaya Security, Think On Trip and Opulique remain concise compilation entries with overview and delivered stack. Their six standalone case paths remain excluded and return 404.

## Implemented work

- Fourteen distinct operational solutions, two specialist services, thirty-four new guides, two hubs and two interactive calculators.
- Sixteen existing guides receive direct answers, primary sources, honest update dates and technical-contact attribution; eight original services receive specific fit, limits and acceptance content.
- Services, solutions, proof, guides and tools connect through server-rendered hubs, contextual links, desktop/mobile navigation, homepage discovery and the footer.
- Production canonicals, preferred-host redirect, publication controls, exact sitemap inventory, trusted modification dates, brand logo schema and public noindex policies.
- Both specialist service choices reach forms and CRM. Contact and chat cards reuse durable submission receipts for retries; failed storage returns a failure response. Calculator amounts are excluded from tool-use events.
- Case compilation overview/stack, contributor anchors, policy copy, narrowed unsupported claims, and omission of the unconfirmed legal entity name.

New guide examples are labelled illustrative designs. They are not claims that each design has been shipped or tested in a client system. Calculator examples are fictional inputs, not project quotes. Organization authorship and technical-contact links do not imply independent human review. No keyword volumes or traffic forecasts have been invented.

All fifty guides contain external primary references and a named technical contact. Article bodies range from ${contentInventory.articleWords.min} to ${contentInventory.articleWords.max} words, with a median of ${contentInventory.articleWords.median}; these counts exclude navigation and commercial sections. New guides are focused reference workflows. Length and reference counts are observations, not a ranking or quality score. The per-guide inventory is in SEO-CONTENT-INVENTORY.json.

## Verification

Phases 1–3 (inventory, shared foundation and page construction) are implemented. Phase 4 has passing build, crawl, formula and conversion checks, with performance still held. Phases 5–6 (production release and confirmation) have not run. There are no later page batches waiting to be written.

Candidate build: \`${buildId}\`. Application-input fingerprint: \`${result.sourceSha256}\` (${files.length} files; excludes secrets, data and neighbouring projects).

The production build, existing regression checks, calculator checks, durable contact-receipt checks, full release crawl and actual local contact API checks all pass. Crawl time: ${crawl.testedAt}.

The crawl checks all 88 public pages, exactly 86 sitemap URLs, ten negative routes and 46 referenced image paths. It checks status, H1, title, description, canonical, index/noindex, schema parsing, mapped internal destinations, incoming links, every family hub's server-rendered links and the www redirect preserving a deep path/query. No errors were reported.

The API check sends two concurrent retries through each enquiry source: four accepted responses create two unique leads. It confirms both specialist service mappings, attribution, changed-payload rejection (409) and invalid-input rejection (400). Storage and provider delivery are isolated from production.

Browser checks at 320px, 390px and desktop widths confirm the real worker-rendered hero, click response, narrow layout, cold contact anchor, process transitions, shared scene handoff, retained snapshots and contact field interaction without console errors. Earlier calculator and page-template checks remain representative. These checks do not establish coverage of every physical device, every emote or deterministic pixel identity.

## Performance results and remaining hold

| Template | Mobile performance | Desktop performance | Mobile LCP | Mobile TBT |
| --- | ---: | ---: | ---: | ---: |
${['home','service','solution','guide','case','wallet-tool','tco-tool'].map(row).join('\n')}

All fourteen samples score 100 for accessibility, best practices and SEO. Conditions: ${result.performance.conditions} LCP and TBT are lab values; these measurements do not establish field Core Web Vitals or INP. Samples below the 90 performance milestone: ${result.performance.belowPerformance90.map(p => `${p.template} ${p.device} (${p.score})`).join(', ') || 'none'}. Repeatability and startup responsiveness remain part of the held performance work; a single score is not a median or proof of a code regression.

The original synchronous WebGL extension setup now runs in OffscreenCanvas workers on supported browsers, using the same rig, geometry generator, textures, shaders and scene directives. Unsupported or failed worker initialization falls back to the main-thread renderer. Both hero and shared scene protocols have regression checks for acknowledgement, cancellation, failure recovery, handoff and stale snapshot disposal. Worker assets use content-hashed filenames. Fixed-size hero cards now use size containment to reduce layout propagation; offscreen sections skip rendering until needed. Long anchor jumps resolve skipped sizes first, and the initial mobile service preview reserves its delayed card space to prevent target drift. This preserves the live robot and existing interactions.

Five-run cold results (median, with performance range):

| Template/device | Performance median (range) | TBT median | LCP median |
| --- | ---: | ---: | ---: |
${repeated.groups.map(g => `| ${g.name} ${g.device} | ${g.score.median} (${g.score.min}–${g.score.max}) | ${Math.round(g.tbtMs.median)}ms | ${(g.lcpMs.median/1000).toFixed(2)}s |`).join('\n')}

Budget misses: ${missedBudgets.map(g=>`${g.name} ${g.device}`).join(', ') || 'none'}. Earlier single samples varied substantially; they must not substitute for these medians. Real-throttling diagnostic traces before the last containment changes also found layout and hydration work; they do not establish final field responsiveness. The deterministic twelve-pose comparison from the historical Chrome 157 report has not been repeated for this worker architecture. Do not use that older report as proof of this candidate's performance or pixel identity.

## VPS inspection and prepared release artifacts

Read-only Paramiko inspection at ${vps.inspectedAt}: PM2 \`${vps.siteProcesses[0].name}\` is online at \`${vps.siteProcesses[0].cwd}\`, using Node ${vps.node}, with startup persistence enabled and no recorded restarts. Nginx configuration validation passes and proxies to localhost:3007. Production build is \`${vps.siteProcesses[0].buildId}\`; its sitemap has 21 URLs, and sampled new candidate URLs return 404.

The live database is \`/var/www/projektsvision/data/crm.sqlite\` with WAL/SHM present; uploads are aliased from \`/var/www/projektsvision/public/uploads/\`. Both paths must survive release and rollback. The database and .env.local are mode 0666; .env is 0644. The application listens on all interfaces at port 3007; a direct external connection timed out from this computer. The replacement PM2 template binds to loopback.

The public HTTPS homepage and sitemap return 200 under normal certificate validation. HTTP redirects preserve path/query. The sampled www case-study URL serves 200 with an apex canonical; the candidate's preferred-host 308 redirect fixes this duplicate-host response. No production configuration was changed.

See \`ops/VPS-RELEASE.md\`, \`ops/ecosystem.config.js\`, \`ops/backup-crm.py\` and \`scripts/package-vps-release.py\`. The source packager includes root \`clients/\`, excludes secrets/data/uploads/dependencies/Windows build output, verifies archive integrity and emits SHA-256 hashes. The online-backup helper passed isolated open-WAL, integrity, continued-write and overwrite-refusal checks. No production backup, Linux candidate build, activation or rollback has run.

An isolated process-switch drill starts the same candidate from the workspace and then a separate copied application directory, using one disposable shared database. The enquiry and its retry receipt survive; the retry creates no duplicate lead, and the new service, sitemap and runtime logo route still return 200. This verifies directory-independent storage across a restart. It does not establish old-production-version compatibility or exercise Linux, PM2 or Nginx rollback.

## Local review and release boundary

Run \`npm run preview:seo-release\` to serve the production build at http://127.0.0.1:3100 using \`.local-seo/qa.sqlite\`, with AI, email and webhook delivery disabled. Use \`npm run check:seo-release\`, \`npm run check:contact-api\` and \`npm run measure:seo-release\` against that preview. \`npm test\` reads production output, so build before running it after source changes. Refresh the content inventory with \`node scripts/record-content-inventory.cjs\`, then run \`node scripts/record-seo-release.cjs\` only after all matching-build checks and fourteen measurements have completed.

No production configuration, persistent CRM records, neighbouring SEO intelligence project, hosting registration or deployment has been changed. The historical live audit remains evidence of the old production baseline; it does not describe this local candidate.

Before an authorized single launch: close the measured local holds, then follow the host-specific runbook for the inactive Linux build, restricted configuration, online backup, retained old/new hashed assets, production data paths, exact PM2 rollback and notification verification. Staging-only SITE_NOINDEX is evaluated while building the Next.js headers: build the production candidate with it unset, and prefer host access control for a remote preview of the same artifact. Never copy QA SQLite files or .env.local into a release package.

After the authorized complete launch: crawl the entire production manifest, verify preferred-host/HTTPS redirects and unrestricted production indexing, test the accepted lead path, submit the sitemap and record the launch timestamp. No deployment is authorized now. 10,000 daily impressions remains the growth objective; it is not guaranteed by the page count or local checks.

See [route manifest](<A:/ZEESHAN/projekts/SEO-SINGLE-LAUNCH-MANIFEST.json>), [verification data](<A:/ZEESHAN/projekts/SEO-RELEASE-VERIFICATION.json>) and [full specification](<A:/ZEESHAN/projekts/SEO-AUDIT-GROWTH-SPEC-2026-11-30.md>).
`;
fs.writeFileSync(path.join(root, 'SEO-BUILD-STATUS.md'), status);
console.log(JSON.stringify({ buildId, state: result.state, readyForDeployment: false, publicPages: active.length }));
