import assert from 'node:assert/strict';
import test from 'node:test';
import { separateVerifiedFormula } from './verified-formula';

test('lifts a loan formula out of Verified method', () => {
  const split = separateVerifiedFormula(
    [
      '## Verified method',
      '',
      'The loan payment calculations use the following formulas:',
      '',
      '- **Monthly Payment (Amortizing Loans):** ( M = P \\frac{r(1 + r)^n}{(1 + r)^n - 1} )',
      '',
      'where: ( M ) = total monthly payment',
      '',
      '## How to use the tool',
      '',
      'Enter the amount.',
    ].join('\n')
  );
  assert.equal(split.formula, 'M = P \\frac{r(1 + r)^n}{(1 + r)^n - 1}');
  assert.match(split.note, /total monthly payment/);
  assert.doesNotMatch(split.markdown, /\\frac/);
  assert.match(split.markdown, /How to use the tool/);
});

test('keeps an editor-supplied formula', () => {
  const split = separateVerifiedFormula('## Verified method\n\nPlain factor.\n\n## How to use\n\nEnter feet.', '1 ft = 0.3048 m', '');
  assert.equal(split.formula, '1 ft = 0.3048 m');
  assert.match(split.markdown, /Plain factor/);
});
