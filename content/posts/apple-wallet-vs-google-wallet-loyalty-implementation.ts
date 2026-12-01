import type { BlogPost } from '../types';

export const appleWalletVsGoogleWalletLoyaltyImplementationPost: BlogPost = {
  "slug": "apple-wallet-vs-google-wallet-loyalty-implementation",
  "title": "Apple Wallet vs Google Wallet: loyalty implementation",
  "seoTitle": "Apple Wallet vs Google Wallet: loyalty implementation",
  "metaDescription": "Use one business ledger with two platform-specific pass projections. Apple signs pass packages and lets registered devices fetch updates; Google…",
  "excerpt": "Use one business ledger with two platform-specific pass projections. Apple signs pass packages and lets registered devices fetch updates; Google separates shared programme classes from member objects that your backend updates through its API. Neither platform decides whether a visit should earn a reward.",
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
    "Issue both cards to test devices and update the same member balance.",
    "Replay an award event and confirm it does not increment twice.",
    "Verify who owns the issuer accounts and credential renewal."
  ],
  "body": [
    {
      "type": "p",
      "text": "Use one business ledger with two platform-specific pass projections. Apple signs pass packages and lets registered devices fetch updates; Google separates shared programme classes from member objects that your backend updates through its API. Neither platform decides whether a visit should earn a reward."
    },
    {
      "type": "h2",
      "id": "section-1",
      "text": "Separate programme rules from the card"
    },
    {
      "type": "p",
      "text": "Start with a member identifier, earning rules and a reward ledger that work independently of either Wallet. The pass displays selected data from that ledger. This avoids a programme where an Apple balance and a Google balance become two competing sources of truth. A customer who changes phones should not receive a second rewards account by accident."
    },
    {
      "type": "p",
      "text": "Choose the customer recovery flow before issuance. An opaque member identifier can link the pass to an account; a visible barcode should not expose an email address or act as unrestricted authority to redeem a reward. Only place information on the card that is suitable for device display."
    },
    {
      "type": "h2",
      "id": "section-2",
      "text": "Treat updates and account ownership as different responsibilities"
    },
    {
      "type": "p",
      "text": "Apple delivery requires a pass-signing identity and, for updates, a registration and fetch service. Google delivery uses issuer-authorized class/object resources and signed save flows. Keep signing credentials on the server and identify who renews, rotates and monitors them. A shared API can expose both pass options without pretending the underlying platform workflows are identical."
    },
    {
      "type": "p",
      "text": "Do not assume the same notifications or NFC capabilities on both platforms. Google supports constrained notification types, while Smart Tap has certification requirements. Validate the particular experience with real devices and issuer configuration before describing it to customers."
    },
    {
      "type": "h2",
      "id": "worked-example",
      "text": "One member with six of eight stamps"
    },
    {
      "type": "callout",
      "title": "Illustrative example",
      "text": "A fictional salon keeps member M-42 at a balance of six. A qualifying visit changes the ledger to seven; the two pass projections are queued from that committed event. A delayed pass update does not undo the award."
    },
    {
      "type": "table",
      "caption": "Reference design to adapt to your own operating rules",
      "columns": [
        "Layer",
        "Apple",
        "Google"
      ],
      "rows": [
        [
          "Member identity",
          "M-42 in the ledger",
          "The same M-42"
        ],
        [
          "Display update",
          "Signed updated pass fetched by device",
          "Patch the member loyalty object"
        ],
        [
          "Redemption decision",
          "Server validates current ledger",
          "Same server validation"
        ]
      ]
    },
    {
      "type": "h2",
      "id": "acceptance-checks",
      "text": "Pre-launch validation checks for Apple Wallet vs Google Wallet: loyalty implementation"
    },
    {
      "type": "ul",
      "items": [
        "Issue both cards to test devices and update the same member balance.",
        "Replay an award event and confirm it does not increment twice.",
        "Verify who owns the issuer accounts and credential renewal."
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
        "[Apple Wallet issuer setup](https://developer.apple.com/wallet/get-started/)",
        "[Apple pass update service](https://developer.apple.com/documentation/walletpasses/adding-a-web-service-to-update-passes)",
        "[Google Wallet classes and objects](https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work)",
        "[Google Wallet notification constraints](https://developers.google.com/wallet/retail/loyalty-cards/use-cases/trigger-push-notifications)"
      ]
    },
    {
      "type": "p",
      "text": "For delivery scope, fit and operational boundaries, explore the [related workflow](/solutions/salon-loyalty-software)."
    }
  ]
};
