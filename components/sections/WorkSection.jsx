import Link from 'next/link';
import Reveal from '../shared/Reveal';
import { getPublishedCaseStudies } from '../../content/case-studies';
import { CLIENTS } from '../../content/clients';
import { UPCOMING_PORTFOLIO_PROJECTS } from '../../content/portfolio';
import {
  AnimatedMetric,
  ArrowRightIcon,
  ClientMark,
} from '../work/WorkStaticPrimitives';
import { WorkPreviewVisual } from '../work/WorkPrimitives';
import FrostedProjectCard from '../work/FrostedProjectCard';

export { AnimatedMetric, ArrowRightIcon, ClientMark, WorkPreviewVisual, FrostedProjectCard };

const BLUEPRINTS = [
  {
    id: 'product-web-mobile',
    kicker: '01 · Interfaces & Platforms',
    title: 'Product Design, Web & Mobile Apps',
    summary:
      'Clickable Figma kits, fast web portals, and Expo iOS and Android apps built on shared APIs.',
    flow: ['UX & Figma', 'Web & Mobile', 'Shared API', 'Store & Web Launch'],
    deliverable: 'Live web and mobile apps with shared UI tokens',
    href: '/services/web-application-development',
    cta: 'Explore web & mobile builds',
  },
  {
    id: 'software-mvp-ai',
    kicker: '02 · Systems & Automation',
    title: 'Custom Software, MVPs & AI Agents',
    summary:
      'Six-week startup MVPs, custom CRMs, and schema-checked AI tools with staff takeover.',
    flow: ['Written Scope', 'SQL & APIs', 'AI Guardrails', 'Full Handover'],
    deliverable: 'Owned source repo, tests, and audited AI tools',
    href: '/services/custom-software-development',
    cta: 'Explore software & AI builds',
  },
  {
    id: 'seo-paid-growth',
    kicker: '03 · Discovery & Demand',
    title: 'Technical SEO & Paid Acquisition',
    summary:
      'Server-rendered HTML, JSON-LD schema, and Google and Meta Ads wired to server-side tracking.',
    flow: ['URL Audit', 'Search Architecture', 'Fast Pages', 'GA4 & Meta CAPI'],
    deliverable: 'Indexed pages and tracked ad campaigns',
    href: '/services/search-engine-optimization',
    cta: 'Explore SEO & paid ads',
  },
];

const GLITZ_VERIFIED_HOME_METRICS = [
  {
    value: 64,
    suffix: '/69',
    shortLabel: 'Indexed Sitemap URLs.',
    delta: 'Dec 1, 2026 GSC.',
    label: 'Submitted sitemap URLs indexed as of Dec 1, 2026.',
  },
  {
    value: 266,
    shortLabel: 'Clicks (90d GSC).',
    delta: 'as of Dec 1, 2026.',
    label: 'Google Search Console clicks over 90 days (as of Dec 1, 2026).',
  },
  {
    value: 11851,
    shortLabel: 'Impressions (90d).',
    delta: '+77.7% vs prior 90d.',
    label: 'Google Search Console impressions over 90 days (as of Dec 1, 2026).',
  },
];

function sanitizeLocationText(str = '') {
  return String(str || '')
    .replace(/\s*&\s*Vista,\s*CA/gi, ', CA')
    .replace(/\s*&\s*Vista/gi, '');
}

