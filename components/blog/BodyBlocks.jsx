import Link from 'next/link';
import InlineText from '../../lib/inline-text';

export function getGuideH2Text(block) {
  return block?.id === 'primary-reference-notes' ? 'Sources' : block?.text;
}

export function renderBodyBlock(block, index) {
  if (typeof block === 'string') {
    return (
      <p
        key={index}
        className="pv-prose-p"
        style={index === 0 ? { color: 'var(--text)', fontSize: '1.06rem' } : undefined}
      >
        <InlineText text={block} />
      </p>
    );
  }

  if (!block || typeof block !== 'object') return null;

  switch (block.type) {
    case 'h2':
      return (
        <h2 key={index} id={block.id} className="pv-prose-h2">
          {getGuideH2Text(block)}
        </h2>
      );
    case 'h3':
      return (
        <h3 key={index} id={block.id} className="pv-prose-h3">
          {block.text}
        </h3>
      );
    case 'p':
      return (
        <p
          key={index}
          className="pv-prose-p"
          style={index === 0 ? { color: 'var(--text)', fontSize: '1.06rem' } : undefined}
        >
          <InlineText text={block.text} />
        </p>
      );
    case 'ul':
      return (
        <ul key={index} className="pv-check-list" style={{ fontSize: '0.98rem' }}>
          {(block.items || []).map((item, i) => (
            <li key={i}>
              <InlineText text={item} />
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol key={index} className="pv-prose-ol">
          {(block.items || []).map((item, i) => (
            <li key={i}>
              <InlineText text={item} />
            </li>
          ))}
        </ol>
      );
    case 'table':
      return (
        <div key={index} className="pv-prose-table-wrap">
          <table className="pv-comparison-table">
            {block.caption ? <caption>{block.caption}</caption> : null}
            <thead>
              <tr>
                {(block.columns || []).map((col) => (
                  <th key={col}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(block.rows || []).map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx}>
                      <InlineText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'code':
      return (
        <figure key={index} style={{ margin: 0, display: 'grid', gap: '6px' }}>
          <pre className="pv-prose-code">
            <code>{block.code}</code>
          </pre>
          {block.caption ? (
            <figcaption style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
              {block.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    case 'callout':
      return (
        <aside key={index} className="pv-prose-callout">
          {block.title ? (
            <strong style={{ color: 'var(--text)', fontSize: '0.96rem' }}>{block.title}</strong>
          ) : null}
          <p className="pv-prose-p" style={{ fontSize: '0.94rem' }}>
            <InlineText text={block.text} />
          </p>
        </aside>
      );
    case 'image':
      return (
        <figure key={index} className="pv-prose-figure">
          <img
            src={block.src}
            alt={block.alt}
            width={block.width || 1280}
            height={block.height || 800}
            loading="lazy"
            decoding="async"
          />
          {block.caption ? <figcaption>{block.caption}</figcaption> : null}
        </figure>
      );
    case 'faq':
      return (
        <div key={index} className="pv-faq-grid">
          {(block.items || []).map((faq, fIdx) => (
            <details key={faq.question} className="pv-faq-card pv-faq-details" open={fIdx === 0}>
              <summary>
                <span>{faq.question}</span>
                <span className="pv-faq-plus" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="pv-faq-details-body">
                <div className="pv-faq-details-inner">
                  <p>
                    <InlineText text={faq.answer} />
                  </p>
                </div>
              </div>
            </details>
          ))}
        </div>
      );
    case 'cta':
      return (
        <div key={index} className="pv-surface-box" style={{ display: 'grid', gap: '10px' }}>
          <strong style={{ fontSize: '1.08rem', color: 'var(--text)' }}>{block.title}</strong>
          <p className="pv-prose-p" style={{ fontSize: '0.94rem' }}>
            <InlineText text={block.text} />
          </p>
          <div>
            <Link className="btn-primary" href={block.href || '/contact'}>
              {block.ctaLabel || 'Start a project'}
            </Link>
          </div>
        </div>
      );
    default:
      return null;
  }
}

export default function BodyBlocks({ blocks = [] }) {
  if (!Array.isArray(blocks) || blocks.length === 0) return null;
  return blocks.map((block, index) => renderBodyBlock(block, index));
}
