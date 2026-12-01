import './ProcessSection.css';
import Section from '../shared/Section';
import ProcessWorkbench from './ProcessWorkbench';
import { PROCESS_STEPS } from '../../content/process';

export default function ProcessSection({ steps = PROCESS_STEPS }) {
  const safeSteps = (Array.isArray(steps) && steps.length > 0 ? steps : PROCESS_STEPS).map(
    ({ id, title, outcome, deliverables }) => ({
      id,
      title,
      outcome,
      deliverables,
    })
  );

  return (
    <Section
      id="process"
      rhythm="standard"
      heading="How custom software, AI & growth engagements ship."
      intro="Five structured stages with senior ownership, tangible weekly deliverables, and clear sign-off gates."
    >
      <ProcessWorkbench steps={safeSteps} />
    </Section>
  );
}
