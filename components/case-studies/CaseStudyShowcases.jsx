'use client';

import { useRef, useState } from 'react';

const GALLERY_BY_SLUG = {
  'glitz-and-glamour-studio': {
    heading: 'Sanitized Wallet loyalty, desk queue, mobile companion, and SEO screens',
    items: [
      {
        id: 'wallet-dual-passes',
        label: 'Wallet Passes',
        src: '/case-studies/glitz/wallet-dual-passes.webp',
        alt: 'Dual Apple Wallet and Google Wallet 10-stamp loyalty passes for Glitz & Glamour Studio',
        caption: 'Dual Apple Wallet and Google Wallet 10-stamp cards synced from one PostgreSQL ledger.',
        width: 1200,
        height: 750,
      },
      {
        id: 'admin-bookings-stamps',
        label: 'Auto Stamps',
        src: '/case-studies/glitz/admin-bookings-stamps.webp',
        alt: 'Studio reception booking queue showing visit completion and automatic Wallet stamp dispatch',
        caption: 'Reception queue marking visits completed so stampAwarded triggers silent Wallet updates.',
        width: 1200,
        height: 750,
      },
      {
        id: 'mobile-member-companion',
        label: 'Mobile App',
        src: '/case-studies/glitz/mobile-member-companion.webp',
        alt: 'Expo iOS and Android member companion screens sharing live salon services and Wallet stamps',
        caption: 'Expo iOS and Android member app sharing booking availability and loyalty balances.',
        width: 1200,
        height: 750,
      },
      {
        id: 'gsc-growth-verified',
        label: 'GSC Growth',
        src: '/case-studies/glitz/gsc-growth-verified.webp',
        alt: 'Google Search Console 90-day performance summary showing 266 clicks and 64 of 69 indexed URLs',
        caption: 'Dec 1, 2026 Search Console milestone: 266 clicks, 11,851 impressions, and 64/69 URLs indexed.',
        width: 1200,
        height: 750,
      },
    ],
  },
  'rise-up-construction': {
    heading: 'Roof estimator, digital contracts, warranty portal, and RBAC matrix',
    items: [
      {
        id: 'interactive-roof-estimator',
        label: 'Roof Estimator',
        src: '/case-studies/riseup/interactive-roof-estimator.webp',
        alt: 'Multi-material roofing estimator calculating shingle, tile, TPO, and standing seam metal options',
        caption: 'Server-validated roof estimator enforcing a 30% default margin and 60-month financing options.',
        width: 1200,
        height: 750,
      },
      {
        id: 'contracts-esign-portal',
        label: 'E-Sign Contract',
        src: '/case-studies/riseup/contracts-esign-portal.webp',
        alt: '7-page homeowner e-signature contract portal with locked accepted quote pricing',
        caption: 'Token-scoped 7-page digital contract portal locking accepted quotes and countersignatures.',
        width: 1200,
        height: 750,
      },
      {
        id: 'warranty-certificate-portal',
        label: 'Warranty Portal',
        src: '/case-studies/riseup/warranty-certificate-portal.webp',
        alt: 'Homeowner digital warranty portal showing 30-year manufacturer and 10-year workmanship coverage',
        caption: 'Passwordless warranty portal documenting completed roof specs, inspections, and coverage terms.',
        width: 1200,
        height: 750,
      },
      {
        id: 'rbac-permissions-matrix',
        label: '53 RBAC Keys',
        src: '/case-studies/riseup/rbac-permissions-matrix.webp',
        alt: 'Server-side RBAC matrix enforcing 53 permissions across 17 resources and 3 system roles',
        caption: '53 server-side RBAC permissions across 17 resource keys protecting cost baselines and margins.',
        width: 1200,
        height: 750,
      },
    ],
  },
  'telal-al-bidaya': {
    heading: 'Sanitized EN/AR ERP screens (zero live tenant records)',
    items: [
      {
        id: 'telal-rent-collection',
        label: 'Rent & Leases',
        src: '/case-studies/telal/dashboard-rent-collection.webp',
        alt: 'Sanitized rent collection view tracking paid, 14-day pending, and overdue leases',
        caption: '14-day lease overdue tracker pairing status badges with email and WhatsApp payment notices.',
        width: 1200,
        height: 750,
      },
      {
        id: 'telal-contracts-wizard',
        label: 'EN/AR Contracts',
        src: '/case-studies/telal/contracts-bilingual-wizard.webp',
        alt: 'Bilingual 5-section rental and 7-section installment sale contract dialog with Puppeteer PDF output',
        caption: '5-section rental and 7-section sale wizards with Arabic words math and Puppeteer PDF output.',
        width: 1200,
        height: 750,
      },
      {
        id: 'telal-vat-ledger',
        label: 'OMR & 5% VAT',
        src: '/case-studies/telal/accounts-vat-ledger.webp',
        alt: 'Sanitized 3-decimal OMR ledger with owner commission payouts and 5% VAT INV-YYXXXX invoices',
        caption: '3-decimal OMR ledger computing owner commission payouts, 5% VAT invoices, and cancel logs.',
        width: 1200,
        height: 750,
      },
      {
        id: 'telal-register-building',
        label: 'Register Building',
        src: '/case-studies/telal/properties-register-building.webp',
        alt: 'Sanitized Register Building bulk unit setup form and 25 MB document vault preview',
        caption: 'Bulk Register Building setup creating multi-floor units and linking the 25 MB file vault.',
        width: 1200,
        height: 750,
      },
    ],
  },
};

