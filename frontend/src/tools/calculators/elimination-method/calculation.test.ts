/**
 * Elimination method fixtures.
 * Run: npx tsx src/tools/calculators/elimination-method/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildEliminationResult,
  chooseEliminateTarget,
  classifySystem,
  determinants,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateElimination } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function unique(
  a1: number,
  b1: number,
  c1: number,
  a2: number,
  b2: number,
  c2: number,
  elim: 'x' | 'y' | 'auto' = 'auto',
) {
  const r = buildEliminationResult(a1, b1, c1, a2, b2, c2, elim);
  assert.equal(r.kind, 'unique');
  assert.ok(r.x != null && r.y != null);
  return r;
}

// Test 1 — Simple elimination
{
  const r = unique(1, 1, 10, 1, -1, 2);
  assert.equal(r.x, 6);
  assert.equal(r.y, 4);
}

// Test 2 — Multiplication required
{
  const r = unique(2, 3, 12, 3, 2, 13);
  assert.equal(r.x, 3);
  assert.equal(r.y, 2);
}

// Test 3 — Negative coefficients
{
  const r = unique(2, -1, 5, 1, 1, 4);
  assert.equal(r.x, 3);
  assert.equal(r.y, 1);
}

// Test 4 — Infinite solutions
{
  const r = buildEliminationResult(1, 1, 5, 2, 2, 10, 'auto');
  assert.equal(r.kind, 'infinite');
  assert.equal(r.x, null);
}

// Test 5 — No solution
{
  const r = buildEliminationResult(1, 1, 4, 1, 1, 8, 'auto');
  assert.equal(r.kind, 'none');
}

// Test 6 — Decimal coefficients
{
  const r = unique(0.5, 1, 4, 1, -1, 2);
  assert.equal(r.x, 4);
  assert.equal(r.y, 2);
}

// Test 7 — Zero y coefficients, proportional → infinite
{
  const r = buildEliminationResult(1, 0, 5, 2, 0, 10, 'auto');
  assert.equal(r.kind, 'infinite');
}

// Test 8 — Automatic picks a sensible variable
{
  assert.equal(chooseEliminateTarget(1, 1, 1, -1), 'x'); // |a| match
  assert.equal(chooseEliminateTarget(2, 3, -2, 1), 'x'); // opposite a
  const r = unique(2, 3, 12, 3, 2, 13, 'auto');
  assert.ok(r.eliminateUsed === 'x' || r.eliminateUsed === 'y');
}

// Test 9 — Manual eliminate x / y
{
  const rx = unique(2, 3, 12, 3, 2, 13, 'x');
  const ry = unique(2, 3, 12, 3, 2, 13, 'y');
  assert.equal(rx.x, 3);
  assert.equal(ry.y, 2);
  assert.equal(rx.eliminateUsed, 'x');
  assert.equal(ry.eliminateUsed, 'y');
}

// Test 10 — Verification via residuals
{
  const r = unique(2, 3, 12, 3, 2, 13);
  assert.ok(r.verification);
  assert.match(r.verification!, /Verification/);
  assert.ok(Math.abs(2 * r.x! + 3 * r.y! - 12) < 1e-9);
  assert.ok(Math.abs(3 * r.x! + 2 * r.y! - 13) < 1e-9);
}

// Determinants / classify helpers
{
  const d = determinants(1, 1, 10, 1, -1, 2);
  assert.equal(d.delta, -2);
  assert.equal(classifySystem(0, 0, 0), 'infinite');
  assert.equal(classifySystem(0, 1, 0), 'none');
  assert.equal(classifySystem(2, 1, 1), 'unique');
}

// Default evaluate
{
  const e = evaluateElimination(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.x, 3);
  assert.equal(e.result!.y, 2);
}

// Incomplete
{
  const e = evaluateElimination({
    a1: '1',
    b1: '',
    c1: '1',
    a2: '1',
    b2: '1',
    c2: '1',
    eliminate: 'auto',
  });
  assert.equal(e.result, null);
  assert.equal(e.incomplete, true);
}

{
  const r = buildEliminationResult(
    WORKED_EXAMPLE.inputs.a1,
    WORKED_EXAMPLE.inputs.b1,
    WORKED_EXAMPLE.inputs.c1,
    WORKED_EXAMPLE.inputs.a2,
    WORKED_EXAMPLE.inputs.b2,
    WORKED_EXAMPLE.inputs.c2,
  );
  assert.equal(r.kind, WORKED_EXAMPLE.outputs.kind);
  assert.equal(r.x, WORKED_EXAMPLE.outputs.x);
  assert.equal(r.y, WORKED_EXAMPLE.outputs.y);
  assert.equal(r.formattedX, WORKED_EXAMPLE.outputs.formattedX);
  assert.equal(r.formattedY, WORKED_EXAMPLE.outputs.formattedY);
  assert.equal(r.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
}

console.log('elimination-method calculation.test.ts: all assertions passed');
