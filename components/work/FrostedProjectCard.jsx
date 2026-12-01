import Reveal from '../shared/Reveal';
import { ArrowRightIcon, ClientMark } from './WorkStaticPrimitives';
import './frosted-work.css';

function LockTelemetryIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="13"
      height="13"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="pv-frosted-lock-icon"
      aria-hidden="true"
    >
      <rect x="3.25" y="7.25" width="9.5" height="6.5" rx="1.75" />
      <path d="M5.25 7.25V5a2.75 2.75 0 0 1 5.5 0v2.25" />
    </svg>
  );
}

function SchematicTopChrome({ accent = '#B9A6FF', pillWidth = 112 }) {
  return (
    <g>
      <rect x="0" y="0" width="640" height="36" fill="#0b0b12" />
      <line x1="0" y1="36" x2="640" y2="36" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <rect x="18" y="11" width="76" height="14" rx="4" fill="rgba(185,166,255,0.16)" />
      <rect x="104" y="13" width="128" height="10" rx="3" fill="rgba(255,255,255,0.08)" />
      <rect x="242" y="13" width="84" height="10" rx="3" fill="rgba(255,255,255,0.05)" />
      <rect
        x={622 - pillWidth}
        y="9"
        width={pillWidth}
        height="18"
        rx="9"
        fill="rgba(52,211,153,0.14)"
        stroke="rgba(52,211,153,0.34)"
      />
      <circle cx={622 - pillWidth + 11} cy="18" r="3.5" fill={accent} />
      <rect x={622 - pillWidth + 20} y="14" width={pillWidth - 30} height="8" rx="3" fill="rgba(244,244,248,0.55)" />
    </g>
  );
}

