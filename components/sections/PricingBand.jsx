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
          <article key={model.id} className="pv-surface-box" style={{ display: 'grid', gap: '10px', alignContent: 'start' }}>
            <span className="pv-work-bp-kicker">{model.badge}</span>
            <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--text)' }}>{model.title}</h3>
            <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.94rem', lineHeight: 1.58 }}>
              {model.usedFor}
            </p>
            <p style={{ margin: 0, color: 'var(--lavender-hi, #EFE6FF)', fontSize: '0.88rem', lineHeight: 1.5 }}>
              {model.billing}
            </p>
          </article>
        ))}
      </Reveal>

      <Reveal className="pv-surface-box" style={{ marginTop: '18px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px 24px' }}>
        <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.94rem', lineHeight: 1.55 }}>
          <strong style={{ color: 'var(--text)' }}>No hourly billing, timesheets, or time-and-materials.</strong>{' '}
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
