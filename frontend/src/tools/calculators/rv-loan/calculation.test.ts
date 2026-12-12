import assert from 'node:assert/strict';
import {
  calculateRvLoanAmortization,
  termToPaymentCount,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const paymentCount = termToPaymentCount(
    WORKED_EXAMPLE.inputs.termYears,
    WORKED_EXAMPLE.inputs.termMonths,
  );
  assert.equal(paymentCount, WORKED_EXAMPLE.outputs.paymentCount);
  const example = calculateRvLoanAmortization({
    rvPrice: WORKED_EXAMPLE.inputs.rvPrice,
    downPayment: WORKED_EXAMPLE.inputs.downPayment,
    annualRatePercent: WORKED_EXAMPLE.inputs.annualRatePercent,
    paymentCount: paymentCount!,
  });
  assert.ok(example);
  assert.ok(
    Math.abs(example.loanAmount - WORKED_EXAMPLE.outputs.loanAmount) < 1e-6,
  );
  assert.ok(
    Math.abs(example.monthlyPayment - WORKED_EXAMPLE.outputs.monthlyPayment) <
      1e-6,
  );
  assert.ok(
    Math.abs(example.totalPaid - WORKED_EXAMPLE.outputs.totalPaid) < 1e-6,
  );
  assert.ok(
    Math.abs(example.costOfLoan - WORKED_EXAMPLE.outputs.costOfLoan) < 1e-6,
  );
}

console.log('rv-loan calculation.test.ts: ok');
