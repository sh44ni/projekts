import Link from 'next/link';
import '../psnap.css';
import Container from '../../../../../../components/shared/Container';
import SubpageLayout from '../../../../../../components/shared/SubpageLayout';
import { SITE } from '../../../../../../content/site';
import {
  buildBreadcrumbSchema,
  buildMetadata,
  buildWebPageSchema,
} from '../../../../../../lib/seo';

const REPO_URL = 'https://github.com/Projekts-Vision/psnap';
const SECURITY_ADVISORY_URL = 'https://github.com/Projekts-Vision/psnap/security/advisories/new';
const UPDATED_AT = '2026-12-23';

const PRIVACY_DESCRIPTION =
  'How the P-Snap Chrome extension handles local captures, seven Manifest V3 permissions, IndexedDB storage, Privacy Shield redaction, and data deletion.';

export const metadata = buildMetadata({
  title: 'P-Snap Privacy Policy',
  ogTitle: 'P-Snap Privacy Policy | Projekts Vision',
  description: PRIVACY_DESCRIPTION,
  path: '/products/p-snap/privacy',
  image: '/products/p-snap/privacy-shield-dark.png',
});

const TOC = [
  { id: 'zero-collection', label: 'Zero Collection, Zero Telemetry, Zero Accounts' },
  { id: 'permissions', label: 'Permissions & Why They Are Used' },
  { id: 'local-storage', label: 'Local Data Storage' },
  { id: 'privacy-shield', label: 'Redaction & Privacy Shield Limitations' },
  { id: 'logging-hygiene', label: 'Logging Hygiene' },
  { id: 'deleting-data', label: 'Deleting Data & Uninstall Behavior' },
  { id: 'product-pages', label: 'Local Product Site & Public Hub' },
  { id: 'contact', label: 'Contact' },
];

const PERMISSIONS = [
  {
    name: 'activeTab',
    required: 'Yes',
    purpose: 'Read viewport metadata and capture pixels of the currently active tab.',
    when: 'Only after you trigger a capture or inspection action.',
  },
  {
    name: 'scripting',
    required: 'Yes',
    purpose:
      'Inject the temporary capture overlay, floating Quick Preview mini-annotator, element picker, scroll helpers, and cleanup script.',
    when: 'Only during an active capture, Quick Preview, element pick, Privacy Shield DOM scan, or Developer Lens inspection.',
  },
  {
    name: 'storage',
    required: 'Yes',
    purpose:
      'Persist lightweight preferences (autoCopyToClipboard, preferredCaptureDestination), recent commands, and recovery journal metadata in chrome.storage.local.',
    when: 'On settings read/write and job recovery. Large image blobs are never placed in chrome.storage.local.',
  },
  {
    name: 'downloads',
    required: 'Yes',
    purpose:
      'Save exported images, annotated Quick Preview PNGs, .psnap backup ZIPs, PDFs, and Markdown + ./assets/ archives to your device.',
    when: 'Only when you click Export or Download.',
  },
  {
    name: 'offscreen',
    required: 'Yes',
    purpose:
      'Run image stitching, encoding, thumbnail generation, pixel diffing, clipboard copy fallback, and pixel redaction outside the service worker.',
    when: 'Only during active processing/export jobs.',
  },
  {
    name: 'clipboardWrite',
    required: 'Yes',
    purpose:
      'Automatically copy captures (when Auto-copy is enabled) or copy images and CSS snippets to your system clipboard.',
    when: 'Only after a capture when Auto-copy is toggled on, or when you explicitly trigger Copy.',
  },
  {
    name: 'debugger',
    required: 'Yes (Static MV3)*',
    purpose:
      'Attach Chrome DevTools Protocol temporarily to emulate exact custom viewports, touch, or DPR for Custom Viewport and Responsive Showcase captures. Chrome displays a visible debugging infobar while attached, and P-Snap detaches on completion, cancellation, or error.',
    when: 'Never attached automatically. Only attaches when you explicitly enable the in-app Enable CDP Viewport Emulation toggle and run an emulation capture. Core capture falls back gracefully if disabled or cancelled.',
  },
];

