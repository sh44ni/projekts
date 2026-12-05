import Link from 'next/link';
import Container from '../shared/Container';
import Reveal from '../shared/Reveal';
import SubpageLayout from '../shared/SubpageLayout';
import PackageCards from '../ui/PackageCards';
import ProboContextTrigger from '../ui/ProboContextTrigger';
import ContactSection from '../sections/ContactSection';
import { getVerifiedCampaignClaims } from '../../content/campaigns';

export default function CampaignLanding({ campaign }) {
  const verifiedClaims = getVerifiedCampaignClaims(campaign);

  return (
    <SubpageLayout evidenceCount={verifiedClaims.length}>
      <Container>
        <header className="pv-subpage-hero-split">
          <div className="pv-subpage-hero-copy">
            <span className="pv-eyebrow">{campaign.eyebrow}</span>
            <h1 className="pv-subpage-h1">{campaign.h1}</h1>
            <p className="pv-subpage-lead">{campaign.lead}</p>
            <p className="pv-subpage-intro">{campaign.subcopy}</p>
            <div className="pv-subpage-actions">
              <a className="btn-primary" href="#lp-contact">
                {campaign.heroCtaLabel}
              </a>
              <ProboContextTrigger
                label="Ask Probo about this scope"
                contextType="campaign"
                contextId={campaign.proboContextId}
                promptHint={campaign.proboPromptHint}
              />
            </div>
          </div>

          <aside
            className="pv-surface-box pv-stack-md pv-stack-start"
            aria-label={campaign.heroSummaryTitle}
          >
            <span className="pv-work-bp-kicker">{campaign.heroSummaryKicker}</span>
            <h2 className="pv-card-h pv-card-h--lg">{campaign.heroSummaryTitle}</h2>
            {campaign.heroVisual ? (
              <figure className="pv-cs-figure pv-w-full">
                <div className="pv-work-shot-wrap">
                  <img
                    src={campaign.heroVisual.src}
                    alt={campaign.heroVisual.alt}
                    width={1200}
                    height={750}
                    loading="eager"
                    decoding="async"
                    className="pv-work-shot-img"
                  />
                </div>
                <figcaption className="pv-cs-figcaption">
                  {campaign.heroVisual.caption}
                </figcaption>
              </figure>
            ) : null}
            <ul className="pv-check-list pv-list-md">
              {campaign.heroHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </header>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="lp-proof-heading">
          <span className="pv-work-bp-kicker pv-kicker-mb-8">Verified delivery metrics</span>
          <h2 id="lp-proof-heading" className="pv-subpage-h2">
            {campaign.proofHeading}
          </h2>
          <p className="pv-card-p--intro">{campaign.proofIntro}</p>

          <div className="pv-surface-box pv-stack-lg">
            <div className="pv-work-metrics pv-work-metrics--ledger">
              {campaign.metrics.map((metric) => (
                <div key={metric.value} className="pv-work-metric">
                  <div className="pv-work-metric-head">
                    <span className="pv-work-metric-value">{metric.value}</span>
                    {metric.delta ? (
                      <span className="pv-work-metric-delta">{metric.delta}</span>
                    ) : null}
                  </div>
                  <p className="pv-work-metric-label">{metric.label}</p>
                </div>
              ))}
            </div>

            <p className="pv-card-p pv-card-p--sm">
              Client reference: {campaign.proofClientLabel}. Inspect the full{' '}
              <Link
                href={`/case-studies/${campaign.proofCaseStudySlug}`}
                className="pv-inline-link"
              >
                Glitz &amp; Glamour Studio case study
              </Link>{' '}
              or the{' '}
              <Link
                href={`/solutions/${campaign.proofSolutionSlug}`}
                className="pv-inline-link"
              >
                salon loyalty software blueprint
              </Link>
              .
            </p>
          </div>

          {Array.isArray(campaign.proofGallery) && campaign.proofGallery.length > 0 ? (
            <div className="pv-three-col-cards pv-mt-20">
              {campaign.proofGallery.map((shot) => (
                <figure key={shot.id} className="pv-cs-figure">
                  <div className="pv-work-shot-wrap">
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      width={1200}
                      height={750}
                      loading="lazy"
                      decoding="async"
                      className="pv-work-shot-img"
                    />
                  </div>
                  <figcaption className="pv-cs-figcaption">{shot.caption}</figcaption>
                </figure>
              ))}
            </div>
          ) : null}
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="lp-capabilities-heading">
          <span className="pv-work-bp-kicker pv-kicker-mb-8">Platform architecture</span>
          <h2 id="lp-capabilities-heading" className="pv-subpage-h2">
            {campaign.capabilitiesHeading}
          </h2>
          <p className="pv-card-p--intro">{campaign.capabilitiesIntro}</p>

          <div className="pv-two-col-cards">
            {campaign.capabilities.map((cap) => (
              <article key={cap.title} className="pv-surface-box pv-stack-md pv-stack-start">
                <span className="pv-work-bp-kicker">{cap.kicker}</span>
                <h3 className="pv-card-h pv-card-h--lg">{cap.title}</h3>
                <p className="pv-card-p pv-card-p--sm">{cap.summary}</p>
                <ul className="pv-check-list pv-list-md">
                  {cap.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="lp-ownership-heading">
          <span className="pv-work-bp-kicker pv-kicker-mb-8">Cost &amp; custody clarity</span>
          <h2 id="lp-ownership-heading" className="pv-subpage-h2">
            {campaign.ownershipHeading}
          </h2>

          <div className="pv-two-col-cards">
            <article className="pv-surface-box pv-stack-md pv-stack-start">
              <span className="pv-work-bp-kicker">Removed recurring SaaS</span>
              <h3 className="pv-card-h pv-card-h--lg">{campaign.ownershipRemoved.title}</h3>
              <ul className="pv-check-list pv-list-md">
                {campaign.ownershipRemoved.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="pv-surface-box pv-stack-md pv-stack-start">
              <span className="pv-work-bp-kicker">Direct third-party bills</span>
              <h3 className="pv-card-h pv-card-h--lg">{campaign.ownershipOngoing.title}</h3>
              <ul className="pv-check-list pv-list-md">
                {campaign.ownershipOngoing.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="lp-packages-heading">
          <span className="pv-work-bp-kicker pv-kicker-mb-8">Written milestone options</span>
          <h2 id="lp-packages-heading" className="pv-subpage-h2">
            {campaign.packagesHeading}
          </h2>
          <p className="pv-card-p--intro">{campaign.packagesIntro}</p>
          <PackageCards headingTag="h3" />
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="lp-faq-heading">
          <h2 id="lp-faq-heading" className="pv-subpage-h2">
            Frequently asked questions
          </h2>
          <div className="pv-faq-grid">
            {campaign.faqs.map((faq, idx) => (
              <details key={faq.id} className="pv-faq-card pv-faq-details" open={idx === 0}>
                <summary>
                  <span>{faq.question}</span>
                  <span className="pv-faq-plus" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="pv-faq-details-body">
                  <div className="pv-faq-details-inner">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </Reveal>
      </Container>

      <div id="lp-contact">
        <ContactSection
          heading={campaign.contactHeading}
          defaultService={campaign.defaultService}
          initialService={campaign.defaultService}
          defaultGoal={campaign.defaultGoal}
        />
      </div>
    </SubpageLayout>
  );
}