const WIZARD_STAGES = [
  {
    id: 1,
    shortLabel: 'Scope & Retainer',
    title: 'Sections 01–05: Scope & 50% Retainer',
    detail:
      'Scoped /sign/[token] link loads EN or ES template (GGS-SVC-001/002 or 001ES/002ES) with server-computed 50% retainer.',
  },
  {
    id: 3,
    shortLabel: 'Allergy & Photo',
    title: 'Sections 11–15: Timeline & Disclosures',
    detail:
      'Captures allergy disclosures and photo-release choices inline alongside schedule timelines and prep notes.',
  },
  {
    id: 6,
    shortLabel: '23 Initials',
    title: 'Sections 26–29: 31 Clauses & 23 Initials',
    detail:
      '29 mobile steps span 31 clauses and verify 23 tap-to-initial checks before the client reaches signing.',
  },
  {
    id: 7,
    shortLabel: 'Sign & Finalize',
    title: 'Sections 30–31: E-Sign & Counter-Sign',
    detail:
      'Client signs via /api/contracts/sign/[token]/* and studio countersigns to archive a PDF in MinIO.',
  },
];

const AI_CONCIERGE_MODES = [
  {
    id: 'vision',
    label: 'Vision Inspo (<=4 Photos)',
    summary:
      'Guests upload up to 4 nail, hair, or glam inspiration photos in the Kitty 2.0 drawer. Multimodal analysis maps style complexity before booking.',
    bullets: [
      'Validates uploads via /api/upload and passes up to 4 photos into context.',
      'Pairs style analysis with slot chips so guests pick open appointment times.',
    ],
  },
  {
    id: 'tools',
    label: '10 Live Calendar Tools',
    summary:
      'Kitty runs 10 live database and calendar tools in /api/chat—reading pricing, checking 15-minute slots, creating bookings, and saving referral sources.',
    bullets: [
      'Runs get_services, check_availability, create_booking, and save_booking_discovery_source against PostgreSQL.',
      'Strips internal avatar directives server-side so replies read cleanly.',
    ],
  },
  {
    id: 'takeover',
    label: 'Staff Human Takeover',
    summary:
      'For custom bridal quotes, Kitty triggers transfer_to_human so studio staff step into the live thread in /admin/chats.',
    bullets: [
      'Updates ChatConversation.isTakenOver without creating duplicate tickets.',
      'Admin console separates staff threads from AI chats and lets staff release back anytime.',
    ],
  },
  {
    id: 'quiz',
    label: '3-Step Quote & Funnel',
    summary:
      'Bridal, quinceanera, and Marine Corps Ball guests submit inquiries via a 3-step Custom Pricing Proposal modal.',
    bullets: [
      'Captures event type, guest count, venue preference, and budget range in three steps.',
      'Logs referrer host, device type, and session duration inside the studio admin panel.',
    ],
  },
];

