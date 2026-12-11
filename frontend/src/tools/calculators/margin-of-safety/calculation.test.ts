import assert from 'node:assert/strict';
import { calculateMarginOfSafety } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateMarginOfSafety({ ...WORKED_EXAMPLE.inputs });
assert.ok(example);
assert.equal(example.marginOfSafety, WORKED_EXAMPLE.outputs.marginOfSafety);
assert.ok(
  Math.abs((example.marginOfSafetyRatio ?? NaN) - WORKED_EXAMPLE.outputs.marginOfSafetyRatio) <
    1e-6,
);
assert.equal(example.marginOfSafetyPercent, WORKED_EXAMPLE.outputs.marginOfSafetyPercent);
assert.equal(example.marginOfSafetyUnits, WORKED_EXAMPLE.outputs.marginOfSafetyUnits);

console.log('margin-of-safety/calculation.test.ts: ok');
