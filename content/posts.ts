import type { BlogPost } from './types';
import { costPost } from './posts/how-much-does-custom-software-development-cost';
import { programmaticSeoPost } from './posts/programmatic-local-seo-nextjs-technical-checklist';
import { aiGuardrailsPost } from './posts/ai-workflow-automation-human-in-the-loop-guardrails';
import { mvpPost } from './posts/what-is-an-mvp-and-how-do-you-build-one';
import { flutterVsRnPost } from './posts/flutter-vs-react-native-which-should-you-choose';
import { capiPost } from './posts/google-ads-meta-capi-server-side-attribution';
import { webAppVsWebsitePost } from './posts/web-app-vs-website-which-does-your-business-need';
import { nextjsVsWordpressPost } from './posts/nextjs-vs-wordpress-for-business-sites-portals';
import { productDesignProcessPost } from './posts/product-design-process-discovery-to-dev-ready-ui';
import { designSystemsStartupsPost } from './posts/design-systems-for-startups-when-to-build-one';
import { customVsSaasTcoPost } from './posts/custom-software-vs-off-the-shelf-saas-tco-guide';
import { mobileAppCostPost } from './posts/how-much-does-it-cost-to-build-a-mobile-app';
import { walletLoyaltyPost } from './posts/apple-google-wallet-loyalty-cards-for-business';
import { aiChatbotPost } from './posts/ai-chatbot-for-bookings-lead-qualification-build-vs-buy';
import { googleVsMetaAdsPost } from './posts/google-ads-vs-meta-ads-for-service-businesses';
import { chooseSoftwareCompanyPost } from './posts/how-to-choose-a-software-development-company-checklist';
import { appleWalletVsGoogleWalletLoyaltyImplementationPost } from './posts/apple-wallet-vs-google-wallet-loyalty-implementation';
import { automaticLoyaltyStampsAfterAppointmentCompletionPost } from './posts/automatic-loyalty-stamps-after-appointment-completion';
import { walletPassesVsLoyaltyAppPost } from './posts/wallet-passes-vs-loyalty-app';
import { checkNextjsPageIndexabilityPost } from './posts/check-nextjs-page-indexability';
import { websiteMigrationUrlPreservationChecklistPost } from './posts/website-migration-url-preservation-checklist';
import { enrichPost } from './post-enrichment';
import { LEADER_IDS } from './portfolio';
import { assertSeoFields } from './validate';

export const GUIDE_AUDIENCE_BY_SLUG: Record<string, 'business' | 'technical'> = {
  'how-much-does-custom-software-development-cost': 'business',
  'custom-software-vs-off-the-shelf-saas-tco-guide': 'business',
  'how-to-choose-a-software-development-company-checklist': 'business',
  'what-is-an-mvp-and-how-do-you-build-one': 'business',
  'web-app-vs-website-which-does-your-business-need': 'business',
  'nextjs-vs-wordpress-for-business-sites-portals': 'business',
  'how-much-does-it-cost-to-build-a-mobile-app': 'business',
  'apple-google-wallet-loyalty-cards-for-business': 'business',
  'wallet-passes-vs-loyalty-app': 'business',
  'ai-chatbot-for-bookings-lead-qualification-build-vs-buy': 'business',
  'google-ads-vs-meta-ads-for-service-businesses': 'business',
  'product-design-process-discovery-to-dev-ready-ui': 'business',
  'apple-wallet-vs-google-wallet-loyalty-implementation': 'technical',
  'automatic-loyalty-stamps-after-appointment-completion': 'technical',
  'ai-workflow-automation-human-in-the-loop-guardrails': 'technical',
  'flutter-vs-react-native-which-should-you-choose': 'technical',
  'design-systems-for-startups-when-to-build-one': 'technical',
  'programmatic-local-seo-nextjs-technical-checklist': 'technical',
  'check-nextjs-page-indexability': 'technical',
  'website-migration-url-preservation-checklist': 'technical',
  'google-ads-meta-capi-server-side-attribution': 'technical',
};

export const POSTS: BlogPost[] = [
  appleWalletVsGoogleWalletLoyaltyImplementationPost,
  automaticLoyaltyStampsAfterAppointmentCompletionPost,
  walletPassesVsLoyaltyAppPost,
  checkNextjsPageIndexabilityPost,
  websiteMigrationUrlPreservationChecklistPost,
  costPost,
  mvpPost,
  capiPost,
  flutterVsRnPost,
  aiGuardrailsPost,
  programmaticSeoPost,
  webAppVsWebsitePost,
  nextjsVsWordpressPost,
  productDesignProcessPost,
  designSystemsStartupsPost,
  customVsSaasTcoPost,
  mobileAppCostPost,
  walletLoyaltyPost,
  aiChatbotPost,
  googleVsMetaAdsPost,
  chooseSoftwareCompanyPost,
].map((post) => {
  const enriched = enrichPost(post);
  return {
    ...enriched,
    guideAudience: enriched.guideAudience ?? GUIDE_AUDIENCE_BY_SLUG[enriched.slug] ?? 'technical',
  };
});

function extractBlockWords(block: unknown): number {
  if (!block) return 0;
  if (typeof block === 'string') {
    return block.trim().split(/\s+/).filter(Boolean).length;
  }
  if (typeof block === 'object') {
    const b = block as Record<string, unknown>;
    let text = '';
    if (typeof b.text === 'string') text += ` ${b.text}`;
    if (typeof b.title === 'string') text += ` ${b.title}`;
    if (typeof b.caption === 'string') text += ` ${b.caption}`;
    if (Array.isArray(b.items)) text += ` ${b.items.join(' ')}`;
    if (Array.isArray(b.rows)) {
      text += ` ${b.rows.map((r) => (Array.isArray(r) ? r.join(' ') : '')).join(' ')}`;
    }
    return text.trim().split(/\s+/).filter(Boolean).length;
  }
  return 0;
}

export function getPostWordCount(post: BlogPost): number {
  if (!post || !Array.isArray(post.body)) return 0;
  return post.body.reduce((sum, item) => sum + extractBlockWords(item), 0);
}

export function getPostReadingTime(post: BlogPost): string {
  const words = getPostWordCount(post);
  if (!words) return post?.readingTime || '1 min read';
  const mins = Math.max(1, Math.round(words / 220));
  return `${mins} min read`;
}

export function getPublishedPosts(): BlogPost[] {
  const published = POSTS.filter((post) => post.published);
  for (const post of published) {
    assertSeoFields(post.isPillar ? 'pillar' : 'guide', post, LEADER_IDS);
  }
  return published;
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  const post = POSTS.find((item) => item.slug === slug);
  if (post?.published) {
    assertSeoFields(post.isPillar ? 'pillar' : 'guide', post, LEADER_IDS);
  }
  return post;
}
