'use client';

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SERVICES_SUMMARY } from '../../content/services-summary';
import { trackTransformationEvent } from '../../lib/analytics';
import { PROBO_CONTACT_EMAIL, STARTER_PROMPTS_BY_CONTEXT } from '../../lib/probo-chat-knowledge';
import ProboAdvisorCards from './ProboAdvisorCards';
import ProboReportModal from './ProboReportModal';
import './probo-chat.css';

const IS_V2 = process.env.NEXT_PUBLIC_PROBO_ADVISOR_V2 === 'true';

const STORAGE_KEY_R1 = 'pv_probo_chat_v1';
const STORAGE_KEY_R2 = 'pv_probo_chat_v2';
const CALC_SHARE_STORAGE_KEY = 'pv_calc_share_v1';
const VISITOR_STORAGE_KEY = 'pv_vid';
const SESSION_STORAGE_KEY = 'pv_sid';
const ATTR_STORAGE_KEY = 'pv_attr';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const CLIENT_REFERRAL_LABELS = {
  glitz: 'Glitz & Glamour Studio',
  'glitz-and-glamour': 'Glitz & Glamour Studio',
  riseup: 'Rise Up Roofing & Construction',
  'rise-up': 'Rise Up Roofing & Construction',
  alghawali: 'Al Ghawali Manpower Services',
  himalaya: 'Himalaya Security Services',
  thinkontrip: 'Think On Trip',
  opulique: 'Opulique Oman',
};

let memoryVisitorId = '';
let memorySessionId = '';

const VALID_SERVICE_SLUGS = new Set([
  ...SERVICES_SUMMARY.map(s => s.slug),
  'other',
]);

const SERVICE_LABEL_BY_SLUG = new Map([
  ...SERVICES_SUMMARY.map(s => [s.slug, s.title]),
  ['other', 'Combined roadmap'],
]);

const SERVICE_SLUG_ALIASES = {
  seo: 'search-engine-optimization',
  'search-engine-optimization': 'search-engine-optimization',
  'paid-ads': 'paid-advertising',
  'paid-advertising': 'paid-advertising',
  'google-ads': 'paid-advertising',
  'meta-ads': 'paid-advertising',
  mvp: 'mvp-development',
  'mvp-development': 'mvp-development',
  ai: 'ai-automation',
  automation: 'ai-automation',
  'ai-automation': 'ai-automation',
  design: 'product-design',
  'ui-ux': 'product-design',
  'product-design': 'product-design',
  web: 'web-application-development',
  'web-app': 'web-application-development',
  'web-application-development': 'web-application-development',
  mobile: 'mobile-app-development',
  'mobile-app': 'mobile-app-development',
  'mobile-app-development': 'mobile-app-development',
  'custom-software': 'custom-software-development',
  'custom-software-development': 'custom-software-development',
};

const DEFAULT_FALLBACK_STARTERS = [
  'We want to launch a startup MVP in ~6 weeks — how do we start?',
  'Can you automate a manual document or ops workflow with human review?',
  'Share real client results from Glitz & Glamour Studio',
  'How do you scope custom software and pricing?',
];

const V2_DEFAULT_GREETING =
  "Hi! I'm Probo 👋 I can help you find ways to grow your business, simplify your work or spend less on software. What kind of business do you run?";

const V2_DEFAULT_STARTERS = [
  'Get my business online',
  'Attract more customers',
  'Reduce software costs',
  'Simplify everyday work',
  "Explore what you've built",
];

const WELCOME_BY_SERVICE = {
  'custom-software-development':
    "Hi — I'm Probo. Tell me what systems, roles, or manual handoffs your team wants to unify, and I'll map an architecture and rollout plan.",
  'web-application-development':
    "Hi — I'm Probo. Share the customer portal, booking platform, or dashboard you're planning, and I'll outline stack, roles, and next steps.",
  'mobile-app-development':
    "Hi — I'm Probo. Tell me about your iOS and Android product goals, and I'll help compare cross-platform vs native and store launch scope.",
  'mvp-development':
    "Hi — I'm Probo. Share your startup idea or core user workflow, and I'll help isolate a lean ~6-week MVP scope built to keep.",
  'ai-automation':
    "Hi — I'm Probo. Describe the document bottleneck or manual routing slowing your team down, and I'll map human-in-the-loop guardrails.",
  'product-design':
    "Hi — I'm Probo. Tell me whether you're prototyping a new product or redesigning a live app, and I'll outline flows, Figma handoff, and scope.",
  'search-engine-optimization':
    "Hi — I'm Probo. Share your domain or organic growth goals, and I'll outline technical SEO diagnostics, schema, and commercial search architecture.",
  'paid-advertising':
    "Hi — I'm Probo. Tell me about your Google Search or Meta Ads goals, and I'll help align landing flows and verified server-side attribution.",
};

const WELCOME_BY_SECTION = {
  home: "Hi — I'm Probo. Share what you're building, automating, or scaling, and I'll help map architecture, timeline, or growth next steps.",
  caseStudies:
    "Hi — I'm Probo. Ask how we architected Glitz & Glamour Studio's platform, Wallet loyalty stamps, or technical SEO growth — or how it maps to your build.",
  blog: "Hi — I'm Probo. Have a question on software scope drivers, MVP architecture, AI guardrails, or growth attribution? Ask away.",
  about:
    "Hi — I'm Probo. Ask how our senior engineering & growth leads run discovery, milestone builds, and handover — zero SDR handoffs.",
};

function generateRandomToken(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

function createChatSessionId() {
  return generateRandomToken('cs');
}

function sanitizeStoredChatId(raw) {
  if (typeof raw !== 'string') return '';
  const cleaned = raw.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  return cleaned.length >= 4 ? cleaned : '';
}

function detectClientDeviceType() {
  if (typeof window === 'undefined') return 'desktop';
  const w = window.innerWidth || 1280;
  if (w <= 768) return 'mobile';
  if (w <= 1024 && window.matchMedia?.('(pointer: coarse)').matches) return 'tablet';
  return 'desktop';
}

function readClientTelemetry() {
  if (typeof window === 'undefined') {
    return {
      visitorId: '',
      sessionId: '',
      attribution: {
        referrer: '',
        utmSource: '',
        utmMedium: '',
        utmCampaign: '',
        deviceType: 'desktop',
      },
    };
  }

  let visitorId = '';
  try {
    visitorId = localStorage.getItem(VISITOR_STORAGE_KEY) || '';
    if (!visitorId) {
      visitorId = generateRandomToken('v');
      localStorage.setItem(VISITOR_STORAGE_KEY, visitorId);
    }
  } catch {
    if (!memoryVisitorId) memoryVisitorId = generateRandomToken('v');
    visitorId = memoryVisitorId;
  }

  let sessionId = '';
  try {
    sessionId = sessionStorage.getItem(SESSION_STORAGE_KEY) || '';
    if (!sessionId) {
      sessionId = generateRandomToken('s');
      sessionStorage.setItem(SESSION_STORAGE_KEY, sessionId);
    }
  } catch {
    if (!memorySessionId) memorySessionId = generateRandomToken('s');
    sessionId = memorySessionId;
  }

  let storedAttr = null;
  try {
    const rawAttr = sessionStorage.getItem(ATTR_STORAGE_KEY);
    if (rawAttr) {
      storedAttr = JSON.parse(rawAttr);
    }
  } catch {
    storedAttr = null;
  }

  let liveParams = null;
  try {
    liveParams = new URLSearchParams(window.location.search || '');
  } catch {
    liveParams = null;
  }

  const referrer =
    (typeof storedAttr?.referrer === 'string' && storedAttr.referrer) ||
    (typeof document !== 'undefined' ? document.referrer || '' : '');
  const utmSource =
    (typeof storedAttr?.utmSource === 'string' && storedAttr.utmSource) ||
    liveParams?.get('utm_source') ||
    '';
  const utmMedium =
    (typeof storedAttr?.utmMedium === 'string' && storedAttr.utmMedium) ||
    liveParams?.get('utm_medium') ||
    '';
  const utmCampaign =
    (typeof storedAttr?.utmCampaign === 'string' && storedAttr.utmCampaign) ||
    liveParams?.get('utm_campaign') ||
    '';

  return {
    visitorId,
    sessionId,
    attribution: {
      referrer: referrer.slice(0, 500),
      utmSource: utmSource.slice(0, 120),
      utmMedium: utmMedium.slice(0, 120),
      utmCampaign: utmCampaign.slice(0, 160),
      deviceType: detectClientDeviceType(),
    },
  };
}

function readCalculatorShareSummary() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage?.getItem(CALC_SHARE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) return null;
    return parsed;
  } catch {
    return null;
  }
}

