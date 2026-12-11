import assert from 'node:assert/strict';
import { calculateHomeMortgage, formatHomeMortgageMoney } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateHomeMortgage({ ...WORKED_EXAMPLE.inputs });
assert.ok(example);
assert.equal(example.loanAmount, WORKED_EXAMPLE.outputs.loanAmount);
assert.ok(Math.abs(example.periodicPayment - WORKED_EXAMPLE.outputs.periodicPayment) < 1e-6);
assert.equal(example.paymentCount, WORKED_EXAMPLE.outputs.paymentCount);
assert.ok(Math.abs(example.totalInterest - WORKED_EXAMPLE.outputs.totalInterest) < 1e-6);
assert.ok(Math.abs(example.totalPmi - WORKED_EXAMPLE.outputs.totalPmi) < 1e-6);
assert.ok(Math.abs(example.totalWithCosts - WORKED_EXAMPLE.outputs.totalWithCosts) < 1e-6);
assert.equal(example.payoffDate, WORKED_EXAMPLE.outputs.payoffDate);
assert.equal(
  formatHomeMortgageMoney(example.periodicPayment, 'PKR'),
  WORKED_EXAMPLE.outputs.formattedPeriodicPayment,
);
assert.equal(
  formatHomeMortgageMoney(example.loanAmount, 'PKR'),
  WORKED_EXAMPLE.outputs.formattedLoanAmount,
);
assert.equal(
  formatHomeMortgageMoney(example.totalInterest, 'PKR'),
  WORKED_EXAMPLE.outputs.formattedTotalInterest,
);
assert.equal(
  formatHomeMortgageMoney(example.totalWithCosts, 'PKR'),
  WORKED_EXAMPLE.outputs.formattedTotalWithCosts,
);

console.log('home-mortgage/calculation.test.ts: ok');
