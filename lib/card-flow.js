const INITIAL_EVENTS = [
  { avatar: '/services/media/avatar-marcus.webp', action: 'Lead qualified', name: 'R. Mercer', time: '2s ago', tone: 'green' },
  { avatar: '/services/media/avatar-nora.webp', action: 'Proposal sent', name: 'K. Lindqvist', time: '14s ago', tone: 'lavender' },
  { avatar: '/services/media/avatar-elena.webp', action: 'Added to CRM', name: 'D. Okafor', time: '28s ago', tone: 'green' },
];

const CYCLING_EVENTS = [
  { avatar: '/services/media/avatar-elena.webp', action: 'Lead qualified', name: 'T. Solis', time: '1s ago', tone: 'green' },
  { avatar: '/services/media/avatar-nora.webp', action: 'Proposal sent', name: 'A. Sterling', time: '2s ago', tone: 'lavender' },
  { avatar: '/services/media/avatar-marcus.webp', action: 'Added to CRM', name: 'M. Alverez', time: '1s ago', tone: 'green' },
  { avatar: '/services/media/avatar-nora.webp', action: 'AI scored 96%', name: 'J. Venn', time: '2s ago', tone: 'amber' },
  { avatar: '/services/media/avatar-marcus.webp', action: 'Lead qualified', name: 'R. Mercer', time: '1s ago', tone: 'green' },
  { avatar: '/services/media/avatar-elena.webp', action: 'Proposal sent', name: 'K. Lindqvist', time: '2s ago', tone: 'lavender' },
];

function renderFeedRowHTML(item, isNew = false) {
  const dotClass =
    item.tone === 'lavender'
      ? 'fl-status-dot--lavender'
      : item.tone === 'amber'
      ? 'fl-status-dot--amber'
      : 'fl-status-dot--green';
  return `<div class="fl-feed-row${isNew ? ' is-new' : ''}">
    <span class="fl-status-dot ${dotClass}" aria-hidden="true"></span>
    <img src="${item.avatar}" alt="" width="16" height="16" loading="lazy" decoding="async" class="fl-avatar-img" />
    <span class="fl-feed-text"><span class="fl-ev-action">${item.action}</span> · <span class="fl-ev-name">${item.name}</span> · <span class="fl-ev-time">${item.time}</span></span>
  </div>`;
}

function renderConnectorSVG(index) {
  return `<svg class="fl-conn" data-conn="${index}" viewBox="0 0 18 20" fill="none" aria-hidden="true">
    <line class="fl-conn-track" x1="1" y1="10" x2="17" y2="10" />
    <line class="fl-conn-line" x1="1" y1="10" x2="17" y2="10" />
    <g class="fl-pulse-group">
      <circle cx="0" cy="10" r="4.2" fill="#B9A6FF" fill-opacity="0.28" />
      <circle cx="0" cy="10" r="2.1" fill="#EFE6FF" />
    </g>
  </svg>`;
}

