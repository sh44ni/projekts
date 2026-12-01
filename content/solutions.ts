export interface Solution { slug: string; title: string; intro: string; service: string; study: string; workflow: {title:string;text:string}[]; questions:string[]; risks:string[][]; example:string; guides:string[]; sources:{label:string;url:string}[]; updatedAt:string; published:boolean; }
export const SOLUTIONS: Solution[] = [
  {
    "slug": "salon-loyalty-software",
    "title": "Salon loyalty software with Wallet cards",
    "intro": "Connect completed visits to an auditable rewards ledger, with customer cards in Apple Wallet and Google Wallet. A pass shows the balance; your server decides whether a visit earns or redeems a reward.",
    "service": "apple-google-wallet-development",
    "study": "glitz-and-glamour-studio",
    "workflow": [
      {
        "title": "Enrol",
        "text": "Create a member account and issue a pass without requiring an app download. Decide which contact field is genuinely needed to recover a lost card."
      },
      {
        "title": "Earn",
        "text": "A qualifying appointment completion records one ledger event. Repeated webhooks must return the original result instead of adding another stamp."
      },
      {
        "title": "Show",
        "text": "Project the current reward balance into the pass. Wallet delivery can lag; the staff view reads the authoritative ledger."
      },
      {
        "title": "Redeem",
        "text": "Verify identity and eligibility at the counter, reserve the reward and commit redemption once. Keep correction history."
      }
    ],
    "questions": [
      "Which services qualify, and how do refunds reverse a reward?",
      "Does each location share the same programme and customer identity?",
      "Who owns issuer accounts, certificates and customer exports?"
    ],
    "risks": [
      [
        "Duplicate completion",
        "One appointment key produces one award, even after a retry."
      ],
      [
        "Stale card display",
        "Staff verify the server balance rather than trusting a screenshot."
      ],
      [
        "Refund or correction",
        "A compensating event records the reason and operator."
      ]
    ],
    "example": "Illustrative rule: eight qualifying completed visits earn one reward. A cancelled appointment earns nothing. If completion arrives twice, the ledger still has one award; the Wallet card eventually displays the same balance.",
    "guides": [
      "apple-google-wallet-loyalty-cards-for-business",
      "automatic-loyalty-stamps-after-appointment-completion",
      "loyalty-redemption-duplicate-event-prevention"
    ],
    "sources": [
      {
        "label": "OWASP authorization guidance",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      },
      {
        "label": "W3C data minimization principles",
        "url": "https://www.w3.org/TR/privacy-principles/#data-minimization"
      }
    ],
    "updatedAt": "2026-11-30",
    "published": true
  },
  {
    "slug": "ai-appointment-booking",
    "title": "AI appointment booking with staff takeover",
    "intro": "Let a booking assistant answer grounded questions and check availability while keeping reservations, pricing and customer choices under explicit server control. Staff can take over without restarting the conversation.",
    "service": "ai-automation",
    "study": "glitz-and-glamour-studio",
    "workflow": [
      {
        "title": "Understand",
        "text": "Collect the requested service, date window and necessary booking details. Keep inspiration or free text separate from trusted policy."
      },
      {
        "title": "Check",
        "text": "Read the actual catalog and available resources. A proposed time is not a reservation and must be checked again before commitment."
      },
      {
        "title": "Confirm",
        "text": "Show the selected service, time, price terms and cancellation conditions. Bind confirmation to those exact parameters."
      },
      {
        "title": "Commit or hand over",
        "text": "Authorize and validate the command on the server. A changed slot or staff takeover invalidates the pending action."
      }
    ],
    "questions": [
      "Which actions are read-only, and which change a real appointment?",
      "What is the fallback when a calendar is unavailable?",
      "Can staff pause automation while a write is queued?"
    ],
    "risks": [
      [
        "Calendar timeout",
        "Explain uncertainty; look up a request key before retrying a write."
      ],
      [
        "Prompt injection",
        "Customer text cannot expand tool permissions or set policy."
      ],
      [
        "Human takeover",
        "Recheck ownership of the thread at execution time."
      ]
    ],
    "example": "Illustrative handoff: a visitor requests a group booking that needs a quote. The assistant gathers the minimum details and creates a review item; it does not invent a group price or charge a deposit.",
    "guides": [
      "ai-chatbot-for-bookings-lead-qualification-build-vs-buy",
      "booking-chatbot-human-takeover-workflow",
      "ai-appointment-booking-calendar-integrations"
    ],
    "sources": [
      {
        "label": "OWASP authorization guidance",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      },
      {
        "label": "W3C data minimization principles",
        "url": "https://www.w3.org/TR/privacy-principles/#data-minimization"
      }
    ],
    "updatedAt": "2026-11-30",
    "published": true
  },
  {
    "slug": "custom-booking-platform",
    "title": "Custom booking platforms for real operating rules",
    "intro": "Own the workflow from service discovery to deposits, appointment changes and staff schedules. Build around your resource constraints instead of making staff reconcile multiple calendars by hand.",
    "service": "web-application-development",
    "study": "glitz-and-glamour-studio",
    "workflow": [
      {
        "title": "Define resources",
        "text": "Separate services, durations, staff, rooms and capacity. Model preparation and cleanup time rather than using one generic appointment length."
      },
      {
        "title": "Hold availability",
        "text": "Use a time-limited hold or transactional reservation. Clearly explain when the slot becomes confirmed."
      },
      {
        "title": "Collect payment",
        "text": "Define deposit, balance and cancellation rules before connecting payment events. A payment callback must be safe to repeat."
      },
      {
        "title": "Operate",
        "text": "Give staff a queue for exceptions, reschedules and refunds with role-specific visibility."
      }
    ],
    "questions": [
      "Does a booking consume one staff member or several resources?",
      "How do deposits, expiry, cancellation and refunds interact?",
      "What must remain usable when a payment provider is slow?"
    ],
    "risks": [
      [
        "Concurrent booking",
        "A database constraint or transaction prevents overlapping committed capacity."
      ],
      [
        "Payment arrives late",
        "Reconcile payment with the actual reservation state before confirming."
      ],
      [
        "Rescheduling",
        "Release the old allocation only as the new allocation becomes valid."
      ]
    ],
    "example": "Illustrative workflow: a two-person service needs two staff resources for the same interval. Availability is calculated over both resources, not two unrelated free slots.",
    "guides": [
      "booking-platform-development-cost",
      "booking-double-booking-prevention",
      "booking-software-ownership-total-cost"
    ],
    "sources": [
      {
        "label": "OWASP authorization guidance",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      },
      {
        "label": "W3C data minimization principles",
        "url": "https://www.w3.org/TR/privacy-principles/#data-minimization"
      }
    ],
    "updatedAt": "2026-11-30",
    "published": true
  },
  {
    "slug": "crm-lead-qualification-automation",
    "title": "CRM lead qualification and routing automation",
    "intro": "Turn incomplete inquiries into a structured review queue. Use explicit rules for assignment and follow-up, with AI reserved for extraction and suggested summaries rather than unverified business decisions.",
    "service": "ai-automation",
    "study": "glitz-and-glamour-studio",
    "workflow": [
      {
        "title": "Capture",
        "text": "Store the submitted contact information, original brief and landing source. Keep optional information optional."
      },
      {
        "title": "Normalise",
        "text": "Validate service selections and extract fields into a constrained schema. Mark unknown values rather than guessing."
      },
      {
        "title": "Route",
        "text": "Apply deterministic rules for region, service and ownership. Send conflicting or incomplete records to a staff queue."
      },
      {
        "title": "Review",
        "text": "Show the original evidence alongside the suggested action. Log accepted changes and suppress duplicate reminders."
      }
    ],
    "questions": [
      "What makes a lead qualified, and who can override the rule?",
      "Which missing fields justify a follow-up question?",
      "How are returning customers and duplicate contacts reconciled?"
    ],
    "risks": [
      [
        "Repeated submit",
        "Update or reuse an existing inquiry according to the deduplication policy."
      ],
      [
        "Wrong owner",
        "Keep an unassigned queue rather than silently discarding a record."
      ],
      [
        "Automated follow-up",
        "Require the actual messaging authority and opt-out rules."
      ]
    ],
    "example": "Illustrative routing: a prospect asks about a Wallet pass and a mobile app. Preserve both interests, assign one accountable owner and avoid creating two competing opportunities solely because two service labels were detected.",
    "guides": [
      "ai-lead-qualification-rules-staff-review",
      "ai-workflow-automation-human-in-the-loop-guardrails"
    ],
    "sources": [
      {
        "label": "OWASP authorization guidance",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      },
      {
        "label": "W3C data minimization principles",
        "url": "https://www.w3.org/TR/privacy-principles/#data-minimization"
      }
    ],
    "updatedAt": "2026-11-30",
    "published": true
  },
  {
    "slug": "roofing-construction-crm",
    "title": "Roofing and construction CRM workflows",
    "intro": "Connect site inspection records, estimating work and office dispatch. Keep each job traceable from inquiry through field evidence and estimate revision without turning every team member into a spreadsheet coordinator.",
    "service": "custom-software-development",
    "study": "rise-up-construction",
    "workflow": [
      {
        "title": "Intake",
        "text": "Record site details, customer contact and the requested inspection. Give a job one stable identifier."
      },
      {
        "title": "Inspect",
        "text": "Collect structured observations and permitted photos against that job. Record incomplete field work explicitly."
      },
      {
        "title": "Estimate",
        "text": "Build a revision-controlled scope and separate draft prices from the version sent to the customer."
      },
      {
        "title": "Dispatch",
        "text": "Assign responsibility, schedule the approved work and surface unresolved dependencies to the office."
      }
    ],
    "questions": [
      "Which information must a field worker collect before an estimate is possible?",
      "Does the team require offline capture or only mobile browser access?",
      "Who may approve pricing and change a sent estimate?"
    ],
    "risks": [
      [
        "Disconnected photos",
        "Attach each file to a job and observation, not an inbox subject."
      ],
      [
        "Estimate revisions",
        "Preserve the sent version and reason for subsequent changes."
      ],
      [
        "Office handoff",
        "Give incomplete inspections an explicit review state."
      ]
    ],
    "example": "Illustrative record: job R-104 includes an inspection, three roof observations and estimate revision 2. The office can distinguish a revised draft from the customer-approved document.",
    "guides": [
      "roofing-crm-requirements-inspection-to-estimate",
      "spreadsheet-to-crm-migration-checklist"
    ],
    "sources": [
      {
        "label": "OWASP authorization guidance",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      },
      {
        "label": "W3C data minimization principles",
        "url": "https://www.w3.org/TR/privacy-principles/#data-minimization"
      }
    ],
    "updatedAt": "2026-11-30",
    "published": true
  },
  {
    "slug": "property-management-erp",
    "title": "Property management ERP and lease billing",
    "intro": "Model properties, units, tenants and leases separately so billing history and maintenance requests stay understandable as occupancy changes. Build the operational ledger around the way the portfolio is managed.",
    "service": "custom-software-development",
    "study": "telal-al-bidaya",
    "workflow": [
      {
        "title": "Organise",
        "text": "Give each property and unit a stable identifier. Keep tenant contact separate from occupancy history."
      },
      {
        "title": "Lease",
        "text": "Record effective dates, rent terms, deposits and renewal status. A new tenant must not overwrite the previous lease."
      },
      {
        "title": "Bill",
        "text": "Create dated charges and allocations. Distinguish money received from a charge being due."
      },
      {
        "title": "Maintain",
        "text": "Route a request to an accountable person and record access arrangements, progress and completion."
      }
    ],
    "questions": [
      "How are partial payments, arrears and shared charges allocated?",
      "Which buildings can each manager and contractor access?",
      "What information must reconcile with the existing accounts system?"
    ],
    "risks": [
      [
        "Tenant changes",
        "Preserve lease and payment history while ending old access."
      ],
      [
        "Backdated changes",
        "Record an adjustment rather than silently rewriting issued charges."
      ],
      [
        "Maintenance access",
        "Share only the unit information required for the job."
      ]
    ],
    "example": "Illustrative ledger: a monthly charge of 500 receives allocations of 300 and 200 on different dates. The lease balance becomes zero without pretending there was one payment of 500.",
    "guides": [
      "property-erp-lease-billing-maintenance-requirements",
      "custom-crm-reporting-audit-trail-requirements"
    ],
    "sources": [
      {
        "label": "OWASP authorization guidance",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      },
      {
        "label": "W3C data minimization principles",
        "url": "https://www.w3.org/TR/privacy-principles/#data-minimization"
      }
    ],
    "updatedAt": "2026-11-30",
    "published": true
  },
  {
    "slug": "recruitment-agency-portal",
    "title": "Recruitment agency portals and placement CRM",
    "intro": "Coordinate candidate intake, employer requests and placement decisions in one permissioned workflow. Make document status and staff responsibility visible without exposing candidate records to every user.",
    "service": "web-application-development",
    "study": "al-ghawali-manpower",
    "workflow": [
      {
        "title": "Intake",
        "text": "Collect the information needed for the agency process and record the source and permitted use."
      },
      {
        "title": "Review",
        "text": "Validate required documents with clear missing, expired and accepted states."
      },
      {
        "title": "Match",
        "text": "Record employer requirements and authorised candidate shortlists without treating a suggestion as a placement."
      },
      {
        "title": "Place",
        "text": "Track staff approval, documents and follow-up responsibilities through completion."
      }
    ],
    "questions": [
      "Which documents are necessary at each stage?",
      "Can an employer see full documents or only an approved summary?",
      "Which languages require maintained content and staff support?"
    ],
    "risks": [
      [
        "Overbroad access",
        "Scope candidate records and downloads to the actual role and task."
      ],
      [
        "Expired documents",
        "Surface expiry and request a replacement without erasing history."
      ],
      [
        "Duplicate candidates",
        "Reconcile identities with staff review rather than a name-only merge."
      ]
    ],
    "example": "Illustrative access rule: an employer sees an approved candidate summary for its own request. Agency reviewers manage document validation; unrelated employer accounts cannot retrieve the files by changing an ID.",
    "guides": [
      "recruitment-portal-candidate-placement-workflow",
      "customer-portal-requirements-permissions-documents"
    ],
    "sources": [
      {
        "label": "OWASP authorization guidance",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      },
      {
        "label": "W3C data minimization principles",
        "url": "https://www.w3.org/TR/privacy-principles/#data-minimization"
      }
    ],
    "updatedAt": "2026-11-30",
    "published": true
  },
  {
    "slug": "spreadsheet-to-custom-crm",
    "title": "Move spreadsheet workflows into a custom CRM",
    "intro": "Replace a specific fragile process rather than recreating every worksheet as a screen. Establish stable records, validation and accountable handoffs, then reconcile the migration against the original data.",
    "service": "custom-software-development",
    "study": "rise-up-construction",
    "workflow": [
      {
        "title": "Inventory",
        "text": "Identify the workbooks, owners, formulas and manual decisions that actually drive daily work."
      },
      {
        "title": "Map",
        "text": "Define records and relationships; separate shared identifiers from presentation-only columns."
      },
      {
        "title": "Rehearse",
        "text": "Import a copy, flag invalid values and reconcile counts and financial totals before any cutover."
      },
      {
        "title": "Roll out",
        "text": "Choose a cutover window, training plan and rollback boundary with a named data owner."
      }
    ],
    "questions": [
      "Which sheet is authoritative when copies disagree?",
      "How will duplicates, blank identifiers and formula outputs be treated?",
      "Which tasks must still work during the cutover?"
    ],
    "risks": [
      [
        "Silent data loss",
        "Use an exception report and preserve the source row reference."
      ],
      [
        "Two live masters",
        "Define a freeze and reconciliation policy for late changes."
      ],
      [
        "Unclear ownership",
        "Assign an accountable person for each disputed record."
      ]
    ],
    "example": "Illustrative mapping: spreadsheet rows become customers, jobs and invoices joined by stable identifiers. A customer appearing on six job rows becomes one customer with six jobs, subject to a reviewed matching rule.",
    "guides": [
      "spreadsheet-to-crm-migration-checklist",
      "custom-software-vs-off-the-shelf-saas-tco-guide"
    ],
    "sources": [
      {
        "label": "OWASP authorization guidance",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      },
      {
        "label": "W3C data minimization principles",
        "url": "https://www.w3.org/TR/privacy-principles/#data-minimization"
      }
    ],
    "updatedAt": "2026-11-30",
    "published": true
  },
  {
    "slug": "bilingual-contract-signing",
    "title": "Bilingual contract review and signing workflows",
    "intro": "Make pricing terms, language versions and signing state part of one controlled process. Build for mobile review and an auditable document archive, with legal wording supplied and approved by the business.",
    "service": "custom-software-development",
    "study": "glitz-and-glamour-studio",
    "workflow": [
      {
        "title": "Version",
        "text": "Link approved language templates to the same commercial terms and version identifier."
      },
      {
        "title": "Calculate",
        "text": "Compute totals, deposits and due dates on the server from the accepted scope."
      },
      {
        "title": "Review",
        "text": "Let the signer read the relevant language, acknowledge required clauses and correct details before signing."
      },
      {
        "title": "Archive",
        "text": "Store the final document and event history with defined access, retention and correction procedures."
      }
    ],
    "questions": [
      "Who approves the legal text and translation parity?",
      "What changes invalidate an earlier signature or initials?",
      "How will customers access their completed document?"
    ],
    "risks": [
      [
        "Changed terms",
        "Create a new version and request a new approval rather than replacing signed text."
      ],
      [
        "Client-side totals",
        "Recalculate amounts using trusted server values."
      ],
      [
        "Legal claims",
        "Confirm applicable signature requirements with qualified counsel."
      ]
    ],
    "example": "Illustrative rule: changing the event date or agreed package after signature creates a revision workflow. It does not silently regenerate the original signed document with different commercial terms.",
    "guides": [
      "bilingual-contract-signing-workflow",
      "booking-platform-development-cost"
    ],
    "sources": [
      {
        "label": "OWASP authorization guidance",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      },
      {
        "label": "W3C data minimization principles",
        "url": "https://www.w3.org/TR/privacy-principles/#data-minimization"
      }
    ],
    "updatedAt": "2026-11-30",
    "published": true
  },
  {
    "slug": "customer-self-service-portal",
    "title": "Customer portals for records documents and tasks",
    "intro": "Give customers a clear place to find their own information and complete the next useful action. Scope access to actual records, keep staff controls separate and make failure states understandable.",
    "service": "web-application-development",
    "study": "glitz-and-glamour-studio",
    "workflow": [
      {
        "title": "Identify",
        "text": "Establish customer accounts and recovery rules appropriate to the sensitivity of the information."
      },
      {
        "title": "Scope",
        "text": "Authorize every record and file request against the signed-in customer."
      },
      {
        "title": "Act",
        "text": "Support the actual task: upload a document, confirm details, request a change or check progress."
      },
      {
        "title": "Support",
        "text": "Provide recoverable errors and an accountable route to staff without revealing internal notes."
      }
    ],
    "questions": [
      "Which records should customers view or change?",
      "What file types, limits and retention rules are necessary?",
      "What happens when an account is shared, closed or transferred?"
    ],
    "risks": [
      [
        "ID tampering",
        "Check record ownership server-side on every request."
      ],
      [
        "Unsafe uploads",
        "Validate type, size and permissions; keep private files outside public assets."
      ],
      [
        "Empty states",
        "Explain whether there is no data, no permission or a temporary failure."
      ]
    ],
    "example": "Illustrative access test: customer A requests customer B's document ID. Authentication succeeds but authorization fails, and the response does not expose file metadata or a storage URL.",
    "guides": [
      "customer-portal-requirements-permissions-documents",
      "customer-portal-integration-cost-phases"
    ],
    "sources": [
      {
        "label": "OWASP authorization guidance",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      },
      {
        "label": "W3C data minimization principles",
        "url": "https://www.w3.org/TR/privacy-principles/#data-minimization"
      }
    ],
    "updatedAt": "2026-11-30",
    "published": true
  },
  {
    "slug": "security-workforce-dispatch",
    "title": "Security workforce inquiry and dispatch systems",
    "intro": "Bring enterprise service inquiries, staff assignment and deployment records into an accountable operational queue. Keep the disclosed scope precise rather than implying unverified live tracking or monitoring capabilities.",
    "service": "custom-software-development",
    "study": "himalaya-security",
    "workflow": [
      {
        "title": "Capture",
        "text": "Record the customer site, requested coverage and contact responsible for the inquiry."
      },
      {
        "title": "Assess",
        "text": "Review requirements and available resources before committing an assignment."
      },
      {
        "title": "Assign",
        "text": "Record the approved staff allocation, effective dates and responsible supervisor."
      },
      {
        "title": "Review",
        "text": "Surface gaps, changes and completion notes with the permissions appropriate to the role."
      }
    ],
    "questions": [
      "Which staffing constraints must be checked before assignment?",
      "What personnel information does each client or supervisor need?",
      "Which dispatch changes require management approval?"
    ],
    "risks": [
      [
        "Conflicting allocation",
        "Check the assignment interval and resource capacity."
      ],
      [
        "Sensitive staff data",
        "Expose only the details required for the operational task."
      ],
      [
        "Scope creep",
        "Do not equate an inquiry CRM with an unbuilt payroll or live GPS system."
      ]
    ],
    "example": "Illustrative queue: an enterprise inquiry remains under review until a supervisor confirms coverage. A proposal is not shown as an active staff deployment.",
    "guides": [
      "security-workforce-dispatch-crm-workflow",
      "custom-crm-reporting-audit-trail-requirements"
    ],
    "sources": [
      {
        "label": "OWASP authorization guidance",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      },
      {
        "label": "W3C data minimization principles",
        "url": "https://www.w3.org/TR/privacy-principles/#data-minimization"
      }
    ],
    "updatedAt": "2026-11-30",
    "published": true
  },
  {
    "slug": "travel-document-workflow",
    "title": "Travel agency document intake and review",
    "intro": "Track document requests, missing items and staff review in one customer-facing workflow. Separate assistance and administrative progress from decisions made by external authorities.",
    "service": "web-application-development",
    "study": "think-on-trip",
    "workflow": [
      {
        "title": "Checklist",
        "text": "Choose the required document set for the actual agency service, with a maintained owner."
      },
      {
        "title": "Collect",
        "text": "Accept permitted files through scoped uploads and identify which requirement each file addresses."
      },
      {
        "title": "Review",
        "text": "Mark accepted, rejected or replacement-needed states with a clear reason."
      },
      {
        "title": "Follow up",
        "text": "Show the next customer action and responsible staff member without promising an external outcome."
      }
    ],
    "questions": [
      "Who maintains each checklist and confirms a document is sufficient?",
      "Which identifiers should be hidden from routine staff views?",
      "How are completed applications and retained files handled?"
    ],
    "risks": [
      [
        "Missing documents",
        "Send an exact request rather than a generic reminder to resend everything."
      ],
      [
        "Third-party decision",
        "Avoid guaranteed approval or processing-time claims."
      ],
      [
        "Document privacy",
        "Use access checks and explicit file retention procedures."
      ]
    ],
    "example": "Illustrative progress: all agency-required documents are received, but review is still pending. The portal states that fact rather than implying that an application has been approved.",
    "guides": [
      "travel-agency-document-approval-workflow",
      "customer-portal-requirements-permissions-documents"
    ],
    "sources": [
      {
        "label": "OWASP authorization guidance",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      },
      {
        "label": "W3C data minimization principles",
        "url": "https://www.w3.org/TR/privacy-principles/#data-minimization"
      }
    ],
    "updatedAt": "2026-11-30",
    "published": true
  },
  {
    "slug": "ecommerce-order-management",
    "title": "Ecommerce order and fulfilment workflows",
    "intro": "Connect customer orders to the team doing the fulfilment. Keep payment, order and shipment states distinct, with reconciliation for duplicates and delayed provider callbacks.",
    "service": "web-application-development",
    "study": "opulique-oman",
    "workflow": [
      {
        "title": "Accept",
        "text": "Create a stable order with the purchased items and relevant commercial snapshot."
      },
      {
        "title": "Reconcile",
        "text": "Match payment events to that order without equating every callback with a new purchase."
      },
      {
        "title": "Fulfil",
        "text": "Give staff an accurate queue for picking, packing, exceptions and dispatch."
      },
      {
        "title": "Report",
        "text": "Track returns, cancellations and corrections without deleting the original commercial history."
      }
    ],
    "questions": [
      "Which system owns inventory and fulfilment status?",
      "What happens when payment succeeds after stock changes?",
      "How are partial shipments, returns and refunds represented?"
    ],
    "risks": [
      [
        "Duplicate webhooks",
        "Record provider event IDs and replay safely."
      ],
      [
        "State confusion",
        "A paid order is not automatically shipped."
      ],
      [
        "Unverified claims",
        "Do not infer sales growth from a faster storefront."
      ]
    ],
    "example": "Illustrative state: an order is paid but partially fulfilled. Staff and customers see the outstanding item rather than a generic completed badge.",
    "guides": [
      "ecommerce-order-management-integration-planning",
      "saas-integration-vs-custom-replacement-example"
    ],
    "sources": [
      {
        "label": "OWASP authorization guidance",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      },
      {
        "label": "W3C data minimization principles",
        "url": "https://www.w3.org/TR/privacy-principles/#data-minimization"
      }
    ],
    "updatedAt": "2026-11-30",
    "published": true
  },
  {
    "slug": "web-mobile-shared-backend",
    "title": "One backend for web and mobile products",
    "intro": "Keep business rules and customer records consistent across a browser platform and companion app. Shared APIs reduce duplicate business logic, but each client still needs platform-specific testing and recovery behaviour.",
    "service": "mobile-app-development",
    "study": "glitz-and-glamour-studio",
    "workflow": [
      {
        "title": "Contract",
        "text": "Define versioned API requests, responses and authorization independently of screen layouts."
      },
      {
        "title": "Share",
        "text": "Keep bookings, balances and permissions authoritative on the server rather than in separate client stores."
      },
      {
        "title": "Synchronise",
        "text": "Specify stale reads, retries and offline behaviour for each task."
      },
      {
        "title": "Release",
        "text": "Plan backwards-compatible changes so an older installed app can coexist with a newer web client."
      }
    ],
    "questions": [
      "Which actions must work offline, and which require live confirmation?",
      "How long must old app versions remain supported?",
      "Where do native permissions and store requirements affect the workflow?"
    ],
    "risks": [
      [
        "Client drift",
        "Validate business commands on the server for both clients."
      ],
      [
        "Offline ambiguity",
        "Show pending versus confirmed writes and replay with stable keys."
      ],
      [
        "Framework assumptions",
        "Both React Native and Flutter can consume a shared HTTP API."
      ]
    ],
    "example": "Illustrative scenario: a mobile app shows a cached booking. A cancellation is not confirmed until the shared backend accepts it; the web client then sees the same authoritative state.",
    "guides": [
      "shared-web-mobile-backend-architecture",
      "mobile-companion-app-vs-wallet-only-launch"
    ],
    "sources": [
      {
        "label": "OWASP authorization guidance",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      },
      {
        "label": "W3C data minimization principles",
        "url": "https://www.w3.org/TR/privacy-principles/#data-minimization"
      }
    ],
    "updatedAt": "2026-11-30",
    "published": true
  }
];
export const getPublishedSolutions = () => SOLUTIONS.filter(s => s.published);
export const getSolution = (slug: string) => getPublishedSolutions().find(s => s.slug === slug);
