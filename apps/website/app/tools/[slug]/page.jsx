import Link from 'next/link';
import { notFound } from 'next/navigation';
import Container from '../../../../../components/shared/Container';
import SubpageLayout from '../../../../../components/shared/SubpageLayout';
import BodyBlocks, { renderBodyBlock } from '../../../../../components/blog/BodyBlocks';
import CostCalculator from '../../../../../components/tools/CostCalculator';
import { getPublishedTools, getTool } from '../../../../../content/tools';
import { buildMetadata, buildBreadcrumbSchema, buildWebPageSchema, buildWebApplicationSchema } from '../../../../../lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedTools().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const t = getTool((await params).slug);
  return t
    ? buildMetadata({
        title: t.seoTitle ?? t.title,
        ogTitle: t.ogTitle,
        description: t.metaDescription ?? t.description,
        path: `/tools/${t.slug}`,
      })
    : { robots: { index: false } };
}

export default async function ToolPage({ params }) {
  const tool = getTool((await params).slug);
  if (!tool) notFound();
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Planning tools', href: '/tools' },
    { label: tool.title, href: `/tools/${tool.slug}` },
  ];
  const hasRichBody = Array.isArray(tool.body) && tool.body.length > 0;
  const webAppSchema = buildWebApplicationSchema({
    name: tool.seoTitle ?? tool.title,
    description: tool.metaDescription ?? tool.description,
    path: `/tools/${tool.slug}`,
    category: 'BusinessApplication',
    featureList:
      tool.mode === 'tco'
        ? [
            'Multi-subscription SaaS vs custom software TCO comparison',
            'Replace, keep, and unknown status flags with incomplete-estimate warnings',
            'Separate card payment-processing fee isolation',
            'Integer minor-unit math including USD, GBP, EUR, OMR, and PKR',
            'URL-shareable scenario links, copy summary, and print view',
          ]
        : [
            'Managed pass SaaS vs custom Apple & Google Wallet cost comparison',
            '1 to 120 month horizon with break-even month calculation',
            '1-click illustrative vendor presets',
            'Multi-currency support (USD, GBP, EUR, OMR, PKR)',
            'URL-shareable scenario links, copy summary, and print view',
          ],
  });

  return (
    <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={tool.evidence?.length}>
      <Container>
        <header className="pv-growth-hero">
          <span className="pv-eyebrow">Your inputs. A transparent comparison.</span>
          <h1 className="pv-subpage-h1">{tool.title}</h1>
          <p className="pv-subpage-lead">{tool.description}</p>
          {tool.updatedAt ? (
            <p className="pv-growth-status">
              Updated <time dateTime={tool.updatedAt}>{tool.updatedAt}</time>
            </p>
          ) : null}
          {!hasRichBody ? (
            <p>
              Start with zeros and enter comparable costs, or load the fictional worked example. Values stay in your browser and are not submitted to our CRM. We record tool-use events, not the amounts you enter.
            </p>
          ) : null}
        </header>

        <div id="calculator">
          <CostCalculator mode={tool.mode} />
        </div>

        <figure className="pv-cs-figure pv-mt-20">
          <div className="pv-work-shot-wrap">
            <img
              src={
                tool.mode === 'tco'
                  ? '/case-studies/telal/dashboard-rent-collection.webp'
                  : '/case-studies/glitz/wallet-dual-passes.webp'
              }
              alt={
                tool.mode === 'tco'
                  ? 'Telal Al-Bidaya owned property operations and rent collection dashboard'
                  : 'Glitz & Glamour Studio Apple Wallet and Google Wallet 10-stamp loyalty passes'
              }
              width={1200}
              height={750}
              loading="lazy"
              decoding="async"
              className="pv-work-shot-img"
            />
          </div>
          <figcaption className="pv-cs-figcaption">
            {tool.mode === 'tco'
              ? 'Shipped owned system example: Telal Al-Bidaya bilingual rent collection and operations dashboard built under a single fixed milestone quote.'
              : 'Shipped owned system example: Glitz & Glamour Studio Apple Wallet (.pkpass) and Google Wallet passes auto-stamped on visit completion.'}
          </figcaption>
        </figure>

        {hasRichBody ? (
          <>
            <section className="pv-subpage-band">
              <div className="pv-blog-prose">
                <BodyBlocks blocks={tool.body} />
              </div>
            </section>
            {Array.isArray(tool.faqs) && tool.faqs.length > 0 ? (
              <section className="pv-subpage-band" aria-labelledby="tool-faq-heading">
                <h2 id="tool-faq-heading" className="pv-subpage-h2">
                  Frequently asked questions
                </h2>
                {renderBodyBlock({ type: 'faq', items: tool.faqs }, 'tool-faqs')}
              </section>
            ) : null}
            <div className="pv-subpage-band">
              <div className="pv-subpage-actions">
                <Link className="btn-secondary" href={`/blog/${tool.guide}`}>
                  Read the planning guide
                </Link>
                <Link className="btn-secondary" href={`/services/${tool.service}`}>
                  Explore the service
                </Link>
                <Link className="btn-primary" href={`/contact?service=${tool.service}`}>
                  Discuss your scope
                </Link>
              </div>
            </div>
          </>
        ) : (
          <>
            <section className="pv-subpage-band">
              <h2 className="pv-subpage-h2">Methodology</h2>
              <p>
                For each option: total cost = upfront costs + months × (monthly operating costs + licensed people × monthly cost per person + monthly administration hours × internal hourly cost). The Wallet version omits per-person licensing inputs; include any usage charges in monthly operating costs.
              </p>
              <p>
                The model is undiscounted and excludes inflation, financing, tax, exchange-rate movement, revenue uplift and residual asset value. Add external hosting, messages and API usage to the operating-cost input. Internal hourly cost is a planning assumption about your own staff, not how we bill.
              </p>
              <h3>Worked example</h3>
              <p>{tool.example}</p>
              <p>
                Methodology version: 1 · 30 November 2026. A price crossing only exists when the recurring-cost lines differ and intersect after month zero.
              </p>
            </section>
            <section className="pv-subpage-band">
              <h2 className="pv-subpage-h2">Check the workflow as well as the cost</h2>
              <p>
                A lower total does not establish equivalent functionality, reliability or fit. Compare permissions, data export, integration limits and the person responsible for ongoing operation before making a buying decision.
              </p>
              <div className="pv-subpage-actions">
                <Link className="btn-secondary" href={`/blog/${tool.guide}`}>
                  Read the planning guide
                </Link>
                <Link className="btn-secondary" href={`/services/${tool.service}`}>
                  Explore the service
                </Link>
                <Link className="btn-primary" href={`/contact?service=${tool.service}`}>
                  Discuss your scope
                </Link>
              </div>
            </section>
          </>
        )}
      </Container>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbSchema(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildWebPageSchema({
              title: tool.seoTitle ?? tool.title,
              description: tool.metaDescription ?? tool.description,
              path: `/tools/${tool.slug}`,
              author: tool.author,
              reviewedBy: tool.reviewedBy,
              updatedAt: tool.updatedAt,
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
    </SubpageLayout>
  );
}
