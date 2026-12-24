'use client';

import SmsConsent from '../shared/SmsConsent';
import {
  normalizeRequiredPhone,
  REQUIRED_PHONE_ERROR,
  smsNumber,
  SMS_PHONE_ERROR,
} from '../../lib/sms-consent';
import { currentOffer, validOffer, offers } from '../../lib/lead-context';
import './ContactSection.css';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Container from '../shared/Container';
import { SERVICES_SUMMARY as SERVICES } from '../../content/services-summary';
import { SITE } from '../../content/site';
import {
  getClientDeviceContext,
  getClientTelemetryIds,
  getSessionAttribution,
  trackEvent,
  trackTransformationEvent,
} from '../../lib/analytics';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const QUICK_NEED_PILLS = [
  { id: 'work-smarter', label: 'Custom Software / CRM' },
  { id: 'get-online', label: 'Website / App' },
  { id: 'grow-online', label: 'SEO & Traffic' },
  { id: 'apple-google-wallet-development', label: 'Wallet Loyalty' },
  { id: 'other', label: 'AI / Other' },
];

const QUICK_NEED_IDS = new Set(QUICK_NEED_PILLS.map((item) => item.id));

const BUYER_GOAL_OPTIONS = [
  { id: 'get-online', serviceSlug: 'web-application-development', label: 'Website / App' },
  { id: 'grow-online', serviceSlug: 'search-engine-optimization', label: 'SEO & Traffic' },
  { id: 'work-smarter', serviceSlug: 'custom-software-development', label: 'Custom Software / CRM' },
  {
    id: 'own-more-spend-less',
    serviceSlug: 'custom-software-development',
    label: 'Replace recurring SaaS tools',
  },
];

const BUYER_GOAL_BY_ID = new Map(BUYER_GOAL_OPTIONS.map((g) => [g.id, g]));

const PACKAGE_TO_GOAL = {
  'business-launch': 'get-online',
  'business-growth': 'grow-online',
  'custom-business-solutions': 'work-smarter',
  'monthly-partnership': 'grow-online',
};

const FIELD_INPUT_IDS = {
  name: 'contact-name',
  phone: 'contact-phone',
  email: 'contact-email',
  projectType: 'contact-project-type',
  company: 'contact-company',
  businessWebsite: 'contact-business-website',
  message: 'contact-message',
};

const GROWTH_FALLBACK_SERVICES = [
  { slug: 'search-engine-optimization', title: 'Search Engine Optimization (SEO)' },
  { slug: 'paid-advertising', title: 'Paid Advertising (Google & Meta Ads)' },
];

