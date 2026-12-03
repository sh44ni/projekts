'use client';

import Link from 'next/link';

const CURRENCY_FORMATTERS = new Map();

function formatMoney(amount, currency = 'USD') {
  const code = typeof currency === 'string' && currency.trim() ? currency.trim().toUpperCase() : 'USD';
  const decimals = code === 'OMR' ? 3 : 0;
  const key = `${code}:${decimals}`;
  if (!CURRENCY_FORMATTERS.has(key)) {
    try {
      CURRENCY_FORMATTERS.set(
        key,
        new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: code,
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      );
    } catch {
      CURRENCY_FORMATTERS.set(key, null);
    }
  }
  const fmt = CURRENCY_FORMATTERS.get(key);
  const num = Number(amount) || 0;
  return fmt ? fmt.format(num) : `${code} ${num.toFixed(decimals)}`;
}

function CaseStudyCard({ card, onAction }) {
  return (
    <article className="probo-card probo-card--case" data-probo-card="caseStudy">
      <div className="probo-card-kicker">
        Verified project{card.location ? ` · ${card.location}` : ''}
      </div>
      <h4 className="probo-card-title">{card.client}</h4>
      <p className="probo-card-body">{card.headline || card.summary}</p>
      {card.href ? (
        <Link
          href={card.href}
          className="probo-card-link"
          onClick={() => onAction?.(card, 'open_case_study')}
        >
          View project details →
        </Link>
      ) : null}
    </article>
  );
}

