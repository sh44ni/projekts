import Link from 'next/link';
import Container from '../../components/shared/Container';
import ProboCameo from '../../components/shared/ProboCameo';
import SubpageLayout from '../../components/shared/SubpageLayout';
import InlineText from '../../lib/inline-text';
import LeadershipSection from '../../components/about/LeadershipSection';
import ClientsStrip from '../../components/sections/ClientsStrip';
import { CLIENTS } from '../../content/clients';
import { FOUNDED_YEAR } from '../../content/portfolio';
import { getPublishedCaseStudies } from '../../content/case-studies';
import { getPageMeta } from '../../content/page-meta';
import { SITE } from '../../content/site';
import {
  buildMetadata,
  buildBreadcrumbSchema,
  buildAboutPageSchema,
} from '../../lib/seo';

export const metadata = buildMetadata({
  title: `About Us | Software Company Since 2021 | ${SITE.name}`,
  description:
    'Meet Projekts Vision, a software company since 2021 shipping 7 live client platforms across the Americas, Oman, and Pakistan with 100% code ownership.',
  path: '/about',
  published: true,
});

const OPERATING_PRINCIPLES = [
  {
    code: '01',
    title: 'Direct Senior Founders & Leads.',
    detail:
      'You speak straight with the four leads who plan, code, and test your build. We never pass you to account reps.',
  },
  {
    code: '02',
    title: 'Code, AI & Search Built Together.',
    detail:
      'We build clean HTML, fast pages, schema, GA4, and Meta CAPI tracking into your app from week one.',
  },
  {
    code: '03',
    title: '100% Code, Key & Account Custody.',
    detail:
      'When you finish final payment, you own every Git repo, SQL schema, Figma file, Wallet key, and ad account.',
  },
  {
    code: '04',
    title: 'Dated Search & Code Proof.',
    detail:
      'We share real Search Console dates, crawl pass counts, and exact tech stacks instead of made-up numbers.',
  },
];

const DELIVERY_PILLARS = [
  {
    code: '01 · Build',
    title: 'Custom apps, web portals, mobile & Wallet passes.',
    body:
      'We build Next.js, Python, Node.js, SQL, and Expo mobile apps on written fixed quotes. You own 100% of the code.',
    links: [
      { label: 'Custom software.', href: '/services/custom-software-development' },
      { label: 'Web apps.', href: '/services/web-application-development' },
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
      'We build vision intake tools, live slot concierges, and proposal helpers. Strict schema checks and one-click staff takeover stop bad writes.',
    links: [
      { label: 'AI workflows.', href: '/services/ai-automation' },
      { label: 'See Kitty 2.0 in Glitz.', href: '/case-studies/glitz-and-glamour-studio' },
    ],
  },
  {
    code: '03 · Grow',
    title: 'Technical SEO, Next.js audits & paid ads.',
    body:
      'We ship fast SSR pages, JSON-LD schema, Next.js SEO fixes, and Google and Meta Ads on flat monthly plans.',
    links: [
      { label: 'Technical SEO.', href: '/services/search-engine-optimization' },
      { label: 'Next.js audits.', href: '/services/nextjs-seo-audit' },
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
    <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={getPageMeta('/about')?.evidence?.length}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
      />

      <Container>
        <header className="pv-subpage-hero-split">
          <div className="pv-subpage-hero-copy">
            <span className="pv-eyebrow">
              {`About ${SITE.name} · Est. ${FOUNDED_YEAR}`}
            </span>
            <h1 className="pv-subpage-h1">
              {`Software development company: inside our software company since ${FOUNDED_YEAR}`}
            </h1>
            <p className="pv-subpage-lead">
              {`Projekts Vision is a software company since ${FOUNDED_YEAR} that builds web apps, mobile apps, AI tools, and search growth. You work straight with our four founders and leads across the Americas, Oman, and Pakistan. New builds use fixed quotes, and ongoing work uses flat monthly plans.`}
            </p>
            <p className="pv-subpage-intro">
              <InlineText
                text="We help startups and busy teams replace messy sheets and rented SaaS tools with owned [custom software](/services/custom-software-development), [web portals](/services/web-application-development), [mobile apps](/services/mobile-app-development), [AI workflows](/services/ai-automation), and [technical SEO](/services/search-engine-optimization). Today, 7 client builds run live across retail, salon loyalty, roofing, property ERPs, staffing, travel, and security."
              />
            </p>
            <div className="pv-subpage-actions">
              <Link className="btn-primary" href="/contact">
                Start a project
              </Link>
              <Link className="btn-secondary" href="/case-studies">
                Browse client case studies
              </Link>
            </div>
          </div>

          <aside className="pv-subpage-visual-card" aria-label="Probo inspecting system blueprint">
            <ProboCameo
              variant="process"
              sceneKey="discover"
              width={250}
              height={200}
              caption="Written scopes, weekly staging & 100% IP transfer"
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
            Engineering, pricing &amp; full IP handover standards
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
        </section>

        <section className="pv-subpage-band" aria-labelledby="about-editorial-heading">
          <div className="pv-surface-box pv-stack-lg">
            <span className="pv-work-bp-kicker">Verification &amp; editorial standards</span>
            <h2 id="about-editorial-heading" className="pv-subpage-h2 pv-m-0">
              Editorial, fact-checking &amp; AI review policy
            </h2>
            <p className="pv-card-p pv-card-p--wide">
              Every guide, cost tool, and case study on this site has a named author and reviewer. We follow{' '}
              <a
                href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
                target="_blank"
                rel="noopener"
                className="pv-inline-link"
              >
                Google Search Central content rules
              </a>{' '}
              and check app security against{' '}
              <a
                href="https://owasp.org/www-project-application-security-verification-standard/"
                target="_blank"
                rel="noopener"
                className="pv-inline-link"
              >
                OWASP ASVS checks
              </a>
              .
            </p>
            <p className="pv-card-p pv-card-p--wide">
              When we share client results, we cite exact dates and export files. Glitz &amp; Glamour Studio hit 266 clicks and 11,851 impressions over 90 days as of Dec 1, 2026. Rise Up Roofing hit 68 clicks and 24,081 impressions as of Oct 11, 2026. AI tools help us draft outlines, but a human engineer checks every code block and number before launch.
            </p>
            <p className="pv-card-p pv-card-p--wide">
              Each service page, cost calculator, and technical guide records its author, technical reviewer, and last-reviewed date in source control. When client repositories or Search Console exports change, we update published figures before release.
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
                  Browse technical guides
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Container>
    </SubpageLayout>
  );
}
