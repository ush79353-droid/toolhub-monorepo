import assert from 'node:assert/strict';
import {
  calculateHomeImprovementLoan,
  formatAprPercent,
  formatHomeImprovementMoney,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateHomeImprovementLoan({ ...WORKED_EXAMPLE.inputs });
assert.ok(example);
assert.ok(Math.abs(example.monthlyPayment - WORKED_EXAMPLE.outputs.monthlyPayment) < 1e-6);
assert.ok(Math.abs(example.aprPercent - WORKED_EXAMPLE.outputs.aprPercent) < 1e-6);
assert.equal(example.paymentCount, WORKED_EXAMPLE.outputs.paymentCount);
assert.ok(Math.abs(example.totalInterest - WORKED_EXAMPLE.outputs.totalInterest) < 1e-6);
assert.ok(Math.abs(example.totalPayments - WORKED_EXAMPLE.outputs.totalPayments) < 1e-6);
assert.equal(example.loanFees, WORKED_EXAMPLE.outputs.loanFees);
assert.equal(
  formatHomeImprovementMoney(example.monthlyPayment, 'PKR'),
  WORKED_EXAMPLE.outputs.formattedMonthlyPayment,
);
assert.equal(formatAprPercent(example.aprPercent), WORKED_EXAMPLE.outputs.formattedApr);
assert.equal(
  formatHomeImprovementMoney(example.totalInterest, 'PKR'),
  WORKED_EXAMPLE.outputs.formattedTotalInterest,
);
assert.equal(
  formatHomeImprovementMoney(example.totalPayments, 'PKR'),
  WORKED_EXAMPLE.outputs.formattedTotalPayments,
);

console.log('home-improvement-loan/calculation.test.ts: ok');
