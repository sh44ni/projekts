'use client';

import { useState } from 'react';
import Link from 'next/link';
import Section from '../shared/Section';
import ProboContextTrigger from '../ui/ProboContextTrigger';
import { getPublicCatalog } from '../../lib/catalog-public';
import { SERVICES_SUMMARY as SERVICES } from '../../content/services-summary';

const HOMEPAGE_SPECIALIST_TITLES = {
  'nextjs-seo-audit': 'Next.js technical SEO audit and fixes',
  'apple-google-wallet-development': 'Apple & Google mobile wallet loyalty cards',
};

const GOAL_SERVICE_GROUPS = [
  {
    goalId: 'get-online',
    tabLabel: '01 · Online foundation',
    title: 'Get online with a credible website',
    description:
      'Give customers a clear mobile-friendly storefront, booking platform, or first product version built to earn trust.',
    slugs: ['web-application-development', 'product-design', 'mvp-development'],
    stage: {
      src: '/services/web-application-development.webp',
      alt: 'Custom web application storefront and mobile booking interface showcase',
      caption: 'Fast storefronts, booking flows, and launch MVPs built with clean code.',
      href: '/services/web-application-development',
      cta: 'Explore web application builds',
    },
  },
  {
    goalId: 'grow-online',
    tabLabel: '02 · Search & ads',
    title: 'Search visibility & advertising',
    description:
      'Show up when local buyers search Google, fix slow or unindexed pages, and run tracked search and social ads.',
    slugs: ['search-engine-optimization', 'paid-advertising', 'nextjs-seo-audit'],
    stage: {
      src: '/services/search-engine-optimization.webp',
      alt: 'Local SEO visibility, service-area landing pages, and technical crawl performance',
      caption: 'Measured Google Search Console gains across service cities and ad campaigns.',
      href: '/services/search-engine-optimization',
      cta: 'Explore local SEO services',
    },
  },
  {
    goalId: 'work-smarter',
    tabLabel: '03 · Daily operations',
    title: 'Custom business systems',
    description:
      'Connect enquiries, quoting, scheduling, mobile field teams, and human-reviewed AI assistants into one workflow.',
    slugs: ['custom-software-development', 'ai-automation', 'mobile-app-development'],
    stage: {
      src: '/services/custom-software-development.webp',
      alt: 'Custom business operations CRM, mobile crew tools, and workflow automation dashboard',
      caption: 'Tailored internal pipelines, mobile staff tools, and supervised AI assistants.',
      href: '/services/custom-software-development',
      cta: 'Explore custom business software',
    },
  },
  {
    goalId: 'own-more-spend-less',
    tabLabel: '04 · Owned tools',
    title: 'Wallet, ownership & industry solutions',
    description:
      'Replace per-seat loyalty and workflow apps with software your business owns outright, with transparent hosting costs.',
    slugs: ['apple-google-wallet-development'],
    stage: {
      src: '/case-studies/glitz/loyalty-wallet-pass.webp',
      alt: 'Apple Wallet and Google Wallet loyalty pass integrated with business booking platform',
      caption: 'Owned digital loyalty passes and tools with zero ongoing per-seat rent.',
      href: '/services/apple-google-wallet-development',
      cta: 'Explore Wallet loyalty passes',
    },
  },
];

