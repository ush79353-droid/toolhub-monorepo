import assert from 'node:assert/strict';
import {
  filterStyles,
  generateAllStyles,
  transformText,
} from './calculation';
import { createEmptyInput, STYLE_META } from './types';
import { evaluateCursiveFont } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(STYLE_META.length, 20);

// Bold Script Hello
assert.equal(transformText('Hello', 'bold-script'), '𝓗𝓮𝓵𝓵𝓸');

// Script Hello — H/e/o exceptions
assert.equal(transformText('Hello', 'script'), 'ℋℯ𝓁𝓁ℴ');

// Italic serif h exception
assert.equal(transformText('h', 'italic-serif'), 'ℎ');
assert.equal(transformText('Hello', 'italic-serif'), '𝐻𝑒𝑙𝑙𝑜');

// Bold italic
assert.equal(transformText('Hello', 'bold-italic-serif'), '𝑯𝒆𝒍𝒍𝒐');

// Sans italic / bold italic
assert.ok(transformText('Ab', 'italic-sans').length > 0);
assert.ok(transformText('Ab', 'bold-italic-sans').length > 0);

// Bold / sans / mono / fraktur / double-struck
assert.equal(transformText('A', 'bold-serif'), '𝐀');
assert.equal(transformText('A', 'sans'), '𝖠');
assert.equal(transformText('A', 'bold-sans'), '𝗔');
assert.equal(transformText('A', 'monospace'), '𝙰');
assert.equal(transformText('C', 'fraktur'), 'ℭ');
assert.equal(transformText('R', 'double-struck'), 'ℝ');

// Fullwidth
assert.equal(transformText('AB', 'fullwidth'), 'ＡＢ');
assert.equal(transformText('!', 'fullwidth'), '！');

// Circled / parenthesized
assert.equal(transformText('A', 'circled'), 'Ⓐ');
assert.equal(transformText('a', 'parenthesized'), '⒜');
assert.equal(transformText('A', 'parenthesized'), '⒜');

// Small caps / superscript (partial)
assert.equal(transformText('a', 'small-caps'), 'ᴀ');
assert.equal(transformText('q', 'small-caps'), 'q'); // unsupported
assert.equal(transformText('2', 'superscript'), '²');
assert.equal(transformText('q', 'superscript'), 'q');

// Underline / strikethrough combining
assert.equal(transformText('A', 'underline'), 'A\u0332');
assert.equal(transformText('A', 'strikethrough'), 'A\u0336');
assert.equal(transformText('A\nB', 'underline'), 'A\u0332\nB\u0332');

// Preserve spaces, punctuation, emoji, CJK
assert.equal(transformText('A! B?', 'script'), '𝒜! ℬ?');
assert.equal(transformText('Hi 😀', 'bold-script'), '𝓗𝓲 😀');
assert.equal(transformText('你好', 'script'), '你好');
assert.equal(transformText('Ab\nCd', 'bold-script'), '𝓐𝓫\n𝓒𝓭');

// Numbers in styles that support them
assert.equal(transformText('1', 'bold-serif'), '𝟏');
assert.equal(transformText('1', 'script'), '1'); // script has no digits

// All 20 styles
{
  const rows = generateAllStyles('Test');
  assert.equal(rows.length, 20);
  assert.ok(rows.every((r) => r.value.length > 0));
}

// Filter cursive
{
  const rows = generateAllStyles('Hi');
  const cursive = filterStyles(rows, {
    search: '',
    filter: 'cursive',
    favoriteIds: [],
  });
  assert.ok(cursive.every((r) => r.category === 'cursive'));
  assert.equal(cursive.length, 2);
  const search = filterStyles(rows, {
    search: 'script',
    filter: 'all',
    favoriteIds: [],
  });
  assert.ok(search.length >= 2);
}

// Empty → sample
{
  const { result, errors } = evaluateCursiveFont(createEmptyInput());
  assert.equal(errors.text, undefined);
  assert.ok(result);
  assert.equal(result!.isSample, true);
  assert.equal(result!.rows.length, 20);
  assert.equal(
    result!.rows.find((r) => r.id === 'bold-script')?.value,
    transformText('Hello Omega Calculators', 'bold-script')
  );
}

// User text
{
  const { result } = evaluateCursiveFont({
    ...createEmptyInput(),
    text: 'Hello',
  });
  assert.equal(result!.isSample, false);
  assert.equal(
    result!.rows.find((r) => r.id === 'script')?.value,
    'ℋℯ𝓁𝓁ℴ'
  );
}

// Over limit
{
  const input = createEmptyInput();
  input.text = 'a'.repeat(5_001);
  const { errors, result } = evaluateCursiveFont(input);
  assert.ok(errors.text);
  assert.equal(result?.truncatedRejected, true);
}

assert.equal(
  transformText(WORKED_EXAMPLE.inputs.text, WORKED_EXAMPLE.inputs.styleId),
  WORKED_EXAMPLE.outputs.value,
);

console.log('cursive-font calculation.test.ts: ok');
