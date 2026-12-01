'use client';

/* Illustrative sample data — fictional architecture nodes, roadmap milestones and canvas screens, not a client result */

import './pv-mini-cards.css';
import './pv-hero-cards.css';

export function ArchitecturePreviewCard({ paused = false }) {
  return (
    <div
      className={`pv-mini-card pv-card-architecture${paused ? ' is-paused' : ''}`}
      data-paused={paused ? 'true' : 'false'}
      aria-hidden="true"
    >
      {/* Illustrative sample data — fictional architecture metrics and nodes, not a client result */}
      <header className="pv-mini-topbar">
        <div className="pv-mini-title-wrap">
          <span className="pv-mini-brand-dot" />
          <span className="pv-mini-title">Core platform architecture</span>
        </div>
        <div className="pv-mini-badges">
          <span className="pv-mini-pill pv-mini-pill--emerald">
            <span className="pv-mini-dot" />
            <span>99.98% uptime</span>
          </span>
          <span className="pv-mini-pill pv-mini-pill--neutral">Production</span>
        </div>
      </header>

      <div className="pv-arch-body">
        <div className="pv-mini-photo-strip">
          <div className="pv-mini-photo-left">
            <img
              src="/services/media/thumb-ops.webp"
              alt=""
              width={54}
              height={34}
              loading="lazy"
              decoding="async"
              className="pv-mini-thumb"
            />
            <div className="pv-mini-photo-copy">
              <span className="pv-mini-photo-title">Operations &amp; dispatch hub</span>
              <span className="pv-mini-photo-sub">Multi-tenant RBAC · 2-way ERP sync</span>
            </div>
          </div>
          <div className="pv-mini-avatar-stack">
            <img
              src="/services/media/avatar-marcus.webp"
              alt=""
              width={20}
              height={20}
              loading="lazy"
              decoding="async"
              className="pv-mini-avatar"
            />
            <img
              src="/services/media/avatar-nora.webp"
              alt=""
              width={20}
              height={20}
              loading="lazy"
              decoding="async"
              className="pv-mini-avatar"
            />
          </div>
        </div>

        <div className="pv-arch-stage">
          <svg
            className="pv-arch-wires"
            viewBox="0 0 420 160"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Base connector tracks */}
            <path
              className="pv-arch-wire-base"
              d="M 96 46 C 118 46, 118 80, 140 80 M 96 114 C 118 114, 118 80, 140 80 M 208 80 L 236 80 M 304 80 C 324 80, 324 46, 344 46 M 304 80 C 324 80, 324 114, 344 114"
            />
            {/* Animated data pulses */}
            <path
              className="pv-arch-wire-pulse"
              d="M 96 46 C 118 46, 118 80, 140 80 L 236 80 C 324 80, 324 46, 344 46"
            />
            <path
              className="pv-arch-wire-pulse pv-arch-wire-pulse--delayed"
              d="M 96 114 C 118 114, 118 80, 140 80 L 236 80 C 324 80, 324 114, 344 114"
            />
          </svg>

          <div className="pv-arch-grid">
            <div className="pv-arch-col">
              <div className="pv-arch-node">
                <div className="pv-arch-node-head">
                  <span className="pv-arch-node-tag">Edge UI</span>
                  <span className="pv-arch-node-dot" />
                </div>
                <div className="pv-arch-node-title">Client portal</div>
              </div>
              <div className="pv-arch-node">
                <div className="pv-arch-node-head">
                  <span className="pv-arch-node-tag">Back office</span>
                  <span className="pv-arch-node-dot" />
                </div>
                <div className="pv-arch-node-title">Internal ops UI</div>
              </div>
            </div>

            <div className="pv-arch-col">
              <div className="pv-arch-node pv-arch-node--core">
                <div className="pv-arch-node-head">
                  <span className="pv-arch-node-tag">RBAC · TLS</span>
                  <span className="pv-arch-node-dot pv-arch-node-dot--lavender" />
                </div>
                <div className="pv-arch-node-title">API gateway &amp; auth</div>
              </div>
            </div>

            <div className="pv-arch-col">
              <div className="pv-arch-node pv-arch-node--core">
                <div className="pv-arch-node-head">
                  <span className="pv-arch-node-tag">Queue · Workers</span>
                  <span className="pv-arch-node-dot pv-arch-node-dot--lavender" />
                </div>
                <div className="pv-arch-node-title">Workflow engine</div>
              </div>
            </div>

            <div className="pv-arch-col">
              <div className="pv-arch-node">
                <div className="pv-arch-node-head">
                  <span className="pv-arch-node-tag">2-way sync</span>
                  <span className="pv-arch-node-dot" />
                </div>
                <div className="pv-arch-node-title">ERP / Billing sync</div>
              </div>
              <div className="pv-arch-node">
                <div className="pv-arch-node-head">
                  <span className="pv-arch-node-tag">Primary DB</span>
                  <span className="pv-arch-node-dot" />
                </div>
                <div className="pv-arch-node-title">Postgres cluster</div>
              </div>
            </div>
          </div>
        </div>

        <div className="pv-arch-events">
          <div className="pv-arch-event">
            <span className="pv-arch-event-left">
              <span className="pv-arch-node-dot" />
              <span>Webhook verified · Order #4821 synced · 42ms</span>
            </span>
            <span className="pv-arch-event-status">200 OK</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const ROADMAP_MILESTONES = [
  { label: 'Scope & core flows', weeks: 'Wk 1–2', left: '0%', width: '32%', status: 'done' },
  { label: 'Auth & data model', weeks: 'Wk 2–3', left: '22%', width: '34%', status: 'done' },
  { label: 'Core product loop', weeks: 'Wk 3–5', left: '44%', width: '38%', status: 'active' },
  { label: 'Pilot release', weeks: 'Wk 5–6', left: '72%', width: '28%', status: 'active' },
];

const ROADMAP_CHECKS = [
  'Core user journey tested',
  'Stripe billing webhook live',
  'Production telemetry active',
  'Pilot onboarding ready',
];

export function RoadmapPreviewCard({ paused = false }) {
  return (
    <div
      className={`pv-mini-card pv-card-roadmap${paused ? ' is-paused' : ''}`}
      data-paused={paused ? 'true' : 'false'}
      aria-hidden="true"
    >
      {/* Illustrative sample data — fictional MVP milestones and checklist, not a client result */}
      <header className="pv-mini-topbar">
        <div className="pv-mini-title-wrap">
          <span className="pv-mini-brand-dot" />
          <span className="pv-mini-title">MVP launch tracker</span>
        </div>
        <div className="pv-mini-badges">
          <span className="pv-mini-pill pv-mini-pill--lavender">Scope locked · 6 weeks</span>
        </div>
      </header>

      <div className="pv-roadmap-body">
        <div className="pv-mini-photo-strip">
          <div className="pv-mini-photo-left">
            <img
              src="/services/media/thumb-mvp.webp"
              alt=""
              width={54}
              height={34}
              loading="lazy"
              decoding="async"
              className="pv-mini-thumb"
            />
            <div className="pv-mini-photo-copy">
              <span className="pv-mini-photo-title">Founder sprint &amp; pilot cohort</span>
              <span className="pv-mini-photo-sub">Core loop verified · Ready for first users</span>
            </div>
          </div>
          <div className="pv-mini-avatar-stack">
            <img
              src="/services/media/avatar-nora.webp"
              alt=""
              width={20}
              height={20}
              loading="lazy"
              decoding="async"
              className="pv-mini-avatar"
            />
            <img
              src="/services/media/avatar-marcus.webp"
              alt=""
              width={20}
              height={20}
              loading="lazy"
              decoding="async"
              className="pv-mini-avatar"
            />
            <img
              src="/services/media/avatar-elena.webp"
              alt=""
              width={20}
              height={20}
              loading="lazy"
              decoding="async"
              className="pv-mini-avatar"
            />
          </div>
        </div>

        <div className="pv-roadmap-timeline">
          <div className="pv-roadmap-scale">
            <span>Week 1</span>
            <span>Week 2</span>
            <span>Week 3</span>
            <span>Week 4</span>
            <span>Week 5</span>
            <span>Launch</span>
          </div>

          <div className="pv-roadmap-bars">
            {ROADMAP_MILESTONES.map(item => (
              <div key={item.label} className="pv-roadmap-row">
                <span className="pv-roadmap-label">{item.label}</span>
                <div className="pv-roadmap-track">
                  <span
                    className={`pv-roadmap-fill ${
                      item.status === 'done'
                        ? 'pv-roadmap-fill--done'
                        : 'pv-roadmap-fill--active'
                    }`}
                    style={{ left: item.left, width: item.width }}
                  />
                </div>
                <span className="pv-roadmap-wk">{item.weeks}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pv-roadmap-checklist">
          {ROADMAP_CHECKS.map(check => (
            <div key={check} className="pv-roadmap-check-item">
              <span className="pv-roadmap-check-icon">
                <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path
                    d="M2.2 6.2L4.8 8.8L9.8 3.2"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="pv-roadmap-check-text">{check}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const CANVAS_LAYERS = [
  { label: 'Button / Primary', active: true },
  { label: 'Input / Validated', active: false },
  { label: 'Modal / Sheet', active: false },
  { label: 'Card / Metric', active: false },
];

export function DesignCanvasPreviewCard({ paused = false }) {
  return (
    <div
      className={`pv-mini-card pv-card-canvas${paused ? ' is-paused' : ''}`}
      data-paused={paused ? 'true' : 'false'}
      aria-hidden="true"
    >
      {/* Illustrative sample data — fictional design canvas and multiplayer cursors, not a client result */}
      <header className="pv-mini-topbar">
        <div className="pv-mini-title-wrap">
          <span className="pv-mini-brand-dot" />
          <span className="pv-mini-title">Checkout flow · v2.4</span>
        </div>
        <div className="pv-mini-badges">
          <span className="pv-canvas-swatches">
            <span
              className="pv-canvas-swatch pv-canvas-swatch--dark"
              title="#050507"
            />
            <span
              className="pv-canvas-swatch pv-canvas-swatch--glow"
              title="#EFE6FF"
            />
            <span
              className="pv-canvas-swatch pv-canvas-swatch--halo"
              title="#B9A6FF"
            />
          </span>
          <span className="pv-mini-pill pv-mini-pill--neutral">100%</span>
        </div>
      </header>

      <div className="pv-canvas-workspace">
        <aside className="pv-canvas-rail">
          <div className="pv-canvas-rail-heading">Components</div>
          {CANVAS_LAYERS.map(layer => (
            <div
              key={layer.label}
              className={`pv-canvas-layer${layer.active ? ' pv-canvas-layer--active' : ''}`}
            >
              <span className="pv-canvas-layer-glyph" />
              <span>{layer.label}</span>
            </div>
          ))}
        </aside>

        <div className="pv-canvas-board">
          <svg
            className="pv-canvas-connector"
            viewBox="0 0 320 220"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 148 110 C 160 110, 160 110, 172 110"
              stroke="#B9A6FF"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              fill="none"
            />
            <circle cx="148" cy="110" r="3" fill="#EFE6FF" />
            <circle cx="172" cy="110" r="3" fill="#34D399" />
          </svg>

          <div className="pv-canvas-frame pv-canvas-frame--selected">
            <div className="pv-canvas-frame-label">01 · Plan selection</div>
            <img
              src="/services/media/thumb-studio.webp"
              alt=""
              width={120}
              height={62}
              loading="lazy"
              decoding="async"
              className="pv-canvas-shot"
            />
            <div className="pv-canvas-mock-card">
              <span className="pv-canvas-card-title">Studio Membership</span>
              <span className="pv-canvas-card-meta">Priority booking · Synced</span>
            </div>
            <div className="pv-canvas-mock-btn">Continue</div>
          </div>

          <div className="pv-canvas-frame">
            <div className="pv-canvas-frame-label">02 · Instant confirmation</div>
            <img
              src="/services/media/product-ad.webp"
              alt=""
              width={120}
              height={62}
              loading="lazy"
              decoding="async"
              className="pv-canvas-shot"
            />
            <div className="pv-canvas-mock-card">
              <span className="pv-canvas-card-title">Session Locked · 10:30</span>
              <span className="pv-canvas-card-meta">Wallet pass delivered</span>
            </div>
            <div className="pv-canvas-mock-btn pv-canvas-mock-btn--emerald">Confirmed</div>
          </div>

          {/* Multiplayer cursor 1: Maya · Design */}
          <div className="pv-canvas-cursor pv-canvas-cursor--design">
            <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M1.5 1.5L10.2 5.1L6.1 6.5L4.7 10.6L1.5 1.5Z"
                fill="#B9A6FF"
                stroke="#050507"
                strokeWidth="1"
              />
            </svg>
            <span className="pv-canvas-cursor-pill">Maya · Design</span>
          </div>

          {/* Multiplayer cursor 2: Dev handoff */}
          <div className="pv-canvas-cursor pv-canvas-cursor--dev">
            <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M1.5 1.5L10.2 5.1L6.1 6.5L4.7 10.6L1.5 1.5Z"
                fill="#34D399"
                stroke="#050507"
                strokeWidth="1"
              />
            </svg>
            <span className="pv-canvas-cursor-pill">Dev handoff</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const SEO_HEALTH_BADGES = [
  'JSON-LD Verified',
  'Core Web Vitals: Pass',
  'Canonical: Indexed',
];

export function SeoPreviewCard({ paused = false }) {
  return (
    <div
      className={`pv-mini-card pv-card-seo${paused ? ' is-paused' : ''}`}
      data-paused={paused ? 'true' : 'false'}
      aria-hidden="true"
    >
      {/* Illustrative sample data — fictional search inspector & SERP preview, not a client result */}
      <header className="pv-mini-topbar">
        <div className="pv-mini-title-wrap">
          <span className="pv-mini-brand-dot" />
          <span className="pv-mini-title">Search Discovery &amp; Technical SEO</span>
        </div>
        <div className="pv-mini-badges">
          <span className="pv-mini-pill pv-mini-pill--emerald">
            <span className="pv-mini-dot" />
            <span>Indexable</span>
          </span>
        </div>
      </header>

      <div className="pv-seo-body">
        <div className="pv-seo-query-bar">
          <div className="pv-seo-query-left">
            <svg
              className="pv-seo-search-icon"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="7"
                cy="7"
                r="4.75"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M10.6 10.6L14 14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <span className="pv-seo-query-text">
              &quot;custom workflow software &amp; automation&quot;
            </span>
          </div>
          <span className="pv-seo-intent-tag">Commercial intent</span>
        </div>

        <div className="pv-seo-health-row">
          {SEO_HEALTH_BADGES.map(badge => (
            <span key={badge} className="pv-seo-health-badge">
              <span className="pv-mini-dot" />
              <span>{badge}</span>
            </span>
          ))}
        </div>

        <div className="pv-seo-serp-card">
          <div className="pv-seo-serp-crumb">
            <span>projekts.vision › services › custom-software-development</span>
            <span className="pv-seo-serp-rank">Top organic result</span>
          </div>
          <div className="pv-seo-serp-split">
            <div className="pv-seo-serp-copy">
              <div className="pv-seo-serp-title">
                Custom Software &amp; AI Workflow Automation | Projekts Vision
              </div>
              <div className="pv-seo-serp-snippet">
                Architecture, internal portals, two-way API integrations and human-in-the-loop AI workflows built around how your team runs.
              </div>
            </div>
            <img
              src="/services/media/thumb-storefront.webp"
              alt=""
              width={72}
              height={58}
              loading="lazy"
              decoding="async"
              className="pv-seo-serp-thumb"
            />
          </div>
          <div className="pv-seo-serp-rich">
            <span className="pv-seo-serp-chip">Service Schema</span>
            <span className="pv-seo-serp-chip">FAQPage Rich Result</span>
            <span className="pv-seo-serp-chip">LCP 0.9s</span>
          </div>
        </div>

        <div className="pv-seo-signal-bar">
          <span>Crawl › Semantic HTML › Internal Links › Search Console</span>
          <span className="pv-seo-signal-pulse">
            <span className="pv-mini-dot" />
            <span>Organic visibility active</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export function CampaignLabPreviewCard({ paused = false }) {
  return (
    <div
      className={`pv-mini-card pv-card-campaign${paused ? ' is-paused' : ''}`}
      data-paused={paused ? 'true' : 'false'}
      aria-hidden="true"
    >
      {/* Illustrative sample data — fictional Google & Meta campaign structure, not a client result */}
      <header className="pv-mini-topbar">
        <div className="pv-mini-title-wrap">
          <span className="pv-mini-brand-dot" />
          <span className="pv-mini-title">Google Ads &amp; Meta Ads Campaign Lab</span>
        </div>
        <div className="pv-mini-badges">
          <span className="pv-mini-pill pv-mini-pill--lavender">Dual-channel</span>
          <span className="pv-mini-pill pv-mini-pill--emerald">
            <span className="pv-mini-dot" />
            <span>CAPI + GA4</span>
          </span>
        </div>
      </header>

      <div className="pv-campaign-body">
        <div className="pv-campaign-channels">
          <div className="pv-campaign-channel pv-campaign-channel--google">
            <div className="pv-campaign-ch-head">
              <span>Google Search · Intent Capture</span>
              <span className="pv-arch-node-dot pv-arch-node-dot--lavender" />
            </div>
            <span className="pv-campaign-ch-sub">Sponsored · Exact match</span>
            <div className="pv-campaign-ad-preview">
              <img
                src="/services/media/thumb-ops.webp"
                alt=""
                width={170}
                height={58}
                loading="lazy"
                decoding="async"
                className="pv-campaign-shot"
              />
              <div className="pv-campaign-ad-title">
                Custom Software &amp; MVP Development
              </div>
              <div className="pv-campaign-ad-copy">
                High-intent search queries matched to dedicated landing flows.
              </div>
            </div>
          </div>

          <div className="pv-campaign-channel pv-campaign-channel--meta">
            <div className="pv-campaign-ch-head">
              <span>Meta Ads · Visual Discovery</span>
              <span className="pv-arch-node-dot" />
            </div>
            <span className="pv-campaign-ch-sub pv-campaign-ch-sub--emerald">
              Instagram &amp; Facebook Creative
            </span>
            <div className="pv-campaign-ad-preview">
              <img
                src="/services/media/product-ad.webp"
                alt=""
                width={170}
                height={58}
                loading="lazy"
                decoding="async"
                className="pv-campaign-shot"
              />
              <div className="pv-campaign-ad-title">
                Product Reel &amp; Carousel Angles
              </div>
              <div className="pv-campaign-ad-copy">
                Studio creative variants &amp; retargeting sequences across feeds.
              </div>
            </div>
          </div>
        </div>

        <div className="pv-campaign-funnel">
          <div className="pv-campaign-route">
            <span className="pv-arch-node-dot pv-arch-node-dot--lavender" />
            <span>Landing Page</span>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2.5 6h7M6.5 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>Verified Lead Event</span>
          </div>
          <span className="pv-campaign-capi-pill">
            <span className="pv-mini-dot" />
            <span>GTM · Pixel · CAPI 200 OK</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default {
  ArchitecturePreviewCard,
  RoadmapPreviewCard,
  DesignCanvasPreviewCard,
  SeoPreviewCard,
  CampaignLabPreviewCard,
};
