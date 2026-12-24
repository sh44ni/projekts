import type { Solution } from './index';

export const travelDocumentWorkflowSolution: Solution = {
  slug: 'travel-document-workflow',
  title: 'Custom travel document workflow and visa intake portal',
  seoTitle: 'Travel Document Workflow Software | Visa & Status CRM',
  metaDescription:
    'Deploy a custom travel document workflow and visa portal with 4-state slot checks, passport uploads, and embassy stage tracking. Get a fixed quote.',
  ogTitle: 'Custom Travel Document Workflow & Visa Intake Portal',
  group: 'industry',
  intro:
    'A custom travel document workflow gives visa and tour desks one mobile web portal to collect passports, check scan quality, and track embassy stages. Each file slot moves from requested to received, replacement-needed, or accepted so guests fix only bad scans while agency steps stay distinct from consulate decisions.',
  visual: {
    src: '/solutions/travel-document-workflow.webp',
    alt: 'Architectural capability model for a travel document workflow with four-state passport and visa slot checks',
    caption:
      'Architectural capability model illustrating versioned visa checklists, four-state scan review, private bucket storage, and external mission status boundaries.',
    width: 1200,
    height: 750,
  },
  service: 'web-application-development',
  study: 'think-on-trip',
  author: 'zeeshan-khan',
  reviewedBy: 'christian-lavalle',
  primaryKeyword: 'travel document workflow',
  secondaryKeywords: [
    'travel agency visa portal software',
    'visa document intake and review CRM',
    'embassy stage tracking portal',
    'passport checklist upload workflow',
    'custom visa assistance web application',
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
      ref: 'content/portfolio.ts#L217-L240',
      note: 'Think On Trip (thinkontrip.com, Sultanate of Oman) shipped scope: travel booking and multi-entry visa portal managing tourist and family visit visa documents, embassy stage CRM, and destination SEO per .local-seo/evidence/others.md.',
    },
    {
      type: 'diagram',
      ref: 'public/diagrams/travel-document-workflow-workflow.svg',
      note: 'Architecture diagram mapping package/visa checklist selection, 4-state passport upload review, embassy stage CRM, and the external authority compliance boundary.',
    },
    {
      type: 'data',
      ref: 'docs/merge-sources/travel-document-workflow.json',
      note: 'Merged specification for versioned service checklists, slot-level replacement requests, cross-customer access locks, and qualified external status wording.',
    },
  ],
  workflow: [
    {
      title: 'Pick Checklist',
      text: 'Load a versioned country and visa-type pack with clear photo and passport rules.',
    },
    {
      title: 'Upload by Slot',
      text: 'Collect bio-pages, portraits, and bank proofs into private slots with file checks.',
    },
    {
      title: 'Review & Fix',
      text: 'Accept clean scans or flag one bad slot for retake without resetting good files.',
    },
    {
      title: 'Track & Purge',
      text: 'Log embassy filing, show whose turn is next, and purge raw scans after travel.',
    },
  ],
  questions: [
    'Who updates checklist templates when a mission changes photo or bank-statement rules?',
    'Which staff roles need full passport numbers versus masked status cards?',
    'How many days after visa issue or trip end should raw ID scans be purged?',
  ],
  risks: [
    [
      'Bulk resend fatigue',
      'Flag the one blurry or expired scan instead of asking families to resend every file.',
    ],
    [
      'False visa promises',
      'Word status tags plainly so guests never confuse staff review with embassy grants.',
    ],
    [
      'Exposed ID scans',
      'Store passport files in private buckets with signed links and timed purge jobs.',
    ],
  ],
  example:
    'Illustrative Case V-204: three checklist scans pass review and lock as accepted, while one blurry portrait flips to replacement-needed with a short retake tip.',
  guides: [
    'web-app-vs-website-which-does-your-business-need',
    'ai-workflow-automation-human-in-the-loop-guardrails',
  ],
  sources: [
    {
      label: 'NIST SP 800-63A — Enrollment and Identity Proofing',
      url: 'https://pages.nist.gov/800-63-3/sp800-63a.html',
      claim: 'Validate government-issued identity document bio-page fields, expiry horizons, and portrait clarity during enrollment.',
    },
    {
      label: 'OWASP File Upload Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html',
      claim: 'Enforce MIME and byte-size checks, random storage keys, and private non-webroot object storage for traveler uploads.',
    },
    {
      label: 'W3C Data Minimization Principles',
      url: 'https://www.w3.org/TR/privacy-principles/#data-minimization',
      claim: 'Mask sensitive identity fields from routine staff views and enforce post-case file retention limits.',
    },
  ],
  body: [
    {
      type: 'p',
      text: 'Visa desks bog down when families send passport pics, hotel holds, and bank slips across six WhatsApp chats. Clerks spend hours naming files and fielding status calls. One cropped scan caught late can miss an embassy slot. In our [web application development](/services/web-application-development) work, we replace chat chaos with clean visa intake portals and stage CRMs.',
    },
    {
      type: 'h2',
      id: 'think-on-trip-oman-portal',
      text: 'How does Think On Trip run a travel document workflow in Oman?',
    },
    {
      type: 'p',
      text: 'For **Think On Trip** (**thinkontrip.com**) in the Sultanate of Oman, we built a travel booking and multi-entry visa web portal paired with destination SEO. You can review the shipped stack in our [project portfolio compilation](/case-studies). Rather than mixing tourist trips and family visit files inside chat threads, the app guides every case through four clear steps.',
    },
    {
      type: 'ol',
      items: [
        '**Step 01 — Package & Visa Select:** Guests pick a tourist trip or multi-entry family visit pack, loading the exact versioned checklist for that route.',
        '**Step 02 — Passport & File Intake:** Travelers upload passport bio-pages, portraits, and bank proofs from their phones into named checklist slots.',
        '**Step 03 — Embassy Stage CRM:** Visa clerks check each file, send single-slot retake prompts, and log when the pack is filed with the external mission.',
        '**Step 04 — Issued & Tracked:** Staff record mission outcomes, track multi-entry expiry dates, and run scheduled raw-file purge rules.',
      ],
    },
    {
      type: 'p',
      text: 'Destination and visa search pages bring high-intent traffic in Oman straight into step one. Disclosure note: exact automation rules, brand logo release, private portal screenshots, and search or case counts for Think On Trip wait on written owner sign-off.',
    },
    {
      type: 'image',
      src: '/diagrams/travel-document-workflow-workflow.svg',
      alt: 'Travel document workflow diagram from visa checklist selection and passport upload to embassy CRM',
      caption:
        'Travel document workflow flow: versioned checklists, 4-state slot review, embassy stage CRM, and external mission boundary.',
      width: 1200,
      height: 675,
    },
    {
      type: 'h2',
      id: 'received-vs-accepted-states',
      text: 'Why does received never mean accepted in a travel document workflow?',
    },
    {
      type: 'p',
      text: 'Basic upload forms fail because they mark every uploaded file complete. A guest can upload a photo with glare, a bank letter without a stamp, or a passport with four months left when the mission demands six. If the screen shows a green check right away, the traveler stops watching their phone while the scan is still bad.',
    },
    {
      type: 'p',
      text: 'Each checklist slot needs four plain states: **Requested**, **Received**, **Replacement Needed**, and **Accepted**. Uploading a scan moves that slot to **Received** and adds it to the clerk queue. Only a reviewer can mark it **Accepted** after checking image clarity and six-month bio-page rules aligned with [NIST SP 800-63A identity proofing rules](https://pages.nist.gov/800-63-3/sp800-63a.html).',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Illustrative Case V-204: fixing one blurry photo in a family pack',
      text: 'Illustrative example: Family case V-204 has four slots. The passport bio-page, flight hold, and host letter pass check and lock as Accepted. The portrait photo has shadow glare, so the clerk marks only that slot Replacement Needed with a short retake tip. The guest taps the link and swaps just that photo while the three good files stay locked.',
    },
    {
      type: 'table',
      caption: 'Four-state slot rules and next actors inside a visa intake portal.',
      columns: ['Slot state', 'Plain meaning', 'Who acts next'],
      rows: [
        [
          'Requested',
          'Checklist slot is open and waiting for a file.',
          'Traveler or family lead.',
        ],
        [
          'Received',
          'File passed upload checks and waits for staff review.',
          'Agency file reviewer.',
        ],
        [
          'Replacement Needed',
          'Clerk logged a clear issue (glare, expiry, wrong date).',
          'Traveler (replaces that one slot only).',
        ],
        [
          'Accepted',
          'Scan meets agency filing rules and locks against edits.',
          'Visa clerk (moves pack to embassy filing).',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'versioned-checklists-family-packs',
      text: 'How do versioned checklists and family group packs stay clean?',
    },
    {
      type: 'p',
      text: 'Embassies change visa rules without notice. If an admin edits a live checklist in place, half-done cases suddenly show missing slots that did not exist when the guest booked. We version every checklist under a named rule owner. Open cases finish on their pinned version unless a lead clerk updates an active file with a logged note.',
    },
    {
      type: 'p',
      text: 'Family and group trips also need shared versus per-person slots. One hotel voucher or host letter can cover four family members at once, while each guest still gets their own passport bio-page and photo slots. When visa packs pair with tour dates and deposits, we link directly to our [custom booking platform](/solutions/custom-booking-platform) patterns.',
    },
    {
      type: 'h2',
      id: 'agency-vs-embassy-boundary',
      text: 'How do you keep agency prep separate from embassy decisions?',
    },
    {
      type: 'p',
      text: 'Keep agency prep separate from embassy decisions by labeling every case with the active owner: Traveler, Agency Reviewer, or External Mission. Foreign missions and border offices control every visa grant, refusal, and wait time. Portal badges must show Filed with External Mission rather than implying guaranteed approval dates.',
    },
    {
      type: 'p',
      text: 'Your status screen must show whose turn is active: **Traveler**, **Agency Reviewer**, or **External Mission**. Once your clerks check the pack and submit it, the badge reads **Filed with External Mission — Awaiting Decision**, never **Approved**. If you add optional passport OCR helpers, we enforce human review using our [AI workflow automation](/services/ai-automation) guardrails.',
    },
    {
      type: 'h2',
      id: 'passport-file-security-retention',
      text: 'How do private buckets and purge rules protect passport scans?',
    },
    {
      type: 'p',
      text: 'Passport scans and bank slips are prime targets for data theft. Following the [OWASP File Upload Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html), uploads never land in a public web folder. The server checks MIME types and byte caps, renames files to random UUID keys, and writes them to private encrypted S3 buckets.',
    },
    {
      type: 'p',
      text: 'Access follows [W3C data minimization rules](https://www.w3.org/TR/privacy-principles/#data-minimization) and the object locks in our [customer self-service portals](/solutions/customer-self-service-portal). Front-desk tour reps see masked passport IDs (last four digits) and stage tags, while only cleared visa clerks open short-lived signed download links. Timed jobs purge raw ID files after your set post-trip window while keeping invoice rows.',
    },
    {
      type: 'h2',
      id: 'custom-visa-portal-vs-saas',
      text: 'Custom travel document workflow vs per-case visa SaaS',
    },
    {
      type: 'p',
      text: 'Off-the-shelf visa SaaS tools bill per case or per agent seat and lock you into rigid country forms. Busy agencies filing Gulf, Schengen, UK, or regional visit packs soon pay more in per-case tolls than an owned portal costs to build. Run your monthly case count in our [custom software TCO calculator](/tools/custom-software-tco-calculator).',
    },
    {
      type: 'table',
      caption: 'Comparing per-case visa SaaS tools against an owned travel document workflow.',
      columns: ['Choice factor', 'Per-case visa SaaS', 'Custom travel document workflow'],
      rows: [
        [
          'Fee model',
          'Per-case fee or monthly per-agent seat charge.',
          'Zero per-case fees; handle unlimited tourist and family packs.',
        ],
        [
          'Checklist rules',
          'Vendor-locked templates with slow updates.',
          'Owned, versioned packs with shared family-group slots.',
        ],
        [
          'Scan review',
          'Simple upload boxes that cause full-pack resends.',
          '4-state slot checks with single-item retake links.',
        ],
        [
          'Search funnel',
          'External widget subdomain with weak SEO value.',
          'Destination and visa pages right on your main domain.',
        ],
        [
          'Storage & purge',
          'Vendor cloud with fixed retention terms.',
          'Your own private bucket and custom post-trip purge timer.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'rollout-phases-seo-pricing',
      text: 'How do rollout phases, destination SEO, and fixed quotes work?',
    },
    {
      type: 'p',
      text: 'Shipping a visa portal in three clear phases cuts WhatsApp chaos without slowing daily bookings. Phase 1 locks down upload slots and file checks, while Phase 2 adds family packs and alerts. Phase 3 layers in search pages and optional OCR—all scoped on written fixed quotes.',
    },
    {
      type: 'ol',
      items: [
        '**Phase 1 — Checklists, Slot Uploads & Clerk Queue:** Launch versioned visa packs, phone uploads, private S3 storage, and the 4-state review board.',
        '**Phase 2 — Family Packs, Alerts & Embassy CRM:** Add shared family slots, exact single-item WhatsApp or email alerts, and mission filing logs.',
        '**Phase 3 — Destination SEO & OCR Pre-Fill:** Pair indexable visa route pages via [search engine optimization](/services/search-engine-optimization) with optional staff-checked passport OCR.',
      ],
    },
    {
      type: 'p',
      text: 'Every release ships under [fixed project quotes](/pricing) with clear test gates and full source ownership. To plan your build, read [web app vs website architecture](/blog/web-app-vs-website-which-does-your-business-need) and [AI workflow automation guardrails](/blog/ai-workflow-automation-human-in-the-loop-guardrails).',
    },
    {
      type: 'cta',
      title: 'Scope your travel document and visa portal',
      text: 'Send us your top visa routes, required file checklists, and monthly case count. We will scope a clean Phase 1 portal under a fixed quote.',
      ctaLabel: 'Request a visa portal quote',
      href: '/contact?service=web-application-development',
    },
  ],
  faqs: [
    {
      question: 'How long does it take to build a custom travel document workflow portal?',
      answer:
        'Phase 1—covering versioned visa checklists, phone uploads, private bucket storage, and the four-state clerk queue—usually ships in 6 to 9 weeks. Adding B2B sub-agent logins, group trip links, and passport OCR pre-fill takes 10 to 14 weeks in total.',
    },
    {
      question: 'Can one parent or trip lead upload files for a whole family?',
      answer:
        'Yes. One lead guest opens linked traveler tabs under a single booking code. Shared files like hotel vouchers or host letters upload once for the group, while passport bio-pages and photos stay tracked per person.',
    },
    {
      question: 'How do you stop guests from blaming our agency for embassy wait times?',
      answer:
        'Every portal view, email, and WhatsApp ping names whose turn is active—Traveler, Agency Reviewer, or External Mission—and avoids approval or date promises. Guests see the exact date your clerk filed the pack and know the mission controls final timing.',
    },
    {
      question: 'Can B2B sub-agents or corporate travel desks submit cases in the same app?',
      answer:
        'Yes. We add partner logins scoped strictly to each sub-agent’s own guests and fee balance. Sub-agents chase missing scans for their clients without seeing your direct retail buyers or other partners.',
    },
    {
      question: 'Where do passport scans live, and how are old files wiped?',
      answer:
        'Uploads go straight to private, encrypted S3 buckets in your own cloud account—never public URLs. Only cleared visa clerks can open short-lived signed links, and scheduled jobs wipe raw ID scans after your post-trip window ends.',
    },
    {
      question: 'Does passport OCR replace human staff checks?',
      answer:
        'No. When included, OCR reads bio-page dates and passport numbers into draft fields to cut typing mistakes and flags passports under six months of life. A human clerk still checks scan sharpness and marks every slot accepted before filing.',
    },
  ],
};
