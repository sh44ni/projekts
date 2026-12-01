import type { BlogPost, BlogBlock } from './types';
export interface GuideBrief {
  slug: string; title: string; answer: string; service: string; solution?: string;
  sections: { heading: string; paragraphs: string[] }[];
  example: { title: string; text: string; columns: string[]; rows: string[][] };
  checks: string[]; sources: { label: string; url: string }[];
}
export function buildGuide(brief: GuideBrief): BlogPost {
  const seo = /seo|index|migration-url|rendering/.test(brief.slug);
  const mobile = /wallet|loyalty|mobile|booking-chatbot|ai-/.test(brief.slug);
  const image = /wallet|loyalty/.test(brief.slug) ? '/case-studies/glitz/loyalty-wallet-pass.webp' : `/services/${seo ? 'search-engine-optimization' : mobile ? 'ai-automation' : 'custom-software-development'}.webp`;
  const body: BlogBlock[] = [{ type: 'p', text: brief.answer }];
  brief.sections.forEach((s, i) => { body.push({ type: 'h2', id: `section-${i + 1}`, text: s.heading }, ...s.paragraphs.map(text => ({ type: 'p' as const, text }))); });
  const topicTitle = /^(?:AI\b|Apple\b|Google\b|Next\.js\b)/.test(brief.title)
    ? brief.title
    : brief.title.charAt(0).toLowerCase() + brief.title.slice(1);
  body.push({ type: 'h2', id: 'worked-example', text: brief.example.title }, { type: 'callout', title: 'Illustrative example', text: brief.example.text }, { type: 'table', caption: 'Reference design to adapt to your own operating rules', columns: brief.example.columns, rows: brief.example.rows }, { type: 'h2', id: 'acceptance-checks', text: `Pre-launch validation checks for ${topicTitle}` }, { type: 'ul', items: brief.checks }, { type: 'h2', id: 'references', text: 'Sources' }, { type: 'ul', items: brief.sources.map(s => `[${s.label}](${s.url})`) });
  if (brief.solution) body.push({ type: 'p', text: `For delivery scope, fit and operational boundaries, explore the [related workflow](/solutions/${brief.solution}).` });
  return { slug: brief.slug, title: brief.title, seoTitle: brief.title, metaDescription: brief.answer.length > 157 ? brief.answer.slice(0,154).replace(/\s+\S*$/, '') + '…' : brief.answer, excerpt: brief.answer, category: seo ? 'SEO & Ads' : mobile ? 'Mobile & AI' : 'Software & MVP', readingTime: '4 min read', publishedAt: '2026-11-30', updatedAt: '2026-11-30', published: true, image, relatedServiceSlug: brief.service, relatedServiceSlugs: [brief.service], relatedSolutionSlug: brief.solution, editorId: seo || brief.service === 'ai-automation' ? 'bilal-ahmed' : 'zeeshan-khan', proboScene: seo ? 'search-engine-optimization' : mobile ? 'ai-automation' : 'custom-software-development', takeaways: brief.checks.slice(0,3), body };
}
