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
      'Interactive Figma design systems, responsive web portals and cross-platform iOS & Android apps engineered for speed and clarity.',
    flow: ['UX & Figma System', 'Web & Mobile Build', 'Shared API Layer', 'Store & Web Release'],
    deliverable: 'Production web & mobile apps with unified design tokens',
    href: '/services/web-application-development',
    cta: 'Explore web & mobile engineering',
  },
  {
    id: 'software-mvp-ai',
    kicker: '02 · Systems & Automation',
    title: 'Custom Software, MVPs & AI Agents',
    summary:
      'Launch-ready startup MVPs, multi-tenant operations portals and grounded AI workflows with human-in-the-loop approval gates.',
    flow: ['Workflow Scope', 'Data & API Contracts', 'AI Guardrails', 'Staging & Handover'],
    deliverable: 'Source repository, CI/CD pipelines & schema-validated automations',
    href: '/services/custom-software-development',
    cta: 'Explore software & AI systems',
  },
  {
    id: 'seo-paid-growth',
    kicker: '03 · Discovery & Demand',
    title: 'Technical SEO & Paid Acquisition',
    summary:
      'Crawlable site architecture, JSON-LD schema and high-intent Google Search & Meta campaigns wired to verified conversion tracking.',
    flow: ['Technical Audit', 'Intent Architecture', 'Landing Experience', 'GA4 & CAPI Attribution'],
    deliverable: 'Indexed search architecture & conversion-tracked ad campaigns',
    href: '/services/search-engine-optimization',
    cta: 'Explore search & paid growth',
  },
];

