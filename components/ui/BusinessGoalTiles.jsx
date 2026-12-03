import Link from 'next/link';
import { getPublicCatalog } from '../../lib/catalog-public';
import ProboContextTrigger from './ProboContextTrigger';

const GOAL_LINK_LABELS = {
  'get-online': 'See website & portal development',
  'grow-online': 'See local SEO & advertising',
  'work-smarter': 'See custom business systems',
  'own-more-spend-less': 'Compare software ownership costs',
};

export default function BusinessGoalTiles({
  headingTag: HeadingTag = 'h3',
  showProboTrigger = true,
  className = '',
}) {
  const { goals } = getPublicCatalog();

  return (
    <div className={`pv-goals-grid${className ? ` ${className}` : ''}`}>
      {goals.map((goal) => {
        const linkLabel = GOAL_LINK_LABELS[goal.id] || goal.ctaLabel;
        return (
          <article key={goal.id} className="pv-goal-tile">
            <div>
              <HeadingTag className="pv-goal-title">{goal.title}</HeadingTag>
              <p className="pv-goal-summary">{goal.summary}</p>
            </div>
            <div className="pv-goal-actions">
              <Link href={goal.primaryHref} prefetch={false} className="pv-goal-link">
                {linkLabel}
              </Link>
              {showProboTrigger ? (
                <ProboContextTrigger
                  label="Ask Probo"
                  contextType="goal"
                  contextId={goal.id}
                  promptHint={`I want to ${goal.title.toLowerCase()} for my business. What makes sense first?`}
                />
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}
