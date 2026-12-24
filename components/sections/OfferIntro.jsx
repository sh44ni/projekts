import { GLITZ_RESULTS, RISE_RESULTS } from '../../content/case-results';
import Link from 'next/link';
import { quoteLink, offers } from '../../lib/lead-context';
import AuthorByline from '../shared/AuthorByline';
import { RESPONSIVE_SIZES, RESPONSIVE_SRCSETS } from '../../lib/responsive-srcsets';
import styles from './OfferIntro.module.css';

export const pilots = {
  'custom-software-development': {
    id: 'custom-crm', audience: 'For owners and operations teams', general: true,
    intro: 'We build software that connects sales, office staff and field crews. Start with one handoff your team keeps chasing, from the first inquiry to an estimate or a scheduled job.',
    action: 'Request a CRM project scope', proof: 'See the Rise Up CRM', study: 'rise-up-construction',
    screen: RISE_RESULTS.screens[0],
    caption: 'Rise Up manages 21 active deals worth over $150,000 in one CRM. That figure measures current pipeline value across sources. Individual job details are illustrative.',
    scope: 'Your first custom CRM workflow',
    steps: [
      ['Capture the inquiry', 'A request creates a client record with an owner and a next step. We test how the team handles repeat inquiries before importing older data.'],
      ['Prepare the estimate', 'The office can see inspection notes, send a proposal and track its status. A client history connects every version to the right job.'],
      ['Dispatch the crew', 'Once approved, a job carries the agreed scope and checklist to the field. Test permissions with one office user and one crew lead before rollout.'],
    ],
    terms: 'We quote a first milestone in writing after mapping roles, integrations and data quality. The scope lists acceptance tests and timing. You own the custom code after final payment. Historical imports, hosting and ongoing support are priced separately.',
    fit: 'Keep a packaged CRM if changing its settings solves the problem. Consider a build when a missing approval or handoff forces two teams to maintain separate records for the same job.',
    guide: '/blog/custom-software-vs-off-the-shelf-saas-tco-guide', resource: 'Compare custom CRM vs SaaS TCO',
  },
  'custom-booking-platform': {
    id: 'booking-system', audience: 'For appointment businesses',
    intro: 'When two services need the same room, who gets the slot? We build a booking system around your staff, prep time and deposit rules, with one queue for the front desk.',
    action: 'Scope my booking system', proof: 'See how Glitz handles bookings', study: 'glitz-and-glamour-studio',
    screen: GLITZ_RESULTS.screens[0],
    caption: 'Glitz generated 314 organic booking requests. Staff review each request before confirming a time. This screen uses sample client details.',
    scope: 'A first release for your front desk',
    steps: [
      ['Choose a time', 'We map availability by service, team member and room. Two customers trying for the last slot should never both receive a confirmation.'],
      ['Collect a deposit', 'Connect one payment provider and agree when a reservation expires. Test rejected payments, refunds and a late confirmation.'],
      ['Hand over the queue', 'Your team can review requests, confirm visits and move appointments. We rehearse a busy day with staff before handover.'],
    ],
    terms: 'We quote the agreed workflows in writing and confirm timing after reviewing your calendar. Imports, loyalty cards and native apps are separate options. You own the custom code after final payment. Hosting, messages and payment fees continue.',
    fit: 'Keep your calendar subscription if it already handles the rules staff use every day. A custom build makes sense when staff must check another schedule or spreadsheet before promising a time.',
    guide: '/solutions/salon-loyalty-software', resource: 'Explore loyalty after a visit',
  },
  'nextjs-seo-audit': {
    id: 'nextjs-audit', audience: 'For product and engineering teams',
    intro: 'Missing pages after a release? We trace the problem in your Next.js site, rank the fixes and give your team a test for each one. We can also implement the changes.',
    action: 'Request an audit scope', proof: 'See the Glitz project', study: 'glitz-and-glamour-studio',
    caption: 'Glitz consolidated URLs on November 28. Google indexed 64 of 69 submitted URLs by December 1, 2026. The May 7 count was 7 of 45, with a different sitemap.',
    scope: 'What your engineers receive',
    steps: [
      ['Days 1–3 · Diagnose', 'We compare the server response, rendered page, sitemap and Google’s selected URL for a sample of affected pages.'],
      ['Days 4–7 · Prioritize', 'You receive reproducible findings, affected templates, expected behavior, implementation estimates and a retest checklist.'],
      ['Week two · Optional fixes', 'If included in the scope, we submit code for review, test the preview and agree who deploys and checks the live site.'],
    ],
    terms: 'We quote the audit separately from implementation. This sample schedule depends on access and the number of templates. You keep the report and own commissioned code after final payment. Hosting and third-party tools remain separate.',
    fit: 'Start with a public URL and the last change. If your team can already reproduce and fix a single issue, use our free checks first. Search Console access and a repository invitation can follow privately. Google decides when to recrawl.',
    guide: '/blog/check-nextjs-page-indexability', resource: 'Run the indexability checks',
  },
};

