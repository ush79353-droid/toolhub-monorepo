import assert from 'node:assert/strict';
import { calculateBiweeklyMortgage } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateBiweeklyMortgage({ ...WORKED_EXAMPLE.inputs });
assert.ok(example);
assert.equal(example.closingCosts, WORKED_EXAMPLE.outputs.closingCosts);
assert.ok(
  Math.abs(
    example.withoutAcceleration.periodicPayment -
      WORKED_EXAMPLE.outputs.withoutAcceleration.periodicPayment,
  ) < 1e-6,
);
assert.equal(
  example.withoutAcceleration.paymentCount,
  WORKED_EXAMPLE.outputs.withoutAcceleration.paymentCount,
);
assert.ok(
  Math.abs(
    example.withoutAcceleration.totalInterest -
      WORKED_EXAMPLE.outputs.withoutAcceleration.totalInterest,
  ) < 1e-6,
);
assert.ok(
  Math.abs(
    example.withoutAcceleration.totalOfPayments -
      WORKED_EXAMPLE.outputs.withoutAcceleration.totalOfPayments,
  ) < 1e-6,
);
assert.equal(
  example.withoutAcceleration.termYears,
  WORKED_EXAMPLE.outputs.withoutAcceleration.termYears,
);
assert.equal(
  example.withoutAcceleration.termMonths,
  WORKED_EXAMPLE.outputs.withoutAcceleration.termMonths,
);
assert.ok(
  Math.abs(
    example.biweekly.periodicPayment - WORKED_EXAMPLE.outputs.biweekly.periodicPayment,
  ) < 1e-6,
);
assert.equal(example.biweekly.paymentCount, WORKED_EXAMPLE.outputs.biweekly.paymentCount);
assert.ok(
  Math.abs(example.biweekly.totalInterest - WORKED_EXAMPLE.outputs.biweekly.totalInterest) < 1e-6,
);
assert.ok(
  Math.abs(
    example.biweekly.totalOfPayments - WORKED_EXAMPLE.outputs.biweekly.totalOfPayments,
  ) < 1e-6,
);
assert.equal(example.biweekly.termYears, WORKED_EXAMPLE.outputs.biweekly.termYears);
assert.equal(example.biweekly.termMonths, WORKED_EXAMPLE.outputs.biweekly.termMonths);
assert.ok(
  Math.abs(example.paymentDifference - WORKED_EXAMPLE.outputs.paymentDifference) < 1e-6,
);
assert.equal(example.termSavedYears, WORKED_EXAMPLE.outputs.termSavedYears);
assert.equal(example.termSavedMonths, WORKED_EXAMPLE.outputs.termSavedMonths);
assert.ok(
  Math.abs(example.interestDifference - WORKED_EXAMPLE.outputs.interestDifference) < 1e-6,
);
assert.ok(
  Math.abs(
    example.totalPaymentDifference - WORKED_EXAMPLE.outputs.totalPaymentDifference,
  ) < 1e-6,
);

console.log('biweekly-mortgage/calculation.test.ts: ok');
