'use client';

import { useEffect, useState } from 'react';
import ProboCameo from '../shared/ProboCameo';
import Reveal from '../shared/Reveal';
import { trackEvent } from '../../lib/analytics';

const STAGE_WORKBENCH_META = {
  discover: {
    cadence: 'Week 1',
    role: 'Discovery Audit',
    gateSignOff:
      'You sign off a written scope, baseline audit, and fixed quote before coding starts.',
  },
  strategize: {
    cadence: 'Week 1–2',
    role: 'System Blueprint',
    gateSignOff:
      'You approve SQL schemas, clickable wireframes, and event tracking rules.',
  },
  create: {
    cadence: 'Weekly Sprints',
    role: 'Build & Test',
    gateSignOff:
      'You test a live staging build every Friday against written checks.',
  },
  launch: {
    cadence: 'Release Window',
    role: 'Live Rollout',
    gateSignOff:
      'We deploy with zero downtime, verify tracking, and transfer 100% repo custody.',
  },
  improve: {
    cadence: 'Monthly Plan',
    role: 'Ongoing Care',
    gateSignOff:
      'You get monthly Search Console, ad conversion, and feature updates.',
  },
};

export default function ProcessWorkbench({ steps = [] }) {
  const safeSteps = Array.isArray(steps) ? steps : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [stepHop, setStepHop] = useState(0);
  const [stepDirection, setStepDirection] = useState(1);
  const [motionDisabled, setMotionDisabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setMotionDisabled(Boolean(mq?.matches));
    };
    sync();
    mq?.addEventListener?.('change', sync);
    return () => {
      mq?.removeEventListener?.('change', sync);
    };
  }, []);

  const clampedIndex = Math.min(activeIndex, safeSteps.length - 1);
  const activeStep = safeSteps[clampedIndex] || safeSteps[0];
  const stageMeta =
    STAGE_WORKBENCH_META[activeStep?.id] || {
      cadence: `Stage 0${clampedIndex + 1}`,
      role: 'Senior Delivery',
      gateSignOff: 'Clear written deliverables and milestone sign-off at stage completion.',
    };

  const selectStep = (nextIdx, explicitDir) => {
    const bounded = Math.max(0, Math.min(safeSteps.length - 1, nextIdx));
    if (bounded === clampedIndex) return;
    const dir = explicitDir !== undefined ? explicitDir : bounded > clampedIndex ? 1 : -1;
    setStepDirection(dir);
    setActiveIndex(bounded);
    setStepHop(prev => prev + 1);
    const nextStep = safeSteps[bounded];
    if (nextStep) {
      trackEvent('process_stage_select', { stage: nextStep.id, index: bounded });
    }
  };

  const handleStageKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % safeSteps.length;
      selectStep(next, 1);
      document.getElementById(`pv-process-tab-${safeSteps[next].id}`)?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + safeSteps.length) % safeSteps.length;
      selectStep(prev, -1);
      document.getElementById(`pv-process-tab-${safeSteps[prev].id}`)?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectStep(0, -1);
      document.getElementById(`pv-process-tab-${safeSteps[0]?.id}`)?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      const last = safeSteps.length - 1;
      if (last >= 0) {
        selectStep(last, 1);
        document.getElementById(`pv-process-tab-${safeSteps[last]?.id}`)?.focus();
      }
    }
  };

  const shouldAnimateSwap = stepHop > 0 && !motionDisabled;

  return (
    <Reveal className="pv-process-workbench" delay={60}>
        <div
          className="pv-process-selector"
          role="tablist"
          aria-label="Engagement delivery stages"
          style={{ '--stage-idx': clampedIndex, '--stage-count': safeSteps.length }}
        >
          {safeSteps.map((step, idx) => {
            const isActive = idx === clampedIndex;
            const meta = STAGE_WORKBENCH_META[step.id];
            return (
              <button
                key={step.id}
                id={`pv-process-tab-${step.id}`}
                type="button"
                role="tab"
                tabIndex={isActive ? 0 : -1}
                aria-selected={isActive}
                aria-controls="pv-process-console-panel"
                className={`pv-process-pill${isActive ? ' is-active' : ''}`}
                onClick={() => selectStep(idx)}
                onKeyDown={e => handleStageKeyDown(e, idx)}
                data-process-step={step.id}
              >
                <span className="pv-process-pill-top">
                  <span className="pv-process-stage-num">0{idx + 1}</span>
                  {meta?.cadence ? (
                    <span className="pv-process-pill-cadence">{meta.cadence}</span>
                  ) : null}
                </span>
                <span className="pv-process-pill-title">{step.title}</span>
              </button>
            );
          })}
        </div>

        <div
          id="pv-process-console-panel"
          role="tabpanel"
          aria-labelledby={`pv-process-tab-${activeStep.id}`}
          className="pv-process-console"
          data-active-stage={activeStep.id}
        >
          <div className="pv-process-console-cameo">
            <span className="pv-process-console-role">{stageMeta.role}</span>
            <ProboCameo
              variant="process"
              sceneKey={activeStep.id}
              actionTrigger={stepHop}
              width={420}
              height={336}
              caption={null}
              className="pv-process-probo-stage"
            />
          </div>

          <div className="pv-process-panels-wrap">
            {activeStep ? (
              <div
                key={activeStep.id}
                id={`pv-process-console-panel-${activeStep.id}`}
                data-step-dir={stepDirection}
                className={`pv-process-console-main pv-process-panel${
                  shouldAnimateSwap ? ' pv-process-stage-swap' : ''
                }`}
              >
                <div className="pv-process-console-meta">
                  <span className="pv-process-stage-num">
                    Stage 0{clampedIndex + 1} / 0{safeSteps.length}
                  </span>
                  <span className="pv-process-console-sep" aria-hidden="true">·</span>
                  <span className="pv-process-pill-cadence">{stageMeta.cadence}</span>
                </div>

                <h3 className="pv-process-console-title">{activeStep.title}</h3>
                <p className="pv-process-console-outcome">{activeStep.outcome}</p>

                <div className="pv-process-console-cols">
                  <ul className="pv-process-stage-tags pv-process-console-list">
                    {activeStep.deliverables.map(item => (
                      <li key={item} className="pv-process-stage-tag">
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="pv-process-gate">
                    <span className="pv-process-gate-label">Client sign-off gate</span>
                    <p className="pv-process-gate-text">{stageMeta.gateSignOff}</p>
                  </div>
                </div>
              </div>
            ) : null}

            <div className="pv-process-console-controls">
              <div className="pv-process-nav-group">
                <button
                  type="button"
                  className="pv-process-nav-btn pv-process-nav-btn--prev"
                  disabled={clampedIndex === 0}
                  onClick={() => selectStep(clampedIndex - 1, -1)}
                >
                  <span aria-hidden="true">←</span>
                  <span>Prev stage</span>
                </button>
                <button
                  type="button"
                  className="pv-process-nav-btn pv-process-nav-btn--primary"
                  disabled={clampedIndex === safeSteps.length - 1}
                  onClick={() => selectStep(clampedIndex + 1, 1)}
                >
                  <span>Next stage</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>

              <a href="#contact" className="pv-process-scope-link">
                <span>Plan Stage 0{clampedIndex + 1} with our team</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>
  );
}
