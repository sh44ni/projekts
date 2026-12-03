import Container from '../shared/Container';
import Reveal from '../shared/Reveal';
import ProboContextTrigger from '../ui/ProboContextTrigger';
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
              Frequently asked questions
            </h2>
            <p className="pv-section-intro">
              Plain answers on fixed quotes, code ownership, keeping tools that work, ongoing
              hosting costs, and timelines.
            </p>

            <div className="pv-faq-copilot">
              <div className="pv-faq-copilot-copy">
                <span className="pv-faq-copilot-kicker">Bottom line</span>
                <p className="pv-faq-copilot-summary">
                  You approve a written scope and fixed price before work starts, and you own 100%
                  of your website, system, and ad accounts.
                </p>
                <div className="pv-goal-actions">
                  <a href="#contact" className="pv-faq-copilot-cta">
                    <span>Ask our team directly →</span>
                  </a>
                  <ProboContextTrigger
                    label="Ask Probo"
                    contextType="faq"
                    contextId="homepage-faq"
                    promptHint="Answer my question about pricing, timelines, or software ownership."
                  />
                </div>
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
