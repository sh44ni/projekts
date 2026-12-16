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
    question: 'How do you count booking requests and sales opportunities?',
    answer: 'A booking request counts when a customer submits it, even if the appointment later changes. Website leads and clicks to call are reported separately. Pipeline value shows active opportunities across all sources at a point in time.',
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
      'Glitz and Rise Up show their real booking, client and pipeline counts alongside fictional customer details. The walkthroughs use sample names, phone screens and job amounts. Telal uses demo records so private contracts and tenant information stay private.',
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
      'Explore how Glitz generated 314 organic booking requests and Rise Up manages a $150K+ pipeline. See the booking software, roofing CRM and ERP in use.',
    path: '/case-studies',
    published: published.length > 0,
  });
}

export default function CaseStudiesIndexPage() {
  const publishedCaseStudies = getPublishedCaseStudies();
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
      'See how organic search leads to booking requests and roofing estimates, then explore the systems that let teams follow up and deliver the work.',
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
              See how Glitz generated 314 organic booking requests and how Rise Up manages 21 active deals worth over $150,000. Explore the screens their teams use to turn inquiries into work.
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
              caption="Bookings, lead generation and business software."
              priority
              mobileStatic
            />
          </aside>
        </header>

        <section className="pv-subpage-band" aria-labelledby="cs-featured-heading">
          <span className="pv-work-bp-kicker pv-kicker-mb-8">
            3 published full case studies.
          </span>
          <h2 id="cs-featured-heading" className="pv-subpage-h2">
            Explore the client projects
          </h2>

          <CaseStudiesDirectory
            caseStudies={publishedCaseStudies}
            upcomingProjects={[]}
            clients={CLIENTS}
            mode="all"
          />

          <div className="pv-cs-shot-grid pv-mt-20">
            {publishedCaseStudies.filter(study => study.showcaseScreens?.[1] && study.slug !== 'telal-al-bidaya').map(study => {
              const shot = study.showcaseScreens[1];
              return <figure className="pv-cs-figure" key={study.slug}>
                <Link href={`/case-studies/${study.slug}`}><img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" style={{width:'100%',height:'auto'}} /></Link>
                <figcaption className="pv-cs-figcaption">{shot.caption}</figcaption>
              </figure>;
            })}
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
        </section>

        <section className="pv-subpage-band" aria-labelledby="cs-verify-heading">
          <div className="pv-surface-box pv-stack-lg">
            <span className="pv-work-bp-kicker">Behind the numbers</span>
            <h2 id="cs-verify-heading" className="pv-subpage-h2 pv-m-0">
              How we verify software development case studies.
            </h2>
            <p className="pv-card-p--wide">
              We use booking and CRM reports to count inquiries and track the next steps. For historical search visibility, we use{' '}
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
              <InlineText text="At [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio), a visitor can go from a salon service to a booking request and register for a digital loyalty card. [Rise Up Roofing](/case-studies/rise-up-construction) received 16 website leads from organic Google Search in 90 days. Its CRM connects estimates with the crew’s job checklist. In Oman, [Telal Al-Bidaya](/case-studies/telal-al-bidaya) brings contracts, rentals and invoices into a bilingual system." />
            </p>
            <p className="pv-card-p--wide">
              Each full case study follows the same twelve-part check. We list the everyday problem before launch, what customers and staff can do now, and a clear workflow diagram. We separate measured search counts from daily operational benefits, and we list remaining hosting or Apple Developer membership fees honestly.
            </p>
            <p className="pv-card-p--wide">
              The booking and CRM dashboards tell us how many inquiries reached the team. We report each period separately and keep clicks to call distinct from submitted forms. The same homeowner can do both. For opportunities still in progress, we show pipeline value separately from payments received.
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
