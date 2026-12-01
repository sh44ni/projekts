/* Illustrative sample data — fictional metrics and names, not a client result */

export const CARD_WEB_CSS = `
/* Illustrative sample data — fictional metrics and names, not a client result */
.card-web {
  position: absolute;
  width: 100%;
  height: 100%;
  max-width: 460px;
  max-height: 300px;
  min-height: 300px;
  box-sizing: border-box;
  background: rgba(12, 12, 17, 0.86);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  box-shadow: 0 20px 46px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  overflow: hidden;
  font-family: 'Outfit', sans-serif;
  color: #F4F4F8;
  display: grid;
  grid-template-columns: 36px 1fr;
  user-select: none;
  -webkit-font-smoothing: antialiased;
}

.card-web *,
.card-web *::before,
.card-web *::after {
  box-sizing: border-box;
}

.wb-num {
  font-variant-numeric: tabular-nums;
}

/* Slim Sidebar (36px) */
.wb-sidebar {
  width: 36px;
  height: 100%;
  background: rgba(255, 255, 255, 0.015);
  border-right: 1px solid rgba(255, 255, 255, 0.06);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 9px 0;
  justify-content: space-between;
}

.wb-side-top {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.wb-brand-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #EFE6FF 0%, #B9A6FF 65%, rgba(185, 166, 255, 0.4) 100%);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.45);
  margin-bottom: 4px;
}

.wb-nav-btn {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #9A9AAE;
  transition: color 0.18s ease, background 0.18s ease;
}

.wb-nav-btn svg {
  width: 13px;
  height: 13px;
  stroke: currentColor;
  fill: none;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.wb-nav-btn.is-active {
  background: rgba(185, 166, 255, 0.16);
  color: #EFE6FF;
  box-shadow: inset 0 0 0 1px rgba(185, 166, 255, 0.28);
}

/* Main Area */
.wb-main {
  display: flex;
  flex-direction: column;
  min-width: 0;
  height: 100%;
}

/* Top Bar (32px) */
.wb-topbar {
  height: 32px;
  min-height: 32px;
  padding: 0 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.wb-search {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 20px;
  padding: 0 7px;
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid rgba(255, 255, 255, 0.06);
  color: #9A9AAE;
  font-size: 10px;
  flex: 1;
  max-width: 220px;
}

.wb-search svg {
  width: 10px;
  height: 10px;
  stroke: #9A9AAE;
  fill: none;
  stroke-width: 1.8;
  flex-shrink: 0;
}

.wb-search-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
}

.wb-kbd {
  font-size: 10px;
  color: #A9A9BC;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 3px;
  padding: 0 4px;
  line-height: 14px;
  font-variant-numeric: tabular-nums;
}

.wb-top-right {
  display: flex;
  align-items: center;
  gap: 7px;
}

.wb-live-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 18px;
  padding: 0 7px;
  border-radius: 999px;
  background: rgba(52, 211, 153, 0.14);
  border: 1px solid rgba(52, 211, 153, 0.25);
  color: #34D399;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.01em;
}

.wb-live-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #34D399;
}

.wb-avatar {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(185, 166, 255, 0.18);
  border: 1px solid rgba(185, 166, 255, 0.3);
  color: #EFE6FF;
  font-size: 10px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  letter-spacing: 0.01em;
}

/* Content Body */
.wb-body {
  padding: 6px 10px 7px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  flex: 1;
  min-height: 0;
}

/* KPI Row */
.wb-kpis {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}

.wb-kpi {
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  padding: 5px 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  transition: border-color 0.35s ease, box-shadow 0.35s ease, background 0.35s ease;
}

.wb-kpi.wb-kpi-flash {
  border-color: rgba(185, 166, 255, 0.55);
  background: rgba(185, 166, 255, 0.07);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}

.wb-kpi-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3px;
}

.wb-kpi-label {
  font-size: 10px;
  color: #9A9AAE;
  font-weight: 400;
  white-space: nowrap;
}

.wb-kpi-delta {
  font-size: 10px;
  font-weight: 500;
  color: #34D399;
  background: rgba(52, 211, 153, 0.14);
  padding: 1px 3.5px;
  border-radius: 4px;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
}

.wb-kpi-bottom {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 4px;
  margin-top: 1px;
}

.wb-kpi-val {
  font-size: 14px;
  font-weight: 600;
  color: #F4F4F8;
  line-height: 1.15;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  transition: color 0.3s ease;
}

.wb-kpi.wb-kpi-flash .wb-kpi-val {
  color: #EFE6FF;
}

.wb-spark {
  width: 44px;
  height: 16px;
  flex-shrink: 0;
  overflow: visible;
}

/* Area Chart (~74px tall) */
.wb-chart-box {
  height: 74px;
  min-height: 74px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  padding: 5px 8px 4px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
}

.wb-chart-hdr {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 10px;
  line-height: 1;
}

.wb-chart-title {
  color: #A9A9BC;
  font-weight: 500;
}

.wb-chart-legend {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #9A9AAE;
  font-size: 10px;
}

.wb-legend-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #B9A6FF;
}

.wb-chart-wrap {
  position: relative;
  width: 100%;
  height: 54px;
  cursor: crosshair;
}

.wb-chart-svg {
  width: 100%;
  height: 54px;
  display: block;
  overflow: visible;
}

.wb-chart-line {
  fill: none;
  stroke: #EFE6FF;
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 460;
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 1.1s cubic-bezier(0.22, 1, 0.36, 1);
}

.wb-chart-guide {
  stroke: rgba(239, 230, 255, 0.28);
  stroke-width: 1;
  stroke-dasharray: 2 2;
}

.wb-chart-dot {
  fill: #EFE6FF;
  stroke: rgba(12, 12, 17, 0.9);
  stroke-width: 1.5;
}

.wb-chart-tooltip {
  position: absolute;
  top: 1px;
  transform: translateX(-50%);
  background: rgba(12, 12, 17, 0.92);
  border: 1px solid rgba(185, 166, 255, 0.35);
  color: #F4F4F8;
  font-size: 10px;
  font-weight: 500;
  padding: 2px 6px;
  border-radius: 999px;
  pointer-events: none;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.35);
  transition: left 0.08s ease-out;
}

/* Recent Orders Table */
.wb-orders {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  padding: 5px 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
  min-height: 0;
  justify-content: space-between;
}

.wb-orders-hdr {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 10px;
  color: #A9A9BC;
  font-weight: 500;
  padding-bottom: 1px;
}

.wb-orders-sub {
  font-size: 10px;
  color: #9A9AAE;
  font-weight: 400;
}

.wb-order-row {
  display: grid;
  grid-template-columns: 62px 1fr 48px 60px;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  padding: 2px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.04);
}

.wb-order-id {
  color: #A9A9BC;
  font-variant-numeric: tabular-nums;
  font-weight: 500;
}

.wb-customer {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
}

.wb-cust-init {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: rgba(185, 166, 255, 0.16);
  border: 1px solid rgba(185, 166, 255, 0.26);
  color: #EFE6FF;
  font-size: 10px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.03em;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.wb-cust-name {
  color: #F4F4F8;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.wb-order-amt {
  color: #F4F4F8;
  font-weight: 500;
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.wb-status {
  justify-self: end;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1px 5px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 500;
  line-height: 1.25;
}

.wb-status-paid {
  background: rgba(52, 211, 153, 0.14);
  color: #34D399;
}

.wb-status-pending {
  background: rgba(251, 191, 36, 0.14);
  color: #FBBF24;
}

.wb-status-refunded {
  background: rgba(169, 169, 188, 0.14);
  color: #A9A9BC;
}
`;

