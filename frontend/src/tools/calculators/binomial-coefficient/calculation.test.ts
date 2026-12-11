/**
 * Binomial coefficient fixtures.
 * Run: npx tsx src/tools/calculators/binomial-coefficient/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildBinomialResult,
  calculateBinomialCoefficient,
  formatBigIntGrouped,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateBinomialCoefficient } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(calculateBinomialCoefficient(5, 2), 10n);
assert.equal(calculateBinomialCoefficient(10, 3), 120n);
assert.equal(calculateBinomialCoefficient(6, 2), 15n);
assert.equal(calculateBinomialCoefficient(6, 3), 20n);
assert.equal(calculateBinomialCoefficient(10, 0), 1n);
assert.equal(calculateBinomialCoefficient(10, 10), 1n);
assert.equal(calculateBinomialCoefficient(5, 1), 5n);
assert.equal(calculateBinomialCoefficient(5, 4), 5n);
assert.equal(calculateBinomialCoefficient(5, 6), 0n);
assert.equal(calculateBinomialCoefficient(20, 10), 184756n);
assert.equal(calculateBinomialCoefficient(4, 2), 6n);

// Symmetry
assert.equal(
  calculateBinomialCoefficient(15, 4),
  calculateBinomialCoefficient(15, 11),
);

assert.equal(formatBigIntGrouped(184756n), '184,756');
assert.equal(formatBigIntGrouped(10n), '10');

{
  const e = evaluateBinomialCoefficient(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.value, 10n);
  assert.equal(e.result!.formatted, '10');
}

{
  const e = evaluateBinomialCoefficient({ n: '5.5', k: '2' });
  assert.equal(e.result, null);
  assert.ok(e.errors.n);
}

{
  const e = evaluateBinomialCoefficient({ n: '-1', k: '2' });
  assert.equal(e.result, null);
  assert.ok(e.errors.n);
}

{
  const e = evaluateBinomialCoefficient({ n: '5', k: '6' });
  assert.ok(e.result);
  assert.equal(e.result!.value, 0n);
  assert.equal(e.result!.isZeroConvention, true);
}

{
  const e = evaluateBinomialCoefficient({ n: '100', k: '50' });
  assert.ok(e.result);
  assert.equal(
    e.result!.value,
    100891344545564193334812497256n,
  );
}

{
  const example = buildBinomialResult(WORKED_EXAMPLE.inputs.n, WORKED_EXAMPLE.inputs.k);
  assert.equal(example.value.toString(), WORKED_EXAMPLE.outputs.value);
  assert.equal(example.formatted, WORKED_EXAMPLE.outputs.formatted);
  assert.equal(example.expression, WORKED_EXAMPLE.outputs.expression);
}

console.log('binomial-coefficient calculation.test.ts: all assertions passed');
