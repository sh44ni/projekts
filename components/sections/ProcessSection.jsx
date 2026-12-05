import Link from 'next/link';
import Section from '../shared/Section';
import { PROCESS_STEPS } from '../../content/process';

const PROCESS_PLATES = [
  {
    src: '/probo/scenes/process-discover.webp',
    alt: 'Discovery session mapping business workflows, goals, and existing software',
  },
  {
    src: '/probo/scenes/process-strategize.webp',
    alt: 'Written fixed scope architecture, screen flow, and milestone schedule',
  },
  {
    src: '/probo/scenes/process-create.webp',
    alt: 'Weekly interactive previews on staging while building software and local search pages',
  },
  {
    src: '/probo/scenes/process-launch.webp',
    alt: 'Clean launch cutover with 100 percent codebase, accounts, and data ownership transfer',
  },
];

function ensureSentencePeriod(text) {
  const trimmed = String(text || '').trim();
  if (!trimmed) return '';
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

export default function ProcessSection({ steps = PROCESS_STEPS }) {
  const safeSteps = Array.isArray(steps) && steps.length > 0 ? steps : PROCESS_STEPS;

  return (
    <Section
      id="process"
      rhythm="spacious"
      heading="How we work"
      intro="A straightforward process with clear weekly previews, written fixed milestones, and 100% ownership handed to your team at launch."
      headerAside={
        <Link href="/about" prefetch={false} className="pv-section-link">
          <span>Meet our US, Oman &amp; Pakistan team</span>
          <span aria-hidden="true">→</span>
        </Link>
      }
    >
      <ol className="pv-process-track">
        {safeSteps.map((step, idx) => {
          const plate = PROCESS_PLATES[idx] || PROCESS_PLATES[PROCESS_PLATES.length - 1];
          return (
            <li key={step.id} className="pv-process-milestone">
              <div className="pv-process-step-head">
                <span className="pv-process-num">0{idx + 1}</span>
                <span className="pv-process-rail-line" aria-hidden="true" />
              </div>
              {plate ? (
                <div className="pv-process-media">
                  <img
                    src={plate.src}
                    alt={plate.alt}
                    width={320}
                    height={240}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ) : null}
              <h3 className="pv-process-title">{step.title}</h3>
              <p className="pv-process-outcome">{ensureSentencePeriod(step.outcome)}</p>
              {Array.isArray(step.deliverables) && step.deliverables.length > 0 ? (
                <ul className="pv-process-list">
                  {step.deliverables.map((item) => (
                    <li key={item}>{ensureSentencePeriod(item)}</li>
                  ))}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
