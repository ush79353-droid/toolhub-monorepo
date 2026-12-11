import assert from 'node:assert/strict';
import { calculateLtvCanonical } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateLtvCanonical(WORKED_EXAMPLE.inputs);
assert.ok(example);
assert.equal(example.purchasePrice, WORKED_EXAMPLE.outputs.purchasePrice);
assert.equal(example.downPayment, WORKED_EXAMPLE.outputs.downPayment);
assert.equal(example.loanAmount, WORKED_EXAMPLE.outputs.loanAmount);
assert.equal(example.ltvPercent, WORKED_EXAMPLE.outputs.ltvPercent);

console.log('ltv calculation.test.ts: ok');
