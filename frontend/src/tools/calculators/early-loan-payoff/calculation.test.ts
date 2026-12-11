import assert from 'node:assert/strict';
import { calculateEarlyLoanPayoff } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const r = calculateEarlyLoanPayoff(WORKED_EXAMPLE.inputs);
assert.ok(r);
assert.ok(
  Math.abs(r.monthlyRepayment - WORKED_EXAMPLE.outputs.monthlyRepayment) < 1e-6,
);
assert.equal(
  r.formattedMonthlyRepayment,
  WORKED_EXAMPLE.outputs.formattedMonthlyRepayment,
);
assert.ok(
  Math.abs(r.totalRepayment - WORKED_EXAMPLE.outputs.totalRepayment) < 1e-6,
);
assert.equal(
  r.formattedTotalRepayment,
  WORKED_EXAMPLE.outputs.formattedTotalRepayment,
);
assert.ok(
  Math.abs(r.totalInterest - WORKED_EXAMPLE.outputs.totalInterest) < 1e-6,
);
assert.equal(
  r.formattedTotalInterest,
  WORKED_EXAMPLE.outputs.formattedTotalInterest,
);
assert.equal(r.scheduledPayments, WORKED_EXAMPLE.outputs.scheduledPayments);
assert.equal(r.actualPayments, WORKED_EXAMPLE.outputs.actualPayments);
assert.equal(r.monthsSaved, WORKED_EXAMPLE.outputs.monthsSaved);
assert.ok(
  Math.abs(r.interestSavings - WORKED_EXAMPLE.outputs.interestSavings) < 1e-6,
);
assert.equal(
  r.formattedInterestSavings,
  WORKED_EXAMPLE.outputs.formattedInterestSavings,
);
assert.equal(r.timeSavedLabel, WORKED_EXAMPLE.outputs.timeSavedLabel);

console.log('early-loan-payoff/calculation.test.ts: ok');
