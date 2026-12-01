export function isSafeHref(href) {
  if (typeof href !== 'string') return false;
  const trimmed = href.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  if (trimmed.startsWith('#')) return true;
  if (trimmed.startsWith('https://')) return true;
  return false;
}

function parseLinkTokens(input) {
  const tokens = [];
  const linkPattern = /\[([^\]]+)\]\(((?:[^()]+|\([^()]*\))+)\)/g;
  let lastIndex = 0;
  let match;

  while ((match = linkPattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', text: input.slice(lastIndex, match.index) });
    }
    const label = match[1];
    const href = match[2].trim();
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
    lastIndex = linkPattern.lastIndex;
  }

  if (lastIndex < input.length) {
    tokens.push({ type: 'text', text: input.slice(lastIndex) });
  }
  return tokens;
}

/**
 * Parses `[text](href)` links and `**bold**` spans (including links nested inside `**bold**`) into safe tokens.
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
      const boldRaw = match[4];
      const children = parseLinkTokens(boldRaw);
      const hasLink = children.some((c) => c.type === 'link' || (c.type === 'text' && c.text !== boldRaw));
      if (hasLink) {
        tokens.push({
          type: 'bold',
          text: children.map((c) => c.text).join(''),
          children,
        });
      } else {
        tokens.push({ type: 'bold', text: boldRaw });
      }
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < input.length) {
    tokens.push({ type: 'text', text: input.slice(lastIndex) });
  }

  return tokens;
}