const WALLET_TABS = [
  { id: 'pipeline', label: 'Automation Flow' },
  { id: 'apple', label: 'Apple Wallet (.pkpass)' },
  { id: 'google', label: 'Google Wallet (OAuth2)' },
  { id: 'before-after', label: 'Removed Monthly SaaS' },
];

function useRovingTabs(count, onSelect) {
  const refs = useRef([]);
  const onKeyDown = (event, index) => {
    if (!count) return;
    let next = null;
    if (event.key === 'ArrowRight') next = (index + 1) % count;
    else if (event.key === 'ArrowLeft') next = (index - 1 + count) % count;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = count - 1;
    if (next !== null) {
      event.preventDefault();
      onSelect(next);
      refs.current[next]?.focus();
    }
  };
  return { refs, onKeyDown };
}

function AccessibleVisualGallery({ slug }) {
  const config = GALLERY_BY_SLUG[slug];
  const [activeIdx, setActiveIdx] = useState(0);
  const items = config?.items || [];
  const safeIdx = items.length > 0 ? Math.min(activeIdx, items.length - 1) : 0;
  const tabs = useRovingTabs(items.length, setActiveIdx);

  if (!items.length) return null;

  return (
    <section className="pv-cs-showcase-panel" aria-labelledby="cs-gallery-explorer-title">
      <div className="pv-banner-row pv-banner-row--gap12">
        <div>
          <span className="pv-work-bp-kicker pv-kicker-mb-4">
            Redacted visual gallery · Keyboard accessible.
          </span>
          <h3 id="cs-gallery-explorer-title" className="pv-card-h pv-card-h--2xl">
            {config.heading}
          </h3>
        </div>
        {items.length > 1 ? (
          <div className="pv-cs-tab-row" aria-label="Gallery navigation">
            <button
              type="button"
              className="pv-cs-tab-btn"
              onClick={() => setActiveIdx((prev) => (prev - 1 + items.length) % items.length)}
            >
              Previous visual
            </button>
            <button
              type="button"
              className="pv-cs-tab-btn"
              onClick={() => setActiveIdx((prev) => (prev + 1) % items.length)}
            >
              Next visual
            </button>
          </div>
        ) : null}
      </div>

      <div className="pv-cs-tab-row" role="tablist" aria-label="Select visual capture">
        {items.map((shot, idx) => (
          <button
            key={shot.id}
            ref={(el) => {
              tabs.refs.current[idx] = el;
            }}
            id={`gallery-tab-${shot.id}`}
            type="button"
            role="tab"
            aria-selected={safeIdx === idx}
            aria-controls={`gallery-panel-${shot.id}`}
            tabIndex={safeIdx === idx ? 0 : -1}
            className={`pv-cs-tab-btn${safeIdx === idx ? ' is-active' : ''}`}
            onClick={() => setActiveIdx(idx)}
            onKeyDown={(e) => tabs.onKeyDown(e, idx)}
          >
            {shot.label}
          </button>
        ))}
      </div>

      <div className="pv-cs-shot-grid">
        {items.map((shot, idx) => (
          <figure
            key={shot.id}
            id={`gallery-panel-${shot.id}`}
            role="tabpanel"
            aria-labelledby={`gallery-tab-${shot.id}`}
            className={`pv-cs-figure${safeIdx === idx ? ' is-selected-shot' : ''}`}
          >
            <div className="pv-work-shot-wrap">
              <img
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                loading="lazy"
                decoding="async"
                className="pv-work-shot-img"
              />
            </div>
            <figcaption className="pv-cs-figcaption">{shot.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function GlitzShowcases({ slug }) {
  const [stamps, setStamps] = useState(4);
  const [justStampedSlot, setJustStampedSlot] = useState(null);
  const [walletTabIdx, setWalletTabIdx] = useState(0);
  const [contractLang, setContractLang] = useState('en');
  const [wizardStep, setWizardStep] = useState(0);
  const [aiModeIdx, setAiModeIdx] = useState(0);

  const walletTabs = useRovingTabs(WALLET_TABS.length, setWalletTabIdx);
  const wizardTabs = useRovingTabs(WIZARD_STAGES.length, setWizardStep);
  const aiTabs = useRovingTabs(AI_CONCIERGE_MODES.length, setAiModeIdx);

  const walletTab = WALLET_TABS[walletTabIdx]?.id || 'pipeline';
  const activeAiMode = AI_CONCIERGE_MODES[aiModeIdx] || AI_CONCIERGE_MODES[0];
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
      <AccessibleVisualGallery slug={slug} />

      <section className="pv-cs-showcase-panel" aria-labelledby="glitz-wallet-showcase-title">
        <div className="pv-banner-row pv-banner-row--gap12">
          <div>
            <span className="pv-work-bp-kicker pv-kicker-mb-4">
              Interactive preview · PassKit + Google Wallet RS256.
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
          {WALLET_TABS.map((tab, idx) => (
            <button
              key={tab.id}
              ref={(el) => {
                walletTabs.refs.current[idx] = el;
              }}
              id={`wallet-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={walletTabIdx === idx}
              aria-controls="wallet-tab-panel"
              tabIndex={walletTabIdx === idx ? 0 : -1}
              className={`pv-cs-tab-btn${walletTabIdx === idx ? ' is-active' : ''}`}
              onClick={() => setWalletTabIdx(idx)}
              onKeyDown={(e) => walletTabs.onKeyDown(e, idx)}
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
                    Glitz &amp; Glamour Studio Pass.
                  </strong>
                  <span className="pv-cs-wallet-sub">
                    Synced across Wallet &amp; Expo App.
                  </span>
                </div>
              </div>
              <span className={`pv-cs-wallet-count${isRewardUnlocked ? ' is-unlocked' : ''}`}>
                {displaySlots} / 10 stamps.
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
                  ? '10/10 milestone reached — reward eligible on next visit.'
                  : `${10 - displaySlots} completed visit${10 - displaySlots === 1 ? '' : 's'} to 10th-visit reward.`}
              </span>
              <span className="pv-cs-wallet-cycle">% 10 cycle.</span>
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
                <span className="pv-work-bp-kicker">Server-side completion trigger.</span>
                <p className="pv-card-p pv-card-p--text pv-card-p--sm">
                  When staff mark an appointment completed, idempotent guard stampAwarded credits PostgreSQL and pushes silent updates across Apple Wallet, Google Wallet, web /card, and mobile.
                </p>
              </div>
              <div hidden={walletTab !== 'apple'} className={walletTab === 'apple' ? 'pv-stack-md' : undefined}>
                <span className="pv-work-bp-kicker">Apple PassKit Web Service.</span>
                <p className="pv-card-p pv-card-p--text pv-card-p--sm">
                  Generates signed .pkpass bundles via passkit-generator, exposes v1/devices/.../passes endpoints, and pushes silent HTTP/2 APNs invalidations.
                </p>
              </div>
              <div hidden={walletTab !== 'google'} className={walletTab === 'google' ? 'pv-stack-md' : undefined}>
                <span className="pv-work-bp-kicker">Google Wallet REST &amp; Save JWT.</span>
                <p className="pv-card-p pv-card-p--text pv-card-p--sm">
                  Signs RS256 OAuth2 tokens using jose to call walletobjects PATCH endpoints whenever a booking finishes or referral GLAM-XXXXXX activates.
                </p>
              </div>
              <div hidden={walletTab !== 'before-after'} className={walletTab === 'before-after' ? 'pv-stack-md' : undefined}>
                <span className="pv-work-bp-kicker">Removed monthly loyalty SaaS.</span>
                <p className="pv-card-p pv-card-p--text pv-card-p--sm">
                  Before: monthly third-party loyalty fee plus manual QR scans. After: owned loyalty state removing monthly loyalty SaaS fees, while hosting and $99/yr Apple membership stay separate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pv-cs-showcase-panel" aria-labelledby="glitz-contract-showcase-title">
        <div className="pv-banner-row pv-banner-row--gap12">
          <div>
            <span className="pv-work-bp-kicker pv-kicker-mb-4">
              Event signing workflow · 4 templates · 31 clauses · 23 initials.
            </span>
            <h3 id="glitz-contract-showcase-title" className="pv-card-h pv-card-h--2xl">
              7-Stage (29-Step) Bilingual Contract Signing Wizard
            </h3>
          </div>
          <div className="pv-cs-tab-row" role="group" aria-label="Contract template language">
            <button
              type="button"
              aria-pressed={contractLang === 'en'}
              className={`pv-cs-tab-btn${contractLang === 'en' ? ' is-active' : ''}`}
              onClick={() => setContractLang('en')}
            >
              English (GGS-SVC-001/002)
            </button>
            <button
              type="button"
              aria-pressed={contractLang === 'es'}
              className={`pv-cs-tab-btn${contractLang === 'es' ? ' is-active' : ''}`}
              onClick={() => setContractLang('es')}
            >
              Español (GGS-SVC-001ES/002ES)
            </button>
          </div>
        </div>

        <p hidden={contractLang !== 'en'} className="pv-cs-panel-enter pv-card-p pv-card-p--sm">
          Bridal and event clients complete a 7-stage review (29 mobile steps) across 31 clauses and 23 tap-to-initial checkpoints.
        </p>
        <p hidden={contractLang !== 'es'} className="pv-cs-panel-enter pv-card-p pv-card-p--sm">
          En español (001ES y 002ES): revisión en 7 etapas (29 pasos móviles), 31 cláusulas, 23 iniciales interactivas y anticipo del 50%.
        </p>

        <div className="pv-cs-tab-row" role="tablist" aria-label="Contract wizard stages">
          {WIZARD_STAGES.map((stage, idx) => (
            <button
              key={stage.id}
              ref={(el) => {
                wizardTabs.refs.current[idx] = el;
              }}
              id={`wizard-tab-${stage.id}`}
              type="button"
              role="tab"
              aria-selected={wizardStep === idx}
              aria-controls="wizard-tab-panel"
              tabIndex={wizardStep === idx ? 0 : -1}
              className={`pv-cs-tab-btn${wizardStep === idx ? ' is-active' : ''}`}
              onClick={() => setWizardStep(idx)}
              onKeyDown={(e) => wizardTabs.onKeyDown(e, idx)}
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
                Stage {stage.id} of 7 · {stage.title}.
              </span>
              <p className="pv-card-p pv-card-p--text pv-card-p--sm">
                {stage.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="pv-cs-showcase-panel" aria-labelledby="glitz-ai-showcase-title">
        <div className="pv-cs-showcase-head">
          <div>
            <span className="pv-work-bp-kicker pv-kicker-mb-4">
              Interactive walkthrough · AI Concierge &amp; Staff Takeover.
            </span>
            <h3 id="glitz-ai-showcase-title" className="pv-card-h pv-card-h--2xl">
              Kitty 2.0 style photo lookup, 10 live booking tools &amp; human takeover
            </h3>
          </div>
        </div>

        <div className="pv-cs-tab-row" role="tablist" aria-label="AI concierge capabilities">
          {AI_CONCIERGE_MODES.map((mode, idx) => (
            <button
              key={mode.id}
              ref={(el) => {
                aiTabs.refs.current[idx] = el;
              }}
              id={`ai-tab-${mode.id}`}
              type="button"
              role="tab"
              aria-selected={aiModeIdx === idx}
              aria-controls="ai-tab-panel"
              tabIndex={aiModeIdx === idx ? 0 : -1}
              className={`pv-cs-tab-btn${aiModeIdx === idx ? ' is-active' : ''}`}
              onClick={() => setAiModeIdx(idx)}
              onKeyDown={(e) => aiTabs.onKeyDown(e, idx)}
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
          {AI_CONCIERGE_MODES.map((mode, idx) => (
            <div key={mode.id} hidden={aiModeIdx !== idx} className="pv-cs-panel-enter">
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

export default function CaseStudyShowcases({ slug }) {
  if (slug === 'glitz-and-glamour-studio') {
    return <GlitzShowcases slug={slug} />;
  }
  if (GALLERY_BY_SLUG[slug]) {
    return <AccessibleVisualGallery slug={slug} />;
  }
  return null;
}
