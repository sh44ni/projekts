import type { BlogPost } from '../types';

export const aiGuardrailsPost: BlogPost = {
  slug: 'ai-workflow-automation-human-in-the-loop-guardrails',
  title: 'AI Workflow Automation With Human-in-the-Loop Guardrails',
  seoTitle: 'Human-in-the-Loop Guardrails: Safe AI Workflow Design',
  metaDescription:
    'Ship reliable AI workflow automation with human-in-the-loop guardrails: Zod schemas, 10-tool queues, idempotency keys, and Proposal Studio. Scope AI.',
  ogTitle: 'AI Workflow Automation With Human-in-the-Loop Guardrails',
  excerpt:
    'How to build reliable AI workflow automation using typed Zod and Pydantic schemas, interrupt-and-resume approval queues, version checks, and shadow evaluations.',
  category: 'Mobile & AI',
  cluster: 'Booking & AI',
  readingTime: '9 min read',
  publishedAt: '2026-11-14',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  author: 'zeeshan-khan',
  reviewedBy: 'umar-farooq',
  editorId: 'zeeshan-khan',
  primaryKeyword: 'human-in-the-loop guardrails',
  secondaryKeywords: [
    'AI workflow automation',
    'HITL approval queue architecture',
    'AI schema validation Zod Pydantic',
    'AI agent tool authorization',
    'shadow evaluation for AI workflows',
  ],
  searchIntent: 'informational',
  review: 'pending-sme',
  image: '/blog/covers/ai-guardrails-concierge.webp',
  ctaLabel: 'Scope a guarded AI workflow pilot',
  relatedServiceSlug: 'ai-automation',
  relatedServiceSlugs: ['ai-automation', 'custom-software-development', 'web-application-development'],
  relatedSolutionSlug: 'crm-lead-qualification-automation',
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'ai-automation',
  sources: [
    {
      label: 'OWASP Cheat Sheet Series — AI Agent Security Cheat Sheet.',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html',
      claim: 'Agent tool execution must separate model recommendations from server-enforced authorization and human approvals.',
    },
    {
      label: 'OWASP GenAI Security Project — Top 10 for Large Language Model Applications.',
      url: 'https://genai.owasp.org/llm-top-10/',
      claim: 'Untrusted user inputs and retrieved files can carry prompt injections and must never control tool permissions.',
    },
    {
      label: 'OpenAI Platform Documentation — Structured Outputs.',
      url: 'https://platform.openai.com/docs/guides/structured-outputs',
      claim: 'JSON Schema constraints align model outputs to typed structures, while application code still validates business rules.',
    },
    {
      label: 'Anthropic Documentation — Tool Use with Claude.',
      url: 'https://docs.anthropic.com/en/docs/build-with-claude/tool-use/overview',
      claim: 'Models return structured tool-use requests that host server code inspects, validates, and executes.',
    },
  ],
  evidence: [
    {
      type: 'diagram',
      ref: 'public/diagrams/ai-workflow-automation-human-in-the-loop-guardrails-pipeline.svg',
      note: 'Interrupt-and-resume human-in-the-loop guardrails pipeline separating model proposals, schema checks, approval queues, and SQL commits.',
    },
    {
      type: 'data',
      ref: '.local-seo/evidence/riseup.md',
      note: 'Rise Up Roofing AI + manual Proposal Studio (plans/proposal-studio-implementation.md, qa/proposal-studio/phase-10-report.md) verified across 13 PDF scenarios / 103 Letter pages and 189 passing tests as of Nov 30, 2026.',
    },
    {
      type: 'code',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Server-enforced isTakenOver thread lock and 10-tool schema boundaries shipped in Glitz & Glamour Studio (src/app/api/chat/route.ts).',
    },
  ],
  takeaways: [
    'Match AI autonomy to error cost: auto-commit low-risk internal tags, but pause quotes, contracts, and external sends in an approval queue.',
    'Show reviewers the raw source file alongside the AI draft, and recheck record version numbers on approval so old drafts never overwrite fresh edits.',
    'Shadow-test every new AI worker against 30+ real historical tickets before turning on live database writes.',
  ],
  diagram: {
    title: 'Interrupt-and-Resume HITL Pipeline',
    status: 'Engineering guide',
    steps: [
      { code: '01', title: 'Ingress Gate', detail: 'Attach idempotency key and strip secrets before prompt call.' },
      { code: '02', title: 'Typed Schema', detail: 'Parse Zod or Pydantic enums; compute all math on server.' },
      { code: '03', title: 'Approval Queue', detail: 'Pause high-impact drafts next to raw source documents.' },
      { code: '04', title: 'Version Commit', detail: 'Verify record version on sign-off and write audit row.' },
    ],
  },
  body: [
    {
      type: 'p',
      text: '**Human-in-the-loop guardrails** keep AI workflow automation safe by separating what a model suggests from what your server is allowed to execute. Let models classify notes, extract fields, and draft proposals inside strict Zod or Pydantic schemas. Pause high-impact quotes, contracts, and billing writes inside an approval queue before any database commit.',
    },
    {
      type: 'p',
      text: 'Almost every team hits the same wall with AI. A weekend demo parses five clean test emails fast. Then real traffic arrives: blurry PDFs, mixed languages, and double clicks on weak cell data. Without strict server guards, one model guess corrupts a quote or a CRM row.',
    },
    {
      type: 'p',
      text: 'In our [AI workflow automation](/services/ai-automation) and [custom software development](/services/custom-software-development) work, we treat models as untrusted parsers inside strict server code. Below is how to pick safe autonomy tiers, enforce schema and row-version locks, stop reviewer fatigue, and test queues in shadow mode.',
    },
    {
      type: 'h2',
      id: 'risk-by-volume-autonomy-matrix',
      text: 'Choosing autonomy tiers with a risk-by-volume workflow matrix',
    },
    {
      type: 'p',
      text: 'Putting human review in front of every small AI tag slows down your desk. Staff soon click Approve without reading. Yet skipping review on quotes or refunds invites bad losses. Score each task on how often it runs and what breaks when one guess goes wrong.',
    },
    {
      type: 'table',
      caption: 'Mapping operational workflows to three oversight models plus a manual-only boundary.',
      columns: ['Task tier', 'Operational examples', 'Oversight model', 'Required server boundary'],
      rows: [
        [
          'High volume · Low risk.',
          'Tagging support topics, summarizing internal call notes.',
          'Out-of-the-loop (auto-write).',
          'Strict enum schema + fallback `needs_triage` tag.',
        ],
        [
          'High volume · Medium risk.',
          'Lead routing, live slot checks, standard FAQ replies.',
          'Human-on-the-loop (live monitor).',
          'Scoped tools, rate caps, and 1-click `isTakenOver` mute.',
        ],
        [
          'Medium volume · High risk.',
          'Project estimates, client proposals, compliance document intake.',
          'Human-in-the-loop (interrupt queue).',
          'Persist draft + source evidence; require staff sign-off.',
        ],
        [
          'Low volume · Critical risk.',
          ' Refunds, tax ledger edits, legal contract terms, deletions.',
          'Strictly manual.',
          'Never expose destructive financial or legal tools to an LLM.',
        ],
      ],
    },
    {
      type: 'p',
      text: 'If your immediate goal is customer-facing scheduling rather than internal operations, read our pillar guide on [choosing an AI chatbot for bookings and lead qualification](/blog/ai-chatbot-for-bookings-lead-qualification-build-vs-buy). The rest of this guide focuses on backend pipelines, document queues, and staff review tools.',
    },
    {
      type: 'h2',
      id: 'four-human-in-the-loop-guardrails',
      text: 'Four human-in-the-loop guardrails every AI worker needs',
    },
    {
      type: 'p',
      text: 'Reliable automation never asks an LLM to police itself in a system prompt. Your application runtime enforces four deterministic gates around every model call:',
    },
    {
      type: 'image',
      src: '/diagrams/ai-workflow-automation-human-in-the-loop-guardrails-pipeline.svg',
      alt: 'Architecture diagram of human-in-the-loop guardrails gating AI workflow tool execution and approvals',
      caption:
        'Interrupt-and-resume pipeline: untrusted inputs pass through idempotency and Zod/Pydantic gates before splitting into low-risk auto-tags or human approval queues.',
      width: 1200,
      height: 675,
    },
    {
      type: 'h3',
      id: 'prompt-injection-and-permission-isolation',
      text: '1. Prompt-injection isolation and least-privilege tools',
    },
    {
      type: 'p',
      text: 'Uploaded PDFs, web forms, and emails hold untrusted text. As the [OWASP LLM Top 10](https://genai.owasp.org/llm-top-10/) warns, hidden notes inside a file can push a model to call extra tools or leak rows. Give each worker only the read fields needed for one job. Strip keys from prompts, and check user roles in server code per [OWASP AI Agent Security](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html).',
    },
    {
      type: 'h3',
      id: 'typed-schema-and-server-math',
      text: '2. Strict schema parsing and server-side math',
    },
    {
      type: 'p',
      text: 'Use [OpenAI Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs) or [Anthropic tool use](https://docs.anthropic.com/en/docs/build-with-claude/tool-use/overview), then check every payload again in Zod or Pydantic. Lock IDs to active database slugs and cap string lengths. Never let a model compute prices, tax, or margin. Let the model pick item slugs while your server runs the math.',
    },
    {
      type: 'h3',
      id: 'idempotency-and-rate-caps',
      text: '3. Webhook idempotency keys, token budgets, and quiet hours',
    },
    {
      type: 'p',
      text: 'Queue jobs and webhooks retry when networks drop. Hash the source event ID and step name into one idempotency key so retries never make duplicate tasks or burn double tokens. Set a 15-second timeout, check opt-out lists, and honor client timezone quiet hours.',
    },
    {
      type: 'h3',
      id: 'immutable-audit-trails',
      text: '4. Inspectable decision and diff logs',
    },
    {
      type: 'p',
      text: 'Save the model name, prompt version, raw tool JSON, reviewer ID, and human edits. That diff log serves as both your audit trail and your test suite for prompt updates.',
    },
    {
      type: 'h2',
      id: 'interrupt-and-resume-typescript-code',
      text: 'Implementing interrupt-and-resume approval queues in TypeScript',
    },
    {
      type: 'p',
      text: 'In an interrupt-and-resume flow, the worker never holds an open HTTP socket while waiting on staff. It writes a `PENDING_REVIEW` row to PostgreSQL with the draft and the lead’s current `version`, then exits. When staff click Approve hours later, checking `expectedLeadVersion` stops an old draft from overwriting fresh CRM edits:',
    },
    {
      type: 'code',
      lang: 'ts',
      caption: 'Interrupting high-impact AI proposals and checking optimistic concurrency on human approval.',
      code: `import { z } from 'zod';

const DraftProposalSchema = z.object({
  leadId: z.string().uuid(),
  catalogItemSlugs: z.array(z.string().min(1)).min(1).max(12),
  scopeSummary: z.string().max(600),
  missingFacts: z.array(z.string().max(120)),
});

export async function queueAiProposalForReview(rawDraft: unknown, sourceDocUrl: string) {
  const draft = DraftProposalSchema.parse(rawDraft);
  const lead = await db.lead.findUniqueOrThrow({
    where: { id: draft.leadId },
    select: { id: true, version: true },
  });

  // Server computes dollar totals from versioned catalog; LLM never sets prices
  const pricedLineItems = await priceItemsFromCatalog(draft.catalogItemSlugs);

  return db.approvalQueue.create({
    data: {
      leadId: lead.id,
      expectedLeadVersion: lead.version,
      sourceDocUrl,
      proposedPayload: { ...draft, pricedLineItems },
      status: 'PENDING_REVIEW',
    },
  });
}

export async function approveQueuedProposal(approvalId: string, reviewerUserId: string) {
  return db.$transaction(async (tx) => {
    const item = await tx.approvalQueue.findUniqueOrThrow({ where: { id: approvalId } });
    if (item.status !== 'PENDING_REVIEW') throw new Error('Already processed');

    const updated = await tx.lead.updateMany({
      where: { id: item.leadId, version: item.expectedLeadVersion },
      data: { version: { increment: 1 }, stage: 'estimate_building' },
    });

    if (updated.count === 0) {
      await tx.approvalQueue.update({
        where: { id: approvalId },
        data: { status: 'STALE_CONFLICT', reviewedBy: reviewerUserId },
      });
      return { status: 'conflict_reload_required' };
    }

    await tx.approvalQueue.update({
      where: { id: approvalId },
      data: { status: 'APPROVED', reviewedBy: reviewerUserId, reviewedAt: new Date() },
    });
    return { status: 'committed' };
  });
}`,
    },
    {
      type: 'h2',
      id: 'preventing-rubber-stamping-and-drift',
      text: 'Preventing reviewer rubber-stamping and stale state drift',
    },
    {
      type: 'p',
      text: 'A human queue fails when staff click Approve out of habit. Keep review screens sharp with four rules we use in [CRM lead qualification automation](/solutions/crm-lead-qualification-automation):',
    },
    {
      type: 'ul',
      items: [
        '**Show source files side by side:** Display the raw message, photo, or PDF right beside extracted fields.',
        '**Flag unknown fields:** Mark missing details (`budget: unknown`) instead of letting the model guess.',
        '**Set queue expiry:** Auto-expire or escalate unreviewed drafts after 24 to 48 hours.',
        '**Gate sign-off by role:** Let only authorized estimators or managers approve financial drafts.',
      ],
    },
    {
      type: 'h2',
      id: 'rise-up-proposal-studio-proof',
      text: 'Shipped proof: bounded AI drafting in Rise Up Proposal Studio',
    },
    {
      type: 'p',
      text: 'We built this split between fast AI drafts and strict server control for **Rise Up Roofing & Construction** (`riseuprac.com`), paired with our [roofing and construction CRM](/solutions/roofing-construction-crm) build (see more shipped systems on our [case studies hub](/case-studies)).',
    },
    {
      type: 'p',
      text: 'In Rise Up’s FastAPI `0.115.6`, PostgreSQL 16, and React `19.0.0` CRM (as of November 30, 2026), leads move across **5 macro stages** and **15 Kanban stages** with **24h to 168h SLA timers**. At `estimate_building`, staff open the **Intelligent Estimate & Proposal Studio**:',
    },
    {
      type: 'ul',
      items: [
        '**Scoped AI + manual authoring:** Staff draft proposal copy via the OpenAI Responses API or write pages by hand with drone photos and maps.',
        '**Server catalog & price math:** The model never guesses roof prices. Server `Estimate` models calculate `roof_squares`, `roof_pitch`, `stories`, `tearoff_layers`, `material_cost`, `labor_cost`, and versioned catalogs before staff share `/proposal/[id]`.',
        '**PDF & test parity gates:** Phase 10 kept Proposal Studio strictly to Estimates (leaving 7-page e-signed contracts on a deterministic wizard). Playwright Letter PDF parity passed **13 scenarios and 103 pages** alongside **145 backend and 44 frontend tests** as of November 30, 2026.',
      ],
    },
    {
      type: 'p',
      text: 'For live chats instead of proposals, we use one-click `isTakenOver` muting inside `/admin/chats` at Glitz & Glamour Studio (San Marcos, CA Suite 101).',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/admin-ai-chats.webp',
      alt: 'Glitz & Glamour Studio /admin/chats staff takeover console for live AI booking threads',
      caption:
        'The /admin/chats console in Glitz & Glamour Studio (illustrative preview data shown): staff inspect AI conversation logs and mute automated replies in one click with isTakenOver.',
      width: 1200,
      height: 750,
    },
    {
      type: 'h2',
      id: 'nocode-vs-typed-ai-workers',
      text: 'Zapier, Make, and n8n vs typed custom AI workers',
    },
    {
      type: 'p',
      text: 'Visual workflow builders are great for internal prototypes. Once AI steps touch customer records or quotes, typed backend workers pay off quickly:',
    },
    {
      type: 'table',
      caption: 'Comparing visual iPaaS builders against custom TypeScript or Python AI workers.',
      columns: ['Engineering need', 'Visual iPaaS (Zapier / Make / n8n)', 'Typed custom worker (TS / Python)'],
      rows: [
        [
          'Internal Slack or email alerts.',
          'Fastest setup; great for low-risk digests.',
          'Unneeded unless part of a larger app.',
        ],
        [
          'Schema & version checks.',
          'Fragile JSON nodes; weak concurrency locks.',
          'Compile-time types, Zod/Pydantic, and SQL transactions.',
        ],
        [
          'Human review UI.',
          'Clunky links out to external sheets or forms.',
          'Inline side-by-side approval queue inside your CRM.',
        ],
        [
          'Automated regression tests.',
          'Manual click-testing after prompt edits.',
          'CI test suites running 30+ fixture cases per commit.',
        ],
        [
          'Scaling unit cost.',
          'Per-task platform tiers + LLM API bill.',
          'Your existing server + raw LLM token usage only.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'shadow-evaluation-and-checklist',
      text: 'Shadow-mode evaluation and pre-launch safety checklist',
    },
    {
      type: 'p',
      text: 'Never turn a new AI worker straight onto live writes on day one. Run a two-week pilot in three steps:',
    },
    {
      type: 'ol',
      items: [
        '**Offline fixture test (30–50 real samples):** Run past messy PDFs and forms through your parser to check schema pass rates.',
        '**Shadow mode on live traffic:** Save AI drafts silently in PostgreSQL while staff work normally, then compare outputs.',
        '**Guarded launch:** Open the approval queue to staff, track edit rates, and expand only after overrides settle.',
      ],
    },
    {
      type: 'p',
      text: 'We scope initial AI pilots under a written [fixed project quote](/pricing) with zero hourly billing and 100% code handover—see our [custom software development cost guide](/blog/how-much-does-custom-software-development-cost). Optional prompt testing and model updates run on a flat monthly plan.',
    },
    {
      type: 'h2',
      id: 'sources',
      text: 'Sources',
    },
    {
      type: 'ul',
      items: [
        '[OWASP Cheat Sheet Series — AI Agent Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) — Separating model suggestions from server execution authority.',
        '[OWASP GenAI Security Project — Top 10 for Large Language Model Applications](https://genai.owasp.org/llm-top-10/) — Prompt injection and excessive agency defenses.',
        '[OpenAI Platform Documentation — Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs) — Enforcing strict JSON Schema adherence on responses.',
        '[Anthropic Documentation — Tool Use with Claude](https://docs.anthropic.com/en/docs/build-with-claude/tool-use/overview) — Client-executed tool call architecture and validation.',
      ],
    },
    {
      type: 'cta',
      title: 'Automate one high-friction queue without risking bad data',
      text: 'Share 25 sample inputs from the workflow slowing down your desk. We will map the exact Zod schemas, approval screen, and fixed pilot quote.',
      ctaLabel: 'Scope an AI workflow pilot',
      href: '/contact?service=ai-automation',
    },
  ],
  faqs: [
    {
      question: 'What is the difference between human-in-the-loop and human-on-the-loop guardrails?',
      answer:
        'Human-in-the-loop pauses inside an approval queue until staff review and sign off on the draft. Human-on-the-loop lets bounded, low-risk actions run while staff watch live logs and hold a one-click override (`isTakenOver`).',
    },
    {
      question: 'Why is OpenAI Structured Outputs or JSON mode not enough by itself?',
      answer:
        'JSON Schema checks field types, not business rules. Your server still must check user roles, verify active catalog IDs, compute price math, and block stale edits with row-version checks.',
    },
    {
      question: 'How do you stop prompt injection inside uploaded PDFs or emails?',
      answer:
        'Treat every client text field and file as untrusted input. Never give a parser broad database tools, strip secrets from prompts, and enforce permissions in backend code.',
    },
    {
      question: 'What happens if an upstream LLM API times out or fails schema parsing?',
      answer:
        'Use strict timeouts and an idempotency key. If the provider stays down or fails parsing, route the raw input into your manual staff queue so zero leads drop.',
    },
    {
      question: 'How do you price a guarded AI workflow automation pilot?',
      answer:
        'We scope the first workflow, schema checks, and approval UI under a written fixed project quote with zero hourly billing and full code handover. Optional ongoing monitoring runs on a flat monthly plan.',
    },
  ],
  published: true,
};
