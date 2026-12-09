/**
 * Direct variation fixtures.
 * Run: npx tsx src/tools/calculators/direct-variation/calculation.test.ts
 */

import assert from 'node:assert/strict';
import { solveDirectVariation } from './calculation';
import { createDefaultInput } from './types';
import { evaluateDirectVariation } from './validation';

{
  const r = solveDirectVariation({ y: null, x: 8, k: 12 });
  assert.ok(r.ok);
  if (r.ok) {
    assert.equal(r.result.y, 96);
    assert.equal(r.result.solved, 'y');
  }
}

{
  const r = solveDirectVariation({ y: 36, x: null, k: 6 });
  assert.ok(r.ok);
  if (r.ok) {
    assert.equal(r.result.x, 6);
    assert.equal(r.result.solved, 'x');
  }
}

{
  const r = solveDirectVariation({ y: 45, x: 9, k: null });
  assert.ok(r.ok);
  if (r.ok) {
    assert.equal(r.result.k, 5);
    assert.equal(r.result.solved, 'k');
  }
}

{
  const r = solveDirectVariation({ y: null, x: 4, k: -3 });
  assert.ok(r.ok);
  if (r.ok) assert.equal(r.result.y, -12);
}

{
  const r = solveDirectVariation({ y: null, x: 4, k: 2.5 });
  assert.ok(r.ok);
  if (r.ok) assert.equal(r.result.y, 10);
}

{
  const r = solveDirectVariation({ y: null, x: 8, k: 0 });
  assert.ok(r.ok);
  if (r.ok) assert.equal(r.result.y, 0);
}

{
  const r = solveDirectVariation({ y: 10, x: null, k: 0 });
  assert.equal(r.ok, false);
}

{
  const r = solveDirectVariation({ y: 0, x: 0, k: null });
  assert.equal(r.ok, false);
}

{
  const r = solveDirectVariation({ y: 20, x: 5, k: 4 });
  assert.ok(r.ok);
  if (r.ok) assert.equal(r.result.solved, 'verified');
}

{
  const r = solveDirectVariation({ y: 25, x: 5, k: 4 });
  assert.equal(r.ok, false);
}

{
  const e = evaluateDirectVariation(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.y, 96);
}

{
  const e = evaluateDirectVariation({ y: '', x: '', k: '' });
  assert.equal(e.result, null);
  assert.equal(e.incomplete, true);
}

console.log('direct-variation calculation.test.ts: all assertions passed');
