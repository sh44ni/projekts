import Link from 'next/link';
import Container from '../../components/shared/Container';
import ProboCameo from '../../components/shared/ProboCameo';
import Reveal from '../../components/shared/Reveal';
import SubpageLayout from '../../components/shared/SubpageLayout';
import InlineText from '../../lib/inline-text';
import LeadershipSection from '../../components/about/LeadershipSection';
import ClientsStrip from '../../components/sections/ClientsStrip';
import { ArrowRightIcon } from '../../components/work/WorkStaticPrimitives';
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
    'Meet the engineering and growth team behind Projekts Vision delivering custom software, AI automation, technical SEO, and paid ads since 2021.',
  path: '/about',
  published: true,
});

const OPERATING_PRINCIPLES = [
  {
    code: '01',
    title: 'Direct Senior Engineering',
    detail:
      'Every product, automation workflow, and search architecture is designed and shipped by senior engineers—zero handoffs to junior account layers.',
  },
  {
    code: '02',
    title: 'Unified Product & Acquisition',
    detail:
      'Clean semantic HTML, server-rendered Core Web Vitals, technical SEO, Google Ads, and Meta CAPI tracking are built alongside the application from week one.',
  },
  {
    code: '03',
    title: '100% Code & Infrastructure Ownership',
    detail:
      'Upon completion under our agreement, clients own every repository, database schema, Wallet pass key, ad account, and cloud configuration without vendor lock-in.',
  },
  {
    code: '04',
    title: 'Measured Verification Over Hypotheticals',
    detail:
      'We publish exact Google Search Console windows, technical audit pass counts, and verified production routes rather than synthetic projections.',
  },
];

const DELIVERY_PILLARS = [
  {
    code: '01 · Build',
    title: 'Custom software, web portals, mobile apps & MVPs',
    body:
      'Full-stack TypeScript, Next.js, Python, PostgreSQL, and React Native / Expo products scoped on written fixed project quotes tailored to your workflow—built for complete code ownership.',
    links: [
      { label: 'Custom software', href: '/services/custom-software-development' },
      { label: 'Web applications', href: '/services/web-application-development' },
      { label: 'MVP development', href: '/services/mvp-development' },
      { label: 'Mobile apps & Wallet', href: '/services/mobile-app-development' },
      { label: 'UI/UX design', href: '/services/product-design' },
    ],
  },
  {
    code: '02 · Automate',
    title: 'Schema-validated AI workflows with staff takeover',
    body:
      'Multimodal intake triage, grounded booking concierges, and CRM integrations enforcing strict schema checks and one-click human handoff rather than unguarded chat wrappers.',
    links: [
      { label: 'AI automation services', href: '/services/ai-automation' },
      { label: 'See Kitty 2.0 in action', href: '/case-studies/glitz-and-glamour-studio' },
    ],
  },
  {
    code: '03 · Grow',
    title: 'Engineering-led technical SEO & attribution-verified ads',
    body:
      'Server-rendered landing architecture, structured schema, local search hubs, Google Ads, and Meta Conversions API tracking run on straightforward monthly contracts with zero hourly billing.',
    links: [
      { label: 'Technical SEO services', href: '/services/search-engine-optimization' },
      { label: 'Google & Meta Ads', href: '/services/paid-advertising' },
      { label: 'View pricing policy', href: '/pricing' },
    ],
  },
];