function dispatchAnalyticsEvent(detail) {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(new CustomEvent('projekts:analytics', { detail }));
  } catch {
    // Ignore CustomEvent errors in restricted environments
  }
}

function normalizeLeadSlug(raw) {
  if (!raw || typeof raw !== 'string') return 'other';
  const cleaned = raw.trim().toLowerCase();
  const mapped = SERVICE_SLUG_ALIASES[cleaned] || cleaned;
  return VALID_SERVICE_SLUGS.has(mapped) ? mapped : 'other';
}

function inferRouteService(pathname) {
  if (!pathname || typeof pathname !== 'string') return 'other';
  if (pathname.startsWith('/services/')) {
    const slug = pathname.split('/')[2] || '';
    const normalized = normalizeLeadSlug(slug);
    if (normalized !== 'other') return normalized;
  }
  return 'other';
}

function resolveSharedStarters(pathname, fallbackStarters) {
  if (!STARTER_PROMPTS_BY_CONTEXT || typeof STARTER_PROMPTS_BY_CONTEXT !== 'object') {
    return fallbackStarters;
  }
  const clean = (pathname || '/').split(/[?#]/)[0].replace(/\/+$/, '') || '/';
  if (Array.isArray(STARTER_PROMPTS_BY_CONTEXT[clean])) {
    return STARTER_PROMPTS_BY_CONTEXT[clean];
  }
  if (clean.startsWith('/services/')) {
    const slug = clean.split('/')[2] || '';
    if (Array.isArray(STARTER_PROMPTS_BY_CONTEXT[slug])) {
      return STARTER_PROMPTS_BY_CONTEXT[slug];
    }
  }
  if (clean.startsWith('/case-studies') && Array.isArray(STARTER_PROMPTS_BY_CONTEXT['/case-studies'])) {
    return STARTER_PROMPTS_BY_CONTEXT['/case-studies'];
  }
  if (clean.startsWith('/blog') && Array.isArray(STARTER_PROMPTS_BY_CONTEXT['/blog'])) {
    return STARTER_PROMPTS_BY_CONTEXT['/blog'];
  }
  if (clean.startsWith('/about') && Array.isArray(STARTER_PROMPTS_BY_CONTEXT['/about'])) {
    return STARTER_PROMPTS_BY_CONTEXT['/about'];
  }
  return Array.isArray(STARTER_PROMPTS_BY_CONTEXT['/'])
    ? STARTER_PROMPTS_BY_CONTEXT['/']
    : fallbackStarters;
}

function getRouteContext(pathname, utmSource = '', entryContext = null) {
  if (!IS_V2) {
    const p = pathname || '/';
    let welcome = WELCOME_BY_SECTION.home;
    if (p.startsWith('/services/')) {
      const slug = p.split('/')[2] || '';
      if (WELCOME_BY_SERVICE[slug]) welcome = WELCOME_BY_SERVICE[slug];
    } else if (p.startsWith('/case-studies')) {
      welcome = WELCOME_BY_SECTION.caseStudies;
    } else if (p.startsWith('/blog')) {
      welcome = WELCOME_BY_SECTION.blog;
    } else if (p.startsWith('/about')) {
      welcome = WELCOME_BY_SECTION.about;
    }
    return {
      welcome,
      starters: resolveSharedStarters(p, DEFAULT_FALLBACK_STARTERS),
    };
  }

  const cleanRef = String(utmSource || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
  if (cleanRef && CLIENT_REFERRAL_LABELS[cleanRef]) {
    const refName = CLIENT_REFERRAL_LABELS[cleanRef];
    return {
      welcome: `Hi! I'm Probo 👋 Welcome from ${refName}. We built their custom platform — tell me about your own business, and I can help you explore getting online, attracting customers, or cutting software costs.`,
      starters: V2_DEFAULT_STARTERS,
    };
  }

  const p = pathname || '/';
  const ctxType = entryContext?.contextType || '';

  if (ctxType === 'package' || p.startsWith('/pricing')) {
    return {
      welcome:
        "Hi! I'm Probo 👋 Tell me what stage your business is at, and I'll help you compare our fixed-scope paths, monthly care, or a custom quote.",
      starters: [
        'Which starting path fits a small business website?',
        'How do fixed project quotes work?',
        'When should we keep our existing software instead?',
        "Explore what you've built",
      ],
    };
  }
  if (ctxType === 'case-study' || p.startsWith('/case-studies')) {
    return {
      welcome:
        "Hi! I'm Probo 👋 Ask how our shipped client systems work in practice — or tell me about your business so I can suggest a practical fit.",
      starters: [
        'How did Glitz & Glamour replace loyalty SaaS with Wallet passes?',
        'How does Rise Up Roofing manage enquiries and proposals?',
        'How does Telal Al-Bidaya handle bilingual contracts and ledgers?',
        'Compare this to my business',
      ],
    };
  }
  if (entryContext?.source === 'calculator' || p.startsWith('/tools')) {
    return {
      welcome:
        "Hi! I'm Probo 👋 Share your current tools or calculator numbers, and I'll give you an honest read on when keeping SaaS beats building custom.",
      starters: [
        'Review my software costs',
        'When is keeping low-cost SaaS smarter?',
        'What ongoing hosting and cert costs still apply?',
        'Reduce software costs',
      ],
    };
  }
  if (
    p.startsWith('/services/search-engine-optimization') ||
    p.startsWith('/services/paid-advertising') ||
    p.startsWith('/services/nextjs-seo-audit')
  ) {
    return {
      welcome:
        "Hi! I'm Probo 👋 Tell me how customers find you today, and I'll outline practical local SEO, technical fixes, or Google & Meta Ads next steps.",
      starters: [
        'Attract more customers',
        'How do local SEO and Google Ads work together?',
        'Share real search results from your work',
        'How do monthly growth plans work?',
      ],
    };
  }
  if (
    p.startsWith('/services/custom-software-development') ||
    p.startsWith('/services/ai-automation') ||
    p.startsWith('/solutions')
  ) {
    return {
      welcome:
        "Hi! I'm Probo 👋 Tell me what spreadsheets, manual handoffs, or per-seat tools slow your team down, and I'll map simpler options.",
      starters: [
        'Simplify everyday work',
        'Reduce software costs',
        'How do AI assistants include staff takeover?',
        'Who owns the code and data?',
      ],
    };
  }
  if (p.startsWith('/contact')) {
    return {
      welcome:
        "Hi! I'm Probo 👋 Prefer to talk through options before submitting the form? Tell me what kind of business you run and your top priority.",
      starters: V2_DEFAULT_STARTERS,
    };
  }

  return {
    welcome: V2_DEFAULT_GREETING,
    starters: V2_DEFAULT_STARTERS,
  };
}

export function stripLeadTag(text, isStreaming = false) {
  if (!text || typeof text !== 'string') return '';
  let cleaned = text.replace(/\s*\[\[(?:LEAD|CAPTURE):[\s\S]*$/i, '');
  if (isStreaming) {
    cleaned = cleaned.replace(
      /\s*\[(?:\[(?:L(?:E(?:A(?:D)?)?)?|C(?:A(?:P(?:T(?:U(?:R(?:E)?)?)?)?)?)?)?)?$/i,
      ''
    );
  }
  return cleaned;
}

export function extractCompletedLeadTag(text) {
  if (!text || typeof text !== 'string') return null;
  const match = text.match(/\[\[LEAD:([^|\]]+)(?:\|([^\]]*))?\]\]/i);
  if (!match) return null;
  return {
    slug: normalizeLeadSlug(match[1]),
    summary: (match[2] || '').trim(),
  };
}

function cleanCaptureField(val) {
  if (!val || typeof val !== 'string') return '';
  const trimmed = val.trim();
  if (/^(?:empty|none|null|n\/a|na|unknown|-)$/i.test(trimmed)) return '';
  return trimmed;
}

export function extractCompletedCaptureTag(text) {
  if (!text || typeof text !== 'string') return null;
  const match = text.match(/\[\[CAPTURE:([^\]]+)\]\]/i);
  if (!match) return null;

  const result = {
    name: '',
    email: '',
    phone: '',
    service: 'other',
    summary: '',
  };

  for (const part of match[1].split('|')) {
    const eqIdx = part.indexOf('=');
    if (eqIdx === -1) continue;
    const key = part.slice(0, eqIdx).trim().toLowerCase();
    const rawVal = cleanCaptureField(part.slice(eqIdx + 1));
    if (key === 'name') {
      result.name = rawVal.slice(0, 120);
    } else if (key === 'email') {
      const lower = rawVal.toLowerCase();
      if (
        EMAIL_REGEX.test(lower) &&
        lower !== PROBO_CONTACT_EMAIL &&
        !lower.endsWith('@projektsvision.com')
      ) {
        result.email = lower.slice(0, 254);
      }
    } else if (key === 'phone') {
      const digits = rawVal.replace(/\D/g, '');
      if (digits.length >= 8 && digits.length <= 15) {
        result.phone = rawVal.slice(0, 60);
      }
    } else if (key === 'service') {
      result.service = normalizeLeadSlug(rawVal);
    } else if (key === 'summary') {
      result.summary = rawVal.slice(0, 1000);
    }
  }

  return result;
}

const BASE_INLINE_TOKEN_PATTERN =
  /\[([^\]]+)\]\((\/(?:services|case-studies|blog|about|solutions|tools|pricing|contact)(?:\/[a-zA-Z0-9-_#?=&]*)?)\)|\*\*([^*]+)\*\*|(?<![\w/])(\/(?:services|case-studies|blog|solutions|tools)(?:\/[a-zA-Z0-9-_]+)?|\/about|\/pricing|\/contact)(?![a-zA-Z0-9-_])/;
const ESCAPED_CONTACT_EMAIL = PROBO_CONTACT_EMAIL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const INLINE_TOKEN_REGEX = new RegExp(
  `${BASE_INLINE_TOKEN_PATTERN.source}|(${ESCAPED_CONTACT_EMAIL})`,
  'g'
);

function renderInlineNodes(line, keyPrefix) {
  const nodes = [];
  let lastIndex = 0;
  let match;
  let tokenIdx = 0;

  INLINE_TOKEN_REGEX.lastIndex = 0;
  while ((match = INLINE_TOKEN_REGEX.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }
    const tokenKey = `${keyPrefix}-t-${tokenIdx++}`;
    if (match[1] && match[2]) {
      nodes.push(
        <Link key={tokenKey} href={match[2]} className="probo-chat-inline-link">
          {match[1]}
        </Link>
      );
    } else if (match[3]) {
      nodes.push(<strong key={tokenKey}>{match[3]}</strong>);
    } else if (match[4]) {
      nodes.push(
        <Link key={tokenKey} href={match[4]} className="probo-chat-inline-link">
          {match[4]}
        </Link>
      );
    } else if (match[5]) {
      nodes.push(
        <a key={tokenKey} href={`mailto:${match[5]}`} className="probo-chat-inline-link">
          {match[5]}
        </a>
      );
    }
    lastIndex = INLINE_TOKEN_REGEX.lastIndex;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }
  return nodes;
}

function renderFormattedMessage(text) {
  if (!text) return null;
  const lines = text.split(/\r?\n/);
  const blocks = [];
  let currentParagraph = [];
  let currentList = [];

  const flushParagraph = () => {
    if (currentParagraph.length === 0) return;
    const joined = currentParagraph.join(' ');
    const idx = blocks.length;
    blocks.push(
      <p key={`p-${idx}`} className="probo-chat-p">
        {renderInlineNodes(joined, `p-${idx}`)}
      </p>
    );
    currentParagraph = [];
  };

  const flushList = () => {
    if (currentList.length === 0) return;
    const idx = blocks.length;
    const items = currentList;
    blocks.push(
      <ul key={`ul-${idx}`} className="probo-chat-list">
        {items.map((item, i) => (
          <li key={`li-${idx}-${i}`}>{renderInlineNodes(item, `li-${idx}-${i}`)}</li>
        ))}
      </ul>
    );
    currentList = [];
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushParagraph();
      flushList();
      continue;
    }
    const bulletMatch = trimmed.match(/^(?:[-*•])\s+(.+)$/);
    if (bulletMatch) {
      flushParagraph();
      currentList.push(bulletMatch[1]);
    } else {
      flushList();
      currentParagraph.push(trimmed);
    }
  }
  flushParagraph();
  flushList();

  return blocks;
}

function ProboAvatar({ size = 40 }) {
  return (
    <span className="probo-chat-avatar-wrap" aria-hidden="true">
      <picture className="probo-chat-avatar-pic">
        <source srcSet="/probo-avatar.webp" type="image/webp" />
        <img
          src="/probo-avatar.png"
          alt=""
          width={size}
          height={size}
          decoding="async"
          className="probo-chat-avatar-img"
        />
      </picture>
      <span className="probo-chat-status-dot" />
    </span>
  );
}

export default function ProboChatWidget({ initialOpenPayload = null }) {
  const pathname = usePathname() || '/';
  const panelId = useId();
  const nameFieldId = useId();
  const emailFieldId = useId();
  const phoneFieldId = useId();
  const serviceFieldId = useId();
  const briefFieldId = useId();

  const [entryContext, setEntryContext] = useState(() =>
    initialOpenPayload && typeof initialOpenPayload === 'object' ? initialOpenPayload : null
  );
  const [utmSourceState, setUtmSourceState] = useState('');

  const routeContext = useMemo(
    () => getRouteContext(pathname, utmSourceState, entryContext),
    [pathname, utmSourceState, entryContext]
  );
  const defaultServiceForRoute = useMemo(() => inferRouteService(pathname), [pathname]);

  const [isOpen, setIsOpen] = useState(Boolean(initialOpenPayload));
  const [introHidden, setIntroHidden] = useState(false);
  const [motionDisabled, setMotionDisabled] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [visualViewportHeight, setVisualViewportHeight] = useState(0);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [chatSessionId, setChatSessionId] = useState('');
  const [lastFailedPrompt, setLastFailedPrompt] = useState('');
  const [completedAnnouncement, setCompletedAnnouncement] = useState('');
  const [userScrolledUp, setUserScrolledUp] = useState(false);

  const [activeReportId, setActiveReportId] = useState('');
  const [reportModalOpen, setReportModalOpen] = useState(false);

  const [leadOpen, setLeadOpen] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadService, setLeadService] = useState(defaultServiceForRoute);
  const [leadBrief, setLeadBrief] = useState('');
  const [leadHoneypot, setLeadHoneypot] = useState('');
  const [leadErrors, setLeadErrors] = useState({});
  const [leadFormError, setLeadFormError] = useState('');

  // R2 explicit consent toggles
  const [shareReport, setShareReport] = useState(true);
  const [shareTranscript, setShareTranscript] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [consentConfirmed, setConsentConfirmed] = useState(false);

  const launcherRef = useRef(null);
  const composerRef = useRef(null);
  const bodyScrollRef = useRef(null);
  const leadCardRef = useRef(null);
  const leadNameInputRef = useRef(null);
  const leadSubmissionRef = useRef(null);
  const abortControllerRef = useRef(null);
  const chatSessionIdRef = useRef('');
  const leadServiceTouchedRef = useRef(false);
  const leadBriefTouchedRef = useRef(false);
  const handledInitialPayloadRef = useRef(false);
  const wasOpenRef = useRef(false);
  const scopedEventSentRef = useRef(false);
  const pendingCalcSummaryRef = useRef(null);

  const ensureChatSessionId = useCallback(() => {
    if (chatSessionIdRef.current) return chatSessionIdRef.current;
    const nextId = createChatSessionId();
    chatSessionIdRef.current = nextId;
    setChatSessionId(nextId);
    return nextId;
  }, []);

  useEffect(() => {
    const telemetry = readClientTelemetry();
    if (telemetry.attribution.utmSource) {
      setUtmSourceState(telemetry.attribution.utmSource);
    }
  }, [pathname]);

  // Observe <html> intro classes on '/' so launcher never intrudes during hero intro
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const root = document.documentElement;
    const syncIntro = () => {
      const onHome = window.location.pathname === '/';
      const active =
        onHome &&
        (root.classList.contains('js-intro-pending') ||
          root.classList.contains('is-intro-active'));
      setIntroHidden(active);
    };
    syncIntro();
    const observer = new MutationObserver(syncIntro);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, [pathname]);

  // Track reduced motion, mobile breakpoint, and visualViewport keyboard height
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      setMotionDisabled(Boolean(mq?.matches));
    };
    const syncViewport = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobileViewport(mobile);
      if (mobile && window.visualViewport) {
        setVisualViewportHeight(Math.round(window.visualViewport.height));
      } else {
        setVisualViewportHeight(0);
      }
    };
    syncMotion();
    syncViewport();
    mq?.addEventListener?.('change', syncMotion);
    window.addEventListener('resize', syncViewport);
    window.visualViewport?.addEventListener?.('resize', syncViewport);
    return () => {
      mq?.removeEventListener?.('change', syncMotion);
      window.removeEventListener('resize', syncViewport);
      window.visualViewport?.removeEventListener?.('resize', syncViewport);
    };
  }, []);

  // Hydrate persisted session conversation & chatSessionId
  useEffect(() => {
    const storageKey = IS_V2 ? STORAGE_KEY_R2 : STORAGE_KEY_R1;
    let restoredChatId = '';
    try {
      const raw = sessionStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        restoredChatId = sanitizeStoredChatId(parsed?.chatSessionId);
        if (Array.isArray(parsed?.messages)) {
          const restored = parsed.messages
            .filter(
              m =>
                m &&
                (m.role === 'user' || m.role === 'assistant') &&
                typeof m.content === 'string' &&
                m.content.trim().length > 0
            )
            .slice(-16)
            .map((m, idx) => ({
              id: m.id || `restored-${idx}`,
              role: m.role,
              content: stripLeadTag(m.content, false),
              cards: Array.isArray(m.cards) ? m.cards.slice(0, 2) : [],
              streaming: false,
            }));
          if (restored.length > 0) {
            setMessages(restored);
            if (restored.filter(m => m.role === 'user').length >= 2) {
              scopedEventSentRef.current = true;
            }
          }
        }
        if (typeof parsed?.activeReportId === 'string' && parsed.activeReportId) {
          setActiveReportId(parsed.activeReportId);
        }
        if (parsed?.leadService && VALID_SERVICE_SLUGS.has(parsed.leadService)) {
          setLeadService(parsed.leadService);
        }
        if (typeof parsed?.leadBrief === 'string' && parsed.leadBrief.trim()) {
          setLeadBrief(parsed.leadBrief);
        }
        if (typeof parsed?.leadPhone === 'string' && parsed.leadPhone.trim()) {
          setLeadPhone(parsed.leadPhone);
        }
        if (parsed?.leadSubmitted === true) {
          setLeadSubmitted(true);
        }
      }
    } catch {
      // Ignore sessionStorage read restrictions
    }
    const activeId = restoredChatId || createChatSessionId();
    chatSessionIdRef.current = activeId;
    setChatSessionId(activeId);
    setHydrated(true);
  }, []);

  // Emit open analytics event whenever panel transitions closed -> open
  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      dispatchAnalyticsEvent({ event: 'chat_open', pathname });
      if (IS_V2) {
        trackTransformationEvent(
          'probo_opened',
          { page: pathname, placement: entryContext?.contextType || 'launcher' },
          { dedupe: true }
        );
      }
    }
    wasOpenRef.current = isOpen;
  }, [isOpen, pathname, entryContext]);

  // Keep route service synced until visitor or LEAD tag sets a specific track
  useEffect(() => {
    if (!leadServiceTouchedRef.current && defaultServiceForRoute !== 'other') {
      setLeadService(defaultServiceForRoute);
    }
  }, [defaultServiceForRoute]);

  // Persist completed messages, chatSessionId, and lead draft across route navigations
  useEffect(() => {
    if (!hydrated) return;
    const storageKey = IS_V2 ? STORAGE_KEY_R2 : STORAGE_KEY_R1;
    try {
      const serializableMessages = messages
        .filter(m => !m.streaming && m.content.trim().length > 0)
        .slice(-16)
        .map(({ id, role, content, cards }) => ({
          id,
          role,
          content,
          ...(IS_V2 && Array.isArray(cards) && cards.length ? { cards: cards.slice(0, 2) } : {}),
        }));
      sessionStorage.setItem(
        storageKey,
        JSON.stringify({
          chatSessionId: chatSessionId || chatSessionIdRef.current || createChatSessionId(),
          messages: serializableMessages,
          activeReportId,
          leadService,
          leadBrief,
          leadPhone,
          leadSubmitted,
        })
      );
    } catch {
      // Ignore quota / privacy errors
    }
  }, [
    hydrated,
    chatSessionId,
    messages,
    activeReportId,
    leadService,
    leadBrief,
    leadPhone,
    leadSubmitted,
  ]);

  // Abort active stream on unmount
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const scrollToBottom = useCallback(
    (forceInstant = false) => {
      const el = bodyScrollRef.current;
      if (!el) return;
      el.scrollTo({
        top: el.scrollHeight,
        behavior: forceInstant || motionDisabled ? 'auto' : 'smooth',
      });
      setUserScrolledUp(false);
    },
    [motionDisabled]
  );

  const handleBodyScroll = useCallback(() => {
    const el = bodyScrollRef.current;
    if (!el) return;
    const distFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setUserScrolledUp(distFromBottom > 80);
  }, []);

  useEffect(() => {
    if (!isOpen || userScrolledUp) return;
    scrollToBottom(true);
  }, [isOpen, messages.length, leadSubmitted, scrollToBottom, userScrolledUp]);

  useEffect(() => {
    if (!isOpen || !leadOpen) return;
    const id = requestAnimationFrame(() => {
      if (leadCardRef.current) {
        leadCardRef.current.scrollIntoView({
          behavior: motionDisabled ? 'auto' : 'smooth',
          block: 'nearest',
        });
      }
    });
    return () => cancelAnimationFrame(id);
  }, [isOpen, leadOpen, leadSubmitted, motionDisabled]);

  const closePanel = useCallback(() => {
    setIsOpen(false);
    requestAnimationFrame(() => {
      launcherRef.current?.focus();
    });
  }, []);

  // Close on Escape and return focus to launcher (when modal is not open)
  useEffect(() => {
    if (!isOpen || reportModalOpen) return undefined;
    const onKeyDown = e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closePanel();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, reportModalOpen, closePanel]);

  const handleCancelStream = useCallback(() => {
    abortControllerRef.current?.abort();
    setIsStreaming(false);
    setMessages(prev =>
      prev.map(m =>
        m.streaming
          ? {
              ...m,
              content: m.content.trim() || 'Stopped response.',
              streaming: false,
            }
          : m
      )
    );
  }, []);

  const sendMessage = useCallback(
    async (rawPrompt, extraPayload = {}) => {
      const trimmed = typeof rawPrompt === 'string' ? rawPrompt.trim().slice(0, 800) : '';
      if (!trimmed || isStreaming) return;

      setLastFailedPrompt('');
      setUserScrolledUp(false);

      const priorCompleted = messages
        .filter(m => !m.streaming && m.content.trim().length > 0)
        .slice(-11)
        .map(m => ({ role: m.role, content: m.content }));

      const nextUserTurnCount =
        priorCompleted.filter(m => m.role === 'user').length + 1;

      const userMsg = {
        id: `u-${Date.now()}`,
        role: 'user',
        content: trimmed,
        streaming: false,
      };
      const assistantId = `a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const assistantPlaceholder = {
        id: assistantId,
        role: 'assistant',
        content: '',
        cards: [],
        streaming: true,
      };

      setMessages(prev => [...prev, userMsg, assistantPlaceholder]);
      setInputValue('');
      if (composerRef.current) {
        composerRef.current.style.height = '';
        composerRef.current.style.overflowY = '';
      }
      setIsStreaming(true);

      if (!leadBriefTouchedRef.current && !leadBrief.trim()) {
        setLeadBrief(trimmed);
      }

      if (nextUserTurnCount >= 2 && !scopedEventSentRef.current) {
        scopedEventSentRef.current = true;
        dispatchAnalyticsEvent({ event: 'chat_scoped', turnCount: nextUserTurnCount });
        if (IS_V2) {
          trackTransformationEvent('probo_discovery_completed', { page: pathname }, { dedupe: true });
        }
      }

      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      const activeChatId = ensureChatSessionId();
      const telemetry = readClientTelemetry();
      const calcSummary = extraPayload.calcSummary || pendingCalcSummaryRef.current || null;
      pendingCalcSummaryRef.current = null;

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'same-origin',
          body: JSON.stringify({
            messages: [...priorCompleted, { role: 'user', content: trimmed }],
            pageContext: {
              pathname,
              ...(entryContext?.contextType ? { contextType: entryContext.contextType } : {}),
              ...(entryContext?.contextId ? { contextId: entryContext.contextId } : {}),
              ...(calcSummary ? { calcSummary } : {}),
            },
            ...(calcSummary ? { calcSummary } : {}),
            chatSessionId: activeChatId,
            visitorId: telemetry.visitorId,
            sessionId: telemetry.sessionId,
            attribution: telemetry.attribution,
          }),
          signal: controller.signal,
        });

        const serverChatId = sanitizeStoredChatId(res.headers.get('X-Chat-Session-Id') || '');
        if (serverChatId && serverChatId !== chatSessionIdRef.current) {
          chatSessionIdRef.current = serverChatId;
          setChatSessionId(serverChatId);
        }

        if (!res.ok) {
          const errPayload = await res.json().catch(() => null);
          const fallbackCopy =
            errPayload?.message ||
            `I could not connect right now. Share your details below or email ${PROBO_CONTACT_EMAIL} and our team will reply within 1 business day.`;
          setLastFailedPrompt(trimmed);
          setInputValue(prev => (prev.trim() ? prev : trimmed));
          setMessages(prev =>
            prev.map(m =>
              m.id === assistantId ? { ...m, content: fallbackCopy, streaming: false } : m
            )
          );
          if (!IS_V2 && !leadSubmitted) {
            setLeadOpen(true);
          }
          setIsStreaming(false);
          return;
        }

        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        const isNdjsonStream = IS_V2 && contentType.includes('application/x-ndjson');

        if (isNdjsonStream && res.body && typeof res.body.getReader === 'function') {
          const reader = res.body.getReader();
          const decoder = new TextDecoder('utf-8');
          let buffer = '';
          let textAcc = '';
          const cardsAcc = [];

          const applyState = (streamingFlag) => {
            setMessages(prev =>
              prev.map(m =>
                m.id === assistantId
                  ? {
                      ...m,
                      content: textAcc,
                      cards: cardsAcc.slice(0, 2),
                      streaming: streamingFlag,
                    }
                  : m
              )
            );
            const bodyEl = bodyScrollRef.current;
            if (bodyEl && !userScrolledUp && bodyEl.scrollHeight - bodyEl.scrollTop - bodyEl.clientHeight < 120) {
              bodyEl.scrollTop = bodyEl.scrollHeight;
            }
          };

          const handleNdjsonLine = (rawLine) => {
            const line = rawLine.trim();
            if (!line) return;
            const jsonStr = line.startsWith('data:') ? line.slice(5).trim() : line;
            if (!jsonStr || jsonStr === '[DONE]') return;
            try {
              const ev = JSON.parse(jsonStr);
              if (ev?.type === 'text_delta' && typeof ev.delta === 'string') {
                textAcc += ev.delta;
                applyState(true);
              } else if (ev?.type === 'card' && ev.card && cardsAcc.length < 2) {
                cardsAcc.push(ev.card);
                if (ev.card.type === 'roadmap' && ev.card.reportId) {
                  setActiveReportId(ev.card.reportId);
                  trackTransformationEvent('probo_report_generated', { page: pathname });
                }
                applyState(true);
              } else if (ev?.type === 'done') {
                if (Array.isArray(ev.cards) && cardsAcc.length === 0) {
                  for (const c of ev.cards.slice(0, 2)) cardsAcc.push(c);
                }
              } else if (ev?.type === 'error' && ev.message) {
                setLastFailedPrompt(trimmed);
              }
            } catch {
              // Non-JSON line fallback
              textAcc += `${line}\n`;
              applyState(true);
            }
          };

          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            if (value) {
              buffer += decoder.decode(value, { stream: true });
              let nl;
              while ((nl = buffer.indexOf('\n')) !== -1) {
                const line = buffer.slice(0, nl);
                buffer = buffer.slice(nl + 1);
                handleNdjsonLine(line);
              }
            }
          }
          buffer += decoder.decode();
          if (buffer.trim()) handleNdjsonLine(buffer);

          const finalText =
            textAcc.trim() ||
            `Here are the next options based on your goals — or click "Talk to our team" if you'd like a written quote.`;
          textAcc = finalText;
          applyState(false);
          setCompletedAnnouncement(`Probo replied: ${finalText.slice(0, 240)}`);
          return;
        }

        // R1 plain-text stream (and non-NDJSON fallback)
        let accumulated = '';

        if (res.body && typeof res.body.getReader === 'function') {
          const reader = res.body.getReader();
          const decoder = new TextDecoder('utf-8');
          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            if (value) {
              accumulated += decoder.decode(value, { stream: true });
              const liveClean = stripLeadTag(accumulated, true);
              setMessages(prev =>
                prev.map(m =>
                  m.id === assistantId ? { ...m, content: liveClean, streaming: true } : m
                )
              );
              const bodyEl = bodyScrollRef.current;
              if (bodyEl && !userScrolledUp && bodyEl.scrollHeight - bodyEl.scrollTop - bodyEl.clientHeight < 120) {
                bodyEl.scrollTop = bodyEl.scrollHeight;
              }
            }
          }
          accumulated += decoder.decode();
        } else {
          accumulated = await res.text();
        }

        const extractedCapture = !IS_V2 ? extractCompletedCaptureTag(accumulated) : null;
        const extractedLead = !IS_V2 ? extractCompletedLeadTag(accumulated) : null;
        const finalClean =
          stripLeadTag(accumulated, false).trim() ||
          'Share your project scope below and a senior engineering & growth lead will reply within 1 business day.';

        setMessages(prev =>
          prev.map(m =>
            m.id === assistantId ? { ...m, content: finalClean, streaming: false } : m
          )
        );
        setCompletedAnnouncement(`Probo replied: ${finalClean.slice(0, 240)}`);

        if (extractedCapture) {
          if (!leadServiceTouchedRef.current || leadService === 'other') {
            if (extractedCapture.service !== 'other') {
              setLeadService(extractedCapture.service);
            }
          }
          if (!leadBriefTouchedRef.current && extractedCapture.summary) {
            setLeadBrief(extractedCapture.summary);
          }
          if (extractedCapture.name && !leadName.trim()) {
            setLeadName(extractedCapture.name);
          }
          if (extractedCapture.email && !leadEmail.trim()) {
            setLeadEmail(extractedCapture.email);
          }
          if (extractedCapture.phone && !leadPhone.trim()) {
            setLeadPhone(extractedCapture.phone);
          }
        } else if (extractedLead) {
          if (!scopedEventSentRef.current) {
            scopedEventSentRef.current = true;
            dispatchAnalyticsEvent({ event: 'chat_scoped', turnCount: nextUserTurnCount });
          }
          if (!leadServiceTouchedRef.current || leadService === 'other') {
            setLeadService(extractedLead.slug);
          }
          if (!leadBriefTouchedRef.current) {
            setLeadBrief(extractedLead.summary || trimmed);
          }
          if (!leadSubmitted) {
            setLeadOpen(true);
          }
        }
      } catch (err) {
        if (err?.name === 'AbortError') return;
        setLastFailedPrompt(trimmed);
        setInputValue(prev => (prev.trim() ? prev : trimmed));
        setMessages(prev =>
          prev.map(m =>
            m.id === assistantId
              ? {
                  ...m,
                  content: `Connection interrupted — retry your message or email ${PROBO_CONTACT_EMAIL}.`,
                  streaming: false,
                }
              : m
          )
        );
        if (!IS_V2 && !leadSubmitted) {
          setLeadOpen(true);
        }
      } finally {
        if (abortControllerRef.current === controller) {
          setIsStreaming(false);
        }
      }
    },
    [
      ensureChatSessionId,
      entryContext,
      isStreaming,
      leadBrief,
      leadEmail,
      leadName,
      leadPhone,
      leadService,
      leadSubmitted,
      messages,
      pathname,
      userScrolledUp,
    ]
  );

  // Handle both legacy projekts:open-chat and new pv:open-probo events
  const applyExternalOpen = useCallback(
    detail => {
      const payload = detail && typeof detail === 'object' ? detail : {};
      setEntryContext(payload);
      setIsOpen(true);
      if (payload.service) {
        setLeadService(normalizeLeadSlug(payload.service));
      }
      if (payload.openLead) {
        setLeadOpen(true);
      }

      if (payload.source === 'calculator') {
        const calcSummary = readCalculatorShareSummary();
        pendingCalcSummaryRef.current = calcSummary;
        const promptText = calcSummary
          ? `Review my software costs from the calculator (${calcSummary.horizonMonths} months, ${calcSummary.currency}).`
          : 'Review my software costs from the calculator.';
        sendMessage(promptText, { calcSummary });
        return;
      }

      const explicitPrompt =
        (typeof payload.prompt === 'string' && payload.prompt.trim()) ||
        (typeof payload.promptHint === 'string' && payload.promptHint.trim()) ||
        '';

      if (explicitPrompt) {
        sendMessage(explicitPrompt);
      } else {
        requestAnimationFrame(() => {
          if (!window.matchMedia?.('(pointer: coarse)').matches) {
            composerRef.current?.focus();
          }
        });
      }
    },
    [sendMessage]
  );

  useEffect(() => {
    if (initialOpenPayload && !handledInitialPayloadRef.current && hydrated) {
      handledInitialPayloadRef.current = true;
      applyExternalOpen(initialOpenPayload);
    }
  }, [applyExternalOpen, hydrated, initialOpenPayload]);

  useEffect(() => {
    const onOpenEvent = e => {
      applyExternalOpen(e?.detail || {});
    };
    window.addEventListener('projekts:open-chat', onOpenEvent);
    window.addEventListener('pv:open-probo', onOpenEvent);
    return () => {
      window.removeEventListener('projekts:open-chat', onOpenEvent);
      window.removeEventListener('pv:open-probo', onOpenEvent);
    };
  }, [applyExternalOpen]);

  const handleTogglePanel = () => {
    if (isOpen) {
      closePanel();
    } else {
      setIsOpen(true);
      requestAnimationFrame(() => {
        if (!window.matchMedia?.('(pointer: coarse)').matches) {
          composerRef.current?.focus();
        }
      });
    }
  };

  const handleResetChat = () => {
    abortControllerRef.current?.abort();
    const freshId = createChatSessionId();
    chatSessionIdRef.current = freshId;
    setChatSessionId(freshId);
    scopedEventSentRef.current = false;
    setIsStreaming(false);
    setMessages([]);
    setInputValue('');
    setLastFailedPrompt('');
    setActiveReportId('');
    setReportModalOpen(false);
    setCompletedAnnouncement('');
    setUserScrolledUp(false);
    if (composerRef.current) {
      composerRef.current.style.height = '';
    }
    setLeadOpen(false);
    setLeadSubmitted(false);
    setLeadErrors({});
    setLeadFormError('');
    setConsentConfirmed(false);
    leadServiceTouchedRef.current = false;
    leadBriefTouchedRef.current = false;
    setLeadService(defaultServiceForRoute);
    setLeadBrief('');
    setLeadPhone('');
    try {
      sessionStorage.removeItem(IS_V2 ? STORAGE_KEY_R2 : STORAGE_KEY_R1);
    } catch {
      // Ignore storage restrictions
    }
    requestAnimationFrame(() => {
      if (!window.matchMedia?.('(pointer: coarse)').matches) {
        composerRef.current?.focus();
      }
    });
  };

  const openLeadCard = useCallback(() => {
    const lastUser = [...messages].reverse().find(m => m.role === 'user')?.content || '';
    if (!leadBrief.trim() && lastUser) {
      setLeadBrief(lastUser);
    }
    setLeadOpen(true);
    if (IS_V2) {
      trackTransformationEvent('probo_handoff_started', { page: pathname, placement: 'header' });
    }
    requestAnimationFrame(() => {
      if (!leadSubmitted && !leadName.trim() && !window.matchMedia?.('(pointer: coarse)').matches) {
        leadNameInputRef.current?.focus();
      }
    });
  }, [leadBrief, leadName, leadSubmitted, messages, pathname]);

  const handleToggleLeadCard = () => {
    if (leadOpen) {
      setLeadOpen(false);
    } else {
      openLeadCard();
    }
  };

  const handleComposerSubmit = e => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  const handleComposerKeyDown = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(inputValue);
    }
  };

  const handleLeadSubmit = async e => {
    e.preventDefault();
    if (leadSubmitting) return;

    const trimmedName = leadName.trim();
    const trimmedEmail = leadEmail.trim();
    const trimmedPhone = leadPhone.trim().slice(0, 60);
    const selectedService = VALID_SERVICE_SLUGS.has(leadService) ? leadService : 'other';

    const nextErrors = {};
    if (trimmedName.length < 2 || trimmedName.length > 120) {
      nextErrors.name = 'Enter your name (2–120 characters).';
    }
    if (!trimmedEmail || trimmedEmail.length > 254 || !EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid work email address.';
    }
    if (leadBrief.trim().length > 2500) {
      nextErrors.brief = 'Keep your project brief under 2,500 characters.';
    }
    if (IS_V2 && !consentConfirmed) {
      nextErrors.consent = 'Confirm that you want to send your details to our team.';
    }

    setLeadErrors(nextErrors);
    setLeadFormError('');
    if (Object.keys(nextErrors).length > 0) return;

    setLeadSubmitting(true);

    const latestUserQuestion =
      [...messages].reverse().find(m => m.role === 'user')?.content || '';
    const effectiveBrief = leadBrief.trim() || latestUserQuestion.trim();
    const recentTranscript = messages
      .filter(m => !m.streaming && m.content.trim().length > 0)
      .slice(-6)
      .map(m => `${m.role === 'user' ? 'Visitor' : 'Probo'}: ${m.content.trim()}`)
      .join('\n');

    const activeChatId = ensureChatSessionId();
    const telemetry = readClientTelemetry();
    const fingerprint = JSON.stringify([
      trimmedName,
      trimmedEmail.toLowerCase(),
      trimmedPhone,
      selectedService,
      effectiveBrief,
      activeChatId,
      IS_V2 ? shareReport : false,
      IS_V2 ? shareTranscript : false,
    ]);
    if (leadSubmissionRef.current?.fingerprint !== fingerprint) {
      leadSubmissionRef.current = {
        fingerprint,
        id:
          window.crypto?.randomUUID?.() ||
          `chat-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      };
    }

    try {
      const endpoint = IS_V2 ? '/api/chat/handoff' : '/api/contact';
      const payload = IS_V2
        ? {
            submissionId: leadSubmissionRef.current.id,
            chatSessionId: activeChatId,
            reportId: activeReportId || undefined,
            name: trimmedName,
            email: trimmedEmail,
            phone: trimmedPhone,
            serviceSlug: selectedService,
            brief: effectiveBrief,
            shareReport,
            shareTranscript,
            marketingOptIn,
            consentConfirmed: true,
            pagePath: pathname,
            visitorId: telemetry.visitorId,
            sessionId: telemetry.sessionId,
            utmSource: telemetry.attribution.utmSource,
            utmMedium: telemetry.attribution.utmMedium,
            utmCampaign: telemetry.attribution.utmCampaign,
            deviceType: telemetry.attribution.deviceType,
            companyWebsite: leadHoneypot,
          }
        : {
            submissionId: leadSubmissionRef.current.id,
            name: trimmedName,
            email: trimmedEmail,
            phone: trimmedPhone,
            projectType: selectedService,
            message: [
              `[Via Probo Chat on ${pathname}]`,
              effectiveBrief ? `Brief: ${effectiveBrief}` : '',
              recentTranscript ? `Recent chat:\n${recentTranscript}` : '',
            ]
              .filter(Boolean)
              .join('\n\n')
              .slice(0, 3900),
            requirementsSummary: effectiveBrief,
            source: 'probo_chat_card',
            chatSessionId: activeChatId,
            visitorId: telemetry.visitorId,
            sessionId: telemetry.sessionId,
            pagePath: pathname,
            referrer: telemetry.attribution.referrer,
            utmSource: telemetry.attribution.utmSource,
            utmMedium: telemetry.attribution.utmMedium,
            utmCampaign: telemetry.attribution.utmCampaign,
            deviceType: telemetry.attribution.deviceType,
            companyWebsite: leadHoneypot,
          };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.ok === false) {
        if (data?.errors && typeof data.errors === 'object') {
          setLeadErrors(prev => ({ ...prev, ...data.errors }));
        }
        setLeadFormError(
          data?.message ||
            `Could not submit right now — email ${PROBO_CONTACT_EMAIL} directly.`
        );
        setLeadSubmitting(false);
        return;
      }

      setLeadSubmitted(true);
      setLeadSubmitting(false);
      leadSubmissionRef.current = null;
      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent('projekts:contact-success', {
            detail: { projectType: selectedService, source: 'probo_chat_card' },
          })
        );
        dispatchAnalyticsEvent({
          event: 'probo_chat_lead_submit',
          projectType: selectedService,
          source: 'probo_chat_card',
        });
        if (IS_V2) {
          trackTransformationEvent('lead_submitted', {
            page: pathname,
            serviceId: selectedService,
            consentState: 'granted',
          });
        }
      }
    } catch {
      setLeadFormError(
        `Could not submit right now — email ${PROBO_CONTACT_EMAIL} directly.`
      );
      setLeadSubmitting(false);
    }
  };

  const userTurnCount = useMemo(
    () => messages.filter(m => m.role === 'user').length,
    [messages]
  );

  const selectedServiceLabel =
    SERVICE_LABEL_BY_SLUG.get(leadService) || 'Combined roadmap';

  const fullBriefHref = `/contact?service=${encodeURIComponent(leadService || 'other')}`;

  const panelStyle =
    IS_V2 && isMobileViewport && visualViewportHeight > 0
      ? { '--pv-probo-vh': `${visualViewportHeight}px` }
      : undefined;

  return (
    <>
      {isOpen ? (
        <div
          id={panelId}
          data-probo-chat-panel=""
          role="dialog"
          aria-modal={IS_V2 && isMobileViewport ? 'true' : 'false'}
          aria-label="Chat with Probo"
          className={`probo-chat-panel${IS_V2 ? ' probo-chat-panel--v2' : ''}`}
          style={panelStyle}
        >
          <header className="probo-chat-header">
            <div className="probo-chat-identity">
              <ProboAvatar size={40} />
              <div className="probo-chat-identity-copy">
                <p className="probo-chat-title">Probo</p>
                <p className="probo-chat-subtitle">
                  {IS_V2 ? 'Your digital business advisor' : 'Product & Growth Assistant'}
                </p>
              </div>
            </div>

            <div className="probo-chat-header-actions">
              <button
                type="button"
                data-probo-open-lead=""
                className="probo-chat-scope-btn"
                aria-expanded={leadOpen}
                onClick={handleToggleLeadCard}
              >
                {IS_V2
                  ? leadSubmitted
                    ? 'Sent to team'
                    : 'Talk to our team'
                  : leadSubmitted
                    ? 'Scope logged'
                    : 'Get scope'}
              </button>

              <button
                type="button"
                className="probo-chat-icon-btn"
                aria-label="Reset chat"
                title="Reset chat"
                onClick={handleResetChat}
              >
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M2.75 8A5.25 5.25 0 1 1 4.3 11.72M2.75 4.25V8H6.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                className="probo-chat-icon-btn"
                aria-label="Close chat"
                title="Close chat"
                onClick={closePanel}
              >
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M4 4L12 12M12 4L4 12"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </header>

          {/* Completed-turn aria-live announcer (never announces partial streaming tokens) */}
          <div className="probo-sr-only" aria-live="polite" aria-atomic="true">
            {completedAnnouncement}
          </div>

          <div
            ref={bodyScrollRef}
            className="probo-chat-body"
            role="log"
            aria-live={IS_V2 ? 'off' : 'polite'}
            aria-relevant="additions text"
            onScroll={handleBodyScroll}
          >
            <div className="probo-chat-msg probo-chat-msg--assistant">
              <div className="probo-chat-bubble">
                <p className="probo-chat-p">{routeContext.welcome}</p>
              </div>
            </div>

            {messages.length === 0 ? (
              <div className="probo-chat-starters" aria-label="Suggested questions">
                {routeContext.starters.map(prompt => (
                  <button
                    key={prompt}
                    type="button"
                    data-probo-starter=""
                    className="probo-chat-chip"
                    disabled={isStreaming}
                    onClick={() => sendMessage(prompt)}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            ) : null}

            {messages.map(msg => (
              <div
                key={msg.id}
                data-probo-msg={msg.role}
                className={`probo-chat-msg probo-chat-msg--${msg.role}`}
              >
                <div className="probo-chat-bubble">
                  {msg.role === 'assistant' && msg.streaming && !msg.content ? (
                    <span className="probo-chat-typing" role="status" aria-label="Probo is typing">
                      <span className="probo-chat-typing-dot" />
                      <span className="probo-chat-typing-dot" />
                      <span className="probo-chat-typing-dot" />
                    </span>
                  ) : msg.role === 'assistant' ? (
                    renderFormattedMessage(msg.content)
                  ) : (
                    <p className="probo-chat-p">{msg.content}</p>
                  )}
                </div>

                {IS_V2 &&
                msg.role === 'assistant' &&
                Array.isArray(msg.cards) &&
                msg.cards.length > 0 ? (
                  <ProboAdvisorCards
                    cards={msg.cards}
                    onOpenReport={repId => {
                      setActiveReportId(repId);
                      setReportModalOpen(true);
                    }}
                    onOpenHandoff={card => {
                      if (card?.serviceSlug && VALID_SERVICE_SLUGS.has(card.serviceSlug)) {
                        setLeadService(card.serviceSlug);
                      }
                      openLeadCard();
                    }}
                    onCardAction={(card, action) => {
                      trackTransformationEvent('probo_recommendation_clicked', {
                        page: pathname,
                        serviceId: card?.packageId || card?.caseId || card?.resourceId || action,
                      });
                    }}
                  />
                ) : null}
              </div>
            ))}

            {IS_V2 && lastFailedPrompt && !isStreaming ? (
              <div className="probo-retry-bar">
                <button
                  type="button"
                  className="probo-card-btn probo-card-btn--ghost"
                  onClick={() => sendMessage(lastFailedPrompt)}
                >
                  Retry last message
                </button>
              </div>
            ) : null}

            {leadSubmitted && !leadOpen ? (
              <div
                className="probo-chat-captured-badge"
                data-probo-captured-badge=""
                role="status"
                aria-live="polite"
              >
                <span className="probo-lead-check" aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M3.25 8.5L6.5 11.75L12.75 4.75"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="probo-chat-captured-copy">
                  Sent for team review · Direct reply from {PROBO_CONTACT_EMAIL}
                </span>
              </div>
            ) : null}

            {leadOpen ? (
              <section
                ref={leadCardRef}
                data-probo-lead-card=""
                aria-label="Talk to the Projekts Vision team"
                className="probo-lead-sheet"
              >
                {leadSubmitted ? (
                  <div className="probo-lead-success" role="status" aria-live="polite">
                    <div className="probo-lead-success-row">
                      <span className="probo-lead-check" aria-hidden="true">
                        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path
                            d="M3.25 8.5L6.5 11.75L12.75 4.75"
                            stroke="currentColor"
                            strokeWidth="1.9"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <p className="probo-lead-success-copy">
                        {`Request sent — a senior lead will reply from ${PROBO_CONTACT_EMAIL} within 1 business day.`}
                      </p>
                    </div>
                    <div className="probo-lead-actions">
                      <a
                        href={fullBriefHref}
                        className="probo-lead-fullform-link"
                        onClick={() => setIsOpen(false)}
                      >
                        <span>Or view full brief form</span>
                        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path
                            d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="probo-lead-top">
                      <div>
                        <p className="probo-lead-heading">
                          {IS_V2 ? 'Talk to our team' : 'Get your free milestone scope'}
                        </p>
                        <p className="probo-lead-sub">
                          Direct reply from {PROBO_CONTACT_EMAIL} within 1 business day.
                        </p>
                      </div>
                      <button
                        type="button"
                        className="probo-lead-dismiss"
                        aria-label="Hide team request form"
                        onClick={() => setLeadOpen(false)}
                      >
                        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path
                            d="M4 4L12 12M12 4L4 12"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>

                    <form className="probo-lead-form" noValidate onSubmit={handleLeadSubmit}>
                      <div className="probo-lead-grid">
                        <div className="probo-lead-field">
                          <label htmlFor={nameFieldId}>Name</label>
                          <input
                            ref={leadNameInputRef}
                            id={nameFieldId}
                            name="name"
                            type="text"
                            required
                            autoComplete="name"
                            placeholder="Alex Rivera"
                            className="probo-lead-input"
                            value={leadName}
                            onChange={e => {
                              setLeadName(e.target.value);
                              if (leadErrors.name) {
                                setLeadErrors(prev => ({ ...prev, name: '' }));
                              }
                            }}
                            aria-invalid={Boolean(leadErrors.name)}
                          />
                          {leadErrors.name ? (
                            <p role="alert" className="probo-lead-error">
                              {leadErrors.name}
                            </p>
                          ) : null}
                        </div>

                        <div className="probo-lead-field">
                          <label htmlFor={emailFieldId}>Work email</label>
                          <input
                            id={emailFieldId}
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            placeholder="alex@company.com"
                            className="probo-lead-input"
                            value={leadEmail}
                            onChange={e => {
                              setLeadEmail(e.target.value);
                              if (leadErrors.email) {
                                setLeadErrors(prev => ({ ...prev, email: '' }));
                              }
                            }}
                            aria-invalid={Boolean(leadErrors.email)}
                          />
                          {leadErrors.email ? (
                            <p role="alert" className="probo-lead-error">
                              {leadErrors.email}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      <div className="probo-lead-field">
                        <label htmlFor={phoneFieldId}>WhatsApp / Phone (optional)</label>
                        <input
                          id={phoneFieldId}
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+1 415 555 0192 (optional)"
                          className="probo-lead-input probo-lead-input--compact"
                          value={leadPhone}
                          onChange={e => setLeadPhone(e.target.value)}
                        />
                      </div>

                      <details
                        className="probo-chat-scope-details"
                        open={Boolean(leadErrors.brief) || undefined}
                      >
                        <summary className="probo-chat-scope-summary">
                          Pre-filled scope: {selectedServiceLabel} · Edit details
                        </summary>

                        <div className="probo-chat-scope-details-body">
                          <div className="probo-lead-field">
                            <label htmlFor={serviceFieldId}>Service</label>
                            <select
                              id={serviceFieldId}
                              name="projectType"
                              className="probo-lead-select"
                              value={leadService}
                              onChange={e => {
                                leadServiceTouchedRef.current = true;
                                setLeadService(e.target.value);
                              }}
                            >
                              {SERVICES_SUMMARY.map(svc => (
                                <option key={svc.slug} value={svc.slug}>
                                  {svc.title}
                                </option>
                              ))}
                              <option value="other">Not sure yet / multiple services</option>
                            </select>
                          </div>

                          <div className="probo-lead-field">
                            <label htmlFor={briefFieldId}>Project brief</label>
                            <textarea
                              id={briefFieldId}
                              name="message"
                              rows={2}
                              placeholder="Core workflow, stack, or growth target..."
                              className="probo-lead-textarea"
                              value={leadBrief}
                              onChange={e => {
                                leadBriefTouchedRef.current = true;
                                setLeadBrief(e.target.value);
                                if (leadErrors.brief) {
                                  setLeadErrors(prev => ({ ...prev, brief: '' }));
                                }
                              }}
                              aria-invalid={Boolean(leadErrors.brief)}
                            />
                            {leadErrors.brief ? (
                              <p role="alert" className="probo-lead-error">
                                {leadErrors.brief}
                              </p>
                            ) : null}
                          </div>
                        </div>
                      </details>

                      {IS_V2 ? (
                        <div className="probo-consent-group">
                          {activeReportId ? (
                            <label className="probo-consent-check">
                              <input
                                type="checkbox"
                                checked={shareReport}
                                onChange={e => setShareReport(e.target.checked)}
                              />
                              <span>Include my Business Opportunity Report</span>
                            </label>
                          ) : null}
                          <label className="probo-consent-check">
                            <input
                              type="checkbox"
                              checked={shareTranscript}
                              onChange={e => setShareTranscript(e.target.checked)}
                            />
                            <span>Include recent Probo chat notes</span>
                          </label>
                          <label className="probo-consent-check">
                            <input
                              type="checkbox"
                              checked={marketingOptIn}
                              onChange={e => setMarketingOptIn(e.target.checked)}
                            />
                            <span>Optional: product &amp; SEO updates</span>
                          </label>
                          <label className="probo-consent-check probo-consent-check--required">
                            <input
                              type="checkbox"
                              checked={consentConfirmed}
                              onChange={e => {
                                setConsentConfirmed(e.target.checked);
                                if (leadErrors.consent) {
                                  setLeadErrors(prev => ({ ...prev, consent: '' }));
                                }
                              }}
                            />
                            <span>
                              I confirm sending my contact details and chosen summary to Projekts Vision.
                            </span>
                          </label>
                          {leadErrors.consent ? (
                            <p role="alert" className="probo-lead-error">
                              {leadErrors.consent}
                            </p>
                          ) : null}
                        </div>
                      ) : null}

                      <div className="probo-lead-honeypot" aria-hidden="true">
                        <label htmlFor={`${briefFieldId}-hp`}>Company website</label>
                        <input
                          id={`${briefFieldId}-hp`}
                          name="companyWebsite"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={leadHoneypot}
                          onChange={e => setLeadHoneypot(e.target.value)}
                        />
                      </div>

                      {leadFormError ? (
                        <p role="alert" className="probo-lead-error">
                          {leadFormError}
                        </p>
                      ) : null}

                      <div className="probo-lead-actions">
                        <button
                          type="submit"
                          className="probo-lead-submit"
                          disabled={leadSubmitting}
                          aria-busy={leadSubmitting ? 'true' : 'false'}
                        >
                          <span>
                            {leadSubmitting
                              ? 'Sending...'
                              : IS_V2
                                ? 'Send to team →'
                                : 'Send my free scope →'}
                          </span>
                        </button>

                        <a
                          href={fullBriefHref}
                          className="probo-lead-fullform-link"
                          onClick={() => setIsOpen(false)}
                        >
                          <span>Or full brief</span>
                        </a>
                      </div>
                    </form>
                  </>
                )}
              </section>
            ) : null}
          </div>

          {IS_V2 && userScrolledUp ? (
            <button
              type="button"
              className="probo-jump-latest"
              onClick={() => scrollToBottom(false)}
            >
              Jump to latest ↓
            </button>
          ) : null}

          {!IS_V2 && userTurnCount >= 2 && !leadSubmitted && !leadOpen ? (
            <div className="probo-chat-nudge" data-probo-nudge="">
              <span className="probo-chat-nudge-text">
                Want this turned into a written milestone scope?
              </span>
              <button
                type="button"
                className="probo-chat-nudge-btn"
                onClick={openLeadCard}
              >
                Get free scope →
              </button>
            </div>
          ) : null}

          <form className="probo-chat-composer" onSubmit={handleComposerSubmit}>
            <textarea
              ref={composerRef}
              rows={1}
              maxLength={800}
              aria-label={
                IS_V2
                  ? 'Tell Probo about your business'
                  : 'Ask Probo about your software or growth project'
              }
              placeholder={IS_V2 ? 'Tell me about your business…' : 'Ask about your project...'}
              className="probo-chat-input"
              value={inputValue}
              onChange={e => {
                const val = e.target.value;
                setInputValue(val);
                const el = e.target;
                el.style.height = 'auto';
                el.style.height = val ? `${Math.min(el.scrollHeight, 104)}px` : '';
                el.style.overflowY = val && el.scrollHeight > 104 ? 'auto' : 'hidden';
              }}
              onKeyDown={handleComposerKeyDown}
            />
            {IS_V2 && isStreaming ? (
              <button
                type="button"
                className="probo-chat-cancel"
                aria-label="Cancel response"
                onClick={handleCancelStream}
              >
                Stop
              </button>
            ) : (
              <button
                type="submit"
                className="probo-chat-send"
                aria-label="Send message"
                disabled={isStreaming || !inputValue.trim()}
              >
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M8 13V3.5M8 3.5L4 7.5M8 3.5L12 7.5"
                    stroke="currentColor"
                    strokeWidth="1.85"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}
          </form>
        </div>
      ) : null}

      {IS_V2 ? (
        <ProboReportModal
          isOpen={reportModalOpen}
          reportId={activeReportId}
          chatSessionId={chatSessionId}
          onClose={() => setReportModalOpen(false)}
          onHandoffSuccess={() => setLeadSubmitted(true)}
          onTrackEvent={(event, meta) =>
            trackTransformationEvent(event, { page: pathname, ...meta })
          }
        />
      ) : null}

      <button
        ref={launcherRef}
        type="button"
        data-probo-chat-toggle=""
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={
          isOpen
            ? 'Close chat with Probo'
            : IS_V2
              ? 'Ask Probo — Your digital business advisor'
              : 'Ask Probo — Product and Growth Assistant'
        }
        className={`probo-chat-launcher${introHidden ? ' is-intro-hidden' : ''}${
          isOpen ? ' is-panel-open' : ''
        }`}
        onClick={handleTogglePanel}
      >
        <ProboAvatar size={40} />
        <span className="probo-chat-launcher-copy">
          <span className="probo-chat-launcher-title">Ask Probo</span>
          <span className="probo-chat-launcher-sub">
            {IS_V2 ? 'Business advisor' : 'Scope & growth'}
          </span>
        </span>
        <svg className="probo-chat-launcher-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M4.25 9.75L8 6L11.75 9.75"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </>
  );
}
