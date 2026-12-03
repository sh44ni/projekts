'use client';

export default function ProboContextTrigger({
  label = 'Ask Probo',
  contextType = 'general',
  contextId = '',
  promptHint = '',
  className = '',
}) {
  const handleClick = () => {
    if (typeof window === 'undefined') return;
    window.dispatchEvent(
      new CustomEvent('pv:open-probo', {
        detail: {
          contextType,
          contextId,
          promptHint,
        },
      })
    );
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`pv-probo-trigger${className ? ` ${className}` : ''}`}
      data-probo-context-type={contextType}
      data-probo-context-id={contextId || undefined}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M2.5 4.25C2.5 3.2835 3.2835 2.5 4.25 2.5H11.75C12.7165 2.5 13.5 3.2835 13.5 4.25V9.25C13.5 10.2165 12.7165 11 11.75 11H6.75L3.5 13.5V11H4.25C3.2835 11 2.5 10.2165 2.5 9.25V4.25Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
      <span>{label}</span>
    </button>
  );
}
