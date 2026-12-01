import type { BlogBlock, SeoFields, ServiceFaq } from './types';
import { LEADER_IDS } from './portfolio';
import { assertSeoFields } from './validate';

export interface Tool extends SeoFields {
  slug: string;
  title: string;
  seoTitle?: string;
  mode: 'tco' | 'wallet';
  updatedAt?: string;
  metaDescription?: string;
  description: string;
  service: string;
  guide: string;
  example: string;
  body?: BlogBlock[];
  faqs?: ServiceFaq[];
}

export const TOOLS: Tool[] = [
  {
    slug: 'wallet-loyalty-cost-calculator',
    title: 'Wallet Loyalty Cost Calculator (Free) — Pass vs SaaS',
    ogTitle: 'Wallet Loyalty Cost Calculator: Pass SaaS vs Custom Build',
    metaDescription:
      'Use this free wallet loyalty cost calculator to compare 24-month pass SaaS vs custom Apple & Google Wallet setup, $99/yr certs, and break-even.',
    description:
      'This free wallet loyalty cost calculator compares a managed pass SaaS plan against a custom Apple Wallet and Google Wallet build over 1 to 120 months. Enter setup fees, monthly tiers or hosting, and front-desk hours to see total spend and your break-even month.',
    mode: 'wallet',
    updatedAt: '2026-12-01',
    lastReviewedAt: '2026-12-01',
    author: 'zeeshan-khan',
    reviewedBy: 'christian-lavalle',
    primaryKeyword: 'wallet loyalty cost calculator',
    secondaryKeywords: [
      'Apple Wallet loyalty card cost',
      'Google Wallet pass pricing comparison',
      'digital stamp card SaaS vs custom build',
      'PassKit loyalty 24-month budget',
    ],
    searchIntent: 'commercial',
    review: 'pending-sme',
    service: 'apple-google-wallet-development',
    guide: 'apple-google-wallet-loyalty-cards-for-business',
    example:
      'Illustrative inputs: a managed pass service with 300 setup, 120/month, and 2 staff hours/month at 25/hour totals 4,380 over 24 months. A custom Wallet build with 5,000 setup, 60/month, and the same staff time totals 7,640 over 24 months, crossing at month 79.',
    sources: [
      {
        label: 'Apple Developer — Apple Developer Program Membership',
        url: 'https://developer.apple.com/programs/whats-included/',
        claim: 'Apple Developer Program membership costs $99 USD per membership year and includes Pass Type ID certificates and APNs push keys.',
      },
      {
        label: 'Apple Developer — Apple Wallet Get Started',
        url: 'https://developer.apple.com/wallet/get-started/',
        claim: 'Issuing and updating Apple Wallet .pkpass bundles requires a Pass Type ID certificate and HTTPS web service endpoints.',
      },
      {
        label: 'Google for Developers — Google Wallet Loyalty Cards Prerequisites',
        url: 'https://developers.google.com/wallet/retail/loyalty-cards/use-cases/prerequisites',
        claim: 'Google Pay & Wallet Console issuer access and Google Wallet REST API updates carry no per-pass license fee from Google.',
      },
    ],
    evidence: [
      {
        type: 'diagram',
        ref: 'public/diagrams/wallet-loyalty-cost-calculator-model.svg',
        note: 'Cumulative 0-to-84-month cost curve comparing managed pass SaaS against custom Apple PassKit and Google Wallet integration.',
      },
      {
        type: 'code',
        ref: 'lib/cost-models.mjs',
        note: 'Deterministic compareCosts() model and EXAMPLE_WALLET fixture ($4,380 vs $7,640 at 24 months; month 79 crossing) verified by scripts/check-cost-models.mjs.',
      },
      {
        type: 'code',
        ref: '.local-seo/evidence/glitz.md',
        note: 'Production Apple PassKit (passkit-generator@^3.5.7, @parse/node-apn@^7.1.0) and Google Wallet (jose@^6.1.3) loyalty stamp stack shipped for Glitz & Glamour Studio.',
      },
    ],
    body: [
      {
        type: 'h2',
        id: 'wallet-calculator-methodology',
        text: 'How the wallet loyalty cost calculator models 24-month spend',
      },
      {
        type: 'p',
        text: 'Many loyalty card vendors compare a low monthly SaaS tier against an expensive native app. That skips the middle path many studios and retailers pick: an owned backend wired directly to Apple Wallet and Google Wallet passes. Use this **wallet loyalty cost calculator** to test quotes side by side before choosing a pass builder or [Apple & Google Wallet development](/services/apple-google-wallet-development).',
      },
      {
        type: 'p',
        text: 'Every figure uses an undiscounted linear formula that you can check by hand without JavaScript. Because Apple Wallet and Google Wallet live on phones out of the box, neither option charges per-member app seats. Put card-volume tiers or webhook fees inside the monthly pass line:',
      },
      {
        type: 'code',
        lang: 'text',
        caption: 'Exact pass cost formula in lib/cost-models.mjs.',
        code: `// Sum monthly pass fee and staff handling time.
Recurring = Monthly_Pass_Or_Hosting + (Staff_Hours * Hourly_Rate)
// Multiply recurring spend across your chosen months.
Total     = Upfront_Setup + (Months * Recurring)
// Find the break-even month when custom costs less per month.
Crossing  = Math.ceil((Setup_B - Setup_A) / (Recurring_A - Recurring_B))`,
      },
      {
        type: 'image',
        src: '/diagrams/wallet-loyalty-cost-calculator-model.svg',
        alt: 'Wallet loyalty cost calculator curve comparing pass SaaS vs custom build over 84 months',
        caption:
          'Illustrative EXAMPLE_WALLET curve: managed SaaS totals $4,380 at Month 24 vs $7,640 for custom Wallet ($3,260 gap). Lines cross at Month 79 ($14,580 vs $14,240 at Month 84).',
        width: 1200,
        height: 675,
      },
      {
        type: 'h2',
        id: 'loyalty-pass-budget-inputs',
        text: 'What to include in each loyalty pass cost input',
      },
      {
        type: 'p',
        text: 'Drawing pass artwork is quick. Running a clean stamp ledger takes solid rules. Price the same operational steps on both sides so your comparison stays fair:',
      },
      {
        type: 'ul',
        items: [
          '**Initial pass setup & POS link:** Include card setup, counter QR signs, scanner onboarding, and any webhook tool linking your booking or POS system.',
          '**Custom PassKit & Wallet build:** Enter a fixed quote covering your member ledger, [Apple PassKit vs Google Wallet sync routes](/blog/apple-wallet-vs-google-wallet-loyalty-implementation), and redemption checks.',
          '**Monthly tier vs hosting & certs:** Pass SaaS fees often rise with active cards or branches. On custom builds, add server hosting plus your **$99/year** [Apple Developer Program fee](https://developer.apple.com/programs/whats-included/) (~$8.25/month). Google charges **$0** for the [Google Wallet REST API](https://developers.google.com/wallet/retail/loyalty-cards/use-cases/prerequisites).',
          '**Staff hours per month:** Count front-desk time fixing missed punches. At [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) in San Marcos, CA, completing a booking checks a boolean stamp guard and pushes 10-stamp updates to iOS and Android automatically.',
        ],
      },
      {
        type: 'h2',
        id: 'illustrative-wallet-example',
        text: 'Illustrative 24-month worked example: pass SaaS vs custom integration',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Illustrative example — fictional planning figures',
        text: 'Clicking Load pass example fills in the EXAMPLE_WALLET test values below. These numbers show how the math works and are never a Projekts Vision quote.',
      },
      {
        type: 'table',
        caption: 'Illustrative 24-month and 84-month pass comparison in USD.',
        columns: ['Budget line', 'Managed pass SaaS (Illustrative)', 'Custom Wallet build (Illustrative)'],
        rows: [
          ['Upfront setup', '$300', '$5,000'],
          ['Monthly tier or hosting', '$120 / mo', '$60 / mo'],
          ['Front-desk admin (2h x $25)', '$50 / mo', '$50 / mo'],
          ['Combined monthly spend', '$170 / mo', '$110 / mo'],
          ['Month 24 total', '$4,380', '$7,640 ($3,260 higher)'],
          ['Month 84 total', '$14,580', '$14,240 (crosses M79)'],
        ],
      },
      {
        type: 'p',
        text: 'Look at what this **Illustrative** table proves. When a pass SaaS fits your rules at $120/month with equal staff effort, **managed SaaS is $3,260 cheaper over 24 months**. Saving $60/month ($170 minus $110) against a $4,700 setup gap ($5,000 minus $300) takes ceil(4,700 / 60) = **79 months** to break even.',
      },
      {
        type: 'p',
        text: 'What pulls break-even inside 24 months? Multi-store SaaS tiers above $220/month, connector overages, or 8 hours of desk fixes when rented cards lack [automatic appointment stamp triggers](/blog/automatic-loyalty-stamps-after-appointment-completion).',
      },
      {
        type: 'h2',
        id: 'interpreting-wallet-break-even',
        text: 'How to read your pass break-even month and workflow fit',
      },
      {
        type: 'p',
        text: 'If Option A costs less upfront and less per month, no break-even month exists because the curves never cross. Pick a flat-rate pass SaaS when you run one counter, scan QR codes by hand, and need fast launch.',
      },
      {
        type: 'p',
        text: 'Pick custom [salon loyalty software](/solutions/salon-loyalty-software) when stamps must fire from booking records, when you want SQL ownership of member history, or when weighing [Wallet passes vs a loyalty app](/blog/wallet-passes-vs-loyalty-app).',
      },
      {
        type: 'h2',
        id: 'wallet-assumptions-and-exclusions',
        text: 'Model assumptions, exclusions, and browser privacy',
      },
      {
        type: 'p',
        text: 'All math runs inside your browser. We log anonymous tool clicks, never your numbers. Results use one nominal currency (USD, GBP, EUR, OMR, or PKR) and omit tax, reward cost of goods, SMS fees, and repeat-visit revenue. Check our [fixed quotes and care plans](/pricing) or our [Wallet loyalty cards guide](/blog/apple-google-wallet-loyalty-cards-for-business) to scope your build.',
      },
      {
        type: 'h2',
        id: 'embed-wallet-loyalty-cost-calculator',
        text: 'Embed or reference this wallet loyalty cost calculator',
      },
      {
        type: 'p',
        text: 'Salon consultants, POS integrators, and retail bloggers may embed this wallet loyalty cost calculator in planning articles with a visible source link. Paste the HTML snippet below into any CMS block to frame `#calculator` directly:',
      },
      {
        type: 'code',
        lang: 'html',
        caption: 'Embed snippet with source attribution for /tools/wallet-loyalty-cost-calculator.',
        code: `<iframe
  src="https://projektsvision.com/tools/wallet-loyalty-cost-calculator#calculator"
  title="Wallet Loyalty Cost Calculator — Projekts Vision"
  width="100%"
  height="760"
  loading="lazy"
  style="border:1px solid #262626;border-radius:16px;"
></iframe>
<p><small>Source: <a href="https://projektsvision.com/tools/wallet-loyalty-cost-calculator">Wallet Loyalty Cost Calculator by Projekts Vision</a></small></p>`,
      },
      {
        type: 'h2',
        id: 'wallet-calculator-sources',
        text: 'Sources',
      },
      {
        type: 'ul',
        items: [
          '[Apple Developer Program — Membership ($99/year)](https://developer.apple.com/programs/whats-included/).',
          '[Apple Developer — Apple Wallet Get Started](https://developer.apple.com/wallet/get-started/).',
          '[Google for Developers — Loyalty Cards Prerequisites](https://developers.google.com/wallet/retail/loyalty-cards/use-cases/prerequisites).',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does Apple or Google charge a fee per loyalty pass installed?',
        answer: 'No. Neither company charges per pass or per push alert. Apple requires a $99/year [Apple Developer Program](https://developer.apple.com/programs/whats-included/) account for Pass Type ID certs and APNs keys. Google Pay & Wallet Console access is $0.',
      },
      {
        question: 'Why does Wallet mode hide per-user seat inputs?',
        answer: 'Buyers save pkpass files and Google loyalty objects into built-in phone wallets, so customer seat fees are zero. If a SaaS vendor prices tiers by cardholder blocks or scanner logins, enter that full tier price in the monthly field.',
      },
      {
        question: 'Why do Wallet lock-screen updates cost less than SMS texts?',
        answer: 'Apple PassKit pushes run over HTTP/2 APNs and Google updates run over REST calls. Both skip per-message telecom SMS and MMS carrier fees. Keep SMS only as a backup for guests who skip the pass.',
      },
      {
        question: 'When is a managed loyalty pass SaaS smarter than custom code?',
        answer: 'Pick SaaS when you need a simple punch card fast, staff can scan QR codes at checkout, and your monthly tier stays flat. Low monthly fees beat custom setup costs over 24 months when manual work stays low.',
      },
      {
        question: 'What ongoing costs stay after a custom Wallet launch?',
        answer: 'Plan for your $99/year Apple Developer renewal, yearly Pass Type ID cert rotation, light cloud hosting, and optional care if your POS API changes.',
      },
      {
        question: 'Are the loaded pass example numbers a Projekts Vision quote?',
        answer: 'No. Every number in EXAMPLE_WALLET ($300 vs $5,000 setup) is purely illustrative so you can check the equation. Real [Apple & Google Wallet development](/services/apple-google-wallet-development) quotes depend on your POS webhooks and reward rules.',
      },
    ],
  },
  {
    slug: 'custom-software-tco-calculator',
    title: 'Custom Software TCO Calculator (Free) — 24-Month Cost',
    ogTitle: 'Custom Software TCO Calculator: SaaS Seats vs Owned Build',
    metaDescription:
      'Run our free custom software TCO calculator to compare 24-month SaaS per-seat licenses and workaround hours against a fixed-quote custom build.',
    description:
      'Use this free custom software TCO calculator to compare off-the-shelf SaaS plans against an owned build over 1 to 120 months. Enter onboarding, user seats, monthly workaround labor, cloud hosting, and support to see total cost and your crossover month.',
    mode: 'tco',
    updatedAt: '2026-12-01',
    lastReviewedAt: '2026-12-01',
    author: 'christian-lavalle',
    reviewedBy: 'umar-farooq',
    primaryKeyword: 'custom software TCO calculator',
    secondaryKeywords: [
      'build vs buy software calculator',
      'SaaS vs custom software total cost of ownership',
      '24-month software licensing break-even',
      'per-seat SaaS cost vs owned code',
    ],
    searchIntent: 'commercial',
    review: 'pending-sme',
    service: 'custom-software-development',
    guide: 'custom-software-vs-off-the-shelf-saas-tco-guide',
    example:
      'Illustrative SaaS stack: 1,200 onboarding + 24 × (100 base + 12 seats × 35 + 8 workaround hours × 25) = 18,480. Illustrative custom build: 14,000 build + 24 × (180 hosting/care + 3 oversight hours × 25) = 20,120 (crossover at month 28).',
    sources: [
      {
        label: 'TechFAR Hub (U.S. Digital Service) — Software Acquisition Lifecycle & TCO',
        url: 'https://techfarhub.usds.gov/get-started/acquisition-lifecycle/',
        claim: 'Software total cost of ownership covers initial build, licensing, data transition, integration, and ongoing operations.',
      },
      {
        label: 'FinOps Foundation — Cloud FinOps Framework',
        url: 'https://www.finops.org/framework/',
        claim: 'Owned cloud software carries ongoing compute, storage, backup, and operational engineering expenses.',
      },
      {
        label: 'OWASP Cheat Sheet Series — Authorization Cheat Sheet',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
        claim: 'Server-side role and permission matrices let teams add internal and field roles without per-seat vendor gates.',
      },
    ],
    evidence: [
      {
        type: 'diagram',
        ref: 'public/diagrams/custom-software-tco-calculator-model.svg',
        note: '36-month cumulative TCO crossover chart comparing a 12-seat SaaS stack plus workaround hours against an owned custom build.',
      },
      {
        type: 'code',
        ref: 'lib/cost-models.mjs',
        note: 'Verified compareCosts() engine and EXAMPLE_TCO 24-month fixture ($18,480 SaaS vs $20,120 custom; month 28 crossover) asserted in scripts/check-cost-models.mjs.',
      },
      {
        type: 'data',
        ref: '.local-seo/evidence/riseup.md',
        note: 'Verified Rise Up Roofing CRM architecture (5 macro / 15 granular Kanban stages, 53 RBAC permissions, Proposal Studio) operating across crews without per-seat SaaS fees.',
      },
    ],
    body: [
      {
        type: 'h2',
        id: 'tco-calculator-equation',
        text: 'How the custom software TCO calculator compares build vs SaaS',
      },
      {
        type: 'p',
        text: 'Comparing a month-one SaaS bill against a build quote hides two major multi-year costs. Rented tools compound **per-seat fees**, while owned code still needs **cloud hosting and maintenance**. This **custom software TCO calculator** puts both stacks on one timeline so you can weigh [custom software development](/services/custom-software-development) with honest inputs.',
      },
      {
        type: 'p',
        text: 'Following [TechFAR Hub lifecycle cost rules](https://techfarhub.usds.gov/get-started/acquisition-lifecycle/), each path adds upfront transition spend to monthly run-rates across 1 to 120 months. You can read the exact equation below without JavaScript:',
      },
      {
        type: 'code',
        lang: 'text',
        caption: 'Undiscounted TCO equation in lib/cost-models.mjs.',
        code: `// Combine base platform or hosting, user seats, and staff hours.
Run_Rate  = Base_Monthly + (Seats * Seat_Fee) + (Workaround_Hours * Hourly_Cost)
// Sum upfront onboarding or build with recurring run-rate.
Total_TCO = Upfront_Cost + (Months * Run_Rate)
// Find the crossover month when owned software costs less monthly.
Crossover = Math.ceil((Setup_Custom - Setup_SaaS) / (Run_Rate_SaaS - Run_Rate_Custom))`,
      },
      {
        type: 'image',
        src: '/diagrams/custom-software-tco-calculator-model.svg',
        alt: 'Custom software TCO calculator chart showing 12-seat SaaS vs custom build crossover at Month 28',
        caption:
          'Illustrative EXAMPLE_TCO curve: 12-seat SaaS totals $18,480 at Month 24 vs $20,120 for custom ($1,640 SaaS edge). Curves cross at Month 28 ($27,120 vs $23,180 at Month 36).',
        width: 1200,
        height: 675,
      },
      {
        type: 'h2',
        id: 'four-tco-cost-drivers',
        text: 'Four budget lines that shift your software crossover point',
      },
      {
        type: 'p',
        text: 'Pull four real numbers from your current bills and staff calendars before trusting any build-versus-buy sheet:',
      },
      {
        type: 'ul',
        items: [
          '**Onboarding & data migration:** Neither path starts free. SaaS needs workspace setup and CSV cleanup. Custom software uses a fixed quote covering schema design, UI, and [spreadsheet-to-custom-crm migration](/solutions/spreadsheet-to-custom-crm).',
          '**Seat growth & permission gates:** Vendors often lock audit logs or role controls ([OWASP authorization rules](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)) inside pricey tiers. In our [roofing & construction CRM](/solutions/roofing-construction-crm) for Rise Up Roofing, crews share a 5-macro / 15-Kanban stage pipeline, 24h–168h SLA timers, 53 RBAC permissions, and a Letter PDF Proposal Studio with zero vendor seat fees.',
          '**Workaround & CSV hours:** Log hours spent re-keying spreadsheets when generic tools reject local rules. For Telal Al-Bidaya in Muscat, our [property management ERP](/solutions/property-management-erp) uses FastAPI and SQLite WAL for English/Arabic RTL views, 3-decimal OMR math, 5% Oman VAT TaxInvoice rows, and Puppeteer PDF contracts.',
          '**Cloud hosting & monthly care:** Owning code drops seat rent, never server bills ([FinOps cloud framework](https://www.finops.org/framework/)). Always budget VPS hosting, backups, email APIs, and patching on the custom side.',
        ],
      },
      {
        type: 'h2',
        id: 'illustrative-tco-walkthrough',
        text: 'Illustrative 24-month TCO walkthrough: 12-seat SaaS vs owned build',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Illustrative example — non-quote test scenario',
        text: 'Clicking Load TCO example loads the EXAMPLE_TCO numbers below. In this unbiased test, SaaS finishes lower at Month 24 before crossing in Year 3.',
      },
      {
        type: 'table',
        caption: 'Illustrative 24-month and 36-month TCO comparison in USD.',
        columns: ['TCO line', '12-seat SaaS stack (Illustrative)', 'Owned custom build (Illustrative)'],
        rows: [
          ['Upfront setup or build', '$1,200', '$14,000'],
          ['Base platform or cloud care', '$100 / mo', '$180 / mo'],
          ['User seats (12 x $35 vs 0)', '$420 / mo', '$0 / mo'],
          ['Admin & CSV labor ($25/hr)', '$200 / mo (8h)', '$75 / mo (3h)'],
          ['Monthly run-rate', '$720 / mo', '$255 / mo'],
          ['Month 24 TCO', '$18,480 ($1,640 lower)', '$20,120'],
          ['Month 36 TCO', '$27,120', '$23,180 (crosses M28)'],
        ],
      },
      {
        type: 'p',
        text: 'Check that **Illustrative** result closely. At Month 24, the 12-seat SaaS plan totals **$18,480** vs **$20,120** for custom (**$1,640** less on SaaS). Because custom saves **$465/month** ($720 minus $255) against a **$12,800** upfront gap ($14,000 minus $1,200), the lines cross at ceil(12,800 / 465) = **Month 28**. By Month 36, owned code saves **$3,940**.',
      },
      {
        type: 'h2',
        id: 'interpreting-tco-crossover',
        text: 'Reading your TCO spread alongside workflow ownership',
      },
      {
        type: 'p',
        text: 'Keep off-the-shelf SaaS for payroll, email, and standard accounting. If your current tool fits 85% of daily work and offers clean webhooks, a small API bridge often beats a full rebuild. See our [24-month custom software vs SaaS TCO guide](/blog/custom-software-vs-off-the-shelf-saas-tco-guide) for that middle path.',
      },
      {
        type: 'p',
        text: 'Build custom software when seat fees penalize field crews, when bilingual contracts or dispatch rules break rented forms (as in [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio)), or when you will run the system past your crossover month. To estimate your upfront build input, read [how much custom software costs](/blog/how-much-does-custom-software-development-cost).',
      },
      {
        type: 'h2',
        id: 'tco-boundaries-and-privacy',
        text: 'Financial boundaries, exclusions, and local execution',
      },
      {
        type: 'p',
        text: 'Every calculation stays inside your browser tab; we never send typed budgets to our CRM. Figures are undiscounted in one currency and omit annual vendor price hikes (5%–10%), tax treatment, financing, and faster quoting revenue. Review our [fixed project quotes and retainers](/pricing) when you want a written engineering scope.',
      },
      {
        type: 'h2',
        id: 'embed-custom-software-tco-calculator',
        text: 'Embed or cite this custom software TCO calculator',
      },
      {
        type: 'p',
        text: 'Fractional CTOs, procurement leads, and engineering writers can embed this custom software TCO calculator inside build-versus-buy memos or guides. Copy the responsive HTML block below and keep the source link intact:',
      },
      {
        type: 'code',
        lang: 'html',
        caption: 'Responsive iframe snippet for /tools/custom-software-tco-calculator.',
        code: `<iframe
  src="https://projektsvision.com/tools/custom-software-tco-calculator#calculator"
  title="Custom Software TCO Calculator — Projekts Vision"
  width="100%"
  height="820"
  loading="lazy"
  style="border:1px solid #262626;border-radius:16px;"
></iframe>
<p><small>Calculator by <a href="https://projektsvision.com/tools/custom-software-tco-calculator">Projekts Vision — Custom Software TCO Calculator</a></small></p>`,
      },
      {
        type: 'h2',
        id: 'tco-calculator-sources',
        text: 'Sources',
      },
      {
        type: 'ul',
        items: [
          '[TechFAR Hub (U.S. Digital Service) — Acquisition Lifecycle & TCO](https://techfarhub.usds.gov/get-started/acquisition-lifecycle/).',
          '[FinOps Foundation — Cloud FinOps Framework](https://www.finops.org/framework/).',
          '[OWASP Cheat Sheet Series — Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html).',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why does the 24-month example show SaaS costing less than custom software?',
        answer: 'An honest model never rigs the outcome. With 12 seats at $35/month and a $14,000 build, SaaS ($18,480) stays $1,640 below custom ($20,120) at Month 24 before crossing at Month 28. At 20 seats or 36 months ($27,120 vs $23,180), owned code costs less.',
      },
      {
        question: 'Should I enter $0 for monthly costs on Owned Custom Software?',
        answer: 'Never. Even without seat fees, live apps need VPS or cloud hosting, database backups, TLS domains, email credits, and security updates. Include those monthly bills plus oversight hours so your crossover month stays honest.',
      },
      {
        question: 'When would a custom build still carry per-seat fees?',
        answer: 'Your own Next.js, Node.js, or Python code carries zero user license fees, so custom seats default to 0. Use the third-party seat field only if you embed a paid per-agent SDK like a commercial map or call-center dialer.',
      },
      {
        question: 'How should I measure monthly workaround and CSV hours?',
        answer: 'Time two staff members for one week whenever they export CSVs, fix mismatched IDs across apps, or build manual PDF quotes. Multiply weekly hours by 4.33 for monthly hours, then enter your loaded hourly wage.',
      },
      {
        question: 'Why did no TCO crossover month appear for my inputs?',
        answer: 'A crossover exists only when one stack costs less upfront and the other costs less per month. If SaaS is lower both upfront and monthly, SaaS leads at every month on price alone.',
      },
      {
        question: 'Does this TCO calculator send our numbers to Projekts Vision?',
        answer: 'No. Values stay in local browser state. Analytics logs only that the tool or example preset ran, never the USD, OMR, GBP, EUR, or PKR figures you type.',
      },
    ],
  },
];

export function getPublishedTools(): Tool[] {
  for (const t of TOOLS) assertSeoFields('tool', t, LEADER_IDS);
  return TOOLS;
}

export function getTool(slug: string): Tool | undefined {
  return getPublishedTools().find((t) => t.slug === slug);
}
