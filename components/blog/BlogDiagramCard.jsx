/**
 * Architectural schematic panel rendered inside blog articles using existing blueprint classes.
 */
export default function BlogDiagramCard({ diagram }) {
  if (!diagram || !Array.isArray(diagram.steps) || diagram.steps.length === 0) {
    return null;
  }

  return (
    <aside className="pv-work-diagram" aria-label={diagram.title}>
      <div className="pv-work-diagram-chrome">
        <span className="pv-work-diagram-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="pv-work-diagram-title">{diagram.title}</span>
        <span className="pv-work-diagram-status">{diagram.status}</span>
      </div>

      <ol className="pv-work-bp-flow pv-m-0">
        {diagram.steps.map((step) => (
          <li key={step.code + step.title} className="pv-work-bp-step">
            <div className="pv-work-bp-node pv-diagram-node">
              <strong className="pv-diagram-node-title">{step.title}</strong>
              <span className="pv-diagram-node-detail">
                {step.detail}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </aside>
  );
}