export default function OfferIntro({item}) {
  const offer = pilots[item.slug];
  const {service} = offers[offer.id];
  const href = quoteLink(service, offer.id);
  const proof = '/case-studies/' + offer.study;
  return (
    <div className={styles.wrap} data-pilot={offer.id}>
      <header className={styles.opening}>
        <div>
          <p className={styles.kicker}>{offer.audience}</p>
          <h1>{item.h1 || item.title}</h1>
          <p className={styles.lead}>{offer.intro}</p>
          <div className={styles.actions}>
            <Link className="btn-primary" href={href} data-placement="hero">{offer.action}</Link>
            <Link href={proof} className="pv-inline-link">{offer.proof} →</Link>
          </div>
          {offer.general && <Link className={styles.general} href={quoteLink(service)} data-placement="general">Request a different software project →</Link>}
        </div>
        <figure>
          {offer.screen ? (
            <Link href={proof}>
              <img
                src={offer.screen.src}
                srcSet={RESPONSIVE_SRCSETS[offer.screen.src]}
                sizes={RESPONSIVE_SRCSETS[offer.screen.src] ? RESPONSIVE_SIZES : undefined}
                alt={offer.screen.alt}
                width={offer.screen.width}
                height={offer.screen.height}
                fetchPriority="high"
              />
            </Link>
          ) : (
            <div className={styles.finding}>
              <p className={styles.kicker}>Sample finding · URL consolidation</p>
              <dl>
                <div><dt>Observed</dt><dd>Two addresses serve one service page.</dd></div>
                <div><dt>Fix</dt><dd>Redirect the alias and update internal links.</dd></div>
                <div><dt>Retest</dt><dd>One 308, one 200 and a matching canonical in the sitemap.</dd></div>
              </dl>
            </div>
          )}
          <figcaption>{offer.caption}</figcaption>
        </figure>
      </header>
      <section className={styles.scope} id={offer.id} aria-labelledby="scope-title">
        <h2 id="scope-title">{offer.scope}</h2>
        <ol>{offer.steps.map(([title,description])=><li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol>
        <div className={styles.detail}>
          <div><h3>Pricing and ownership</h3><p>{offer.terms}</p></div>
          <div><h3>Is this the right fit?</h3><p>{offer.fit}</p>
            <Link href={offer.guide} className="pv-inline-link">{offer.resource} →</Link>
          </div>
        </div>
        <div className={styles.actions}>
          <Link className="btn-primary" href={href} data-placement="scope">{offer.action}</Link>
          <span>We reply within one business day.</span>
        </div>
        <AuthorByline authorId={item.author} reviewerId={item.reviewedBy || item.reviewerId} editorId={item.editorId} publishedAt={item.publishedAt} updatedAt={item.updatedAt}/>
      </section>
    </div>
  );
}
