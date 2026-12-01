'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRightIcon } from '../work/WorkStaticPrimitives';

const CATEGORIES = ['All', 'Software & MVP', 'Mobile & AI', 'SEO & Ads'];

/**
 * Filterable engineering & growth articles grid mirroring the FAQ pill UX.
 */
export default function BlogDirectory({ posts = [] }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const counts = CATEGORIES.reduce((acc, cat) => {
    acc[cat] = cat === 'All' ? posts.length : posts.filter((p) => p.category === cat).length;
    return acc;
  }, {});

  const visible =
    activeCategory === 'All' ? posts : posts.filter((post) => post.category === activeCategory);

  return (
    <div>
      <div className="pv-blog-filters" role="tablist" aria-label="Filter articles by topic">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            className={`pv-filter-pill${activeCategory === category ? ' is-active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category} ({counts[category] || 0})
          </button>
        ))}
      </div>

      <div key={activeCategory} className="pv-two-col-cards pv-blog-grid-enter">
        {visible.map((post) => {
          const displayDate = post.updatedAt || post.publishedAt;
          return (
            <article key={post.slug} className="pv-surface-box" style={{ display: 'grid', gap: '12px', alignContent: 'space-between' }}>
              <div style={{ display: 'grid', gap: '10px' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <span className="pv-work-bp-kicker">
                    {post.category || 'Engineering note'}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                    {post.readingTime}
                    {displayDate ? ` · ${displayDate}` : ''}
                  </span>
                </div>

                <h3 style={{ margin: 0, fontSize: '1.18rem', lineHeight: 1.32, color: 'var(--text)' }}>
                  <Link
                    href={`/blog/${post.slug}`}
                    style={{ color: 'inherit', textDecoration: 'none' }}
                  >
                    {post.title}
                  </Link>
                </h3>

                <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.94rem', lineHeight: 1.58 }}>
                  {post.excerpt}
                </p>

                {Array.isArray(post.takeaways) && post.takeaways[0] ? (
                  <p
                    style={{
                      margin: 0,
                      padding: '10px 12px',
                      borderRadius: '10px',
                      background: 'rgba(185, 166, 255, 0.05)',
                      border: '1px solid rgba(185, 166, 255, 0.14)',
                      fontSize: '0.82rem',
                      color: 'var(--lavender)',
                      lineHeight: 1.48,
                    }}
                  >
                    Key takeaway: {post.takeaways[0]}
                  </p>
                ) : null}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '6px' }}>
                <Link className="pv-work-bp-link" href={`/blog/${post.slug}`}>
                  <span>Read guide: {post.title}</span>
                  <ArrowRightIcon />
                </Link>
                {post.authorName ? (
                  <span className="pv-work-tag">{post.authorName}</span>
                ) : post.diagramSteps || post.diagram?.steps?.length ? (
                  <span className="pv-work-tag">{post.diagramSteps || post.diagram?.steps?.length}-step diagram</span>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
