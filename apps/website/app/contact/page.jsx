import Link from 'next/link';
import Container from '../../../../components/shared/Container';
import Reveal from '../../../../components/shared/Reveal';
import SubpageLayout from '../../../../components/shared/SubpageLayout';
import ContactSection from '../../../../components/sections/ContactSection';
import { getPageMeta } from '../../../../content/page-meta';
import { SITE } from '../../../../content/site';
import InlineText from '../../../../lib/inline-text';
import {
  buildBreadcrumbSchema,
  buildContactPageSchema,
  buildFaqSchema,
  buildMetadata,
} from '../../../../lib/seo';

export const metadata = buildMetadata({
  title: 'Custom Software Quote & Project Scope | Projekts Vision',
  ogTitle: getPageMeta('/contact')?.ogTitle,
  description:
    'Request a custom software quote or technical audit from Projekts Vision. Senior leads reply in 1 business day with written fixed scopes and zero lock-in.',
  path: '/contact',
  published: true,
});

const CONTACT_FAQS = [
  {
    question: 'How fast will someone reply after we send a brief?',
    answer:
      'A senior engineering or search lead replies within 1 business day from info@projektsvision.com with clear questions, architecture options, and next steps. You can also call or text our US & Canada toll-free line at +1 (888) 516-1318.',
  },
  {
    question: 'Can you sign a mutual NDA before we share private files?',
    answer:
      'Yes. Mention confidentiality in your note or email. We execute a mutual NDA before you share internal spreadsheets, SQL schemas, or product roadmaps.',
  },
  {
    question: 'What details help make our custom software quote accurate?',
    answer:
      'Share the daily bottleneck, the user roles involved, any live URLs or APIs we must connect, and your target launch date. Two short paragraphs are plenty to start.',
  },
  {
    question: 'Do you charge for initial project scoping or bill by the hour?',
    answer:
      'Never. Initial scoping is free. New builds use a written fixed project quote, and ongoing SEO, paid ads, or care run on a flat monthly contract.',
  },
  {
    question: 'Can we book a focused audit before committing to a full build?',
    answer:
      'Yes. If you already run a live site or app, you can start with a fixed-price Next.js SEO audit or architecture review before scoping larger milestones.',
  },
  {
    question: 'Who owns the source code, designs, and ad accounts?',
    answer:
      'Upon final payment under our agreement, your company owns 100% of custom source code, Figma files, Wallet signing keys, and Google or Meta ad accounts.',
  },
];

const SCOPING_CHECKLIST = [
  {
    code: '01',
    title: 'Core bottleneck & goal',
    detail:
      'Name the manual task slowing your staff down—such as re-typing leads, chasing PDF signatures, or losing mobile search traffic.',
  },
  {
    code: '02',
    title: 'Users & role boundaries',
    detail:
      'List who logs in—customers, field crews, front-desk staff, landlords, or admins—and what each role can view or approve.',
  },
  {
    code: '03',
    title: 'Existing URLs, sheets & APIs',
    detail:
      'Include your current domain, spreadsheets to migrate, or tools to sync such as Stripe, Apple PassKit, Google Wallet, or Resend.',
  },
  {
    code: '04',
    title: 'Phase 1 must-haves vs later',
    detail:
      'Tell us which workflow must launch first and what can wait for Phase 2 so your initial fixed quote stays lean.',
  },
];

const TRACK_INPUT_ROWS = [
  [
    '[Custom software & CRMs](/services/custom-software-development).',
    'Current sheets, user roles, approval rules, and PDF or tax outputs.',
    'Written milestone scope, SQL map & fixed project quote.',
  ],
  [
    '[Wallet loyalty passes](/services/apple-google-wallet-development).',
    'Stamp or point rules, booking or POS trigger, and issuer status.',
    'Pass flow plan, webhook design & fixed build quote.',
  ],
  [
    '[AI workflow automation](/services/ai-automation).',
    'Sample chats or files, allowed tools, and staff review points.',
    'Schema-checked tool spec, takeover flow & fixed quote.',
  ],
  [
    '[Next.js SEO & paid ads](/services/nextjs-seo-audit).',
    'Live domain URL, top buyer pages, Next.js version, and target cities.',
    'SSR diagnostic notes & fixed audit or flat monthly plan.',
  ],
];

