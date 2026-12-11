import assert from 'node:assert/strict';
import { calculateMortgageAcceleration } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateMortgageAcceleration(WORKED_EXAMPLE.inputs);
assert.ok(example);
assert.equal(example.closingCosts, WORKED_EXAMPLE.outputs.closingCosts);
assert.ok(
  Math.abs(example.without.periodicPayment - WORKED_EXAMPLE.outputs.withoutPeriodicPayment) < 1e-6,
);
assert.equal(example.without.paymentCount, WORKED_EXAMPLE.outputs.withoutPaymentCount);
assert.ok(
  Math.abs(example.without.totalInterest - WORKED_EXAMPLE.outputs.withoutTotalInterest) < 1e-6,
);
assert.equal(example.without.payoffDate, WORKED_EXAMPLE.outputs.withoutPayoffDate);
assert.ok(
  Math.abs(
    example.accelerated.periodicPayment - WORKED_EXAMPLE.outputs.acceleratedPeriodicPayment,
  ) < 1e-6,
);
assert.equal(example.accelerated.paymentCount, WORKED_EXAMPLE.outputs.acceleratedPaymentCount);
assert.ok(
  Math.abs(
    example.accelerated.totalInterest - WORKED_EXAMPLE.outputs.acceleratedTotalInterest,
  ) < 1e-6,
);
assert.equal(example.accelerated.payoffDate, WORKED_EXAMPLE.outputs.acceleratedPayoffDate);
assert.equal(example.termSavedYears, WORKED_EXAMPLE.outputs.termSavedYears);
assert.equal(example.termSavedMonths, WORKED_EXAMPLE.outputs.termSavedMonths);
assert.ok(
  Math.abs(example.interestDifference - WORKED_EXAMPLE.outputs.interestDifference) < 1e-6,
);

console.log('mortgage-acceleration/calculation.test.ts: ok');
