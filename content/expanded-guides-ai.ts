import { buildGuide, type GuideBrief } from './guide-builder';
const briefs: GuideBrief[] = [
  {
    "slug": "booking-chatbot-human-takeover-workflow",
    "title": "Design a booking chatbot staff takeover workflow",
    "answer": "Human takeover must change who is allowed to act, not merely hide the assistant reply. Store the thread owner on the server and recheck it before a queued tool command commits. Staff should receive the conversation, pending action and relevant booking state in the same handoff.",
    "service": "ai-automation",
    "solution": "ai-appointment-booking",
    "sections": [
      {
        "heading": "Make ownership an explicit state",
        "paragraphs": [
          "Define automated, waiting-for-staff and staff-owned states with a clear transition rule. A visitor asking for help can request a handoff, but only the server decides which component may execute an action. A model-generated field saying that takeover is disabled is not authority to resume automation.",
          "The staff view should show what the visitor asked, which facts were confirmed and whether any command is pending. Do not force customers to repeat a booking request in a separate inbox. Separate internal staff notes from messages that may be shown or returned to the model."
        ]
      },
      {
        "heading": "Handle the race between proposal and commitment",
        "paragraphs": [
          "Takeover can occur after a model proposes a reservation but before the backend executes it. Check thread ownership again at the mutation boundary and cancel or route the stale proposal for staff review. Otherwise a muted assistant can still change the calendar behind the visible conversation.",
          "Returning control to automation needs an explicit policy. Record the operator, time and context summary, and clarify whether pending commands have been cancelled or completed. Do not replay old proposals automatically merely because the staff panel closes."
        ]
      }
    ],
    "example": {
      "title": "Staff take over while a write is queued",
      "text": "A fictional customer requests a group appointment. The assistant proposes a booking command. Before execution, a staff member claims the thread. The server rejects the stale automated write, preserves the proposal and lets staff decide the next step.",
      "columns": [
        "Moment",
        "Thread owner",
        "Allowed action"
      ],
      "rows": [
        [
          "Availability read",
          "Assistant",
          "Read permitted calendar data"
        ],
        [
          "Staff claims conversation",
          "Staff",
          "Block new automated mutations"
        ],
        [
          "Old command arrives",
          "Staff",
          "Reject or queue for explicit review"
        ]
      ]
    },
    "checks": [
      "Trigger takeover between tool proposal and execution.",
      "Confirm staff ownership blocks writes as well as generated messages.",
      "Verify resume does not replay cancelled commands or expose staff notes."
    ],
    "sources": [
      {
        "label": "OWASP AI agent security",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html"
      },
      {
        "label": "OWASP transaction authorization",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html"
      }
    ]
  },
  {
    "slug": "ai-appointment-booking-calendar-integrations",
    "title": "AI appointment booking and calendar failure handling",
    "answer": "Use live calendar reads to propose availability, then validate and commit the selected appointment on the server. A model should not infer a free slot from old conversation text. Handle stale availability, duplicate commands and ambiguous provider timeouts explicitly.",
    "service": "ai-automation",
    "solution": "ai-appointment-booking",
    "sections": [
      {
        "heading": "A free slot is an observation, not a reservation",
        "paragraphs": [
          "A calendar read describes availability at a particular moment. Another customer can consume the same capacity before the visitor confirms. Separate the proposal from a hold or committed booking, and revalidate resources, duration, timezone and customer permissions at commitment.",
          "Bind confirmation to the exact service, date, time, resource and relevant commercial terms. If those parameters change, ask for confirmation again rather than interpreting an earlier yes as permission for a different appointment. Keep the application authorization outside the model."
        ]
      },
      {
        "heading": "Retry uncertain results without duplicating a booking",
        "paragraphs": [
          "A timeout can occur after the provider has accepted the booking but before your server receives its response. Blindly issuing a second create call risks duplication. Use a stable request identity and a lookup or reconciliation path that can establish whether the first operation succeeded.",
          "When a provider offers no suitable idempotency or lookup capability, define the limitation and staff recovery process. Explain that the booking is pending confirmation rather than showing a false success. Record diagnostic metadata without leaking access tokens or unnecessary customer details."
        ]
      }
    ],
    "example": {
      "title": "The provider times out after accepting a reservation",
      "text": "Command B-71 is sent once and the connection times out. The backend stores an uncertain state. A retry checks B-71, finds the existing reservation and returns that result instead of creating another booking.",
      "columns": [
        "Failure",
        "Unsafe response",
        "Controlled response"
      ],
      "rows": [
        [
          "Slot no longer free",
          "Invent a replacement time",
          "Return alternatives for confirmation"
        ],
        [
          "Create times out",
          "Send a fresh create command",
          "Reconcile stable request identity"
        ],
        [
          "Staff take over",
          "Finish old automated write",
          "Recheck thread ownership"
        ]
      ]
    },
    "checks": [
      "Simulate stale availability and an accepted-but-timed-out write.",
      "Confirm timezone and daylight-saving handling for the target market.",
      "Test duplicate and unauthorized commands against actual stored state."
    ],
    "sources": [
      {
        "label": "OWASP transaction authorization",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html"
      },
      {
        "label": "OWASP AI agent security",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html"
      }
    ]
  },
  {
    "slug": "ai-lead-qualification-rules-staff-review",
    "title": "AI lead qualification rules with staff review",
    "answer": "Use AI to extract and summarise a prospect request, then apply explicit business rules for assignment and follow-up. Keep uncertainty visible. A plausible summary is not evidence that a budget, deadline or buying authority was actually supplied.",
    "service": "ai-automation",
    "solution": "crm-lead-qualification-automation",
    "sections": [
      {
        "heading": "Separate observed information from a suggestion",
        "paragraphs": [
          "Store the original brief alongside extracted fields. For each important field, distinguish supplied, inferred and unknown. A customer asking about cost has not necessarily disclosed a budget. A model should not fill an empty phone number or turn an exploratory question into purchase intent.",
          "Define which rules can run deterministically: supported service, stated region, existing customer identity and an assigned owner. Send conflicting or missing information to a review queue. Avoid a hidden numerical score that staff cannot explain or correct."
        ]
      },
      {
        "heading": "Qualification should help an accountable person act",
        "paragraphs": [
          "A useful record says what is known, what is missing and the next permitted action. Staff can accept or amend a proposed service classification while preserving the original inquiry. Keep the reason for reassignment so two teams do not send incompatible follow-ups.",
          "Messaging requires actual business authority and the applicable preference policy; an extraction pipeline is not permission to send automatic sales messages. Scope model context to the information needed for the current task and prevent unrelated CRM records from entering the prompt."
        ]
      }
    ],
    "example": {
      "title": "A mixed software and loyalty inquiry",
      "text": "A fictional prospect asks for customer booking and Wallet rewards, with no budget supplied. The extractor proposes two interests and marks budget unknown. Rules assign one owner and create a request for clarification instead of two independent deals.",
      "columns": [
        "Field",
        "Evidence",
        "Action"
      ],
      "rows": [
        [
          "Service interests",
          "Two tasks in submitted brief",
          "Preserve both under one inquiry"
        ],
        [
          "Budget",
          "Not supplied",
          "Leave unknown"
        ],
        [
          "Owner",
          "Routing policy",
          "Assign once and record reason"
        ]
      ]
    },
    "checks": [
      "Inspect summaries against the original text for unsupported details.",
      "Replay the inquiry and verify the deduplication rule.",
      "Check that staff can amend classification without deleting provenance."
    ],
    "sources": [
      {
        "label": "OWASP AI agent security",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html"
      },
      {
        "label": "W3C data minimization",
        "url": "https://www.w3.org/TR/privacy-principles/#data-minimization"
      },
      {
        "label": "OWASP authorization",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      }
    ]
  },
  {
    "slug": "booking-chatbot-privacy-retention-design",
    "title": "Booking chatbot privacy and retention design",
    "answer": "Map what the booking assistant receives, where it is stored and why each field is needed. Send the model only the context required for the task, keep secrets out of logs, and define actual retention and deletion procedures instead of claiming that all chat data is anonymous.",
    "service": "ai-automation",
    "solution": "ai-appointment-booking",
    "sections": [
      {
        "heading": "Separate operational records from model context and telemetry",
        "paragraphs": [
          "A booking may need contact information and a selected service. It generally does not need unrelated identity documents or an entire CRM history. An operational database, a model request, application logs and analytics events are different data flows; each requires a clear purpose and access boundary.",
          "Document whether messages, uploaded images, tool results and identifiers reach an external processor. Restrict the model response and tool output to the minimum necessary fields. Avoid putting session tokens, private file URLs or raw customer documents in routine analytics events."
        ]
      },
      {
        "heading": "Write a retention policy the system can support",
        "paragraphs": [
          "Choose a business owner for retention and access requests. Record how long each data category is needed and how deletion or correction reaches copies, attachments and relevant backups. If deletion is manual, describe the actual process rather than implying an automatic expiry exists.",
          "A browser identifier in localStorage can still relate visits to an individual even when no third-party advertising cookie is present. Describe first-party measurement accurately and keep legal claims qualified to the actual operation and jurisdiction. Engineering minimisation is not proof of regulatory compliance."
        ]
      }
    ],
    "example": {
      "title": "A minimal booking data-flow inventory",
      "text": "This illustrative inventory separates a contact record, the assistant context and an engagement event. It intentionally leaves retention periods to the business rather than inventing a universal policy.",
      "columns": [
        "Data flow",
        "Purpose",
        "Boundary"
      ],
      "rows": [
        [
          "Lead contact and brief",
          "Reply and scope the request",
          "Authorised CRM access"
        ],
        [
          "Selected conversation/tool context",
          "Answer the current task",
          "Minimum necessary processor request"
        ],
        [
          "Tool-use event",
          "Aggregate product engagement",
          "No calculator amounts or raw messages"
        ]
      ]
    },
    "checks": [
      "Search test logs for tokens and sensitive markers.",
      "Verify only required fields enter model/tool requests.",
      "Document the actual retention owner and deletion path before publishing a policy."
    ],
    "sources": [
      {
        "label": "W3C data minimization",
        "url": "https://www.w3.org/TR/privacy-principles/#data-minimization"
      },
      {
        "label": "OWASP logging guidance",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"
      }
    ]
  }
];
export const aiGuides = briefs.map(buildGuide);