export default function PSnapPrivacyPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'P-Snap', href: '/products/p-snap' },
    { label: 'Privacy Policy', href: '/products/p-snap/privacy' },
  ];

  return (
    <SubpageLayout breadcrumbs={breadcrumbs}>
      <Container>
        <header className="ps-policy-header">
          <div className="ps-hero-lockup">
            <img
              src="/products/p-snap/p-snap-mark.svg"
              alt="P-Snap logo mark"
              width={44}
              height={44}
              className="ps-brand-mark"
            />
            <h1 className="pv-subpage-h1">P-Snap Privacy Policy</h1>
          </div>

          <p className="ps-hero-lead">
            P-Snap is built so your captures stay on your device. This policy accurately describes
            what the P-Snap Manifest V3 Chrome extension accesses, stores, exports, and deletes.
          </p>

          <ul className="ps-policy-meta" aria-label="Policy metadata">
            <li>
              <strong>Last updated:</strong> {UPDATED_AT}
            </li>
            <li>
              <strong>Publisher:</strong> {SITE.name}
            </li>
            <li>
              <strong>Architecture:</strong> Local-first Manifest V3 browser extension
            </li>
          </ul>
        </header>

        <div className="ps-policy-layout">
          <article className="ps-policy-body">
            <section id="zero-collection" className="ps-policy-section">
              <h2 className="pv-prose-h2">1. Zero Collection, Zero Telemetry, Zero Accounts</h2>
              <ul className="ps-policy-list">
                <li>
                  P-Snap requires <strong>no account</strong>, login, or subscription.
                </li>
                <li>
                  P-Snap contains <strong>no advertising SDKs</strong>,{' '}
                  <strong>no analytics</strong>, and <strong>no telemetry</strong>.
                </li>
                <li>
                  P-Snap makes <strong>zero automatic outbound network requests</strong> and{' '}
                  <strong>never uploads</strong> screenshots, page contents, URLs, page titles,
                  project files, brand kits, or recipes to Projekts Vision or any third party.
                </li>
                <li>
                  P-Snap loads <strong>no remotely hosted executable code</strong> and bundles its
                  fonts, icons, textures, and scripts locally.
                </li>
              </ul>
            </section>

            <section id="permissions" className="ps-policy-section">
              <h2 className="pv-prose-h2">2. Permissions &amp; Why They Are Used</h2>
              <div className="pv-prose-table-wrap">
                <table className="pv-comparison-table ps-perm-table">
                  <thead>
                    <tr>
                      <th scope="col">Permission</th>
                      <th scope="col">Required</th>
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
                        <td>{perm.required}</td>
                        <td>{perm.purpose}</td>
                        <td>{perm.when}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="pv-prose-p">
                *Chrome Manifest V3 prohibits declaring{' '}
                <code className="ps-code-inline">debugger</code> inside{' '}
                <code className="ps-code-inline">optional_permissions</code>; it must be listed in
                static <code className="ps-code-inline">permissions</code>. P-Snap never attaches{' '}
                <code className="ps-code-inline">debugger</code> to unrelated tabs or in the
                background, and detaches in <code className="ps-code-inline">finally</code>.
              </p>
              <p className="pv-prose-p">
                P-Snap does not request blanket{' '}
                <code className="ps-code-inline">&lt;all_urls&gt;</code> host permissions or
                background web-request interception.
              </p>
            </section>

            <section id="local-storage" className="ps-policy-section">
              <h2 className="pv-prose-h2">3. Local Data Storage</h2>
              <ul className="ps-policy-list">
                <li>
                  <strong>IndexedDB (via Dexie):</strong> Stores original captured image blobs,
                  async thumbnails, capture metadata (including source URL and title for grouping
                  and display), Studio projects, collections, presets, Brand Kits, Capture Recipes,
                  and job state records locally in your browser profile.
                </li>
                <li>
                  <strong>
                    <code className="ps-code-inline">chrome.storage.local</code>:
                  </strong>{' '}
                  Stores small user settings and UI preferences.
                </li>
                <li>
                  <strong>No cloud sync:</strong> Data does not automatically sync between devices
                  or browsers.
                </li>
              </ul>
            </section>

            <section id="privacy-shield" className="ps-policy-section">
              <h2 className="pv-prose-h2">4. Redaction &amp; Privacy Shield Limitations</h2>
              <ul className="ps-policy-list">
                <li>
                  Privacy Shield performs deterministic local DOM inspection for common patterns
                  (email addresses, phone numbers, Luhn-valid payment card patterns, IPv4/IPv6
                  addresses, selected form fields, and user-defined patterns).
                </li>
                <li>
                  Automated detection <strong>cannot guarantee completeness</strong>. Always review
                  detected regions and manually mask anything missed before sharing.
                </li>
                <li>
                  <strong>Visual blur and pixelation are not secure redaction.</strong> Use opaque
                  masks and <strong>permanent sanitization</strong> when removing sensitive data.
                </li>
                <li>
                  Permanent sanitization creates a new flattened raster with original sensitive
                  pixels removed. Sanitized bundles, thumbnails, and previews exclude the sensitive
                  original when exporting sanitized output.
                </li>
                <li>
                  Because P-Snap v1.0 does not bundle OCR, text baked purely into raster images (
                  <code className="ps-code-inline">&lt;img&gt;</code>,{' '}
                  <code className="ps-code-inline">&lt;canvas&gt;</code>, video frames) is{' '}
                  <strong>not</strong> automatically detected by DOM scanning.
                </li>
              </ul>
            </section>

            <section id="logging-hygiene" className="ps-policy-section">
              <h2 className="pv-prose-h2">5. Logging Hygiene</h2>
              <p className="pv-prose-p">
                Internal diagnostic logging uses a redacting logger that strips raw image bytes,
                page text content, and URL query parameters or tokens before emitting console
                messages.
              </p>
            </section>

            <section id="deleting-data" className="ps-policy-section">
              <h2 className="pv-prose-h2">6. Deleting Data &amp; Uninstall Behavior</h2>
              <ul className="ps-policy-list">
                <li>
                  You can delete individual captures, projects, Brand Kits, presets, or recipes
                  inside the Library and Settings views. Safe garbage collection removes
                  unreferenced temporary artifacts and regenerable caches without silently deleting
                  saved projects.
                </li>
                <li>
                  <strong>
                    Clearing browser or extension storage or uninstalling P-Snap permanently deletes
                    all local IndexedDB projects and preferences.
                  </strong>{' '}
                  Export <code className="ps-code-inline">.psnap</code> backup archives before
                  uninstalling or switching devices.
                </li>
              </ul>
            </section>

            <section id="product-pages" className="ps-policy-section">
              <h2 className="pv-prose-h2">7. Local Product Site &amp; Public Hub</h2>
              <p className="pv-prose-p">
                The self-contained P-Snap documentation site bundled inside the open-source
                repository (<code className="ps-code-inline">PSNAP/site/</code>) loads self-hosted
                fonts and local assets only, with zero tracking cookies, zero third-party analytics
                scripts, and zero external CDN requests.
              </p>
              <p className="pv-prose-p">
                If you visit other pages on projektsvision.com or submit a project inquiry form on
                our company website, that website activity is governed separately by the{' '}
                <Link className="pv-inline-link" href="/privacy">
                  Projekts Vision website privacy notice
                </Link>
                . Installing or running the P-Snap extension never sends data to projektsvision.com.
              </p>
            </section>

            <section id="contact" className="ps-policy-section">
              <h2 className="pv-prose-h2">8. Contact</h2>
              <p className="pv-prose-p">
                For privacy questions, policy updates, or security reports regarding P-Snap:
              </p>
              <ul className="ps-policy-list">
                <li>
                  <strong>Repository &amp; Issues:</strong>{' '}
                  <a
                    className="pv-inline-link"
                    href={REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    github.com/Projekts-Vision/psnap
                  </a>
                </li>
                <li>
                  <strong>Private Security Advisories:</strong>{' '}
                  <a
                    className="pv-inline-link"
                    href={SECURITY_ADVISORY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    github.com/Projekts-Vision/psnap/security/advisories/new
                  </a>
                </li>
                <li>
                  <strong>Publisher Email:</strong>{' '}
                  <a className="pv-inline-link" href={`mailto:${SITE.email}`}>
                    {SITE.email}
                  </a>
                </li>
              </ul>
              <div className="ps-perm-actions">
                <Link className="btn-secondary" href="/products/p-snap">
                  Back to P-Snap overview
                </Link>
                <a
                  className="pv-inline-link"
                  href={`${REPO_URL}/blob/main/PRIVACY.md`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View PRIVACY.md in the source repository
                </a>
              </div>
            </section>
          </article>

          <aside className="pv-blog-aside">
            <nav className="pv-blog-toc ps-policy-toc" aria-label="Privacy policy contents">
              <p className="ps-policy-toc-title">On this page</p>
              <ol>
                {TOC.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>{item.label}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
        </div>
      </Container>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbSchema(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildWebPageSchema({
              title: 'P-Snap Privacy Policy',
              description: PRIVACY_DESCRIPTION,
              path: '/products/p-snap/privacy',
              updatedAt: UPDATED_AT,
            })
          ),
        }}
      />
    </SubpageLayout>
  );
}