export default function ServicesSection({ services = SERVICES }) {
  const { services: catalogServices } = getPublicCatalog();
  const catalogById = Object.fromEntries(catalogServices.map((item) => [item.id, item]));
  const summaryBySlug = Object.fromEntries(
    (Array.isArray(services) && services.length > 0 ? services : SERVICES).map((item) => [
      item.slug,
      item,
    ])
  );
  const [activeGoalId, setActiveGoalId] = useState(GOAL_SERVICE_GROUPS[0].goalId);
  const activeGroup =
    GOAL_SERVICE_GROUPS.find((item) => item.goalId === activeGoalId) || GOAL_SERVICE_GROUPS[0];

  return (
    <Section
      id="services"
      rhythm="spacious"
      heading="Explore services"
      intro="Start with one priority or combine design, development, automation, and local search under one senior team."
      headerAside={
        <Link href="/services" prefetch={false} className="pv-section-link">
          <span>See all 10 business and technical services</span>
          <span aria-hidden="true">→</span>
        </Link>
      }
    >
      <div className="pv-services-wb">
        <div className="pv-services-wb-list">
          {GOAL_SERVICE_GROUPS.map((group) => {
            const isActive = group.goalId === activeGroup.goalId;
            return (
              <article
                key={group.goalId}
                className={`pv-services-wb-group${isActive ? ' is-active' : ''}`}
                onMouseEnter={() => setActiveGoalId(group.goalId)}
              >
                <button
                  type="button"
                  className="pv-services-wb-trigger"
                  aria-expanded={isActive}
                  onClick={() => setActiveGoalId(group.goalId)}
                  onFocus={() => setActiveGoalId(group.goalId)}
                >
                  <span className="pv-services-wb-title">{group.title}</span>
                  <span className="pv-services-wb-desc">{group.description}</span>
                </button>

                <ul className="pv-services-goal-links">
                  {group.slugs.map((slug) => {
                    const svc = catalogById[slug];
                    const fallback = summaryBySlug[slug];
                    const route = svc?.route || `/services/${slug}`;
                    const buyerTitle = svc?.buyerTitle || fallback?.title || slug;
                    const specialistTitle =
                      HOMEPAGE_SPECIALIST_TITLES[slug] ||
                      svc?.specialistTitle ||
                      fallback?.title ||
                      slug;

                    return (
                      <li key={slug} className="pv-services-goal-item">
                        <Link href={route} prefetch={false} className="pv-services-goal-link">
                          <span className="pv-services-goal-buyer">{buyerTitle}.</span>
                          <span className="pv-services-goal-spec">{specialistTitle}.</span>
                        </Link>
                      </li>
                    );
                  })}

                  {group.goalId === 'own-more-spend-less' ? (
                    <>
                      <li className="pv-services-goal-item">
                        <Link
                          href="/tools/custom-software-tco-calculator"
                          prefetch={false}
                          className="pv-services-goal-link"
                        >
                          <span className="pv-services-goal-buyer">
                            Compare software ownership costs.
                          </span>
                          <span className="pv-services-goal-spec">
                            Custom software TCO calculator.
                          </span>
                        </Link>
                      </li>
                      <li className="pv-services-goal-item">
                        <Link href="/solutions" prefetch={false} className="pv-services-goal-link">
                          <span className="pv-services-goal-buyer">Explore industry systems.</span>
                          <span className="pv-services-goal-spec">
                            13 workflow and industry solutions.
                          </span>
                        </Link>
                      </li>
                    </>
                  ) : null}
                </ul>
              </article>
            );
          })}
        </div>

        <aside className="pv-services-wb-stage-col" aria-label="Capability visual showcase">
          <div className="pv-services-wb-stage">
            <div className="pv-services-wb-tabs" role="tablist" aria-label="Service focus preview">
              {GOAL_SERVICE_GROUPS.map((group) => {
                const isSelected = group.goalId === activeGroup.goalId;
                return (
                  <button
                    key={group.goalId}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`pv-work-tab${isSelected ? ' is-active' : ''}`}
                    onClick={() => setActiveGoalId(group.goalId)}
                  >
                    {group.tabLabel}
                  </button>
                );
              })}
            </div>

            <div className="pv-services-wb-frame">
              <img
                key={activeGroup.stage.src}
                src={activeGroup.stage.src}
                alt={activeGroup.stage.alt}
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="pv-services-wb-meta">
              <p className="pv-services-wb-caption">{activeGroup.stage.caption}</p>
              <Link href={activeGroup.stage.href} prefetch={false} className="pv-inline-link">
                {activeGroup.stage.cta}
              </Link>
            </div>
          </div>
        </aside>
      </div>

      <div className="pv-services-goal-footer">
        <p className="pv-services-goal-note">
          Every website, portal, Wallet loyalty card, and custom CRM is scoped in plain English with
          written milestones before any work begins.
        </p>
        <ProboContextTrigger
          label="Not sure what you need? Ask Probo"
          contextType="services"
          contextId="homepage-services"
          promptHint="Help me choose which service fits my business goal right now."
        />
      </div>
    </Section>
  );
}
