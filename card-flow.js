/* Illustrative sample data — fictional workflow events and names, not a client result */

export const CARD_FLOW_CSS = `
/* Illustrative sample data — fictional workflow events and names, not a client result */
.card-flow {
  width: 400px;
  height: 230px;
  box-sizing: border-box;
  border-radius: 14px;
  padding: 12px 14px;
  background: rgba(12, 12, 17, 0.88);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 20px 46px rgba(0, 0, 0, 0.65);
  font-family: 'Outfit', sans-serif;
  color: #F4F4F8;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: absolute;
  overflow: hidden;
  user-select: none;
  -webkit-font-smoothing: antialiased;
}

.card-flow *,
.card-flow *::before,
.card-flow *::after {
  box-sizing: border-box;
}

/* Subtle top ambient sheen */
.card-flow::before {
  content: '';
  position: absolute;
  top: 0;
  left: 12%;
  right: 12%;
  height: 1px;
  background: linear-gradient(90deg, rgba(239, 230, 255, 0), rgba(239, 230, 255, 0.28), rgba(239, 230, 255, 0));
  pointer-events: none;
}

/* 1. Top Header Bar */
.fl-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  height: 24px;
  flex-shrink: 0;
}

.fl-header-left {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}

.fl-title {
  font-size: 12px;
  font-weight: 600;
  color: #F4F4F8;
  letter-spacing: -0.01em;
  white-space: nowrap;
}

.fl-counter-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(185, 166, 255, 0.1);
  border: 1px solid rgba(239, 230, 255, 0.16);
  font-size: 10px;
  font-weight: 500;
  color: #EFE6FF;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  line-height: 1.3;
  transition: border-color 0.25s ease, background 0.25s ease, transform 0.2s ease;
}

.fl-counter-badge.is-bump {
  border-color: rgba(239, 230, 255, 0.45);
  background: rgba(185, 166, 255, 0.2);
}

.fl-count-num {
  font-weight: 600;
  color: #F4F4F8;
  font-variant-numeric: tabular-nums;
}

.fl-toggle {
  appearance: none;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.03);
  border-radius: 999px;
  padding: 2px 4px 2px 7px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  font-family: 'Outfit', sans-serif;
  font-size: 10px;
  font-weight: 500;
  color: #A9A9BC;
  white-space: nowrap;
  transition: border-color 0.2s ease, background 0.2s ease, color 0.2s ease;
  flex-shrink: 0;
}

.fl-toggle:hover {
  border-color: rgba(239, 230, 255, 0.24);
  color: #F4F4F8;
}

.fl-toggle[aria-pressed="true"] {
  color: #F4F4F8;
  border-color: rgba(52, 211, 153, 0.28);
  background: rgba(52, 211, 153, 0.07);
}

.fl-toggle-pill {
  width: 22px;
  height: 12px;
  border-radius: 999px;
  background: rgba(154, 154, 174, 0.28);
  position: relative;
  transition: background 0.2s ease;
  display: inline-block;
}

.fl-toggle[aria-pressed="true"] .fl-toggle-pill {
  background: rgba(52, 211, 153, 0.32);
}

.fl-toggle-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #9A9AAE;
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), background 0.2s ease, box-shadow 0.2s ease;
}

.fl-toggle[aria-pressed="true"] .fl-toggle-knob {
  transform: translateX(10px);
  background: #34D399;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.45);
}

/* 2. Four Connected Workflow Nodes */
.fl-nodes-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 68px;
  flex-shrink: 0;
}

.fl-node {
  flex: 1 1 0;
  min-width: 0;
  height: 66px;
  padding: 6px 4px;
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid rgba(255, 255, 255, 0.07);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  transition: border-color 0.28s ease, box-shadow 0.28s ease, background 0.28s ease, transform 0.28s ease;
}

.fl-node.is-lit {
  border-color: #EFE6FF;
  background: rgba(185, 166, 255, 0.09);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(239, 230, 255, 0.18);
}

.fl-node-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.fl-node-icon {
  width: 20px;
  height: 20px;
  border-radius: 6px;
  background: rgba(185, 166, 255, 0.1);
  border: 1px solid rgba(239, 230, 255, 0.14);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #EFE6FF;
  transition: background 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
}

.fl-node.is-lit .fl-node-icon {
  background: rgba(239, 230, 255, 0.18);
  border-color: #EFE6FF;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
}

.fl-node-icon svg {
  width: 12px;
  height: 12px;
  display: block;
}

.fl-node-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #34D399;
}

.fl-node-dot--amber {
  background: #FBBF24;
}

.fl-node-dot--glow {
  background: #EFE6FF;
}

.fl-node-title {
  font-size: 10px;
  font-weight: 600;
  color: #F4F4F8;
  letter-spacing: -0.02em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.15;
}

.fl-node-sub {
  font-size: 10px;
  font-weight: 500;
  color: #9A9AAE;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.1;
}

.fl-node.is-lit .fl-node-sub {
  color: #EFE6FF;
}

/* Horizontal SVG Connectors (0->1, 1->2, 2->3) */
.fl-conn {
  width: 14px;
  height: 20px;
  flex: 0 0 14px;
  display: block;
  overflow: visible;
}

.fl-conn-track {
  stroke: rgba(169, 169, 188, 0.26);
  stroke-width: 1.4;
  stroke-dasharray: 2.5 2.5;
}

.fl-conn-line {
  stroke: rgba(185, 166, 255, 0.25);
  stroke-width: 1.4;
  stroke-linecap: round;
}

.fl-pulse-group {
  opacity: 0;
  animation: flPulseTravel 3.4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}

.fl-conn[data-conn="1"] .fl-pulse-group {
  animation-delay: 0.1s;
}

.fl-conn[data-conn="2"] .fl-pulse-group {
  animation-delay: 0.95s;
}

.fl-conn[data-conn="0"] .fl-pulse-group {
  animation-delay: 2.55s;
}

.card-flow.is-paused .fl-pulse-group {
  animation-play-state: paused;
  opacity: 0.85;
}

@keyframes flPulseTravel {
  0% {
    transform: translateX(1px);
    opacity: 0;
  }
  6% {
    opacity: 1;
  }
  22% {
    transform: translateX(17px);
    opacity: 1;
  }
  28%, 100% {
    transform: translateX(17px);
    opacity: 0;
  }
}

/* 3. Live Activity Feed (Bottom, Last 3 Lines) */
.fl-feed {
  display: flex;
  flex-direction: column;
  gap: 4px;
  height: 86px;
  justify-content: space-between;
  flex-shrink: 0;
}

.fl-feed-row {
  display: flex;
  align-items: center;
  gap: 7px;
  height: 26px;
  padding: 0 8px;
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.022);
  border: 1px solid rgba(255, 255, 255, 0.05);
  font-size: 10.5px;
  color: #F4F4F8;
  font-variant-numeric: tabular-nums;
  transition: background 0.25s ease, border-color 0.25s ease, transform 0.25s ease, opacity 0.25s ease;
}

.fl-feed-row.is-new {
  animation: flRowEnter 0.36s cubic-bezier(0.22, 1, 0.36, 1);
  border-color: rgba(239, 230, 255, 0.18);
  background: rgba(185, 166, 255, 0.06);
}

@keyframes flRowEnter {
  0% {
    opacity: 0;
    transform: translateY(-5px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.fl-status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
}

.fl-status-dot--green {
  background: #34D399;
}

.fl-status-dot--lavender {
  background: #EFE6FF;
}

.fl-status-dot--amber {
  background: #FBBF24;
}

.fl-avatar {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.03em;
  flex-shrink: 0;
  color: #F4F4F8;
  background: rgba(185, 166, 255, 0.16);
  border: 1px solid rgba(239, 230, 255, 0.22);
}

.fl-avatar--green {
  background: rgba(52, 211, 153, 0.14);
  border-color: rgba(52, 211, 153, 0.3);
  color: #EFE6FF;
}

.fl-avatar--amber {
  background: rgba(251, 191, 36, 0.14);
  border-color: rgba(251, 191, 36, 0.3);
  color: #EFE6FF;
}

.fl-feed-text {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  flex: 1 1 auto;
  white-space: nowrap;
  overflow: hidden;
}

.fl-ev-action {
  font-weight: 500;
  color: #F4F4F8;
}

.fl-ev-sep {
  color: #9A9AAE;
  opacity: 0.7;
}

.fl-ev-name {
  color: #A9A9BC;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fl-ev-time {
  margin-left: auto;
  color: #9A9AAE;
  font-size: 10px;
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}
`;

