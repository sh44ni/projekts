/**
 * Renders verified client testimonials when supplied by the owner.
 * Returns null when no verified quotes are passed.
 */
export default function TestimonialBlock({ testimonials = [], heading = 'Client feedback' }) {
  const items = Array.isArray(testimonials)
    ? testimonials.filter((t) => t && t.text && t.author)
    : [];
  if (items.length === 0) return null;

  return (
    <section className="pv-subpage-band" aria-label={heading}>
      <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
        Verified client quote
      </span>
      <h2 className="pv-subpage-h2">{heading}</h2>
      <div className="pv-two-col-cards">
        {items.map((item, idx) => (
          <blockquote key={`${item.author}-${idx}`} className="pv-surface-box pv-testimonial-card">
            <p className="pv-testimonial-quote">&ldquo;{item.text}&rdquo;</p>
            <footer className="pv-testimonial-meta">
              <strong>{item.author}</strong>
              {item.role ? <span> · {item.role}</span> : null}
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
