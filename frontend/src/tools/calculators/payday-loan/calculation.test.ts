import assert from 'node:assert/strict';
import {
  calculateAprAmount,
  calculatePaydayAprPercent,
  calculateTotalDebt,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const apr = calculatePaydayAprPercent(
  WORKED_EXAMPLE.inputs.loanAmount,
  WORKED_EXAMPLE.inputs.financeCharge,
  WORKED_EXAMPLE.inputs.loanTermDays,
);
assert.ok(apr !== null);
assert.ok(Math.abs(apr - WORKED_EXAMPLE.outputs.aprPercent) < 1e-6);

const aprAmount = calculateAprAmount(
  WORKED_EXAMPLE.inputs.financeCharge,
  WORKED_EXAMPLE.inputs.loanTermDays,
);
assert.ok(aprAmount !== null);
assert.ok(Math.abs(aprAmount - WORKED_EXAMPLE.outputs.aprAmount) < 1e-6);

const totalDebt = calculateTotalDebt(
  WORKED_EXAMPLE.inputs.loanAmount,
  WORKED_EXAMPLE.inputs.financeCharge,
  0,
);
assert.ok(totalDebt !== null);
assert.equal(totalDebt, WORKED_EXAMPLE.outputs.totalDebt);

console.log('payday-loan/calculation.test.ts: ok');
