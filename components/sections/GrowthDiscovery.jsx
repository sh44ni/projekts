import Link from 'next/link';
import Container from '../shared/Container';

export default function GrowthDiscovery() {
  return (
    <section className="pv-section pv-section--spacious" aria-labelledby="specialist-heading">
      <Container>
        <span className="pv-eyebrow">Specialist builds, solutions &amp; tools</span>
        <h2 id="specialist-heading" className="pv-h2">
          Wallet loyalty passes, Next.js SEO audits &amp; cost calculators
        </h2>
        <p className="pv-section-intro">
          Most agencies bolt AI or search plugins onto rented SaaS apps. We build your SQL database,{' '}
          <a href="https://developer.apple.com/wallet/" target="_blank" rel="noopener">
            Apple PassKit
          </a>{' '}
          and Google Wallet loyalty cards, and{' '}
          <a href="https://nextjs.org/docs/app" target="_blank" rel="noopener">
            Next.js App Router
          </a>{' '}
          HTML as one clean stack. Every page follows{' '}
          <a
            href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
            target="_blank"
            rel="noopener"
          >
            Google Search Central
          </a>{' '}
          rules. Browse our <Link href="/solutions">industry solutions</Link> for{' '}
          <Link href="/solutions/salon-loyalty-software">salon loyalty software</Link>,{' '}
          <Link href="/solutions/roofing-construction-crm">roofing CRMs</Link>, and{' '}
          <Link href="/solutions/property-management-erp">property ERPs</Link>.
        </p>

        <figure className="pv-prose-figure">
          <img
            src="/diagrams/home-integrated-delivery.svg"
            alt="Custom software development and AI automation architecture linking web apps, Wallet passes, CRM, and SEO"
            width={1200}
            height={675}
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            How our web portals, Expo mobile apps, Apple &amp; Google Wallet passes, guarded AI tools, and technical SEO share one client-owned stack.
          </figcaption>
        </figure>

        <div className="pv-growth-grid">
          <article className="pv-growth-card">
            <h3>
              <Link href="/services/apple-google-wallet-development">Apple &amp; Google Wallet development</Link>
            </h3>
            <p>
              Issue lock-screen loyalty cards that auto-stamp when a booking completes, with silent APNs and Google Wallet updates.
            </p>
            <Link className="pv-inline-link" href="/tools/wallet-loyalty-cost-calculator">
              Run the Wallet loyalty cost calculator
            </Link>
          </article>

          <article className="pv-growth-card">
            <h3>
              <Link href="/services/nextjs-seo-audit">Next.js SEO audits &amp; fixes</Link>
            </h3>
            <p>
              Fix streamed hidden HTML, canonical mismatches, sitemap gaps, and Core Web Vitals directly inside your repository.
            </p>
            <Link className="pv-inline-link" href="/blog/check-nextjs-page-indexability">
              Read the Next.js indexability checklist
            </Link>
          </article>

          <article className="pv-growth-card">
            <h3>
              <Link href="/tools">Free software &amp; loyalty cost tools</Link>
            </h3>
            <p>
              Model 24-month custom build costs against recurring SaaS seat fees with transparent formulas and zero email gates.
            </p>
            <Link className="pv-inline-link" href="/tools/custom-software-tco-calculator">
              Open the custom software TCO calculator
            </Link>
          </article>
        </div>
      </Container>
    </section>
  );
}
