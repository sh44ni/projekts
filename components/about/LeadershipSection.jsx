import Link from 'next/link';
import Reveal from '../shared/Reveal';
import {
  FOUNDED_YEAR,
  OPERATING_HUBS,
  LEADERSHIP_TEAM,
  UPCOMING_PORTFOLIO_PROJECTS,
} from '../../content/portfolio';
import { getPublishedCaseStudies } from '../../content/case-studies';
import './about-team.css';

const HUB_PILL_BY_GLYPH = {
  ops: 'Global Delivery',
  americas: 'All of America',
  systems: 'Pakistan Hub',
  growth: 'Search & AI Lab',
};

const OMAN_DISPLAY_ORDER = [
  'telal-al-bidaya',
  'opulique-oman',
  'al-ghawali-manpower',
  'think-on-trip',
];

function getInitials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

function LeaderGlyph({ glyph }) {
  if (glyph === 'ops') {
    return (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pv-leader-glyph-svg"
        aria-hidden="true"
      >
        <polygon points="16,3.5 27,9.8 27,22.2 16,28.5 5,22.2 5,9.8" strokeOpacity="0.45" />
        <circle cx="16" cy="16" r="4.25" />
        <line x1="16" y1="3.5" x2="16" y2="11.75" />
        <line x1="27" y1="22.2" x2="19.7" y2="18.1" />
        <line x1="5" y1="22.2" x2="12.3" y2="18.1" />
        <circle cx="16" cy="3.5" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="27" cy="22.2" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="5" cy="22.2" r="1.4" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (glyph === 'americas') {
    return (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pv-leader-glyph-svg"
        aria-hidden="true"
      >
        <circle cx="16" cy="16" r="11.5" strokeOpacity="0.45" />
        <ellipse cx="16" cy="16" rx="5.6" ry="11.5" />
        <line x1="4.8" y1="16" x2="27.2" y2="16" strokeOpacity="0.6" />
        <line x1="6.6" y1="10.5" x2="25.4" y2="10.5" strokeOpacity="0.38" />
        <line x1="6.6" y1="21.5" x2="25.4" y2="21.5" strokeOpacity="0.38" />
        <circle cx="16" cy="10.5" r="1.6" fill="currentColor" stroke="none" />
        <circle cx="16" cy="16" r="1.6" fill="currentColor" stroke="none" />
        <circle cx="16" cy="21.5" r="1.6" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (glyph === 'systems') {
    return (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pv-leader-glyph-svg"
        aria-hidden="true"
      >
        <rect x="5" y="5" width="9" height="7" rx="1.8" />
        <rect x="18" y="5" width="9" height="7" rx="1.8" />
        <rect x="9.5" y="20" width="13" height="7" rx="1.8" />
        <path d="M9.5 12v4h13v-4" strokeOpacity="0.65" />
        <line x1="16" y1="16" x2="16" y2="20" />
        <circle cx="16" cy="16" r="1.6" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="pv-leader-glyph-svg"
      aria-hidden="true"
    >
      <path d="M5 25.5h22" strokeOpacity="0.45" />
      <path d="M5 6.5v19" strokeOpacity="0.45" />
      <polyline points="8.5,21 14,15.5 18.2,18 25.5,9.5" />
      <polyline points="20.8,9.5 25.5,9.5 25.5,14.2" />
      <circle cx="14" cy="15.5" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="18.2" cy="18" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

function DossierWatermark({ monogram }) {
  return (
    <svg
      viewBox="0 0 132 92"
      fill="none"
      className="pv-leader-watermark"
      aria-hidden="true"
    >
      <line x1="8" y1="14" x2="124" y2="14" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
      <line x1="114" y1="4" x2="114" y2="84" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
      <text
        x="108"
        y="72"
        textAnchor="end"
        fill="currentColor"
        fontFamily="Outfit, sans-serif"
        fontSize="56"
        fontWeight="700"
        letterSpacing="-2"
      >
        {monogram}
      </text>
    </svg>
  );
}

function buildRegionalColumns(publishedCaseStudies, upcomingProjects) {
  const glitz = publishedCaseStudies[0];

  const americasItems = [
    ...(glitz
      ? [
          {
            id: glitz.slug,
            client: glitz.client,
            descriptor: glitz.heroVisual?.captionTitle || 'glitzandglamours.com',
            meta: `${glitz.location || 'California, USA'} · Booking Platform, Wallet Loyalty CRM & Local SEO`,
            badge: 'Custom Build + Wallet CRM + Technical SEO',
            caseStudyHref: `/case-studies/${glitz.slug}`,
          },
        ]
      : []),
    ...upcomingProjects
      .filter((item) => item.region === 'Americas')
      .map((item) => ({
        id: item.id,
        client: item.client,
        descriptor: item.domain || item.sector,
        meta: `${item.locationLabel} · ${item.sector}`,
        badge: 'Custom Platform + Bespoke CRM + Technical SEO',
      })),
  ];

  const omanItems = upcomingProjects
    .filter((item) => item.region === 'Oman')
    .sort((a, b) => {
      const ia = OMAN_DISPLAY_ORDER.indexOf(a.id);
      const ib = OMAN_DISPLAY_ORDER.indexOf(b.id);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    })
    .map((item) => ({
      id: item.id,
      client: item.client,
      descriptor: item.domain || 'Oman Property ERP',
      meta: `${item.locationLabel} · ${item.sector}`,
      badge: `${item.deliveredStack[0]} + ${item.deliveredStack[1]} + SEO`,
    }));

  const pakistanItems = upcomingProjects
    .filter((item) => item.region === 'Pakistan')
    .map((item) => ({
      id: item.id,
      client: item.client,
      descriptor: item.domain || item.sector,
      meta: `${item.locationLabel} · ${item.sector}`,
      badge: 'Web Platform + Lead & Dispatch CRM + National SEO',
    }));

  const itemsByRegion = {
    Americas: {
      code: 'HUB 01 · ALL OF AMERICA',
      items: americasItems,
    },
    'Sultanate of Oman': {
      code: `HUB 02 · GCC · SINCE ${FOUNDED_YEAR}`,
      items: omanItems,
    },
    Pakistan: {
      code: 'HUB 03 · ENGINEERING & ENTERPRISE',
      items: pakistanItems,
    },
  };

  return OPERATING_HUBS.map((hub, idx) => {
    const entry = itemsByRegion[hub.region] || {
      code: `HUB 0${idx + 1}`,
      items: [],
    };
    return {
      region: hub.region,
      summary: hub.summary,
      code: entry.code,
      items: entry.items,
    };
  });
}

export default function LeadershipSection() {
  const publishedCaseStudies = getPublishedCaseStudies();
  const regionalColumns = buildRegionalColumns(
    publishedCaseStudies,
    UPCOMING_PORTFOLIO_PROJECTS
  );

  const ledgerEntries = [
    {
      meta: `EST. ${FOUNDED_YEAR}`,
      title: `Since ${FOUNDED_YEAR} · International Delivery`,
      detail:
        'Continuous multi-region software architecture, operational tooling, and verified search growth with 100% client code ownership.',
    },
    {
      meta: 'ACTIVE CORRIDORS',
      title: '3 Operating Regions · Americas · Oman · Pakistan',
      detail:
        'Commercial scoping and client strategy across all of America paired with GCC delivery in Oman and our Pakistan engineering hub.',
    },
    {
      meta: 'UNIFIED MANDATE',
      title: '100% Full-Stack + Custom CRM + SEO',
      detail:
        'Every production build pairs custom full-stack software with bespoke CRM workflows and end-to-end Technical SEO from day one.',
    },
  ];

  return (
    <Reveal
      as="section"
      className="pv-subpage-band pv-about-team-band"
      aria-labelledby="about-leadership-heading"
    >
      <div className="pv-about-team-section">
        <div className="pv-about-team-head">
          <div className="pv-about-team-head-copy">
            <h2 id="about-leadership-heading" className="pv-about-team-h2">
              Executive leadership &amp; international engineering command
            </h2>
            <p className="pv-about-team-lead">
              Direct access to the founders, regional executives, and search architects steering custom software, database systems, and acquisition pipelines since {FOUNDED_YEAR}.
            </p>
          </div>
        </div>

        <ul className="pv-about-ledger" aria-label="International operating ledger">
          {ledgerEntries.map((item) => (
            <li key={item.title} className="pv-about-ledger-item">
              <span className="pv-about-ledger-meta">
                <span className="pv-about-ledger-pip" aria-hidden="true" />
                {item.meta}
              </span>
              <p className="pv-about-ledger-title">{item.title}</p>
              <p className="pv-about-ledger-detail">{item.detail}</p>
            </li>
          ))}
        </ul>

        <div className="pv-leader-grid">
          {LEADERSHIP_TEAM.map((leader) => {
            const monogram = getInitials(leader.name);
            const hubPill = HUB_PILL_BY_GLYPH[leader.glyph] || leader.hub;

            return (
              <article key={leader.id} id={leader.id} className="pv-leader-dossier">
                <DossierWatermark monogram={monogram} />

                <div className="pv-leader-index-bar">
                  <span className="pv-leader-index-code">
                    <span className="pv-leader-index-node" aria-hidden="true" />
                    {leader.code} // {leader.hub.toUpperCase()}
                  </span>
                  <span className="pv-leader-hub-pill">
                    <span className="pv-leader-hub-dot" aria-hidden="true" />
                    {hubPill}
                  </span>
                </div>

                <div className="pv-leader-body">
                  <div className="pv-leader-identity">
                    <div className="pv-leader-emblem" aria-hidden="true">
                      <LeaderGlyph glyph={leader.glyph} />
                    </div>
                    <div className="pv-leader-titles">
                      <h3 className="pv-leader-name">{leader.name}</h3>
                      <p className="pv-leader-role">{leader.role}</p>
                      <p className="pv-leader-specialty">{leader.specialty}</p>
                    </div>
                  </div>

                  <p className="pv-leader-bio">{leader.bio}</p>
                </div>

                <div className="pv-leader-footer">
                  <ul
                    className="pv-leader-pills"
                    aria-label={`${leader.name} technical and operational focus`}
                  >
                    {leader.stack.map((skill) => (
                      <li key={skill} className="pv-leader-pill">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="pv-footprint-section" aria-labelledby="about-footprint-heading">
        <div className="pv-footprint-head">
          <div className="pv-footprint-head-copy">
            <h2 id="about-footprint-heading" className="pv-about-team-h2">
              Global operating hubs &amp; shipped client systems since {FOUNDED_YEAR}
            </h2>
            <p className="pv-about-team-lead">
              Active delivery across the Americas, the Sultanate of Oman, and Pakistan—shipping production platforms where custom engineering, internal CRM operations, and organic search work as one system.
            </p>
          </div>

          <div className="pv-footprint-mandate">
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pv-footprint-mandate-icon"
              aria-hidden="true"
            >
              <path d="M10 2.5l6.5 3.2v4.6c0 4.1-2.7 7.6-6.5 8.9-3.8-1.3-6.5-4.8-6.5-8.9V5.7L10 2.5z" />
              <polyline points="7.2,10.2 9.2,12.2 13.2,8.2" />
            </svg>
            <span>
              <strong>Universal build standard:</strong> Every shipped platform combines custom software engineering, bespoke CRM workflows, and full Technical SEO.
            </span>
          </div>
        </div>

        <div className="pv-footprint-matrix">
          {regionalColumns.map((col) => (
            <div key={col.region} className="pv-footprint-col">
              <div className="pv-footprint-region-head">
                <div className="pv-footprint-region-top">
                  <span className="pv-footprint-hub-code">{col.code}</span>
                  <span className="pv-footprint-count">
                    {col.items.length} {col.items.length === 1 ? 'Live System' : 'Live Systems'}
                  </span>
                </div>
                <h3 className="pv-footprint-region-title">{col.region}</h3>
                <p className="pv-footprint-region-summary">{col.summary}</p>
              </div>

              <ul className="pv-footprint-roster" aria-label={`${col.region} shipped client systems`}>
                {col.items.map((clientItem) => (
                  <li key={clientItem.id} className="pv-footprint-item">
                    <div className="pv-footprint-client-line">
                      <span className="pv-footprint-client-name">{clientItem.client}</span>
                      <span className="pv-footprint-domain">{clientItem.descriptor}</span>
                    </div>
                    <p className="pv-footprint-client-meta">{clientItem.meta}</p>
                    <div className="pv-footprint-tags-row">
                      <span className="pv-footprint-arch-badge">{clientItem.badge}</span>
                      {clientItem.caseStudyHref ? (
                        <Link href={clientItem.caseStudyHref} className="pv-footprint-cs-link">
                          <span>Verified case study</span>
                          <svg
                            viewBox="0 0 14 14"
                            width="13"
                            height="13"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M3 7h8" />
                            <path d="M7.5 3.5L11 7l-3.5 3.5" />
                          </svg>
                        </Link>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