const CHART_POINTS = [
  { day: 'Mon', val: '$6,120', x: 16, y: 39 },
  { day: 'Tue', val: '$6,480', x: 75, y: 31 },
  { day: 'Wed', val: '$6,310', x: 134, y: 35 },
  { day: 'Thu', val: '$7,040', x: 193, y: 22 },
  { day: 'Fri', val: '$7,420', x: 252, y: 14 },
  { day: 'Sat', val: '$7,190', x: 311, y: 19 },
  { day: 'Sun', val: '$7,730', x: 374, y: 9 },
];

const DEFAULT_POINT_INDEX = 4; // Fri · $7,420

function formatInt(n) {
  return Math.round(n).toLocaleString('en-US');
}

export function mountWebCard(el, opts = {}) {
  if (!el) {
    return { pause() {}, resume() {}, showStaticFinal() {}, destroy() {} };
  }

  if (typeof document !== 'undefined' && !document.getElementById('card-web-styles')) {
    const styleEl = document.createElement('style');
    styleEl.id = 'card-web-styles';
    styleEl.textContent = CARD_WEB_CSS;
    document.head.appendChild(styleEl);
  }

  const reducedMotion = Boolean(
    opts.reducedMotion ||
      (typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  );

  el.classList.add('card-web');
  el.innerHTML = `
    <!-- /* Illustrative sample data — fictional metrics and names, not a client result */ -->
    <aside class="wb-sidebar" aria-label="Dashboard navigation">
      <div class="wb-side-top">
        <div class="wb-brand-dot" aria-hidden="true"></div>
        <div class="wb-nav-btn is-active" title="Overview">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <rect x="2" y="2" width="5" height="5" rx="1"></rect>
            <rect x="9" y="2" width="5" height="5" rx="1"></rect>
            <rect x="2" y="9" width="5" height="5" rx="1"></rect>
            <rect x="9" y="9" width="5" height="5" rx="1"></rect>
          </svg>
        </div>
        <div class="wb-nav-btn" title="Orders">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3.5 5.5h9l-.7 8H4.2l-.7-8Z"></path>
            <path d="M5.8 5.5V4.2a2.2 2.2 0 0 1 4.4 0v1.3"></path>
          </svg>
        </div>
        <div class="wb-nav-btn" title="Customers">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="6.2" cy="5.5" r="2.2"></circle>
            <path d="M2.2 13c.4-2.1 2-3.3 4-3.3s3.6 1.2 4 3.3"></path>
            <circle cx="11.5" cy="6.2" r="1.6"></circle>
            <path d="M11.2 9.9c1.4.2 2.4 1.1 2.7 2.7"></path>
          </svg>
        </div>
        <div class="wb-nav-btn" title="Analytics">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2.5 13.5h11"></path>
            <path d="M4 11V8"></path>
            <path d="M8 11V5"></path>
            <path d="M12 11V3.5"></path>
          </svg>
        </div>
      </div>
      <div class="wb-nav-btn" title="Settings">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="2.1"></circle>
          <path d="M8 2.2v1.4M8 12.4v1.4M2.2 8h1.4M12.4 8h1.4M3.9 3.9l1 1M11.1 11.1l1 1M12.1 3.9l-1 1M4.9 11.1l-1 1"></path>
        </svg>
      </div>
    </aside>

    <div class="wb-main">
      <header class="wb-topbar">
        <div class="wb-search">
          <svg viewBox="0 0 14 14" aria-hidden="true">
            <circle cx="6" cy="6" r="4.2"></circle>
            <path d="M9.3 9.3 12.2 12.2"></path>
          </svg>
          <span class="wb-search-text">Search orders, metrics...</span>
          <span class="wb-kbd">⌘K</span>
        </div>
        <div class="wb-top-right">
          <div class="wb-live-pill">
            <span class="wb-live-dot"></span>
            <span>Live</span>
          </div>
          <div class="wb-avatar" title="Elena Vance">EV</div>
        </div>
      </header>

      <div class="wb-body">
        <section class="wb-kpis" aria-label="Key metrics">
          <div class="wb-kpi" data-kpi-tile="rev">
            <div class="wb-kpi-top">
              <span class="wb-kpi-label">Revenue</span>
              <span class="wb-kpi-delta wb-num">+12.4%</span>
            </div>
            <div class="wb-kpi-bottom">
              <span class="wb-kpi-val wb-num" data-kpi="rev">$48,290</span>
              <svg class="wb-spark" viewBox="0 0 44 16" aria-hidden="true">
                <path d="M1 13 L10 10.5 L18 11.5 L27 6.5 L35 7.2 L43 2.5" fill="none" stroke="#B9A6FF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
            </div>
          </div>

          <div class="wb-kpi" data-kpi-tile="users">
            <div class="wb-kpi-top">
              <span class="wb-kpi-label">Active users</span>
              <span class="wb-kpi-delta wb-num">+6.8%</span>
            </div>
            <div class="wb-kpi-bottom">
              <span class="wb-kpi-val wb-num" data-kpi="users">3,842</span>
              <svg class="wb-spark" viewBox="0 0 44 16" aria-hidden="true">
                <path d="M1 12.5 L9 11 L17 8.5 L26 9.2 L34 5 L43 3.2" fill="none" stroke="#B9A6FF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
            </div>
          </div>

          <div class="wb-kpi" data-kpi-tile="conv">
            <div class="wb-kpi-top">
              <span class="wb-kpi-label">Conversion</span>
              <span class="wb-kpi-delta wb-num">+0.4%</span>
            </div>
            <div class="wb-kpi-bottom">
              <span class="wb-kpi-val wb-num" data-kpi="conv">4.7%</span>
              <svg class="wb-spark" viewBox="0 0 44 16" aria-hidden="true">
                <path d="M1 11.5 L10 12 L19 9 L28 7.5 L36 6 L43 4" fill="none" stroke="#B9A6FF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
            </div>
          </div>
        </section>

        <section class="wb-chart-box" aria-label="Revenue trend 7 days">
          <div class="wb-chart-hdr">
            <span class="wb-chart-title">Revenue trend · 7d</span>
            <span class="wb-chart-legend"><span class="wb-legend-dot"></span>Gross volume</span>
          </div>
          <div class="wb-chart-wrap" data-chart-wrap>
            <svg class="wb-chart-svg" viewBox="0 0 390 54" preserveAspectRatio="none">
              <defs>
                <linearGradient id="wbAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#B9A6FF" stop-opacity="0.34"></stop>
                  <stop offset="100%" stop-color="#B9A6FF" stop-opacity="0.0"></stop>
                </linearGradient>
              </defs>
              <path
                d="M 16 39 C 45 39, 46 31, 75 31 C 104 31, 105 35, 134 35 C 163 35, 164 22, 193 22 C 222 22, 223 14, 252 14 C 281 14, 282 19, 311 19 C 342 19, 343 9, 374 9 L 374 52 L 16 52 Z"
                fill="url(#wbAreaGrad)"
              ></path>
              <path
                class="wb-chart-line"
                data-chart-line
                d="M 16 39 C 45 39, 46 31, 75 31 C 104 31, 105 35, 134 35 C 163 35, 164 22, 193 22 C 222 22, 223 14, 252 14 C 281 14, 282 19, 311 19 C 342 19, 343 9, 374 9"
              ></path>
              <line class="wb-chart-guide" data-chart-guide x1="252" y1="4" x2="252" y2="52"></line>
              <circle class="wb-chart-dot" data-chart-dot cx="252" cy="14" r="3"></circle>
            </svg>
            <div class="wb-chart-tooltip wb-num" data-chart-tooltip style="left: 64.6%;">Fri · $7,420</div>
          </div>
        </section>

        <section class="wb-orders" aria-label="Recent orders">
          <div class="wb-orders-hdr">
            <span>Recent orders</span>
            <span class="wb-orders-sub wb-num">3 of 128</span>
          </div>
          <div class="wb-order-row">
            <span class="wb-order-id wb-num">#ORD-4821</span>
            <div class="wb-customer">
              <span class="wb-cust-init">HK</span>
              <span class="wb-cust-name">Hana Kováč</span>
            </div>
            <span class="wb-order-amt wb-num">$1,240</span>
            <span class="wb-status wb-status-paid">Paid</span>
          </div>
          <div class="wb-order-row">
            <span class="wb-order-id wb-num">#ORD-4820</span>
            <div class="wb-customer">
              <span class="wb-cust-init">MC</span>
              <span class="wb-cust-name">Marcus Chen</span>
            </div>
            <span class="wb-order-amt wb-num">$680</span>
            <span class="wb-status wb-status-pending">Pending</span>
          </div>
          <div class="wb-order-row">
            <span class="wb-order-id wb-num">#ORD-4819</span>
            <div class="wb-customer">
              <span class="wb-cust-init">SP</span>
              <span class="wb-cust-name">Sora Patel</span>
            </div>
            <span class="wb-order-amt wb-num">$320</span>
            <span class="wb-status wb-status-refunded">Refunded</span>
          </div>
        </section>
      </div>
    </div>
  `;

  const revEl = el.querySelector('[data-kpi="rev"]');
  const usersEl = el.querySelector('[data-kpi="users"]');
  const convEl = el.querySelector('[data-kpi="conv"]');
  const revTile = el.querySelector('[data-kpi-tile="rev"]');
  const usersTile = el.querySelector('[data-kpi-tile="users"]');
  const chartWrap = el.querySelector('[data-chart-wrap]');
  const chartLine = el.querySelector('[data-chart-line]');
  const chartGuide = el.querySelector('[data-chart-guide]');
  const chartDot = el.querySelector('[data-chart-dot]');
  const chartTooltip = el.querySelector('[data-chart-tooltip]');

  let currentRev = 48290;
  let currentUsers = 3842;
  const targetConv = 4.7;

  let rafId = null;
  let tickTimer = null;
  let flashTimer = null;
  let isPaused = Boolean(opts.paused);
  let hasCountedUp = false;
  let tickStep = 0;

  function renderPoint(idx) {
    const pt = CHART_POINTS[idx] || CHART_POINTS[DEFAULT_POINT_INDEX];
    if (chartGuide) {
      chartGuide.setAttribute('x1', String(pt.x));
      chartGuide.setAttribute('x2', String(pt.x));
    }
    if (chartDot) {
      chartDot.setAttribute('cx', String(pt.x));
      chartDot.setAttribute('cy', String(pt.y));
    }
    if (chartTooltip) {
      const pct = Math.min(86, Math.max(14, (pt.x / 390) * 100));
      chartTooltip.style.left = `${pct.toFixed(1)}%`;
      chartTooltip.textContent = `${pt.day} · ${pt.val}`;
    }
  }

  function onPointerMove(e) {
    if (!chartWrap) return;
    const rect = chartWrap.getBoundingClientRect();
    if (!rect.width) return;
    const relX = ((e.clientX - rect.left) / rect.width) * 390;
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < CHART_POINTS.length; i++) {
      const d = Math.abs(CHART_POINTS[i].x - relX);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    renderPoint(bestIdx);
  }

  function onPointerLeave() {
    renderPoint(DEFAULT_POINT_INDEX);
  }

  if (chartWrap) {
    chartWrap.addEventListener('pointermove', onPointerMove);
    chartWrap.addEventListener('pointerleave', onPointerLeave);
  }

  function setFinalValues() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    hasCountedUp = true;
    if (revEl) revEl.textContent = `$${formatInt(currentRev)}`;
    if (usersEl) usersEl.textContent = formatInt(currentUsers);
    if (convEl) convEl.textContent = `${targetConv.toFixed(1)}%`;
    if (chartLine) {
      chartLine.style.transition = 'none';
      chartLine.style.strokeDashoffset = '0';
    }
    renderPoint(DEFAULT_POINT_INDEX);
  }

  function runCountUp() {
    if (reducedMotion) {
      setFinalValues();
      return;
    }
    hasCountedUp = true;
    if (chartLine) {
      chartLine.style.transition = 'none';
      chartLine.style.strokeDashoffset = '460';
      void chartLine.getBoundingClientRect();
      chartLine.style.transition = 'stroke-dashoffset 1.1s cubic-bezier(0.22, 1, 0.36, 1)';
      chartLine.style.strokeDashoffset = '0';
    }

    const duration = 1100;
    const start = performance.now();

    function frame(now) {
      const t = Math.min(1, (now - start) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      if (revEl) revEl.textContent = `$${formatInt(currentRev * ease)}`;
      if (usersEl) usersEl.textContent = formatInt(currentUsers * ease);
      if (convEl) convEl.textContent = `${(targetConv * ease).toFixed(1)}%`;
      if (t < 1 && !isPaused) {
        rafId = requestAnimationFrame(frame);
      } else if (t >= 1) {
        rafId = null;
        if (revEl) revEl.textContent = `$${formatInt(currentRev)}`;
        if (usersEl) usersEl.textContent = formatInt(currentUsers);
        if (convEl) convEl.textContent = `${targetConv.toFixed(1)}%`;
      }
    }

    rafId = requestAnimationFrame(frame);
  }

  function flashTile(tile) {
    if (!tile) return;
    tile.classList.add('wb-kpi-flash');
    if (flashTimer) clearTimeout(flashTimer);
    flashTimer = setTimeout(() => {
      tile.classList.remove('wb-kpi-flash');
    }, 650);
  }

  function startTicker() {
    stopTicker();
    if (reducedMotion || isPaused) return;
    tickTimer = setInterval(() => {
      if (isPaused) return;
      if (tickStep % 2 === 0) {
        currentRev += 140;
        if (revEl) revEl.textContent = `$${formatInt(currentRev)}`;
        flashTile(revTile);
      } else {
        currentUsers += 3;
        if (usersEl) usersEl.textContent = formatInt(currentUsers);
        flashTile(usersTile);
      }
      tickStep += 1;
    }, 3500);
  }

  function stopTicker() {
    if (tickTimer) {
      clearInterval(tickTimer);
      tickTimer = null;
    }
  }

  if (reducedMotion) {
    setFinalValues();
  } else if (!isPaused) {
    runCountUp();
    startTicker();
  }

  return {
    pause() {
      isPaused = true;
      stopTicker();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    },
    resume() {
      if (!isPaused && tickTimer) return;
      isPaused = false;
      if (!hasCountedUp && !reducedMotion) {
        runCountUp();
      } else {
        setFinalValues();
      }
      startTicker();
    },
    showStaticFinal() {
      isPaused = true;
      stopTicker();
      setFinalValues();
    },
    destroy() {
      isPaused = true;
      stopTicker();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (flashTimer) {
        clearTimeout(flashTimer);
        flashTimer = null;
      }
      if (chartWrap) {
        chartWrap.removeEventListener('pointermove', onPointerMove);
        chartWrap.removeEventListener('pointerleave', onPointerLeave);
      }
    },
  };
}
