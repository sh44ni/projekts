export function isSafeHref(href) {
  if (typeof href !== 'string') return false;
  const trimmed = href.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  if (trimmed.startsWith('#')) return true;
  if (trimmed.startsWith('https://')) return true;
  return false;
}

function parseTextWithCode(input) {
  const tokens = [];
  const codePattern = /`([^`\r\n]*)`/g;
  let lastIndex = 0;
  let match;

  while ((match = codePattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', text: input.slice(lastIndex, match.index) });
    }
    const codeText = match[1];
    if (codeText.length > 0) {
      tokens.push({ type: 'code', text: codeText });
    } else {
      tokens.push({ type: 'text', text: match[0] });
    }
    lastIndex = codePattern.lastIndex;
  }

  if (lastIndex < input.length) {
    tokens.push({ type: 'text', text: input.slice(lastIndex) });
  }
  return tokens;
}

function parseLinkAndCodeTokens(input) {
  const tokens = [];
  const linkPattern = /\[([^\]]+)\]\(((?:[^()]+|\([^()]*\))+)\)/g;
  let lastIndex = 0;
  let match;

  while ((match = linkPattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(...parseTextWithCode(input.slice(lastIndex, match.index)));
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
    tokens.push(...parseTextWithCode(input.slice(lastIndex)));
  }
  return tokens;
}

/**
 * Parses `[text](href)` links, `**bold**` spans (including links/code nested inside `**bold**`),
 * and inline `` `code` `` spans into safe tokens.
 * Unsafe link schemes (such as `javascript:`) fall back to plain text.
 * Empty or unclosed backtick spans remain literal plain text.
 */
export function parseInlineTokens(input) {
  if (typeof input !== 'string' || !input) {
    return input ? [{ type: 'text', text: String(input) }] : [];
  }

  const tokens = [];
  const pattern = /(\[([^\]]+)\]\(((?:[^()]+|\([^()]*\))+)\)|\*\*([^*]+)\*\*|`([^`\r\n]*)`)/g;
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
      const children = parseLinkAndCodeTokens(boldRaw);
      const hasNested = children.some(
        (c) => c.type === 'link' || c.type === 'code' || (c.type === 'text' && c.text !== boldRaw)
      );
      if (hasNested) {
        tokens.push({
          type: 'bold',
          text: children.map((c) => c.text).join(''),
          children,
        });
      } else {
        tokens.push({ type: 'bold', text: boldRaw });
      }
    } else if (match[5] !== undefined) {
      if (match[5].length > 0) {
        tokens.push({ type: 'code', text: match[5] });
      } else {
        tokens.push({ type: 'text', text: match[0] });
      }
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < input.length) {
    tokens.push({ type: 'text', text: input.slice(lastIndex) });
  }

  return tokens;
}
