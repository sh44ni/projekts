import type { Solution } from './index';

export const salonLoyaltySoftwareSolution: Solution = {
  "slug": "salon-loyalty-software",
  "title": "Salon loyalty software with Wallet cards",
  "group": "industry",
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
    "apple-wallet-vs-google-wallet-loyalty-implementation"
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
