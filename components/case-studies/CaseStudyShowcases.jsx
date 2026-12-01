'use client';

import { useState } from 'react';

const WIZARD_PHASES = [
  { id: 1, shortLabel: 'Verify & Locale', title: 'Token & Identity Verification', detail: 'Scoped contract link opens EN or ES variant (GGS-SVC-001/002 or 001ES/002ES) with expiration guard.' },
  { id: 3, shortLabel: 'Retainer Math', title: 'Auto-Computed Pricing & 50% Deposit', detail: 'Automated line-item totals split cleanly into retainer, balance due dates, and optional installment schedule.' },
  { id: 6, shortLabel: 'Terms & 23 Initials', title: '7 Term Chunks & 23 Tap-to-Initial Clauses', detail: 'Clients read structured bilingual clauses and tap to initial all 23 legally formatted acknowledgments.' },
  { id: 10, shortLabel: 'E-Sign & PDF', title: 'Canvas E-Signature & Immutable PDF Archive', detail: 'Canvas or 6-font signature commits via /api/contracts/[id]/finalize with MinIO PDF snapshot archival.' },
];

const AI_CONCIERGE_MODES = [
  {
    id: 'vision',
    label: 'Vision Inspo (<=4 Photos)',
    summary: 'Clients upload up to 4 nail, hair-color, or glam inspo photos directly inside the Kitty 2.0 drawer. Multimodal analysis maps finish complexity to everyday vs. special-event service tiers before booking.',
    bullets: [
      'Validates image uploads to /api/images/uploads/* and passes up to 4 reference frames into the conversation context.',
      'Pairs inspo analysis with interactive slot chips so guests pick open windows with one tap.',
    ],
  },
  {
    id: 'tools',
    label: '10 Live Calendar Tools',
    summary: 'Kitty executes 10 real database and availability tools in /api/chat — reading live service catalog pricing, querying 15-minute calendar openings, creating confirmed bookings, and logging discovery source attribution.',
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
    summary: 'Bridal, quinceanera, and October-December Marine Corps Ball visitors convert through an interactive 3-step Custom Pricing Proposal modal paired with cookieless PageView UTM telemetry.',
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
    <div style={{ display: 'grid', gap: '20px' }}>
      {/* Panel 1: Apple & Google Wallet Automated Loyalty Pipeline */}
      <section className="pv-cs-showcase-panel" aria-labelledby="glitz-wallet-showcase-title">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <div>
            <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '4px' }}>
              Interactive system preview · PassKit + Google Wallet RS256
            </span>
            <h3 id="glitz-wallet-showcase-title" style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text)' }}>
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
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '10px',
                    background: 'linear-gradient(135deg, rgba(185, 166, 255, 0.36), rgba(185, 166, 255, 0.08))',
                    border: '1px solid rgba(185, 166, 255, 0.4)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.85rem',
                    color: '#EFE6FF',
                  }}
                >
                  ★
                </span>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.95rem', color: 'var(--text)' }}>
                    Glitz &amp; Glamour Studio Pass
                  </strong>
                  <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                    Loyalty Member · Synced across Wallet &amp; Expo App
                  </span>
                </div>
              </div>
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: isRewardUnlocked ? '#B8F7D4' : 'var(--halo)',
                }}
              >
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

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: 'var(--muted)', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '10px' }}>
              <span>
                {isRewardUnlocked
                  ? '10/10 milestone reached — reward eligible on next visit'
                  : `${10 - displaySlots} completed visit${10 - displaySlots === 1 ? '' : 's'} to 10th-visit reward`}
              </span>
              <span style={{ color: 'var(--lavender)', fontWeight: 600 }}>% 10 cycle</span>
            </div>
          </div>

          <div
            id="wallet-tab-panel"
            role="tabpanel"
            aria-labelledby={`wallet-tab-${walletTab}`}
            className="pv-surface-box"
            style={{ display: 'grid', alignContent: 'start' }}
          >
            <div
              className="pv-cs-panel-enter"
              style={{ display: 'grid', gap: '10px', alignContent: 'start' }}
            >
              <div hidden={walletTab !== 'pipeline'} style={walletTab === 'pipeline' ? { display: 'grid', gap: '10px' } : undefined}>
                <span className="pv-work-bp-kicker">Server-side completion trigger</span>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text)', lineHeight: 1.55 }}>
                  When staff mark an appointment completed (PATCH /api/admin/bookings), idempotent guard stampAwarded credits PostgreSQL and fans out silent updates across Apple Wallet, Google Wallet, web /card, and mobile.
                </p>
                <div className="pv-work-tags">
                  <span className="pv-work-tag">stampAwarded idempotency</span>
                  <span className="pv-work-tag">Zero counter QR scanning</span>
                </div>
              </div>
              <div hidden={walletTab !== 'apple'} style={walletTab === 'apple' ? { display: 'grid', gap: '10px' } : undefined}>
                <span className="pv-work-bp-kicker">Apple PassKit Web Service</span>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text)', lineHeight: 1.55 }}>
                  Generates cryptographically signed .pkpass packages via passkit-generator, exposes full v1/devices/.../passes registration endpoints, and pushes silent HTTP/2 APNs invalidations via @parse/node-apn.
                </p>
                <div className="pv-work-tags">
                  <span className="pv-work-tag">.pkpass bundle</span>
                  <span className="pv-work-tag">APNs lock-screen refresh</span>
                </div>
              </div>
              <div hidden={walletTab !== 'google'} style={walletTab === 'google' ? { display: 'grid', gap: '10px' } : undefined}>
                <span className="pv-work-bp-kicker">Google Wallet REST &amp; Save JWT</span>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text)', lineHeight: 1.55 }}>
                  Signs RS256 OAuth2 tokens using jose to call walletobjects PATCH endpoints whenever a booking completes, referral GLAM-XXXXXX activates, or staff issue manual studio adjustments.
                </p>
                <div className="pv-work-tags">
                  <span className="pv-work-tag">RS256 Save JWT</span>
                  <span className="pv-work-tag">Live balance PATCH</span>
                </div>
              </div>
              <div hidden={walletTab !== 'before-after'} style={walletTab === 'before-after' ? { display: 'grid', gap: '10px' } : undefined}>
                <span className="pv-work-bp-kicker">Why we replaced the paid SaaS tool</span>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text)', lineHeight: 1.55 }}>
                  Before Launch: monthly fees for a third-party stamp vendor plus manual QR code scanning at checkout. After: first-party loyalty state inside the salon database—zero per-seat SaaS cost and zero missed stamps.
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

      {/* Panel 2: 10-Phase Bilingual Contract Signing Wizard */}
      <section className="pv-cs-showcase-panel" aria-labelledby="glitz-contract-showcase-title">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <div>
            <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '4px' }}>
              Legal &amp; operational workflow · 4 templates · 23 tap-to-initial clauses
            </span>
            <h3 id="glitz-contract-showcase-title" style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text)' }}>
              10-Phase Bilingual Contract Signing Wizard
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

        <p
          className="pv-cs-panel-enter"
          hidden={contractLang !== 'en'}
          style={{ margin: 0, fontSize: '0.92rem', color: 'var(--muted)', lineHeight: 1.55 }}
        >
          Bridal, special-event, and recurring studio clients move through 10 guided checkpoints—covering automated 50% retainer calculations, 7 structured term chunks, and canvas/font signatures stored as immutable PDFs in MinIO.
        </p>
        <p
          className="pv-cs-panel-enter"
          hidden={contractLang !== 'es'}
          style={{ margin: 0, fontSize: '0.92rem', color: 'var(--muted)', lineHeight: 1.55 }}
        >
          Completamente localizado en español (001ES y 002ES): cálculo automático del 50% de anticipo, 7 bloques de términos y 23 cláusulas interactivas con firma digital archivada en PDF.
        </p>

        <div className="pv-cs-tab-row" role="tablist" aria-label="Contract wizard phases">
          {WIZARD_PHASES.map((phase, idx) => (
            <button
              key={phase.id}
              id={`wizard-tab-${phase.id}`}
              type="button"
              role="tab"
              aria-selected={wizardStep === idx}
              aria-controls="wizard-tab-panel"
              className={`pv-cs-tab-btn${wizardStep === idx ? ' is-active' : ''}`}
              onClick={() => setWizardStep(idx)}
            >
              Phase {phase.id < 10 ? `0${phase.id}` : phase.id}: {phase.shortLabel}
            </button>
          ))}
        </div>

        <div
          id="wizard-tab-panel"
          role="tabpanel"
          aria-labelledby={`wizard-tab-${WIZARD_PHASES[wizardStep].id}`}
          className="pv-surface-box"
        >
          {WIZARD_PHASES.map((phase, idx) => (
            <div
              key={phase.id}
              hidden={wizardStep !== idx}
              className="pv-cs-panel-enter"
              style={wizardStep === idx ? { display: 'grid', gap: '8px' } : undefined}
            >
              <span className="pv-work-bp-kicker">
                Phase {phase.id} of 10 · {phase.title}
              </span>
              <p style={{ margin: 0, color: 'var(--text)', fontSize: '0.95rem', lineHeight: 1.55 }}>
                {phase.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Panel 3: Verified Google Search Visibility Growth */}
      <section className="pv-cs-showcase-panel" aria-labelledby="glitz-seo-showcase-title">
        <div>
          <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '4px' }}>
            Measured Google Search Console &amp; Screaming Frog audit · May 7 → Nov 12, 2026
          </span>
          <h3 id="glitz-seo-showcase-title" style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text)' }}>
            Technical SEO transformation from 7 indexed sitemap pages to 75+ indexed URLs
          </h3>
        </div>

        <div className="pv-two-col-cards">
          <div className="pv-surface-box">
            <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
              Baseline audit · May 7, 2026
            </span>
            <ul className="pv-check-list">
              <li>7 of 45 sitemap URLs indexed in Google Search Console</li>
              <li>53 clicks &amp; 1,730 impressions (46d baseline, Mar 20 – May 4: 1.15 clicks/day)</li>
              <li>2 missing H1 tags &amp; 8 pages with duplicate multiple H1 headings</li>
            </ul>
          </div>

          <div className="pv-surface-box">
            <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
              Post-refactor · Nov 9–12, 2026
            </span>
            <ul className="pv-check-list">
              <li>75 indexed URLs across 8 cities, 10 events &amp; full service detail catalog</li>
              <li>259 clicks &amp; 9,358 impressions (92d window Aug 11 – Nov 10: 2.82 clicks/day, 2.4× lift)</li>
              <li>80 / 80 HTML pages verified with clean single H1 &amp; llms.txt discovery</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive 4: Kitty 2.0 Vision AI Concierge, Quote Micro-Quiz & Takeover */}
      <section className="pv-cs-showcase-panel" aria-labelledby="glitz-ai-showcase-title">
        <div className="pv-cs-showcase-head">
          <div>
            <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '4px' }}>
              Interactive Architecture 04 · Multimodal AI Concierge &amp; CRM
            </span>
            <h3 id="glitz-ai-showcase-title" style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text)' }}>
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
              <p style={{ margin: '0 0 10px', color: 'var(--text)', lineHeight: 1.6 }}>{mode.summary}</p>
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
