import type { Solution } from './index';

export const recruitmentAgencyPortalSolution: Solution = {
  "slug": "recruitment-agency-portal",
  "title": "Recruitment agency portals and placement CRM",
  "group": "industry",
  "intro": "Coordinate candidate intake, employer requests and placement decisions in one permissioned workflow. Make document status and staff responsibility visible without exposing candidate records to every user.",
  "service": "web-application-development",
  "study": "al-ghawali-manpower",
  "workflow": [
    {
      "title": "Intake",
      "text": "Collect the information needed for the agency process and record the source and permitted use."
    },
    {
      "title": "Review",
      "text": "Validate required documents with clear missing, expired and accepted states."
    },
    {
      "title": "Match",
      "text": "Record employer requirements and authorised candidate shortlists without treating a suggestion as a placement."
    },
    {
      "title": "Place",
      "text": "Track staff approval, documents and follow-up responsibilities through completion."
    }
  ],
  "questions": [
    "Which documents are necessary at each stage?",
    "Can an employer see full documents or only an approved summary?",
    "Which languages require maintained content and staff support?"
  ],
  "risks": [
    [
      "Overbroad access",
      "Scope candidate records and downloads to the actual role and task."
    ],
    [
      "Expired documents",
      "Surface expiry and request a replacement without erasing history."
    ],
    [
      "Duplicate candidates",
      "Reconcile identities with staff review rather than a name-only merge."
    ]
  ],
  "example": "Illustrative access rule: an employer sees an approved candidate summary for its own request. Agency reviewers manage document validation; unrelated employer accounts cannot retrieve the files by changing an ID.",
  "guides": [
    "web-app-vs-website-which-does-your-business-need",
    "how-to-choose-a-software-development-company-checklist"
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
