import assert from 'node:assert/strict';
import {
  calculateMonthlyPayment,
  calculateTotalInterest,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const monthlyPayment = calculateMonthlyPayment({
  principal: WORKED_EXAMPLE.inputs.principal,
  annualRatePercent: WORKED_EXAMPLE.inputs.annualRatePercent,
  paymentCount: WORKED_EXAMPLE.inputs.paymentCount,
});
assert.ok(monthlyPayment !== null);
assert.ok(
  Math.abs(monthlyPayment - WORKED_EXAMPLE.outputs.monthlyPayment) < 1e-6,
);

const totalInterest = calculateTotalInterest({
  principal: WORKED_EXAMPLE.inputs.principal,
  monthlyPayment,
  paymentCount: WORKED_EXAMPLE.inputs.paymentCount,
});
assert.ok(totalInterest !== null);
assert.ok(
  Math.abs(totalInterest - WORKED_EXAMPLE.outputs.totalInterest) < 1e-6,
);

console.log('boat-loan/calculation.test.ts: ok');
