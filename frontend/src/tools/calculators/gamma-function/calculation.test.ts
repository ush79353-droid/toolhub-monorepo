/**
 * Gamma function fixtures.
 * Run: npx tsx src/tools/calculators/gamma-function/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateComplexGamma,
  calculateRealGamma,
  gammaRecurrenceCheck,
  isNonPositiveInteger,
  reflectionCheck,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateGamma } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(a: number, b: number, tol = 1e-6) {
  assert.ok(Math.abs(a - b) <= tol, `expected ${b}, got ${a}`);
}

assert.equal(calculateRealGamma(1), 1);
assert.equal(calculateRealGamma(2), 1);
assert.equal(calculateRealGamma(3), 2);
assert.equal(calculateRealGamma(4), 6);
assert.equal(calculateRealGamma(5), 24);
assert.equal(calculateRealGamma(6), 120);

approx(calculateRealGamma(0.5)!, Math.sqrt(Math.PI));
approx(calculateRealGamma(1.5)!, Math.sqrt(Math.PI) / 2);
approx(calculateRealGamma(2.5)!, (3 * Math.sqrt(Math.PI)) / 4);

assert.equal(calculateRealGamma(0), null);
assert.equal(calculateRealGamma(-1), null);
assert.equal(calculateRealGamma(-2), null);
assert.ok(isNonPositiveInteger(0));
assert.ok(isNonPositiveInteger(-3));
assert.equal(isNonPositiveInteger(-0.5), false);

assert.ok(gammaRecurrenceCheck(4.5));
assert.ok(reflectionCheck(0.3));

// Negative non-integer
{
  const g = calculateRealGamma(-0.5);
  assert.ok(g != null);
  // Γ(-1/2) = -2√π
  approx(g!, -2 * Math.sqrt(Math.PI), 1e-5);
}

// Complex — just finiteness / rough check Γ(1)=1
{
  const g = calculateComplexGamma({ re: 1, im: 0 });
  assert.ok(g);
  approx(g!.re, 1, 1e-8);
  approx(g!.im, 0, 1e-8);
}

{
  const g = calculateComplexGamma({ re: 2, im: 3 });
  assert.ok(g);
  assert.ok(Number.isFinite(g!.re) && Number.isFinite(g!.im));
  // Known approx Γ(2+3i) ≈ -0.00608 − 0.02052 i (rough)
  assert.ok(Math.abs(g!.re) < 1);
  assert.ok(Math.abs(g!.im) < 1);
}

{
  const e = evaluateGamma(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.isPole, false);
  assert.ok(e.result!.formattedResult.includes('24'));
}

{
  const e = evaluateGamma({
    mode: 'real',
    x: '0',
    re: '',
    im: '',
    precision: 6,
  });
  assert.ok(e.result);
  assert.equal(e.result!.isPole, true);
}

{
  const example = calculateRealGamma(WORKED_EXAMPLE.inputs.x);
  assert.equal(example, WORKED_EXAMPLE.outputs.gamma);
}

console.log('gamma-function calculation.test.ts: all assertions passed');