export function CaseStudiesDirectory({
  caseStudies = [],
  clients = [],
  upcomingProjects = UPCOMING_PORTFOLIO_PROJECTS,
  mode = 'home',
}) {
  const publishedStudies = Array.isArray(caseStudies)
    ? caseStudies.filter((c) => c && c.published && !c.sample && (mode !== 'home' || c.featured))
    : [];
  const allUpcoming = Array.isArray(upcomingProjects) ? upcomingProjects : [];
  const visibleUpcoming = mode === 'all' ? allUpcoming : [];
  const slimHomeProjects =
    mode === 'home' ? allUpcoming.filter((p) => p.featuredOnHome !== false) : [];
  const SubheaderTag = mode === 'all' ? 'h2' : 'h3';

  if (publishedStudies.length > 0 || allUpcoming.length > 0) {
    return (
      <div className="pv-work-directory-stack">
        {publishedStudies.length > 0 ? (
          <div className="pv-work-grid" role="list">
            {publishedStudies.map((study, idx) => {
              const isGlitz = study.slug === 'glitz-and-glamour-studio';
              const cleanLoc = isGlitz
                ? 'San Marcos, CA (Suite 101)'
                : sanitizeLocationText(study.location || '');
              const rawScreens = Array.isArray(study.showcaseScreens)
                ? mode === 'home'
                  ? study.showcaseScreens.slice(0, 2)
                  : study.showcaseScreens
                : [];
              const cleanScreens = rawScreens.map((s) => ({
                id: s.id,
                label: s.label,
                route: s.route,
                src: s.src,
                alt: sanitizeLocationText(s.alt || ''),
                caption: sanitizeLocationText(s.caption || ''),
                width: s.width,
                height: s.height,
              }));
              const cleanHero = study.heroVisual
                ? {
                    status: study.heroVisual.status,
                    captionTitle: study.heroVisual.captionTitle,
                    src: study.heroVisual.src,
                    alt: sanitizeLocationText(study.heroVisual.alt || ''),
                    width: study.heroVisual.width,
                    height: study.heroVisual.height,
                    ...(cleanScreens.length === 0 && study.heroVisual.nodes
                      ? { nodes: study.heroVisual.nodes }
                      : {}),
                  }
                : undefined;

              const stageEntry = {
                slug: study.slug,
                client: study.client,
                clientLogoFile: study.clientLogoFile,
                location: cleanLoc,
                sample: study.sample,
                heroVisual: cleanHero,
                showcaseScreens: cleanScreens,
              };

              const cardTitle = study.title || study.cardHeadline || study.headline;
              const cardCopy = isGlitz
                ? 'Built for San Marcos Suite 101 on Next.js 16 and PostgreSQL. Bookings auto-stamp Apple & Google Wallet cards, Kitty 2.0 checks live slots with staff takeover, a 7-stage (29-step) EN/ES wizard signs contracts, and Search Console logged 266 clicks and 11,851 impressions over 90 days as of Dec 1, 2026.'
                : sanitizeLocationText(study.cardSummary || study.result || study.problem);
              const displayMetrics = isGlitz ? GLITZ_VERIFIED_HOME_METRICS : study.metrics;

              return (
                <Reveal
                  key={study.slug}
                  as="div"
                  stagger={idx}
                  role="listitem"
                  className={`pv-work-card${study.featured ? ' pv-work-card--featured' : ' pv-work-card--compact'}`}
                >
                  <WorkPreviewVisual
                    entry={stageEntry}
                    variant={study.featured ? 'featured' : 'compact'}
                    surface="card"
                    href={`/case-studies/${study.slug}`}
                  />

                  <div className="pv-work-body">
                    <div className="pv-work-meta-row">
                      <ClientMark entry={stageEntry} clients={clients} showLocation />
                      {study.featured ? (
                        <span className="pv-work-tag pv-work-tag--core">Verified case study</span>
                      ) : study.domain ? (
                        <span className="pv-work-tag">{study.domain}</span>
                      ) : (
                        <span className="pv-work-tag">Internal ERP</span>
                      )}
                    </div>

                    <h3 className="pv-work-h3">
                      <Link href={`/case-studies/${study.slug}`} prefetch={false} className="pv-work-h3-link">
                        {cardTitle}
                      </Link>
                    </h3>
                    <p className="pv-work-summary">{cardCopy}</p>

                    {Array.isArray(displayMetrics) && displayMetrics.length > 0 ? (
                      mode === 'home' ? (
                        <ul className="pv-work-tags" aria-label="Verified metrics">
                          {displayMetrics.slice(0, 3).map((m) => (
                            <li key={m.label} className="pv-work-tag">
                              {`${m.prefix || ''}${m.value.toLocaleString('en-US')}${m.suffix || ''} ${m.shortLabel || m.label}`}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="pv-work-metrics pv-work-metrics--ledger">
                          {displayMetrics.map((metric, mIdx) => (
                            <AnimatedMetric
                              key={`${study.slug}-m-${mIdx}`}
                              metric={metric}
                              compact
                            />
                          ))}
                        </div>
                      )
                    ) : null}

                    <div className="pv-work-card-footer">
                      <Link href={`/case-studies/${study.slug}`} prefetch={false} className="pv-work-cta">
                        <span>{`Read the ${study.client} case study`}</span>
                        <ArrowRightIcon />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        ) : null}

        {slimHomeProjects.length > 0 ? (
          <div className="pv-frosted-section-block">
            <div className="pv-frosted-subheader">
              <SubheaderTag className="pv-frosted-subheader-title">
                More live client builds
              </SubheaderTag>
              <p className="pv-frosted-subheader-note">
                Production software, bilingual ERPs, custom CRMs, staffing portals, and multi-city search builds running daily across California, the Sultanate of Oman, and Pakistan.
              </p>
            </div>

            <div className="pv-slim-project-grid" role="list">
              {slimHomeProjects.map((project) => (
                <div
                  key={project.id}
                  role="listitem"
                  className="pv-slim-project-card"
                >
                  <div className="pv-slim-project-head">
                    <span className="pv-work-client">
                      <span className="pv-frosted-monogram" aria-hidden="true">
                        {project.monogram}
                      </span>
                      <span className="pv-work-client-name">{project.client}</span>
                    </span>
                    <span className="pv-slim-project-sector">
                      {`${project.locationLabel} · ${project.sector}`}
                    </span>
                  </div>

                  <h4 className="pv-slim-project-title">{project.headline}</h4>

                  {project.domain ? (
                    <div className="pv-slim-project-foot">
                      <a
                        href={`https://${project.domain}`}
                        target="_blank"
                        rel="noopener"
                        className="pv-slim-project-domain"
                      >
                        {`${project.domain}.`}
                      </a>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {visibleUpcoming.length > 0 ? (
          <div className="pv-frosted-section-block">
            <Reveal className="pv-frosted-subheader">
              <SubheaderTag className="pv-frosted-subheader-title">
                Compact client project summaries
              </SubheaderTag>
              <p className="pv-frosted-subheader-note">
                Additional production platforms across Oman and Pakistan whose capability summaries are published while metrics await owner sign-off.
              </p>
            </Reveal>

            <div className="pv-work-grid pv-frosted-grid" role="list">
              {visibleUpcoming.map((project, idx) => (
                <FrostedProjectCard
                  key={project.id}
                  project={project}
                  clients={clients}
                  stagger={idx % 4}
                />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="pv-work-blueprints" role="list">
      {BLUEPRINTS.map((bp, idx) => (
        <Reveal
          key={bp.id}
          stagger={idx}
          className="pv-work-blueprint"
          role="listitem"
        >
          <span className="pv-work-bp-kicker">{bp.kicker}</span>
          <h3 className="pv-work-bp-title">{bp.title}</h3>
          <p className="pv-work-bp-copy">{bp.summary}</p>

          <div className="pv-work-bp-flow" aria-label="Architecture flow">
            {bp.flow.map((node, i) => (
              <span key={node} className="pv-work-bp-step">
                <span className="pv-work-bp-node">{node}</span>
                {i < bp.flow.length - 1 && (
                  <i className="pv-work-bp-sep" aria-hidden="true">→</i>
                )}
              </span>
            ))}
          </div>

          <div className="pv-work-bp-footer">
            <span className="pv-work-bp-deliv">{bp.deliverable}</span>
            <Link href={bp.href} className="pv-work-bp-link">
              <span>{bp.cta}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export default function WorkSection({
  caseStudies = getPublishedCaseStudies(),
  clients = CLIENTS,
}) {
  const hasPublished = Array.isArray(caseStudies)
    ? caseStudies.some((c) => c && c.published && !c.sample)
    : false;

  return (
    <section
      id="work"
      data-featured-work=""
      aria-labelledby="work-heading"
      className="pv-section pv-section--spacious pv-work-section"
    >
      <span id="case-studies" className="pv-anchor-alias" aria-hidden="true" />

      <div className="pv-container">
        <div className="pv-work-header">
          <div className="pv-work-header-text">
            <span className="pv-eyebrow">Verified client work</span>
            <h2 id="work-heading" className="pv-work-title">
              Case studies &amp; live client software systems
            </h2>
            <p className="pv-work-subtitle">
              {hasPublished
                ? 'Seven live client platforms built since 2021 across the Americas, Oman, and Pakistan: three full verified case studies and four compact project summaries.'
                : 'Delivery tracks spanning web portals, mobile apps, AI workflows, and search growth.'}
            </p>
          </div>
          <div className="pv-work-hero-actions">
            <Link href="/case-studies" prefetch={false} className="btn-secondary">
              <span>{hasPublished ? 'Browse all case studies' : 'Browse blueprints'}</span>
              <span aria-hidden="true">→</span>
            </Link>
            <a href="#contact" className="pv-work-text-link">
              Scope a similar build →
            </a>
          </div>
        </div>

        <CaseStudiesDirectory caseStudies={caseStudies} clients={clients} />
      </div>
    </section>
  );
}
