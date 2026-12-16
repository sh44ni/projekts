import OfferIntro, { pilots } from '../../../../../components/sections/OfferIntro';
import { quoteLink, pathOffer } from '../../../../../lib/lead-context';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Container from '../../../../../components/shared/Container';
import SubpageLayout from '../../../../../components/shared/SubpageLayout';
import AuthorByline from '../../../../../components/shared/AuthorByline';
import BodyBlocks, { renderBodyBlock } from '../../../../../components/blog/BodyBlocks';
import ProboContextTrigger from '../../../../../components/ui/ProboContextTrigger';
import { getPublishedSolutions, getSolution } from '../../../../../content/solutions';
import { getServiceBySlug } from '../../../../../content/services';
import { getPublishedCaseStudies } from '../../../../../content/case-studies';
import { getPublishedPosts } from '../../../../../content/posts';
import {
  buildMetadata,
  buildServiceSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebPageSchema,
} from '../../../../../lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedSolutions().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const s = getSolution((await params).slug);
  return s
    ? buildMetadata({
        title: s.seoTitle ?? s.title,
        ogTitle: s.ogTitle,
        description: s.metaDescription ?? s.intro,
        path: `/solutions/${s.slug}`,
      })
    : { robots: { index: false } };
}

export default async function SolutionPage({ params }) {
  const s = getSolution((await params).slug);
  if (!s) notFound();
  const service = getServiceBySlug(s.service);
  const contactHref = quoteLink(s.service, pathOffer('/solutions/' + s.slug));
  const study = getPublishedCaseStudies().find((c) => c.slug === s.study);
  const guides = getPublishedPosts().filter((p) => s.guides.includes(p.slug));
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Solutions', href: '/solutions' },
    { label: s.title, href: `/solutions/${s.slug}` },
  ];
  const topicTitle = /^(AI|CRM)\b/.test(s.title)
    ? s.title
    : s.title.charAt(0).toLowerCase() + s.title.slice(1);
  const hasRichBody = Array.isArray(s.body) && s.body.length > 0;
  const faqSchema = Array.isArray(s.faqs) && s.faqs.length > 0 ? buildFaqSchema(s.faqs) : null;
  const webPageSchema =
    s.author || s.reviewedBy
      ? buildWebPageSchema({
          title: s.seoTitle ?? s.title,
          description: s.metaDescription ?? s.intro,
          path: `/solutions/${s.slug}`,
          author: s.author,
          reviewedBy: s.reviewedBy,
          updatedAt: s.updatedAt,
        })
      : null;

  return (
    <>
    <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={s.evidence?.length}>
      <Container>
        {pilots[s.slug] ? <OfferIntro item={s} /> : (
        <header className="pv-growth-hero">
          <span className="pv-eyebrow">Business workflow · {service?.title || 'Custom software'}</span>
          <h1 className="pv-subpage-h1">{s.title}</h1>
          <p className="pv-subpage-lead">{s.intro}</p>
          <AuthorByline
            authorId={s.author}
            reviewerId={s.reviewedBy}
            editorId={s.editorId}
            publishedAt={s.publishedAt}
            updatedAt={s.updatedAt}
          />
          <div className="pv-subpage-actions">
            <Link className="btn-primary" data-placement="hero" href={contactHref}>
              Discuss this workflow
            </Link>
            <Link className="btn-secondary" href={`/services/${s.service}`}>
              Service and delivery scope
            </Link>
            <ProboContextTrigger
              label="Ask Probo about this workflow"
              contextType="solution"
              contextId={s.slug}
              promptHint={`Explain how ${s.title} works for my business and what a first phase costs.`}
            />
          </div>
        </header>
        )}

        {s.visual && !pilots[s.slug] ? (
          <figure className="pv-prose-figure">
            <div className="pv-work-shot-wrap">
              <img
                className="pv-work-shot-img"
                src={s.visual.src}
                alt={s.visual.alt}
                width={s.visual.width}
                height={s.visual.height}
                decoding="async"
              />
            </div>
            <figcaption className="pv-cs-figcaption">{s.visual.caption}</figcaption>
          </figure>
        ) : null}

        {hasRichBody ? (
          <>
            <section className="pv-subpage-band">
              <div className="pv-blog-prose">
                <BodyBlocks blocks={s.body} />
              </div>
            </section>
            {Array.isArray(s.faqs) && s.faqs.length > 0 ? (
              <section className="pv-subpage-band" aria-labelledby="solution-faq-heading">
                <h2 id="solution-faq-heading" className="pv-subpage-h2">
                  Frequently asked questions
                </h2>
                {renderBodyBlock({ type: 'faq', items: s.faqs }, 'solution-faqs')}
              </section>
            ) : null}
            <aside className="pv-subpage-band" aria-label="Relevant work and next steps">
              <p className="pv-subpage-h2">Relevant work and practical next steps</p>
              {study ? (
                <p>
                  <Link className="pv-inline-link" href={`/case-studies/${study.slug}`}>
                    {study.client}
                  </Link>
                </p>
              ) : null}
              {guides.length > 0 && (
                <ul className="pv-growth-resource-list">
                  {guides.map((p) => (
                    <li key={p.slug}>
                      <Link className="pv-inline-link" href={`/blog/${p.slug}`}>
                        {p.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </aside>
            <aside className="pv-subpage-band" aria-label="Engineering references">
              <p className="pv-subpage-h2">Engineering references</p>
              <ul>
                {s.sources.map((source) => (
                  <li key={source.url}>
                    <a className="pv-inline-link" href={source.url}>
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
              <Link className="btn-primary" data-placement="proof" href={contactHref}>
                Scope a suitable first release
              </Link>
            </aside>
          </>
        ) : (
          <>
            <section className="pv-subpage-band" aria-labelledby="workflow-heading">
              <h2 id="workflow-heading" className="pv-subpage-h2">
                From the first input to a reliable outcome
              </h2>
              <div className="pv-growth-grid pv-growth-grid--two">
                {s.workflow.map((step) => (
                  <article key={step.title} className="pv-growth-card">
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </article>
                ))}
              </div>
            </section>
            <section className="pv-subpage-band">
              <h2 className="pv-subpage-h2">{`Illustrative ${topicTitle} workflow`}</h2>
              <div className="pv-growth-example">
                <p>{s.example}</p>
                <p className="pv-growth-note">
                  Reference design, not a client result or a complete production implementation. Final rules depend on the agreed scope.
                </p>
              </div>
            </section>
            <section className="pv-subpage-band">
              <h2 className="pv-subpage-h2">Decisions to settle before the build</h2>
              <ul className="pv-check-list">
                {s.questions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
              <p>
                A first release needs an accountable owner, a source of truth and clear integration boundaries. An existing product may be sufficient when its workflow, access controls and exports meet those needs.
              </p>
            </section>
            <section className="pv-subpage-band">
              <h2 className="pv-subpage-h2">{`Exception handling for ${topicTitle}`}</h2>
              <div className="pv-prose-table-wrap">
                <table className="pv-comparison-table">
                  <caption>Failure cases and design decisions</caption>
                  <thead>
                    <tr>
                      <th>Situation</th>
                      <th>Design requirement</th>
                    </tr>
                  </thead>
                  <tbody>
                    {s.risks.map(([name, text]) => (
                      <tr key={name}>
                        <th scope="row">{name}</th>
                        <td>{text}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            <aside className="pv-subpage-band" aria-label="Relevant work and next steps">
              <p className="pv-subpage-h2">Relevant work and practical next steps</p>
              {study ? (
                <p>
                  See the relevant delivered scope in{' '}
                  <Link className="pv-inline-link" href={`/case-studies/${study.slug}`}>
                    {study.client}
                  </Link>
                  . That implementation does not establish every capability in this reference workflow.
                </p>
              ) : (
                <p>
                  Our{' '}
                  <Link className="pv-inline-link" href="/case-studies">
                    portfolio compilation
                  </Link>{' '}
                  includes project overviews and delivered stacks, separate from detailed case studies.
                </p>
              )}
              <p>
                New builds use a written fixed project quote. Scope depends on roles, integrations, migration, operating rules and testing. Hosting, third-party services and maintenance should be explicit. Review{' '}
                <Link className="pv-inline-link" href="/pricing">
                  how fixed project quotes are scoped
                </Link>
                .
              </p>
              {guides.length > 0 && (
                <ul className="pv-growth-resource-list">
                  {guides.map((p) => (
                    <li key={p.slug}>
                      <Link className="pv-inline-link" href={`/blog/${p.slug}`}>
                        {p.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </aside>
            <aside className="pv-subpage-band" aria-label="Engineering references">
              <p className="pv-subpage-h2">Engineering references</p>
              <p>
                Check access and data boundaries against the actual operation rather than assuming that login authorizes every action.
              </p>
              <ul>
                {s.sources.map((source) => (
                  <li key={source.url}>
                    <a className="pv-inline-link" href={source.url}>
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
              <Link className="btn-primary" data-placement="closing" href={contactHref}>
                Scope a suitable first release
              </Link>
            </aside>
          </>
        )}
      </Container>
    </SubpageLayout>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbSchema(breadcrumbs)) }}
    />
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(
          buildServiceSchema({
            title: s.title,
            intro: s.metaDescription ?? s.intro,
            path: `/solutions/${s.slug}`,
          })
        ),
      }}
    />
    {faqSchema ? (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    ) : null}
    {webPageSchema ? (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
    ) : null}
    </>
  );
}
