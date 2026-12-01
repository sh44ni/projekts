import Link from 'next/link';
import Section from '../shared/Section';
import Reveal from '../shared/Reveal';
import {
  PRICING_CANONICAL_LONG,
  PRICING_MODELS,
} from '../../content/pricing';

export default function PricingBand() {
  return (
    <Section
      id="pricing"
      rhythm="compact"
      heading="Simple pricing: fixed project quotes or monthly plans"
      intro={PRICING_CANONICAL_LONG}
      headerAside={
        <Link href="/pricing" prefetch={false} className="pv-section-link">
          <span>Full pricing policy</span>
          <span aria-hidden="true">→</span>
        </Link>
      }
    >
      <Reveal className="pv-two-col-cards">
        {PRICING_MODELS.map((model) => (
          <article key={model.id} className="pv-surface-box pv-surface-stack pv-surface-stack--lg">
            <span className="pv-work-bp-kicker">{model.badge}</span>
            <h3 className="pv-surface-title pv-surface-title--lg">{model.title}</h3>
            <p className="pv-surface-copy pv-surface-copy--lg">
              {model.usedFor}
            </p>
            <p className="pv-surface-note">
              {model.billing}
            </p>
          </article>
        ))}
      </Reveal>

      <Reveal className="pv-surface-box pv-pricing-banner">
        <p className="pv-pricing-banner-copy">
          <strong className="pv-pricing-banner-strong">No hourly billing, timesheets, or time-and-materials.</strong>{' '}
          Every new build ships under a fixed milestone quote; ongoing SEO, ads, and maintenance run on a monthly contract.
        </p>
        <Link href="/pricing" prefetch={false} className="btn-secondary">
          <span>Read pricing policy</span>
          <span aria-hidden="true">→</span>
        </Link>
      </Reveal>
    </Section>
  );
}
