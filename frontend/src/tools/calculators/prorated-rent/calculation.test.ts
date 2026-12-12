import assert from 'node:assert/strict';
import { calculateProratedRent } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const example = calculateProratedRent({ ...WORKED_EXAMPLE.inputs });
  assert.ok(example);
  assert.equal(example.daysInMonth, WORKED_EXAMPLE.outputs.daysInMonth);
  assert.equal(example.chargeableDays, WORKED_EXAMPLE.outputs.chargeableDays);
  assert.ok(
    Math.abs(example.dailyRent - WORKED_EXAMPLE.outputs.dailyRent) < 1e-6,
  );
  assert.ok(
    Math.abs(example.proratedRent - WORKED_EXAMPLE.outputs.proratedRent) < 1e-6,
  );
}

console.log('prorated-rent calculation.test.ts: ok');
