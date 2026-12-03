import Section from '../shared/Section';
import Reveal from '../shared/Reveal';
import AudiencesTabs from './AudiencesTabs';
import { AUDIENCE_TABS } from '../../content/audiences';

const DIFFERENTIATORS = [
  {
    num: '01',
    title: 'Software, AI & SEO in one build',
    copy: 'You get design, full-stack code, AI guardrails, and search tracking from one team.',
  },
  {
    num: '02',
    title: 'Written scope before work starts',
    copy: 'You approve exact milestones and a fixed quote or flat monthly plan up front.',
  },
  {
    num: '03',
    title: '100% code, key & account ownership',
    copy: 'You own every Git repo, Figma file, Wallet key, GA4 property, and ad account.',
  },
  {
    num: '04',
    title: 'Direct senior engineers & leads',
    copy: 'You talk straight to the founders and leads building your system—no account layers.',
  },
];

export default function AudiencesSection({ tabs = AUDIENCE_TABS }) {
  const safeTabs = (Array.isArray(tabs) ? tabs : []).map(
    ({ id, label, headline, bullets, serviceSlug, serviceLabel, caseStudyHref, caseStudyLabel }) => ({
      id,
      label,
      headline,
      bullets,
      serviceSlug,
      serviceLabel,
      caseStudyHref,
      caseStudyLabel,
    })
  );

  return (
    <Section
      id="audiences"
      rhythm="spacious"
      heading="How startups, growing teams & enterprises work with us"
      intro="Whether you need a six-week MVP, a custom CRM, or an internal ERP, our scoping fits your stage."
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

      <AudiencesTabs tabs={safeTabs} />
    </Section>
  );
}