export function mountFlowCard(el, opts = {}) {
  if (!el) {
    return {
      pause() {},
      resume() {},
      showStaticFinal() {},
      destroy() {},
    };
  }

  el.classList.add('card-flow');

  let taskCount = 42;
  let cycleIdx = 0;
  let automationOn = true;
  let externalPaused = Boolean(opts.paused || opts.staticFinal);
  let feedTimer = null;
  let stepTimers = [];

  el.innerHTML = `
    <!-- /* Illustrative sample data — fictional workflow events and names, not a client result */ -->
    <div class="fl-header">
      <div class="fl-header-left">
        <span class="fl-title">Inbound lead workflow</span>
        <span class="fl-counter-badge" data-flow-count="42"><span class="fl-count-num">42</span> tasks automated today</span>
      </div>
      <button type="button" class="fl-toggle" tabindex="-1" aria-label="Automation on" aria-pressed="true">
        <span class="fl-toggle-label">Automation on</span>
        <span class="fl-toggle-pill" aria-hidden="true"><span class="fl-toggle-knob"></span></span>
      </button>
    </div>

    <div class="fl-nodes-row" role="group" aria-label="Workflow steps">
      <div class="fl-node" data-node="0">
        <div class="fl-node-top">
          <span class="fl-node-icon" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2.5 5.5L8 2.5l5.5 3v5L8 13.5l-5.5-3v-5z" />
              <circle cx="8" cy="8" r="1.6" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <span class="fl-node-dot" aria-hidden="true"></span>
        </div>
        <div class="fl-node-title">New lead</div>
        <div class="fl-node-sub">Webhook</div>
      </div>

      ${renderConnectorSVG(0)}

      <div class="fl-node is-lit" data-node="1">
        <div class="fl-node-top">
          <span class="fl-node-icon" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M8 2v2.2M8 11.8V14M2 8h2.2M11.8 8H14M4.2 4.2l1.5 1.5M10.3 10.3l1.5 1.5M11.8 4.2l-1.5 1.5M5.7 10.3l-1.5 1.5" />
              <circle cx="8" cy="8" r="2.2" />
            </svg>
          </span>
          <span class="fl-node-dot fl-node-dot--amber" aria-hidden="true"></span>
        </div>
        <div class="fl-node-title">AI qualifies</div>
        <div class="fl-node-sub">Score 94%</div>
      </div>

      ${renderConnectorSVG(1)}

      <div class="fl-node" data-node="2">
        <div class="fl-node-top">
          <span class="fl-node-icon" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 2.5h5.5L12.5 5.5v8H4v-11z" />
              <path d="M9 2.5v3h3.5M6 8.5h4M6 11h2.8" />
            </svg>
          </span>
          <span class="fl-node-dot fl-node-dot--glow" aria-hidden="true"></span>
        </div>
        <div class="fl-node-title">Send proposal</div>
        <div class="fl-node-sub">PDF ready</div>
      </div>

      ${renderConnectorSVG(2)}

      <div class="fl-node" data-node="3">
        <div class="fl-node-top">
          <span class="fl-node-icon" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3.5 8.2l3 3 6-6.2" />
            </svg>
          </span>
          <span class="fl-node-dot" aria-hidden="true"></span>
        </div>
        <div class="fl-node-title">Add to CRM</div>
        <div class="fl-node-sub">Synced</div>
      </div>
    </div>

    <div class="fl-feed" aria-live="polite">
      ${INITIAL_EVENTS.map((ev) => renderFeedRowHTML(ev, false)).join('')}
    </div>
  `;

  const counterBadge = el.querySelector('[data-flow-count]');
  const countNumEl = el.querySelector('.fl-count-num');
  const toggleBtn = el.querySelector('.fl-toggle');
  const nodes = Array.from(el.querySelectorAll('.fl-node'));
  const feedEl = el.querySelector('.fl-feed');

  function clearStepTimers() {
    while (stepTimers.length) {
      clearTimeout(stepTimers.pop());
    }
  }

  function setLitNode(activeIndex) {
    nodes.forEach((node, idx) => {
      node.classList.toggle('is-lit', idx === activeIndex);
    });
  }

  function scheduleNodeSequence() {
    clearStepTimers();
    if (!isRunning()) return;
    setLitNode(1);
    stepTimers.push(
      setTimeout(() => {
        if (isRunning()) setLitNode(2);
      }, 850),
      setTimeout(() => {
        if (isRunning()) setLitNode(3);
      }, 1700),
      setTimeout(() => {
        if (isRunning()) setLitNode(0);
      }, 2550)
    );
  }

  function prependNextActivity() {
    if (!isRunning() || !feedEl) return;
    const nextEvent = CYCLING_EVENTS[cycleIdx % CYCLING_EVENTS.length];
    cycleIdx += 1;
    taskCount += 1;

    if (counterBadge && countNumEl) {
      counterBadge.setAttribute('data-flow-count', String(taskCount));
      countNumEl.textContent = String(taskCount);
      counterBadge.classList.add('is-bump');
      stepTimers.push(
        setTimeout(() => {
          counterBadge.classList.remove('is-bump');
        }, 280)
      );
    }

    const temp = document.createElement('div');
    temp.innerHTML = renderFeedRowHTML(nextEvent, true);
    const newRow = temp.firstElementChild;
    if (newRow) {
      feedEl.insertBefore(newRow, feedEl.firstElementChild);
      while (feedEl.children.length > 3) {
        feedEl.removeChild(feedEl.lastElementChild);
      }
    }

    scheduleNodeSequence();
  }

  function isRunning() {
    return automationOn && !externalPaused;
  }

  function syncRunningState() {
    if (feedTimer) {
      clearInterval(feedTimer);
      feedTimer = null;
    }
    clearStepTimers();

    if (isRunning()) {
      el.classList.remove('is-paused');
      scheduleNodeSequence();
      feedTimer = setInterval(prependNextActivity, 3400);
    } else {
      el.classList.add('is-paused');
      setLitNode(1);
    }
  }

  function onToggleClick(e) {
    e.stopPropagation();
    automationOn = !automationOn;
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', automationOn ? 'true' : 'false');
    }
    syncRunningState();
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', onToggleClick);
  }

  if (
    opts.paused === undefined &&
    opts.staticFinal === undefined &&
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    externalPaused = true;
  }

  syncRunningState();

  return {
    pause() {
      externalPaused = true;
      syncRunningState();
    },
    resume() {
      externalPaused = false;
      syncRunningState();
    },
    showStaticFinal() {
      externalPaused = true;
      automationOn = true;
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-pressed', 'true');
      }
      syncRunningState();
      setLitNode(1);
    },
    destroy() {
      externalPaused = true;
      if (feedTimer) {
        clearInterval(feedTimer);
        feedTimer = null;
      }
      clearStepTimers();
      if (toggleBtn) {
        toggleBtn.removeEventListener('click', onToggleClick);
      }
      el.innerHTML = '';
      el.classList.remove('card-flow', 'is-paused');
    },
  };
}
