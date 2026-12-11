import assert from 'node:assert/strict';
import { calculateLoanRepayment } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const result = calculateLoanRepayment({ ...WORKED_EXAMPLE.inputs });
assert.ok(result);
assert.ok(
  Math.abs(result.monthlyRepayment - WORKED_EXAMPLE.outputs.monthlyRepayment) < 1e-6,
);
assert.equal(
  result.formattedMonthlyRepayment,
  WORKED_EXAMPLE.outputs.formattedMonthlyRepayment,
);
assert.ok(
  Math.abs(result.totalRepayment - WORKED_EXAMPLE.outputs.totalRepayment) < 1e-6,
);
assert.equal(
  result.formattedTotalRepayment,
  WORKED_EXAMPLE.outputs.formattedTotalRepayment,
);
assert.ok(
  Math.abs(result.totalInterest - WORKED_EXAMPLE.outputs.totalInterest) < 1e-6,
);
assert.equal(
  result.formattedTotalInterest,
  WORKED_EXAMPLE.outputs.formattedTotalInterest,
);
assert.equal(result.scheduledPayments, WORKED_EXAMPLE.outputs.scheduledPayments);
assert.equal(result.actualPayments, WORKED_EXAMPLE.outputs.actualPayments);

console.log('loan-repayment/calculation.test.ts: ok');
