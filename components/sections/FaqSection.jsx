'use client';

import { useEffect, useState } from 'react';
import Container from '../shared/Container';
import Reveal from '../shared/Reveal';
import { FAQ_ITEMS } from '../../content/faq';
import { buildFaqSchema } from '../../lib/seo';

const FAQ_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'scope', label: 'Scope & MVP' },
  { id: 'tech', label: 'Tech & AI' },
  { id: 'seo-ads', label: 'SEO & Ads' },
  { id: 'ownership', label: 'Ownership' },
];

const FAQ_PROBO_META = {
  'combine-services': {
    category: 'scope',
    pose: 'present',
    serviceSlug: 'custom-software-development',
    bottomLine: 'Combine design, software, AI & growth under one milestone roadmap.',
  },
  'how-seo-begins': {
    category: 'seo-ads',
    pose: 'seoExplore',
    serviceSlug: 'search-engine-optimization',
    bottomLine: 'Starts with a crawl, CWV & search-intent audit before rewriting pages.',
  },
  'google-and-meta-ads-management': {
    category: 'seo-ads',
    pose: 'adsGoogle',
    serviceSlug: 'paid-advertising',
    bottomLine: 'Landing UX + server-side CAPI conversion tracking go live before scale.',
  },
  'work-with-existing-website': {
    category: 'seo-ads',
    pose: 'builderStrategize',
    serviceSlug: 'web-application-development',
    bottomLine: 'We upgrade existing templates & funnels in place unless a rebuild pays off.',
  },
  'scope-and-pricing': {
    category: 'scope',
    pose: 'think',
    serviceSlug: 'custom-software-development',
    bottomLine: 'You sign off written architecture, deliverables & sprint budgets upfront.',
  },
  'custom-software-cost': {
    category: 'scope',
    pose: 'builderAssemble',
    serviceSlug: 'mvp-development',
    bottomLine: 'Lean MVPs ship in 4–8 weeks; full systems move in scoped milestone blocks.',
  },
  'web-or-mobile-first': {
    category: 'tech',
    pose: 'present',
    serviceSlug: 'web-application-development',
    bottomLine: 'Launch responsive web first unless offline sync or native hardware requires mobile.',
  },
  'ai-automation-day-to-day': {
    category: 'tech',
    pose: 'think',
    serviceSlug: 'ai-automation',
    bottomLine: 'Every AI workflow stays citation-grounded with human approval on writes.',
  },
  'code-and-ip-ownership': {
    category: 'ownership',
    pose: 'thumbsUp',
    serviceSlug: 'custom-software-development',
    bottomLine: '100% of repos, Figma files, schemas & ad accounts live under your org.',
  },
  'post-launch-support': {
    category: 'ownership',
    pose: 'guideWelcome',
    serviceSlug: 'custom-software-development',
    bottomLine: 'Continue on flexible monthly contracts or transition cleanly with documented handover.',
  },
  'mvp-timeline': {
    category: 'scope',
    pose: 'thumbsUp',
    serviceSlug: 'mvp-development',
    bottomLine: 'Single-loop web MVPs scope into focused sprints built on clean, keepable repos.',
  },
  'tech-stack': {
    category: 'tech',
    pose: 'present',
    serviceSlug: 'web-application-development',
    bottomLine: 'Next.js, TypeScript, Python/Node.js, PostgreSQL & React Native/Expo with full code ownership.',
  },
  'nda-confidentiality': {
    category: 'ownership',
    pose: 'guideWelcome',
    serviceSlug: 'custom-software-development',
    bottomLine: 'Mutual NDA ready before reviewing private workflows, data models, or decks.',
  },
  'time-zone-collaboration': {
    category: 'scope',
    pose: 'think',
    serviceSlug: 'custom-software-development',
    bottomLine: 'Teams in the Americas, Oman & Pakistan give 1-business-day async + live overlap.',
  },
  'legacy-system-integration': {
    category: 'tech',
    pose: 'builderStrategize',
    serviceSlug: 'custom-software-development',
    bottomLine: 'Two-way API and webhook sync with retries keeps ERP, billing & portals aligned.',
  },
};

