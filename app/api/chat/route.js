import {
  ALLOWED_LEAD_SLUGS,
  PROBO_CONTACT_EMAIL,
  PROBO_SYSTEM_PROMPT,
} from '../../../lib/probo-chat-knowledge.js';
import {
  appendChatMessage,
  createOrUpdateLead,
  upsertChatSession,
} from '../../../lib/crm-db.js';

const OPENAI_RESPONSES_URL = 'https://api.openai.com/v1/responses';
const DEFAULT_CHAT_MODEL = 'gpt-5.4-mini';
const UPSTREAM_TIMEOUT_MS = 18000;

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 20;

const MAX_HISTORY_MESSAGES = 10;
const MAX_USER_CHARS = 800;
const MAX_ASSISTANT_CHARS = 1200;
const MAX_PATHNAME_CHARS = 120;

const VALID_SLUGS = new Set(ALLOWED_LEAD_SLUGS);
const EMAIL_SCAN_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
const PHONE_SCAN_REGEX = /\+?\d[\d\s().-]{7,18}\d/g;
const PHONE_CONTEXT_REGEX =
  /\b(?:whatsapp|wa|phone|call|text|sms|mobile|cell|tel|number|reach|contact)\b/i;

const NAME_STOPWORDS = new Set([
  'looking',
  'building',
  'planning',
  'interested',
  'trying',
  'working',
  'hoping',
  'wondering',
  'asking',
  'reaching',
  'writing',
  'based',
  'located',
  'ready',
  'available',
  'happy',
  'open',
  'currently',
  'just',
  'also',
  'not',
  'sure',
  'here',
  'from',
  'at',
  'with',
  'in',
  'on',
  'the',
  'a',
  'an',
  'need',
  'want',
  'email',
  'phone',
  'whatsapp',
  'contact',
  'work',
]);

const GENERIC_EMAIL_PREFIXES = new Set([
  'info',
  'hello',
  'hi',
  'contact',
  'admin',
  'support',
  'sales',
  'team',
  'office',
  'ops',
  'billing',
  'careers',
  'hr',
  'marketing',
  'enquiries',
  'inquiries',
]);

// shortcut: in-memory rate-limit map resets on serverless cold start, upgrade to Redis/Upstash when scaling across multiple instances
const ipRequestLog = new Map();

const BASE_STREAM_HEADERS = {
  'Content-Type': 'text/plain; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Accel-Buffering': 'no',
};

const PROBO_FALLBACK_REPLY =
  `I'm temporarily unavailable for live chat right now, ` +
  `but our senior engineering and growth team can review your goals directly. ` +
  `Share your name and work email right below—or email ${PROBO_CONTACT_EMAIL}—and we'll send a tailored written scope within 1 business day.\n\n` +
  `[[LEAD:other|Project inquiry via Probo chat]]`;

