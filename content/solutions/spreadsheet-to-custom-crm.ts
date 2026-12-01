import type { Solution } from './index';

export const spreadsheetToCustomCrmSolution: Solution = {
  "slug": "spreadsheet-to-custom-crm",
  "title": "Move spreadsheet workflows into a custom CRM",
  "group": "workflow",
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
    "custom-software-vs-off-the-shelf-saas-tco-guide",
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
