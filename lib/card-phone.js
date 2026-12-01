const PHONE_WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const PHONE_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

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
      dow: PHONE_WEEKDAYS[d.getDay()],
      dayNum: d.getDate(),
      month: PHONE_MONTHS[d.getMonth()],
      year: d.getFullYear(),
      iso: d.toISOString().slice(0, 10),
    });
  }
  return days;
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
        <img src="/services/media/avatar-nora.webp" alt="" width="32" height="32" loading="lazy" decoding="async" class="ph-avatar-img" />
        <span class="ph-avail-dot"></span>
      </div>
      <div class="ph-consultant-info">
        <div class="ph-consultant-row">
          <span class="ph-consultant-name">Nora Lind</span>
          <span class="ph-avail-tag">Available</span>
        </div>
        <div class="ph-consultant-meta">Principal architect &middot; 45m</div>
      </div>
      <img src="/services/media/thumb-studio.webp" alt="" width="34" height="28" loading="lazy" decoding="async" class="ph-studio-thumb" />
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
      selectDay(Number(dayBtn.getAttribute('data-ph-day')));
      return;
    }

    const slotBtn = e.target.closest('[data-ph-slot]');
    if (slotBtn) {
      e.stopPropagation();
      selectSlot(Number(slotBtn.getAttribute('data-ph-slot')));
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
      el.innerHTML = '';
      el.classList.remove('card-phone');
    },
  };
}
