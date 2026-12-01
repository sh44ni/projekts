'use client';

import './ContactSection.css';
import { useEffect, useMemo, useRef, useState } from 'react';
import Container from '../shared/Container';
import ProboCameo from '../shared/ProboCameo';
import Reveal from '../shared/Reveal';
import { SERVICES_SUMMARY as SERVICES } from '../../content/services-summary';
import { SITE } from '../../content/site';
import {
  getClientDeviceContext,
  getClientTelemetryIds,
  getSessionAttribution,
  trackEvent,
} from '../../lib/analytics';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const GROWTH_FALLBACK_SERVICES = [
  {
    slug: 'search-engine-optimization',
    title: 'Search Engine Optimization (SEO)',
  },
  {
    slug: 'paid-advertising',
    title: 'Paid Advertising (Google & Meta Ads)',
  },
];

const SERVICE_QUERY_ALIASES = {
  seo: 'search-engine-optimization',
  'search-engine-optimization': 'search-engine-optimization',
  'paid-ads': 'paid-advertising',
  'paid-advertising': 'paid-advertising',
  'google-ads': 'paid-advertising',
  'meta-ads': 'paid-advertising',
};

const TRACK_COACH_HINTS = {
  'apple-google-wallet-development': {
    badge: 'Wallet Loyalty',
    pose: 'present',
    tip: 'Share your earning rules, booking or POS system, and who owns the issuer accounts.',
  },
  'nextjs-seo-audit': {
    badge: 'Next.js SEO',
    pose: 'seoExplore',
    tip: 'Include the domain, affected URLs and your Next.js version so we can check the actual responses.',
  },
  'mvp-development': {
    badge: 'MVP Scoping',
    pose: 'thumbsUp',
    tip: 'Share your core user loop and target launch window — we scope six-week releases.',
  },
  'custom-software-development': {
    badge: 'Architecture',
    pose: 'builderStrategize',
    tip: 'Mention the systems or ERPs that need clean sync and who uses the tool daily.',
  },
  'web-application-development': {
    badge: 'Web App',
    pose: 'present',
    tip: 'Tell us key roles, workflows, and any billing or auth requirements upfront.',
  },
  'mobile-app-development': {
    badge: 'Mobile App',
    pose: 'builderAssemble',
    tip: 'Let us know iOS/Android priorities, offline needs, and existing API readiness.',
  },
  'ai-automation': {
    badge: 'AI Workflow',
    pose: 'think',
    tip: 'Describe the manual bottleneck, data source, and where humans must approve actions.',
  },
  'product-design': {
    badge: 'Product Design',
    pose: 'present',
    tip: 'Share whether you are redesigning a live app or prototyping a new product flow.',
  },
  'search-engine-optimization': {
    badge: 'SEO Inspector',
    pose: 'seoExplore',
    tip: 'Include your domain URL and priority commercial pages so we audit crawl + schema.',
  },
  'paid-advertising': {
    badge: 'Paid Growth',
    pose: 'adsGoogle',
    tip: 'Mention target markets, current Google/Meta campaigns, and rough monthly spend.',
  },
};

function getProboBriefTip({ status, focusedField, projectType }) {
  if (status === 'success') {
    return {
      badge: 'Brief received',
      pose: undefined,
      message: 'Brief locked in! A senior engineering & growth lead will reply within 1 business day.',
    };
  }
  const track = projectType ? TRACK_COACH_HINTS[projectType] : null;
  if (track) {
    return {
      badge: focusedField === 'message' ? `${track.badge} notes` : `${track.badge} selected`,
      pose: track.pose,
      message: track.tip,
    };
  }
  if (focusedField === 'message') {
    return {
      badge: 'Project details',
      pose: undefined,
      message: 'Two sentences on what is slowing your team down is plenty to scope your roadmap.',
    };
  }
  if (focusedField === 'email') {
    return {
      badge: 'Direct reply',
      pose: undefined,
      message: 'Replies come straight from a senior lead — zero SDR sequences or handoffs.',
    };
  }
  if (focusedField === 'phone') {
    return {
      badge: 'Optional phone',
      pose: undefined,
      message: 'Add a WhatsApp or direct number if you want a quick scoping follow-up alongside email.',
    };
  }
  if (focusedField === 'name') {
    return {
      badge: 'Brief Coach',
      pose: undefined,
      message: 'Good to meet you — tell us what you are building or scaling below.',
    };
  }
  return {
    badge: 'Probo Brief Coach',
    pose: undefined,
    message: 'Pick a project type or focus a field — I will help tailor what to include.',
  };
}

