import Link from 'next/link';
import Container from '../../../../components/shared/Container';
import SubpageLayout from '../../../../components/shared/SubpageLayout';
import InlineText from '../../../../lib/inline-text';
import { getPublishedTools } from '../../../../content/tools';
import { getPageMeta } from '../../../../content/page-meta';
import { buildMetadata, buildCollectionPageSchema, buildBreadcrumbSchema } from '../../../../lib/seo';

export const metadata = buildMetadata({
  title: 'Software Cost Calculators & TCO Tools | Projekts Vision',
  ogTitle: getPageMeta('/tools')?.ogTitle,
  description:
    'Compare multi-subscription SaaS TCO and Apple or Google Wallet loyalty costs over 12 to 60 months with zero email gate and honest unknown-tool flags.',
  path: '/tools',
});

export default function ToolsPage() {
  const tools = getPublishedTools();
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Planning tools', href: '/tools' },
  ];

  return (
    <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={getPageMeta('/tools')?.evidence?.length}>
      <Container>
        <header className="pv-growth-hero">
          <span className="pv-eyebrow">Zero-gate 12–60 month cost tools</span>
          <h1 className="pv-subpage-h1">
            Free software cost calculators for custom builds and Wallet loyalty
          </h1>
          <p className="pv-subpage-lead">
            Our free calculators compare monthly software tools against an owned build over 12 to 60 months. There is zero email gate. Add every monthly or annual tool, mark which ones stay or go, isolate card fees, and view your cash total and break-even month right away.
          </p>
          <p>
            Low entry SaaS tiers often hide seat fees, annual add-ons, and unverified tool costs. Use both plain-language calculators below to test your real numbers before requesting a fixed quote.
          </p>
        </header>

        <div className="pv-growth-grid pv-growth-grid--two">
          {tools.map((t) => (
            <article className="pv-growth-card pv-stack-md" key={t.slug}>
              <div>
                <span className="pv-work-bp-kicker">
                  {t.mode === 'tco' ? 'Multi-subscription TCO.' : 'Wallet loyalty pass ROI.'}
                </span>
                <h2 className="pv-mt-4">
                  <Link href={`/tools/${t.slug}`}>{t.title}</Link>
                </h2>
              </div>
              <div className="pv-work-shot-wrap">
                <img
                  src={
                    t.mode === 'tco'
                      ? '/tools/tco-calculator-plate.webp'
                      : '/tools/wallet-calculator-plate.webp'
                  }
                  alt={
                    t.mode === 'tco'
                      ? 'Multi-subscription SaaS TCO and break-even calculator plate'
                      : 'Apple PassKit and Google Wallet loyalty cost calculator plate'
                  }
                  width={800}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  className="pv-work-shot-img"
                />
              </div>
              {t.questionAnswered ? (
                <p className="pv-card-p pv-card-p--text">
                  <strong>Question it answers:</strong> {t.questionAnswered}
                </p>
              ) : null}
              <p>{t.description}</p>
              <a className="pv-inline-link" href={`/tools/${t.slug}`}>
                Open {t.title}.
              </a>
            </article>
          ))}
        </div>

        <section className="pv-subpage-band" aria-labelledby="tools-how-heading">
          <h2 id="tools-how-heading" className="pv-subpage-h2">
            How to choose the right software cost calculator
          </h2>
          <p>
            Pick the calculator that fits your current buying question. Use the{' '}
            <a className="pv-inline-link" href="/tools/custom-software-tco-calculator">
              custom software TCO calculator
            </a>{' '}
            when comparing monthly or annual CRM, ERP, or portal subscriptions against a fixed-quote custom build. Use the{' '}
            <a className="pv-inline-link" href="/tools/wallet-loyalty-cost-calculator">
              Wallet loyalty cost calculator
            </a>{' '}
            when comparing a monthly loyalty app against Apple Wallet and Google Wallet passes tied to your own bookings.
          </p>

          <div className="pv-prose-table-wrap pv-mt-18">
            <table className="pv-comparison-table">
              <thead>
                <tr>
                  <th>Calculator</th>
                  <th>Question it answers</th>
                  <th>Core inputs you control</th>
                  <th>Paired playbook</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <a href="/tools/custom-software-tco-calculator">
                      Custom software TCO calculator
                    </a>
                  </td>
                  <td>Multi-subscription SaaS stack vs an owned custom web app, CRM, or ERP over 12–60 months.</td>
                  <td>Currency, 12/24/36/60-month horizon, replace/keep/unknown tool rows, payment fee isolation, build, migration, and care.</td>
                  <td>
                    <Link href="/blog/custom-software-vs-off-the-shelf-saas-tco-guide">
                      Custom vs SaaS TCO guide
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td>
                    <a href="/tools/wallet-loyalty-cost-calculator">
                      Wallet loyalty cost calculator
                    </a>
                  </td>
                  <td>Managed loyalty SaaS vs direct Apple PassKit and Google Wallet pass ownership.</td>
                  <td>Setup cost, monthly SaaS fee, Apple $99/yr fee, push/hosting cost, and staff scan hours.</td>
                  <td>
                    <Link href="/solutions/salon-loyalty-software">
                      Salon loyalty software blueprint
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <figure className="pv-prose-figure pv-mt-20">
            <img
              src="/diagrams/tools-cost-comparison-framework.svg"
              alt="Input and output comparison workflow for both free software cost calculators"
              width={1200}
              height={675}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="pv-fig-cap">
              How both calculators turn your subscription rows, seat counts, vendor fees, credential costs, and care budgets into a clean multi-year cash comparison.
            </figcaption>
          </figure>
        </section>

        <section className="pv-subpage-band" aria-labelledby="tools-checklist-heading">
          <h2 id="tools-checklist-heading" className="pv-subpage-h2">
            Input checklist: gather four numbers before you compare
          </h2>
          <p>
            Every cost model is only as honest as the numbers you feed into it. Grab these four figures from your current bills and team calendar so both sides share the same ground rules:
          </p>
          <ol className="pv-prose-ol">
            <li>
              <strong>Match the horizon and list every tool.</strong> Pick 12, 24, 36, or 60 months, add each recurring tool, and mark unverified tools as Unknown so they are never counted as $0 saved.
            </li>
            <li>
              <strong>Separate card-processing fees from software fees.</strong> Merchant processing rates continue either way, so toggle payment-processing rows separately from replaceable SaaS subscriptions.
            </li>
            <li>
              <strong>Count setup, migration, and staff hours.</strong> Include data cleanup, onboarding, and manual CSV copy time—the exact bottleneck{' '}
              <Link className="pv-inline-link" href="/case-studies/glitz-and-glamour-studio">
                Glitz &amp; Glamour Studio
              </Link>{' '}
              cut by auto-stamping Wallet passes when visits finish.
            </li>
            <li>
              <strong>Include direct account and care costs on the custom side.</strong> An owned build still needs cloud hosting and optional monthly care. Keep your own{' '}
              <a
                href="https://developer.apple.com/programs/"
                target="_blank"
                rel="noopener"
                className="pv-inline-link"
              >
                Apple Developer Program
              </a>{' '}
              ($99/year standard fee) and free{' '}
              <a
                href="https://developers.google.com/wallet"
                target="_blank"
                rel="noopener"
                className="pv-inline-link"
              >
                Google Wallet API
              </a>{' '}
              access in your own business name.
            </li>
          </ol>
        </section>

        <section className="pv-subpage-band pv-subpage-band--last" aria-labelledby="tools-boundaries-heading">
          <h2 id="tools-boundaries-heading" className="pv-subpage-h2">
            Scope boundaries: what calculators show vs a written fixed quote
          </h2>
          <p>
            When a small team fits a standard SaaS tool for 90% of daily work, renting often costs less over two years. Both calculators show that clearly. Owned code wins when seat fees punish growth or split tools force manual copy-paste across bookings, contracts, and billing.
          </p>
          <p>
            <InlineText text="Keep the limits in mind: neither tool guesses revenue lift or vendor price hikes. Nor does it replace a written project scope. For exact scope numbers, inspect our [fixed project quotes and monthly plans](/pricing), view [custom software development](/services/custom-software-development), try our free local-first Chrome capture studio [P-Snap](/products/p-snap), or [send us your brief](/contact) for a 1-day reply." />
          </p>
          <div className="pv-subpage-actions">
            <Link className="btn-secondary" href="/pricing">
              Fixed quotes &amp; monthly plans
            </Link>
            <Link className="btn-primary" href="/contact">
              Request a written scope
            </Link>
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
              name: 'Free software cost calculators',
              description:
                'Compare multi-subscription SaaS TCO and Apple or Google Wallet loyalty costs over 12 to 60 months with zero email gate and honest unknown-tool flags.',
              url: '/tools',
              items: tools.map((t) => ({ name: t.title, url: `/tools/${t.slug}` })),
            })
          ),
        }}
      />
    </SubpageLayout>
  );
}
