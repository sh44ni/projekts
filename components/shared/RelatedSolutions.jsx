import Link from 'next/link';
import { getPublishedSolutions } from '../../content/solutions';
export default function RelatedSolutions({ serviceSlug }) {
  const solutions = getPublishedSolutions().filter(s => !serviceSlug || s.service === serviceSlug);
  if (!solutions.length) return null;
  return <section className="pv-subpage-band"><h2 className="pv-subpage-h2">Explore the business workflow</h2><div className="pv-growth-grid">{solutions.map(s => <article className="pv-growth-card" key={s.slug}><h3><Link href={`/solutions/${s.slug}`}>{s.title}</Link></h3><p>{s.intro}</p></article>)}</div><Link className="pv-inline-link" href="/solutions">All solutions</Link></section>;
}
