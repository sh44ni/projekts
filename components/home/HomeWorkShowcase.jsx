'use client';

import { useState } from 'react';
import Link from 'next/link';
import Container from '../shared/Container';

import { GLITZ_RESULTS, RISE_RESULTS } from '../../content/case-results';

function resultProps(result) {
  return {
    title: result.cardHeadline,
    summary: result.cardSummary,
    screens: result.screens,
    kpis: result.metrics.map((m) => ({
      value: (m.prefix || '') + m.value.toLocaleString('en-US') + (m.suffix || ''),
      label: m.shortLabel,
    })),
  };
}

const LIVE_SYSTEMS_RAIL = [
  {
    name: 'Al Ghawali Manpower',
    domain: 'alghawalimanpower.com · Oman.',
    summary:
      'Candidate placement, client booking requests, and document tracking built in one structured portal.',
    href: '/solutions/recruitment-agency-portal',
    linkLabel: 'See recruitment portal blueprint',
  },
  {
    name: 'Himalaya Security',
    domain: 'himalayasecurity.com · Pakistan.',
    summary:
      'Commercial security service presence and workforce dispatch foundation built for national visibility.',
    href: '/solutions/security-workforce-dispatch',
    linkLabel: 'See security dispatch blueprint',
  },
  {
    name: 'Think On Trip',
    domain: 'thinkontrip.com · Oman.',
    summary:
      'Travel booking and multi-entry visa intake tracking embassy stages alongside destination search pages.',
    href: '/solutions/travel-document-workflow',
    linkLabel: 'See travel workflow blueprint',
  },
  {
    name: 'Opulique Oman',
    domain: 'opuliqueoman.com · Oman.',
    summary:
      'Mobile-first retail storefront paired with order fulfillment queues, repeat-buyer CRM, and Product schema.',
    href: '/solutions/ecommerce-order-management',
    linkLabel: 'See retail CRM blueprint',
  },
];

