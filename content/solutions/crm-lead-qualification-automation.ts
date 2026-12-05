import type { Solution } from './index';

export const crmLeadQualificationAutomationSolution: Solution = {
  slug: 'crm-lead-qualification-automation',
  title: 'CRM Lead Qualification Automation and Deterministic Routing',
  seoTitle: 'CRM Lead Qualification Automation | Rules & Staff Queue',
  ogTitle: 'CRM Lead Qualification Automation — Typed Intake & SLA Queues',
  metaDescription:
    'Deploy CRM lead qualification automation with 10-tool AI intake, deduplication, 24h SLA timers, and human review queues. Scope your workflow today.',
  group: 'workflow',
  primaryKeyword: 'CRM lead qualification automation',
  secondaryKeywords: [
    'AI lead qualification workflow',
    'automated CRM lead routing',
    'lead intake deduplication rules',
    'human in the loop lead qualification',
    'CRM stage SLA tracking',
  ],
  searchIntent: 'commercial',
  author: 'bilal-ahmed',
  reviewedBy: 'umar-farooq',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  review: 'pending-sme',
  intro:
    'CRM lead qualification automation turns raw web forms, ad clicks, and chat threads into clean, organized sales records. Instead of guesswork lead scores, we pair clear intake checks with automatic routing rules and duplicate detection. Your team gets timely follow-up reminders and a fast staff review queue.',
  visual: {
    src: '/case-studies/glitz/admin-ai-chats.webp',
    alt: 'Glitz & Glamour Studio admin AI chats view with VIP bridal transfer tags and human takeover controls',
    caption:
      'Glitz & Glamour Studio /admin/chats queue surfacing VIP bridal transfers and one-click human takeover over live AI concierge threads.',
    width: 1200,
    height: 750,
  },
  service: 'ai-automation',
  study: 'glitz-and-glamour-studio',
  workflow: [
    {
      title: 'Shield & capture',
      text: 'Check spam tokens on the server, save the raw message text, and log landing URL and UTM source.',
    },
    {
      title: 'Parse typed fields',
      text: 'Pull service, city, and timing into a strict schema labeled supplied, inferred, or unknown.',
    },
    {
      title: 'Dedupe & route',
      text: 'Match past contacts first, then assign one owner using clear service, ZIP, and RBAC rules.',
    },
    {
      title: 'Track stage SLAs',
      text: 'Show overdue badges on Kanban cards and let staff claim, move, or take over live chats.',
    },
  ],
  questions: [
    'Which fields make a lead ready for sales, and who can override routing rules?',
    'How should the CRM merge a second form submit from an existing client?',
    'How many hours can a lead sit in each stage before a warning alert fires?',
  ],
  risks: [
    [
      'Invented budget or urgency',
      'Split stated facts from AI guesses and keep missing fields marked unknown.',
    ],
    [
      'Duplicate deals',
      'Match email and phone keys first so two service questions stay under one owner.',
    ],
    [
      'Dropped edge cases',
      'Send unclear leads to a shared staff queue instead of hiding or deleting them.',
    ],
  ],
  example:
    'Illustrative scenario: a buyer asks about roof coating and solar reset with no budget listed. The parser tags both services, marks budget unknown, links their past contact record, and assigns one rep.',
  guides: [
    'ai-workflow-automation-human-in-the-loop-guardrails',
    'ai-chatbot-for-bookings-lead-qualification-build-vs-buy',
  ],
  sources: [
    {
      label: 'OWASP Cheat Sheet Series — AI Agent Security Cheat Sheet.',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html',
      claim: 'AI tools need strict schemas, minimal prompt data, and human gates before changing business records.',
    },
    {
      label: 'Cloudflare Turnstile Documentation — Server-Side Validation.',
      url: 'https://developers.cloudflare.com/turnstile/get-started/server-side-validation/',
      claim: 'Every Turnstile token must pass server-side Siteverify checks before trusting form input.',
    },
    {
      label: 'W3C Group Note — Privacy Principles: Data Minimization.',
      url: 'https://www.w3.org/TR/privacy-principles/#data-minimization',
      claim: 'Lead forms and AI prompts should only touch the data needed for that exact request.',
    },
  ],
  evidence: [
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/admin-ai-chats.webp',
      note: 'Glitz & Glamour Studio /admin/chats staff takeover and structured booking concierge log view.',
    },
    {
      type: 'code',
      ref: '.local-seo/evidence/riseup.md',
      note: 'Rise Up Roofing FastAPI pipeline.py (5-macro / 15-Kanban stages), sla.py (24h–168h SLA timers), rbac_seed.py (53 RBAC permissions), and Oct 11, 2026 GSC export (68 clicks, 24,081 impressions).',
    },
    {
      type: 'diagram',
      ref: 'public/diagrams/crm-lead-qualification-automation-routing.svg',
      note: 'Typed intake extraction, contact deduplication, 53-permission RBAC routing, and Kanban SLA workflow diagram.',
    },
  ],
  body: [
    {
      type: 'h2',
      id: 'why-black-box-lead-scores-fail',
      text: 'Why black-box scores fail and where CRM lead qualification automation fits',
    },
    {
      type: 'p',
      text: 'Most teams do not lack leads—they lack fast, clean triage. Web forms arrive half blank, chat threads hide real buyers inside quick questions, and vague AI scores stamp "74/100" on cards nobody trusts. Sales reps end up chasing bots while real prospects wait two days.',
    },
    {
      type: 'p',
      text: 'Through our [AI workflow automation services](/services/ai-automation), we split text parsing from business rules. AI reads messy notes and tags requested services. Plain server code handles dedupe, territory routing, role access, and stage SLA clocks.',
    },
    {
      type: 'ul',
      items: [
        '**Spam-checked capture:** Verify form tokens via [Cloudflare Turnstile Siteverify](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) and keep raw text, landing page, and UTM tags.',
        '**Clear fact labels:** Mark every parsed field as `supplied`, `inferred`, or `unknown` so reps never confuse a guess with a real budget.',
        '**One-owner dedupe:** Match clean phone and email keys first so a two-service question creates one deal, not two rival calls.',
        '**Live SLA clocks:** Count hours in each stage and show `ok`, `warning`, and `breached` badges before warm leads go cold.',
      ],
    },
    {
      type: 'h2',
      id: 'shipped-proof-glitz-and-riseup',
      text: 'Shipped proof: AI chat handoffs at Glitz and 15-stage SLA routing at Rise Up',
    },
    {
      type: 'p',
      text: 'We have shipped both front-door AI chat triage and multi-role CRM pipelines in live client systems listed in our [portfolio case studies](/case-studies).',
    },
    {
      type: 'p',
      text: 'In our [Glitz & Glamour Studio case study](/case-studies/glitz-and-glamour-studio) (935 W San Marcos Blvd, Suite 101, San Marcos, CA 92078), Kitty 2.0 (`claude-sonnet-5-5`) qualifies salon and bridal leads. It reads up to 4 inspo photos (4 MB cap from MinIO) and calls 10 server tools, including `get_services`, `check_availability`, `create_booking`, `save_booking_discovery_source`, and `transfer_to_human`. Bridal requests flag `VIP Bridal Transfer` so staff step in via `isTakenOver` (`takenOverBy` in `/admin/chats`). In Search Console, the site logged **266 clicks** and **11,851 impressions** over 90 days (**64 of 69** URLs indexed) as of Dec 1, 2026.',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/admin-ai-chats.webp',
      alt: 'CRM lead qualification automation and staff chat takeover screen at Glitz & Glamour Studio',
      caption: 'Glitz & Glamour Studio /admin/chats screen: staff filter booked chats, spot VIP bridal transfers, and take over live threads.',
      width: 1440,
      height: 900,
    },
    {
      type: 'p',
      text: 'In our [Rise Up Roofing & Construction case study](/case-studies/rise-up-construction) (`riseuprac.com`), we built a Python FastAPI `0.115.6`, PostgreSQL 16, Redis 7, and React 19 CRM. It links an 81-URL Next.js `16.3.3` site (**68 clicks** and **24,081 impressions** across 56 ranking pages as of Oct 11, 2026) into a **5-macro / 15-Kanban stage pipeline** and **Proposal Studio**. Leads pass Turnstile checks and move from `cold_lead` and `initial_call` to `inspection_scheduled`, `estimate_building`, `contract_sent`, `active_jobs`, and `closed_won` under **53 RBAC permissions** (`rbac_seed.py`).',
    },
    {
      type: 'h2',
      id: 'separating-supplied-facts-from-ai-suggestions',
      text: 'Separating supplied facts from AI guesses in your intake schema',
    },
    {
      type: 'p',
      text: 'A buyer who asks "what does a portal cost?" has shown price interest, not a set budget or start date. If an unguarded model writes straight to CRM fields, it invents fake urgency or wipes good notes. Following [OWASP AI agent security rules](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html), we store AI output beside the raw text instead of overwriting truth.',
    },
    {
      type: 'image',
      src: '/diagrams/crm-lead-qualification-automation-routing.svg',
      alt: 'Diagram of CRM lead qualification automation from Turnstile shield to typed fields, RBAC routing, and SLAs',
      caption: 'Four-step intake flow: spam shield, fact-vs-guess parsing, deduped RBAC routing, and SLA-tracked Kanban stages.',
      width: 1200,
      height: 675,
    },
    {
      type: 'table',
      caption: 'How field labels stop bad sales handoffs on an Illustrative multi-service brief.',
      columns: ['CRM field.', 'Visitor text.', 'Saved label & rule action.'],
      rows: [
        [
          'Services wanted.',
          'Asks for online booking and Wallet stamps.',
          'Labeled `supplied`; keeps both on one deal and links [custom booking platform](/solutions/custom-booking-platform) scope.',
        ],
        [
          'Project budget.',
          'Asks how quotes work; gives no number.',
          'Labeled `unknown`; never guessed; adds a budget question for call one.',
        ],
        [
          'Service area.',
          'Sends form from Carlsbad page with 92008 ZIP.',
          'Labeled `supplied`; ZIP rule assigns the North County rep.',
        ],
        [
          'Decision role.',
          'Uses a shared `info@` team inbox.',
          'Labeled `inferred`; prompts rep to confirm the owner on first call.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'deduplication-deterministic-routing-and-rbac',
      text: 'Deduplication, deterministic routing, and 53-permission RBAC queues',
    },
    {
      type: 'p',
      text: 'Before creating a new lead, the server cleans email strings and E.164 phone numbers to check open deals and past clients. If a homeowner sends a second form six minutes later with roof photos, the system attaches those photos to the open deal. Reps get one clean alert instead of duplicate cards.',
    },
    {
      type: 'p',
      text: 'Role rules matter right after routing too. In Rise Up’s `rbac_seed.py` file, **53 permissions** cover 17 resources—splitting `leads.claim` and `leads.reassign` from `pipeline.advance_stage`, `pipeline.override_gate`, `estimates.edit_pricing_templates`, and `finances.view`. Intake staff can book visits in [roofing & construction CRM queues](/solutions/roofing-construction-crm) without seeing profit margins. Read our [human-in-the-loop AI guardrails guide](/blog/ai-workflow-automation-human-in-the-loop-guardrails) for deeper role patterns.',
    },
    {
      type: 'h2',
      id: 'stage-sla-timers-consent-and-attribution',
      text: 'Stage SLA timers, opt-out rules, and paid ad attribution',
    },
    {
      type: 'p',
      text: 'Assigning a lead means little if nobody calls back on time. In Rise Up’s `sla.py` module, every macro stage runs a clear timer: **24 hours** for lead gen, **48 hours** for first contact, **72 hours** for site visit and estimate, **48 hours** for closing, and **168 hours** for completion follow-up. Cards shift from `ok` to `warning` to `breached` so managers spot stuck deals fast.',
    },
    {
      type: 'p',
      text: 'Follow-up texts and emails also need strict consent rules. Pulling a phone number from a brief is not permission for auto-SMS blasts. Using [W3C data minimization rules](https://www.w3.org/TR/privacy-principles/#data-minimization), we pass only the single inquiry into the prompt—never your full CRM table—and honor opt-in and quiet hours. When paired with [paid advertising management](/services/paid-advertising), our [server-side Meta CAPI attribution guide](/blog/google-ads-meta-capi-server-side-attribution) and [Google Ads vs Meta Ads comparison](/blog/google-ads-vs-meta-ads-for-service-businesses) show how qualified stage events send clean feedback to ad networks instead of rewarding bot clicks.',
    },
    {
      type: 'h2',
      id: 'scoping-your-rollout-phases-and-boundaries',
      text: 'Scoping your rollout: phases, CRM links, and fixed quotes',
    },
    {
      type: 'p',
      text: 'We can plug triage into HubSpot or Postgres, or replace messy sheets through a [spreadsheet-to-custom-CRM build](/solutions/spreadsheet-to-custom-crm). Every project uses a clear written scope—check [how fixed project quotes work](/pricing) before discovery.',
    },
    {
      type: 'ol',
      items: [
        '**Rules & SLA blueprint (Week 1–2):** Lock required fields, dedupe keys, territory map, role access, and stage timers.',
        '**Spam shield & parser (Week 3–4):** Ship Turnstile checks, `supplied` / `inferred` / `unknown` JSON parsing, and injection tests.',
        '**Triage UI & chat takeover (Week 5–7):** Build unassigned queues, `isTakenOver` chat locks, reassign logs, and SLA badges.',
        '**Shadow test & launch (Week 8):** Compare AI tags against human reps on live leads, verify accuracy, and go live.',
      ],
    },
    {
      type: 'cta',
      title: 'Stop losing high-intent buyers in messy inboxes.',
      text: 'Send us your intake forms, territory rules, and CRM stages. We will map what belongs in plain code, where AI helps, and send a fixed quote.',
      ctaLabel: 'Scope your lead qualification workflow',
      href: '/contact?service=ai-automation',
    },
  ],
  faqs: [
    {
      question: 'Why not let AI score and auto-reply to every incoming lead?',
      answer:
        'Hidden AI scores never explain why a lead ranked high or low, and auto-replies can promise wrong prices or break SMS consent laws. Using AI only to parse and summarize text while server rules handle routing and follow-up gives you speed without costly mistakes.',
    },
    {
      question: 'How do you stop duplicate deals when one buyer submits twice?',
      answer:
        'Each form or chat capture cleans email and phone keys before making a new card. Repeat messages attach to the open deal, keep multiple service tags under one rep, and block duplicate alerts.',
    },
    {
      question: 'Can our team jump into an AI chat mid-conversation?',
      answer:
        'Yes. Just like Glitz & Glamour Studio’s `/admin/chats` view, staff can click takeover (`isTakenOver` / `takenOverBy`) at any point or catch `transfer_to_human` handoffs on custom quotes without making the buyer start over.',
    },
    {
      question: 'Do we have to replace HubSpot or Salesforce to use this workflow?',
      answer:
        'No. If HubSpot, Salesforce, or Pipedrive already fits your team, we run our spam shield, parser, and dedupe service in front of their API. If per-seat fees or rigid stages hold you back—like Rise Up Roofing’s 15-stage estimating flow—we build an owned PostgreSQL CRM.',
    },
    {
      question: 'How do stage SLA timers handle weekends or scheduled callbacks?',
      answer:
        'Stage timers (such as 24h lead triage or 72h site-visit estimates) follow your business hours and pause cleanly when a rep moves a deal to `future_followup` with a set callback date.',
    },
    {
      question: 'Which customer records get sent to the AI model?',
      answer:
        'Only the single incoming message and your public service list enter the prompt. Past deals, company margins, and other clients stay locked inside your database behind RBAC rules.',
    },
  ],
  published: true,
};