function normalizeServiceSlug(raw, allowedServices) {
  if (!raw || typeof raw !== 'string') return '';
  const cleaned = raw.trim().toLowerCase();
  const mapped = SERVICE_QUERY_ALIASES[cleaned] || cleaned;
  if (allowedServices.has(mapped)) return mapped;
  if (allowedServices.has(cleaned)) return cleaned;
  return '';
}

function validateField(name, value, allowedServices) {
  const trimmed = typeof value === 'string' ? value.trim() : '';

  if (name === 'name') {
    if (trimmed.length < 2) {
      return 'Please enter your name so we know who to reply to.';
    }
    if (trimmed.length > 120) {
      return 'Please keep your name under 120 characters.';
    }
    return '';
  }

  if (name === 'email') {
    if (!trimmed || trimmed.length > 254 || !EMAIL_REGEX.test(trimmed)) {
      return 'Please enter a valid email address with an @ and domain.';
    }
    return '';
  }

  if (name === 'projectType') {
    if (!trimmed || !allowedServices.has(trimmed)) {
      return 'Please choose the closest project type.';
    }
    return '';
  }

  if (name === 'phone') {
    if (trimmed.length > 60) {
      return 'Please keep your phone number under 60 characters.';
    }
    return '';
  }

  if (name === 'message') {
    if (trimmed.length > 4000) {
      return 'Please keep your project details under 4,000 characters.';
    }
    return '';
  }

  return '';
}

function readServiceFromLocation(allowedServices) {
  if (typeof window === 'undefined') return '';

  try {
    const searchParams = new URLSearchParams(window.location.search);
    const fromSearch = normalizeServiceSlug(
      searchParams.get('service'),
      allowedServices
    );
    if (fromSearch) {
      return fromSearch;
    }

    const hash = window.location.hash || '';
    const qIdx = hash.indexOf('?');
    if (qIdx !== -1) {
      const hashParams = new URLSearchParams(hash.slice(qIdx + 1));
      const fromHash = normalizeServiceSlug(
        hashParams.get('service'),
        allowedServices
      );
      if (fromHash) {
        return fromHash;
      }
    }
  } catch {
    return '';
  }

  return '';
}

