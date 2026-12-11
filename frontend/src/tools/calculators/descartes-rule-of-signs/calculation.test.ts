/**
 * Descartes' Rule of Signs fixtures.
 * Run: npx tsx src/tools/calculators/descartes-rule-of-signs/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  analyzeDescartes,
  countSignChanges,
  negatePolynomial,
  possibleRootCounts,
  zeroMultiplicity,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateDescartesRuleOfSigns } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.deepEqual(possibleRootCounts(3), [3, 1]);
assert.deepEqual(possibleRootCounts(2), [2, 0]);
assert.deepEqual(possibleRootCounts(0), [0]);
assert.deepEqual(possibleRootCounts(1), [1]);

{
  // x³ − 6x² + 11x − 6 → [-6, 11, -6, 1]
  const c = [-6, 11, -6, 1];
  assert.equal(countSignChanges(c), 3);
  const neg = negatePolynomial(c);
  assert.deepEqual(neg, [-6, -11, -6, -1]);
  assert.equal(countSignChanges(neg), 0);
  const r = analyzeDescartes(c);
  assert.equal(r.positiveSignChanges, 3);
  assert.deepEqual([...r.possiblePositive], [3, 1]);
  assert.equal(r.negativeSignChanges, 0);
  assert.deepEqual([...r.possibleNegative], [0]);
}

{
  // x³ + 2x² − 5x − 6 → [-6, -5, 2, 1]
  const c = [-6, -5, 2, 1];
  const r = analyzeDescartes(c);
  assert.equal(r.positiveSignChanges, 1);
  assert.deepEqual([...r.possiblePositive], [1]);
  assert.equal(r.negativeSignChanges, 2);
  assert.deepEqual([...r.possibleNegative], [2, 0]);
}

{
  // x³ − x² + x + 1 → [1, 1, -1, 1]
  const c = [1, 1, -1, 1];
  const r = analyzeDescartes(c);
  assert.equal(r.positiveSignChanges, 2);
  assert.deepEqual([...r.possiblePositive], [2, 0]);
  assert.equal(r.negativeSignChanges, 1);
  assert.deepEqual([...r.possibleNegative], [1]);
}

{
  // x⁴ − 5x² + 4 → [4, 0, -5, 0, 1]
  const c = [4, 0, -5, 0, 1];
  const r = analyzeDescartes(c);
  assert.equal(r.positiveSignChanges, 2);
  assert.deepEqual([...r.possiblePositive], [2, 0]);
  assert.equal(r.negativeSignChanges, 2);
  assert.deepEqual([...r.possibleNegative], [2, 0]);
}

{
  // x² + 1 → [1, 0, 1]
  const r = analyzeDescartes([1, 0, 1]);
  assert.equal(r.positiveSignChanges, 0);
  assert.equal(r.negativeSignChanges, 0);
  assert.equal(r.minNonReal, 2);
}

{
  // x³ + 2x² → [0, 0, 2, 1]
  const c = [0, 0, 2, 1];
  assert.equal(zeroMultiplicity(c), 2);
  const r = analyzeDescartes(c);
  assert.equal(r.zeroMultiplicity, 2);
  assert.equal(r.positiveSignChanges, 0);
  assert.equal(r.negativeSignChanges, 1);
  assert.deepEqual([...r.possibleNegative], [1]);
}

{
  const e = evaluateDescartesRuleOfSigns(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.positiveSignChanges, 3);
}

{
  const e = evaluateDescartesRuleOfSigns({
    degree: 3,
    coeffs: ['1', '1', '1', '0'],
  });
  assert.equal(e.result, null);
  assert.ok(e.errors.leading);
}

{
  const worked = analyzeDescartes([...WORKED_EXAMPLE.inputs.coeffs]);
  assert.equal(worked.degree, WORKED_EXAMPLE.outputs.degree);
  assert.equal(worked.formattedP, WORKED_EXAMPLE.outputs.formattedP);
  assert.equal(worked.formattedNegP, WORKED_EXAMPLE.outputs.formattedNegP);
  assert.equal(worked.positiveSignChanges, WORKED_EXAMPLE.outputs.positiveSignChanges);
  assert.equal(worked.negativeSignChanges, WORKED_EXAMPLE.outputs.negativeSignChanges);
  assert.deepEqual([...worked.possiblePositive], [...WORKED_EXAMPLE.outputs.possiblePositive]);
  assert.deepEqual([...worked.possibleNegative], [...WORKED_EXAMPLE.outputs.possibleNegative]);
  assert.equal(worked.zeroMultiplicity, WORKED_EXAMPLE.outputs.zeroMultiplicity);
  assert.equal(worked.maxReal, WORKED_EXAMPLE.outputs.maxReal);
  assert.equal(worked.minNonReal, WORKED_EXAMPLE.outputs.minNonReal);
  assert.equal(worked.explanation, WORKED_EXAMPLE.outputs.explanation);
}

console.log('descartes-rule-of-signs calculation.test.ts: all assertions passed');
