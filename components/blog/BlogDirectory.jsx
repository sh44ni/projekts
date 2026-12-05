'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRightIcon } from '../work/WorkStaticPrimitives';

const AUDIENCE_FILTERS = [
  { id: 'all', label: 'All Guides' },
  { id: 'business', label: 'Business Guides' },
  { id: 'technical', label: 'Technical Guides' },
];

/**
 * Accessible Guides directory with All / Business / Technical filter buttons.
 * All 21 guide links remain rendered in initial SSR HTML (default All active,
 * non-matching items hidden client-side via the native `hidden` attribute).
 */
export default function BlogDirectory({ clusters = [] }) {
  const [activeAudience, setActiveAudience] = useState('all');

  const allPosts = clusters.flatMap((c) => c.posts || []);
  const counts = {
    all: allPosts.length,
    business: allPosts.filter((p) => p.guideAudience === 'business').length,
    technical: allPosts.filter((p) => p.guideAudience === 'technical').length,
  };

  return (
    <div>
      <div className="pv-blog-filters" role="group" aria-label="Filter guides by audience">
        {AUDIENCE_FILTERS.map((filter) => (
          <button
            key={filter.id}
            type="button"
            aria-pressed={activeAudience === filter.id}
            className={`pv-filter-pill${activeAudience === filter.id ? ' is-active' : ''}`}
            onClick={() => setActiveAudience(filter.id)}
          >
            {filter.label} ({counts[filter.id] || 0})
          </button>
        ))}
      </div>

      {clusters.map((cluster) => {
        const visibleInCluster = (cluster.posts || []).filter(
          (p) => activeAudience === 'all' || p.guideAudience === activeAudience
        );
        return (
          <section
            key={cluster.key}
            className="pv-subpage-band"
            aria-labelledby={cluster.id}
            hidden={visibleInCluster.length === 0}
          >
            <span className="pv-work-bp-kicker pv-kicker-mb-8">
              {cluster.key} · {visibleInCluster.length} guides.
            </span>
            <h2 id={cluster.id} className="pv-subpage-h2">
              {cluster.title}
            </h2>
            <p className="pv-card-p--subwide">
              {cluster.intro}
            </p>
            <div className="pv-two-col-cards">
              {(cluster.posts || []).map((post) => {
                const displayDate = post.updatedAt || post.publishedAt;
                const isPillar = cluster.pillarSlug === post.slug;
                const isMatch =
                  activeAudience === 'all' || post.guideAudience === activeAudience;
                const audienceLabel =
                  post.guideAudience === 'business' ? 'Business guide' : 'Technical guide';

                return (
                  <article
                    key={post.slug}
                    className="pv-surface-box pv-stack-lg pv-stack-between"
                    hidden={!isMatch}
                  >
                    <div className="pv-stack-md">
                      {post.image ? (
                        <div className="pv-work-shot-wrap">
                          <img
                            src={post.image}
                            alt={post.title}
                            width={800}
                            height={500}
                            loading="lazy"
                            decoding="async"
                            className="pv-work-shot-img"
                          />
                        </div>
                      ) : null}

                      <div className="pv-banner-row pv-banner-row--gap12">
                        <span className="pv-work-bp-kicker">
                          {isPillar
                            ? `${cluster.key} · Pillar guide.`
                            : `${audienceLabel} · ${post.category || cluster.key}.`}
                        </span>
                        <span className="pv-card-p pv-card-p--sm">
                          {post.readingTime}
                          {displayDate ? ` · ${displayDate}.` : '.'}
                        </span>
                      </div>

                      <h3 className="pv-card-h pv-card-h--lg">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="pv-inherit-link"
                        >
                          {post.title}.
                        </Link>
                      </h3>

                      <p className="pv-card-p pv-card-p--md">
                        {post.excerpt}
                      </p>

                      {post.takeaway ? (
                        <p className="pv-card-note-box">
                          Key takeaway: {post.takeaway}
                        </p>
                      ) : null}
                    </div>

                    <div className="pv-banner-row pv-banner-row--gap12">
                      <Link className="pv-work-bp-link" href={`/blog/${post.slug}`}>
                        <span>Read: {post.title}.</span>
                        <ArrowRightIcon />
                      </Link>
                      {post.authorName ? (
                        <span className="pv-work-tag">{post.authorName}.</span>
                      ) : post.diagramSteps ? (
                        <span className="pv-work-tag">{post.diagramSteps}-step diagram.</span>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
