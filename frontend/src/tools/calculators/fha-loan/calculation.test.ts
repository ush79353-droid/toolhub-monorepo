/**
 * Run: cd frontend && npx tsx src/tools/calculators/fha-loan/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { calculateFhaLoanCanonical } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateFhaLoanCanonical({ ...WORKED_EXAMPLE.inputs });
assert.ok(example);
assert.equal(example.totalDownPayment, WORKED_EXAMPLE.outputs.totalDownPayment);
assert.equal(example.baseLoanAmount, WORKED_EXAMPLE.outputs.baseLoanAmount);
assert.ok(
  Math.abs(example.upfrontMip - WORKED_EXAMPLE.outputs.upfrontMip) < 1e-6,
);
assert.ok(
  Math.abs(
    example.monthlyMortgagePayment - WORKED_EXAMPLE.outputs.monthlyMortgagePayment,
  ) < 1e-6,
);
assert.equal(example.monthlyMip, WORKED_EXAMPLE.outputs.monthlyMip);
assert.equal(example.totalFhaLoanAmount, WORKED_EXAMPLE.outputs.totalFhaLoanAmount);
assert.ok(
  Math.abs(
    example.totalMonthlyPayment - WORKED_EXAMPLE.outputs.totalMonthlyPayment,
  ) < 1e-6,
);
assert.ok(
  Math.abs(example.totalCostOfLoan - WORKED_EXAMPLE.outputs.totalCostOfLoan) < 1e-6,
);
assert.equal(
  example.periodicInterestRatePercent,
  WORKED_EXAMPLE.outputs.periodicInterestRatePercent,
);
assert.equal(example.numberOfPayments, WORKED_EXAMPLE.outputs.numberOfPayments);

console.log('fha-loan/calculation.test.ts: ok');
