import Link from 'next/link';
import Section from '../shared/Section';
import Reveal from '../shared/Reveal';
import { getPublishedPosts, getPostReadingTime } from '../../content/posts';

export default function InsightsSection({ posts = getPublishedPosts(), limit = 3 }) {
  const publishedPosts = Array.isArray(posts)
    ? posts.filter(post => post && post.published !== false).slice(0, limit)
    : [];

  if (publishedPosts.length === 0) {
    return null;
  }

  return (
    <Section
      id="insights"
      rhythm="spacious"
      heading="Software architecture, AI & technical SEO guides"
      intro="Practical buying and engineering guides written by our senior team."
      headerAside={
        <Link href="/blog" prefetch={false} className="pv-section-link">
          <span>Browse all guides</span>
          <span aria-hidden="true">→</span>
        </Link>
      }
    >
      <Reveal className="pv-insights-list">
        {publishedPosts.map(post => (
          <article key={post.slug} className="pv-insight-card">
            <Link href={`/blog/${post.slug}`} prefetch={false} className="pv-insight-card-link">
              <div className="pv-insight-card-main">
                <h3 className="pv-insight-h3">{post.title}</h3>
                <p className="pv-insight-excerpt">{post.excerpt}</p>
              </div>
              <div className="pv-insight-meta">
                <span className="pv-insight-reading-time">{getPostReadingTime(post)}</span>
                <span className="pv-insight-cta" aria-hidden="true">
                  <span>Open guide →</span>
                </span>
              </div>
            </Link>
          </article>
        ))}
      </Reveal>
    </Section>
  );
}
