/**
 * Diamond problem fixtures.
 * Run: npx tsx src/tools/calculators/diamond-problem/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  solveOneFactor,
  solveProductSum,
  solveTwoFactors,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateDiamondProblem } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const r = solveTwoFactors(13, 4);
  assert.ok(r.ok);
  if (r.ok) {
    assert.equal(r.result.product, 52);
    assert.equal(r.result.sum, 17);
  }
}

{
  const r = solveOneFactor(5, 'product', 30);
  assert.ok(r.ok);
  if (r.ok) {
    assert.equal(r.result.factorB, 6);
    assert.equal(r.result.sum, 11);
  }
}

{
  const r = solveOneFactor(5, 'sum', 11);
  assert.ok(r.ok);
  if (r.ok) {
    assert.equal(r.result.factorB, 6);
    assert.equal(r.result.product, 30);
  }
}

{
  const r = solveProductSum(12, 7);
  assert.ok(r.ok);
  if (r.ok) {
    assert.ok(
      (r.result.factorA === 3 && r.result.factorB === 4) ||
        (r.result.factorA === 4 && r.result.factorB === 3),
    );
  }
}

{
  const r = solveProductSum(12, -7);
  assert.ok(r.ok);
  if (r.ok) {
    const vals = [r.result.factorA, r.result.factorB].sort((a, b) => a - b);
    assert.equal(vals[0], -4);
    assert.equal(vals[1], -3);
  }
}

{
  const r = solveProductSum(-12, 1);
  assert.ok(r.ok);
  if (r.ok) {
    const vals = [r.result.factorA, r.result.factorB].sort((a, b) => a - b);
    assert.equal(vals[0], -3);
    assert.equal(vals[1], 4);
  }
}

{
  const r = solveProductSum(25, 10);
  assert.ok(r.ok);
  if (r.ok) {
    assert.equal(r.result.factorA, 5);
    assert.equal(r.result.factorB, 5);
    assert.equal(r.result.isRepeated, true);
  }
}

{
  const r = solveProductSum(7.5, 5.5);
  assert.ok(r.ok);
  if (r.ok) {
    const vals = [r.result.factorA, r.result.factorB].sort((a, b) => a - b);
    assert.ok(Math.abs(vals[0]! - 2.5) < 1e-9);
    assert.ok(Math.abs(vals[1]! - 3) < 1e-9);
  }
}

{
  const r = solveProductSum(10, 2);
  assert.ok(r.ok);
  if (r.ok) {
    assert.equal(r.result.noRealSolution, true);
    assert.ok(r.result.discriminant! < 0);
  }
}

{
  const r = solveTwoFactors(0, 5);
  assert.ok(r.ok);
  if (r.ok) {
    assert.equal(r.result.product, 0);
    assert.equal(r.result.sum, 5);
  }
}

{
  const r = solveOneFactor(0, 'product', 30);
  assert.equal(r.ok, false);
}

{
  const e = evaluateDiamondProblem(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.noRealSolution, false);
}

{
  const outcome = solveTwoFactors(
    WORKED_EXAMPLE.inputs.factorA,
    WORKED_EXAMPLE.inputs.factorB,
  );
  assert.ok(outcome.ok);
  if (outcome.ok) {
    const worked = outcome.result;
    assert.equal(worked.mode, WORKED_EXAMPLE.outputs.mode);
    assert.equal(worked.factorA, WORKED_EXAMPLE.outputs.factorA);
    assert.equal(worked.factorB, WORKED_EXAMPLE.outputs.factorB);
    assert.equal(worked.product, WORKED_EXAMPLE.outputs.product);
    assert.equal(worked.sum, WORKED_EXAMPLE.outputs.sum);
    assert.equal(worked.formattedA, WORKED_EXAMPLE.outputs.formattedA);
    assert.equal(worked.formattedB, WORKED_EXAMPLE.outputs.formattedB);
    assert.equal(worked.formattedProduct, WORKED_EXAMPLE.outputs.formattedProduct);
    assert.equal(worked.formattedSum, WORKED_EXAMPLE.outputs.formattedSum);
    assert.equal(worked.explanation, WORKED_EXAMPLE.outputs.explanation);
  }
}

console.log('diamond-problem calculation.test.ts: all assertions passed');
