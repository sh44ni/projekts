import Section from '../shared/Section';
import { PROCESS_STEPS } from '../../content/process';

export default function ProcessSection({ steps = PROCESS_STEPS }) {
  const safeSteps = Array.isArray(steps) && steps.length > 0 ? steps : PROCESS_STEPS;

  return (
    <Section
      id="process"
      rhythm="spacious"
      heading="How we work together"
      intro="A straightforward process with clear weekly previews, written fixed milestones, and 100% ownership handed to your team at launch."
    >
      <ol className="pv-process-grid">
        {safeSteps.map((step, idx) => (
          <li key={step.id} className="pv-process-card">
            <span className="pv-process-num">0{idx + 1}</span>
            <h3 className="pv-process-title">{step.title}</h3>
            <p className="pv-process-outcome">{step.outcome}</p>
            {Array.isArray(step.deliverables) && step.deliverables.length > 0 ? (
              <ul className="pv-process-list">
                {step.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ol>
    </Section>
  );
}
