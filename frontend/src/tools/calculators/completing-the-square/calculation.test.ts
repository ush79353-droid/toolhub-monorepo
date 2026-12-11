/**
 * Completing the square fixtures.
 * Run: npx tsx src/tools/calculators/completing-the-square/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildCompletingTheSquareResult,
  calculateDiscriminant,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateCompletingTheSquare } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-6) {
  assert.ok(
    Math.abs(actual - expected) < eps,
    `expected ~${expected}, got ${actual}`,
  );
}

// Test 1: x²+6x+7=0 → -3±√2
{
  const r = buildCompletingTheSquareResult({
    a: 1,
    b: 6,
    c: 7,
    complexMode: false,
    precision: 3,
  });
  assert.equal(r.kind, 'two-real');
  assert.ok(r.root1Exact.includes('−3') || r.root1Exact.includes('-3'));
  assert.ok(r.root1Exact.includes('√2') || r.root1Exact.includes('√'));
  approx(r.h, -3);
  approx(r.discriminant, 8);
}

// Test 2: x²+6x+9=0 → repeated -3
{
  const r = buildCompletingTheSquareResult({
    a: 1,
    b: 6,
    c: 9,
    complexMode: false,
    precision: 2,
  });
  assert.equal(r.kind, 'repeated');
  approx(r.h, -3);
  assert.ok(r.root1Exact.includes('-3') || r.root1Exact.includes('−3'));
}

// Test 3: x²+2x+5=0 → -1±2i
{
  const r = buildCompletingTheSquareResult({
    a: 1,
    b: 2,
    c: 5,
    complexMode: true,
    precision: 2,
  });
  assert.equal(r.kind, 'complex');
  assert.ok(r.root1Exact.includes('i'));
  approx(r.h, -1);
  approx(calculateDiscriminant(1, 2, 5), -16);
}

{
  const r = buildCompletingTheSquareResult({
    a: 1,
    b: 2,
    c: 5,
    complexMode: false,
    precision: 2,
  });
  assert.equal(r.kind, 'no-real');
}

// Test 4: 2x²+12x-8=0 → -3±√13
{
  const r = buildCompletingTheSquareResult({
    a: 2,
    b: 12,
    c: -8,
    complexMode: false,
    precision: 4,
  });
  assert.equal(r.kind, 'two-real');
  approx(r.h, -3);
  approx(r.discriminant, 208);
  assert.ok(r.root1Exact.includes('√'));
}

// Test 5: -x²+4x-3=0 → 1 and 3
{
  const r = buildCompletingTheSquareResult({
    a: -1,
    b: 4,
    c: -3,
    complexMode: false,
    precision: 2,
  });
  assert.equal(r.kind, 'two-real');
  const sqrtD = Math.sqrt(r.discriminant);
  const x1 = (-4 + sqrtD) / (2 * -1);
  const x2 = (-4 - sqrtD) / (2 * -1);
  approx(Math.min(x1, x2), 1);
  approx(Math.max(x1, x2), 3);
}

// Test 6: x²-9=0
{
  const r = buildCompletingTheSquareResult({
    a: 1,
    b: 0,
    c: -9,
    complexMode: false,
    precision: 2,
  });
  assert.equal(r.kind, 'two-real');
  approx(r.h, 0);
}

// Test 7: x²+4x=0
{
  const r = buildCompletingTheSquareResult({
    a: 1,
    b: 4,
    c: 0,
    complexMode: false,
    precision: 2,
  });
  assert.equal(r.kind, 'two-real');
  const sqrtD = Math.sqrt(r.discriminant);
  const x1 = (-4 + sqrtD) / 2;
  const x2 = (-4 - sqrtD) / 2;
  approx(Math.max(x1, x2), 0);
  approx(Math.min(x1, x2), -4);
}

// a = 0 rejected
{
  const e = evaluateCompletingTheSquare({
    ...createDefaultInput(),
    a: '0',
    b: '1',
    c: '1',
  });
  assert.equal(e.result, null);
  assert.ok(e.errors.a);
}

{
  const e = evaluateCompletingTheSquare(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.kind, 'two-real');
}

{
  const r = buildCompletingTheSquareResult({
    a: WORKED_EXAMPLE.inputs.a,
    b: WORKED_EXAMPLE.inputs.b,
    c: WORKED_EXAMPLE.inputs.c,
    complexMode: WORKED_EXAMPLE.inputs.complexMode,
    precision: WORKED_EXAMPLE.inputs.precision,
  });
  assert.equal(r.kind, WORKED_EXAMPLE.outputs.kind);
  assert.equal(r.discriminant, WORKED_EXAMPLE.outputs.discriminant);
  assert.ok(Math.abs(r.h - WORKED_EXAMPLE.outputs.h) < 1e-6);
  assert.ok(Math.abs(r.k - WORKED_EXAMPLE.outputs.k) < 1e-6);
  assert.equal(r.equation, WORKED_EXAMPLE.outputs.equation);
  assert.equal(r.completedSquare, WORKED_EXAMPLE.outputs.completedSquare);
  assert.equal(r.root1Exact, WORKED_EXAMPLE.outputs.root1Exact);
  assert.equal(r.root1Approx, WORKED_EXAMPLE.outputs.root1Approx);
  assert.equal(r.root2Approx, WORKED_EXAMPLE.outputs.root2Approx);
}

console.log('completing-the-square calculation.test.ts: all assertions passed');
