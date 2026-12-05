import { getPostBySlug, getPublishedPosts } from '../../../../../content/posts';
import { renderOgImage } from '../../../../../lib/og-image';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  return renderOgImage({
    eyebrow: post?.category ? `Guide · ${post.category}` : 'Engineering Guide',
    title: post?.title || 'Engineering & SEO Guide',
    subtitle: post?.excerpt || '',
  });
}
