import Link from 'next/link';
import Section from '../shared/Section';
import Reveal from '../shared/Reveal';
import { getPublishedPosts, getPostReadingTime } from '../../content/posts';

function InsightArrow({ className = 'pv-work-cta-arrow' }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3.25 8h9.5" />
      <path d="M8.75 4l4 4-4 4" />
    </svg>
  );
}

export default function InsightsSection({ posts = getPublishedPosts() }) {
  const publishedPosts = Array.isArray(posts)
    ? posts.filter(post => post && post.published !== false).slice(0, 3)
    : [];

  if (publishedPosts.length === 0) {
    return null;
  }

  return (
    <Section
      id="insights"
      rhythm="spacious"
      heading="Software architecture, AI & technical SEO guides"
      intro="Practical notes on software cost, MVP scoping, human-in-the-loop AI, and technical SEO."
      headerAside={
        <Link href="/blog" prefetch={false} className="pv-section-link">
          <span>All notes</span>
          <InsightArrow />
        </Link>
      }
    >
      <Reveal className="pv-insights-list">
        {publishedPosts.map(post => (
          <article
            key={post.slug}
            className="pv-insight-card"
          >
            <Link href={`/blog/${post.slug}`} prefetch={false} className="pv-insight-card-link">
              <div className="pv-insight-card-main">
                <h3 className="pv-insight-h3">{post.title}</h3>
                <p className="pv-insight-excerpt">{post.excerpt}</p>
              </div>
              <div className="pv-insight-meta">
                <span className="pv-insight-reading-time">{getPostReadingTime(post)}</span>
                <span className="pv-insight-cta" aria-hidden="true">
                  <span>Read note</span>
                  <InsightArrow className="pv-insight-cta-arrow" />
                </span>
              </div>
            </Link>
          </article>
        ))}
      </Reveal>
    </Section>
  );
}
