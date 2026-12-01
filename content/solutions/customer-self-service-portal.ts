import type { Solution } from './index';

export const customerSelfServicePortalSolution: Solution = {
  "slug": "customer-self-service-portal",
  "title": "Customer portals for records documents and tasks",
  "group": "workflow",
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
    "web-app-vs-website-which-does-your-business-need",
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
};
