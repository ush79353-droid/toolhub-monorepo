/**
 * Run: cd frontend && npx tsx src/tools/calculators/balloon-payment/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { calculateBalloonPayment } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const worked = calculateBalloonPayment(WORKED_EXAMPLE.inputs);
assert.ok(worked);
assert.ok(Math.abs(worked.monthlyPayment - WORKED_EXAMPLE.outputs.monthlyPayment) < 1e-6);
assert.ok(Math.abs(worked.balloonPayment - WORKED_EXAMPLE.outputs.balloonPayment) < 1e-6);
assert.ok(
  Math.abs(worked.totalMonthlyPayments - WORKED_EXAMPLE.outputs.totalMonthlyPayments) < 1e-6
);
assert.ok(Math.abs(worked.totalRepayment - WORKED_EXAMPLE.outputs.totalRepayment) < 1e-6);
assert.ok(Math.abs(worked.totalInterest - WORKED_EXAMPLE.outputs.totalInterest) < 1e-6);
assert.equal(worked.balloonAfterMonths, WORKED_EXAMPLE.outputs.balloonAfterMonths);
assert.equal(worked.amortMonthsTotal, WORKED_EXAMPLE.outputs.amortMonthsTotal);

console.log('balloon-payment/calculation.test.ts: ok');
