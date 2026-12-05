import {
  ALLOWED_LEAD_SLUGS,
  PROBO_CONTACT_EMAIL,
  PROBO_SYSTEM_PROMPT,
} from '../../../../../lib/probo-chat-knowledge.js';
import { getPublicCatalog, isPricingApproved } from '../../../../../lib/catalog-public.js';
import {
  appendChatMessage,
  getChatProfile,
  upsertChatProfile,
  upsertChatSession,
} from '../../../../../lib/crm-db.js';
import { buildV2DeveloperContext, PROBO_V2_SYSTEM_PROMPT } from '../../../../../lib/probo-agent/prompt-v2.js';
import { replyTokenBudget } from '../../../../../lib/probo-conversation.js';
import { MAX_CARDS_PER_TURN } from '../../../../../lib/probo-agent/schemas.js';
import {
  buildChatAuthCookie,
  executeProboTool,
  generateSessionSecret,
  getChatSessionTtlDays,
  hashSessionSecret,
  MAX_TOOL_CALLS_PER_TURN,
  MAX_TOOL_ITERATIONS,
  PROBO_V2_TOOLS,
  verifyChatSessionCookie,
} from '../../../../../lib/probo-agent/tools.js';

const OPENAI_RESPONSES_URL = 'https://api.openai.com/v1/responses';
const DEFAULT_CHAT_MODEL = 'gpt-5.4-mini';
const UPSTREAM_TIMEOUT_MS = 18000;
const UPSTREAM_TIMEOUT_MS_V2 = 20000;

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const SESSION_RATE_LIMIT_MAX_REQUESTS = 15;

const MAX_HISTORY_MESSAGES = 10;
const MAX_HISTORY_MESSAGES_V2 = 12;
const MAX_USER_CHARS = 800;
const MAX_ASSISTANT_CHARS = 1200;
const MAX_PATHNAME_CHARS = 120;

const VALID_SLUGS = new Set(ALLOWED_LEAD_SLUGS);

// shortcut: in-memory rate-limit maps reset on serverless cold start, upgrade to Redis/Upstash when scaling across multiple instances
const ipRequestLog = new Map();
const sessionRequestLog = new Map();

const BASE_STREAM_HEADERS = {
  'Content-Type': 'text/plain; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Accel-Buffering': 'no',
};

const V2_STREAM_HEADERS = {
  'Content-Type': 'application/x-ndjson; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Accel-Buffering': 'no',
};

const PROBO_FALLBACK_REPLY =
  `I'm temporarily unavailable for live chat right now, ` +
  `but our senior engineering and growth team can review your goals directly. ` +
  `Share your name and work email right below—or email ${PROBO_CONTACT_EMAIL}—and we'll send a tailored written scope within 1 business day.\n\n` +
  `[[LEAD:other|Project inquiry via Probo chat]]`;

const PROBO_V2_FALLBACK_REPLY =
  `Live advisor chat is temporarily offline right now, ` +
  `but our team can review your business goals directly. Click "Talk to our team" above or email ${PROBO_CONTACT_EMAIL} and we'll reply within 1 business day.`;

function resolveResponsesEndpoint() {
  const rawOverride =
    typeof process.env.PROBO_OPENAI_BASE_URL === 'string'
      ? process.env.PROBO_OPENAI_BASE_URL.trim()
      : '';
  if (!rawOverride) {
    return { url: OPENAI_RESPONSES_URL, isLoopbackOverride: false };
  }
  try {
    const parsed = new URL(rawOverride);
    const host = parsed.hostname.toLowerCase();
    const isLoopback =
      host === '127.0.0.1' || host === 'localhost' || host === '::1' || host === '[::1]';
    if (!isLoopback || (parsed.protocol !== 'http:' && parsed.protocol !== 'https:')) {
      console.warn('[probo-chat] ignoring non-loopback PROBO_OPENAI_BASE_URL override');
      return { url: OPENAI_RESPONSES_URL, isLoopbackOverride: false };
    }
    const cleanBase = rawOverride.replace(/\/+$/, '');
    const targetUrl = cleanBase.endsWith('/responses')
      ? cleanBase
      : cleanBase.endsWith('/v1')
        ? `${cleanBase}/responses`
        : `${cleanBase}/v1/responses`;
    return { url: targetUrl, isLoopbackOverride: true };
  } catch {
    return { url: OPENAI_RESPONSES_URL, isLoopbackOverride: false };
  }
}

function buildStreamHeaders(chatSessionId, extraHeaders = {}) {
  const headers = { ...BASE_STREAM_HEADERS, ...extraHeaders };
  if (chatSessionId) headers['X-Chat-Session-Id'] = chatSessionId;
  return headers;
}

