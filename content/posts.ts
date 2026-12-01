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
import { walletGuides } from './expanded-guides-wallet';
import { aiGuides } from './expanded-guides-ai';
import { seoGuides } from './expanded-guides-seo';
import { operationsGuides } from './expanded-guides-operations';
import { planningGuides } from './expanded-guides-planning';
import { enrichPost } from './post-enrichment';

export const POSTS: BlogPost[] = [
  appleWalletVsGoogleWalletLoyaltyImplementationPost,
  walletGuides[0],
  automaticLoyaltyStampsAfterAppointmentCompletionPost,
  walletPassesVsLoyaltyAppPost,
  ...walletGuides.slice(1),
  ...aiGuides,
  checkNextjsPageIndexabilityPost,
  seoGuides[0],
  websiteMigrationUrlPreservationChecklistPost,
  ...seoGuides.slice(1),
  ...operationsGuides,
  ...planningGuides,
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
].map(enrichPost);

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
  return POSTS.filter((post) => post.published);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return POSTS.find((post) => post.slug === slug);
}
