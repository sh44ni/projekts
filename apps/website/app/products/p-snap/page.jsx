import Link from 'next/link';
import './psnap.css';
import Container from '../../../../../components/shared/Container';
import SubpageLayout from '../../../../../components/shared/SubpageLayout';
import { SITE } from '../../../../../content/site';
import { buildBreadcrumbSchema, buildMetadata } from '../../../../../lib/seo';

// TODO: Replace CHROME_WEB_STORE_URL and restore live anchor once CWS review approves.
const CHROME_WEB_STORE_URL =
  'https://chromewebstore.google.com/detail/p-snap/coming-soon-placeholder';
void CHROME_WEB_STORE_URL;
const REPO_URL = 'https://github.com/Projekts-Vision/psnap';
const RELEASES_URL = 'https://github.com/Projekts-Vision/psnap/releases/tag/v1.0.0';
const PRIVACY_PATH = '/products/p-snap/privacy';

const PRODUCT_TITLE = 'P-Snap — Free Local-First Visual Capture Studio for Chrome';
const PRODUCT_DESCRIPTION =
  'Free open-source local-first Chrome capture studio with auto-copy, Quick Preview annotations, non-destructive Studio editor, and Privacy Shield.';

export const metadata = buildMetadata({
  title: PRODUCT_TITLE,
  ogTitle: PRODUCT_TITLE,
  description: PRODUCT_DESCRIPTION,
  path: '/products/p-snap',
  image: '/products/p-snap/og-social-1200x630.png',
  published: true,
});

const CAPTURE_MODES = [
  {
    name: 'Visible viewport',
    badge: 'Alt+Shift+V',
    detail:
      'Native browser raster capture at actual zoom and device pixel ratio, triggered immediately or with a countdown timer.',
  },
  {
    name: 'Full page',
    badge: 'Alt+Shift+F',
    detail:
      'Scroll-and-stitch capture with sticky header handling, lazy-image settling, scroll restoration, cancellation, and tall-page tiling above 16,384 px.',
  },
  {
    name: 'Precision region',
    badge: 'Alt+Shift+Q',
    detail:
      'Shadow DOM selection overlay with 8 resize handles, aspect-ratio lock, numeric coordinates, pixel magnifier, guides, snapping, and 1 px / 10 px keyboard nudging.',
  },
  {
    name: 'Smart element',
    badge: 'DOM picker',
    detail:
      'Interactive hover picker with parent and child hierarchy stepping, automatic scroll-into-view, and clean region fallback on cross-origin frames.',
  },
  {
    name: 'Scrollable container',
    badge: 'Nested scroll',
    detail:
      'Captures overflowing vertical and horizontal containers such as tables, Kanban pipelines, dashboards, chats, and modals, then restores scroll position.',
  },
  {
    name: 'Custom viewport',
    badge: 'Opt-in CDP',
    detail:
      'Renders exact target CSS dimensions, orientation, and DPR via Chrome DevTools Protocol when enabled in Settings, with graceful non-CDP fallback.',
  },
  {
    name: 'Multiple regions',
    badge: 'Batch pass',
    detail:
      'Collect multiple regions from the same page in a single pass to export separately or arrange together on one Studio artboard.',
  },
  {
    name: 'Responsive orchestration',
    badge: '25 presets',
    detail:
      'Batch-captures across 25 built-in or custom device presets and opens every screen directly as an editable layer inside Studio.',
  },
];

