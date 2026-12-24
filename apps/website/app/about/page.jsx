import Link from 'next/link';
import Container from '../../../../components/shared/Container';
import ProboCameo from '../../../../components/shared/ProboCameo';
import SubpageLayout from '../../../../components/shared/SubpageLayout';
import InlineText from '../../../../lib/inline-text';
import LeadershipSection from '../../../../components/about/LeadershipSection';
import ClientsStrip from '../../../../components/sections/ClientsStrip';
import ProboContextTrigger from '../../../../components/ui/ProboContextTrigger';
import { CLIENTS } from '../../../../content/clients';
import { FOUNDED_YEAR } from '../../../../content/portfolio';
import { getPublishedCaseStudies } from '../../../../content/case-studies';
import { getPageMeta } from '../../../../content/page-meta';
import { SITE } from '../../../../content/site';
import {
  buildMetadata,
  buildBreadcrumbSchema,
  buildAboutPageSchema,
} from '../../../../lib/seo';

export const metadata = buildMetadata({
  title: `About Us | Software Company Since 2021 | ${SITE.name}`,
  ogTitle: getPageMeta('/about')?.ogTitle,
  description:
    'Meet Projekts Vision (est. 2021): 3 published case studies plus 4 client systems awaiting release approval across the Americas, Oman, and Pakistan.',
  path: '/about',
  published: true,
});

const OPERATING_PRINCIPLES = [
  {
    code: '01',
    title: 'Direct Senior Founders & Leads.',
    detail:
      'You speak straight with the four leads who plan, build, and test your software. We never pass you to account reps.',
  },
  {
    code: '02',
    title: 'Software, AI & Local Search Built Together.',
    detail:
      'We build fast pages, clean structure, local SEO, and reliable conversion tracking into your platform from week one.',
  },
  {
    code: '03',
    title: '100% Code, Key & Account Ownership.',
    detail:
      'When you finish final payment, you own every Git repository, database, Figma file, Wallet key, and ad account.',
  },
  {
    code: '04',
    title: 'Fixed Quotes & Dated Proof.',
    detail:
      'New builds ship under written fixed-scope quotes, and every client metric carries its real measurement date.',
  },
];

const DELIVERY_PILLARS = [
  {
    code: '01 · Build',
    title: 'Business websites, portals, mobile & Wallet passes.',
    body:
      'We build owned web platforms, custom CRMs, mobile apps, and Wallet cards under written fixed quotes. You own 100% of the code.',
    links: [
      { label: 'Custom business software.', href: '/services/custom-software-development' },
      { label: 'Web platforms.', href: '/services/web-application-development' },
      { label: 'Startup MVPs.', href: '/services/mvp-development' },
      { label: 'Mobile apps.', href: '/services/mobile-app-development' },
      { label: 'Wallet passes.', href: '/services/apple-google-wallet-development' },
      { label: 'UI/UX design.', href: '/services/product-design' },
    ],
  },
  {
    code: '02 · Automate',
    title: 'Guarded AI workflows with staff takeover.',
    body:
      'We build booking assistants, intake helpers, and quote tools. Human review rules and one-click staff takeover keep your team in control.',
    links: [
      { label: 'AI workflow automation.', href: '/services/ai-automation' },
      { label: 'See Kitty 2.0 in Glitz.', href: '/case-studies/glitz-and-glamour-studio' },
    ],
  },
  {
    code: '03 · Grow',
    title: 'Local SEO, Next.js audits & Google or Meta Ads.',
    body:
      'We grow local visibility with clear service pages, fast HTML, Next.js SEO audits, and tracked ads on flat monthly plans.',
    links: [
      { label: 'Local & small business SEO.', href: '/services/search-engine-optimization' },
      { label: 'Next.js SEO audits.', href: '/services/nextjs-seo-audit' },
      { label: 'Google & Meta Ads.', href: '/services/paid-advertising' },
      { label: 'Fixed quotes & plans.', href: '/pricing' },
    ],
  },
];

