'use client';

import { useEffect, useRef, useState } from 'react';
import Section from '../shared/Section';
import Reveal from '../shared/Reveal';
import ProboCameo from '../shared/ProboCameo';
import { AUDIENCE_TABS } from '../../content/audiences';
import { trackEvent } from '../../lib/analytics';

const DIFFERENTIATORS = [
  {
    num: '01',
    title: 'Product, AI & Growth under one roof',
    copy: 'Design, software engineering, AI automation and search/paid acquisition built as one connected system.',
  },
  {
    num: '02',
    title: 'Written scope before build or spend',
    copy: 'Clear architecture, deliverables and milestone checkpoints before engineering or media budgets begin.',
  },
  {
    num: '03',
    title: 'Full code, design & account ownership',
    copy: 'Your company owns the repository, Figma files, schemas, analytics and ad accounts with zero lock-in.',
  },
  {
    num: '04',
    title: 'Direct senior collaboration',
    copy: 'Work directly with the designers, engineers and growth specialists building your system.',
  },
];

const AUDIENCE_PROBO_GOALS = {
  startups: [
    {
      id: 'launch-mvp',
      label: 'Validate in 6 weeks',
      pose: 'thumbsUp',
      milestone: 'Clickable Figma prototype + core production loop shipped by Week 2.',
      stack: 'Next.js · Postgres · Figma · Telemetry',
      serviceSlug: 'mvp-development',
    },
    {
      id: 'organic-demand',
      label: 'Indexable from day one',
      pose: 'seoExplore',
      milestone: 'Search-intent URL hierarchy, SSR routes & schema JSON-LD live at launch.',
      stack: 'App Router SSR · Schema · Search Console',
      serviceSlug: 'search-engine-optimization',
    },
    {
      id: 'paid-signal',
      label: 'Test paid traction',
      pose: 'adsGoogle',
      milestone: 'High-intent landing page + server-side CAPI events wired cleanly.',
      stack: 'Google Search · Meta CAPI · Attribution',
      serviceSlug: 'paid-advertising',
    },
  ],
  'growing-businesses': [
    {
      id: 'replace-ops',
      label: 'Replace manual ops',
      pose: 'builderAssemble',
      sceneKey: 'web-application-development',
      milestone: 'Role-based web portal + two-way ERP/CRM sync deployed on real data.',
      stack: 'Custom Software · TypeScript · Postgres',
      serviceSlug: 'custom-software-development',
    },
    {
      id: 'automate-triage',
      label: 'Automate bottlenecks',
      pose: 'think',
      milestone: 'Citation-grounded AI workflows routing tickets & quotes with approval gates.',
      stack: 'AI Agents · Vector Retrieval · Audit Logs',
      serviceSlug: 'ai-automation',
    },
    {
      id: 'mobile-companion',
      label: 'Ship mobile UX',
      pose: 'present',
      milestone: 'Cross-platform iOS & Android app synced offline with your web backend.',
      stack: 'Mobile App · Push · Biometrics',
      serviceSlug: 'mobile-app-development',
    },
  ],
  enterprises: [
    {
      id: 'connect-systems',
      label: 'Connect legacy tools',
      pose: 'builderStrategize',
      milestone: 'Domain boundaries, SSO auth & zero-downtime data sync adapters deployed.',
      stack: 'Custom Architecture · SSO · API Gateway',
      serviceSlug: 'custom-software-development',
    },
    {
      id: 'governed-ai',
      label: 'Governed AI agents',
      pose: 'think',
      milestone: 'RBAC-scoped AI copilots with source citations, eval suites & spend caps.',
      stack: 'Policy Guardrails · Eval Suite · SSO',
      serviceSlug: 'ai-automation',
    },
    {
      id: 'design-system',
      label: 'Unify product UX',
      pose: 'present',
      milestone: 'Multi-app Figma design system compiled directly to shared UI tokens.',
      stack: 'Token Pipeline · Accessible UI Kit',
      serviceSlug: 'product-design',
    },
  ],
};

