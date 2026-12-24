'use client';

import { useRef, useState } from 'react';
import { RESPONSIVE_SIZES, RESPONSIVE_SRCSETS } from '../../lib/responsive-srcsets';

const GALLERY_BY_SLUG = {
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
                srcSet={RESPONSIVE_SRCSETS[shot.src]}
                sizes={RESPONSIVE_SRCSETS[shot.src] ? RESPONSIVE_SIZES : undefined}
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

export default function CaseStudyShowcases({ slug }) {
  if (GALLERY_BY_SLUG[slug]) {
    return <AccessibleVisualGallery slug={slug} />;
  }
  return null;
}