function FlagshipShowcase({
  id,
  regionLine,
  title,
  summary,
  kpis,
  screens,
  defaultScreenId,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  reverse = false,
}) {
  const [activeId, setActiveId] = useState(defaultScreenId || screens[0].id);
  const current = screens.find((item) => item.id === activeId) || screens[0];

  const mediaBlock = (
    <div className="pv-work-visual-col">
      <div className="pv-work-stage-frame">
        <img
          key={current.src}
          src={current.src}
          alt={current.alt}
          width={current.width}
          height={current.height}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="pv-work-stage-bar">
        <div className="pv-work-tabs" role="group" aria-label={`${title} product screens`}>
          {screens.map((screen) => {
            const isSelected = screen.id === current.id;
            return (
              <button
                key={screen.id}
                type="button"
                aria-pressed={isSelected}
                className={`pv-work-tab${isSelected ? ' is-active' : ''}`}
                onClick={() => setActiveId(screen.id)}
              >
                {screen.label}
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="pv-work-stage-caption">{current.caption}</p>
      </div>
    </div>
  );

  const editorialBlock = (
    <div className="pv-work-editorial-col">
      <h3 className="pv-work-flagship-title">{title}</h3>
      <p className="pv-work-region">{regionLine}</p>
      <p className="pv-home-lead">{summary}</p>

      <dl className="pv-work-kpis">
        {kpis.map((kpi) => (
          <div key={kpi.value + kpi.label} className="pv-work-kpi">
            <dt className="pv-work-kpi-val">{kpi.value}</dt>
            <dd className="pv-work-kpi-label">{kpi.label}</dd>
          </div>
        ))}
      </dl>

      <div className="pv-home-actions">
        <Link href={primaryHref} prefetch={false} className="pv-inline-link">
          {primaryLabel}
        </Link>
        {secondaryHref ? (
          <Link href={secondaryHref} prefetch={false} className="pv-work-secondary-link">
            {secondaryLabel}
          </Link>
        ) : null}
      </div>
    </div>
  );

  return (
    <article
      id={id}
      className={`pv-work-flagship${reverse ? ' pv-work-flagship--reverse' : ''}`}
    >
      {reverse ? (
        <>
          {editorialBlock}
          {mediaBlock}
        </>
      ) : (
        <>
          {mediaBlock}
          {editorialBlock}
        </>
      )}
    </article>
  );
}

export default function HomeWorkShowcase() {
  return (
    <section
      className="pv-home-band"
      id="work"
      data-featured-work=""
      aria-labelledby="work-heading"
    >
      <Container>
        <div className="pv-home-section-head">
          <div>
            <h2 id="work-heading" className="pv-h2">
              What happens after a customer finds you?
            </h2>
            <p className="pv-home-lead">
              A salon visitor can request a time while choosing a service. A homeowner can ask for an estimate and get a call from the right person. These projects show how we connect organic search to the work your team does after an inquiry arrives.
            </p>
          </div>
          <Link href="/case-studies" prefetch={false} className="pv-section-link">
            <span>Browse all client case studies</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="pv-work-stack">
          <FlagshipShowcase
            id="work-glitz"
            regionLine="Beauty & Appointments · San Marcos, California."
            {...resultProps(GLITZ_RESULTS)}
            primaryHref="/case-studies/glitz-and-glamour-studio"
            primaryLabel="Read the Glitz & Glamour case study"
            secondaryHref="/solutions/custom-booking-platform"
            secondaryLabel="Explore custom booking systems"
          />

          <FlagshipShowcase
            id="work-riseup"
            regionLine="Roofing & Construction · riseuprac.com · California."
            {...resultProps(RISE_RESULTS)}
            primaryHref="/case-studies/rise-up-construction"
            primaryLabel="Read the Rise Up Roofing case study"
            secondaryHref="/solutions/roofing-construction-crm"
            secondaryLabel="Explore roofing CRM development"
            reverse
          />

          {/* Wide Band 3: Telal Al-Bidaya Property ERP */}
          <article className="pv-work-telal">
            <div className="pv-work-telal-body">
              <h3 className="pv-work-flagship-title">
                Telal Al-Bidaya — bilingual EN/AR property contracts, rent ledgers, and VAT invoicing.
              </h3>
              <p className="pv-work-region">Property Management ERP · Muscat, Oman.</p>
              <p className="pv-home-lead">
                We replaced the manual tracking of leases in Word and spreadsheets. Now, the team uses
                a bilingual system in English and Arabic. This system runs on FastAPI and SQLite WAL. It
                includes 5 sections for rental contracts and 7 sections for sale contracts.
              </p>

              <dl className="pv-work-telal-pills">
                <div className="pv-work-pill">
                  <dt>0.001 OMR</dt>
                  <dd>Three-decimal rent precision.</dd>
                </div>
                <div className="pv-work-pill">
                  <dt>EN / AR</dt>
                  <dd>Bilingual RTL contracts.</dd>
                </div>
                <div className="pv-work-pill">
                  <dt>5% VAT</dt>
                  <dd>Automated tax ledger calculations.</dd>
                </div>
              </dl>

              <div className="pv-home-actions">
                <Link
                  href="/case-studies/telal-al-bidaya"
                  prefetch={false}
                  className="pv-inline-link"
                >
                  Read the Telal Al-Bidaya case study
                </Link>
                <Link
                  href="/solutions/property-management-erp"
                  prefetch={false}
                  className="pv-work-secondary-link"
                >
                  See property ERP blueprint
                </Link>
              </div>
            </div>

            <div className="pv-work-stage-frame pv-work-telal-diagram">
              <img
                src="/diagrams/case-study-telal-omr-vat-ledger.svg"
                alt="Telal Al-Bidaya bilingual English and Arabic property lease ledger and 5 percent Omani Rial VAT model"
                width={960}
                height={540}
                loading="lazy"
                decoding="async"
              />
            </div>
          </article>
        </div>

        {/* Clean Hairline Rail: 4 Additional Live Client Systems */}
        <div className="pv-work-rail-wrap">
          <h3 className="pv-work-rail-heading">More live production systems</h3>
          <div className="pv-work-rail">
            {LIVE_SYSTEMS_RAIL.map((item) => (
              <article key={item.name} className="pv-work-rail-item">
                <h4 className="pv-work-rail-title">{item.name}</h4>
                <p className="pv-work-rail-domain">{item.domain}</p>
                <p className="pv-work-rail-copy">{item.summary}</p>
                <Link href={item.href} prefetch={false} className="pv-inline-link">
                  {item.linkLabel}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