const SERVICE_QUERY_ALIASES = {
  seo: 'search-engine-optimization',
  'search-engine-optimization': 'search-engine-optimization',
  'paid-ads': 'paid-advertising',
  'paid-advertising': 'paid-advertising',
  'google-ads': 'paid-advertising',
  'meta-ads': 'paid-advertising',
};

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

  if (name === 'phone') {
    if (!normalizeRequiredPhone(trimmed)) {
      return REQUIRED_PHONE_ERROR;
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
      return 'Please select what you need.';
    }
    return '';
  }

  if (name === 'company') {
    if (trimmed.length > 160) {
      return 'Please keep your business name under 160 characters.';
    }
    return '';
  }

  if (name === 'businessWebsite') {
    if (trimmed.length > 300) {
      return 'Please keep your website URL under 300 characters.';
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

function resolveSelectionFromParams(params, allowedServices) {
  if (!params) return '';
  const fromService = normalizeServiceSlug(params.get('service'), allowedServices);
  if (fromService) return fromService;

  const fromGoal = normalizeServiceSlug(params.get('goal'), allowedServices);
  if (fromGoal) return fromGoal;

  const pkg = (params.get('package') || '').trim().toLowerCase();
  if (pkg && PACKAGE_TO_GOAL[pkg] && allowedServices.has(PACKAGE_TO_GOAL[pkg])) {
    return PACKAGE_TO_GOAL[pkg];
  }
  return '';
}

function readServiceFromLocation(allowedServices) {
  if (typeof window === 'undefined') return '';

  try {
    const searchParams = new URLSearchParams(window.location.search);
    const fromSearch = resolveSelectionFromParams(searchParams, allowedServices);
    if (fromSearch) return fromSearch;

    const hash = window.location.hash || '';
    const qIdx = hash.indexOf('?');
    if (qIdx !== -1) {
      const hashParams = new URLSearchParams(hash.slice(qIdx + 1));
      const fromHash = resolveSelectionFromParams(hashParams, allowedServices);
      if (fromHash) return fromHash;
    }
  } catch {
    return '';
  }

  return '';
}

export default function ContactSection({
  services = SERVICES,
  defaultService = '',
  defaultOffer = '',
  defaultGoal = '',
  heading = 'Tell us where you want your business to go.',
  compactTop = false,
}) {
  const resolvedServices = useMemo(() => {
    const base =
      Array.isArray(services) && services.length > 0 ? [...services] : [...SERVICES];
    const existingSlugs = new Set(base.map((s) => s.slug));
    for (const extra of GROWTH_FALLBACK_SERVICES) {
      if (!existingSlugs.has(extra.slug)) {
        base.push(extra);
      }
    }
    return base;
  }, [services]);

  const serviceLabelBySlug = useMemo(() => {
    const map = new Map();
    for (const goal of BUYER_GOAL_OPTIONS) map.set(goal.id, goal.label);
    for (const svc of resolvedServices) map.set(svc.slug, svc.title);
    map.set('other', 'AI / Other');
    return map;
  }, [resolvedServices]);

  const allowedServiceSlugs = useMemo(
    () =>
      new Set([
        ...BUYER_GOAL_OPTIONS.map((g) => g.id),
        ...resolvedServices.map((s) => s.slug),
        'search-engine-optimization',
        'paid-advertising',
        'seo',
        'paid-ads',
        'other',
      ]),
    [resolvedServices]
  );

  const initialSelection =
    normalizeServiceSlug(defaultService, allowedServiceSlugs) ||
    normalizeServiceSlug(defaultGoal, allowedServiceSlugs) ||
    '';

  const [offerId, setOfferId] = useState(() => validOffer(defaultOffer, initialSelection));
  const [smsConsent, setSmsConsent] = useState(false);
  const [showOptionalDetails, setShowOptionalDetails] = useState(false);
  const [showAllPills, setShowAllPills] = useState(false);
  const [values, setValues] = useState(() => ({
    name: '',
    phone: '',
    email: '',
    projectType: initialSelection,
    message: '',
    company: '',
    businessWebsite: '',
    companyWebsite: '',
  }));
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [showErrorSummary, setShowErrorSummary] = useState(false);
  const [errorFocusTick, setErrorFocusTick] = useState(0);
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success'
  const [formResetCount, setFormResetCount] = useState(0);
  const hasFocusedFormRef = useRef(false);
  const submissionRef = useRef(null);
  const hasTypedBriefRef = useRef(false);
  const errorSummaryRef = useRef(null);

  useEffect(() => {
    if (errorFocusTick > 0) {
      errorSummaryRef.current?.focus();
    }
  }, [errorFocusTick]);

  useEffect(() => {
    const applyServiceParam = () => {
      const offer = currentOffer();
      const matched =
        offers[offer]?.service ||
        readServiceFromLocation(allowedServiceSlugs) ||
        normalizeServiceSlug(defaultService, allowedServiceSlugs) ||
        normalizeServiceSlug(defaultGoal, allowedServiceSlugs);
      setOfferId(validOffer(offer, matched));
      if (matched) {
        setShowAllPills(false);
        setValues((prev) => ({ ...prev, projectType: matched }));
        setErrors((prev) => {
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
  }, [allowedServiceSlugs, defaultService, defaultGoal, defaultOffer]);

  const handleFocus = () => {
    if (!hasFocusedFormRef.current) {
      hasFocusedFormRef.current = true;
      trackEvent('contact_focus', { offerId, placement: 'contact_form' });
    }
  };

  const handleSelectNeed = (value) => {
    handleFocus();
    setValues((prev) => ({ ...prev, projectType: value }));
    setOfferId((previous) => validOffer(previous, value));
    if (BUYER_GOAL_BY_ID.has(value)) {
      const goalMeta = BUYER_GOAL_BY_ID.get(value);
      trackTransformationEvent('business_goal_selected', {
        page: typeof window !== 'undefined' ? window.location.pathname || '/' : '/',
        goalId: value,
        serviceId: goalMeta.serviceSlug,
        placement: 'contact_form',
      });
    }
    if (formError) setFormError('');
    if (errors.projectType) {
      setErrors((prev) => ({ ...prev, projectType: '' }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (name === 'phone') setSmsConsent(false);
    if (!hasTypedBriefRef.current && name === 'message' && value.trim().length >= 8) {
      hasTypedBriefRef.current = true;
      trackEvent('brief_typed', { length: value.trim().length });
    }
    if (formError) setFormError('');

    if (errors[name]) {
      const nextErr = validateField(name, value, allowedServiceSlugs);
      setErrors((prev) => ({ ...prev, [name]: nextErr }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const nextErr = validateField(name, value, allowedServiceSlugs);
    setErrors((prev) => ({ ...prev, [name]: nextErr }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const nextErrors = {};
    for (const field of [
      'name',
      'phone',
      'email',
      'projectType',
      'company',
      'businessWebsite',
      'message',
    ]) {
      const msg = validateField(field, values[field], allowedServiceSlugs);
      if (msg) nextErrors[field] = msg;
    }

    const normalizedPhone = normalizeRequiredPhone(values.phone);
    if (smsConsent && !smsNumber(values.phone)) {
      nextErrors.phone = SMS_PHONE_ERROR;
    } else if (!normalizedPhone) {
      nextErrors.phone = REQUIRED_PHONE_ERROR;
    }

    if (nextErrors.company || nextErrors.businessWebsite) {
      setShowOptionalDetails(true);
    }

    setErrors(nextErrors);
    setFormError('');

    const pagePath = typeof window !== 'undefined' ? window.location.pathname || '/' : '/';
    const selectedSlug = values.projectType.trim();
    const goalRecord = BUYER_GOAL_BY_ID.get(selectedSlug) || null;
    const mappedSlug = goalRecord ? goalRecord.serviceSlug : selectedSlug;

    if (Object.keys(nextErrors).length > 0) {
      setShowErrorSummary(true);
      setErrorFocusTick((t) => t + 1);
      trackTransformationEvent('lead_failed', {
        offerId,
        page: pagePath,
        ...(goalRecord ? { goalId: goalRecord.id } : {}),
        ...(mappedSlug ? { serviceId: mappedSlug } : {}),
        placement: 'contact_form',
        status: 'validation_error',
      });
      return;
    }

    setShowErrorSummary(false);
    setStatus('submitting');

    const isNativeBackendSlug =
      SERVICES.some((s) => s.slug === mappedSlug) ||
      mappedSlug === 'search-engine-optimization' ||
      mappedSlug === 'paid-advertising';
    const apiProjectType = isNativeBackendSlug ? mappedSlug : 'other';
    const apiMessage =
      !isNativeBackendSlug && mappedSlug && mappedSlug !== 'other'
        ? `[Selected service: ${mappedSlug}] ${values.message.trim()}`.trim()
        : values.message.trim();

    const { visitorId, sessionId } = getClientTelemetryIds();
    const attr = getSessionAttribution();
    const dev = getClientDeviceContext();
    const trimmedCompany = values.company.trim();
    const trimmedWebsite = values.businessWebsite.trim();
    const resolvedGoal = goalRecord ? goalRecord.id : '';
    const fingerprint = JSON.stringify([
      values.name.trim(),
      values.email.trim().toLowerCase(),
      normalizedPhone,
      smsConsent,
      trimmedCompany,
      trimmedWebsite,
      resolvedGoal,
      apiProjectType,
      apiMessage,
      offerId,
    ]);
    if (submissionRef.current?.fingerprint !== fingerprint) {
      submissionRef.current = {
        fingerprint,
        id:
          window.crypto?.randomUUID?.() ||
          `contact-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      };
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          submissionId: submissionRef.current.id,
          email: values.email.trim(),
          phone: normalizedPhone,
          ...(trimmedCompany ? { company: trimmedCompany } : {}),
          ...(trimmedWebsite ? { businessWebsite: trimmedWebsite } : {}),
          ...(resolvedGoal ? { goal: resolvedGoal } : {}),
          smsConsent,
          projectType: apiProjectType,
          message: apiMessage,
          companyWebsite: values.companyWebsite,
          source: 'contact_form',
          visitorId,
          sessionId,
          pagePath,
          offerId: validOffer(offerId, apiProjectType),
          entryPath: attr.entryPath,
          referrer: attr.referrer,
          utmSource: attr.utmSource,
          utmMedium: attr.utmMedium,
          utmCampaign: attr.utmCampaign,
          hasClickId: attr.hasClickId,
          hasSocialClickId: attr.hasSocialClickId,
          deviceType: dev.deviceType,
          deviceTier: dev.deviceTier,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data?.ok === false) {
        if (data?.errors && typeof data.errors === 'object') {
          if (data.errors.company || data.errors.businessWebsite) {
            setShowOptionalDetails(true);
          }
          setErrors((prev) => ({ ...prev, ...data.errors }));
          setShowErrorSummary(true);
          setErrorFocusTick((t) => t + 1);
        }
        setFormError(
          data?.message ||
            `We could not send your note right now. Please call ${SITE.phone} or email us directly at ${SITE.email}.`
        );
        setStatus('idle');
        trackTransformationEvent('lead_failed', {
          offerId,
          page: pagePath,
          ...(resolvedGoal ? { goalId: resolvedGoal } : {}),
          serviceId: apiProjectType,
          placement: 'contact_form',
          status: String(response.status || 'server_error'),
        });
        return;
      }

      if (!data?.leadId) {
        if (values.companyWebsite) setStatus('success');
        else {
          setFormError('We could not confirm receipt. Please retry.');
          setStatus('idle');
        }
        return;
      }
      setStatus('success');
      if (!data.replayed) {
        trackTransformationEvent('lead_submitted', {
          offerId,
          page: pagePath,
          ...(resolvedGoal ? { goalId: resolvedGoal } : {}),
          serviceId: apiProjectType,
          placement: 'contact_form',
          status: 'ok',
        });
      }
      submissionRef.current = null;
      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent('projekts:contact-success', {
            detail: { projectType: apiProjectType, goal: resolvedGoal || undefined },
          })
        );
      }
    } catch {
      setFormError(
        `We could not send your note right now. Please call ${SITE.phone} or email us directly at ${SITE.email}.`
      );
      setStatus('idle');
      trackTransformationEvent('lead_failed', {
        offerId,
        page: pagePath,
        ...(resolvedGoal ? { goalId: resolvedGoal } : {}),
        serviceId: apiProjectType,
        placement: 'contact_form',
        status: 'network_error',
      });
    }
  };

  const handleReset = () => {
    setSmsConsent(false);
    setShowOptionalDetails(false);
    setShowAllPills(false);
    hasFocusedFormRef.current = false;
    hasTypedBriefRef.current = false;
    setValues({
      name: '',
      phone: '',
      email: '',
      projectType: readServiceFromLocation(allowedServiceSlugs) || initialSelection || '',
      message: '',
      company: '',
      businessWebsite: '',
      companyWebsite: '',
    });
    setErrors({});
    setFormError('');
    setShowErrorSummary(false);
    setStatus('idle');
    setFormResetCount((c) => c + 1);
  };

  const isSubmitting = status === 'submitting';
  const activeErrorEntries = Object.entries(errors).filter(([, msg]) => Boolean(msg));
  const isSpecialistSelection =
    Boolean(values.projectType) && !QUICK_NEED_IDS.has(values.projectType);
  const specialistLabel =
    (offerId && offers[offerId]?.label) ||
    serviceLabelBySlug.get(values.projectType) ||
    values.projectType;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={`pv-section pv-section--spacious pv-contact-section${
        compactTop ? ' pv-contact-section--top' : ''
      }`}
    >
      <span id="start" className="pv-anchor-alias" aria-hidden="true" />

      <Container>
        <div className="pv-contact-panel">
          <div className="pv-contact-main">
            <div className="pv-contact-header">
              <h2 id="contact-heading" className="pv-h2">
                {heading}
              </h2>
              <p className="pv-section-intro">
                Takes ~30 seconds. A senior lead replies within 1 business day with clear scope and
                next steps.
              </p>
            </div>

            {status === 'success' ? (
              <div className="pv-contact-success" role="status" aria-live="polite">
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

                <h3 className="pv-contact-success-title">Thanks. Your scope request is in.</h3>

                <p className="pv-contact-success-copy">
                  We have your details and a senior lead will reply from {SITE.email} within 1
                  business day.
                </p>

                <button type="button" className="btn-secondary" onClick={handleReset}>
                  Send another message
                </button>
              </div>
            ) : (
              <form
                key={`contact-form-${formResetCount}`}
                className={`pv-contact-form${isSubmitting ? ' is-submitting' : ''}`}
                noValidate
                onSubmit={handleSubmit}
              >
                {showErrorSummary && activeErrorEntries.length > 0 ? (
                  <div
                    ref={errorSummaryRef}
                    tabIndex={-1}
                    role="alert"
                    aria-labelledby="contact-error-summary-title"
                    className="pv-error-summary"
                  >
                    <h3 id="contact-error-summary-title" className="pv-error-summary-title">
                      Please check{' '}
                      {activeErrorEntries.length === 1
                        ? 'this field'
                        : `these ${activeErrorEntries.length} fields`}{' '}
                      before sending:
                    </h3>
                    <ul className="pv-error-summary-list">
                      {activeErrorEntries.map(([fieldKey, msg]) => {
                        const inputId = FIELD_INPUT_IDS[fieldKey];
                        return (
                          <li key={fieldKey}>
                            {inputId ? (
                              <a
                                href={`#${inputId}`}
                                onClick={(ev) => {
                                  ev.preventDefault();
                                  document.getElementById(inputId)?.focus();
                                }}
                              >
                                {msg}
                              </a>
                            ) : (
                              msg
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ) : null}

                <div className="pv-contact-row pv-contact-row--three">
                  <div className="pv-field">
                    <label htmlFor="contact-name">
                      Your name <span className="pv-req" aria-hidden="true">*</span>
                    </label>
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
                    <label htmlFor="contact-phone">
                      Mobile / WhatsApp number <span className="pv-req" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      placeholder="+1 (555) 000-0000 or +968 / +92..."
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

                  <div className="pv-field">
                    <label htmlFor="contact-email">
                      Work email <span className="pv-req" aria-hidden="true">*</span>
                    </label>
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

                <fieldset
                  className="pv-need-fieldset"
                  aria-describedby={errors.projectType ? 'contact-project-type-error' : undefined}
                >
                  <legend className="pv-need-legend">
                    What do you need? <span className="pv-req" aria-hidden="true">*</span>
                  </legend>

                  {isSpecialistSelection && !showAllPills ? (
                    <div className="pv-need-specialist" role="status">
                      <span
                        id="contact-project-type"
                        tabIndex={-1}
                        className="pv-need-pill is-selected"
                      >
                        {specialistLabel}
                      </span>
                      <button
                        type="button"
                        className="pv-need-change"
                        onClick={() => setShowAllPills(true)}
                      >
                        Change
                      </button>
                    </div>
                  ) : (
                    <div className="pv-need-pills" role="group" aria-label="What do you need?">
                      {QUICK_NEED_PILLS.map((pill, idx) => {
                        const selected = values.projectType === pill.id;
                        return (
                          <button
                            key={pill.id}
                            id={idx === 0 ? 'contact-project-type' : undefined}
                            type="button"
                            className={`pv-need-pill${selected ? ' is-selected' : ''}`}
                            aria-pressed={selected}
                            onClick={() => handleSelectNeed(pill.id)}
                          >
                            {pill.label}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {offerId && offers[offerId] ? (
                    <div className="pv-contact-offer" role="status">
                      <span>
                        Requested scope · <strong>{offers[offerId].label}</strong>
                      </span>
                      <button type="button" onClick={() => setOfferId('')}>
                        Remove
                      </button>
                    </div>
                  ) : null}

                  {errors.projectType ? (
                    <p id="contact-project-type-error" role="alert" className="pv-field-error">
                      {errors.projectType}
                    </p>
                  ) : null}
                </fieldset>

                <div className="pv-field">
                  <label htmlFor="contact-message">
                    Quick note <span className="pv-label-optional">(optional)</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={2}
                    placeholder="Optional: share your goal or current website in 1–2 lines."
                    className="pv-textarea"
                    value={values.message}
                    onFocus={handleFocus}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  />
                  {errors.message ? (
                    <p id="contact-message-error" role="alert" className="pv-field-error">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div className="pv-optional-wrap">
                  <button
                    type="button"
                    className="pv-optional-toggle"
                    aria-expanded={showOptionalDetails}
                    aria-controls="contact-optional-details"
                    onClick={() => setShowOptionalDetails((open) => !open)}
                  >
                    {showOptionalDetails
                      ? '− Hide company name & website URL'
                      : '+ Add company name or website URL (optional)'}
                  </button>

                  {showOptionalDetails ? (
                    <div id="contact-optional-details" className="pv-contact-row pv-optional-fields">
                      <div className="pv-field">
                        <label htmlFor="contact-company">
                          Company name <span className="pv-label-optional">(optional)</span>
                        </label>
                        <input
                          id="contact-company"
                          name="company"
                          type="text"
                          autoComplete="organization"
                          placeholder="Northside Roofing Co."
                          className="pv-input"
                          value={values.company}
                          onFocus={handleFocus}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={Boolean(errors.company)}
                          aria-describedby={errors.company ? 'contact-company-error' : undefined}
                        />
                        {errors.company ? (
                          <p id="contact-company-error" role="alert" className="pv-field-error">
                            {errors.company}
                          </p>
                        ) : null}
                      </div>

                      <div className="pv-field">
                        <label htmlFor="contact-business-website">
                          Website URL <span className="pv-label-optional">(optional)</span>
                        </label>
                        <input
                          id="contact-business-website"
                          name="businessWebsite"
                          type="url"
                          autoComplete="url"
                          placeholder="https://yourbusiness.com"
                          className="pv-input"
                          value={values.businessWebsite}
                          onFocus={handleFocus}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={Boolean(errors.businessWebsite)}
                          aria-describedby={
                            errors.businessWebsite ? 'contact-business-website-error' : undefined
                          }
                        />
                        {errors.businessWebsite ? (
                          <p
                            id="contact-business-website-error"
                            role="alert"
                            className="pv-field-error"
                          >
                            {errors.businessWebsite}
                          </p>
                        ) : null}
                      </div>
                    </div>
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

                <SmsConsent
                  checked={smsConsent}
                  onChange={(checked) => {
                    setSmsConsent(checked);
                    if (!checked && errors.phone === SMS_PHONE_ERROR) {
                      setErrors((prev) => ({ ...prev, phone: '' }));
                    }
                  }}
                />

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
                        <span>Get my free scope</span>
                        <span aria-hidden="true">→</span>
                      </>
                    )}
                  </button>

                  <p className="pv-contact-direct">
                    Prefer to call or email?{' '}
                    <a href={`tel:${SITE.phoneE164}`} data-placement="contact_form_phone">
                      {SITE.phone}
                    </a>{' '}
                    or <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                  </p>
                </div>
              </form>
            )}
          </div>

          <aside className="pv-contact-aside" aria-label="Direct contact details">
            <div className="pv-contact-aside-card">
              <h3 className="pv-contact-aside-title">What happens next</h3>
              <ul className="pv-contact-aside-list">
                <li>Direct review by a founder or senior technical lead within 1 business day</li>
                <li>Written fixed milestone scope or flat monthly plan — zero hourly billing</li>
                <li>Mutual NDA signed before you share private files or schemas</li>
                <li>100% ownership of source code, designs, Wallet keys, and ad accounts</li>
              </ul>
              <div className="pv-contact-aside-links">
                <p className="pv-contact-direct">
                  US &amp; Canada toll-free:{' '}
                  <a href={`tel:${SITE.phoneE164}`} data-placement="contact_aside_phone">
                    {SITE.phone}
                  </a>
                </p>
                <p className="pv-contact-direct">
                  Email directly:{' '}
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </p>
                <p className="pv-contact-direct">
                  <Link href="/about" prefetch={false} className="pv-inline-link">
                    Meet our engineering &amp; growth team
                  </Link>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
