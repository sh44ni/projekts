import { getLeadershipTeam, getLeaderById } from '../../../../../../content/portfolio';
import { renderOgImage } from '../../../../../../lib/og-image';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const dynamicParams = false;

export function generateStaticParams() {
  return getLeadershipTeam().map((leader) => ({ slug: leader.id }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const leader = getLeaderById(slug);
  return renderOgImage({
    eyebrow: leader ? `Leadership · ${leader.hub}` : 'Leadership',
    title: leader ? `${leader.name} — ${leader.role}` : 'Projekts Vision Leadership',
    subtitle:
      leader?.bio ||
      'Custom software, mobile apps, Wallet loyalty, AI workflows, and technical SEO since 2021.',
  });
}
