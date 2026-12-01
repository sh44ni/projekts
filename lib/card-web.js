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

let integerFormat = null;
function formatInt(n) {
  return (integerFormat ??= new Intl.NumberFormat('en-US')).format(Math.round(n));
}

export function mountWebCard(el, opts = {}) {
  if (!el) {
    return { pause() {}, resume() {}, showStaticFinal() {}, destroy() {} };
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
          <img src="/services/media/avatar-elena.webp" alt="" width="20" height="20" loading="lazy" decoding="async" class="wb-avatar wb-avatar-img" title="Elena Vance" />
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
      </div>
    </div>
  `;

  const ordersHtml = `
        <section class="wb-orders" aria-label="Recent orders">
          <div class="wb-orders-hdr">
            <span>Recent orders</span>
            <span class="wb-orders-sub wb-num">3 of 128</span>
          </div>
          <div class="wb-order-row">
            <span class="wb-order-id wb-num">#ORD-4821</span>
            <div class="wb-customer">
              <img src="/services/media/avatar-nora.webp" alt="" width="16" height="16" loading="lazy" decoding="async" class="wb-cust-avatar" />
              <span class="wb-cust-name">Hana Kováč</span>
            </div>
            <span class="wb-order-amt wb-num">$1,240</span>
            <span class="wb-status wb-status-paid">Paid</span>
          </div>
          <div class="wb-order-row">
            <span class="wb-order-id wb-num">#ORD-4820</span>
            <div class="wb-customer">
              <img src="/services/media/avatar-marcus.webp" alt="" width="16" height="16" loading="lazy" decoding="async" class="wb-cust-avatar" />
              <span class="wb-cust-name">Marcus Chen</span>
            </div>
            <span class="wb-order-amt wb-num">$680</span>
            <span class="wb-status wb-status-pending">Pending</span>
          </div>
          <div class="wb-order-row">
            <span class="wb-order-id wb-num">#ORD-4819</span>
            <div class="wb-customer">
              <img src="/services/media/avatar-elena.webp" alt="" width="16" height="16" loading="lazy" decoding="async" class="wb-cust-avatar" />
              <span class="wb-cust-name">Sora Patel</span>
            </div>
            <span class="wb-order-amt wb-num">$320</span>
            <span class="wb-status wb-status-refunded">Refunded</span>
          </div>
        </section>`;

  const wbBody = el.querySelector('.wb-body');
  let ordersMounted = false;
  function completeMount() {
    if (ordersMounted) return;
    ordersMounted = true;
    wbBody?.insertAdjacentHTML('beforeend', ordersHtml);
  }
  if (!opts.deferOrders) {
    completeMount();
  }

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
  let chartRafId = null;
  let tickTimer = null;
  let flashTimer = null;
  let isPaused = Boolean(opts.paused);
  let hasCountedUp = false;
  let tickStep = 0;

  function cancelChartRaf() {
    if (chartRafId) {
      cancelAnimationFrame(chartRafId);
      chartRafId = null;
    }
  }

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
    cancelChartRaf();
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
      cancelChartRaf();
      chartLine.style.transition = 'none';
      chartLine.style.strokeDashoffset = '460';
      chartRafId = requestAnimationFrame(() => {
        chartRafId = requestAnimationFrame(() => {
          chartRafId = null;
          if (isPaused || !chartLine) return;
          chartLine.style.transition = 'stroke-dashoffset 1.1s cubic-bezier(0.22, 1, 0.36, 1)';
          chartLine.style.strokeDashoffset = '0';
        });
      });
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
    completeMount,
    pause() {
      isPaused = true;
      stopTicker();
      cancelChartRaf();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    },
    resume() {
      completeMount();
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
      completeMount();
      isPaused = true;
      stopTicker();
      setFinalValues();
    },
    destroy() {
      isPaused = true;
      stopTicker();
      cancelChartRaf();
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
      el.innerHTML = '';
      el.classList.remove('card-web');
    },
  };
}
