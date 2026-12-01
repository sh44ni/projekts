import type { Solution } from './index';

export const roofingConstructionCrmSolution: Solution = {
  "slug": "roofing-construction-crm",
  "title": "Roofing and construction CRM workflows",
  "group": "industry",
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
