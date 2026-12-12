/**
 * Perfect Square Trinomial fixtures.
 * Run: npx tsx src/tools/calculators/perfect-square-trinomial/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  analyzePerfectSquare,
  calculateDiscriminant,
  formatBinomialSquare,
  formatTrinomial,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluatePerfectSquareTrinomial } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(formatTrinomial(1, 4, 4), 'x² + 4x + 4');
assert.equal(formatTrinomial(1, -6, 9), 'x² − 6x + 9');
assert.equal(formatTrinomial(4, 12, 9), '4x² + 12x + 9');
assert.equal(formatBinomialSquare(1, 2), '(x + 2)²');
assert.equal(formatBinomialSquare(1, -3), '(x − 3)²');
assert.equal(formatBinomialSquare(2, 3), '(2x + 3)²');
assert.equal(formatBinomialSquare(2, 0), '(2x)²');

{
  const r = analyzePerfectSquare(1, 4, 4);
  assert.equal(r.isPerfect, true);
  assert.equal(r.factored, '(x + 2)²');
  assert.equal(r.discriminant, 0);
}

{
  const r = analyzePerfectSquare(1, -6, 9);
  assert.equal(r.isPerfect, true);
  assert.equal(r.factored, '(x − 3)²');
}

{
  const r = analyzePerfectSquare(4, 12, 9);
  assert.equal(r.isPerfect, true);
  assert.equal(r.factored, '(2x + 3)²');
}

{
  const r = analyzePerfectSquare(9, -24, 16);
  assert.equal(r.isPerfect, true);
  assert.equal(r.factored, '(3x − 4)²');
}

{
  const r = analyzePerfectSquare(1, 2, 2);
  assert.equal(r.isPerfect, false);
  assert.equal(r.status, 'not-perfect');
  assert.equal(calculateDiscriminant(1, 2, 2), -4);
}

{
  const r = analyzePerfectSquare(1, 0, -4);
  assert.equal(r.isPerfect, false);
  assert.equal(r.status, 'not-perfect');
}

{
  const r = analyzePerfectSquare(-1, 4, -4);
  assert.equal(r.isPerfect, false);
  assert.equal(r.status, 'negative-leading');
}

{
  const r = analyzePerfectSquare(0, 4, 4);
  assert.equal(r.isPerfect, false);
  assert.equal(r.status, 'not-quadratic');
}

{
  const r = analyzePerfectSquare(4, 0, 0);
  assert.equal(r.isPerfect, true);
  assert.equal(r.factored, '(2x)²');
}

{
  const e = evaluatePerfectSquareTrinomial(createDefaultInput());
  assert.equal(e.result, null);
  assert.equal(e.incomplete, true);
}

{
  const e = evaluatePerfectSquareTrinomial({ a: '1', b: '4', c: '4' });
  assert.ok(e.result);
  assert.equal(e.result!.factored, '(x + 2)²');
}

{
  const e = evaluatePerfectSquareTrinomial({ a: 'abc', b: '1', c: '1' });
  assert.equal(e.result, null);
  assert.ok(e.errors.a);
}

{
  const example = analyzePerfectSquare(
    WORKED_EXAMPLE.inputs.a,
    WORKED_EXAMPLE.inputs.b,
    WORKED_EXAMPLE.inputs.c,
  );
  assert.equal(example.isPerfect, WORKED_EXAMPLE.outputs.isPerfect);
  assert.equal(example.discriminant, WORKED_EXAMPLE.outputs.discriminant);
  assert.equal(example.polynomial, WORKED_EXAMPLE.outputs.polynomial);
  assert.equal(example.factored, WORKED_EXAMPLE.outputs.factored);
  assert.equal(example.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
}

console.log('perfect-square-trinomial calculation.test.ts: all assertions passed');
