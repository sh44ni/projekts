import Link from 'next/link';
import ProboContextTrigger from './ProboContextTrigger';

const SUBSCRIPTION_POINTS = [
  'Monthly per-user fees rise every time you add staff or seasonal helpers.',
  'Customer bookings, contracts, and follow-ups sit in separate logins that rarely match your process.',
  'You pay for bundles of unused features while still exporting spreadsheets to fill gaps.',
  'Pricing tiers or features can change on a vendor schedule you do not control.',
];

const OWNED_SYSTEM_POINTS = [
  'One written fixed milestone quote agreed up front, with zero hourly timesheets.',
  '100% source code, design files, and database ownership transferred on final payment.',
  'Keep the affordable tools that already work well and replace only overlapping subscriptions.',
  'Workflows match how your staff quotes, books, bills, and follows up every day.',
];

export default function OwnershipComparison({
  showProboTrigger = true,
  headingTag: HeadingTag = 'h3',
  className = '',
}) {
  return (
    <div className={`pv-ownership-wrap${className ? ` ${className}` : ''}`}>
      <figure className="pv-ownership-diagram">
        <img
          src="/diagrams/custom-software-tco-calculator-model.svg"
          alt="24-month cost crossover model comparing per-seat SaaS subscriptions against an owned business software build"
          width={1200}
          height={675}
          loading="lazy"
          decoding="async"
        />
      </figure>

      <div className="pv-ownership-grid">
        <article className="pv-ownership-col pv-ownership-col--rented">
          <HeadingTag className="pv-ownership-title">
            Multiple disconnected subscriptions
          </HeadingTag>
          <ul className="pv-ownership-list">
            {SUBSCRIPTION_POINTS.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>

        <article className="pv-ownership-col pv-ownership-col--owned">
          <HeadingTag className="pv-ownership-title">
            A system built around your business
          </HeadingTag>
          <ul className="pv-ownership-list">
            {OWNED_SYSTEM_POINTS.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      </div>

      <div className="pv-ownership-footer">
        <p className="pv-ownership-note">
          Owning your software reduces unnecessary recurring tool fees, not every operating cost.
          Cloud hosting, domain registration, card payment-processing fees, AI or SMS usage, and
          store accounts (such as the $99/yr Apple Developer fee for Wallet passes) remain separate
          and transparent up front.
        </p>
        <div className="pv-goal-actions">
          <Link
            href="/tools/custom-software-tco-calculator"
            prefetch={false}
            className="btn-secondary"
          >
            <span>Compare software ownership costs</span>
          </Link>
          {showProboTrigger ? (
            <ProboContextTrigger
              label="Review your software costs with Probo"
              contextType="ownership"
              contextId="subscription-vs-owned"
              promptHint="Help me compare what we currently spend on monthly subscriptions against building software we own."
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