const INITIAL_EVENTS = [
  { initials: 'RM', action: 'Lead qualified', name: 'R. Mercer', time: '2s ago', tone: 'green' },
  { initials: 'KL', action: 'Proposal sent', name: 'K. Lindqvist', time: '14s ago', tone: 'lavender' },
  { initials: 'DO', action: 'Added to CRM', name: 'D. Okafor', time: '28s ago', tone: 'green' },
];

const CYCLING_EVENTS = [
  { initials: 'TS', action: 'Lead qualified', name: 'T. Solis', time: '1s ago', tone: 'green' },
  { initials: 'AS', action: 'Proposal sent', name: 'A. Sterling', time: '2s ago', tone: 'lavender' },
  { initials: 'MA', action: 'Added to CRM', name: 'M. Alverez', time: '1s ago', tone: 'green' },
  { initials: 'JV', action: 'AI scored 96%', name: 'J. Venn', time: '2s ago', tone: 'amber' },
  { initials: 'RM', action: 'Lead qualified', name: 'R. Mercer', time: '1s ago', tone: 'green' },
  { initials: 'KL', action: 'Proposal sent', name: 'K. Lindqvist', time: '2s ago', tone: 'lavender' },
];

function renderFeedRowHTML(item, isNew = false) {
  const dotClass =
    item.tone === 'lavender'
      ? 'fl-status-dot--lavender'
      : item.tone === 'amber'
      ? 'fl-status-dot--amber'
      : 'fl-status-dot--green';
  const avatarMod =
    item.tone === 'green'
      ? ' fl-avatar--green'
      : item.tone === 'amber'
      ? ' fl-avatar--amber'
      : '';
  return `<div class="fl-feed-row${isNew ? ' is-new' : ''}">
    <span class="fl-status-dot ${dotClass}" aria-hidden="true"></span>
    <span class="fl-avatar${avatarMod}" aria-hidden="true">${item.initials}</span>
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

  if (typeof document !== 'undefined' && !document.getElementById('card-flow-styles')) {
    const styleEl = document.createElement('style');
    styleEl.id = 'card-flow-styles';
    styleEl.textContent = CARD_FLOW_CSS;
    document.head.appendChild(styleEl);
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
    // Start with node 2 ("AI qualifies", index 1) lit so initial render & cycle start highlight AI qualification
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
      // Keep Node 2 (AI qualifies) lit when paused so static screenshots look alive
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

  // Respect prefers-reduced-motion on initial mount unless explicitly overridden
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
