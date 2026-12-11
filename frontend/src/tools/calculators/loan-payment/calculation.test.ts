import assert from 'node:assert/strict';
import { calculateLoanPayment } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const result = calculateLoanPayment({ ...WORKED_EXAMPLE.inputs });
assert.ok(result);
assert.equal(result.numberOfInstallments, WORKED_EXAMPLE.outputs.numberOfInstallments);
assert.ok(
  Math.abs(result.periodicInterestRate - WORKED_EXAMPLE.outputs.periodicInterestRate) < 1e-6,
);
assert.ok(
  Math.abs(
    result.periodicInterestRatePercent - WORKED_EXAMPLE.outputs.periodicInterestRatePercent,
  ) < 1e-6,
);
assert.ok(
  Math.abs(result.periodicPayment - WORKED_EXAMPLE.outputs.periodicPayment) < 1e-6,
);
assert.ok(
  Math.abs(result.loanPaymentTotal - WORKED_EXAMPLE.outputs.loanPaymentTotal) < 1e-6,
);

console.log('loan-payment/calculation.test.ts: ok');
