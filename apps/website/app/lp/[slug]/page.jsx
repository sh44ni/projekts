import { notFound } from 'next/navigation';
import CampaignLanding from '../../../../../components/campaigns/CampaignLanding';
import { getCampaignBySlug, getPublishedCampaigns } from '../../../../../content/campaigns';
import { buildMetadata } from '../../../../../lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedCampaigns().map((campaign) => ({ slug: campaign.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const campaign = getCampaignBySlug(slug);

  if (!campaign) {
    return {
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const base = buildMetadata({
    title: campaign.seoTitle,
    ogTitle: campaign.ogTitle,
    description: campaign.metaDescription,
    path: `/lp/${campaign.slug}`,
    noIndex: true,
  });

  // Paid campaign landing pages stay excluded from search indexing while allowing link discovery.
  return {
    ...base,
    robots: {
      index: false,
      follow: true,
      googleBot: {
        index: false,
        follow: true,
      },
    },
  };
}

export default async function CampaignLandingPage({ params }) {
  const { slug } = await params;
  const campaign = getCampaignBySlug(slug);
  if (!campaign) {
    notFound();
  }

  return <CampaignLanding campaign={campaign} />;
}
