import type { Solution } from './index';

export const crmLeadQualificationAutomationSolution: Solution = {
  "slug": "crm-lead-qualification-automation",
  "title": "CRM lead qualification and routing automation",
  "group": "workflow",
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
    "ai-workflow-automation-human-in-the-loop-guardrails",
    "ai-chatbot-for-bookings-lead-qualification-build-vs-buy"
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
};
