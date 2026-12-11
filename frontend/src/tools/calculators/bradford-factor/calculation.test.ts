import assert from 'node:assert/strict';
import {
  buildBradfordFactorResult,
  calculateBradfordFactor,
  formatResultSummary,
} from './calculation';

assert.equal(calculateBradfordFactor(4, 12), 192);
assert.equal(calculateBradfordFactor(0, 12), 0);
assert.equal(calculateBradfordFactor(4, 0), 0);
assert.ok(Number.isNaN(calculateBradfordFactor(-1, 5)));

const result = buildBradfordFactorResult({ spells: 4, daysAbsent: 12 });
assert.equal(result?.factorDisplay, '192');
assert.ok(result);
assert.match(
  formatResultSummary('Bradford Factor Calculator', result, 'https://example.com/tools/bradford-factor'),
  /^Bradford Factor Calculator \| Omega Calculators\n# of times absent \(S\): 4\nDays absent \(D\): 12\nBradford factor \(B\): 192\n/,
);

import { WORKED_EXAMPLE } from './worked-example';

// WORKED_EXAMPLE lock
{
  const r = buildBradfordFactorResult({ ...WORKED_EXAMPLE.inputs });
  assert.ok(r);
  assert.equal(r.bradfordFactor, WORKED_EXAMPLE.outputs.bradfordFactor);
  assert.equal(r.factorDisplay, WORKED_EXAMPLE.outputs.factorDisplay);
}

console.log('bradford-factor calculation.test.ts: ok');
