'use client';

import { useState } from 'react';

const WIZARD_STAGES = [
  { id: 1, shortLabel: 'Scope & Retainer', title: 'Sections 01–05: Scope & 50% Retainer', detail: 'Scoped /sign/[token] link loads EN or ES template (GGS-SVC-001/002 or 001ES/002ES) with 50% retainer and due dates.' },
  { id: 3, shortLabel: 'Allergy & Photo', title: 'Sections 11–15: Timeline & Disclosures', detail: 'Captures allergy/skin disclosures and photo-release choice inline alongside timeline and prep acknowledgments.' },
  { id: 6, shortLabel: '23 Initials', title: 'Sections 26–29: 31 Clauses & 23 Initials', detail: '29 granular mobile steps span all 31 clauses and verify 23 tap-to-initial checkpoints before signing.' },
  { id: 7, shortLabel: 'Sign & Finalize', title: 'Sections 30–31: E-Sign & Counter-Sign', detail: 'Client signs via /api/contracts/sign/[token]/*; studio countersigns via /api/admin/contracts/[id]/finalize to MinIO PDF.' },
];

const AI_CONCIERGE_MODES = [
  {
    id: 'vision',
    label: 'Vision Inspo (<=4 Photos)',
    summary: 'Clients upload up to 4 nail, hair, or glam inspo photos inside the Kitty 2.0 drawer. Multimodal analysis maps style complexity to studio or event service tiers before booking.',
    bullets: [
      'Validates uploads via /api/upload, streams frames via /api/images/[...path], and passes up to 4 photos into context.',
      'Pairs inspo analysis with interactive slot chips so guests pick open windows with one tap.',
    ],
  },
  {
    id: 'tools',
    label: '10 Live Calendar Tools',
    summary: 'Kitty runs 10 live database and calendar tools in /api/chat—reading service pricing, checking 15-minute slots, creating bookings, and saving discovery attribution.',
    bullets: [
      'Executes get_services, check_availability, create_booking, and save_booking_discovery_source against PostgreSQL.',
      'Strips structured [emote:*] directives server-side and drives animated avatar state transitions cleanly.',
    ],
  },
  {
    id: 'takeover',
    label: 'CRM Human Takeover',
    summary: 'For custom bridal quotes or complex requests, Kitty triggers transfer_to_human so salon staff step straight into the live thread in /admin/chats with full message history preserved.',
    bullets: [
      'Flips ChatConversation.isTakenOver, takenOverBy, and transferReason atomically without spawning a second ticket.',
      'Admin CRM separates active takeovers from AI-handled threads and allows instant Release to Kitty.',
    ],
  },
  {
    id: 'quiz',
    label: '3-Step Quote & Funnel',
    summary: 'Bridal, quinceanera, and Marine Corps Ball guests convert via a 3-step Custom Pricing Proposal modal paired with cookieless PageView UTM telemetry.',
    bullets: [
      'Captures event type, guest count, on-location venue vs. in-studio preference, and budget range in three taps.',
      'Streams UTM source, referrer host, device mix, and session duration into /admin Executive Telemetry.',
    ],
  },
];

