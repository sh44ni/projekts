import Link from 'next/link';
import { parseInlineTokens } from './inline-tokens';

export { parseInlineTokens, isSafeHref } from './inline-tokens';

export default function InlineText({ text }) {
  if (typeof text !== 'string' || !text) return null;
  const tokens = parseInlineTokens(text);

  return (
    <>
      {tokens.map((tok, idx) => {
        if (tok.type === 'bold') {
          return <strong key={idx}>{tok.text}</strong>;
        }
        if (tok.type === 'link') {
          if (tok.external) {
            return (
              <a
                key={idx}
                href={tok.href}
                target="_blank"
                rel="noopener"
                className="pv-inline-link"
              >
                {tok.text}
              </a>
            );
          }
          return (
            <Link key={idx} href={tok.href} prefetch={false} className="pv-inline-link">
              {tok.text}
            </Link>
          );
        }
        return <span key={idx}>{tok.text}</span>;
      })}
    </>
  );
}
