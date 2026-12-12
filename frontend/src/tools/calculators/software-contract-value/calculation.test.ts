/**
 * Run: cd frontend && npx tsx src/tools/calculators/software-contract-value/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { calculateSoftwareContractValue } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(
  calculateSoftwareContractValue({
    retailPrice: null,
    seats: 10,
    discountPercent: 0,
    durationYears: 1,
    durationMonths: 0,
    currency: 'USD',
  }),
  null,
);

const example = calculateSoftwareContractValue(WORKED_EXAMPLE.inputs);
assert.ok(example);
assert.equal(example.discountAmount, WORKED_EXAMPLE.outputs.discountAmount);
assert.equal(example.discountedPrice, WORKED_EXAMPLE.outputs.discountedPrice);
assert.equal(example.monthlyCost, WORKED_EXAMPLE.outputs.monthlyCost);
assert.equal(example.annualCost, WORKED_EXAMPLE.outputs.annualCost);
assert.equal(example.contractMonths, WORKED_EXAMPLE.outputs.contractMonths);
assert.equal(example.contractValue, WORKED_EXAMPLE.outputs.contractValue);

console.log('software-contract-value calculation.test.ts: ok');