export default function FaqSection({
  items = FAQ_ITEMS,
}) {
  const safeItems = Array.isArray(items) && items.length > 0 ? items : FAQ_ITEMS;
  const firstId = safeItems[0]?.id || 'combine-services';
  const [activeCategory, setActiveCategory] = useState('all');
  const [openId, setOpenId] = useState(firstId);
  const [focusedId, setFocusedId] = useState(firstId);
  const [filterCount, setFilterCount] = useState(0);
  const [copilotSwaps, setCopilotSwaps] = useState(0);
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

  const visibleItems =
    activeCategory === 'all'
      ? safeItems
      : safeItems.filter(
          item => (FAQ_PROBO_META[item.id]?.category || 'scope') === activeCategory
        );

  const activeItem =
    visibleItems.find(item => item.id === (openId || focusedId)) ||
    visibleItems[0] ||
    safeItems[0];
  const activeMeta =
    FAQ_PROBO_META[activeItem?.id] || FAQ_PROBO_META['combine-services'];

  const handleSelectCategory = catId => {
    if (catId === activeCategory) return;
    setActiveCategory(catId);
    setFilterCount(c => c + 1);
    setCopilotSwaps(c => c + 1);
    const nextList =
      catId === 'all'
        ? safeItems
        : safeItems.filter(
            item => (FAQ_PROBO_META[item.id]?.category || 'scope') === catId
          );
    if (nextList.length > 0 && !nextList.some(item => item.id === openId)) {
      setOpenId(nextList[0].id);
      setFocusedId(nextList[0].id);
    }
  };

  const faqSchema = buildFaqSchema(safeItems);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="pv-section pv-section--spacious"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Container>
        <div className="pv-faq-layout">
          <Reveal className="pv-faq-sidebar">
            <h2 id="faq-heading" className="pv-h2">
              Custom software, pricing &amp; growth FAQs
            </h2>
            <p className="pv-section-intro">
              Straight answers on scope, timelines, code ownership and how we work together.
            </p>

            <div className="pv-faq-filters" role="group" aria-label="Filter questions by topic">
              {FAQ_CATEGORIES.map(cat => {
                const isSelected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={isSelected}
                    className={`pv-faq-filter-pill${isSelected ? ' is-active' : ''}`}
                    onClick={() => handleSelectCategory(cat.id)}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {activeItem ? (
              <div className="pv-faq-copilot" data-faq-copilot={activeItem.id}>
                <div
                  key={activeItem.id}
                  className={`pv-faq-copilot-copy${
                    copilotSwaps > 0 && !motionDisabled ? ' pv-faq-copilot-enter' : ''
                  }`}
                >
                  <span className="pv-faq-copilot-kicker">Bottom line</span>
                  <p className="pv-faq-copilot-summary">{activeMeta.bottomLine}</p>
                  <a
                    href={`#contact?service=${activeMeta.serviceSlug}`}
                    className="pv-faq-copilot-cta"
                  >
                    <span>Discuss your project</span>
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
              </div>
            ) : null}
          </Reveal>

          <Reveal className="pv-faq-list" delay={50}>
            {visibleItems.map((item, idx) => {
              const itemId = item.id || `item-${idx}`;
              const isOpen = openId === itemId;
              const isFiltered = filterCount > 0;

              return (
                <div
                  key={isFiltered ? `${activeCategory}-${itemId}` : itemId}
                  style={
                    isFiltered && !motionDisabled
                      ? { '--faq-stagger': `${Math.min(idx * 24, 120)}ms` }
                      : undefined
                  }
                  className={`pv-faq-item${isOpen ? ' is-open' : ''}${
                    isFiltered ? ' is-filter-ready' : ''
                  }${isFiltered && !motionDisabled ? ' pv-faq-item-enter' : ''}`}
                >
                  <h3 className="pv-faq-heading">
                    <button
                      type="button"
                      className="pv-faq-trigger"
                      id={`faq-btn-${itemId}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${itemId}`}
                      onClick={() => {
                        setOpenId(isOpen ? '' : itemId);
                        if (focusedId !== itemId) {
                          setFocusedId(itemId);
                          setCopilotSwaps(c => c + 1);
                        }
                      }}
                    >
                      <span className="pv-faq-question">{item.question}</span>
                      <span className="pv-faq-icon" aria-hidden="true">
                        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path
                            d="M8 3.25V12.75M3.25 8H12.75"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`faq-panel-${itemId}`}
                    role="region"
                    aria-labelledby={`faq-btn-${itemId}`}
                    aria-hidden={!isOpen}
                    className={`pv-faq-panel-wrap${isOpen ? ' is-open' : ''}`}
                  >
                    <div className="pv-faq-panel-inner">
                      <p className="pv-faq-answer">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
