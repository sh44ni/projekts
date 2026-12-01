import type { BlogPost } from '../types';

export const aiChatbotPost: BlogPost = {
  slug: 'ai-chatbot-for-bookings-lead-qualification-build-vs-buy',
  title: 'AI Chatbot for Bookings & Lead Qualification: Build vs Buy Guide',
  seoTitle: 'AI Chatbot for Bookings: Build vs Buy | Projekts Vision',
  metaDescription:
    'Compare SaaS widgets vs a custom AI chatbot for bookings and lead qualification: live calendar tools, staff takeover, privacy bounds, and salon proof.',
  ogTitle: 'AI Chatbot for Bookings & Lead Qualification: Build vs Buy',
  excerpt:
    'An AI chatbot for bookings and lead qualification answers late-night questions, checks real calendar openings, and routes high-ticket inquiries to staff. Learn when a rented SaaS widget is enough and when an owned database concierge wins.',
  category: 'Mobile & AI',
  cluster: 'Booking & AI',
  isPillar: true,
  readingTime: '13 min read',
  publishedAt: '2026-11-14',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  author: 'bilal-ahmed',
  reviewedBy: 'zeeshan-khan',
  editorId: 'bilal-ahmed',
  primaryKeyword: 'AI chatbot for bookings',
  secondaryKeywords: [
    'AI lead qualification chatbot',
    'custom AI booking concierge',
    'booking chatbot human takeover',
    'AI appointment booking calendar integration',
    'booking chatbot privacy and retention',
  ],
  searchIntent: 'commercial',
  review: 'pending-sme',
  image: '/case-studies/glitz/ai-kitty-concierge.webp',
  ctaLabel: 'Scope a guarded AI booking concierge',
  relatedServiceSlug: 'ai-automation',
  relatedServiceSlugs: ['ai-automation', 'custom-software-development'],
  relatedSolutionSlug: 'custom-booking-platform',
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'ai-automation',
  sources: [
    {
      label: 'OWASP Cheat Sheet Series — AI Agent Security Cheat Sheet.',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html',
      claim: 'Tool execution authority and state changes must be enforced in deterministic server code outside model prompts.',
    },
    {
      label: 'OWASP Cheat Sheet Series — Transaction Authorization Cheat Sheet.',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html',
      claim: 'State-changing reservations must bind explicit user confirmation to exact transaction parameters at commit time.',
    },
    {
      label: 'W3C — Privacy Principles: Data Minimization.',
      url: 'https://www.w3.org/TR/privacy-principles/#data-minimization',
      claim: 'External model requests and analytics events should receive only the minimum fields required for the task.',
    },
    {
      label: 'OWASP Cheat Sheet Series — Logging Cheat Sheet.',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html',
      claim: 'Application logs and error traces must exclude session tokens, credentials, and raw sensitive records.',
    },
  ],
  evidence: [
    {
      type: 'diagram',
      ref: 'public/diagrams/ai-chatbot-for-bookings-lead-qualification-build-vs-buy-architecture.svg',
      note: 'Three-option build-vs-buy decision map and server-enforced slot reservation plus staff takeover sequence.',
    },
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/ai-kitty-concierge.webp',
      note: 'Production Kitty 2.0 multimodal booking concierge drawer shipped for Glitz & Glamour Studio in San Marcos, CA (Suite 101).',
    },
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/admin-ai-chats.webp',
      note: 'Live /admin/chats staff monitoring and one-click isTakenOver takeover view in Glitz & Glamour Studio.',
    },
    {
      type: 'code',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Verified Kitty 2.0 codebase (src/app/api/chat/route.ts, src/lib/chatTools.ts) with 10 booking tools, 4-image MinIO intake, and 266 clicks / 11,851 impressions GSC footprint as of Dec 1, 2026.',
    },
  ],
  takeaways: [
    'Rent a SaaS widget when static FAQ replies and an external Calendly or HubSpot link cover your whole booking flow.',
    'Treat every slot read as an observation, recheck capacity at commit time, and reconcile timeouts with a stable request ID.',
    'Enforce staff takeover (isTakenOver) on the server so a muted assistant cannot commit stale queued writes.',
  ],
  diagram: {
    title: 'Booking Concierge & Staff Takeover Flow',
    status: 'Pillar guide',
    steps: [
      { code: '01', title: 'Observe Slots', detail: 'Read live calendar, blocks, and catalog rules in studio time.' },
      { code: '02', title: 'Bind Proposal', detail: 'Lock service, date, duration, and stable requestId before write.' },
      { code: '03', title: 'Check Owner', detail: 'Verify !isTakenOver on the server at the SQL commit boundary.' },
      { code: '04', title: 'Save or Handoff', detail: 'Commit once or pass full chat history into /admin/chats.' },
    ],
  },
  body: [
    {
      type: 'p',
      text: 'An **AI chatbot for bookings** and lead qualification captures after-hours inquiries, checks live calendar slots, and routes complex requests to your staff. Buy a rented SaaS widget when static FAQs and a standard Calendly link fit your flow. Build a database-backed concierge when bookings need live holds, photo triage, and server-enforced human takeover.',
    },
    {
      type: 'p',
      text: 'Service teams rarely lose buyers at 2:00 PM on Tuesday—you lose them at 10:15 PM on Sunday when shoppers check Friday openings and book whoever answers first. Yet a polite chat reply never proves a slot was locked safely. Drawing on our [AI workflow automation](/services/ai-automation) and [custom software development](/services/custom-software-development) builds, this guide covers build-vs-buy math, calendar race guards, staff takeover, privacy, and salon proof.',
    },
    {
      type: 'h2',
      id: 'build-vs-buy-comparison-matrix',
      text: 'Build vs buy: SaaS widgets vs a custom AI chatbot for bookings',
    },
    {
      type: 'p',
      text: 'Most buyers treat chatbot selection as a binary choice between a $49 widget and a long custom build. In reality, you choose among three architectures: a rented SaaS link bot, a no-code webhook wrapper, or an owned database concierge.',
    },
    {
      type: 'image',
      src: '/diagrams/ai-chatbot-for-bookings-lead-qualification-build-vs-buy-architecture.svg',
      alt: 'Architecture diagram comparing SaaS widgets, webhook bots, and a custom AI chatbot for bookings',
      caption:
        'Three delivery options for an AI chatbot for bookings, plus the four-step server sequence that stops double-bookings and stale automated writes.',
      width: 1200,
      height: 675,
    },
    {
      type: 'table',
      caption: 'Comparing SaaS widgets, no-code webhook bots, and owned database AI concierges.',
      columns: [
        'Decision factor',
        'Rented SaaS widget',
        'No-code webhook bot',
        'Owned AI concierge',
      ],
      rows: [
        [
          'Live slot lookup.',
          'Drops an external Calendly URL.',
          'Polls webhooks; lags at peak hours.',
          'Calls typed SQL slot tools live.',
        ],
        [
          'Photo & file intake.',
          'Plain text or unlinked uploads.',
          'Awkward third-party form steps.',
          'Native drawer inspects client photos.',
        ],
        [
          'Lead qualification.',
          'Rigid button trees or forms.',
          'Brittle branches as catalog grows.',
          'Extracts facts; flags unknown fields.',
        ],
        [
          'Staff takeover safety.',
          'Separate inbox; weak write locks.',
          'Hard to cancel queued actions.',
          'Server isTakenOver lock blocks stale writes.',
        ],
        [
          'Data & log boundary.',
          'Stored on vendor multi-tenant servers.',
          'Crosses bot, iPaaS, and CRM vendors.',
          'Minimized calls inside your cloud.',
        ],
        [
          '24-month cost shape.',
          'Per-seat or per-resolution tiers.',
          'Stacked bot and task fees.',
          'Fixed build quote plus token usage.',
        ],
      ],
    },
    {
      type: 'p',
      text: 'To compare 24-month subscription tiers against a one-time build, enter your seats and inquiry volume in our [custom software TCO calculator](/tools/custom-software-tco-calculator).',
    },
    {
      type: 'h2',
      id: 'when-renting-saas-chatbot-wins',
      text: 'When renting an off-the-shelf booking chatbot is the smart move',
    },
    {
      type: 'p',
      text: 'Custom code is not the right first step for every team. Rent an existing widget—launching in days with zero developer upkeep—if you use HubSpot or Salesforce, book fixed 30-minute Calendly calls, and all four conditions hold:',
    },
    {
      type: 'ul',
      items: [
        '**Fixed single-resource slots:** Every call shares one length, with no multi-service math, chair pairing, or deposit holds.',
        '**No photo triage:** Buyers pick a service from a list without uploading hair, nail, roof, or site photos.',
        '**Low chat volume:** Per-seat or per-resolution SaaS tiers cost less than owning an API route.',
        '**External link works:** Sending buyers to a separate Calendly tab or replying later by email does not hurt bookings.',
      ],
    },
    {
      type: 'h2',
      id: 'four-core-concierge-jobs',
      text: 'Four core jobs a custom AI booking and lead concierge handles',
    },
    {
      type: 'p',
      text: 'A production **custom AI booking concierge** splits duties cleanly: the model handles natural phrasing and vision intake, while your server owns prices, schedules, and permissions.',
    },
    {
      type: 'h3',
      id: 'scoped-catalog-and-slot-tools',
      text: '1. Typed catalog and calendar reads instead of guessed times',
    },
    {
      type: 'p',
      text: 'A model must never invent times or prices from prompt memory. It calls read-only server functions that query active services, add-on durations, blocked dates, and open slots in PostgreSQL.',
    },
    {
      type: 'h3',
      id: 'multimodal-photo-triage',
      text: '2. Multimodal photo intake for visual service quotes',
    },
    {
      type: 'p',
      text: 'In salons, med-spas, detailing shops, and home trades, buyers send a photo and ask how long a look takes. Vision intake maps photo complexity to the right service tier before checking slots.',
    },
    {
      type: 'h3',
      id: 'honest-lead-qualification',
      text: '3. Lead qualification that separates supplied facts from guesses',
    },
    {
      type: 'p',
      text: 'An **AI lead qualification chatbot** triages group events and custom scopes before booking: date, headcount, location, and service mix. Save the raw message beside extracted fields so staff can verify every claim. Mark missing details—like an unstated budget or venue—as unknown instead of guessing intent. See our [CRM lead qualification automation](/solutions/crm-lead-qualification-automation) workflow.',
    },
    {
      type: 'h3',
      id: 'unified-admin-console-handoff',
      text: '4. One-screen handoff to human staff',
    },
    {
      type: 'p',
      text: 'When a VIP guest needs an off-hours exception, never make them repeat their request by email. Staff open the live thread in their admin panel and step right in.',
    },
    {
      type: 'h2',
      id: 'calendar-race-conditions-and-timeouts',
      text: 'Calendar race conditions, slot holds, and timeout recovery',
    },
    {
      type: 'p',
      text: 'Live schedule integration exposes a bug static demos miss: treating a calendar read as a lock. Seeing Friday at 2:30 PM open is only a point-in-time observation. While a chat visitor types their phone number, another guest on your web form can book that chair—so committing without rechecking capacity causes double-bookings.',
    },
    {
      type: 'p',
      text: 'Follow [OWASP Transaction Authorization guidance](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html) at every booking write:',
    },
    {
      type: 'ol',
      items: [
        '**Separate proposal from commitment:** Treat suggested times as unreserved options unless your backend creates a short-lived hold row.',
        '**Bind confirmation to exact terms:** Tie "Yes, book it" to the exact service ID, date, start time, studio timezone, duration, and deposit policy. Any change requires fresh confirmation.',
        '**Revalidate inside a SQL transaction:** Recheck staff schedules, blocked dates, and active holds atomically at commit time, as detailed in our [custom booking platform](/solutions/custom-booking-platform) architecture.',
        '**Reconcile timeouts with a stable requestId:** Network calls can time out after a calendar accepts a booking but before your server reads the HTTP reply, so blind retries create duplicates.',
      ],
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'Illustrative timeout walkthrough: command B-71.',
      text: 'Illustrative scenario: Your server sends booking command B-71 for Friday at 2:30 PM and the socket times out. Your retry worker queries requestId = B-71 first and returns the saved slot once—or marks the thread "Pending staff check" if the provider lacks idempotency lookup.',
    },
    {
      type: 'table',
      caption: 'Handling live calendar failures vs unsafe chatbot shortcuts.',
      columns: ['Failure event', 'Unsafe bot behavior', 'Controlled server response'],
      rows: [
        [
          'Slot taken mid-chat.',
          'Books anyway or invents nearby time.',
          'Rejects stale write; offers fresh slots.',
        ],
        [
          'Create call times out.',
          'Fires a blind duplicate create call.',
          'Queries stable requestId (B-71) before retry.',
        ],
        [
          'Daylight-saving shift.',
          'Computes UTC offset in LLM prompt.',
          'Resolves wall-clock slot in IANA studio timezone.',
        ],
        [
          'Staff claim thread mid-run.',
          'Finishes queued background write.',
          'Aborts AI write; queues proposal for staff.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'staff-takeover-blocks-stale-writes',
      text: 'Designing staff takeover that blocks stale AI writes',
    },
    {
      type: 'p',
      text: 'Many chat widgets treat human takeover as a cosmetic UI toggle that hides the bot bubble while background webhooks keep firing. Real takeover must change **who has server authority to act**.',
    },
    {
      type: 'p',
      text: 'Per [OWASP AI Agent Security rules](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html), never trust a prompt rule ("stop replying if staff join") or model JSON flag as tool permission. Track thread ownership on the server—automated, waiting_for_staff, or staff_owned (isTakenOver = true)—and verify it both before calling the model and inside the PostgreSQL commit transaction.',
    },
    {
      type: 'p',
      text: 'That second check stops a subtle race: if the assistant queues a create_booking call for a bridal group and your front desk claims the thread half a second earlier, re-reading isTakenOver inside the SQL transaction aborts the stale AI write and surfaces the draft to staff.',
    },
    {
      type: 'code',
      lang: 'ts',
      caption: 'Server-enforced thread ownership and idempotent booking commit check in TypeScript.',
      code: `import { z } from 'zod';

const CommitBookingSchema = z.object({
  threadId: z.string().min(1),
  requestId: z.string().uuid(),
  serviceId: z.string().min(1),
  startIso: z.string().datetime(),
});

export async function commitConciergeBooking(raw: unknown) {
  const input = CommitBookingSchema.parse(raw);

  return db.$transaction(async (tx) => {
    const existing = await tx.booking.findUnique({
      where: { requestId: input.requestId },
    });
    if (existing) return { status: 'already_committed', bookingId: existing.id };

    const thread = await tx.chatThread.findUniqueOrThrow({
      where: { id: input.threadId },
      select: { isTakenOver: true, takenOverBy: true },
    });

    // Block stale AI writes if staff claimed the conversation mid-flight
    if (thread.isTakenOver) {
      return { status: 'blocked_staff_owned', owner: thread.takenOverBy };
    }

    const slotFree = await checkSlotInStudioTz(tx, input.serviceId, input.startIso);
    if (!slotFree) return { status: 'slot_taken_reconfirm' };

    const booking = await tx.booking.create({ data: input });
    return { status: 'committed', bookingId: booking.id };
  });
}`,
    },
    {
      type: 'p',
      text: 'Resuming AI control requires logging which staff member unlocked the thread and when, clearing old pending tool calls so nothing replays, and keeping internal staff notes out of model prompts. For multi-step approval queues beyond chat, see [AI workflow automation with human-in-the-loop guardrails](/blog/ai-workflow-automation-human-in-the-loop-guardrails).',
    },
    {
      type: 'h2',
      id: 'glitz-kitty-concierge-proof',
      text: 'Shipped proof: Kitty 2.0 at Glitz & Glamour Studio in San Marcos, CA',
    },
    {
      type: 'p',
      text: 'See this owned concierge in production in our [Glitz & Glamour Studio case study](/case-studies/glitz-and-glamour-studio) and [case studies hub](/case-studies). The studio operates by appointment at 935 W San Marcos Blvd, Suite 101, San Marcos, CA 92078, with mobile bridal teams serving North County from Oceanside.',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/ai-kitty-concierge.webp',
      alt: 'Kitty 2.0 multimodal AI concierge drawer at Glitz & Glamour Studio in San Marcos, CA',
      caption:
        'Kitty 2.0 inside Glitz & Glamour Studio (San Marcos, CA Suite 101): clients drop up to 4 inspiration photos, check live openings across 28 services, or start special-event triage.',
      width: 1440,
      height: 900,
    },
    {
      type: 'p',
      text: 'Instead of pasting a third-party chat bubble over the site, we built **Kitty 2.0** directly inside the studio’s Next.js 16.1.1 and PostgreSQL platform (/api/chat, verified in source as of Nov 28, 2026):',
    },
    {
      type: 'ul',
      items: [
        '**Multimodal vision intake:** Powered by Claude (claude-sonnet-5-5), Kitty 2.0 inspects up to **4 client inspiration images** (MAX_VISION_IMAGES = 4, 4 MB cap from MinIO S3) to match guests across **28 canonical services**.',
        '**10 typed server tools:** It runs get_services, check_availability, create_booking, get_business_info, get_special_events, get_loyalty_info, get_reviews_summary, get_blocked_dates, transfer_to_human, and save_booking_discovery_source against Pacific time Booking, BlockedDate, and ManualBlock rows.',
        '**Event triage & staff takeover:** Bridal, quinceañera, and Marine Corps Ball leads use a 3-step InteractiveQuoteModal quiz, while admins (JoJo or Lava) flip isTakenOver and takenOverBy in /admin/chats to mute AI replies in one click.',
        '**Verified search context:** On this same Next.js build, the studio earned **266 clicks** and **11,851 impressions** in Search Console over 90 days through Nov 29, 2026 (as of Dec 1, 2026), with **64 of 69** sitemap URLs indexed after a Nov 28 URL consolidation.',
      ],
    },
    {
      type: 'image',
      src: '/case-studies/glitz/admin-ai-chats.webp',
      alt: 'Glitz & Glamour Studio /admin/chats console showing AI chat logs and live staff takeover',
      caption:
        'The /admin/chats console in Glitz & Glamour Studio (illustrative preview data shown): staff inspect confirmed bookings, review transcripts, and claim VIP threads in one click.',
      width: 1440,
      height: 900,
    },
    {
      type: 'h2',
      id: 'privacy-minimization-and-retention',
      text: 'Privacy, data minimization, and chat retention boundaries',
    },
    {
      type: 'p',
      text: 'Booking chats handle contact details, schedule notes, and client photos. Separate data across four boundaries under [W3C data minimization principles](https://www.w3.org/TR/privacy-principles/#data-minimization) and [OWASP logging hygiene](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html):',
    },
    {
      type: 'table',
      caption: 'Data-flow inventory separating CRM records, model context, logs, and analytics.',
      columns: ['Data flow', 'Stated purpose', 'Access & minimization boundary'],
      rows: [
        [
          'Operational booking & lead row.',
          'Confirm visit, reach client, assign staff.',
          'Role-gated PostgreSQL tables; never public.',
        ],
        [
          'External LLM / vision request.',
          'Parse current turn and invoke scoped tools.',
          'Current messages and capped images only; omit CRM history.',
        ],
        [
          'Server & error logs.',
          'Debug timeouts and failed tool calls.',
          'Log request IDs and status codes; strip tokens, phones, and URLs.',
        ],
        [
          'Product analytics event.',
          'Measure drawer opens and bookings.',
          'Aggregate counts only; never log chat text or photos.',
        ],
      ],
    },
    {
      type: 'p',
      text: 'Assign a clear business owner for **booking chatbot privacy and retention** before launch. Document how long chats and photos stay active, and verify how deletion reaches PostgreSQL rows, S3 buckets, and backups. If deletion requires a manual step, state that honestly instead of claiming automatic expiry. A localStorage sessionId avoids third-party ad cookies yet still links visits once a guest shares an email. Use commercial zero-training API keys, and treat minimization as engineering practice rather than legal advice.',
    },
    {
      type: 'h2',
      id: 'measuring-conversion-and-scoping-pilots',
      text: 'Measuring booking conversion, scoping pilots, and fixed-quote pricing',
    },
    {
      type: 'p',
      text: 'Skip vanity "messages sent" counters and track four month-one outcomes:',
    },
    {
      type: 'ul',
      items: [
        '**Confirmed bookings and briefs:** Count saved SQL visits and complete event inquiries with valid contact info.',
        '**Takeover reasons:** Group isTakenOver flips by topic to fix missing catalog rules fast.',
        '**Rejected or retried writes:** Watch stale-slot blocks, schema errors, and requestId timeout hits.',
        '**Mobile layout at 390px:** Test photo uploads on phones so the drawer never covers your Book Now button.',
      ],
    },
    {
      type: 'p',
      text: 'Audit 30 recent late-night DMs, separate auto-bookable requests from staff handoffs, and pilot one workflow first. We deliver custom booking concierges under a written [fixed project quote](/pricing) with zero hourly billing, 100% code ownership, and optional monthly tuning.',
    },
    {
      type: 'h2',
      id: 'sources',
      text: 'Sources',
    },
    {
      type: 'ul',
      items: [
        '[OWASP Cheat Sheet Series — AI Agent Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) — Server-side tool permissions and human override boundaries.',
        '[OWASP Cheat Sheet Series — Transaction Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html) — Binding user confirmation to exact reservation parameters.',
        '[W3C — Privacy Principles: Data Minimization](https://www.w3.org/TR/privacy-principles/#data-minimization) — Restricting processor and telemetry payloads to required fields.',
        '[OWASP Cheat Sheet Series — Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) — Excluding tokens and sensitive records from diagnostic logs.',
      ],
    },
    {
      type: 'cta',
      title: 'Want an AI booking concierge wired to your live calendar?',
      text: 'Share 20 real booking questions and your scheduling rules—we will map the tool boundaries, takeover locks, and fixed build quote.',
      ctaLabel: 'Scope your AI booking concierge',
      href: '/contact?service=ai-automation',
    },
  ],
  faqs: [
    {
      question: 'When should we buy a SaaS booking chatbot instead of building a custom concierge?',
      answer:
        'Buy a SaaS widget when your team books single-length calls on Calendly or HubSpot, needs no photo triage, and asks fixed qualification questions. Build an owned concierge when bookings depend on multi-service durations, live PostgreSQL holds, client photos, or unified admin takeover.',
    },
    {
      question: 'How do you stop an AI booking chatbot from double-booking slots?',
      answer:
        'Treat every calendar read as an observation, bind guest confirmation to the exact service, date, time, and studio timezone, and recheck availability inside an atomic SQL transaction with a unique requestId before saving.',
    },
    {
      question: 'What happens if human staff take over a chat while an AI booking write is queued?',
      answer:
        'Thread ownership (isTakenOver) lives on the server and is rechecked inside the SQL commit transaction. If staff claimed the thread mid-flight, the server blocks the stale AI write and surfaces the draft for staff review.',
    },
    {
      question: 'What happens when a calendar API times out during appointment creation?',
      answer:
        'Never fire a blind duplicate create call. Record an uncertain state under a stable requestId, check whether the first request succeeded before retrying, and show an honest pending notice if the provider cannot verify state immediately.',
    },
    {
      question: 'Are customer chat messages and uploaded photos used to train public AI models?',
      answer:
        'Not on commercial LLM API tiers configured for zero data training. We also cap image sizes, send only current turn context instead of full CRM histories, and keep raw chats out of analytics logs.',
    },
    {
      question: 'How is a custom AI chatbot for bookings and lead qualification priced?',
      answer:
        'We scope the concierge build, calendar tools, and staff takeover console under a written fixed project quote with zero hourly billing and full code handover, plus optional flat monthly tuning.',
    },
  ],
  published: true,
};