function buildStreamHeaders(chatSessionId) {
  return chatSessionId
    ? { ...BASE_STREAM_HEADERS, 'X-Chat-Session-Id': chatSessionId }
    : BASE_STREAM_HEADERS;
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

function isRateLimited(ip) {
  const now = Date.now();
  if (ipRequestLog.size > 2000) {
    for (const [key, tsList] of ipRequestLog.entries()) {
      if (!tsList.length || now - tsList[tsList.length - 1] >= RATE_LIMIT_WINDOW_MS) {
        ipRequestLog.delete(key);
      }
    }
  }

  const timestamps = ipRequestLog.get(ip) || [];
  const recent = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipRequestLog.set(ip, recent);
  return false;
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

function toTitleCase(str) {
  return str
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}

function deriveNameFromEmail(email) {
  if (!email || !email.includes('@')) return '';
  const [localRaw, domainRaw] = email.split('@');
  const cleanLocal = localRaw.replace(/\d+$/g, '').trim();
  if (!cleanLocal) return '';

  if (GENERIC_EMAIL_PREFIXES.has(cleanLocal.toLowerCase())) {
    const domainLabel = (domainRaw || '').split('.')[0].replace(/[^a-zA-Z0-9]/g, '');
    return domainLabel.length >= 2 ? `${toTitleCase(domainLabel)} Team` : '';
  }

  const parts = cleanLocal
    .split(/[._+-]+/)
    .map((p) => p.replace(/[^a-zA-Z'’-]/g, ''))
    .filter((p) => p.length >= 2)
    .slice(0, 3);

  return parts.length > 0 ? toTitleCase(parts.join(' ')) : '';
}

function extractInlineLeadDetails(finalText, sanitizedMessages, pathname) {
  const raw = String(finalText || '');
  let email = '';

  EMAIL_SCAN_REGEX.lastIndex = 0;
  let emailMatch;
  while ((emailMatch = EMAIL_SCAN_REGEX.exec(raw)) !== null) {
    const candidate = emailMatch[0].toLowerCase();
    if (
      candidate !== PROBO_CONTACT_EMAIL &&
      !candidate.endsWith('@projektsvision.com') &&
      !candidate.endsWith('@projekts.vision')
    ) {
      email = candidate.slice(0, 254);
      break;
    }
  }

  let phone = '';
  const scrubbed = raw
    .replace(EMAIL_SCAN_REGEX, ' ')
    .replace(/https?:\/\/\S+/gi, ' ');
  const hasPhoneContext = PHONE_CONTEXT_REGEX.test(raw);
  const priorAssistantAskedContact = sanitizedMessages.some(
    (m) => m.role === 'assistant' && /\b(?:whatsapp|phone|work email)\b/i.test(m.content)
  );

  PHONE_SCAN_REGEX.lastIndex = 0;
  let phoneMatch;
  while ((phoneMatch = PHONE_SCAN_REGEX.exec(scrubbed)) !== null) {
    const candidate = phoneMatch[0].trim();
    const matchIndex = phoneMatch.index;
    const prevChar = matchIndex > 0 ? scrubbed[matchIndex - 1] : '';
    const afterSlice = scrubbed.slice(matchIndex + phoneMatch[0].length, matchIndex + phoneMatch[0].length + 18);

    if (/[$€£,]/.test(prevChar)) continue;
    if (/^(?:%|\s*(?:users|clicks|impressions|pages|urls|requests|rows|tokens)\b)/i.test(afterSlice)) {
      continue;
    }
    if (/^\d{4}\s*[-/.]\s*\d{1,2}(?:\s*[-/.]\s*\d{1,4})?$/.test(candidate)) {
      continue;
    }

    const digits = candidate.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 15) continue;

    const hasPlus = candidate.startsWith('+');
    const qualifies =
      hasPlus ||
      (digits.length >= 9 && (hasPhoneContext || Boolean(email))) ||
      (digits.length >= 10 && (/[().\s-]/.test(candidate) || priorAssistantAskedContact));

    if (qualifies) {
      phone = candidate.slice(0, 60);
      break;
    }
  }

  if (!email && !phone) {
    return null;
  }

  let name = '';
  const labeledName = raw.match(
    /\b(?:name\s*[:=-]\s*|my\s+name\s+is\s+|i\s+am\s+|i['’]m\s+|this\s+is\s+)([A-Za-z][a-zA-Z'’-]{1,24}(?:\s+(?!(?:and|my|our|at|from|with|email|work|phone|whatsapp|reach|on|here)\b)[A-Za-z][a-zA-Z'’-]{1,24}){0,2})/i
  );
  if (labeledName) {
    const words = labeledName[1].trim().split(/\s+/);
    if (words.length > 0 && !NAME_STOPWORDS.has(words[0].toLowerCase())) {
      name = toTitleCase(words.join(' ')).slice(0, 120);
    }
  }

  if (!name) {
    const leadingName = raw.match(
      /^\s*([A-Z][a-zA-Z'’-]{1,24}(?:\s+[A-Z][a-zA-Z'’-]{1,24}){0,2})\s*[,|—–-]\s*(?:[a-zA-Z0-9._%+-]+@|\+?\d)/
    );
    if (leadingName) {
      const firstWord = leadingName[1].trim().split(/\s+/)[0].toLowerCase();
      if (!NAME_STOPWORDS.has(firstWord)) {
        name = leadingName[1].trim().slice(0, 120);
      }
    }
  }

  if (!name && email) {
    name = deriveNameFromEmail(email);
  }

  const userTurnsText = sanitizedMessages
    .filter((m) => m.role === 'user')
    .map((m) => m.content.trim())
    .filter(Boolean)
    .join(' | ')
    .slice(0, 1600);

  return {
    name,
    email,
    phone,
    serviceSlug: inferServiceFromConversation(sanitizedMessages, pathname),
    brief: userTurnsText || raw.slice(0, 800),
  };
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
    .slice(-MAX_HISTORY_MESSAGES);

  const pathname = sanitizePathname(body?.pageContext?.pathname);
  const effectivePath = pathname || '/';
  const chatSessionId = sanitizeChatSessionId(body?.chatSessionId);
  const visitorId = sanitizeTokenId(body?.visitorId, 128);
  const sessionId = sanitizeTokenId(body?.sessionId, 128);
  const rawAttr = body?.attribution && typeof body.attribution === 'object' ? body.attribution : {};
  const referrer = sanitizeAttrStr(rawAttr.referrer, 500);
  const utmSource = sanitizeAttrStr(rawAttr.utmSource, 120);
  const utmMedium = sanitizeAttrStr(rawAttr.utmMedium, 120);
  const utmCampaign = sanitizeAttrStr(rawAttr.utmCampaign, 160);
  const rawDeviceType = sanitizeAttrStr(rawAttr.deviceType, 20).toLowerCase();
  const deviceType =
    rawDeviceType === 'mobile' || rawDeviceType === 'tablet' || rawDeviceType === 'desktop'
      ? rawDeviceType
      : inferDeviceFromUserAgent(request.headers.get('user-agent'));
  const country = getRequestCountry(request);

  const inferredService = inferServiceFromConversation(sanitizedMessages, effectivePath);

  // Persist user turn & deterministic inline lead extraction without ever blocking live chat on DB errors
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

    const inlineContact = extractInlineLeadDetails(finalText, sanitizedMessages, effectivePath);
    if (inlineContact) {
      createOrUpdateLead({
        source: 'probo_chat_inline',
        chatSessionId,
        visitorId,
        sessionId,
        name: inlineContact.name,
        email: inlineContact.email,
        phone: inlineContact.phone,
        serviceSlug: inlineContact.serviceSlug,
        brief: inlineContact.brief,
        requirements: {
          capturedVia: 'inline_chat_message',
          service: inlineContact.serviceSlug,
          summary: inlineContact.brief,
        },
        pagePath: effectivePath,
        referrer,
        utmSource,
        utmMedium,
        utmCampaign,
        deviceType,
        country,
      });
    }
  } catch (dbErr) {
    console.warn('[probo-chat] user-turn crm log warning:', dbErr?.message || 'DbWarning');
  }

  const apiKey = typeof process.env.OPENAI_API_KEY === 'string' ? process.env.OPENAI_API_KEY.trim() : '';

  if (!apiKey) {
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
    upstream = await fetch(OPENAI_RESPONSES_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        instructions: PROBO_SYSTEM_PROMPT,
        input,
        reasoning: { effort: 'none' },
        max_output_tokens: 420,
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

          if (parsed.captureTag && (parsed.captureTag.email || parsed.captureTag.phone)) {
            const fallbackBrief = sanitizedMessages
              .filter((m) => m.role === 'user')
              .map((m) => m.content.trim())
              .join(' | ')
              .slice(0, 1500);

            createOrUpdateLead({
              source: 'probo_chat_inline',
              chatSessionId,
              visitorId,
              sessionId,
              name: parsed.captureTag.name,
              email: parsed.captureTag.email,
              phone: parsed.captureTag.phone,
              serviceSlug: detectedService,
              brief: parsed.captureTag.summary || fallbackBrief,
              requirements: {
                capturedVia: 'probo_capture_tag',
                service: detectedService,
                summary: parsed.captureTag.summary || fallbackBrief,
              },
              pagePath: effectivePath,
              referrer,
              utmSource,
              utmMedium,
              utmCampaign,
              deviceType,
              country,
            });
          }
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

function stripFallbackText(raw) {
  return String(raw || '')
    .replace(/\s*\[\[(?:LEAD|CAPTURE):[\s\S]*$/i, '')
    .trim();
}