export default function ContactSection({
  services = SERVICES,
  defaultService = '',
}) {
  const resolvedServices = useMemo(() => {
    const base =
      Array.isArray(services) && services.length > 0 ? [...services] : [...SERVICES];
    const existingSlugs = new Set(base.map(s => s.slug));
    for (const extra of GROWTH_FALLBACK_SERVICES) {
      if (!existingSlugs.has(extra.slug)) {
        base.push(extra);
      }
    }
    return base;
  }, [services]);

  const allowedServiceSlugs = useMemo(
    () =>
      new Set([
        ...resolvedServices.map(s => s.slug),
        'search-engine-optimization',
        'paid-advertising',
        'seo',
        'paid-ads',
        'other',
      ]),
    [resolvedServices]
  );

  const [values, setValues] = useState(() => ({
    name: '',
    email: '',
    phone: '',
    projectType: normalizeServiceSlug(defaultService, allowedServiceSlugs) || '',
    message: '',
    companyWebsite: '',
  }));
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success'
  const [focusedField, setFocusedField] = useState('');
  const [coachSwaps, setCoachSwaps] = useState(0);
  const [formResetCount, setFormResetCount] = useState(0);
  const [motionDisabled, setMotionDisabled] = useState(false);
  const hasFocusedFormRef = useRef(false);
  const submissionRef = useRef(null);
  const hasTypedBriefRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setMotionDisabled(Boolean(mq?.matches));
    };
    sync();
    mq?.addEventListener?.('change', sync);
    return () => {
      mq?.removeEventListener?.('change', sync);
    };
  }, []);

  useEffect(() => {
    const applyServiceParam = () => {
      const matched =
        readServiceFromLocation(allowedServiceSlugs) ||
        normalizeServiceSlug(defaultService, allowedServiceSlugs);
      if (matched) {
        setValues(prev => ({ ...prev, projectType: matched }));
        setErrors(prev => {
          if (!prev.projectType) return prev;
          const next = { ...prev };
          delete next.projectType;
          return next;
        });
      }
    };

    applyServiceParam();
    window.addEventListener('hashchange', applyServiceParam);
    window.addEventListener('popstate', applyServiceParam);
    return () => {
      window.removeEventListener('hashchange', applyServiceParam);
      window.removeEventListener('popstate', applyServiceParam);
    };
  }, [allowedServiceSlugs, defaultService]);

  const handleFocus = e => {
    const { name } = e.target;
    setFocusedField(prev => {
      if (prev !== (name || '')) setCoachSwaps(c => c + 1);
      return name || '';
    });
    if (!hasFocusedFormRef.current) {
      hasFocusedFormRef.current = true;
      trackEvent('contact_focus', { field: name || 'form' });
    }
    if (typeof window !== 'undefined' && name) {
      window.dispatchEvent(
        new CustomEvent('projekts:contact-focus', { detail: { field: name } })
      );
    }
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
    if (name === 'projectType') {
      setFocusedField('projectType');
      setCoachSwaps(c => c + 1);
    }
    if (!hasTypedBriefRef.current && name === 'message' && value.trim().length >= 8) {
      hasTypedBriefRef.current = true;
      trackEvent('brief_typed', { length: value.trim().length });
    }
    if (formError) setFormError('');

    if (errors[name]) {
      const nextErr = validateField(name, value, allowedServiceSlugs);
      setErrors(prev => ({ ...prev, [name]: nextErr }));
    }
  };

  const handleBlur = e => {
    const { name, value } = e.target;
    setFocusedField(prev => (prev === name ? '' : prev));
    if (typeof window !== 'undefined' && name) {
      window.dispatchEvent(
        new CustomEvent('projekts:contact-blur', { detail: { field: name } })
      );
    }
    const nextErr = validateField(name, value, allowedServiceSlugs);
    setErrors(prev => ({ ...prev, [name]: nextErr }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (status === 'submitting') return;

    const nextErrors = {};
    for (const field of ['name', 'email', 'phone', 'projectType', 'message']) {
      const msg = validateField(field, values[field], allowedServiceSlugs);
      if (msg) nextErrors[field] = msg;
    }

    setErrors(nextErrors);
    setFormError('');

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setStatus('submitting');

    const selectedSlug = values.projectType.trim();
    const isNativeBackendSlug =
      SERVICES.some(s => s.slug === selectedSlug) ||
      selectedSlug === 'search-engine-optimization' ||
      selectedSlug === 'paid-advertising';
    const apiProjectType = isNativeBackendSlug ? selectedSlug : 'other';
    const apiMessage =
      !isNativeBackendSlug && selectedSlug && selectedSlug !== 'other'
        ? `[Selected service: ${selectedSlug}] ${values.message.trim()}`.trim()
        : values.message.trim();

    const { visitorId, sessionId } = getClientTelemetryIds();
    const attr = getSessionAttribution();
    const dev = getClientDeviceContext();
    const trimmedPhone = values.phone.trim();
    const fingerprint = JSON.stringify([values.name.trim(), values.email.trim().toLowerCase(), trimmedPhone, apiProjectType, apiMessage]);
    if (submissionRef.current?.fingerprint !== fingerprint) {
      submissionRef.current = { fingerprint, id: window.crypto?.randomUUID?.() || `contact-${Date.now()}-${Math.random().toString(36).slice(2)}` };
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          submissionId: submissionRef.current.id,
          email: values.email.trim(),
          ...(trimmedPhone ? { phone: trimmedPhone } : {}),
          projectType: apiProjectType,
          message: apiMessage,
          companyWebsite: values.companyWebsite,
          source: 'contact_form',
          visitorId,
          sessionId,
          pagePath: typeof window !== 'undefined' ? window.location.pathname || '/' : '/',
          referrer: attr.referrer,
          utmSource: attr.utmSource,
          utmMedium: attr.utmMedium,
          utmCampaign: attr.utmCampaign,
          hasClickId: attr.hasClickId,
          deviceType: dev.deviceType,
          deviceTier: dev.deviceTier,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data?.ok === false) {
        if (data?.errors && typeof data.errors === 'object') {
          setErrors(prev => ({ ...prev, ...data.errors }));
        }
        setFormError(
          data?.message ||
            `We could not send your note right now. Please email us directly at ${SITE.email}.`
        );
        setStatus('idle');
        return;
      }

      setStatus('success');
      setCoachSwaps(c => c + 1);
      trackEvent('lead_submitted', {
        projectType: selectedSlug,
        source: 'contact_form',
        ...(data?.leadId ? { leadId: data.leadId } : {}),
      });
      submissionRef.current = null;
      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent('projekts:contact-success', {
            detail: { projectType: selectedSlug },
          })
        );
      }
    } catch {
      setFormError(
        `We could not send your note right now. Please email us directly at ${SITE.email}.`
      );
      setStatus('idle');
    }
  };

  const handleReset = () => {
    hasFocusedFormRef.current = false;
    hasTypedBriefRef.current = false;
    setValues({
      name: '',
      email: '',
      phone: '',
      projectType: readServiceFromLocation(allowedServiceSlugs) || '',
      message: '',
      companyWebsite: '',
    });
    setErrors({});
    setFormError('');
    setStatus('idle');
    setFocusedField('');
    setFormResetCount(c => c + 1);
    setCoachSwaps(c => c + 1);
  };

  const isSubmitting = status === 'submitting';
  const contactSceneKey = useMemo(() => {
    if (status === 'success') return 'celebrate';
    const pt = values.projectType;
    if (!pt) return 'listen';
    if (pt === 'mobile-app-development') return 'mobile';
    if (pt === 'search-engine-optimization' || pt === 'seo') return 'seo';
    if (pt === 'paid-advertising' || pt === 'paid-ads') return 'ads';
    return 'software';
  }, [status, values.projectType]);

  const checklistProgress =
    status === 'success'
      ? 3
      : Number(!validateField('name', values.name, allowedServiceSlugs)) +
        Number(!validateField('email', values.email, allowedServiceSlugs)) +
        Number(!validateField('projectType', values.projectType, allowedServiceSlugs));

  const proboCoach = getProboBriefTip({
    status,
    focusedField,
    projectType: values.projectType,
  });

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="pv-section pv-section--spacious pv-contact-section"
    >
      <span id="start" className="pv-anchor-alias" aria-hidden="true" />

      <Container>
        <Reveal className="pv-contact-panel">
          <div className="pv-contact-main">
            <div className="pv-contact-header">
              <span className="pv-eyebrow">Start a project</span>
              <h2 id="contact-heading" className="pv-h2">
                Tell us what you&apos;re building.
              </h2>
              <p className="pv-section-intro">
                Share a few details about your product, workflow or growth goals and we&apos;ll
                reply with a clear scope and next steps.
              </p>
            </div>

            {status === 'success' ? (
              <div
                className={`pv-contact-success${
                  !motionDisabled ? ' pv-contact-success-enter' : ''
                }`}
                role="status"
                aria-live="polite"
              >
                <span className="pv-check-wrap" aria-hidden="true">
                  <svg
                    className="pv-check-svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      className="pv-check-path"
                      d="M4.5 12.75L9.75 18L19.5 6.75"
                      stroke="currentColor"
                      strokeWidth="2.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>

                <h3 className="pv-contact-success-title">
                  Thanks. Probo has passed it on.
                </h3>

                <p className="pv-contact-success-copy">
                  We have your details and will reply from {SITE.email} with next steps.
                </p>

                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleReset}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                key={`contact-form-${formResetCount}`}
                className={`pv-contact-form${isSubmitting ? ' is-submitting' : ''}${
                  formResetCount > 0 && !motionDisabled ? ' pv-contact-form-enter' : ''
                }`}
                noValidate
                onSubmit={handleSubmit}
              >
                <div className="pv-contact-row">
                  <div className="pv-field">
                    <label htmlFor="contact-name">Your name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Alex Rivera"
                      className="pv-input"
                      value={values.name}
                      onFocus={handleFocus}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    />
                    {errors.name ? (
                      <p id="contact-name-error" role="alert" className="pv-field-error">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div className="pv-field">
                    <label htmlFor="contact-email">Work email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="alex@company.com"
                      className="pv-input"
                      value={values.email}
                      onFocus={handleFocus}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    />
                    {errors.email ? (
                      <p id="contact-email-error" role="alert" className="pv-field-error">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="pv-contact-row">
                  <div className="pv-field">
                    <label htmlFor="contact-project-type">Project type</label>
                    <select
                      id="contact-project-type"
                      name="projectType"
                      required
                      className="pv-select"
                      value={values.projectType}
                      onFocus={handleFocus}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.projectType)}
                      aria-describedby={
                        errors.projectType ? 'contact-project-type-error' : undefined
                      }
                    >
                      <option value="" disabled>
                        Select a project type
                      </option>
                      {resolvedServices.map(service => (
                        <option key={service.slug} value={service.slug}>
                          {service.title}
                        </option>
                      ))}
                      <option value="other">Not sure yet / multiple services</option>
                    </select>
                    {errors.projectType ? (
                      <p
                        id="contact-project-type-error"
                        role="alert"
                        className="pv-field-error"
                      >
                        {errors.projectType}
                      </p>
                    ) : null}
                  </div>

                  <div className="pv-field">
                    <label htmlFor="contact-phone">
                      WhatsApp / phone <span className="pv-label-optional">(optional)</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+1 (555) 000-0000"
                      className="pv-input"
                      value={values.phone}
                      onFocus={handleFocus}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                    />
                    {errors.phone ? (
                      <p id="contact-phone-error" role="alert" className="pv-field-error">
                        {errors.phone}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="pv-field">
                  <label htmlFor="contact-message">
                    Project details{' '}
                    <span className="pv-label-optional">(optional)</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="What are you building, what is the current workflow or acquisition goal, and what timeline do you have in mind?"
                    className="pv-textarea"
                    value={values.message}
                    onFocus={handleFocus}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                  />
                  {errors.message ? (
                    <p id="contact-message-error" role="alert" className="pv-field-error">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div className="pv-honeypot" aria-hidden="true">
                  <label htmlFor="contact-company-website">Company website</label>
                  <input
                    id="contact-company-website"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.companyWebsite}
                    onChange={handleChange}
                  />
                </div>

                {formError ? (
                  <p role="alert" className="pv-form-error">
                    {formError}
                  </p>
                ) : null}

                <div className="pv-contact-actions">
                  <button
                    type="submit"
                    className="btn-primary pv-contact-submit"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting ? 'true' : 'false'}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="pv-spinner" aria-hidden="true" />
                        <span>Sending your note...</span>
                      </>
                    ) : (
                      <>
                        <span>Start your project</span>
                        <svg
                          className="btn-primary-arrow"
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </>
                    )}
                  </button>

                  <p className="pv-contact-direct">
                    Prefer email? Write to{' '}
                    <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                  </p>
                </div>
              </form>
            )}
          </div>

          <div className="pv-contact-aside">
            <div className="pv-contact-aside-card">
              <h3 className="pv-contact-aside-title">What happens next</h3>
              <ul className="pv-contact-aside-list">
                <li>Written scope &amp; technical architecture breakdown</li>
                <li>Milestone timeline &amp; senior team structure</li>
                <li>Direct reply from an engineering &amp; growth lead within 1 business day</li>
              </ul>
            </div>

            <div className="pv-contact-probo-dock">
              <div
                className={`pv-contact-coach${
                  focusedField || values.projectType || status === 'success' ? ' is-active' : ''
                }`}
                aria-live="polite"
              >
                <span
                  key={`badge-${proboCoach.badge}`}
                  className={`pv-contact-coach-badge${
                    coachSwaps > 0 && !motionDisabled ? ' pv-contact-coach-enter' : ''
                  }`}
                >
                  {proboCoach.badge}
                </span>
                <p
                  key={`msg-${proboCoach.message}`}
                  className={`pv-contact-coach-msg${
                    coachSwaps > 0 && !motionDisabled ? ' pv-contact-coach-enter' : ''
                  }`}
                >
                  {proboCoach.message}
                </p>
              </div>
              <div className="pv-contact-probo-stage">
                <ProboCameo
                  variant="contact"
                  sceneKey={contactSceneKey}
                  actionTrigger={`${status}:${values.projectType}`}
                  checklistProgress={checklistProgress}
                  focusedField={focusedField}
                  width={280}
                  height={280}
                  caption={null}
                  className="pv-contact-probo-cameo"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
