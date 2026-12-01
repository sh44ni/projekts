import Link from 'next/link';
import Section from '../shared/Section';
import Reveal from '../shared/Reveal';
import { PRICING_CANONICAL_LONG } from '../../content/pricing';

export default function PricingBand() {
  return (
    <Section
      id="pricing"
      rhythm="compact"
      heading="Simple software pricing: fixed project quotes or monthly plans"
      intro={PRICING_CANONICAL_LONG}
      headerAside={
        <Link href="/pricing" prefetch={false} className="pv-section-link">
          <span>Compare fixed quotes &amp; monthly plans</span>
          <span aria-hidden="true">→</span>
        </Link>
      }
    >
      <Reveal className="pv-surface-box pv-pricing-banner">
        <p className="pv-pricing-banner-copy">
          <strong className="pv-pricing-banner-strong">Zero hourly billing or timesheets.</strong>{' '}
          Custom software, web apps, mobile apps, MVPs, UI/UX, and Next.js SEO audits use fixed milestone quotes. Ongoing technical SEO, Google and Meta Ads, and post-launch care run on flat monthly plans.
        </p>
        <Link href="/contact" prefetch={false} className="btn-secondary">
          <span>Request a written quote →</span>
        </Link>
      </Reveal>
    </Section>
  );
}
