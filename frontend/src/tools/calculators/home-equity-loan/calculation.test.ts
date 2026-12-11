import assert from 'node:assert/strict';
import { calculateHomeEquityLoan, formatUsdAmount } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateHomeEquityLoan({
  principal: WORKED_EXAMPLE.inputs.principal,
  annualRatePercent: WORKED_EXAMPLE.inputs.annualRatePercent,
  termYears: WORKED_EXAMPLE.inputs.termYears,
});
assert.ok(example);
assert.ok(Math.abs(example.monthlyPayment - WORKED_EXAMPLE.outputs.monthlyPayment) < 1e-6);
assert.equal(example.paymentCount, WORKED_EXAMPLE.outputs.paymentCount);
assert.ok(Math.abs(example.totalOfPayments - WORKED_EXAMPLE.outputs.totalOfPayments) < 1e-6);
assert.ok(Math.abs(example.totalInterest - WORKED_EXAMPLE.outputs.totalInterest) < 1e-6);
assert.equal(
  formatUsdAmount(example.monthlyPayment),
  WORKED_EXAMPLE.outputs.formattedMonthlyPayment,
);
assert.equal(
  formatUsdAmount(example.totalOfPayments),
  WORKED_EXAMPLE.outputs.formattedTotalOfPayments,
);
assert.equal(
  formatUsdAmount(example.totalInterest),
  WORKED_EXAMPLE.outputs.formattedTotalInterest,
);

console.log('home-equity-loan/calculation.test.ts: ok');
