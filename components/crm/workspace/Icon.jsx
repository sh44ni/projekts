const paths = {
  overview: (
    <>
      <rect x="3" y="3" width="7" height="11" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
      <rect x="3" y="18" width="7" height="3" rx="1.5" />
    </>
  ),
  leads: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M9 4v16M15 4v16M6 8v4M12 8v6M18 8v3" />
    </>
  ),
  clients: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v3" />
    </>
  ),
  proposals: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6M8 13h8M8 17h5" />
    </>
  ),
  contracts: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6M8 13h6M8 18l2-3 2 3 4-2" />
    </>
  ),
  invoices: (
    <>
      <path d="M5 3h14v19l-4-2-3 2-3-2-4 2Z" />
      <path d="M8 7h8M8 11h8M8 15h4" />
    </>
  ),
  accounts: (
    <>
      <path d="M3 3v18h18M8 16v-4M13 16V7M18 16v-6" />
    </>
  ),
  inbox: (
    <>
      <path d="m3 9 3-6h12l3 6v11H3Z" />
      <path d="M3 12h5l2 4h4l2-4h5" />
    </>
  ),
  reports: (
    <>
      <path d="M3 3v18h18M8 17v-6M13 17V5M18 17v-8" />
    </>
  ),
  services: <path d="M2 12h5l3-6 4 12 3-6h5" />,
  settings: (
    <>
      <path
        d="m9 3-1 3-3 1v4l3 1 1 3h4l1-3 3-1V7l-3-1-1-3Z"
        transform="translate(2 2)"
      />
      <circle cx="13" cy="11" r="3" />
    </>
  ),
  menu: (
    <>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 5 5" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  chevron: <path d="m7 10 5 5 5-5" />,
  arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  more: (
    <>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  filter: (
    <>
      <path d="M4 6h16M7 12h10M10 18h4" />
      <circle cx="9" cy="6" r="2" />
      <circle cx="15" cy="12" r="2" />
    </>
  ),
  list: (
    <>
      <path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 8a8 8 0 1 0 0 8M20 3v5h-5" />
    </>
  ),
  external: (
    <>
      <path d="M14 3h7v7M21 3 10 14M10 3H4v17h16v-6" />
    </>
  ),
  logout: (
    <>
      <path d="M9 4H3v16h6M9 12h12m-5-5 5 5-5 5" />
    </>
  ),
  edit: (
    <>
      <path d="m16 3 5 5-12 12-6 1 1-6ZM13 6l5 5" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  save: (
    <>
      <path d="M3 3h15l3 3v15H3ZM7 3v6h10V3M7 21v-8h10v8" />
    </>
  ),
};
export default function Icon({ name, className = "" }) {
  return (
    <svg
      className={`cw-svg ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] || paths.proposals}
    </svg>
  );
}
