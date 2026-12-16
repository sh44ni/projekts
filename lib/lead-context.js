// Shared by the public site and Control. Keep the public path list aligned with the crawl.
const publicPaths = new Set([
  "/",
  "/about",
  "/about/team/bilal-ahmed",
  "/about/team/christian-lavalle",
  "/about/team/umar-farooq",
  "/about/team/zeeshan-khan",
  "/blog",
  "/blog/ai-chatbot-for-bookings-lead-qualification-build-vs-buy",
  "/blog/ai-workflow-automation-human-in-the-loop-guardrails",
  "/blog/apple-google-wallet-loyalty-cards-for-business",
  "/blog/apple-wallet-vs-google-wallet-loyalty-implementation",
  "/blog/automatic-loyalty-stamps-after-appointment-completion",
  "/blog/check-nextjs-page-indexability",
  "/blog/custom-software-vs-off-the-shelf-saas-tco-guide",
  "/blog/design-systems-for-startups-when-to-build-one",
  "/blog/flutter-vs-react-native-which-should-you-choose",
  "/blog/google-ads-meta-capi-server-side-attribution",
  "/blog/google-ads-vs-meta-ads-for-service-businesses",
  "/blog/how-much-does-custom-software-development-cost",
  "/blog/how-much-does-it-cost-to-build-a-mobile-app",
  "/blog/how-to-choose-a-software-development-company-checklist",
  "/blog/nextjs-vs-wordpress-for-business-sites-portals",
  "/blog/product-design-process-discovery-to-dev-ready-ui",
  "/blog/programmatic-local-seo-nextjs-technical-checklist",
  "/blog/wallet-passes-vs-loyalty-app",
  "/blog/web-app-vs-website-which-does-your-business-need",
  "/blog/website-migration-url-preservation-checklist",
  "/blog/what-is-an-mvp-and-how-do-you-build-one",
  "/case-studies",
  "/case-studies/glitz-and-glamour-studio",
  "/case-studies/rise-up-construction",
  "/case-studies/telal-al-bidaya",
  "/contact",
  "/pricing",
  "/services",
  "/services/ai-automation",
  "/services/apple-google-wallet-development",
  "/services/custom-software-development",
  "/services/mobile-app-development",
  "/services/mvp-development",
  "/services/nextjs-seo-audit",
  "/services/paid-advertising",
  "/services/product-design",
  "/services/search-engine-optimization",
  "/services/web-application-development",
  "/solutions",
  "/solutions/bilingual-contract-signing",
  "/solutions/crm-lead-qualification-automation",
  "/solutions/custom-booking-platform",
  "/solutions/customer-self-service-portal",
  "/solutions/ecommerce-order-management",
  "/solutions/property-management-erp",
  "/solutions/recruitment-agency-portal",
  "/solutions/roofing-construction-crm",
  "/solutions/salon-loyalty-software",
  "/solutions/security-workforce-dispatch",
  "/solutions/spreadsheet-to-custom-crm",
  "/solutions/travel-document-workflow",
  "/solutions/web-mobile-shared-backend",
  "/tools",
  "/tools/custom-software-tco-calculator",
  "/tools/wallet-loyalty-cost-calculator"
]);

export const offers = {
  'booking-system': {service:'web-application-development', label:'Custom booking system', path:'/solutions/custom-booking-platform'},
  'nextjs-audit': {service:'nextjs-seo-audit', label:'Next.js SEO audit', path:'/services/nextjs-seo-audit'},
  'custom-crm': {service:'custom-software-development', label:'Custom CRM', path:'/services/custom-software-development'},
};

export function campaignTag(value) {
  return typeof value === 'string' && /^[a-z0-9_. -]{1,120}$/i.test(value.trim()) ? value.trim() : '';
}

export function publicPath(raw) {
  const path = typeof raw === 'string' ? raw.split(/[?#]/)[0] : '';
  return publicPaths.has(path) ? path : null;
}

export function referrerOrigin(value) {
  try {
    const url = new URL(value);
    if (['http:', 'https:'].includes(url.protocol)) return url.origin;
  } catch {}
  return '';
}

export function validOffer(id, service) {
  return typeof id === 'string' && Object.hasOwn(offers,id) && offers[id].service === service ? id : '';
}

export function quoteLink(service, id) {
  const offer = validOffer(id, service);
  return '/contact?service=' + encodeURIComponent(service) + (offer ? '&offer=' + offer : '');
}

export function pathOffer(path, hash='') {
  if (path === offers['booking-system'].path || path === '/case-studies/glitz-and-glamour-studio') return 'booking-system';
  if (path === offers['nextjs-audit'].path) return 'nextjs-audit';
  if (path === '/case-studies/rise-up-construction' || path === '/solutions/roofing-construction-crm' ||
    (path === offers['custom-crm'].path && hash === '#custom-crm')) return 'custom-crm';
  return '';
}

// Only carry a choice through pricing. An explicit service always wins.
let pricingOffer = '';
export function currentOffer() {
  if (typeof window === 'undefined') return '';
  const {pathname,search,hash} = window.location;
  const params = new URLSearchParams(search);
  const choice = pathOffer(pathname,hash);
  if (pathname === '/contact' && (params.has('package') || params.has('goal'))) return '';
  if (pathname === '/contact' && (params.has('service') || params.has('offer'))) {
    return validOffer(params.get('offer'),params.get('service'));
  }
  if (pathname === '/pricing' || pathname === '/contact') {
    try { pricingOffer = window.sessionStorage.getItem('pv_pricing_offer') || ''; } catch {}
    return Object.hasOwn(offers,pricingOffer) ? pricingOffer : '';
  }
  pricingOffer = choice;
  try { window.sessionStorage.setItem('pv_pricing_offer',choice); } catch {}
  return choice;
}
