import assert from 'node:assert/strict';
import { calculateLateDeductionInterest } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const basic = calculateLateDeductionInterest({
  taxAmount: 10000,
  transactionDate: '2024-01-15',
  deductionDate: '2024-03-20',
});
assert.ok(basic);
assert.equal(basic.months, 3);
assert.equal(basic.interest, 300);

assert.equal(
  calculateLateDeductionInterest({
    taxAmount: 0,
    transactionDate: '2024-01-15',
    deductionDate: '2024-03-20',
  }),
  null,
);

const example = calculateLateDeductionInterest(WORKED_EXAMPLE.inputs);
assert.ok(example);
assert.equal(example.months, WORKED_EXAMPLE.outputs.months);
assert.equal(example.interest, WORKED_EXAMPLE.outputs.interest);

console.log('tds-interest/calculation.test.ts: ok');
