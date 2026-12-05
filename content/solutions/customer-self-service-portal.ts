import type { Solution } from './index';

export const customerSelfServicePortalSolution: Solution = {
  slug: 'customer-self-service-portal',
  title: 'Custom customer self-service portal for records, documents, and status',
  seoTitle: 'Custom Customer Self-Service Portal | Scoped Access',
  metaDescription:
    'Build a custom customer self-service portal with row-level permissions, safe uploads, 29-step e-signing, and live status tracking. Get a fixed quote.',
  ogTitle: 'Customer Self-Service Portal — Scoped Records & Safe Uploads',
  group: 'workflow',
  intro:
    'A custom customer self-service portal gives signed-in clients one safe place to view live status, upload documents, sign agreements, and track rewards. Every page and file request checks record ownership on the server so internal staff notes stay private. You cut status emails without paying per-client SaaS fees.',
  visual: {
    src: '/case-studies/riseup/warranty-certificate-portal.webp',
    alt: 'Rise Up Roofing homeowner self-service warranty certificate portal view',
    caption:
      'Rise Up Roofing token-scoped homeowner portal (/warranty/[id]) delivering 30/10-year warranty records while keeping internal CRM margins private.',
    width: 1200,
    height: 750,
  },
  service: 'web-application-development',
  study: 'glitz-and-glamour-studio',
  author: 'umar-farooq',
  reviewedBy: 'zeeshan-khan',
  primaryKeyword: 'customer self-service portal',
  secondaryKeywords: [
    'custom customer portal development',
    'client document upload portal',
    'secure customer status portal',
    'role-based client web portal',
    'token-authenticated customer portal',
  ],
  searchIntent: 'commercial',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  review: 'pending-sme',
  published: true,
  evidence: [
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/contract-signing-wizard.webp',
      note: 'Glitz & Glamour Studio San Marcos member and /sign/[token] portal running 7 section groups (29 steps), 31 clauses, 23 tap-to-initial checkpoints, and MinIO S3 PDF archival (.local-seo/evidence/glitz.md).',
    },
    {
      type: 'code',
      ref: '.local-seo/evidence/riseup.md',
      note: 'Rise Up Roofing homeowner portals (/proposal/[id], /inspection/[id], /warranty/[id]) with FastAPI principal separation, HttpOnly SameSite=Lax sessions, and HMAC-SHA256 CSRF protection.',
    },
    {
      type: 'diagram',
      ref: 'public/diagrams/customer-self-service-portal-authz.svg',
      note: 'Portal security diagram covering account vs token identity, server-side IDOR ownership checks, hardened 25 MB MinIO S3 uploads, and authoritative backend sync.',
    },
  ],
  workflow: [
    {
      title: 'Sign In Safely',
      text: 'Use email OTP, Apple Sign-In, or single-record token links matched to the task.',
    },
    {
      title: 'Check Ownership',
      text: 'Verify record and file ownership on the server and strip internal staff notes.',
    },
    {
      title: 'Upload & Sign',
      text: 'Check file types in private S3 buckets, capture signatures, and show clear status.',
    },
    {
      title: 'Sync & Log',
      text: 'Write client actions back to your master CRM database with append-only logs.',
    },
  ],
  questions: [
    'Should clients log into a full account or open a scoped token link for one task?',
    'Which backend owns each field on screen, and which fields are read-only vs editable?',
    'What happens to file access when a staff member leaves a B2B client company?',
  ],
  risks: [
    [
      'ID tampering',
      'Check record.clientId == actor on the server for every page, preview, and download.',
    ],
    [
      'Unsafe uploads',
      'Cap files at 25 MB, block .svg/.html/.js scripts, and stream from private S3 with nosniff.',
    ],
    [
      'Blank error screens',
      'Separate empty states, pending review, missing access, and brief API outages.',
    ],
  ],
  example:
    'Illustrative access test: Customer A requests Customer B’s file ID directly; sign-in passes, server ownership fails, and the reply hides both file names and storage URLs.',
  guides: [
    'web-app-vs-website-which-does-your-business-need',
    'custom-software-vs-off-the-shelf-saas-tco-guide',
  ],
  sources: [
    {
      label: 'OWASP Authorization Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
      claim: 'Check object ownership on every server call to block cross-account ID leaks.',
    },
    {
      label: 'OWASP File Upload Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html',
      claim: 'Allowlist safe file types, block active scripts, and store files outside public folders.',
    },
    {
      label: 'W3C Privacy Principles — Data Minimization',
      url: 'https://www.w3.org/TR/privacy-principles/#data-minimization',
      claim: 'Collect and show only the fields needed to finish the client task.',
    },
  ],
  body: [
    {
      type: 'p',
      text: 'Many tools sold as client portals are just FAQ blogs next to a ticket form. Busy service teams need a working **customer self-service portal** where clients check job status, upload requested files, initial clauses, and save signed PDFs without calling your desk. Through our [web application development](/services/web-application-development) practice, we build fast mobile portals wired straight into your live database.',
    },
    {
      type: 'h2',
      id: 'shipped-portals-glitz-rise-up',
      text: 'How do live portals separate client views from staff tools?',
    },
    {
      type: 'p',
      text: 'Live portals separate client views from staff tools by sharing one database while enforcing server ownership checks on every request. Customers see only their own bookings, contracts, or warranties. Internal margin math and staff notes stay private across our [Glitz & Glamour Studio case study](/case-studies/glitz-and-glamour-studio) and [shipped software portfolio](/case-studies):',
    },
    {
      type: 'ul',
      items: [
        '**Glitz & Glamour Studio (`glitzandglamours.com`, 935 W San Marcos Blvd, Suite 101, San Marcos, CA):** Members sign in with NextAuth, email OTP, or iOS Apple Sign-In. They manage `/profile`, `/profile/health` (`HealthFormLog`), `/my-bookings`, and `/card` (a 10-stamp VIP card synced to Apple Wallet and Google Wallet). For group events, `/sign/[token]` links guide brides through a **7-stage section review (29 mobile steps) across 31 clauses and 23 tap-to-initial checkpoints**. Signed PDFs save to private **MinIO S3** with `ContractAuditLog` rows. Built on Next.js 16 SSR, the site earned **266 clicks and 11,851 impressions** in Google Search Console over 90 days (as of Dec 1, 2026), with **64 of 69** sitemap URLs indexed.',
        '**[Rise Up Roofing & Construction](/case-studies/rise-up-construction) (`riseuprac.com`, California):** Homeowners open token portals at `/inspection/[id]`, `/proposal/[id]`, and `/warranty/[id]`. FastAPI enforces principal separation, HttpOnly `SameSite=Lax` cookies, and HMAC-SHA256 CSRF checks. Clients inspect 103-page-tested Proposal Studio scopes, sign 7-page contracts, and save 30/10-year warranties—while `30%` margin math and crew notes stay hidden in the staff CRM.',
      ],
    },
    {
      type: 'image',
      src: '/diagrams/customer-self-service-portal-authz.svg',
      alt: 'Customer self-service portal flow with identity gate, server ownership check, and private MinIO S3 vault',
      caption:
        'Portal security flow: account or token sign-in, server ownership checks, 25 MB private MinIO S3 vault, and master CRM sync.',
      width: 1200,
      height: 675,
    },
    {
      type: 'h2',
      id: 'portal-authentication-accounts-vs-tokens',
      text: 'Customer self-service portal sign-in: full accounts vs token links',
    },
    {
      type: 'p',
      text: 'Forcing a one-time homeowner to make a password cuts sign-off rates fast. On the other hand, bare links do not fit repeat buyers who return every month. We match sign-in flow to how often clients come back:',
    },
    {
      type: 'ul',
      items: [
        '**Scoped Single-Task Tokens:** Best for quotes, roof reports, and [bilingual contract signing](/solutions/bilingual-contract-signing) (`/sign/[token]` or `/proposal/[id]`). High-entropy tokens open one record, lock once signed, and never expose other accounts.',
        '**Repeat Member Accounts:** Best for ongoing visits, loyalty cards, and order logs (see [custom booking platforms](/solutions/custom-booking-platform) and [shared web-mobile backends](/solutions/web-mobile-shared-backend)). Email OTPs, Apple Sign-In, and HttpOnly `SameSite=Lax` cookies keep phone logins quick and safe.',
      ],
    },
    {
      type: 'image',
      src: '/case-studies/glitz/contract-signing-wizard.webp',
      alt: 'Mobile customer self-service portal guiding Glitz & Glamour clients through 29 contract steps and 23 initials',
      caption:
        'Shipped Glitz & Glamour Studio client portal (/sign/[token]): 7 section groups (29 steps), 23 tap-to-initial checkpoints, and 50% retainer split.',
      width: 1440,
      height: 900,
    },
    {
      type: 'h2',
      id: 'object-permissions-multiorg-uploads',
      text: 'Object ownership checks, B2B org switches, and safe file uploads',
    },
    {
      type: 'p',
      text: 'Sign-in only proves *who* is at the screen. It never proves *which* file they may read. Hiding a button in React is not an access check. Per the [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) and [W3C data minimization rules](https://www.w3.org/TR/privacy-principles/#data-minimization), we map every actor and record before writing routes:',
    },
    {
      type: 'table',
      caption: 'Reference portal access rules across customers, reviewers, and managers.',
      columns: ['Portal role', 'Allowed read scope', 'Allowed write scope'],
      rows: [
        [
          'Customer (Login / Token)',
          'Own requested checklists, quotes, and status.',
          'Upload allowed files, initial clauses, request edits.',
        ],
        [
          'Staff Reviewer',
          'Assigned client files and form answers.',
          'Approve, reject with a clear reason, add staff note.',
        ],
        [
          'Ops Manager',
          'Permitted branch or team accounts.',
          'Reassign staff, revoke departed users, void links.',
        ],
      ],
    },
    {
      type: 'p',
      text: 'For B2B portals, we keep company records separate from personal logins. An advisor working with two client firms switches workspaces cleanly instead of seeing a mixed list. When an employee leaves a client company, removing their seat cuts off file access right away.',
    },
    {
      type: 'p',
      text: 'Uploads follow the [OWASP File Upload Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html). In our private **MinIO S3** and `/api/v1/storage` vaults—such as the 25 MB document vault in our [Telal Al-Bidaya ERP case study](/case-studies/telal-al-bidaya)—every file faces a **25 MB** cap and a strict MIME and extension allowlist. We block `.svg`, `.html`, and `.js` scripts, send `X-Content-Type-Options: nosniff`, and check `record.clientId == actor` on both preview and download.',
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'Pre-launch test: cross-account ID tampering (IDOR)',
      text: 'Illustrative test: before launch, we log in as Customer A and request Customer B’s file ID, PDF link, and status route. Sign-in passes, server ownership fails, and the response leaks zero file names, dates, or S3 URLs.',
    },
    {
      type: 'h2',
      id: 'designing-recoverable-portal-states',
      text: 'Clear portal screens: empty, pending, rejected, and offline',
    },
    {
      type: 'p',
      text: 'Portals cause *more* phone calls when every edge case shows a blank box. Through our [UI/UX product design](/services/product-design) process, we build five clear states. Clients see **empty** (nothing due yet), **pending review** (received with timestamp), **action needed** (blurry scan plus a re-upload button), **missing permission** (expired link or wrong org), or **temporary outage** (upstream API busy, safe to retry).',
    },
    {
      type: 'h2',
      id: 'custom-portal-vs-helpdesk-saas',
      text: 'Custom customer self-service portal vs help-desk SaaS',
    },
    {
      type: 'p',
      text: 'Zendesk, Freshdesk, and HubSpot Service Hub shine at FAQ articles and support queues. They fall short when clients must step through price splits, 23 clause initials, or multi-stage visa and staffing checklists—and per-contact SaaS tiers add up fast. Check your 24-month cost in our [custom software TCO calculator](/tools/custom-software-tco-calculator).',
    },
    {
      type: 'table',
      caption: 'Comparing help-desk SaaS portals against an owned custom customer self-service portal.',
      columns: ['Factor', 'Help-desk portal SaaS', 'Custom customer self-service portal'],
      rows: [
        [
          'Best fit',
          'FAQ articles and support tickets.',
          'Live checklists, file uploads, and e-signing.',
        ],
        [
          'Client seat cost',
          'Often billed per active external user or tier.',
          'Zero per-client fees for 500 or 50,000 users.',
        ],
        [
          'Sign-in choices',
          'Fixed vendor login box and password rules.',
          'Scoped magic tokens, OTP, Apple Sign-In, or SSO.',
        ],
        [
          'File storage',
          'Shared vendor cloud buckets.',
          'Private S3 or MinIO buckets on your own cloud.',
        ],
        [
          'Mobile flow',
          'Plain ticket forms.',
          'Guided steps (like our 29-step mobile contract flow).',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'scoping-v1-portal-phases',
      text: 'Scoping V1 around one complete task and clear record owners',
    },
    {
      type: 'p',
      text: 'Portal quotes stay sharp when you name the master system for every field first. Showing read-only invoice status from FastAPI or QuickBooks is much simpler than letting clients edit live bookings or trigger refunds. Whether you start via [MVP development](/services/mvp-development) or extend a live app, we deliver under [fixed project quotes](/pricing) in three stages:',
    },
    {
      type: 'ol',
      items: [
        '**Stage 1 — Record & Access Map:** Name the master system for identity, files, and status, and lock the Customer, Reviewer, and Manager matrix.',
        '**Stage 2 — First End-to-End Task:** Ship one full flow—such as file upload and review, or quote sign-off—with mobile, error, and IDOR tests.',
        '**Stage 3 — Payments, Passes & Apps:** Add online deposits, Wallet cards, or mobile apps once real clients use V1 daily.',
      ],
    },
    {
      type: 'p',
      text: 'Weighing whether you need a portal or a simpler site? Read our [web app vs website guide](/blog/web-app-vs-website-which-does-your-business-need) and [24-month custom software vs SaaS TCO guide](/blog/custom-software-vs-off-the-shelf-saas-tco-guide).',
    },
    {
      type: 'cta',
      title: 'Scope your customer self-service portal',
      text: 'Tell us what clients call or email your team to check today. We will map the access rules and send a fixed quote for V1.',
      ctaLabel: 'Request a customer portal quote',
      href: '/contact?service=web-application-development',
    },
  ],
  faqs: [
    {
      question: 'How do you stop one client from guessing an ID and opening another client’s file?',
      answer:
        'Every API route, preview, and PDF download checks on the server that the signed-in user or token owns that exact record. We run cross-account IDOR tests before launch so guessed IDs leak zero data.',
    },
    {
      question: 'Do clients need a password just to sign one quote or upload an ID scan?',
      answer:
        'No. One-time tasks like signing a roof proposal or event contract use single-record token links that lock after signing. Repeat clients can use quick email OTPs or Apple Sign-In.',
    },
    {
      question: 'Where do uploaded ID scans and signed PDFs live?',
      answer:
        'They sit in private S3 or MinIO buckets in your own cloud account. Uploads pass a 25 MB cap and strict MIME allowlist that blocks .svg, .html, and .js scripts and serves files with nosniff headers.',
    },
    {
      question: 'Can a custom portal read from our current CRM or accounting tool?',
      answer:
        'Yes. We map which tool owns each field, check API rate limits, and cache read-only status safely so a brief third-party hiccup never breaks the client screen.',
    },
    {
      question: 'What happens when an employee leaves one of our B2B client accounts?',
      answer:
        'Company accounts stay separate from user logins. Your staff or a client manager can revoke that person’s login in seconds while keeping the company’s past files and audit log.',
    },
    {
      question: 'How much does a custom customer self-service portal cost vs SaaS?',
      answer:
        'You pay a fixed build quote tied to clear milestones and zero per-client seat fees after launch—saving thousands per year once hundreds or thousands of customers sign in.',
    },
  ],
};
