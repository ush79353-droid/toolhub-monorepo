/**
 * Error function fixtures.
 * Run: npx tsx src/tools/calculators/error-function/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateErf,
  calculateErfc,
  calculateInverseErf,
  calculateInverseErfc,
  formatNum,
  generateErrorFunctionTable,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateErrorFunction } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const TOL = 1.5e-7;

function approx(actual: number, expected: number, tol = TOL) {
  assert.ok(
    Math.abs(actual - expected) <= tol,
    `expected ${expected}, got ${actual}`,
  );
}

// Test 1
assert.equal(calculateErf(0), 0);

// Test 2
approx(calculateErf(1), 0.8427007929);

// Test 3
approx(calculateErf(-1), -0.8427007929);

// Test 4
assert.equal(calculateErfc(0), 1);

// Test 5
approx(calculateErfc(1), 0.1572992071);

// Test 6
assert.equal(calculateInverseErf(0), 0);

// Test 7
{
  const y = calculateInverseErf(0.5);
  assert.ok(y != null);
  approx(y!, 0.4769362762, 1e-6);
}

// Test 8
assert.equal(calculateInverseErfc(1), 0);

// Test 9
{
  const y = calculateInverseErfc(0.5);
  assert.ok(y != null);
  approx(y!, 0.4769362762, 1e-6);
}

// Test 10 — invalid erfinv(1)
assert.equal(calculateInverseErf(1), null);
{
  const e = evaluateErrorFunction({ mode: 'erfinv', value: '1' });
  assert.equal(e.result, null);
  assert.ok(e.errors.value);
}

// Test 11 — invalid erfcinv(0)
assert.equal(calculateInverseErfc(0), null);
{
  const e = evaluateErrorFunction({ mode: 'erfcinv', value: '0' });
  assert.equal(e.result, null);
  assert.ok(e.errors.value);
}

// Oddness / relation checks
approx(calculateErf(-0.7), -calculateErf(0.7));
approx(calculateErfc(0.5), 1 - calculateErf(0.5));
{
  const inv = calculateInverseErf(0.3)!;
  approx(calculateErf(inv), 0.3, 1e-6);
}

// Table generation
{
  const table = generateErrorFunctionTable();
  assert.equal(table.length, 16);
  assert.equal(table[0]!.x, 0);
  assert.equal(table[0]!.erf, 0);
  assert.equal(table[0]!.erfc, 1);
  approx(table[10]!.erf, 0.8427007929); // x = 1.0
}

// Default evaluate
{
  const e = evaluateErrorFunction(createDefaultInput());
  assert.ok(e.result);
  approx(e.result!.output, 0.8427007929);
}

// Mode switch domains preserved in evaluate
{
  const e = evaluateErrorFunction({ mode: 'erfc', value: '0' });
  assert.ok(e.result);
  assert.equal(e.result!.output, 1);
}

{
  const we = calculateErf(WORKED_EXAMPLE.inputs.x);
  assert.ok(Math.abs(we - WORKED_EXAMPLE.outputs.output) < 1e-6);
  assert.equal(formatNum(we), WORKED_EXAMPLE.outputs.formattedOutput);
}

console.log('error-function calculation.test.ts: all assertions passed');
