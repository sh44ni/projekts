import type { ServiceItem } from '../types';

export const aiAutomationService: ServiceItem = {
  slug: 'ai-automation',
  title: 'AI automation',
  h1: 'AI workflow automation services',
  seoTitle: 'AI Automation Services for Workflows | Projekts Vision',
  metaDescription:
    'AI workflow automation services for document extraction, grounded support agents, and CRM sync with Zod schema validation, audit logs, and human takeover.',
  pricingModel: 'project-plus-monthly',
  shortLine:
    'Grounded AI agents, document pipelines and workflow automations with human-in-the-loop guardrails.',
  tags: ['AI agents', 'Document intake', 'Workflow sync'],
  preview: 'flow',
  previewCaption:
    'Schema-validated AI routing with explicit confidence gates, audit logs, and instant human staff takeover.',
  workbenchH2: 'Quiet operational AI wired to strict schemas and instant human takeover',
  painPointsHeading: 'Why bolted-on AI chat widgets fail operations teams',
  whatWeBuildHeading: 'Guarded AI automations & document pipelines we ship',
  useCasesHeading: 'Where AI workflow automation pays off first',
  heroScene: {
    src: '/services/ai-automation.webp',
    alt: 'Operations specialist reviewing documents alongside an ambient AI workflow console in a dark control studio',
    contextLabel: 'Human-in-the-loop AI operations',
    caption: 'Schema-validated agents and document pipelines with clear confidence thresholds and staff takeover.',
    width: 1280,
    height: 720,
  },
  proboRole: 'Workflow Copilot',
  proboTip: 'Every automated write passes strict schema validation and routes low-confidence cases to a human.',
  contactScene: 'software',
  reviewerId: 'bilal-ahmed',
  updatedAt: '2026-11-27',
  intro:
    'Useful AI is not an ungrounded chatbot guessing answers on your homepage. Our AI workflow automation services target repetitive intake triage, document extraction, booking concierges, and CRM updates—engineered with strict output schemas, grounded knowledge retrieval, and instant staff takeover. Initial automation builds use a written fixed project quote tailored to scope—never billed hourly—with optional ongoing tuning on a clear monthly contract.',
  painPoints: [
    {
      title: 'Manual triage eats hours out of skilled staff time',
      detail:
        'Operations managers spend their mornings reading unstructured forms, attachments, and WhatsApp or inbox threads just to copy fields into your CRM.',
    },
    {
      title: 'Unchecked prompts invent policies or corrupt records',
      detail:
        'Sending raw LLM text straight into database writes or customer emails risks hallucinated pricing, broken formatting, and silent data errors.',
    },
    {
      title: 'Staff cannot step seamlessly into an active AI thread',
      detail:
        'Generic chat widgets trap customers in bot loops when an edge case needs a real person—forcing the customer to start over in a separate inbox.',
    },
    {
      title: 'No-code automation zaps become brittle at scale',
      detail:
        'Multi-branch visual workflows lack idempotency keys, version-controlled tests, and quiet-hour controls when API volume spikes.',
    },
  ],
  whatWeBuild: [
    'Document intake, classification, and structured field extraction pipelines for forms and attachments',
    'Knowledge-grounded booking and support concierges executing validated server-side tool calls',
    'CRM, ticketing, and database sync automations with idempotency keys and retry logging',
    'Human-in-the-loop review queues with one-click staff takeover and complete thread audit history',
  ],
  // CONFIRM: Confirm standard AI automation deliverables and evaluation guardrails.
  deliverables: [
    'Workflow audit mapping trigger inputs, validation schemas, failure states, and escalation triggers',
    'Production automation backend wired cleanly to your existing CRM, calendar, or database APIs',
    'Evaluation test suite checking extraction accuracy and schema compliance on real sample inputs',
    'Cost controls, audit logging views, and plain-English handover runbooks for your operations team',
  ],
  useCases: [
    {
      title: 'Multimodal booking & quote concierge',
      body:
        'Trigger: a customer sends service questions or reference images. What the AI does: inspects inputs alongside live slot/catalog tools. Human check: staff can take over the thread immediately inside `/admin/chats`.',
      example:
        'Example shipped: [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) runs Kitty 2.0 (`/api/chat`) inspecting up to 4 inspo photos across 10 calendar/booking tools with seamless `isTakenOver` staff handoff.',
    },
    {
      title: 'Document intake & structured field extraction',
      body:
        'Trigger: an invoice, application form, or visa document arrives. What the AI does: extracts typed fields (dates, totals, client IDs) into validated JSON. Human check: low-confidence fields pause in an approval queue before database write.',
    },
    {
      title: 'Inbound lead qualification & routing',
      body:
        'Trigger: a prospect submits a web brief or chat inquiry. What the AI does: classifies service fit, urgency, and regional hub using strict enum constraints. Human check: flags ambiguous briefs cleanly for senior review.',
      example:
        'Aligned closely with our [human-in-the-loop AI guardrails guide](/blog/ai-workflow-automation-human-in-the-loop-guardrails).',
    },
    {
      title: 'CRM follow-up drafts grounded in account history',
      body:
        'Trigger: an inspection note or ticket closes. What the AI does: drafts a concise recap from verified job records without inventing dates or pricing. Human check: coordinator reviews and approves before any customer message sends.',
    },
  ],
  comparison: {
    title: 'Custom AI workflow code vs Zapier, Make, or n8n',
    intro:
      'No-code orchestration works great for quick internal alerts. Once customer records, multi-step branching, or compliance logs enter the picture, typed code saves money and headaches.',
    columns: ['Criterion', 'Zapier / Make / n8n', 'Custom AI workflow (TypeScript / Python)'],
    rows: [
      ['Schema enforcement', 'Fragile JSON parsing between visual steps', 'Strict runtime validation (Zod / Pydantic) before any DB write'],
      ['Human takeover & UI', 'Separate Slack pings with fragmented thread context', 'Embedded inside your CRM dashboard with live takeover state'],
      ['Idempotency & retries', 'Hard to prevent duplicate writes on webhook timeouts', 'Explicit idempotency keys and dead-letter retry queues'],
      ['Unit costs at volume', 'Per-task platform tiers escalate rapidly', 'Predictable infrastructure + commercial LLM token spend only'],
      ['When to pick', 'Simple internal CRM alerts with low failure cost', 'Customer-facing workflows, documents, or production [custom software](/services/custom-software-development)'],
    ],
  },
  bodySections: [
    {
      id: 'guardrails-and-kitty-production',
      h2: 'Production AI guardrails: inside Kitty 2.0 & every workflow we build',
      paragraphs: [
        'In Glitz & Glamour Studio, our production Kitty 2.0 concierge processes text and up to 4 reference photos inside one drawer, checking real database openings through 10 scoped tools. Every write flows through server validation, and whenever salon staff toggle human takeover in `/admin/chats`, the AI steps back silently without breaking thread continuity.',
      ],
      h3s: [
        {
          title: 'Strict schema validation',
          text: 'Models never write raw text directly into your database—outputs must pass typed field constraints, date formats, and enum allowlists first.',
        },
        {
          title: 'Idempotency & duplicate protection',
          text: 'Webhook retries or double-clicks share a deterministic idempotency key so bookings, invoices, or emails never fire twice.',
        },
        {
          title: 'Quiet hours & rate ceilings',
          text: 'Outbound customer alerts respect timezone windows, and per-thread token budgets stop infinite retry loops before bills spike.',
        },
        {
          title: 'Complete decision audit trail',
          text: 'Every prompt version, tool invocation, confidence signal, and human override timestamp stays inspectable inside your staff console.',
        },
      ],
    },
    {
      id: 'security-and-data-handling',
      h2: 'AI security, commercial model privacy & fixed pilot pricing',
      // CONFIRM: Confirm approved LLM providers, data residency regions, and retention windows committed per agreement.
      paragraphs: [
        'Sensitive operational records require strict boundaries. We connect via commercial API tiers where inputs and outputs are excluded from public foundation-model training, strip unnecessary fields before prompting, and avoid sending raw credentials or full client exports into context windows.',
        'Rather than selling vague AI transformation retainers up front, we isolate one measurable workflow into a written fixed-quote build or focused pilot tailored to scope with zero hourly billing—then offer an optional [monthly contract](/pricing) for prompt evaluation, latency checks, and workflow expansion once production savings are proven. Can also pair with a [web application portal](/services/web-application-development) for staff review.',
      ],
    },
  ],
  stack: [
    {
      name: 'Typed Python & Node.js workers',
      why: 'Clean server orchestration combining Pydantic/Zod output schemas, structured tool execution, and predictable error recovery.',
    },
    {
      // CONFIRM: Confirm provider-adapter abstraction is standard in delivered AI workers.
      name: 'Commercial LLM & vision APIs',
      why: 'Swappable model adapters allow choosing the fastest, lowest-cost, zero-training API tier per task type without vendor lock-in.',
    },
    {
      name: 'PostgreSQL audit logs & SQL retrieval',
      why: 'Keeps business documents, prompt logs, confidence scores, and relational CRM tables inside one transactional store.',
    },
    {
      name: 'First-party admin takeover views',
      why: 'Gives human coordinators clean visibility into active threads, tool calls, and instant pause/resume overrides.',
    },
  ],
  // CONFIRM: Confirm typical 2-week AI workflow pilot structure for single-workflow deployments.
  timeline: [
    {
      label: 'Days 1–3',
      title: 'Workflow selection & sample dataset',
      body: 'Collect 20–50 real example emails, forms, or conversations and define strict pass/fail accuracy criteria.',
    },
    {
      label: 'Days 4–8',
      title: 'Schema, tools & shadow testing',
      body: 'Build extraction schemas and tool bindings, running side-by-side shadow tests against historical examples before live writes.',
    },
    {
      label: 'Days 9–12',
      title: 'Human queue & fallback integration',
      body: 'Wire confidence thresholds, staff takeover UI, quiet hours, and idempotent CRM API writes on staging.',
    },
    {
      label: 'Days 13–14+',
      title: 'Controlled production rollout',
      body: 'Go live on one high-value queue with token budgets enabled, audit every edge case, and tune monthly if needed.',
    },
  ],
  costDrivers: {
    title: 'Factors determining AI automation quote scope',
    status: 'Fixed build + optional care',
    steps: [
      { label: '01 · Inputs', title: 'Input formats & OCR', meta: 'Clean JSON vs messy PDFs, handwriting, photos' },
      { label: '02 · Actions', title: 'Read vs write tools', meta: 'Drafting replies vs mutating live ERP/calendar state' },
      { label: '03 · UI', title: 'Approval & takeover queue', meta: 'Using existing CRM vs custom staff dashboard' },
      { label: '04 · Care', title: 'Monthly tuning & evals', meta: 'Optional recurring contract for drift checks' },
    ],
  },
  processSummary: [
    'Pick one repetitive high-volume workflow and gather representative historical inputs.',
    'Benchmark schema extraction, tool execution, and retrieval reliability against test samples.',
    'Integrate with live calendars, CRMs, or databases behind validation and staff takeover gates.',
    'Monitor token usage, latency, and human override rates cleanly in production.',
  ],
  proofPillarId: 'crm-mobile',
  proofScreens: ['ai-kitty-concierge', 'admin-ai-chats'],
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
        'Focused automations and scoped pilots are delivered under a written fixed project quote tailored to your workflow scope—never hourly billing. Optional ongoing monitoring, prompt tuning, and model updates run on a transparent [monthly contract](/pricing).',
    },
    {
      question: 'How do you stop AI automations from hallucinating or making silent mistakes?',
      // CONFIRM: Confirm human-in-the-loop and schema validation practices.
      answer:
        'Every structured write must pass strict schema validation against your allowed fields, answers are grounded strictly in approved business rules, and low-confidence or sensitive updates route automatically to a human queue.',
    },
    {
      question: 'Is our company data used to train public AI models?',
      // CONFIRM: Confirm API data privacy posture.
      answer:
        'We configure commercial API endpoints where prompts and responses are excluded from public training corpora, and limit context payloads strictly to fields the workflow requires.',
    },
    {
      // CONFIRM: Confirm provider-adapter abstraction is standard in delivered AI workers.
      question: 'Which LLM providers do you support, and can we switch later?',
      answer:
        'Our workers abstract model calls behind clean provider adapters so you are not locked to a single vendor—allowing swaps as accuracy, latency, or token pricing improves.',
    },
    {
      question: 'Can staff pause the AI and take over a customer conversation manually?',
      answer:
        'Yes. Following the human takeover pattern shipped in [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio), coordinators can flip a thread to manual mode from the CRM console without resetting history.',
    },
    {
      question: 'When should we choose custom AI code instead of Zapier or n8n?',
      answer:
        'Keep Zapier or n8n for lightweight internal alerts. Move to custom code when writing to customer databases, enforcing complex schemas, handling file attachments, or needing human-in-the-loop approval UIs.',
    },
    {
      question: 'Can the automation run inside our own cloud infrastructure or private endpoints?',
      answer:
        'Yes. Orchestration workers, databases, and logs deploy inside infrastructure your company controls, keeping API keys and audit records inside your environment.',
    },
    {
      question: 'How do we verify ROI before rolling automation across the whole company?',
      answer:
        'Start with one clear queue—such as intake triage or booking concierge—measure staff time saved and override rates over the first two weeks, and only expand once metrics hold up.',
    },
  ],
  published: true,
};
