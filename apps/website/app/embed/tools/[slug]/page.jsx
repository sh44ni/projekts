import { notFound } from 'next/navigation';
import CostCalculator from '../../../../../../components/tools/CostCalculator';
import { getPublishedTools, getTool } from '../../../../../../content/tools';

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedTools().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const tool = getTool((await params).slug);
  if (!tool) return { robots: { index: false, follow: false } };
  return {
    title: `${tool.seoTitle ?? tool.title} (Embed)`,
    robots: { index: false, follow: true },
  };
}

export default async function EmbeddedToolPage({ params }) {
  const tool = getTool((await params).slug);
  if (!tool) notFound();

  return (
    <main className="pv-embed-shell">
      <style
        dangerouslySetInnerHTML={{
          __html:
            'body:has(.pv-embed-shell)>div[data-nosnippet]{display:none!important}.pv-embed-shell{padding:16px;max-width:980px;margin:0 auto}.pv-embed-attr{margin:12px 0 0;font-size:.8125rem;color:var(--muted,#b9b9c9);text-align:right}.pv-embed-attr a{color:var(--text,#f5f5fa);text-decoration:underline}',
        }}
      />
      <CostCalculator mode={tool.mode} embed />
      <p className="pv-embed-attr">
        Source:{' '}
        <a
          href={`https://projektsvision.com/tools/${tool.slug}`}
          target="_blank"
          rel="noopener"
        >
          {tool.title} by Projekts Vision
        </a>
      </p>
    </main>
  );
}
