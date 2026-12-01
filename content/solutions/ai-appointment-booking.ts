import type { Solution } from './index';

export const aiAppointmentBookingSolution: Solution = {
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
};
