import assert from 'node:assert/strict';
import { calculateBiWeeklyMortgagePayment } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateBiWeeklyMortgagePayment({ ...WORKED_EXAMPLE.inputs });
assert.ok(example);
assert.equal(example.closingCosts, WORKED_EXAMPLE.outputs.closingCosts);
assert.ok(
  Math.abs(
    example.monthly.periodicPayment - WORKED_EXAMPLE.outputs.monthlyPeriodicPayment,
  ) < 1e-6,
);
assert.equal(example.monthly.paymentCount, WORKED_EXAMPLE.outputs.monthlyPaymentCount);
assert.equal(example.monthly.payoffDate, WORKED_EXAMPLE.outputs.monthlyPayoffDate);
assert.ok(
  Math.abs(
    example.biweekly.periodicPayment - WORKED_EXAMPLE.outputs.biweeklyPeriodicPayment,
  ) < 1e-6,
);
assert.equal(
  example.biweekly.paymentCount,
  WORKED_EXAMPLE.outputs.biweeklyPaymentCount,
);
assert.equal(example.biweekly.payoffDate, WORKED_EXAMPLE.outputs.biweeklyPayoffDate);
assert.ok(
  Math.abs(
    example.biweekly.totalInterest - WORKED_EXAMPLE.outputs.biweeklyTotalInterest,
  ) < 1e-6,
);

console.log('bi-weekly-mortgage-payment/calculation.test.ts: ok');
