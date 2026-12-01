import Section from '../shared/Section';
import Reveal from '../shared/Reveal';
import { PROCESS_STEPS } from '../../content/process';

export default function ProcessSection({ steps = PROCESS_STEPS }) {
  const safeSteps = Array.isArray(steps) && steps.length > 0 ? steps : PROCESS_STEPS;

  return (
    <Section
      id="process"
      rhythm="standard"
      heading="How custom software development and AI automation ship"
      intro="You approve written milestones up front, test weekly staging links, and take 100% source ownership at launch."
    >
      <Reveal className="pv-surface-box pv-stack-md">
        <ol className="pv-check-list pv-list-md">
          {safeSteps.map((step, idx) => (
            <li key={step.id}>
              <strong className="pv-text-link">
                0{idx + 1}. {step.title}:
              </strong>{' '}
              {step.outcome} Key deliverables include {step.deliverables.join(', ').toLowerCase()}.
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
