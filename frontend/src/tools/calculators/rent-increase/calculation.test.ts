import assert from 'node:assert/strict';
import { calculateRentIncrease } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const example = calculateRentIncrease({ ...WORKED_EXAMPLE.inputs });
  assert.ok(example !== null);
  assert.ok(
    Math.abs(example! - WORKED_EXAMPLE.outputs.futureAnnualRent) < 1e-6,
  );
}

console.log('rent-increase calculation.test.ts: ok');
