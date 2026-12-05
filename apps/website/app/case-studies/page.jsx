import Link from 'next/link';
import Container from '../../../../components/shared/Container';
import ProboCameo from '../../../../components/shared/ProboCameo';
import SubpageLayout from '../../../../components/shared/SubpageLayout';
import ClientsStrip from '../../../../components/sections/ClientsStrip';
import { CaseStudiesDirectory } from '../../../../components/sections/WorkSection';
import CaseStudiesCatalog from '../../../../components/case-studies/CaseStudiesCatalog';
import ProboContextTrigger from '../../../../components/ui/ProboContextTrigger';
import { CASE_STUDIES, getPublishedCaseStudies } from '../../../../content/case-studies';
import { getPublishedServices } from '../../../../content/services';
import { COMPACT_PORTFOLIO_PROJECTS } from '../../../../content/portfolio';
import { getPageMeta } from '../../../../content/page-meta';
import { CLIENTS } from '../../../../content/clients';
import InlineText from '../../../../lib/inline-text';
import {
  buildMetadata,
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
} from '../../../../lib/seo';

const CASE_STUDY_FAQS = [
  {
    question: 'Why do you compare equal Search Console date windows and daily averages?',
    answer:
      'Comparing a 90-day total against a 45-day baseline inflates growth just because one period has twice as many days. We report matched 90-day windows and daily clicks or impressions so search progress stays fair and easy to verify.',
  },
  {
    question: 'Why do four live client builds appear here as compact summaries alongside three full case studies?',
    answer:
      'We never invent launch dates, client quotes, or unverified conversion counts. Three platforms carry full source-verified breakdowns today, while four additional live builds show capability summaries until written client release sign-off is complete.',
  },
  {
    question: 'Can our team review a similar database or workflow setup before signing?',
    answer:
      'Yes. Send a short brief on our contact page, and a senior engineer will walk you through relevant SQL schemas, staff queues, or Next.js SEO setups—under a mutual NDA whenever needed.',
  },
  {
    question: 'How do you handle screenshots when a client system is an internal staff ERP?',
    answer:
      'Public storefronts like Glitz & Glamour Studio and Rise Up Roofing use live public interface captures verified to contain zero customer data. Internal systems like Telal Al-Bidaya use sanitized interface showcases built with synthetic demo data alongside code-verified SVG architecture diagrams so private tenant IDs, contracts, and ledgers never appear online.',
  },
  {
    question: 'What ongoing costs remain when a business replaces monthly SaaS subscriptions?',
    answer:
      'At final sign-off, your company receives 100% custody of the Git repository, database schemas, and signing keys. Removing monthly third-party tool fees does not mean zero operating cost: standard cloud hosting, domain fees, API usage, and items like the $99/yr Apple Developer membership remain separate.',
  },
];

export function generateMetadata() {
  const published = getPublishedCaseStudies();
  return buildMetadata({
    title: 'Case Studies: Software, Apps & SEO | Projekts Vision',
    ogTitle: getPageMeta('/case-studies')?.ogTitle,
    description:
      'Explore software development case studies across 7 client builds: custom CRMs, Wallet passes, AI tools, and dated Search Console proof. Inspect results.',
    path: '/case-studies',
    published: published.length > 0,
  });
}

