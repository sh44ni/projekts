/* Illustrative sample data — fictional booking session and names, not a client result */

export const CARD_PHONE_CSS = `
/* Illustrative sample data — fictional booking session and names, not a client result */
.card-phone {
  width: 220px;
  height: 440px;
  border-radius: 28px;
  padding: 10px 12px 12px;
  background: rgba(12, 12, 17, 0.9);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 22px 48px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  font-family: 'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  color: #F4F4F8;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-sizing: border-box;
  user-select: none;
  -webkit-user-select: none;
  overflow: hidden;
  pointer-events: auto;
  position: absolute;
}

.card-phone *,
.card-phone *::before,
.card-phone *::after {
  box-sizing: border-box;
}

/* 1. Tiny Status Bar & Dynamic Island / Speaker Pill */
.card-phone .ph-statusbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 18px;
  padding: 0 2px;
  position: relative;
  flex-shrink: 0;
}

.card-phone .ph-time {
  font-size: 0.6875rem;
  font-weight: 600;
  color: #F4F4F8;
  letter-spacing: -0.01em;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

.card-phone .ph-speaker-pill {
  width: 46px;
  height: 10px;
  border-radius: 999px;
  background: #050507;
  border: 1px solid rgba(255, 255, 255, 0.07);
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.85);
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  top: 4px;
}

.card-phone .ph-status-icons {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #F4F4F8;
}

.card-phone .ph-status-icons svg {
  display: block;
  overflow: visible;
}

/* 2. Header ("Book a session") */
.card-phone .ph-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 4px;
  flex-shrink: 0;
}

.card-phone .ph-title {
  margin: 0;
  font-weight: 600;
  font-size: 0.9375rem;
  line-height: 1.2;
  color: #F4F4F8;
  letter-spacing: -0.015em;
}

.card-phone .ph-step-badge {
  font-size: 0.625rem;
  font-weight: 500;
  color: #A9A9BC;
  background: rgba(169, 169, 188, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 999px;
  padding: 2px 6px;
  font-variant-numeric: tabular-nums;
  line-height: 1.1;
}

/* 3. Consultant Card ("NL" - Nora Lind) */
.card-phone .ph-consultant {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 9px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid rgba(255, 255, 255, 0.08);
  flex-shrink: 0;
}

.card-phone .ph-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 25%, rgba(239, 230, 255, 0.28), rgba(185, 166, 255, 0.14) 65%, rgba(169, 169, 188, 0.08));
  border: 1px solid rgba(239, 230, 255, 0.36);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.72rem;
  font-weight: 600;
  color: #EFE6FF;
  letter-spacing: 0.02em;
  flex-shrink: 0;
  position: relative;
}

.card-phone .ph-avail-dot {
  position: absolute;
  right: -1px;
  bottom: -1px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #34D399;
  border: 1.5px solid #0c0c11;
}

.card-phone .ph-consultant-info {
  min-width: 0;
  flex: 1;
}

.card-phone .ph-consultant-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
}

.card-phone .ph-consultant-name {
  font-size: 0.78125rem;
  font-weight: 600;
  color: #F4F4F8;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-phone .ph-avail-tag {
  font-size: 0.625rem;
  font-weight: 500;
  color: #34D399;
  line-height: 1;
  flex-shrink: 0;
}

.card-phone .ph-consultant-meta {
  font-size: 0.65625rem;
  font-weight: 400;
  color: #9A9AAE;
  line-height: 1.25;
  margin-top: 2px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 4. Week Strip Generated from Current Date */
.card-phone .ph-section {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex-shrink: 0;
}

.card-phone .ph-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-phone .ph-section-label {
  font-size: 0.65625rem;
  font-weight: 500;
  color: #9A9AAE;
  letter-spacing: 0.01em;
  line-height: 1.1;
}

.card-phone .ph-month-label {
  font-size: 0.65625rem;
  font-weight: 500;
  color: #A9A9BC;
  font-variant-numeric: tabular-nums;
  line-height: 1.1;
}

.card-phone .ph-week-strip {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 4px;
}

.card-phone .ph-day-pill {
  appearance: none;
  -webkit-appearance: none;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 9px;
  padding: 5px 2px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  cursor: pointer;
  color: #9A9AAE;
  font-family: inherit;
  transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease, box-shadow 150ms ease, transform 120ms ease;
}

.card-phone .ph-day-pill:hover {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.15);
  color: #F4F4F8;
}

.card-phone .ph-day-pill.is-selected {
  background: rgba(185, 166, 255, 0.14);
  border-color: #EFE6FF;
  color: #F4F4F8;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(239, 230, 255, 0.25);
}

.card-phone .ph-day-name {
  font-size: 0.625rem;
  font-weight: 500;
  color: inherit;
  line-height: 1;
  text-transform: capitalize;
}

.card-phone .ph-day-num {
  font-size: 0.75rem;
  font-weight: 600;
  color: #F4F4F8;
  font-variant-numeric: tabular-nums;
  line-height: 1.1;
}

.card-phone .ph-day-pill.is-selected .ph-day-name {
  color: #EFE6FF;
}

/* 5. Grid of Time Slots (2x2) */
.card-phone .ph-slots-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
}

.card-phone .ph-slot-btn {
  appearance: none;
  -webkit-appearance: none;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 9px;
  padding: 7px 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  font-family: inherit;
  color: #F4F4F8;
  font-variant-numeric: tabular-nums;
  transition: background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease;
}

.card-phone .ph-slot-btn:hover {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.16);
}

.card-phone .ph-slot-btn.is-selected {
  background: rgba(185, 166, 255, 0.13);
  border-color: #EFE6FF;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(239, 230, 255, 0.2);
}

.card-phone .ph-slot-left {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.card-phone .ph-slot-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: rgba(154, 154, 174, 0.45);
  transition: background-color 150ms ease, box-shadow 150ms ease;
  flex-shrink: 0;
}

.card-phone .ph-slot-btn.is-selected .ph-slot-dot {
  background: #EFE6FF;
}

.card-phone .ph-slot-time {
  font-size: 0.75rem;
  font-weight: 600;
  color: #F4F4F8;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

.card-phone .ph-slot-period {
  font-size: 0.625rem;
  font-weight: 500;
  color: #9A9AAE;
  line-height: 1;
}

.card-phone .ph-slot-btn.is-selected .ph-slot-period {
  color: #EFE6FF;
}

/* 6. Summary Row, Confirm Booking Button & Home Indicator */
.card-phone .ph-footer {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-top: 2px;
  flex-shrink: 0;
}

.card-phone .ph-summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2px;
  font-size: 0.65625rem;
  line-height: 1.1;
}

.card-phone .ph-summary-label {
  color: #9A9AAE;
  font-weight: 400;
}

.card-phone .ph-summary-val {
  color: #F4F4F8;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.card-phone .ph-confirm-btn {
  appearance: none;
  -webkit-appearance: none;
  width: 100%;
  height: 34px;
  border-radius: 10px;
  border: 1px solid rgba(239, 230, 255, 0.45);
  background: linear-gradient(180deg, rgba(239, 230, 255, 0.2) 0%, rgba(185, 166, 255, 0.12) 100%);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.18);
  color: #F4F4F8;
  font-family: inherit;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: background 180ms ease, border-color 180ms ease, box-shadow 180ms ease, color 180ms ease, transform 120ms ease;
}

.card-phone .ph-confirm-btn:hover {
  border-color: #EFE6FF;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.25);
}

.card-phone .ph-confirm-btn:active {
  transform: scale(0.985);
}

.card-phone .ph-confirm-btn.is-confirmed {
  background: rgba(52, 211, 153, 0.14);
  border-color: rgba(52, 211, 153, 0.65);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.45);
  color: #F4F4F8;
}

.card-phone .ph-check-svg {
  width: 13px;
  height: 13px;
  display: none;
  flex-shrink: 0;
  color: #34D399;
}

.card-phone .ph-confirm-btn.is-confirmed .ph-check-svg {
  display: block;
}

.card-phone .ph-check-path {
  stroke-dasharray: 18;
  stroke-dashoffset: 18;
}

.card-phone .ph-confirm-btn.is-confirmed .ph-check-path {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 320ms cubic-bezier(0.16, 1, 0.3, 1);
}

.card-phone .ph-home-bar {
  width: 64px;
  height: 3px;
  border-radius: 999px;
  background: rgba(244, 244, 248, 0.28);
  margin: 2px auto 0;
  flex-shrink: 0;
}
`;

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const TIME_SLOTS = [
  { time: '9:00', period: 'AM' },
  { time: '10:30', period: 'AM' },
  { time: '13:00', period: 'PM' },
  { time: '15:30', period: 'PM' },
];

