import assert from 'node:assert/strict';
import {
  amortizingMonthlyPayment,
  calculateDscr,
  formatDscr,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const monthlyDebtService = amortizingMonthlyPayment({
  principal: WORKED_EXAMPLE.inputs.principal,
  annualRatePercent: WORKED_EXAMPLE.inputs.annualRatePercent,
  termMonths: WORKED_EXAMPLE.inputs.termMonths,
});
assert.ok(monthlyDebtService !== null);
assert.ok(
  Math.abs(monthlyDebtService - WORKED_EXAMPLE.outputs.monthlyDebtService) < 1e-6,
);

const dscr = calculateDscr({
  monthlyNoi: WORKED_EXAMPLE.inputs.monthlyNoi,
  monthlyDebtService,
});
assert.ok(dscr !== null);
assert.ok(Math.abs(dscr - WORKED_EXAMPLE.outputs.dscr) < 1e-6);
assert.equal(formatDscr(dscr), WORKED_EXAMPLE.outputs.display);

console.log('debt-service-coverage-ratio calculation.test.ts: ok');
