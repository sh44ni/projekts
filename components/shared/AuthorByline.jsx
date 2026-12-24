import Link from 'next/link';
import { LEADERSHIP_TEAM } from '../../content/portfolio';

function findLeader(ref) {
  if (!ref) return null;
  return LEADERSHIP_TEAM.find((l) => l.id === ref || l.name === ref) || null;
}

/**
 * Renders author / reviewer / editor attribution linked to `/about/team/[slug]`
 * plus published or updated date.
 */
export default function AuthorByline({
  authorId,
  reviewerId,
  editorId,
  publishedAt,
  updatedAt,
  label = 'Reviewed by',
  currentLeaderId,
}) {
  const explicitAuthor = findLeader(authorId);
  const reviewer = findLeader(reviewerId);
  const editor = findLeader(editorId);
  const author = explicitAuthor || editor;
  const distinctEditor =
    explicitAuthor && editor && editor.id !== explicitAuthor.id && editor.id !== reviewer?.id
      ? editor
      : null;
  const distinctReviewer = reviewer && reviewer.id !== author?.id ? reviewer : null;

  const renderLeader = (person) =>
    currentLeaderId && person.id === currentLeaderId ? (
      <span>{person.name}</span>
    ) : (
      <Link href={`/about/team/${person.id}`} className="pv-inline-link">
        {person.name}
      </Link>
    );

  const segments = [];

  if (author) {
    segments.push(
      <span key="author">
        Written by {renderLeader(author)}
      </span>
    );
  }

  if (distinctReviewer) {
    segments.push(
      <span key="reviewer">
        {label} {renderLeader(distinctReviewer)}
      </span>
    );
  }

  if (distinctEditor) {
    segments.push(
      <span key="editor">
        Edited by {renderLeader(distinctEditor)}
      </span>
    );
  }

  if (publishedAt && updatedAt && updatedAt !== publishedAt) {
    segments.push(
      <span key="date">
        Published <time dateTime={publishedAt}>{publishedAt}</time> · Updated{' '}
        <time dateTime={updatedAt}>{updatedAt}</time>.
      </span>
    );
  } else if (updatedAt) {
    segments.push(
      <span key="date">
        Updated <time dateTime={updatedAt}>{updatedAt}</time>.
      </span>
    );
  } else if (publishedAt) {
    segments.push(
      <span key="date">
        Published <time dateTime={publishedAt}>{publishedAt}</time>.
      </span>
    );
  }

  if (!segments.length) {
    return null;
  }

  return (
    <div className="pv-byline-strip">
      {segments.map((seg, idx) => (
        <span key={seg.key}>
          {idx > 0 ? ' · ' : ''}
          {seg}
        </span>
      ))}
    </div>
  );
}