function buildV2StreamHeaders(chatSessionId, setCookieHeader = '') {
  const headers = { ...V2_STREAM_HEADERS };
  if (chatSessionId) headers['X-Chat-Session-Id'] = chatSessionId;
  if (setCookieHeader) headers['Set-Cookie'] = setCookieHeader;
  return headers;
}

function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

function getRequestCountry(request) {
  const raw =
    request.headers.get('x-vercel-ip-country') ||
    request.headers.get('cf-ipcountry') ||
    '';
  return raw.trim().slice(0, 60);
}

function inferDeviceFromUserAgent(uaRaw) {
  const ua = String(uaRaw || '');
  if (/ipad|tablet/i.test(ua)) return 'tablet';
  if (/mobi|iphone|android/i.test(ua)) return 'mobile';
  return 'desktop';
}

function checkRateLimitMap(logMap, key, maxRequests) {
  const now = Date.now();
  if (logMap.size > 2000) {
    for (const [k, tsList] of logMap.entries()) {
      if (!tsList.length || now - tsList[tsList.length - 1] >= RATE_LIMIT_WINDOW_MS) {
        logMap.delete(k);
      }
    }
  }

  const timestamps = logMap.get(key) || [];
  const recent = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= maxRequests) {
    logMap.set(key, recent);
    return true;
  }

  recent.push(now);
  logMap.set(key, recent);
  return false;
}

function isRateLimited(ip) {
  return checkRateLimitMap(ipRequestLog, ip, RATE_LIMIT_MAX_REQUESTS);
}

function isSessionRateLimited(chatSessionId) {
  if (!chatSessionId) return false;
  return checkRateLimitMap(sessionRequestLog, chatSessionId, SESSION_RATE_LIMIT_MAX_REQUESTS);
}

