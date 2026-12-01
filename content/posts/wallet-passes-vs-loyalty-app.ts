import type { BlogPost } from '../types';

export const walletPassesVsLoyaltyAppPost: BlogPost = {
  "slug": "wallet-passes-vs-loyalty-app",
  "title": "Wallet passes vs a dedicated loyalty app",
  "seoTitle": "Wallet passes vs a dedicated loyalty app",
  "metaDescription": "Choose Wallet passes when the main customer task is presenting membership or checking a reward balance. Choose an app when customers need a richer…",
  "excerpt": "Choose Wallet passes when the main customer task is presenting membership or checking a reward balance. Choose an app when customers need a richer interactive workflow such as managing bookings, uploading files or completing forms. Both can use the same backend, and an app is not automatically necessary for loyalty.",
  "category": "Mobile & AI",
  "cluster": "Wallet loyalty",
  "readingTime": "4 min read",
  "publishedAt": "2026-11-30",
  "updatedAt": "2026-11-30",
  "published": true,
  "image": "/case-studies/glitz/loyalty-wallet-pass.webp",
  "relatedServiceSlug": "mobile-app-development",
  "relatedServiceSlugs": [
    "mobile-app-development"
  ],
  "relatedSolutionSlug": "salon-loyalty-software",
  "editorId": "zeeshan-khan",
  "proboScene": "ai-automation",
  "takeaways": [
    "Identify the repeated customer action an app would improve.",
    "Include store release, support and maintenance in the comparison.",
    "Test a customer without a compatible Wallet."
  ],
  "body": [
    {
      "type": "p",
      "text": "Choose Wallet passes when the main customer task is presenting membership or checking a reward balance. Choose an app when customers need a richer interactive workflow such as managing bookings, uploading files or completing forms. Both can use the same backend, and an app is not automatically necessary for loyalty."
    },
    {
      "type": "h2",
      "id": "section-1",
      "text": "Start with the task between visits"
    },
    {
      "type": "p",
      "text": "Write down what a member actually needs to do. Showing a barcode and visible balance may fit a pass. Browsing detailed history, changing appointments or managing several linked accounts usually needs a web or app interface. A pass can link to that interface rather than trying to replace it."
    },
    {
      "type": "p",
      "text": "A Wallet-first programme reduces the need for an app download, but customers still need an enrolment and recovery path. A dedicated app introduces installation, updates, store metadata and account support. Compare those responsibilities alongside the experience instead of describing either option as friction-free."
    },
    {
      "type": "h2",
      "id": "section-2",
      "text": "Evaluate reach and operations rather than novelty"
    },
    {
      "type": "p",
      "text": "Confirm target-device support and provide an alternative for customers who do not use the relevant Wallet. Staff still need a way to identify a member and resolve a stale display. No pass or app should turn a screenshot into unlimited redemption authority."
    },
    {
      "type": "p",
      "text": "An app can add value when it provides a repeated task beyond the card. Its backend must enforce the same permissions and reward rules as other clients. Do not maintain two independently calculated balances merely because the programme has two frontends."
    },
    {
      "type": "h2",
      "id": "worked-example",
      "text": "Three customer tasks, different interfaces"
    },
    {
      "type": "callout",
      "title": "Illustrative example",
      "text": "A fictional studio starts with pass presentation plus a responsive booking portal. It considers an app only when members repeatedly need richer account and appointment actions. The choice follows observed tasks, not a presumed retention uplift."
    },
    {
      "type": "table",
      "caption": "Reference design to adapt to your own operating rules",
      "columns": [
        "Task",
        "Pass alone",
        "Additional interface"
      ],
      "rows": [
        [
          "Show member card",
          "Often sufficient",
          "Support/recovery page"
        ],
        [
          "Change appointment",
          "Not a full booking UI",
          "Web portal or app"
        ],
        [
          "Complete offline field form",
          "Not the right surface",
          "Purpose-built app with sync rules"
        ]
      ]
    },
    {
      "type": "h2",
      "id": "acceptance-checks",
      "text": "Pre-launch validation checks for wallet passes vs a dedicated loyalty app"
    },
    {
      "type": "ul",
      "items": [
        "Identify the repeated customer action an app would improve.",
        "Include store release, support and maintenance in the comparison.",
        "Test a customer without a compatible Wallet."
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
        "[Google Wallet classes and objects](https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work)",
        "[Expo development builds](https://docs.expo.dev/develop/development-builds/faq/)"
      ]
    },
    {
      "type": "p",
      "text": "For delivery scope, fit and operational boundaries, explore the [related workflow](/solutions/salon-loyalty-software). You can also compare managed vs owned costs in the [Wallet loyalty cost calculator](/tools/wallet-loyalty-cost-calculator)."
    }
  ]
};
