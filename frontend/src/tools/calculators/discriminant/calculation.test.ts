/**
 * Discriminant fixtures.
 * Run: npx tsx src/tools/calculators/discriminant/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildDiscriminantResult,
  calculateDiscriminant,
  calculateRoots,
  calculateVertex,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateDiscriminant } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(calculateDiscriminant(1, -5, 6), 1);
assert.equal(calculateDiscriminant(1, -4, 4), 0);
assert.equal(calculateDiscriminant(1, 2, 5), -16);
assert.equal(calculateDiscriminant(0.5, 2, 1), 2);
assert.equal(calculateDiscriminant(-1, 3, 4), 25);
assert.equal(calculateDiscriminant(1, 0, -4), 16);
assert.equal(calculateDiscriminant(2, 4, 0), 16);

{
  const r = calculateRoots(1, -5, 6);
  assert.equal(r.nature, 'two-distinct-real');
  assert.equal(r.root1, '2');
  assert.equal(r.root2, '3');
}

{
  const r = calculateRoots(1, -4, 4);
  assert.equal(r.nature, 'repeated-real');
  assert.equal(r.root1, '2');
}

{
  const r = calculateRoots(1, 2, 5);
  assert.equal(r.nature, 'complex');
  assert.equal(r.root1, '−1 + 2i');
  assert.equal(r.root2, '−1 − 2i');
}

{
  const v = calculateVertex(1, -4, 3);
  assert.equal(v.h, 2);
  assert.equal(v.k, -1);
}

{
  const r = buildDiscriminantResult(1, -6, 5, 'axis');
  assert.equal(r.axisFormatted, 'x = 3');
}

{
  const e = evaluateDiscriminant(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.discriminant, 1);
}

{
  const e = evaluateDiscriminant({
    mode: 'discriminant',
    a: '0',
    b: '4',
    c: '2',
  });
  assert.equal(e.result, null);
  assert.ok(e.errors.a);
}

{
  const discriminant = calculateDiscriminant(
    WORKED_EXAMPLE.inputs.a,
    WORKED_EXAMPLE.inputs.b,
    WORKED_EXAMPLE.inputs.c
  );
  assert.equal(discriminant, WORKED_EXAMPLE.outputs.discriminant);
}

console.log('discriminant calculation.test.ts: all assertions passed');
