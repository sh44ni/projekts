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
  questionAnswered?: string;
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
    seoTitle: 'Wallet Loyalty Cost Calculator | Projekts Vision',
    ogTitle: 'Wallet Loyalty Cost Calculator: Pass SaaS vs Custom Build',
    metaDescription:
      'Use this free wallet loyalty cost calculator to compare 24-month pass SaaS vs custom Apple & Google Wallet setup, $99/yr certs, and break-even.',
    questionAnswered:
      'Should we pay a monthly loyalty SaaS fee or build direct Apple Wallet and Google Wallet passes tied to our own bookings?',
    description:
      'This free wallet loyalty cost calculator compares a managed pass SaaS plan against a custom Apple Wallet and Google Wallet build over 1 to 120 months. Enter setup fees, monthly tiers or hosting, and front-desk hours to see total spend and your break-even month.',
    mode: 'wallet',
    updatedAt: '2026-12-24',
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
        label: 'Google for Developers — Google Wallet Loyalty Cards',
        url: 'https://developers.google.com/wallet/retail/loyalty-cards',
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
          '**Monthly tier vs hosting & certs:** Pass SaaS fees often rise with active cards or branches. On custom builds, add server hosting plus your **$99/year** [Apple Developer Program fee](https://developer.apple.com/programs/whats-included/) (~$8.25/month). Google charges **$0** for the [Google Wallet REST API](https://developers.google.com/wallet/retail/loyalty-cards).',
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
        text: 'Pick custom [salon loyalty software](/solutions/salon-loyalty-software) when stamps must fire from booking records, when you want SQL ownership of member history, or when comparing [Apple & Google Wallet loyalty cards](/blog/apple-google-wallet-loyalty-cards-for-business) against a custom app.',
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
        text: 'Salon consultants, POS integrators, and retail bloggers may embed this wallet loyalty cost calculator in planning articles with a visible source link. Paste the HTML snippet below into any CMS block to embed the standalone calculator widget (with no page chrome or chatbot):',
      },
      {
        type: 'code',
        lang: 'html',
        caption: 'Standalone embed snippet with source attribution for /tools/wallet-loyalty-cost-calculator.',
        code: `<iframe
  src="https://projektsvision.com/embed/tools/wallet-loyalty-cost-calculator"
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
          '[Google for Developers — Google Wallet Loyalty Cards](https://developers.google.com/wallet/retail/loyalty-cards).',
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
    title: 'Custom Software TCO Calculator (Free) — SaaS vs Build',
    seoTitle: 'Custom Software TCO Calculator | Projekts Vision',
    ogTitle: 'Custom Software TCO Calculator: Multi-Subscription Savings',
    metaDescription:
      'Run our free multi-subscription custom software TCO calculator to compare SaaS seats, annual tools, and migration costs over 12 to 60 months.',
    questionAnswered:
      'Should we keep paying for multiple per-seat software subscriptions or replace part of our stack with an owned custom system?',
    description:
      'Use this free multi-subscription custom software TCO calculator to compare existing monthly or annual SaaS plans against an owned build over 12, 24, 36, or 60 months. Flag tools to replace, keep, or mark unknown, separate card-processing fees, and see total cost and break-even month.',
    mode: 'tco',
    updatedAt: '2026-12-24',
    lastReviewedAt: '2026-12-03',
    author: 'christian-lavalle',
    reviewedBy: 'umar-farooq',
    primaryKeyword: 'custom software TCO calculator',
    secondaryKeywords: [
      'build vs buy software calculator',
      'SaaS vs custom software total cost of ownership',
      'multi-subscription software savings calculator',
      'per-seat SaaS cost vs owned code',
    ],
    searchIntent: 'commercial',
    review: 'pending-sme',
    service: 'custom-software-development',
    guide: 'custom-software-vs-off-the-shelf-saas-tco-guide',
    example:
      'Illustrative Spec example: $500/month in replaced software subscriptions vs a $5,000 custom build plus $150/month hosting and care over 36 months equals $18,000 SaaS vs $10,400 custom ($7,600 net savings, Month 15 break-even).',
    sources: [
      {
        label: 'NIST SP 800-160 Vol. 1 Rev. 1 — System Life Cycle Processes',
        url: 'https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final',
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
        note: '36-month cumulative TCO crossover chart comparing a SaaS stack against an owned custom build.',
      },
      {
        type: 'code',
        ref: 'lib/cost-models.mjs',
        note: 'Integer minor-unit calculateSubscriptionSavings() and compareCosts() models verified by scripts/check-cost-models.mjs (including $7,600 savings / Month 15 break-even and 0.001 OMR precision).',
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
        text: 'How the custom software TCO calculator models multi-subscription stacks',
      },
      {
        type: 'p',
        text: 'Comparing one month of SaaS against a build quote hides two multi-year facts. Rented stacks combine per-seat plans and annual add-ons, while owned builds require build, migration, training, and hosting. This **custom software TCO calculator** places every tool on one 12 to 60-month timeline so you can compare [custom software development](/services/custom-software-development) with subscriptions. For a sales team, use this [sample CRM workflow](/services/custom-software-development#custom-crm) to decide which integrations belong in your build quote.',
      },
      {
        type: 'p',
        text: 'Following [NIST SP 800-160 lifecycle cost stages](https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final), all math runs in integer minor units (`100` for USD, GBP, EUR, and PKR; `1000` baisa for OMR). Tools marked **keep** stay on both sides. Tools marked **unknown** trigger a warning banner instead of counting as $0 saved. Card-processing fees stay strictly separate.',
      },
      {
        type: 'code',
        lang: 'text',
        caption: 'Exact integer minor-unit TCO equation in lib/cost-models.mjs.',
        code: `// Sum monthlyized spend for tools marked replace or keep (excluding unknown and payment fees).
Existing_Total = Existing_Setup + (Horizon_Months * (Replaced_Monthly + Retained_Monthly))
Upfront_Total  = Build_Cost + Migration_Cost + Training_Cost
Custom_Total   = Upfront_Total + (Horizon_Months * (Retained_Monthly + Custom_Monthly))
Net_Savings    = Existing_Total - Custom_Total
Break_Even     = Upfront_Gap <= 0 ? 1 : Math.ceil(Upfront_Gap / (Replaced_Monthly - Custom_Monthly))`,
      },
      {
        type: 'image',
        src: '/diagrams/custom-software-tco-calculator-model.svg',
        alt: 'Custom software TCO calculator chart comparing multi-year SaaS costs against an owned custom build',
        caption:
          'Illustrative multi-year TCO crossover curve comparing recurring SaaS licensing and add-ons against fixed-quote build plus monthly cloud care.',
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
        text: 'Gather four real figures from your current billing statements and rollout plan before trusting any build-versus-buy comparison:',
      },
      {
        type: 'ul',
        items: [
          '**Subscription status (Replace, Keep, or Unknown):** Keep off-the-shelf tools like payroll or email in your stack so they are billed on both sides. Mark unclear vendor contracts as **unknown**—the calculator flags an incomplete estimate instead of counting unknown spend as $0 saved.',
          '**Seat growth & permission gates:** Vendors often lock audit logs or role controls ([OWASP authorization rules](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)) inside higher per-seat tiers. In our [roofing & construction CRM](/solutions/roofing-construction-crm) for Rise Up Roofing, crews share a 5-macro / 15-Kanban stage pipeline, 24h–168h SLA timers, 53 RBAC permissions, and a Letter PDF Proposal Studio with zero vendor seat fees.',
          '**Migration, training & bilingual rules:** Include one-time data cleanup and staff onboarding alongside the build quote. For Telal Al-Bidaya in Muscat, our [property management ERP](/solutions/property-management-erp) uses FastAPI and SQLite WAL for English/Arabic RTL views, 3-decimal OMR math, 5% Oman VAT TaxInvoice rows, and Puppeteer PDF contracts.',
          '**Cloud hosting, care & card processing:** Owning code drops software seat rent, never infrastructure or merchant fees ([FinOps cloud framework](https://www.finops.org/framework/)). Always budget VPS hosting and care on the custom side, and toggle payment-processing rows separately so Stripe or POS card fees are never miscounted as software savings.',
        ],
      },
      {
        type: 'h2',
        id: 'illustrative-tco-walkthrough',
        text: 'Illustrative 36-month TCO walkthrough: SaaS stack vs owned build',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Illustrative example — fictional planning figures (not a quote)',
        text: 'Clicking Load illustrative example fills in a multi-row planning stack (replaced tools, kept payroll, and isolated payment processing). The verified baseline table below shows the clean 36-month $500/month replacement math.',
      },
      {
        type: 'table',
        caption: 'Illustrative 36-month TCO comparison in USD ($500/month replaced vs $5,000 build + $150/month custom).',
        columns: ['TCO line', 'Current SaaS stack (Illustrative)', 'Owned custom build (Illustrative)'],
        rows: [
          ['Upfront build & transition', '$0', '$5,000'],
          ['Replaced software subscriptions', '$500 / mo', '$0 / mo'],
          ['Cloud hosting & monthly care', '$0 / mo', '$150 / mo'],
          ['Monthly recurring difference', '$500 / mo', '$150 / mo ($350/mo lower)'],
          ['Month 36 total', '$18,000', '$10,400 ($7,600 net savings)'],
          ['Break-even month', '—', 'Month 15 (ceil($5,000 / $350))'],
        ],
      },
      {
        type: 'p',
        text: 'Notice how clear this **Illustrative** table is. Over 36 months, replacing **$500/month** in SaaS fees totals **$18,000**. A **$5,000** build plus **$150/month** in hosting and care totals **$10,400**. That leaves **$7,600** in net savings and hits break-even at **Month 15**. If SaaS costs $100/month while a build costs $10,000, the tool shows negative net savings.',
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
        text: 'Build custom software when seat fees penalize field crews or rented forms break your workflow (as in [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio)). Next, click **Review my software costs with Probo** to open a non-PII summary in chat. You can also read [how much custom software costs](/blog/how-much-does-custom-software-development-cost).',
      },
      {
        type: 'h2',
        id: 'tco-boundaries-and-privacy',
        text: 'Financial boundaries, exclusions, and local execution',
      },
      {
        type: 'p',
        text: 'All math runs locally in your browser with zero email gate. We never send typed amounts to our CRM unless you open Probo or submit a brief. Figures use one currency and omit vendor hikes, taxes, financing, and revenue lift. See our [fixed quotes and Monthly Digital Partnership](/pricing) when you want a written scope.',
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
        caption: 'Standalone responsive iframe snippet for /tools/custom-software-tco-calculator.',
        code: `<iframe
  src="https://projektsvision.com/embed/tools/custom-software-tco-calculator"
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
          '[NIST SP 800-160 Vol. 1 Rev. 1 — System Life Cycle Processes](https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final).',
          '[FinOps Foundation — Cloud FinOps Framework](https://www.finops.org/framework/).',
          '[OWASP Cheat Sheet Series — Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html).',
        ],
      },
    ],
    faqs: [
      {
        question: 'What happens when I mark a subscription row as Unknown?',
        answer: 'Unknown rows trigger an incomplete-estimate warning banner and are excluded from savings totals. We never treat an unverified tool cost as $0 saved.',
      },
      {
        question: 'Why are card payment processing fees separated from software savings?',
        answer: 'Merchant card-processing rates (such as Stripe or POS gateway percentages) continue regardless of whether your app is rented or custom-built. Isolating them prevents false software savings.',
      },
      {
        question: 'Should I enter $0 for monthly costs on Owned Custom Software?',
        answer: 'No. Even without per-seat vendor fees, live systems carry cloud hosting, database backups, TLS domains, email or SMS APIs, and optional care. Budget those costs honestly for an accurate break-even month.',
      },
      {
        question: 'How are annual software subscriptions converted to monthly spend?',
        answer: 'When you select Annual and leave the known monthly override at 0, the engine sums your annual base, seat, and usage fees in integer minor units and divides by 12 rounded to the nearest cent or baisa.',
      },
      {
        question: 'Why did no break-even month appear for my inputs?',
        answer: 'A break-even month exists only when replaced monthly SaaS spend exceeds your custom monthly hosting and care cost, or when upfront custom costs are lower than remaining SaaS setup fees.',
      },
      {
        question: 'Does this TCO calculator require an email or send numbers to your CRM?',
        answer: 'No. There is zero email gate and values stay in your browser. Clicking Review my software costs with Probo stores only a non-PII numeric summary in sessionStorage for the local chat panel.',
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
