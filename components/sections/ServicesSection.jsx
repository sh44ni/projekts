import Link from 'next/link';
import Section from '../shared/Section';
import ProboContextTrigger from '../ui/ProboContextTrigger';
import { getPublicCatalog } from '../../lib/catalog-public';
import { SERVICES_SUMMARY as SERVICES } from '../../content/services-summary';

const GOAL_SERVICE_GROUPS = [
  {
    goalId: 'get-online',
    title: 'Get online with a credible website',
    description:
      'Give customers a clear mobile-friendly storefront, booking platform, or first product version built to earn trust.',
    slugs: ['web-application-development', 'product-design', 'mvp-development'],
  },
  {
    goalId: 'grow-online',
    title: 'Attract more local and search customers',
    description:
      'Show up when local buyers search Google, fix slow or unindexed pages, and run tracked search and social ads.',
    slugs: ['search-engine-optimization', 'paid-advertising', 'nextjs-seo-audit'],
  },
  {
    goalId: 'work-smarter',
    title: 'Simplify daily operations and follow-ups',
    description:
      'Connect enquiries, quoting, scheduling, mobile field teams, and human-reviewed AI assistants into one workflow.',
    slugs: ['custom-software-development', 'ai-automation', 'mobile-app-development'],
  },
  {
    goalId: 'own-more-spend-less',
    title: 'Own your tools and replace repeat fees',
    description:
      'Replace per-seat loyalty and workflow apps with software your business owns outright, with transparent hosting costs.',
    slugs: ['apple-google-wallet-development'],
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

  return (
    <Section
      id="services"
      rhythm="spacious"
      heading="Everything your business needs to move forward"
      intro="Start with one priority or combine design, development, automation, and local search under one senior team."
      headerAside={
        <Link href="/services" prefetch={false} className="pv-section-link">
          <span>See all 10 business and technical services</span>
          <span aria-hidden="true">→</span>
        </Link>
      }
    >
      <div className="pv-services-goal-grid">
        {GOAL_SERVICE_GROUPS.map((group) => (
          <article key={group.goalId} className="pv-services-goal-card">
            <div>
              <h3 className="pv-services-goal-title">{group.title}</h3>
              <p className="pv-services-goal-desc">{group.description}</p>
            </div>

            <ul className="pv-services-goal-links">
              {group.slugs.map((slug) => {
                const svc = catalogById[slug];
                const fallback = summaryBySlug[slug];
                const route = svc?.route || `/services/${slug}`;
                const buyerTitle = svc?.buyerTitle || fallback?.title || slug;
                const specialistTitle = svc?.specialistTitle || fallback?.title || slug;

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
                      <span className="pv-services-goal-spec">Custom software TCO calculator.</span>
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
        ))}
      </div>

      <div className="pv-services-goal-footer">
        <p className="pv-services-goal-note">
          Every website, portal, Wallet loyalty card, and custom CRM is scoped in plain English
          with written milestones before any work begins.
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
