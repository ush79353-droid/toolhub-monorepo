import assert from 'node:assert/strict';
import {
  calculateLoanAmount,
  calculateMonthlyPayment,
  calculatePaymentCount,
  calculateTotalInterest,
  formatCarInterestMoney,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const loanAmount = calculateLoanAmount(
  WORKED_EXAMPLE.inputs.carPrice,
  WORKED_EXAMPLE.inputs.downPayment,
  WORKED_EXAMPLE.inputs.tradeInValue,
);
assert.ok(loanAmount !== null);
assert.equal(loanAmount, WORKED_EXAMPLE.outputs.loanAmount);

const paymentCount = calculatePaymentCount(
  WORKED_EXAMPLE.inputs.termYears,
  WORKED_EXAMPLE.inputs.termMonths,
);
assert.ok(paymentCount !== null);
assert.equal(paymentCount, WORKED_EXAMPLE.outputs.paymentCount);

const monthlyPayment = calculateMonthlyPayment({
  principal: loanAmount,
  annualRatePercent: WORKED_EXAMPLE.inputs.annualRatePercent,
  paymentCount,
});
assert.ok(monthlyPayment !== null);
assert.ok(
  Math.abs(monthlyPayment - WORKED_EXAMPLE.outputs.monthlyPayment) < 1e-6,
);
assert.equal(
  formatCarInterestMoney(monthlyPayment, 'USD'),
  WORKED_EXAMPLE.outputs.formattedMonthlyPayment,
);

const totalInterest = calculateTotalInterest({
  principal: loanAmount,
  monthlyPayment,
  paymentCount,
});
assert.ok(totalInterest !== null);
assert.ok(
  Math.abs(totalInterest - WORKED_EXAMPLE.outputs.totalInterest) < 1e-6,
);
assert.equal(
  formatCarInterestMoney(totalInterest, 'USD'),
  WORKED_EXAMPLE.outputs.formattedTotalInterest,
);

console.log('car-interest/calculation.test.ts: ok');