export default function AboutPage() {
  const caseStudies = getPublishedCaseStudies();
  const pageTitle = `About ${SITE.name} — Software Company Since ${FOUNDED_YEAR}`;
  const pageDescription =
    'Software development company building owned web apps, mobile apps, guarded AI workflows, and technical SEO across the Americas, Oman, and Pakistan since 2021.';

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
  ];
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const aboutPageSchema = buildAboutPageSchema({
    title: pageTitle,
    description: pageDescription,
    url: '/about',
  });

  return (
    <>
    <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={getPageMeta('/about')?.evidence?.length}>
      <Container>
        <header className="pv-subpage-hero-split">
          <div className="pv-subpage-hero-copy">
            <span className="pv-eyebrow">
              {`About ${SITE.name} · Est. ${FOUNDED_YEAR}`}
            </span>
            <h1 className="pv-subpage-h1">
              {`A senior software development company built around your business since ${FOUNDED_YEAR}`}
            </h1>
            <p className="pv-subpage-lead">
              {`Founded in ${FOUNDED_YEAR}, Projekts Vision is a hands-on digital partner that builds websites, custom business software, AI workflows, and local search growth. You work straight with our four senior leads across the Americas, Oman, and Pakistan under written fixed-scope quotes, flat monthly care plans, and 100% code ownership.`}
            </p>
            <p className="pv-subpage-intro">
              <InlineText
                text="We help business owners replace messy spreadsheets and overlapping SaaS subscriptions with owned [custom business software](/services/custom-software-development), [online portals](/services/web-application-development), [mobile apps](/services/mobile-app-development), [AI workflows](/services/ai-automation), and [local SEO services](/services/search-engine-optimization). Today we publish 3 full case studies (plus 4 client systems awaiting public release approval) across salons, roofing, property management, staffing, travel, retail, and security."
              />
            </p>
            <div className="pv-subpage-actions">
              <Link className="btn-primary" href="/contact">
                Start a project
              </Link>
              <Link className="btn-secondary" href="/case-studies">
                Browse client case studies
              </Link>
              <ProboContextTrigger
                label="Ask Probo how we work"
                contextType="about"
                contextId="about-hero"
                promptHint="Explain how Projekts Vision scopes, builds, and hands over software."
              />
            </div>
          </div>

          <aside className="pv-subpage-visual-card" aria-label="Probo inspecting system blueprint">
            <ProboCameo
              variant="process"
              sceneKey="discover"
              width={250}
              height={200}
              caption="Written scopes, weekly previews & 100% code ownership"
              priority
              mobileStatic
            />
          </aside>
        </header>

        <LeadershipSection />

        <section className="pv-subpage-band" aria-labelledby="about-principles-heading">
          <span className="pv-work-bp-kicker pv-kicker-mb-8">
            How we operate
          </span>
          <h2 id="about-principles-heading" className="pv-subpage-h2">
            How we scope, price &amp; hand over full code ownership
          </h2>
          <div className="pv-two-col-cards">
            {OPERATING_PRINCIPLES.map((item) => (
              <article key={item.code} className="pv-surface-box pv-stack-sm">
                <span className="pv-work-bp-kicker">{`Standard ${item.code}`}</span>
                <h3 className="pv-card-h pv-card-h--lg">{item.title}</h3>
                <p className="pv-card-p">{item.detail}</p>
              </article>
            ))}
          </div>

          <p className="pv-card-p pv-card-p--wide pv-mt-20">
            Every custom software project moves through four plain steps instead of vague monthly retainers. In Step 1, we write down each customer screen, staff role, database table, and third-party API rule before coding starts. You review the full written plan and fixed price up front, so scope and budget stay clear from day one.
          </p>
          <p className="pv-card-p pv-card-p--wide">
            In Step 2 and Step 3, we ship weekly test builds running on real data instead of static slide mockups. Your team tries booking forms, invoice math, bilingual right-to-left screens, and user role checks while we run automated link, speed, and search tests. In Step 4, we launch on your host and hand over full Git history, SQL scripts, setup files, and Apple or Google Wallet signing keys on final payment.
          </p>
          <p className="pv-card-p pv-card-p--wide">
            Because you keep every repo, domain, and cloud account in your own name, you never lose access if your needs change later. Any future engineer can read the database schema, run the local test suite, and ship updates without vendor lock-in or hidden license fees.
          </p>

          <figure className="pv-prose-figure pv-mt-20">
            <img
              src="/diagrams/about-delivery-hubs.svg"
              alt="Three-hub delivery workflow of our software company since 2021 across the Americas, Oman, and Pakistan"
              width={1200}
              height={675}
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              How our Americas, Oman, and Pakistan hubs collaborate across four milestone gates from written scope to 100% IP handover.
            </figcaption>
          </figure>

          <figure className="pv-prose-figure pv-mt-20">
            <div className="pv-work-shot-wrap">
              <img
                className="pv-work-shot-img"
                src="/about/global-engineering-plate.webp"
                alt="Global engineering delivery architecture plate connecting Americas, Oman, and Pakistan teams"
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="pv-cs-figcaption">
              Cross-hub engineering plate linking Americas client scoping with Oman and Pakistan build and verification teams.
            </figcaption>
          </figure>
        </section>

        <section className="pv-subpage-band" aria-labelledby="about-pillars-heading">
          <span className="pv-work-bp-kicker pv-kicker-mb-8">
            Integrated practice
          </span>
          <h2 id="about-pillars-heading" className="pv-subpage-h2">
            How software, AI automation &amp; search growth work together
          </h2>
          <div className="pv-three-col-cards">
            {DELIVERY_PILLARS.map((pillar) => (
              <article key={pillar.code} className="pv-surface-box pv-stack-lg pv-stack-between">
                <div className="pv-stack-sm">
                  <span className="pv-work-bp-kicker">{pillar.code}</span>
                  <h3 className="pv-card-h pv-card-h--lg">{pillar.title}</h3>
                  <p className="pv-card-p pv-card-p--md">{pillar.body}</p>
                </div>
                <div className="pv-work-tags">
                  {pillar.links.map((item) => (
                    <Link
                      key={item.href + item.label}
                      href={item.href}
                      className="pv-filter-pill pv-pill-link"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <p className="pv-card-p pv-card-p--wide pv-mt-20">
            Splitting design, web code, mobile apps, and local search across separate agencies causes broken handoffs and slow pages. When one shop builds a site without knowing the booking database, forms drop lead source tags and SEO edits break live workflows. Our three hubs across the Americas, the Sultanate of Oman, and Pakistan work inside one shared repo and test checklist.
          </p>
          <p className="pv-card-p pv-card-p--wide">
            Christian Lavalle leads U.S. scoping, client calls, and TCO planning with Zeeshan Khan, who sets delivery standards across every account. Umar Farooq leads data models, FastAPI and Next.js code, and server security, while Bilal Ahmed leads local search, schema markup, and AI flow checks. Whether you launch a small site, move off rented sheets to SQL, or run flat-monthly ads and SEO, the same senior team stays with your build after launch.
          </p>
          <p className="pv-card-p pv-card-p--wide">
            You reach the engineers who wrote your system directly by email or scheduled call, with no account reps in the middle. That direct loop cuts rework, speeds up bug fixes, and keeps your product, search pages, and CRM data in sync as your business grows. We also maintain open-source engineering tools including{' '}
            <Link className="pv-inline-link" href="/products/p-snap">
              P-Snap for Chrome
            </Link>{' '}
            under the same local-first quality bar.
          </p>
        </section>

        <section className="pv-subpage-band" aria-labelledby="about-editorial-heading">
          <div className="pv-surface-box pv-stack-lg">
            <span className="pv-work-bp-kicker">Editorial policy &amp; AI disclosure</span>
            <h2 id="about-editorial-heading" className="pv-subpage-h2 pv-m-0">
              How we research, review, and update technical guides
            </h2>
            <p className="pv-card-p pv-card-p--wide">
              Every guide, service page, workflow blueprint, and case study on this site carries a visible byline naming its human writer and a distinct technical reviewer from our four leads. We check search and content standards against{' '}
              <a
                href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
                target="_blank"
                rel="noopener"
                className="pv-inline-link"
              >
                Google Search Central guidance
              </a>{' '}
              and verify app security rules against{' '}
              <a
                href="https://owasp.org/www-project-application-security-verification-standard/"
                target="_blank"
                rel="noopener"
                className="pv-inline-link"
              >
                OWASP ASVS controls
              </a>
              .
            </p>
            <p className="pv-card-p pv-card-p--wide">
              All platform facts trace straight to primary vendor docs (Apple PassKit, Google Wallet, Next.js, FastAPI, PostgreSQL) and dated client source repos or dashboard snapshots. As of our Dec 16, 2026 case-study snapshots, Glitz &amp; Glamour Studio recorded 314 organic booking requests and 69 registered clients (plus 266 clicks and 11,851 Search Console impressions over 90 days as of Dec 1, 2026), and Rise Up Roofing recorded 16 organic Google leads in 90 days alongside 21 active deals worth over $150,000 across all sources (plus 68 clicks and 24,081 Search Console impressions as of Oct 11, 2026).
            </p>
            <p className="pv-card-p pv-card-p--wide">
              We review pillar guides every quarter and re-check services, solutions, and deep-dive guides every 6 months. If clicks drop 30% or more over 28 days, or average rank slips by 3 spots, we run a targeted refresh within 2 weeks. Displayed Updated dates move only on substantive content, data, or engineering revisions—never for minor link or styling edits.
            </p>
            <p className="pv-card-p pv-card-p--wide">
              <strong>AI-assistance disclosure:</strong> Our writers and engineers may use AI tools to help draft outlines and summarize research notes. Technical pages are checked against primary vendor docs and shipped codebases; internal review metadata tracks items still awaiting formal sign-off from the named reviewer so nothing gets mislabeled as externally audited or client-approved before written release. We never publish made-up stats or fake client quotes.
            </p>
            <p className="pv-card-p pv-card-p--wide">
              That same rule holds across our sales pages, cost calculators, and client case studies. Every stated metric keeps its source repo, tool export date, and exact measurement window right next to the number. If a figure cannot be checked back to primary records or a live build, it stays out of print until an owner signs off in writing.
            </p>
            <p className="pv-card-p pv-card-p--wide">
              Clients can verify their own project state at any time because we work in small weekly releases rather than dark multi-month blocks. You see working routes, clean SQL tables, real test runs, and live mobile views every week as the build moves from scope to launch.
            </p>
          </div>
        </section>
      </Container>

      <ClientsStrip clients={CLIENTS} />

      <Container>
        <section className="pv-subpage-band pv-subpage-band--last" aria-labelledby="about-entity-heading">
          <div className="pv-two-col-cards">
            <div className="pv-surface-box pv-stack-md">
              <span className="pv-work-bp-kicker">Company contact</span>
              <h2 id="about-entity-heading" className="pv-subpage-h2 pv-m-0">
                Company details &amp; direct project contact
              </h2>
              <p className="pv-card-p">
                Company: <strong className="pv-text-link">{SITE.name}</strong>{` (Est. ${FOUNDED_YEAR})`}
              </p>
              <p className="pv-card-p">
                Operating hubs: <strong className="pv-text-link">Americas · Sultanate of Oman · Pakistan</strong>
              </p>
              <p className="pv-card-p">
                Direct email:{' '}
                <a href={`mailto:${SITE.email}`} className="pv-text-link">
                  {SITE.email}
                </a>
              </p>
              <p className="pv-card-p">
                US / Canada toll-free:{' '}
                <a href={`tel:${SITE.phoneE164}`} className="pv-text-link" data-placement="about_phone">
                  {SITE.phone}
                </a>
              </p>
              {caseStudies.length ? (
                <div className="pv-work-tags pv-mt-4">
                  {caseStudies.map((cs) => (
                    <Link
                      key={cs.slug}
                      href={`/case-studies/${cs.slug}`}
                      className="pv-filter-pill pv-pill-link"
                    >
                      {`${cs.client} Case Study`}
                    </Link>
                  ))}
                  <Link href="/services" className="pv-filter-pill pv-pill-link">
                    All 10 Services
                  </Link>
                  <Link href="/case-studies" className="pv-filter-pill pv-pill-link">
                    Client Case Studies
                  </Link>
                </div>
              ) : null}
            </div>

            <div className="pv-surface-box pv-stack-lg pv-stack-center">
              <h3 className="pv-card-h pv-card-h--xl">
                Ready for a written fixed quote or flat monthly plan?
              </h3>
              <p className="pv-card-p">
                New builds use fixed milestone quotes and ongoing SEO, ads, or care use flat monthly plans. Share your goals and a senior lead will reply within 1 business day.
              </p>
              <div className="pv-subpage-actions">
                <Link className="btn-primary" href="/contact">
                  Start a project
                </Link>
                <Link className="btn-secondary" href="/blog">
                  Browse guides
                </Link>
                <ProboContextTrigger
                  label="Discuss your goals with Probo"
                  contextType="about"
                  contextId="about-cta"
                  promptHint="Help me figure out the right first step for my business."
                />
              </div>
            </div>
          </div>
        </section>
      </Container>
    </SubpageLayout>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
    />
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
    />
    </>
  );
}
