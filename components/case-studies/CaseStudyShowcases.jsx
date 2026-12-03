'use client';

import { useRef, useState } from 'react';

const GALLERY_BY_SLUG = {
  'glitz-and-glamour-studio': {
    heading: 'Sanitized storefront, booking, and admin screens',
    items: [
      {
        id: 'services-catalog',
        label: 'Service Menu',
        src: '/case-studies/glitz/services-catalog.webp',
        alt: 'Glitz & Glamour Studio service catalog and pricing cards',
        caption: 'One service catalog powers local SEO hubs, web booking, and Expo mobile menus.',
        width: 1440,
        height: 900,
      },
      {
        id: 'special-events-quiz',
        label: 'Event Quote Quiz',
        src: '/case-studies/glitz/special-events-quiz.webp',
        alt: 'Three-step special-event custom pricing quiz modal',
        caption: 'Three-step Event Proposal quiz qualifies bridal, quinceanera, and group enquiries.',
        width: 1440,
        height: 900,
      },
      {
        id: 'booking-pipeline',
        label: 'Desk Queue',
        src: '/case-studies/glitz/booking-pipeline.webp',
        alt: 'Glitz & Glamour admin console booking schedule and queue',
        caption: 'Front-desk queue tracks visit status and fires automatic Wallet stamp updates.',
        width: 1440,
        height: 900,
      },
      {
        id: 'admin-ai-chats',
        label: 'AI Takeover',
        src: '/case-studies/glitz/admin-ai-chats.webp',
        alt: 'Admin AI chat monitor with one-click staff takeover toggle',
        caption: 'Live /admin/chats console lets staff inspect AI threads or take over in one click.',
        width: 1440,
        height: 900,
      },
    ],
  },
  'rise-up-construction': {
    heading: 'Public roofing maps, drone audits, and CRM pipeline diagrams',
    items: [
      {
        id: 'riseup-projects-map',
        label: 'Project Map',
        src: '/case-studies/riseup/san-diego-projects-map.webp',
        alt: 'San Diego County interactive Leaflet roof replacement map on riseuprac.com',
        caption: 'Interactive map on riseuprac.com showing completed San Diego County roofs by city.',
        width: 1440,
        height: 900,
      },
      {
        id: 'riseup-drone-audit',
        label: 'Drone Audit',
        src: '/case-studies/riseup/drone-roof-audit.webp',
        alt: 'Rise Up 21-point drone roof inspection interface',
        caption: 'Public 21-point drone inspection walkthrough showing ridge, valley, and tile checks.',
        width: 1440,
        height: 900,
      },
      {
        id: 'riseup-pipeline-svg',
        label: '15-Stage CRM',
        src: '/diagrams/case-study-riseup-pipeline.svg',
        alt: 'Rise Up 5-macro and 15-Kanban stage pipeline diagram with SLA timers',
        caption: 'Code-verified 5-macro and 15-stage pipeline mapping SLA clocks and 53 RBAC permissions.',
        width: 1200,
        height: 675,
      },
      {
        id: 'riseup-proposal-svg',
        label: 'Proposal Studio',
        src: '/diagrams/case-study-riseup-proposal-studio.svg',
        alt: 'Rise Up Proposal Studio diagram with 30% default margin calculator and Letter PDF QA',
        caption: 'Protected 30% default margin calculator, 103-page Letter PDF QA, and 7-page contracts.',
        width: 1200,
        height: 675,
      },
    ],
  },
  'telal-al-bidaya': {
    heading: 'Sanitized property ERP diagrams (zero live tenant records)',
    items: [
      {
        id: 'telal-omr-vat-diagram',
        label: 'OMR & 5% VAT',
        src: '/diagrams/case-study-telal-omr-vat-ledger.svg',
        alt: 'Diagram of Telal Al-Bidaya 0.001 OMR ledger, owner payouts, and 5% Oman VAT invoices',
        caption: '0.001 OMR engine with landlord commission splits, 5% VAT invoices, and cancel logs.',
        width: 1200,
        height: 675,
      },
      {
        id: 'telal-contracts-diagram',
        label: 'EN/AR Contracts',
        src: '/diagrams/case-study-telal-bilingual-contracts.svg',
        alt: 'Diagram comparing 5-section rental and 7-section sale contract dialogs',
        caption: '5-section rental and 7-section sale wizards with Arabic words math and Puppeteer PDFs.',
        width: 1200,
        height: 675,
      },
      {
        id: 'telal-storage-ops-diagram',
        label: 'Leases & Vault',
        src: '/diagrams/case-study-telal-storage-lease-ops.svg',
        alt: 'Diagram of bulk building setup, 14-day lease overdue tracking, and 25 MB file vault',
        caption: 'Bulk unit setup, 14-day overdue tracking, and 25 MB file vault supporting .heic scans.',
        width: 1200,
        height: 675,
      },
      {
        id: 'telal-system-arch-diagram',
        label: 'v2 System Map',
        src: '/diagrams/case-study-telal-architecture.svg',
        alt: 'System diagram of Telal Al-Bidaya Next.js, FastAPI, and SQLite WAL stack',
        caption: 'Sanitized v2 stack uniting EN/AR RTL screens, 12 FastAPI modules, and SQLite WAL.',
        width: 1200,
        height: 675,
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
