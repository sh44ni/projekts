import Link from 'next/link';
import { getPublicCatalog } from '../../lib/catalog-public';
import ProboContextTrigger from './ProboContextTrigger';

export default function PackageCards({
  pricingApproved,
  showMonthlyBand = true,
  showProboTrigger = true,
  headingTag: HeadingTag = 'h3',
  className = '',
}) {
  const { packages } = getPublicCatalog({ pricingApproved });
  const projectPackages = packages.filter((pkg) => pkg.kind !== 'monthly');
  const monthlyPackage = packages.find((pkg) => pkg.kind === 'monthly');

  return (
    <div className={`pv-packages-wrap${className ? ` ${className}` : ''}`}>
      <div className="pv-packages-grid">
        {projectPackages.map((pkg) => {
          const isFeatured = pkg.id === 'business-growth';
          const priceDisplay = pkg.startingPriceFormatted || 'Written fixed quote';
          return (
            <article
              key={pkg.id}
              className={`pv-package-card${isFeatured ? ' pv-package-card--featured' : ''}`}
            >
              <div>
                <HeadingTag className="pv-package-name">{pkg.name}</HeadingTag>
                <p className="pv-package-fit">{pkg.bestFit}</p>

                <div className="pv-package-price-row">
                  <p className="pv-package-price">{priceDisplay}</p>
                  <p className="pv-package-policy">{pkg.pricingDisplayPolicy}</p>
                </div>

                <ul className="pv-package-list">
                  {pkg.inclusions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <details className="pv-package-scope">
                  <summary>Scope boundaries &amp; exclusions</summary>
                  <div className="pv-package-scope-body">
                    <div>
                      <p className="pv-package-scope-label">Included boundaries</p>
                      <ul>
                        {pkg.boundaries.map((boundary) => (
                          <li key={boundary}>{boundary}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="pv-package-scope-label">Not included by default</p>
                      <ul>
                        {pkg.exclusions.map((exclusion) => (
                          <li key={exclusion}>{exclusion}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </details>
              </div>

              <div className="pv-package-actions">
                <Link
                  href={pkg.ctaHref}
                  prefetch={false}
                  className={isFeatured ? 'btn-primary' : 'btn-secondary'}
                >
                  <span>{pkg.ctaLabel}</span>
                </Link>
                {showProboTrigger ? (
                  <ProboContextTrigger
                    label={`Ask Probo about ${pkg.name}`}
                    contextType="package"
                    contextId={pkg.id}
                    promptHint={`Is ${pkg.name} the right starting fit for my business, and what would it include?`}
                  />
                ) : null}
              </div>
            </article>
          );
        })}
      </div>

      {showMonthlyBand && monthlyPackage ? (
        <article className="pv-partnership-band" aria-label={monthlyPackage.name}>
          <div>
            <HeadingTag className="pv-package-name">{monthlyPackage.name}</HeadingTag>
            <p className="pv-package-fit">
              {monthlyPackage.eligibility} Paid media ad spend, cloud hosting, domain renewals,
              payment-processing fees, and API token usage stay billed directly by third-party
              providers.
            </p>
            <p className="pv-package-price pv-mt-12">
              {monthlyPackage.startingPriceFormatted || 'Written fixed monthly quote'}
            </p>
            <p className="pv-package-policy">{monthlyPackage.pricingDisplayPolicy}</p>
          </div>

          <div className="pv-package-actions">
            <ul className="pv-package-list pv-m-0">
              {monthlyPackage.inclusions.slice(0, 4).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="pv-goal-actions">
              <Link href={monthlyPackage.ctaHref} prefetch={false} className="btn-secondary">
                <span>{monthlyPackage.ctaLabel}</span>
              </Link>
              {showProboTrigger ? (
                <ProboContextTrigger
                  label="Ask Probo about monthly care"
                  contextType="package"
                  contextId={monthlyPackage.id}
                  promptHint="How does the optional Monthly Digital Partnership work after launch?"
                />
              ) : null}
            </div>
          </div>
        </article>
      ) : null}
    </div>
  );
}
