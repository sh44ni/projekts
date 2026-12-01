import type { ServiceItem } from '../types';
export const walletDevelopmentService: ServiceItem = {
  "published": true,
  "updatedAt": "2026-11-30",
  "contactScene": "software",
  "pricingModel": "project-plus-monthly",
  "relatedCaseStudySlug": "glitz-and-glamour-studio",
  "processSummary": [
    "Define the workflow, accounts, dependencies and acceptance criteria in a written scope.",
    "Build and review the integration on an isolated environment with representative failure cases.",
    "Verify ownership, monitoring and recovery procedures before a coordinated handover."
  ],
  "deliverables": [
    "Agreed implementation scope with dependencies, exclusions and acceptance checks.",
    "Source code and configuration handover with client-owned provider accounts.",
    "Representative successful, failed and repeated-operation checks.",
    "Operating notes describing monitoring, credentials, recovery and optional maintenance."
  ],
  "faqs": [
    {
      "question": "How is this work priced?",
      "answer": "The initial audit or integration uses a written fixed project quote. Optional ongoing monitoring and maintenance use an agreed monthly contract. Provider fees and usage costs are itemised separately."
    },
    {
      "question": "Who owns the accounts and code?",
      "answer": "The agreement identifies client-owned accounts, credentials, source code and handover deliverables. Production secrets stay on the server and are transferred through an appropriate secure process."
    }
  ],
  "slug": "apple-google-wallet-development",
  "title": "Apple & Google Wallet development",
  "h1": "Apple Wallet and Google Wallet loyalty development",
  "seoTitle": "Apple & Google Wallet Development Services",
  "metaDescription": "Build customer loyalty passes with server-owned balances, safe reward updates, client-owned accounts and transparent operating costs.",
  "shortLine": "Customer loyalty cards that connect your booking or CRM workflow to native Wallet passes, with reliable updates and clear ownership.",
  "tags": [
    "Wallet passes",
    "Loyalty ledger",
    "CRM integration"
  ],
  "preview": "phone",
  "previewCaption": "Illustrative member card connected to an authoritative server ledger; not a substitute for server-side redemption checks.",
  "workbenchH2": "A useful card is the visible end of a reliable workflow",
  "proboRole": "Wallet Integration",
  "proboTip": "Keep the reward ledger authoritative; treat the pass as a projection that can update later.",
  "heroScene": {
    "src": "/case-studies/glitz/loyalty-wallet-pass.webp",
    "alt": "Approved Glitz and Glamour Studio Wallet loyalty implementation",
    "width": 1440,
    "height": 900,
    "contextLabel": "Published implementation evidence",
    "caption": "Wallet loyalty is part of the published Glitz platform case study."
  },
  "intro": "A native pass can put membership details and a reward balance within easy reach without requiring a separate app download. The important work sits behind it: deciding when a visit earns a stamp, preventing duplicate awards, updating the right customer card and giving staff a trustworthy redemption workflow. We build that connection around your actual booking, point-of-sale or CRM rules. A managed loyalty service may be a better fit when its programme rules and integrations already meet your needs.",
  "painPoints": [
    {
      "title": "Manual stamping and fragmented records",
      "detail": "Staff should not reconcile a Wallet screenshot with a second spreadsheet after each visit. Use one authoritative member and reward record."
    },
    {
      "title": "Repeated provider events",
      "detail": "Completion callbacks and retries can arrive more than once. The award command needs a stable event key and a recorded replay result."
    },
    {
      "title": "Unclear account ownership",
      "detail": "Issuer accounts, Apple certificates, Google signing credentials and renewal responsibilities belong in the operating plan."
    }
  ],
  "whatWeBuild": [
    "Apple Wallet pass issuance with an update-service integration.",
    "Google Wallet loyalty classes and member-specific objects.",
    "Appointment-to-reward event processing with duplicate protection.",
    "Staff redemption, correction and member-support workflows."
  ],
  "useCases": [
    {
      "title": "Appointment loyalty",
      "body": "A qualifying completion earns a reward entry after the appointment reaches the agreed state.",
      "example": "Published example: the Glitz case describes booking-linked Wallet completion stamps."
    },
    {
      "title": "Member cards",
      "body": "Display approved membership details and benefits while keeping identity and eligibility checks on the server."
    },
    {
      "title": "Existing CRM integration",
      "body": "Connect the member account and loyalty ledger to a supported API; document what happens when either provider is unavailable."
    }
  ],
  "comparison": {
    "title": "Managed service or custom integration?",
    "intro": "Compare the operating workflow and maintenance owner as well as the monthly subscription.",
    "columns": [
      "Decision",
      "Managed loyalty service",
      "Custom integration"
    ],
    "rows": [
      [
        "Programme fit",
        "Useful when standard rules meet the need",
        "Useful for distinct earning, redemption or cross-system rules"
      ],
      [
        "Operations",
        "Provider handles much of the pass infrastructure",
        "Your operating plan includes credentials, hosting and API changes"
      ],
      [
        "Data and exports",
        "Verify the provider terms and export options",
        "Design the ledger, access and export policy explicitly"
      ],
      [
        "Launch scope",
        "Often smaller if existing integrations fit",
        "Depends on ledger readiness, integration surface and platform approval"
      ]
    ]
  },
  "bodySections": [
    {
      "id": "wallet-platform-boundaries",
      "h2": "Apple and Google use different update paths",
      "paragraphs": [
        "Apple signs pass packages using an issuer certificate. An update notification tells a registered device to fetch a new pass through the update service. Google separates shared class data from a member-specific loyalty object and supports controlled API updates. Neither platform should be described as a database for your business rules.",
        "Google notification types and delivery are constrained; a barcode pass does not automatically provide certified NFC redemption. Staff should verify eligibility against the current server record instead of trusting a displayed code alone. See [Google classes and objects](https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work) and [Apple Wallet setup](https://developer.apple.com/wallet/get-started/)."
      ]
    },
    {
      "id": "wallet-scope",
      "h2": "Define issuance, redemption and recovery together",
      "paragraphs": [
        "Scope the enrolment path, lost-card recovery, qualifying services, refunds, staff permissions and the integration API before polishing the card. Confirm where the member identifier comes from and what information belongs on a device-visible pass.",
        "Before handover, test duplicate completion, correction, expired credentials, stale pass display and a failed update followed by retry. A functioning save-to-Wallet button alone does not establish a production-ready programme."
      ]
    }
  ],
  "stack": [
    {
      "name": "Issuer accounts",
      "why": "Apple and Google platform ownership under the client business."
    },
    {
      "name": "Server ledger",
      "why": "Authoritative earning, redemption and correction history."
    },
    {
      "name": "Queue and audit events",
      "why": "Reliable projection updates and accountable retries."
    }
  ],
  "relatedServiceSlugs": [
    "mobile-app-development",
    "custom-software-development",
    "ai-automation"
  ],
  "relatedPostSlugs": [
    "apple-google-wallet-loyalty-cards-for-business",
    "apple-wallet-vs-google-wallet-loyalty-implementation",
    "wallet-loyalty-system-development-cost",
    "loyalty-redemption-duplicate-event-prevention"
  ]
};