function buildDaysFromDate(baseDate = new Date()) {
  const days = [];
  for (let i = 0; i < 5; i++) {
    const d = new Date(baseDate);
    d.setDate(baseDate.getDate() + i);
    days.push({
      index: i,
      dow: WEEKDAYS[d.getDay()],
      dayNum: d.getDate(),
      month: MONTHS[d.getMonth()],
      year: d.getFullYear(),
      iso: d.toISOString().slice(0, 10),
    });
  }
  return days;
}

function injectPhoneStyles() {
  if (typeof document === 'undefined') return;
  if (document.getElementById('card-phone-styles')) return;
  const style = document.createElement('style');
  style.id = 'card-phone-styles';
  style.textContent = CARD_PHONE_CSS;
  document.head.appendChild(style);
}

export function mountPhoneCard(el, opts = {}) {
  if (!el) {
    return {
      pause() {},
      resume() {},
      showStaticFinal() {},
      destroy() {},
    };
  }

  injectPhoneStyles();
  el.classList.add('card-phone');

  const now = opts.now instanceof Date ? opts.now : new Date();
  const days = buildDaysFromDate(now);
  const headerMonthLabel = `${days[0].month} ${days[0].year}`;

  let selectedDayIdx = 0;
  let selectedSlotIdx = 1; // 10:30 AM selected by default
  let isConfirmed = false;
  let isPaused = Boolean(opts.paused);
  let isStaticFinal = Boolean(opts.staticFinal);
  let confirmResetTimer = null;
  let ambientInterval = null;

  /* Illustrative sample data — fictional booking session and names, not a client result */
  el.innerHTML = `
    <!-- /* Illustrative sample data — fictional booking session and names, not a client result */ -->
    <div class="ph-statusbar" aria-hidden="true">
      <span class="ph-time">9:41</span>
      <span class="ph-speaker-pill"></span>
      <span class="ph-status-icons">
        <!-- Cellular signal bars SVG -->
        <svg width="12" height="9" viewBox="0 0 12 9" fill="none" aria-hidden="true">
          <rect x="0.5" y="5.5" width="2" height="3" rx="0.6" fill="#F4F4F8"/>
          <rect x="3.5" y="4" width="2" height="4.5" rx="0.6" fill="#F4F4F8"/>
          <rect x="6.5" y="2.2" width="2" height="6.3" rx="0.6" fill="#F4F4F8"/>
          <rect x="9.5" y="0.5" width="2" height="8" rx="0.6" fill="#F4F4F8"/>
        </svg>
        <!-- Wi-Fi SVG -->
        <svg width="11" height="9" viewBox="0 0 11 9" fill="none" aria-hidden="true">
          <path d="M1.2 3.1C3.6 1.1 7.4 1.1 9.8 3.1" stroke="#F4F4F8" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M2.9 5.0C4.4 3.8 6.6 3.8 8.1 5.0" stroke="#F4F4F8" stroke-width="1.2" stroke-linecap="round"/>
          <circle cx="5.5" cy="7.2" r="1.05" fill="#F4F4F8"/>
        </svg>
        <!-- Battery SVG -->
        <svg width="16" height="9" viewBox="0 0 16 9" fill="none" aria-hidden="true">
          <rect x="0.6" y="1" width="12.8" height="7" rx="2" stroke="#F4F4F8" stroke-opacity="0.7" stroke-width="1"/>
          <rect x="2" y="2.4" width="9.6" height="4.2" rx="1" fill="#F4F4F8"/>
          <path d="M14.4 3.2V5.8" stroke="#F4F4F8" stroke-opacity="0.7" stroke-width="1.2" stroke-linecap="round"/>
        </svg>
      </span>
    </div>

    <div class="ph-header">
      <h3 class="ph-title">Book a session</h3>
      <span class="ph-step-badge">1:1 Call</span>
    </div>

    <div class="ph-consultant">
      <div class="ph-avatar" aria-hidden="true">
        <span>NL</span>
        <span class="ph-avail-dot"></span>
      </div>
      <div class="ph-consultant-info">
        <div class="ph-consultant-row">
          <span class="ph-consultant-name">Nora Lind</span>
          <span class="ph-avail-tag">Available</span>
        </div>
        <div class="ph-consultant-meta">Principal architect &middot; 45m</div>
      </div>
    </div>

    <div class="ph-section">
      <div class="ph-section-head">
        <span class="ph-section-label">Select date</span>
        <span class="ph-month-label" data-ph-month>${headerMonthLabel}</span>
      </div>
      <div class="ph-week-strip" role="group" aria-label="Select booking day">
        ${days
          .map(
            (d, idx) => `
          <button
            type="button"
            class="ph-day-pill${idx === selectedDayIdx ? ' is-selected' : ''}"
            data-ph-day="${idx}"
            aria-pressed="${idx === selectedDayIdx ? 'true' : 'false'}"
            tabindex="-1"
          >
            <span class="ph-day-name">${d.dow}</span>
            <span class="ph-day-num">${d.dayNum}</span>
          </button>`
          )
          .join('')}
      </div>
    </div>

    <div class="ph-section">
      <div class="ph-section-head">
        <span class="ph-section-label">Available times (UTC)</span>
      </div>
      <div class="ph-slots-grid" role="group" aria-label="Select time slot">
        ${TIME_SLOTS.map(
          (slot, idx) => `
          <button
            type="button"
            class="ph-slot-btn${idx === selectedSlotIdx ? ' is-selected' : ''}"
            data-ph-slot="${idx}"
            aria-pressed="${idx === selectedSlotIdx ? 'true' : 'false'}"
            tabindex="-1"
          >
            <span class="ph-slot-left">
              <span class="ph-slot-dot"></span>
              <span class="ph-slot-time">${slot.time}</span>
            </span>
            <span class="ph-slot-period">${slot.period}</span>
          </button>`
        ).join('')}
      </div>
    </div>

    <div class="ph-footer">
      <div class="ph-summary">
        <span class="ph-summary-label">Session fee</span>
        <span class="ph-summary-val">Included</span>
      </div>
      <button
        type="button"
        class="ph-confirm-btn"
        data-ph-confirm
        tabindex="-1"
      >
        <svg class="ph-check-svg" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path
            class="ph-check-path"
            d="M2.5 7.3L5.6 10.4L11.5 3.8"
            stroke="#34D399"
            stroke-width="1.9"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <span data-ph-confirm-label>Confirm booking</span>
      </button>
      <div class="ph-home-bar" aria-hidden="true"></div>
    </div>
  `;

  const dayBtns = [...el.querySelectorAll('[data-ph-day]')];
  const slotBtns = [...el.querySelectorAll('[data-ph-slot]')];
  const monthEl = el.querySelector('[data-ph-month]');
  const confirmBtn = el.querySelector('[data-ph-confirm]');
  const confirmLabel = el.querySelector('[data-ph-confirm-label]');
  const checkPath = el.querySelector('.ph-check-path');

  function selectDay(idx) {
    if (idx < 0 || idx >= days.length) return;
    selectedDayIdx = idx;
    dayBtns.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (monthEl && days[idx]) {
      monthEl.textContent = `${days[idx].month} ${days[idx].year}`;
    }
  }

  function selectSlot(idx) {
    if (idx < 0 || idx >= TIME_SLOTS.length) return;
    selectedSlotIdx = idx;
    slotBtns.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function resetConfirmState() {
    clearTimeout(confirmResetTimer);
    confirmResetTimer = null;
    isConfirmed = false;
    if (!confirmBtn || !confirmLabel) return;
    confirmBtn.classList.remove('is-confirmed');
    confirmLabel.textContent = 'Confirm booking';
    if (checkPath) {
      checkPath.style.transition = 'none';
      checkPath.style.strokeDashoffset = '18';
    }
  }

  function triggerConfirm(holdMs = 2000) {
    if (!confirmBtn || !confirmLabel) return;
    clearTimeout(confirmResetTimer);
    isConfirmed = true;

    if (checkPath) {
      checkPath.style.transition = 'none';
      checkPath.style.strokeDashoffset = '18';
      // Force reflow so stroke-dashoffset animates cleanly from 18 -> 0
      void checkPath.getBoundingClientRect();
      checkPath.style.transition = 'stroke-dashoffset 320ms cubic-bezier(0.16, 1, 0.3, 1)';
      checkPath.style.strokeDashoffset = '0';
    }

    confirmBtn.classList.add('is-confirmed');
    confirmLabel.textContent = 'Booking confirmed';

    if (holdMs > 0) {
      confirmResetTimer = setTimeout(() => {
        resetConfirmState();
      }, holdMs);
    }
  }

  function onClick(e) {
    const dayBtn = e.target.closest('[data-ph-day]');
    if (dayBtn) {
      e.stopPropagation();
      selectDay( Number(dayBtn.getAttribute('data-ph-day')) );
      return;
    }

    const slotBtn = e.target.closest('[data-ph-slot]');
    if (slotBtn) {
      e.stopPropagation();
      selectSlot( Number(slotBtn.getAttribute('data-ph-slot')) );
      return;
    }

    const cBtn = e.target.closest('[data-ph-confirm]');
    if (cBtn) {
      e.stopPropagation();
      triggerConfirm(2000);
    }
  }

  el.addEventListener('click', onClick);

  function startAmbientLoop() {
    clearInterval(ambientInterval);
    ambientInterval = null;
    if (isPaused || isStaticFinal) return;
    ambientInterval = setInterval(() => {
      if (isPaused || isStaticFinal || document.hidden) return;
      triggerConfirm(2000);
    }, 9000);
  }

  if (isStaticFinal) {
    resetConfirmState();
  } else if (!isPaused) {
    startAmbientLoop();
  }

  return {
    pause() {
      isPaused = true;
      clearInterval(ambientInterval);
      ambientInterval = null;
      clearTimeout(confirmResetTimer);
      confirmResetTimer = null;
      resetConfirmState();
    },
    resume() {
      isPaused = false;
      isStaticFinal = false;
      startAmbientLoop();
    },
    showStaticFinal() {
      isStaticFinal = true;
      isPaused = true;
      clearInterval(ambientInterval);
      ambientInterval = null;
      clearTimeout(confirmResetTimer);
      confirmResetTimer = null;
      selectDay(0);
      selectSlot(1);
      resetConfirmState();
    },
    destroy() {
      clearInterval(ambientInterval);
      ambientInterval = null;
      clearTimeout(confirmResetTimer);
      confirmResetTimer = null;
      el.removeEventListener('click', onClick);
    },
  };
}
