import './FaqSection.css';
import Container from '../shared/Container';
import Reveal from '../shared/Reveal';
import { FAQ_ITEMS } from '../../content/faq';
import { buildFaqSchema } from '../../lib/seo';

export default function FaqSection({ items = FAQ_ITEMS }) {
  const safeItems = Array.isArray(items) && items.length > 0 ? items : FAQ_ITEMS;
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

            <div className="pv-faq-copilot">
              <div className="pv-faq-copilot-copy">
                <span className="pv-faq-copilot-kicker">Bottom line</span>
                <p className="pv-faq-copilot-summary">
                  You sign off written architecture, fixed milestone quotes or monthly plans, and 100% source ownership before build begins.
                </p>
                <a href="#contact" className="pv-faq-copilot-cta">
                  <span>Discuss your project</span>
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <use href="#pv-arrow-right" />
                  </svg>
                </a>
              </div>
            </div>
          </Reveal>

          <div className="pv-faq-grid pv-faq-list">
            {safeItems.map((item, idx) => (
              <details
                key={item.id || `item-${idx}`}
                className="pv-faq-card pv-faq-details"
                open={idx === 0}
              >
                <summary>
                  <span>{item.question}</span>
                  <span className="pv-faq-plus" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="pv-faq-details-body">
                  <div className="pv-faq-details-inner">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
