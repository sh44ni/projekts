import Link from 'next/link';
import Container from '../../../../components/shared/Container';
import SubpageLayout from '../../../../components/shared/SubpageLayout';
import ProboContextTrigger from '../../../../components/ui/ProboContextTrigger';
import InlineText from '../../../../lib/inline-text';
import { getPublishedSolutions } from '../../../../content/solutions';
import { getPageMeta } from '../../../../content/page-meta';
import { buildMetadata, buildCollectionPageSchema, buildBreadcrumbSchema } from '../../../../lib/seo';

export const metadata = buildMetadata({
  title: 'Business Workflow Software Solutions | Projekts Vision',
  ogTitle: getPageMeta('/solutions')?.ogTitle,
  description:
    'Explore 13 business workflow software solutions for booking, Wallet loyalty, roofing CRM, property ERP, bilingual contracts, and customer portals.',
  path: '/solutions',
});

export default function SolutionsPage() {
  const solutions = getPublishedSolutions();
  const industrySolutions = solutions.filter((s) => s.group === 'industry');
  const workflowSolutions = solutions.filter((s) => s.group === 'workflow');
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Solutions', href: '/solutions' },
  ];

  const renderCard = (s) => (
    <article key={s.slug} className="pv-growth-card">
      {s.visual ? (
        <div className="pv-work-shot-wrap pv-mb-12" style={{ aspectRatio: '16 / 10' }}>
          <img
            className="pv-work-shot-img"
            src={s.visual.src}
            alt={s.visual.alt}
            width={s.visual.width}
            height={s.visual.height}
            loading="lazy"
            decoding="async"
          />
        </div>
      ) : null}
      <h3>
        <Link href={`/solutions/${s.slug}`}>{s.title}.</Link>
      </h3>
      <p>{s.intro}</p>
      <Link className="pv-inline-link" href={`/solutions/${s.slug}`}>
        Explore {s.title}.
      </Link>
    </article>
  );

  return (
    <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={getPageMeta('/solutions')?.evidence?.length}>
      <Container>
        <header className="pv-growth-hero">
          <span className="pv-eyebrow">13 industry &amp; workflow blueprints</span>
          <h1 className="pv-subpage-h1">
            Business workflow software solutions by industry and team role
          </h1>
          <p className="pv-subpage-lead">
            Business workflow software solutions replace split spreadsheets, chat threads, and per-seat SaaS bills with one system your team owns. You map your real records, staff roles, approvals, and everyday rules first. Then we build the exact web portal, custom CRM, ERP, or Wallet pass around the work your staff runs daily.
          </p>
          <p>
            <InlineText text="Each blueprint below pairs clear scope boundaries with verified client proof where cleared—such as our [Glitz & Glamour Studio platform](/case-studies/glitz-and-glamour-studio)—and links to our [10 delivery services](/services), [free software cost calculators](/tools), and [written fixed quotes](/pricing)." />
          </p>
          <div className="pv-subpage-actions">
            <Link className="btn-primary" href="/contact">
              Discuss your workflow
            </Link>
            <ProboContextTrigger
              label="Ask Probo which workflow fits"
              contextType="solutions"
              contextId="solutions-hub-hero"
              promptHint="Help me choose which business workflow solution fits our daily operations."
            />
          </div>
        </header>

        <figure className="pv-prose-figure pv-mb-20">
          <div className="pv-work-shot-wrap">
            <img
              className="pv-work-shot-img"
              src="/solutions/hub-architecture-plate.webp"
              alt="Architecture plate connecting 13 industry and workflow software solutions across web portals, CRMs, ERPs, and Wallet passes"
              width={1200}
              height={750}
              decoding="async"
            />
          </div>
          <figcaption className="pv-cs-figcaption">
            Shared SQL ledger, role-gated staff queues, and client portals connecting all 13 industry and cross-industry solution blueprints under full code ownership.
          </figcaption>
        </figure>

        <section className="pv-subpage-band" aria-labelledby="solutions-overview-heading">
          <h2 id="solutions-overview-heading" className="pv-subpage-h2">
            How business workflow software solutions replace fragmented tools.
          </h2>
          <p>
            Off-the-shelf tools work well when your team follows a standard template. They break when staff must copy rows across three apps, chase contract initials over text, or pay rising seat fees as headcount grows. We enforce strict role checks at every boundary following{' '}
            <a
              href="https://owasp.org/www-project-application-security-verification-standard/"
              target="_blank"
              rel="noopener"
              className="pv-inline-link"
            >
              OWASP ASVS controls
            </a>{' '}
            and sign customer passes directly with{' '}
            <a
              href="https://developer.apple.com/wallet/"
              target="_blank"
              rel="noopener"
              className="pv-inline-link"
            >
              Apple PassKit
            </a>{' '}
            and Google Wallet APIs.
          </p>
          <p>
            In San Marcos, CA, Glitz &amp; Glamour Studio replaced paid loyalty SaaS and flat PDFs with auto-stamped Wallet passes, a 7-stage (29-step) EN/ES contract wizard, and local SEO reaching 266 clicks, 11,851 impressions in 90 days, and 64 of 69 indexed sitemap URLs as of Dec 1, 2026. In California roofing, Rise Up runs a 5-macro / 15-Kanban stage CRM with an AI Proposal Studio and 24,081 Search Console impressions (Oct 11, 2026). In Oman, Telal Al-Bidaya runs a v2 internal ERP on FastAPI and SQLite WAL with EN/AR RTL views, 3-decimal OMR ledgers, 5% VAT tax invoices, and Puppeteer PDF contracts.
          </p>

          <figure className="pv-prose-figure pv-mt-20">
            <img
              src="/diagrams/solutions-workflow-map.svg"
              alt="Architecture map of 13 business workflow software solutions grouped by industry and core process"
              width={1200}
              height={675}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="pv-fig-cap">
              Seven industry platforms and six cross-industry workflow solutions built on one owned SQL database, role-gated staff queues, and 100% IP transfer.
            </figcaption>
          </figure>
        </section>

        <section className="pv-subpage-band" aria-labelledby="solutions-industry-heading">
          <h2 id="solutions-industry-heading" className="pv-subpage-h2">
            Industry software solutions for specialized operations.
          </h2>
          <p>
            Pick an industry blueprint when your daily work depends on sector rules—like salon stamp cards, roof square estimates, 3-decimal OMR rent ledgers, sponsor recruitment stages, multi-city guard dispatch, visa checklists, or retail order fulfillment.
          </p>
          <div className="pv-growth-grid">{industrySolutions.map(renderCard)}</div>
        </section>

        <section className="pv-subpage-band" aria-labelledby="solutions-workflow-heading">
          <h2 id="solutions-workflow-heading" className="pv-subpage-h2">
            Cross-industry workflow automation solutions.
          </h2>
          <p>
            Pick a workflow blueprint when one bottleneck slows your team across any sector—such as live slot bookings with deposits, AI lead routing with human takeover, moving fragile spreadsheets into a custom CRM, bilingual contract signing, customer portals, or one shared API for web and Expo mobile.
          </p>
          <div className="pv-growth-grid">{workflowSolutions.map(renderCard)}</div>
        </section>

        <section className="pv-subpage-band pv-subpage-band--last" aria-labelledby="solutions-fit-heading">
          <h2 id="solutions-fit-heading" className="pv-subpage-h2">
            How solutions, services &amp; fixed quotes fit together.
          </h2>
          <p>
            <InlineText text="A solution defines the job your staff or customers need to finish. Our [software, AI, and SEO services](/services) explain how we design, code, and grow that system. You can model 24-month ownership in our [custom software TCO calculator](/tools/custom-software-tco-calculator), read deeper architecture notes in our [engineering guides](/blog), or inspect shipped builds on our [case studies hub](/case-studies)." />
          </p>
          <div className="pv-subpage-actions">
            <Link className="btn-secondary" href="/services">
              Compare services
            </Link>
            <Link className="btn-secondary" href="/case-studies">
              Inspect case studies
            </Link>
            <Link className="btn-primary" href="/contact">
              Discuss your workflow
            </Link>
            <ProboContextTrigger
              label="Review your workflow with Probo"
              contextType="solutions"
              contextId="solutions-hub-cta"
              promptHint="Ask me about my current workflow bottlenecks and suggest the closest solution blueprint."
            />
          </div>
        </section>
      </Container>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbSchema(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildCollectionPageSchema({
              name: 'Business workflow software solutions',
              description:
                'Explore 13 business workflow software solutions for booking, Wallet loyalty, roofing CRM, property ERP, bilingual contracts, and customer portals.',
              url: '/solutions',
              items: solutions.map((s) => ({ name: s.title, url: `/solutions/${s.slug}` })),
            })
          ),
        }}
      />
    </SubpageLayout>
  );
}
