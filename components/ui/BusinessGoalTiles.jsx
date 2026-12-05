import Link from 'next/link';
import { getPublicCatalog } from '../../lib/catalog-public';
import ProboContextTrigger from './ProboContextTrigger';

const GOAL_LINK_LABELS = {
  'get-online': 'See website & portal development',
  'grow-online': 'See local SEO & advertising',
  'work-smarter': 'See custom business systems',
  'own-more-spend-less': 'Compare software ownership costs',
};

const GOAL_PLATES = {
  'get-online': {
    src: '/home/goal-get-online.webp',
    alt: 'Minimalist brushed titanium and smoked glass storefront slab on obsidian pedestal',
  },
  'grow-online': {
    src: '/home/goal-grow-online.webp',
    alt: 'Ascending matte obsidian architectural plinths with frosted optical prism',
  },
  'work-smarter': {
    src: '/home/goal-work-smarter.webp',
    alt: 'Precision machined gunmetal mechanism and smoked glass alignment blocks',
  },
  'own-more-spend-less': {
    src: '/home/goal-own-more.webp',
    alt: 'Milled titanium block beside solid smoked glass cube representing permanent ownership',
  },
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
        const plate = GOAL_PLATES[goal.id];
        return (
          <article key={goal.id} className="pv-goal-tile">
            {plate ? (
              <div className="pv-goal-media">
                <img
                  src={plate.src}
                  alt={plate.alt}
                  width={800}
                  height={500}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ) : null}
            <div className="pv-goal-body">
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
            </div>
          </article>
        );
      })}
    </div>
  );
}
