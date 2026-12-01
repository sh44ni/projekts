import Link from 'next/link';
import Container from '../../components/shared/Container';
import SubpageLayout from '../../components/shared/SubpageLayout';
import InlineText from '../../lib/inline-text';
import { getPublishedTools } from '../../content/tools';
import { getPageMeta } from '../../content/page-meta';
import { buildMetadata, buildCollectionPageSchema, buildBreadcrumbSchema } from '../../lib/seo';

export const metadata = buildMetadata({
  title: 'Software Cost Calculators & TCO Tools | Projekts Vision',
  ogTitle: getPageMeta('/tools')?.ogTitle,
  description:
    'Use our free software cost calculators to compare 24-to-36-month custom software TCO and Apple or Google Wallet loyalty costs with zero email gate.',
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
          <span className="pv-eyebrow">Zero-gate 24–36 month cost tools</span>
          <h1 className="pv-subpage-h1">
            Free software cost calculators for custom builds and Wallet loyalty
          </h1>
          <p className="pv-subpage-lead">
            Our free software cost calculators let you compare recurring SaaS bills against owned software over 24 to 36 months with zero email gate. Enter your real seat counts, monthly fees, setup quotes, and staff admin hours. You see the full cash total, monthly drag, and break-even point right away.
          </p>
          <p>
            Low monthly SaaS prices often hide per-seat hikes, paid add-ons, and hours your team spends fixing CSV exports by hand. Use both tools below to test your own numbers before you pick a vendor or request a custom quote.
          </p>
        </header>

        <div className="pv-growth-grid pv-growth-grid--two">
          {tools.map((t) => (
            <article className="pv-growth-card" key={t.slug}>
              <h2>
                <Link href={`/tools/${t.slug}`}>{t.title}.</Link>
              </h2>
              <p>{t.description}</p>
              <Link className="pv-inline-link" href={`/tools/${t.slug}`}>
                Open the {t.title.toLowerCase()}.
              </Link>
            </article>
          ))}
        </div>

        <section className="pv-subpage-band" aria-labelledby="tools-how-heading">
          <h2 id="tools-how-heading" className="pv-subpage-h2">
            How to use both software cost calculators.
          </h2>
          <p>
            Pick the calculator that matches the choice on your desk today. Use the{' '}
            <Link className="pv-inline-link" href="/tools/custom-software-tco-calculator">
              custom software TCO calculator
            </Link>{' '}
            when your team is weighing per-seat CRM, ERP, or portal subscriptions against a one-time custom build. Use the{' '}
            <Link className="pv-inline-link" href="/tools/wallet-loyalty-cost-calculator">
              Wallet loyalty cost calculator
            </Link>{' '}
            when you want to compare a monthly loyalty app against direct Apple Wallet and Google Wallet passes tied to your own checkout or booking system.
          </p>

          <div className="pv-prose-table-wrap pv-mt-18">
            <table className="pv-comparison-table">
              <thead>
                <tr>
                  <th>Calculator.</th>
                  <th>Decision it answers.</th>
                  <th>Core inputs you control.</th>
                  <th>Paired playbook.</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <Link href="/tools/custom-software-tco-calculator">
                      Custom software TCO calculator.
                    </Link>
                  </td>
                  <td>Per-seat SaaS stack vs an owned custom web app, CRM, or ERP over 24–36 months.</td>
                  <td>Horizon, staff seats, SaaS base &amp; seat price, setup cost, support fee, and admin hours.</td>
                  <td>
                    <Link href="/blog/custom-software-vs-off-the-shelf-saas-tco-guide">
                      Custom vs SaaS 24-month TCO guide.
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td>
                    <Link href="/tools/wallet-loyalty-cost-calculator">
                      Wallet loyalty cost calculator.
                    </Link>
                  </td>
                  <td>Managed loyalty SaaS vs direct Apple PassKit and Google Wallet pass ownership.</td>
                  <td>Setup cost, monthly SaaS fee, Apple $99/yr fee, push/hosting cost, and staff scan hours.</td>
                  <td>
                    <Link href="/solutions/salon-loyalty-software">
                      Salon loyalty software blueprint.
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
              How both calculators turn your seat counts, vendor fees, credential costs, and staff hours into a clean 24-to-36-month cash comparison.
            </figcaption>
          </figure>
        </section>

        <section className="pv-subpage-band" aria-labelledby="tools-checklist-heading">
          <h2 id="tools-checklist-heading" className="pv-subpage-h2">
            Input checklist: gather four numbers before you compare.
          </h2>
          <p>
            Every cost model is only as honest as the numbers you feed into it. Grab these four figures from your current bills and team calendar so both sides share the same ground rules:
          </p>
          <ol className="pv-prose-ol">
            <li>
              <strong>Match the time window and team count.</strong> Run both options across the same 24-month or 36-month span, and enter the seat count your team will actually need next year—not just today.
            </li>
            <li>
              <strong>Count every recurring vendor charge.</strong> Add base plans, extra user seats, SMS or API tiers, onboarding fees, and paid webhook connectors together in one currency.
            </li>
            <li>
              <strong>Price your staff workaround hours.</strong> Count the hours cashiers or coordinators spend copying spreadsheets or scanning separate QR apps—the exact bottleneck{' '}
              <Link className="pv-inline-link" href="/case-studies/glitz-and-glamour-studio">
                Glitz &amp; Glamour Studio
              </Link>{' '}
              cut by auto-stamping Wallet passes when visits finish.
            </li>
            <li>
              <strong>Include direct account and care costs on the custom side.</strong> An owned build still carries cloud hosting, optional monthly care, and your own{' '}
              <a
                href="https://developer.apple.com/programs/"
                target="_blank"
                rel="noopener"
                className="pv-inline-link"
              >
                Apple Developer Program
              </a>{' '}
              ($99/year standard fee) plus free{' '}
              <a
                href="https://developers.google.com/wallet"
                target="_blank"
                rel="noopener"
                className="pv-inline-link"
              >
                Google Wallet API
              </a>{' '}
              issuer access so signing keys stay in your name.
            </li>
          </ol>
        </section>

        <section className="pv-subpage-band pv-subpage-band--last" aria-labelledby="tools-boundaries-heading">
          <h2 id="tools-boundaries-heading" className="pv-subpage-h2">
            Scope boundaries: what calculators show vs a written fixed quote.
          </h2>
          <p>
            When your team is small and a standard SaaS tool fits 90% of your daily flow, renting software often costs less over two years—and both calculators will show that clearly. Owned code wins when per-seat pricing penalizes growth or when split tools force manual double entry across bookings, contracts, and billing.
          </p>
          <p>
            <InlineText text="Keep the limits in mind: neither tool predicts revenue lift, guesses surprise vendor renewal hikes, or replaces a written engineering scope. When you want exact numbers for your own workflow, inspect our [fixed project quotes and monthly plans](/pricing), review [custom software development](/services/custom-software-development) and [Apple & Google Wallet development](/services/apple-google-wallet-development), or [send us your brief](/contact) for a written quote in one business day." />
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
                'Use our free software cost calculators to compare 24-to-36-month custom software TCO and Apple or Google Wallet loyalty costs with zero email gate.',
              url: '/tools',
              items: tools.map((t) => ({ name: t.title, url: `/tools/${t.slug}` })),
            })
          ),
        }}
      />
    </SubpageLayout>
  );
}
