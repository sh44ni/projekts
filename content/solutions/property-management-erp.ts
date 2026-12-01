import type { Solution } from './index';

export const propertyManagementErpSolution: Solution = {
  "slug": "property-management-erp",
  "title": "Property management ERP and lease billing",
  "group": "industry",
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
    "how-much-does-custom-software-development-cost",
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