const PERMISSIONS = [
  {
    name: 'activeTab',
    scope: 'Required',
    purpose: 'Read viewport metadata and capture pixels of the active tab.',
    when: 'Only after you click P-Snap or press a capture shortcut.',
  },
  {
    name: 'scripting',
    scope: 'Required',
    purpose:
      'Inject the Shadow DOM capture overlay, floating Quick Preview annotator, element picker, scroll helpers, and cleanup script.',
    when: 'Only during an active capture, Quick Preview, Privacy Shield scan, or Developer Lens inspection.',
  },
  {
    name: 'storage',
    scope: 'Required',
    purpose:
      'Store lightweight preferences (auto-copy, theme, storage budget) and recovery journal metadata in chrome.storage.local.',
    when: 'On settings read/write and service-worker recovery. Large image blobs stay in IndexedDB.',
  },
  {
    name: 'downloads',
    scope: 'Required',
    purpose:
      'Save exported PNG/JPEG/WebP images, annotated Quick Preview files, .psnap backup ZIPs, PDFs, and Markdown archives locally.',
    when: 'Only when you explicitly click Download or Export.',
  },
  {
    name: 'offscreen',
    scope: 'Required',
    purpose:
      'Run image stitching, encoding, thumbnailing, pixel diffing, clipboard fallback, and raster redaction outside the MV3 service worker.',
    when: 'Only while a capture, redaction, or export job is running.',
  },
  {
    name: 'clipboardWrite',
    scope: 'Required',
    purpose:
      'Auto-copy captures when enabled, or copy PNG images and Developer Lens CSS snippets to your system clipboard.',
    when: 'After capture when Auto-copy is on, or when you trigger Copy PNG / Copy CSS.',
  },
  {
    name: 'debugger',
    scope: 'Static MV3 (opt-in)',
    purpose:
      'Temporarily emulate exact custom viewport sizes, touch, and DPR for Custom Viewport and Responsive Showcase captures.',
    when: 'Never attached automatically. Attaches only when you enable CDP Viewport Emulation in Settings and run an emulation capture; detaches in finally.',
  },
];

const SHORTCUTS = [
  { keys: 'Alt+Shift+V', action: 'Capture visible viewport' },
  { keys: 'Alt+Shift+Q', action: 'Capture precision region' },
  { keys: 'Alt+Shift+F', action: 'Capture full scrolling page' },
  { keys: 'Alt+Shift+S', action: 'Open P-Snap Studio' },
];

const FAQS = [
  {
    question: 'Is P-Snap free and open source?',
    answer:
      'Yes. P-Snap v1.0.0 is free to use with no accounts, subscriptions, or forced watermarks, and its source code is published under the MIT License on GitHub.',
  },
  {
    question: 'Does P-Snap upload screenshots or collect telemetry?',
    answer:
      'No. P-Snap runs completely locally inside your Chromium browser profile. It contains zero analytics, zero advertising SDKs, zero telemetry, and makes zero automatic outbound network requests.',
  },
  {
    question: 'Why does P-Snap list the debugger permission in Manifest V3?',
    answer:
      'Chrome Manifest V3 prohibits placing debugger inside optional_permissions, so it must appear in static permissions. P-Snap never attaches the debugger automatically; it only attaches when you turn on Enable CDP Viewport Emulation in Settings and run a custom or responsive viewport capture, displays Chrome’s visible debugging infobar, and detaches in finally.',
  },
  {
    question: 'Does Privacy Shield automatically detect text inside images or video?',
    answer:
      'Not in v1.0.0. Local WASM OCR (such as tesseract.js) is intentionally excluded to keep the extension compact and fast. Privacy Shield performs deterministic local DOM and pattern scanning for emails, phone numbers, Luhn-valid payment cards, IP addresses, form fields, and custom regex rules. Always inspect captures and mask raster-baked text manually before sharing.',
  },
  {
    question: 'Is blur safe for hiding confidential data?',
    answer:
      'No. Visual blur and pixelation are convenience tools in Quick Preview and Studio, not secure redaction. Use opaque masks together with permanent pixel sanitization in Privacy Shield when removing sensitive data before export.',
  },
  {
    question: 'How do I back up or move my local P-Snap workspace?',
    answer:
      'Open P-Snap Library and export a .psnap ZIP workspace backup. Clearing extension storage or uninstalling P-Snap permanently deletes local IndexedDB projects, so export a backup before switching machines or removing the extension.',
  },
];

