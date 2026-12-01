export function isSafeHref(href) {
  if (typeof href !== 'string') return false;
  const trimmed = href.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  if (trimmed.startsWith('#')) return true;
  if (trimmed.startsWith('https://')) return true;
  return false;
}

/**
 * Parses `[text](href)` links and `**bold**` spans into safe tokens.
 * Unsafe link schemes (such as `javascript:`) fall back to plain text.
 */
export function parseInlineTokens(input) {
  if (typeof input !== 'string' || !input) {
    return input ? [{ type: 'text', text: String(input) }] : [];
  }

  const tokens = [];
  const pattern = /(\[([^\]]+)\]\(((?:[^()]+|\([^()]*\))+)\)|\*\*([^*]+)\*\*)/g;
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', text: input.slice(lastIndex, match.index) });
    }

    if (match[2] !== undefined && match[3] !== undefined) {
      const label = match[2];
      const href = match[3].trim();
      if (isSafeHref(href)) {
        tokens.push({
          type: 'link',
          text: label,
          href,
          external: href.startsWith('https://'),
        });
      } else {
        tokens.push({ type: 'text', text: label });
      }
    } else if (match[4] !== undefined) {
      tokens.push({ type: 'bold', text: match[4] });
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < input.length) {
    tokens.push({ type: 'text', text: input.slice(lastIndex) });
  }

  return tokens;
}