export default function AboutPage() {
  const caseStudies = getPublishedCaseStudies();
  const pageTitle = `About ${SITE.name} — Software Development Company Since ${FOUNDED_YEAR}`;
  const pageDescription =
    'Full-stack software development, AI workflow automation, technical SEO, and attribution-backed growth built across the Americas, Oman, and Pakistan.';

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
              About {SITE.name} · Est. {FOUNDED_YEAR}
            </span>
            <h1 className="pv-subpage-h1">
              Software development company engineering apps, AI workflows &amp; search growth since {FOUNDED_YEAR}
            </h1>
            <p className="pv-subpage-lead">
              Senior product designers, full-stack engineers, and search specialists building owned software infrastructure under one roof—with zero junior handoffs and zero hourly billing.
            </p>
            <p className="pv-subpage-intro">
              <InlineText
                text={`Operating across the Americas, the Sultanate of Oman, and Pakistan since ${FOUNDED_YEAR}, we partner with founders and growing operations teams on [custom software](/services/custom-software-development), [web](/services/web-application-development) and [mobile platforms](/services/mobile-app-development), guarded [AI workflows](/services/ai-automation), and compounding [technical SEO](/services/search-engine-optimization) & [paid acquisition](/services/paid-advertising).`}
              />
            </p>
            <div className="pv-subpage-actions">
              <Link className="btn-primary" href="/contact">
                Start a project
              </Link>
              <Link className="btn-secondary" href="/pricing">
                Read pricing policy
              </Link>
            </div>
          </div>

          <aside className="pv-subpage-visual-card" aria-label="Probo inspecting system blueprint">
            <ProboCameo
              variant="process"
              sceneKey="discover"
              width={250}
              height={200}
              caption="Discovery, architecture clarity & full client handover"
              priority
              mobileStatic
            />
          </aside>
        </header>

        {/* CONFIRM: Add founder origin story (200-300 words), 2021-2026 milestone timeline, team photos, LinkedIn URLs, and registered office address once approved by ownership. */}
        <LeadershipSection />

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="about-principles-heading">
          <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
            How we operate
          </span>
          <h2 id="about-principles-heading" className="pv-subpage-h2">
            Architecture, growth &amp; handover standards
          </h2>
          <div className="pv-two-col-cards">
            {OPERATING_PRINCIPLES.map((item) => (
              <article key={item.code} className="pv-surface-box" style={{ display: 'grid', gap: '8px' }}>
                <span className="pv-work-bp-kicker">Standard {item.code}</span>
                <h3 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--text)' }}>{item.title}</h3>
                <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.58 }}>{item.detail}</p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="about-pillars-heading">
          <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
            Integrated practice
          </span>
          <h2 id="about-pillars-heading" className="pv-subpage-h2">
            Build, Automate &amp; Grow under one technical roadmap
          </h2>
          <div className="pv-three-col-cards">
            {DELIVERY_PILLARS.map((pillar) => (
              <article key={pillar.code} className="pv-surface-box" style={{ display: 'grid', gap: '12px', alignContent: 'space-between' }}>
                <div style={{ display: 'grid', gap: '8px' }}>
                  <span className="pv-work-bp-kicker">{pillar.code}</span>
                  <h3 style={{ margin: 0, fontSize: '1.14rem', color: 'var(--text)' }}>{pillar.title}</h3>
                  <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.94rem', lineHeight: 1.58 }}>{pillar.body}</p>
                </div>
                <div className="pv-work-tags">
                  {pillar.links.map((item) => (
                    <Link
                      key={item.href + item.label}
                      href={item.href}
                      className="pv-filter-pill"
                      style={{ textDecoration: 'none' }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </Container>

      <ClientsStrip clients={CLIENTS} />

      <Container>
        <Reveal as="section" className="pv-subpage-band pv-subpage-band--last" aria-labelledby="about-entity-heading">
          <div className="pv-two-col-cards">
            <div className="pv-surface-box" style={{ display: 'grid', gap: '10px' }}>
              <span className="pv-work-bp-kicker">Company contact</span>
              <h2 id="about-entity-heading" className="pv-subpage-h2" style={{ margin: 0 }}>
                Studio &amp; contact details
              </h2>
              <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.6 }}>
                Studio: <strong style={{ color: 'var(--text)' }}>{SITE.name}</strong>
              </p>
              <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.6 }}>
                Operating hubs: <strong style={{ color: 'var(--text)' }}>Americas · Sultanate of Oman · Pakistan</strong>
              </p>
              <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.6 }}>
                Direct contact:{' '}
                <a href={`mailto:${SITE.email}`} style={{ color: 'var(--text)' }}>
                  {SITE.email}
                </a>
              </p>
              {/* CONFIRM: Add registered street address, corporate registration number, and official social URLs once confirmed. */}
              {caseStudies.length ? (
                <div className="pv-work-tags" style={{ marginTop: '4px' }}>
                  {caseStudies.map((cs) => (
                    <Link
                      key={cs.slug}
                      href={`/case-studies/${cs.slug}`}
                      className="pv-filter-pill"
                      style={{ textDecoration: 'none' }}
                    >
                      {cs.client} Case Study
                    </Link>
                  ))}
                  <Link href="/services" className="pv-filter-pill" style={{ textDecoration: 'none' }}>
                    All 8 Services
                  </Link>
                </div>
              ) : null}
            </div>

            <div className="pv-surface-box" style={{ display: 'grid', gap: '12px', alignContent: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--text)' }}>
                Planning a fixed-quote software build or monthly growth plan?
              </h3>
              <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.6 }}>
                New software builds run on written fixed project quotes and ongoing work runs on predictable monthly contracts—zero hourly billing. Share your goals and our senior leads reply within 1 business day.
              </p>
              <div className="pv-subpage-actions">
                <Link className="btn-primary" href="/contact">
                  Start a project
                </Link>
                <Link className="btn-secondary" href="/blog">
                  Read guides
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </SubpageLayout>
  );
}