export default function PSnapProductPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'P-Snap', href: '/products/p-snap' },
  ];

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${SITE.url}/products/p-snap#software`,
    name: 'P-Snap',
    alternateName: 'P-Snap Visual Capture Studio',
    applicationCategory: 'BrowserApplication',
    applicationSubCategory: 'Screenshot and Visual Capture Studio',
    operatingSystem: 'Chrome, Chromium, Edge, Brave (Chromium 116+)',
    browserRequirements: 'Requires Chromium 116 or newer with Manifest V3 support',
    softwareVersion: '1.0.0',
    description: PRODUCT_DESCRIPTION,
    url: `${SITE.url}/products/p-snap`,
    downloadUrl: RELEASES_URL,
    installUrl: RELEASES_URL,
    codeRepository: REPO_URL,
    license: 'https://opensource.org/licenses/MIT',
    isAccessibleForFree: true,
    image: `${SITE.url}/products/p-snap/og-social-1200x630.png`,
    screenshot: [
      `${SITE.url}/products/p-snap/quick-preview-live.png`,
      `${SITE.url}/products/p-snap/studio-dark.png`,
      `${SITE.url}/products/p-snap/popup-dark.png`,
      `${SITE.url}/products/p-snap/privacy-shield-dark.png`,
      `${SITE.url}/products/p-snap/library-dark.png`,
      `${SITE.url}/products/p-snap/responsive-showcase-dark.png`,
    ],
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.name,
      url: `${SITE.url}/`,
    },
    author: {
      '@id': `${SITE.url}/#organization`,
    },
    featureList: [
      'Automatic clipboard copy and floating Quick Preview mini-annotator',
      '8 native Chromium capture modes including full page, precision region, smart element, and scrollable container',
      'Non-destructive Canvas2D Studio editor with vector device frames and 12 annotation tools',
      'Local Privacy Shield pattern detection with opaque masks and permanent pixel sanitization',
      'Local IndexedDB Library with 1-click Copy PNG, Brand Kits, Capture Recipes, and hardened .psnap ZIP backups',
    ],
  };

  return (
    <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={2}>
      <Container>
        <header className="ps-hero">
          <div className="ps-hero-header">
            <div className="ps-hero-lockup">
              <img
                src="/products/p-snap/p-snap-mark.svg"
                alt="P-Snap logo mark combining the isometric Projekts Vision P with viewfinder crop reticles"
                width={58}
                height={58}
                className="ps-brand-mark"
              />
              <h1 className="ps-hero-h1">P-Snap — Beyond screenshots</h1>
            </div>

            <p className="ps-hero-lead">
              A free, open-source, local-first visual capture studio for Chromium browsers. Snap
              any viewport, region, element, or full page with instant auto-copy to your clipboard,
              annotate on the spot in a floating Quick Preview, compose layered frames in Studio,
              and permanently redact sensitive details with Privacy Shield.
            </p>

            <div className="ps-hero-actions">
              <a
                className="btn-primary"
                href={RELEASES_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  className="ps-btn-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M12 3v12" />
                  <path d="m7 10 5 5 5-5" />
                  <path d="M5 20h14" />
                </svg>
                <span>Download v1.0.0 on GitHub</span>
              </a>

              {/* TODO: Replace CHROME_WEB_STORE_URL and restore live anchor once CWS review approves. */}
              <a className="btn-secondary" href="#ps-install-heading">
                <svg
                  className="ps-btn-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <circle cx="12" cy="12" r="9.5" />
                  <circle cx="12" cy="12" r="3.6" />
                  <path d="M12 8.4h8.2" />
                  <path d="M8.9 13.8 4.8 6.7" />
                  <path d="M15.1 13.8 11 20.9" />
                </svg>
                <span>Chrome Web Store (Review Pending)</span>
              </a>

              <a
                className="btn-secondary"
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  className="ps-btn-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
                </svg>
                <span>View Source on GitHub</span>
              </a>

              <Link className="btn-secondary" href={PRIVACY_PATH}>
                Privacy Policy
              </Link>
            </div>

            <ul className="ps-facts-bar" aria-label="Release summary">
              <li>
                <span className="ps-fact-dot ps-fact-dot--ok" aria-hidden="true" />
                <span>v1.0.0 · MIT License</span>
              </li>
              <li>
                <span className="ps-fact-dot" aria-hidden="true" />
                <span>Chrome Manifest V3 · Chromium 116+</span>
              </li>
              <li>
                <span className="ps-fact-dot" aria-hidden="true" />
                <span>Zero accounts · Zero telemetry · Zero cloud uploads</span>
              </li>
            </ul>
          </div>

          <figure className="ps-hero-stage">
            <img
              src="/products/p-snap/quick-preview-live.png"
              alt="P-Snap floating Quick Preview overlay in dark theme over the Northstar Ledger billing web app, showing Copied to clipboard status, highlight, rectangle, arrow, and blur tools"
              width={2560}
              height={1600}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="ps-hero-frame-img"
            />
            <figcaption className="ps-stage-caption">
              <span>
                <strong>Floating Quick Preview</strong> — Auto-copied to clipboard on capture, with
                live Draw, Rectangle, Arrow, Highlight, and Blur right over your active tab.
              </span>
              <span className="ps-stage-spec">Real 2× DPR Chromium capture</span>
            </figcaption>
          </figure>
        </header>

        <section className="ps-band" aria-labelledby="ps-gallery-heading">
          <div className="ps-band-head">
            <h2 id="ps-gallery-heading" className="ps-h2">
              Real interface gallery — captured straight from Chrome
            </h2>
            <p className="ps-band-lead">
              Every screen below is a 2× DPR capture taken directly from the built Manifest V3
              extension working on real production interfaces.
            </p>
          </div>

          <div className="ps-gallery-stack">
            <div className="ps-gallery-hero-row">
              <figure className="ps-shot-card">
                <div className="ps-shot-media">
                  <img
                    src="/products/p-snap/studio-dark.png"
                    alt="P-Snap Studio editor displaying the RiseUp 8-Step CRM Pipeline inside a browser frame with numbered step callouts, gradient backdrop, layer list, and Copy PNG button"
                    width={2560}
                    height={1600}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption className="ps-shot-caption">
                  <h3 className="ps-shot-title">Non-destructive Studio Editor</h3>
                  <p className="ps-shot-desc">
                    RiseUp 8-Step CRM Pipeline framed in Studio with browser chrome, numbered step
                    arrows, linear gradient backdrop, and 1-click Copy PNG on a pure Canvas2D
                    renderer.
                  </p>
                </figcaption>
              </figure>

              <figure className="ps-shot-card">
                <div className="ps-shot-media ps-shot-media--portrait">
                  <img
                    src="/products/p-snap/popup-dark.png"
                    alt="P-Snap extension popup in dark theme showing Auto-copy ON badge, six capture mode tiles with keyboard shortcuts, Capture Visible Viewport button, and recent capture thumbnails"
                    width={808}
                    height={1300}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption className="ps-shot-caption">
                  <h3 className="ps-shot-title">Active Quick Capture Popup</h3>
                  <p className="ps-shot-desc">
                    Auto-copy ON in the header, six capture tiles with live shortcut labels, and
                    recent captures ready for 1-click clipboard copy.
                  </p>
                </figcaption>
              </figure>
            </div>

            <div className="ps-gallery-pair">
              <figure className="ps-shot-card">
                <div className="ps-shot-media">
                  <img
                    src="/products/p-snap/privacy-shield-dark.png"
                    alt="P-Snap Privacy Shield drawer inside Studio masking three sensitive tax fields on the Telal VAT Tax Invoice with opaque redaction layers and a custom regex tester"
                    width={2560}
                    height={1600}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption className="ps-shot-caption">
                  <h3 className="ps-shot-title">Privacy Shield &amp; Opaque Redaction</h3>
                  <p className="ps-shot-desc">
                    Telal VAT Tax Invoice protected with opaque masks and permanent pixel-level
                    sanitization before export, plus a local custom regex tester.
                  </p>
                </figcaption>
              </figure>

              <figure className="ps-shot-card">
                <div className="ps-shot-media">
                  <img
                    src="/products/p-snap/responsive-showcase-dark.png"
                    alt="P-Snap Responsive Showcase drawer showing six editable multi-device layout templates and target viewport presets alongside the RiseUp web storefront"
                    width={2560}
                    height={1600}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption className="ps-shot-caption">
                  <h3 className="ps-shot-title">Responsive Showcase</h3>
                  <p className="ps-shot-desc">
                    Batch-capture real desktop, tablet, and mobile viewports and compose them across
                    six editable multi-device layout templates inside Studio.
                  </p>
                </figcaption>
              </figure>
            </div>

            <figure className="ps-shot-card">
              <div className="ps-shot-media">
                <img
                  src="/products/p-snap/library-dark.png"
                  alt="P-Snap Local Library showing six saved production captures with domain filters, tag chips, storage budget bar, Backup Workspace button, and 1-click Copy PNG actions"
                  width={2560}
                  height={1600}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="ps-shot-caption">
                <h3 className="ps-shot-title">Local IndexedDB Library &amp; .psnap Backups</h3>
                <p className="ps-shot-desc">
                  Six real production captures organized locally in IndexedDB via Dexie with domain
                  grouping, tag filtering, storage budget visibility, 1-click Copy PNG, and portable
                  .psnap ZIP workspace backups.
                </p>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="ps-band" aria-labelledby="ps-capabilities-heading">
          <div className="ps-band-head">
            <h2 id="ps-capabilities-heading" className="ps-h2">
              Quick Preview, 8 capture modes, and non-destructive Studio tools
            </h2>
            <p className="ps-band-lead">
              Built for two speeds: two-second clipboard handoffs directly on the tab, and full
              multi-layer compositions when a visual belongs in documentation, bug reports, or
              release notes.
            </p>
          </div>

          <div className="ps-quick-split">
            <div className="ps-quick-copy">
              <h3 className="ps-sub-h3">Auto-copy + Floating Quick Preview</h3>
              <p className="ps-prose">
                By default, every capture stays on your current tab, copies to your clipboard
                automatically, and opens a style-isolated Shadow DOM Quick Preview card. Toggle
                Auto-copy anytime in the Popup header or Settings.
              </p>
              <ul className="ps-tool-chips" aria-label="Quick Preview annotation tools">
                <li>Draw</li>
                <li>Rectangle</li>
                <li>Arrow</li>
                <li>Highlight</li>
                <li>Blur</li>
                <li>5 color swatches</li>
                <li>S / M / L stroke</li>
                <li>Ctrl+Z undo</li>
              </ul>
            </div>

            <ul className="ps-quick-actions-list" aria-label="Quick Preview instant actions">
              <li>
                <strong>Copy</strong>
                <span>Re-copies the flattened annotated PNG straight to your clipboard.</span>
              </li>
              <li>
                <strong>Download</strong>
                <span>Saves the full-resolution annotated PNG locally through Chrome downloads.</span>
              </li>
              <li>
                <strong>Open in Studio</strong>
                <span>
                  Promotes your capture and keeps every Quick Preview mark as an editable Studio
                  layer.
                </span>
              </li>
            </ul>
          </div>

          <div className="ps-subsection">
            <div className="ps-subsection-head">
              <h3 className="ps-sub-h3">8 Native Chromium Capture Modes</h3>
              <p className="ps-subsection-note">
                Pure strategy engine with guaranteed cleanup and scroll restoration.
              </p>
            </div>
            <div className="ps-modes-grid">
              {CAPTURE_MODES.map((mode) => (
                <article className="ps-mode-item" key={mode.name}>
                  <div className="ps-mode-head">
                    <h4 className="ps-mode-title">{mode.name}</h4>
                    <span className="ps-mode-tag">{mode.badge}</span>
                  </div>
                  <p className="ps-mode-desc">{mode.detail}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="ps-tools-columns">
            <article className="ps-tool-panel">
              <h3 className="ps-sub-h3">Studio Editor</h3>
              <p className="ps-prose">
                A versioned, non-destructive Canvas2D and OffscreenCanvas scene graph written in
                strict TypeScript with zero Fabric.js or Konva dependencies.
              </p>
              <ul className="ps-detail-list">
                <li>
                  <strong>Multi-layer scene graph:</strong> Compose image, text, shape, annotation,
                  frame, redaction, and group layers with undo/redo patches.
                </li>
                <li>
                  <strong>12 annotation tools:</strong> Freehand, line, straight and curved arrow,
                  rectangle, ellipse, label, highlight, numbered step, callout, magnifier, and
                  measurement.
                </li>
                <li>
                  <strong>Original vector frames &amp; backdrops:</strong> Generic browser, desktop,
                  tablet, and mobile SVG frames over solid colors, linear/radial gradients,
                  transparency, bundled textures, or local images.
                </li>
                <li>
                  <strong>Offline export formats:</strong> Lossless PNG (with alpha), JPEG, WebP,
                  1-click Copy PNG, editable <code className="ps-code-inline">.psnap</code> ZIP
                  bundles, and offline PDF.
                </li>
              </ul>
            </article>

            <article className="ps-tool-panel">
              <h3 className="ps-sub-h3">Signature Local Workflows</h3>
              <p className="ps-prose">
                Dedicated drawers inside Studio and Library that keep sensitive reviews, QA diffs,
                and repeatable documentation completely offline.
              </p>
              <ul className="ps-detail-list">
                <li>
                  <strong>Privacy Shield:</strong> Deterministic local DOM and pattern scanning for
                  emails, phone numbers, Luhn-checked payment cards, IPv4/IPv6 addresses, form
                  fields, and custom regex rules with permanent pixel-level sanitization.
                </li>
                <li>
                  <strong>Developer Lens:</strong> Inspects computed box dimensions, typography,
                  colors, WCAG contrast ratios, and copyable CSS snippets.
                </li>
                <li>
                  <strong>Before &amp; After:</strong> Compare builds side-by-side, with a split
                  slider, opacity overlay, or worker-computed pixel diff bounding box.
                </li>
                <li>
                  <strong>Brand Kits, Recipes &amp; Step Builder:</strong> Reusable local palettes
                  and filename rules with zero forced watermarks; declarative Zod-validated capture
                  recipes; and numbered guides exported as PNGs, combined sheets, PDF, or Markdown +{' '}
                  <code className="ps-code-inline">./assets/</code> ZIP.
                </li>
              </ul>
            </article>
          </div>

          <aside className="ps-scope-note" aria-label="v1.0.0 scope note">
            <strong>Honest v1.0.0 scope note:</strong> Local WASM OCR (such as{' '}
            <code className="ps-code-inline">tesseract.js</code>, ~15 MB) is intentionally deferred
            in v1.0.0 to keep the extension compact and responsive. Privacy Shield scans live DOM
            text and form inputs locally; text baked inside raster{' '}
            <code className="ps-code-inline">&lt;img&gt;</code>,{' '}
            <code className="ps-code-inline">&lt;canvas&gt;</code>, or video elements is not
            auto-detected and should be masked manually before sharing.
          </aside>
        </section>

        <section className="ps-band" aria-labelledby="ps-permissions-heading">
          <div className="ps-band-head">
            <h2 id="ps-permissions-heading" className="ps-h2">
              Seven Manifest V3 permissions — zero blanket host access
            </h2>
            <p className="ps-band-lead">
              P-Snap declares no <code className="ps-code-inline">&lt;all_urls&gt;</code> host
              permissions and runs zero background request interception. Automated build checks
              verify every permission against the manifest on every release.
            </p>
          </div>

          <div className="pv-prose-table-wrap">
            <table className="pv-comparison-table ps-perm-table">
              <thead>
                <tr>
                  <th scope="col">Permission</th>
                  <th scope="col">Scope</th>
                  <th scope="col">Purpose</th>
                  <th scope="col">When accessed</th>
                </tr>
              </thead>
              <tbody>
                {PERMISSIONS.map((perm) => (
                  <tr key={perm.name}>
                    <td>
                      <code className="ps-code-inline">{perm.name}</code>
                    </td>
                    <td>{perm.scope}</td>
                    <td>{perm.purpose}</td>
                    <td>{perm.when}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="ps-perm-footnote">
            Chrome Manifest V3 prohibits declaring{' '}
            <code className="ps-code-inline">debugger</code> inside{' '}
            <code className="ps-code-inline">optional_permissions</code>, so it is listed statically
            and gated at runtime behind the explicit{' '}
            <strong>Enable CDP Viewport Emulation</strong> toggle in Settings. Chrome always shows
            its native debugging infobar while attached, and P-Snap detaches in{' '}
            <code className="ps-code-inline">finally</code> with a graceful non-CDP fallback.
          </p>

          <div className="ps-perm-actions">
            <Link className="pv-inline-link" href={PRIVACY_PATH}>
              Read the complete P-Snap Privacy Policy
            </Link>
            <a
              className="pv-inline-link"
              href={`${REPO_URL}/blob/main/docs/permissions/permissions.md`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Inspect the Manifest V3 permissions reference on GitHub
            </a>
          </div>
        </section>

        <section className="ps-band" aria-labelledby="ps-install-heading">
          <div className="ps-band-head">
            <h2 id="ps-install-heading" className="ps-h2">
              Install v1.0.0 and capture from your keyboard
            </h2>
            <p className="ps-band-lead">
              Works on Chrome, Edge, Brave, and other Chromium 116+ browsers with zero sign-up.
            </p>
          </div>

          <div className="ps-install-grid">
            <article className="ps-tool-panel">
              <h3 className="ps-sub-h3">Install on Chrome Web Store or GitHub Releases</h3>

              <div className="ps-hero-actions">
                <a
                  className="btn-primary"
                  href={RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    className="ps-btn-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M12 3v12" />
                    <path d="m7 10 5 5 5-5" />
                    <path d="M5 20h14" />
                  </svg>
                  <span>Download v1.0.0 on GitHub</span>
                </a>
                {/* TODO: Replace CHROME_WEB_STORE_URL and restore live anchor once CWS review approves. */}
                <span
                  className="btn-secondary"
                  aria-disabled="true"
                  style={{ opacity: 0.65, cursor: 'default' }}
                >
                  <svg
                    className="ps-btn-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <circle cx="12" cy="12" r="9.5" />
                    <circle cx="12" cy="12" r="3.6" />
                    <path d="M12 8.4h8.2" />
                    <path d="M8.9 13.8 4.8 6.7" />
                    <path d="M15.1 13.8 11 20.9" />
                  </svg>
                  <span>Chrome Web Store (Review Pending)</span>
                </span>
              </div>

              <p className="ps-store-status">
                <strong>Chrome Web Store review pending:</strong> While Chrome Web Store review is
                in progress, use the manual steps below to install the verified v1.0.0 build with
                SHA-256 checksums from GitHub Releases.
              </p>

              <ol className="ps-install-steps">
                <li>
                  <span>
                    Download{' '}
                    <code className="ps-code-inline">p-snap-1.0.0-chrome.zip</code> and{' '}
                    <code className="ps-code-inline">SHA256SUMS.txt</code> from the{' '}
                    <a
                      className="pv-inline-link"
                      href={RELEASES_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      P-Snap GitHub Releases page
                    </a>
                    .
                  </span>
                </li>
                <li>
                  <span>
                    Verify the archive checksum against{' '}
                    <code className="ps-code-inline">SHA256SUMS.txt</code>, then unzip to a
                    permanent folder on your machine.
                  </span>
                </li>
                <li>
                  <span>
                    Open <code className="ps-code-inline">chrome://extensions</code> and enable{' '}
                    <strong>Developer mode</strong> in the top-right corner.
                  </span>
                </li>
                <li>
                  <span>
                    Click <strong>Load unpacked</strong> and select the extracted folder containing{' '}
                    <code className="ps-code-inline">manifest.json</code>.
                  </span>
                </li>
              </ol>
            </article>

            <article className="ps-tool-panel">
              <h3 className="ps-sub-h3">Default keyboard shortcuts</h3>
              <p className="ps-prose">
                Rebind any command anytime at{' '}
                <code className="ps-code-inline">chrome://extensions/shortcuts</code>.
              </p>
              <ul className="ps-shortcut-list">
                {SHORTCUTS.map((item) => (
                  <li className="ps-shortcut-row" key={item.keys}>
                    <span>{item.action}</span>
                    <kbd className="ps-kbd">{item.keys}</kbd>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="ps-band" aria-labelledby="ps-faq-heading">
          <div className="ps-band-head">
            <h2 id="ps-faq-heading" className="ps-h2">
              Frequently asked questions
            </h2>
          </div>

          <div className="ps-faq-list">
            {FAQS.map((faq) => (
              <details className="ps-faq-item pv-faq-details" key={faq.question}>
                <summary>
                  <span>{faq.question}</span>
                  <span className="pv-faq-plus" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="ps-faq-answer pv-faq-details-inner">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="ps-band ps-band--last" aria-labelledby="ps-closing-heading">
          <div className="ps-closing-panel">
            <div className="ps-closing-copy">
              <h2 id="ps-closing-heading" className="ps-sub-h3">
                Need a custom browser extension or owned software system?
              </h2>
              <p className="ps-prose">
                P-Snap is designed, engineered, and maintained by Projekts Vision under the MIT
                License. We build custom browser extensions, web apps, internal tools, and
                automation systems on fixed milestone quotes with weekly previews, automated
                verification checks, and full source code, repository, and account ownership handed
                over on final payment.
              </p>
            </div>
            <div className="ps-hero-actions">
              <Link className="btn-primary" href="/contact">
                Talk to Projekts Vision
              </Link>
              <a
                className="btn-secondary"
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore P-Snap on GitHub
              </a>
            </div>
          </div>
        </section>
      </Container>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbSchema(breadcrumbs)) }}
      />
    </SubpageLayout>
  );
}
