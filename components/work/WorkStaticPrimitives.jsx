import { CLIENT_DISPLAY_SPECS, CLIENT_NAME_OVERRIDES } from '../../content/clients';

export function ArrowRightIcon({ className = 'pv-work-cta-arrow' }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3.25 8h9.5" />
      <path d="M8.75 4l4 4-4 4" />
    </svg>
  );
}

/**
 * Displays the matched client SVG mark cleanly from /clients/* with accessible label fallback.
 */
export function ClientMark({ entry, clients = [], showLocation = false }) {
  if (!entry) return null;
  const matched = Array.isArray(clients)
    ? entry.clientLogoFile
      ? clients.find((c) => c.file === entry.clientLogoFile)
      : clients.find((c) => c.name === entry.client)
    : null;

  const file = matched?.file || entry.clientLogoFile;
  const spec = matched || (file ? CLIENT_DISPLAY_SPECS[file] : null);
  const src = matched?.src || (file ? `/clients/${file}` : null);
  const label = entry.client || matched?.name || (file ? CLIENT_NAME_OVERRIDES[file] : '') || 'Client engagement';

  return (
    <span className="pv-work-client">
      {src && spec ? (
        <img
          src={src}
          alt={matched?.alt || `${label} logo`}
          width={spec.width}
          height={spec.height}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          className="pv-work-client-logo"
          style={{ filter: spec.restFilter }}
        />
      ) : null}
      <span className="pv-work-client-name">{label}</span>
      {showLocation && entry.location ? (
        <>
          <span className="pv-work-client-sep" aria-hidden="true">·</span>
          <span className="pv-work-client-loc">{entry.location}</span>
        </>
      ) : null}
    </span>
  );
}

/**
 * Displays a verified project metric without synthetic count-up jitter.
 */
export function AnimatedMetric({ metric, compact = false }) {
  if (!metric) return null;
  const formattedValue =
    typeof metric.value === 'number'
      ? metric.value.toLocaleString('en-US')
      : metric.value;
  const displayLabel = compact && metric.shortLabel ? metric.shortLabel : metric.label;

  return (
    <div className="pv-work-metric" title={compact && metric.shortLabel ? metric.label : undefined}>
      <div className="pv-work-metric-head">
        <span className="pv-work-metric-value">
          {metric.prefix || ''}
          {formattedValue}
          {metric.suffix || ''}
        </span>
        {metric.delta ? (
          <span className="pv-work-metric-delta">{metric.delta}</span>
        ) : null}
      </div>
      <span className="pv-work-metric-label">{displayLabel}</span>
    </div>
  );
}
