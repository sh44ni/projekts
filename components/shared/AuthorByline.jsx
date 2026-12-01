import Link from 'next/link';
import { LEADERSHIP_TEAM } from '../../content/portfolio';

/**
 * Renders author / reviewer attribution from LEADERSHIP_TEAM and/or updated date.
 * Only renders fields that are explicitly confirmed and supplied.
 */
export default function AuthorByline({
  authorId,
  reviewerId,
  editorId,
  publishedAt,
  updatedAt,
  label = 'Reviewed by',
}) {
  const author = authorId
    ? LEADERSHIP_TEAM.find((l) => l.id === authorId || l.name === authorId)
    : null;
  const reviewer = reviewerId
    ? LEADERSHIP_TEAM.find((l) => l.id === reviewerId || l.name === reviewerId)
    : null;
  const editor = editorId ? LEADERSHIP_TEAM.find(l => l.id === editorId) : null;

  if (!author && !reviewer && !editor && !updatedAt && !publishedAt) {
    return null;
  }

  return (
    <div className="pv-byline-strip">
      {!author && <span>Projekts Vision engineering notes</span>}
      {editor && <span> · Technical contact: <Link href={`/about#${editor.id}`} className="pv-inline-link">{editor.name}</Link></span>}
      {author ? (
        <span>
          Written by{' '}
          <Link href="/about#leadership" className="pv-inline-link">
            {author.name}
          </Link>
          {author.role ? ` (${author.role})` : ''}
        </span>
      ) : null}
      {reviewer ? (
        <span>
          {author ? ' · ' : ''}
          {label}{' '}
          <Link href="/about#leadership" className="pv-inline-link">
            {reviewer.name}
          </Link>
          {reviewer.role ? ` (${reviewer.role})` : ''}
        </span>
      ) : null}
      {updatedAt ? (
        <span>
          {author || reviewer ? ' · ' : ''}
          Updated <time dateTime={updatedAt}>{updatedAt}</time>
        </span>
      ) : publishedAt ? (
        <span>
          {author || reviewer ? ' · ' : ''}
          Published <time dateTime={publishedAt}>{publishedAt}</time>
        </span>
      ) : null}
    </div>
  );
}
