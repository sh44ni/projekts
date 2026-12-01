import { buildGuide, type GuideBrief } from './guide-builder';
const briefs: GuideBrief[] = [
  {
    "slug": "apple-wallet-vs-google-wallet-loyalty-implementation",
    "title": "Apple Wallet vs Google Wallet: loyalty implementation",
    "answer": "Use one business ledger with two platform-specific pass projections. Apple signs pass packages and lets registered devices fetch updates; Google separates shared programme classes from member objects that your backend updates through its API. Neither platform decides whether a visit should earn a reward.",
    "service": "apple-google-wallet-development",
    "solution": "salon-loyalty-software",
    "sections": [
      {
        "heading": "Separate programme rules from the card",
        "paragraphs": [
          "Start with a member identifier, earning rules and a reward ledger that work independently of either Wallet. The pass displays selected data from that ledger. This avoids a programme where an Apple balance and a Google balance become two competing sources of truth. A customer who changes phones should not receive a second rewards account by accident.",
          "Choose the customer recovery flow before issuance. An opaque member identifier can link the pass to an account; a visible barcode should not expose an email address or act as unrestricted authority to redeem a reward. Only place information on the card that is suitable for device display."
        ]
      },
      {
        "heading": "Treat updates and account ownership as different responsibilities",
        "paragraphs": [
          "Apple delivery requires a pass-signing identity and, for updates, a registration and fetch service. Google delivery uses issuer-authorized class/object resources and signed save flows. Keep signing credentials on the server and identify who renews, rotates and monitors them. A shared API can expose both pass options without pretending the underlying platform workflows are identical.",
          "Do not assume the same notifications or NFC capabilities on both platforms. Google supports constrained notification types, while Smart Tap has certification requirements. Validate the particular experience with real devices and issuer configuration before describing it to customers."
        ]
      }
    ],
    "example": {
      "title": "One member with six of eight stamps",
      "text": "A fictional salon keeps member M-42 at a balance of six. A qualifying visit changes the ledger to seven; the two pass projections are queued from that committed event. A delayed pass update does not undo the award.",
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
    "checks": [
      "Issue both cards to test devices and update the same member balance.",
      "Replay an award event and confirm it does not increment twice.",
      "Verify who owns the issuer accounts and credential renewal."
    ],
    "sources": [
      {
        "label": "Apple Wallet issuer setup",
        "url": "https://developer.apple.com/wallet/get-started/"
      },
      {
        "label": "Apple pass update service",
        "url": "https://developer.apple.com/documentation/walletpasses/adding-a-web-service-to-update-passes"
      },
      {
        "label": "Google Wallet classes and objects",
        "url": "https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work"
      },
      {
        "label": "Google Wallet notification constraints",
        "url": "https://developers.google.com/wallet/retail/loyalty-cards/use-cases/trigger-push-notifications"
      }
    ]
  },
  {
    "slug": "wallet-loyalty-system-development-cost",
    "title": "Wallet loyalty costs: build a complete scope",
    "answer": "A Wallet loyalty budget includes programme setup, the member and reward ledger, booking or POS integration, pass issuance, operating costs and ongoing support. A pass design alone is not the cost of a working loyalty programme. Compare supplier quotes using the same responsibilities and period.",
    "service": "apple-google-wallet-development",
    "solution": "salon-loyalty-software",
    "sections": [
      {
        "heading": "Price the workflow before the artwork",
        "paragraphs": [
          "List the actions the system must support: enrol a member, award a qualifying visit, correct a mistake, redeem a reward and recover access. Then identify the source of each event and the person who handles an exception. An existing booking API with reliable completion events can reduce integration uncertainty; manual exports require a different operating plan.",
          "Your quote should distinguish reusable infrastructure from project-specific rules. A single-location stamp programme differs from a multi-location points programme with refund reversals, tier changes and several POS providers. Ask which environments, test devices, data imports and handover materials are included."
        ]
      },
      {
        "heading": "Include costs after launch without inventing a price tier",
        "paragraphs": [
          "Recurring cost can include hosting, database operation, messages, monitoring, provider subscriptions and maintenance. Staff time spent correcting incomplete records also belongs in the comparison. A custom implementation removes neither platform obligations nor the need for an accountable operator.",
          "We do not publish an unverified price range as a substitute for scoping. Use your supplier numbers in the [Wallet cost calculator](/tools/wallet-loyalty-cost-calculator), keeping one currency and time horizon. Its example is fictional and is not a Projekts Vision quote."
        ]
      }
    ],
    "example": {
      "title": "Compare two fictional 24-month options",
      "text": "A managed option has 300 setup, 120 monthly platform cost and 50 monthly staff cost: 4,380 over 24 months. A custom option has 5,000 setup, 60 monthly operation and the same staff cost: 7,640. The custom option is not cheaper in this example; scope and fit still matter.",
      "columns": [
        "Cost",
        "Managed example",
        "Custom example"
      ],
      "rows": [
        [
          "Upfront",
          "300",
          "5,000"
        ],
        [
          "Recurring per month",
          "170",
          "110"
        ],
        [
          "24-month total",
          "4,380",
          "7,640"
        ]
      ]
    },
    "checks": [
      "Include enrolment, corrections, redemption and recovery in both scopes.",
      "List subscriptions, usage charges, credentials and maintenance ownership.",
      "Request a written scope before treating an illustrative calculation as a budget."
    ],
    "sources": [
      {
        "label": "Apple Wallet issuer setup",
        "url": "https://developer.apple.com/wallet/get-started/"
      },
      {
        "label": "Google Wallet classes and objects",
        "url": "https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work"
      }
    ]
  },
  {
    "slug": "automatic-loyalty-stamps-after-appointment-completion",
    "title": "Automatic loyalty stamps after a completed appointment",
    "answer": "Award a stamp from an authoritative appointment-completion event, not a button animation or an unverified client request. Record the qualifying event once in a ledger, then update the Wallet display from the committed result. Duplicate callbacks must not produce duplicate rewards.",
    "service": "apple-google-wallet-development",
    "solution": "salon-loyalty-software",
    "sections": [
      {
        "heading": "Define exactly what qualifies",
        "paragraphs": [
          "Completed is a business state that needs a precise meaning. Decide whether no-shows, complimentary services, partially refunded visits and multi-person bookings qualify. If eligibility depends on payment, describe how a later payment or refund changes the award. Document the rule so staff and the event processor apply the same policy.",
          "Use a stable appointment identifier plus an award type as a uniqueness boundary. In a transactional implementation, inserting the award and changing the balance belong to one committed operation. A read-then-write check alone can fail when two copies of the event arrive concurrently."
        ]
      },
      {
        "heading": "Make delivery retryable without changing the business result",
        "paragraphs": [
          "After the ledger commits, a queue or outbox can request platform updates. An Apple fetch or Google API call may be delayed or fail. Retrying that projection must read the current ledger value instead of awarding a new stamp. This separates a customer benefit from network delivery success.",
          "Corrections should add a compensating record with a reason and operator, not silently delete the original event. That makes it possible to explain why a member balance changed and to reconcile pass display against the ledger after an outage."
        ]
      }
    ],
    "example": {
      "title": "The same completion arrives twice",
      "text": "Appointment A-88 completes and qualifies for one stamp. Both incoming copies carry A-88. Only one award key is committed; the retry receives the already recorded outcome. A failed Google update is retried from that balance.",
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
    "checks": [
      "Deliver the same event concurrently and confirm a single award.",
      "Simulate an update timeout after ledger commit.",
      "Check cancellation and refund cases against the written programme rule."
    ],
    "sources": [
      {
        "label": "Google Wallet update semantics",
        "url": "https://developers.google.com/wallet/retail/loyalty-cards/use-cases/updates"
      },
      {
        "label": "Apple pass update service",
        "url": "https://developer.apple.com/documentation/walletpasses/adding-a-web-service-to-update-passes"
      }
    ]
  },
  {
    "slug": "wallet-passes-vs-loyalty-app",
    "title": "Wallet passes vs a dedicated loyalty app",
    "answer": "Choose Wallet passes when the main customer task is presenting membership or checking a reward balance. Choose an app when customers need a richer interactive workflow such as managing bookings, uploading files or completing forms. Both can use the same backend, and an app is not automatically necessary for loyalty.",
    "service": "mobile-app-development",
    "solution": "salon-loyalty-software",
    "sections": [
      {
        "heading": "Start with the task between visits",
        "paragraphs": [
          "Write down what a member actually needs to do. Showing a barcode and visible balance may fit a pass. Browsing detailed history, changing appointments or managing several linked accounts usually needs a web or app interface. A pass can link to that interface rather than trying to replace it.",
          "A Wallet-first programme reduces the need for an app download, but customers still need an enrolment and recovery path. A dedicated app introduces installation, updates, store metadata and account support. Compare those responsibilities alongside the experience instead of describing either option as friction-free."
        ]
      },
      {
        "heading": "Evaluate reach and operations rather than novelty",
        "paragraphs": [
          "Confirm target-device support and provide an alternative for customers who do not use the relevant Wallet. Staff still need a way to identify a member and resolve a stale display. No pass or app should turn a screenshot into unlimited redemption authority.",
          "An app can add value when it provides a repeated task beyond the card. Its backend must enforce the same permissions and reward rules as other clients. Do not maintain two independently calculated balances merely because the programme has two frontends."
        ]
      }
    ],
    "example": {
      "title": "Three customer tasks, different interfaces",
      "text": "A fictional studio starts with pass presentation plus a responsive booking portal. It considers an app only when members repeatedly need richer account and appointment actions. The choice follows observed tasks, not a presumed retention uplift.",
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
    "checks": [
      "Identify the repeated customer action an app would improve.",
      "Include store release, support and maintenance in the comparison.",
      "Test a customer without a compatible Wallet."
    ],
    "sources": [
      {
        "label": "Apple Wallet issuer setup",
        "url": "https://developer.apple.com/wallet/get-started/"
      },
      {
        "label": "Google Wallet classes and objects",
        "url": "https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work"
      },
      {
        "label": "Expo development builds",
        "url": "https://docs.expo.dev/develop/development-builds/faq/"
      }
    ]
  },
  {
    "slug": "google-wallet-loyalty-class-object-architecture",
    "title": "Google Wallet loyalty classes and objects",
    "answer": "Use LoyaltyClass for shared programme configuration and LoyaltyObject for a particular member. Keep earning and redemption authority in your application. Scope updates carefully: a class change can affect many issued passes, while an object update targets one account.",
    "service": "apple-google-wallet-development",
    "solution": "salon-loyalty-software",
    "sections": [
      {
        "heading": "Model shared branding separately from member state",
        "paragraphs": [
          "A programme class can contain common identity and presentation settings. A member object references that class and carries account-specific fields such as a loyalty balance or barcode. Choose stable issuer-scoped identifiers, and record the mapping in your own member database so a retry reuses the same object.",
          "Do not confuse a Wallet object with a complete customer record. Keep sensitive operational history and business-rule inputs in the application; project only the fields appropriate for a device-visible card. A member changing phone should trigger a recovery or save flow, not an accidental second account."
        ]
      },
      {
        "heading": "Understand replacement semantics before mutating resources",
        "paragraphs": [
          "Google distinguishes update/PUT from patch/PATCH. A full update can clear omitted fields; a patch changes selected fields, but patching an array replaces that array. Read the current state when necessary before constructing a mutation, especially when more than one integration manages the same resource.",
          "The save-to-Wallet JWT is signed on the server using issuer-authorized credentials. Signing provides integrity; it should not be described as encrypting member information. Never expose a service-account private key in browser code or a public repository."
        ]
      }
    ],
    "example": {
      "title": "Change one balance without changing the programme",
      "text": "Class C represents the studio programme. Objects O-1 and O-2 belong to separate members. Updating O-1 to seven points should not modify O-2. A branding change to C is reviewed as a programme-wide operation.",
      "columns": [
        "Change",
        "Resource",
        "Review boundary"
      ],
      "rows": [
        [
          "Member earns a point",
          "One object",
          "Check member/event identity"
        ],
        [
          "Programme logo changes",
          "Class",
          "Review impact on all issued objects"
        ],
        [
          "Message array changes",
          "Target resource array",
          "Preserve intended existing entries"
        ]
      ]
    },
    "checks": [
      "Replay issuance and confirm the same object ID is reused.",
      "Test an object patch without clearing unrelated fields.",
      "Test array replacement with representative existing entries."
    ],
    "sources": [
      {
        "label": "Google Wallet classes and objects",
        "url": "https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work"
      },
      {
        "label": "Google Wallet update semantics",
        "url": "https://developers.google.com/wallet/retail/loyalty-cards/use-cases/updates"
      },
      {
        "label": "LoyaltyObject reference",
        "url": "https://developers.google.com/wallet/reference/rest/v1/loyaltyobject"
      },
      {
        "label": "Google Wallet signed save flow",
        "url": "https://developers.google.com/wallet/retail/loyalty-cards/use-cases/jwt"
      }
    ]
  },
  {
    "slug": "apple-wallet-pass-updates-certificates",
    "title": "Apple Wallet pass updates and certificate operations",
    "answer": "An updatable Apple Wallet pass requires a signed package and a web service that supports device registration and updated-pass retrieval. APNs signals that an update is available; the device fetches the updated pass. Signing identity and certificate renewal are ongoing operating responsibilities.",
    "service": "apple-google-wallet-development",
    "solution": "salon-loyalty-software",
    "sections": [
      {
        "heading": "Separate the notification from the updated package",
        "paragraphs": [
          "The pass includes its update-service URL and an authentication token. A device can register so the issuer knows where to send update signals. When data changes, the server prepares the new pass and notifies registered devices; the notification is not a replacement pass payload.",
          "Preserve the pass type identifier and serial number when updating an existing pass. Use the required secure endpoints and validate the pass-specific authorization rather than accepting any serial number from the browser. Keep registration data and logs scoped to the service purpose."
        ]
      },
      {
        "heading": "Plan renewal before a certificate expires",
        "paragraphs": [
          "Apple documents that installed passes can continue functioning after the signing certificate expires, while new signing and updates require a valid certificate. This is not a reason to ignore expiry: a card that cannot reflect current data creates an operational mismatch. Revocation is a different event and should not be treated as equivalent to routine expiry.",
          "Assign issuer-account ownership and an expiry-monitoring owner. Rehearse certificate renewal using test passes, store credentials outside the client bundle and verify signing plus update retrieval after rotation. Also remove invalid registrations and monitor failures without logging complete tokens."
        ]
      }
    ],
    "example": {
      "title": "Renew credentials without changing member identity",
      "text": "A fictional issuer renews its signing certificate while retaining the same programme and pass identities. Its smoke test issues a new pass, changes a test balance, requests an update and confirms the installed card fetches the new value.",
      "columns": [
        "Check",
        "Expected observation"
      ],
      "rows": [
        [
          "Sign new package",
          "Valid package accepted on test device"
        ],
        [
          "Update installed pass",
          "Same serial receives current content"
        ],
        [
          "Expired/invalid registration",
          "Failure recorded and invalid registration handled"
        ]
      ]
    },
    "checks": [
      "Document account custody, renewal owner and secure credential storage.",
      "Verify a newly issued and an already installed pass after renewal.",
      "Keep staff ledger access available when pass delivery is delayed."
    ],
    "sources": [
      {
        "label": "Apple Wallet issuer setup",
        "url": "https://developer.apple.com/wallet/get-started/"
      },
      {
        "label": "Apple pass update service",
        "url": "https://developer.apple.com/documentation/walletpasses/adding-a-web-service-to-update-passes"
      }
    ]
  },
  {
    "slug": "loyalty-redemption-duplicate-event-prevention",
    "title": "Loyalty redemption without duplicate rewards",
    "answer": "Authorize redemption against an authoritative reward ledger and commit it once using a stable operation key. A barcode identifies a lookup; it does not prove the displayed balance is current or that the holder may redeem. Separate eligibility, reservation and completed redemption.",
    "service": "apple-google-wallet-development",
    "solution": "salon-loyalty-software",
    "sections": [
      {
        "heading": "Treat redemption as a business transaction",
        "paragraphs": [
          "Identify the member and confirm the programme rules on the server. Check whether a reward exists, whether it has expired and whether the operator can redeem it at that location. If the process spans an external system, use an explicit reservation with a bounded lifetime rather than decrementing optimistically in a browser.",
          "Concurrent requests must not both consume the same available reward. Use a transaction or equivalent concurrency guarantee around eligibility and commitment. A request key lets the client retry an ambiguous result without creating a second redemption."
        ]
      },
      {
        "heading": "Make corrections explainable",
        "paragraphs": [
          "Record who redeemed the reward, when, for which transaction and under which rule. A correction is a separate authorised event, not an invisible edit that erases the original staff action. Decide what happens if the paid service is later cancelled or refunded.",
          "A pass update follows the committed ledger result. If delivery fails, staff should still see that the reward was redeemed. Avoid letting the displayed stamp image become the business authority; stale screenshots and delayed updates are normal cases to handle."
        ]
      }
    ],
    "example": {
      "title": "Two devices try to redeem the same reward",
      "text": "Reward R-9 is available. Staff terminal A reserves and commits it with request K-1. Terminal B attempts a different request while the reward is unavailable and receives a clear rejection. A retry of K-1 returns the original success.",
      "columns": [
        "State",
        "Allowed next action",
        "Required record"
      ],
      "rows": [
        [
          "Available",
          "Reserve",
          "Member and reward identity"
        ],
        [
          "Reserved",
          "Commit or expire",
          "Request key and expiry"
        ],
        [
          "Redeemed",
          "Authorised correction only",
          "Operator, transaction and reason"
        ]
      ]
    },
    "checks": [
      "Run two concurrent redemption attempts and inspect the final ledger.",
      "Retry after a simulated response timeout.",
      "Verify corrections require authority and preserve the original event."
    ],
    "sources": [
      {
        "label": "LoyaltyObject reference",
        "url": "https://developers.google.com/wallet/reference/rest/v1/loyaltyobject"
      },
      {
        "label": "OWASP transaction authorization",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html"
      }
    ]
  },
  {
    "slug": "wallet-loyalty-measurement-retention",
    "title": "Measure a Wallet loyalty programme honestly",
    "answer": "Measure enrolment, active use, qualifying visits and redemption using defined populations and time windows. A pass issued is not proof that a customer installed it, used it or returned because of it. Describe observed behaviour before claiming retention uplift.",
    "service": "apple-google-wallet-development",
    "solution": "salon-loyalty-software",
    "sections": [
      {
        "heading": "Define the events and the denominator",
        "paragraphs": [
          "Keep programme enrolment distinct from a save-link click, a confirmed platform event where available, a qualifying appointment and a redemption. Document what each system actually observes. If installation cannot be established reliably for a platform, label the proxy instead of silently treating clicks as installs.",
          "Choose cohorts by an explicit event, such as first programme enrolment in a calendar month. Define active membership and repeat visits over a fixed period. Report the number of eligible members alongside any percentage so a small group does not look more conclusive than it is."
        ]
      },
      {
        "heading": "Do not confuse association with an intervention effect",
        "paragraphs": [
          "Customers who choose loyalty may already visit more often. Comparing members against all nonmembers does not isolate the effect of the programme. Seasonality, new services and changes to pricing or booking availability can change visits at the same time.",
          "Start with a transparent operational dashboard. A stronger causal claim needs an appropriate experiment or defensible comparison and enough observation time. Keep customer-level identifiers in authorised systems and use only the event data needed for the measurement purpose."
        ]
      }
    ],
    "example": {
      "title": "A cohort with explicit observation time",
      "text": "A fictional cohort has 100 enrolled members. Over the following 60 days, 35 complete another qualifying visit and 12 redeem a reward. Report 35 of 100 with a repeat visit in that window; do not call it a 35% uplift without a valid baseline.",
      "columns": [
        "Metric",
        "Definition",
        "Avoid claiming"
      ],
      "rows": [
        [
          "Enrolled",
          "Recorded member enrolment",
          "Confirmed installation from a click"
        ],
        [
          "Repeat visit",
          "Qualifying later visit in fixed window",
          "Causal retention gain"
        ],
        [
          "Redemption",
          "Committed reward use",
          "Incremental revenue without attribution"
        ]
      ]
    },
    "checks": [
      "Write each event and population definition beside the dashboard.",
      "Use complete comparable observation windows.",
      "Separate operational results from causal claims and modelled scenarios."
    ],
    "sources": [
      {
        "label": "LoyaltyObject reference",
        "url": "https://developers.google.com/wallet/reference/rest/v1/loyaltyobject"
      },
      {
        "label": "W3C data minimization",
        "url": "https://www.w3.org/TR/privacy-principles/#data-minimization"
      }
    ]
  },
  {
    "slug": "mobile-companion-app-vs-wallet-only-launch",
    "title": "Companion app or Wallet-only first launch?",
    "answer": "A Wallet-only first release can suit membership presentation and reward display. A companion app earns its scope when customers repeatedly need richer account, booking or device capabilities. Define the extra workflow before accepting the cost of app release and long-term support.",
    "service": "mobile-app-development",
    "solution": "web-mobile-shared-backend",
    "sections": [
      {
        "heading": "Choose the smallest complete customer workflow",
        "paragraphs": [
          "A pass, a mobile website and an app are different surfaces for the same operation. A responsive portal can cover appointment changes and account support alongside a pass. An app is useful when native interactions, repeated account tasks or carefully designed offline work provide a meaningful advantage.",
          "Avoid a first release that forces a download simply to display a membership number. Equally, do not call a pass a complete app replacement when users need document capture, complex forms or a substantial interactive history. Write the acceptance criteria around the actual task."
        ]
      },
      {
        "heading": "Shared code still requires platform work",
        "paragraphs": [
          "React Native/Expo and Flutter can both use a shared HTTP backend. The choice depends on team skills, required native libraries, product interaction and release ownership. Expo development builds support native dependencies beyond the fixed Expo Go environment; confirm what each required SDK needs.",
          "An installed app may remain on an older version after the web client changes. Define compatible API versions, access rules and retry semantics. Add app-store accounts, privacy disclosures, release testing and operating support to the project scope rather than treating them as a last-day upload."
        ]
      }
    ],
    "example": {
      "title": "Stage capability, not disconnected databases",
      "text": "A fictional studio launches pass display plus a web booking portal against one backend. A later app adds appointment management and reminders from the same identity and booking records, without creating an independent loyalty balance.",
      "columns": [
        "Need",
        "First useful surface",
        "Additional commitment"
      ],
      "rows": [
        [
          "Present membership",
          "Wallet pass",
          "Issuance and update operations"
        ],
        [
          "Manage booking",
          "Responsive portal or app",
          "Reliable account and calendar commands"
        ],
        [
          "Native/offline task",
          "App when justified",
          "Device QA, sync and store lifecycle"
        ]
      ]
    },
    "checks": [
      "Identify the specific task requiring an installed app.",
      "Confirm native SDK requirements with a development build.",
      "Test an older supported app against the new backend."
    ],
    "sources": [
      {
        "label": "Expo development builds",
        "url": "https://docs.expo.dev/develop/development-builds/faq/"
      },
      {
        "label": "React Native platform-specific code",
        "url": "https://reactnative.dev/docs/platform-specific-code"
      },
      {
        "label": "Flutter architecture",
        "url": "https://docs.flutter.dev/resources/architectural-overview"
      }
    ]
  }
];
export const walletGuides = briefs.map(buildGuide);
