import assert from 'node:assert/strict';
import { parseInlineTokens, isSafeHref } from '../lib/inline-tokens.js';

// Internal and https links
assert.equal(isSafeHref('/services/web-application-development'), true);
assert.equal(isSafeHref('#pricing'), true);
assert.equal(isSafeHref('https://projektsvision.com/pricing'), true);
assert.equal(isSafeHref('//evil.example.com'), false);
assert.equal(isSafeHref('javascript:alert(1)'), false);
assert.equal(isSafeHref('data:text/html,hi'), false);

// Link + bold parsing
const tokens = parseInlineTokens(
  'Read our [pricing policy](/pricing) or **fixed scope** and [ext](https://example.com).'
);
assert.deepEqual(tokens, [
  { type: 'text', text: 'Read our ' },
  { type: 'link', text: 'pricing policy', href: '/pricing', external: false },
  { type: 'text', text: ' or ' },
  { type: 'bold', text: 'fixed scope' },
  { type: 'text', text: ' and ' },
  { type: 'link', text: 'ext', href: 'https://example.com', external: true },
  { type: 'text', text: '.' },
]);

// Link nested inside bold
const nestedBoldLink = parseInlineTokens(
  '**See [Rise Up](/case-studies/rise-up-construction) details**'
);
assert.deepEqual(nestedBoldLink, [
  {
    type: 'bold',
    text: 'See Rise Up details',
    children: [
      { type: 'text', text: 'See ' },
      {
        type: 'link',
        text: 'Rise Up',
        href: '/case-studies/rise-up-construction',
        external: false,
      },
      { type: 'text', text: ' details' },
    ],
  },
]);

// Unsafe scheme falls back to plain text
const unsafe = parseInlineTokens('Click [here](javascript:alert(1)) now.');
assert.deepEqual(unsafe, [
  { type: 'text', text: 'Click ' },
  { type: 'text', text: 'here' },
  { type: 'text', text: ' now.' },
]);

// Inline code parsing (top-level, nested inside bold, empty & unclosed backticks)
const codeTokens = parseInlineTokens('Run `npm test` and check **the `robots.txt` file** now.');
assert.deepEqual(codeTokens, [
  { type: 'text', text: 'Run ' },
  { type: 'code', text: 'npm test' },
  { type: 'text', text: ' and check ' },
  {
    type: 'bold',
    text: 'the robots.txt file',
    children: [
      { type: 'text', text: 'the ' },
      { type: 'code', text: 'robots.txt' },
      { type: 'text', text: ' file' },
    ],
  },
  { type: 'text', text: ' now.' },
]);

assert.deepEqual(parseInlineTokens('Empty `` ticks and unclosed `code stay plain.'), [
  { type: 'text', text: 'Empty ' },
  { type: 'text', text: '``' },
  { type: 'text', text: ' ticks and unclosed `code stay plain.' },
]);

// Plain text unchanged
const plain = parseInlineTokens('No markup here at all.');
assert.deepEqual(plain, [{ type: 'text', text: 'No markup here at all.' }]);

console.log('Inline text parser checks passed');