function SchematicViewport({ kind, id }) {
  const safeId = String(id || kind || 'sys').replace(/[^a-zA-Z0-9_-]/g, '');
  const curveGradId = `pvFrostCurve-${safeId}`;
  const accentGradId = `pvFrostAccent-${safeId}`;

  switch (kind) {
    case 'construction':
      return (
        <svg
          viewBox="0 0 640 400"
          preserveAspectRatio="xMidYMid slice"
          className="pv-frosted-scene-svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={curveGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(52, 211, 153, 0.34)" />
              <stop offset="100%" stopColor="rgba(52, 211, 153, 0.0)" />
            </linearGradient>
            <linearGradient id={accentGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(185, 166, 255, 0.28)" />
              <stop offset="100%" stopColor="rgba(185, 166, 255, 0.06)" />
            </linearGradient>
          </defs>
          <rect width="640" height="400" fill="#07070c" />
          <SchematicTopChrome accent="#34D399" pillWidth={118} />

          {/* Left: Roof CAD / Zone Inspection Blueprint Grid */}
          <rect x="18" y="48" width="286" height="192" rx="10" fill="#0c0c14" stroke="rgba(255,255,255,0.09)" />
          {[80, 112, 144, 176, 208].map((y) => (
            <line key={`cad-h-${y}`} x1="26" y1={y} x2="296" y2={y} stroke="rgba(185,166,255,0.07)" strokeWidth="1" />
          ))}
          {[66, 114, 162, 210, 258].map((x) => (
            <line key={`cad-v-${x}`} x1={x} y1="56" x2={x} y2="232" stroke="rgba(185,166,255,0.07)" strokeWidth="1" />
          ))}
          {/* Architectural hip & gable roof plan geometry */}
          <polygon
            points="54,90 258,90 274,196 164,196 164,218 44,218"
            fill={`url(#${accentGradId})`}
            stroke="#B9A6FF"
            strokeWidth="1.75"
          />
          <line x1="92" y1="138" x2="226" y2="138" stroke="#EFE6FF" strokeWidth="1.6" />
          <line x1="54" y1="90" x2="92" y2="138" stroke="rgba(239,230,255,0.65)" strokeWidth="1.25" />
          <line x1="258" y1="90" x2="226" y2="138" stroke="rgba(239,230,255,0.65)" strokeWidth="1.25" />
          <line x1="274" y1="196" x2="226" y2="138" stroke="rgba(239,230,255,0.65)" strokeWidth="1.25" />
          <line x1="44" y1="218" x2="92" y2="138" stroke="rgba(239,230,255,0.65)" strokeWidth="1.25" />
          <line x1="164" y1="196" x2="146" y2="138" stroke="rgba(185,166,255,0.5)" strokeDasharray="4 3" />
          {/* Inspection pins */}
          <circle cx="114" cy="116" r="9" fill="rgba(52,211,153,0.22)" />
          <circle cx="114" cy="116" r="4" fill="#34D399" />
          <circle cx="212" cy="122" r="9" fill="rgba(185,166,255,0.26)" />
          <circle cx="212" cy="122" r="4" fill="#EFE6FF" />
          <circle cx="198" cy="172" r="9" fill="rgba(251,191,36,0.24)" />
          <circle cx="198" cy="172" r="4" fill="#FBBF24" />
          <circle cx="98" cy="184" r="8" fill="rgba(52,211,153,0.2)" />
          <circle cx="98" cy="184" r="3.5" fill="#34D399" />

          {/* Right: 4-Stage Estimate CRM Ledger */}
          <rect x="318" y="48" width="304" height="192" rx="10" fill="#0c0c14" stroke="rgba(255,255,255,0.09)" />
          {[0, 1, 2, 3].map((col) => {
            const cx = 330 + col * 71;
            const active = col === 1 || col === 2;
            return (
              <g key={`est-col-${col}`}>
                <rect
                  x={cx}
                  y="60"
                  width="64"
                  height="18"
                  rx="5"
                  fill={active ? 'rgba(185,166,255,0.2)' : 'rgba(255,255,255,0.05)'}
                />
                <rect x={cx} y="86" width="64" height="42" rx="6" fill="#131220" stroke="rgba(185,166,255,0.2)" />
                <rect x={cx + 8} y="96" width="38" height="7" rx="3" fill="rgba(244,244,248,0.68)" />
                <rect
                  x={cx + 8}
                  y="110"
                  width={col === 3 ? 46 : 30}
                  height="6"
                  rx="3"
                  fill={col >= 2 ? '#34D399' : '#B9A6FF'}
                />
                <rect x={cx} y="136" width="64" height="42" rx="6" fill="#11101b" stroke="rgba(255,255,255,0.08)" />
                <rect x={cx + 8} y="146" width="44" height="7" rx="3" fill="rgba(244,244,248,0.48)" />
                <rect x={cx + 8} y="160" width="28" height="6" rx="3" fill="rgba(185,166,255,0.55)" />
                <rect x={cx} y="186" width="64" height="38" rx="6" fill="rgba(255,255,255,0.03)" />
              </g>
            );
          })}

          {/* Bottom: San Diego Local SEO Impressions Curve */}
          <rect x="18" y="252" width="604" height="128" rx="10" fill="#0c0c14" stroke="rgba(255,255,255,0.09)" />
          <line x1="36" y1="292" x2="602" y2="292" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
          <line x1="36" y1="332" x2="602" y2="332" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
          {[48, 86, 124, 162, 200, 238, 276, 314, 352, 390, 428, 466, 504, 542, 580].map((bx, i) => {
            const bh = 20 + ((i * 11) % 36) + i * 2.6;
            return (
              <rect
                key={`seo-b-${bx}`}
                x={bx}
                y={366 - bh}
                width="16"
                height={bh}
                rx="3"
                fill="rgba(185,166,255,0.16)"
              />
            );
          })}
          <path
            d="M44 352 C 130 346, 210 330, 300 314 C 390 298, 470 282, 594 268 L 594 368 L 44 368 Z"
            fill={`url(#${curveGradId})`}
          />
          <path
            d="M44 352 C 130 346, 210 330, 300 314 C 390 298, 470 282, 594 268"
            fill="none"
            stroke="#34D399"
            strokeWidth="2.5"
          />
        </svg>
      );

    case 'property-erp':
      return (
        <svg
          viewBox="0 0 640 400"
          preserveAspectRatio="xMidYMid slice"
          className="pv-frosted-scene-svg"
          aria-hidden="true"
        >
          <rect width="640" height="400" fill="#07070c" />
          <SchematicTopChrome accent="#B9A6FF" pillWidth={126} />

          {/* Top-Left: Multi-Building Unit Occupancy Matrix */}
          <rect x="18" y="48" width="332" height="196" rx="10" fill="#0c0c14" stroke="rgba(255,255,255,0.09)" />
          <rect x="32" y="60" width="76" height="16" rx="4" fill="rgba(185,166,255,0.22)" />
          <rect x="116" y="60" width="76" height="16" rx="4" fill="rgba(255,255,255,0.06)" />
          <rect x="200" y="60" width="76" height="16" rx="4" fill="rgba(255,255,255,0.06)" />
          {Array.from({ length: 32 }).map((_, idx) => {
            const col = idx % 8;
            const row = Math.floor(idx / 8);
            const ux = 32 + col * 38;
            const uy = 88 + row * 36;
            const isMaint = idx === 5 || idx === 18 || idx === 27;
            const isRenewal = idx === 2 || idx === 9 || idx === 14 || idx === 21 || idx === 29;
            const fill = isMaint
              ? 'rgba(251, 191, 36, 0.34)'
              : isRenewal
              ? 'rgba(185, 166, 255, 0.38)'
              : 'rgba(52, 211, 153, 0.3)';
            const stroke = isMaint
              ? 'rgba(251, 191, 36, 0.65)'
              : isRenewal
              ? 'rgba(239, 230, 255, 0.55)'
              : 'rgba(52, 211, 153, 0.55)';
            return (
              <rect
                key={`unit-${idx}`}
                x={ux}
                y={uy}
                width="31"
                height="28"
                rx="5"
                fill={fill}
                stroke={stroke}
                strokeWidth="1"
              />
            );
          })}

          {/* Top-Right: Automated Lease Renewal Queue */}
          <rect x="364" y="48" width="258" height="196" rx="10" fill="#0c0c14" stroke="rgba(255,255,255,0.09)" />
          <rect x="378" y="60" width="118" height="12" rx="4" fill="rgba(244,244,248,0.55)" />
          {[0, 1, 2, 3].map((r) => {
            const ry = 84 + r * 38;
            return (
              <g key={`lease-row-${r}`}>
                <rect x="378" y={ry} width="230" height="30" rx="6" fill="#12111d" stroke="rgba(255,255,255,0.07)" />
                <circle cx="394" cy={ry + 15} r="7" fill="rgba(185,166,255,0.28)" />
                <rect x="408" y={ry + 8} width="86" height="7" rx="3" fill="rgba(244,244,248,0.65)" />
                <rect x="408" y={ry + 18} width="54" height="5" rx="2.5" fill="rgba(154,154,174,0.55)" />
                <rect
                  x="546"
                  y={ry + 8}
                  width="52"
                  height="14"
                  rx="7"
                  fill={r === 1 ? 'rgba(251,191,36,0.22)' : 'rgba(52,211,153,0.2)'}
                />
              </g>
            );
          })}

          {/* Bottom: Maintenance Ticket SLA Bars */}
          <rect x="18" y="256" width="604" height="124" rx="10" fill="#0c0c14" stroke="rgba(255,255,255,0.09)" />
          {[
            { y: 274, w: 468, color: '#34D399' },
            { y: 308, w: 412, color: '#B9A6FF' },
            { y: 342, w: 496, color: '#6EE7B7' },
          ].map((bar, bIdx) => (
            <g key={`sla-${bIdx}`}>
              <rect x="34" y={bar.y} width="78" height="12" rx="4" fill="rgba(244,244,248,0.48)" />
              <rect x="126" y={bar.y + 1} width="474" height="10" rx="5" fill="rgba(255,255,255,0.06)" />
              <rect x="126" y={bar.y + 1} width={bar.w - 90} height="10" rx="5" fill={bar.color} opacity="0.82" />
            </g>
          ))}
        </svg>
      );

    case 'manpower-crm':
      return (
        <svg
          viewBox="0 0 640 400"
          preserveAspectRatio="xMidYMid slice"
          className="pv-frosted-scene-svg"
          aria-hidden="true"
        >
          <rect width="640" height="400" fill="#07070c" />
          <SchematicTopChrome accent="#34D399" pillWidth={112} />

          {/* Left Sidebar: Candidate Skill & Language Filter Facets */}
          <rect x="18" y="48" width="144" height="332" rx="10" fill="#0c0c14" stroke="rgba(255,255,255,0.09)" />
          <rect x="30" y="62" width="88" height="11" rx="3" fill="rgba(239,230,255,0.55)" />
          {[0, 1, 2, 3, 4, 5].map((f) => {
            const fy = 88 + f * 30;
            const checked = f === 0 || f === 1 || f === 3;
            return (
              <g key={`facet-${f}`}>
                <rect
                  x="30"
                  y={fy}
                  width="14"
                  height="14"
                  rx="4"
                  fill={checked ? '#B9A6FF' : 'rgba(255,255,255,0.06)'}
                />
                <rect x="52" y={fy + 3} width={checked ? 84 : 68} height="8" rx="3" fill="rgba(244,244,248,0.5)" />
              </g>
            );
          })}
          <rect x="30" y="286" width="120" height="76" rx="8" fill="rgba(185,166,255,0.1)" stroke="rgba(185,166,255,0.24)" />
          <rect x="42" y="302" width="76" height="9" rx="3" fill="#EFE6FF" opacity="0.6" />
          <rect x="42" y="320" width="94" height="8" rx="3" fill="#34D399" opacity="0.7" />
          <rect x="42" y="338" width="64" height="8" rx="3" fill="rgba(255,255,255,0.25)" />

          {/* Top-Right: Filtered Candidate Roster Table */}
          <rect x="176" y="48" width="446" height="168" rx="10" fill="#0c0c14" stroke="rgba(255,255,255,0.09)" />
          {[0, 1, 2, 3].map((row) => {
            const ry = 62 + row * 37;
            return (
              <g key={`cand-${row}`}>
                <rect x="190" y={ry} width="418" height="30" rx="6" fill="#12111c" stroke="rgba(255,255,255,0.06)" />
                <circle cx="208" cy={ry + 15} r="8" fill="rgba(185,166,255,0.32)" />
                <rect x="224" y={ry + 10} width="104" height="9" rx="3" fill="rgba(244,244,248,0.68)" />
                <rect x="344" y={ry + 9} width="64" height="12" rx="6" fill="rgba(185,166,255,0.18)" />
                <rect x="416" y={ry + 9} width="58" height="12" rx="6" fill="rgba(255,255,255,0.07)" />
                <rect x="536" y={ry + 8} width="60" height="14" rx="7" fill="rgba(52,211,153,0.22)" />
              </g>
            );
          })}

          {/* Bottom-Center: Muscat Sponsor & Visa Stage Tracker */}
          <rect x="176" y="228" width="258" height="152" rx="10" fill="#0c0c14" stroke="rgba(255,255,255,0.09)" />
          <line x1="212" y1="292" x2="398" y2="292" stroke="rgba(185,166,255,0.35)" strokeWidth="2" />
          {[212, 274, 336, 398].map((nx, nIdx) => (
            <g key={`visa-node-${nx}`}>
              <circle
                cx={nx}
                cy="292"
                r="13"
                fill={nIdx < 3 ? 'rgba(52,211,153,0.24)' : 'rgba(185,166,255,0.28)'}
                stroke={nIdx < 3 ? '#34D399' : '#EFE6FF'}
                strokeWidth="2"
              />
              <rect x={nx - 20} y="318" width="40" height="8" rx="3" fill="rgba(244,244,248,0.5)" />
            </g>
          ))}
          <rect x="194" y="246" width="128" height="12" rx="4" fill="rgba(239,230,255,0.55)" />
          <rect x="194" y="344" width="222" height="18" rx="6" fill="rgba(185,166,255,0.12)" />

          {/* Bottom-Right: Bilingual Search Conversion Funnel */}
          <rect x="446" y="228" width="176" height="152" rx="10" fill="#0c0c14" stroke="rgba(255,255,255,0.09)" />
          {[
            { y: 252, w: 144, fill: 'rgba(185,166,255,0.42)' },
            { y: 282, w: 118, fill: 'rgba(185,166,255,0.56)' },
            { y: 312, w: 94, fill: 'rgba(52,211,153,0.48)' },
            { y: 342, w: 72, fill: 'rgba(52,211,153,0.72)' },
          ].map((fBar, idx) => (
            <rect
              key={`funnel-${idx}`}
              x={462 + (144 - fBar.w) / 2}
              y={fBar.y}
              width={fBar.w}
              height="18"
              rx="5"
              fill={fBar.fill}
            />
          ))}
        </svg>
      );

    case 'security-ops':
      return (
        <svg
          viewBox="0 0 640 400"
          preserveAspectRatio="xMidYMid slice"
          className="pv-frosted-scene-svg"
          aria-hidden="true"
        >
          <rect width="640" height="400" fill="#07070c" />
          <SchematicTopChrome accent="#34D399" pillWidth={132} />

          {/* Left: Multi-City Guard Deployment Radar & Hub Network */}
          <rect x="18" y="48" width="286" height="202" rx="10" fill="#0c0c14" stroke="rgba(255,255,255,0.09)" />
          <circle cx="161" cy="149" r="76" fill="none" stroke="rgba(185,166,255,0.12)" strokeWidth="1" />
          <circle cx="161" cy="149" r="48" fill="none" stroke="rgba(185,166,255,0.16)" strokeDasharray="4 4" />
          <line x1="72" y1="149" x2="250" y2="149" stroke="rgba(255,255,255,0.06)" />
          <line x1="161" y1="64" x2="161" y2="234" stroke="rgba(255,255,255,0.06)" />
          {/* Multi-city telemetry links */}
          <polyline
            points="112,102 168,92 214,138 184,198 106,186 112,102"
            fill="rgba(185,166,255,0.08)"
            stroke="#B9A6FF"
            strokeWidth="1.5"
          />
          {[
            [112, 102, '#34D399'],
            [168, 92, '#EFE6FF'],
            [214, 138, '#34D399'],
            [184, 198, '#34D399'],
            [106, 186, '#B9A6FF'],
          ].map(([hx, hy, col], idx) => (
            <g key={`hub-${idx}`}>
              <circle cx={hx} cy={hy} r="10" fill="rgba(52,211,153,0.18)" />
              <circle cx={hx} cy={hy} r="4.5" fill={col} />
            </g>
          ))}

          {/* Right: Corporate SLA Quote & Shift Coverage CRM */}
          <rect x="318" y="48" width="304" height="202" rx="10" fill="#0c0c14" stroke="rgba(255,255,255,0.09)" />
          <rect x="334" y="62" width="136" height="12" rx="4" fill="rgba(244,244,248,0.58)" />
          {[0, 1, 2, 3].map((s) => {
            const sy = 86 + s * 38;
            return (
              <g key={`sec-row-${s}`}>
                <rect x="334" y={sy} width="272" height="30" rx="6" fill="#12111d" stroke="rgba(255,255,255,0.07)" />
                <rect x="346" y={sy + 10} width="92" height="9" rx="3" fill="rgba(244,244,248,0.65)" />
                <rect x="452" y={sy + 9} width="24" height="12" rx="3" fill="rgba(52,211,153,0.42)" />
                <rect x="480" y={sy + 9} width="24" height="12" rx="3" fill="rgba(52,211,153,0.42)" />
                <rect x="508" y={sy + 9} width="24" height="12" rx="3" fill="rgba(185,166,255,0.42)" />
                <rect x="548" y={sy + 8} width="46" height="14" rx="7" fill="rgba(185,166,255,0.22)" />
              </g>
            );
          })}

          {/* Bottom: National Commercial Keyword Index Bars */}
          <rect x="18" y="262" width="604" height="118" rx="10" fill="#0c0c14" stroke="rgba(255,255,255,0.09)" />
          {Array.from({ length: 18 }).map((_, i) => {
            const kx = 36 + i * 32;
            const kh = 24 + ((i * 13) % 32) + i * 2.2;
            return (
              <rect
                key={`kw-${i}`}
                x={kx}
                y={366 - kh}
                width="18"
                height={kh}
                rx="4"
                fill={i % 3 === 0 ? 'rgba(52,211,153,0.46)' : 'rgba(185,166,255,0.34)'}
              />
            );
          })}
          <path
            d="M42 344 Q 210 324, 340 304 T 592 278"
            fill="none"
            stroke="#EFE6FF"
            strokeWidth="2"
          />
        </svg>
      );

    case 'travel-visa':
      return (
        <svg
          viewBox="0 0 640 400"
          preserveAspectRatio="xMidYMid slice"
          className="pv-frosted-scene-svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={curveGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(185, 166, 255, 0.34)" />
              <stop offset="100%" stopColor="rgba(185, 166, 255, 0.0)" />
            </linearGradient>
          </defs>
          <rect width="640" height="400" fill="#07070c" />
          <SchematicTopChrome accent="#B9A6FF" pillWidth={118} />

          {/* Left: Multi-Entry Visa Document Verification Checklist */}
          <rect x="18" y="48" width="234" height="202" rx="10" fill="#0c0c14" stroke="rgba(255,255,255,0.09)" />
          <rect x="32" y="62" width="206" height="44" rx="7" fill="rgba(185,166,255,0.12)" stroke="rgba(239,230,255,0.26)" />
          <rect x="44" y="72" width="32" height="24" rx="4" fill="rgba(239,230,255,0.28)" />
          <rect x="86" y="74" width="112" height="8" rx="3" fill="rgba(244,244,248,0.68)" />
          <rect x="86" y="88" width="136" height="6" rx="3" fill="rgba(52,211,153,0.62)" />
          {[0, 1, 2, 3].map((doc) => {
            const dy = 118 + doc * 30;
            return (
              <g key={`doc-${doc}`}>
                <circle cx="42" cy={dy + 9} r="7" fill="rgba(52,211,153,0.24)" stroke="#34D399" strokeWidth="1.5" />
                <rect x="58" y={dy + 5} width="124" height="8" rx="3" fill="rgba(244,244,248,0.56)" />
                <rect x="194" y={dy + 4} width="42" height="10" rx="5" fill="rgba(185,166,255,0.22)" />
              </g>
            );
          })}

          {/* Right: Embassy Stage Kanban Pipeline Board */}
          <rect x="266" y="48" width="356" height="202" rx="10" fill="#0c0c14" stroke="rgba(255,255,255,0.09)" />
          {[0, 1, 2, 3].map((lane) => {
            const lx = 280 + lane * 84;
            return (
              <g key={`emb-lane-${lane}`}>
                <rect x={lx} y="62" width="76" height="16" rx="4" fill="rgba(185,166,255,0.18)" />
                <rect x={lx} y="86" width="76" height="46" rx="6" fill="#131220" stroke="rgba(185,166,255,0.22)" />
                <rect x={lx + 8} y="96" width="52" height="7" rx="3" fill="rgba(244,244,248,0.65)" />
                <rect x={lx + 8} y="110" width="38" height="10" rx="5" fill={lane >= 2 ? 'rgba(52,211,153,0.34)' : 'rgba(185,166,255,0.3)'} />
                <rect x={lx} y="140" width="76" height="46" rx="6" fill="#11101b" stroke="rgba(255,255,255,0.08)" />
                <rect x={lx + 8} y="150" width="46" height="7" rx="3" fill="rgba(244,244,248,0.48)" />
                <rect x={lx + 8} y="164" width="32" height="10" rx="5" fill="rgba(185,166,255,0.22)" />
                <rect x={lx} y="194" width="76" height="42" rx="6" fill="rgba(255,255,255,0.03)" />
              </g>
            );
          })}

          {/* Bottom: Destination Search SEO Telemetry */}
          <rect x="18" y="262" width="604" height="118" rx="10" fill="#0c0c14" stroke="rgba(255,255,255,0.09)" />
          <path
            d="M36 356 C 128 342, 224 316, 332 308 C 430 300, 512 284, 604 274 L 604 368 L 36 368 Z"
            fill={`url(#${curveGradId})`}
          />
          <path
            d="M36 356 C 128 342, 224 316, 332 308 C 430 300, 512 284, 604 274"
            fill="none"
            stroke="#B9A6FF"
            strokeWidth="2.5"
          />
          <path
            d="M36 362 C 144 352, 248 338, 356 322 C 456 308, 528 296, 604 288"
            fill="none"
            stroke="#34D399"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
        </svg>
      );

    case 'ecommerce-crm':
    default:
      return (
        <svg
          viewBox="0 0 640 400"
          preserveAspectRatio="xMidYMid slice"
          className="pv-frosted-scene-svg"
          aria-hidden="true"
        >
          <rect width="640" height="400" fill="#07070c" />
          <SchematicTopChrome accent="#EFE6FF" pillWidth={124} />

          {/* Left: Luxury Catalog Conversion Grid (2x2 Architectural Tiles) */}
          <rect x="18" y="48" width="320" height="202" rx="10" fill="#0c0c14" stroke="rgba(255,255,255,0.09)" />
          {[0, 1, 2, 3].map((tile) => {
            const tx = 32 + (tile % 2) * 148;
            const ty = 62 + Math.floor(tile / 2) * 88;
            return (
              <g key={`cat-tile-${tile}`}>
                <rect x={tx} y={ty} width="138" height="78" rx="8" fill="#131220" stroke="rgba(185,166,255,0.2)" />
                <rect x={tx + 10} y={ty + 10} width="42" height="58" rx="6" fill="rgba(185,166,255,0.16)" />
                <rect x={tx + 23} y={ty + 18} width="16" height="8" rx="2" fill="rgba(239,230,255,0.55)" />
                <rect x={tx + 19} y={ty + 28} width="24" height="32" rx="4" fill="rgba(239,230,255,0.34)" />
                <rect x={tx + 62} y={ty + 14} width="64" height="8" rx="3" fill="rgba(244,244,248,0.68)" />
                <rect x={tx + 62} y={ty + 28} width="44" height="7" rx="3" fill="rgba(185,166,255,0.48)" />
                <rect x={tx + 62} y={ty + 50} width="56" height="14" rx="7" fill="rgba(52,211,153,0.24)" />
              </g>
            );
          })}

          {/* Right: Repeat-Buyer CRM Segments & Order Queue */}
          <rect x="352" y="48" width="270" height="202" rx="10" fill="#0c0c14" stroke="rgba(255,255,255,0.09)" />
          <rect x="368" y="62" width="128" height="12" rx="4" fill="rgba(244,244,248,0.6)" />
          {[
            { y: 88, w: 204, fill: '#B9A6FF' },
            { y: 118, w: 168, fill: '#34D399' },
            { y: 148, w: 136, fill: 'rgba(239,230,255,0.65)' },
          ].map((seg, sIdx) => (
            <g key={`buyer-seg-${sIdx}`}>
              <rect x="368" y={seg.y} width="238" height="18" rx="6" fill="rgba(255,255,255,0.05)" />
              <rect x="368" y={seg.y} width={seg.w} height="18" rx="6" fill={seg.fill} opacity="0.62" />
            </g>
          ))}
          <rect x="368" y="182" width="238" height="54" rx="8" fill="#12111d" stroke="rgba(255,255,255,0.07)" />
          <rect x="382" y="196" width="118" height="8" rx="3" fill="rgba(244,244,248,0.62)" />
          <rect x="382" y="212" width="84" height="8" rx="3" fill="rgba(52,211,153,0.58)" />
          <rect x="536" y="198" width="56" height="20" rx="10" fill="rgba(185,166,255,0.24)" />

          {/* Bottom: Product Schema Index Status & Mobile Checkout Velocity */}
          <rect x="18" y="262" width="604" height="118" rx="10" fill="#0c0c14" stroke="rgba(255,255,255,0.09)" />
          {[0, 1, 2].map((sc) => (
            <g key={`schema-pill-${sc}`}>
              <rect
                x={34 + sc * 98}
                y="282"
                width="88"
                height="26"
                rx="7"
                fill="rgba(52,211,153,0.16)"
                stroke="rgba(52,211,153,0.36)"
              />
              <rect x={48 + sc * 98} y="291" width="60" height="8" rx="3" fill="rgba(244,244,248,0.65)" />
            </g>
          ))}
          <rect x="34" y="322" width="284" height="40" rx="7" fill="rgba(185,166,255,0.1)" />
          <rect x="48" y="338" width="218" height="8" rx="4" fill="#B9A6FF" opacity="0.65" />
          <path
            d="M342 356 C 402 348, 456 322, 514 306 C 552 296, 580 284, 604 278"
            fill="none"
            stroke="#34D399"
            strokeWidth="2.5"
          />
        </svg>
      );
  }
}

function isCoreCapabilityTag(tag) {
  return /\b(crm|seo)\b/i.test(String(tag || ''));
}

export default function FrostedProjectCard({ project, clients = [], stagger = 0 }) {
  if (!project) return null;

  const clientEntry = {
    client: project.client,
    clientLogoFile: project.clientLogoFile,
    location: project.locationLabel,
  };

  const kpis = Array.isArray(project.telemetryKpis) ? project.telemetryKpis.slice(0, 3) : [];
  const stages = Array.isArray(project.pipelineStages) ? project.pipelineStages.slice(0, 4) : [];
  const stackTags = Array.isArray(project.deliveredStack) ? project.deliveredStack : [];
  const walkthroughHref = `/#contact?service=${project.serviceParam || 'custom-software-development'}`;

  return (
    <Reveal
      as="div"
      stagger={stagger}
      role="listitem"
      className="pv-work-card pv-work-card--compact pv-frosted-card"
    >
      <div className="pv-work-visual pv-work-visual--compact pv-work-visual--card pv-frosted-visual">
        <div className="pv-work-stage">
          {/* Sharp Unblurred Top Architectural Bar */}
          <div className="pv-work-stage-bar">
            <span className="pv-work-stage-route" title={project.routeLabel}>
              {project.routeLabel}
            </span>
            <span className="pv-frosted-stage-status">
              <span className="pv-frosted-stage-dot" aria-hidden="true" />
              <span>Live in production</span>
            </span>
          </div>

          {/* Selective Optical Frost Viewport */}
          <div
            className="pv-work-stage-viewport pv-frosted-viewport"
            role="img"
            aria-label={`${project.client} live production system preview`}
          >
            <div className="pv-frosted-scene" aria-hidden="true">
              <SchematicViewport kind={project.mockupKind} id={project.id} />
            </div>
            <div className="pv-frosted-glaze" aria-hidden="true" />

            {/* Razor-Sharp Foreground Glass Telemetry Badge */}
            <div className="pv-frosted-hud">
              <div className="pv-frosted-hud-top">
                <span className="pv-frosted-hud-badge">
                  <LockTelemetryIcon />
                  <span className="pv-frosted-live-pulse" aria-hidden="true" />
                  <span className="pv-frosted-hud-badge-text">
                    Live in production
                  </span>
                </span>
                {project.sector ? (
                  <span className="pv-frosted-hud-sector">{project.sector}</span>
                ) : null}
              </div>

              {kpis.length > 0 ? (
                <div className="pv-frosted-kpis">
                  {kpis.map((kpi) => (
                    <div key={`${project.id}-${kpi.label}`} className="pv-frosted-kpi">
                      <span className="pv-frosted-kpi-label">{kpi.label}</span>
                      <span className="pv-frosted-kpi-value">{kpi.value}</span>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          {/* Sharp 4-Stage Architecture Pipeline Strip */}
          {stages.length > 0 ? (
            <ol className="pv-frosted-pipeline" aria-label={`${project.client} system workflow`}>
              {stages.map((stage, idx) => (
                <li key={`${project.id}-stage-${stage}`} className="pv-frosted-pipeline-step">
                  <span className="pv-frosted-pipeline-idx">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="pv-frosted-pipeline-label">{stage}</span>
                </li>
              ))}
            </ol>
          ) : null}
        </div>
      </div>

      {/* Card Body Below the Frosted Stage */}
      <div className="pv-work-body pv-frosted-body">
        <div className="pv-frosted-body-top">
          <div className="pv-work-meta-row pv-frosted-meta-row">
            {project.clientLogoFile ? (
              <ClientMark entry={clientEntry} clients={clients} showLocation />
            ) : (
              <span className="pv-work-client">
                <span className="pv-frosted-monogram" aria-hidden="true">
                  {project.monogram}
                </span>
                <span className="pv-work-client-name">{project.client}</span>
                {project.locationLabel ? (
                  <>
                    <span className="pv-work-client-sep" aria-hidden="true">
                      ·
                    </span>
                    <span className="pv-work-client-loc">{project.locationLabel}</span>
                  </>
                ) : null}
              </span>
            )}

            {project.domain ? (
              <span className="pv-frosted-domain-badge">{project.domain}</span>
            ) : null}
          </div>

          <h3 className="pv-work-h3 pv-frosted-h3">{project.headline}</h3>
          <p className="pv-work-summary">{project.summary}</p>
        </div>

        <div className="pv-work-card-footer pv-frosted-footer">
          {stackTags.length > 0 ? (
            <ul className="pv-work-tags" aria-label="Delivered capabilities">
              {stackTags.map((tag) => (
                <li
                  key={`${project.id}-tag-${tag}`}
                  className={`pv-work-tag${isCoreCapabilityTag(tag) ? ' pv-work-tag--core' : ''}`}
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}

          <a href={walkthroughHref} className="pv-work-cta pv-frosted-cta">
            <span>Request architecture walkthrough</span>
            <ArrowRightIcon />
          </a>
        </div>
      </div>
    </Reveal>
  );
}