export default function AudiencesSection({ tabs = AUDIENCE_TABS }) {
  const safeTabs = Array.isArray(tabs) ? tabs : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [goalIdxByTab, setGoalIdxByTab] = useState({});
  const [tabSwaps, setTabSwaps] = useState(0);
  const [copilotSwaps, setCopilotSwaps] = useState(0);
  const [motionDisabled, setMotionDisabled] = useState(false);
  const tabRefs = useRef([]);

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

  const activeTab = safeTabs[activeIndex] || safeTabs[0];
  const stageGoals =
    AUDIENCE_PROBO_GOALS[activeTab?.id] || AUDIENCE_PROBO_GOALS.startups;
  const activeGoalIdx = Math.min(
    goalIdxByTab[activeTab?.id] || 0,
    Math.max(0, stageGoals.length - 1)
  );
  const activeGoal = stageGoals[activeGoalIdx] || stageGoals[0];

  const selectTab = nextIndex => {
    if (nextIndex === activeIndex) return;
    setActiveIndex(nextIndex);
    setTabSwaps(c => c + 1);
    setCopilotSwaps(c => c + 1);
  };

  const selectGoal = idx => {
    if (!activeTab?.id || idx === activeGoalIdx) return;
    setGoalIdxByTab(prev => ({ ...prev, [activeTab.id]: idx }));
    setCopilotSwaps(c => c + 1);
    const chosen = stageGoals[idx];
    if (chosen) {
      trackEvent('audience_goal_select', {
        stage: activeTab.id,
        goal: chosen.id,
      });
    }
  };

  const activateTab = nextIndex => {
    const count = safeTabs.length;
    if (count === 0) return;
    const bounded = ((nextIndex % count) + count) % count;
    selectTab(bounded);
    const btn = tabRefs.current[bounded];
    if (btn && typeof btn.focus === 'function') {
      btn.focus();
    }
  };

  const handleKeyDown = (event, index) => {
    const count = safeTabs.length;
    if (!count) return;

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault();
        activateTab(index + 1);
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault();
        activateTab(index - 1);
        break;
      case 'Home':
        event.preventDefault();
        activateTab(0);
        break;
      case 'End':
        event.preventDefault();
        activateTab(count - 1);
        break;
      default:
        break;
    }
  };

  return (
    <Section
      id="audiences"
      rhythm="spacious"
      heading="Why startups, growing businesses & enterprises build with us"
      intro="Whether you are proving a new product, replacing manual bottlenecks, or scaling customer acquisition, our delivery model adapts to your constraints."
    >

      <Reveal className="pv-why-grid" role="list" aria-label="Why teams work with Projekts Vision">
        {DIFFERENTIATORS.map(item => (
          <div key={item.num} role="listitem" className="pv-why-card">
            <span className="pv-why-num">{item.num}</span>
            <h3 className="pv-why-title">{item.title}</h3>
            <p className="pv-why-copy">{item.copy}</p>
          </div>
        ))}
      </Reveal>

      <Reveal className="pv-audiences-shell" stagger={1}>
        <div className="pv-audiences-subhead">
          <p className="pv-audiences-label">Tailored by team stage</p>
        </div>

        <div
          role="tablist"
          aria-label="Team growth stages"
          className="pv-audience-tablist"
          style={{
            '--active-tab-index': activeIndex,
            '--tab-count': Math.max(1, safeTabs.length),
          }}
        >
          <span
            className="pv-tab-indicator"
            aria-hidden="true"
            style={{
              transform: `translate3d(${activeIndex * 100}%, 0, 0)`,
            }}
          />
          {safeTabs.map((tab, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={tab.id}
                ref={el => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${tab.id}`}
                tabIndex={isActive ? 0 : -1}
                className={`pv-audience-tab${isActive ? ' is-active' : ''}`}
                onClick={() => selectTab(idx)}
                onKeyDown={e => handleKeyDown(e, idx)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="pv-audience-stage-card">
          <div className="pv-audience-panels">
            {safeTabs.map((tab, idx) => {
              const isActive = idx === activeIndex;
              const serviceHref = `/services/${tab.serviceSlug}`;
              const caseStudyHref = tab.caseStudyHref || '/#work';

              return (
                <div
                  key={tab.id}
                  role="tabpanel"
                  id={`panel-${tab.id}`}
                  aria-labelledby={`tab-${tab.id}`}
                  aria-hidden={!isActive}
                  className={`pv-audience-panel${
                    isActive
                      ? ` is-active${tabSwaps > 0 && !motionDisabled ? ' pv-audience-panel-enter' : ''}`
                      : ' is-visually-hidden'
                  }`}
                >
                  <div className="pv-audience-panel-body">
                    <h3 className="pv-audience-h3">{tab.headline}</h3>

                    <ul className="pv-audience-bullets">
                      {(tab.bullets || []).map(bullet => (
                        <li key={bullet} className="pv-audience-bullet">
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    <div className="pv-audience-links">
                      <a
                        href={serviceHref}
                        className="pv-audience-link pv-audience-link--primary"
                        tabIndex={isActive ? undefined : -1}
                      >
                        {tab.serviceLabel || `Explore ${tab.label.toLowerCase()} services`}
                      </a>
                      <a
                        href={caseStudyHref}
                        className="pv-audience-link pv-audience-link--secondary"
                        tabIndex={isActive ? undefined : -1}
                      >
                        {tab.caseStudyLabel || 'Read matching case studies'}
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <aside
            className="pv-audience-copilot"
            aria-label="Stage bottleneck roadmap"
          >
            <div className="pv-audience-copilot-head">
              <span className="pv-audience-copilot-kicker">
                Stage bottleneck roadmap
              </span>
              <h4 className="pv-audience-copilot-title">
                What is your main bottleneck right now?
              </h4>
            </div>

            <div className="pv-audience-goal-pills">
              {stageGoals.map((goal, idx) => {
                const isSelected = idx === activeGoalIdx;
                return (
                  <button
                    key={goal.id}
                    type="button"
                    className={`pv-audience-goal-pill${isSelected ? ' is-active' : ''}`}
                    aria-pressed={isSelected}
                    onClick={() => selectGoal(idx)}
                  >
                    {goal.label}
                  </button>
                );
              })}
            </div>

            {activeGoal ? (
              <div className="pv-audience-copilot-readout">
                <div
                  key={`${activeTab?.id || 'startups'}:${activeGoal.id}`}
                  className={`pv-audience-copilot-copy${
                    copilotSwaps > 0 && !motionDisabled ? ' pv-audience-copilot-enter' : ''
                  }`}
                >
                  <span className="pv-audience-copilot-label">
                    Week 1–2 deliverable
                  </span>
                  <p className="pv-audience-copilot-milestone">
                    {activeGoal.milestone}
                  </p>
                  <span className="pv-audience-copilot-stack">
                    {activeGoal.stack}
                  </span>
                  <a
                    href={`#contact?service=${activeGoal.serviceSlug}`}
                    className="pv-audience-copilot-cta"
                    onClick={() =>
                      trackEvent('audience_copilot_scope', {
                        stage: activeTab?.id,
                        goal: activeGoal.id,
                        service: activeGoal.serviceSlug,
                      })
                    }
                  >
                    <span>Scope &ldquo;{activeGoal.label}&rdquo;</span>
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </div>

                <div className="pv-audience-copilot-stage">
                  <ProboCameo
                    variant="service"
                    sceneKey={activeGoal.sceneKey || activeGoal.serviceSlug}
                    actionTrigger={`${activeTab?.id || 'startups'}:${activeGoal.id}`}
                    width={236}
                    height={177}
                    mobileStatic
                  />
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </Reveal>
    </Section>
  );
}
