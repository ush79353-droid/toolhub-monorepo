/**
 * Power Set fixtures.
 * Run: npx tsx src/tools/calculators/power-set/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildPowerSetResult,
  calculatePowerSetSize,
  formatSet,
  generatePowerSet,
  parseSet,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluatePowerSet } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const p = parseSet('1, 2, 3');
  assert.deepEqual(p.elements, ['1', '2', '3']);
  assert.equal(p.error, null);
}

{
  const p = parseSet('1, 2, 2, 3');
  assert.deepEqual(p.elements, ['1', '2', '3']);
  assert.equal(p.duplicatesRemoved, 1);
}

{
  const p = parseSet('  a , b ,  a ');
  assert.deepEqual(p.elements, ['a', 'b']);
}

{
  const p = parseSet('1,2,3,4,5,6,7,8,9,10,11');
  assert.ok(p.error);
}

assert.equal(calculatePowerSetSize(0), 1);
assert.equal(calculatePowerSetSize(1), 2);
assert.equal(calculatePowerSetSize(3), 8);
assert.equal(calculatePowerSetSize(10), 1024);

{
  const subsets = generatePowerSet(['1', '2', '3']);
  assert.equal(subsets.length, 8);
  assert.deepEqual(subsets[0], []);
  assert.ok(subsets.some((s) => s.join(',') === '1,2,3'));
}

{
  const r = buildPowerSetResult(['1', '2', '3']);
  assert.equal(r.cardinality, 3);
  assert.equal(r.powerSetSize, 8);
  assert.equal(r.subsets.length, 8);
  assert.equal(r.verified, true);
  assert.equal(r.formattedSet, '{1, 2, 3}');
  assert.ok(r.subsets.includes('∅'));
  assert.ok(r.subsets.includes('{1, 2, 3}'));
  assert.equal(r.groups.length, 4);
}

{
  const r = buildPowerSetResult([]);
  assert.equal(r.powerSetSize, 1);
  assert.deepEqual(r.subsets, ['∅']);
  assert.equal(formatSet([]), '∅');
}

{
  const r = buildPowerSetResult(['5']);
  assert.equal(r.powerSetSize, 2);
  assert.deepEqual(r.subsets, ['∅', '{5}']);
}

{
  const e = evaluatePowerSet(createDefaultInput());
  assert.equal(e.result, null);
  assert.equal(e.incomplete, true);
}

{
  const e = evaluatePowerSet({ elements: '1, 2, 3' });
  assert.ok(e.result);
  assert.equal(e.result!.powerSetSize, 8);
}

{
  const e = evaluatePowerSet({ elements: '∅' });
  assert.ok(e.result);
  assert.equal(e.result!.powerSetSize, 1);
}

{
  const e = evaluatePowerSet({
    elements: '1,2,3,4,5,6,7,8,9,10,11',
  });
  assert.equal(e.result, null);
  assert.ok(e.errors.elements);
}

{
  const e = evaluatePowerSet({ elements: 'a, b, c' });
  assert.ok(e.result);
  assert.equal(e.result!.powerSetSize, 8);
}

{
  const example = buildPowerSetResult([...WORKED_EXAMPLE.inputs.elements]);
  assert.equal(example.cardinality, WORKED_EXAMPLE.outputs.cardinality);
  assert.equal(example.powerSetSize, WORKED_EXAMPLE.outputs.powerSetSize);
  assert.equal(example.formattedSet, WORKED_EXAMPLE.outputs.formattedSet);
  assert.equal(
    example.formattedPowerSet,
    WORKED_EXAMPLE.outputs.formattedPowerSet,
  );
  assert.equal(example.explanation, WORKED_EXAMPLE.outputs.explanation);
  assert.equal(example.verified, WORKED_EXAMPLE.outputs.verified);
}

console.log('power-set calculation.test.ts: all assertions passed');
