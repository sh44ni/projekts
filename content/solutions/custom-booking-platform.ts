import type { Solution } from './index';

export const customBookingPlatformSolution: Solution = {
  "slug": "custom-booking-platform",
  "title": "Custom booking platforms for real operating rules",
  "group": "workflow",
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
    "ai-chatbot-for-bookings-lead-qualification-build-vs-buy",
    "how-much-does-custom-software-development-cost"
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
