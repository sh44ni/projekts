import type { BlogPost } from '../types';

export const automaticLoyaltyStampsAfterAppointmentCompletionPost: BlogPost = {
  "slug": "automatic-loyalty-stamps-after-appointment-completion",
  "title": "Automatic loyalty stamps after a completed appointment",
  "seoTitle": "Automatic loyalty stamps after a completed appointment",
  "metaDescription": "Award a stamp from an authoritative appointment-completion event, not a button animation or an unverified client request. Record the qualifying event…",
  "excerpt": "Award a stamp from an authoritative appointment-completion event, not a button animation or an unverified client request. Record the qualifying event once in a ledger, then update the Wallet display from the committed result. Duplicate callbacks must not produce duplicate rewards.",
  "category": "Mobile & AI",
  "cluster": "Wallet loyalty",
  "readingTime": "4 min read",
  "publishedAt": "2026-11-30",
  "updatedAt": "2026-11-30",
  "published": true,
  "image": "/case-studies/glitz/loyalty-wallet-pass.webp",
  "relatedServiceSlug": "apple-google-wallet-development",
  "relatedServiceSlugs": [
    "apple-google-wallet-development"
  ],
  "relatedSolutionSlug": "salon-loyalty-software",
  "editorId": "zeeshan-khan",
  "proboScene": "ai-automation",
  "takeaways": [
    "Deliver the same event concurrently and confirm a single award.",
    "Simulate an update timeout after ledger commit.",
    "Check cancellation and refund cases against the written programme rule."
  ],
  "body": [
    {
      "type": "p",
      "text": "Award a stamp from an authoritative appointment-completion event, not a button animation or an unverified client request. Record the qualifying event once in a ledger, then update the Wallet display from the committed result. Duplicate callbacks must not produce duplicate rewards."
    },
    {
      "type": "h2",
      "id": "section-1",
      "text": "Define exactly what qualifies"
    },
    {
      "type": "p",
      "text": "Completed is a business state that needs a precise meaning. Decide whether no-shows, complimentary services, partially refunded visits and multi-person bookings qualify. If eligibility depends on payment, describe how a later payment or refund changes the award. Document the rule so staff and the event processor apply the same policy."
    },
    {
      "type": "p",
      "text": "Use a stable appointment identifier plus an award type as a uniqueness boundary. In a transactional implementation, inserting the award and changing the balance belong to one committed operation. A read-then-write check alone can fail when two copies of the event arrive concurrently."
    },
    {
      "type": "h2",
      "id": "section-2",
      "text": "Make delivery retryable without changing the business result"
    },
    {
      "type": "p",
      "text": "After the ledger commits, a queue or outbox can request platform updates. An Apple fetch or Google API call may be delayed or fail. Retrying that projection must read the current ledger value instead of awarding a new stamp. This separates a customer benefit from network delivery success."
    },
    {
      "type": "p",
      "text": "Corrections should add a compensating record with a reason and operator, not silently delete the original event. That makes it possible to explain why a member balance changed and to reconcile pass display against the ledger after an outage."
    },
    {
      "type": "h2",
      "id": "worked-example",
      "text": "The same completion arrives twice"
    },
    {
      "type": "callout",
      "title": "Illustrative example",
      "text": "Appointment A-88 completes and qualifies for one stamp. Both incoming copies carry A-88. Only one award key is committed; the retry receives the already recorded outcome. A failed Google update is retried from that balance."
    },
    {
      "type": "table",
      "caption": "Reference design to adapt to your own operating rules",
      "columns": [
        "Event",
        "Ledger effect",
        "Pass effect"
      ],
      "rows": [
        [
          "First completion",
          "Add one award",
          "Schedule current balance"
        ],
        [
          "Repeated completion",
          "No additional award",
          "May retry the same projection"
        ],
        [
          "Refund correction",
          "Append an approved reversal",
          "Project the corrected balance"
        ]
      ]
    },
    {
      "type": "h2",
      "id": "acceptance-checks",
      "text": "Pre-launch validation checks for automatic loyalty stamps after a completed appointment"
    },
    {
      "type": "ul",
      "items": [
        "Deliver the same event concurrently and confirm a single award.",
        "Simulate an update timeout after ledger commit.",
        "Check cancellation and refund cases against the written programme rule."
      ]
    },
    {
      "type": "h2",
      "id": "references",
      "text": "Sources"
    },
    {
      "type": "ul",
      "items": [
        "[Google Wallet update semantics](https://developers.google.com/wallet/retail/loyalty-cards/use-cases/updates)",
        "[Apple pass update service](https://developer.apple.com/documentation/walletpasses/adding-a-web-service-to-update-passes)"
      ]
    },
    {
      "type": "p",
      "text": "For delivery scope, fit and operational boundaries, explore the [related workflow](/solutions/salon-loyalty-software)."
    }
  ]
};
