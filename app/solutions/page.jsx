import Link from 'next/link';
import Container from '../../components/shared/Container';
import SubpageLayout from '../../components/shared/SubpageLayout';
import { getPublishedSolutions } from '../../content/solutions';
import { getPageMeta } from '../../content/page-meta';
import { buildMetadata, buildCollectionPageSchema, buildBreadcrumbSchema } from '../../lib/seo';
export const metadata = buildMetadata({ title: 'Business Workflow and Industry Software Solutions', description: 'Explore software for booking, Wallet loyalty, construction CRM, property operations, customer portals and AI-assisted workflows.', path: '/solutions' });
export default function SolutionsPage() {
  const solutions = getPublishedSolutions();
  const industrySolutions = solutions.filter((s) => s.group === 'industry');
  const workflowSolutions = solutions.filter((s) => s.group === 'workflow');
  const breadcrumbs = [{ label: 'Home', href: '/' }, { label: 'Solutions', href: '/solutions' }];
  const renderCard = (s) => (
    <article key={s.slug} className="pv-growth-card">
      <h3><Link href={`/solutions/${s.slug}`}>{s.title}</Link></h3>
      <p>{s.intro}</p>
      <Link className="pv-inline-link" href={`/solutions/${s.slug}`}>Explore {s.title}</Link>
    </article>
  );
  return <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={getPageMeta('/solutions')?.evidence?.length}><Container><header className="pv-growth-hero"><span className="pv-eyebrow">Start with the work your team does</span><h1 className="pv-subpage-h1">Software shaped around a business workflow</h1><p className="pv-subpage-lead">Explore the records, decisions, handoffs and exceptions a useful system needs to handle before choosing features or a technology stack.</p><p>These pages describe solution scopes and illustrative workflows. Detailed client cases are linked only where published; additional project overviews remain in our portfolio compilation.</p></header><section className="pv-subpage-band" aria-labelledby="solutions-industry-heading"><h2 id="solutions-industry-heading" className="pv-subpage-h2">Industry software solutions</h2><p>Sector-specific platforms structured around vertical records, staff roles, customer portals, and operational compliance.</p><div className="pv-growth-grid">{industrySolutions.map(renderCard)}</div></section><section className="pv-subpage-band" aria-labelledby="solutions-workflow-heading"><h2 id="solutions-workflow-heading" className="pv-subpage-h2">Workflow automation solutions</h2><p>Cross-industry systems for custom bookings, lead qualification, bilingual contracts, CRM migration, and shared web-mobile APIs.</p><div className="pv-growth-grid">{workflowSolutions.map(renderCard)}</div></section><section className="pv-subpage-band"><h2 className="pv-subpage-h2">Capabilities and workflows answer different questions</h2><p>Our services explain how we deliver software, design, automation and growth work. A solution describes the specific task your staff or customers need to complete. A platform may combine several capabilities; its first release should still have a clear scope and owner.</p><div className="pv-subpage-actions"><Link className="btn-secondary" href="/services">Compare services</Link><Link className="btn-secondary" href="/case-studies">Inspect our work</Link><Link className="btn-primary" href="/contact">Discuss your workflow</Link></div></section></Container><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbSchema(breadcrumbs)) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildCollectionPageSchema({ name: 'Business software solutions', url: '/solutions', items: solutions.map(s => ({ name: s.title, url: `/solutions/${s.slug}` })) })) }} /></SubpageLayout>;
}
