import assert from 'node:assert/strict';
import {
  filterStyles,
  generateAllStyles,
  transformText,
} from './calculation';
import { createEmptyInput, STYLE_META } from './types';
import { evaluateBoldText } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(STYLE_META.length, 15);

// Bold Serif Hello World 123
assert.equal(
  transformText('Hello World 123', 'bold-serif'),
  '𝐇𝐞𝐥𝐥𝐨 𝐖𝐨𝐫𝐥𝐝 𝟏𝟐𝟑'
);

// Bold Sans
assert.equal(
  transformText('Hello World 123', 'bold-sans'),
  '𝗛𝗲𝗹𝗹𝗼 𝗪𝗼𝗿𝗹𝗱 𝟭𝟮𝟯'
);

// Italic — h is special ℏ path for lowercase h in "Hello" → 𝐻𝑒𝑙𝑙𝑜
assert.equal(transformText('Hello', 'italic-serif'), '𝐻𝑒𝑙𝑙𝑜');
assert.equal(transformText('h', 'italic-serif'), 'ℎ');

// Bold italic serif
assert.equal(transformText('Hello', 'bold-italic-serif'), '𝑯𝒆𝒍𝒍𝒐');

// Monospace with digits
assert.equal(
  transformText('Hello World 123', 'monospace'),
  '𝙷𝚎𝚕𝚕𝚘 𝚆𝚘𝚛𝚕𝚍 𝟷𝟸𝟹'
);

// Spaces / punctuation preserved
assert.equal(transformText('A! B?', 'bold-serif'), '𝐀! 𝐁?');

// Emoji preserved
assert.equal(transformText('Hi 😀', 'bold-serif'), '𝐇𝐢 😀');

// Multiline preserved
assert.equal(transformText('Ab\nCd', 'bold-sans'), '𝗔𝗯\n𝗖𝗱');

// Unsupported stays
assert.equal(transformText('你好', 'bold-serif'), '你好');

// Script exception letters
assert.equal(transformText('B', 'script'), 'ℬ');
assert.equal(transformText('e', 'script'), 'ℯ');

// Fraktur / double-struck exceptions
assert.equal(transformText('C', 'fraktur'), 'ℭ');
assert.equal(transformText('R', 'double-struck'), 'ℝ');
assert.equal(transformText('0', 'double-struck'), '𝟘');

// Circled / squared / negative
assert.equal(transformText('A', 'circled'), 'Ⓐ');
assert.equal(transformText('a', 'circled'), 'ⓐ');
assert.equal(transformText('1', 'circled'), '①');
assert.equal(transformText('A', 'squared'), '🄰');
assert.equal(transformText('A', 'circled-negative'), '🅐');
assert.equal(transformText('a', 'squared'), 'a'); // lowercase unsupported

// All styles generate
{
  const rows = generateAllStyles('Test');
  assert.equal(rows.length, 15);
  assert.ok(rows.every((r) => r.value.length > 0));
}

// Filter
{
  const rows = generateAllStyles('Hi');
  const bold = filterStyles(rows, {
    search: 'bold',
    filter: 'all',
    favoritesOnly: false,
    favoriteIds: [],
  });
  assert.ok(bold.length >= 4);
  const italicOnly = filterStyles(rows, {
    search: '',
    filter: 'italic',
    favoritesOnly: false,
    favoriteIds: [],
  });
  assert.ok(italicOnly.every((r) => r.category === 'italic'));
}

// Evaluate sample
{
  const { result, errors } = evaluateBoldText({
    ...createEmptyInput(),
    text: 'Hello World 123',
  });
  assert.equal(errors.text, undefined);
  assert.ok(result);
  assert.equal(result!.rows.length, 15);
  assert.equal(
    result!.rows.find((r) => r.id === 'bold-serif')?.value,
    '𝐇𝐞𝐥𝐥𝐨 𝐖𝐨𝐫𝐥𝐝 𝟏𝟐𝟑'
  );
}

// Empty default shows no rows (empty-state)
{
  const { result, errors } = evaluateBoldText(createEmptyInput());
  assert.equal(errors.text, undefined);
  assert.ok(result);
  assert.equal(result!.codePointCount, 0);
  assert.equal(result!.rows.length, 0);
}

// Over limit
{
  const input = createEmptyInput();
  input.text = 'a'.repeat(10_001);
  const { errors, result } = evaluateBoldText(input);
  assert.ok(errors.text);
  assert.equal(result?.truncatedRejected, true);
}

{
  const worked = transformText(
    WORKED_EXAMPLE.inputs.text,
    WORKED_EXAMPLE.inputs.styleId,
  );
  assert.equal(worked, WORKED_EXAMPLE.outputs.boldSerif);
}

console.log('bold-text calculation.test.ts: ok');
