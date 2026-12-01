import type { Solution } from './index';

export const ecommerceOrderManagementSolution: Solution = {
  "slug": "ecommerce-order-management",
  "title": "Ecommerce order and fulfilment workflows",
  "group": "industry",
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
    "custom-software-vs-off-the-shelf-saas-tco-guide",
    "web-app-vs-website-which-does-your-business-need"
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
