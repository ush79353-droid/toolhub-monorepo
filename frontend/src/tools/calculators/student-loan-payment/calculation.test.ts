import assert from 'node:assert/strict';
import { calculateStudentLoanPayment } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(
  calculateStudentLoanPayment({
    ...WORKED_EXAMPLE.inputs,
    loanAmount: 0,
  }),
  null
);

const example = calculateStudentLoanPayment({ ...WORKED_EXAMPLE.inputs });
assert.ok(example);
assert.equal(example!.netLoanReceived, WORKED_EXAMPLE.outputs.netLoanReceived);
assert.ok(
  Math.abs(example!.periodicPayment - WORKED_EXAMPLE.outputs.periodicPayment) <
    1e-6
);
assert.equal(example!.paymentCount, WORKED_EXAMPLE.outputs.paymentCount);
assert.ok(
  Math.abs(example!.totalInterest - WORKED_EXAMPLE.outputs.totalInterest) < 1e-6
);
assert.ok(
  Math.abs(example!.totalPayment - WORKED_EXAMPLE.outputs.totalPayment) < 1e-6
);
assert.ok(
  Math.abs(
    example!.totalFinanceCharge - WORKED_EXAMPLE.outputs.totalFinanceCharge
  ) < 1e-6
);
assert.ok(Math.abs(example!.apr - WORKED_EXAMPLE.outputs.apr) < 1e-6);
assert.ok(
  Math.abs(example!.effectiveApr - WORKED_EXAMPLE.outputs.effectiveApr) < 1e-6
);
assert.equal(
  example!.financedPrincipal,
  WORKED_EXAMPLE.outputs.financedPrincipal
);
assert.equal(
  example!.originationFeeAmount,
  WORKED_EXAMPLE.outputs.originationFeeAmount
);
assert.equal(
  example!.formattedPeriodicPayment,
  WORKED_EXAMPLE.outputs.formattedPeriodicPayment
);
assert.equal(example!.formattedApr, WORKED_EXAMPLE.outputs.formattedApr);
assert.equal(example!.calloutMessage, WORKED_EXAMPLE.outputs.calloutMessage);

console.log('student-loan-payment calculation.test.ts: ok');