const PACKAGE_TO_GOAL = {
  'business-launch': 'get-online',
  'business-growth': 'grow-online',
  'custom-business-solutions': 'work-smarter',
  'monthly-partnership': 'grow-online',
};

export default async function ContactPage({ searchParams }) {
  const resolved = (await searchParams) || {};
  const defaultService =
    typeof resolved.service === 'string' ? resolved.service : '';
  const pkgKey =
    typeof resolved.package === 'string' ? resolved.package.trim().toLowerCase() : '';
  const defaultGoal =
    typeof resolved.goal === 'string' && resolved.goal.trim()
      ? resolved.goal.trim()
      : PACKAGE_TO_GOAL[pkgKey] || '';

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Contact', href: '/contact' },
  ];
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const contactSchema = buildContactPageSchema({
    title: 'Request a Custom Software Quote — Projekts Vision',
    description:
      'Request a written custom software quote, Next.js SEO audit, Wallet pass build, or monthly growth plan from Projekts Vision.',
    url: '/contact',
  });
  const faqSchema = buildFaqSchema(CONTACT_FAQS);

  return (
    <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={getPageMeta('/contact')?.evidence?.length}>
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
        <header className="pv-subpage-hero-split pv-contact-hero-split">
          <div className="pv-subpage-hero-copy">
            <span className="pv-eyebrow">Senior reply in 1 business day · Zero hourly billing</span>
            <h1 className="pv-subpage-h1">
              Request a custom software quote or technical audit
            </h1>
            <p className="pv-subpage-lead">
              Share your goals, workflow bottleneck, or live site URL to get a written custom software quote or monthly growth plan within 1 business day. Initial scoping is free, mutual NDAs are ready before you share private files, and we never bill by the hour.
            </p>
            <p className="pv-subpage-intro">
              <InlineText text="Compare all 10 tracks on our [software & growth services hub](/services), model 24-month budgets in the [custom software TCO calculator](/tools/custom-software-tco-calculator), call our US & Canada toll-free line at" />{' '}
              <a href={`tel:${SITE.phoneE164}`} className="pv-inline-link" data-placement="contact_hero_phone">
                {SITE.phone}
              </a>
              , or write directly to{' '}
              <a href={`mailto:${SITE.email}`} className="pv-inline-link">
                {SITE.email}
              </a>
              .
            </p>
            <div className="pv-subpage-actions">
              <a className="btn-secondary" href={`tel:${SITE.phoneE164}`} data-placement="contact_hero_cta">
                Call {SITE.phone}
              </a>
              <Link className="btn-secondary" href="/pricing">
                Compare fixed quotes &amp; monthly plans
              </Link>
              <Link className="btn-secondary" href="/services">
                Browse all 10 services
              </Link>
            </div>
          </div>

          <aside className="pv-surface-box pv-surface-stack">
            <span className="pv-work-bp-kicker">Direct senior review &amp; IP custody</span>
            <h2 className="pv-surface-title">
              No sales queue, no vendor lock-in
            </h2>
            <p className="pv-surface-copy">
              Your brief goes straight to our founders and technical leads across the Americas, Oman, and Pakistan. Upon final payment, your company owns 100% of source code, Figma files, Wallet keys, and ad accounts.
            </p>
            <p className="pv-surface-note">
              Need an NDA first? Note it in the form and we will sign a mutual NDA before reviewing internal records.
            </p>
          </aside>
        </header>
      </Container>

      <ContactSection
        defaultService={defaultService}
        defaultOffer={typeof resolved.offer === 'string' ? resolved.offer : ''}
        defaultGoal={defaultGoal}
        heading="Send your project brief or audit URL"
      />

      <Container>
        <Reveal as="section" className="pv-subpage-band" aria-labelledby="contact-checklist-heading">
          <span className="pv-work-bp-kicker pv-kicker-mb-8">
            Practical preparation guide
          </span>
          <h2 id="contact-checklist-heading" className="pv-subpage-h2">
            What to share for an accurate custom software quote
          </h2>
          <p className="pv-card-p--intro">
            Vague briefs force agencies to pad estimates with guesswork. Sharing four simple inputs lets our engineers separate Phase 1 essentials from optional extras on day one.
          </p>

          <div className="pv-two-col-cards">
            {SCOPING_CHECKLIST.map((step) => (
              <article key={step.code} className="pv-surface-box pv-stack-sm">
                <span className="pv-work-bp-kicker">Input {step.code}</span>
                <h3 className="pv-card-h pv-card-h--md">{step.title}</h3>
                <p className="pv-card-p">{step.detail}</p>
              </article>
            ))}
          </div>

          <div className="pv-prose-table-wrap pv-mt-20">
            <table className="pv-comparison-table">
              <thead>
                <tr>
                  <th>Project track</th>
                  <th>Helpful details to include</th>
                  <th>What you receive in 1 business day</th>
                </tr>
              </thead>
              <tbody>
                {TRACK_INPUT_ROWS.map((row) => (
                  <tr key={row[0]}>
                    <td>
                      <strong className="pv-text-link">
                        <InlineText text={row[0]} />
                      </strong>
                    </td>
                    <td>{row[1]}</td>
                    <td>{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <figure className="pv-prose-figure pv-mt-20">
            <img
              src="/diagrams/contact-scoping-workflow.svg"
              alt="Four-step custom software quote workflow from mutual NDA and senior review to a written fixed proposal"
              width={1200}
              height={675}
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              Our four-step intake process: submit a brief or request a mutual NDA, review architecture with senior leads within 1 business day, lock a fixed milestone quote, and ship via weekly staging.
            </figcaption>
          </figure>

          <figure className="pv-cs-figure pv-mt-20">
            <div className="pv-work-shot-wrap">
              <img
                src="/pricing/scope-milestone-plate.webp"
                alt="Written milestone scope plate showing Phase 1 deliverables, staging sign-off gates, and source custody"
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
                className="pv-work-shot-img"
              />
            </div>
            <figcaption className="pv-cs-figcaption">
              Sample milestone proposal format delivered in 1 business day, separating Phase 1 launch deliverables from optional Phase 2 additions.
            </figcaption>
          </figure>
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="contact-privacy-heading">
          <div className="pv-surface-box pv-stack-lg">
            <span className="pv-work-bp-kicker">Confidentiality, audits &amp; data minimization</span>
            <h2 id="contact-privacy-heading" className="pv-subpage-h2 pv-m-0">
              How our 1-day response, mutual NDA &amp; data privacy work
            </h2>
            <p className="pv-card-p pv-card-p--wide">
              Following{' '}
              <a
                href="https://owasp.org/www-project-top-10-privacy-risks/"
                target="_blank"
                rel="noopener"
                className="pv-inline-link"
              >
                OWASP privacy and data-minimization principles
              </a>
              , our intake form asks only for your name, work email, and business goal, with optional fields for business name, website URL, phone, and brief. Do not paste live API keys, passwords, or customer PII into the form—if we need to inspect private spreadsheets or schemas, we sign a mutual NDA first and set up restricted read-only access.
            </p>
            <p className="pv-card-p pv-card-p--wide">
              For search and migration reviews, we inspect live HTTP status codes, canonical tags, and server HTML in line with{' '}
              <a
                href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes"
                target="_blank"
                rel="noopener"
                className="pv-inline-link"
              >
                Google Search Central technical audit guidance
              </a>{' '}
              before quoting fixes. Read our <Link href="/privacy" className="pv-inline-link">privacy policy</Link> for how enquiry records are stored, or inspect real shipped outcomes in the{' '}
              <Link href="/case-studies/glitz-and-glamour-studio" className="pv-inline-link">
                Glitz &amp; Glamour Studio case study
              </Link>{' '}
              and <Link href="/tools/wallet-loyalty-cost-calculator" className="pv-inline-link">Wallet loyalty cost calculator</Link>.
            </p>
          </div>
        </Reveal>

        <Reveal as="section" className="pv-subpage-band pv-subpage-band--last" aria-labelledby="contact-faq-heading">
          <h2 id="contact-faq-heading" className="pv-subpage-h2">
            Frequently asked questions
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