function GlitzShowcases() {
  const [stamps, setStamps] = useState(4);
  const [justStampedSlot, setJustStampedSlot] = useState(null);
  const [walletTab, setWalletTab] = useState('pipeline');
  const [contractLang, setContractLang] = useState('en');
  const [wizardStep, setWizardStep] = useState(0);
  const [aiMode, setAiMode] = useState('vision');
  const activeAiMode = AI_CONCIERGE_MODES.find((m) => m.id === aiMode) || AI_CONCIERGE_MODES[0];

  const isRewardUnlocked = stamps > 0 && stamps % 10 === 0;
  const displaySlots = stamps % 10 === 0 && stamps > 0 ? 10 : stamps % 10;

  const advanceStamp = () => {
    setStamps((prev) => {
      const next = prev >= 10 ? 1 : prev + 1;
      setJustStampedSlot(next - 1);
      return next;
    });
  };

  return (
    <div className="pv-stack-2xl">
      {/* Panel 1: Apple & Google Wallet Automated Loyalty Pipeline */}
      <section className="pv-cs-showcase-panel" aria-labelledby="glitz-wallet-showcase-title">
        <div className="pv-banner-row pv-banner-row--gap12">
          <div>
            <span className="pv-work-bp-kicker pv-kicker-mb-4">
              Interactive system preview · PassKit + Google Wallet RS256
            </span>
            <h3 id="glitz-wallet-showcase-title" className="pv-card-h pv-card-h--2xl">
              Automated completion stamps &amp; native wallet push
            </h3>
          </div>
          <button type="button" className="btn-secondary" onClick={advanceStamp}>
            {displaySlots === 10 ? 'Reset stamp card' : 'Simulate Completed Booking (+1)'}
          </button>
        </div>

        <div className="pv-cs-tab-row" role="tablist" aria-label="Loyalty system views">
          {[
            { id: 'pipeline', label: 'Automation Flow' },
            { id: 'apple', label: 'Apple Wallet (.pkpass)' },
            { id: 'google', label: 'Google Wallet (OAuth2)' },
            { id: 'before-after', label: 'Replaced Third-Party App' },
          ].map((tab) => (
            <button
              key={tab.id}
              id={`wallet-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={walletTab === tab.id}
              aria-controls="wallet-tab-panel"
              className={`pv-cs-tab-btn${walletTab === tab.id ? ' is-active' : ''}`}
              onClick={() => setWalletTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="pv-two-col-cards">
          <div className={`pv-cs-wallet-mockup${isRewardUnlocked ? ' is-reward-unlocked' : ''}`}>
            <div className="pv-cs-wallet-head">
              <div className="pv-cs-wallet-brand">
                <span aria-hidden="true" className="pv-cs-wallet-badge">
                  ★
                </span>
                <div>
                  <strong className="pv-cs-wallet-title">
                    Glitz &amp; Glamour Studio Pass
                  </strong>
                  <span className="pv-cs-wallet-sub">
                    Loyalty Member · Synced across Wallet &amp; Expo App
                  </span>
                </div>
              </div>
              <span className={`pv-cs-wallet-count${isRewardUnlocked ? ' is-unlocked' : ''}`}>
                {displaySlots} / 10 stamps
              </span>
            </div>

            <div className="pv-cs-stamps-grid" aria-label={`Loyalty stamps ${displaySlots} of 10`}>
              {Array.from({ length: 10 }, (_, idx) => {
                const filled = idx < displaySlots;
                const isJustStamped = filled && idx === justStampedSlot;
                return (
                  <div
                    key={idx}
                    className={`pv-cs-stamp-slot${filled ? ' is-filled' : ''}${isJustStamped ? ' is-just-stamped' : ''}`}
                  >
                    {filled ? '✓' : idx + 1}
                  </div>
                );
              })}
            </div>

            <div className="pv-cs-wallet-foot">
              <span>
                {isRewardUnlocked
                  ? '10/10 milestone reached — reward eligible on next visit'
                  : `${10 - displaySlots} completed visit${10 - displaySlots === 1 ? '' : 's'} to 10th-visit reward`}
              </span>
              <span className="pv-cs-wallet-cycle">% 10 cycle</span>
            </div>
          </div>

          <div
            id="wallet-tab-panel"
            role="tabpanel"
            aria-labelledby={`wallet-tab-${walletTab}`}
            className="pv-surface-box pv-stack-start"
          >
            <div className="pv-cs-panel-enter pv-stack-md pv-stack-start">
              <div hidden={walletTab !== 'pipeline'} className={walletTab === 'pipeline' ? 'pv-stack-md' : undefined}>
                <span className="pv-work-bp-kicker">Server-side completion trigger</span>
                <p className="pv-card-p pv-card-p--text pv-card-p--sm">
                  When staff mark an appointment completed (PATCH /api/admin/bookings), idempotent guard stampAwarded credits PostgreSQL and fans out silent updates across Apple Wallet, Google Wallet, web /card, and mobile.
                </p>
                <div className="pv-work-tags">
                  <span className="pv-work-tag">stampAwarded idempotency</span>
                  <span className="pv-work-tag">Zero counter QR scanning</span>
                </div>
              </div>
              <div hidden={walletTab !== 'apple'} className={walletTab === 'apple' ? 'pv-stack-md' : undefined}>
                <span className="pv-work-bp-kicker">Apple PassKit Web Service</span>
                <p className="pv-card-p pv-card-p--text pv-card-p--sm">
                  Generates cryptographically signed .pkpass packages via passkit-generator, exposes full v1/devices/.../passes registration endpoints, and pushes silent HTTP/2 APNs invalidations via @parse/node-apn.
                </p>
                <div className="pv-work-tags">
                  <span className="pv-work-tag">.pkpass bundle</span>
                  <span className="pv-work-tag">APNs lock-screen refresh</span>
                </div>
              </div>
              <div hidden={walletTab !== 'google'} className={walletTab === 'google' ? 'pv-stack-md' : undefined}>
                <span className="pv-work-bp-kicker">Google Wallet REST &amp; Save JWT</span>
                <p className="pv-card-p pv-card-p--text pv-card-p--sm">
                  Signs RS256 OAuth2 tokens using jose to call walletobjects PATCH endpoints whenever a booking completes, referral GLAM-XXXXXX activates, or staff issue manual studio adjustments.
                </p>
                <div className="pv-work-tags">
                  <span className="pv-work-tag">RS256 Save JWT</span>
                  <span className="pv-work-tag">Live balance PATCH</span>
                </div>
              </div>
              <div hidden={walletTab !== 'before-after'} className={walletTab === 'before-after' ? 'pv-stack-md' : undefined}>
                <span className="pv-work-bp-kicker">Why we replaced the paid SaaS tool</span>
                <p className="pv-card-p pv-card-p--text pv-card-p--sm">
                  Before: monthly SaaS fees plus manual desk QR scans at checkout. After: first-party loyalty state in PostgreSQL—zero SaaS fees and zero missed stamps.
                </p>
                <div className="pv-work-tags">
                  <span className="pv-work-tag">No recurring SaaS vendor</span>
                  <span className="pv-work-tag">Automatic stamp on completion</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Panel 2: 7-Stage (29-Step) Bilingual Contract Signing Wizard */}
      <section className="pv-cs-showcase-panel" aria-labelledby="glitz-contract-showcase-title">
        <div className="pv-banner-row pv-banner-row--gap12">
          <div>
            <span className="pv-work-bp-kicker pv-kicker-mb-4">
              Legal &amp; operational workflow · 4 templates · 31 clauses · 23 initials
            </span>
            <h3 id="glitz-contract-showcase-title" className="pv-card-h pv-card-h--2xl">
              7-Stage (29-Step) Bilingual Contract Signing Wizard
            </h3>
          </div>
          <div className="pv-cs-tab-row" role="group" aria-label="Contract template language">
            <button
              type="button"
              className={`pv-cs-tab-btn${contractLang === 'en' ? ' is-active' : ''}`}
              onClick={() => setContractLang('en')}
            >
              English (GGS-SVC-001/002)
            </button>
            <button
              type="button"
              className={`pv-cs-tab-btn${contractLang === 'es' ? ' is-active' : ''}`}
              onClick={() => setContractLang('es')}
            >
              Español (GGS-SVC-001ES/002ES)
            </button>
          </div>
        </div>

        <p hidden={contractLang !== 'en'} className="pv-cs-panel-enter pv-card-p pv-card-p--sm">
          Bridal and event clients complete a 7-stage section-group review (29 granular mobile steps) across 31 clauses and 23 tap-to-initial checkpoints. Client signatures submit via /api/contracts/sign/[token]/* and studio countersignature finalizes via /api/admin/contracts/[id]/finalize.
        </p>
        <p hidden={contractLang !== 'es'} className="pv-cs-panel-enter pv-card-p pv-card-p--sm">
          En español (001ES y 002ES): revisión en 7 etapas (29 pasos móviles), 31 cláusulas, 23 iniciales interactivas, anticipo del 50% y archivo PDF en MinIO.
        </p>

        <div className="pv-cs-tab-row" role="tablist" aria-label="Contract wizard stages">
          {WIZARD_STAGES.map((stage, idx) => (
            <button
              key={stage.id}
              id={`wizard-tab-${stage.id}`}
              type="button"
              role="tab"
              aria-selected={wizardStep === idx}
              aria-controls="wizard-tab-panel"
              className={`pv-cs-tab-btn${wizardStep === idx ? ' is-active' : ''}`}
              onClick={() => setWizardStep(idx)}
            >
              Stage 0{stage.id}: {stage.shortLabel}
            </button>
          ))}
        </div>

        <div
          id="wizard-tab-panel"
          role="tabpanel"
          aria-labelledby={`wizard-tab-${WIZARD_STAGES[wizardStep].id}`}
          className="pv-surface-box"
        >
          {WIZARD_STAGES.map((stage, idx) => (
            <div
              key={stage.id}
              hidden={wizardStep !== idx}
              className={wizardStep === idx ? 'pv-cs-panel-enter pv-stack-sm' : 'pv-cs-panel-enter'}
            >
              <span className="pv-work-bp-kicker">
                Stage {stage.id} of 7 · {stage.title}
              </span>
              <p className="pv-card-p pv-card-p--text pv-card-p--sm">
                {stage.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Panel 3: Verified Google Search Visibility Growth */}
      <section className="pv-cs-showcase-panel" aria-labelledby="glitz-seo-showcase-title">
        <div>
          <span className="pv-work-bp-kicker pv-kicker-mb-4">
            Measured Google Search Console &amp; Screaming Frog audit · May 7 → Dec 1, 2026
          </span>
          <h3 id="glitz-seo-showcase-title" className="pv-card-h pv-card-h--2xl">
            Technical SEO growth from 7/45 to 64 of 69 submitted sitemap URLs indexed
          </h3>
        </div>

        <div className="pv-two-col-cards">
          <div className="pv-surface-box">
            <span className="pv-work-bp-kicker pv-kicker-mb-8">
              Baseline audit · May 7, 2026
            </span>
            <ul className="pv-check-list">
              <li>7 of 45 sitemap URLs indexed in Google Search Console</li>
              <li>53 clicks &amp; 1,730 impressions (46d baseline, Mar 20 – May 4: 1.15 clicks/day)</li>
              <li>2 missing H1 tags &amp; 8 pages with duplicate multiple H1 headings</li>
            </ul>
          </div>

          <div className="pv-surface-box">
            <span className="pv-work-bp-kicker pv-kicker-mb-8">
              Verified report · Dec 1, 2026
            </span>
            <ul className="pv-check-list">
              <li>64 of 69 submitted sitemap URLs indexed (as of Dec 1, 2026) across 7 /service-areas/[city] pages (+ /service-areas hub), 5 /special-events/[slug] pages, 5 category hubs &amp; 28 services</li>
              <li>266 clicks &amp; 11,851 impressions over 90 days (Sep 1 – Nov 29, 2026, +77.7% impressions &amp; +6.8% clicks vs prior 90d, as of Dec 1, 2026)</li>
              <li>80 / 80 HTML pages verified with clean single H1 &amp; llms.txt discovery</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive 4: Kitty 2.0 Vision AI Concierge, Quote Micro-Quiz & Takeover */}
      <section className="pv-cs-showcase-panel" aria-labelledby="glitz-ai-showcase-title">
        <div className="pv-cs-showcase-head">
          <div>
            <span className="pv-work-bp-kicker pv-kicker-mb-4">
              Interactive Architecture 04 · Multimodal AI Concierge &amp; CRM
            </span>
            <h3 id="glitz-ai-showcase-title" className="pv-card-h pv-card-h--2xl">
              Kitty 2.0 vision inspo analysis, 10 live booking tools &amp; instant human takeover
            </h3>
          </div>
        </div>

        <div className="pv-cs-tab-row" role="tablist" aria-label="AI concierge capabilities">
          {AI_CONCIERGE_MODES.map((mode) => (
            <button
              key={mode.id}
              id={`ai-tab-${mode.id}`}
              type="button"
              role="tab"
              aria-selected={aiMode === mode.id}
              aria-controls="ai-tab-panel"
              className={`pv-cs-tab-btn${aiMode === mode.id ? ' is-active' : ''}`}
              onClick={() => setAiMode(mode.id)}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <div
          id="ai-tab-panel"
          role="tabpanel"
          aria-labelledby={`ai-tab-${activeAiMode.id}`}
          className="pv-surface-box"
        >
          {AI_CONCIERGE_MODES.map((mode) => (
            <div key={mode.id} hidden={aiMode !== mode.id} className="pv-cs-panel-enter">
              <p className="pv-card-p--lead">{mode.summary}</p>
              <ul className="pv-check-list">
                {mode.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/**
 * Interactive case-study feature explorer tailored to shipped client architecture.
 */
export function hasShowcase(slug) {
  return slug === 'glitz-and-glamour-studio';
}

export default function CaseStudyShowcases({ slug }) {
  if (hasShowcase(slug)) {
    return <GlitzShowcases />;
  }
  return null;
}
