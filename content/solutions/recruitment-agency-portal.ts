import type { Solution } from './index';

export const recruitmentAgencyPortalSolution: Solution = {
  slug: 'recruitment-agency-portal',
  title: 'Custom recruitment agency portal and candidate placement CRM',
  seoTitle: 'Recruitment Agency Portal | Candidate & Visa Placement',
  metaDescription:
    'Build a custom recruitment agency portal with 5-state file vetting, staged visa tracking, and scoped sponsor views—proven in Muscat. Scope yours.',
  ogTitle: 'Custom Recruitment Agency Portal & Candidate Placement CRM',
  group: 'industry',
  intro:
    'A custom recruitment agency portal links candidate intake, five-state file checks, sponsor shortlists, and visa steps in one role-locked web app. Sponsors view safe profile cards for their own job requests while your staff guard raw ID scans and own the code with zero per-seat fees.',
  visual: {
    src: '/solutions/recruitment-agency-portal.webp',
    alt: 'Architectural capability model for a recruitment agency portal with candidate vetting and sponsor shortlist boundaries',
    caption:
      'Architectural capability model illustrating five-state candidate file vetting, IDOR-locked sponsor shortlists, visa stage queues, and placement handover.',
    width: 1200,
    height: 750,
  },
  service: 'web-application-development',
  study: 'al-ghawali-manpower',
  author: 'zeeshan-khan',
  reviewedBy: 'umar-farooq',
  primaryKeyword: 'recruitment agency portal',
  secondaryKeywords: [
    'candidate placement CRM',
    'staffing agency client portal software',
    'manpower agency workflow software',
    'candidate document and visa tracking CRM',
    'custom recruitment portal development',
  ],
  searchIntent: 'commercial',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  review: 'pending-sme',
  noIndex: true,
  published: true,
  evidence: [
    {
      type: 'data',
      ref: 'content/portfolio.ts#L169-L192',
      note: 'Al Ghawali Manpower Services (alghawalimanpower.com, Muscat, Oman) shipped scope: recruitment portal, candidate placement CRM (candidate vetting, sponsor selection, document & visa CRM, placement handover), and bilingual technical SEO per .local-seo/evidence/others.md.',
    },
    {
      type: 'diagram',
      ref: 'public/diagrams/recruitment-agency-portal-workflow.svg',
      note: 'Workflow architecture mapping candidate dossier intake, 5-state document review, sponsor shortlist access boundaries, visa CRM gates, and placement handover.',
    },
    {
      type: 'data',
      ref: 'docs/merge-sources/recruitment-agency-portal.json',
      note: 'Merged operational specification separating candidate identity from employer requisitions, preserving expired file history, and enforcing server-side shortlist permissions.',
    },
  ],
  workflow: [
    {
      title: 'Intake & Vet',
      text: 'Log worker skills, languages, and source channels while checking IDs and medical clearances.',
    },
    {
      title: 'Match & Shortlist',
      text: 'Share safe summary cards on a sponsor job request without leaking raw staff files.',
    },
    {
      title: 'Clear & Process',
      text: 'Track medical, police, contract, and visa gates with clear missing-file alerts.',
    },
    {
      title: 'Handover & Check In',
      text: 'Log arrival sign-off, guarantee dates, and return history on a locked timeline.',
    },
  ],
  questions: [
    'Which candidate records are needed at intake versus after sponsor choice?',
    'What fields may a sponsor read on a shortlist card versus what stays staff-only?',
    'Which languages need full parity across forms, WhatsApp or email alerts, and staff queues?',
  ],
  risks: [
    [
      'Broad sponsor access',
      'Check user role and request ownership on the server so URL guessing never leaks files.',
    ],
    [
      'Silent file overwrites',
      'Archive old or failed scans instead of wiping past check records.',
    ],
    [
      'Blind duplicate merges',
      'Send matching phone or passport rows to human review rather than merging by name.',
    ],
  ],
  example:
    'Illustrative access rule: employer request E-12 shows three approved worker cards to that sponsor, while agency clerks hold raw passport scans and private notes.',
  guides: [
    'web-app-vs-website-which-does-your-business-need',
    'how-to-choose-a-software-development-company-checklist',
  ],
  sources: [
    {
      label: 'OWASP Authorization Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
      claim: 'Verify role and record ownership on the server for every profile view and file download.',
    },
    {
      label: 'OWASP IDOR Prevention Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html',
      claim: 'Block sequential ID enumeration across employer shortlists and private candidate attachments.',
    },
    {
      label: 'W3C Data Minimization Principles',
      url: 'https://www.w3.org/TR/privacy-principles/#data-minimization',
      claim: 'Collect and expose only the personal candidate fields needed for the current placement stage.',
    },
  ],
  body: [
    {
      type: 'p',
      text: 'Staffing and housemaid agencies lose hours when passport scans sit in chat threads and sponsor orders live in sheets. Desk clerks pitch the same worker twice by mistake. Old medical slips slip past hand checks. Through our [web application development](/services/web-application-development) team, we build owned portals that join worker dossiers, sponsor shortlists, and visa steps in one database.',
    },
    {
      type: 'h2',
      id: 'al-ghawali-manpower-scope',
      text: 'How does a recruitment agency portal run placement CRM steps in Muscat?',
    },
    {
      type: 'p',
      text: 'For **Al Ghawali Manpower Services** (**alghawalimanpower.com**) in Muscat, Oman, we built a staffing web portal and placement CRM paired with bilingual technical SEO. You can check the shipped stack in our [project portfolio compilation](/case-studies). Rather than treating housemaid and worker placements like corporate job-board clicks, the app tracks four clear stages.',
    },
    {
      type: 'ol',
      items: [
        '**Stage 01 — Candidate Vetting:** Staff log worker skills, languages, past jobs, source channel, and five-state file checks inside a clean candidate dossier.',
        '**Stage 02 — Sponsor Selection:** Families and firms browse filtered cards and request holds. A shortlist match never counts as a final placement until staff sign off.',
        '**Stage 03 — Document & Visa CRM:** Clerks track passport dates, medical checks, police clearances, sponsor contracts, and visa stage gates in one queue.',
        '**Stage 04 — Placement Handover:** Staff log arrival sign-off, sponsor handover dates, guarantee check-ins, and roster re-open rules if a worker is replaced.',
      ],
    },
    {
      type: 'p',
      text: 'Bilingual search pages help families and firms in Muscat find open staffing groups fast without heavy scripts. Disclosure note: client logo release, full language list, private portal screenshots, and search or placement counts for Al Ghawali wait on written owner sign-off.',
    },
    {
      type: 'image',
      src: '/diagrams/recruitment-agency-portal-workflow.svg',
      alt: 'Recruitment agency portal workflow from candidate dossier vetting to sponsor shortlist and visa handover',
      caption:
        'Recruitment agency portal flow: candidate dossier intake, 5-state file lifecycle, OWASP IDOR shortlist guard, and handover.',
      width: 1200,
      height: 675,
    },
    {
      type: 'h2',
      id: 'candidate-requisition-data-model',
      text: 'Why keep candidates and employer job requests in separate tables?',
    },
    {
      type: 'p',
      text: 'Spreadsheets break because they put one sponsor name cell right on the worker row. In real agency life, one candidate may interview for three families over two years. Another worker may return to the open roster after a two-year term ends. Typing over a single sponsor cell wipes out that whole work trail.',
    },
    {
      type: 'p',
      text: 'A clean database keeps **Candidates**, **Job Requests** (requisitions), **Shortlists**, and **Placements** as separate linked tables. One worker can join many shortlists over time, yet database locks stop two clerks from booking that same person into two live placements at once. Duplicate checks flag matching passport IDs or phone numbers for staff review instead of blindly merging two people who share a name.',
    },
    {
      type: 'h2',
      id: 'staged-document-vetting-visa-crm',
      text: 'How do five file states stop missing-paper delays?',
    },
    {
      type: 'p',
      text: 'An uploaded scan is not a cleared file. Workers and partner agents often send cropped ID pages, old medical slips, or dark phone photos. If your portal marks a slot green the second a file lands, visa clerks spot the flaw weeks later when filing.',
    },
    {
      type: 'p',
      text: 'We track every required file across five plain states: **Requested**, **Received**, **Accepted**, **Expired**, and **Replacement Needed**. Uploading a scan sets the slot to **Received** and puts it in a staff review queue. If a medical report is blurry, the clerk marks only that one slot **Replacement Needed** with a short note. The worker or partner agent gets an exact alert for that single item instead of re-sending accepted files.',
    },
    {
      type: 'p',
      text: 'When a passport or medical check passes its end date, a daily job flips that file to **Expired** while keeping the old scan in an archive list. Managers can always see what was valid on the day a contract was signed. Early intake forms also follow [W3C data minimization rules](https://www.w3.org/TR/privacy-principles/#data-minimization), asking only for fields needed at that step.',
    },
    {
      type: 'h2',
      id: 'sponsor-shortlist-permissions',
      text: 'How do sponsor shortlist locks block rogue file downloads?',
    },
    {
      type: 'p',
      text: 'Staffing portals hold high-risk private files: passport scans, home addresses, health checks, family phones, and wage terms. Sending full files to every browsing sponsor invites privacy leaks and fee bypass. Hiding a button in browser code does not protect anything.',
    },
    {
      type: 'p',
      text: 'Built on the same server rules as our [customer self-service portals](/solutions/customer-self-service-portal), every route checks user role and request ownership per the [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) and [OWASP IDOR Prevention Guide](https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html). Raw files sit in private cloud buckets behind short-lived signed links.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Illustrative shortlist access rule: Employer Request E-12',
      text: 'Illustrative example: Sponsor S-08 opens employer request E-12 and views three approved summary cards showing first name, age band, skills, languages, and work years. Agency reviewers hold full passport scans and private interview notes. If Sponsor S-08 changes a candidate ID or request code in the URL bar, the server returns HTTP 403 and logs the blocked call.',
    },
    {
      type: 'table',
      caption: 'Role access rules inside a custom recruitment agency portal.',
      columns: ['Portal role', 'Allowed view', 'Blocked by server API'],
      rows: [
        [
          'Candidate or partner agent',
          'Own intake form, file states, and retake prompts.',
          'Other candidates, sponsor names, and agency fee notes.',
        ],
        [
          'Employer or family sponsor',
          'Approved summary cards on own request (Illustrative Req E-12).',
          'Raw passport scans, private phones, and other shortlists.',
        ],
        [
          'Agency file reviewer',
          'Assigned vetting queue, expiry alerts, and visa gates.',
          'Full database CSV export and fee settings.',
        ],
        [
          'Operations manager',
          'Full placement log, audit trail, guarantee dates, and roles.',
          'Silent hard deletes of past placements or fee rows.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'custom-portal-vs-ats-saas',
      text: 'Custom recruitment agency portal vs per-seat ATS SaaS',
    },
    {
      type: 'p',
      text: 'Corporate ATS tools like Bullhorn, Vincere, Recruit CRM, and Zoho Recruit fit white-collar search firms that live on LinkedIn plugins and cold email drips. They rarely fit domestic staffing, Gulf sponsor visa queues, or partner-agent quotas without clumsy hacks and steep seat bills. Test your own team size in our [custom software TCO calculator](/tools/custom-software-tco-calculator).',
    },
    {
      type: 'table',
      caption: 'Comparing per-seat ATS SaaS against an owned recruitment agency portal.',
      columns: ['Choice factor', 'Per-seat ATS SaaS', 'Custom recruitment agency portal'],
      rows: [
        [
          'User fees',
          'Monthly charge per recruiter, clerk, and portal add-on.',
          'Zero per-seat fees; add clerks and partner agents free.',
        ],
        [
          'Visa & health checks',
          'Built for resumes; weak on file expiry and visa stages.',
          'Built-in 5-state health, police, contract, and visa gates.',
        ],
        [
          'Sponsor privacy',
          'Broad client portals that often expose full CVs.',
          'Safe summary cards with strict server IDOR locks.',
        ],
        [
          'Bilingual UX & SEO',
          'English-only widgets on separate subdomains.',
          'Full RTL and LTR forms, alerts, and search pages.',
        ],
        [
          'Code ownership',
          'Vendor lock-in with capped API exports.',
          '100% owned code, SQL database, and private file bucket.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'bilingual-rollout-migration-pricing',
      text: 'How do bilingual workflows, data imports, and rollout phases work?',
    },
    {
      type: 'p',
      text: 'Translating a home page does not make your portal bilingual. When sponsors read Arabic while overseas partner clerks upload files in English, every form label, error tip, status tag, and WhatsApp or email alert must match in both languages. If sponsor agreements also need dual-language e-signing, we pair your build with our [bilingual contract signing workflow](/solutions/bilingual-contract-signing).',
    },
    {
      type: 'ol',
      items: [
        '**Phase 1 — Dossier, Vetting & Sheet Import:** Launch the SQL schema, 5-state file review queue, and dry-run imports from old sheets (see [custom CRM development](/services/custom-software-development)).',
        '**Phase 2 — Sponsor Portal & Shortlists:** Ship public roster filters, safe shortlist links, hold requests, and two-account security tests.',
        '**Phase 3 — Visa Gates, Handover & Search:** Add expiry alerts, guarantee check-in logs, and [technical search engine optimization](/services/search-engine-optimization) for local hiring terms.',
      ],
    },
    {
      type: 'p',
      text: 'Every project runs on [fixed project quotes](/pricing) with clear milestone tests and full code handover. Before you scope, read [web app vs website architecture](/blog/web-app-vs-website-which-does-your-business-need) and our [15-point software company checklist](/blog/how-to-choose-a-software-development-company-checklist).',
    },
    {
      type: 'cta',
      title: 'Scope your recruitment portal and placement CRM',
      text: 'Send us your worker file checklist, sponsor stages, and current sheet. We will map a clean Phase 1 build under a written fixed quote.',
      ctaLabel: 'Request a recruitment portal quote',
      href: '/contact?service=web-application-development',
    },
  ],
  faqs: [
    {
      question: 'How long does it take to build a custom recruitment agency portal?',
      answer:
        'Phase 1—covering candidate dossiers, five-state file checks, sponsor shortlists, and staff roles—usually ships in 6 to 10 weeks. Adding dual-language contracts, partner-agent logins, and visa stage alerts takes 10 to 14 weeks in total.',
    },
    {
      question: 'Can sponsors browse workers online without seeing private passport scans?',
      answer:
        'Yes. Public pages and private sponsor shortlists show only safe summary fields like skills, spoken languages, work years, and age band. Raw ID scans, phone numbers, and staff notes stay locked behind staff-only API checks.',
    },
    {
      question: 'How do overseas partner agencies submit worker profiles into the system?',
      answer:
        'Each partner agency gets a scoped login tied strictly to the workers it submits. Partner clerks can upload requested scans and fix flagged items, but they cannot view other agencies or read sponsor fee terms.',
    },
    {
      question: 'What happens if a placement ends during the sponsor guarantee window?',
      answer:
        'Placements sit in their own table separate from worker and request rows. Staff log the return reason, check replacement or credit rules under the guarantee window, and either re-open the worker for new vetting or close the record with full history kept.',
    },
    {
      question: 'Can you move our current Excel trackers and WhatsApp scan folders over?',
      answer:
        'Yes. We map your sheets, flag duplicate passport or phone rows in a test run, attach existing PDF and photo folders to worker IDs, and check totals with your clerks before launch.',
    },
    {
      question: 'Do we pay monthly per-recruiter or per-placement fees after launch?',
      answer:
        'No. You own 100% of the code and database with zero per-seat or per-placement fees. Your only ongoing costs are cloud hosting, private file storage, message sends, and optional monthly care.',
    },
  ],
};