export default function CaseStudiesIndexPage() {
  const publishedCaseStudies = getPublishedCaseStudies();
  const featuredStudy = publishedCaseStudies[0] || null;
  const publishedServices = getPublishedServices();

  const caseStudyBySlug = new Map(
    CASE_STUDIES.filter((cs) => !cs.sample).map((cs) => [cs.slug, cs])
  );

  const compactProjects = COMPACT_PORTFOLIO_PROJECTS.map((project) => {
    const snap = caseStudyBySlug.get(project.id);
    return {
      id: project.id,
      slug: snap?.slug,
      published: Boolean(snap?.published),
      client: project.client,
      clientLogoFile: project.clientLogoFile,
      monogram: project.monogram,
      locationLabel: project.locationLabel,
      sector: project.sector,
      goals: project.goals || [],
      headline: project.headline,
      summary: project.summary,
      stack: project.deliveredStack,
      domain: project.domain,
      serviceParam: project.serviceParam,
    };
  });

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Case Studies', href: '/case-studies' },
  ];
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const faqSchema = buildFaqSchema(CASE_STUDY_FAQS);
  const collectionSchema = buildCollectionPageSchema({
    name: 'Software development case studies & client results',
    description:
      'Explore verified software development case studies covering custom web apps, Apple & Google Wallet passes, AI workflows, and Search Console growth.',
    url: '/case-studies',
    items: publishedCaseStudies.map((cs) => ({
      name: cs.title,
      url: `/case-studies/${cs.slug}`,
    })),
  });

  return (
    <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={getPageMeta('/case-studies')?.evidence?.length}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Container>
        <header className="pv-subpage-hero-split">
          <div className="pv-subpage-hero-copy">
            <span className="pv-eyebrow">3 full case studies · 4 compact project summaries</span>
            <h1 className="pv-subpage-h1">
              Software development case studies &amp; client results
            </h1>
            <p className="pv-subpage-lead">
              Our software development case studies pair live client systems with dated Google Search Console and crawl proof. Across seven production builds, three include full source-verified breakdowns and four appear as capability summaries pending owner release. We never publish invented lift numbers or unverified client quotes.
            </p>
            <p className="pv-subpage-intro">
              <InlineText text="Explore our three full case studies and four compact builds below, or jump straight to our [10 business and technical services](/services), [13 workflow solutions](/solutions), and [written fixed-quote pricing](/pricing)." />
            </p>
            <div className="pv-subpage-actions">
              <Link className="btn-primary" href="/contact">
                Let&apos;s talk about your business
              </Link>
              <Link className="btn-secondary" href="/solutions">
                Explore workflow solutions
              </Link>
              <ProboContextTrigger
                label="Ask Probo which build fits your business"
                contextType="case-studies-hub"
                contextId="case-studies-hub"
                promptHint="Help me find which of your 7 client builds matches my business workflow."
              />
            </div>
          </div>

          <aside className="pv-subpage-visual-card" aria-label="Probo reviewing verified production metrics">
            <ProboCameo
              variant="process"
              sceneKey="improve"
              width={250}
              height={200}
              caption="Matched-window search & production verification."
              priority
              mobileStatic
            />
          </aside>
        </header>

        <section className="pv-subpage-band" aria-labelledby="cs-verify-heading">
          <div className="pv-surface-box pv-stack-lg">
            <span className="pv-work-bp-kicker">Measurement discipline.</span>
            <h2 id="cs-verify-heading" className="pv-subpage-h2 pv-m-0">
              How we verify software development case studies.
            </h2>
            <p className="pv-card-p--wide">
              Many agencies quote big percentage jumps across mismatched date ranges or show mockups that never ran in production. We check every claim against source code and primary reports. Search numbers come straight from{' '}
              <a
                href="https://support.google.com/webmasters/answer/7576553"
                target="_blank"
                rel="noopener"
                className="pv-inline-link"
              >
                Google Search Console performance exports
              </a>{' '}
              and Screaming Frog HTML crawls. Wallet pass workflows follow{' '}
              <a
                href="https://developer.apple.com/wallet/"
                target="_blank"
                rel="noopener"
                className="pv-inline-link"
              >
                Apple PassKit
              </a>{' '}
              and Google Wallet specs.
            </p>
            <p className="pv-card-p--wide">
              <InlineText text="In San Marcos Suite 101, our [Glitz & Glamour Studio case study](/case-studies/glitz-and-glamour-studio) reached 266 clicks and 11,851 impressions over 90 days (as of Dec 1, 2026), with 64 of 69 sitemap URLs indexed, auto-stamped Wallet passes, a 7-stage (29-step) EN/ES contract wizard in [custom software](/services/custom-software-development), and one-click staff takeover in [AI automation](/services/ai-automation). In California roofing, [Rise Up Roofing & Construction](/case-studies/rise-up-construction) runs an organized 15-stage enquiry-to-job CRM plus Proposal Studio with 68 clicks and 24,081 impressions (exported Oct 11, 2026). In Oman, [Telal Al-Bidaya](/case-studies/telal-al-bidaya) runs an internal ERP on SQLite WAL with EN/AR RTL views, 0.001 OMR ledgers, 5% VAT invoice features, and Puppeteer PDF contracts." />
            </p>
            <p className="pv-card-p--wide">
              Each full case study follows the same twelve-part check. We list the everyday problem before launch, what customers and staff can do now, and a clear workflow diagram. We separate measured search counts from daily operational benefits, and we list remaining hosting or Apple Developer membership fees honestly.
            </p>
            <p className="pv-card-p--wide">
              Before we publish any claim, our team checks the live code repo, SQL tables, and test logs next to real HTTP crawl output. We check whole-cent and baisa money math, double-tap webhook locks, staff role gates, and fast server-rendered HTML with zero hidden blocks. Search numbers come straight from matched 90-day Google Search Console exports, never from short spikes or rough traffic guesses.
            </p>
            <p className="pv-card-p--wide">
              We also list ongoing client costs next to software savings so owners see the true net budget. Replacing a monthly booking or punch-card plan removes per-seat tool rent, while cloud hosting, domain fees, email sends, and the $99/year Apple Developer account stay as plain direct bills in your own name.
            </p>
            <p className="pv-card-p--wide">
              Each build starts from the daily bottleneck that slows staff down most. For salons, missed counter stamps and phone tag eat hours every week. For roofers and property teams, scattered quotes, chats, and rent sheets hide late follow-ups and tax errors. Putting forms, staff queues, and search pages on one owned database fixes both speed and tracking at once.
            </p>
            <p className="pv-card-p--wide">
              After launch, we track real crawl health, page speed, and search clicks so new pages hold their rank without manual rework. Every public route ships plain HTML from the server with clear titles, one H1 heading, self-canonical tags, and schema checks built into our pre-release test run. That lets small teams win local search leads while running bookings, invoices, and pass stamps in one place.
            </p>
            <p className="pv-card-p--wide">
              When your team asks for a new flow later, clean code and plain SQL keep changes fast and cheap. We hand over full Git logs, setup notes, and schema scripts so you stay in charge of your platform for years to come.
            </p>
          </div>
        </section>

        <section className="pv-subpage-band" aria-labelledby="cs-featured-heading">
          <span className="pv-work-bp-kicker pv-kicker-mb-8">
            3 published full case studies.
          </span>
          <h2 id="cs-featured-heading" className="pv-subpage-h2">
            Glitz &amp; Glamour, Rise Up Roofing &amp; Telal Al-Bidaya: full verified breakdowns.
          </h2>

          <CaseStudiesDirectory
            caseStudies={publishedCaseStudies}
            upcomingProjects={[]}
            clients={CLIENTS}
            mode="all"
          />

          {featuredStudy ? (
            <div className="pv-cs-shot-grid pv-mt-20">
              <figure className="pv-cs-figure">
                <div className="pv-work-shot-wrap">
                  <img
                    src="/case-studies/glitz/storefront-hero.webp"
                    alt="Glitz & Glamour Studio storefront in San Marcos Suite 101"
                    width={1440}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="pv-work-shot-img"
                  />
                </div>
                <figcaption className="pv-cs-figcaption">
                  San Marcos Suite 101 storefront reaching 64 of 69 indexed sitemap URLs as of Dec 1, 2026.
                </figcaption>
              </figure>
              <figure className="pv-cs-figure">
                <div className="pv-work-shot-wrap">
                  <img
                    src="/case-studies/glitz/loyalty-wallet-pass.webp"
                    alt="Glitz & Glamour 10-stamp digital loyalty pass synced to Apple & Google Wallet"
                    width={1440}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="pv-work-shot-img"
                  />
                </div>
                <figcaption className="pv-cs-figcaption">
                  10-stamp Apple &amp; Google Wallet pass auto-updated when visits finish—removing prior monthly loyalty SaaS fees.
                </figcaption>
              </figure>
              <figure className="pv-cs-figure">
                <div className="pv-work-shot-wrap">
                  <img
                    src="/case-studies/riseup/crm-pipeline-kanban.webp"
                    alt="Rise Up Roofing 5-macro and 15-stage enquiry-to-job Kanban CRM board"
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="pv-work-shot-img"
                  />
                </div>
                <figcaption className="pv-cs-figcaption">
                  Rise Up Roofing 15-stage enquiry-to-job CRM tracking 24h–168h SLA clocks and Proposal Studio quotes.
                </figcaption>
              </figure>
              <figure className="pv-cs-figure">
                <div className="pv-work-shot-wrap">
                  <img
                    src="/case-studies/telal/showcase-bilingual-hero.webp"
                    alt="Telal Al-Bidaya sanitized EN/AR RTL property management ERP showcase interface"
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="pv-work-shot-img"
                  />
                </div>
                <figcaption className="pv-cs-figcaption">
                  Sanitized Telal Al-Bidaya EN/AR RTL ERP view uniting 0.001 OMR ledgers, 5% VAT invoices, and bilingual contracts.
                </figcaption>
              </figure>
            </div>
          ) : null}
        </section>

        <section className="pv-subpage-band" aria-labelledby="cs-production-directory-heading">
          <span className="pv-work-bp-kicker pv-kicker-mb-8">
            4 compact project summaries.
          </span>
          <h2 id="cs-production-directory-heading" className="pv-subpage-h2">
            Four more live client systems in compact summary.
          </h2>
          <p className="pv-card-p--subwide">
            Filter these four additional client platforms in Oman and Pakistan by industry or business goal. Full standalone case study pages publish only after written client sign-off and primary metric exports are cleared. Each entry lists only the verified web portal, CRM, or search work already delivered.
          </p>
          <p className="pv-card-p--subwide">
            Each build in this group solves a real daily job in live use today. Al Ghawali Manpower keeps multilingual candidate files and job placement steps clear across Oman. Himalaya Security tracks guard shifts, site posts, and dispatch updates inside one fast portal in Pakistan.
          </p>
          <p className="pv-card-p--subwide">
            Think On Trip runs visa file checks, passport slots, and embassy queue steps next to local trip search pages. Opulique Oman pairs a fast mobile shop with order tracking, repeat buyer notes, and product schema markup. Private lead counts, ad spend totals, and customer logs belong to each client, so we hold full case pages back until the owner signs a written release.
          </p>
          <p className="pv-card-p--subwide">
            Whether your team starts with one simple booking flow or moves years of spreadsheets into a full portal, every build ships on clean code and plain SQL tables you own outright.
          </p>

          <CaseStudiesCatalog projects={compactProjects} />
        </section>

        <section className="pv-subpage-band" aria-labelledby="case-studies-capabilities-heading">
          <span className="pv-work-bp-kicker pv-kicker-mb-8">
            Related services &amp; tools.
          </span>
          <h2 id="case-studies-capabilities-heading" className="pv-subpage-h2">
            Services and cost calculators behind these client launches.
          </h2>
          <p className="pv-card-p--subwide">
            <InlineText text="Compare all [10 software and growth services](/services), explore sector blueprints on our [solutions hub](/solutions), read technical deep dives on our [engineering blog](/blog), meet the [senior team behind these builds](/about), or model 24-month ownership on the [planning tools hub](/tools) ([custom software TCO calculator](/tools/custom-software-tco-calculator) and [Wallet loyalty cost calculator](/tools/wallet-loyalty-cost-calculator))." />
          </p>
          <div className="pv-work-tags">
            {publishedServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="pv-filter-pill pv-pill-link"
              >
                {service.title}.
              </Link>
            ))}
          </div>
        </section>
      </Container>

      <ClientsStrip clients={CLIENTS} />

      <Container>
        <section className="pv-subpage-band" aria-labelledby="cs-verify-faq-heading">
          <h2 id="cs-verify-faq-heading" className="pv-subpage-h2">
            Frequently asked questions
          </h2>
          <div className="pv-faq-grid">
            {CASE_STUDY_FAQS.map((faq, idx) => (
              <details key={faq.question} className="pv-faq-card pv-faq-details" open={idx === 0}>
                <summary>
                  <span>{faq.question}</span>
                  <span className="pv-faq-plus" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="pv-faq-details-body">
                  <div className="pv-faq-details-inner">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="pv-subpage-band pv-subpage-band--last" aria-labelledby="case-studies-cta-heading">
          <div className="pv-surface-box pv-stack-xl">
            <h2 id="case-studies-cta-heading" className="pv-subpage-h2 pv-m-0">
              Plan your custom software, Wallet pass, or SEO build.
            </h2>
            <p className="pv-card-p pv-max-64">
              Share what your team wants to ship. New software builds run on a written fixed quote agreed up front, and ongoing SEO, ads, or support run on flat monthly plans with zero hourly billing.
            </p>
            <div className="pv-subpage-actions">
              <Link className="btn-primary" href="/contact">
                Let&apos;s talk about your business
              </Link>
              <Link className="btn-secondary" href="/services">
                Compare all 10 services
              </Link>
              <Link className="btn-secondary" href="/tools/custom-software-tco-calculator">
                Run multi-subscription TCO calculator
              </Link>
            </div>
          </div>
        </section>
      </Container>
    </SubpageLayout>
  );
}
