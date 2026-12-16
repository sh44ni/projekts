import Link from 'next/link';
import { PIPELINE_STAGES } from '../../content/case-results';
import { ClientMark } from '../work/WorkStaticPrimitives';
import { CLIENTS } from '../../content/clients';
import ProductScreen from './ProductScreen';
import styles from './Results.module.css';

export default function Results({ study, result, contactHref }) {
  const salon = result.offer === 'booking-system';
  const screens = Object.fromEntries(result.screens.map(screen => [screen.id, screen]));
  const solution = salon ? '/solutions/custom-booking-platform' : '/solutions/roofing-construction-crm';
  return (
    <div className={styles.story} data-client={salon ? 'salon' : 'roofing'}>
      <header className={styles.hero}>
        <div>
          <ClientMark entry={study} clients={CLIENTS} showLocation />
          <h1>{study.title}</h1>
          <p className={styles.intro}>{study.headline}</p>
          <div className="pv-subpage-actions">
            <Link href={contactHref} className="btn-primary" data-offer={result.offer} data-placement="case-hero">{result.action}</Link>
            <Link href={solution} className="pv-inline-link">{salon ? 'Explore booking systems' : 'Explore roofing CRM development'} →</Link>
          </div>
          <dl className={styles.metrics}>
            {study.metrics.map(metric => (
              <div key={metric.label}>
                <dt>{metric.label}</dt>
                <dd>{metric.prefix}{metric.value.toLocaleString('en-US')}{metric.suffix}</dd>
              </div>
            ))}
          </dl>
          {salon ? (
            <p className={styles.note}>Requests include bookings later cancelled. Glitz replaced a $120 monthly loyalty subscription. The annual figure covers that fee alone.</p>
          ) : (
            <ProductScreen screen={screens.marketing} />
          )}
        </div>
        <div className={styles.focus}>
          {salon ? <ProductScreen screen={screens.card} comparison={screens.before} priority /> : <ProductScreen screen={screens.client} priority />}
        </div>
      </header>
      {!salon && (
        <section className={styles.pipeline} aria-labelledby="current-pipeline">
          <h2 id="current-pipeline">Over $150,000 in pipeline value across 21 active deals</h2>
          <p>Rise Up’s December 16, 2026 snapshot covers all sources. It shows potential work at each stage, including new inquiries and jobs already underway. The total is separate from the 90-day organic results.</p>
          <dl className={styles.stages}>
            {PIPELINE_STAGES.map(({label, count}) => <div key={label}><dt>{label}</dt><dd>{count}</dd></div>)}
          </dl>
        </section>
      )}
      <section className={styles.walk} aria-labelledby="product-walkthrough">
        <h2 id="product-walkthrough">{salon ? 'From finding the salon to earning a reward' : 'From Google Search to the job site'}</h2>
        <p>{salon ? 'Follow one manicure request from the booking queue to the client’s digital card.' : 'Follow Juniper House from Active Jobs on the sales board to a material delivery on the crew’s checklist.'} The screens use actual aggregate counts with fictional customer and job details.</p>
        {salon ? (
          <div className={styles.pair}><ProductScreen screen={screens.bookings} /><ProductScreen screen={screens.clients} /></div>
        ) : (
          <div className={styles.crew}>
            <div><ProductScreen screen={screens.pipeline} /><div className={styles.job}><ProductScreen screen={screens.job} /></div></div>
            <ProductScreen screen={screens.field} />
          </div>
        )}
      </section>
      <section className={styles.walk} aria-labelledby="project-fit">
        <h2 id="project-fit">{salon ? 'When a custom booking system makes sense' : 'Where to start with a contractor CRM'}</h2>
        {salon ? <>
          <p>If you only need a calendar and reminders, an existing scheduling service may already cover the work. The case for a custom build gets stronger when the same client has to explain a request twice, staff retype details across tools or the desk has to remember which appointments qualify for a reward.</p>
          <p>Start by following one ordinary appointment and one exception. For a manicure, the stylist needs the service, the requested time and any design notes. A bridal party may need a headcount, an agreement in a preferred language and a deposit. Those differences determine which parts of the booking process you can automate and which decisions need a person.</p>
          <p>For customers to reach the booking form from Google, each service needs a page that Google can find. See how a <Link className="pv-inline-link" href="/services/nextjs-seo-audit">Next.js SEO audit</Link> checks for blocked pages and competing URLs.</p>
          <p>For a first estimate, bring your service menu, the rules for rescheduling and a list of the subscriptions you would keep or replace. Include an example of how you handle a cancelled visit. We can map where a request should enter the calendar, what the client should see and when the desk should issue a reward.</p>
        </> : <>
          <p>Pick a recent estimate that stalled. Who received the inquiry, who owned the next call and where did the inspection photos end up? The answers tell us whether to start with lead assignment, estimating or the handoff to the field.</p>
          <p>For a similar handoff outside roofing, see the <Link className="pv-inline-link" href="/services/custom-software-development#custom-crm">first three steps of a custom CRM build</Link>.</p>
          <p>For a first scope, share an anonymized estimate and the checklist your crew uses today. We can trace which details should carry over after signing and which pricing information should stay with the office. That gives you a practical first release even if accounting and scheduling stay in your existing tools.</p>
        </>}
        <Link href={contactHref} data-offer={result.offer} data-placement="case-walkthrough" className="pv-inline-link">{result.action} →</Link>
      </section>
    </div>
  );
}
