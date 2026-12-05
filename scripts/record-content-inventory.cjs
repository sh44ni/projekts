const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const directory = path.join(root, 'apps/website/.next/server/app/blog');
const strip = html => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ').replace(/<[^>]*>/g, ' ').replace(/&[^;]+;/g, ' ').replace(/\s+/g, ' ').trim();
const guides = fs.readdirSync(directory).filter(file => file.endsWith('.html')).map(file => {
  const html = fs.readFileSync(path.join(directory, file), 'utf8');
  const article = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i)?.[1] || '';
  return {
    path: '/blog/' + file.slice(0, -5),
    title: strip(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || ''),
    articleWords: strip(article).split(/\s+/).filter(Boolean).length,
    tables: (article.match(/<table\b/g) || []).length,
    externalReferences: new Set([...article.matchAll(/href="(https?:[^"]+)"/g)].map(m => m[1])).size,
    technicalContact: html.includes('Technical contact:'),
  };
}).sort((a, b) => a.articleWords - b.articleWords);
const values = guides.map(p => p.articleWords);
const middle = Math.floor(values.length / 2);
const result = {
  buildId: fs.readFileSync(path.join(root, 'apps/website/.next/BUILD_ID'), 'utf8').trim(),
  observationsOnly: true,
  qualification: 'Word counts, tables and references are observable content features, not ranking or quality scores. Counts cover the article body, excluding navigation and commercial sections.',
  guideCount: guides.length,
  articleWords: { min: values[0], median: values.length % 2 ? values[middle] : Math.round((values[middle - 1] + values[middle]) / 2), max: values.at(-1) },
  allHaveReferences: guides.every(p => p.externalReferences > 0),
  allHaveTechnicalContact: guides.every(p => p.technicalContact),
  guides,
};
fs.writeFileSync(path.join(root, 'SEO-CONTENT-INVENTORY.json'), JSON.stringify(result, null, 2) + '\n');
console.log({ ...result, guides: undefined });
