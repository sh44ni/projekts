import type { BlogPost } from '../types';

export const automaticLoyaltyStampsAfterAppointmentCompletionPost: BlogPost = {
  slug: 'automatic-loyalty-stamps-after-appointment-completion',
  title: 'Automatic Loyalty Stamps After Appointment Completion',
  seoTitle: 'Automatic Loyalty Stamps: SQL Locks & Webhook Flow',
  metaDescription:
    'Build automatic loyalty stamps on completed appointments with idempotent SQL keys, retry queues, and 10-stamp Wallet proof. Scope your loyalty build.',
  ogTitle: 'Automatic Loyalty Stamps: Idempotent Webhooks & Redemptions',
  excerpt:
    'Automatic loyalty stamps must fire only from a committed appointment-completion database write, never from a browser click or loose webhook. Lock each visit with a unique SQL key, push Apple and Google Wallet updates from a retry queue, and guard counter redemptions with row locks.',
  category: 'Mobile & AI',
  cluster: 'Wallet loyalty',
  readingTime: '9 min read',
  publishedAt: '2026-11-30',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  author: 'umar-farooq',
  reviewedBy: 'zeeshan-khan',
  editorId: 'umar-farooq',
  primaryKeyword: 'automatic loyalty stamps',
  secondaryKeywords: [
    'appointment completion loyalty webhook',
    'idempotent loyalty ledger SQL',
    'duplicate loyalty redemption prevention',
    'salon stamp reversal workflow',
    'transactional outbox Wallet sync',
  ],
  searchIntent: 'informational',
  review: 'pending-sme',
  published: true,
  image: '/blog/covers/loyalty-stamp-triggers.webp',
  ctaLabel: 'Scope a safe loyalty backend',
  relatedServiceSlug: 'apple-google-wallet-development',
  relatedServiceSlugs: ['apple-google-wallet-development', 'custom-software-development'],
  relatedSolutionSlug: 'salon-loyalty-software',
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'ai-automation',
  sources: [
    {
      label: 'Apple Developer — Adding a Web Service to Update Passes',
      url: 'https://developer.apple.com/documentation/walletpasses/adding-a-web-service-to-update-passes',
      claim: 'PassKit updates signal devices asynchronously via APNs so devices pull current server pass state.',
    },
    {
      label: 'Google for Developers — Update Passes',
      url: 'https://developers.google.com/wallet/retail/loyalty-cards/use-cases/updates',
      claim: 'Google Wallet LoyaltyObject updates mutate display fields from your backend over authenticated REST calls.',
    },
    {
      label: 'Google for Developers — LoyaltyObject REST Reference',
      url: 'https://developers.google.com/wallet/reference/rest/v1/loyaltyobject',
      claim: 'LoyaltyObject stores displayed point balances and barcode identifiers rather than enforcing business transaction locks.',
    },
    {
      label: 'OWASP — Transaction Authorization Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html',
      claim: 'Consequential state transitions such as reward redemptions and reversals require server-verified authorization and replay protection.',
    },
  ],
  evidence: [
    {
      type: 'diagram',
      ref: 'public/diagrams/automatic-loyalty-stamps-after-appointment-completion-ledger.svg',
      note: 'State machine and transactional outbox diagram covering idempotent completion awards, concurrent redemption locks, and refund reversals.',
    },
    {
      type: 'code',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Verified !booking.stampAwarded idempotency check, currentStamps (% 10) and lifetimeStamps increment, and Wallet update trigger in Glitz & Glamour Studio (src/app/api/admin/bookings/route.ts#L160-L201).',
    },
  ],
  takeaways: [
    'Lock every completion award behind a unique SQL index or stampAwarded flag so status flips and webhook retries never add extra stamps.',
    'Write Wallet sync jobs to an outbox table in the same SQL commit, and push the current net count rather than "+1".',
    'Guard counter redemptions with row locks and request keys, and handle refunds with signed reversal rows instead of deletes.',
  ],
  diagram: {
    title: 'Safe Stamp & Redemption Flow',
    status: 'Backend pattern',
    steps: [
      { code: '01', title: 'Visit Completed', detail: 'Check COMPLETED state; ignore booked, no-show, or cancelled rows.' },
      { code: '02', title: 'SQL Unique Commit', detail: 'Write ledger row and outbox job once per booking ID.' },
      { code: '03', title: 'Retry Queue Sync', detail: 'Push current net count to Apple APNs and Google PATCH.' },
      { code: '04', title: 'Row-Locked Redeem', detail: 'SELECT FOR UPDATE blocks double use; refunds append reversals.' },
    ],
  },
  body: [
    {
      type: 'p',
      text: '**Automatic loyalty stamps** remove front-desk barcode scans by adding credit the moment a visit turns completed on your server. To stop double stamps from status flips or webhook retries, write each award inside an ACID SQL transaction with a unique booking key. Then push Apple and Google Wallet updates from a background queue.',
    },
    {
      type: 'p',
      text: 'Wiring a booking app to a pass builder with a basic Zapier hook looks easy in a five-minute demo. At a real salon, dental office, or spa desk, clerks flip statuses by mistake, webhooks time out and fire twice, and two iPads try to redeem one free perk at the same time. As part of our [Wallet loyalty cards for business](/blog/apple-google-wallet-loyalty-cards-for-business) cluster, this guide shares the SQL keys, outbox queues, and redemption locks we ship in [Apple & Google Wallet development](/services/apple-google-wallet-development).',
    },
    {
      type: 'h2',
      id: 'why-naive-webhooks-double-credit',
      text: 'Why basic webhooks double-count automatic loyalty stamps',
    },
    {
      type: 'p',
      text: 'Three everyday events break simple `if (status === "COMPLETED") addStamp()` scripts within a week of launch:',
    },
    {
      type: 'ul',
      items: [
        '**Desk status flips:** A clerk marks booking `A-88` completed, reopens it to fix a stylist note, and marks it completed again. Stateless hooks award two stamps.',
        '**Webhook timeout retries:** Calendar and POS webhooks fire again whenever your server takes too long—often because your route waited inline on a slow Wallet API call.',
        '**Read-then-write races:** Two duplicate callbacks read `stampAwarded = false` in the same millisecond before either writes `true`, adding two stamps to the client.',
      ],
    },
    {
      type: 'image',
      src: '/diagrams/automatic-loyalty-stamps-after-appointment-completion-ledger.svg',
      alt: 'State machine diagram for automatic loyalty stamps with SQL unique keys, outbox retries, and redemption locks',
      caption:
        'Safe backend flow: unique SQL keys block duplicate awards, an outbox worker retries Wallet pushes safely, and row locks stop double redemptions.',
      width: 1200,
      height: 675,
    },
    {
      type: 'h2',
      id: 'defining-qualifying-appointment-states',
      text: 'Defining qualifying appointment states before writing code',
    },
    {
      type: 'p',
      text: 'Before writing SQL, define what "completed" means for your shop. In a [custom booking platform](/solutions/custom-booking-platform), a slot moves across `PENDING_DEPOSIT`, `CONFIRMED`, `COMPLETED`, `NO_SHOW`, `CANCELLED`, and `REFUNDED`. Only a real move to `COMPLETED` (plus paid checkout where required) should earn a stamp.',
    },
    {
      type: 'p',
      text: 'Settle four policy rules with desk staff first so your code and counter rules match:',
    },
    {
      type: 'ol',
      items: [
        '**Free touch-ups and fixes:** Decide whether zero-dollar bang trims or nail fixes earn a stamp or stay excluded by service tag.',
        '**Group or multi-service slots:** Decide whether one three-hour bridal visit earns one visit stamp, one per guest, or spend points.',
        '**Kept no-show deposits:** Keeping a missed-slot fee is fee income, not a finished visit. No-shows must earn zero stamps.',
        '**Sign-up and referral perks:** Save welcome stamps and referral payouts under clear event tags (`WELCOME`, `REFERRAL`) instead of fake bookings.',
      ],
    },
    {
      type: 'h2',
      id: 'database-schema-and-unique-keys',
      text: 'Database schema and unique keys for automatic loyalty stamps',
    },
    {
      type: 'p',
      text: 'In our live build for [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) in San Marcos, California (Suite 101), the admin booking route (`src/app/api/admin/bookings/route.ts`) checks `!booking.stampAwarded` inside PostgreSQL. It adds 1 to `currentStamps` (`% 10`, opening `spinAvailable` at 10 stamps) and `lifetimeStamps` once, then sets `stampAwarded = true`.',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/admin-bookings-stamps.webp',
      alt: 'Glitz & Glamour Studio admin bookings console showing completed appointment stamp awards',
      caption:
        'Admin bookings console in Glitz & Glamour Studio (illustrative preview data shown): marking a visit completed triggers a single idempotent loyalty stamp award.',
      width: 1200,
      height: 750,
    },
    {
      type: 'p',
      text: 'When you want one audit table for earns, redemptions, and reversals, pair that flag with an append-only `loyalty_events` table and a `UNIQUE (booking_id, event_kind)` index. Even if two workers race at the exact same instant, PostgreSQL blocks the duplicate row.',
    },
    {
      type: 'code',
      lang: 'sql',
      caption: 'PostgreSQL append-only stamp ledger and Wallet sync outbox tables.',
      code: `-- Append-only ledger blocks duplicate awards per booking_id.
CREATE TABLE loyalty_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID NOT NULL REFERENCES members(id),
  booking_id UUID REFERENCES bookings(id),
  event_kind TEXT NOT NULL,
  delta INTEGER NOT NULL,
  req_key TEXT NOT NULL UNIQUE,
  staff_id UUID,
  reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (booking_id, event_kind)
);
-- Outbox queues Apple APNs and Google PATCH jobs in the same commit.
CREATE TABLE wallet_outbox (
  id BIGSERIAL PRIMARY KEY,
  member_id UUID NOT NULL REFERENCES members(id),
  attempts INT NOT NULL DEFAULT 0,
  done_at TIMESTAMPTZ
);`,
    },
    {
      type: 'h2',
      id: 'decoupling-wallet-push-retries-outbox',
      text: 'Decoupling Wallet push retries with a transactional outbox',
    },
    {
      type: 'p',
      text: 'Never let a slow Apple APNs socket or Google API blip roll back an earned stamp. Worse, if your webhook returns HTTP `500` because a Wallet call timed out, the booking tool will resend the webhook. Instead, write a `wallet_outbox` row inside the exact same SQL commit that saves the stamp.',
    },
    {
      type: 'p',
      text: 'When your queue worker runs that outbox job, **read the member’s current net stamp balance** instead of sending "+1" to Google. Both [Apple’s PassKit update service](https://developer.apple.com/documentation/walletpasses/adding-a-web-service-to-update-passes) and [Google Wallet’s `LoyaltyObject` update API](https://developers.google.com/wallet/retail/loyalty-cards/use-cases/updates) work best as full balance views. Whether a job runs once or retries four times, the phone lands on the right count. See our [Apple Wallet vs Google Wallet loyalty guide](/blog/apple-wallet-vs-google-wallet-loyalty-implementation) for the wire calls.',
    },
    {
      type: 'h2',
      id: 'preventing-duplicate-reward-redemptions',
      text: 'Preventing duplicate reward redemptions at the front desk',
    },
    {
      type: 'p',
      text: 'Earning stamps is half the job. Redeeming free perks is where real money leaks if two screens click Redeem at once. Follow two rules from [OWASP transaction authorization guidance](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html):',
    },
    {
      type: 'ul',
      items: [
        '**Treat pass QR codes as lookup IDs only:** Scanning a pass or reading a [Google `LoyaltyObject`](https://developers.google.com/wallet/reference/rest/v1/loyaltyobject) finds the member ID. It never proves the phone art is current—offline phones and screenshots show old counts.',
        '**Lock the member row and check a request key:** Say reward `R-9` is ready and two desk iPads tap Redeem together. Terminal A locks the member row via `SELECT ... FOR UPDATE` with key `K-1`, checks `stamps >= 10`, deducts 10 stamps, and closes `R-9`. Terminal B’s separate key sees fewer than 10 stamps and gets a clean `409 Conflict`. Meanwhile, a retry of `K-1` returns the first receipt safely.',
      ],
    },
    {
      type: 'code',
      lang: 'ts',
      caption: 'Row-locked reward redemption with a client request key.',
      code: `// Redeem 10 stamps once using row lock and idempotency key.
export async function redeemReward(memberId: string, bookingId: string, staffId: string, reqKey: string) {
  return db.transaction(async (tx) => {
    const prior = await tx.loyaltyEvents.findUnique({ where: { reqKey } });
    if (prior) return { status: 'REPLAYED', id: prior.id };

    // Serialize concurrent desk tablets on this member row.
    const [m] = await tx.$queryRaw<{ stamps: number }[]>\`
      SELECT stamps FROM members WHERE id = \${memberId}::uuid FOR UPDATE
    \`;
    if (!m || m.stamps < 10) throw new Error('NOT_ENOUGH_STAMPS');

    const ev = await tx.loyaltyEvents.create({
      data: { memberId, bookingId, eventKind: 'REWARD_REDEEM', delta: -10, reqKey, staffId },
    });
    await tx.members.update({ where: { id: memberId }, data: { stamps: { decrement: 10 } } });
    await tx.walletOutbox.create({ data: { memberId } });
    return { status: 'COMMITTED', id: ev.id };
  });
}`,
    },
    {
      type: 'h2',
      id: 'handling-refunds-and-operator-reversals',
      text: 'Handling refunds, chargebacks, and staff reversals with audit logs',
    },
    {
      type: 'p',
      text: 'When you refund a finished visit in full—or a clerk marks the wrong client completed—never run `DELETE FROM loyalty_events`. Silent deletes make it impossible to explain why a regular’s card fell from 8 stamps to 7.',
    },
    {
      type: 'table',
      caption: 'How ledger rows and Wallet passes behave across normal, retry, and refund events.',
      columns: ['Business event', 'SQL ledger write', 'Wallet pass result'],
      rows: [
        [
          'First `COMPLETED` event (`A-88`).',
          'Writes `+1` `VISIT_EARN` row and adds 1 stamp.',
          'Outbox pushes new stamp count to iOS and Android.',
        ],
        [
          'Duplicate webhook or re-save (`A-88`).',
          'Unique key blocks duplicate; zero change.',
          'No new stamp; pending push can still retry.',
        ],
        [
          'Second concurrent redeem on Terminal B.',
          '`FOR UPDATE` lock sees `< 10` stamps; returns `409`.',
          'Card shows updated count from Terminal A.',
        ],
        [
          'Full refund on booking `A-88`.',
          'Appends `-1` reversal with `staff_id` and `reason`.',
          'Outbox pushes corrected net count to both wallets.',
        ],
      ],
    },
    {
      type: 'p',
      text: 'To see how these rules power a full studio front desk, inspect our [salon loyalty software](/solutions/salon-loyalty-software) workflow or read more backend guides on our [insights and guides hub](/blog).',
    },
    {
      type: 'h2',
      id: 'sources',
      text: 'Sources',
    },
    {
      type: 'ul',
      items: [
        '[Apple Developer — Adding a Web Service to Update Passes](https://developer.apple.com/documentation/walletpasses/adding-a-web-service-to-update-passes) — Async APNs pass refresh.',
        '[Google for Developers — Update Passes](https://developers.google.com/wallet/retail/loyalty-cards/use-cases/updates) — Mutating LoyaltyObject balances.',
        '[Google for Developers — LoyaltyObject REST Reference](https://developers.google.com/wallet/reference/rest/v1/loyaltyobject) — Display fields and barcode schema.',
        '[OWASP — Transaction Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html) — Server auth and replay guards.',
      ],
    },
    {
      type: 'cta',
      title: 'Automate visit loyalty without double-stamp bugs.',
      text: 'Tell us what booking or POS stack you use today. We will scope an owned, safe Wallet loyalty backend under a fixed quote.',
      ctaLabel: 'Discuss your loyalty workflow',
      href: '/contact?service=apple-google-wallet-development',
    },
  ],
  faqs: [
    {
      question: 'Should automatic loyalty stamps fire when a slot is booked or completed?',
      answer:
        'Always fire on COMPLETED (and paid checkout where needed), never on BOOKED or CONFIRMED. Firing early gives free stamps to clients who cancel or miss visits.',
    },
    {
      question: 'Why not link our booking calendar to a Wallet SaaS tool via Zapier?',
      answer:
        'Basic no-code zaps have no SQL unique keys or row locks. When staff flip booking statuses or webhooks retry after timeouts, zaps often double-add stamps and miss refunds.',
    },
    {
      question: 'What happens if Apple APNs or Google Wallet lags when a visit finishes?',
      answer:
        'With an outbox table, the stamp saves in PostgreSQL right away and your web `/card` view updates at once. The queue worker then retries the Apple and Google push until both pass.',
    },
    {
      question: 'How do you stop someone from redeeming one reward twice with a screenshot?',
      answer:
        'Desk staff never trust phone graphics alone. Redemption locks the member row in PostgreSQL with `SELECT ... FOR UPDATE`, deducts the stamps once, and blocks any second click.',
    },
    {
      question: 'What if a refund drops a member’s stamp balance below zero?',
      answer:
        'Set a clear floor rule: show zero on the phone pass while keeping the full `-1` audit row in SQL, and flag accounts that used a perk before refunding a qualifying visit.',
    },
  ],
};
