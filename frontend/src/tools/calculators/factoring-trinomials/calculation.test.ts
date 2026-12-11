/**
 * Factoring trinomials fixtures.
 * Run: npx tsx src/tools/calculators/factoring-trinomials/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  detectPerfectSquare,
  factorTrinomial,
  findIntegerFactors,
  formatFactoredExpression,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateFactoringTrinomials } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assertFactored(a: number, b: number, c: number, expected: string) {
  const r = factorTrinomial(a, b, c, 'auto');
  assert.equal(r.factorable, true, `expected factorable for ${a},${b},${c}`);
  assert.equal(r.factored, expected, `got ${r.factored}`);
  assert.equal(r.verified, true);
}

// Test 1 — Simple
assertFactored(1, 7, 12, '(x + 3)(x + 4)');

// Test 2 — General AC
assertFactored(2, 7, 3, '(2x + 1)(x + 3)');

// Test 3 — Negative constant
assertFactored(1, -1, -12, '(x + 3)(x − 4)');

// Test 4 — Perfect square
{
  const r = factorTrinomial(1, 6, 9, 'auto');
  assert.equal(r.factored, '(x + 3)²');
  assert.equal(r.methodUsed, 'perfect-square');
  assert.equal(r.verified, true);
}

// Test 5 — Negative middle
assertFactored(1, -7, 12, '(x − 3)(x − 4)');

// Test 6 — Non-factorable
{
  const r = factorTrinomial(1, 1, 1, 'auto');
  assert.equal(r.factorable, false);
  assert.match(r.factored, /cannot be factored/i);
  assert.ok(r.discriminant < 0);
}

// Test 7 — Negative leading
assertFactored(-2, -7, -3, '−(2x + 1)(x + 3)');

// Test 8 — Zero constant
assertFactored(1, 5, 0, 'x(x + 5)');

// Test 9 — Common factor
assertFactored(2, 10, 12, '2(x + 2)(x + 3)');

// Test 10 — Expansion verification on default
{
  const e = evaluateFactoringTrinomials(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.factored, '(2x + 1)(x + 3)');
  assert.equal(e.result!.verified, true);
}

// Helpers
{
  const p = detectPerfectSquare(1, 6, 9);
  assert.ok(p);
  assert.equal(p!.q, 3);
}
{
  const f = findIntegerFactors(2, 7, 3);
  assert.ok(f);
  assert.equal(
    formatFactoredExpression(1, f!, false),
    '(2x + 1)(x + 3)',
  );
}

// a = 0 validation
{
  const e = evaluateFactoringTrinomials({
    method: 'auto',
    a: '0',
    b: '1',
    c: '1',
  });
  assert.equal(e.result, null);
  assert.ok(e.errors.a);
}

// Fraction input
{
  const e = evaluateFactoringTrinomials({
    method: 'auto',
    a: '1/2',
    b: '3/2',
    c: '1',
  });
  assert.ok(e.result);
  assert.equal(e.result!.factorable, true);
  assert.equal(e.result!.verified, true);
}

{
  const r = factorTrinomial(
    WORKED_EXAMPLE.inputs.a,
    WORKED_EXAMPLE.inputs.b,
    WORKED_EXAMPLE.inputs.c,
    WORKED_EXAMPLE.inputs.method,
  );
  assert.equal(r.polynomial, WORKED_EXAMPLE.outputs.polynomial);
  assert.equal(r.factored, WORKED_EXAMPLE.outputs.factored);
  assert.equal(r.methodUsed, WORKED_EXAMPLE.outputs.methodUsed);
  assert.equal(r.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
  assert.equal(r.verified, WORKED_EXAMPLE.outputs.verified);
}

console.log('factoring-trinomials calculation.test.ts: all assertions passed');