export function CaseStudiesDirectory({
  caseStudies = [],
  clients = [],
  upcomingProjects = UPCOMING_PORTFOLIO_PROJECTS,
  mode = 'home',
}) {
  const publishedStudies = Array.isArray(caseStudies)
    ? caseStudies.filter((c) => c && c.published && !c.sample)
    : [];
  const allUpcoming = Array.isArray(upcomingProjects) ? upcomingProjects : [];
  const visibleUpcoming = mode === 'all' ? allUpcoming : [];
  const slimHomeProjects = mode === 'home' ? allUpcoming : [];
  const SubheaderTag = mode === 'all' ? 'h2' : 'h3';

  if (publishedStudies.length > 0 || allUpcoming.length > 0) {
    return (
      <div className="pv-work-directory-stack">
        {publishedStudies.length > 0 ? (
          <div className="pv-work-grid" role="list">
            {publishedStudies.map((study, idx) => {
              const stageEntry = {
                slug: study.slug,
                client: study.client,
                clientLogoFile: study.clientLogoFile,
                location: study.location,
                sample: study.sample,
                heroVisual: study.heroVisual,
                showcaseScreens: study.showcaseScreens,
              };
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
                        <span className="pv-work-tag pv-work-tag--core">Featured case study</span>
                      ) : null}
                    </div>

                    <h3 className="pv-work-h3">
                      <Link href={`/case-studies/${study.slug}`} prefetch={false} className="pv-work-h3-link">
                        {study.cardHeadline || study.headline || study.title}
                      </Link>
                    </h3>
                    <p className="pv-work-summary">
                      {study.cardSummary || study.result || study.problem}
                    </p>

                    {Array.isArray(study.metrics) && study.metrics.length > 0 ? (
                      <div className="pv-work-metrics pv-work-metrics--ledger">
                        {study.metrics.map((metric, mIdx) => (
                          <AnimatedMetric
                            key={`${study.slug}-m-${mIdx}`}
                            metric={metric}
                            compact
                          />
                        ))}
                      </div>
                    ) : null}

                    <div className="pv-work-card-footer">
                      {Array.isArray(study.tags) && study.tags.length > 0 ? (
                        <ul className="pv-work-tags" aria-label="Delivered capabilities">
                          {study.tags.slice(0, 4).map((tag) => (
                            <li key={tag} className="pv-work-tag">
                              {tag}
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      <Link href={`/case-studies/${study.slug}`} prefetch={false} className="pv-work-cta">
                        <span>Explore case study</span>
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
            <Reveal className="pv-frosted-subheader">
              <SubheaderTag className="pv-frosted-subheader-title">
                Also live in production
              </SubheaderTag>
              <p className="pv-frosted-subheader-note">
                Six additional client platforms running across the Americas, Oman, and Pakistan—pairing custom software and CRMs with technical SEO.
              </p>
            </Reveal>

            <div className="pv-slim-project-grid" role="list">
              {slimHomeProjects.map((project, idx) => {
                const clientEntry = {
                  client: project.client,
                  clientLogoFile: project.clientLogoFile,
                  location: project.locationLabel,
                };
                const stackTags = Array.isArray(project.deliveredStack)
                  ? project.deliveredStack.slice(0, 3)
                  : [];
                return (
                  <Reveal
                    key={project.id}
                    as="div"
                    stagger={idx % 3}
                    role="listitem"
                    className="pv-slim-project-card"
                  >
                    <div className="pv-slim-project-head">
                      {project.clientLogoFile ? (
                        <ClientMark entry={clientEntry} clients={clients} showLocation />
                      ) : (
                        <span className="pv-work-client">
                          <span className="pv-frosted-monogram" aria-hidden="true">
                            {project.monogram}
                          </span>
                          <span className="pv-work-client-name">{project.client}</span>
                          {project.locationLabel ? (
                            <>
                              <span className="pv-work-client-sep" aria-hidden="true">·</span>
                              <span className="pv-work-client-loc">{project.locationLabel}</span>
                            </>
                          ) : null}
                        </span>
                      )}
                      {project.sector ? (
                        <span className="pv-slim-project-sector">{project.sector}</span>
                      ) : null}
                    </div>

                    <h4 className="pv-slim-project-title">{project.headline}</h4>

                    <div className="pv-slim-project-foot">
                      {stackTags.length > 0 ? (
                        <ul className="pv-work-tags" aria-label="Capabilities">
                          {stackTags.map((tag) => (
                            <li key={`${project.id}-${tag}`} className="pv-work-tag">
                              {tag}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      {project.domain ? (
                        <a
                          href={`https://${project.domain}`}
                          target="_blank"
                          rel="noopener"
                          className="pv-slim-project-domain"
                        >
                          <span>{project.domain}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        ) : null}

        {visibleUpcoming.length > 0 ? (
          <div className="pv-frosted-section-block">
            <Reveal className="pv-frosted-subheader">
              <SubheaderTag className="pv-frosted-subheader-title">
                Live client systems
              </SubheaderTag>
              <p className="pv-frosted-subheader-note">
                Every shipped platform pairs custom full-stack engineering with a bespoke Custom CRM and end-to-end Technical SEO across the Americas, Oman, and Pakistan.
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
      aria-labelledby="work-heading"
      className="pv-section pv-section--spacious pv-work-section"
    >
      <span id="case-studies" className="pv-anchor-alias" aria-hidden="true" />

      <div className="pv-container">
        <Reveal className="pv-work-header">
          <div className="pv-work-header-text">
            <span className="pv-eyebrow">Our work</span>
            <h2 id="work-heading" className="pv-work-title">
              Case studies &amp; live client systems
            </h2>
            <p className="pv-work-subtitle">
              {hasPublished
                ? 'Shipped client platforms since 2021 across the Americas, Oman, and Pakistan—highlighting our verified Glitz & Glamour Studio build alongside six additional production deployments.'
                : 'Architecture blueprints and delivery tracks spanning web platforms, mobile apps, AI workflow engines, and conversion systems.'}
            </p>
          </div>
          <div className="pv-work-hero-actions">
            <Link href="/case-studies" prefetch={false} className="btn-secondary">
              <span>{hasPublished ? 'All case studies' : 'Browse blueprints'}</span>
              <span aria-hidden="true">→</span>
            </Link>
            <a href="#contact" className="pv-work-text-link">
              Discuss a similar project →
            </a>
          </div>
        </Reveal>

        <CaseStudiesDirectory caseStudies={caseStudies} clients={clients} />
      </div>
    </section>
  );
}
