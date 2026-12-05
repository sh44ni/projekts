import type { Solution } from './index';

export const customBookingPlatformSolution: Solution = {
  slug: 'custom-booking-platform',
  title: 'Custom Booking Platform for Multi-Resource Schedules and Deposits',
  seoTitle: 'Custom Booking Platform | Slot Holds & Deposit Rules',
  ogTitle: 'Custom Booking Platform — Atomic Holds, Deposits & Queues',
  metaDescription:
    'Build a custom booking platform with atomic slot holds, 50% deposit rules, and staff queues—backed by live Next.js + PostgreSQL proof. Scope your build.',
  group: 'workflow',
  primaryKeyword: 'custom booking platform',
  secondaryKeywords: [
    'custom booking platform development',
    'custom appointment booking software',
    'double booking prevention architecture',
    'booking software total cost of ownership',
    'AI appointment booking with staff takeover',
  ],
  searchIntent: 'commercial',
  author: 'zeeshan-khan',
  reviewedBy: 'umar-farooq',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  review: 'pending-sme',
  intro:
    'A custom booking platform is owned software built around your real staff, rooms, prep buffers, and deposit rules. Unlike basic calendar links, it prevents double bookings in one instant step. It also handles online deposits safely and gives your front desk a clear daily queue.',
  visual: {
    src: '/case-studies/glitz/booking-pipeline.webp',
    alt: 'Glitz & Glamour Studio booking pipeline showing pending, in-talks, confirmed, and completed appointments',
    caption:
      'Live Glitz & Glamour Studio booking pipeline tracking IN TALKS, PENDING, CONFIRMED, and COMPLETED appointments with one-stamp completion guards.',
    width: 1200,
    height: 750,
  },
  service: 'web-application-development',
  study: 'glitz-and-glamour-studio',
  workflow: [
    {
      title: 'Check resources',
      text: 'Check staff, chairs or rooms, and prep buffers in your local timezone before showing any open slot.',
    },
    {
      title: 'Hold capacity',
      text: 'Write a timed database hold with a request key so two guests cannot grab the same slot.',
    },
    {
      title: 'Commit deposit',
      text: 'Check signed payment webhooks once and send late payments on expired holds to staff review.',
    },
    {
      title: 'Run daily ops',
      text: 'Run reschedules, group quotes, AI chat handoffs, and visit stamps from one staff screen.',
    },
  ],
  questions: [
    'Does one booking lock one specialist, or a specialist, room, and cleanup buffer at once?',
    'What happens when a deposit webhook arrives two minutes after a slot hold expires?',
    'Which visits can book online, and which group events need a custom quote first?',
  ],
  risks: [
    [
      'Parallel checkout race',
      'Use row locks or range constraints in PostgreSQL so only one guest claims the slot.',
    ],
    [
      'Delayed payment callback',
      'Check hold status first and route late payments on taken slots to staff review.',
    ],
    [
      'Failed reschedule swap',
      'Keep the old slot active until the new time commits in the same database step.',
    ],
  ],
  example:
    'Illustrative scenario: two guests click the 2:30 PM chair at the exact same second. Guest A gets the hold and pays the deposit, while Guest B sees the next free time right away.',
  guides: [
    'ai-chatbot-for-bookings-lead-qualification-build-vs-buy',
    'how-much-does-custom-software-development-cost',
  ],
  sources: [
    {
      label: 'PostgreSQL 16 Documentation — Explicit Locking.',
      url: 'https://www.postgresql.org/docs/current/explicit-locking.html',
      claim: 'Row locks and range constraints stop two transactions from booking the same time window.',
    },
    {
      label: 'Stripe Documentation — Receive Stripe Events in Your Webhook Endpoint.',
      url: 'https://docs.stripe.com/webhooks',
      claim: 'Webhook handlers must check signatures and ignore duplicate event retries.',
    },
    {
      label: 'OWASP Cheat Sheet Series — Transaction Authorization Cheat Sheet.',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html',
      claim: 'The server must recheck bound price and slot inputs right before saving a booking.',
    },
  ],
  evidence: [
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/booking-pipeline.webp',
      note: 'Glitz & Glamour Studio live admin booking queue showing IN TALKS, PENDING, CONFIRMED, and COMPLETED states.',
    },
    {
      type: 'metric',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Glitz & Glamour Studio Next.js 16.1.1 + PostgreSQL platform: 266 clicks and 11,851 impressions over 90 days, with 64 of 69 sitemap URLs indexed as of Dec 1, 2026.',
    },
    {
      type: 'diagram',
      ref: 'public/diagrams/custom-booking-platform-slot-state.svg',
      note: 'Slot-hold, idempotent deposit webhook, atomic reschedule, and AI staff takeover workflow diagram.',
    },
  ],
  body: [
    {
      type: 'h2',
      id: 'when-teams-outgrow-template-schedulers',
      text: 'Why growing teams outgrow template tools and build a custom booking platform',
    },
    {
      type: 'p',
      text: 'Tools like Calendly, Acuity, or Setmore work fine when one person sells short calls. They break when a visit needs a stylist, a room, fifteen minutes of prep, health forms, and split deposits. Staff end up copying dates across tabs and texting guests to fix overlaps.',
    },
    {
      type: 'p',
      text: 'Through our [web application development services](/services/web-application-development), we shape your booking engine around real floor rules. You own the code, PostgreSQL database, Stripe keys, and guest list. You pay zero per-seat fees and zero per-booking commissions.',
    },
    {
      type: 'ul',
      items: [
        '**Multi-resource locks:** Tie a specialist, chair or room, and gear together across prep and cleanup buffers.',
        '**Split booking paths:** Let standard visits confirm online while sending bridal parties or site quotes to staff review.',
        '**Intake and consent logs:** Collect reference photos, health notes, and signed policy terms (`BookingConsent`) before locking a slot.',
        '**Fast search pages:** Serve server-rendered service hubs and city pages from the same app that runs checkout.',
      ],
    },
    {
      type: 'h2',
      id: 'shipped-proof-glitz-booking-pipeline',
      text: 'Shipped proof: Glitz & Glamour Studio’s San Marcos booking pipeline',
    },
    {
      type: 'p',
      text: 'In our [Glitz & Glamour Studio case study](/case-studies/glitz-and-glamour-studio), we replaced scattered Setmore links and DMs for a private studio at 935 W San Marcos Blvd, Suite 101, San Marcos, CA 92078. Every visit is by appointment, and mobile bridal teams travel out of Oceanside across North County. The stack runs on Next.js 16.1.1, React 19.2.3, Prisma 6.4, and PostgreSQL.',
    },
    {
      type: 'p',
      text: 'The public site links 28 services across 5 category hubs, 7 local city pages, and 5 event funnels straight to live slots. In Google Search Console, the site earned **266 clicks** and **11,851 impressions** over 90 days (Sep 1 – Nov 29, 2026). After a Nov 28 redirect cleanup, **64 of 69** sitemap URLs stood indexed as of Dec 1, 2026.',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/booking-pipeline.webp',
      alt: 'Custom booking platform dashboard at Glitz & Glamour Studio showing pending, in-talks, and confirmed slots',
      caption: 'Live Glitz & Glamour Studio backoffice: staff review IN TALKS and PENDING requests, confirm slots, and mark visits done.',
      width: 1440,
      height: 900,
    },
    {
      type: 'p',
      text: 'During checkout, guests upload inspo photos (`inspoImageUrls`), fill out health logs, and accept studio terms. When staff mark a visit `COMPLETED`, a `!booking.stampAwarded` guard grants one stamp and sets `stampAwarded = true`. That single step updates [salon loyalty Wallet cards](/solutions/salon-loyalty-software) on Apple and Google phones.',
    },
    {
      type: 'h2',
      id: 'preventing-double-bookings-atomic-holds',
      text: 'Preventing double bookings with atomic holds and late-webhook checks',
    },
    {
      type: 'p',
      text: 'Showing free times in a browser and running a plain `INSERT` later causes double bookings. Two guests can click the same 2:30 PM slot at once and pay together. Your server must check and claim that slot in one step using [PostgreSQL explicit row locks](https://www.postgresql.org/docs/current/explicit-locking.html) or range constraints.',
    },
    {
      type: 'p',
      text: 'At Glitz, slot queries check `Booking`, `BlockedDate`, and `ManualBlock` tables in Pacific studio time. Browser pickers help the guest browse fast. Then the server rechecks every bound field at commit time per [OWASP transaction authorization rules](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html).',
    },
    {
      type: 'image',
      src: '/diagrams/custom-booking-platform-slot-state.svg',
      alt: 'Diagram of custom booking platform slot holds, payment webhooks, reschedules, and staff takeover',
      caption: 'Slot state flow: read-only window checks lead into timed holds, safe webhook commits, and atomic reschedule swaps.',
      width: 1200,
      height: 675,
    },
    {
      type: 'table',
      caption: 'Four race and retry tests every reservation system must pass.',
      columns: ['Case.', 'Naive app bug.', 'Safe server rule.'],
      rows: [
        [
          'Two guests pick 2:30 PM at once.',
          'Both read free state and save two rows.',
          'Database lock saves Guest A once and shows Guest B a clean conflict notice.',
        ],
        [
          'Phone drops Wi-Fi after tap.',
          'Second tap books two identical visits.',
          'Request key returns the first booking ID without creating a second row.',
        ],
        [
          'Payment clears after hold expires.',
          'Confirms a slot someone else just took.',
          'Checks signatures per [Stripe webhook rules](https://docs.stripe.com/webhooks) and sends late hits to `IN TALKS` for staff action.',
        ],
        [
          'Guest moves visit to a full day.',
          'Drops old slot first and leaves guest empty.',
          'Swaps old and new times in one transaction so the old slot stays safe on failure.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'deposits-rescheduling-and-ai-takeover',
      text: 'Deposits, cancellations, rescheduling, and AI assistant staff takeover',
    },
    {
      type: 'p',
      text: 'Clear deposit, cancel, and no-show rules protect your team’s day without trapping good clients. When bridal parties or group bookings need travel fees and signed terms, the queue hands off to [bilingual contract signing workflows](/solutions/bilingual-contract-signing) before locking full-day staff.',
    },
    {
      type: 'p',
      text: 'You can also pair your calendar with a safe AI concierge. At Glitz, Kitty 2.0 (`claude-sonnet-5-5`) reads up to 4 inspo images (4 MB limit from MinIO) and runs 10 typed server tools. Those tools include `get_services`, `check_availability`, `get_blocked_dates`, `create_booking`, `save_booking_discovery_source`, and `transfer_to_human`.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Guardrail for AI appointment booking.',
      text: 'Guest chat text can never invent discounts, skip deposits, or book closed hours. When a guest asks for a group quote or staff click takeover via `isTakenOver` (`takenOverBy` in `/admin/chats`), pending AI writes stop right away. Read our [AI booking chatbot build-vs-buy guide](/blog/ai-chatbot-for-bookings-lead-qualification-build-vs-buy) for full setup details.',
    },
    {
      type: 'h2',
      id: 'booking-platform-cost-drivers-and-tco',
      text: 'Booking platform cost drivers and 24-month SaaS vs owned TCO',
    },
    {
      type: 'p',
      text: 'A date picker screen is not a full booking engine. Real scope depends on resource rules, payment states, SMS or email alerts, data imports, and staff roles. Read our [custom software cost breakdown](/blog/how-much-does-custom-software-development-cost) and see [how fixed project quotes work](/pricing) before comparing bids.',
    },
    {
      type: 'p',
      text: 'Managed SaaS often wins when simple one-person slots fit your day. Take an **Illustrative** 24-month test: Option A (SaaS) costs 1,000 up front plus 200 per month (5,800 total), while Option B (custom) costs 8,000 up front plus 100 per month (10,400 total). Under those numbers, SaaS costs less—so keep it if it fits.',
    },
    {
      type: 'p',
      text: 'Owned code pays off when per-staff fees, booking cuts, double-booked hours, or a [shared web and mobile backend](/solutions/web-mobile-shared-backend) cost more than a build. Plug your own staff count and fees into our [custom software TCO calculator](/tools/custom-software-tco-calculator) to test both paths.',
    },
    {
      type: 'table',
      caption: 'Three delivery scopes to compare when asking for fixed quotes.',
      columns: ['Scope tier.', 'Workflow included.', 'Main cost driver.'],
      rows: [
        [
          'Request & intake queue.',
          'Service browse, photo upload, and staff review queue.',
          'Triage rules and [CRM lead qualification](/solutions/crm-lead-qualification-automation) links.',
        ],
        [
          'Deposit booking engine.',
          'Resource holds, Stripe deposits, reschedules, and SMS/email alerts.',
          'Refund cutoffs, split payments, and late-webhook rules.',
        ],
        [
          'Full operating platform.',
          'Role queues, AI chat takeover, Wallet stamps, and reports.',
          'Past booking imports, mobile apps, and multi-site calendars.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'delivery-phases-roles-and-data-boundaries',
      text: 'Delivery phases, roles, and data boundaries for your first release',
    },
    {
      type: 'p',
      text: 'We ship booking builds in four clear steps so your front desk stays in control during launch.',
    },
    {
      type: 'ol',
      items: [
        '**Rules & data spec (Week 1–2):** Map staff units, buffer times, timezone math, deposit cutoffs, and role access in writing.',
        '**Locks & payment core (Week 3–5):** Build PostgreSQL slot holds, safe webhook handlers, and parallel checkout stress tests.',
        '**Guest flow & staff queues (Week 6–8):** Launch Next.js service pages, intake forms, `PENDING` and `IN TALKS` queues, and SMS alerts.',
        '**Import, QA & handover (Week 9–10):** Migrate future visits, connect your own Stripe and domain accounts, and train staff.',
      ],
    },
    {
      type: 'cta',
      title: 'Scope a custom booking platform around your floor rules.',
      text: 'Send us your current booking link, staff schedule rules, and deposit policy. We will tell you honestly if SaaS still fits or send a fixed project plan.',
      ctaLabel: 'Scope your booking platform',
      href: '/contact?service=web-application-development',
    },
  ],
  faqs: [
    {
      question: 'How do you stop two guests from booking the exact same time slot?',
      answer:
        'We never trust browser slot checks alone. When checkout starts, the server grabs a PostgreSQL row lock or range rule and saves a timed hold with a request key. A second guest clicking that same chair or room gets an instant conflict notice and sees the next open time.',
    },
    {
      question: 'What happens if a deposit payment clears after the temporary hold expired?',
      answer:
        'The webhook checks live hold state before confirming anything. If the hold expired and another guest booked that slot, the payment is logged and sent to your staff `IN TALKS` queue so you can offer a new time or send a quick refund.',
    },
    {
      question: 'Can we mix instant online visits with custom quotes for big events?',
      answer:
        'Yes. Standard visits can confirm online right away, while weddings, group bookings, or off-site jobs collect photos and event dates into a staff review queue—just like Glitz & Glamour Studio separates studio slots from bridal quotes.',
    },
    {
      question: 'Can an AI chat assistant book visits without making up prices or hours?',
      answer:
        'Yes, because the AI can only call strict server tools. It reads live prices and blocked dates, suggests real openings, and stops right away when staff click takeover (`isTakenOver`) or when a guest asks for a custom group package.',
    },
    {
      question: 'When should we stay on Calendly, Acuity, or Square instead of building custom?',
      answer:
        'Stay on managed tools when single-staff slots, basic reminders, and standard Stripe checkout cover your week without manual fixes. Build custom when multi-resource locks, intake contracts, local SEO pages, or steep per-seat fees make SaaS painful.',
    },
    {
      question: 'Who owns the source code, guest list, and Stripe account after launch?',
      answer:
        'You do. Your business owns the Git repo, PostgreSQL database, domain DNS, Stripe account, and SMS keys from day one, with clear runbooks so you are never locked in.',
    },
  ],
  published: true,
};
