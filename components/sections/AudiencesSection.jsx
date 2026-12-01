import './AudiencesSection.css';
import Section from '../shared/Section';
import Reveal from '../shared/Reveal';
import AudiencesTabs from './AudiencesTabs';
import { AUDIENCE_TABS } from '../../content/audiences';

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

      <AudiencesTabs tabs={safeTabs} />
    </Section>
  );
}
