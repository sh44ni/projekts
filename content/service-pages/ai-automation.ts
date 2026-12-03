import type { ServiceItem } from '../types';

export const aiAutomationService: ServiceItem = {
  slug: 'ai-automation',
  title: 'AI automation',
  h1: 'AI assistants and business workflow automation',
  seoTitle: 'Business & AI Workflow Automation Services | Projekts',
  ogTitle: 'Business & AI Workflow Automation — Guarded Assistants & Takeover',
  metaDescription:
    'Business and AI workflow automation services for booking chats, document intake, and quote queues—human review, staff takeover, and written fixed quotes.',
  primaryKeyword: 'AI automation services',
  secondaryKeywords: [
    'business workflow automation',
    'human-in-the-loop AI automation',
    'AI booking and lead qualification concierge',
    'AI document extraction pipeline',
    'CRM AI workflow automation',
  ],
  searchIntent: 'commercial',
  author: 'bilal-ahmed',
  reviewedBy: 'zeeshan-khan',
  reviewerId: 'zeeshan-khan',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  review: 'pending-sme',
  sources: [
    {
      label: 'OWASP GenAI Security Project — Top 10 for Large Language Model Applications',
      url: 'https://genai.owasp.org/llm-top-10/',
      claim: 'Model output is untrusted input; server code must check permissions outside the prompt.',
    },
    {
      label: 'Anthropic Documentation — Tool Use with Claude',
      url: 'https://docs.anthropic.com/en/docs/build-with-claude/tool-use/overview',
      claim: 'Claude only proposes tool names and JSON inputs; your server checks rules and runs the query.',
    },
    {
      label: 'OpenAI Platform Documentation — Structured Outputs',
      url: 'https://platform.openai.com/docs/guides/structured-outputs',
      claim: 'JSON Schema locks field shapes, while server code still checks prices, dates, and policy.',
    },
  ],
  evidence: [
    {
      type: 'code',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Glitz & Glamour Studio Kitty 2.0 Claude endpoint (/api/chat) checking up to 4 MinIO style photos across 10 server tools with one-click isTakenOver staff takeover.',
    },
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/admin-ai-chats.webp',
      note: 'Live /admin/chats staff desk showing AI booking threads, tool calls, and instant manual takeover.',
    },
    {
      type: 'data',
      ref: '.local-seo/evidence/riseup.md',
      note: 'Rise Up Roofing AI + manual Proposal Studio (OpenAI Responses API + Playwright PDF engine) passing 13 QA scenarios, 103 Letter pages, and 189 tests.',
    },
  ],
  pricingModel: 'project-plus-monthly',
  shortLine:
    'Save staff hours with AI booking assistants, document intake, and quote helpers that always keep humans in control.',
  tags: ['AI assistants', 'Document intake', 'Workflow sync'],
  preview: 'flow',
  previewCaption:
    'Illustrative AI queue with schema checks, audit logs, and instant human takeover.',
  workbenchH2: 'AI assistants and business workflows with clear human control',
  painPointsHeading: 'Why unchecked chatbots fail and where business automation helps',
  whatWeBuildHeading: 'Guarded AI assistants and workflow queues we build',
  useCasesHeading: 'High-return queues for business and AI workflow automation',
  heroScene: {
    src: '/services/ai-automation.webp',
    alt: 'Operations lead reviewing guarded queues built with AI workflow automation services on studio screen',
    contextLabel: 'Human-in-the-loop AI',
    caption: 'Typed tool calls, spend caps, clear audit logs, and one-click staff takeover.',
    width: 1280,
    height: 720,
  },
  proboRole: 'Workflow Copilot',
  proboTip: 'Models suggest typed JSON; your server checks roles, prices, and staff sign-off before saving.',
  contactScene: 'software',
  intro:
    'Our business and AI workflow automation services save your team hours spent sorting inbox requests, retyping PDFs, and answering night booking questions. We build Python and TypeScript automations on a written fixed quote, keeping business rules on your server with one-click staff takeover. Skip loose homepage bots that guess prices, and wire dependable AI assistants straight into your live calendar, CRM, or document queue.',
  painPoints: [
    {
      title: 'Skilled staff lose hours copying intake forms',
      detail:
        'Managers spend mornings reading emails, PDFs, and chat photos just to type names and dates into CRM rows.',
    },
    {
      title: 'Raw prompts invent prices and break data',
      detail:
        'Letting unchecked model text write to your tables or email clients risks fake discounts and wrong dates.',
    },
    {
      title: 'Buyers get stuck when staff cannot step in',
      detail:
        'Basic chat widgets loop on hard questions and force annoyed buyers to start over in a separate inbox.',
    },
    {
      title: 'Drag-and-drop zaps break under retries',
      detail:
        'Long visual chains lack retry keys, saved test sets, token caps, and safe recovery when APIs spike.',
    },
  ],
  whatWeBuild: [
    'Photo-aware booking and quote concierges wired to live slot tools and instant staff takeover.',
    'PDF and image intake workers turning bills, IDs, and forms into checked JSON rows.',
    'Guarded [CRM lead qualification and routing](/solutions/crm-lead-qualification-automation) tagging urgency, service fit, and missing info.',
    'AI-assisted quote and proposal builders tied to fixed price catalogs and staff sign-off.',
    'Retry-safe webhook queues, token spend caps, and full prompt audit logs in your admin desk.',
  ],
  deliverables: [
    'Written boundary map listing inputs, read/write tools, error paths, and human handoff rules.',
    'Clean Python or Node.js worker code wired to your database, calendar, or CRM APIs.',
    'Test suite scoring 20 to 50 real past inputs for schema fit and factual accuracy.',
    'Admin takeover screens, per-chat token caps, and clear runbooks in your own Git repo.',
  ],
  useCases: [
    {
      title: 'Photo booking concierge with staff takeover',
      body:
        'Clients send style photos or ask slot questions at night. The chat checks real openings via server tools, and staff can mute the bot in one click.',
      example:
        'Shipped proof: [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) runs Kitty 2.0 (`claude-sonnet-5-5` on `/api/chat`) inside its [custom booking platform](/solutions/custom-booking-platform), checking up to 4 MinIO photos (4 MB cap) across 10 server tools with `isTakenOver` staff controls in `/admin/chats`.',
    },
    {
      title: 'AI-assisted roofing Proposal Studio',
      body:
        'Estimators pair roof measurements and locked price catalogs with AI draft text, then check every line before printing clean client PDFs.',
      example:
        'Shipped proof: Rise Up Roofing (`riseuprac.com`) pairs the OpenAI Responses API with manual page edits and Playwright Letter PDFs passing 13 QA checks (103 pages) and 189 tests.',
    },
    {
      title: 'PDF intake & human check queues',
      body:
        'New bills, receipts, or visa forms pass through OCR into strict Pydantic or Zod schemas. Clear rows fill drafts; unsure fields wait for staff review.',
      example:
        'Deep dive: read our [AI human-in-the-loop guardrails guide](/blog/ai-workflow-automation-human-in-the-loop-guardrails).',
    },
    {
      title: 'Lead triage & grounded draft replies',
      body:
        'New web inquiries get tagged against fixed service enums, checked for duplicate contacts, and paired with a draft reply using real account facts.',
      example:
        'Buyer guide: compare options in our [AI booking and lead chatbot build-vs-buy guide](/blog/ai-chatbot-for-bookings-lead-qualification-build-vs-buy).',
    },
  ],
  comparison: {
    title: 'Custom AI workflow code vs Zapier, Make, and n8n',
    intro:
      'Visual tools fit quick Slack pings. When AI touches live bookings, money, or private files, typed server code stops costly bugs.',
    columns: ['Check', 'Zapier / Make / n8n', 'Custom AI code (Python / TS)'],
    rows: [
      ['Schema checks', 'Fragile text steps between nodes.', 'Strict Zod or Pydantic checks before DB writes.'],
      ['Staff takeover', 'Separate Slack pings out of context.', 'Built into your CRM desk with live `isTakenOver`.'],
      ['Retry safety', 'Timeouts can double-book or double-send.', 'Unique event keys stop duplicate side effects.'],
      ['Scale cost', 'Per-task fees stack on top of tokens.', 'Flat server host plus direct API token spend.'],
      ['Best fit', 'Simple internal alerts with low risk.', 'Client chats, PDFs, and [custom software](/services/custom-software-development).'],
    ],
  },
  bodySections: [
    {
      id: 'guardrails-kitty-proposal-studio',
      h2: 'Live AI guardrails inside Kitty 2.0 and Proposal Studio',
      paragraphs: [
        'Safe operational AI keeps the model on a tight leash. In Glitz & Glamour Studio, Kitty 2.0 never touches SQL tables on its own. Using [Anthropic tool-use patterns](https://docs.anthropic.com/en/docs/build-with-claude/tool-use/overview), the model can only ask to run 10 narrow tools—like `get_services`, `check_availability`, `create_booking`, or `transfer_to_human`. Server code checks studio hours, blocked dates, and slot lengths before saving.',
        'In Rise Up Roofing’s Proposal Studio, the model drafts scope notes via [OpenAI Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs), while roof squares, pitch math, 30% margins, and 60-month payment terms stay locked in Python code. Staff get fast first drafts with zero fake math on signed quotes.',
      ],
      h3s: [
        {
          title: 'Prompt-injection defense',
          text: 'Per the [OWASP Top 10 for LLMs](https://genai.owasp.org/llm-top-10/), buyer chat text can never grant tool rights or cross user accounts. Access binds strictly to the server session.',
        },
        {
          title: 'Unique retry keys & logs',
          text: 'Webhook retries and double clicks share one event key so bookings, texts, and tasks run once and log full trace IDs.',
        },
        {
          title: 'Spend caps & quiet hours',
          text: 'Per-chat token caps and upload limits (like Glitz’s 4-photo, 4 MB rule) stop runaway bills, and alerts pause during quiet hours.',
        },
        {
          title: 'Instant staff takeover',
          text: 'Coordinators watch live chats in your [web app console](/services/web-application-development) and click `isTakenOver` anytime to mute the bot in place.',
        },
      ],
    },
    {
      id: 'privacy-costs-pilot-pricing',
      h2: 'Data privacy, token caps, and fixed pilot quotes',
      paragraphs: [
        'Your private client rows never train public AI models. We connect strictly to commercial API tiers (Claude, OpenAI API, or private cloud hosts) where zero-training terms apply, strip extra PII fields from prompts, and keep keys on your own server.',
        'We also split build cost from token cost cleanly. Your workflow build, test set, and takeover UI ship on a written fixed quote with zero hourly billing. Raw API tokens bill at cost on your own account, and optional monthly care covers drift checks on a clear [monthly plan](/pricing). See our [software cost guide](/blog/how-much-does-custom-software-development-cost) for how fixed quotes work.',
      ],
    },
    {
      id: 'boundaries-failure-evaluation',
      h2: 'Read vs write AI rules, outage fallbacks, and staging tests',
      paragraphs: [
        'Always split read tools from write tools first. Read steps—checking open slots or summarizing notes—carry low risk. Write steps—saving a booking or updating a bill—must pass server rules or wait for one-click staff sign-off.',
        'Valid JSON can still hold a bad assumption, and AI APIs sometimes time out. Every queue we ship fails safely: if a model times out or fails schema checks twice, the lead drops straight into your normal staff inbox so zero revenue slips.',
        'Before live writes turn on, we run five staging checks with you: broken JSON output, a prompt trick asking for another client’s row, a duplicate webhook, a faked API outage, and staff takeover right after a tool suggestion.',
      ],
    },
    {
      id: 'sources',
      h2: 'Sources',
      paragraphs: [
        '1. [OWASP Top 10 for LLM Apps](https://genai.owasp.org/llm-top-10/) for prompt-injection and agency limits.',
        '2. [Anthropic Tool Use Docs](https://docs.anthropic.com/en/docs/build-with-claude/tool-use/overview) for server-checked tool calls.',
        '3. [OpenAI Structured Outputs Guide](https://platform.openai.com/docs/guides/structured-outputs) for strict JSON Schema shapes.',
      ],
    },
  ],
  stack: [
    {
      name: 'Python FastAPI & Node.js',
      why: 'Runs Pydantic and Zod checks, price math, retry queues, and server tool code.',
    },
    {
      name: 'Claude & OpenAI APIs',
      why: 'Clean adapter layer uses commercial zero-training APIs and lets you swap models fast.',
    },
    {
      name: 'PostgreSQL audit tables',
      why: 'Logs prompt versions, tool inputs, token spend, retry keys, and `takenOverBy` flags.',
    },
    {
      name: 'Staff takeover desks',
      why: 'Lets your team watch live chats, approve unsure rows, or mute the bot in one click.',
    },
  ],
  timeline: [
    {
      label: 'Days 1–3',
      title: 'Queue pick & sample set',
      body: 'We pick one busy queue, gather 20 to 50 past samples, and lock pass/fail rules in a fixed quote.',
    },
    {
      label: 'Days 4–8',
      title: 'Schemas & shadow tests',
      body: 'We build typed schemas and tool handlers, testing them offline against your real past samples.',
    },
    {
      label: 'Days 9–12',
      title: 'Takeover UI & fallbacks',
      body: 'We wire staff queues, `isTakenOver` switches, spend caps, and outage fallbacks on staging.',
    },
    {
      label: 'Days 13–14+',
      title: 'Live launch & handover',
      body: 'We launch on one bounded queue with alerts on, check early overrides, and hand over the repo.',
    },
  ],
  costDrivers: {
    title: 'Factors determining AI automation quote scope',
    status: 'Fixed build + optional care',
    steps: [
      {
        code: '01',
        title: 'Input files',
        detail: 'Clean web forms cost less than messy scans or multi-photo chats.',
      },
      {
        code: '02',
        title: 'Read vs write',
        detail: 'Drafting replies for staff is simpler than writing live bookings.',
      },
      {
        code: '03',
        title: 'Takeover UI',
        detail: 'Using an existing admin table vs building a new chat desk.',
      },
      {
        code: '04',
        title: 'Monthly evals',
        detail: 'Optional monthly plan for drift checks and new model releases.',
      },
    ],
  },
  processSummary: [
    'Pick one busy queue, collect 20–50 sample inputs, and lock a written fixed quote.',
    'Score schema accuracy and tool safety offline before turning on live writes.',
    'Gate CRM or booking writes behind server role checks and one-click staff takeover.',
    'Track token spend, outage fallbacks, and human overrides in production.',
  ],
  proofPillarId: 'crm-mobile',
  proofScreens: ['vision-ai', 'admin-ai-chats'],
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  relatedServiceSlugs: ['custom-software-development', 'web-application-development', 'mvp-development', 'search-engine-optimization'],
  relatedPostSlugs: [
    'ai-workflow-automation-human-in-the-loop-guardrails',
    'ai-chatbot-for-bookings-lead-qualification-build-vs-buy',
    'how-much-does-custom-software-development-cost',
  ],
  faqs: [
    {
      question: 'How much do AI workflow automation services cost?',
      answer:
        'Workflow builds and focused two-week pilots use a written fixed project quote with zero hourly billing. API tokens bill at cost on your own provider account, and optional tuning uses a clear [monthly plan](/pricing).',
    },
    {
      question: 'How do you stop AI from inventing prices or breaking records?',
      answer:
        'Models never write raw text to tables or compute prices. Outputs pass strict Zod or Pydantic schemas, prices run in Python or TypeScript code, and unsure rows wait for staff sign-off.',
    },
    {
      question: 'Will our private files or chats train public AI models?',
      answer:
        'No. We use commercial API tiers where your prompts and files are excluded from training, and we strip unneeded fields before each call.',
    },
    {
      question: 'Can staff mute the bot and take over a live chat?',
      answer:
        'Yes. Using the `isTakenOver` switch running in [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio), staff click once in the admin desk to mute the bot and reply in the same thread.',
    },
    {
      question: 'What happens if OpenAI or Anthropic goes down?',
      answer:
        'Every workflow has timeout and fallback rules. If a model API fails, the form or chat drops straight into your normal staff queue so zero leads are lost.',
    },
    {
      question: 'Are we locked into one AI vendor forever?',
      answer:
        'No. Model calls sit behind a clean adapter and your test set lives in your repo, so you can swap models whenever faster or cheaper options pass your checks.',
    },
    {
      question: 'When does custom AI code beat Zapier or n8n?',
      answer:
        'Keep Zapier or n8n for simple Slack alerts. Use custom Python or TypeScript code when parsing PDFs or photos, checking strict schemas, stopping duplicate writes, or needing staff takeover UI.',
    },
    {
      question: 'How do we prove ROI before expanding to more teams?',
      answer:
        'Start with one clear bottleneck—like night booking chats or PDF intake—score accuracy on 20 to 50 real samples, and expand only once saved hours and override rates prove out.',
    },
  ],
  published: true,
};