function PackageCard({ card, onAction }) {
  return (
    <article className="probo-card probo-card--package" data-probo-card="package">
      <div className="probo-card-head">
        <span className="probo-card-kicker">Starting path</span>
        <span className="probo-card-badge">
          {card.startingPriceFormatted || 'Written fixed quote'}
        </span>
      </div>
      <h4 className="probo-card-title">{card.name}</h4>
      <p className="probo-card-body">{card.bestFit}</p>
      {Array.isArray(card.inclusions) && card.inclusions.length > 0 ? (
        <ul className="probo-card-list">
          {card.inclusions.slice(0, 3).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
      {card.ctaHref ? (
        <Link
          href={card.ctaHref}
          className="probo-card-link"
          onClick={() => onAction?.(card, 'open_package')}
        >
          {card.ctaLabel || 'Explore package'} →
        </Link>
      ) : null}
    </article>
  );
}

function CostComparisonCard({ card, onAction }) {
  const cur = card.currency || 'USD';
  const positiveSavings = Number(card.netSavings) > 0;
  return (
    <article className="probo-card probo-card--cost" data-probo-card="costComparison">
      <div className="probo-card-head">
        <span className="probo-card-kicker">
          {card.horizonMonths || 36}-month software estimate
        </span>
        <span className="probo-card-badge">
          {card.provenance === 'user_reported' ? 'User-reported' : 'Calculator model'}
        </span>
      </div>
      <div className="probo-card-metrics">
        <div>
          <span className="probo-card-metric-label">Current stack</span>
          <strong className="probo-card-metric-val">
            {formatMoney(card.existingTotal, cur)}
          </strong>
        </div>
        <div>
          <span className="probo-card-metric-label">Owned build</span>
          <strong className="probo-card-metric-val">
            {formatMoney(card.customTotal, cur)}
          </strong>
        </div>
        <div>
          <span className="probo-card-metric-label">
            {positiveSavings ? 'Est. net savings' : 'Est. difference'}
          </span>
          <strong className="probo-card-metric-val">
            {formatMoney(card.netSavings, cur)}
          </strong>
        </div>
      </div>
      {card.breakEvenMonth ? (
        <p className="probo-card-meta">Estimated break-even: Month {card.breakEvenMonth}</p>
      ) : null}
      {card.hasIncompleteEstimate ? (
        <p className="probo-card-warn">
          Incomplete estimate — {card.unknownCount || 1} tool(s) marked unknown and excluded from savings.
        </p>
      ) : null}
      {Number(card.paymentProcessingMonthly) > 0 ? (
        <p className="probo-card-meta">
          Card processing ({formatMoney(card.paymentProcessingMonthly, cur)}/mo) kept separate.
        </p>
      ) : null}
      <Link
        href="/tools/custom-software-tco-calculator"
        className="probo-card-link"
        onClick={() => onAction?.(card, 'open_calculator')}
      >
        Adjust numbers in TCO calculator →
      </Link>
    </article>
  );
}

function RoadmapCard({ card, onOpenReport, onAction }) {
  return (
    <article className="probo-card probo-card--roadmap" data-probo-card="roadmap">
      <div className="probo-card-kicker">Business Opportunity Report</div>
      <h4 className="probo-card-title">{card.title || 'Personalized Assessment'}</h4>
      {card.summary ? <p className="probo-card-body">{card.summary}</p> : null}
      <p className="probo-card-meta">
        {card.estimateNote ||
          'Planning estimate only — exact pricing is confirmed in a written fixed quote.'}
      </p>
      <div className="probo-card-actions">
        <button
          type="button"
          className="probo-card-btn"
          data-probo-open-report={card.reportId}
          onClick={() => {
            onAction?.(card, 'open_report');
            onOpenReport?.(card.reportId);
          }}
        >
          Open &amp; edit report
        </button>
      </div>
    </article>
  );
}

function ResourceCard({ card, onAction }) {
  return (
    <article className="probo-card probo-card--resource" data-probo-card="resource">
      <div className="probo-card-kicker">Helpful guide</div>
      <h4 className="probo-card-title">{card.title}</h4>
      {card.description ? <p className="probo-card-body">{card.description}</p> : null}
      {card.href ? (
        <Link
          href={card.href}
          className="probo-card-link"
          onClick={() => onAction?.(card, 'open_resource')}
        >
          Open page →
        </Link>
      ) : null}
    </article>
  );
}

function HandoffReviewCard({ card, onOpenHandoff, onAction }) {
  return (
    <article className="probo-card probo-card--handoff" data-probo-card="handoffReview">
      <div className="probo-card-kicker">Optional team review</div>
      <h4 className="probo-card-title">Ready to share with our team?</h4>
      <p className="probo-card-body">
        {card.summary ||
          'Review your details and choose whether to include your report or chat notes before sending.'}
      </p>
      <div className="probo-card-actions">
        <button
          type="button"
          className="probo-card-btn"
          onClick={() => {
            onAction?.(card, 'open_handoff');
            onOpenHandoff?.(card);
          }}
        >
          Review &amp; send inquiry
        </button>
      </div>
    </article>
  );
}

export default function ProboAdvisorCards({
  cards = [],
  onOpenReport,
  onOpenHandoff,
  onCardAction,
}) {
  if (!Array.isArray(cards) || cards.length === 0) return null;
  const visibleCards = cards.slice(0, 2);

  return (
    <div className="probo-cards-stack" data-probo-cards="">
      {visibleCards.map((card, idx) => {
        const key = `${card?.type || 'card'}-${card?.packageId || card?.caseId || card?.calculationId || card?.reportId || card?.resourceId || idx}`;
        switch (card?.type) {
          case 'caseStudy':
            return <CaseStudyCard key={key} card={card} onAction={onCardAction} />;
          case 'package':
            return <PackageCard key={key} card={card} onAction={onCardAction} />;
          case 'costComparison':
            return <CostComparisonCard key={key} card={card} onAction={onCardAction} />;
          case 'roadmap':
            return (
              <RoadmapCard
                key={key}
                card={card}
                onOpenReport={onOpenReport}
                onAction={onCardAction}
              />
            );
          case 'resource':
            return <ResourceCard key={key} card={card} onAction={onCardAction} />;
          case 'handoffReview':
            return (
              <HandoffReviewCard
                key={key}
                card={card}
                onOpenHandoff={onOpenHandoff}
                onAction={onCardAction}
              />
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
