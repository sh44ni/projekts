import Container from './Container';
import Reveal from './Reveal';

export default function Section({
  id,
  headingId,
  heading,
  intro,
  headerAside,
  rhythm = 'spacious',
  className = '',
  children,
  ...rest
}) {
  const computedHeadingId = heading ? headingId || (id ? `${id}-heading` : undefined) : undefined;

  return (
    <section
      id={id}
      aria-labelledby={computedHeadingId}
      className={`pv-section pv-section--${rhythm}${className ? ` ${className}` : ''}`}
      {...rest}
    >
      <Container>
        {heading ? (
          <Reveal className="pv-section-header">
            <div className="pv-section-header-text">
              <h2 id={computedHeadingId} className="pv-h2">
                {heading}
              </h2>
              {intro ? <p className="pv-section-intro">{intro}</p> : null}
            </div>
            {headerAside ? <div className="pv-section-header-aside">{headerAside}</div> : null}
          </Reveal>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
