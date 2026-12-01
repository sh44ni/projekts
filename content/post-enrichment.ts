import type { BlogPost, BlogBlock } from './types';
const answers: Record<string,string> = {
  'how-much-does-custom-software-development-cost': 'Custom software is quoted from the operating rules, roles, integrations, migration and support boundary. There is no verified universal price tier on this page. Use the cost-driver framework below to prepare a written scope, then compare your own supplier figures in the TCO calculator.',
  'how-much-does-it-cost-to-build-a-mobile-app': 'A mobile budget depends on the customer task, backend readiness, supported devices, native capabilities and store release work. This guide explains those cost drivers rather than offering an unverified dollar range. A written quote should identify the first useful release and ongoing obligations.',
  'what-is-an-mvp-and-how-do-you-build-one': 'An MVP is the smallest complete product workflow that tests a meaningful demand assumption with real users. It can have a deliberately narrow feature set, but it still needs the permissions, failure handling and measurement necessary for that task.',
  'flutter-vs-react-native-which-should-you-choose': 'Both Flutter and React Native can deliver mobile products backed by the same HTTP API. Choose using team experience, required native integrations, interaction needs and maintenance ownership. Our shipped example uses React Native/Expo; that does not establish a universal performance or cost advantage.',
  'ai-workflow-automation-human-in-the-loop-guardrails': 'Start with a bounded workflow, a clear source of truth and server-enforced action permissions. AI can extract, draft and propose; consequential changes need validated parameters and the actual approval required by the business. Human takeover must block stale queued actions too.',
  'programmatic-local-seo-nextjs-technical-checklist': 'Programmatic pages need a distinct useful purpose and reliable source data, not just a city-name substitution. Reconcile published routes, HTTP responses, canonicals, links and the sitemap. Indexability checks establish technical conditions, not a guarantee that Google will include a page.',
  'web-app-vs-website-which-does-your-business-need': 'Choose a website for publishing and discovery, and an application when users need authenticated records, transactions or recurring tasks. Many businesses need public pages around a smaller permissioned application. The boundary follows the workflow rather than the visual complexity.',
  'nextjs-vs-wordpress-for-business-sites-portals': 'WordPress can fit an editorial publishing operation; a Next.js application can fit custom interactive workflows with an engineering team. Neither framework guarantees search performance. Compare content operations, integrations, maintenance and the actual people who will operate the system.',
  'product-design-process-discovery-to-dev-ready-ui': 'Useful product design connects a real user task to a testable interaction and a clear engineering handoff. Include empty, loading, permission, validation and failure states as well as the happy path. A polished desktop mockup alone does not define the product.',
  'design-systems-for-startups-when-to-build-one': 'Start with the smallest shared tokens and components that remove current inconsistency. A large component library is not automatically the right early investment. Expand when repeated product decisions, accessibility work and maintenance justify a documented system.',
  'custom-software-vs-off-the-shelf-saas-tco-guide': 'Compare equivalent workflows over the same time horizon, including implementation, licenses, integrations, support and staff effort. SaaS may be the better fit when its rules and exports work. Code ownership alone does not establish lower total cost.',
  'apple-google-wallet-loyalty-cards-for-business': 'Wallet passes can display membership and rewards without a separate app download. The programme still needs enrolment, a trusted reward ledger, update operations and staff recovery. Managed loyalty software can be sufficient when standard rules and supported integrations meet the task.',
  'ai-chatbot-for-bookings-lead-qualification-build-vs-buy': 'Buy a managed assistant when its supported booking actions, handoff and data controls fit the operation. Build an integration when distinct rules or record boundaries need custom enforcement. A persuasive conversation is not evidence that an appointment was committed safely.',
  'google-ads-meta-capi-server-side-attribution': 'Google Ads and Meta use different conversion interfaces and identifiers. Define the accepted business event first, keep browser/server duplicates aligned where required, and inspect provider diagnostics. Sending events from a server does not remove consent, privacy or attribution limitations.',
  'google-ads-vs-meta-ads-for-service-businesses': 'Choose channels around demand, audience, creative capability and the qualified lead being measured. Search can capture an expressed need; social discovery can require a different journey. Compare actual lead quality and total acquisition cost instead of assuming the cheapest click wins.',
  'how-to-choose-a-software-development-company-checklist': 'Inspect relevant shipped work, exact delivery responsibilities, operating support and the proposed scope. Ask how the team handles changes, permissions, failures and handover. A technology list or attractive pitch is useful context, not complete evidence of delivery quality.',
};
const references: Record<string,[string,string][]> = {
  mobile: [['React Native platform-specific code','https://reactnative.dev/docs/platform-specific-code'],['Flutter architecture','https://docs.flutter.dev/resources/architectural-overview'],['Expo development builds','https://docs.expo.dev/develop/development-builds/faq/']],
  wallet: [['Apple Wallet setup','https://developer.apple.com/wallet/get-started/'],['Google Wallet classes and objects','https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work']],
  seo: [['Google helpful content guidance','https://developers.google.com/search/docs/fundamentals/creating-helpful-content'],['Next.js metadata','https://nextjs.org/docs/app/api-reference/functions/generate-metadata'],['Google documentation updates','https://developers.google.com/search/updates']],
  ai: [['OWASP AI agent security','https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html'],['W3C data minimization','https://www.w3.org/TR/privacy-principles/#data-minimization']],
  ads: [['Meta browser/server deduplication','https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events'],['Google Ads offline conversions','https://developers.google.com/google-ads/api/docs/conversions/upload-offline']],
  design: [['WCAG accessibility reference','https://www.w3.org/WAI/WCAG22/quickref/']],
  software: [['OWASP authorization','https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html']],
};

export function enrichPost(post: BlogPost): BlogPost {
  if (!answers[post.slug]) return post;
  const service = post.relatedServiceSlug || 'custom-software-development';
  const group = /wallet/.test(post.slug) ? 'wallet' : /flutter|mobile-app/.test(post.slug) ? 'mobile' : /seo|nextjs/.test(post.slug) ? 'seo' : /google-ads/.test(post.slug) ? 'ads' : /ai-/.test(post.slug) ? 'ai' : /design/.test(post.slug) ? 'design' : 'software';
  let keptBilling = false;
  const body = post.body.filter(block => {
    if (typeof block === 'object' && block.type === 'p' && /never bill hourly|never bill hourly,|timesheets|open-ended time-and-materials/i.test(block.text)) {
      if (keptBilling) return false;
      keptBilling = true;
    }
    return true;
  });
  const tail: BlogBlock[] = [{ type: 'h2', id: 'primary-reference-notes', text: 'Primary references and next decisions' }, { type: 'ul', items: references[group].map(([label,url]) => `[${label}](${url})`) }];
  if (/cost|tco/.test(post.slug)) tail.unshift({ type: 'p', text: 'Use the [software TCO calculator](/tools/custom-software-tco-calculator) to compare your own figures. Example amounts are illustrative inputs, not our project prices.' });
  return { ...post, editorId: group === 'seo' || group === 'ads' || group === 'ai' ? 'bilal-ahmed' : 'zeeshan-khan', updatedAt: '2026-11-30', body: [{ type: 'callout', title: 'Direct answer', text: answers[post.slug] }, ...body, ...tail] };
}
