import assert from 'node:assert/strict';
import {
  filterStyles,
  generateAllStyles,
  transformText,
} from './calculation';
import { STYLE_META, createEmptyInput } from './types';
import { evaluateItalicText } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(STYLE_META.length, 6);

assert.equal(transformText('Hello World', 'serif-italic'), '𝐻𝑒𝑙𝑙𝑜 𝑊𝑜𝑟𝑙𝑑');
assert.equal(transformText('h', 'serif-italic'), 'ℎ');
assert.equal(transformText('Hello World', 'serif-bold-italic'), '𝑯𝒆𝒍𝒍𝒐 𝑾𝒐𝒓𝒍𝒅');
assert.equal(
  transformText('Hello World', 'sans-serif-italic'),
  '𝘏𝘦𝘭𝘭𝘰 𝘞𝘰𝘳𝘭𝘥'
);
assert.equal(
  transformText('Hello World', 'sans-serif-bold-italic'),
  '𝙃𝙚𝙡𝙡𝙤 𝙒𝙤𝙧𝙡𝙙'
);
assert.equal(transformText('Hello World', 'script'), 'ℋℯ𝓁𝓁ℴ 𝒲ℴ𝓇𝓁𝒹');
assert.equal(transformText('Hello World', 'bold-script'), '𝓗𝓮𝓵𝓵𝓸 𝓦𝓸𝓻𝓵𝓭');

// Case
assert.equal(transformText('ABC', 'serif-italic'), '𝐴𝐵𝐶');
assert.equal(transformText('xyz', 'serif-italic'), '𝑥𝑦𝑧');

// Preserve
assert.equal(transformText('A! B?', 'serif-italic'), '𝐴! 𝐵?');
assert.equal(transformText('Hi 😀', 'serif-italic'), '𝐻𝑖 😀');
assert.equal(transformText('Ab\nCd', 'serif-italic'), '𝐴𝑏\n𝐶𝑑');
assert.equal(transformText('A\tB', 'serif-italic'), '𝐴\t𝐵');
assert.equal(transformText('Hello 123', 'serif-italic'), '𝐻𝑒𝑙𝑙𝑜 123');
assert.equal(transformText('你好', 'serif-italic'), '你好');
assert.equal(transformText('café', 'serif-italic'), '𝑐𝑎𝑓é');

// Script exceptions
assert.equal(transformText('B', 'script'), 'ℬ');
assert.equal(transformText('e', 'script'), 'ℯ');
assert.equal(transformText('H', 'script'), 'ℋ');
assert.equal(transformText('o', 'script'), 'ℴ');

// Empty / generate all
assert.equal(transformText('', 'serif-italic'), '');
{
  const rows = generateAllStyles('Test');
  assert.equal(rows.length, 6);
  assert.ok(rows.every((r) => r.value.length > 0));
}

// Filter
{
  const rows = generateAllStyles('Hi');
  const filtered = filterStyles(rows, {
    search: 'script',
    favoritesOnly: false,
    favoriteIds: [],
  });
  assert.ok(filtered.every((r) => /script/i.test(r.label)));
}

// Evaluate
{
  const input = createEmptyInput();
  input.text = 'Hello';
  const { result, errors } = evaluateItalicText(input);
  assert.equal(errors.text, undefined);
  assert.ok(result);
  assert.equal(result!.rows.length, 6);
  assert.equal(result!.codePointCount, 5);
}
{
  const input = createEmptyInput();
  input.text = 'x'.repeat(10_001);
  const { result, errors } = evaluateItalicText(input);
  assert.ok(errors.text);
  assert.ok(result?.truncatedRejected);
}

// Consistency
assert.equal(
  transformText('Omega', 'serif-italic'),
  transformText('Omega', 'serif-italic')
);

{
  const worked = transformText(
    WORKED_EXAMPLE.inputs.text,
    WORKED_EXAMPLE.inputs.style,
  );
  assert.equal(worked, WORKED_EXAMPLE.outputs.transformed);
}

console.log('italic-text calculation.test.ts: ok');