function sanitizePathname(rawPathname) {
  if (typeof rawPathname !== 'string') return '';
  const base = rawPathname.trim().split(/[?#]/)[0].slice(0, MAX_PATHNAME_CHARS);
  if (!base.startsWith('/')) return '';
  const cleaned = base.replace(/[^a-zA-Z0-9/_.-]/g, '');
  return cleaned.startsWith('/') ? cleaned : '';
}

function sanitizeChatSessionId(raw) {
  if (typeof raw === 'string') {
    const cleaned = raw.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
    if (cleaned.length >= 4) return cleaned;
  }
  return `cs_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

function sanitizeTokenId(raw, maxLen = 128) {
  if (typeof raw !== 'string') return '';
  return raw.trim().replace(/[^a-zA-Z0-9_.:-]/g, '').slice(0, maxLen);
}

function sanitizeAttrStr(raw, maxLen = 160) {
  if (typeof raw !== 'string') return '';
  return raw.trim().slice(0, maxLen);
}

function normalizeServiceSlug(raw) {
  if (typeof raw !== 'string') return 'other';
  const s = raw.trim().toLowerCase();
  if (VALID_SLUGS.has(s)) return s;
  if (s === 'seo') return 'search-engine-optimization';
  if (s === 'paid-ads' || s === 'google-ads' || s === 'meta-ads') return 'paid-advertising';
  if (s === 'mvp') return 'mvp-development';
  if (s === 'ai' || s === 'automation') return 'ai-automation';
  if (s === 'design' || s === 'ui-ux') return 'product-design';
  if (s === 'web' || s === 'web-app') return 'web-application-development';
  if (s === 'mobile' || s === 'mobile-app') return 'mobile-app-development';
  if (s === 'custom-software' || s === 'software') return 'custom-software-development';
  return 'other';
}

function inferServiceFromConversation(messages, pathname) {
  if (pathname && pathname.startsWith('/services/')) {
    const routeSlug = normalizeServiceSlug(pathname.split('/')[2] || '');
    if (routeSlug !== 'other') return routeSlug;
  }
  const combined = messages
    .filter((m) => m.role === 'user')
    .map((m) => m.content)
    .join(' \n ')
    .toLowerCase();

  if (/\b(ios|android|react native|flutter|expo|apple wallet|google wallet|mobile app)\b/.test(combined)) {
    return 'mobile-app-development';
  }
  if (/\b(mvp|6[- ]week|startup|pitch deck)\b/.test(combined)) {
    return 'mvp-development';
  }
  if (/\b(ai|llm|openai|rag|agent|automate|automation|human-in-the-loop|pdf|invoice)\b/.test(combined)) {
    return 'ai-automation';
  }
  if (/\b(seo|search console|organic|indexing|json-ld|core web vitals)\b/.test(combined)) {
    return 'search-engine-optimization';
  }
  if (/\b(google ads|meta ads|paid ads|ppc|roas|capi|ad spend)\b/.test(combined)) {
    return 'paid-advertising';
  }
  if (/\b(figma|ui\/ux|ux audit|design system|wireframe|product design)\b/.test(combined)) {
    return 'product-design';
  }
  if (/\b(customer portal|web app|next\.js|dashboard|booking platform)\b/.test(combined)) {
    return 'web-application-development';
  }
  if (/\b(erp|internal portal|ops portal|custom software|two-way|webhook|spreadsheet|crm)\b/.test(combined)) {
    return 'custom-software-development';
  }
  return 'other';
}

function cleanPlaceholderField(val) {
  if (!val || typeof val !== 'string') return '';
  const trimmed = val.trim();
  if (/^(?:empty|none|null|n\/a|na|unknown|-)$/i.test(trimmed)) return '';
  return trimmed;
}

function parseAssistantOutputTags(fullText) {
  const raw = String(fullText || '');
  let leadTag = null;
  let captureTag = null;

  const leadMatch = raw.match(/\[\[LEAD:\s*([^|\]]+?)(?:\|\s*([^\]]*?))?\s*\]\]/i);
  if (leadMatch) {
    leadTag = {
      raw: leadMatch[0],
      slug: normalizeServiceSlug(leadMatch[1]),
      summary: (leadMatch[2] || '').trim().slice(0, 1000),
    };
  }

  const captureMatch = raw.match(/\[\[CAPTURE:([^\]]+)\]\]/i);
  if (captureMatch) {
    const parsed = {
      raw: captureMatch[0],
      name: '',
      email: '',
      phone: '',
      service: 'other',
      summary: '',
    };
    for (const seg of captureMatch[1].split('|')) {
      const eq = seg.indexOf('=');
      if (eq === -1) continue;
      const key = seg.slice(0, eq).trim().toLowerCase();
      const val = cleanPlaceholderField(seg.slice(eq + 1));
      if (key === 'name') {
        parsed.name = val.slice(0, 120);
      } else if (key === 'email') {
        const lower = val.toLowerCase();
        if (
          /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lower) &&
          lower !== PROBO_CONTACT_EMAIL &&
          !lower.endsWith('@projektsvision.com')
        ) {
          parsed.email = lower.slice(0, 254);
        }
      } else if (key === 'phone') {
        const digits = val.replace(/\D/g, '');
        if (digits.length >= 8 && digits.length <= 15) {
          parsed.phone = val.slice(0, 60);
        }
      } else if (key === 'service') {
        parsed.service = normalizeServiceSlug(val);
      } else if (key === 'summary') {
        parsed.summary = val.slice(0, 1000);
      }
    }
    captureTag = parsed;
  }

  const visibleText = raw
    .replace(/\s*\[\[(?:LEAD|CAPTURE):[\s\S]*$/i, '')
    .trim();

  return {
    visibleText,
    leadTag,
    captureTag,
    rawTag: captureTag?.raw || leadTag?.raw || '',
  };
}

function fallbackResponse(chatSessionId, startMs) {
  try {
    const parsed = parseAssistantOutputTags(PROBO_FALLBACK_REPLY);
    appendChatMessage({
      chatSessionId,
      role: 'assistant',
      visibleContent: parsed.visibleText,
      rawTag: parsed.rawTag,
      latencyMs: Math.max(1, Date.now() - startMs),
    });
  } catch {
    // Never fail live fallback due to SQLite logging
  }
  return new Response(PROBO_FALLBACK_REPLY, {
    status: 200,
    headers: buildStreamHeaders(chatSessionId),
  });
}

function fallbackV2Response(chatSessionId, startMs, setCookieHeader = '') {
  try {
    appendChatMessage({
      chatSessionId,
      role: 'assistant',
      visibleContent: PROBO_V2_FALLBACK_REPLY,
      latencyMs: Math.max(1, Date.now() - startMs),
    });
  } catch {
    // Never fail live fallback due to SQLite logging
  }
  const ndjson =
    JSON.stringify({ type: 'text_delta', delta: PROBO_V2_FALLBACK_REPLY }) +
    '\n' +
    JSON.stringify({ type: 'done', chatSessionId, cards: [], fallback: true }) +
    '\n';
  return new Response(ndjson, {
    status: 200,
    headers: buildV2StreamHeaders(chatSessionId, setCookieHeader),
  });
}

function enqueueSseLine(rawLine, controller, encoder, state) {
  const line = rawLine.trim();
  if (!line.startsWith('data:')) return;

  const payload = line.slice(5).trim();
  if (!payload || payload === '[DONE]') return;

  try {
    const event = JSON.parse(payload);
    if (
      event?.type === 'response.output_text.delta' &&
      typeof event.delta === 'string' &&
      event.delta.length > 0
    ) {
      state.emittedAnyText = true;
      state.fullOutputText += event.delta;
      controller.enqueue(encoder.encode(event.delta));
    } else if (
      event?.type === 'response.completed' &&
      Number.isFinite(event?.response?.usage?.output_tokens)
    ) {
      state.outputTokens = Number(event.response.usage.output_tokens);
    }
  } catch {
    // Ignore partial/comment frames safely
  }
}

function stripFallbackText(raw) {
  return String(raw || '')
    .replace(/\s*\[\[(?:LEAD|CAPTURE):[\s\S]*$/i, '')
    .trim();
}

function extractTextFromResponseOutput(output = []) {
  const parts = [];
  for (const item of output) {
    if (item?.type === 'message' && Array.isArray(item.content)) {
      for (const block of item.content) {
        if ((block?.type === 'output_text' || block?.type === 'text') && typeof block.text === 'string') {
          parts.push(block.text);
        }
      }
    }
  }
  return parts.join('');
}

async function consumeV2UpstreamIteration(upstream, emitNdjson) {
  const contentType = (upstream.headers?.get?.('content-type') || '').toLowerCase();
  const functionCalls = [];
  const callById = new Map();
  let outputText = '';
  let outputTokens = 0;

  const registerCall = (item) => {
    if (!item || item.type !== 'function_call' || !item.name) return;
    const callId = item.call_id || item.id || `call_${functionCalls.length + 1}`;
    const existing = callById.get(callId);
    const normalized = {
      type: 'function_call',
      call_id: callId,
      name: item.name,
      arguments: typeof item.arguments === 'string' ? item.arguments : JSON.stringify(item.arguments || {}),
    };
    if (existing) {
      existing.name = normalized.name;
      existing.arguments = normalized.arguments;
    } else {
      callById.set(callId, normalized);
      functionCalls.push(normalized);
    }
  };

  if (contentType.includes('application/json')) {
    const json = await upstream.json();
    const output = Array.isArray(json?.output) ? json.output : [];
    for (const item of output) {
      if (item?.type === 'function_call') {
        registerCall(item);
      }
    }
    const text =
      (typeof json?.output_text === 'string' && json.output_text) ||
      extractTextFromResponseOutput(output);
    if (text) {
      outputText += text;
      emitNdjson({ type: 'text_delta', delta: text });
    }
    if (Number.isFinite(json?.usage?.output_tokens)) {
      outputTokens = Number(json.usage.output_tokens);
    }
    return { functionCalls, outputText, outputTokens };
  }

  if (!upstream.body || typeof upstream.body.getReader !== 'function') {
    const text = await upstream.text();
    if (text) {
      outputText += text;
      emitNdjson({ type: 'text_delta', delta: text });
    }
    return { functionCalls, outputText, outputTokens };
  }

  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let streamedAnyDelta = false;

  const processFrame = (rawLine) => {
    const line = rawLine.trim();
    if (!line.startsWith('data:')) return;
    const payload = line.slice(5).trim();
    if (!payload || payload === '[DONE]') return;

    try {
      const event = JSON.parse(payload);
      if (
        event?.type === 'response.output_text.delta' &&
        typeof event.delta === 'string' &&
        event.delta.length > 0
      ) {
        streamedAnyDelta = true;
        outputText += event.delta;
        emitNdjson({ type: 'text_delta', delta: event.delta });
      } else if (event?.type === 'response.output_item.done' && event.item?.type === 'function_call') {
        registerCall(event.item);
      } else if (event?.type === 'response.completed') {
        const resp = event.response || {};
        if (Array.isArray(resp.output)) {
          for (const item of resp.output) {
            if (item?.type === 'function_call') registerCall(item);
          }
          if (!streamedAnyDelta) {
            const full = extractTextFromResponseOutput(resp.output);
            if (full) {
              outputText += full;
              emitNdjson({ type: 'text_delta', delta: full });
            }
          }
        }
        if (Number.isFinite(resp?.usage?.output_tokens)) {
          outputTokens = Number(resp.usage.output_tokens);
        }
      }
    } catch {
      // Ignore malformed SSE comment/chunk safely
    }
  };

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let nl;
    while ((nl = buffer.indexOf('\n')) !== -1) {
      const line = buffer.slice(0, nl);
      buffer = buffer.slice(nl + 1);
      processFrame(line);
    }
  }
  buffer += decoder.decode();
  if (buffer.trim()) processFrame(buffer);

  return { functionCalls, outputText, outputTokens };
}

async function handleAdvisorV2Post({
  request,
  body,
  requestStartMs,
  sanitizedMessages,
  finalText,
  pathname,
  effectivePath,
  rawChatSessionId,
  chatSessionId,
  visitorId,
  sessionId,
  utmSource,
  deviceType,
  country,
  inferredService,
}) {
  if (isSessionRateLimited(chatSessionId)) {
    return Response.json(
      {
        ok: false,
        message: `Too many messages in this chat session. Please wait a few minutes or email ${PROBO_CONTACT_EMAIL}.`,
      },
      { status: 429 }
    );
  }

  let setCookieHeader = '';
  let sessionSecretHash = '';
  let expiresAtIso = '';

  const authCheck = rawChatSessionId ? verifyChatSessionCookie(request, chatSessionId) : { exists: false };

  if (authCheck.exists) {
    if (!authCheck.authorized) {
      return Response.json(
        {
          ok: false,
          message: 'Unauthorized or expired chat session.',
        },
        { status: 403 }
      );
    }
    sessionSecretHash = authCheck.profile.session_secret_hash;
    expiresAtIso = authCheck.profile.expires_at || '';
  } else {
    const newSecret = generateSessionSecret();
    sessionSecretHash = hashSessionSecret(newSecret);
    const ttlDays = getChatSessionTtlDays();
    expiresAtIso = new Date(Date.now() + ttlDays * 86400 * 1000).toISOString();
    upsertChatProfile({
      chatSessionId,
      sessionSecretHash,
      profile: {},
      expiresAt: expiresAtIso,
    });
    setCookieHeader = buildChatAuthCookie(request, newSecret, ttlDays);
  }

  try {
    upsertChatSession({
      id: chatSessionId,
      visitorId,
      sessionId,
      pathname: effectivePath,
      detectedService: inferredService,
      deviceType,
      country,
      utmSource,
    });
    appendChatMessage({
      chatSessionId,
      role: 'user',
      visibleContent: finalText,
    });
  } catch (dbErr) {
    console.warn('[probo-chat-v2] user-turn crm log warning:', dbErr?.message || 'DbWarning');
  }

  const { url: responsesUrl, isLoopbackOverride } = resolveResponsesEndpoint();
  const apiKey =
    typeof process.env.OPENAI_API_KEY === 'string' ? process.env.OPENAI_API_KEY.trim() : '';

  if (!apiKey && !isLoopbackOverride) {
    return fallbackV2Response(chatSessionId, requestStartMs, setCookieHeader);
  }

  const pricingApproved = isPricingApproved();
  const profileRow = getChatProfile(chatSessionId);
  const pageContextObj =
    body?.pageContext && typeof body.pageContext === 'object' ? { ...body.pageContext } : {};
  pageContextObj.pathname = effectivePath;
  if (utmSource && !pageContextObj.utmSource) pageContextObj.utmSource = utmSource;

  const catalog = getPublicCatalog({ pricingApproved });
  if (effectivePath.startsWith('/services/')) {
    const slug = effectivePath.slice('/services/'.length).split('/')[0];
    const svc = catalog.services.find((s) => s.id === slug);
    if (svc) {
      pageContextObj.serviceId = svc.id;
      pageContextObj.relatedVendorIds = svc.relatedVendorIds;
    }
  }

  const devContext = buildV2DeveloperContext({
    pageContext: pageContextObj,
    calcSummary: body?.calcSummary || pageContextObj.calcSummary || null,
    profile: profileRow?.profile || null,
    attribution: { utmSource },
    pricingApproved,
  });

  const conversationInput = [
    { role: 'developer', content: devContext },
    ...sanitizedMessages.map((m) => ({ role: m.role, content: m.content })),
  ];

  const model =
    (typeof process.env.OPENAI_CHAT_MODEL === 'string' && process.env.OPENAI_CHAT_MODEL.trim()) ||
    DEFAULT_CHAT_MODEL;

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const emittedCards = [];
      const seenCardKeys = new Set();
      let fullVisibleText = '';
      let totalOutputTokens = 0;
      let totalToolCalls = 0;
      let currentInput = [...conversationInput];

      const emitNdjson = (obj) => {
        controller.enqueue(encoder.encode(`${JSON.stringify(obj)}\n`));
      };

      const pushCard = (card) => {
        if (!card || emittedCards.length >= MAX_CARDS_PER_TURN) return;
        const key = `${card.type}:${card.packageId || card.caseId || card.calculationId || card.reportId || card.resourceId || ''}`;
        if (seenCardKeys.has(key)) return;
        seenCardKeys.add(key);
        emittedCards.push(card);
        emitNdjson({ type: 'card', card });
      };

      try {
        for (let iter = 0; iter <= MAX_TOOL_ITERATIONS; iter += 1) {
          const allowTools = iter < MAX_TOOL_ITERATIONS && totalToolCalls < MAX_TOOL_CALLS_PER_TURN;
          const payload = {
            model,
            instructions: PROBO_V2_SYSTEM_PROMPT,
            input: currentInput,
            ...(allowTools ? { tools: PROBO_V2_TOOLS } : {}),
            reasoning: { effort: 'none' },
            max_output_tokens: allowTools ? 700 : replyTokenBudget(finalText),
            store: false,
            stream: true,
          };

          const upstream = await fetch(responsesUrl, {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${apiKey || 'local-eval-mock'}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
            signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS_V2),
          });

          if (!upstream.ok) {
            throw new Error(`Upstream HTTP ${upstream.status}`);
          }

          const iterResult = await consumeV2UpstreamIteration(upstream, (ev) => {
            if (ev.type === 'text_delta') {
              fullVisibleText += ev.delta;
            }
            emitNdjson(ev);
          });
          totalOutputTokens += iterResult.outputTokens || 0;

          if (!iterResult.functionCalls.length || !allowTools) {
            break;
          }

          const remainingBudget = MAX_TOOL_CALLS_PER_TURN - totalToolCalls;
          const batchCalls = iterResult.functionCalls.slice(0, remainingBudget);
          if (batchCalls.length === 0) break;

          const nextInput = [...currentInput];
          for (const call of batchCalls) {
            totalToolCalls += 1;
            let parsedArgs = {};
            try {
              parsedArgs = call.arguments ? JSON.parse(call.arguments) : {};
            } catch {
              parsedArgs = {};
            }

            const toolOutcome = await executeProboTool(call.name, parsedArgs, {
              chatSessionId,
              sessionSecretHash,
              expiresAt: expiresAtIso,
              pricingApproved,
              consentDeclined: body?.consentDeclined === true,
            });

            for (const c of toolOutcome.cards || []) {
              pushCard(c);
            }

            nextInput.push({
              type: 'function_call',
              call_id: call.call_id,
              name: call.name,
              arguments: call.arguments,
            });
            nextInput.push({
              type: 'function_call_output',
              call_id: call.call_id,
              output: JSON.stringify(toolOutcome.result),
            });
          }

          currentInput = nextInput;
        }

        if (!fullVisibleText.trim() && emittedCards.length === 0) {
          fullVisibleText = PROBO_V2_FALLBACK_REPLY;
          emitNdjson({ type: 'text_delta', delta: PROBO_V2_FALLBACK_REPLY });
        }

        emitNdjson({
          type: 'done',
          chatSessionId,
          cards: emittedCards,
          usage: { outputTokens: totalOutputTokens },
        });
      } catch (err) {
        console.warn('[probo-chat-v2] stream error:', err?.message || err?.name || 'StreamError');
        if (!fullVisibleText.trim()) {
          fullVisibleText = PROBO_V2_FALLBACK_REPLY;
          emitNdjson({ type: 'text_delta', delta: PROBO_V2_FALLBACK_REPLY });
        }
        emitNdjson({
          type: 'error',
          message: 'Live response interrupted — you can retry or talk directly to our team.',
        });
        emitNdjson({
          type: 'done',
          chatSessionId,
          cards: emittedCards,
          usage: { outputTokens: totalOutputTokens },
        });
      } finally {
        try {
          const latencyMs = Math.max(1, Date.now() - requestStartMs);
          const cleanText = stripFallbackText(fullVisibleText) || PROBO_V2_FALLBACK_REPLY;
          appendChatMessage({
            chatSessionId,
            role: 'assistant',
            visibleContent: cleanText,
            latencyMs,
            approxTokens:
              totalOutputTokens > 0
                ? totalOutputTokens
                : Math.max(1, Math.ceil(cleanText.length / 4)),
          });
        } catch (dbErr) {
          console.warn('[probo-chat-v2] assistant-turn crm log warning:', dbErr?.message || 'DbWarning');
        }
        controller.close();
      }
    },
  });

  return new Response(stream, {
    status: 200,
    headers: buildV2StreamHeaders(chatSessionId, setCookieHeader),
  });
}

export async function POST(request) {
  const requestStartMs = Date.now();
  const clientIp = getClientIp(request);

  if (isRateLimited(clientIp)) {
    return Response.json(
      {
        ok: false,
        message: `Too many chat requests from this connection. Please wait a few minutes or email us directly at ${PROBO_CONTACT_EMAIL}.`,
      },
      { status: 429 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      {
        ok: false,
        message: 'Invalid JSON request payload.',
      },
      { status: 400 }
    );
  }

  if (!Array.isArray(body?.messages) || body.messages.length === 0) {
    return Response.json(
      {
        ok: false,
        message: 'Please enter a message to start chatting.',
      },
      { status: 400 }
    );
  }

  // Strip any injected system/developer/tool roles at the trust boundary
  const roleFiltered = body.messages.filter(
    (msg) => msg && (msg.role === 'user' || msg.role === 'assistant')
  );

  if (roleFiltered.length === 0) {
    return Response.json(
      {
        ok: false,
        message: 'Please include a valid user message.',
      },
      { status: 400 }
    );
  }

  const finalRaw = roleFiltered[roleFiltered.length - 1];
  const finalText = typeof finalRaw.content === 'string' ? finalRaw.content.trim() : '';

  if (finalRaw.role !== 'user' || finalText.length === 0) {
    return Response.json(
      {
        ok: false,
        message: 'Please enter a non-empty question or project note.',
      },
      { status: 400 }
    );
  }

  const isAdvisorV2 = process.env.PROBO_ADVISOR_V2 === 'true';
  const historyCap = isAdvisorV2 ? MAX_HISTORY_MESSAGES_V2 : MAX_HISTORY_MESSAGES;

  const sanitizedMessages = roleFiltered
    .map((msg) => {
      const text = typeof msg.content === 'string' ? msg.content.trim() : '';
      if (!text) return null;
      const cap = msg.role === 'user' ? MAX_USER_CHARS : MAX_ASSISTANT_CHARS;
      return {
        role: msg.role,
        content: text.length > cap ? text.slice(0, cap) : text,
      };
    })
    .filter(Boolean)
    .slice(-historyCap);

  const pathname = sanitizePathname(body?.pageContext?.pathname);
  const effectivePath = pathname || '/';
  const rawChatSessionId =
    typeof body?.chatSessionId === 'string' ? body.chatSessionId.trim() : '';
  const chatSessionId = sanitizeChatSessionId(body?.chatSessionId);
  const visitorId = sanitizeTokenId(body?.visitorId, 128);
  const sessionId = sanitizeTokenId(body?.sessionId, 128);
  const rawAttr = body?.attribution && typeof body.attribution === 'object' ? body.attribution : {};
  const utmSource = sanitizeAttrStr(rawAttr.utmSource, 120);
  const rawDeviceType = sanitizeAttrStr(rawAttr.deviceType, 20).toLowerCase();
  const deviceType =
    rawDeviceType === 'mobile' || rawDeviceType === 'tablet' || rawDeviceType === 'desktop'
      ? rawDeviceType
      : inferDeviceFromUserAgent(request.headers.get('user-agent'));
  const country = getRequestCountry(request);

  const inferredService = inferServiceFromConversation(sanitizedMessages, effectivePath);

  if (isAdvisorV2) {
    return handleAdvisorV2Post({
      request,
      body,
      requestStartMs,
      sanitizedMessages,
      finalText,
      pathname,
      effectivePath,
      rawChatSessionId,
      chatSessionId,
      visitorId,
      sessionId,
      utmSource,
      deviceType,
      country,
      inferredService,
    });
  }

  // Persist user turn safely without ever blocking live chat on DB errors.
  // R1 consent hotfix: silent automatic lead creation (extractInlineLeadDetails -> createOrUpdateLead)
  // is disabled until explicit R2 user consent is collected (lead_consents). Leads are created only
  // when a user explicitly submits the visible handoff form (/api/contact with source: 'probo_chat_card').
  try {
    upsertChatSession({
      id: chatSessionId,
      visitorId,
      sessionId,
      pathname: effectivePath,
      detectedService: inferredService,
      deviceType,
      country,
      utmSource,
    });
    appendChatMessage({
      chatSessionId,
      role: 'user',
      visibleContent: finalText,
    });
  } catch (dbErr) {
    console.warn('[probo-chat] user-turn crm log warning:', dbErr?.message || 'DbWarning');
  }

  const { url: responsesUrl, isLoopbackOverride } = resolveResponsesEndpoint();
  const apiKey = typeof process.env.OPENAI_API_KEY === 'string' ? process.env.OPENAI_API_KEY.trim() : '';

  if (!apiKey && !isLoopbackOverride) {
    return fallbackResponse(chatSessionId, requestStartMs);
  }

  const input = [];
  if (pathname) {
    input.push({
      role: 'developer',
      content: `Visitor current page: ${pathname}`,
    });
  }
  for (const msg of sanitizedMessages) {
    input.push({
      role: msg.role,
      content: msg.content,
    });
  }

  const model =
    (typeof process.env.OPENAI_CHAT_MODEL === 'string' && process.env.OPENAI_CHAT_MODEL.trim()) ||
    DEFAULT_CHAT_MODEL;

  let upstream;
  try {
    upstream = await fetch(responsesUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey || 'local-eval-mock'}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        instructions: PROBO_SYSTEM_PROMPT,
        input,
        reasoning: { effort: 'none' },
        max_output_tokens: replyTokenBudget(finalText),
        store: false,
        stream: true,
      }),
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
  } catch (err) {
    console.warn('[probo-chat] upstream request error:', err?.name || 'FetchError');
    return fallbackResponse(chatSessionId, requestStartMs);
  }

  if (!upstream.ok || !upstream.body) {
    console.warn('[probo-chat] upstream non-ok status:', upstream.status);
    return fallbackResponse(chatSessionId, requestStartMs);
  }

  const reader = upstream.body.getReader();
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  const stream = new ReadableStream({
    async start(controller) {
      const state = {
        emittedAnyText: false,
        fullOutputText: '',
        outputTokens: 0,
      };
      let buffer = '';

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          let newlineIndex;
          while ((newlineIndex = buffer.indexOf('\n')) !== -1) {
            const rawLine = buffer.slice(0, newlineIndex);
            buffer = buffer.slice(newlineIndex + 1);
            enqueueSseLine(rawLine, controller, encoder, state);
          }
        }

        buffer += decoder.decode();
        if (buffer.trim()) {
          enqueueSseLine(buffer, controller, encoder, state);
        }

        if (!state.emittedAnyText) {
          state.fullOutputText = PROBO_FALLBACK_REPLY;
          controller.enqueue(encoder.encode(PROBO_FALLBACK_REPLY));
        }
      } catch (err) {
        console.warn('[probo-chat] stream interrupted:', err?.name || 'StreamError');
        if (!state.emittedAnyText) {
          state.fullOutputText = PROBO_FALLBACK_REPLY;
          controller.enqueue(encoder.encode(PROBO_FALLBACK_REPLY));
        }
      } finally {
        try {
          const latencyMs = Math.max(1, Date.now() - requestStartMs);
          const parsed = parseAssistantOutputTags(state.fullOutputText);
          const visibleContent = parsed.visibleText || stripFallbackText(state.fullOutputText);

          appendChatMessage({
            chatSessionId,
            role: 'assistant',
            visibleContent,
            rawTag: parsed.rawTag,
            latencyMs,
            approxTokens:
              state.outputTokens > 0
                ? state.outputTokens
                : Math.max(1, Math.ceil(visibleContent.length / 4)),
          });

          const detectedService =
            parsed.captureTag?.service && parsed.captureTag.service !== 'other'
              ? parsed.captureTag.service
              : parsed.leadTag?.slug && parsed.leadTag.slug !== 'other'
                ? parsed.leadTag.slug
                : inferredService;

          const extractedRequirements =
            parsed.captureTag?.summary || parsed.leadTag?.summary || '';

          if (
            detectedService !== 'other' ||
            extractedRequirements ||
            parsed.captureTag?.email ||
            parsed.captureTag?.phone
          ) {
            upsertChatSession({
              id: chatSessionId,
              visitorId,
              sessionId,
              pathname: effectivePath,
              detectedService,
              extractedRequirements,
              extractedName: parsed.captureTag?.name || '',
              extractedEmail: parsed.captureTag?.email || '',
              extractedPhone: parsed.captureTag?.phone || '',
              deviceType,
              country,
              utmSource,
            });
          }

          // R1 consent hotfix: automatic silent lead creation on [[CAPTURE:...]] tags is disabled
          // until explicit R2 consent tracking (lead_consents) ships. Explicit leads are written
          // only via the visible handoff card submission (/api/contact, source: 'probo_chat_card').
        } catch (dbErr) {
          console.warn('[probo-chat] assistant-turn crm log warning:', dbErr?.message || 'DbWarning');
        }

        controller.close();
      }
    },
    cancel() {
      reader.cancel().catch(() => {});
    },
  });

  return new Response(stream, {
    status: 200,
    headers: buildStreamHeaders(chatSessionId),
  });
}
