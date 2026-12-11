import assert from 'node:assert/strict';
import { calculateGrossRentMultiplier } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateGrossRentMultiplier({
  propertyPrice: WORKED_EXAMPLE.inputs.propertyPrice,
  annualGrossRentalIncome: WORKED_EXAMPLE.inputs.annualGrossRentalIncome,
});
assert.ok(example !== null);
assert.ok(Math.abs(example - WORKED_EXAMPLE.outputs.grm) < 1e-6);

console.log('gross-rent-multiplier/calculation.test.ts: ok');
