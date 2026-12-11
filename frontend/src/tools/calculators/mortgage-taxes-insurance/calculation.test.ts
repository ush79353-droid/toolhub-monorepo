import assert from 'node:assert/strict';
import { calculateMortgageTaxesInsurance } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateMortgageTaxesInsurance(WORKED_EXAMPLE.inputs);
assert.ok(example);
assert.equal(example.loanAmount, WORKED_EXAMPLE.outputs.loanAmount);
assert.ok(Math.abs(example.periodicPayment - WORKED_EXAMPLE.outputs.periodicPayment) < 1e-6);
assert.equal(example.paymentCount, WORKED_EXAMPLE.outputs.paymentCount);
assert.ok(Math.abs(example.totalInterest - WORKED_EXAMPLE.outputs.totalInterest) < 1e-6);
assert.equal(example.periodicPropertyTax, WORKED_EXAMPLE.outputs.periodicPropertyTax);
assert.equal(example.totalPropertyTax, WORKED_EXAMPLE.outputs.totalPropertyTax);
assert.equal(
  example.periodicHomeownerInsurance,
  WORKED_EXAMPLE.outputs.periodicHomeownerInsurance,
);
assert.equal(
  example.totalHomeownerInsurance,
  WORKED_EXAMPLE.outputs.totalHomeownerInsurance,
);
assert.equal(example.totalEscrowAndOther, WORKED_EXAMPLE.outputs.totalEscrowAndOther);
assert.ok(Math.abs(example.totalWithCosts - WORKED_EXAMPLE.outputs.totalWithCosts) < 1e-6);
assert.equal(example.payoffDate, WORKED_EXAMPLE.outputs.payoffDate);

console.log('mortgage-taxes-insurance/calculation.test.ts: ok');
