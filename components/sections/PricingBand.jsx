import Link from 'next/link';
import Section from '../shared/Section';
import PackageCards from '../ui/PackageCards';
import { getPublicCatalog } from '../../lib/catalog-public';

export default function PricingBand({ pricingApproved } = {}) {
  const catalog = getPublicCatalog({ pricingApproved });

  return (
    <Section
      id="pricing"
      rhythm="spacious"
      heading="A clear place to start"
      intro="Start with a focused website build or request a written fixed quote for a custom portal, CRM, or automation system. Zero hourly billing or surprise timesheets."
      headerAside={
        <Link href="/pricing" prefetch={false} className="pv-section-link">
          <span>Compare fixed quotes and monthly plans</span>
          <span aria-hidden="true">→</span>
        </Link>
      }
    >
      <span id="packages" className="pv-anchor-alias" aria-hidden="true" />
      <PackageCards
        catalog={catalog}
        pricingApproved={pricingApproved}
        showMonthlyBand={false}
      />
    </Section>
  );
}
