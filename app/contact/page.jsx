import { Suspense } from 'react';
import Link from 'next/link';
import Container from '../../components/shared/Container';
import Reveal from '../../components/shared/Reveal';
import SubpageLayout from '../../components/shared/SubpageLayout';
import ContactSection from '../../components/sections/ContactSection';
import { PRICING_CANONICAL_LONG } from '../../content/pricing';
import { SITE } from '../../content/site';
import InlineText from '../../lib/inline-text';
import {
  buildBreadcrumbSchema,
  buildContactPageSchema,
  buildFaqSchema,
  buildMetadata,
} from '../../lib/seo';

export const metadata = buildMetadata({
  title: 'Contact Us | Scope Your Project | Projekts Vision',
  description:
    'Share your project goals with Projekts Vision for a written fixed project quote or monthly plan within 1 business day—zero hourly billing or lock-in.',
  path: '/contact',
  published: true,
});

const CONTACT_FAQS = [
  {
    question: 'How fast will someone reply after we submit a brief?',
    answer:
      'A senior engineering or growth lead replies within 1 business day with clarifying questions, recommended architecture options, and next steps for a written fixed project quote or monthly plan.',
  },
  {
    question: 'Can you sign an NDA before we share internal workflows or pitch decks?',
    answer:
      'Yes. Mention mutual confidentiality inside your brief or email, and we will execute an NDA before reviewing internal spreadsheets, system schemas, or private product roadmaps.',
  },
  {
    question: 'What details help make our initial fixed quote accurate?',
    answer:
      'Share the core problem or manual bottleneck, who uses the system (customers, staff, partners), existing software or URLs we should audit, and your target launch timeline.',
  },
  {
    question: 'Do we pay by the hour for discovery or ongoing work?',
    answer:
      'Never. We provide initial project scoping free of hourly billing, quote new builds as fixed milestone prices, and structure recurring SEO, paid ads, or maintenance on clear monthly contracts.',
  },
];

const ENGAGEMENT_BASICS = [
  {
    code: '01',
    title: 'Fixed quotes & monthly plans',
    detail:
      'New builds are quoted per project up front; ongoing SEO, ads, and support run on a monthly contract—never hourly billing.',
  },
  {
    code: '02',
    title: 'Direct senior team',
    detail:
      'Your brief goes straight to senior engineers and growth leads across the Americas, Oman, and Pakistan within 1 business day.',
  },
  {
    code: '03',
    title: '100% client ownership',
    detail:
      'Upon final payment under our agreement, your company owns all custom source code, Figma files, schemas, and ad accounts.',
  },
];

export default async function ContactPage({ searchParams }) {
  const resolved = (await searchParams) || {};
  const defaultService =
    typeof resolved.service === 'string' ? resolved.service : '';

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Contact', href: '/contact' },
  ];
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const contactSchema = buildContactPageSchema({
    title: 'Contact Projekts Vision',
    description:
      'Start a custom software, web or mobile app, MVP, AI automation, technical SEO, or Google & Meta Ads project.',
    url: '/contact',
  });
  const faqSchema = buildFaqSchema(CONTACT_FAQS);

  return (
    <SubpageLayout breadcrumbs={breadcrumbs}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Container>
        <header className="pv-subpage-hero-split" style={{ paddingBottom: '12px' }}>
          <div className="pv-subpage-hero-copy">
            <span className="pv-eyebrow">Direct senior response · 1 business day</span>
            <h1 className="pv-subpage-h1">
              Scope your project or book a technical audit
            </h1>
            <p className="pv-subpage-lead">
              Share your goals, workflow bottlenecks, or site URL. We reply within 1 business day with practical next steps and a written scope—fixed project quotes for new builds, monthly contracts for ongoing SEO, ads, or support.
            </p>
            <p className="pv-subpage-intro">
              <InlineText text={`${PRICING_CANONICAL_LONG} Explore our [engineering & growth services](/services), meet [our leadership team](/about), or review [the Glitz & Glamour Studio case study](/case-studies/glitz-and-glamour-studio) before reaching out via`} />{' '}
              <a href={`mailto:${SITE.email}`} className="pv-inline-link">
                {SITE.email}
              </a>
              .
            </p>
            <div className="pv-subpage-actions">
              <Link className="btn-secondary" href="/pricing">
                Read pricing policy
              </Link>
              <Link className="btn-secondary" href="/services">
                Browse all services
              </Link>
            </div>
          </div>

          <aside className="pv-surface-box" style={{ display: 'grid', gap: '12px', alignContent: 'start' }}>
            <span className="pv-work-bp-kicker">Operating hubs &amp; ownership</span>
            <h2 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--text)' }}>
              Direct engineering, zero lock-in
            </h2>
            <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.58 }}>
              Serving clients across the Americas, the Sultanate of Oman, and Pakistan. Upon final payment under our standard agreement, your company owns all custom source code, Figma designs, schemas, and ad accounts.
            </p>
            <p style={{ margin: 0, color: 'var(--lavender-hi, #EFE6FF)', fontSize: '0.88rem', lineHeight: 1.5 }}>
              Confidentiality: mutual NDA available before sharing internal workflows or private schemas.
            </p>
          </aside>
        </header>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="contact-basics-heading" style={{ paddingTop: '12px' }}>
          <h2 id="contact-basics-heading" className="pv-subpage-h2">
            How every engagement is structured
          </h2>
          <div className="pv-three-col-cards">
            {ENGAGEMENT_BASICS.map((step) => (
              <article key={step.code} className="pv-surface-box" style={{ display: 'grid', gap: '6px' }}>
                <span className="pv-work-bp-kicker">Standard {step.code}</span>
                <h3 style={{ margin: 0, fontSize: '1.08rem', color: 'var(--text)' }}>{step.title}</h3>
                <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.56 }}>
                  {step.detail}
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      </Container>

      <Suspense fallback={null}>
        <ContactSection defaultService={defaultService} />
      </Suspense>

      <Container>
        <Reveal as="section" className="pv-subpage-band pv-subpage-band--last" aria-labelledby="contact-faq-heading">
          <h2 id="contact-faq-heading" className="pv-subpage-h2">
            Scoping, NDA &amp; response questions
          </h2>
          <div className="pv-faq-grid">
            {CONTACT_FAQS.map((faq, idx) => (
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
        </Reveal>
      </Container>
    </SubpageLayout>
  );
}
